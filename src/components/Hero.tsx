"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Download, ArrowDownRight } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { SpiderIconSvg, SpiderWebSvg } from "./animations/SpiderWebDecor";

export function Hero() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const targetRef = useRef({ x: 0, y: 0, active: false });
  const currentRef = useRef({ x: 0, y: 0, radius: 0 });
  const [maskState, setMaskState] = useState({ x: 0, y: 0, radius: 0 });
  const [mobileUnmasked, setMobileUnmasked] = useState(false);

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
      className="relative w-full min-h-screen overflow-hidden flex items-start md:items-center justify-center bg-white dark:bg-[#09090b] md:cursor-crosshair pt-20 md:pt-16 transition-colors duration-300"
    >
      {/* ================= DESKTOP VIEW (UNCHANGED LAYOUT + DARK MODE SUPPORT) ================= */}
      <div
        ref={stageRef}
        className="hidden md:block absolute inset-0 pointer-events-none"
      >
        {/* Bottom Identity Layer (Developer Face — 5% smaller than Spider-Man image) */}
        <div className="absolute inset-0 flex items-end justify-center bg-white dark:bg-[#09090b] z-10 transition-colors duration-300">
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
          className="absolute inset-0 flex items-end justify-center bg-white dark:bg-[#09090b] z-20 transition-colors duration-300"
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

      {/* Corner Spiderwebs with gentle pulse */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { scale: [1, 1.03, 1], opacity: [0.15, 0.22, 0.15] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-0 w-36 h-36 sm:w-52 sm:h-52 md:w-[380px] md:h-[380px] text-gray-800 dark:text-white/40 -translate-x-1/4 -translate-y-1/4 pointer-events-none z-25"
      >
        <SpiderWebSvg className="w-full h-full" />
      </motion.div>
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { scale: [1, 1.03, 1], opacity: [0.15, 0.22, 0.15] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-0 right-0 w-40 h-40 sm:w-56 sm:h-56 md:w-[460px] md:h-[460px] text-gray-800 dark:text-white/40 translate-x-1/4 translate-y-1/4 pointer-events-none z-25"
      >
        <SpiderWebSvg className="w-full h-full" />
      </motion.div>

      {/* Desktop Left-aligned Hero Typography & CTAs */}
      <div className="hidden md:block relative z-30 w-full max-w-7xl mx-auto px-6 md:px-16 lg:px-24 py-12">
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
            className="text-[#a31515] dark:text-[#ef4444] text-xs md:text-sm font-bold tracking-[0.22em] uppercase mb-3"
          >
            {personalInfo.eyebrow}
          </motion.p>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl font-black italic uppercase tracking-tighter leading-[0.95] text-gray-900 dark:text-white spider-title-shadow mb-5"
          >
            {personalInfo.firstName}
            <br />
            {personalInfo.lastName}.
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-medium leading-relaxed max-w-md mb-7"
          >
            Building modern, scalable, responsive web applications with{" "}
            <span className="font-bold text-gray-900 dark:text-white">Next.js</span>,{" "}
            <span className="font-bold text-gray-900 dark:text-white">React</span>,{" "}
            <span className="font-bold text-gray-900 dark:text-white">Node.js</span>,{" "}
            <span className="font-bold text-gray-900 dark:text-white">Tailwind CSS</span> &amp;{" "}
            <span className="font-bold text-gray-900 dark:text-white">PostgreSQL</span>.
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
              className="inline-flex items-center gap-2 text-white bg-gray-900 hover:bg-black dark:bg-white dark:text-gray-950 dark:hover:bg-gray-200 px-6 py-3.5 rounded-lg font-bold text-xs sm:text-sm tracking-wide transition-colors duration-300 hover:shadow-[0_10px_20px_rgba(0,0,0,0.25)] uppercase"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* ================= MOBILE VIEW (TEXT-FIRST + FLUSH BOTTOM PORTRAIT) ================= */}
      <div className="md:hidden relative z-30 w-full min-h-[calc(100vh-5rem)] max-w-md mx-auto px-5 pt-4 flex flex-col justify-between">
        {/* Top: Clean Left-Aligned Editorial Header & CTAs */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full text-left"
        >
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="w-5 h-0.5 bg-[#a31515] rounded-full" />
            <p className="text-[#a31515] dark:text-[#ef4444] text-[11px] font-bold tracking-[0.2em] uppercase">
              {personalInfo.eyebrow}
            </p>
          </div>

          <h1 className="text-[44px] sm:text-5xl font-black italic uppercase tracking-tighter leading-[0.92] text-gray-900 dark:text-white spider-title-shadow mb-3.5">
            {personalInfo.firstName}
            <br />
            {personalInfo.lastName}.
          </h1>

          <p className="text-sm text-gray-600 dark:text-gray-300 font-medium leading-relaxed mb-5">
            Building modern, scalable web applications with{" "}
            <span className="font-bold text-gray-900 dark:text-white">Next.js</span>,{" "}
            <span className="font-bold text-gray-900 dark:text-white">React</span>,{" "}
            <span className="font-bold text-gray-900 dark:text-white">Node.js</span>,{" "}
            <span className="font-bold text-gray-900 dark:text-white">Tailwind CSS</span> &amp;{" "}
            <span className="font-bold text-gray-900 dark:text-white">PostgreSQL</span>.
          </p>

          <div className="grid grid-cols-2 gap-3 w-full">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-1.5 bg-[#a31515] hover:bg-[#7a0f0f] text-white px-4 py-3.5 rounded-xl font-bold text-xs tracking-wide uppercase transition-colors shadow-[0_6px_16px_rgba(163,21,21,0.3)]"
            >
              Explore Work
              <ArrowDownRight className="w-4 h-4 shrink-0" />
            </a>

            <a
              href={personalInfo.resumePath}
              download={personalInfo.resumeFilename}
              className="inline-flex items-center justify-center gap-1.5 text-white bg-gray-900 hover:bg-black dark:bg-white dark:text-gray-950 dark:hover:bg-gray-200 px-4 py-3.5 rounded-xl font-bold text-xs tracking-wide uppercase transition-colors shadow-sm"
            >
              <Download className="w-4 h-4 shrink-0" />
              Resume
            </a>
          </div>
        </motion.div>

        {/* Bottom: Flush Full-Width Interactive Spider-Man / Aditya Portrait */}
        <motion.button
          type="button"
          onClick={() => setMobileUnmasked((prev) => !prev)}
          aria-pressed={mobileUnmasked}
          aria-label={
            mobileUnmasked
              ? "Show Spider-Man mask"
              : "Tap to unmask and reveal Aditya Sulekar"
          }
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-[390px] sm:h-[420px] mt-4 flex items-end justify-center cursor-pointer focus:outline-none"
        >
          {/* Soft crimson aura behind portrait */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 50% 60%, rgba(163,21,21,0.12) 0%, transparent 65%)",
            }}
          />

          {/* Bottom Identity Layer (5% smaller) */}
          <div className="absolute inset-0 flex items-end justify-center z-10">
            <Image
              src={personalInfo.faceImage}
              alt="Aditya Sulekar — Full-Stack Developer"
              width={736}
              height={736}
              priority
              className="h-full w-auto max-w-none object-contain object-bottom select-none scale-95 origin-bottom"
            />
          </div>

          {/* Top Mask Layer (100% opaque backdrop when masked, 20% Spider-Man on tap) */}
          <motion.div
            animate={{ opacity: mobileUnmasked ? 0.2 : 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 flex items-end justify-center z-20 transition-colors duration-300 ${
              mobileUnmasked ? "bg-transparent" : "bg-white dark:bg-[#09090b]"
            }`}
          >
            <Image
              src={personalInfo.heroImage}
              alt="Spider-Man themed hero visual"
              width={736}
              height={736}
              priority
              className="h-full w-auto max-w-none object-contain object-bottom select-none"
            />
          </motion.div>

          {/* Identity Toggle Pill */}
          <span className="relative z-30 mb-3 ml-auto mr-1 inline-flex items-center gap-1.5 rounded-full bg-gray-950/90 backdrop-blur-sm text-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider shadow-lg border border-white/10">
            <SpiderIconSvg className="w-3 h-3 text-[#ef4444]" />
            {mobileUnmasked ? "Mask On" : "Tap to Unmask"}
          </span>
        </motion.button>
      </div>
    </section>
  );
}
