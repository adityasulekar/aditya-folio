"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, Calendar, Clock } from "lucide-react";
import { certifications } from "@/data/certifications";
import { FadeInUp, SectionHeader } from "./animations/MotionPrimitives";

export function Certifications() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="certifications"
      className="relative w-full bg-white dark:bg-[#09090b] text-gray-900 dark:text-gray-100 py-16 md:py-20 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-gray-100 dark:border-white/10 transition-colors duration-300"
    >
      <SectionHeader eyebrow="Verified Training" title="CERTIFICATION." />

      <div className="max-w-3xl w-full mx-auto relative z-10">
        {certifications.map((cert) => (
          <FadeInUp key={cert.title}>
            <motion.article
              whileHover={prefersReduced ? undefined : { y: -4 }}
              transition={{ duration: 0.22 }}
              className="bg-white dark:bg-[#141417] rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-md hover:border-[#a31515]/25 dark:hover:border-[#ef4444]/40 transition-all duration-300 p-6 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-[#a31515] dark:text-[#ef4444] text-xs font-bold uppercase tracking-wider mb-1.5">
                    <Award className="w-4 h-4" />
                    <span>{cert.organization}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-gray-900 dark:text-white">
                    {cert.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-3 py-1 text-xs font-bold text-gray-700 dark:text-gray-300">
                    <Calendar className="w-3.5 h-3.5 text-[#a31515] dark:text-[#ef4444]" />
                    {cert.date}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-3 py-1 text-xs font-bold text-gray-700 dark:text-gray-300">
                    <Clock className="w-3.5 h-3.5 text-[#a31515] dark:text-[#ef4444]" />
                    {cert.duration}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-100 dark:border-white/10 pt-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-2.5">
                  Covered Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {cert.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 px-3 py-1 text-xs font-bold text-gray-700 dark:text-gray-300 hover:border-[#a31515]/40 hover:text-[#a31515] dark:hover:border-[#ef4444]/50 dark:hover:text-[#ef4444] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          </FadeInUp>
        ))}
      </div>
    </section>
  );
}
