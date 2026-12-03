import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LogoMark } from "@/components/logo";
import { ProductLogo } from "@/components/product-bits";
import { SectionHeading, TopoBackdrop } from "@/components/sections";
import { siteConfig } from "@/config/site";
import { asset } from "@/lib/asset";
import { getVisibleProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Om Ivansoft",
  description: `${siteConfig.founder.name} fra Fredrikstad lager nettjenester, apper og spill drevet av nysgjerrighet og praktiske behov.`,
  alternates: { canonical: "/om" },
};

const interests = ["Teknologi", "Problemløsning", "Naturvitenskap", "Geologi", "Friluftsliv", "Spill", "Tilgjengelig informasjon"];

export default function AboutPage() {
  const projects = getVisibleProjects();
  const tech = Array.from(new Set(projects.flatMap((p) => p.technologies ?? []))).sort((a, b) => a.localeCompare(b, "nb"));

  return (
    <div className="container-page pt-16 md:pt-24">
      <SectionHeading as="h1" eyebrow="Om Ivansoft" title="Nysgjerrig på hvordan ting fungerer – og hvordan de kan fungere bedre." />

      <div className="mt-14 grid gap-12 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <aside>
          <figure className="card relative aspect-[4/5] overflow-hidden">
            {siteConfig.founder.portrait ? (
              <Image
                src={asset(siteConfig.founder.portrait)}
                alt={`Portrett av ${siteConfig.founder.name}`}
                fill
                sizes="(min-width: 1024px) 320px, 100vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <TopoBackdrop />
                <LogoMark className="relative h-24 w-24 text-fg" />
              </div>
            )}
          </figure>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4 border-b border-line pb-3">
              <dt className="text-subtle">Grunnlegger</dt>
              <dd>{siteConfig.founder.name}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-line pb-3">
              <dt className="text-subtle">Sted</dt>
              <dd>{siteConfig.founder.location}</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-line pb-3">
              <dt className="text-subtle">Prosjekter</dt>
              <dd>{projects.length}</dd>
            </div>
          </dl>
        </aside>

        <div>
          <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-muted [&>p:first-child]:text-xl [&>p:first-child]:text-fg">
            <p>Jeg heter {siteConfig.founder.name} og holder til i Fredrikstad.</p>
            <p>
              Med bakgrunn fra prosessindustrien og en mangeårig interesse for teknologi, problemløsning, naturvitenskap og
              geologi har jeg alltid vært nysgjerrig på hvordan ting fungerer – og hvordan de kan fungere bedre.
            </p>
            <p>
              Mange av prosjektene mine begynner med at jeg savner et verktøy i hverdagen. Det kan være noe så enkelt som å
              finne ut hvor jeg skal dra på telttur for å få best mulig vær, eller noe så spesielt som å sammenligne
              gammaspektre fra radioaktive mineraler.
            </p>
            <p>Jeg bruker moderne utviklingsverktøy og kunstig intelligens som en naturlig del av utviklingsprosessen.</p>
            <p>
              Ivansoft er stedet der jeg samler disse prosjektene, fra ferdige nettjenester til eksperimenter, spill og
              ideer som fortsatt er på tegnebrettet.
            </p>
          </div>

          <section aria-labelledby="interesser" className="mt-16">
            <h2 id="interesser" className="eyebrow">
              Drivkrefter
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {interests.map((i) => (
                <li key={i} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                  {i}
                </li>
              ))}
            </ul>
          </section>

          {tech.length > 0 ? (
            <section aria-labelledby="teknologi" className="mt-12">
              <h2 id="teknologi" className="eyebrow">
                Teknologi i prosjektene
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tech.map((x) => (
                  <li key={x} className="rounded-md bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted">
                    {x}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section aria-labelledby="fra-ide" className="mt-12">
            <h2 id="fra-ide" className="eyebrow">
              Fra spørsmål til produkt
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {projects.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link href={`/produkter/${p.slug}`} className="card flex items-center gap-3 p-3.5 transition-colors hover:border-line-strong">
                    <ProductLogo project={p} size="sm" />
                    <span className="min-w-0">
                      <span className="block text-sm font-medium">{p.name}</span>
                      <span className="block truncate text-xs text-subtle">{p.tagline ?? p.category}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
