"use client";

import { motion, useReducedMotion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import {
  SectionHeader,
  StaggerContainer,
  StaggerItem,
} from "./animations/MotionPrimitives";
import { SpiderWebSvg } from "./animations/SpiderWebDecor";
import { SkillIcon } from "./SkillIcon";

export function Skills() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative w-full bg-white dark:bg-[#09090b] text-gray-900 dark:text-gray-100 py-16 md:py-20 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-gray-100 dark:border-white/10 transition-colors duration-300"
    >
      {/* Centered watermark spiderweb */}
      <SpiderWebSvg className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] md:w-[760px] md:h-[760px] text-gray-900 dark:text-white opacity-[0.03] dark:opacity-[0.04] pointer-events-none" />

      <SectionHeader eyebrow="Arsenal & Expertise" title="TECHNICAL SKILLS." />

      <StaggerContainer
        className="max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10"
        staggerDelay={0.07}
      >
        {skillCategories.map((category) => (
          <StaggerItem key={category.id}>
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -4 }}
              transition={{ duration: 0.2 }}
              className="h-full bg-white dark:bg-[#141417] rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-md hover:border-[#a31515]/25 dark:hover:border-[#ef4444]/40 transition-all duration-300 p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#a31515] dark:bg-[#ef4444] shrink-0" />
                  <h3 className="text-sm sm:text-base font-black uppercase tracking-tight text-gray-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>
                <span className="rounded-full border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 shrink-0">
                  {category.shortLabel}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-200/80 dark:border-white/10 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#a31515]/40 hover:text-[#a31515] dark:hover:border-[#ef4444]/50 dark:hover:text-[#ef4444] transition-colors"
                  >
                    <SkillIcon
                      iconKey={skill.iconKey}
                      className="w-3.5 h-3.5 text-[#a31515]/80 dark:text-[#ef4444] shrink-0"
                    />
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
