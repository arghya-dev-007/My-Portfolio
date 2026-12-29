import { motion } from "framer-motion";
import { MapPin, GraduationCap, Target, Code2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import AnimatedCounter from "./AnimatedCounter";
import { personalInfo } from "../data/personalInfo";
import { education } from "../data/education";

const EASE_OUT_QUART = [0.22, 1, 0.36, 1];

export default function About() {
  const highlights = [
    {
      icon: GraduationCap,
      label: "Education",
      value: `${personalInfo.degree} in ${personalInfo.department}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: personalInfo.location,
    },
    {
      icon: Target,
      label: "Goal",
      value: "Full-Stack Software Developer",
    },
    {
      icon: Code2,
      label: "Focus",
      value: "Web Dev, DSA, Open Source",
    },
  ];

  const currentEducation = education[0];
  const profileRows = [
    { key: "degree", value: `${personalInfo.degree} ${personalInfo.department}` },
    { key: "university", value: personalInfo.university },
    { key: "term", value: currentEducation?.duration ?? "2024 — 2028" },
    { key: "location", value: personalInfo.location },
    { key: "focus", value: "Web Dev, DSA, Open Source" },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="About"
          subtitle="Background, academic focus, and how I approach software."
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Left — Bio & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, ease: EASE_OUT_QUART }}
          >
            <p className="text-surface-300 light:text-surface-700 text-base leading-relaxed mb-8 max-w-[40rem]">
              {personalInfo.aboutBio}
            </p>

            {/* Highlight cards */}
            <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-3 p-4 rounded-xl card-dark"
                >
                  <div className="p-2 rounded-lg bg-surface-800 light:bg-surface-100 text-surface-400 light:text-surface-600 shrink-0">
                    <item.icon size={16} strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-surface-500 light:text-surface-600 font-medium mb-1">
                      {item.label}
                    </p>
                    <p className="text-sm text-surface-200 light:text-surface-900 font-medium leading-snug">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Strengths */}
            <div className="mt-8">
              <h3 className="font-display text-sm font-medium text-surface-300 light:text-surface-700 mb-3">
                Strengths
              </h3>
              <div className="flex flex-wrap gap-2">
                {personalInfo.strengths.map((strength) => (
                  <span
                    key={strength}
                    className="px-3 py-1.5 text-sm rounded-md bg-surface-900 border border-[rgba(238,240,245,0.1)] text-surface-300 light:bg-white light:border-[rgba(17,24,39,0.1)] light:text-surface-700"
                  >
                    {strength}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Stats & Grounded Profile Summary */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_QUART }}
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {personalInfo.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 sm:p-5 rounded-xl card-dark"
                >
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                  />
                  <p className="mt-1.5 text-xs sm:text-sm text-surface-400 light:text-surface-600 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Profile summary panel */}
            <div className="mt-4 p-5 rounded-xl card-dark">
              <p className="font-mono text-xs text-surface-500 light:text-surface-600 mb-3">
                Profile snapshot
              </p>
              <dl className="divide-y divide-[rgba(238,240,245,0.07)] light:divide-[rgba(17,24,39,0.08)]">
                {profileRows.map((row) => (
                  <div
                    key={row.key}
                    className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                  >
                    <dt className="font-mono text-xs text-surface-500 light:text-surface-600 shrink-0">
                      {row.key}
                    </dt>
                    <dd className="text-sm text-surface-200 light:text-surface-900 sm:text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
