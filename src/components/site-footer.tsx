import Link from "next/link";
import { getContactChannels, siteConfig } from "@/config/site";
import { t } from "@/i18n";
import { getVisibleProjects } from "@/lib/projects";
import { LogoMark } from "./logo";

export function SiteFooter() {
  const products = getVisibleProjects();
  const channels = getContactChannels();
  const year = 2026; // Statisk, så siden kan forhåndsgenereres. Oppdater ved behov.

  return (
    <footer className="mt-32 border-t border-line">
      <div className="container-page grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-7 w-7 text-fg" />
            <span className="font-semibold tracking-tight">{siteConfig.name}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">{siteConfig.slogan}</p>
          <p className="mt-2 text-sm text-subtle">
            {siteConfig.founder.name} · {siteConfig.founder.location}
          </p>
        </div>

        <FooterCol title="Produkter">
          {products.slice(0, 6).map((p) => (
            <FooterLink key={p.slug} href={`/produkter/${p.slug}`}>
              {p.name}
            </FooterLink>
          ))}
          {products.length > 6 ? <FooterLink href="/produkter">Se alle →</FooterLink> : null}
        </FooterCol>

        <FooterCol title="Ivansoft">
          <FooterLink href="/laboratoriet">{t.nav.lab}</FooterLink>
          {siteConfig.services.enabled ? <FooterLink href="/tjenester">{t.nav.services}</FooterLink> : null}
          <FooterLink href="/om">{t.nav.about}</FooterLink>
          <FooterLink href="/kontakt">{t.nav.contact}</FooterLink>
        </FooterCol>

        {channels.length > 0 ? (
          <FooterCol title="Kontakt">
            {channels.map((c) => (
              <li key={c.href}>
                <a href={c.href} className="text-sm text-muted hover:text-fg" rel="me noopener">
                  {c.note ?? c.label}
                </a>
              </li>
            ))}
          </FooterCol>
        ) : null}
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-subtle sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.name}. {t.footer.made}
          </p>
          <p>{t.footer.noTracking}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="eyebrow">{title}</h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-muted transition-colors hover:text-fg">
        {children}
      </Link>
    </li>
  );
}
