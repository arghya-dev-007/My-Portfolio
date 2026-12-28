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
import RadialRevealButton from "./RadialRevealButton";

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

export default function Github() {
  const { profile, repos, loading, error, isCached } = useGithubProfile(GITHUB_USERNAME);
  const [failedAvatarUrl, setFailedAvatarUrl] = useState(null);

  const username = profile?.username ?? GITHUB_USERNAME;
  const bio = profile?.bio ?? "";
  const avatarUrl = profile?.avatarUrl ?? `https://github.com/${username}.png`;
  const profileUrl = profile?.profileUrl ?? GITHUB_PROFILE_URL;
  const showAvatar = !loading && Boolean(avatarUrl) && failedAvatarUrl !== avatarUrl;

  return (
    <section id="github" className="section-padding bg-surface-900/50 light:bg-surface-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="GitHub"
          subtitle="My open source work and repositories"
        />

        {/* GitHub Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          aria-busy={loading}
          className="max-w-2xl mx-auto mb-12 p-6 rounded-2xl card-dark"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar — shows real GitHub photo, falls back to icon while loading or on error */}
            <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center text-white shadow-lg shadow-primary-500/20 overflow-hidden flex-shrink-0">
              {showAvatar ? (
                <img
                  src={avatarUrl}
                  alt={`${username} GitHub avatar`}
                  className="w-full h-full object-cover rounded-full"
                  loading="lazy"
                  onError={() => setFailedAvatarUrl(avatarUrl)}
                />
              ) : (
                <GithubIcon size={36} />
              )}
            </div>

            <div className="text-center sm:text-left flex-1">
              <h3 className="text-xl font-bold text-surface-100 light:text-surface-800 mb-2">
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
                  <span className="flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                    <BookOpen size={14} className="text-primary-400" />
                    <strong className="text-surface-200 light:text-surface-800">—</strong> repos
                  </span>
                  <span className="flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                    <Users size={14} className="text-primary-400" />
                    <strong className="text-surface-200 light:text-surface-800">—</strong> followers
                  </span>
                  <span className="flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                    <Users size={14} className="text-primary-400" />
                    <strong className="text-surface-200 light:text-surface-800">—</strong> following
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
                    <span className="flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                      <BookOpen size={14} className="text-primary-400" />
                      <strong className="text-surface-200 light:text-surface-800">{profile.publicRepos}</strong> repos
                    </span>
                    <span className="flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                      <Users size={14} className="text-primary-400" />
                      <strong className="text-surface-200 light:text-surface-800">{profile.followers}</strong> followers
                    </span>
                    <span className="flex items-center gap-1.5 text-surface-400 light:text-surface-600">
                      <Users size={14} className="text-primary-400" />
                      <strong className="text-surface-200 light:text-surface-800">{profile.following}</strong> following
                    </span>
                  </div>
                  {error && isCached ? (
                    <p className="mt-2 text-xs text-surface-500 light:text-surface-500">
                      Showing saved GitHub data. {error}
                    </p>
                  ) : null}
                </>
              ) : null}
            </div>

            <RadialRevealButton
              label="View Profile"
              link={profileUrl}
              newTab
              fill="transparent"
              textColor="#94a3b8"
              hoverFill="#6366f1"
              hoverTextColor="#ffffff"
              border={{ borderWidth: 1, borderStyle: "solid", borderColor: "#334155" }}
              padding="8px 18px"
              rounded={8}
              addIcon
              icon={{ type: "symbol", symbol: "", color: "#94a3b8", hoverColor: "#fff", size: 0, side: "left" }}
              style={{ fontSize: "0.875rem", fontWeight: 500, flexShrink: 0 }}
            />
          </div>
        </motion.div>

        {/* Repository Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full p-6 rounded-2xl card-dark text-center text-sm text-surface-400 light:text-surface-600">
              Loading repositories...
            </div>
          ) : repos.length > 0 ? (
            repos.map((repo, index) => (
              <motion.a
                key={repo.id}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="block p-6 rounded-2xl card-dark group hover:border-primary-500/30 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2 text-primary-400">
                    <BookOpen size={16} />
                    <span className="font-semibold text-sm group-hover:text-primary-300 transition-colors">
                      {repo.name}
                    </span>
                  </div>
                  <ExternalLink
                    size={14}
                    className="text-surface-500 group-hover:text-primary-400 transition-colors shrink-0 mt-0.5"
                  />
                </div>

                <p className="text-sm text-surface-400 light:text-surface-600 leading-relaxed mb-4 line-clamp-2">
                  {repo.description || "No description provided."}
                </p>

                <div className="flex items-center gap-4 text-xs text-surface-500 light:text-surface-400">
                  {/* Language */}
                  {repo.language ? (
                    <span className="flex items-center gap-1.5">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: LANGUAGE_COLORS[repo.language] ?? "#94a3b8",
                        }}
                      />
                      {repo.language}
                    </span>
                  ) : null}

                  {/* Stars */}
                  <span className="flex items-center gap-1">
                    <Star size={12} />
                    {repo.stars}
                  </span>

                  {/* Forks */}
                  <span className="flex items-center gap-1">
                    <GitFork size={12} />
                    {repo.forks}
                  </span>
                </div>
              </motion.a>
            ))
          ) : error && !profile ? (
            <div className="col-span-full p-6 rounded-2xl card-dark text-center text-sm text-surface-400 light:text-surface-600">
              Repositories are temporarily unavailable.{" "}
              <a
                href={`${profileUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-400 hover:text-primary-300 transition-colors underline underline-offset-4"
              >
                View repositories on GitHub →
              </a>
            </div>
          ) : error ? (
            <div
              role="alert"
              className="col-span-full p-6 rounded-2xl card-dark text-center text-sm text-surface-400 light:text-surface-600"
            >
              <p className="text-red-400 light:text-red-600 mb-2">{error}</p>
              <a
                href={`${profileUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-400 hover:text-primary-300 transition-colors underline underline-offset-4"
              >
                View repositories on GitHub →
              </a>
            </div>
          ) : (
            <div className="col-span-full p-6 rounded-2xl card-dark text-center text-sm text-surface-400 light:text-surface-600">
              No public repositories found.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
