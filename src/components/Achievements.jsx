import { motion } from "framer-motion";
import {
  Award,
  Trophy,
  BookOpen,
  Users,
  ExternalLink,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { achievements } from "../data/achievements";

const EASE = [0.22, 1, 0.36, 1];

const typeIcons = {
  certification: Award,
  achievement: Trophy,
  hackathon: Users,
  workshop: BookOpen,
  competition: Trophy,
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="section-padding border-t border-[rgba(238,240,245,0.06)] light:border-[rgba(17,24,39,0.08)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Achievements & Certifications"
          subtitle="Courses, workshops, competitions, and community involvement"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((item, index) => {
            const Icon = typeIcons[item.type] || Trophy;
            const hasLink = Boolean(item.link && item.link !== "#");

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: Math.min(index, 5) * 0.05, ease: EASE }}
                className="card-dark rounded-xl p-6 flex flex-col h-full hover:border-[rgba(238,240,245,0.18)] light:hover:border-[rgba(17,24,39,0.2)] transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg border border-[rgba(238,240,245,0.1)] light:border-[rgba(17,24,39,0.1)] bg-surface-800/70 light:bg-surface-50 flex items-center justify-center text-surface-300 light:text-surface-700 shrink-0">
                    <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs tabular-nums text-surface-500 light:text-surface-600 pt-1">
                    {item.date}
                  </span>
                </div>

                <h3 className="font-display text-base font-medium text-surface-100 light:text-surface-900 mb-1">
                  {item.title}
                </h3>

                <p className="text-sm text-primary-400 light:text-primary-600 font-medium mb-3">
                  {item.organization}
                </p>

                <p className="text-sm text-surface-400 light:text-surface-600 leading-relaxed mb-5">
                  {item.description}
                </p>

                <div className="mt-auto pt-4 border-t border-[rgba(238,240,245,0.08)] light:border-[rgba(17,24,39,0.08)] flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-surface-500 light:text-surface-600 capitalize">
                    {item.type}
                  </span>
                  {hasLink && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 py-1 text-xs font-medium text-primary-400 light:text-primary-600 hover:underline transition-colors"
                    >
                      <span>Certificate</span>
                      <ExternalLink size={12} strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
