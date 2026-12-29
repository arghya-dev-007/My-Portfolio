import { useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  GitFork,
  ExternalLink,
  Users,
  BookOpen,
} from "lucide-react";
import { GithubIcon } from "./Icons";
import SectionHeading from "./SectionHeading";
import { GITHUB_USERNAME, GITHUB_PROFILE_URL } from "../data/github";
import { useGithubProfile } from "../hooks/useGithubProfile";

const EASE = [0.22, 1, 0.36, 1];

const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572A5",
  Java: "#b07219",
  Dart: "#00B4AB",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  Go: "#00ADD8",
  Rust: "#dea584",
  Shell: "#89e051",
};

function formatUpdatedDate(isoString) {
  if (!isoString) return null;
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return null;
  return `Updated ${date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  })}`;
}

export default function Github() {
  const { profile, repos, loading, error, isCached } = useGithubProfile(GITHUB_USERNAME);
  const [failedAvatarUrl, setFailedAvatarUrl] = useState(null);

  const username = profile?.username ?? GITHUB_USERNAME;
  const bio = profile?.bio ?? "";
  const avatarUrl = profile?.avatarUrl ?? `https://github.com/${username}.png`;
  const profileUrl = profile?.profileUrl ?? GITHUB_PROFILE_URL;
  const showAvatar = !loading && Boolean(avatarUrl) && failedAvatarUrl !== avatarUrl;

  return (
    <section
      id="github"
      className="section-padding border-t border-[rgba(238,240,245,0.06)] light:border-[rgba(17,24,39,0.08)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="GitHub"
          subtitle="Live profile and public repositories"
        />

        {/* GitHub Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: EASE }}
          aria-busy={loading}
          className="max-w-2xl mx-auto mb-10 p-6 rounded-xl card-dark"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar — shows real GitHub photo, falls back to icon while loading or on error */}
            <div className="w-16 h-16 rounded-full bg-surface-800 light:bg-surface-100 border border-[rgba(238,240,245,0.12)] light:border-[rgba(17,24,39,0.12)] flex items-center justify-center text-surface-300 light:text-surface-700 overflow-hidden shrink-0">
              {showAvatar ? (
                <img
                  src={avatarUrl}
                  alt={`${username} GitHub avatar`}
                  className="w-full h-full object-cover rounded-full"
                  loading="lazy"
                  onError={() => setFailedAvatarUrl(avatarUrl)}
                />
              ) : (
                <GithubIcon size={28} />
              )}
            </div>

            <div className="text-center sm:text-left flex-1 min-w-0">
              <h3 className="font-mono text-lg font-medium text-surface-100 light:text-surface-900 mb-2 truncate">
                @{username}
              </h3>
              {!loading && bio ? (
                <p className="text-sm text-surface-400 light:text-surface-600 mb-3">
                  {bio}
                </p>
              ) : null}

              {/* Stats */}
              {loading ? (
                <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm">
                  <span className="inline-flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                    <BookOpen size={14} strokeWidth={1.5} className="text-surface-500 light:text-surface-600" aria-hidden="true" />
                    <strong className="font-mono font-medium tabular-nums text-surface-200 light:text-surface-900">—</strong> repos
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                    <Users size={14} strokeWidth={1.5} className="text-surface-500 light:text-surface-600" aria-hidden="true" />
                    <strong className="font-mono font-medium tabular-nums text-surface-200 light:text-surface-900">—</strong> followers
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                    <Users size={14} strokeWidth={1.5} className="text-surface-500 light:text-surface-600" aria-hidden="true" />
                    <strong className="font-mono font-medium tabular-nums text-surface-200 light:text-surface-900">—</strong> following
                  </span>
                </div>
              ) : error && !profile ? (
                <p
                  role="alert"
                  className="text-sm text-red-400 light:text-red-600"
                >
                  {error}
                </p>
              ) : profile ? (
                <>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                      <BookOpen size={14} strokeWidth={1.5} className="text-surface-500 light:text-surface-600" aria-hidden="true" />
                      <strong className="font-mono font-medium tabular-nums text-surface-200 light:text-surface-900">{profile.publicRepos}</strong> repos
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                      <Users size={14} strokeWidth={1.5} className="text-surface-500 light:text-surface-600" aria-hidden="true" />
                      <strong className="font-mono font-medium tabular-nums text-surface-200 light:text-surface-900">{profile.followers}</strong> followers
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                      <Users size={14} strokeWidth={1.5} className="text-surface-500 light:text-surface-600" aria-hidden="true" />
                      <strong className="font-mono font-medium tabular-nums text-surface-200 light:text-surface-900">{profile.following}</strong> following
                    </span>
                  </div>
                  {error && isCached ? (
                    <p className="mt-2 text-xs text-surface-500 light:text-surface-600">
                      Showing saved GitHub data. {error}
                    </p>
                  ) : null}
                </>
              ) : null}
            </div>

            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors shrink-0"
            >
              <span>View profile</span>
              <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Repository Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading ? (
            <div className="col-span-full p-6 rounded-xl card-dark text-center text-sm text-surface-400 light:text-surface-600">
              Loading repositories...
            </div>
          ) : repos.length > 0 ? (
            repos.map((repo, index) => {
              const updatedLabel = formatUpdatedDate(repo.updatedAt);

              return (
                <motion.a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: Math.min(index, 5) * 0.05, ease: EASE }}
                  className="flex flex-col h-full p-5 rounded-xl card-dark group hover:border-[rgba(238,240,245,0.18)] light:hover:border-[rgba(17,24,39,0.2)] transition-colors min-w-0"
                >
                  <div className="flex items-start justify-between gap-3 mb-2 min-w-0">
                    <div className="flex items-center gap-2 text-surface-100 light:text-surface-900 min-w-0">
                      <BookOpen size={15} strokeWidth={1.5} className="text-surface-500 light:text-surface-600 shrink-0" aria-hidden="true" />
                      <span className="font-mono font-medium text-sm truncate group-hover:text-primary-400 light:group-hover:text-primary-600 transition-colors">
                        {repo.name}
                      </span>
                    </div>
                    <ExternalLink
                      size={14}
                      strokeWidth={1.5}
                      className="text-surface-500 light:text-surface-600 group-hover:text-primary-400 light:group-hover:text-primary-600 transition-colors shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  {repo.description ? (
                    <p className="text-sm text-surface-400 light:text-surface-600 leading-relaxed mb-4 line-clamp-2">
                      {repo.description}
                    </p>
                  ) : (
                    <p className="font-mono text-xs text-surface-500 light:text-surface-600 mb-4">
                      {updatedLabel || "Public repository"}
                    </p>
                  )}

                  <div className="mt-auto flex items-center gap-4 text-xs text-surface-500 light:text-surface-600">
                    {repo.language ? (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: LANGUAGE_COLORS[repo.language] ?? "#64748b",
                          }}
                        />
                        {repo.language}
                      </span>
                    ) : null}

                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <Star size={12} strokeWidth={1.5} aria-hidden="true" />
                      {repo.stars}
                    </span>

                    <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                      <GitFork size={12} strokeWidth={1.5} aria-hidden="true" />
                      {repo.forks}
                    </span>
                  </div>
                </motion.a>
              );
            })
          ) : error && !profile ? (
            <div className="col-span-full p-6 rounded-xl card-dark text-center text-sm text-surface-400 light:text-surface-600">
              Repositories are temporarily unavailable.{" "}
              <a
                href={`${profileUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-400 light:text-primary-600 hover:underline underline-offset-4 transition-colors"
              >
                View repositories on GitHub →
              </a>
            </div>
          ) : error ? (
            <div
              role="alert"
              className="col-span-full p-6 rounded-xl card-dark text-center text-sm text-surface-400 light:text-surface-600"
            >
              <p className="text-red-400 light:text-red-600 mb-2">{error}</p>
              <a
                href={`${profileUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-400 light:text-primary-600 hover:underline underline-offset-4 transition-colors"
              >
                View repositories on GitHub →
              </a>
            </div>
          ) : (
            <div className="col-span-full p-6 rounded-xl card-dark text-center text-sm text-surface-400 light:text-surface-600">
              No public repositories found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
