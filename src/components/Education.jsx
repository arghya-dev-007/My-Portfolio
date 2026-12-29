import { motion } from "framer-motion";
import { MapPin, Building2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { education } from "../data/education";

const EASE = [0.22, 1, 0.36, 1];

export default function Education() {
  return (
    <section
      id="education"
      className="section-padding border-t border-[rgba(238,240,245,0.06)] light:border-[rgba(17,24,39,0.08)]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Education"
          subtitle="Academic background and relevant coursework"
        />

        <div className="relative">
          {education.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: EASE }}
              className="relative pl-8 pb-8 last:pb-0"
            >
              {/* Hairline vertical rail */}
              {index !== education.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute left-[4.5px] top-4 bottom-0 w-px bg-[rgba(238,240,245,0.12)] light:bg-[rgba(17,24,39,0.14)]"
                />
              )}

              {/* Simple accent dot */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-2 w-2.5 h-2.5 rounded-full bg-primary-400 light:bg-primary-600"
              />

              <div className="card-dark rounded-xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
                  <h3 className="font-display text-lg font-medium text-surface-100 light:text-surface-900">
                    {edu.degree}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-surface-500 light:text-surface-600 shrink-0">
                    {edu.duration}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4 text-sm text-surface-400 light:text-surface-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 size={14} strokeWidth={1.5} className="text-surface-500 light:text-surface-600 shrink-0" aria-hidden="true" />
                    {edu.institution}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} strokeWidth={1.5} className="text-surface-500 light:text-surface-600 shrink-0" aria-hidden="true" />
                    {edu.location}
                  </span>
                </div>

                <p className="text-sm text-surface-400 light:text-surface-600 leading-relaxed mb-5">
                  {edu.description}
                </p>

                {edu.coursework.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs font-medium text-surface-500 light:text-surface-600 mb-2">
                      Coursework
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="font-mono text-xs px-2.5 py-1 rounded-md bg-surface-800/80 light:bg-surface-100 border border-[rgba(238,240,245,0.08)] light:border-[rgba(17,24,39,0.08)] text-surface-300 light:text-surface-700"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {edu.achievements.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-surface-500 light:text-surface-600 mb-2">
                      Highlights
                    </p>
                    <ul className="space-y-1.5">
                      {edu.achievements.map((achievement) => (
                        <li
                          key={achievement}
                          className="text-sm text-surface-400 light:text-surface-600 flex items-baseline gap-2.5"
                        >
                          <span
                            aria-hidden="true"
                            className="w-1 h-1 rounded-full bg-surface-500 light:bg-surface-600 shrink-0 translate-y-[-2px]"
                          />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
