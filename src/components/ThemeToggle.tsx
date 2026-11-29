"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import clsx from "clsx";

interface ThemeToggleProps {
  scrolled?: boolean;
}

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getIsDarkSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle({ scrolled = false }: ThemeToggleProps) {
  const prefersReduced = useReducedMotion();
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getIsDarkSnapshot,
    getServerSnapshot
  );

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={clsx(
        "relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border p-1 transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]",
        scrolled
          ? "bg-white/10 border-white/20 hover:border-white/40"
          : "bg-gray-200/80 dark:bg-white/10 border-gray-300 dark:border-white/20 hover:border-[#a31515]/50"
      )}
    >
      {/* Background icons */}
      <Sun className="w-3.5 h-3.5 text-amber-500 ml-0.5 pointer-events-none" />
      <Moon className="w-3.5 h-3.5 text-sky-400 ml-auto mr-0.5 pointer-events-none" />

      {/* Sliding thumb */}
      <motion.span
        layout
        transition={
          prefersReduced
            ? { duration: 0 }
            : { type: "spring", stiffness: 500, damping: 32 }
        }
        className={clsx(
          "absolute top-1 left-1 flex h-6 w-6 items-center justify-center rounded-full shadow-md transition-transform duration-200",
          isDark
            ? "translate-x-6 bg-[#a31515] text-white"
            : "translate-x-0 bg-white text-gray-900"
        )}
      >
        {isDark ? (
          <Moon className="w-3.5 h-3.5" />
        ) : (
          <Sun className="w-3.5 h-3.5 text-amber-500" />
        )}
      </motion.span>
    </button>
  );
}
