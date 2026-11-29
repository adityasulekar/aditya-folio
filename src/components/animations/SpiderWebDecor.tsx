interface SvgProps {
  className?: string;
}

// Deterministic pseudo-random helper so SSR and client hydration match 100%
function jitter(seed: number, amplitude: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return (x - Math.floor(x) - 0.5) * 2 * amplitude;
}

interface SpokeDef {
  deg: number;
  len: number;
  bend1: number;
  bend2: number;
  forkAt: number;
  forkAngle: number;
  forkLen: number;
}

// Hand-mapped spoke angles & lengths directly matching the uneven silhouette in the reference sketch
const UNEVEN_SPOKES: SpokeDef[] = [
  { deg: -96, len: 188, bend1: -3.5, bend2: 2.2, forkAt: 0.62, forkAngle: -0.05, forkLen: 0.91 }, // Top tall spike
  { deg: -72, len: 158, bend1: 2.8, bend2: -1.9, forkAt: 0.55, forkAngle: 0.04, forkLen: 0.85 },  // Upper-right short
  { deg: -48, len: 168, bend1: -2.4, bend2: 3.1, forkAt: 0.58, forkAngle: -0.04, forkLen: 0.92 }, // Upper-right corner
  { deg: -31, len: 174, bend1: 3.2, bend2: -2.5, forkAt: 0.65, forkAngle: 0.05, forkLen: 0.88 },  // Right-upper
  { deg: -18, len: 204, bend1: -4.0, bend2: 2.8, forkAt: 0.52, forkAngle: -0.04, forkLen: 0.95 }, // Right long spike 1
  { deg: -8, len: 198, bend1: 2.5, bend2: -3.4, forkAt: 0.60, forkAngle: 0.03, forkLen: 0.90 },   // Right long spike 2
  { deg: 3, len: 186, bend1: -2.1, bend2: 2.4, forkAt: 0.50, forkAngle: -0.05, forkLen: 0.87 },   // Right mid
  { deg: 17, len: 192, bend1: 3.4, bend2: -2.8, forkAt: 0.64, forkAngle: 0.04, forkLen: 0.93 },   // Right-lower
  { deg: 36, len: 176, bend1: -3.0, bend2: 2.1, forkAt: 0.55, forkAngle: -0.04, forkLen: 0.86 },  // Lower-right 1
  { deg: 54, len: 202, bend1: 4.2, bend2: -3.5, forkAt: 0.58, forkAngle: 0.05, forkLen: 0.94 },   // Bottom-right jagged leg
  { deg: 69, len: 196, bend1: -2.8, bend2: 3.6, forkAt: 0.62, forkAngle: -0.04, forkLen: 0.91 },  // Bottom-right long leg
  { deg: 85, len: 184, bend1: 3.1, bend2: -2.2, forkAt: 0.54, forkAngle: 0.03, forkLen: 0.89 },   // Bottom center-right
  { deg: 103, len: 162, bend1: -2.6, bend2: 1.8, forkAt: 0.60, forkAngle: -0.05, forkLen: 0.84 }, // Bottom center-left
  { deg: 121, len: 175, bend1: 3.5, bend2: -2.9, forkAt: 0.56, forkAngle: 0.04, forkLen: 0.90 },  // Bottom-left 1
  { deg: 138, len: 182, bend1: -3.2, bend2: 2.7, forkAt: 0.52, forkAngle: -0.04, forkLen: 0.88 }, // Bottom-left 2
  { deg: 155, len: 216, bend1: 4.5, bend2: -3.8, forkAt: 0.48, forkAngle: 0.04, forkLen: 0.96 },  // Far bottom-left longest spike
  { deg: 176, len: 180, bend1: -2.9, bend2: 2.3, forkAt: 0.61, forkAngle: -0.05, forkLen: 0.89 }, // Left horizontal
  { deg: 194, len: 172, bend1: 2.7, bend2: -2.1, forkAt: 0.57, forkAngle: 0.04, forkLen: 0.86 },  // Left-upper
  { deg: 215, len: 164, bend1: -3.3, bend2: 2.5, forkAt: 0.53, forkAngle: -0.04, forkLen: 0.88 }, // Upper-left mid
  { deg: 236, len: 196, bend1: 3.8, bend2: -3.2, forkAt: 0.50, forkAngle: 0.05, forkLen: 0.94 },  // Upper-left tall double spike
];

const RING_RADII = [22, 38, 57, 79, 104, 130, 155];

export function SpiderWebSvg({ className = "" }: SvgProps) {
  // Slightly off-center hub matching the sketch's perspective
  const cx = 212;
  const cy = 214;

  const spokes = UNEVEN_SPOKES.map((def, i) => {
    const rad = (def.deg * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const px = -sin;
    const py = cos;

    const x1 = cx + def.len * 0.34 * cos + px * def.bend1;
    const y1 = cy + def.len * 0.34 * sin + py * def.bend1;

    const x2 = cx + def.len * 0.71 * cos + px * def.bend2;
    const y2 = cy + def.len * 0.71 * sin + py * def.bend2;

    const xEnd = cx + def.len * cos + px * (def.bend1 * 0.4);
    const yEnd = cy + def.len * sin + py * (def.bend1 * 0.4);

    return {
      ...def,
      i,
      rad,
      cos,
      sin,
      px,
      py,
      x1,
      y1,
      x2,
      y2,
      xEnd,
      yEnd,
    };
  });

  // Hand-scribbled dense center knot
  const hubScribbles = Array.from({ length: 18 }, (_, k) => {
    const a1 = (k * Math.PI * 2) / 18;
    const a2 = a1 + 2.1;
    const r = 3.5 + (k % 5) * 2.4;
    const sx = cx + Math.cos(a1) * r;
    const sy = cy + Math.sin(a1) * r;
    const ex = cx + Math.cos(a2) * (r + 1.8);
    const ey = cy + Math.sin(a2) * (r + 1.8);
    const ctrlX = cx + jitter(k + 811, 9.5);
    const ctrlY = cy + jitter(k + 911, 9.5);
    return `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  });

  return (
    <svg
      viewBox="0 0 430 435"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`animate-web-zoom ${className}`}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Dense scribbled hub */}
        <circle cx={cx} cy={cy} r="5.5" fill="currentColor" opacity="0.9" />
        {hubScribbles.map((d, idx) => (
          <path
            key={`hub-${idx}`}
            d={d}
            strokeWidth={idx % 2 === 0 ? "1.6" : "1.0"}
            opacity="0.78"
          />
        ))}

        {/* Irregular, jagged, tapered spokes */}
        {spokes.map((s) => {
          const { i, rad, cos, sin, px, py, len, x1, y1, x2, y2, xEnd, yEnd } = s;

          // Heavy inner taper stroke (thick near hub, ending ~60% out)
          const midCutX = cx + len * 0.6 * cos + px * (s.bend2 * 0.6);
          const midCutY = cy + len * 0.6 * sin + py * (s.bend2 * 0.6);
          const dHeavy = `M ${cx} ${cy} Q ${x1.toFixed(1)} ${y1.toFixed(1)} ${midCutX.toFixed(1)} ${midCutY.toFixed(1)}`;

          // Main jagged full-length spoke
          const dMain = `M ${cx} ${cy} Q ${x1.toFixed(1)} ${y1.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} L ${xEnd.toFixed(1)} ${yEnd.toFixed(1)}`;

          // Overlapping sketchy pencil pass with slight angular drift
          const drift = jitter(i + 41, 2.6);
          const tip2 = len * (0.86 + jitter(i + 53, 0.08));
          const xEnd2 = cx + tip2 * cos + px * drift;
          const yEnd2 = cy + tip2 * sin + py * drift;
          const dSketch = `M ${(cx + px * 0.8).toFixed(1)} ${(cy + py * 0.8).toFixed(1)} Q ${(x1 - px * 1.4).toFixed(1)} ${(y1 - py * 1.4).toFixed(1)} ${(x2 + px * 1.6).toFixed(1)} ${(y2 + py * 1.6).toFixed(1)} L ${xEnd2.toFixed(1)} ${yEnd2.toFixed(1)}`;

          // Splinter / forked pencil line near outer edge
          const fxStart = cx + len * s.forkAt * cos;
          const fyStart = cy + len * s.forkAt * sin;
          const fxEnd = cx + len * s.forkLen * Math.cos(rad + s.forkAngle);
          const fyEnd = cy + len * s.forkLen * Math.sin(rad + s.forkAngle);
          const dFork = `M ${fxStart.toFixed(1)} ${fyStart.toFixed(1)} L ${fxEnd.toFixed(1)} ${fyEnd.toFixed(1)}`;

          return (
            <g key={`spoke-${i}`}>
              <path d={dHeavy} strokeWidth="2.8" opacity="0.88" />
              <path d={dMain} strokeWidth="1.75" opacity="0.95" />
              <path d={dSketch} strokeWidth="1.05" opacity="0.68" />
              <path d={dFork} strokeWidth="0.95" opacity="0.64" />
            </g>
          );
        })}

        {/* Uneven, lopsided, multi-strand sagging web arcs */}
        {RING_RADII.map((baseR, rIdx) =>
          spokes.map((s1, i) => {
            const s2 = spokes[(i + 1) % spokes.length];

            // Asymmetric radial stretch so bottom-left & right rings reach farther out than top-right
            const stretch1 = s1.len / 178;
            const stretch2 = s2.len / 178;

            const r1 =
              baseR * (0.72 + 0.28 * stretch1) + jitter(rIdx * 37 + i * 7, 6.5);
            const r2 =
              baseR * (0.72 + 0.28 * stretch2) +
              jitter(rIdx * 37 + ((i + 1) % spokes.length) * 7, 6.5);

            // Leave outer spoke tips jutting out unevenly (skip some outermost segments)
            if (r1 > s1.len - 22 || r2 > s2.len - 22) return null;
            if (rIdx === RING_RADII.length - 1 && (i === 1 || i === 12 || i === 17)) {
              return null;
            }

            const x1 = cx + r1 * s1.cos;
            const y1 = cy + r1 * s1.sin;
            const x2 = cx + r2 * s2.cos;
            const y2 = cy + r2 * s2.sin;

            // Handle 360-degree wrap-around cleanly for midpoint angle
            let a1 = s1.rad;
            let a2 = s2.rad;
            if (a2 < a1) a2 += Math.PI * 2;
            const midA = (a1 + a2) / 2 + jitter(rIdx * 29 + i, 0.035);

            // Deep irregular catenary sag
            const sagBase = rIdx >= 4 ? 0.65 : rIdx >= 2 ? 0.72 : 0.78;
            const sag1 = sagBase + jitter(rIdx * 19 + i * 3, 0.07);
            const avgR = (r1 + r2) / 2;

            const ctrlX1 = cx + avgR * sag1 * Math.cos(midA);
            const ctrlY1 = cy + avgR * sag1 * Math.sin(midA);

            // Second offset hand-drawn pass (tilted attachment points on spokes)
            const r1b = r1 + jitter(rIdx * 43 + i, 4.5);
            const r2b = r2 + jitter(rIdx * 47 + i, 4.5);
            const x1b = cx + r1b * s1.cos;
            const y1b = cy + r1b * s1.sin;
            const x2b = cx + r2b * s2.cos;
            const y2b = cy + r2b * s2.sin;
            const sag2 = sagBase - 0.06 + jitter(rIdx * 59 + i, 0.06);
            const ctrlX2 = cx + avgR * sag2 * Math.cos(midA + 0.03);
            const ctrlY2 = cy + avgR * sag2 * Math.sin(midA + 0.03);

            // Third stray sketchy cross-strand on mid/outer segments
            const r1c = r1 + jitter(rIdx * 61 + i, 5.5);
            const r2c = r2 - jitter(rIdx * 67 + i, 5.5);
            const x1c = cx + r1c * s1.cos;
            const y1c = cy + r1c * s1.sin;
            const x2c = cx + r2c * s2.cos;
            const y2c = cy + r2c * s2.sin;
            const sag3 = sagBase + 0.05 + jitter(rIdx * 71 + i, 0.05);
            const ctrlX3 = cx + avgR * sag3 * Math.cos(midA - 0.025);
            const ctrlY3 = cy + avgR * sag3 * Math.sin(midA - 0.025);

            return (
              <g key={`arc-${rIdx}-${i}`}>
                <path
                  d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${ctrlX1.toFixed(1)} ${ctrlY1.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`}
                  strokeWidth={rIdx >= 4 ? "1.5" : "1.25"}
                  opacity="0.92"
                />
                <path
                  d={`M ${x1b.toFixed(1)} ${y1b.toFixed(1)} Q ${ctrlX2.toFixed(1)} ${ctrlY2.toFixed(1)} ${x2b.toFixed(1)} ${y2b.toFixed(1)}`}
                  strokeWidth="0.95"
                  opacity="0.68"
                />
                {rIdx >= 2 && (
                  <path
                    d={`M ${x1c.toFixed(1)} ${y1c.toFixed(1)} Q ${ctrlX3.toFixed(1)} ${ctrlY3.toFixed(1)} ${x2c.toFixed(1)} ${y2c.toFixed(1)}`}
                    strokeWidth="0.72"
                    opacity="0.54"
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