/**
 * Filtergrupper i produktoversikten. Hvert produkt kan høre til flere grupper
 * via `groups`-feltet i src/data/projects.ts.
 *
 * «Alle» og «Under utvikling» legges til automatisk (sistnevnte styres av
 * statusen, se src/data/statuses.ts).
 */

export const productGroups = {
  web: { label: "Nettjenester" },
  app: { label: "Applikasjoner" },
  science: { label: "Vitenskap og geologi" },
  game: { label: "Spill" },
} as const;

export type ProductGroup = keyof typeof productGroups;
