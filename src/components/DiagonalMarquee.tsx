import { personalInfo } from "@/data/personal";
import { SpiderIconSvg } from "./animations/SpiderWebDecor";

export function DiagonalMarquee() {
  const repeatedItems = [...personalInfo.marqueeItems, ...personalInfo.marqueeItems];

  return (
    <section
      aria-label="Core Specialties"
      className="relative w-full h-[20vh] md:h-[28vh] bg-white dark:bg-[#09090b] overflow-hidden flex items-center justify-center z-40 border-y border-gray-100 dark:border-white/10 transition-colors duration-300"
    >
      {/* Top-left to bottom-right crimson ribbon */}
      <div className="absolute w-[115%] -rotate-3 bg-[#a31515] border-y-2 border-gray-950 py-2.5 md:py-3.5 shadow-lg">
        <div className="animate-marquee-left items-center">
          {[...repeatedItems, ...repeatedItems].map((item, idx) => (
            <div key={`r1-${idx}`} className="flex items-center shrink-0">
              <span className="text-white font-black italic uppercase tracking-wider text-sm sm:text-base md:text-xl px-4">
                {item}
              </span>
              <SpiderIconSvg className="w-5 h-5 md:w-6 md:h-6 text-gray-950/80 mx-2 shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom-left to top-right dark ribbon */}
      <div className="absolute w-[115%] rotate-3 bg-gray-950 border-y-2 border-[#a31515] py-2.5 md:py-3.5 shadow-lg">
        <div className="animate-marquee-right items-center">
          {[...repeatedItems, ...repeatedItems].map((item, idx) => (
            <div key={`r2-${idx}`} className="flex items-center shrink-0">
              <span className="text-[#ef4444] font-black italic uppercase tracking-wider text-sm sm:text-base md:text-xl px-4">
                {item}
              </span>
              <SpiderIconSvg className="w-5 h-5 md:w-6 md:h-6 text-white/70 mx-2 shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
