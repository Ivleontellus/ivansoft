/**
 * Små, deterministiske hjelpere for å tegne SVG-grafikk (konturlinjer,
 * spektre, kurver). Alt beregnes ved bygging, så ingen JavaScript sendes
 * til nettleseren for illustrasjonene.
 */

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Enkel seedet pseudo-tilfeldighet (mulberry32). */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Glatt kurve gjennom punkter (Catmull–Rom → kubisk Bézier). */
export function smoothPath(points: [number, number][], closed = false): string {
  if (points.length < 2) return "";
  const pts = closed ? [points[points.length - 1], ...points, points[0], points[1]] : [points[0], ...points, points[points.length - 1]];
  let d = `M${r1(pts[1][0])} ${r1(pts[1][1])}`;
  for (let i = 1; i < pts.length - 2; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const [x3, y3] = pts[i + 2];
    const c1x = x1 + (x2 - x0) / 6;
    const c1y = y1 + (y2 - y0) / 6;
    const c2x = x2 - (x3 - x1) / 6;
    const c2y = y2 - (y3 - y1) / 6;
    d += ` C${r1(c1x)} ${r1(c1y)} ${r1(c2x)} ${r1(c2y)} ${r1(x2)} ${r1(y2)}`;
  }
  return closed ? d + " Z" : d;
}

/** Organisk, lukket «øy»-form – brukes til konturlinjer. */
export function blobPath(cx: number, cy: number, radius: number, seed: number, wobble = 0.18, stretch = 1): string {
  const rand = seeded(seed);
  const harmonics = [2, 3, 5].map((k) => ({ k, a: (rand() - 0.5) * wobble * 2, p: rand() * Math.PI * 2 }));
  const n = 28;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    let r = 1;
    for (const h of harmonics) r += h.a * Math.sin(h.k * t + h.p);
    pts.push([cx + Math.cos(t) * radius * r * stretch, cy + Math.sin(t) * radius * r]);
  }
  return smoothPath(pts, true);
}

/** Sett med konsentriske konturlinjer som ligner et topografisk kart. */
export function contourSet(cx: number, cy: number, maxRadius: number, rings: number, seed: number, stretch = 1.25): string[] {
  return Array.from({ length: rings }, (_, i) => {
    const t = (i + 1) / rings;
    const ox = Math.sin(i * 1.3) * maxRadius * 0.05 * (1 - t);
    const oy = Math.cos(i * 0.9) * maxRadius * 0.05 * (1 - t);
    return blobPath(cx + ox, cy + oy, maxRadius * t, seed + Math.floor(i / 2), 0.16 + 0.06 * (1 - t), stretch);
  });
}

export type Peak = { at: number; height: number; width: number };

/** Gammaspektrum-lignende kurve: avtagende kontinuum + gaussiske topper. */
export function spectrumPath(x: number, y: number, w: number, h: number, peaks: Peak[], seed = 7, samples = 160): string {
  const rand = seeded(seed);
  const pts: [number, number][] = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    let v = 0.62 * Math.exp(-t * 3.4) + 0.06 + (rand() - 0.5) * 0.025;
    for (const p of peaks) v += p.height * Math.exp(-((t - p.at) ** 2) / (2 * p.width ** 2));
    pts.push([x + t * w, y + h - Math.min(v, 1) * h]);
  }
  return "M" + pts.map(([px, py]) => `${r1(px)} ${r1(py)}`).join(" L");
}

/** Priskurve – glatt tilfeldig gange med svak trend. */
export function curvePoints(x: number, y: number, w: number, h: number, seed: number, n = 14, trend = 0.35, vol = 0.22): [number, number][] {
  const rand = seeded(seed);
  let v = 0.25;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    v += (rand() - 0.5) * vol + trend / n;
    v = Math.max(0.05, Math.min(0.95, v));
    pts.push([x + t * w, y + h - v * h]);
  }
  return pts;
}

/** Spisstoppet sekskant (krystall-/rutenettform). */
export function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return `${r1(cx + r * Math.cos(a))},${r1(cy + r * Math.sin(a))}`;
  }).join(" ");
}
