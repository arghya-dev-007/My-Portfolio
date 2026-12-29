import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { navLinks } from "../data/navigation";
import { personalInfo } from "../data/personalInfo";
import { useScrollSpy } from "../hooks/useScrollSpy";
import { useTheme } from "../hooks/useTheme";

const EASE_OUT_QUART = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const sectionIds = navLinks.map((link) => link.href.replace("#", ""));
  const activeSection = useScrollSpy(sectionIds, 120);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: EASE_OUT_QUART }}
      className="fixed top-4 md:top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto rounded-full px-2 py-1.5 md:px-3 md:py-1.5 flex items-center justify-between gap-2 bg-surface-900/90 border border-[rgba(238,240,245,0.1)] light:bg-white/92 light:border-[rgba(17,24,39,0.1)] backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.28)] light:shadow-[0_2px_10px_rgba(17,24,39,0.06)] transition-colors"
      >
        <div className="flex items-center">
          {/* Logo */}
          <a
            href="#home"
            className="font-display text-base md:text-lg font-semibold ml-3 mr-4 md:mr-6 tracking-[-0.02em] text-surface-100 light:text-surface-950 hover:opacity-80 transition-opacity rounded-full"
          >
            {personalInfo.firstName}
            <span className="text-primary-400 light:text-primary-600">.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                    isActive
                      ? "text-surface-100 light:text-surface-950"
                      : "text-surface-400 hover:text-surface-100 hover:bg-surface-800/60 light:text-surface-600 light:hover:text-surface-950 light:hover:bg-surface-100"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav-pill"
                      className="absolute inset-0 rounded-full bg-surface-800 border border-[rgba(238,240,245,0.09)] light:bg-surface-100 light:border-[rgba(17,24,39,0.09)]"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-1 ml-1">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-11 h-11 inline-flex items-center justify-center rounded-full text-surface-300 hover:text-surface-100 hover:bg-surface-800 light:text-surface-600 light:hover:text-surface-950 light:hover:bg-surface-100 transition-colors cursor-pointer"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? (
                <Sun size={18} strokeWidth={1.5} />
              ) : (
                <Moon size={18} strokeWidth={1.5} />
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="w-11 h-11 inline-flex items-center justify-center rounded-full text-surface-300 hover:text-surface-100 hover:bg-surface-800 light:text-surface-600 light:hover:text-surface-950 light:hover:bg-surface-100 transition-colors cursor-pointer"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X size={18} strokeWidth={1.5} />
              ) : (
                <Menu size={18} strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE_OUT_QUART }}
            className="absolute top-full mt-3 left-4 right-4 md:hidden overflow-hidden rounded-2xl pointer-events-auto bg-surface-900/96 border border-[rgba(238,240,245,0.1)] light:bg-white/96 light:border-[rgba(17,24,39,0.1)] backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.36)] light:shadow-[0_8px_24px_rgba(17,24,39,0.08)]"
          >
            <div className="p-2 flex flex-col gap-0.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={handleLinkClick}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center px-4 min-h-11 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-surface-800 text-surface-100 light:bg-surface-100 light:text-surface-950"
                        : "text-surface-300 hover:bg-surface-800/60 hover:text-surface-100 light:text-surface-600 light:hover:bg-surface-100 light:hover:text-surface-950"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
