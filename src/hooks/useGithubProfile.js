import { useState, useEffect } from "react";

// Polls the GitHub public API at the given interval (ms).
// Cleans up the interval and aborts in-flight requests on unmount or username change.
const POLL_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes
const LEGACY_CACHE_PREFIX = "github_profile_";

function clearLegacyProfileCache() {
  if (typeof window === "undefined") return;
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

function formatGithubError(status) {
  if (status === 403 || status === 429) {
    return "GitHub API rate limit reached. Please try again later.";
  }
  if (status === 404) {
    return "GitHub profile not found.";
  }
  return `GitHub API responded with status ${status}.`;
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

export function useGithubProfile(username) {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(Boolean(username));
  const [error, setError] = useState(null);

  useEffect(() => {
    clearLegacyProfileCache();

    if (!username) {
      setProfile(null);
      setRepos([]);
      setLoading(false);
      setError(null);
      return undefined;
    }

    let isDisposed = false;
    let activeController = null;

    setProfile(null);
    setRepos([]);
    setLoading(true);
    setError(null);

    const encodedUsername = encodeURIComponent(username);
    const userUrl = `https://api.github.com/users/${encodedUsername}`;
    const reposUrl = `https://api.github.com/users/${encodedUsername}/repos?sort=updated&per_page=100`;

    async function fetchGithubData() {
      if (activeController) {
        activeController.abort();
      }
      const controller = new AbortController();
      activeController = controller;

      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(userUrl, { signal: controller.signal }),
          fetch(reposUrl, { signal: controller.signal }),
        ]);

        if (isDisposed || controller.signal.aborted) return;

        if (!profileRes.ok) {
          setProfile(null);
          setRepos([]);
          setError(formatGithubError(profileRes.status));
          return;
        }

        const profileData = mapProfile(await profileRes.json());
        if (isDisposed || controller.signal.aborted) return;
        setProfile(profileData);

        if (!reposRes.ok) {
          setRepos([]);
          setError(formatGithubError(reposRes.status));
          return;
        }

        const reposJson = await reposRes.json();
        if (isDisposed || controller.signal.aborted) return;

        const mappedRepos = Array.isArray(reposJson) ? reposJson.map(mapRepo) : [];
        setRepos(mappedRepos);
        setError(null);
      } catch (err) {
        if (err?.name === "AbortError" || isDisposed || controller.signal.aborted) {
          return;
        }
        setProfile(null);
        setRepos([]);
        setError(
          err instanceof TypeError
            ? "Unable to reach GitHub. Please check your connection and try again."
            : err?.message || "Failed to load GitHub data."
        );
      } finally {
        if (!isDisposed && !controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    // Fetch immediately on mount / username change.
    fetchGithubData();

    // Then re-fetch on the polling interval.
    const intervalId = setInterval(fetchGithubData, POLL_INTERVAL_MS);

    return () => {
      isDisposed = true;
      clearInterval(intervalId);
      if (activeController) {
        activeController.abort();
      }
    };
  }, [username]);

  return { profile, repos, loading, error };
}
