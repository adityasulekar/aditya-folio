"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { experiences } from "@/data/experience";
import {
  FadeInUp,
  SectionHeader,
  StaggerContainer,
  StaggerItem,
} from "./animations/MotionPrimitives";
import { SpiderWebSvg } from "./animations/SpiderWebDecor";

export function Experience() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative w-full bg-gray-50 dark:bg-[#0f0f12] text-gray-900 dark:text-gray-100 py-16 md:py-20 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-gray-100 dark:border-white/10 transition-colors duration-300"
    >
      <SpiderWebSvg className="absolute -left-24 bottom-0 w-72 h-72 md:w-96 md:h-96 text-gray-900 dark:text-white opacity-[0.04] dark:opacity-[0.05] pointer-events-none" />

      <SectionHeader eyebrow="Professional Journey" title="EXPERIENCE." />

      <div className="max-w-5xl w-full mx-auto space-y-6 relative z-10">
        {experiences.map((exp, idx) => (
          <FadeInUp key={`${exp.company}-${idx}`}>
            <article className="bg-white dark:bg-[#141417] rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-md transition-all duration-300 p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-5 mb-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-[#a31515] dark:text-[#ef4444] text-xs font-bold uppercase tracking-wider mb-1.5">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>{exp.company}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-gray-900 dark:text-white">
                    {exp.position}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1.5">
                    {exp.description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#a31515]/10 dark:bg-[#ef4444]/15 border border-[#a31515]/20 dark:border-[#ef4444]/30 px-3.5 py-1 text-xs font-bold text-[#a31515] dark:text-[#ef4444]">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <StaggerContainer
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
                staggerDelay={0.08}
              >
                {exp.responsibilities.map((group) => (
                  <StaggerItem key={group.area}>
                    <motion.div
                      whileHover={prefersReduced ? undefined : { y: -3 }}
                      transition={{ duration: 0.2 }}
                      className="h-full rounded-xl bg-gray-50/80 dark:bg-white/[0.03] border border-gray-100 dark:border-white/10 hover:border-[#a31515]/25 dark:hover:border-[#ef4444]/40 p-4 sm:p-5 transition-colors"
                    >
                      <h4 className="text-xs font-black uppercase tracking-wider text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#a31515] dark:bg-[#ef4444]" />
                        {group.area}
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                        {group.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2">
                            <span className="text-[#a31515] dark:text-[#ef4444] font-bold mt-0.5">
                              •
                            </span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </article>
          </FadeInUp>
        ))}
      </div>
    </section>
  );
}
