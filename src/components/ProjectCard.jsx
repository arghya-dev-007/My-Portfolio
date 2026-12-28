import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import { GITHUB_PROFILE_URL } from "../data/github";

export default function ProjectCard({ project, index }) {
  const githubUrl = project.github || GITHUB_PROFILE_URL;

  const handleCardClick = (e) => {
    // If the click originated from an explicit link or button with its own handler, let it handle it
    if (e.target.closest("a") || e.target.closest("button")) {
      return;
    }
    if (githubUrl) {
      window.open(githubUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleKeyDown = (e) => {
    if ((e.key === "Enter" || e.key === " ") && !e.target.closest("a") && !e.target.closest("button")) {
      e.preventDefault();
      if (githubUrl) {
        window.open(githubUrl, "_blank", "noopener,noreferrer");
      }
    }
  };

  return (
    <motion.div
      role="link"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group rounded-2xl card-dark overflow-hidden hover:border-primary-500/40 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300 cursor-pointer flex flex-col justify-between"
      aria-label={`Open ${project.title} on GitHub`}
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden bg-surface-800 light:bg-surface-100">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-primary-700/20 flex items-center justify-center">
          <div className="text-6xl opacity-30 group-hover:scale-110 transition-transform duration-500">
            💻
          </div>
        </div>

        {/* GitHub badge */}
        {project.github && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-900/80 light:bg-white/90 backdrop-blur-md border border-white/10 light:border-black/10 text-xs font-medium text-surface-300 light:text-surface-700 group-hover:text-primary-400 group-hover:border-primary-500/40 transition-colors shadow-sm">
            <GithubIcon size={13} />
            <span>GitHub</span>
          </div>
        )}

        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-surface-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          {project.github && (
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary-600 text-white font-medium text-xs hover:bg-primary-500 transition-colors shadow-lg shadow-primary-500/30 backdrop-blur-sm"
              aria-label={`View ${project.title} on GitHub`}
            >
              <GithubIcon size={16} />
              <span>View GitHub</span>
            </motion.a>
          )}
          {project.liveDemo && project.liveDemo !== "#" && (
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white font-medium text-xs hover:bg-white/20 transition-colors backdrop-blur-sm border border-white/10"
              aria-label={`View ${project.title} live demo`}
            >
              <ExternalLink size={14} />
              <span>Live Demo</span>
            </motion.a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-lg font-bold text-surface-100 light:text-surface-800 mb-2 group-hover:text-primary-400 transition-colors">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 hover:underline"
            >
              <span>{project.title}</span>
              <ExternalLink size={15} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-primary-400 shrink-0" />
            </a>
          </h3>

          <p className="text-sm text-surface-400 light:text-surface-600 leading-relaxed mb-4 line-clamp-3">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-medium rounded-md bg-primary-500/10 text-primary-400 border border-primary-500/20"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Key Features */}
          {project.features && project.features.length > 0 && (
            <div className="pt-4 border-t border-surface-800 light:border-surface-200">
              <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-2">
                Key Features
              </p>
              <ul className="space-y-1">
                {project.features.slice(0, 3).map((feature) => (
                  <li
                    key={feature}
                    className="text-xs text-surface-400 light:text-surface-600 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary-400 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center justify-between gap-3 mt-4 pt-4 border-t border-surface-800 light:border-surface-200">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-surface-300 light:text-surface-700 hover:text-primary-400 light:hover:text-primary-600 transition-colors"
            >
              <GithubIcon size={14} />
              <span>View on GitHub</span>
            </a>
          )}
          {project.liveDemo && project.liveDemo !== "#" ? (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-surface-400 light:text-surface-600 hover:text-primary-400 transition-colors"
            >
              <ExternalLink size={14} />
              <span>Live Demo</span>
            </a>
          ) : (
            <span className="text-xs text-surface-500 light:text-surface-400 flex items-center gap-1">
              Click card to open ↗
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
