"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Download, ArrowDownRight } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { SpiderWebSvg } from "./animations/SpiderWebDecor";

export function Hero() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const targetRef = useRef({ x: 0, y: 0, active: false });
  const currentRef = useRef({ x: 0, y: 0, radius: 0 });
  const [maskState, setMaskState] = useState({ x: 0, y: 0, radius: 0 });

  useEffect(() => {
    if (prefersReduced) return;

    let frameId = 0;

    const tick = () => {
      const target = targetRef.current;
      const cur = currentRef.current;

      const targetRadius = target.active ? 320 : 0;
      // Smooth lag/delay trailing the cursor & expanding/closing the reveal
      cur.x += (target.x - cur.x) * 0.065;
      cur.y += (target.y - cur.y) * 0.065;
      cur.radius += (targetRadius - cur.radius) * 0.055;

      if (cur.radius > 0.5 || target.active) {
        setMaskState({
          x: cur.x,
          y: cur.y,
          radius: cur.radius,
        });
      } else if (cur.radius !== 0) {
        cur.radius = 0;
        setMaskState((prev) => (prev.radius === 0 ? prev : { ...prev, radius: 0 }));
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [prefersReduced]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nextX = e.clientX - rect.left;
    const nextY = e.clientY - rect.top;

    if (!targetRef.current.active && currentRef.current.radius === 0) {
      currentRef.current.x = nextX;
      currentRef.current.y = nextY;
    }

    targetRef.current = { x: nextX, y: nextY, active: true };
  };

  const handleMouseLeave = () => {
    targetRef.current.active = false;
  };

  // Large reveal area (320px radius), wide blurry feathered closing edges,
  // and 20% opacity (rgba(0,0,0,0.2)) of Spider-Man retained over the revealed face.
  const topMaskImage =
    maskState.radius > 0.5
      ? `radial-gradient(circle ${maskState.radius}px at ${maskState.x}px ${maskState.y}px, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 52%, rgba(0, 0, 0, 0.5) 75%, rgba(0, 0, 0, 0.85) 90%, rgba(0, 0, 0, 1) 100%)`
      : undefined;

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-screen overflow-hidden flex items-center justify-center bg-white cursor-crosshair pt-16"
    >
      {/* Centered Identity + Mask Stage */}
      <div ref={stageRef} className="absolute inset-0 pointer-events-none">
        {/* Bottom Identity Layer (Developer Face — 5% smaller than Spider-Man image) */}
        <div className="absolute inset-0 flex items-end justify-center bg-white z-10">
          <Image
            src={personalInfo.faceImage}
            alt="Aditya Sulekar — Full-Stack Developer"
            width={736}
            height={736}
            priority
            className="h-[88vh] sm:h-[92vh] w-auto max-w-none object-contain object-bottom select-none scale-95 origin-bottom"
          />
        </div>

        {/* Top Mask Layer (Spider-Man) with delayed, soft-blurred cursor reveal */}
        <div
          className="absolute inset-0 flex items-end justify-center bg-white z-20"
          style={
            prefersReduced || !topMaskImage
              ? undefined
              : {
                  WebkitMaskImage: topMaskImage,
                  maskImage: topMaskImage,
                }
          }
        >
          <Image
            src={personalInfo.heroImage}
            alt="Spider-Man themed hero visual for Aditya Sulekar"
            width={736}
            height={736}
            priority
            className="h-[88vh] sm:h-[92vh] w-auto max-w-none object-contain object-bottom select-none"
          />
        </div>
      </div>

      {/* Soft readability scrim on mobile */}
      <div
        className="absolute inset-0 z-25 pointer-events-none md:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.68) 52%, rgba(255,255,255,0.88) 100%)",
        }}
      />

      {/* Corner Spiderwebs with gentle pulse */}
      <motion.div
        animate={prefersReduced ? undefined : { scale: [1, 1.03, 1], opacity: [0.15, 0.22, 0.15] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-0 w-44 h-44 sm:w-64 sm:h-64 md:w-[380px] md:h-[380px] text-gray-800 -translate-x-1/4 -translate-y-1/4 pointer-events-none z-25"
      >
        <SpiderWebSvg className="w-full h-full" />
      </motion.div>
      <motion.div
        animate={prefersReduced ? undefined : { scale: [1, 1.03, 1], opacity: [0.15, 0.22, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-0 right-0 w-52 h-52 sm:w-72 sm:h-72 md:w-[460px] md:h-[460px] text-gray-800 translate-x-1/4 translate-y-1/4 pointer-events-none z-25"
      >
        <SpiderWebSvg className="w-full h-full" />
      </motion.div>

      {/* Left-aligned Hero Typography & CTAs */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-6 md:px-16 lg:px-24 py-12">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#a31515] text-xs md:text-sm font-bold tracking-[0.22em] uppercase mb-3"
          >
            {personalInfo.eyebrow}
          </motion.p>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.95] text-gray-900 spider-title-shadow mb-5"
          >
            {personalInfo.firstName}
            <br />
            {personalInfo.lastName}.
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="text-sm sm:text-base text-gray-700 font-medium leading-relaxed max-w-md mb-7 bg-white/60 md:bg-transparent backdrop-blur-[2px] md:backdrop-blur-none rounded-lg p-2.5 md:p-0"
          >
            Building modern, scalable, responsive web applications with{" "}
            <span className="font-bold text-gray-900">Next.js</span>,{" "}
            <span className="font-bold text-gray-900">React</span>,{" "}
            <span className="font-bold text-gray-900">Node.js</span>,{" "}
            <span className="font-bold text-gray-900">Tailwind CSS</span> &amp;{" "}
            <span className="font-bold text-gray-900">PostgreSQL</span>.
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#projects"
              whileHover={prefersReduced ? undefined : { y: -3, scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-[#a31515] hover:bg-[#7a0f0f] text-white px-7 sm:px-8 py-3.5 rounded-lg font-bold text-xs sm:text-sm tracking-wide transition-colors duration-300 hover:shadow-[0_10px_20px_rgba(163,21,21,0.4)] uppercase border border-[#a31515]"
            >
              Explore My Work
              <ArrowDownRight className="w-4 h-4" />
            </motion.a>

            <motion.a
              href={personalInfo.resumePath}
              download={personalInfo.resumeFilename}
              whileHover={prefersReduced ? undefined : { y: -3, scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2 text-white bg-gray-900 hover:bg-black px-6 py-3.5 rounded-lg font-bold text-xs sm:text-sm tracking-wide transition-colors duration-300 hover:shadow-[0_10px_20px_rgba(0,0,0,0.25)] uppercase"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
