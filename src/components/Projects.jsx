import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import { GithubIcon } from "./Icons";
import { projects } from "../data/projects";
import { GITHUB_PROFILE_URL } from "../data/github";

export default function Projects() {
  const [showAll, setShowAll] = useState(false);

  const featuredProjects = projects.filter((p) => p.featured);
  const displayedProjects = showAll ? projects : featuredProjects;

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="My Projects"
          subtitle="Click any project to view its GitHub repository"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-4 mt-10"
        >
          {projects.length > featuredProjects.length && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-3 text-sm font-medium rounded-xl border border-surface-700 light:border-surface-300 text-surface-300 light:text-surface-600 hover:border-primary-500/30 hover:text-primary-400 transition-colors cursor-pointer"
            >
              {showAll ? "Show Featured Only" : `View All Projects (${projects.length})`}
            </button>
          )}

          <a
            href={`${GITHUB_PROFILE_URL}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-xl border border-primary-500/30 bg-primary-500/10 text-primary-400 hover:bg-primary-500/20 hover:border-primary-500/50 transition-colors cursor-pointer"
          >
            <GithubIcon size={16} />
            <span>Explore All GitHub Repositories</span>
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
