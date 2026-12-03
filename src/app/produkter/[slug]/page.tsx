import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CircleDashed, Download, CodeXml, Info } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { ProductLogo, ProductVisual, StatusBadge } from "@/components/product-bits";
import { ProductCard } from "@/components/product-card";
import { siteConfig } from "@/config/site";
import { statuses } from "@/data/statuses";
import { t } from "@/i18n";
import { asset } from "@/lib/asset";
import { formatDate, getProject, getRelatedProjects, getVisibleProjects, hostOf } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produkter/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = project.tagline ? `${project.name} – ${project.tagline}` : project.name;
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/produkter/${project.slug}` },
    openGraph: { title, description: project.description, url: `/produkter/${project.slug}`, type: "website" },
  };
}

export default async function ProductPage({ params }: PageProps<"/produkter/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project);
  const status = statuses[project.status];
  const hasFeatures = (project.features?.length ?? 0) > 0;
  const hasPlanned = (project.plannedFeatures?.length ?? 0) > 0;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": project.groups.includes("game") ? "VideoGame" : "SoftwareApplication",
    name: project.name,
    description: project.description,
    applicationCategory: project.category,
    ...(project.website ? { url: project.website } : {}),
    ...(project.version ? { softwareVersion: project.version } : {}),
    author: { "@type": "Person", name: siteConfig.founder.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
  };

  return (
    <article style={{ "--p": project.accentColor } as CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <div className="relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] opacity-[0.10]"
          style={{ background: `radial-gradient(60% 60% at 20% 0%, ${project.accentColor}, transparent 70%)` }}
          aria-hidden
        />
        <div className="container-page relative pb-12 pt-10 md:pb-16 md:pt-14">
          <Link href="/produkter" className="group inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
            {t.detail.back}
          </Link>

          <header className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="flex items-center gap-4">
                <ProductLogo project={project} size="lg" />
                <div>
                  <p className="eyebrow">{project.category}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <StatusBadge status={project.status} />
                    {project.version ? (
                      <span className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted">v{project.version}</span>
                    ) : null}
                  </div>
                </div>
              </div>
              <h1 className="mt-8 text-5xl font-semibold tracking-[-0.045em] sm:text-6xl md:text-7xl">{project.name}</h1>
              {project.tagline ? <p className="mt-4 max-w-2xl text-xl text-muted sm:text-2xl">{project.tagline}</p> : null}
            </div>

            <div className="flex flex-wrap gap-3">
              {project.website ? (
                <a href={project.website} target="_blank" rel="noopener" className="btn btn-primary">
                  {t.detail.visit} {hostOf(project.website)}
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              ) : null}
              {project.github ? (
                <a href={project.github} target="_blank" rel="noopener" className="btn btn-ghost">
                  <CodeXml className="h-4 w-4" aria-hidden />
                  {t.detail.source}
                </a>
              ) : null}
              {project.download?.map((d) => (
                <a key={d.href} href={d.href} className="btn btn-ghost">
                  <Download className="h-4 w-4" aria-hidden />
                  {d.label}
                </a>
              ))}
            </div>
          </header>

          {project.notice ? (
            <p className="mt-8 flex max-w-3xl items-start gap-3 rounded-xl border border-line bg-surface p-4 text-sm leading-relaxed">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--p)]" aria-hidden />
              {project.notice}
            </p>
          ) : null}

          <figure className="mt-10">
            <ProductVisual
              project={project}
              priority
              animated
              sizes="(min-width: 1216px) 1152px, 100vw"
              className="card aspect-[16/10] w-full sm:aspect-[16/8]"
            />
            {!project.coverImage ? <figcaption className="mt-3 text-xs text-subtle">{t.detail.illustrationNote}</figcaption> : null}
          </figure>
        </div>
      </div>

      <div className="container-page grid gap-14 pt-14 lg:grid-cols-[1fr_19rem] lg:gap-20">
        <div className="min-w-0 space-y-16">
          {project.longDescription?.length ? (
            <Block title={t.detail.story}>
              <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted [&>p:first-child]:text-fg">
                {project.longDescription.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </Block>
          ) : null}

          {project.problem ? (
            <Block title={t.detail.problem}>
              <p className="max-w-2xl border-l-2 border-[var(--p)] pl-5 text-lg leading-relaxed">{project.problem}</p>
            </Block>
          ) : null}

          {hasFeatures || hasPlanned ? (
            <div className={`grid gap-10 ${hasFeatures && hasPlanned ? "md:grid-cols-2" : ""}`}>
              {hasFeatures ? (
                <Block title={t.detail.features} note={t.detail.featuresNote}>
                  <ul className="space-y-3">
                    {project.features!.map((f) => (
                      <li key={f} className="flex gap-3 leading-relaxed">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--p)]" aria-hidden />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </Block>
              ) : null}
              {hasPlanned ? (
                <Block title={t.detail.planned} note={t.detail.plannedNote}>
                  <ul className="space-y-3">
                    {project.plannedFeatures!.map((f) => (
                      <li key={f} className="flex gap-3 leading-relaxed text-muted">
                        <CircleDashed className="mt-1 h-4 w-4 shrink-0 text-subtle" aria-hidden />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </Block>
              ) : null}
            </div>
          ) : null}

          {project.screenshots?.length ? (
            <Block title={t.detail.screenshots}>
              <div className="grid gap-5 sm:grid-cols-2">
                {project.screenshots.map((s) => (
                  <figure key={s.src} className="space-y-2">
                    <div className="card relative aspect-[16/10] overflow-hidden">
                      <Image src={asset(s.src)} alt={s.alt} fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover object-top" />
                    </div>
                    {s.caption ? <figcaption className="text-sm text-subtle">{s.caption}</figcaption> : null}
                  </figure>
                ))}
              </div>
            </Block>
          ) : null}

          {project.changelog?.length ? (
            <Block title={t.detail.changelog}>
              <ol className="space-y-8 border-l border-line pl-6">
                {project.changelog.map((c, i) => (
                  <li key={i} className="relative">
                    <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-[var(--p)]" aria-hidden />
                    <p className="flex flex-wrap items-baseline gap-x-3 font-medium">
                      {c.version ? <span className="font-mono">v{c.version}</span> : null}
                      {c.title ? <span>{c.title}</span> : null}
                      {c.date ? <time dateTime={c.date} className="text-sm font-normal text-subtle">{formatDate(c.date)}</time> : null}
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                      {c.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </Block>
          ) : null}

          {siteConfig.services.enabled && project.offer !== false ? (
            <section aria-labelledby="ta-i-bruk" className="card relative overflow-hidden p-6 sm:p-8">
              <span className="absolute inset-y-0 left-0 w-[3px] bg-[var(--p)]" aria-hidden />
              <h2 id="ta-i-bruk" className="text-xl font-semibold tracking-tight">
                {["launched", "beta", "testing"].includes(project.status)
                  ? `Vil du ta i bruk ${project.name}?`
                  : `Vil du være med å utvikle ${project.name}?`}
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">
                {["launched", "beta", "testing"].includes(project.status)
                  ? `${project.name} kan tilpasses og tas i bruk av kommuner, foreninger og bedrifter – med kildekode, oppsett og oppfølging etter avtale.`
                  : `Prosjektet er ikke ferdig. Har du et behov det kan løse, kan du være med å forme det – og ta det i bruk når det er klart.`}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/kontakt" className="btn btn-primary">
                  Ta kontakt
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link href="/tjenester" className="btn btn-ghost">
                  Slik fungerer det
                </Link>
              </div>
            </section>
          ) : null}
        </div>

        <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
          <div>
            <h2 className="eyebrow">{t.detail.facts}</h2>
            <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
              <Row label={t.detail.status}>
                <span title={status.description}>{status.label}</span>
              </Row>
              <Row label="Kategori">{project.category}</Row>
              {project.version ? <Row label={t.detail.version}>{project.version}</Row> : null}
              {project.releaseDate ? (
                <Row label={t.detail.released}>
                  <time dateTime={project.releaseDate}>{formatDate(project.releaseDate)}</time>
                </Row>
              ) : null}
              {project.facts?.map((f) => (
                <Row key={f.label} label={f.label}>
                  {f.value}
                </Row>
              ))}
            </dl>
          </div>

          {project.technologies?.length ? (
            <div>
              <h2 className="eyebrow">{t.detail.tech}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((x) => (
                  <li key={x} className="rounded-md bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {project.links?.length ? (
            <div>
              <h2 className="eyebrow">{t.detail.links}</h2>
              <ul className="mt-4 space-y-2">
                {project.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener" className="group inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
                      {l.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>

      {related.length > 0 ? (
        <section aria-labelledby="relaterte" className="container-page pt-24">
          <h2 id="relaterte" className="text-2xl font-semibold tracking-tight">
            {t.detail.related}
          </h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard project={p} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}

function Block({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section>
      <div className="mb-6 flex items-baseline gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {note ? <span className="font-mono text-xs uppercase tracking-wider text-subtle">{note}</span> : null}
      </div>
      {children}
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-4 py-3">
      <dt className="text-subtle">{label}</dt>
      <dd className="text-right">{children}</dd>
    </div>
  );
}
