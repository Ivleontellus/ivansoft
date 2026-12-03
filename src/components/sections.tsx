import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { statuses, statusOrder } from "@/data/statuses";
import { filters, getLabProjects, getVisibleProjects, matchesFilter } from "@/lib/projects";
import { contourSet } from "@/lib/svg";
import { ProductLogo, StatusBadge } from "./product-bits";
import { ProductCard } from "./product-card";
import { ProductGrid } from "./product-grid";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  as: Tag = "h2",
  action,
  id,
}: {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  as?: "h1" | "h2";
  action?: ReactNode;
  id?: string;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow flex items-center gap-2">
          <span className="h-px w-6 bg-accent" aria-hidden />
          {eyebrow}
        </p>
        <Tag id={id} className={`mt-4 font-semibold tracking-[-0.03em] text-balance ${Tag === "h1" ? "text-4xl sm:text-5xl md:text-6xl" : "text-3xl sm:text-4xl md:text-5xl"}`}>
          {title}
        </Tag>
        {lead ? <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">{lead}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex shrink-0 items-center gap-1.5 text-sm text-muted hover:text-fg">
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

/** Hele produktoversikten med filtrering. */
export function ProductShowcase() {
  const items = getVisibleProjects().map((p) => ({
    slug: p.slug,
    wide: Boolean(p.featured),
    matches: filters.map((f) => f.key).filter((k) => matchesFilter(p, k)),
    card: <ProductCard project={p} wide={Boolean(p.featured)} />,
  }));
  return <ProductGrid items={items} filters={filters} />;
}

/** Laboratoriet: prosjekter som ikke er lansert, gruppert etter status. */
export function LabBoard({ compact = false }: { compact?: boolean }) {
  const lab = getLabProjects();
  const groups = statusOrder
    .map((key) => ({ key, items: lab.filter((p) => p.status === key) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_17rem]">
      <ol className="card divide-y divide-line overflow-hidden">
        {groups.map((g) => (
          <li key={g.key} className="grid gap-4 p-5 sm:grid-cols-[10rem_1fr] sm:p-6">
            <div>
              <StatusBadge status={g.key} />
            </div>
            <ul className="grid gap-3">
              {g.items.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/produkter/${p.slug}`}
                    className="group flex items-start gap-3.5 rounded-lg p-1 -m-1 transition-colors hover:bg-surface-2"
                  >
                    <ProductLogo project={p} size="sm" />
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 font-medium">
                        {p.name}
                        <ArrowRight className="h-3.5 w-3.5 text-subtle opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                      </span>
                      {!compact ? <span className="mt-0.5 block text-sm leading-relaxed text-muted">{p.description}</span> : null}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <aside aria-labelledby="status-legend" className="card p-5 sm:p-6">
        <h3 id="status-legend" className="eyebrow">
          Statuser
        </h3>
        <dl className="mt-4 space-y-3">
          {statusOrder.map((key) => (
            <div key={key} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: statuses[key].tone }} aria-hidden />
              <div>
                <dt className="text-sm font-medium">{statuses[key].label}</dt>
                {!compact ? <dd className="text-xs leading-relaxed text-subtle">{statuses[key].description}</dd> : null}
              </div>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}

const topo = contourSet(600, 300, 560, 14, 77, 1.5);

/** Svakt topografisk mønster i bakgrunnen. */
export function TopoBackdrop({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`}
      aria-hidden
    >
      <g fill="none" stroke="var(--topo)" strokeWidth="1">
        {topo.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </svg>
  );
}
