"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import clsx from "clsx";
import { personalInfo } from "@/data/personal";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      aria-label="Primary Navigation"
      initial={prefersReduced ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-[#0d0d0d]/95 backdrop-blur-md border-white/10 py-3.5 shadow-lg"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          className={clsx(
            "text-2xl font-black tracking-tighter italic uppercase flex items-center transition-colors",
            scrolled ? "text-white" : "text-gray-900 dark:text-white"
          )}
        >
          <span className="text-[#dc2626]">A</span>
          <span>DITYA.</span>
        </a>

        {/* Desktop Nav Links + Theme Toggle */}
        <div className="hidden md:flex items-center gap-7 lg:gap-8">
          {navLinks.map((link) => {
            const isActive = activeId === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                className={clsx(
                  "relative text-xs font-bold uppercase tracking-[0.15em] transition-colors duration-300",
                  scrolled
                    ? isActive
                      ? "text-white"
                      : "text-gray-400 hover:text-white"
                    : isActive
                    ? "text-[#a31515] dark:text-[#ef4444]"
                    : "text-gray-600 hover:text-gray-950 dark:text-gray-400 dark:hover:text-white"
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReduced ? undefined : "nav-active-pill"}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute -bottom-1.5 left-0 w-full h-0.5 bg-[#dc2626] rounded-full"
                  />
                )}
              </a>
            );
          })}

          <ThemeToggle scrolled={scrolled} />
        </div>

        {/* Mobile Actions: Theme Toggle + Menu Button */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle scrolled={scrolled} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={clsx(
              "p-2 rounded-lg transition-colors cursor-pointer",
              scrolled
                ? "text-gray-300 hover:text-white hover:bg-white/10"
                : "text-gray-800 hover:text-[#a31515] hover:bg-black/5 dark:text-gray-200 dark:hover:text-white dark:hover:bg-white/10"
            )}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-[#0d0d0d]/95 backdrop-blur-md border-t border-white/10 shadow-xl"
          >
            <div className="px-6 py-5 space-y-3">
              {navLinks.map((link) => {
                const isActive = activeId === link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={clsx(
                      "block py-2 text-sm font-bold uppercase tracking-[0.15em] transition-colors",
                      isActive ? "text-[#ef4444]" : "text-gray-300 hover:text-white"
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href={personalInfo.resumePath}
                download={personalInfo.resumeFilename}
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center gap-2 bg-[#a31515] hover:bg-[#7a0f0f] text-white px-5 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
