"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import {
  SectionHeader,
  StaggerContainer,
  StaggerItem,
} from "./animations/MotionPrimitives";
import { SpiderWebSvg } from "./animations/SpiderWebDecor";

export function Projects() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative w-full bg-white dark:bg-[#09090b] text-gray-900 dark:text-gray-100 py-16 md:py-20 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-gray-100 dark:border-white/10 transition-colors duration-300"
    >
      <SpiderWebSvg className="absolute -right-24 top-0 w-[420px] h-[420px] md:w-[620px] md:h-[620px] text-gray-900 dark:text-white opacity-[0.04] dark:opacity-[0.05] pointer-events-none" />

      <SectionHeader eyebrow="Featured Works" title="PROJECTS." />

      <StaggerContainer
        className="max-w-5xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10"
        staggerDelay={0.1}
      >
        {projects.map((project) => (
          <StaggerItem key={project.id}>
            <motion.article
              whileHover={prefersReduced ? undefined : { y: -6 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="group h-full bg-white dark:bg-[#141417] rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-lg hover:border-[#a31515]/30 dark:hover:border-[#ef4444]/40 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#a31515] dark:text-[#ef4444] mb-1">
                      {project.category}
                    </p>
                    <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-gray-900 dark:text-white group-hover:text-[#a31515] dark:group-hover:text-[#ef4444] transition-colors">
                      {project.name}
                    </h3>
                  </div>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} live website`}
                    className="p-2 rounded-lg text-gray-400 hover:text-[#a31515] dark:hover:text-[#ef4444] hover:bg-[#a31515]/5 dark:hover:bg-white/5 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  {project.description}
                </p>

                <ul className="space-y-1.5 text-xs sm:text-[13px] text-gray-600 dark:text-gray-300 mb-5">
                  {project.contributions.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#a31515] dark:text-[#ef4444] font-bold mt-0.5">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="border-t border-gray-100 dark:border-white/10 pt-4 flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 px-2.5 py-1 text-[11px] font-bold uppercase text-gray-600 dark:text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#a31515] dark:text-[#ef4444] hover:text-[#7a0f0f] dark:hover:text-red-300 transition-colors"
                >
                  Live Demo
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
