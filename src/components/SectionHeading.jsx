import { motion } from "framer-motion";

const EASE_OUT_QUART = [0.22, 1, 0.36, 1];

export default function SectionHeading({ title, subtitle, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: EASE_OUT_QUART }}
      className={`mb-10 md:mb-12 ${center ? "text-center" : ""}`}
    >
      <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-surface-100 light:text-surface-950">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2.5 text-sm md:text-base text-surface-400 light:text-surface-600 max-w-2xl leading-relaxed ${
            center ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
