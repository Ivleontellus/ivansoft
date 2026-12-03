import { siteConfig } from "@/config/site";

/**
 * Ivansoft-merket: en spisstoppet sekskant (krystall / bikube-rutenett)
 * med bokstavene I og S tegnet som rette kodestreker – S-en er bygd som
 * et segment-siffer. Fungerer i farger, monokromt og som favicon.
 */
export function LogoMark({
  className,
  mono = false,
  title,
}: {
  className?: string;
  mono?: boolean;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M16 2.6 27.6 9.3v13.4L16 29.4 4.4 22.7V9.3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M11.6 10.6v10.8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
      <path
        d="M21.2 10.6h-5.6V16h5.6v5.4h-5.6"
        stroke={mono ? "currentColor" : "var(--accent)"}
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark className="h-7 w-7 text-fg" />
      <span className="text-[1.05rem] font-semibold tracking-tight">
        Ivan<span className="text-muted">soft</span>
        <span className="sr-only"> – {siteConfig.slogan}</span>
      </span>
    </span>
  );
}
