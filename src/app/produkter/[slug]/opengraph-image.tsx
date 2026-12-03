import { ImageResponse } from "next/og";
import { OgTemplate, ogSize } from "@/app/og-template";
import { statuses } from "@/data/statuses";
import { getProject, getVisibleProjects } from "@/lib/projects";

export const dynamic = "force-static";
export const dynamicParams = false;
export const alt = "Produkt fra Ivansoft";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getVisibleProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return new ImageResponse(
    <OgTemplate
      title={p?.name ?? "Ivansoft"}
      subtitle={p?.tagline ?? p?.description}
      eyebrow={p ? `${p.category} · ${statuses[p.status].label}` : undefined}
      accent={p?.accentColor}
    />,
    size,
  );
}
