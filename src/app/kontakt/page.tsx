import { ArrowUpRight, Boxes, Bug, Handshake, Lightbulb, MessageSquare, MessagesSquare, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/sections";
import { getContactChannels, siteConfig } from "@/config/site";
import { getVisibleProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Tilbakemeldinger, feilrapporter, forslag til nye funksjoner, samarbeid eller generelle henvendelser til Ivansoft.",
  alternates: { canonical: "/kontakt" },
};

const topics = [
  { label: "Ta i bruk et produkt", icon: Boxes, text: "Kildekode, tilpasning og oppfølging for din organisasjon." },
  { label: "Utvikle min idé", icon: Sparkles, text: "Fortell kort om behovet eller ideen din." },
  { label: "Tilbakemelding", icon: MessageSquare, text: "Hva fungerer, og hva kunne vært bedre?" },
  { label: "Feilrapport", icon: Bug, text: "Beskriv hva du gjorde, hva som skjedde og hvilken enhet du brukte." },
  { label: "Forslag til ny funksjon", icon: Lightbulb, text: "Savner du noe? Mange av funksjonene startet som et ønske." },
  { label: "Samarbeid", icon: Handshake, text: "Data, kunnskap eller ideer som kan gjøre et prosjekt bedre." },
  { label: "Generell henvendelse", icon: MessagesSquare, text: "Alt annet." },
];

export default function ContactPage() {
  const channels = getContactChannels();
  const email = siteConfig.contact.email;
  const projects = getVisibleProjects();
  const withRepo = projects.filter((p) => p.github);

  return (
    <div className="container-page pt-16 md:pt-24">
      <SectionHeading
        as="h1"
        eyebrow="Kontakt"
        title="Si fra – det gjør prosjektene bedre."
        lead="Tilbakemeldinger, feil, ideer og samarbeid er alltid velkomne."
      />

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {topics.map(({ label, icon: Icon, text }) => (
          <li key={label} className="card p-5">
            <Icon className="h-5 w-5 text-accent" aria-hidden />
            <h2 className="mt-4 text-sm font-semibold">{label}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          {email ? (
            <ContactForm email={email} topics={topics.map((t) => t.label)} products={projects.map((p) => p.name)} />
          ) : (
            <div className="card p-6 sm:p-8">
              <h2 className="text-lg font-semibold">Kontaktinformasjon kommer</h2>
              <p className="mt-2 leading-relaxed text-muted">
                En egen e-postadresse for Ivansoft er ikke publisert ennå. Inntil videre kan du bruke tilbakemeldingskanalene
                i de enkelte prosjektene.
              </p>
            </div>
          )}
        </div>

        <div className="space-y-8">
          {channels.length > 0 ? (
            <section aria-labelledby="kanaler">
              <h2 id="kanaler" className="eyebrow">
                Kanaler
              </h2>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {channels.map((c) => (
                  <li key={c.href}>
                    <a href={c.href} rel="me noopener" className="group flex items-center justify-between py-3.5">
                      <span>
                        <span className="block font-medium">{c.label}</span>
                        {c.note ? <span className="text-sm text-subtle">{c.note}</span> : null}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-subtle group-hover:text-fg" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {withRepo.length > 0 ? (
            <section aria-labelledby="feil">
              <h2 id="feil" className="eyebrow">
                Feilrapporter på GitHub
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Disse prosjektene har åpen kildekode. Der kan du melde feil og foreslå forbedringer direkte (krever en gratis
                GitHub-konto).
              </p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {withRepo.map((p) => (
                  <li key={p.slug}>
                    <a href={p.github} target="_blank" rel="noopener" className="group flex items-center justify-between py-3.5">
                      <span className="font-medium">{p.name}</span>
                      <ArrowUpRight className="h-4 w-4 text-subtle group-hover:text-fg" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <p className="text-sm text-subtle">
            Les mer <Link href="/om" className="link-underline text-muted">om Ivansoft</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
