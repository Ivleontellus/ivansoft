import { productGroups, type ProductGroup } from "@/data/categories";
import { projects, type Project } from "@/data/projects";
import { statuses, statusOrder, type StatusKey } from "@/data/statuses";

export type FilterKey = "all" | ProductGroup | "in-progress";

export const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Alle" },
  ...(Object.keys(productGroups) as ProductGroup[]).map((key) => ({
    key,
    label: productGroups[key].label,
  })),
  { key: "in-progress", label: "Under utvikling" },
];

export function getVisibleProjects(): Project[] {
  return projects
    .filter((p) => p.visible !== false)
    .sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
}

export function getProject(slug: string): Project | undefined {
  return getVisibleProjects().find((p) => p.slug === slug);
}

export function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "in-progress") return statuses[project.status].inProgress;
  return project.groups.includes(filter);
}

export function getLabProjects(): Project[] {
  return getVisibleProjects()
    .filter((p) => statuses[p.status].inLab)
    .sort((a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status));
}

export function getRelatedProjects(project: Project, limit = 3): Project[] {
  return getVisibleProjects()
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({ p, score: p.groups.filter((g) => project.groups.includes(g)).length }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ p }) => p);
}

export function statusLabel(status: StatusKey): string {
  return statuses[status].label;
}

export function hostOf(url: string): string {
  try {
    const u = new URL(url);
    return (u.host + (u.pathname === "/" ? "" : u.pathname)).replace(/^www\./, "").replace(/\/$/, "");
  } catch {
    return url;
  }
}

const dateFormatter = new Intl.DateTimeFormat("nb-NO", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : dateFormatter.format(d);
}
