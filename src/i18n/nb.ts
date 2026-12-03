/**
 * Tekster i grensesnittet (norsk bokmål).
 *
 * Forberedt for flere språk: lag en en.ts med samme nøkler og velg ordbok i
 * src/i18n/index.ts. Produktinnhold ligger i src/data/projects.ts.
 */
export const nb = {
  nav: {
    home: "Hjem",
    products: "Produkter",
    lab: "Laboratoriet",
    about: "Om Ivansoft",
    services: "Tjenester",
    contact: "Kontakt",
    menu: "Meny",
    closeMenu: "Lukk meny",
    skip: "Hopp til innhold",
    mainNav: "Hovednavigasjon",
  },
  theme: {
    toLight: "Bytt til lyst tema",
    toDark: "Bytt til mørkt tema",
  },
  hero: {
    intro: [
      "Det begynner som regel med et enkelt spørsmål.",
      "Hvorfor finnes det ikke en bedre løsning på dette?",
    ],
    body: [
      "Noen ganger ender det med en nettside.",
      "Andre ganger en app, et spill eller et helt nytt verktøy.",
    ],
    outro: "Her finner du resultatene.",
    ctaProducts: "Utforsk produktene",
    ctaLab: "Se hva jeg jobber med",
  },
  products: {
    eyebrow: "Produkter",
    title: "Verktøy, tjenester og spill",
    lead: "Alt fra ferdige nettjenester til spill og vitenskapelige verktøy. Hvert prosjekt startet med et konkret behov.",
    filterLabel: "Filtrer produkter",
    readMore: "Les mer",
    open: "Åpne",
    empty: "Ingen produkter i denne kategorien ennå.",
    illustration: "Illustrasjon",
    count: (n: number) => (n === 1 ? "1 produkt" : `${n} produkter`),
  },
  lab: {
    eyebrow: "Ivansoft Labs",
    title: "Laboratoriet",
    lead: "Her havner ideene som ennå ikke er ferdige. Noen blir til produkter. Andre blir til erfaring.",
    legend: "Statuser",
  },
  detail: {
    back: "Alle produkter",
    visit: "Besøk",
    source: "Kildekode",
    story: "Om prosjektet",
    problem: "Problemet det løser",
    features: "Funksjoner",
    featuresNote: "Finnes i dag",
    planned: "Planlagt",
    plannedNote: "Ikke ferdig ennå – kan endres",
    screenshots: "Skjermbilder",
    tech: "Teknologi",
    facts: "Fakta",
    status: "Status",
    version: "Versjon",
    released: "Lansert",
    changelog: "Endringslogg",
    links: "Lenker",
    downloads: "Nedlastinger",
    related: "Relaterte produkter",
    illustrationNote: "Illustrasjonen er en grafisk fremstilling, ikke et skjermbilde.",
  },
  footer: {
    made: "Laget i Fredrikstad.",
    noTracking: "Ingen sporing. Ingen informasjonskapsler.",
  },
} as const;

export type Dictionary = typeof nb;
