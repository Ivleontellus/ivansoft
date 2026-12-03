import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { statuses, type StatusKey } from "@/data/statuses";
import { t } from "@/i18n";
import { asset } from "@/lib/asset";
import { CoverArt, ProductMark } from "./product-art";

export function StatusBadge({ status, className }: { status: StatusKey; className?: string }) {
  const s = statuses[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-fg ${className ?? ""}`}
      title={s.description}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.tone }} aria-hidden />
      {s.label}
    </span>
  );
}

/** Produktlogo: egen fil hvis `logo` er satt, ellers innebygd SVG-merke. */
export function ProductLogo({ project, size = "md" }: { project: Project; size?: "sm" | "md" | "lg" }) {
  const box = size === "lg" ? "h-14 w-14 rounded-2xl" : size === "sm" ? "h-8 w-8 rounded-lg" : "h-10 w-10 rounded-xl";
  const icon = size === "lg" ? "h-8 w-8" : size === "sm" ? "h-4.5 w-4.5" : "h-6 w-6";
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border ${box}`}
      style={{
        color: project.accentColor,
        background: project.logo ? "#ffffff" : `color-mix(in oklab, ${project.accentColor} 12%, var(--surface))`,
        borderColor: `color-mix(in oklab, ${project.accentColor} 30%, var(--line))`,
      }}
    >
      {project.logo ? (
        <Image src={asset(project.logo)} alt="" fill sizes="56px" className="object-contain p-0.5" />
      ) : (
        <ProductMark slug={project.slug} className={icon} />
      )}
    </span>
  );
}

/**
 * Stor forhåndsvisning. Bruker `coverImage` når den finnes, ellers den
 * innebygde illustrasjonen – tydelig merket som illustrasjon.
 */
export function ProductVisual({
  project,
  className,
  priority = false,
  animated = false,
  sizes = "(min-width: 1024px) 60vw, 100vw",
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  animated?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden ${className ?? ""}`}
      style={{ "--p": project.accentColor } as CSSProperties}
    >
      {project.coverImage ? (
        <Image
          src={asset(project.coverImage)}
          alt={`Forhåndsvisning av ${project.name}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <>
          <CoverArt slug={project.slug} accent={project.accentColor} animated={animated} />
          <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-md bg-black/45 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/75">
            {t.products.illustration}
          </span>
        </>
      )}
    </div>
  );
}
