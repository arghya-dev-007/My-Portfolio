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
    <section
      id="projects"
      className="section-padding border-t border-[rgba(238,240,245,0.06)] light:border-[rgba(17,24,39,0.08)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Projects"
          subtitle="Selected software projects and coursework repositories"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-10"
        >
          {projects.length > featuredProjects.length && (
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="btn-secondary inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer"
            >
              {showAll ? "Show featured" : `View all projects (${projects.length})`}
            </button>
          )}

          <a
            href={`${GITHUB_PROFILE_URL}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer"
          >
            <GithubIcon size={15} />
            <span>All GitHub repositories</span>
            <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
