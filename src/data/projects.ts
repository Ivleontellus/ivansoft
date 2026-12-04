/**
 * ─────────────────────────────────────────────────────────────────────────
 *  PRODUKTDATA FOR IVANSOFT
 * ─────────────────────────────────────────────────────────────────────────
 *
 *  Alle produkter defineres her. Produktoversikten, filtrene, Laboratoriet,
 *  detaljsidene (/produkter/<slug>), sitemap og relaterte produkter
 *  genereres automatisk fra denne listen.
 *
 *  Nytt produkt: kopier et objekt, gi det ny `id` og `slug`, og fyll inn.
 *  Felt du ikke har innhold til kan utelates – seksjonen skjules da.
 *
 *  Regler for innholdet:
 *  - `features` = funksjoner som FINNES i dag.
 *  - `plannedFeatures` = funksjoner som er PLANLAGT.
 *  - `website` / `download` skal bare fylles inn når adressen er kontrollert
 *    og faktisk virker. Ved tvil: la feltet stå tomt.
 *  - Ingen oppdiktede brukertall, priser, anmeldelser eller datoer.
 */

import type { ProductGroup } from "./categories";
import type { StatusKey } from "./statuses";

export type Screenshot = {
  /** Sti i /public, f.eks. "/images/products/soldra/forside.png". */
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
};

export type ProjectLink = { label: string; href: string };

export type ChangelogEntry = {
  version?: string;
  /** ISO-dato, f.eks. "2026-06-30". */
  date?: string;
  title?: string;
  items: string[];
};

export type Project = {
  id: string;
  /** Brukes i adressen: /produkter/<slug> */
  slug: string;
  name: string;
  tagline?: string;
  /** Kort beskrivelse til kort og metadata (1–2 setninger). */
  description: string;
  /** Lengre tekst om prosjektet. Ett element per avsnitt. */
  longDescription?: string[];
  /** Hvilket problem produktet løser. */
  problem?: string;
  /** Visningskategori, f.eks. «Vær og friluftsliv». */
  category: string;
  /** Filtergrupper (se src/data/categories.ts). */
  groups: ProductGroup[];
  /** Utviklingsstatus (se src/data/statuses.ts). */
  status: StatusKey;
  /** Egen logofil i /public. Uten denne brukes innebygd SVG-merke. */
  logo?: string;
  /** Eget forsidebilde i /public. Uten dette brukes innebygd illustrasjon. */
  coverImage?: string;
  /** Ekte skjermbilder. */
  screenshots?: Screenshot[];
  /** Produktets aksentfarge (hex). */
  accentColor: string;
  website?: string;
  github?: string;
  download?: ProjectLink[];
  /** Andre eksterne lenker. */
  links?: ProjectLink[];
  technologies?: string[];
  /** Korte nøkkelopplysninger, f.eks. Plattform: PC. */
  facts?: { label: string; value: string }[];
  features?: string[];
  plannedFeatures?: string[];
  version?: string;
  /** ISO-dato. Bare fyll inn ekte datoer. */
  releaseDate?: string;
  changelog?: ChangelogEntry[];
  /** Viktig merknad som vises tydelig, f.eks. om uavhengighet. */
  notice?: string;
  /**
   * Vis «Ta i bruk / Vær med å utvikle»-boksen på produktsiden.
   * Standard er true. Sett til false for produkter som ikke tilbys.
   */
  offer?: boolean;
  /** Fremhevet (større kort på forsiden). */
  featured?: boolean;
  /** Sett til false for å skjule produktet helt. */
  visible?: boolean;
  /** Lavere tall vises først. */
  sortOrder?: number;
};

export const projects: Project[] = [
  // ───────────────────────────────────────────── 01 SOLDRA
  {
    id: "01",
    slug: "soldra",
    name: "Soldra",
    tagline: "Finn det beste været.",
    description:
      "Værmeldingene er sjelden enige. Soldra sjekker flere værtjenester for stedet du søker på, og viser deg det beste været blant de mest sannsynlige – helt ekte værmeldinger.",
    longDescription: [
      "Værmeldingene er sjelden enige. Én tjeneste lover regn, en annen sol – for det samme stedet og den samme dagen.",
      "Soldra henter værmeldingene fra flere værtjenester for stedet du søker på, sammenligner dem og viser deg det beste været blant de mest sannsynlige. Alt er ekte meteorologi; ingenting er pyntet på eller funnet opp.",
      "Laget for alle som planlegger tur, helg eller utflukt – og som heller vil se det lyse i værmeldingen.",
    ],
    problem:
      "Ulike værapper gir ulike svar for samme sted. I stedet for å sjekke dem én etter én, samler Soldra dem og viser deg det beste været.",
    category: "Vær og friluftsliv",
    groups: ["web"],
    status: "launched",
    accentColor: "#F5B83D",
    website: "https://soldra.no",
    technologies: ["Next.js", "TypeScript"],
    features: [
      "Henter værmeldinger fra flere værtjenester",
      "Sammenligner meldingene og viser det beste av de mest sannsynlige",
      "Søk med autoutfylling der norske steder prioriteres",
      "Timevisning for et helt døgn, med vind per time",
      "Badetemperatur i sjø og fjord for steder ved kysten",
    ],
    featured: true,
    visible: true,
    sortOrder: 1,
  },

  // ───────────────────────────────────────────── 02 METALLRADAR
  {
    id: "02",
    slug: "metallradar",
    name: "Metallradar",
    tagline: "Finn den beste prisen på edelmetaller.",
    description:
      "Samler og sammenligner priser på gull og sølv fra forskjellige forhandlere og oppkjøpere.",
    longDescription: [
      "En tjeneste som samler og sammenligner priser på gull og sølv fra forskjellige forhandlere og oppkjøpere.",
      "Målet er å gjøre markedet mer oversiktlig gjennom sammenligning av kjøpspriser, salgspriser, spotpriser og priser per gram og troy ounce.",
      "Ideen kom fra en nabo med stor interesse for handel med edelmetaller – et godt eksempel på hvordan en annens behov kan bli til et ferdig verktøy.",
    ],
    problem:
      "Prisene hos forhandlere og oppkjøpere er spredt på mange nettsider og vanskelige å sammenligne mot spotprisen.",
    category: "Prisoversikt og markedsdata",
    groups: ["web"],
    status: "launched",
    accentColor: "#D4AF37",
    website: "https://www.metallradar.no",
    features: [
      "Sammenligning av oppkjøperpriser mot spotpris for gull og sølv",
      "Gullkalkulator etter vekt og karat",
      "Sølvkalkulator etter vekt og finhet",
      "Oversikt over beste pris for gull og sølv",
      "Oversikt over mynter og barrer med filtrering",
      "Veiledning om karat og finhet",
    ],
    notice: "Metallradar er en uavhengig prissammenligningstjeneste.",
    featured: false,
    visible: true,
    sortOrder: 2,
  },

  // ───────────────────────────────────────────── 03 SCANDES
  {
    id: "03",
    slug: "scandes",
    name: "SCANDES",
    tagline: "Discover Norway beneath the surface.",
    description:
      "En internasjonal markedsplass der samlere over hele verden kan finne ekte norske mineraler – direkte fra norske samlere.",
    longDescription: [
      "SCANDES står for Scandinavian Collectors And Natural Discoveries Exchange Society. Tjenesten kobler samlere i hele verden med norske samlere som tilbyr ekte norske mineralstuffer.",
      "Ambisjonen er noe mer enn en vanlig nettbutikk: en kombinasjon av museum, samlermarked og database over mineraler og norske funnsteder.",
      "Kjøper og samler avtaler betaling og frakt direkte med hverandre.",
    ],
    problem:
      "Norske mineraler er ettertraktet internasjonalt, men det har manglet et ryddig sted der utenlandske samlere kan finne dem med god dokumentasjon av art og funnsted.",
    category: "Mineraler og samlermarked",
    groups: ["web", "science"],
    status: "launched",
    accentColor: "#9B7BF7",
    website: "https://www.scandes.no",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    features: [
      "Annonser for mineralstuffer med bildegalleri",
      "Innlogging med Google for samlere som vil legge ut stuffer",
      "Mineraldatabase sortert etter Nickel–Strunz-klassifikasjonen",
      "Sider om norske funnsteder, koblet til annonsene",
      "Merking av UV-fluorescerende mineraler og bilder tatt i UV-lys",
      "Kontaktskjema fra kjøper direkte til samleren",
      "Norsk og engelsk språk",
    ],
    featured: true,
    visible: true,
    sortOrder: 3,
  },

  // ───────────────────────────────────────────── 04 CALL OF THE PORTS
  {
    id: "04",
    slug: "call-of-the-ports",
    name: "Call of the Ports",
    tagline: "Havet er fullt av muligheter.",
    description:
      "Et strategisk sjøfarts- og handelsspill der du navigerer mellom havner, planlegger handelsruter og bygger opp din egen maritime virksomhet.",
    longDescription: [
      "Et strategisk sjøfarts- og handelsspill der spilleren skal navigere mellom havner, planlegge handelsruter og bygge opp sin egen maritime virksomhet.",
      "Verdenskartet er et rutenett av sekskanter generert fra et ekte jordkart, der stred og kanaler som Gibraltar, Øresund, Suez og Panama er tilpasset for seilas.",
      "Spillet er under utvikling.",
    ],
    category: "Spill",
    groups: ["game"],
    status: "in-development",
    accentColor: "#4F8FD9",
    technologies: ["Godot 4", "GDScript"],
    facts: [
      { label: "Spillmotor", value: "Godot 4" },
      { label: "Plattform", value: "PC" },
      { label: "Språk i spillet", value: "Norsk og engelsk" },
    ],
    features: [
      "Handel mellom havner",
      "Sekskantet verdenskart generert fra et ekte jordkart",
      "Ruteberegning til sjøs, også gjennom stred og kanaler",
      "Flåte med flere skip og felles rederikasse",
      "Ruteprognose med avstand, dager, drivstoff, avgifter og risiko",
      "Markedskart som rangerer havner for en valgt vare",
      "Regnskap over inntekter og utgifter",
      "Automatisk lagring",
    ],
    plannedFeatures: [
      "Skipsoppgraderinger",
      "Dynamiske markeder",
      "Vær og havstrømmer",
      "Mannskap",
      "Tilfeldige hendelser",
      "Skipsvrak og oppdagelser",
      "Historiske funn",
      "Minispill og overraskelser",
      "Konkurrerende skip",
    ],
    featured: true,
    visible: true,
    sortOrder: 5,
  },

  // ───────────────────────────────────────────── 05 POLRADAR
  {
    id: "05",
    slug: "polradar",
    name: "Polradar",
    tagline: "Finn ut hva som faktisk er i flasken.",
    description:
      "Et søkeverktøy for brennevin og likør i Vinmonopolets sortiment – søkbart på råstoff, produksjonsmetode og fatlagring.",
    longDescription: [
      "Et avansert søkeverktøy basert på produktinformasjon fra Vinmonopolet.",
      "Prosjektet skal gjøre det enklere å utforske produkter ut fra blant annet råstoff, opprinnelse, produksjonsmetoder, destillasjon og lagring der slike opplysninger er tilgjengelige.",
      "Utviklet for mennesker som ønsker å vite mer om hvordan et produkt er fremstilt.",
    ],
    problem:
      "Hos Vinmonopolet kan man ikke søke etter for eksempel fransk pærebrennevin eller plommebrennevin – opplysningene finnes ikke, eller bare som fritekst.",
    category: "Produktsøk og produktinformasjon",
    groups: ["web"],
    status: "beta",
    accentColor: "#C2703D",
    website: "https://polradar.ivan01.kloner.clh.no",
    github: "https://github.com/Ivleontellus/Polradar",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Meilisearch"],
    facts: [{ label: "Datakilde", value: "Vinmonopolets åpne API" }],
    features: [
      "Søk i brennevin og likør",
      "Kildehenvisning for hver opplysning",
      "Daglig synkronisering mot Vinmonopolets katalog",
    ],
    plannedFeatures: [
      "Søk på råstoff, opprinnelse og produksjonsmetode for hele sortimentet",
      "Opplysninger om destillasjon og fatlagring der det er tilgjengelig",
    ],
    notice:
      "Polradar er en uavhengig tjeneste og er ikke tilknyttet AS Vinmonopolet. Tjenesten selger ikke alkohol og formidler ingen kjøp.",
    visible: true,
    sortOrder: 6,
  },

  // ───────────────────────────────────────────── 06 BERGSPEKT
  {
    id: "06",
    slug: "bergspekt",
    name: "Bergspekt",
    tagline: "Utforsk mineralenes usynlige fingeravtrykk.",
    description:
      "Visualisering, analyse og sammenligning av gammaspektre fra mineraler og geologiske lokaliteter.",
    longDescription: [
      "Et vitenskapelig orientert programvareprosjekt for visualisering, analyse og sammenligning av gammaspektre fra mineraler og geologiske lokaliteter.",
      "Prosjektet tar utgangspunkt i målinger fra Radiacode og har som mål å bygge opp en referansedatabase med dokumenterte målinger fra mineraler, pegmatitter, gruver og andre geologiske forekomster.",
      "Bergspekt gir sannsynlighetsbaserte indikasjoner, ikke laboratoriepresise isotopbestemmelser. En Radiacode er en scintillasjonsdetektor med moderat energioppløsning, og konklusjonene holdes derfor nøkterne.",
    ],
    category: "Vitenskap, geologi og analyse",
    groups: ["science"],
    status: "in-development",
    accentColor: "#7CFF6B",
    technologies: ["Python", "FastAPI", "Next.js", "PostgreSQL", "uPlot"],
    facts: [{ label: "Måleinstrument", value: "Radiacode" }],
    features: [
      "Leser Radiacode-filer i XML og CSV",
      "Viser spektrum med logaritmisk og lineær akse",
      "Finner topper automatisk",
      "Sammenligner mot et innebygd isotopbibliotek (U-238-serien, Th-232-serien og K-40)",
    ],
    plannedFeatures: [
      "Sammenligning av målinger",
      "Referansebibliotek",
      "Informasjon om mineraler og lokaliteter",
      "Dokumentasjon av måleforhold",
      "Støtte til mineralidentifisering",
    ],
    featured: false,
    visible: true,
    sortOrder: 7,
  },

  // ───────────────────────────────────────────── 07 SANDØY EXPLORER
  {
    id: "07",
    slug: "sandoy-explorer",
    name: "Sandøy Explorer",
    tagline: "Søndre Sandøy, slik de som ferdes der kjenner den.",
    description:
      "Et interaktivt natur- og turkart over Søndre Sandøy på Hvaler, med lokale stier og detaljer som mangler i andre kart.",
    longDescription: [
      "Et interaktivt kartprosjekt med utgangspunkt i Søndre Sandøy på Hvaler.",
      "Ideen oppstod fordi mange eksisterende kart mangler stier og lokale detaljer som er kjent blant mennesker som ferdes på øya.",
      "Appen krever ingen innlogging og samler ingen personopplysninger.",
    ],
    category: "Kart, natur og friluftsliv",
    groups: ["web", "app"],
    status: "testing",
    accentColor: "#4FAE7A",
    website: "https://ivleontellus.github.io/sandoy-explorer/",
    github: "https://github.com/Ivleontellus/sandoy-explorer",
    technologies: ["React", "TypeScript", "Vite", "Leaflet"],
    facts: [{ label: "Kartgrunnlag", value: "Kartverket, OpenStreetMap og Riksantikvaren" }],
    features: [
      "Topografisk kart fra Kartverket, med flere kartlag",
      "Kjente turruter og lokale steder",
      "Import av GPS-spor (GPX)",
      "Solforhold basert på dato og klokkeslett",
      "Kulturminner og eldre bygninger fra Riksantikvaren",
      "Tidevann og fergetider for Hvalerferga",
      "Historier knyttet til hus og steder på øya",
      "Kan legges på hjemskjermen på mobilen",
    ],
    plannedFeatures: [
      "Naturinformasjon",
      "Geologiske interessepunkter",
      "Bær og sopp",
      "Historievandringer",
    ],
    offer: false,
    visible: true,
    sortOrder: 8,
  },

  // ───────────────────────────────────────────── 08 GEOCLUB
  {
    id: "08",
    slug: "geoclub",
    name: "GeoClub",
    tagline: "Mineralfunnsteder, delt trygt.",
    description:
      "En lukket app for geologiinteresserte, der medlemmene deler gode mineralfunnsteder i et trygt miljø. Bare for inviterte.",
    longDescription: [
      "Når mineralfunnsteder deles fritt på nettet, blir de fort slitt ned eller ødelagt. GeoClub er laget for å dele dem på en tryggere måte.",
      "Appen er lukket og invitasjonsbasert: bare medlemmer ser funnstedene, og nye medlemmer kommer inn ved invitasjon. Den er i drift og har allerede flere gode funnsteder, men er fortsatt i beta.",
      "GeoClub er utviklet som en webapplikasjon og pakket som en Android-applikasjon ved hjelp av Capacitor.",
    ],
    problem:
      "Åpne databaser gjør funnsteder kjent for alle, og populære steder kan bli ødelagt. GeoClub holder delingen innenfor en betrodd gruppe.",
    category: "Geologi og mobilapplikasjoner",
    groups: ["app", "science"],
    status: "beta",
    accentColor: "#D08C5B",
    website: "https://geoclub.ivan01.kloner.clh.no/login",
    technologies: ["Next.js", "TypeScript", "Capacitor"],
    facts: [
      { label: "Plattform", value: "Web og Android" },
      { label: "Tilgang", value: "Kun for inviterte medlemmer" },
    ],
    features: [
      "Deling av mineralfunnsteder i en lukket gruppe",
      "Medlemskap kun ved invitasjon",
      "Koordinering av turer",
      "Logging av besøk på funnstedene",
    ],
    notice:
      "GeoClub er lukket. Innloggingen er bare for medlemmer, og nye medlemmer kommer inn ved invitasjon.",
    visible: true,
    sortOrder: 9,
  },

  // ───────────────────────────────────────────── 09 MEDLEMSPORTAL
  {
    id: "09",
    slug: "medlemsportal",
    name: "Medlemsportal",
    tagline: "Mindre papirarbeid for frivilligheten.",
    description:
      "Et prosjekt for å forenkle administrasjonen av frivillige organisasjoner, klubber og foreninger.",
    longDescription: [
      "Et prosjekt for å forenkle administrasjonen av frivillige organisasjoner, klubber og foreninger.",
      "Utviklet med utgangspunkt i praktiske behov fra foreningslivet.",
      "Medlemsportal er et foreløpig produktnavn.",
    ],
    category: "Organisasjon og administrasjon",
    groups: ["web"],
    status: "idea",
    accentColor: "#E5836A",
    plannedFeatures: [
      "Medlemsregister",
      "Familie- og enkeltmedlemskap",
      "Medlemsprofiler",
      "Kontingentoversikt",
      "Arrangementer",
      "Påmelding til turer og møter",
      "Administrasjon for styret",
      "Import av eksisterende medlemslister",
    ],
    visible: true,
    sortOrder: 10,
  },

  // ───────────────────────────────────────────── LODDR
  {
    id: "10",
    slug: "loddr",
    name: "Loddr",
    tagline: "Trekk vinnere fra loddbøker.",
    description:
      "En enkel app for loddsalg og trekninger – for idrettslag, skoler, dugnader og arrangementer som vil ha en rask og tydelig trekning uten rot.",
    longDescription: [
      "Loddr er en moderne og enkel app for å gjennomføre loddsalg og trekninger på en ryddig og rettferdig måte. Den passer for idrettslag, skoler, dugnader og arrangementer.",
      "Appen er laget for ekte loddsalg, der loddbøker ofte selges som et sett som kan brukes to ganger ved at de brettes eller deles. Derfor kan samme bok brukes i to runder uten at man mister oversikten.",
      "Loddr samler ikke inn, lagrer ikke og deler ikke personopplysninger. Alt skjer lokalt på enheten.",
    ],
    problem:
      "Trekninger på dugnader og arrangementer blir fort rotete når mange loddbøker er i omløp. Loddr holder orden på bøker, nummerområder og vinnere.",
    category: "Arrangementer og frivillighet",
    groups: ["app"],
    status: "launched",
    logo: "/images/products/loddr/logo.png",
    accentColor: "#F28C28",
    download: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.lottery_drawer.app" }],
    facts: [
      { label: "Plattform", value: "Android" },
      { label: "Tilgjengelig", value: "Google Play (betalt app)" },
      { label: "Språk", value: "Norsk og engelsk" },
      { label: "Aldersgrense", value: "PEGI 3" },
    ],
    features: [
      "Flere loddbøker samtidig, merket med bokstav og farge",
      "Egne nummerområder per loddbok",
      "Samme loddbok kan brukes i to runder",
      "Markering av bøker som brukt eller helt oppbrukt",
      "Interaktiv trekning med animasjon, lyd og vibrasjon som kan slås av",
      "Historikk over vinnere med tidspunkt og loddbok",
      "Virker uten nett, uten innsamling av data",
    ],
    changelog: [
      { date: "2026-03-21", items: ["Forbedret visning og kompatibilitet med Android 16"] },
    ],
    visible: true,
    sortOrder: 4,
  },

  // ───────────────────────────────────────────── STUEVIKA BINGO
  {
    id: "11",
    slug: "stuevika-bingo",
    name: "Stuevika Bingo",
    description: "En digital bingo laget for sosiale arrangementer på Stuevika.",
    longDescription: [
      "En digital bingo laget for sosiale arrangementer på Stuevika.",
      "Appen er nede for øyeblikket på grunn av et problem med databasen, og blir tatt opp igjen senere.",
    ],
    category: "Arrangementer og spill",
    groups: ["app", "game"],
    status: "paused",
    accentColor: "#E0559A",
    technologies: ["Supabase"],
    visible: true,
    sortOrder: 12,
  },
];
