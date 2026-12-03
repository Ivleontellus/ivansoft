"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { t } from "@/i18n";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export const navItems = [
  { href: "/", label: t.nav.home },
  { href: "/produkter", label: t.nav.products },
  { href: "/laboratoriet", label: t.nav.lab },
  ...(siteConfig.services.enabled ? [{ href: "/tjenester", label: t.nav.services }] : []),
  { href: "/om", label: t.nav.about },
  { href: "/kontakt", label: t.nav.contact },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(pathname);

  // Lukk mobilmenyen ved navigasjon.
  if (open && openedAt !== pathname) {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[color-mix(in_oklab,var(--bg)_92%,transparent)]">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="rounded-md" aria-label="Ivansoft – til forsiden">
          <Logo />
        </Link>

        <nav aria-label={t.nav.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                      active ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {item.label}
                    {active ? (
                      <span className="absolute inset-x-3 -bottom-[13px] h-px bg-accent" aria-hidden />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted hover:text-fg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.closeMenu : t.nav.menu}
            onClick={() => {
              setOpenedAt(pathname);
              setOpen((v) => !v);
            }}
          >
            {open ? <X className="h-4 w-4" aria-hidden /> : <Menu className="h-4 w-4" aria-hidden />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label={t.nav.mainNav}
        hidden={!open}
        className="border-t border-line bg-bg md:hidden"
      >
        <ul className="container-page flex flex-col py-3">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-md px-2 py-3 text-base ${
                    active ? "text-fg" : "text-muted"
                  }`}
                >
                  {item.label}
                  {active ? <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden /> : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
