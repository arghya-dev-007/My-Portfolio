import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import { GITHUB_PROFILE_URL } from "../data/github";

const EASE = [0.22, 1, 0.36, 1];

export default function ProjectCard({ project, index }) {
  const githubUrl = project.github || GITHUB_PROFILE_URL;
  const hasLiveDemo = Boolean(project.liveDemo && project.liveDemo !== "#");
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: Math.min(index, 5) * 0.05, ease: EASE }}
      className="card-dark rounded-xl p-6 flex flex-col h-full group hover:border-[rgba(238,240,245,0.18)] light:hover:border-[rgba(17,24,39,0.2)] transition-colors"
    >
      {/* Index row */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="font-mono text-xs tabular-nums text-surface-500 light:text-surface-600">
          {indexLabel}
        </span>
        {project.featured && (
          <span className="font-mono text-xs text-surface-500 light:text-surface-600">
            Featured
          </span>
        )}
      </div>

      {/* Title & description */}
      <h3 className="font-display text-lg font-medium text-surface-100 light:text-surface-900 mb-2 leading-snug">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-start gap-1.5 hover:text-primary-400 light:hover:text-primary-600 transition-colors"
        >
          <span>{project.title}</span>
          <ExternalLink
            size={14}
            strokeWidth={1.5}
            className="mt-1 shrink-0 text-surface-500 light:text-surface-600 group-hover:text-primary-400 light:group-hover:text-primary-600 transition-colors"
            aria-hidden="true"
          />
        </a>
      </h3>

      <p className="text-sm text-surface-400 light:text-surface-600 leading-relaxed mb-5">
        {project.description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="font-mono text-xs px-2.5 py-1 rounded-md bg-surface-800/80 light:bg-surface-100 border border-[rgba(238,240,245,0.08)] light:border-[rgba(17,24,39,0.08)] text-surface-300 light:text-surface-700"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Footer links */}
      <div className="mt-auto pt-4 border-t border-[rgba(238,240,245,0.08)] light:border-[rgba(17,24,39,0.08)] flex items-center gap-5">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-surface-300 light:text-surface-700 hover:text-primary-400 light:hover:text-primary-600 transition-colors"
          aria-label={`View ${project.title} source code on GitHub`}
        >
          <GithubIcon size={15} />
          <span>Code</span>
        </a>

        {hasLiveDemo && (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-surface-400 light:text-surface-600 hover:text-primary-400 light:hover:text-primary-600 transition-colors"
            aria-label={`View ${project.title} live demo`}
          >
            <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
            <span>Live</span>
          </a>
        )}
      </div>
    </motion.article>
  );
}
