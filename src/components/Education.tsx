"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { educationList } from "@/data/education";
import {
  SectionHeader,
  StaggerContainer,
  StaggerItem,
} from "./animations/MotionPrimitives";

export function Education() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="education"
      className="relative w-full bg-gray-50 dark:bg-[#0f0f12] text-gray-900 dark:text-gray-100 py-16 md:py-20 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-gray-100 dark:border-white/10 transition-colors duration-300"
    >
      <SectionHeader eyebrow="Academic Background" title="EDUCATION." />

      <StaggerContainer
        className="max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10"
        staggerDelay={0.1}
      >
        {educationList.map((edu) => (
          <StaggerItem key={edu.degree}>
            <motion.article
              whileHover={prefersReduced ? undefined : { y: -4 }}
              transition={{ duration: 0.22 }}
              className="h-full bg-white dark:bg-[#141417] rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-md hover:border-[#a31515]/25 dark:hover:border-[#ef4444]/40 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-[#a31515] dark:text-[#ef4444] text-xs font-bold uppercase tracking-wider mb-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>{edu.statusOrYear}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-gray-900 dark:text-white mb-1">
                  {edu.degree}
                </h3>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-gray-500 dark:text-gray-400 mb-4">
                  <span className="text-gray-800 dark:text-gray-200 font-bold">
                    {edu.university}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    {edu.location}
                  </span>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  {edu.details}
                </p>
              </div>

              {edu.coursework && edu.coursework.length > 0 && (
                <div className="border-t border-gray-100 dark:border-white/10 pt-4">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2">
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-md border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 px-2.5 py-1 text-[11px] font-bold text-gray-600 dark:text-gray-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
