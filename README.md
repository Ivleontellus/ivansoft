# Ivansoft

Hjemmesiden for Ivansoft – Ivan Syversens programvareprosjekter.
*«Programvare født av nysgjerrighet.»*

Bygget med **Next.js 16** (App Router), **TypeScript**, **Tailwind CSS 4** og **Lucide**-ikoner.
Nettstedet bygges som rene, statiske filer og publiseres gratis på **GitHub Pages**.
Ingen database, ingen server, ingen hostingkostnader og ingen sporing.

---

## Kjøre lokalt

Krever Node.js 20 eller nyere.

```powershell
cd site
npm install
npm run dev
```

Åpne <http://localhost:3000>. Siden oppdateres automatisk når du endrer filer.

Andre kommandoer:

| Kommando        | Hva den gjør                                        |
| --------------- | --------------------------------------------------- |
| `npm run dev`   | Utviklingsserver med automatisk oppdatering          |
| `npm run build` | Bygger statiske filer til mappen `out/` (sjekker også TypeScript) |
| `npm run preview` | Viser det ferdige bygget lokalt på <http://localhost:3000> |
| `npm run lint`  | Sjekker koden med ESLint                             |

## Publisere (GitHub Pages)

Publiseringen skjer automatisk med GitHub Actions (`.github/workflows/deploy.yml`) hver gang du pusher.

**Engangsoppsett:**

1. Lag et nytt repo på GitHub (f.eks. `ivansoft`) og push koden i `site/`-mappen dit:
   ```powershell
   cd site
   git remote add origin https://github.com/<brukernavn>/ivansoft.git
   git push -u origin main
   ```
2. I repoet på GitHub: **Settings → Pages → Build and deployment → Source: «GitHub Actions»**.
3. Gå til fanen **Actions** og kjør «Publiser til GitHub Pages» (eller push en endring).
   Etter et par minutter ligger siden på `https://<brukernavn>.github.io/ivansoft/`.

**Eget domene (anbefalt, f.eks. ivansoft.no):**

1. I repoet: **Settings → Pages → Custom domain**, skriv inn domenet og lagre. Kryss av for «Enforce HTTPS» når det er klart.
2. Hos domeneregistraren (f.eks. Webhuset): pek domenet til GitHub Pages
   (`www` som CNAME til `<brukernavn>.github.io`, og rotdomenet med A-poster til GitHubs adresser – se
   [GitHubs veiledning](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site)).
3. Kjør publiseringen på nytt. Adressen og undermappen hentes automatisk fra GitHub Pages, så sitemap,
   robots.txt og delebilder får riktig domene uten at du endrer noe i koden.

Hvorfor statisk? Siden har ingen server, så den koster ingenting å drifte og kan flyttes til hvilken som helst
statisk vert (GitHub Pages, Cloudflare Pages, Netlify eller eget webhotell) ved å laste opp innholdet i `out/`.

---

## Legge til et nytt produkt

Alle produkter ligger i **`src/data/projects.ts`**. Produktoversikten, filtrene, Laboratoriet,
produktsiden (`/produkter/<slug>`), sitemap, delebilder og «Relaterte produkter» lages automatisk.

1. Åpne `src/data/projects.ts`.
2. Kopier et eksisterende objekt og lim det inn i listen.
3. Endre minst `id`, `slug`, `name`, `description`, `category`, `groups`, `status` og `accentColor`.

```ts
{
  id: "10",
  slug: "mitt-nye-verktoy",          // blir /produkter/mitt-nye-verktoy
  name: "Mitt nye verktøy",
  tagline: "Kort slagord.",
  description: "Én–to setninger som vises på kortet.",
  longDescription: ["Første avsnitt.", "Andre avsnitt."],
  category: "Vær og friluftsliv",     // fritekst som vises
  groups: ["web"],                    // web | app | science | game  (filtrene)
  status: "prototype",                // se «Endre status» under
  accentColor: "#3BA9F5",
  website: "https://…",               // bare når adressen faktisk virker
  features: ["Det som finnes i dag"],
  plannedFeatures: ["Det som er planlagt"],
  sortOrder: 10,
},
```

Alle feltene er beskrevet i typen `Project` øverst i filen. Felt du ikke fyller inn skjules automatisk
(for eksempel vises ingen «Endringslogg» uten `changelog`, og ingen «Åpne»-knapp uten `website`).

Nyttige felt:

| Felt              | Bruk                                                                     |
| ----------------- | ------------------------------------------------------------------------ |
| `features`        | Funksjoner som **finnes nå** (vises med hake)                             |
| `plannedFeatures` | Funksjoner som er **planlagt** (vises tydelig adskilt)                    |
| `problem`         | Hvilket problem produktet løser                                          |
| `facts`           | Korte nøkkelfakta, f.eks. `{ label: "Plattform", value: "PC" }`           |
| `technologies`    | Teknologier som vises som merkelapper                                    |
| `github`          | Lenke til kildekode (bare offentlige repoer)                             |
| `download`        | Nedlastingslenker: `[{ label: "Windows", href: "/filer/spill.zip" }]`     |
| `links`           | Andre eksterne lenker                                                    |
| `version`, `releaseDate`, `changelog` | Versjon, lanseringsdato (ISO, `2026-06-30`) og endringslogg |
| `notice`          | Tydelig merknad, f.eks. om at tjenesten er uavhengig                     |
| `featured`        | `true` gir et stort, bredt kort i oversikten                             |
| `visible`         | `false` skjuler produktet helt (også siden og sitemap)                   |
| `sortOrder`       | Rekkefølge – lavt tall først                                             |

Ny filtergruppe? Legg den til i `src/data/categories.ts`.

## Endre produktstatus

Bytt `status` på produktet i `src/data/projects.ts`:

| Nøkkel           | Vises som        |
| ---------------- | ---------------- |
| `launched`       | Lansert          |
| `beta`           | Beta             |
| `testing`        | Testversjon      |
| `in-development` | Under utvikling  |
| `prototype`      | Prototype        |
| `idea`           | Idéstadiet       |
| `paused`         | Satt på pause    |
| `archived`       | Arkivert         |

Navn, forklaring, farge og om statusen skal vises i Laboratoriet eller under filteret «Under utvikling»
styres i `src/data/statuses.ts`.

## Bytte logoer, illustrasjoner og skjermbilder

Hvert produkt har en innebygd SVG-logo og en SVG-illustrasjon (i `src/components/product-art.tsx`).
Illustrasjonene er tydelig merket «Illustrasjon» og utgir seg ikke for å være skjermbilder.

Slik bytter du dem ut med egne bilder:

1. Legg filene i `public/images/products/<slug>/`, for eksempel
   `public/images/products/soldra/logo.svg` og `public/images/products/soldra/cover.png`.
2. Pek på dem i produktet:

```ts
logo: "/images/products/soldra/logo.svg",
coverImage: "/images/products/soldra/cover.png",   // anbefalt 1600×1000 eller større
screenshots: [
  { src: "/images/products/soldra/resultat.png", alt: "Resultatsiden med rangering", caption: "Rangering av steder" },
],
```

Komprimer gjerne bildene selv (f.eks. til WebP), siden en statisk side ikke optimaliserer dem ved visning. Med `coverImage` forsvinner
«Illustrasjon»-merket, og skjermbildene får en egen seksjon på produktsiden.

**Portrett** på Om-siden: legg bildet i `public/images/` og sett `founder.portrait` i `src/config/site.ts`.

**Ivansoft-logoen** finnes som komponent i `src/components/logo.tsx` og som filer i `public/brand/`
(farge, monokrom og ordmerke). Faviconet er `src/app/icon.svg`. App-ikonene i `public/icons/` og
`src/app/apple-icon.png` er laget fra den, og kan lages på nytt med `sharp` om logoen endres.

## Endre farger og merkevarenavn

- **Navn, slagord, beskrivelse, sted, kontaktinfo (e-post, telefon, GitHub) og sosiale medier:** `src/config/site.ts`.
  Kontaktkanaler (e-post, GitHub, andre) står tomme til du fyller dem inn. Da dukker de opp på kontaktsiden og i bunnteksten.
  Med e-post fylt inn får kontaktsiden også et skjema som åpner brukerens e-postprogram.
- **Farger:** `src/app/globals.css`, øverst. `--accent` er Ivansoft-turkis. Det er egne sett for mørkt (`[data-theme="dark"]`)
  og lyst (`[data-theme="light"]`) tema.
- **Produktfarger:** `accentColor` på hvert produkt.
- **Tekster i grensesnittet** (menyer, knapper, overskrifter): `src/i18n/nb.ts`.

## Tjenester og salg

Siden `/tjenester` presenterer tilbudet om å ta i bruk produktene (kildekode, tilpasning og oppfølging)
og å utvikle andres ideer. Hver produktside får i tillegg en boks med «Vil du ta i bruk …?»
(for lanserte, beta- og testprodukter) eller «Vil du være med å utvikle …?» (for resten).

- Skjul boksen for ett produkt: sett `offer: false` på produktet i `src/data/projects.ts`.
- Skjul hele tjenestedelen (side, menypunkt og bokser): sett `services.enabled` til `false` i `src/config/site.ts`.
- Tekstene står i `src/app/tjenester/page.tsx`. Det står bevisst ingen priser – de avtales per prosjekt.

## Språk (engelsk senere)

Grensesnittets tekster ligger i `src/i18n/nb.ts`. For engelsk: lag `src/i18n/en.ts` med de samme nøklene,
registrer den i `src/i18n/index.ts`, og legg til engelske felt for produktinnhold ved behov. Rutene kan da
utvides med et språksegment (f.eks. `/en/products`).

---

## Struktur

```
site/
├─ public/
│  ├─ brand/            Ivansoft-logo (farge, monokrom, ordmerke)
│  └─ icons/            App-ikoner (PWA)
└─ src/
   ├─ app/              Sider og rutefiler
   │  ├─ page.tsx                   Forside
   │  ├─ produkter/page.tsx         Produktoversikt
   │  ├─ produkter/[slug]/          Produktsider + delebilder
   │  ├─ laboratoriet/  tjenester/  om/  kontakt/
   │  ├─ sitemap.ts  robots.ts  manifest.ts  opengraph-image.tsx
   │  └─ globals.css                Farger, tema og animasjoner
   ├─ components/       Gjenbrukbare komponenter og illustrasjoner
   ├─ config/site.ts    Merkevare og kontaktinfo
   ├─ data/             projects.ts · statuses.ts · categories.ts
   ├─ i18n/             Grensesnittekster
   ├─ lib/              Hjelpefunksjoner
   └─ ...
scripts/
├─ postbuild.mjs        Etterbehandling av bygget for GitHub Pages
└─ preview.mjs          Lokal forhåndsvisning av det ferdige bygget
```

## Kvalitet

- Mørkt tema som standard, lyst tema lagres i nettleseren (uten blink ved innlasting).
- Semantisk HTML, «hopp til innhold»-lenke, synlig tastaturfokus, `aria`-merking av filtre og meny.
- Animasjonene slås av når brukeren har bedt om redusert bevegelse.
- Metadata, Open Graph-bilder per produkt, JSON-LD, sitemap og robots.txt.
- Ingen informasjonskapsler, analyseverktøy eller eksterne skript.
