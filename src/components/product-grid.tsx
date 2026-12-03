"use client";

import { useId, useState, type ReactNode } from "react";
import { t } from "@/i18n";
import type { FilterKey } from "@/lib/projects";

export type GridItem = {
  slug: string;
  /** Filtrene produktet treffer (beregnet på serveren). */
  matches: FilterKey[];
  wide: boolean;
  card: ReactNode;
};

export function ProductGrid({
  items,
  filters,
}: {
  items: GridItem[];
  filters: { key: FilterKey; label: string }[];
}) {
  const [active, setActive] = useState<FilterKey>("all");
  const statusId = useId();
  const visible = items.filter((i) => i.matches.includes(active));

  return (
    <div>
      <div role="group" aria-label={t.products.filterLabel} className="-mx-1 flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = items.filter((i) => i.matches.includes(f.key)).length;
          if (count === 0 && f.key !== "all") return null;
          const on = f.key === active;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={on}
              aria-controls={statusId}
              onClick={() => setActive(f.key)}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                on
                  ? "border-fg bg-fg text-bg"
                  : "border-line text-muted hover:border-line-strong hover:text-fg"
              }`}
            >
              {f.label}
              <span className={`font-mono text-[11px] ${on ? "text-bg/70" : "text-subtle"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p id={statusId} className="sr-only" aria-live="polite">
        {t.products.count(visible.length)}
      </p>

      {visible.length === 0 ? (
        <p className="mt-10 text-muted">{t.products.empty}</p>
      ) : (
        <ul className="mt-8 grid grid-flow-dense gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li key={item.slug} className={item.wide ? "sm:col-span-2" : undefined}>
              {item.card}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
