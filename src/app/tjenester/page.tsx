import { ArrowRight, Boxes, Lightbulb, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductLogo, StatusBadge } from "@/components/product-bits";
import { SectionHeading, TopoBackdrop } from "@/components/sections";
import { siteConfig } from "@/config/site";
import { getVisibleProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Tjenester",
  description:
    "Ta i bruk et av Ivansofts produkter i din kommune, forening eller bedrift – eller få hjelp til å gjøre din egen idé om til et fungerende verktøy.",
  alternates: { canonical: "/tjenester" },
};

const offers = [
  {
    icon: Boxes,
    title: "Ta i bruk et produkt",
    text: "Alle produktene kan tilpasses og tas i bruk av andre – med kildekode, oppsett og oppfølging etter avtale.",
    example: "Et produkt kan for eksempel tilpasses en kommune, en forening eller en bedrift med eget innhold og egen profil.",
  },
  {
    icon: Lightbulb,
    title: "Utvikle din egen idé",
    text: "Har du et behov eller en idé du ikke finner noen løsning på? Jeg hjelper deg fra første skisse til et verktøy som virker.",
    example: "Metallradar startet med en nabo som var opptatt av handel med edelmetaller.",
  },
  {
    icon: Wrench,
    title: "Oppfølging og videreutvikling",
    text: "Programvare blir aldri helt ferdig. Feilretting, drift og nye funksjoner kan avtales over tid.",
  },
];

const steps = [
  { title: "Samtale", text: "Vi finner ut hva behovet egentlig er, og om et eksisterende produkt kan brukes." },
  { title: "Skisse og prototype", text: "En tidlig versjon du kan prøve, slik at vi ser at vi er på rett spor." },
  { title: "Utvikling", text: "Løsningen bygges ferdig i tett dialog, med jevnlige versjoner underveis." },
  { title: "Overlevering og oppfølging", text: "Publisering, dokumentasjon og videre oppfølging slik vi har avtalt." },
];

export default function ServicesPage() {
  if (!siteConfig.services.enabled) notFound();
  const products = getVisibleProjects().filter((p) => p.offer !== false);

  return (
    <div className="container-page pt-16 md:pt-24">
      <SectionHeading
        as="h1"
        eyebrow="Tjenester"
        title="Fra idé til et verktøy som faktisk brukes."
        lead="Produktene mine startet som egne behov – eller noen andres. Nå kan de også bli dine, og din idé kan bli den neste."
      />

      <ul className="mt-14 grid gap-5 lg:grid-cols-3">
        {offers.map(({ icon: Icon, title, text, example }) => (
          <li key={title} className="card flex flex-col p-6 sm:p-8">
            <Icon className="h-6 w-6 text-accent" aria-hidden />
            <h2 className="mt-6 text-xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-3 leading-relaxed text-muted">{text}</p>
            {example ? (
              <p className="mt-6 border-l-2 border-accent pl-4 text-sm leading-relaxed">{example}</p>
            ) : null}
          </li>
        ))}
      </ul>

      <section aria-labelledby="slik" className="mt-28">
        <h2 id="slik" className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Slik jobber vi sammen
        </h2>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-surface p-6">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm text-subtle">Pris, vilkår og hva som leveres – kildekode, drift eller begge deler – avtales for hvert prosjekt.</p>
      </section>

      <section aria-labelledby="produkter-tilbud" className="mt-28">
        <h2 id="produkter-tilbud" className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Produkter som kan tas i bruk
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          Både ferdige tjenester og prosjekter under utvikling. Er noe fortsatt på idéstadiet, kan du være med å forme det.
        </p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/produkter/${p.slug}`}
                className="card group flex h-full items-start gap-3.5 p-4 transition-colors hover:border-line-strong"
              >
                <ProductLogo project={p} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-medium">{p.name}</span>
                    <ArrowRight className="h-4 w-4 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
                  </span>
                  <span className="mt-0.5 block text-xs text-subtle">{p.category}</span>
                  <StatusBadge status={p.status} className="mt-3" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ta-kontakt" className="card relative mt-28 overflow-hidden">
        <TopoBackdrop />
        <div className="relative flex flex-col items-start gap-6 p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="ta-kontakt" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Har du et behov, et spørsmål eller en idé?
            </h2>
            <p className="mt-3 max-w-xl text-muted">Fortell kort hva det gjelder, så tar vi det derfra. Uforpliktende.</p>
          </div>
          <Link href="/kontakt" className="btn btn-primary">
            Ta kontakt
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}
