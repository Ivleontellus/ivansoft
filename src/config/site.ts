/**
 * Sentral konfigurasjon for merkevaren Ivansoft.
 *
 * Endre navn, slagord, kontaktkanaler og sosiale medier her – resten av
 * nettsiden henter verdiene herfra. Felt som står tomme (undefined / tom liste)
 * skjules automatisk på nettsiden.
 */

export type ContactChannel = {
  /** Kort navn som vises, f.eks. «GitHub» eller «Mastodon». */
  label: string;
  /** Full lenke, f.eks. https://github.com/brukernavn eller mailto:navn@domene.no */
  href: string;
  /** Valgfri forklaring under lenken. */
  note?: string;
};

export const siteConfig = {
  name: "Ivansoft",
  slogan: "Programvare født av nysgjerrighet.",
  subtitle: "Jeg lager verktøyene jeg selv savner.",
  description:
    "Ivansoft er Ivan Syversens uavhengige utviklingsmiljø i Fredrikstad – nettjenester, apper, spill og eksperimenter innen vær, friluftsliv, geologi og tilgjengelig informasjon.",

  /**
   * Nettstedets offentlige adresse. Brukes i sitemap, robots.txt og
   * Open Graph-metadata. Settes med miljøvariabelen NEXT_PUBLIC_SITE_URL
   * ved publisering (f.eks. https://ivansoft.no).
   */
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000",

  /**
   * Undermappe nettstedet ligger i (settes automatisk ved publisering på
   * GitHub Pages uten eget domene). Tom med eget domene.
   */
  basePath: process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "",

  /** Språk. Norsk bokmål er standard; strukturen er klar for engelsk senere. */
  locale: "nb" as const,
  ogLocale: "nb_NO",

  founder: {
    name: "Ivan Syversen",
    location: "Fredrikstad, Norge",
    /**
     * Portrettbilde. Legg bildet i /public/images/ og skriv stien her,
     * f.eks. "/images/ivan.jpg". Står feltet tomt, vises et grafisk merke.
     */
    portrait: undefined as string | undefined,
  },

  /**
   * Tjenester. Sett `enabled: false` for å skjule tjenestesiden, lenkene
   * og tilbudsboksene på produktsidene.
   */
  services: {
    enabled: true as boolean,
  },

  /**
   * Kontaktinformasjon. Ingenting er fylt inn ennå – legg inn ekte kanaler
   * når de er klare, så dukker de opp på kontaktsiden og i bunnteksten.
   */
  contact: {
    /** E-postadresse, f.eks. "post@ivansoft.no". */
    email: undefined as string | undefined,
    /** GitHub-profil, f.eks. "https://github.com/brukernavn". */
    github: undefined as string | undefined,
    /** Andre kanaler (LinkedIn, Mastodon, Discord osv.). */
    other: [] as ContactChannel[],
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Alle kontaktkanaler som faktisk er fylt inn. */
export function getContactChannels(): ContactChannel[] {
  const channels: ContactChannel[] = [];
  const { email, github, other } = siteConfig.contact;
  if (email) channels.push({ label: "E-post", href: `mailto:${email}`, note: email });
  if (github) channels.push({ label: "GitHub", href: github, note: github.replace(/^https?:\/\//, "") });
  channels.push(...other);
  return channels;
}
