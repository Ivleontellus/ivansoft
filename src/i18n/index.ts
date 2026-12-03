import { nb } from "./nb";

/**
 * Ordbøker per språk. Engelsk legges til senere slik:
 *   import { en } from "./en";
 *   export const dictionaries = { nb, en };
 */
export const dictionaries = { nb } as const;
export type Locale = keyof typeof dictionaries;
export const defaultLocale: Locale = "nb";

/** Gjeldende ordbok. Bytt til språk fra URL når engelsk innføres. */
export const t = dictionaries[defaultLocale];
