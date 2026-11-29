"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { SpiderIconSvg } from "./SpiderWebDecor";

interface FadeInUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FadeInUp({ children, delay = 0, className = "" }: FadeInUpProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.06,
}: StaggerContainerProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  showSpiderIcon?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  showSpiderIcon = false,
}: SectionHeaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <FadeInUp className="text-center mb-12 md:mb-14 relative z-10">
      <div className="inline-flex items-center justify-center gap-2 mb-2">
        {showSpiderIcon && (
          <SpiderIconSvg className="w-4 h-4 text-[#a31515] dark:text-[#ef4444] shrink-0" />
        )}
        <p className="text-[11px] md:text-xs font-bold tracking-[0.22em] uppercase text-[#a31515] dark:text-[#ef4444]">
          {eyebrow}
        </p>
      </div>
      <h2 className="text-4xl sm:text-5xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white spider-title-shadow">
        {title}
      </h2>
      {prefersReduced ? (
        <div className="w-12 h-1 bg-[#a31515] mx-auto mt-3 rounded-full" />
      ) : (
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="w-12 h-1 bg-[#a31515] mx-auto mt-3 rounded-full origin-center"
        />
      )}
    </FadeInUp>
  );
}
