import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export default function AnimatedCounter({ value, suffix = "", duration = 1.2 }) {
  const target = Number.parseInt(value, 10);
  const safeTarget = Number.isFinite(target) && target > 0 ? target : 0;
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [animatedCount, setAnimatedCount] = useState(0);

  useEffect(() => {
    if (!isInView || safeTarget === 0 || shouldReduceMotion) return undefined;

    let rafId = null;
    let startTime = null;
    const durationMs = Math.max(200, duration * 1000);

    const step = (now) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setAnimatedCount(Math.round(safeTarget * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [isInView, safeTarget, duration, shouldReduceMotion]);

  const displayed = shouldReduceMotion || safeTarget === 0 ? safeTarget : animatedCount;

  return (
    <span
      ref={ref}
      className="font-mono text-2xl sm:text-3xl font-medium tabular-nums tracking-[-0.02em] text-surface-100 light:text-surface-950"
    >
      {displayed}
      {suffix}
    </span>
  );
}
