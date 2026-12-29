import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "../data/skills";

const EASE = [0.22, 1, 0.36, 1];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-padding border-t border-[rgba(238,240,245,0.06)] light:border-[rgba(17,24,39,0.08)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Skills"
          subtitle="Languages, frameworks, tools, and fundamentals I build with"
        />

        <div className="border-b border-[rgba(238,240,245,0.08)] light:border-[rgba(17,24,39,0.09)]">
          {skillCategories.map((category, catIndex) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: catIndex * 0.05, ease: EASE }}
                className="border-t border-[rgba(238,240,245,0.08)] light:border-[rgba(17,24,39,0.09)] py-6 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-8 items-baseline"
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    size={16}
                    strokeWidth={1.5}
                    className="text-surface-500 light:text-surface-600 shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-base font-medium text-surface-100 light:text-surface-900">
                    {category.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="font-mono text-xs sm:text-[13px] px-3 py-1.5 rounded-md bg-surface-900 light:bg-surface-50 border border-[rgba(238,240,245,0.09)] light:border-[rgba(17,24,39,0.1)] text-surface-300 light:text-surface-700"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
