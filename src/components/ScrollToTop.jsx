import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: EASE }}
          onClick={scrollToTop}
          className="fixed bottom-5 right-5 z-40 w-11 h-11 inline-flex items-center justify-center rounded-lg bg-surface-900 light:bg-white border border-[rgba(238,240,245,0.14)] light:border-[rgba(17,24,39,0.14)] text-surface-200 light:text-surface-800 hover:bg-surface-800 light:hover:bg-surface-50 transition-colors cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} strokeWidth={1.5} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
