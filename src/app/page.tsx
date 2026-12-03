import { ArrowRight, Mail } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { HeroVisual } from "@/components/hero-visual";
import { LogoMark } from "@/components/logo";
import { LabBoard, MoreLink, ProductShowcase, SectionHeading, TopoBackdrop } from "@/components/sections";
import { siteConfig } from "@/config/site";
import { statuses } from "@/data/statuses";
import { t } from "@/i18n";
import { getVisibleProjects } from "@/lib/projects";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const delay = (s: number) => ({ "--delay": `${s}s` }) as CSSProperties;

export default function HomePage() {
  const all = getVisibleProjects();
  const launched = all.filter((p) => p.status === "launched").length;
  const inProgress = all.filter((p) => statuses[p.status].inProgress).length;

  return (
    <>
      {/* ───────────── HERO */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]" aria-hidden />
        <div className="container-page relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:py-28">
          <div>
            <p className="eyebrow anim-fade-up flex items-center gap-2.5" style={delay(0)}>
              <LogoMark className="h-4 w-4 text-fg" />
              {siteConfig.name} · {siteConfig.founder.location.split(",")[0]}
            </p>
            <h1
              id="hero-title"
              className="anim-fade-up mt-6 text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.045em] text-balance sm:text-6xl lg:text-[4.6rem]"
              style={delay(0.08)}
            >
              Programvare født av <span className="text-accent">nysgjerrighet</span>.
            </h1>
            <p className="anim-fade-up mt-5 text-lg text-muted" style={delay(0.16)}>
              {siteConfig.subtitle}
            </p>

            <div className="anim-fade-up mt-9 max-w-xl space-y-4 border-l border-line-strong pl-5 text-[1.05rem] leading-relaxed" style={delay(0.24)}>
              <p>
                {t.hero.intro[0]}
                <br />
                <span className="text-muted">{t.hero.intro[1]}</span>
              </p>
              <p className="text-muted">
                {t.hero.body[0]}
                <br />
                {t.hero.body[1]}
              </p>
              <p className="font-medium">{t.hero.outro}</p>
            </div>

            <div className="anim-fade-up mt-10 flex flex-wrap gap-3" style={delay(0.32)}>
              <Link href="/produkter" className="btn btn-primary">
                {t.hero.ctaProducts}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/laboratoriet" className="btn btn-ghost">
                {t.hero.ctaLab}
              </Link>
            </div>

            <dl className="anim-fade-up mt-12 flex gap-10 font-mono text-xs text-subtle" style={delay(0.4)}>
              <div>
                <dt className="uppercase tracking-wider">Prosjekter</dt>
                <dd className="mt-1 text-2xl text-fg">{String(all.length).padStart(2, "0")}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-wider">Lansert</dt>
                <dd className="mt-1 text-2xl text-fg">{String(launched).padStart(2, "0")}</dd>
              </div>
              <div>
                <dt className="uppercase tracking-wider">I arbeid</dt>
                <dd className="mt-1 text-2xl text-fg">{String(inProgress).padStart(2, "0")}</dd>
              </div>
            </dl>
          </div>

          <div className="anim-fade-up relative mx-auto w-full max-w-[560px]" style={delay(0.2)}>
            <HeroVisual className="h-auto w-full" />
          </div>
        </div>
      </section>

      {/* ───────────── PRODUKTER */}
      <section aria-labelledby="produkter" className="container-page pt-24 md:pt-32">
        <SectionHeading id="produkter" eyebrow={t.products.eyebrow} title={t.products.title} lead={t.products.lead} />
        <div className="mt-10">
          <ProductShowcase />
        </div>
      </section>

      {/* ───────────── LABORATORIET */}
      <section aria-labelledby="lab" className="container-page pt-28 md:pt-36">
        <SectionHeading
          id="lab"
          eyebrow={t.lab.eyebrow}
          title={t.lab.title}
          lead={t.lab.lead}
          action={<MoreLink href="/laboratoriet">Åpne Laboratoriet</MoreLink>}
        />
        <div className="mt-10">
          <LabBoard compact />
        </div>
      </section>

      {/* ───────────── TJENESTER */}
      {siteConfig.services.enabled ? (
        <section aria-labelledby="tjenester" className="container-page pt-28 md:pt-36">
          <SectionHeading
            id="tjenester"
            eyebrow={t.nav.services}
            title="Din idé kan bli den neste."
            lead="Produktene kan tilpasses og tas i bruk av kommuner, foreninger og bedrifter. Og har du et behov du ikke finner noen løsning på, kan jeg hjelpe deg å bygge den."
            action={<MoreLink href="/tjenester">Se tjenestene</MoreLink>}
          />
          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
            {[
              ["Ta i bruk et produkt", "Kildekode, tilpasning og oppfølging – tilpasset din organisasjon."],
              ["Utvikle din egen idé", "Fra første skisse til et verktøy som virker. Metallradar startet med en nabos behov."],
              ["Oppfølging over tid", "Drift, feilretting og nye funksjoner etter avtale."],
            ].map(([title, text], i) => (
              <li key={title} className="bg-surface p-6 sm:p-8">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* ───────────── OM */}
      <section aria-labelledby="om" className="container-page pt-28 md:pt-36">
        <div className="card relative overflow-hidden">
          <TopoBackdrop />
          <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_1.3fr] lg:p-16">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <span className="h-px w-6 bg-accent" aria-hidden />
                {t.nav.about}
              </p>
              <h2 id="om" className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Jeg lager verktøyene jeg selv savner.
              </h2>
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              <p>
                Jeg heter {siteConfig.founder.name} og holder til i Fredrikstad. Med bakgrunn fra prosessindustrien og en
                mangeårig interesse for teknologi, naturvitenskap og geologi har jeg alltid vært nysgjerrig på hvordan ting
                fungerer – og hvordan de kan fungere bedre.
              </p>
              <MoreLink href="/om">Les hele historien</MoreLink>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── KONTAKT */}
      <section aria-labelledby="kontakt" className="container-page pt-28 md:pt-36">
        <div className="flex flex-col items-start justify-between gap-8 border-y border-line py-12 md:flex-row md:items-center">
          <div>
            <h2 id="kontakt" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Tilbakemeldinger, feil eller en god idé?
            </h2>
            <p className="mt-3 max-w-xl text-muted">
              Alle prosjektene blir bedre av innspill fra dem som bruker dem.
            </p>
          </div>
          <Link href="/kontakt" className="btn btn-ghost">
            <Mail className="h-4 w-4" aria-hidden />
            {t.nav.contact}
          </Link>
        </div>
      </section>
    </>
  );
}
