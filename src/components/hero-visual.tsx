import type { CSSProperties } from "react";
import { contourSet, curvePoints, hexPoints, smoothPath, spectrumPath } from "@/lib/svg";

/**
 * Hero-illustrasjon: et «instrumentpanel» som samler trådene i prosjektene –
 * topografi, solbane, priskurve, gammaspektrum, krystallgitter og sjørute –
 * koblet til Ivansoft-noden i midten. Ren SVG, animert med CSS.
 */

const W = 600;
const H = 560;
const C = { x: 300, y: 292 };

const contours = contourSet(C.x, C.y + 6, 250, 10, 41, 1.18);
const price = curvePoints(56, 236, 220, 110, 12, 12, 0.5, 0.24);
const pricePath = smoothPath(price);
const spectrum = spectrumPath(56, 404, 488, 98, [
  { at: 0.17, height: 0.36, width: 0.011 },
  { at: 0.31, height: 0.2, width: 0.013 },
  { at: 0.52, height: 0.13, width: 0.016 },
  { at: 0.8, height: 0.17, width: 0.019 },
]);
const route = "M330 352 C 380 330, 400 300, 444 300 S 520 330, 548 262";
const sunArc = "M60 176 C 90 70, 210 70, 240 176";
const hexes: [number, number][] = [
  [452, 116],
  [496, 116],
  [474, 154],
  [430, 154],
  [518, 154],
  [496, 192],
];

const draw = (delay: number): CSSProperties =>
  ({ "--len": 1, "--delay": `${delay}s` }) as CSSProperties;

const label = "font-mono text-[10px] tracking-[0.12em] fill-subtle uppercase";

export function HeroVisual({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label="Abstrakt illustrasjon av prosjektene: topografiske linjer, solbane, priskurve, gammaspektrum, krystallgitter og en sjørute"
    >
      <defs>
        <pattern id="hero-dots" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" className="fill-line-strong" />
        </pattern>
        <radialGradient id="hero-fade" cx="50%" cy="50%" r="55%">
          <stop offset="60%" stopColor="#fff" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
        <mask id="hero-mask">
          <rect width={W} height={H} fill="url(#hero-fade)" />
        </mask>
      </defs>

      <g mask="url(#hero-mask)">
        <rect width={W} height={H} fill="url(#hero-dots)" opacity="0.6" />
        <g fill="none" className="stroke-line-strong" strokeWidth="1">
          {contours.map((d, i) => (
            <path key={i} d={d} opacity={0.35 + i * 0.05} />
          ))}
        </g>
      </g>

      {/* Hjørnemerker og koordinater (Fredrikstad) */}
      <g className="stroke-subtle" strokeWidth="1" fill="none" opacity="0.7">
        <path d="M16 36V16h20M584 36V16h-20M16 524v20h20M584 524v20h-20" />
      </g>
      <text x="44" y="28" className={label}>
        59.22°N
      </text>
      <text x="556" y="28" textAnchor="end" className={label}>
        10.93°E
      </text>

      {/* Forbindelser til midten */}
      <g fill="none" stroke="var(--accent)" strokeWidth="1" strokeDasharray="2 5" opacity="0.45">
        <path d={`M150 150 L${C.x} ${C.y}`} />
        <path d={`M${price[price.length - 1][0]} ${price[price.length - 1][1]} L${C.x} ${C.y}`} />
        <path d={`M474 154 L${C.x} ${C.y}`} />
        <path d={`M330 352 L${C.x} ${C.y}`} />
        <path d={`M300 404 L${C.x} ${C.y}`} />
      </g>

      {/* Vær: solbane */}
      <g fill="none">
        <path d={sunArc} stroke="#F5B83D" strokeWidth="1.25" strokeDasharray="3 5" opacity="0.7" />
        <path d="M44 176h212" className="stroke-line-strong" strokeWidth="1" />
        <g className="anim-drift">
          <circle cx="150" cy="104" r="15" stroke="#F5B83D" strokeWidth="1.5" />
          <circle cx="150" cy="104" r="26" stroke="#F5B83D" strokeWidth="1" opacity="0.25" className="anim-pulse" />
        </g>
      </g>
      <text x="56" y="196" className={label}>
        Vær
      </text>

      {/* Priskurve */}
      <g fill="none">
        <path d={`${pricePath} L276 346 L56 346 Z`} fill="#D4AF37" opacity="0.06" />
        <path
          d={pricePath}
          stroke="#D4AF37"
          strokeWidth="1.75"
          pathLength={1}
          className="anim-draw"
          style={draw(0.2)}
        />
        <circle cx={price[price.length - 1][0]} cy={price[price.length - 1][1]} r="3.5" fill="#D4AF37" />
      </g>
      <text x="56" y="366" className={label}>
        Au / Ag
      </text>

      {/* Krystallgitter */}
      <g fill="none" strokeWidth="1.25">
        {hexes.map(([x, y], i) => (
          <polygon
            key={i}
            points={hexPoints(x, y, 24)}
            stroke={i === 2 ? "#9B7BF7" : "var(--line-strong)"}
            fill={i === 2 ? "#9B7BF7" : "none"}
            fillOpacity={i === 2 ? 0.12 : 0}
          />
        ))}
        <polygon points={hexPoints(496, 192, 24)} stroke="#D08C5B" />
      </g>
      <text x="544" y="236" textAnchor="end" className={label}>
        Krystall
      </text>

      {/* Sjørute */}
      <g fill="none">
        <path d={route} stroke="#4F8FD9" strokeWidth="1.5" strokeDasharray="5 6" />
        {[
          [330, 352],
          [444, 300],
          [548, 262],
        ].map(([x, y]) => (
          <g key={`${x}`}>
            <circle cx={x} cy={y} r="4" fill="var(--bg)" stroke="#4F8FD9" strokeWidth="1.5" />
          </g>
        ))}
        <g className="motion-hide">
          <circle r="3" fill="#4F8FD9">
            <animateMotion dur="16s" repeatCount="indefinite" path={route} />
          </circle>
        </g>
        {/* Kompassrose */}
        <g transform="translate(520 354)" className="stroke-subtle" strokeWidth="1">
          <circle r="16" opacity="0.6" />
          <path d="M0-22 3-3 0 0-3-3Z" fill="#4F8FD9" stroke="none" />
          <path d="M0 22 3 3 0 0-3 3Z" className="fill-subtle" stroke="none" />
          <path d="M-22 0h44" opacity="0.6" />
        </g>
      </g>
      <text x="548" y="392" textAnchor="end" className={label}>
        Rute
      </text>

      {/* Gammaspektrum */}
      <g fill="none">
        <path d="M56 502h488" className="stroke-line-strong" strokeWidth="1" />
        <path
          d={spectrum}
          stroke="#7CFF6B"
          strokeWidth="1.25"
          opacity="0.85"
          pathLength={1}
          className="anim-draw"
          style={draw(0.6)}
        />
        {[0.17, 0.31, 0.8].map((p, i) => (
          <path
            key={p}
            d={`M${56 + p * 488} 412v84`}
            stroke="#7CFF6B"
            strokeDasharray="2 4"
            opacity="0.35"
            className="anim-pulse"
            style={{ "--delay": `${i * 0.8}s` } as CSSProperties}
          />
        ))}
      </g>
      <text x="56" y="526" className={label}>
        γ-spektrum
      </text>

      {/* Ivansoft-noden */}
      <g transform={`translate(${C.x} ${C.y})`}>
        <circle r="42" fill="var(--bg)" />
        <circle r="42" fill="none" stroke="var(--accent)" strokeOpacity="0.25" />
        <circle r="58" fill="none" stroke="var(--accent)" strokeOpacity="0.12" className="anim-pulse" />
        <g transform="translate(-20 -20) scale(1.25)" fill="none">
          <path d="M16 2.6 27.6 9.3v13.4L16 29.4 4.4 22.7V9.3Z" stroke="var(--fg)" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11.6 10.6v10.8" stroke="var(--fg)" strokeWidth="2" strokeLinecap="square" />
          <path d="M21.2 10.6h-5.6V16h5.6v5.4h-5.6" stroke="var(--accent)" strokeWidth="2" strokeLinecap="square" />
        </g>
      </g>
    </svg>
  );
}
