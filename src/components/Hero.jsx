import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { personalInfo } from "../data/personalInfo";

const EASE_OUT_QUART = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[min(100vh,900px)] flex items-center pt-28 pb-16 md:pt-32 md:pb-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-10 lg:gap-16 items-center">
          {/* Left — Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_QUART }}
          >
            <p className="font-mono text-xs text-surface-400 light:text-surface-600 mb-4">
              {personalInfo.university} · {personalInfo.location}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-[-0.03em] text-surface-100 light:text-surface-950">
              {personalInfo.name}
            </h1>

            <p className="text-lg md:text-xl text-primary-400 light:text-primary-600 font-medium mt-3 leading-snug">
              {personalInfo.role}
            </p>

            <p className="text-surface-400 light:text-surface-600 text-base md:text-lg leading-relaxed mt-5 max-w-[36rem]">
              {personalInfo.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                <span>View projects</span>
                <ArrowRight size={16} strokeWidth={1.5} />
              </a>
              <a href="#contact" className="btn-secondary">
                Get in touch
              </a>
            </div>
          </motion.div>

          {/* Right — Profile Photo (visible on all viewports) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_QUART }}
            className="flex justify-start md:justify-end"
          >
            <div className="p-2 rounded-2xl card-dark w-full max-w-[240px] sm:max-w-[280px] lg:max-w-[340px]">
              <div className="rounded-lg overflow-hidden aspect-[3/4] w-full bg-surface-800 light:bg-surface-100">
                <img
                  src="/images/profile.jpg"
                  alt={personalInfo.name}
                  className="w-full h-full object-cover object-[center_25%]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
