import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { t } from "@/i18n";
import { ProductLogo, ProductVisual, StatusBadge } from "./product-bits";

export function ProductCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const href = `/produkter/${project.slug}`;
  return (
    <article
      className={`group card relative flex h-full flex-col overflow-hidden ${wide ? "lg:flex-row" : ""} transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,var(--p)_45%,var(--line))]`}
      style={{ "--p": project.accentColor } as CSSProperties}
    >
      <div className={`relative border-b border-line ${wide ? "lg:w-[58%] lg:shrink-0 lg:border-b-0 lg:border-r" : ""}`}>
        <ProductVisual
          project={project}
          className={`aspect-[16/10] ${wide ? "lg:aspect-auto lg:h-full lg:min-h-[340px]" : ""} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
          sizes={wide ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
        />
        <span className="absolute left-0 top-0 h-[3px] w-full" style={{ background: project.accentColor }} aria-hidden />
      </div>

      <div className={`flex flex-1 flex-col gap-4 p-5 sm:p-6 ${wide ? "lg:p-8" : ""}`}>
        <div className="flex items-start gap-3.5">
          <ProductLogo project={project} />
          <div className="min-w-0">
            <h3 className="text-lg font-semibold tracking-tight">
              <Link href={href} className="after:absolute after:inset-0 after:rounded-[1rem] after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[var(--accent)]">
                {project.name}
              </Link>
            </h3>
            <p className="mt-0.5 text-xs text-subtle">{project.category}</p>
          </div>
        </div>

        {project.tagline ? <p className="text-[0.95rem] font-medium leading-snug">{project.tagline}</p> : null}
        <p className={`text-sm leading-relaxed text-muted ${wide ? "" : "line-clamp-3"}`}>{project.description}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          <StatusBadge status={project.status} />
          <div className="relative z-10 flex items-center gap-1">
            <span className="inline-flex items-center gap-1 px-2 py-1.5 text-sm text-muted transition-colors group-hover:text-fg" aria-hidden>
              {t.products.readMore}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            {project.website ? (
              <a
                href={project.website}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 rounded-md border border-line px-2.5 py-1.5 text-sm text-fg transition-colors hover:border-[var(--p)]"
              >
                {t.products.open}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                <span className="sr-only"> {project.name} (åpnes i ny fane)</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
