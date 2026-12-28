import { useState, useEffect } from "react";

// Avoid burning GitHub's 60 req/hr unauthenticated IP quota:
// - Cache successful (profile + repos) responses per username for 30 minutes.
// - Deduplicate concurrent in-flight fetches (e.g. React StrictMode double-mounts).
// - Honor X-RateLimit-Reset / Retry-After so reloads do not keep hammering the API.
// - Never poll in the background.
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const LEGACY_CACHE_PREFIX = "github_profile_";
const DATA_CACHE_PREFIX = "github_data_v1_";
const RATE_LIMIT_PREFIX = "github_rate_limit_v1_";

const inFlightRequests = new Map();

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function clearLegacyProfileCache() {
  if (!canUseStorage()) return;
  try {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key && key.startsWith(LEGACY_CACHE_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => localStorage.removeItem(key));
  } catch {
    // Ignore localStorage access errors (e.g. privacy mode)
  }
}

function getCacheKey(username) {
  return `${DATA_CACHE_PREFIX}${username}`;
}

function getRateLimitKey(username) {
  return `${RATE_LIMIT_PREFIX}${username}`;
}

function readCachedData(username) {
  if (!canUseStorage() || !username) return null;
  try {
    const raw = localStorage.getItem(getCacheKey(username));
    if (!raw) return null;
    const cached = JSON.parse(raw);
    if (
      !cached ||
      typeof cached.cachedAt !== "number" ||
      !cached.profile ||
      typeof cached.profile.username !== "string" ||
      cached.profile.username.toLowerCase() !== username.toLowerCase() ||
      !Array.isArray(cached.repos)
    ) {
      return null;
    }
    return {
      cachedAt: cached.cachedAt,
      profile: cached.profile,
      repos: cached.repos,
      isFresh: Date.now() - cached.cachedAt < CACHE_TTL_MS,
    };
  } catch {
    return null;
  }
}

function writeCachedData(username, profile, repos) {
  if (!canUseStorage() || !username) return;
  try {
    localStorage.setItem(
      getCacheKey(username),
      JSON.stringify({
        cachedAt: Date.now(),
        profile,
        repos,
      })
    );
  } catch {
    // Ignore quota or privacy mode errors
  }
}

function formatResetTime(resetAt) {
  return new Date(resetAt).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatRateLimitMessage(resetAt) {
  if (typeof resetAt === "number" && resetAt > Date.now()) {
    return `GitHub API rate limit reached. Resets at ${formatResetTime(resetAt)}.`;
  }
  return "GitHub API rate limit reached. Please try again later.";
}

function readRateLimit(username) {
  if (!canUseStorage() || !username) return null;
  try {
    const raw = localStorage.getItem(getRateLimitKey(username));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.resetAt !== "number") {
      localStorage.removeItem(getRateLimitKey(username));
      return null;
    }
    if (Date.now() >= parsed.resetAt) {
      localStorage.removeItem(getRateLimitKey(username));
      return null;
    }
    return {
      resetAt: parsed.resetAt,
      message: parsed.message || formatRateLimitMessage(parsed.resetAt),
    };
  } catch {
    return null;
  }
}

function writeRateLimit(username, resetAt, message) {
  if (!canUseStorage() || !username || typeof resetAt !== "number") return;
  try {
    localStorage.setItem(
      getRateLimitKey(username),
      JSON.stringify({ resetAt, message })
    );
  } catch {
    // Ignore quota or privacy mode errors
  }
}

function clearRateLimit(username) {
  if (!canUseStorage() || !username) return;
  try {
    localStorage.removeItem(getRateLimitKey(username));
  } catch {
    // Ignore localStorage access errors
  }
}

function parseRateLimitReset(res) {
  const resetHeader = res.headers.get("X-RateLimit-Reset");
  if (resetHeader) {
    const epochSeconds = Number(resetHeader);
    if (Number.isFinite(epochSeconds) && epochSeconds > 0) {
      return epochSeconds * 1000;
    }
  }

  const retryAfterHeader = res.headers.get("Retry-After");
  if (retryAfterHeader) {
    const retrySeconds = Number(retryAfterHeader);
    if (Number.isFinite(retrySeconds) && retrySeconds > 0) {
      return Date.now() + retrySeconds * 1000;
    }
  }

  return null;
}

function parseErrorResponse(res) {
  if (res.status === 403 || res.status === 429) {
    const resetAt = parseRateLimitReset(res);
    return {
      message: formatRateLimitMessage(resetAt),
      isRateLimit: true,
      resetAt,
    };
  }
  if (res.status === 404) {
    return {
      message: "GitHub profile not found.",
      isRateLimit: false,
      resetAt: null,
    };
  }
  return {
    message: `GitHub API responded with status ${res.status}.`,
    isRateLimit: false,
    resetAt: null,
  };
}

function mapProfile(data) {
  return {
    username: data.login,
    name: data.name,
    bio: data.bio,
    avatarUrl: data.avatar_url,
    publicRepos: data.public_repos,
    followers: data.followers,
    following: data.following,
    profileUrl: data.html_url,
  };
}

function mapRepo(repo) {
  return {
    id: repo.id,
    name: repo.name,
    description: repo.description,
    language: repo.language,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    url: repo.html_url,
    fork: repo.fork,
    archived: repo.archived,
    updatedAt: repo.updated_at,
  };
}

function fetchSharedGithubData(username) {
  const key = username.toLowerCase();
  const existing = inFlightRequests.get(key);
  if (existing) {
    return existing;
  }

  const encodedUsername = encodeURIComponent(username);
  const userUrl = `https://api.github.com/users/${encodedUsername}`;
  const reposUrl = `https://api.github.com/users/${encodedUsername}/repos?sort=updated&per_page=100`;

  const requestPromise = (async () => {
    const [profileRes, reposRes] = await Promise.all([
      fetch(userUrl),
      fetch(reposUrl),
    ]);

    if (!profileRes.ok) {
      return {
        ok: false,
        profile: null,
        repos: null,
        ...parseErrorResponse(profileRes),
      };
    }

    const profileData = mapProfile(await profileRes.json());

    if (!reposRes.ok) {
      return {
        ok: false,
        profile: profileData,
        repos: null,
        ...parseErrorResponse(reposRes),
      };
    }

    const reposJson = await reposRes.json();
    const mappedRepos = Array.isArray(reposJson) ? reposJson.map(mapRepo) : [];
    return {
      ok: true,
      profile: profileData,
      repos: mappedRepos,
      message: null,
      isRateLimit: false,
      resetAt: null,
    };
  })().finally(() => {
    inFlightRequests.delete(key);
  });

  inFlightRequests.set(key, requestPromise);
  return requestPromise;
}

function getInitialState(username) {
  if (!username) {
    return {
      username: "",
      profile: null,
      repos: [],
      loading: false,
      error: null,
      isCached: false,
      rateLimitedUntil: null,
    };
  }

  const cached = readCachedData(username);
  const rateLimit = readRateLimit(username);

  if (cached && cached.isFresh) {
    return {
      username,
      profile: cached.profile,
      repos: cached.repos,
      loading: false,
      error: null,
      isCached: true,
      rateLimitedUntil: rateLimit?.resetAt ?? null,
    };
  }

  if (rateLimit) {
    return {
      username,
      profile: cached?.profile ?? null,
      repos: cached?.repos ?? [],
      loading: false,
      error: rateLimit.message,
      isCached: Boolean(cached),
      rateLimitedUntil: rateLimit.resetAt,
    };
  }

  return {
    username,
    profile: cached?.profile ?? null,
    repos: cached?.repos ?? [],
    loading: !cached,
    error: null,
    isCached: Boolean(cached),
    rateLimitedUntil: null,
  };
}

export function useGithubProfile(username) {
  const [state, setState] = useState(() => getInitialState(username));
  const resolvedState = state.username === (username ?? "")
    ? state
    : getInitialState(username);

  useEffect(() => {
    clearLegacyProfileCache();

    if (!username) {
      return undefined;
    }

    const cached = readCachedData(username);
    const rateLimit = readRateLimit(username);

    if ((cached && cached.isFresh) || rateLimit) {
      return undefined;
    }

    let isDisposed = false;

    fetchSharedGithubData(username)
      .then((result) => {
        if (isDisposed) return;

        if (result.ok) {
          writeCachedData(username, result.profile, result.repos);
          clearRateLimit(username);
          setState({
            username,
            profile: result.profile,
            repos: result.repos,
            loading: false,
            error: null,
            isCached: false,
            rateLimitedUntil: null,
          });
          return;
        }

        if (result.isRateLimit && result.resetAt) {
          writeRateLimit(username, result.resetAt, result.message);
        }

        if (result.profile) {
          setState({
            username,
            profile: result.profile,
            repos: cached?.repos ?? [],
            loading: false,
            error: result.message,
            isCached: Boolean(cached?.repos?.length),
            rateLimitedUntil: result.resetAt,
          });
          return;
        }

        setState({
          username,
          profile: cached?.profile ?? null,
          repos: cached?.repos ?? [],
          loading: false,
          error: result.message,
          isCached: Boolean(cached),
          rateLimitedUntil: result.resetAt,
        });
      })
      .catch((err) => {
        if (isDisposed) return;

        const message =
          err instanceof TypeError
            ? "Unable to reach GitHub. Please check your connection and try again."
            : err?.message || "Failed to load GitHub data.";

        setState({
          username,
          profile: cached?.profile ?? null,
          repos: cached?.repos ?? [],
          loading: false,
          error: message,
          isCached: Boolean(cached),
          rateLimitedUntil: null,
        });
      });

    return () => {
      isDisposed = true;
    };
  }, [username]);

  return {
    profile: resolvedState.profile,
    repos: resolvedState.repos,
    loading: resolvedState.loading,
    error: resolvedState.error,
    isCached: resolvedState.isCached,
    rateLimitedUntil: resolvedState.rateLimitedUntil,
  };
}
