import { siteConfig } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };

/** Felles mal for delebilder (Open Graph). */
export function OgTemplate({ title, subtitle, eyebrow, accent = "#2DD4BF" }: { title: string; subtitle?: string; eyebrow?: string; accent?: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a0f16", color: "#e6edf3", padding: "72px 80px", fontFamily: "sans-serif", position: "relative" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 8, background: accent, display: "flex" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <svg width="56" height="56" viewBox="0 0 32 32" fill="none">
          <path d="M16 2.6 27.6 9.3v13.4L16 29.4 4.4 22.7V9.3Z" stroke="#e6edf3" strokeWidth="2" strokeLinejoin="round" />
          <path d="M11.6 10.6v10.8" stroke="#e6edf3" strokeWidth="2.4" />
          <path d="M21.2 10.6h-5.6V16h5.6v5.4h-5.6" stroke="#2DD4BF" strokeWidth="2.4" />
        </svg>
        <div style={{ fontSize: 34, fontWeight: 600, display: "flex" }}>
          Ivan<span style={{ color: "#93a1b3" }}>soft</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {eyebrow ? <div style={{ fontSize: 26, color: accent, letterSpacing: 2, textTransform: "uppercase", marginBottom: 18 }}>{eyebrow}</div> : null}
        <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>{title}</div>
        {subtitle ? <div style={{ fontSize: 38, color: "#93a1b3", marginTop: 22 }}>{subtitle}</div> : null}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#5f6e80" }}>
        <span>{siteConfig.founder.name} · Fredrikstad</span>
        <span>{siteConfig.slogan}</span>
      </div>
    </div>
  );
}
