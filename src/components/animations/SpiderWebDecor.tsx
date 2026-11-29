interface SvgProps {
  className?: string;
}

// Deterministic pseudo-random helper so SSR and client hydration match 100%
function jitter(seed: number, amplitude: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return ((x - Math.floor(x)) - 0.5) * 2 * amplitude;
}

const SPOKE_COUNT = 18;
const RINGS = [26, 46, 70, 98, 128, 156];

export function SpiderWebSvg({ className = "" }: SvgProps) {
  const cx = 200;
  const cy = 200;

  // Build organic, slightly uneven spoke angles and spiky outer lengths
  const spokes = Array.from({ length: SPOKE_COUNT }, (_, i) => {
    const baseAngle = (i * 2 * Math.PI) / SPOKE_COUNT - Math.PI / 2;
    const angle = baseAngle + jitter(i + 1, 0.065);
    const outerLen = 172 + jitter(i + 41, 24);
    const midLen = outerLen * 0.55;
    const midAngle = angle + jitter(i + 73, 0.025);
    return {
      angle,
      outerLen,
      xEnd: cx + outerLen * Math.cos(angle),
      yEnd: cy + outerLen * Math.sin(angle),
      xMid: cx + midLen * Math.cos(midAngle),
      yMid: cy + midLen * Math.sin(midAngle),
      // Secondary sketchy fork/double-line near outer tip
      forkX: cx + (outerLen - 22) * Math.cos(angle + jitter(i + 99, 0.04)),
      forkY: cy + (outerLen - 22) * Math.sin(angle + jitter(i + 99, 0.04)),
    };
  });

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Dense sketchy center hub */}
        <circle cx={cx} cy={cy} r="5.5" fill="currentColor" opacity="0.65" />
        <circle cx={cx} cy={cy} r="11" strokeWidth="1.6" opacity="0.7" />

        {/* Jagged, sketchy radial spokes (primary + faint offset sketch line) */}
        {spokes.map((s, idx) => {
          const dMain = `M ${cx} ${cy} Q ${s.xMid.toFixed(1)} ${s.yMid.toFixed(1)} ${s.xEnd.toFixed(1)} ${s.yEnd.toFixed(1)}`;
          const offX = jitter(idx + 200, 3.2);
          const offY = jitter(idx + 300, 3.2);
          const dSketch = `M ${(cx + offX * 0.4).toFixed(1)} ${(cy + offY * 0.4).toFixed(1)} Q ${(s.xMid + offX).toFixed(1)} ${(s.yMid + offY).toFixed(1)} ${s.forkX.toFixed(1)} ${s.forkY.toFixed(1)}`;
          return (
            <g key={`spoke-${idx}`}>
              <path d={dMain} strokeWidth="1.9" opacity="0.92" />
              <path d={dSketch} strokeWidth="0.95" opacity="0.6" />
            </g>
          );
        })}

        {/* Multi-strand sketchy sagging web arcs between spokes */}
        {RINGS.map((baseR, rIdx) =>
          spokes.map((s1, i) => {
            const s2 = spokes[(i + 1) % SPOKE_COUNT];
            const r1 = baseR + jitter(rIdx * 31 + i, 5.5);
            const r2 = baseR + jitter(rIdx * 31 + ((i + 1) % SPOKE_COUNT), 5.5);

            // Clamp so arcs stay inside spoke tips
            const cr1 = Math.min(r1, s1.outerLen - 12);
            const cr2 = Math.min(r2, s2.outerLen - 12);

            const x1 = cx + cr1 * Math.cos(s1.angle);
            const y1 = cy + cr1 * Math.sin(s1.angle);
            const x2 = cx + cr2 * Math.cos(s2.angle);
            const y2 = cy + cr2 * Math.sin(s2.angle);

            const midA =
              s2.angle > s1.angle
                ? (s1.angle + s2.angle) / 2
                : (s1.angle + s2.angle + Math.PI * 2) / 2;
            const sag = 0.78 + jitter(rIdx * 17 + i, 0.06);
            const ctrlX = cx + ((cr1 + cr2) / 2) * sag * Math.cos(midA);
            const ctrlY = cy + ((cr1 + cr2) / 2) * sag * Math.sin(midA);

            // Second faint sketchy strand slightly offset
            const ctrlX2 = ctrlX + jitter(rIdx * 53 + i, 3.5);
            const ctrlY2 = ctrlY + jitter(rIdx * 67 + i, 3.5);

            return (
              <g key={`ring-${rIdx}-${i}`}>
                <path
                  d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`}
                  strokeWidth={rIdx > 3 ? "1.35" : "1.15"}
                  opacity={0.85 - rIdx * 0.04}
                />
                {rIdx >= 1 && (
                  <path
                    d={`M ${(x1 + jitter(i + rIdx, 1.5)).toFixed(1)} ${(y1 + jitter(i + rIdx + 5, 1.5)).toFixed(1)} Q ${ctrlX2.toFixed(1)} ${ctrlY2.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`}
                    strokeWidth="0.75"
                    opacity="0.52"
                  />
                )}
              </g>
            );
          })
        )}
      </g>
    </svg>
  );
}

export function SpiderIconSvg({ className = "" }: SvgProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Stylized Spider Emblem */}
      <path d="M12 7.5c-1.2 0-2.1 1-2.1 2.2 0 .6.2 1.2.6 1.6-.8.6-1.3 1.7-1.3 2.9 0 1.8 1.2 3.3 2.8 3.3s2.8-1.5 2.8-3.3c0-1.2-.5-2.3-1.3-2.9.4-.4.6-1 .6-1.6 0-1.2-.9-2.2-2.1-2.2z" />
      <path
        d="M9.8 10.5L6.5 8 4 4.5M9.5 12L5.5 11 3 8.5M9.6 13.8L5.8 15 3.5 18.5M10.4 15.3L7.5 18.5 6.5 21.5M14.2 10.5L17.5 8 20 4.5M14.5 12L18.5 11 21 8.5M14.4 13.8L18.2 15 20.5 18.5M13.6 15.3L16.5 18.5 17.5 21.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
