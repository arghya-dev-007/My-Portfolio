import { useEffect, useRef, useState } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { personalInfo } from "../data/personalInfo";
import { useTheme } from "../hooks/useTheme";

const EASE_OUT_QUART = [0.22, 1, 0.36, 1];
const WIPE_DURATION = 0.72;

// 4-vertex parallel diagonal polygons (40% slant matching the window shadow angle)
const FULL_CLIP = "polygon(0% 0%, 140% 0%, 100% 100%, -40% 100%)";
const DARK_START_CLIP = "polygon(-40% 0%, 0% 0%, -40% 100%, -80% 100%)";
const LIGHT_START_CLIP = "polygon(140% 0%, 180% 0%, 140% 100%, 100% 100%)";

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const shouldReduceMotion = useReducedMotion();

  // Freeze initial visual state so React never fights imperative wipe animations
  const [initialIsDark] = useState(isDark);

  const darkLayerRef = useRef(null);
  const lightLayerRef = useRef(null);
  const beamRef = useRef(null);
  const prevIsDarkRef = useRef(isDark);

  useEffect(() => {
    const prevIsDark = prevIsDarkRef.current;
    if (prevIsDark === isDark) return undefined;
    prevIsDarkRef.current = isDark;

    const incomingEl = isDark ? darkLayerRef.current : lightLayerRef.current;
    const outgoingEl = isDark ? lightLayerRef.current : darkLayerRef.current;
    const beamEl = beamRef.current;

    if (!incomingEl || !outgoingEl) return undefined;

    if (shouldReduceMotion) {
      incomingEl.style.zIndex = "20";
      incomingEl.style.opacity = "1";
      incomingEl.style.clipPath = FULL_CLIP;
      incomingEl.style.transform = "scale(1)";

      outgoingEl.style.zIndex = "10";
      outgoingEl.style.opacity = "0";
      outgoingEl.style.clipPath = FULL_CLIP;
      outgoingEl.style.transform = "scale(1)";

      if (beamEl) {
        beamEl.style.opacity = "0";
      }
      return undefined;
    }

    const startClip = isDark ? DARK_START_CLIP : LIGHT_START_CLIP;
    const controls = [];

    incomingEl.style.zIndex = "20";
    incomingEl.style.opacity = "1";
    outgoingEl.style.zIndex = "10";
    outgoingEl.style.clipPath = FULL_CLIP;
    outgoingEl.style.opacity = "1";

    const incomingControl = animate(
      incomingEl,
      {
        clipPath: [startClip, FULL_CLIP],
        scale: [1.06, 1],
      },
      { duration: WIPE_DURATION, ease: EASE_OUT_QUART }
    );
    controls.push(incomingControl);

    controls.push(
      animate(
        outgoingEl,
        {
          scale: [1, 0.97],
          opacity: [1, 0.85],
        },
        { duration: WIPE_DURATION, ease: EASE_OUT_QUART }
      )
    );

    let cancelled = false;
    incomingControl.then(() => {
      if (cancelled) return;
      outgoingEl.style.opacity = "0";
      outgoingEl.style.transform = "scale(1)";
    });

    if (beamEl) {
      beamEl.style.background = isDark
        ? "linear-gradient(90deg, transparent, rgba(254, 243, 199, 0.42), transparent)"
        : "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent)";

      controls.push(
        animate(
          beamEl,
          {
            x: isDark ? ["-140%", "440%"] : ["440%", "-140%"],
            opacity: [0, 0.75, 0],
          },
          { duration: WIPE_DURATION, ease: EASE_OUT_QUART, times: [0, 0.35, 1] }
        )
      );
    }

    return () => {
      cancelled = true;
      controls.forEach((ctrl) => ctrl.stop());
    };
  }, [isDark, shouldReduceMotion]);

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

          {/* Right — Dual-theme portrait with diagonal sunlit-aperture wipe */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_QUART }}
            className="flex justify-start md:justify-end"
          >
            <div className="p-2 rounded-2xl card-dark w-full max-w-[240px] sm:max-w-[280px] lg:max-w-[340px]">
              <div className="relative rounded-lg overflow-hidden aspect-[3/4] w-full bg-surface-800 light:bg-surface-100">
                {/* Dark-mode portrait (warm sunlit wall + diagonal shadows) */}
                <div
                  ref={darkLayerRef}
                  className="absolute inset-0 will-change-[clip-path,transform,opacity]"
                  style={{
                    zIndex: initialIsDark ? 20 : 10,
                    opacity: initialIsDark ? 1 : 0,
                    clipPath: FULL_CLIP,
                    transform: "scale(1)",
                  }}
                >
                  <img
                    src="/images/hero-dark.jpg"
                    alt={isDark ? personalInfo.name : ""}
                    aria-hidden={!isDark}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </div>

                {/* Light-mode portrait (clean archival-paper studio backdrop) */}
                <div
                  ref={lightLayerRef}
                  className="absolute inset-0 will-change-[clip-path,transform,opacity]"
                  style={{
                    zIndex: initialIsDark ? 10 : 20,
                    opacity: initialIsDark ? 0 : 1,
                    clipPath: FULL_CLIP,
                    transform: "scale(1)",
                  }}
                >
                  <img
                    src="/images/hero-light.jpg"
                    alt={!isDark ? personalInfo.name : ""}
                    aria-hidden={isDark}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </div>

                {/* Angled light-edge beam (runs once per theme toggle) */}
                <div
                  ref={beamRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/4 z-30 -skew-x-[17deg] opacity-0 will-change-[transform,opacity]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
