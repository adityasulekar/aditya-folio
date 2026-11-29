"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { personalInfo } from "@/data/personal";
import { FadeInUp, StaggerContainer, StaggerItem } from "./animations/MotionPrimitives";
import { SpiderIconSvg, SpiderWebSvg } from "./animations/SpiderWebDecor";

export function About() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative w-full min-h-[85vh] bg-gray-50 dark:bg-[#0f0f12] text-gray-900 dark:text-gray-100 py-20 md:py-24 px-6 md:px-16 lg:px-24 flex items-center justify-center overflow-hidden transition-colors duration-300"
    >
      {/* Subtle background spiderwebs matching reference */}
      <SpiderWebSvg className="absolute -left-16 top-1/4 w-64 h-64 md:w-96 md:h-96 text-gray-900 dark:text-white opacity-[0.06] pointer-events-none" />
      <SpiderWebSvg className="absolute -right-12 top-1/3 w-56 h-56 md:w-80 md:h-80 text-gray-900 dark:text-white opacity-[0.06] pointer-events-none" />

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left: Bio & Primary Tech Stack */}
        <FadeInUp className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 mb-3">
            <SpiderIconSvg className="w-4 h-4 text-[#a31515] dark:text-[#ef4444]" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#a31515] dark:text-[#ef4444]">
              Behind The Mask
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white spider-title-shadow mb-6">
            {personalInfo.name}.
          </h2>

          <div className="space-y-4 text-gray-600 dark:text-gray-300 text-base md:text-[17px] leading-relaxed font-normal">
            {personalInfo.summaryParagraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="text-xs font-bold tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10 pb-2 mb-4">
              Primary Tech Stack
            </h3>
            <StaggerContainer className="flex flex-wrap gap-2.5" staggerDelay={0.05}>
              {personalInfo.primaryTechStack.map((tech) => (
                <StaggerItem key={tech}>
                  <span className="inline-block bg-white dark:bg-[#18181b] border border-gray-200 dark:border-white/10 shadow-sm rounded-lg px-4 py-2 text-xs sm:text-sm font-bold text-[#a31515] dark:text-[#ef4444] hover:border-[#a31515]/50 hover:-translate-y-0.5 transition-all">
                    {tech}
                  </span>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeInUp>

        {/* Right: Hanging circular portrait frame */}
        <FadeInUp
          delay={0.15}
          className="lg:col-span-5 flex flex-col items-center justify-center relative"
        >
          {/* Red web thread extending from top */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block w-[1.5px] h-28 bg-gradient-to-b from-transparent via-[#a31515]/70 to-[#a31515] -mt-28 origin-top"
          />

          <motion.div
            animate={
              prefersReduced
                ? undefined
                : { rotate: [-1.2, 1.2, -1.2] }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full border-4 border-[#a31515] shadow-xl overflow-hidden bg-gradient-to-b from-gray-100 to-gray-200 dark:from-[#1f1f24] dark:to-[#121215] shrink-0 origin-top"
          >
            <Image
              src={personalInfo.faceImage}
              alt="Aditya Sulekar — Full-Stack Developer"
              width={736}
              height={920}
              className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
        </FadeInUp>
      </div>
    </section>
  );
}
