/**
 * Produktspesifikke SVG-illustrasjoner og logomerker.
 *
 * Dette er grafiske fremstillinger, ikke skjermbilder. De brukes når et
 * produkt mangler `coverImage` / `logo` i src/data/projects.ts, og kan
 * erstattes ved å legge inn egne bilder der.
 */
import type { ReactNode } from "react";
import { blobPath, contourSet, curvePoints, hexPoints, smoothPath, spectrumPath } from "@/lib/svg";

const VW = 480;
const VH = 300;

function Frame({ bg, children, label }: { bg: string; children: ReactNode; label: string }) {
  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} role="img" aria-label={label} className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect width={VW} height={VH} fill={bg} />
      {children}
    </svg>
  );
}

function GridLines({ color, step = 30, opacity = 0.08 }: { color: string; step?: number; opacity?: number }) {
  const lines: string[] = [];
  for (let x = step; x < VW; x += step) lines.push(`M${x} 0V${VH}`);
  for (let y = step; y < VH; y += step) lines.push(`M0 ${y}H${VW}`);
  return <path d={lines.join("")} stroke={color} strokeWidth="1" opacity={opacity} fill="none" />;
}

function Txt({ x, y, children, fill, size = 9, anchor, weight }: { x: number; y: number; children: ReactNode; fill: string; size?: number; anchor?: "start" | "middle" | "end"; weight?: number }) {
  return (
    <text x={x} y={y} fill={fill} fontSize={size} textAnchor={anchor} fontWeight={weight} style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace", letterSpacing: "0.06em" }}>
      {children}
    </text>
  );
}

/* ─────────────────────────────── Soldra */
function Sun({ x, y, r = 9, color = "#F5B83D" }: { x: number; y: number; r?: number; color?: string }) {
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return `M${x + Math.cos(a) * (r + 3)} ${y + Math.sin(a) * (r + 3)}L${x + Math.cos(a) * (r + 7)} ${y + Math.sin(a) * (r + 7)}`;
  }).join("");
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} />
      <path d={rays} stroke={color} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}
function Cloud({ x, y, color = "#9fb3c8", s = 1 }: { x: number; y: number; color?: string; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M-14 6a7 7 0 0 1 1-14 10 10 0 0 1 19-2 8 8 0 0 1 9 16Z"
      fill={color}
    />
  );
}
const soldraLand = blobPath(150, 170, 120, 3, 0.26, 1.25);
const soldraTopo = contourSet(150, 172, 95, 5, 8, 1.25);

function SoldraArt() {
  // Flere værtjenester for samme sted – Soldra løfter fram det beste været.
  const sources: { kind: "sun" | "partly" | "cloud" | "rain"; w: number; best?: boolean }[] = [
    { kind: "rain", w: 0.42 },
    { kind: "cloud", w: 0.55 },
    { kind: "sun", w: 0.92, best: true },
    { kind: "partly", w: 0.74 },
    { kind: "cloud", w: 0.5 },
  ];
  return (
    <Frame bg="#0c1624" label="Illustrasjon av Soldra: værmeldinger fra flere værtjenester for ett sted, der det beste været er uthevet">
      <GridLines color="#7fb2e5" opacity={0.05} />
      <path d={soldraLand} fill="#11243a" stroke="#244466" strokeWidth="1.2" />
      <g fill="none" stroke="#2a4a6c" strokeWidth="1" opacity="0.8">
        {soldraTopo.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <Cloud x={92} y={124} color="#5d7086" />
      <Cloud x={236} y={104} s={0.8} color="#4a5b6e" />
      {/* Stedet du søker på */}
      <g>
        <circle cx="170" cy="200" r="34" fill="#F5B83D" opacity="0.12" />
        <circle cx="170" cy="200" r="22" fill="none" stroke="#F5B83D" strokeOpacity="0.5" />
        <Sun x={170} y={200} />
      </g>
      <g transform="translate(192 168)">
        <rect x="0" y="-12" width="66" height="20" rx="10" fill="#F5B83D" />
        <Txt x={33} y={2} fill="#1b1305" anchor="middle" size={9} weight={600}>
          BEST VÆR
        </Txt>
      </g>
      {/* Linjer fra tjenestene til stedet */}
      <g stroke="#2f5070" strokeWidth="1" strokeDasharray="3 4" fill="none">
        {sources.map((src, i) => (
          <path key={i} d={`M318 ${88 + i * 34}C280 ${88 + i * 34} 240 200 196 200`} stroke={src.best ? "#F5B83D" : undefined} strokeOpacity={src.best ? 0.7 : 1} />
        ))}
      </g>
      {/* Værtjenester */}
      <g transform="translate(318 46)">
        <rect width="136" height="208" rx="12" fill="#0f1d2f" stroke="#1f3551" />
        <Txt x={14} y={24} fill="#7fa1c3">
          VÆRTJENESTER
        </Txt>
        {sources.map((src, i) => (
          <g key={i} transform={`translate(14 ${42 + i * 34})`}>
            {src.best ? <rect x="-6" y="-10" width="120" height="28" rx="8" fill="#F5B83D" opacity="0.12" stroke="#F5B83D" strokeOpacity="0.5" /> : null}
            <g transform="translate(8 4)">
              {src.kind === "sun" ? <Sun x={0} y={0} r={4} /> : null}
              {src.kind === "partly" ? (
                <>
                  <Sun x={-2} y={-2} r={3.5} color="#f0c773" />
                  <Cloud x={4} y={3} s={0.4} />
                </>
              ) : null}
              {src.kind === "cloud" ? <Cloud x={2} y={1} s={0.5} color="#7f93a8" /> : null}
              {src.kind === "rain" ? (
                <>
                  <Cloud x={2} y={-1} s={0.5} color="#6c7f93" />
                  <path d="M-2 6l-2 4M3 6l-2 4" stroke="#4aa3ff" strokeWidth="1.3" strokeLinecap="round" />
                </>
              ) : null}
            </g>
            <rect x="24" y="0" width={src.w * 80} height="8" rx="4" fill={src.best ? "#F5B83D" : "#4a5b6e"} />
          </g>
        ))}
      </g>
    </Frame>
  );
}

/* ─────────────────────────────── Metallradar */
const gold = curvePoints(30, 70, 280, 170, 5, 16, 0.55, 0.2);
const silver = curvePoints(30, 120, 280, 140, 9, 16, 0.3, 0.24);

function MetallradarArt() {
  const g = smoothPath(gold);
  const s = smoothPath(silver);
  return (
    <Frame bg="#121416" label="Illustrasjon av Metallradar: priskurver for gull og sølv og to mynter">
      <GridLines color="#ffffff" step={40} opacity={0.05} />
      <path d={`${g} L310 250 L30 250 Z`} fill="#D4AF37" opacity="0.08" />
      <path d={s} stroke="#b9c0c8" strokeWidth="1.5" fill="none" opacity="0.8" />
      <path d={g} stroke="#D4AF37" strokeWidth="2" fill="none" />
      <circle cx={gold[gold.length - 1][0]} cy={gold[gold.length - 1][1]} r="4" fill="#D4AF37" />
      <circle cx={silver[silver.length - 1][0]} cy={silver[silver.length - 1][1]} r="3.5" fill="#b9c0c8" />
      <path d="M30 250H310" stroke="#3a3e44" />
      <Txt x={30} y={46} fill="#8b8f96">
        SPOT · KJØP · SALG
      </Txt>
      {/* Mynter */}
      <g transform="translate(392 110)">
        <circle r="50" fill="#2a2316" />
        <circle r="50" fill="none" stroke="#D4AF37" strokeWidth="2" />
        <circle r="40" fill="none" stroke="#D4AF37" strokeOpacity="0.45" strokeDasharray="2 3" />
        <Txt x={0} y={7} fill="#D4AF37" anchor="middle" size={20} weight={600}>
          Au
        </Txt>
      </g>
      <g transform="translate(360 196)">
        <circle r="34" fill="#1f2226" />
        <circle r="34" fill="none" stroke="#b9c0c8" strokeWidth="1.75" />
        <circle r="26" fill="none" stroke="#b9c0c8" strokeOpacity="0.4" strokeDasharray="2 3" />
        <Txt x={0} y={5} fill="#d5dbe1" anchor="middle" size={14} weight={600}>
          Ag
        </Txt>
      </g>
      <g transform="translate(30 268)">
        {[0, 1, 2].map((i) => (
          <rect key={i} x={i * 96} y="0" width="86" height="8" rx="4" fill={i === 0 ? "#D4AF37" : "#3a3e44"} opacity={i === 0 ? 0.9 : 1} />
        ))}
      </g>
    </Frame>
  );
}

/* ─────────────────────────────── SCANDES */
function Crystal({ x, y, h, w, rot, fill, stroke }: { x: number; y: number; h: number; w: number; rot: number; fill: string; stroke: string }) {
  const tip = w * 0.9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d={`M${-w / 2} 0V${-h}L0 ${-h - tip}L${w / 2} ${-h}V0Z`} fill={fill} stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
      <path d={`M0 0V${-h}L0 ${-h - tip}M${-w / 2} ${-h}L0 ${-h + w * 0.25}L${w / 2} ${-h}`} stroke={stroke} strokeWidth="0.8" opacity="0.6" fill="none" />
    </g>
  );
}

function ScandesArt() {
  return (
    <Frame bg="#100d1c" label="Illustrasjon av SCANDES: krystaller under UV-lys og kart over funnsteder">
      <g opacity="0.5" fill="none" stroke="#3b3466">
        {contourSet(370, 150, 160, 7, 21, 1.1).map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <circle cx="170" cy="196" r="110" fill="#9B7BF7" opacity="0.08" />
      <path d="M40 252c40-14 230-14 270 0v48H40Z" fill="#1d1830" />
      <Crystal x={170} y={250} h={110} w={34} rot={-2} fill="#2c2454" stroke="#b9a5ff" />
      <Crystal x={130} y={252} h={70} w={26} rot={-22} fill="#251f47" stroke="#9B7BF7" />
      <Crystal x={212} y={252} h={80} w={26} rot={18} fill="#2a2150" stroke="#c4b4ff" />
      <Crystal x={98} y={254} h={36} w={18} rot={-38} fill="#2c2454" stroke="#8d75ea" />
      <Crystal x={246} y={254} h={40} w={18} rot={34} fill="#2c2454" stroke="#8d75ea" />
      <g transform="translate(306 52)">
        <rect width="150" height="196" rx="12" fill="#151128" stroke="#2f2852" />
        <Txt x={14} y={24} fill="#a99bd9">
          FUNNSTED
        </Txt>
        {[
          [26, 70, true],
          [70, 110, false],
          [110, 60, false],
          [90, 150, true],
        ].map(([x, y, hl], i) => (
          <g key={i}>
            <circle cx={x as number} cy={y as number} r={hl ? 6 : 4} fill={hl ? "#9B7BF7" : "#5e5390"} />
            {hl ? <circle cx={x as number} cy={y as number} r="12" fill="none" stroke="#9B7BF7" strokeOpacity="0.4" /> : null}
          </g>
        ))}
        <path d="M26 70 L70 110 L90 150" stroke="#5e5390" strokeDasharray="2 4" fill="none" />
        <rect x="14" y="170" width="76" height="8" rx="4" fill="#3a3166" />
        <rect x="96" y="170" width="40" height="8" rx="4" fill="#9B7BF7" />
      </g>
      <Txt x={40} y={40} fill="#b9a5ff" size={10}>
        UV 365 nm
      </Txt>
    </Frame>
  );
}

/* ─────────────────────────────── Call of the Ports */
const cotpLandA = blobPath(110, 70, 90, 31, 0.3, 1.5);
const cotpLandB = blobPath(400, 250, 100, 44, 0.28, 1.4);
const cotpLandC = blobPath(420, 30, 60, 12, 0.3, 1.6);
const cotpRoute = "M96 168 C 160 150, 200 210, 262 196 S 352 130, 410 118";
const cotpRoute2 = "M96 168 C 150 220, 250 260, 330 214";

function Ship() {
  return (
    <g transform="translate(-11 -14)">
      <path d="M2 14h20l-4 6H6Z" fill="#e7dcb8" />
      <path d="M11 0v13M11 1l8 9h-8M11 3 5 11h6" stroke="#e7dcb8" strokeWidth="1.2" fill="#e7dcb8" fillOpacity="0.25" />
    </g>
  );
}

function CallOfThePortsArt({ animated = false }: { animated?: boolean }) {
  const rhumbs = Array.from({ length: 16 }, (_, i) => {
    const a = (i * Math.PI) / 8;
    return `M240 150L${240 + Math.cos(a) * 420} ${150 + Math.sin(a) * 420}`;
  }).join("");
  return (
    <Frame bg="#0a1a2e" label="Illustrasjon av Call of the Ports: gammelt sjøkart med kompassrose, havner og handelsruter">
      <path d={rhumbs} stroke="#c8b88a" strokeWidth="0.6" opacity="0.16" />
      <g fill="#0f2742" stroke="#c8b88a" strokeOpacity="0.55" strokeWidth="1.2">
        <path d={cotpLandA} />
        <path d={cotpLandB} />
        <path d={cotpLandC} />
      </g>
      <g stroke="#c8b88a" strokeOpacity="0.18" fill="none">
        <path d={blobPath(110, 70, 104, 31, 0.3, 1.5)} />
        <path d={blobPath(400, 250, 114, 44, 0.28, 1.4)} />
      </g>
      {/* Bølger */}
      <g stroke="#4F8FD9" strokeOpacity="0.35" fill="none" strokeLinecap="round">
        {[
          [60, 240],
          [190, 110],
          [300, 70],
          [330, 160],
        ].map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x} ${y}q5-4 10 0t10 0t10 0`} />
        ))}
      </g>
      {/* Kompassrose */}
      <g transform="translate(240 150)" opacity="0.9">
        <circle r="36" fill="none" stroke="#c8b88a" strokeOpacity="0.5" />
        <circle r="28" fill="none" stroke="#c8b88a" strokeOpacity="0.25" strokeDasharray="1 3" />
        <path d="M0-44 6-6 0 0-6-6Z M0 44 6 6 0 0-6 6Z M-44 0-6-6 0 0-6 6Z M44 0 6-6 0 0 6 6Z" fill="#c8b88a" opacity="0.75" />
        <path d="M0-44 6-6 0 0Z" fill="#e7dcb8" />
        <path d="M-24-24-3-3 0 0-5-1Z M24 24 3 3 0 0 5 1Z M24-24 3-3 0 0 1-5Z M-24 24-3 3 0 0-1 5Z" fill="#4F8FD9" opacity="0.8" />
        <Txt x={0} y={-50} fill="#e7dcb8" anchor="middle" size={10} weight={600}>
          N
        </Txt>
      </g>
      {/* Ruter */}
      <path d={cotpRoute} stroke="#e7dcb8" strokeWidth="1.5" strokeDasharray="5 5" fill="none" />
      <path d={cotpRoute2} stroke="#4F8FD9" strokeWidth="1.5" strokeDasharray="5 5" fill="none" />
      {[
        [96, 168],
        [410, 118],
        [330, 214],
      ].map(([x, y]) => (
        <g key={`${x}`} transform={`translate(${x} ${y})`}>
          <circle r="7" fill="#0a1a2e" stroke="#e7dcb8" strokeWidth="1.5" />
          <circle r="2.5" fill="#e7dcb8" />
        </g>
      ))}
      {/* Skip */}
      <g className={animated ? "reduced-only" : undefined} transform="translate(262 196)">
        <Ship />
      </g>
      {animated ? (
        <g className="motion-hide">
          <Ship />
          <animateMotion dur="22s" repeatCount="indefinite" path={cotpRoute} />
        </g>
      ) : null}
      <Txt x={24} y={284} fill="#c8b88a" size={9}>
        58°N · HANDELSRUTE
      </Txt>
    </Frame>
  );
}

/* ─────────────────────────────── Polradar */
function PolradarArt() {
  const rings = [30, 60, 90, 120];
  return (
    <Frame bg="#1a0e12" label="Illustrasjon av Polradar: flaskesilhuett med søkeradar og produktegenskaper">
      <g transform="translate(320 168)" fill="none" stroke="#C2703D">
        {rings.map((r) => (
          <circle key={r} r={r} strokeOpacity="0.22" />
        ))}
        <path d="M-130 0H130M0-130V130" strokeOpacity="0.14" />
        <path d="M0 0L104-60A120 120 0 0 1 120 0Z" fill="#C2703D" fillOpacity="0.12" stroke="none" />
      </g>
      {/* Flaske */}
      <defs>
        <clipPath id="pol-bottle">
          <path d="M108 58h24v40c0 8 22 18 22 42v112a10 10 0 0 1-10 10H96a10 10 0 0 1-10-10V140c0-24 22-34 22-42Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#pol-bottle)">
        <rect x="80" y="40" width="80" height="240" fill="#2a1418" />
        <rect x="80" y="160" width="80" height="120" fill="#c98a3a" opacity="0.55" />
        <path d="M80 160q20-6 40 0t40 0" fill="#e0a85a" opacity="0.5" />
      </g>
      <path d="M108 58h24v40c0 8 22 18 22 42v112a10 10 0 0 1-10 10H96a10 10 0 0 1-10-10V140c0-24 22-34 22-42Z" fill="none" stroke="#d59a6a" strokeWidth="1.5" />
      <rect x="104" y="48" width="32" height="12" rx="2" fill="#6b2430" />
      <rect x="94" y="186" width="52" height="40" rx="3" fill="#f1e4d0" opacity="0.9" />
      <path d="M102 198h36M102 208h26M102 216h30" stroke="#6b2430" strokeWidth="2" />
      {/* Egenskaper */}
      {[
        [380, 110, "RÅSTOFF"],
        [420, 196, "DESTILLASJON"],
        [306, 244, "FATLAGRING"],
        [262, 92, "OPPRINNELSE"],
      ].map(([x, y, l]) => (
        <g key={l as string}>
          <path d={`M154 160L${x} ${y}`} stroke="#C2703D" strokeOpacity="0.35" strokeDasharray="2 4" />
          <circle cx={x as number} cy={y as number} r="5" fill="#C2703D" />
          <Txt x={(x as number) + 10} y={(y as number) + 3} fill="#e8b48a" size={8.5}>
            {l}
          </Txt>
        </g>
      ))}
      {/* Søkefelt */}
      <g transform="translate(224 26)">
        <rect width="236" height="28" rx="14" fill="#24131a" stroke="#4a2530" />
        <circle cx="18" cy="14" r="5.5" fill="none" stroke="#e8b48a" strokeWidth="1.5" />
        <path d="M22 18l4 4" stroke="#e8b48a" strokeWidth="1.5" />
        <Txt x={34} y={18} fill="#c99a80" size={10}>
          pærebrennevin, fransk
        </Txt>
      </g>
    </Frame>
  );
}

/* ─────────────────────────────── Bergspekt */
const bergPeaks = [
  { at: 0.12, height: 0.44, width: 0.009 },
  { at: 0.2, height: 0.26, width: 0.01 },
  { at: 0.36, height: 0.18, width: 0.012 },
  { at: 0.58, height: 0.09, width: 0.014 },
  { at: 0.78, height: 0.15, width: 0.016 },
];
const bergSpectrum = spectrumPath(40, 50, 410, 200, bergPeaks, 3, 220);

function BergspektArt() {
  return (
    <Frame bg="#060a07" label="Illustrasjon av Bergspekt: gammaspektrum med markerte topper">
      <GridLines color="#7CFF6B" step={41} opacity={0.06} />
      <path d={`${bergSpectrum} L450 250 L40 250 Z`} fill="#7CFF6B" opacity="0.07" />
      <path d={bergSpectrum} stroke="#7CFF6B" strokeWidth="1.5" fill="none" />
      <path d="M40 250H450M40 50V250" stroke="#2c4a2f" />
      {[
        [0.12, "Bi-214"],
        [0.36, "Ac-228"],
        [0.78, "K-40"],
      ].map(([p, l]) => {
        const x = 40 + (p as number) * 410;
        return (
          <g key={l as string}>
            <path d={`M${x} 58V250`} stroke="#7CFF6B" strokeOpacity="0.4" strokeDasharray="2 4" />
            <rect x={x - 26} y="34" width="52" height="16" rx="8" fill="#0f1f11" stroke="#2f5a33" />
            <Txt x={x} y={45} fill="#a8ff9c" anchor="middle" size={8.5}>
              {l}
            </Txt>
          </g>
        );
      })}
      <Txt x={40} y={272} fill="#4e8a52" size={8.5}>
        ENERGI (keV) →
      </Txt>
      <Txt x={450} y={272} fill="#4e8a52" size={8.5} anchor="end">
        LOG
      </Txt>
    </Frame>
  );
}

/* ─────────────────────────────── GeoClub */
function GeoClubArt() {
  return (
    <Frame bg="#16110c" label="Illustrasjon av GeoClub: krystaller, berglag og en mobiltelefon">
      <path d="M0 210c80-18 160 12 240-2s160-20 240-4v96H0Z" fill="#2a1d14" />
      <path d="M0 232c90-12 170 10 250-2s150-14 230-2v72H0Z" fill="#3a271a" />
      <path d="M0 256c70-8 180 8 260 0s150-10 220 0v44H0Z" fill="#4a3220" />
      <path d="M0 278c100-6 200 6 300 0s120-4 180 0v22H0Z" fill="#5b3d26" />
      <Crystal x={120} y={214} h={92} w={30} rot={-8} fill="#3b2a1d" stroke="#e3a873" />
      <Crystal x={86} y={218} h={54} w={22} rot={-30} fill="#33241a" stroke="#D08C5B" />
      <Crystal x={156} y={216} h={62} w={22} rot={22} fill="#3b2a1d" stroke="#f0c39a" />
      <polygon points={hexPoints(214, 196, 14)} fill="#4a3424" stroke="#D08C5B" />
      {/* Telefon */}
      <g transform="translate(300 36)">
        <rect width="128" height="232" rx="20" fill="#1e1712" stroke="#6b4b33" strokeWidth="1.5" />
        <rect x="10" y="14" width="108" height="204" rx="12" fill="#120d09" />
        <rect x="48" y="20" width="32" height="5" rx="2.5" fill="#3a2a1e" />
        <rect x="20" y="38" width="88" height="70" rx="8" fill="#241a12" />
        <g transform="translate(64 84)">
          <path d="M0 -26l10 14-10 12-10-12Z" fill="#D08C5B" opacity="0.85" />
        </g>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(20 ${122 + i * 30})`}>
            <rect width="20" height="20" rx="5" fill={i === 0 ? "#D08C5B" : "#3a2a1e"} />
            <rect x="28" y="3" width="56" height="6" rx="3" fill="#4a3424" />
            <rect x="28" y="12" width="36" height="5" rx="2.5" fill="#33241a" />
          </g>
        ))}
      </g>
    </Frame>
  );
}

/* ─────────────────────────────── Sandøy Explorer */
const sandoyContours = contourSet(200, 160, 120, 7, 57, 0.85);
const sandoyTrail = "M150 70 C 180 110, 170 140, 210 160 S 250 210, 230 250";

function SandoyArt() {
  return (
    <Frame bg="#0b1a1f" label="Illustrasjon av Sandøy Explorer: topografisk kart over en øy med sti og solbane">
      <g stroke="#2f6f8a" strokeOpacity="0.35" fill="none" strokeLinecap="round">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M${20 + (i % 3) * 150} ${30 + Math.floor(i / 3) * 100}q6-4 12 0t12 0`} />
        ))}
      </g>
      <path d={sandoyContours[sandoyContours.length - 1]} fill="#12301f" stroke="#4FAE7A" strokeWidth="1.25" />
      <g fill="none" stroke="#4FAE7A">
        {sandoyContours.slice(0, -1).map((d, i) => (
          <path key={i} d={d} strokeOpacity={0.25 + i * 0.07} fill="#4FAE7A" fillOpacity="0.04" />
        ))}
      </g>
      <path d={sandoyTrail} stroke="#f2e7c9" strokeWidth="1.6" strokeDasharray="4 4" fill="none" />
      {[
        [150, 70, "#f2e7c9"],
        [210, 160, "#7fd3a0"],
        [230, 250, "#f2e7c9"],
        [262, 120, "#e9a86b"],
        [140, 190, "#c5a0f0"],
      ].map(([x, y, c]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x as number} cy={y as number} r="5" fill="#0b1a1f" stroke={c as string} strokeWidth="2" />
        </g>
      ))}
      {/* Fergelinje */}
      <path d="M232 260 C 280 280, 340 284, 470 290" stroke="#5fb0d6" strokeDasharray="1 5" strokeLinecap="round" strokeWidth="2" fill="none" />
      {/* Solbane */}
      <g transform="translate(400 120)">
        <path d="M-60 40A62 62 0 0 1 60 40" stroke="#F5B83D" strokeDasharray="3 4" fill="none" strokeOpacity="0.7" />
        <path d="M-70 40H70" stroke="#2c4b4f" />
        <circle cx="38" cy="-8" r="9" fill="#F5B83D" />
        <path d="M38-8L0 40" stroke="#F5B83D" strokeOpacity="0.35" />
        <Txt x={0} y={60} fill="#8fb9a6" anchor="middle" size={8.5}>
          SOL · TIDEVANN · FERGE
        </Txt>
      </g>
      <Txt x={24} y={284} fill="#8fb9a6" size={9}>
        59.02°N · HVALER
      </Txt>
    </Frame>
  );
}

/* ─────────────────────────────── Medlemsportal */
function MedlemsportalArt() {
  return (
    <Frame bg="#17121a" label="Illustrasjon av Medlemsportal: abstrakt brukergrensesnitt med medlemsliste og kalender uten persondata">
      <rect x="0" y="0" width="92" height={VH} fill="#1d1720" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="18" y={34 + i * 26} width={i === 1 ? 56 : 44} height="8" rx="4" fill={i === 1 ? "#E5836A" : "#3a2f3e"} />
      ))}
      <g transform="translate(112 30)">
        <rect width="200" height="240" rx="12" fill="#1f1923" stroke="#3a2f3e" />
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} transform={`translate(16 ${22 + i * 36})`}>
            <circle cx="10" cy="10" r="10" fill={["#E5836A", "#8f7ea0", "#6c8fa8", "#a08a6c", "#7ea08a", "#a06c86"][i]} opacity="0.75" />
            <rect x="30" y="3" width={[90, 70, 104, 60, 82, 74][i]} height="7" rx="3.5" fill="#4a3f50" />
            <rect x="30" y="14" width={[50, 64, 40, 58, 44, 52][i]} height="5" rx="2.5" fill="#342b38" />
            <rect x="148" y="4" width="20" height="12" rx="6" fill={i % 3 === 0 ? "#E5836A" : "#342b38"} opacity="0.8" />
          </g>
        ))}
      </g>
      <g transform="translate(330 30)">
        <rect width="128" height="132" rx="12" fill="#1f1923" stroke="#3a2f3e" />
        {Array.from({ length: 20 }, (_, i) => (
          <rect key={i} x={14 + (i % 5) * 21} y={30 + Math.floor(i / 5) * 24} width="16" height="16" rx="4" fill={i === 12 ? "#E5836A" : "#2e2632"} />
        ))}
        <rect x="14" y="12" width="50" height="7" rx="3.5" fill="#4a3f50" />
      </g>
      <g transform="translate(330 178)">
        <rect width="128" height="92" rx="12" fill="#1f1923" stroke="#3a2f3e" />
        <rect x="14" y="16" width="70" height="7" rx="3.5" fill="#4a3f50" />
        <rect x="14" y="54" width="100" height="24" rx="8" fill="#E5836A" />
        <Txt x={64} y={70} fill="#2a1410" anchor="middle" size={9} weight={600}>
          PÅMELDING
        </Txt>
      </g>
    </Frame>
  );
}

/* ─────────────────────────────── Loddr */
function Ticket({ x, y, rot, fill, num }: { x: number; y: number; rot: number; fill: string; num: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x="-44" y="-62" width="88" height="124" rx="10" fill={fill} />
      <circle cx="-44" cy="0" r="9" fill="#1c130b" />
      <circle cx="44" cy="0" r="9" fill="#1c130b" />
      <rect x="-30" y="-44" width="60" height="40" rx="6" fill="#fff7ea" opacity="0.92" />
      <Txt x={0} y={-16} fill="#2a1a0c" anchor="middle" size={22} weight={700}>
        {num}
      </Txt>
      <path d="M-30 22h60M-30 34h40" stroke="#fff7ea" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function LoddrArt() {
  return (
    <Frame bg="#1c130b" label="Illustrasjon av Loddr: loddbøker i farger og en liste over trekte vinnere">
      <GridLines color="#F28C28" step={36} opacity={0.05} />
      <Ticket x={110} y={160} rot={-14} fill="#F28C28" num="23" />
      <Ticket x={180} y={146} rot={0} fill="#3FA9F5" num="57" />
      <Ticket x={250} y={160} rot={14} fill="#7AC943" num="86" />
      <g transform="translate(108 252)">
        <rect width="144" height="30" rx="15" fill="#F28C28" />
        <Txt x={72} y={19} fill="#2a1406" anchor="middle" size={10} weight={700}>
          TREKK VINNER
        </Txt>
      </g>
      <g transform="translate(318 40)">
        <rect width="140" height="220" rx="12" fill="#24180e" stroke="#3a2816" />
        <Txt x={14} y={24} fill="#d9a673">
          HISTORIKK
        </Txt>
        {[
          ["A", "#F28C28", "23"],
          ["B", "#3FA9F5", "57"],
          ["C", "#7AC943", "86"],
          ["A", "#F28C28", "41"],
          ["B", "#3FA9F5", "12"],
        ].map(([b, c, n], i) => (
          <g key={i} transform={`translate(14 ${42 + i * 34})`}>
            <rect width="22" height="22" rx="6" fill={c} />
            <Txt x={11} y={15} fill="#1c130b" anchor="middle" size={10} weight={700}>
              {b}
            </Txt>
            <Txt x={34} y={15} fill="#f3dcc2" size={11} weight={600}>
              {n}
            </Txt>
            <rect x="62" y="8" width="48" height="6" rx="3" fill="#3a2816" />
          </g>
        ))}
      </g>
    </Frame>
  );
}

/* ─────────────────────────────── Stuevika Bingo */
const bingoNumbers = [4, 19, 33, 52, 67, 11, 27, 41, 48, 70, 2, 22, 0, 56, 63, 14, 17, 38, 59, 74, 8, 29, 44, 51, 66];

function BingoArt() {
  const marked = new Set([0, 6, 12, 18, 24, 3, 9]);
  return (
    <Frame bg="#1a0f18" label="Illustrasjon av Stuevika Bingo: bingobrett med markerte tall og bingokuler">
      <g transform="translate(40 40)">
        <rect width="230" height="230" rx="16" fill="#241522" stroke="#3d2338" />
        {Array.from({ length: 25 }, (_, i) => {
          const x = 15 + (i % 5) * 41;
          const y = 15 + Math.floor(i / 5) * 41;
          const n = bingoNumbers[i];
          return (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect width="36" height="36" rx="8" fill="#2e1a2b" />
              {i === 12 ? (
                <path d="M18 7l3.2 6.6 7.3 1-5.3 5.1 1.3 7.2L18 23.5l-6.5 3.4 1.3-7.2-5.3-5.1 7.3-1Z" fill="#E0559A" />
              ) : (
                <>
                  {marked.has(i) ? <circle cx="18" cy="18" r="14" fill="#E0559A" opacity="0.85" /> : null}
                  <Txt x={18} y={22} fill={marked.has(i) ? "#fff" : "#c9a7bf"} anchor="middle" size={11} weight={600}>
                    {String(n)}
                  </Txt>
                </>
              )}
            </g>
          );
        })}
      </g>
      {[
        [352, 92, 34, "#E0559A", "42"],
        [418, 140, 26, "#F5B83D", "7"],
        [350, 178, 22, "#5FB0D6", "63"],
        [410, 222, 18, "#7AC943", "18"],
      ].map(([x, y, r, c, n]) => (
        <g key={n as string} transform={`translate(${x} ${y})`}>
          <circle r={r as number} fill={c as string} />
          <circle r={(r as number) * 0.55} fill="#fff" />
          <Txt x={0} y={(r as number) * 0.2} fill="#1a0f18" anchor="middle" size={(r as number) * 0.5} weight={700}>
            {n}
          </Txt>
        </g>
      ))}
    </Frame>
  );
}

/* ─────────────────────────────── Reserve */
function GenericArt({ accent }: { accent: string }) {
  return (
    <Frame bg="#0e141d" label="Illustrasjon">
      <GridLines color="#ffffff" opacity={0.05} />
      <g fill="none" stroke={accent} strokeOpacity="0.6">
        {[0, 1, 2].map((i) => (
          <polygon key={i} points={hexPoints(240, 150, 40 + i * 30)} strokeOpacity={0.6 - i * 0.18} />
        ))}
      </g>
    </Frame>
  );
}

const coverArt: Record<string, (props: { animated?: boolean }) => ReactNode> = {
  soldra: SoldraArt,
  metallradar: MetallradarArt,
  scandes: ScandesArt,
  "call-of-the-ports": CallOfThePortsArt,
  polradar: PolradarArt,
  bergspekt: BergspektArt,
  geoclub: GeoClubArt,
  "sandoy-explorer": SandoyArt,
  medlemsportal: MedlemsportalArt,
  loddr: LoddrArt,
  "stuevika-bingo": BingoArt,
};

export function hasCoverArt(slug: string) {
  return slug in coverArt;
}

export function CoverArt({ slug, accent, animated }: { slug: string; accent: string; animated?: boolean }) {
  const Art = coverArt[slug];
  return Art ? <Art animated={animated} /> : <GenericArt accent={accent} />;
}

/* ─────────────────────────────── Logomerker (32×32) */
const marks: Record<string, ReactNode> = {
  soldra: (
    <>
      <circle cx="16" cy="15" r="6" fill="currentColor" />
      <path d="M16 4v3M16 23v2M5 15h3M24 15h3M8.2 7.2l2 2M23.8 7.2l-2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 26h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
    </>
  ),
  metallradar: (
    <>
      <path d="M5 24a13 13 0 0 1 22 0" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
      <path d="M9.5 24a8 8 0 0 1 13 0" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.8" />
      <circle cx="16" cy="11" r="5" fill="currentColor" />
      <path d="M16 24 22 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  scandes: (
    <>
      <path d="M16 3 22 11v14l-6 4-6-4V11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="none" />
      <path d="M10 11h12M16 3v26" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
    </>
  ),
  "call-of-the-ports": (
    <>
      <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M16 3l3 10 10 3-10 3-3 10-3-10-10-3 10-3Z" fill="currentColor" />
    </>
  ),
  polradar: (
    <>
      <path d="M13 4h6v6c0 2 4 3 4 8v9a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1v-9c0-5 4-6 4-8Z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
      <path d="M9.5 19h13" stroke="currentColor" strokeWidth="2" />
    </>
  ),
  bergspekt: (
    <>
      <path d="M3 26h26" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <path d="M3 22c3 0 4-1 5.5-1s1.5-15 3-15 1.5 13 3 13 1.5-6 3-6 1.5 7 3 7 2-3 3.5-3 1.5 3 5 3" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </>
  ),
  geoclub: (
    <>
      <path d="M16 3 26 12 16 29 6 12Z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
      <path d="M6 12h20M11 12l5 17 5-17M11 12l5-9 5 9" stroke="currentColor" strokeWidth="1.25" opacity="0.6" fill="none" />
    </>
  ),
  "sandoy-explorer": (
    <>
      <path d={blobPath(16, 17, 11, 57, 0.18, 0.85)} stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d={blobPath(16, 17, 6.5, 58, 0.18, 0.85)} stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.8" />
      <circle cx="16" cy="16" r="2.5" fill="currentColor" />
    </>
  ),
  "stuevika-bingo": (
    <>
      <rect x="4" y="4" width="24" height="24" rx="5" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M12 4v24M20 4v24M4 12h24M4 20h24" stroke="currentColor" strokeWidth="1.25" opacity="0.5" />
      <circle cx="16" cy="16" r="3" fill="currentColor" />
      <circle cx="8" cy="8" r="2.2" fill="currentColor" />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
    </>
  ),
  loddr: (
    <>
      <path d="M6 9h20v4a3 3 0 0 0 0 6v4H6v-4a3 3 0 0 0 0-6Z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
      <path d="M13 9v14" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
    </>
  ),
  medlemsportal: (
    <>
      <circle cx="11" cy="12" r="4" fill="currentColor" />
      <circle cx="22" cy="13" r="3" fill="currentColor" opacity="0.6" />
      <path d="M4 26c0-5 3-8 7-8s7 3 7 8M17 26c0-4 2-7 5-7s6 3 6 7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  ),
};

export function ProductMark({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      {marks[slug] ?? <polygon points={hexPoints(16, 16, 12)} stroke="currentColor" strokeWidth="2" fill="none" />}
    </svg>
  );
}
