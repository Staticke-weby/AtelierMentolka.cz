# Atelier Mentolka – nový web (Astro + GitHub Pages)

Moderní statický web pro **Atelier Mentolka** v Tuřanech u Slaného – kurzy a workshopy, pronájem multifunkčního prostoru, dětské oslavy, obrazy k prodeji a archiv akcí.

- **Framework:** [Astro 7](https://astro.build) (statický výstup, zero-JS framework, jen drobné inline skripty)
- **Hosting:** GitHub Pages + vlastní doména `www.ateliermentolka.cz` (`public/CNAME`)
- **Obsah:** převážně v Markdown souborech (`src/content/**/*.md`) – kurzy, stránky, témata, obrazy, archiv
- **Fonty:** self-hosted Fraunces Variable + Manrope Variable – WOFF2 v `public/fonts/` + `@font-face` v `src/styles/fonts.css` (OFL licence, bez balíčků)
- **SEO:** unikátní title/description, kanonické URL, OpenGraph, JSON-LD (LocalBusiness, Event, FAQPage, Product, BreadcrumbList, Service), sitemap, robots.txt
- **Měření:** Google Analytics 4 (`G-RDPH6Z9LCN`) + Umami (`navstevnost.pikapod.net`) v `BaseLayout.astro`
- **Konverze:** výrazné CTA na WhatsApp VIP skupinu (hlavička, hero, mezi sekcemi, sticky lišta na mobilu, vlastní landing page `/whatsapp/`)

## Rychlý start

```bash
npm install
npm run dev       # http://localhost:4321
npm run validate  # kontrola kurzů, témat a lokalit: slug vs. datum/čas, obrázky, časový fond, archiv, témata, lokality
npm run build     # validace + astro build + vlastní sitemapa do dist/
npm run sitemap   # jen regenerace dist/sitemap.xml
npm run preview   # náhled produkčního buildu
```

Požadavky: Node.js 20.3+ (ověřeno na Node 24), npm. **Přímá závislost je jen `astro`** – fonty, sitemapa, validace, OG rozměry i ročníky jsou vlastní soubory/skripty (žádné `@fontsource`, `@astrojs/sitemap` ani `@astrojs/check`). `sharp` je jen volitelná transitivní závislost Astro (nepoužíváme; lokálně lze `sharp` stack odstranit, `npm ci` ho ale vrátí – viz `AGENTS.md` § 10.4). Astro telemetrie je vypnutá (`npx astro telemetry disable`, v CI `ASTRO_TELEMETRY_DISABLED=1`).

## Struktura projektu

```
public/
  CNAME, .nojekyll, robots.txt, favicony
  images/
    atelier-hlavni.webp, atelier-bar.webp, terasa.webp, rodina.webp
    kurzy/       – plakáty aktuálních kurzů (WebP)
    og/          – OpenGraph obrázky (default + ke každému kurzu)
    galerie/     – 12 fotek pronájmu
    oslavy/      – 10 fotek z dětských oslav
    obrazy/      – 3 obrazy k prodeji
    probehlo/    – archiv 2022–2026 (139 plakátů/pozvánek po ročnících)
    napsali-o-nas/ – 9 snímků a skenů článků z médií (WebP, lightbox)
    spolupracujeme/ – 12 log partnerů (WebP; 9 z původního webu + 3 typografické wordmarky)
  fonts/                      – 6 WOFF2 fontů (Fraunces normal/italic, Manrope) + OFL licence
  images/logo-mentolka.svg  – oficiální logo v hlavičce a patičce
  images/logo-okrouhle.svg  – kulaté vektorové logo pro hero pečeť (PNG zůstává v JSON-LD a favikonách)

src/
  components/    – Header, Footer, EventCard, EventRow, WhatsAppCta, Faq, PageHero, …
  content/
    events/      – 1 soubor = 1 kurz (frontmatter + Markdown text)
    categories/  – 3 kategorie kurzů (tvoreni, krasa, kuchyne)
    pages/       – texty jednotlivých stránek (home, pronajem, oslavy, whatsapp, kurzy, okoli, …)
    paintings/   – obrazy k prodeji
    topics/      – 22 ročníkových landing stránek /temata/[slug]/ (rok = token {year})
    locations/   – 10 lokálních landing stránek dojezdu /kurzy/okoli/[mesto]/ (rok = token {year})
  content.config.ts – schémata kolekcí (Zod)
  scripts/validate-events.mjs – validace kurzů, témat a lokalit před buildem (slug/datum/čas/obrázky/ročníky)
  scripts/generate-sitemap.mjs – vlastní sitemapa z dist/ (bez @astrojs/sitemap)
  layouts/BaseLayout.astro – <head>, SEO meta, JSON-LD, GA4 + Umami, hlavička, patička
  lib/site.ts    – kontakty, odkazy, helpery (ceny, data, stavy akcí, ročníkové tokeny)
  lib/content.ts – jednotný přístup ke kolekcím a předpočítaná data (v buildu memoizováno)
  lib/imageMeta.ts – rozměry a typ obrázků pro og:image:* meta
  lib/schema.ts  – generátory JSON-LD
  pages/         – routy (viz níže), včetně `version.json.ts` (endpoint `/version.json` s ID buildu)
  scripts/main.ts – reveal animace, klientský přesun skončených akcí do „Proběhlo“, uzavření rezervací po `bookingDeadline`, ročníkový fallback a kontrola nové verze (auto-reload po nasazení)
  scripts/lightbox.ts – sdílený lightbox pro galerie, archiv a články
  styles/        – design systém (fonts, base, layout, components, pages-*)

.github/workflows/deploy.yml – build + deploy na GitHub Pages (push do main, ručně, 3× denně 03:00 / 11:00 / 21:00 UTC)
```

## URL struktura

| Nová URL | Původní URL (Google Sites) |
| --- | --- |
| `/` | `/`, `/atelier-mentolka` |
| `/kurzy/` | nové – dříve kurzy přímo na homepage |
| `/kurzy/[slug]/` | nové – 1 detail kurzu s celým textem z plakátu |
| `/kurzy/temata/tvoreni/`, `/krasa/`, `/kuchyne/` | nové – SEO rozcestníky kategorií |
| `/kurzy/okoli/` | nové – rozcestník dojezdu z okolních měst |
| `/kurzy/okoli/[mesto]/` | nové – lokální landing stránky pro 10 měst v dojezdu (Slaný, Kladno, Praha, Rakovník, Louny, Kralupy nad Vltavou, Mělník, Litoměřice, Žatec, Beroun) |
| `/temata/[slug]/` | nové – 22 ročníkových landing stránek témat (kurzy, workshopy, tvoření pro rodiče s dětmi, dámské večery, přednášky, vernisáže) |
| `/pronajem/` | `/pronájem` |
| `/oslavy/` | `/oslavy` |
| `/obrazy/` | `/obrazy-k-prodeji` |
| `/probehlo/` | `/proběhlo`, `/proběhlo/akce-v-mentolce-2022…2026` |
| `/o-nas/` | `/o-nás` |
| `/napsali-o-nas/` | `/napsali-o-nás` |
| `/spolupracujeme/` | `/spolupracujeme` |
| `/kontakt/` | `/kontakt` |
| `/rezervace/` | `/rezervace` – přímý redirect na Reservanto (`booking.reservanto.cz/Modal/?id=18857`) |
| `/whatsapp/` | nové – landing page pro VIP skupinu |
| `/storno/` | `/storno-podmínky-uhrazených-akcí-a-kurzů` |
| `/gdpr/` | `/zpracování-osobních-údajů` |

Přesměrování starých adres s diakritikou řeší `redirects` v `astro.config.mjs` (Astro vygeneruje statické HTML přesměrování). Po nasazení doporučujeme na staré Google Sites dát upozornění/redirect na nový web.

## Jak upravovat obsah (Markdown)

### Přidání nového kurzu

> Když dostanete leták nového kurzu (např. do chatu), postupujte podle runbooku [`POSTUP-NOVY-LETAK.md`](POSTUP-NOVY-LETAK.md) – obsahuje kompletní checklist od přečtení plakátu přes obrázky a témata až po build a report.

1. Vytvořte soubor `src/content/events/{series}-{YYYY-MM-DD}-{HHmm}.md` – např. `zimni-venec-2027-11-27-1300.md`. Slug obsahuje vždy základ série (`series`), datum a čas začátku (Europe/Prague); dva termíny v jeden den se tak liší časem (např. `-0900` a `-1400`).
2. Zkopírujte vzor z existujícího kurzu, např. `src/content/events/macrame-sova-2027-01-23-0900.md`; nový soubor vždy přejmenujte podle svého slugu.
3. Povinná pole: `title`, `headline`, `series`, `seoTitle`, `seoDescription`, `category` (`tvoreni` / `krasa` / `kuchyne`), `excerpt`, `date`, `end`, `dateLabel`, `timeLabel`, `duration`, `lecturer`, `poster`, `posterAlt`, `ogImage`.
   - **`title`** = oficiální název kurzu přesně podle plakátu (dohodnutý s lektorkou) – neměnit, používají ho strukturální data a e-mail lektorce.
   - **`headline`** = náš hezký optimalizovaný název pro karty, H1 a přehledy; na detailu se vedle něj zobrazí i oficiální `title`.
   - **`timeLabel`** musí vždy obsahovat časový fond – čas a počet hodin, např. `13:00–16:00 (3 hodiny)` nebo `9:00–17:00 · 2 dny (celkem 16 hodin)`. Zobrazuje se na kartách, v přehledu, v detailu i v rezervaci.
   - **`duration`** = slovní vyjádření rozsahu (např. `3 hodiny`, `8 hodin (1 den) / 16 hodin (2 dny)`).
4. Plakát uložte jako WebP do `public/images/kurzy/{slug}.webp` (šířka ~1000–1200 px) a OG JPG do `public/images/og/{slug}.jpg`. **Název obrázku musí přesně odpovídat slugu** – při opakování kurzu v dalším roce nebo dvou termínech v jeden den tak nikdy nedojde k přepsání původního plakátu.
5. Volitelná pole: `price`, `priceFrom`, `priceLabel`, `capacity`, `age`, `bookingEmail`, `bookingUrl`, `bookingLabel`, `bookingDeadline`, `bookingNote`, `learn`, `includes`, `bring`, `notes`, `featured`, `soldOut`, `sortOrder`.
6. Do Markdown těla napište texty – typicky `##` úvodní odstavec, `## O lektorce`, `## Pro koho je kurz`. Vše z plakátu, co se nevejde do strukturovaných polí, patří sem. E-mailová rezervace automaticky vytvoří předvyplněný e-mail s oficiálním názvem kurzu, datem, časem a místem konání.
7. `npm run validate` (nebo `npm run build`) zkontroluje, že slug, `series`, `date`, `end`, `dateLabel` (den v týdnu + datum), `timeLabel` (čas + hodiny), `bookingDeadline` (před `date`), `poster` a `ogImage` si navzájem odpovídají a soubory existují. Build se při nesrovnalosti zastaví.

**Opakování kurzů v dalších letech:** vždy založte nový `.md` soubor s novým datem ve slugu (např. `zimni-venec-2027-11-27-1300.md`) a novými soubory plakátu/OG. Starý soubor nemazat – zůstává v archivu. Stejný `series` (= základ slugu) říká, že jde o stejný typ kurzu; oficiální `title` může být stejný nebo nový podle plakátu, `headline` lze upravit (např. přidat měsíc/rok), aby se termíny pletly co nejméně. Pokud se změní datum již zveřejněného kurzu, změňte slug i názvy obrázků a přidejte přesměrování staré URL v `astro.config.mjs`.

**Stav akcí se počítá automaticky** podle `end` (Europe/Prague): vypsaný kurz má štítek **„Rezervace otevřena“** (dnes „Dnes“), po skončení **„Proběhlo“**, při `soldOut: true` **„Obsazeno“**. Vypsaný kurz s termínem a plakátem nikdy nedostává štítek „Připravujeme“ – je rovnou k rezervaci. **Rezervace místa = zaplacení kurzovného**; místo je držené až po obdržení platby (uvedeno v rezervačním boxu i FAQ).

Po skončení kurzu (podle `end`) ho klientský `main.ts` okamžitě odstraní z nejbližších termínů a na `/kurzy/` z něj rovnou vytvoří řádek v sekci „Tyto termíny už proběhly“ (včetně přepočtu filtrů). Při nejbližším plánovaném buildu (3× denně) se stav zapečetí i do HTML detailu, JSON-LD a sitemapy. Detail kurzu zůstane dostupný s výzvou „Hlídat další termín“ na WhatsApp. Pro vyprodání použijte `soldOut: true`.

**Uzávěrka rezervací (`bookingDeadline`):** pokud plakát uvádí „Rezervujte do …“, vyplňte `bookingDeadline` jako ISO datum s časem a offsetem, typicky konec dne – např. `"2027-01-10T23:59:59+01:00"`. Před uzávěrkou se na kartě zobrazuje „Rezervace do 10. 1. 2027“, na detailu v hero i v rezervačním boxu „Rezervace otevřeny do 10. 1. 2027“ a v `Event` JSON-LD `offers.validThrough`. Po uplynutí se štítek změní na **„Rezervace uzavřeny“**, karta nabízí „Detail“ a detail místo rezervace „Zeptat se na místo“ (WhatsApp) + e-mail lektorky na dotaz; bez `bookingDeadline` zůstává kurz „Rezervace otevřena“ až do svého konce. Na kartách se uzavření projeví okamžitě klientsky, detail a JSON-LD při nejbližším buildu. Validátor hlídá, že `bookingDeadline` je před začátkem kurzu.

### Tématické landing stránky (ročníková témata)

Pro opakující se témata z popisů kurzů a archivu existuje **22 stránek** `/temata/[slug]/` v `src/content/topics/*.md`: macramé a drhání, vánoční a adventní tvoření, zážitková mozaika, kaligrafie a krasopis, líčení a péče o pleť, vůně/parfémy a domácí rituály, zdobení dortů, háčkování, věnce a sezónní dekorace, jarní a velikonoční tvoření, korálky/sklo a svítící dekorace, mandaly a tečkování, malování a výtvarné techniky, šití/vyšívání a ruční doplňky, Canva a grafický design, bonsaje, mechové obrazy a zeleň, vlastnoruční dárky, tvoření pro rodiče s dětmi, dámské večery, přednášky a povídání a vernisáže a výstavy.

- **Slug** je stabilní a bez roku (`macrame`, `vanocni-tvoreni`, …). Rok se vkládá tokenem **`{year}`** do `title`, `seoTitle`, `seoDescription`, `lead`, FAQ a CTA textů; při buildu se doplní aktuální rok Europe/Prague, v H1/leadu jako `<span data-year>`, a klientský `main.ts` ho po Novém roce přepíše i bez rebuildu (pro crawlery je ale rozhodující build, workflow běží 3× denně).
- **Povinná pole:** `title` (H1), `seoTitle`, `seoDescription`, `eyebrow`, `lead`. **Nepovinná:** `keywords`, `series`, `archiveKeywords`, `related` (slugy souvisejících témat pro blok „Mohlo by se vám líbit“; šablona doplní i zpětné odkazy), `color` (`mint`/`rose`/`honey`), `icon`, `order`, `ogImage`, `ogImageAlt`, `faqTitle`, `faq[]`, `ctaTitle`, `ctaAccent`, `ctaText`. Tělo je unikátní Markdown text bez pevně napsaného roku.
- **`series[]`** = přesné `series` kurzů z `events/*.md`, které se na stránce mají zobrazit (aktuální karty, proběhlé řádky a automatický seznam „Co se na kurzech naučíte“ z jejich `learn`). **`archiveKeywords[]`** = slova pro vyhledání souvisejících akcí v `probehlo.md` (normalizovaně bez diakritiky, jako podřetězec názvu; volte specifická slova).
- Stránka automaticky staví: aktuální nabídku (nebo empty-state s CTA na `/kurzy/` a WhatsApp), sekci „Již proběhlo“, obsah tématu, bullety z kurzů, archivní box se **všemi** unikátními tituly, postranní odkazy na `/kurzy/` a kategorie, blok **„Mohlo by se vám líbit“** (`related` + automatické zpětné odkazy), `WhatsAppCta`, `Faq` a JSON-LD (`CollectionPage`, `ItemList`, `FAQPage`, `BreadcrumbList`).
- **Archiv `/probehlo/`** páruje každou akci přes `archiveKeywords` (předpočítané jednou v `src/lib/content.ts`) a u odpovídajících karet zobrazuje chipy „Téma:“ s odkazy na témata – jedna akce může mít víc témat. Témata a archiv jsou tak prolinkované obousměrně.
- **Každá archivní akce má trvalou stránku `/kurzy/{slug}/`** (`slug` je uložený v `probehlo.md`): nahoře „Proběhlo“, datum, celý plakát, CTA na WhatsApp a aktuální kurzy, pod tím 3 karty aktuální nabídky, témata, další archivní akce a Facebook. Odkazy vedou z karet `/probehlo/` i z archivního výpisu témat; 2027+ kurzy si nechávají své slugy `{series}-{YYYY-MM-DD}-{HHmm}`. Podrobně viz `AGENTS.md` § 4.5.
- Nové téma: založte `src/content/topics/{slug}.md` podle vzoru, vyplňte `series` a `archiveKeywords`, `npm run validate` + `npm run build`. Nový ročník kurzu se do existujícího tématu propíše sám přes `series`. Podrobně viz `AGENTS.md` § 4.6 a § 12.10.

### Lokální landing stránky (dojezd z okolí)

Pro lokální SEO existují stránky `/kurzy/okoli/[mesto]/` v `src/content/locations/*.md` (10 měst) a rozcestník `/kurzy/okoli/`. Cílí na dotazy typu „kurz macramé Kladno“, „workshopy Praha“, „kurz zdobení dortů Kladno“ apod. Kurzy se konají vždy jen v Atelieru Mentolka v Tuřanech 77 u Slaného – lokální stránky jsou „pro obyvatele města / dojezd z města“.

- **Povinná pole:** `title`, `seoTitle`, `seoDescription`, `eyebrow`, `lead`, `city`, `region`, `distanceKm`, `driveMinutes`, `route`. **Volitelná:** `nearby[]`, `keywords[]`, `color`, `icon`, `order`, `ogImage`, `ogImageAlt`, `note`, `faqTitle`, `faq[]`, `ctaTitle`, `ctaAccent`, `ctaText`. Tělo je unikátní Markdown text (trasa, kde zaparkovat, okolní obce, co si odnést, praktické rady).
- **`title` i `seoTitle`** používají token `{year}` (aktuální pražský rok se doplní při buildu, klientský fallback jako u témat). Dojezd a vzdálenost jsou orientační (mimo špičku, podklad OSRM/Nominatim 12/2026) a vždy zaznívá doporučení použít navigaci kvůli stavbě D7. Parkování vychází z `kontakt.md` (náves, před ZŠ/MŠ Tuřany, u obecního úřadu; ne podél zdi naproti). Slug je stabilní bez roku.
- Šablona automaticky vykreslí: hero s CTA na termíny a WhatsApp, tři karty dojezdu (čas/km/trasa, adresa + navigace, parkování), všechny aktuální kurzy, chipy všech 22 témat, obsah města + blízké obce, postranní odkazy na `/kurzy/`, kategorie, `/kontakt/` a `/kurzy/okoli/`, `WhatsAppCta`, lokální FAQ a JSON-LD (`BreadcrumbList`, `LocalBusiness` s `areaServed` a `hasMap`, `CollectionPage`, `ItemList`, `FAQPage`). Rozcestník `/kurzy/okoli/` má karty všech měst s dojezdem.
- **Prolinkování:** lokality jsou na `/kurzy/` (chipy „Dojezd z okolí“), v patičce („Kurzy v okolí“), na `/kontakt/` (sekce pro okolí) a na tématických stránkách (`Dojezd z okolních měst`); témata mají v `keywords` lokální varianty. Nevytvářejte automatické téma × město stránky (tenký/duplicitní obsah).
- Nové město: založte `src/content/locations/{mesto}.md` podle vzoru, ověřte dojezd/trasu, aktualizujte `areaServed` v `src/lib/schema.ts`, `npm run validate` + `npm run build`. Podrobně viz `AGENTS.md` § 4.7 a § 12.11.

### Jiné stránky

- `src/content/pages/home.md`, `pronajem.md`, `oslavy.md`, `whatsapp.md`, `obrazy.md`, `kurzy.md`, `probehlo.md` – strukturovaná data ve frontmatteru + Markdown tělo (prose).
- `o-nas.md`, `kontakt.md`, `napsali-o-nas.md`, `spolupracujeme.md`, `storno.md`, `gdpr.md` – frontmatter `data` + text v Markdownu. (`/rezervace/` je přímý redirect na Reservanto v `astro.config.mjs`.) V `napsali-o-nas.md` má každý článek `kind` (`article`/`video`/`print`), `url` jen když odkaz na článek skutečně funguje (HTTP 200; u `print` zůstává sken bez odkazu; nefunkční původní odkaz (např. Infacek.cz 404 nebo kdykoli později Kladenské listy) = bez `url`/`linkLabel`, karta jen zmíní zdroj („Kladenské listy“ / „Infacek.cz“) bez odkazu), případně `galleryUrl` + `galleryLabel` pro funkční fotogalerii akce, a vždy `image` v `public/images/napsali-o-nas/` + `imageAlt`. Ve `spolupracujeme.md` má každý partner `logo` v `public/images/spolupracujeme/` (loga z původního webu + typografické wordmarky pro partnery bez dostupného loga); validátor hlídá existenci loga u všech partnerů.
- `src/content/categories/*.md` – texty a SEO rozcestníků témat.
- `src/content/paintings/*.md` – obrazy (cena, rozměry, obrázek, popis).
- Archiv `probehlo.md` – `data.years[].events[]` (title, slug, date, tag, image, alt). Fotky jsou v `public/images/probehlo/{rok}/`. Každý záznam má vlastní detail `/kurzy/{slug}/`.

Po každé změně spusťte `npm run build` – proběhne validace obsahu, `astro build` a generování sitemapy. Typovou kontrolu `astro check` lze v případě potřeby spustit dočasně (`npm i --no-save @astrojs/check typescript`, `npx astro check`, pak `npm prune`); není součástí minimálního buildu.

## Design a komponenty

- Barvy a typografie: `src/styles/base.css` (CSS custom properties – mentolová `--teal-*`, krémová `--cream*`, akcenty `--clay`, `--rose`, `--honey`, `--wa`); fonty self-hosted v `src/styles/fonts.css` + `public/fonts/`.
- Hlavička, patička, hero: `src/styles/layout.css`; karty, WhatsApp blok, FAQ: `src/styles/components.css`; stránky: `pages-home.css`, `pages-inner.css`, `pages-extra.css`, `pages-events.css`.
- Responzivita: breakpointy 1120 / 960 / 900 / 700 / 560 px; mobilní sticky lišta s WhatsApp a Kurzy.
- Přístupnost: skip link, focus-visible, `aria-*`, reduced-motion, alt texty, sémantické nadpisy.
- Měření návštěvnosti: GA4 (`G-RDPH6Z9LCN`) + Umami (`navstevnost.pikapod.net`) v `BaseLayout.astro`; žádné další externí skripty ani cookie lišta. GDPR text je třeba aktualizovat (čeká na klienta/právníka).
- Reveal animace jsou progresivní – třída `.reveal-ready` se přidá až po načtení JS, takže při chybě JS obsah zůstane viditelný.

## SEO poznámky

- Každý kurz má vlastní title/description a klíčová slova cílená na téma (macramé, mozaika, kaligrafie, líčení, parfém, zdobení dortů, háčkovaná kabelka…), `Event` JSON-LD s datem, cenou, lektorkou a místem, vlastní OG obrázek a `og:image:alt` z plakátu.
- Kompletní meta sada: canonical, robots, OG (`og:title`, `og:description`, `og:url`, `og:image` + `secure_url`, `type`, `width`, `height`, `alt`), Twitter (`summary_large_image` + `twitter:image:alt`), JSON-LD; rozměry/typ OG obrázků se čtou z `public/` v `src/lib/imageMeta.ts`.
- Témata `/temata/…` mají v `<title>`, H1, popisku, FAQ a CTA aktuální rok (`{year}`), stabilní URL bez roku, vlastní `CollectionPage`/`ItemList`/`FAQPage` JSON-LD, aktuální termíny podle `series`, kompletní archivní výpis, oboustranný blok „Mohlo by se vám líbit“ a zpětné odkazy z karet archivu `/probehlo/`.
- Lokality `/kurzy/okoli/[mesto]/` cílí na lokální dotazy „kurz/workshop + město“ v dojezdu: H1/title s městem a rokem (`{year}`), orientační dojezd (min/km/trasa), parkování, okolní obce, aktuální kurzy, FAQ a JSON-LD (`LocalBusiness` s rozšířenou `areaServed` a `hasMap`, `CollectionPage`, `ItemList`, `FAQPage`). Prolinkované z `/kurzy/`, `/kontakt/`, patičky a témat; tvoří síť téma ↔ lokalita bez duplicitních kombinací.
- Rozcestníky témat (`/kurzy/temata/…`) cílí na širší dotazy („kreativní kurzy Slaný“, „kurz líčení Kladno“, „kurz zdobení dortů“).
- `/pronajem/` cílí na „pronájem ateliéru / prostoru pro workshopy, školení, teambuilding, focení, oslavy…“ včetně `Service` a `FAQPage` JSON-LD.
- `/oslavy/` cílí na „dětské narozeninové oslavy Slaný / Kladno“, témata Malá mořská víla a Mise na Mars.
- `/whatsapp/` je samostatná SEO landing page pro VIP skupinu.
- `sitemap.xml` (přímo seznam všech indexovatelných URL) generuje vlastní `scripts/generate-sitemap.mjs` (součást `npm run build`), `robots.txt` na něj odkazuje.
- Po nasazení: ověřte web v Google Search Console, aktualizujte Google Business Profile (stejné NAP údaje) a nechte přeindexovat staré URL (redirecty jsou 301 ekvivalent v podobě meta refresh + canonical na nové URL).

## GitHub Pages – nasazení

1. Repozitář je na GitHubu: `https://github.com/Staticke-weby/AtelierMentolka.cz.git` (lokálně `origin`, branch `main`). Při změně repozitáře nahraďte `origin` (`git remote set-url origin …`).
2. Pushněte do větve `main`.
3. V repozitáři: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` web automaticky sestaví a nasadí. Pro vlastní doménu `www.ateliermentolka.cz` je v `public/CNAME`; na DNS nastavte `CNAME www → staticke-weby.github.io` (a případně A záznamy pro doménu bez www). Každé nasazení mění `buildId` (`data-build-id` v HTML + `/version.json`); `main.ts` po novém buildu stránku sám znovu načte s `?_v=…`, takže změny nejsou blokované cache prohlížeče (viz `AGENTS.md` § 3.4 bod 8 a D28).
5. Po prvním běhu zkontrolujte HTTPS (Enforce HTTPS) a funkčnost redirectů starých URL.

Workflow běží také 3× denně (03:00, 11:00 a 21:00 UTC), takže se automaticky zapečetí stav kurzů (Rezervace otevřena → Proběhlo) v HTML, JSON-LD, sitemapě i archivu i bez nového commitu. Klientský skript na `/kurzy/` přesouvá skončené kurzy do „Proběhlo“ okamžitě, takže na rebuild se nečeká.

> Pozn.: GitHub Actions mohou plánované workflow po 60 dnech bez jakéhokoli commitu v repozitáři vypnout. Když se web delší dobu neupravuje, zkontroluj Actions a případně workflow spusť ručně (nebo udělej drobný commit).

## Kontrola před nasazením

```bash
npm run validate  # validace kurzů, archivních akcí, témat a lokalit
npm run build     # 200 stránek (199 v sitemapě + 404) + vlastní sitemapa + 24 redirectů
npm run preview   # ruční kontrola
```

Použité kontakty a odkazy jsou centralizované v `src/lib/site.ts` (telefon, e-mail, WhatsApp VIP skupina `https://chat.whatsapp.com/C3ctJNDYevC9UuRiNTncmr` s `rel="noopener nofollow"`, Reservanto, Facebook, adresa).
