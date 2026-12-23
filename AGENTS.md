# AGENTS.md – Atelier Mentolka

Provozní, obsahový a rozhodovací manuál pro dlouhodobou údržbu webu **www.ateliermentolka.cz**.

Tento soubor je primární „paměť projektu“ pro vývojáře, správce obsahu i AI agenty. Zachycuje nejen jak web funguje technicky, ale hlavně **co, jak a proč** děláme – včetně dohod s klientem, konvencí, které se nesmí porušit, zkušeností z migrace a postupů při běžné údržbě.

> `README.md` = krátký onboarding a rychlý start.
> `AGENTS.md` = detailní manuál, rozhodnutí, zkušenosti, runbooky a checklisty.
> Při změně postupů udržuj oba soubory v souladu.

Poslední aktualizace: **23. 12. 2026** (verze webu 2.0.0, stav: kód v repozitáři na GitHubu, GitHub Pages zapnuté a první deploy proběhl; čeká se na změnu DNS z původního Google Sites na GitHub Pages; všechny archivní akce mají vlastní stránky `/kurzy/{slug}/`).

---

## 1. Základní fakta o projektu

| Položka | Hodnota |
| --- | --- |
| Klient / značka | Atelier Mentolka – multifunkční ateliér, kurzy, workshopy, pronájem, dětské oslavy, obrazy |
| Provozovatel | Minty Events s.r.o., Rybná 716/24, Staré Město, 110 00 Praha 1, IČO 17665191 |
| Adresa atelieru | Tuřany 77, 273 79 Tuřany u Slaného (poblíž Slaného, okres Kladno) |
| Majitelé / tváře | Kamila Balounová (Kamča) a Petr Baloun; syn Péťa |
| Telefon (i WhatsApp) | +420 731 819 760 (Ing. Kamila Baloun) |
| E-mail atelieru | atelier.mentolka@seznam.cz |
| Facebook | https://www.facebook.com/ateliermentolka/ |
| WhatsApp VIP skupina | https://chat.whatsapp.com/C3ctJNDYevC9UuRiNTncmr (přímý odkaz do skupiny; všude `rel="noopener nofollow"`) |
| Rezervační systém prostoru | https://booking.reservanto.cz/Modal/?id=18857 |
| Původní web | Google Sites na www.ateliermentolka.cz (stejná domény), zdroj textů, fotek a plakátů |
| Nový web | Astro 7.5.2, statický výstup, cíl GitHub Pages + vlastní doména `www.ateliermentolka.cz` |
| Repozitář | https://github.com/Staticke-weby/AtelierMentolka.cz.git – lokálně inicializovaný Git, remote `origin`, branch `main`; GitHub Pages zapnuté (workflow), vlastní doména `www.ateliermentolka.cz` nastavena |
| Jazyk | čeština (jednojazyčný web, `lang="cs"`, `inLanguage: cs-CZ`) |

**Kontaktní a odkazová data jsou centralizovaná v `src/lib/site.ts` (konstanta `SITE`).** Při změně telefonu, e-mailu, WhatsApp odkazu, Reservanto odkazu, adresy nebo Facebooku ji měň primárně tam – používá se v hlavičce, patičce, kontaktech, e-mailech, JSON-LD i CTA.

---

## 2. Závazná pravidla (co se nesmí rozbít)

Toto jsou dohody a preference klienta. Jsou nadřazené estetickým experimentům.

### 2.1 Názvy kurzů – oficiální + náš hezký název

- **`title`** v `src/content/events/*.md` = **oficiální název kurzu přesně podle plakátu**, jak je domluvený s lektorkou. **Nepřejmenovávat.** Používají ho strukturální data (`Event.name`), e-mail lektorce a štítek na detailu.
- **`headline`** = náš hezký, krátký, SEO optimalizovaný název pro karty, H1, drobečkovou navigaci, hero kartičku „Nejbližší kurz“ a přehledy (`Event.alternateName`).
- Na detailu kurzu se zobrazují **oba**: H1 = `headline`, pod ním štítek **„Název kurzu podle lektora: {title}“**.
- Když se `headline` rovná `title`, štítek se nezobrazuje.
- E-mailová rezervace posílá lektorce **oficiální `title`** v předmětu i těle.
- Původní pole `shortTitle` bylo zrušeno a nahrazeno `headline`; nikde už se nepoužívá.

Aktuální dvojice (stav 21. 12. 2026):

| Slug (`src/content/events/`) = `{series}-{YYYY-MM-DD}-{HHmm}` | Oficiální `title` (z plakátu) | Náš `headline` |
| --- | --- | --- |
| `olejovy-parfem-a-rollon-2026-12-12-1400` | Workshop olejový parfém a rollon dle vlastního výběru | Olejový parfém a rollon na míru |
| `zimni-venec-2026-12-19-1300` | Zimní věnec – kreativní workshop s Monikou Antalovou | Zimní věnec z proutí a korálků |
| `vanocni-koule-s-domkem-2026-12-19-1300` | Vánoční zdobená koule s domečkem a českými broušenými korálky | Vánoční koule s domečkem |
| `liceni-a-pece-o-plet-2027-01-16-1300` | Kurz líčení a péče o pleť pro ženy | Líčení a péče o pleť pro ženy |
| `macrame-sova-2027-01-23-0900` | Workshop macramé sova s ovčím rounem | Macramé sova s ovčím rounem |
| `lapac-slunce-2027-02-13-1330` | Workshop Lapač slunce s vitrážovým ptáčkem a Swarovski korálky | Valentýnský lapač slunce s vitrážovým ptáčkem |
| `zazitkova-mozaika-2027-02-20-0900` | Zážitková mozaika s Gabrielou Gabčik Beranovou | Zážitková mozaika z obkladaček – únor |
| `kaligrafie-2027-02-25-1700` | Kurz kaligrafie pro začátečníky – na papír a dřevo | Kaligrafie a krasopis pro začátečníky |
| `zdobeni-dortu-2027-02-27-1400` | Zdobení dortů | Workshop zdobení dortů pro začátečníky |
| `hackovana-kabelka-2027-03-13-0900` | Workshop půlkolová háčkovaná kabelka s koženými prvky | Háčkovaná půlkolová kabelka s koženými prvky |
| `zazitkova-mozaika-2027-04-24-0900` | Zážitková mozaika s Gabrielou Gabčik Beranovou | Zážitková mozaika z obkladaček – duben |

Pozn.: obě mozaiky mají na plakátu stejný oficiální název (liší se termínem a náplní 1/2 dny); `headline` je odlišuje. Původní krátké slugy (`macrame-sova`, `zimni-venec`, …) byly před spuštěním přejmenovány na datumový formát a v `astro.config.mjs` jsou z nich přesměrování.

### 2.2 Časový fond (počet hodin) u každé akce

- **Každá akce musí mít viditelně časový fond – kolik hodin trvá.**
- `timeLabel` musí vždy obsahovat čas i počet hodin, např.:
  - `13:00–16:00 (3 hodiny)`
  - `9:00–16:30 (7,5 hodiny)`
  - `9:00–17:00 · 8 hodin (1 den) nebo 16 hodin (2 dny)`
  - `od 14:00 hod. · trvání 2–3 hodiny`
- `duration` je slovní vyjádření rozsahu (`3 hodiny`, `8 hodin (1 den) / 16 hodin (2 dny)`); používá se jako fallback v meta řádku detailu.
- Zobrazuje se na: kartách kurzů (`EventCard`), v přehledu proběhlých (`EventRow`), v hero meta dlaždicích, v rezervačním boxu, v e-mailu lektorce a v hero kartičce „Nejbližší kurz“ na homepage.
- Staré `timeLabel` typu `od 14:00 hod.` nebo `17:00–20:00` bez hodin jsou **neplatné** – vždy doplň hodiny.

### 2.3 Plakáty musí být vidět celé

- Nikde nesmí být plakát oříznutý (`object-fit: cover` na plakátu je zakázané), nesmí být překrytý štítkem, gradientem, rámečkem přes obsah ani hover zoomem.
- Karty kurzů: `.event-card__media { aspect-ratio: 0.704; background: #f3f0e9 }`, obrázek `width/height: 100%; object-fit: contain`. Všechny současné plakáty mají poměr cca 0.704 (A4).
- Štíty „Rezervace otevřena / Rezervace uzavřeny / Dnes / Proběhlo / Obsazeno“ jsou v `.event-card__meta` **pod plakátem**, ne na něm. Štítek „Připravujeme“ u vypsaného kurzu nepoužíváme (viz § 2.8). Vedle data/času je v meta řádku i chip „Rezervace do {datum}“ (`.event-card__deadline`), pokud má kurz vyplněnou uzávěrku (`bookingDeadline`).
- Archiv `/probehlo/`: obrázky `width: 100%; height: auto`, bez overlay štítku „Zvětšit“, bez scale na hoveru. Zvětšení řeší lightbox (`<dialog>`).
- Detail kurzu: plakát v hero je `width: 100%; height: auto`, bez ořezávajícího borderu a s malým zaoblením 20 px (na mobilu 16 px).
- Náhledy v `EventRow` (proběhlé kurzy): `aspect-ratio: 0.704`, `object-fit: contain`.
- **Proč:** plakát je často jediná vizuální pozvánka a obsahuje důležité informace (název, cena, kontakt); klient výslovně nechce, aby byla část skrytá.

### 2.4 Žádné zbytečné dekorativní číslování

- Karty v sekcích na homepage („Co u nás zažijete“, témata oslav) **nemají** čísla `01–04`.
- Stejné dekorativní číslování bylo odstraněno i z `/whatsapp/` (benefity) a bývalé `/rezervace/` (možnosti; dnes redirect na Reservanto).
- Čísla zůstávají jen tam, kde vyjadřují **skutečný postup nebo pořadí**: kroky „Jak se přidat do VIP skupiny“ (1–3) a „Cesta do Mentolky krok za krokem“ (1–2), roky v archivu, statistiky.

### 2.5 E-mailová rezervace kurzu

- Když kurz používá rezervaci e-mailem na adresu lektorky (`bookingEmail`):
  - e-mail musí být **viditelně vypsaný** v hero sekci (`E-mail lektorky pro rezervaci: …`) i v rezervačním boxu v bloku `Rezervace e-mailem` / `Nebo rezervace e-mailem`,
  - tlačítko i adresa jsou klikací `mailto:`,
  - předvyplněný e-mail (`mailtoForEvent` v `src/lib/site.ts`) obsahuje:
    - předmět `Rezervace kurzu v Atelieru Mentolka: {title} – {dateLabel}` (oficiální název),
    - pozdrav, oficiální název kurzu, „v Atelieru Mentolka“, `Termín: {dateLabel}, {timeLabel}`, `Místo konání: Atelier Mentolka, Tuřany 77, Tuřany u Slaného`,
    - připravená pole `Jméno a příjmení:`, `Telefon:`, `Poznámka:`.
- Kurzy s `bookingUrl` (online přihlášení): primární CTA je odkaz; pokud mají i `bookingEmail`, e-mail se zobrazí jako alternativa. Kurzy bez `bookingEmail` (např. kaligrafie – jen web lektorky) e-mail nezobrazují.
- U proběhlých akcí se e-mail lektorky v hero nezobrazuje; rezervační box nabízí WhatsApp a e-mail atelieru.

### 2.6 Obsah primárně v Markdownu

- Kurzy, stránky, témata, obrazy i archiv jsou v `src/content/**/*.md` (frontmatter + Markdown tělo).
- Do šablon nepatří Copy stránek „napevno“, pokud to lze dát do frontmatteru (`data:`) nebo Markdownu.
- Výjimky (odůvodněné): právní stránky mají text v Markdownu, ale `updated` je datum; archiv má strukturovaná data ve frontmatteru; navigace a patička jsou v komponentách.
- **Nevymýšlet fakta** – ceny, hodnocení, statistiky, slevy, termíny, kapacity, ocenění. Když údaj není na plakátu ani ve starém webu, vynechat nebo výslovně označit k ověření (např. „Cena na webu lektorky“).
- Nové texty psát česky, čtivě, bez gramatických chyb, se SEO záměrem, ale věcně.

### 2.7 WhatsApp VIP skupina

- Hlavní konverzní prvek celého webu. Odkaz je jen v `SITE.whatsapp` (`https://chat.whatsapp.com/C3ctJNDYevC9UuRiNTncmr`); neměnit bez pokynu klienta. Všechny odkazy na WhatsApp mají `target="_blank" rel="noopener nofollow"` (u dynamického `primaryHref` v detailu kurzu řeší `primaryRel`).
- CTA je na: horní oznamovací liště, v hlavičce (desktop), v mobilním menu, v mobilní sticky liště, v hero homepage, v sekci „Nejbližší kurzy“ (`WhatsAppCta`), na `/kurzy/`, v detailech kurzů, na `/whatsapp/`, v patičce, v článcích, na `/pronajem/`, `/oslavy/`, `/obrazy/`, `/o-nas/` (bývalá `/rezervace/` je nyní přímý redirect na Reservanto).
- Komunikační benefity smí být jen takové, které jsou pravdivé a odsouhlasené: nové termíny jako první, připomínky akcí, možnost zeptat se přímo, komunita/inspirace. **Neslibovat slevy, dárky ani exkluzivní ceny**, pokud to klient výslovně neschválí.
- Vždy uvádět, že přidání do skupiny je zdarma / nezávazné.
- Mimo WhatsApp je telefon `+420 731 819 760` také WhatsApp; na starém webu byl jako alternativní telefon někdy uveden i jiný kontakt – v `SITE` je jen oficiální číslo.

### 2.8 Vypsaný kurz = rezervace a platba (žádné „Připravujeme“)

- Kurz, který je **vypsaný s termínem a plakátem**, je vždy v prodeji a musí návštěvníka ihned vést k rezervaci a zaplacení místa. **Nepoužíváme u něj štítek „Připravujeme“.**
- Výchozí štítek vypsaného kurzu (`eventBadgeLabel`) je **„Rezervace otevřena“**; výjimky: `Dnes` (koná se dnes), `Proběhlo` (po `end`), `Obsazeno` (`soldOut: true`).
- CTA na kartě kurzu (`EventCard`) je vždy **„Detail“** – karta v přehledech odkazuje na detail kurzu (rezervace probíhá až na detailu); platí pro `upcoming`, `today`, `closed`, `past` i `soldout`.
- V rezervačním boxu detailu je vždy zvýrazněná informace: **„Rezervace místa = zaplacení kurzovného. Místo vám držíme až po obdržení platby.“** (`booking-box__payment`).
- **Rezervaci místa u nás dělá zaplacení kurzovného.** Bez platby není místo držené. Konkrétní způsob platby (e-mail lektorce, web lektorky, Reservanto) je vždy v detailu kurzu / `bookingNote`.
- **Uzávěrka rezervací (`bookingDeadline`):** volitelné ISO pole s časem a offsetem (typicky `T23:59:59+01:00`, když plakát říká „Rezervujte do X“). Dokud neuplyne: karta má chip „Rezervace do {datum}“, detail v hero i v booking boxu řádek „Rezervace otevřeny do {datum}“ (`.event-hero__deadline`, `.booking-box__deadline`) a JSON-LD `offers.validThrough`. Po uplynutí (kurz ještě nezačal a není vyprodán):
  - štítek **„Rezervace uzavřeny“** (třídy `event-card__badge--closed` / `event-status--closed`), na kartě CTA „Detail“ a deadline chip se skryje,
  - detail v hero nabídne „Zeptat se na místo“ (WhatsApp) + „Další kurzy a akce“; booking box `.booking-box--closed` má hlášku „Uzávěrka přihlášek už proběhla“ + e-mail lektorky s předmětem `Dotaz k termínu: …` (žádný předvyplněný rezervační mail), `.booking-box__payment` a CTA k rezervaci se nezobrazují,
  - platí to od okamžiku `bookingDeadline` klientsky na kartách (`main.ts`), detail a JSON-LD se přepnou při nejbližším buildu (3× denně), stejně jako u „Proběhlo“.
  - Bez `bookingDeadline` (plakát uzávěrku neuvádí – např. kaligrafie s odkazem na web lektorky) zůstává kurz „Rezervace otevřena“ až do svého konce.
  - Logiku drží helpery v `src/lib/site.ts`: `isBookingClosed`, `isEventBookable`, `getEventBadgeState`, `formatBookingDeadline`. Validátor kontroluje, že je `bookingDeadline` před `date`.
- Text „Připravujeme“ patří jen do empty-state, když **není vypsaný žádný termín** („Právě připravujeme nové termíny kurzů…“), ne na kartu existujícího kurzu.
- FAQ na `/kurzy/` a homepage musí tuto logiku potvrzovat (místo je platné až po zaplacení).

### 2.9 Ostatní zásady

- Externí skripty jsou jen dva měřicí, vložené v `BaseLayout.astro`: **Google Analytics 4** (`G-RDPH6Z9LCN`, `googletagmanager.com/gtag/js`) a **Umami** (`navstevnost.pikapod.net/script.js`, `data-website-id="76e101b3-a946-4971-ae5f-e80577700308"`). Žádné další externí skripty, Meta pixel, cookie lišty ani CDN – fonty jsou self-hosted (WOFF2 v `public/fonts/` + `@font-face` v `src/styles/fonts.css`), vše ostatní statické. **GDPR text je třeba aktualizovat** (viz Otevřené otázky).
- Nepřidávat breaking změny do starých URL bez přesměrování v `astro.config.mjs`.
- Vždy po změně spustit `npm run build` (validace + `astro build` + vlastní sitemapa).
- Respektovat `prefers-reduced-motion`; reveal animace nesmí schovat obsah při výpadku JS (viz § 5.3).
- Přístupnost: jeden `<h1>` na stránce, alt texty u všech obrázků, `aria-*` u menu/filtrů/lightboxu, viditelný focus, skip link.
- Nepoužívat `shortTitle`; používat `headline`.

### 2.10 Termíny, opakování kurzů, slugy a obrázky

Kurzy se každoročně opakují, mohou mít stejný nebo změněný název a někdy i dva termíny v jeden den. Aby se termíny, URL ani plakáty nikdy nepomíchaly, platí jednotné pravidlo:

```
slug (název .md souboru) = {series}-{YYYY-MM-DD}-{HHmm}
URL stránky              = /kurzy/{slug}/
plakát                   = /images/kurzy/{slug}.webp
OG obrázek               = /images/og/{slug}.jpg
```

- **`series`** = stabilní klíč typu kurzu napříč ročníky, malá písmena bez diakritiky, pomlčky (např. `zimni-venec`, `zazitkova-mozaika`, `liceni-a-pece-o-plet`, `olejovy-parfem-a-rollon`). Je to základ slugu. U jednorázové akce zvol nový `series` (klidně podle názvu) a dodrž formát.
- **Archivní akce z `probehlo.md`** mají vlastní trvalý `slug` uložený přímo v `probehlo.md`: `{YYYY-MM-DD}-{ascii-název}` (u akcí, kde je znám jen rok, `{YYYY}-{ascii-název}`; při kolizi stejného názvu i data `-2`). Jejich URL je `/kurzy/{slug}/` – stejný namespace jako kurzy, ale bez `series` a času, protože archivní data je neobsahují. Slug se po zveřejnění nemění.
- **`YYYY-MM-DD`** = datum začátku kurzu v Europe/Prague, **`HHmm`** = čas začátku (24h, např. `0900`, `1400`, `1700`). Dva termíny v jeden den se liší časem: `zimni-venec-2027-11-27-0900` a `zimni-venec-2027-11-27-1400`. Dva různé kurzy ve stejný den mají různý `series`.
- **Název série versus název kurzu:** `series` je technický klíč (neměnit svévolně, i když se název kurzu meziročně upraví – např. „Zimní věnec“ → „Adventní věnec“ může zůstat `series: zimni-venec`, pokud jde stále o stejný typ kurzu). Oficiální `title` je vždy podle aktuálního plakátu, `headline` náš hezký název (může se meziročně lišit).
- **Stejný název, dva termíny v jeden den:** dva `.md` soubory se stejným `title`/`headline`, odlišným slugem (čas) a **každý vlastní plakát/OG soubor**. Pokud je plakát vizuálně stejný, zkopíruj ho pod oba slugy – nikdy nesdílet jeden soubor mezi termíny (při změně jednoho by se změnil i druhý).
- **Změna názvu v dalším roce:** nový `.md` soubor s novým datem v slugu, nový `title` podle nového plakátu, klidně stejný `series`; starý soubor zůstává v archivu.
- **Přesun termínu již zveřejněného kurzu:** ideálně změň slug na nové datum/čas, přejmenuj `.md` i oba obrázky a přidej redirect staré URL → nové v `astro.config.mjs` (URL je veřejná, nesmí vrátit 404). Pokud jen měníš čas v rámci stejného dne, je to totéž.
- **Dva termíny téhož kurzu v různých dnech** (jako mozaika únor/duben): stejný `series`, různé slugy (datum), různé plakáty/OG; na detailu se díky `series` zobrazí jako první v „Mohlo by se vám líbit“ (viz `[slug].astro`).
- **Ochrana proti chybám:** `scripts/validate-events.mjs` (spouští se v `npm run validate` a na začátku `npm run build`) ověří, že:
  - slug odpovídá `^{series}-YYYY-MM-DD-HHmm$`,
  - datum a čas ve slugu odpovídají `date` v Europe/Prague,
  - `end` je později než `date`,
  - `dateLabel` začíná správným českým dnem v týdnu a obsahuje správný den/měsíc/rok,
  - `timeLabel` začíná časem shodným s `date` a obsahuje hodiny; `duration` obsahuje hodiny,
  - `poster` = `/images/kurzy/{slug}.webp` a `ogImage` = `/images/og/{slug}.jpg`, oba soubory existují,
  - `bookingEmail` je validní e-mail / `bookingUrl` validní URL a alespoň jedno je vyplněné,
  - `bookingDeadline` (pokud je) je ISO datum s časem a offsetem a leží před `date` (warning u přesného 00:00 Praha – pro „do X“ použij konec dne `T23:59:59`),
  - obrázky v archivu a obrazech existují; warning upozorní na nepoužité soubory v `kurzy/` a `og/`.
  Při chybě build skončí před `astro build` – nedostane se na produkci rozbitý termín.

---

## 3. Architektura a technologie

### 3.1 Stack a proč

| Vrstva | Volba | Důvod |
| --- | --- | --- |
| Framework | Astro `^7.5.2`, statický výstup – jediná přímá závislost v `package.json` | Rychlý zero-JS web vhodný na GitHub Pages, content collections, jednoduché šablony; zbytek (validace, sitemapa, fonty, OG rozměry, rok) řeší vlastní kód bez balíčků |
| Jazyk | TypeScript strict (`astro/tsconfigs/strict`) v `.ts` a `.astro` fronte | Astro si zdroje kompiluje samo; `astro check` není v minimálním buildu – při větší změně lze dočasně `npm i --no-save @astrojs/check typescript` a `npx astro check` |
| Obsah | Content collections (`glob` loader) + Markdown | Obsah v `.md`, verzovatelný v Gitu, bez CMS a databáze |
| Styly | Ruční CSS s custom properties, žádný Tailwind | Malý web, plná kontrola nad designem, minimální závislosti |
| Fonty | Vlastní `@font-face` v `src/styles/fonts.css` + WOFF2 v `public/fonts/` (Fraunces Variable full + italic, Manrope Variable; latin + latin-ext, OFL licence) | Self-hosted bez balíčků, žádné externí požadavky, česká diakritika |
| Ikony | Vlastní `Icon.astro` (inline SVG, stroke 1.8) | Žádná icon knihovna, jen použité ikony |
| Sitemap | Vlastní `scripts/generate-sitemap.mjs` | Po `astro build` projde `dist/`, vynechá 404/redirecty a zapíše `dist/sitemap.xml` (seznam všech indexovatelných URL) – bez balíčku |
| Kontrola | Vlastní `scripts/validate-events.mjs` | `npm run build` = `validate-events.mjs && astro build && generate-sitemap.mjs`; validátor hlídá 11 kurzů, archiv/obrazy, témata (`topics`) i lokality (`locations`) |
| Interaktivita | Drobné `<script>` v komponentách + `src/scripts/main.ts` + sdílený `src/scripts/lightbox.ts` | Bez frameworku; jen menu, filtry, lightbox (jednou pro galerie, archiv i články), auto-archivace, reveal animace, uzávěrka rezervací a ročníkový fallback |
| Testování | Manuální + dočasný Playwright audit (Chrome) | V repozitáři není testovací framework; viz § 9 |

**Záměrně nepoužíváme:** React/Vue/Svelte, Tailwind, CMS (Decap/Strapi), cookie consent, Google Fonts, velké obrázkové knihovny. Z externího měření používáme jen GA4 a Umami (viz § 2.9 a § 10.5).

### 3.2 Příkazy

```bash
npm install          # instalace závislostí
npm run dev          # vývoj na http://localhost:4321
npm run validate     # validace kurzů, témat a lokalit: slug/datum/čas, popisky, obrázky, časový fond, ročníky
npm run build        # validace + astro build + vlastní sitemapa do dist/
npm run sitemap      # jen regenerace dist/sitemap.xml
npm run preview      # náhled dist/ (výchozí port 4321)
npm run astro -- …   # přímé Astro CLI
```

Node: ověřeno na **Node 24.14.1**, npm 11.11.0, Windows 11 (PowerShell). Workflow používá Node 24.
**Přímé závislosti:** `package.json` obsahuje jen `astro` (`^7.5.2`). Fonty, sitemapa, validace, OG rozměry i ročníkové tokeny jsou vlastní soubory/skripty; nepřidávat balíčky na drobnosti. `sharp` je jen volitelná transitivní závislost Astro (web ji nepoužívá – obrázky jsou ruční WebP/JPG); lokálně ji lze odstranit, viz § 10.4.

### 3.3 Adresářová struktura

```
.
├─ AGENTS.md                     # tento manuál
├─ README.md                     # krátký onboarding
├─ POSTUP-NOVY-LETAK.md          # runbook: nový kurz z letáku vloženého do chatu
├─ astro.config.mjs              # site, trailingSlash, redirects
├─ package.json / package-lock.json
├─ tsconfig.json
├─ .gitignore                    # dist/, .astro/, node_modules/, .env, _src/
├─ .github/workflows/deploy.yml  # build + deploy na GitHub Pages (push, ručně, 3× denně 03/11/21 UTC)
├─ scripts/validate-events.mjs  # validace kurzů, témat a lokalit před buildem (slug/datum/čas/obrázky/archiv/témata/lokality)
├─ scripts/generate-sitemap.mjs  # vlastní sitemapa z dist/ (bez @astrojs/sitemap)
├─ public/
│  ├─ CNAME                      # www.ateliermentolka.cz
│  ├─ .nojekyll                  # vypne Jekyll na GitHub Pages
│  ├─ robots.txt                 # Allow + odkaz na sitemap.xml
│  ├─ favicon.ico, favicon-32/180/192/512.png
│  ├─ fonts/                     # 6 WOFF2 (Fraunces normal/italic, Manrope latin + latin-ext) + OFL licence
│  └─ images/
│     ├─ atelier-hlavni.webp, atelier-bar.webp, terasa.webp, rodina.webp
│     ├─ logo-mentolka.svg       # oficiální SVG logo (oříznutý viewBox, viz § 6.4)
│     ├─ logo-okrouhle.png       # kulaté logo (hero pečeť, JSON-LD logo)
│     ├─ kurzy/                  # 11 plakátů aktuálních kurzů (WebP)
│     ├─ og/                     # 12 OG obrázků: default.jpg + 11 kurzů (JPG 900 px)
│     ├─ galerie/                # 12 fotek pronájmu (WebP, max 1400 px)
│     ├─ oslavy/                 # 10 fotek z dětských oslav
│     ├─ obrazy/                 # 3 obrazy k prodeji
│     ├─ spolupracujeme/         # 12 log partnerů (WebP; 9 z původního webu + 3 typografické wordmarky)
│     ├─ napsali-o-nas/          # 9 snímků/scanů článků (WebP)
│     └─ probehlo/{2022..2026}/  # 139 archivních plakátů/pozvánek (WebP)
└─ src/
   ├─ content.config.ts          # schémata kolekcí events, categories, paintings, pages, topics, locations
   ├─ content/
   │  ├─ events/*.md             # 11 kurzů
   │  ├─ pages/*.md              # 14 stránek (home, pronajem, oslavy, whatsapp, obrazy,
   │  │                          #   kurzy, okoli, o-nas, kontakt, napsali-o-nas, spolupracujeme,
   │  │                          #   probehlo, storno, gdpr)
   │  ├─ categories/*.md         # 3 kategorie: tvoreni, krasa, kuchyne
   │  ├─ paintings/*.md          # 3 obrazy
   │  ├─ topics/*.md              # 22 tématických landing stránek /temata/[slug]/ (rok = token {year})
   │  └─ locations/*.md           # 10 lokálních landing stránek dojezdu /kurzy/okoli/[mesto]/ (rok = token {year})
   ├─ layouts/BaseLayout.astro   # <head>, SEO meta, OG, JSON-LD, Header, Footer, main.ts
   ├─ lib/
   │  ├─ site.ts                 # SITE konstanta, navigace, kategorie, helpery, stavy akcí, mailto, ročníkové tokeny
   │  ├─ content.ts              # jednotný načtený a předpočítaný obsah kolekcí (v buildu memoizovaný)
   │  ├─ imageMeta.ts            # rozměry a typ obrázků z public/ pro og:image:* meta
   │  └─ schema.ts               # generátory JSON-LD
   ├─ components/
   │  ├─ Header.astro, Footer.astro
   │  ├─ EventCard.astro, EventRow.astro, EventDetail.astro, ArchiveEventDetail.astro
   │  ├─ WhatsAppCta.astro, Faq.astro, PageHero.astro, Breadcrumbs.astro, Icon.astro
   ├─ pages/
   │  ├─ index.astro
   │  ├─ kurzy/index.astro, kurzy/[slug].astro (router detailů kurzů i archivních akcí), kurzy/temata/[kategorie].astro, kurzy/okoli/index.astro, kurzy/okoli/[mesto].astro, temata/[slug].astro
   │  ├─ pronajem.astro, oslavy.astro, obrazy.astro, whatsapp.astro
   │  ├─ o-nas.astro, kontakt.astro, probehlo.astro, napsali-o-nas.astro,
   │  │   spolupracujeme.astro, storno.astro, gdpr.astro, 404.astro, version.json.ts (endpoint /version.json)
   ├─ scripts/main.ts            # reveal animace + klientská archivace + uzávěrka rezervací + ročníkový fallback + kontrola nové verze (auto-reload)
   ├─ scripts/lightbox.ts        # sdílený lightbox (<dialog>) pro galerie, archiv a články
   └─ styles/
      ├─ global.css              # importuje fonts + všechny části
      ├─ fonts.css               # @font-face pro WOFF2 z public/fonts/ (Fraunces + Manrope)
      ├─ base.css                # tokeny, reset, typografie, tlačítka, prose, reveal
      ├─ layout.css              # announcement, header, mobile menu, mobilní lišta, footer, page-hero
      ├─ components.css          # event cards/rows, WhatsApp band, FAQ
      ├─ pages-home.css          # homepage + sdílený .section-head
      ├─ pages-inner.css         # pronájem, oslavy, whatsapp, obrazy
      ├─ pages-extra.css         # o-nás, kontakt, archiv, press, partneři, rezervace, legal, 404
      └─ pages-events.css        # přehled kurzů, témata, detail kurzu
```

Pozn.: složka `_src/` (původní scrapované HTML, stažené originály, pomocné skripty, screenshoty) byla po dokončení migrace smazána a je v `.gitignore`; není potřeba pro běh ani build.

### 3.4 Tok dat

1. `src/content.config.ts` definuje 6 kolekcí (`events`, `categories`, `paintings`, `pages`, `topics`, `locations`) přes `glob` loader.
2. **Jediný vstupní bod k obsahu je `getSiteContent()` v `src/lib/content.ts`** – stránky už nevolají `getCollection` přímo (kolekce načte jen tento modul) a jen si vyzvednou `entry` z `pagesById` / `events` / `topics` / `locations`… a `render(entry)` pro Markdown tělo. `content.ts` v produkčním buildu načte kolekce jednou (paralelně) a předpočítá:
   - seřazené `events` + `upcomingEvents` / `pastEvents` a mapy `eventsById`, `categoriesById`, `topicsById`, `locationsById`, `pagesById`,
   - archiv (`archiveYears`, `archiveTotal`, `archiveEvents`, `archiveEventsBySlug`) a párování archivních titulů na témata (`archiveTopicsByTitle`, `topicArchive` s počty a unikátními tituly se slugem),
   - pro každé téma balík `topicBundles` (kurzy podle `series`, aktuální/proběhlé, `learn`, kategorie), `topicRelated` (explicitní `related` + zpětné odkazy) a `topicsBySeries`,
   - výsledek se v buildu sdílí mezi všemi stránkami (`Promise` cache), takže se nepočítá 22× pro témata ani 139× pro archiv; **v dev serveru se načítá čerstvě**, aby se změny v Markdownu projevily okamžitě.
3. `src/lib/site.ts` poskytuje:
   - `SITE` (kontakty, odkazy, adresa),
   - `MAIN_NAV`, `CATEGORY_META`,
   - helpery `getEventDerived` (odvozená data akce – stav, štítek, cena, datum, odkaz – v buildu cachovaná přes `WeakMap`), `getEventStatus`, `isPastEvent`, `isBookingClosed`, `isEventBookable`, `getEventBadgeState`, `formatBookingDeadline`, `getPragueYear`, `getNow`, `resolveYearTokens`, `renderYearHtml`, `resolveYearTokensHtml`, `resolveFaq`, `plainText`, `sortEvents`, `eventHeadline`, `eventPriceText`, `eventPriceShort`, `eventBadgeLabel`, `mailtoForEvent`, `canonicalUrl`, `formatPrice`, `pragueDateKey`.
   - `BUILD_ID` (přes Vite `define` `__BUILD_ID__`; viz bod 8).
   - **Optimalizace:** `Intl` formátovače (ceny, data, čas, rok) jsou vytvořené jednou na modulu; v buildu je `getNow()` fixní (`BUILD_NOW`), takže všechny stránky vidí stejný stav a odvozená data akcí se počítají jen jednou. V dev serveru je čas živý.
4. `BaseLayout.astro` přijímá `title`, `description`, `ogImage`, `ogImageAlt`, `ogType`, `noindex`, `schema` (objekt nebo pole objektů); řeší tokeny `{year}`, vykreslí kompletní meta/OG/Twitter značky (z `imageMeta.ts` i rozměry/typ obrázku) a JSON-LD.
5. `src/pages/kurzy/[slug].astro` je tenký router – v `getStaticPaths()` spojí `events` (11 detailů kurzů) a `archiveEvents` (139 archivních akcí) a podle `kind` vykreslí `EventDetail.astro` (kurz vč. proběhlých) nebo `ArchiveEventDetail.astro` (archivní akce).
6. `src/scripts/main.ts` se načítá v `BaseLayout` po stránce; obsluhuje reveal animace, klientskou archivaci skončených akcí, uzavření rezervací po `bookingDeadline`, ročníkový fallback `[data-year]` a kontrolu nové verze webu (viz bod 8).
7. Komponentní skripty (Header, filtry v `/kurzy/`, archivní filtr v `/probehlo/`) a sdílený modul `src/scripts/lightbox.ts` (galerie `/pronajem/`, `/oslavy/`, archiv `/probehlo/`, články `/napsali-o-nas/`) jsou bundlované Astrem – lightbox je jeden společný chunk, ne kopie v každé stránce.
8. **Verze buildu a auto-reload po nasazení:** `astro.config.mjs` vytvoří `buildId` (v CI `GITHUB_RUN_ID` + `GITHUB_RUN_ATTEMPT`, lokálně čas startu) a přes Vite `define` ho vloží jako `__BUILD_ID__`; `src/lib/site.ts` ho exportuje jako `BUILD_ID`. `BaseLayout` ho zapíše do `<html data-build-id="…">` a statický endpoint `src/pages/version.json.ts` generuje `/version.json` se stejnou hodnotou. `src/scripts/main.ts` po načtení (1,5 s), při návratu na kartu (`visibilitychange`), fokusu, `pageshow` z bfcache a jednou za minutu fetchuje `/version.json` s `cache: 'no-store'`; když se `buildId` liší, přesměruje na stejnou URL s `?_v={buildId}` (obejde cache HTML) – po načtení se `_v` z adresy uklidí přes `history.replaceState` a proti smyčce chrání `sessionStorage` (`mentolka-reloaded-for-build`).

### 3.5 URL mapa a přesměrování

| Nová URL | Obsah | Poznámka |
| --- | --- | --- |
| `/` | Homepage | `src/pages/index.astro` + `pages/home.md` |
| `/kurzy/` | Seznam kurzů, filtry, archiv proběhlých | `kurzy.md` |
| `/kurzy/[slug]/` | Detail kurzu (11 stránek) + detail archivní akce (139 stránek) | `events/*.md` (slug = `{series}-{YYYY-MM-DD}-{HHmm}` = název souboru) a archivní položky z `probehlo.md` (slug = `{YYYY-MM-DD}-{ascii-název}`, výjimečně `{YYYY}-{ascii-název}`; uloženo v `probehlo.md`) |
| `/kurzy/temata/tvoreni/`, `/krasa/`, `/kuchyne/` | SEO rozcestníky kategorií | `categories/*.md` |
| `/kurzy/okoli/` | Rozcestník dojezdu z okolních měst | `pages/okoli.md` + `locations/*.md` |
| `/kurzy/okoli/[mesto]/` | Lokální landing stránky pro 10 měst v dojezdu (Slaný, Kladno, Praha, …) | `locations/*.md`; slug = název souboru, stabilní bez roku; rok v H1/title/meta řeší `{year}` |
| `/temata/[slug]/` | Ročníková landing stránka tématu (8 stránek) | `topics/*.md`; slug = název souboru, stabilní bez roku; rok v H1/title/meta řeší `{year}` |
| `/pronajem/` | Pronájem prostoru, ceník, galerie, FAQ | `pronajem.md` |
| `/oslavy/` | Dětské oslavy, balíčky, doprovodný program, galerie | `oslavy.md` |
| `/obrazy/` | Obrazy k prodeji | `obrazy.md` + `paintings/*.md` |
| `/probehlo/` | Archiv 2022–2026, filtr roků, lightbox; karty odkazují na detaily `/kurzy/{slug}/` | `probehlo.md` |
| `/o-nas/` | Příběh, projekty | `o-nas.md` |
| `/napsali-o-nas/` | Média a články | `napsali-o-nas.md` |
| `/spolupracujeme/` | Partneři | `spolupracujeme.md` |
| `/kontakt/` | Kontakt, cesta, parkování, FAQ | `kontakt.md` |
| `/rezervace/` | Přímý redirect na Reservanto (`booking.reservanto.cz/Modal/?id=18857`) | `redirects` v `astro.config.mjs` |
| `/whatsapp/` | Landing page VIP skupiny | `whatsapp.md` |
| `/storno/` | Storno podmínky | `storno.md` |
| `/gdpr/` | Zpracování osobních údajů | `gdpr.md` |
| `/404.html` | 404 | `src/pages/404.astro`, `noindex` |

**Přesměrování starých URL** (`redirects` v `astro.config.mjs`, Astro generuje statické HTML s `<meta refresh content="0;url=…">`, `rel=canonical` na cíl a `meta robots noindex`; nejsou v sitemapě):

- `/atelier-mentolka` → `/`
- `/o-nás` → `/o-nas/`
- `/pronájem` → `/pronajem/`
- `/obrazy-k-prodeji` → `/obrazy/`
- `/proběhlo` → `/probehlo/`
- `/proběhlo/akce-v-mentolce-2022…2026` → `/probehlo/`
- `/napsali-o-nás` → `/napsali-o-nas/`
- `/storno-podmínky-uhrazených-akcí-a-kurzů` → `/storno/`
- `/zpracování-osobních-údajů` → `/gdpr/`
- `/rezervace/` → `https://booking.reservanto.cz/Modal/?id=18857` (externí přímý redirect)
- Původní krátké slugy kurzů (před zavedením data/času do URL) → datumové URL: `/kurzy/olejovy-parfem-a-rollon/` → `/kurzy/olejovy-parfem-a-rollon-2026-12-12-1400/`, `/kurzy/zimni-venec/` → `/kurzy/zimni-venec-2026-12-19-1300/`, `/kurzy/vanocni-koule-s-domkem/` → `/kurzy/vanocni-koule-s-domkem-2026-12-19-1300/`, `/kurzy/kurz-liceni-a-pece-o-plet/` → `/kurzy/liceni-a-pece-o-plet-2027-01-16-1300/`, `/kurzy/macrame-sova/` → `/kurzy/macrame-sova-2027-01-23-0900/`, `/kurzy/zazitkova-mozaika-unor/` → `/kurzy/zazitkova-mozaika-2027-02-20-0900/`, `/kurzy/kaligrafie-krasopis/` → `/kurzy/kaligrafie-2027-02-25-1700/`, `/kurzy/zdobeni-dortu/` → `/kurzy/zdobeni-dortu-2027-02-27-1400/`, `/kurzy/hackovana-pulkolova-kabelka/` → `/kurzy/hackovana-kabelka-2027-03-13-0900/`, `/kurzy/zazitkova-mozaika-duben/` → `/kurzy/zazitkova-mozaika-2027-04-24-0900/`.

Při přejmenování libovolné stránky nebo event slugu (např. přesun termínu) přidej přesměrování sem. Cesty jsou root-relative (`/…`), protože web běží na vlastní doméně v rootu.

Build: **200 stránek** (199 URL v sitemapě + 404) + 24 redirect HTML stránek (13 starých URL webu + 10 původních krátkých slugů kurzů + `/rezervace/` na Reservanto).

---

## 4. Obsahový model a jak s ním pracovat

### 4.1 Kolekce `events` (`src/content/events/*.md`)

Schéma v `src/content.config.ts`:

```yaml
---
title: "Oficiální název z plakátu"        # povinné, neměnit svévolně
headline: "Náš hezký název"              # povinné (schéma i validátor)
series: "macrame-sova"                    # povinné – stabilní klíč série = základ slugu
seoTitle: "… | Atelier Mentolka"          # povinné
seoDescription: "…"                       # povinné, ~150–165 znaků
keywords: ["…"]                           # volitelné, pole
category: "tvoreni"                       # tvoreni | krasa | kuchyne
excerpt: "Krátký popis na kartu"          # povinné
date: 2027-01-23T09:00:00+01:00           # povinné, ISO s offsetem
end: 2027-01-23T16:30:00+01:00            # povinné, rozhoduje o stavu Proběhlo
dateLabel: "Sobota 23. 1. 2027"           # povinné, lidsky
timeLabel: "9:00–16:30 (7,5 hodiny)"      # povinné dle konvence – vždy čas + hodiny
duration: "7,5 hodiny"                    # doporučené
price: 1350                               # volitelné, číslo v Kč
priceFrom: false                          # volitelné, "od …"
priceLabel: "…"                           # volitelné, lidsky (přepíše price)
venue: "Atelier Mentolka, …"              # default
lecturer: "Pavlína Pyrchalová"            # povinné
lecturerNote: "Auura Macrame"             # volitelné
bookingEmail: "…"                         # volitelné
bookingUrl: "https://…"                   # volitelné
bookingLabel: "Rezervovat e-mailem"       # volitelné
bookingDeadline: "2027-01-10T23:59:59+01:00" # volitelné – uzávěrka rezervací (ISO s offsetem)
bookingNote: "Kurz se koná při účasti…"     # volitelné
capacity: "minimálně 8 osob"              # volitelné
age: "vhodné i pro děti od cca 13 let"    # volitelné
learnTitle: "Co vás na workshopu čeká"    # default
learn: ["…"]                              # volitelné
includes: ["…"]                           # volitelné – V ceně kurzu
bring: ["…"]                              # volitelné – S sebou
notes: ["…"]                              # volitelné – Dobré vědět
poster: "/images/kurzy/{slug}.webp"       # povinné, název MUSÍ odpovídat slugu
posterAlt: "Plakát …"                     # povinné
ogImage: "/images/og/{slug}.jpg"          # povinné dle validátoru, název MUSÍ odpovídat slugu
featured: false                           # volitelné
soldOut: false                            # volitelné
sortOrder: 4                              # volitelné, řazení při stejném datu
---
## Volný Markdown text
```

#### Stavy akcí (Rezervace otevřena / Rezervace uzavřeny / Dnes / Proběhlo / Obsazeno)

- `getEventStatus(event, now?)` v `src/lib/site.ts` (bez `now` používá `getNow()` – v buildu fixní čas buildu, v dev serveru aktuální čas):
  1. `soldOut === true` → `soldout`,
  2. `end < now` → `past`,
  3. `date` je stejný kalendářní den v Europe/Prague jako `now` → `today`,
  4. jinak `upcoming`.
- `getEventBadgeState(event)` = `getEventStatus` + `closed`: pokud je stav `upcoming` a `bookingDeadline < now` → **`closed`** (kurz ještě nezačal, ale rezervace už nejsou). `isBookingClosed(event)` kontroluje jen uzávěrku, `isEventBookable(event)` = `(upcoming || today) && !isBookingClosed`. `today` má přednost před `closed` (badge zůstane „Dnes“, ale rezervovat už nejde). Všechny tyto helpery i `EventCard`/`EventRow`/detail sdílejí `getEventDerived(event)` (v buildu se pro každou akci spočítá jednou).
- Label (`eventBadgeLabel`): `upcoming` → **„Rezervace otevřena“**, `closed` → **„Rezervace uzavřeny“**, `today` → „Dnes“, `past` → „Proběhlo“, `soldout` → „Obsazeno“ (interní stav `soldout` a pole `soldOut` zůstávají; JSON-LD `availability` je `SoldOut`). Stav „Připravujeme“ u vypsaného kurzu neexistuje (viz § 2.8).
- Detail kurzu (`!isPast && status !== 'soldout'`) obsahuje `.booking-box__payment`: „Rezervace místa = zaplacení kurzovného. Místo vám držíme až po obdržení platby.“ (jen dokud je `isBookable`; po uzávěrce ho nahradí `.booking-box--closed` s hláškou „Uzávěrka přihlášek už proběhla“).
- Deadline (`bookingDeadline`) nese karta jako `data-booking-deadline` (timestamp) a `main.ts` po jeho uplynutí okamžitě přepne štítek na „Rezervace uzavřeny“ (`event-card__badge--closed`), skryje `[data-card-deadline]`, změní CTA label na „Detail“ a `aria-label`; počet karet ani filtr se nemění (kurz zůstává v nabídce).
- **Stav se počítá při buildu a zálohuje na klientovi.** Web je statický, proto fungují dvě vrstvy:
  - **Klientská vrstva (`main.ts`, okamžitě):** po načtení zkontroluje `[data-event-end]`. Skončenou hero kartičku `[data-home-next]` skryje. Skončené karty `[data-event-card="upcoming"]` odstraní z gridu; pokud existuje `[data-past-rows]` (stránka `/kurzy/`), z datových atributů karty (`data-headline`, `data-href`, `data-poster`, `data-date-label`, `data-time-label`, `data-lecturer`, `data-category-label`, `data-category-color`, `data-price-short`) postaví kompaktní `EventRow` s textem „Proběhlo“, vloží ho na začátek `[data-past-rows]` a odemkne skrytou sekci `[data-past-events]`. Následně přes `setTimeout(0)` „klikne“ na aktivní filtr, aby se přepočítal počet i empty-state. Karty jsou z DOM odstraněny, takže filtr (`cards` pole) je díky `data-event-archived="true"` nezapočítává.
  - **Buildová vrstva (workflow, 3× denně):** `.github/workflows/deploy.yml` běží v **03:00, 11:00 a 21:00 UTC** → přepočítá statické HTML (včetně detailů), `Event` JSON-LD, `sitemap lastmod` a archiv tak, aby i bez JS a pro crawlery byl stav správný.
  - **Co klientská vrstva neumí:** detail kurzu je statický – štítek, rezervační box i `bookingDeadline` (stav `closed`) se přepnou až při nejbližším buildu (proto 3 crony denně; typický kurz končí do 20:00 Praha a build ve 21:00 UTC = 22:00 Praha ho už zachytí). Homepage hero kartička se po expiraci jen skryje (nenahradí se automaticky dalším kurzem) – další build ji doplní.
- Proběhlá akce **zůstává na své URL** (SEO i historie). Detail má místo rezervace panel „Tento termín už proběhl → Hlídat nový termín na WhatsApp / Napsat nám e-mail“. `Event` JSON-LD se u proběhlých akcí nevkládá (jen `BreadcrumbList`).
- `data-end` v HTML je timestamp `end.getTime()`.
- Pro debug/datum pozor: `new Date()` v build prostředí = čas buildu; GitHub Actions běží v UTC. `pragueDateKey` řeší „Dnes“ podle pražského dne.

#### Přidání nového kurzu – runbook

> **Přidání kurzu z letáku v chatu:** kompletní krok-za-krokem postup (extrakce dat z plakátu, kontrola duplicit a kolizí, změny termínů, chybějící údaje, obrázky, témata, build, kontrola, report) je v [`POSTUP-NOVY-LETAK.md`](POSTUP-NOVY-LETAK.md).

1. **Termín a slug:** urči `series` (stabilní klíč, např. `zimni-venec`), datum začátku a čas začátku v Europe/Prague. Slug = `{series}-{YYYY-MM-DD}-{HHmm}`, např. `zimni-venec-2027-11-27-1300`. Dva termíny v jeden den = dva různé časy (`-0900`, `-1400`).
2. **Název:** zjisti oficiální název z plakátu od lektorky (`title`) a vymysli krátký hezký `headline` (klidně zachovej klíčová slova).
3. **Soubor:** zkopíruj vzor (např. `src/content/events/macrame-sova-2027-01-23-0900.md`) → `src/content/events/{slug}.md` a přepiš `series`.
4. **Plakát:** WebP do `public/images/kurzy/{slug}.webp` (ideálně max. šířka 1200 px, kvalita 86, poměr cca 0,704). Název musí přesně odpovídat slugu.
5. **OG obrázek:** JPG do `public/images/og/{slug}.jpg` (max. šířka 900 px, kvalita ~80); název musí odpovídat slugu.
6. **Frontmatter:** vyplň vše výše; `timeLabel` musí obsahovat čas **a hodiny**; `date`/`end` s korektním časovým posunem (`+01:00` zima, `+02:00` letní čas); `dateLabel` začíná správným českým dnem v týdnu; `booking` podle pokynů lektorky; pokud plakát uvádí „Rezervujte do …“, nastav `bookingDeadline` na konec toho dne (`23:59:59` s patřičným offsetem) a text „do …“ z `bookingNote` vynech (zobrazuje se automaticky).
7. **Tělo:** `##` úvodní odstavec, `## O lektorce`, `## Pro koho je kurz` apod. Vycházej z plakátu, nic nedomýšlej.
8. **Ověř:** `npm run validate` (nebo `npm run build`); zkontroluj kartu v `/kurzy/`, detail (H1 = headline, štítek s oficiálním názvem, časový fond, plakát celý), uzávěrku (`Rezervace do …` na kartě, `Rezervace otevřeny do …` v hero i boxu, `offers.validThrough`), e-mailovou rezervaci (adresa vidět + předvyplněný mail), JSON-LD, sitemap.
9. **Lektorka:** u e-mailových rezervací ověř, že e-mail je správný a že předvyplněný text obsahuje oficiální název, termín, čas a místo.

#### Opakovaný kurz / nový termín

- **Nepřepisuj starý `.md` soubor** (zmizela by historie, SEO i stránka proběhlé akce). Založ nový soubor s novým slugem obsahujícím datum a čas (např. `zimni-venec-2027-11-27-1300.md` a nové `zimni-venec-2027-11-27-1300.webp` / `.jpg`).
- Zachovej stejný `series`; `title` dej podle nového plakátu (může být stejný nebo změněný), `headline` přizpůsob (např. měsícem/rokem nebo „dopolední/odpolední termín“), aby se termíny v přehledech pletly co nejméně.
- Dva termíny stejného kurzu v jeden den: dva `.md` soubory, dva slugy lišící se časem, dva plakáty (i kdyby byly vizuálně stejné, zkopíruj je), klidně stejný `headline` (datum a čas jsou vidět na kartě) nebo s rozlišením dopoledne/odpoledne.
- Pokud přesouváš již zveřejněný termín: přejmenuj `.md` i oba obrázky na nový slug a přidej redirect staré URL → nové do `astro.config.mjs`.
- Validátor zkontroluje shodu slugu, data, času, popisků a obrázků; detaily viz § 2.10.

#### Zrušení / obsazení / změna termínu

- **Obsazeno:** `soldOut: true` (zobrazí štítek Obsazeno, booking box nabídne WhatsApp a jiné kurzy).
- **Změna termínu:** uprav `date`, `end`, `dateLabel`, `timeLabel` (a `duration`); zkontroluj `bookingDeadline` i `bookingNote` a texty v Markdownu, které datum zmiňují.
- **Uzávěrka rezervací:** nastav/uprav `bookingDeadline` (typicky `T23:59:59+01:00`, před `date`); po jeho uplynutí se kurz sám přepne na „Rezervace uzavřeny“ (karty hned klientsky, detail/JSON-LD při nejbližším buildu).
- **Zrušení kurzu:** není automatický stav „Zrušeno“; nejjednodušší je dohodnout se s klientem – buď kurz skrýt/přesunout (`soldOut` nedoporučujeme, to znamená obsazeno), nebo přidat do `title`/`notes` informaci o zrušení a upravit CTA. Pro budoucí rozšíření zvážit stav `cancelled` (schema `EventCancelled`).
- **Cena / varianty:** `price`, `priceFrom`, `priceLabel`; varianty (barvy, 1/2 dny) patří do `notes`/`priceLabel`.

### 4.2 Kolekce `pages` (`src/content/pages/*.md`)

Schéma je záměrně volné: `title`, `seoTitle?`, `seoDescription?`, `updated?`, `data: any?`, tělo = Markdown. Struktura `data` je daná konvencí a šablonou:

| Soubor | `data` obsahuje | Šablona |
| --- | --- | --- |
| `home.md` | `hero` (eyebrow/title/accent/lead/image/imageAlt), `stats[]`, `pillars[]`, `space` (eyebrow/title/accent/text/imageMain/imageMainAlt/imageSmall/imageSmallAlt/priceNote/amenities[]), `parties` (eyebrow/title/accent/text/themes[]/note), `story`, `press[]`, `faq[]` | `index.astro` |
| `pronajem.md` | `hero`, `facts[]`, `amenities[]`, `audiences[]`, `pricing[]`, `gallery[]`, `faq[]` | `pronajem.astro` |
| `oslavy.md` | `hero`, `facts[]`, `themes[]`, `animator{}`, `packages[]`, `extras[]`, `goodToKnow{bring,avoid,tips}`, `gallery[]`, `faq[]` | `oslavy.astro` |
| `whatsapp.md` | `hero`, `benefits[]`, `steps[]`, `faq[]` | `whatsapp.astro` |
| `obrazy.md` | `eyebrow`, `title`, `accent`, `lead`, `storyTitle`, `story`, `contactEmail`, `contactPhone`, `buyTitle`, `buyText`, `faq[]` | `obrazy.astro` |
| `kurzy.md` | `hero`, `faq[]` | `kurzy/index.astro` |
| `o-nas.md` | `eyebrow`, `title`, `lead`, `image`, `imageAlt`, `imageCaption`, `facts[]`, `projects[]` | `o-nas.astro` |
| `kontakt.md` | `eyebrow`, `title`, `lead`, `address{}`, `contact{}`, `company{}`, `mapUrl`, `arrival[]`, `parking`, `tips[]`, `faq[]` | `kontakt.astro` |
| `napsali-o-nas.md` | `eyebrow`, `title`, `lead`, `articles[]` (`year`, `date`, `title`, `source`, `kind`: `article`/`video`/`print`, `url`, `linkLabel`, `galleryUrl`, `galleryLabel`, `image`, `imageAlt`, `imageWidth`, `imageHeight`, `excerpt`) | `napsali-o-nas.astro` |
| `spolupracujeme.md` | `eyebrow`, `title`, `lead`, `partners[]` (`name`, `role`, `url`, `text`, `logo` – cesta k `/images/spolupracujeme/*.webp`, povinné v praxi; validátor hlídá existenci loga u každého partnera) | `spolupracujeme.astro` |
| `probehlo.md` | `eyebrow`, `title`, `lead`, `note`, `years[{year, events[]}]` | `probehlo.astro` |
| `storno.md`, `gdpr.md` | `eyebrow`, `title`, `updatedLabel` + právní text v Markdownu | `storno.astro`, `gdpr.astro` |

- Články v `napsali-o-nas.md`: `kind` rozlišuje `article` (odkaz na článek na webu), `video` (video/článek) a `print` (bez externího odkazu – jen sken); `url` je jen skutečný odkaz na článek/video, ne odkaz na homepage média. **Odkazy se před nasazením/úpravou ověřují (HTTP 200); když původní odkaz přestane fungovat (404 apod.), `url` a `linkLabel` se vynechají – karta zobrazí jen název, popis a statickou zmínku zdroje `source` (např. „Kladenské listy“ / „Infacek.cz“) bez aktivního odkazu** (aktuálně takto Infacek.cz – oba články vrací 404). `galleryUrl` + `galleryLabel` nesou odkaz na fotogalerii akce (např. FB post), pokud existoval a funguje (drž čistou URL bez tracking parametrů). Každý článek má `image` `/images/napsali-o-nas/{slug}.webp` + `imageAlt` a rozměry (karty zobrazují obrázek/sken celý přes `object-fit: contain`, kliknutím se zvětší v lightboxu); obrázky jsou v `public/images/napsali-o-nas/`.
- FAQ položky jsou `{ q, a }`; `a` může obsahovat jednoduché HTML odkazy (`<a href="/kurzy/">…</a>`) – vykresluje se přes `set:html` (obsah je důvěryhodný, z našeho Markdownu).
- Ikony v `data` jsou názvy z `src/components/Icon.astro` (`palette`, `home`, `cake`, `flower`, `sparkles`, `sun`, `users`, `camera`, `gift`, `coffee`, `tv`, `wifi`, `utensils`, `fridge`, `flame`, `baby`, `sofa`, `car`, `info`, `phone`, `mail`, `map-pin`, `calendar`, `clock`, `heart`, `check`, `arrow-right`, `arrow-up-right`, `arrow-left`, `chevron-down`, `whatsapp`, `facebook`, `wallet`, `zap`, `chat`, `shield`, `user`, `star`, `leaf`, `wine`, `play`, `external`, `menu`, `x`).
- Ikony se přidávají ručně do `Icon.astro` (nová `{name === '…' && <path …/>}` větev). Pokud použiješ neexistující název, ikona se tiše nevykreslí.

### 4.3 Kolekce `categories` (`src/content/categories/*.md`)

- 3 soubory: `tvoreni.md`, `krasa.md`, `kuchyne.md`.
- Pole: `name`, `title`, `seoTitle`, `seoDescription`, `keywords[]`, `perex`, `color` (`mint` / `rose` / `honey`), `icon` (`palette` / `sparkles` / `cake`), `order`.
- Tělo = Markdown text rozcestníku (prose).
- Stránka `/kurzy/temata/[kategorie]/` načítá kurzy podle `category` a řadí dle data. Přidání kategorie = nový md soubor + (volitelně) položka v `CATEGORY_META` v `site.ts` + ikona.

### 4.4 Kolekce `paintings` (`src/content/paintings/*.md`)

- `title`, `price`, `dimensions`, `image`, `imageAlt`, `available`, `order`; tělo = popis obrazu.
- Ceny a rozměry podle starého webu: Anděl slunce 30×40 cm / 800 Kč; Anděl poznání 40×50 cm / 1000 Kč; Pampelišky 40×50 cm / 800 Kč.
- Karta má tlačítko `Mám zájem o tento obraz` → `mailto:` s předmětem a tělem; `Product` JSON-LD; při `available: false` se zobrazí „Prodáno“ a `SoldOut`.
- Po prodeji obraz **nemazat** – přepnout `available: false` (zůstane v galerii jako prodaný).

### 4.5 Archiv `probehlo.md`

- `data.years[]` = sestupné roky (2026 → 2022), každý `{ year, events[] }`; event = `{ title, slug, date, tag, image, alt }`.
- **`slug` je povinný a trvalý** – tvar `{YYYY-MM-DD}-{ascii-název}` (případně `{YYYY}-{ascii-název}` u akcí, kde je znám jen rok; při kolizi stejného názvu i data `-2`). URL detailu = `/kurzy/{slug}/`. Slug se nesmí měnit (validátor hlídá unikátnost napříč archivem i kurzy, shodu data/roku a existenci obrázku).
- **Každá archivní akce má vlastní stránku** `/kurzy/{slug}/` (`ArchiveEventDetail.astro`): nahoře štítek „Proběhlo“, název, datum, místo, plakát celý (klik → plná velikost), CTA „Hlídat nový termín“ (WhatsApp) a „Aktuální kurzy a akce“; pod tím aktuální nabídka (přednostně stejné téma, 3 karty), chipy témat, odkaz na Facebook, další archivní akce k tématu, WhatsApp CTA. SEO: unikátní title/description (`archiveSeoTitle`/`archiveSeoDescription` v `site.ts`, max. 68/175 znaků), canonical, OG z plakátu (WebP), JSON-LD `BreadcrumbList` + `WebPage` (bez `Event` – proběhlé akce).
- Prolinkování: karty na `/probehlo/` mají nadpis jako odkaz na detail (obrázek dál otvírá lightbox); výpis v tématech (`topic-archive`) odkazuje názvem na detail; detail odkazuje zpět na `/probehlo/`, témata a aktuální kurzy. Sitemapa nové stránky bere automaticky.
- Obrázky: `public/images/probehlo/{rok}/{index:02d}.webp` (indexy 00…N podle pořadí na starém webu; prázdné tyrkysové placeholdery byly odstraněny: 2026/28, 2025/28, 2024/25, 2023/45, 2022/13).
- Počty: 2026 = 28, 2025 = 28, 2024 = 25, 2023 = 45, 2022 = 13 → **139**.
- Stránka: výchozí filtr = nejnovější rok (`defaultYear`), tlačítka „Všechny roky“ + roky; karty jsou v CSS gridu (5/4/3/2 sloupce) – **nepoužívat CSS `columns`**, rozházelo by chronologické pořadí. Lightbox je `<dialog>`.
- Tagy: `Kurz`, `Workshop`, `Večírek`, `Vernisáž`, `Přednáška`, `Povídání`, `Oslava`, `Prodejní akce`, `Akce pro děti`, `Jiné`.
- Rok 2024 na starém webu obsahoval i odkazy na Facebook videa/fotoreporty bez obrázků – ty v archivu nejsou (nelze je stáhnout ze starého webu). Stejně tak 2025/2026 obsahují pouze to, co bylo na stránkách `proběhlo/akce-v-mentolce-*`.
- **Přidání nové archivní akce:** nakopíruj obrázek do `public/images/probehlo/{rok}/{index:02d}.webp`, přidej záznam do `probehlo.md` včetně `slug` (`{YYYY-MM-DD}-{ascii-název}`) a `alt`; detail stránka i odkaz z archivu/témat se vygenerují samy. Filtr roků se vytvoří sám.

### 4.6 Kolekce `topics` – ročníkové landing stránky (`src/content/topics/*.md`)

Témata vznikají z opakujících se námětů kurzů, workshopů a akcí v archivu (celkem **22 témat**): macramé a drhání (`macrame`), vánoční a adventní tvoření (`vanocni-tvoreni`), zážitková mozaika (`zazitkova-mozaika`), kaligrafie a krasopis (`kaligrafie-krasopis`), líčení a péče o pleť (`liceni-a-pece-o-plet`), vůně, parfémy a domácí rituály (`vune-parfemy`), zdobení dortů a sladké pečení (`zdobeni-dortu`), háčkování (`hackovani`), věnce a sezónní dekorace (`venc-a-sezonni-dekorace`), jarní a velikonoční tvoření (`jarni-a-velikonocni-tvoreni`), korálky, sklo a svítící dekorace (`koralky-a-sklo`), mandaly a tečkování (`mandaly-a-teckovani`), malování a výtvarné techniky (`malovani-a-vytvarne-techniky`), šití, vyšívání a ruční doplňky (`siti-vysivani-a-doplnky`), Canva a grafický design (`canva-a-design`), bonsaje (`bonsaje`), mechové obrazy a zeleň v interiéru (`mechove-obrazy`), vlastnoruční dárky (`vlastnorucni-darky`), tvoření pro rodiče s dětmi (`tvoreni-pro-rodice-s-detmi`), dámské večery (`damske-vecery`), přednášky a povídání (`prednasky-a-povidani`) a vernisáže a výstavy (`vernisaze-a-vystavy`). Cíl je zachytit konkrétní hledaný záměr, nabídnout aktuální termíny (nebo empty-state s CTA), dovést návštěvníka do VIP skupiny na WhatsApp a proklikat ho na `/kurzy/`, kategorie a detaily kurzů. URL jsou stabilní `/temata/{slug}/` **bez roku** (rok je v H1, title, popisku, leadu a FAQ – viz `{year}` níže), aby se každoročně neměnily adresy ani zpětné odkazy.

Schéma v `src/content.config.ts`:
- `title`, `seoTitle`, `seoDescription`, `eyebrow`, `lead` – povinné, mohou obsahovat token `{year}`; `title` je H1.
- `keywords[]` – pro `CollectionPage` JSON-LD.
- `series[]` – seznam `series` kurzů z kolekce `events`, které se mají na stránce zobrazit: aktuální termíny (`EventCard`), proběhlé termíny (`EventRow`) a automaticky odvozený seznam „Co se na kurzech k tématu naučíte“ z polí `learn` přiřazených kurzů.
- `archiveKeywords[]` – klíčová slova pro párování akcí v archivu `probehlo.md`; porovnává se normalizovaně bez diakritiky a velikosti písmen jako podřetězec názvu akce. Pozor na krátká slova („pleť“ by chytila i „pletení“ – používej „péče o pleť“ apod.).
- `related[]` – slugy souvisejících témat pro blok „Mohlo by se vám líbit“; šablona automaticky dopočítá i zpětné odkazy (když A uvádí B, B zobrazí A), takže prolinkování je oboustranně konzistentní. Validátor hlídá, že `related` odkazuje na existující témata a ne samo na sebe.
- `color` (`mint` / `rose` / `honey`), `icon` (název z `Icon.astro`), `order`.
- `ogImage`, `ogImageAlt`, `faqTitle`, `faq[]` (`q`/`a`; `a` může obsahovat HTML odkazy a `{year}`), `ctaTitle`, `ctaAccent`, `ctaText`.
- Tělo = unikátní Markdown text bez pevně napsaného roku (ročníky patří do frontmatteru s `{year}` nebo do šablony).

Šablona `src/pages/temata/[slug].astro` vykresluje:
1. `PageHero` (H1 + lead s ročníkem, CTA na `#terminy` a WhatsApp VIP),
2. „Aktuální nabídka {year}“ – karty vypsaných kurzů podle `series`; při 0 termínech empty-state s CTA na `/kurzy/` a WhatsApp; případně „Již proběhlo“ (`EventRow`),
3. obsah tématu (`Content`) + automatický seznam „Co se na kurzech k tématu naučíte“ (`learn`) + archivní box s počtem nalezených akcí a výpisem **všech unikátních** archivních titulů (plus počet případných dalších termínů) a odkazem na `/probehlo/`,
4. postranní panel s odkazy na `/kurzy/`, odpovídající kategorie, `/kurzy/okoli/` a WhatsApp CTA,
5. samostatnou sekci **„Mohlo by se vám líbit“** (`.topic-related`) se souvisejícími tématy (`related` + automatické zpětné odkazy; karty mají název s aktuálním rokem a lead),
6. `WhatsAppCta` s tématickým textem a `Faq` (pokud je `faq` neprázdné).
JSON-LD: `BreadcrumbList` + `CollectionPage` + `ItemList` (aktuální termíny) + `FAQPage` (odpovědi bez HTML).

**Zpětné prolinkování z archivu:** párování archivních akcí na témata podle `archiveKeywords` se předpočítá jednou v `src/lib/content.ts` (`archiveTopicsByTitle`, `topicArchive`). `/probehlo/` i témata pak jen čtou hotový výsledek (žádné opakované načítání a normalizování 139 akcí na každé stránce). Akce, která odpovídá alespoň jednomu tématu, zobrazí v kartě archiv chipy **„Téma: …“** s odkazy na `/temata/{slug}/` (jedna akce může patřit k více tématům – např. jarní věnec → věnce + jarní tvoření), nadpis karty odkazuje na detail `/kurzy/{slug}/`. Témata naopak zobrazují všechny své archivní tituly s odkazy na detaily; tím je prolinkování obousměrné. Akce bez tématu (prodeje, oslavy, jednorázové přednášky apod.) zůstávají jen v archivu (a mají také vlastní detail).

**Chování ročníku (`{year}`):** helpery `getPragueYear`, `resolveYearTokens`, `renderYearHtml`, `resolveYearTokensHtml` v `src/lib/site.ts`. Při buildu se `{year}` nahradí aktuálním rokem v Europe/Prague; v H1/leadu/FAQ se rok vykreslí jako `<span data-year>`, `<title>` a meta s tokenem nesou `data-year`. `BaseLayout` přidá `<html data-build-year="…">`; `main.ts` po načtení zkontroluje, zda se pražský rok liší od build roku, a v takovém případě přepíše `<span data-year>`, `title` i meta s `data-year`. Pro crawlery, JSON-LD a sitemapu je rozhodující build – workflow běží 3× denně, takže po Novém roce se rok přepočítá během pár hodin. Slug tématu **nikdy neměň podle roku**.

Interní prolinkování: detail kurzu odkazuje na témata podle `series` (`event-topics`), `/kurzy/` a kategorie (`[kategorie].astro`) mají chipy témat (`topic-chip`), témata odkazují zpět na kurzy, kategorie, archiv, lokality a další témata (`topic-related`, oboustranně), archiv `/probehlo/` odkazuje z karet na témata (`archive-topic`). Validátor u témat hlídá povinná pole, délky `seoTitle`/`seoDescription`/`title` po doplnění roku, existenci `ogImage`, formát slugu, `series`/`archiveKeywords` a platnost `related[]`.

**Přidání tématu:** viz § 12.10.

### 4.7 Kolekce `locations` – lokální landing stránky dojezdu (`src/content/locations/*.md`)

Lokální SEO cílí na poptávku „kurz / workshop + město“ v dojezdové vzdálenosti. Pro každé spádové město existuje stránka `/kurzy/okoli/{mesto}/` s unikátním obsahem (trasa, přibližný dojezd, parkování, místní okolí, FAQ) a rozcestník `/kurzy/okoli/` (`pages/okoli.md`). Kurzy se konají **pouze v Tuřanech 77 u Slaného** – lokální stránky nesmí tvrdit, že se kurz koná ve městě; jsou to stránky „pro obyvatele města / dojezd z města“.

Aktuální cílená města (10, řazeno dle `order`): Slaný (5,6 km / 8 min), Kladno (18,2 km / 22 min), Praha (39,1 km / 40 min), Rakovník (31,9 km / 30 min), Louny (26,5 km / 24 min), Kralupy nad Vltavou (24,6 km / 23 min), Mělník (38,3 km / 36 min), Litoměřice (59,8 km / 46 min), Žatec (47,4 km / 40 min), Beroun (53,8 km / 39 min). Vzdálenosti a časy jsou orientační, mimo dopravní špičku (podklad: OSRM/Nominatim, stav 12/2026); v okolí Tuřan probíhá **stavba dálnice D7**, proto každá stránka doporučuje navigaci a rezervu a parkování vychází z `kontakt.md` (náves, před ZŠ/MŠ Tuřany, u obecního úřadu; podél zdi naproti Mentolce se momentálně parkovat nedá; do atelieru vedou schody).

Schéma v `src/content.config.ts`:
- `title`, `seoTitle`, `seoDescription`, `eyebrow`, `lead` – povinné, mohou obsahovat `{year}`; `title` je H1.
- `city`, `region`, `distanceKm`, `driveMinutes`, `route` – povinné; `nearby[]` – menší obce v okolí města (zobrazí se jako textová řádka).
- `keywords[]`, `color` (`mint`/`rose`/`honey`), `icon`, `order`, `ogImage`, `ogImageAlt`, `note` (poznámka k orientačnímu času/trase; výchozí text upozorňuje na stavbu D7).
- `faqTitle`, `faq[]` (`q`/`a`, mohou obsahovat `{year}` a HTML), `ctaTitle`, `ctaAccent`, `ctaText`.
- Tělo = unikátní Markdown text specifický pro město (trasa, okolí, co si odnést, praktické rady) – ne kopie ostatních měst.

Šablona `src/pages/kurzy/okoli/[mesto].astro` vykresluje:
1. `PageHero` (H1/lead s ročníkem `{year}`, CTA na `#terminy` a WhatsApp VIP; breadcrumbs Domů → Kurzy a akce → Kurzy v okolí → Kurzy pro {město}),
2. `.location-facts` – tři karty: dojezd z města (`cca {driveMinutes} min · {distanceKm} km · {route}`), adresa + navigace, parkování; pod tím `.location-facts__note` s poznámkou o orientačních časech/D7,
3. aktuální nabídku **všech** vypsaných kurzů (`EventCard`), empty-state při 0 termínech, chips všech témat (`topic-chip`) a odkaz na `/kurzy/`,
4. unikátní obsah města (`Content`) + `.location-nearby` („Blízko je to i z: …“),
5. postranní panel s odkazy na `/kurzy/`, 3 kategorie, `/kontakt/` (cesta a parkování) a `/kurzy/okoli/` + WhatsApp CTA,
6. `WhatsAppCta` s lokálním textem a lokální `Faq`.
JSON-LD: `BreadcrumbList` + `LocalBusiness` (`areaServed` v `schema.ts` rozšířeno o všech 10 měst, `Středočeský kraj`, `Ústecký kraj`, `hasMap`) + `CollectionPage` (`about` City) + `ItemList` aktuálních kurzů + `FAQPage`.

Rozcestník `/kurzy/okoli/` (`pages/okoli.md` + `src/pages/kurzy/okoli/index.astro`): hero, karty měst (`.location-cards` / `.location-card` s dojezdem, krajem, trasou a odkazem „Kurzy pro {město}“), obsah, `WhatsAppCta`, FAQ a JSON-LD (`BreadcrumbList` + `LocalBusiness` + `CollectionPage` + `ItemList` měst + `FAQPage`).

Interní prolinkování: lokality jsou na `/kurzy/` (chipy „Dojezd z okolí“), v patičce („Kurzy v okolí“), na `/kontakt/` (sekce „Jezdíte k nám z okolí?“), v tématických stránkách (`/temata/[slug]/` – `.topic-locations` „Dojezd z okolních měst“ s minutami) a lokální stránky odkazují na témata, kategorie, kontakt i rozcestník. Témata mají v `keywords` i lokální varianty (kurz … Kladno/Praha/Slaný). Žádné automatické téma × město stránky nevytvářej (hrozí tenký/duplicitní obsah a doorway penalty).

**Přidání lokality:** viz § 12.11.

---

## 5. Design systém, komponenty a chování

### 5.1 Vizuální směr

- Vzdušný, světlý, „creative studio“ vzhled: mentolová/teal + krémová + teplé akcenty (clay, rose, honey), tmavě zelené sekce pro WhatsApp a footer.
- Fonty: **Fraunces Variable** (display, plné variabilní osy včetně `SOFT`/`WONK`, normální i kurzíva) a **Manrope Variable** (text). Definované v `src/styles/fonts.css` (importovaném v `global.css`), soubory `/fonts/*.woff2` v `public/fonts/` (latin + latin-ext kvůli české diakritice, licence OFL v `public/fonts/OFL-*.txt`); bez `@fontsource` balíčků.
- Tokeny jsou v `src/styles/base.css` (`:root`): `--teal-*`, `--mint-*`, `--cream*`, `--ink*`, `--clay`, `--rose`, `--honey`, `--wa*`, `--radius-*`, `--shadow-*`, `--container: 1200px`, `--gutter: clamp(20px, 4vw, 40px)`, `--section-y`, `--header-h`.
- Breakpointy: cca 1120 px (skrytí desktop nav), 960/940/900 (mobilní lišta, jednosloupcové layouty), 700/720/660, 560/520, 420. Vždy testuj **390×844** (mobil) a **1440×900** (desktop).

### 5.2 Hlavní komponenty

- `Header.astro`: announcement lišta (zavíratelná, `sessionStorage`), sticky hlavička, logo `/images/logo-mentolka.svg`, desktop nav s dropdownem „O atelieru“ (hover/focus/click), CTA WhatsApp + Rezervovat, hamburger ≤1120 px, fullscreen mobilní menu, fixní mobilní lišta (WhatsApp + Kurzy) ≤900 px. Obsahuje vlastní `<script>` na scroll stav, dropdown, menu, zavření announcementu.
- `Footer.astro`: tmavý footer, logo přebarvené na bílo přes CSS `filter: brightness(0) invert(1)`, sloupce Objevte / O atelieru / Kontakt (odkaz „Rezervace“ míří přímo na `SITE.reservanto`, `target="_blank" rel="noopener"`), sociální sítě, právní odkazy a odkaz na tvůrce webu „Tvorba webu: 123stranky.cz“ (`https://www.123stranky.cz/`, `target="_blank" rel="noopener"`).
- `EventCard.astro`: karta kurzu – celý plakát (`aspect-ratio 0.704`, `contain`), v meta řádku štítek stavu (`Rezervace otevřena` / `Rezervace uzavřeny` / `Dnes` / `Proběhlo` / `Obsazeno`) + datum + čas/hodiny + případně chip `Rezervace do {datum}` (`[data-card-deadline]`, jen když je `isBookable`), headline, excerpt, kategorie + lektorka, cena + CTA (`Detail` – vždy odkaz na detail kurzu). Pro klientskou archivaci a uzávěrku nese datové atributy: `data-event-card`, `data-event-end`, `data-booking-deadline`, `data-category`, `data-event-id`, `data-headline`, `data-href`, `data-poster`, `data-date-label`, `data-time-label`, `data-lecturer`, `data-category-label`, `data-category-color`, `data-price-short`, `data-reveal`; uvnitř `[data-card-badge]`, `[data-card-deadline]`, `[data-card-more]` a `[data-card-more-label]` pro klientské přepnutí.
- `EventRow.astro`: kompaktní řádek pro proběhlé/řazené akce; plakát `contain`, datum, tag, badge, headline, datum + čas, lektor, cena, odkaz.
- `WhatsAppCta.astro`: tmavě zelený band s telefonním mockupem (čisté CSS), konfigurovatelný `title`, `accent`, `text`, `perks`, `compact`, `id`. Telefonní chat je ilustrativní (aria-hidden).
- `Faq.astro`: `<details>`/`<summary>` akordeon s prvním otevřeným; `items: {q, a}[]`.
- `PageHero.astro`: podstránkový hero s breadcrumbs, eyebrow, title/accent, lead, volitelným obrázkem (`.page-hero--with-image`) nebo text-only na plnou šířku (`:not(.page-hero--with-image)`), tone `mint|cream|rose|honey|dark`, `align="center"`, `compact`, volitelné `titleHtml`/`leadHtml` (pro ročníkové `<span data-year>`); slot pro tlačítka.
- `Breadcrumbs.astro`: drobečky; stránky jim předávají `{ name, href }`, `breadcrumbSchema` přijímá `{ name, url }` i `{ name, href }`.
- `Icon.astro`: inline SVG ikony, brand ikony (`whatsapp`, `facebook`) jsou plněné.
- `BaseLayout.astro`: meta, canonical, robots, kompletní OG/Twitter včetně `og:image:secure_url`, `og:image:type`, `og:image:width/height` (z `imageMeta.ts`), `og:image:alt` (per stránka/kurz/téma) a `twitter:image:alt`; tokeny `{year}` v title/description (`data-year` pro klientský fallback), `<html data-build-year data-build-id>`, JSON-LD, skip link, Header, main, Footer, import `main.ts`.

### 5.3 Klíčové CSS detaily

- **Homepage** (`pages-home.css`): `.home-hero` (split, dekorativní kruhy, pečeť, `.home-hero__next` karta s nejbližším kurzem – nyní zobrazuje i časový fond; když je nejbližší kurz `soldOut: true`, v labelu je „· Obsazeno“; popisek fotky v hero je odstraněn (působil rušivě a koukal zpod karty)), `.stats-strip`, `.events-home` (Kalendář akcí / Nejbližší kurzy a akce – hned nad sekcí „Co u nás zažijete“), `.pillars-grid` (4 karty bez čísel), `.space-preview` (koláž), `.parties-preview` (`.theme-card` aqua/mars bez čísel), `.story-preview`, `.press-preview`, `.final-cta`.
- **Sekce** používají `.section` + `.section--cream|cream-2|mint|white|dark|tight`; nadpisy `.section-head` / `.section-head--center`, `.section-title`, `.section-lead`, `.eyebrow`.
- **Event detail** (`pages-events.css`): `.event-hero__grid` (info + plakát), `.event-hero__official` (štítek s oficiálním názvem), `.event-hero__deadline` + `.event-hero__email` (uzávěrka a viditelný e-mail), `.event-meta` (4 dlaždice; u obsazeného kurzu je pod cenou výrazný štítek `.event-meta__status` „Obsazeno“), `.event-layout` (obsah + sticky sidebar 360 px), `.booking-box` (+ `--past`, `--soldout`, `--closed`), `.booking-box__deadline` (žlutý pruh „Rezervace otevřeny do …“), `.booking-box__email`, `.event-learn`, `.event-info-grid`, `.event-share`, `.venue-mini`, `.event-status--closed`. Na ≤1020 px jde sidebar nad obsah (`order: -1`) – rezervační box je hned pod hero.
- **Karty kurzů**: `.event-card__badge` je nyní statický chip v meta řádku (ne absolutní přes plakát); barvy `--today` žlutá, `--past` tmavá, `--soldout` červená, `--closed` clay/oranžová, výchozí teal. `.event-card__deadline` je samostatný chip v meta řádku vedle data/času (barva clay, `flex-wrap` ho na mobilu zalomí na další řádek).
- **Témata `/temata/[slug]/`**: reuse stylů kategorií (`.category-events`, `.category-past`, `.category-about__grid`, `.category-aside`, `.event-learn`) + nové `.topic-content`, `.topic-learn`, `.topic-archive*`, `.topic-empty__actions`, `.topic-chips`/`.topic-chip`, `.category-aside__topics`, `.event-topics`, `.topic-locations`, `.topic-chip__muted`, `.topic-related`/`.topic-related__grid` (blok „Mohlo by se vám líbit“ s `.category-link` v 2 sloupcích, na ≤700 px 1 sloupec) a v archivu `.archive-card__topics`/`.archive-topic` (chipy témat pod titulkem archivní karty). Sidebar `.category-aside` je sticky na desktopu, na ≤940 px se přesune pod obsah. Chipy témat jsou na `/kurzy/` pod třemi kategoriemi, v patičce kategorie a v detailu kurzu.
- **Lokality `/kurzy/okoli/…`**: `.location-facts`/`.location-facts__grid`/`.location-fact` (3 karty: dojezd, adresa, parkování; na ≤980 px 1 sloupec), `.location-facts__note`, `.location-nearby`, `.location-topics`; na rozcestníku `.location-cards`/`.location-card` (na ≤980 px 2 sloupce, na ≤660 px 1 sloupec; barvy `--mint`/`--rose`/`--honey`). Chipy lokalit na `/kurzy/` (`kurzy-locations`) a `/kontakt/` používají `.topic-chips`/`.topic-chip` + `.topic-chip__muted` („· cca 22 min“).
- **Archiv**: `.archive-grid` grid, `.archive-card__media img` bez transformací.
- **Lightbox**: `<dialog class="lightbox">`; pozadí `::backdrop`; obrázek `object-fit: contain`, `max-height: 80vh` (mobil 72vh + spodní ovládání). Otevírá se kliknutím na `.gallery-item` / `.archive-card__media`; šipky v dialogu a na klávesnici, klik mimo zavře.
- **Reveal animace**: `src/scripts/main.ts` přidá třídu `.reveal-ready` na `<html>` jen když JS běží a není `prefers-reduced-motion`; CSS `.reveal-ready [data-reveal] { opacity: 0; transform: translateY(22px) }` a `.is-visible`. Při reduced motion nebo bez JS je obsah rovnou viditelný. Je tam i pojistka po 1,8 s pro prvky v/nad viewportem. **Nepřidávej `[data-reveal]` na prvky, které jsou inicializovaně `hidden`** (např. karty skrytých roků v archivu) – zůstaly by neviditelné, dokud je filtr neukáže (od toho jsme odstranili reveal z archive karet).
- **Responzivita**: mobilní sticky lišta `.mobile-bar` je `position: fixed` dole; `body` má na ≤900 px `padding-bottom: 68px`. Při přidání dalšího fixního prvku mysli na tento padding a `env(safe-area-inset-bottom)`.
- **Horizontal overflow**: hlídáno auditem; historicky ho způsobovalo `.announcement__close { right: -6px }` na mobilu (opraveno `overflow: hidden` na `.announcement` a `right: 0`) a `.mobile-bar .btn` bez `min-width: 0` (opraveno `flex: 1 1 0; min-width: 0`). Po každé změně layoutu zkontroluj `document.documentElement.scrollWidth <= window.innerWidth` na 390 px.

### 5.4 Logo

- Oficiální SVG od klienta je v `public/images/logo-mentolka.svg`. Původní SVG mělo velký vnitřní padding (obsah v viewBoxu cca `x=47.5, y=28.7, w=214.8, h=53.1`), proto byl kořenový tag upraven na `viewBox="36 20 238 70"` (width 238, height 70) – obsah je těsněji oříznutý a v hlavičce vypadá správně velký.
- V CSS: `.brand img { width: 174px }` (mobil 146 px), footer `.footer__logo img { width: 168px; filter: brightness(0) invert(1) }` (SVG je bez pozadí, takže invert funguje).
- Kulaté logo: v hero pečeti (`.home-hero__seal`) se používá vektorové `public/images/logo-okrouhle.svg` – oficiální kulatá pečeť od klienta (`Logo Mentolka (2).svg`) s oříznutým `viewBox` na čtverec `27.742 0.309 248.386 248.383` a přebarvená na brand teal `#03989e`. CSS: `width: clamp(132px, 11.2vw, 162px)`, bílý kruh, `padding: 6px`, rotace 8°, vpravo nahoře přes fotku (`top: -18px; right: -14px`); na ≤660 px `104px`. PNG `logo-okrouhle.png` (stejný motiv, starší raster) zůstává pro JSON-LD `logo` a favicony.
- Staré `logo-mentolka.png` a `logo-mentolka-white.png` byly smazány (nepoužívané).

---

## 6. SEO, strukturovaná data a obsahová strategie

### 6.1 Meta a hlavička

- `BaseLayout.astro` skládá: `<title>`, `meta description`, `canonical` (`canonicalUrl(Astro.url.pathname, site)`), `robots` (`index, follow, max-image-preview:large`; u 404 `noindex, nofollow`), OG (`og:locale cs_CZ`, `og:type`, `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image` absolutně, `og:image:secure_url`, `og:image:type`, `og:image:width`, `og:image:height`, `og:image:alt`), Twitter `summary_large_image` (`twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`), `theme-color`, favicony, `sitemap` (`/sitemap.xml`), `author`, `geo.region CZ-ST`, `geo.placename Tuřany u Slaného`, `geo.position` + `ICBM` (souřadnice 50.2319175, 14.0295675), měřicí skripty GA4 + Umami. `{year}` tokeny se resolvují aktuálním pražským rokem a nesou `data-year` pro klientský fallback; `og:image` rozměry/typ čte `src/lib/imageMeta.ts` (JPEG/PNG/WebP bez externí závislosti).
- `ogImage` se předává relativní cestou (`/images/og/…jpg`), `BaseLayout` ji převádí na absolutní přes `new URL(ogImage, SITE.url)`.
- Výchozí `og:image` = `/images/og/default.jpg` (1200×630 brandová karta: logo, nadpis „Místo, kde se tvoří nápady i vzpomínky.“, výčet nabídky, URL, kulatá pečeť a foto `atelier-hlavni.webp`; JPG q86, ~124 KB). Každý kurz má vlastní `/images/og/{slug}.jpg` (900×~1280, `ogImageAlt` = `posterAlt`); témata používají OG obrázek odpovídajícího kurzu (`ogImage`, `ogImageAlt`), ostatní stránky default nebo vlastní fotku. `og:image:alt` se řídí `ogImageAlt`, jinak titulem stránky.
- **Délky (orientační, audit):** title ideálně 25–68 znaků, description 70–175 znaků (všechny aktuálně procházejí; po úpravách zkontroluj).

### 6.2 JSON-LD (`src/lib/schema.ts`)

| Funkce | Kde se použije | Poznámka |
| --- | --- | --- |
| `localBusinessSchema()` | home, pronajem, oslavy, kontakt, o-nas | `@type: ["LocalBusiness","EventVenue"]`, `@id: https://www.ateliermentolka.cz/#organization`, adresa, telefon, e-mail, `sameAs` FB, `founder`, `amenityFeature`, `priceRange "$$"` |
| `websiteSchema()` | home | `WebSite` s `publisher @id` |
| `breadcrumbSchema(items)` | všechny podstránky | přijímá `url` i `href` |
| `faqSchema(faq)` | home, kurzy, témata? (jen tam, kde je FAQ), pronajem, oslavy, obrazy, whatsapp, kontakt | `FAQPage` |
| `eventSchema(event, eventUrl, categoryName)` | detail kurzu, jen pokud `!isPast` | `name` = oficiální `title`, `alternateName` = `headline` (pokud se liší), `startDate/endDate` ISO UTC, `location` Place, `organizer @id`, `performer` Person, `offers` (price, CZK, `InStock`/`SoldOut`, url, `validThrough` = `bookingDeadline` pokud je); `maximumAttendeeCapacity` je odstraněno, pokud undefined; `keywords` = join `keywords` |
| `productSchema(painting, productUrl)` | `/obrazy/` (pro každý obraz) | `Product` + `Offer` (CZK, `InStock`/`SoldOut`, `seller @id`) |
| `itemListSchema(name, items)` | home (6 nejbližších), `/kurzy/`, témata | názvy položek = `eventHeadline(e)` |
| `/kurzy/[slug]/` (archivní akce) | `BreadcrumbList` + `WebPage` (s `primaryImageOfPage` plakátu) | `ArchiveEventDetail.astro`; `Event` se u proběhlých nevkládá, OG z plakátu |
| inline `Service` | pronajem, oslavy | `AggregateOffer` lowPrice/highPrice, `provider @id` |
| inline `AboutPage`, `ContactPage`, `CollectionPage`, `WebPage` | o-nas, kontakt, probehlo, napsali-o-nas, spolupracujeme, rezervace, storno, gdpr | jednoduché doplňky |
| inline `CollectionPage` + `breadcrumbSchema` + `itemListSchema` + `faqSchema` | `/temata/[slug]/` | `CollectionPage` s `@id` `#webpage`, `isPartOf` `#website`, `keywords`; `ItemList` aktuálních termínů tématu; `FAQPage` s odpověďmi bez HTML |
| `localBusinessSchema()` + inline `CollectionPage` + `itemListSchema` + `faqSchema` | `/kurzy/okoli/`, `/kurzy/okoli/[mesto]/` | `LocalBusiness` s rozšířenou `areaServed` (10 měst + Středočeský a Ústecký kraj) a `hasMap`; `CollectionPage` s `about: { '@type': 'City', name: … }`; `ItemList` kurzů / měst; `FAQPage` |

- V `BaseLayout` se `schema` předává jako pole objektů; každý se serializuje jako samostatný `<script type="application/ld+json">`.
- Po změně schématu zkontroluj, že stránka nemá nevalidní JSON-LD (audit to kontroluje `JSON.parse`).
- Detail kurzu neobsahuje `LocalBusiness` (jen na vybraných stránkách); `organizer @id` odkazuje na globální uzel. Pokud bys chtěl silnější propojení, můžeš `localBusinessSchema()` přidat i na detail – zatím to není potřeba.

### 6.3 Sitemap a robots

- Sitemapu generuje vlastní `scripts/generate-sitemap.mjs` (`npm run sitemap`, automaticky na konci `npm run build` po `astro build`): projde `dist/**/*.html`, přeskočí `404.html`, `dekujeme` a statické redirecty (`http-equiv="refresh"`), z reálných `index.html` sestaví URL a zapíše přímo `dist/sitemap.xml` (changefreq `weekly`, priority `0.7`).
- `lastmod` = čas generování (`new Date().toISOString()`), takže se při každém buildu (i plánovaném cronu) aktualizuje.
- `public/robots.txt`: `Allow: /` + `Sitemap: https://www.ateliermentolka.cz/sitemap.xml`.

### 6.4 Seznamovací (keyword) strategie

- **Témata `/temata/[slug]/`:** 22 ročníkových landing stránek pro vyhledávací záměry typu „macramé kurz 2027“, „kurz věnců“, „mandaly a tečkování“, „velikonoční tvoření s dětmi“, „mechový obraz“ apod. – vždy s aktuálním rokem v H1/title/description (`{year}`), stabilní URL bez roku, unikátní text z popisů kurzů, automatická aktuální nabídka podle `series`, kompletní archivní výpis, FAQ a WhatsApp CTA. Témata se doplňují z popisů předchozích kurzů a archivu (opakující se náměty i workshopy pro rodiče s dětmi, dámské večery, přednášky, vernisáže), ne vymyšlenými tématy bez opory v obsahu.
- **Lokality / dojezd:** `/kurzy/okoli/` + 10 stránek `/kurzy/okoli/[mesto]/` cílí na lokální dotazy typu „kurz macramé Kladno“, „workshopy Praha“, „kurz mozaiky Slaný“, „kurz zdobení dortů Kladno“, „kreativní kurz Rakovník“ apod. H1/title nesou město + aktuální rok (`{year}`), obsahují unikátní trasu, dojezd, parkování, okolní obce, FAQ a aktuální kurzy. Témata (`/temata/…`) pokrývají tématický záměr a v `keywords` mají lokální varianty; vzájemně se prolinkují (témata → lokality → témata). Cílem je, aby člověk hledající podobný kurz v okolí našel Atelier Mentolka dřív než konkurenci v Praze/Kladně.
- **Home:** „Atelier Mentolka“, „kurzy a workshopy Tuřany u Slaného“, „pronájem prostoru“, „dětské oslavy“, „obrazy“.
- **Kurzy:** obecné „kurzy a workshopy Slaný / Kladno“, témata: macramé, zážitková mozaika, kaligrafie/krasopis, háčkovaná kabelka, líčení a péče o pleť, olejový parfém a rollon, zdobení dortů.
- **Témata:** `/kurzy/temata/tvoreni/` (kreativní kurzy, macramé, mozaika, kaligrafie, háčkování, workshopy pro ženy), `/krasa/` (kurz líčení, make-up, péče o pleť, olejový parfém, rollony, kurzy pro ženy), `/kuchyne/` (kurz zdobení dortů, cukrářský kurz, jak obmazat dort).
- **Pronájem:** pronájem ateliéru/prostoru, sál Slaný, workshopy, školení, teambuilding, focení, vernisáž, oslava, baby shower; `Service` + `AggregateOffer` + FAQ.
- **Oslavy:** dětské narozeninové oslavy Slaný/Kladno, Malá mořská víla, Mise na Mars, animátorka, balíčky; `Service` + FAQ.
- **WhatsApp:** „WhatsApp VIP skupina“, „nové kurzy jako první“ – samostatná landing page.
- **Obrazy:** obrazy k prodeji, andělé, květiny, originály; `Product`.
- Každý kurz má vlastní `seoTitle`, `seoDescription`, `keywords`; text na detailu obsahuje přirozeně klíčová slova z plakátu (co se naučíte, pro koho, lektorka, materiál).
- **Nikdy nepřidávej klíčová slova na úkor pravdivosti** (žádné „nejlepší“, „nejlevnější“, vymyšlené hodnocení).

### 6.5 Po nasazení (SEO runbook)

1. Ověřit, že `https://www.ateliermentolka.cz/` servíruje nový web a `http://` i `https://ateliermentolka.cz` přesměrovávají na `https://www`.
2. Google Search Console: přidat/ověřit doménu, odeslat `sitemap.xml`, zkontrolovat pokrytí a přesměrování starých URL.
3. Zkontrolovat, že staré URL s diakritikou vracejí přesměrování (meta refresh) na nové adresy; ideálně na starém Google Sites nastavit přesměrování/upozornění.
4. Aktualizovat Google Business Profile (NAP: Atelier Mentolka, Tuřany 77, 273 79 Tuřany u Slaného, telefon, web, otevírací hodiny dle skutečnosti).
5. Sledovat 404 v GSC; případné staré URL přidat do `redirects`.
6. Po změnách obsahu (nové kurzy) build proběhne automaticky pushnutím do `main` (nebo ručně přes Actions → Run workflow).
7. Po Novém roce zkontroluj, že `/temata/…` i `/kurzy/okoli/…` mají v `<title>` a H1 nový rok (cron 3× denně; pokud se workflow vypnul, spusť `workflow_dispatch`).
8. V Google Search Console sleduj výkon lokálních stránek (`/kurzy/okoli/…`) a dotazy typu „kurz … [město]“; po zveřejnění nových témat nebo lokalit pošli novou sitemapu.

---

## 7. WhatsApp a konverzní prvky

- Jediný zdroj URL: `SITE.whatsapp` v `src/lib/site.ts` = `https://chat.whatsapp.com/C3ctJNDYevC9UuRiNTncmr` (přímý odkaz do VIP skupiny). Všechny odkazy na WhatsApp mají `target="_blank" rel="noopener nofollow"`; sdílecí tlačítko „Sdílet na WhatsApp“ v detailu kurzu používá `wa.me` share intent (`rel="noopener nofollow"`) a nemá se nahrazovat pozvánkou do skupiny.
- Kam vede: všechna tlačítka „WhatsApp VIP“, „Přidat se do VIP skupiny na WhatsApp“, „Hlídat nové termíny“, „Hlídat další termín“ (u kurzů), oznamovací lišta, footer.
- Všechny externí odkazy mají `target="_blank" rel="noopener"`.
- Landing page `/whatsapp/` obsahuje: tmavý hero s velkým CTA, 4 benefity, 3 kroky „Jak se přidat“ (číslované – zde čísla smysl dávají), „join card“ s velkým CTA, prose text, CTA banner a FAQ (6 otázek).
- **Tón:** přátelský, komunitní, bez nátlaku a bez falešných slibů. Říkáme „jako první“, „zdarma“, „kdykoliv můžete odejít“, „připomínky akcí“, „možnost zeptat se přímo“.
- CTA texty drž jednotné: „Přidat se do VIP skupiny na WhatsApp“ (konstanta `WHATSAPP_CTA_LABEL` v `site.ts`), v hlavičce „WhatsApp VIP“, v mobilní liště „WhatsApp VIP“.
- U kurzů je vždy kromě rezervace i sekundární CTA „Hlídat nové termíny“ / „Chci vědět o dalších termínech jako první“.
- U proběhlých akcí je WhatsApp hlavní CTA na další termín.
- Tématické landing stránky `/temata/…` mají WhatsApp CTA v hero, v postranním panelu, v `WhatsAppCta` bandu i v empty-state – vedle vstupu na aktuální nabídku kurzů.
- Lokální landing stránky `/kurzy/okoli/…` mají stejnou sadu WhatsApp CTA (hero, postranní panel, `WhatsAppCta` band, empty-state) i na rozcestníku `/kurzy/okoli/`.

---

## 8. Původ dat, obrázky a migrace ze starého webu

### 8.1 Co bylo převzato ze starého Google Sites

- Texty všech stránek (O nás, Pronájem, Oslavy, Obrazy, Kontakt, Napsali o nás, Spolupracujeme, Rezervace, Storno, GDPR), převedené do Markdownu; stylisticky upravené, ale věcně věrné.
- Kurzy: původní homepage měla kurzy jen jako obrázky-plakáty s texty „Rezervace na e-mail…“; nově jsou z nich strukturované akce (11 kurzů) s přepsanými texty (viz § 8.2).
- Fotky: z původních stránek (galerie pronájmu, oslavy, obrazy, interiér/terasa/rodina) + všechny plakáty z archivů `proběhlo/akce-v-mentolce-2022…2026`.
- Odkazy: FB, Reservanto, externí partneři, doplňkový program oslav (původní Google kontaktní formulář se již nepoužívá – nahrazen předvyplněným `mailto:`).

### 8.2 Jak byly přepsány plakáty aktuálních kurzů

- Každý z 10 plakátů byl vizuálně přečten (vision/OCR) a přepsán do Markdown frontmatteru (termín, čas, cena, lektorka, e-mail/web, kapacita, co je v ceně, s sebou, poznámky) + Markdown těla.
- Následně proběhla **nezávislá kontrola** druhým agentem (porovnání plakátů s Markdownem). Výsledek: žádné věcné chyby v datech; opraveny drobnosti:
  - `macrame-sova-2027-01-23-0900`: značka na plakátu je **Auura Macrame** (ne „Aura Macramé“), e-mail `auuramacrame@gmail.com`.
  - `kaligrafie-2027-02-25-1700`: odstraněny neověřené věty („odmalujete si vlastní kaligrafickou práci“, „kapacita omezená“); „krasopis“ je náš optimalizovaný název (`headline`), na plakátu je jen „Kurz kaligrafie pro začátečníky – na papír a dřevo“.
  - `vanocni-koule-s-domkem-2026-12-19-1300`: doplněna poznámka o předvánočním teambuildingu.
- U kaligrafie plakát cenu neuvádí; cena **1 500 Kč** byla doplněna dodatečně (`price: 1500`, dříve `priceLabel: "Cena na webu lektorky"`), termín 25. 2. 2027 17:00–20:00. Odkaz míří na `https://www.lesopis.cz/p/kurz-krasopisu-slany1/` (původní odkaz na „Krasopis“ z homepage) a `bookingLabel: "Rezervovat na lesopis.cz"`, `bookingNote` na `www.lesopis.cz/kurzy`.

### 8.3 Stahování fotek z Google Sites – poučení

- URL obrázků na Google Sites (`https://lh7-us.googleusercontent.com/sitesv-images-rt/<ID>=w1280` apod.) jsou **tokenizované a časově omezené**. Když se použije HTML uložené dříve, obrázky vracely **HTTP 403**.
- Fungující postup: **pokaždé čerstvě načíst stránku** (ideálně s cache-busterem `?nocache=<timestamp>` a hlavičkami `Cache-Control: no-cache`), z jejího HTML vytáhnout `sitesv-images-rt/<ID>` (v `<img src>` i `background-image`), a **hned** stahovat s `=w1600`/`=w2000` a `Referer: https://www.ateliermentolka.cz/`. Jeden token = jeden obrázek; při 403 načíst stránku znovu a získat nový token. Pauzy ~0,5–1 s mezi požadavky.
- Tímto způsobem bylo staženo:
  - 3 obrazy (originály 1577–1617 px, mírně oříznutá bílá zeď, výstup WebP max 900 px, q85),
  - 12 fotek galerie pronájmu (ze 17+ kandidátů; vynechány WC, obrazy na zdi, duplicity; výstup WebP max 1400 px, q82),
  - 10 fotek oslav (z 15; vynechán 9MB animovaný GIF intro a nefotky; WebP max 1400 px, q82),
  - **139 archivních plakátů** (2022–2026; výstup WebP max 1200 px, q80).
- Skripty a originály byly v `_src/` (smazáno); pokud by bylo potřeba něco stáhnout znovu, postup výše zopakuj (v `_src/` už nic není).

### 8.4 Archiv – captions a kontrola

- K jednotlivým ročníkům byly vytvořeny YAML captions (title, date, tag, image, alt) na základě kontaktních listů a jednotlivých plakátů; poté sloučeny do `probehlo.md`.
- V archivu jsou jen skutečné obrázky ze starého webu. **2024** mělo na starém webu jen 25 obrázků, zbytek byly odkazy typu `FOTOREPORT`/`VIDEO` na Facebook bez obrázků. **2025 a 2026** měly po 28 obrázcích (plakáty). Pokud klient dodá fotky z Facebooku, lze je doplnit jako nové položky (nejlépe nový rok nebo nové indexy).
- Archivní karty jsou řazené podle roku sestupně a v rámci roku podle indexu (pořadí na starém webu); stránka standardně zobrazuje jen aktuální rok, „Všechny roky“ ukáže všech 139.

### 8.5 Použité obrázky – přehled

| Složka | Počet | Obsah / použití |
| --- | --- | --- |
| `public/images/` | 4 WebP + 1 SVG + 1 PNG | `atelier-hlavni` (hero, OG default, venue mini), `atelier-bar` (home koláž, o-nás galerie), `terasa` (home koláž, o-nás), `rodina` (home story, o-nás hero), `logo-mentolka.svg` (hlavička/patička), `logo-okrouhle.png` (pečeť, JSON-LD logo) |
| `public/images/kurzy/` | 11 | plakáty aktuálních kurzů (viz názvy slugů) |
| `public/images/og/` | 12 | `default.jpg` + 11 OG JPG kurzů |
| `public/images/galerie/` | 12 | `01` hlavní sál, `05` prostorný sál, `02` koutek s dětskou kuchyňkou, `07` zimní zahrada, `03` prostřený stůl, `04` dětský koutek, `06` pohled k baru, `08` džbány, `09` zahrada, `10` tulipány a káva, `11` interiér při svíčkách, `12` exteriér |
| `public/images/oslavy/` | 10 | mermaid párty (01–05), vesmírná párty (06–10); použití v hero, tématech, galerii |
| `public/images/obrazy/` | 3 | `andel-slunce.webp`, `andel-poznani.webp`, `pampelisy.webp` |
| `public/images/probehlo/` | 139 | `{2022..2026}/{index:02d}.webp` |
| `public/images/napsali-o-nas/` | 9 | snímky/skeny článků převzaté z původního webu (`napsali-o-nas.md`): 2026–2022 Kladenské listy, Kladenský deník, Tuřanský zpravodaj, Infacek.cz; WebP, lightbox |
| `public/images/spolupracujeme/` | 12 | loga partnerů pro `/spolupracujeme/` (WebP, průhledné/vytrimované): 9 originálních log z původního webu (Kladenské listy, Kladensko Slánsko, Vyřídilka, Kozomínský med, Mozaiky Gabčik, Malování na obličej – Míša Broučková, Vinařství Červinka, Isisterapie, Maminky trháček) + 3 typografické wordmarky pro partnery bez dostupného oficiálního loga (Partyhraní.cz, David Hašek, S Péťou bez limitu); při dodání oficiálních log je lze nahradit stejnými názvy souborů |

- **Kredity:** galerie pronájmu – „Fotografie interiéru a exteriéru: David Hašek a archiv Atelieru Mentolka“ (text v `pronajem.astro`). U ostatních fotek nejsou známé autorské údaje; před komerčním použitím nových fotek vždy ověřit práva.
- **Formáty:** WebP (plakáty, fotky), JPG jen OG obrázky; maximální šířky viz výše. Žádné AVIF ani `srcset` (WebP je kompromis; při růstu fotek zvážit Astro `<Image>` / `srcset`).

---

## 9. Testování a kontrola kvality

### 9.1 Co dělat vždy po změně

1. `npm run validate` (validace kurzů, archivních akcí, témat a lokalit – slug/datum/čas/obrázky/ročníky) a `npm run build` – musí projít validace, `astro build` (200 stránek, 199 v sitemapě) i vlastní sitemapa; typová kontrola `astro check` není v minimálních závislostech (při větší změně lze dočasně `npm i --no-save @astrojs/check typescript`, `npx astro check`, pak `npm prune`).
2. `npm run preview` a ruční kontrola na `http://127.0.0.1:4321`:
   - desktop 1440×900 i mobil 390×844 (DevTools nebo Playwright),
   - žádné vodorovné scrollování na mobilu,
   - plakáty celé (karty, detail, archiv),
   - časový fond u každého kurzu,
   - žádný vypsaný kurz nemá štítek „Připravujeme“; má „Rezervace otevřena“ / „Dnes“ a CTA „Detail“,
   - v rezervačním boxu je vidět „Rezervace místa = zaplacení kurzovného. Místo vám držíme až po obdržení platby.“,
   - kurzy s `bookingDeadline` mají na kartě „Rezervace do …“, v hero i boxu „Rezervace otevřeny do …“ a v JSON-LD `offers.validThrough`; po uzávěrce (test s datem v minulosti) štítek „Rezervace uzavřeny“, CTA „Detail“ a `.booking-box--closed` místo rezervace,
   - oficiální název + headline na detailu,
   - témata `/temata/…`: H1/title/description obsahují aktuální rok, aktuální termíny se zobrazují podle `series` (nebo empty-state), archivní box má všechny unikátní tituly, blok „Mohlo by se vám líbit“ obsahuje relevantní témata (a vzájemně se zobrazují), pod tématem jsou chipy lokalit s dojezdem, FAQ i JSON-LD sedí a vedou na `/kurzy/` a WhatsApp,
   - archiv `/probehlo/`: každá karta má odkaz na detail `/kurzy/{slug}/`, příslušná k tématu má chipy „Téma:“ odkazující na `/temata/{slug}/` (jedna akce může mít více témat), lightbox funguje a filtr roků zůstává funkční,
   - archivní detaily `/kurzy/{slug}/`: nahoře „Proběhlo“, datum, plakát celý, CTA WhatsApp + aktuální kurzy, pod tím 3 karty aktuální nabídky, chipy témat, další archivní akce, Facebook, WhatsApp CTA; canonical, OG z plakátu, `BreadcrumbList` + `WebPage` (bez `Event`), odkaz zpět na `/probehlo/`; karty v tématech odkazují na detaily,
   - lokality `/kurzy/okoli/…`: H1/title/description obsahují město a aktuální rok, karty dojezdu (min/km/trasa), adresa + navigace, parkování, aktuální kurzy, chips témat, obsah + blízké obce, FAQ, JSON-LD (`LocalBusiness`, `CollectionPage`, `ItemList`, `FAQPage`) a zpětné odkazy na `/kurzy/`, `/kurzy/okoli/` a témata,
   - všechny stránky mají canonical, robots a kompletní OG/Twitter meta včetně `og:image:width/height/type/alt` a `twitter:image:alt`,
   - e-mail lektorky vidět + předvyplněný mail (zkontroluj `mailto:` v odkazu),
   - CTA na WhatsApp míří na `https://chat.whatsapp.com/C3ctJNDYevC9UuRiNTncmr` a mají `rel="noopener nofollow"` (kromě sdílecího `wa.me` tlačítka v detailu kurzu, které zůstává share intentem s týmž `rel`),
   - obrázky se načítají (žádné rozbité), alt texty,
   - interakce: filtr kurzů, filtr archivu (výchozí rok, přepnutí), lightbox, dropdown, mobilní menu.
3. Zkontroluj vygenerovaný `dist/sitemap.xml` (počet URL, žádné redirecty/404) a že redirecty v `dist/` mají správný cíl.

### 9.2 Automatický audit (postup, který byl použit při vývoji)

Byl spuštěn dočasný Playwright skript (`playwright-core` + nainstalovaný Chrome, `npm install --no-save playwright-core`, po skončení `npm prune`). Kontroloval **28 rout × 2 viewporty (1440×900, 390×844)**:

- HTTP 200 (u `/404.html` se status neřeší – preview ho servíruje jako 200),
- právě jeden `<h1>`,
- délka `<title>` 25–68 znaků a `<meta description>` 70–175 znaků,
- kanonická URL začíná `https://www.ateliermentolka.cz/`,
- žádné rozbité obrázky (po vynucení `loading="eager"`), všechny `<img>` mají `alt`,
- žádné duplicitní `id`,
- JSON-LD se dá parsovat,
- žádné chyby konzole / `pageerror`,
- žádný horizontální overflow (`scrollWidth <= innerWidth + 1`),
- žádné interní odkazy na 404 (kontrola všech `a[href^="/"]`),
- žádné `[data-reveal]` viditelné prvky se `opacity: 0`,
- interakce: filtr kurzů (`kuchyne` → jen karty kategorie `kuchyne`), archiv výchozí rok 2026, přepnutí na 2022 (13 karet), lightbox na `/pronajem/` se otevře a dá se zavřít, dropdown se otevře, mobilní menu se otevře/zavře a nastaví `body.menu-open`.

Výsledek posledního běhu (23. 12. 2026): **0 problémů na archivních stránkách** – 139 nových detailů `/kurzy/{slug}/` (title 25–68 znaků, description 70–175, canonical, OG/Twitter včetně rozměrů z plakátu, `BreadcrumbList` + `WebPage` bez `Event`, 1× H1, alt texty), 0 rozbitých interních odkazů v 224 HTML souborech, sitemapa 199 URL; Playwright audit (desktop 1440×900, mobil 390×844) bez chyb konzole a bez horizontálního overflow na `/probehlo/`, archive detailech (vč. nejdelšího názvu a roku-only data), tématu a `/kurzy/`; filtr roků (výchozí 2026 = 28 karet, 2022 = 13), 139 odkazů z archivu na detaily a lightbox fungují. Po větší úpravě designu doporučuji projít kompletní vizuální audit znovu.

Poznámky k auditu:
- Skryté roky v archivu se při vynucení `eager` nenačítají – ignoruj obrázky uvnitř `[hidden]`, jinak dostaneš falešné „broken images“.
- Prvky s `data-reveal`, které jsou uvnitř `[hidden]`, také ignoruj.
- `img` v lightboxu nemá inicializačně `src` (jen `data-lightbox-img`); po otevření ho JS nastaví. Nebrání to auditu, pokud kontroluješ jen obrázky s neprázdným `src`.
- Pro screenshoty používej `reducedMotion: 'reduce'` (reveal prvky jsou hned viditelné) a před focením přepni `img[loading="lazy"]` na `eager` / projdi stránku dolů; jinak lazy obrázky na screenshotu chybí (není to chyba webu).
- **Test klientské archivace (bez čekání na reálný čas):** přes Playwright `page.route` přepiš v HTML odpovědi `/kurzy/` první výskyt `data-event-card="upcoming" data-event-end="<timestamp>"` na `1000`, načti stránku a ověř, že karta zmizela z `[data-upcoming-grid]`, v `[data-past-rows]` přibyl řádek s textem „Proběhlo“ (title, datum/čas, lektorka, cena, odkaz) a `[data-events-count]` se přepočítal; klikni na filtr `kuchyne` a ověř, že řádek v proběhlých zůstal. Na homepage přepiš stejně `data-event-end` u `.home-hero__next` a první karty – hero karta se skryje, první karta zmizí a zůstane další kurz. (Výsledek testu v `data-event-end=1000` zobrazí datum 1. 1. 1970 – je to jen testovací artefakt.) Pozn.: při testu proti `astro dev` mohou v konzoli být chyby Vite HMR websocketu (`ERR_BLOCKED_BY_LOCAL_NETWORK_ACCESS_CHECKS`) – nejsou to chyby aplikace.
- **Test uzávěrky rezervací (`bookingDeadline`):** na kartách přepiš v odpovědi `/kurzy/` první `data-booking-deadline="<timestamp>"` na `1000` – karta zůstane v gridu (počet 7), štítek se změní na „Rezervace uzavřeny“ (`.event-card__badge--closed`), chip „Rezervace do …“ se skryje a CTA zůstane „Detail“; box zůstane viditelný. Pro detail ověř stav tak, že dočasně přepíšeš `bookingDeadline` v `.md` na datum v minulosti (dev server HMR) nebo buildem: štítek „Rezervace uzavřeny“, hero akce „Zeptat se na místo“ + „Další kurzy a akce“, `.booking-box--closed` s hláškou „Uzávěrka přihlášek už proběhla“, bez `.booking-box__payment`, e-mail lektorky s předmětem `Dotaz k termínu: …` (ne předvyplněná rezervace). Po testu soubor vrať a zkontroluj `npm run build`.
- **Test témat (`/temata/…`):** ověř, že H1 i `<title>` obsahují aktuální rok, `[data-year]` je ve H1 (`<span data-year>2026</span>`), aktuální karty odpovídají `series` (u témat bez vypsaného termínu je empty-state + „Již proběhlo“), archivní box vypisuje všechny unikátní tituly, blok „Mohlo by se vám líbit“ zobrazuje relevantní témata včetně zpětných odkazů, FAQ i JSON-LD jsou validní a v HTML jsou odkazy `/kurzy/`, `/probehlo/` a `SITE.whatsapp`. Ročníkový fallback lze ověřit v Playwrightu úpravou `data-build-year` v odpovědi na předchozí rok (případně `page.clock` na leden dalšího roku) – `main.ts` musí přepsat `[data-year]` i title/meta s `data-year`.
- **Test archivu (`/probehlo/`):** ověř, že každá karta má nadpis odkazující na `/kurzy/{slug}/`, karty odpovídající tématům mají chipy „Téma:“ s funkčními odkazy na `/temata/{slug}/` (např. „Workshop jarní vázaný věnec“ → věnce + jarní tvoření, „Workshop macramé sova“ → macramé, „Kurz kraslice…“ → jarní tvoření), filtr let funguje a akce bez tématu (prodeje/oslavy) chipy nemají. Zkontroluj, že počet prolinkovaných karet odpovídá aktuálním `archiveKeywords` (nyní 131 z 139), a otevři náhodný archivní detail – nahoře „Proběhlo“, plakát celý, 3 karty aktuální nabídky, chipy témat, další archivní akce a odkaz zpět do archivu.
- **Test lokalit (`/kurzy/okoli/…`):** zkontroluj, že se načítá rozcestník s 10 kartami, každá lokalita má správný název, H1/title s rokem, dojezdové karty (min/km/trasa), odkazy `/kurzy/`, `/kurzy/okoli/`, `/kontakt/` a všech 22 témat, FAQ i JSON-LD (`LocalBusiness` s `areaServed` a `hasMap`, `CollectionPage` s `about` City, `ItemList`, `FAQPage`). Ověř, že lokality nejdou do mínusu na mobilu (chips se zalamují) a že tématické stránky mají blok „Dojezd z okolních měst“ s 10 chipy.

### 9.3 Časté chyby a jak se jim vyhnout

- **Plakát oříznutý nebo zakrytý:** nepatří `object-fit: cover` na plakát, absolutní badge na `.event-card__media`, hover `transform: scale`, `::after` gradient přes plakát, `border` přes obsah ani velký `border-radius` na detailu. Vždy celý plakát.
- **Chybí hodiny:** `timeLabel` bez „(X hodin)“ je chyba. U více dnů uveď hodiny na den i celkem.
- **Přejmenování oficiálního názvu:** `title` musí zůstat podle plakátu. Nový hezčí název patří do `headline`.
- **Štítek „Připravujeme“ u vypsaného kurzu:** zakázáno – kurz s termínem a plakátem je v prodeji, štítek je `Rezervace otevřena` a CTA karty je `Detail` (odkaz na detail, kde se rezervuje); místo je platné až po zaplacení kurzovného (viz § 2.8).
- **E-mail lektorky jen v odkazu:** nestačí `mailto:` tlačítko; adresa musí být vidět i jako text, a to v hero i v booking boxu.
- **Předvyplněný mail bez termínu:** v `mailtoForEvent` musí být vždy oficiální název, termín (`dateLabel`), čas (`timeLabel`) a místo; po změně šablony zkontroluj skutečný `href` v `dist/`.
- **Datum bez offsetu:** `date`, `end` a `bookingDeadline` musí mít offset (`+01:00` / `+02:00`) nebo `Z`, jinak se může stav „Dnes/Proběhlo“ nebo uzávěrka posunout.
- **Uzávěrka rezervací:** datum „do X“ z plakátu patří do `bookingDeadline` jako konec dne (`T23:59:59` s offsetem), ne do `bookingNote`; `bookingNote` drž jen na věci, které nejsou v jiných polích (kapacita, podmínky). Po uzávěrce nikdy neukazuj „Rezervovat místo“ ani předvyplněný rezervační mail – viz `booking-box--closed`.
- **Téma s pevným rokem:** do `topics/*.md` nepiš „2026“ natvrdo – v H1/title/description/FAQ/CTA používej `{year}` a slug nech bez roku. Markdown tělo drž bez pevného roku (tokeny se aplikují na frontmatter pole v šabloně). Nový ročník kurzu se do tématu propíše přes `series`; archivní párování hlídá `archiveKeywords` (kontroluj false positives typu „pleť“ vs. „pletení“).
- **OG meta bez rozměrů/altu:** `og:image:width/height/type` dopočítává `src/lib/imageMeta.ts` z reálného souboru v `public/`; `og:image:alt` předávej z `posterAlt`/`ogImageAlt`, ne generický text ke konkrétnímu plakátu.
- **Lokální stránka:** nikdy netvrď, že se kurz koná přímo ve městě – koná se v Tuřanech 77 u Slaného; stránka je „pro obyvatele města / dojezd“. Dojezd a vzdálenost ber z ověřeného zdroje (OSRM/Nominatim/Mapy), zaokrouhli a označ jako orientační (mimo špičku), vždy zmiň navigaci kvůli stavbě D7. Parkování drž podle `kontakt.md` (náves, před ZŠ/MŠ Tuřany, u obecního úřadu; ne podél zdi naproti). Nevytvářej automatické téma × město stránky – hrozí tenký/duplicitní obsah; pro nové město napiš unikátní text a aktualizuj `areaServed` v `schema.ts`.
- **Duplicitní YAML klíč:** při ručních úpravách frontmatteru zkontroluj, že tam není dvakrát `duration:`/`timeLabel:` (YAML použije poslední hodnotu, ale je to matoucí).
- **Čísla u karet:** nepřidávej dekorativní `01`, `02`… pokud nejde o skutečný krok postupu.
- **Reveal + hidden:** `[data-reveal]` na prvcích, které jsou `hidden`, zůstane neviditelné i po zobrazení (řešeno odstraněním reveal z archive karet; nové hidden obsahy bez reveal).
- **Externí odkazy:** vždy `target="_blank" rel="noopener"`.
- **Windows konzole:** výpisy v PowerShellu mohou zobrazovat české znaky rozbitě (kódování), soubory jsou UTF-8. Při Python skriptech používej `sys.stdout.reconfigure` / `io.TextIOWrapper(..., encoding='utf-8')`.
- **Nepoužívej `var`/staré prefixy:** CSS je moderní, ale drž se stávajících konvencí (BEM-ish názvy, tokeny).
- **Typová kontrola (`astro check`):** `@astrojs/check` ani `typescript` nejsou součástí minimálního buildu; pokud je dočasně doinstaluješ (`npm i --no-save @astrojs/check typescript`), `z` z `astro:content` je v Astro 7 označen jako deprecated (hints), ale funguje; po kontrole `npm prune`. Neměnit schema zbytečně, dokud nebude jasný ekvivalent (Astro nabízí nový import – při upgradu zkontroluj changelog).

---

## 10. Nasazení a provoz (GitHub Pages)

### 10.1 Workflow

`.github/workflows/deploy.yml`:

- spouštěče: `push` do `main`, `workflow_dispatch`, `schedule` `0 3,11,21 * * *` (03:00, 11:00, 21:00 UTC – 3× denně),
- oprávnění: `contents: read`, `pages: write`, `id-token: write`, concurrency `pages`,
- job `build`: `actions/checkout@v4` → `actions/setup-node@v4` (Node 24, cache npm) → `npm ci` → `npm run build` → `actions/configure-pages@v5` → `actions/upload-pages-artifact@v3` (`./dist`),
- job `deploy`: prostředí `github-pages`, `actions/deploy-pages@v4`.

### 10.2 První nasazení – runbook

1. Vytvořit GitHub repozitář (veřejný nebo soukromý s Pages podle tarifu) a v projektu inicializovat git, přidat remote, commitnout a pushnout do `main` (bez `node_modules`, `dist`, `.astro`, `_src` – `.gitignore` to řeší). *(Hotovo 21. 12. 2026: `https://github.com/Staticke-weby/AtelierMentolka.cz.git`, branch `main`, commit `e54e49e`.)*
2. V repozitáři **Settings → Pages → Build and deployment → Source = GitHub Actions**. *(Hotovo 21. 12. 2026 přes API: `build_type=workflow`, custom domain `www.ateliermentolka.cz`; první deploy proběhl úspěšně.)*
3. Push do `main` spustí workflow; počkat na zelený běh (Actions). *(Ověřeno 21. 12. 2026: build i deploy zelené.)*
4. **DNS u domény `ateliermentolka.cz`** *(stav 21. 12. 2026: `www` stále CNAME na `ghs.googlehosted.com` – původní Google Sites; po změně DNS níže GitHub ověří doménu a vystaví certifikát, pak zapnout **Enforce HTTPS**)*:
   - `www` → `CNAME` záznam na `staticke-weby.github.io` (u projektových stránek `uzivatel.github.io`),
   - apex doména → `A` záznamy na GitHub Pages IP (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) nebo `ALIAS`/`ANAME`,
   - v GitHub Pages nastavit Custom domain `www.ateliermentolka.cz` (CNAME soubor v `public/CNAME` to potvrzuje) a zapnout **Enforce HTTPS**.
5. Ověřit: homepage, `/kurzy/`, detail kurzu, `/whatsapp/`, staré URL redirecty, `sitemap.xml`, `robots.txt`.
6. Pokud by web běžel na projektové adrese `uzivatel.github.io/repo/` **bez vlastní domény**, je nutné změnit `site` a přidat `base` v `astro.config.mjs` a přepsat všechny root-relative odkazy (`/kurzy/` apod.) – současná konfigurace počítá s vlastní doménou v rootu. Nedělat bez konzultace.

### 10.3 Automatický přesun do „Proběhlo“ – jak funguje a proč 3 crony denně

- **Okamžitě na klientovi:** `main.ts` při načtení stránky skončené kurzy odstraní z „nejbližších“ a na `/kurzy/` z nich vytvoří řádky v sekci „Tyto termíny už proběhly“ (viz § 4.1). Návštěvník tedy nikdy nevidí prošlý kurz mezi aktuálními, i kdyby od posledního buildu uplynuly hodiny. Stejně tak karty po uplynutí `bookingDeadline` okamžitě přepne na „Rezervace uzavřeny“ / CTA „Detail“ (detail a JSON-LD se přepnou při nejbližším buildu).
- **Ročník v tématech a lokalitách:** cron 3× denně po Novém roce přepočítá `{year}` v `/temata/…` i `/kurzy/okoli/…` (title, H1, popis, FAQ, JSON-LD). Klientský `main.ts` aktualizuje `[data-year]` a title/meta s `data-year` jako okamžitou pojistku pro uživatele, ale pro crawlery je potřeba build. Plánované workflow se po 60 dnech bez commitu vypne – po pauze zkontroluj Actions, ať se rok skutečně přepočítá.
- **3 buildy denně (03:00, 11:00, 21:00 UTC):** zapečetí stav do statického HTML včetně detailů, JSON-LD, sitemapy a sekce „Proběhlo“ na `/kurzy/` (archiv `/probehlo/` je ručně vedený v `probehlo.md` a automaticky se nemění). 03:00 UTC = 04:00/05:00 Praha (noční úklid), 11:00 UTC = 12:00/13:00 Praha (dopolední kurzy), 21:00 UTC = 22:00 Praha v zimě / 23:00 v létě (po všech typických odpoledních a večerních kurzech – aktuální kurzy končí nejpozději ve 20:00 Praha).
- **Proč ne jen noční rebuild:** kurz, který skončí v sobotu v 16:00, by do nedělního rána zůstal v HTML jako „Rezervace otevřena“ (detail, JSON-LD, sitemap). Večerní build ve 21:00 UTC ho posune ještě ten samý večer; klientský skript ho mezitím okamžitě přesune v seznamech.
- **Proč ne čistě klientský přesun:** bez JS a pro vyhledávače (Googlebot renderuje JS jen omezeně) by statické HTML, JSON-LD a sitemap zůstaly zastaralé. Build je jediný způsob, jak „zapečetit“ stav i pro crawlery.
- **Když je potřeba změna hned:** stačí spustit workflow ručně (`workflow_dispatch`) nebo pushnout commit.
- **Nová verze bez tvrdého F5 (cache prohlížeče):** po každém nasazení se změní `buildId` (`GITHUB_RUN_ID`); stránka sama porovná `data-build-id` s `/version.json` (viz § 3.4 bod 8) a při rozdílu se načte znovu s `?_v=…`, takže uživatel nemusí řešit, jestli vidí starou verzi z cache. V dev serveru je `BUILD_ID` čas startu serveru a `/version.json` vrací stejnou hodnotu – reload tedy proběhne jen po skutečném novém buildu.
- **Pozor na GitHub Actions:** plánované workflow mohou být při zátěži opožděné (minuty až hodiny) a po **60 dnech bez commitu v repozitáři** je GitHub automaticky vypne. Po delší pauze bez úprav zkontroluj Actions → Deploy to GitHub Pages a případně workflow zapni / spusť ručně (nebo udělej drobný commit). Klientský skript na `/kurzy/` funguje i tak, ale detaily a JSON-LD by do dalšího buildu byly zastaralé.
- **Pozor na časové pásmo:** cron je v UTC, Praha je UTC+1/+2.

### 10.4 Údržba závislostí

- **Přímé závislosti: pouze `astro` (`package.json` → `dependencies`).** Fonty jsou WOFF2 v `public/fonts/` (+ `src/styles/fonts.css`, OFL), sitemapa vlastní `scripts/generate-sitemap.mjs`, validace vlastní `scripts/validate-events.mjs`, OG rozměry vlastní `src/lib/imageMeta.ts`, ročníky vlastní helpery v `site.ts`, obrázky ruční WebP/JPG. Nepřidávej balíčky na drobnosti (`@fontsource-variable`, `@astrojs/sitemap`, `@astrojs/check`, `typescript`, …) – nejdřív zvaž vlastní řešení v `scripts/` nebo `src/lib/`.
- `npm outdated` / `npm update` dělat vědomě; vždy po upgradu `npm ci` + `npm run build` + audit. Astro je v `^7.5.2`; větší upgrady (Astro 8+) mohou změnit content API (`z`, `glob`, `render`) – projít changelog, otestovat build a všech 11 detailů + archiv + filtry.
- `sharp` je jen volitelná transitivní závislost Astro (pro `astro:assets`); web ji nepoužívá (obrázky jsou ruční WebP/JPG) a neřeší se vlastním balíčkem. **Zkušenost (21. 12. 2026):** lokálně lze z `node_modules` smazat `sharp`, `@img`, `@emnapi`, `@tybys`, `tslib` a `semver` (~31 MB; `npm ls --depth=0` pak hlásí jen `astro@7.5.2`) – build i dev server fungují. `npm ci` / `npm install` je ale vrátí, protože Astro má `sharp` v `optionalDependencies` a npm tahá i wasm/optional balíčky (`@img/sharp-wasm32`, `@emnapi/*`…), které `npm ls` označuje jako extraneous; `npm prune` je neodstraní. **Nepoužívat `npm ci --omit=optional`** – chybí nativní bindingy (`rolldown` apod.) a build spadne. Aktuální stav po úklidu: `node_modules` ~124,5 MB, `npm ls --depth=0` jen `astro@7.5.2`; po čistém `npm ci` ~155,7 MB. `shiki`/`prismjs` (zvýrazňování kódu) a `zod` jsou pevné transitivní závislosti Astro – web kódové bloky nemá, ale individuálně je odebrat nelze.
- `playwright-core` **nepatří** do závislostí; pro dočasný audit instaluj `npm install --no-save playwright-core` a po skončení `npm prune`.
- **Astro telemetrie je vypnutá:** lokálně přes `npx astro telemetry disable` (globální config `%APPDATA%\astro\Config\config.json` → `telemetry.enabled: false`) a v GitHub Actions je v `.github/workflows/deploy.yml` nastaveno `ASTRO_TELEMETRY_DISABLED: '1'`. Web sám Astro telemetrii neposílá – měří jen GA4 + Umami (viz § 10.5).

### 10.5 Bezpečnost a soukromí

- Žádné API klíče, tokeny ani `.env` v repozitáři.
- Externí skripty: **GA4** (`G-RDPH6Z9LCN`, `googletagmanager.com/gtag/js`) a **Umami** (`navstevnost.pikapod.net/script.js`, website-id `76e101b3-a946-4971-ae5f-e80577700308`) v `BaseLayout.astro`; žádné další externí skripty ani Meta pixel. **GDPR text (`gdpr.md`) je zatím původní** a musí se aktualizovat – zmiňuje Google Analytics, Google Ads, Meta pixel a starý telefon; doplnit GA4, Umami a případně cookie consent (čeká na klienta/právníka).
- Kontaktní formulář se nepoužívá – kontaktní CTA na `/kontakt/` (v `kontakt.astro` i v textu `kontakt.md`) používají předvyplněné `mailto:` na `SITE.email` s předmětem a poli pro jméno, telefon a termín/kurz. Rezervace prostoru je externí Reservanto; platby řeší lektoři/Reservanto, web žádné platby nezpracovává.

---

## 11. Rozhodnutí a jejich důvody (decision log)

| # | Rozhodnutí | Proč / kontext | Důsledky |
| --- | --- | --- | --- |
| D1 | **Astro 7 staticky, bez CMS a JS frameworku** | Rychlost, jednoduchost, nulové náklady na hosting (GitHub Pages), obsah v Gitu, dlouhodobá udržovatelnost malým týmem | Obsah se mění v Markdownu, build nutný pro publikaci; žádné online formuláře/platby na webu |
| D2 | **Nové ASCII URL bez diakritiky + redirecty ze starých** | Čistší SEO, stabilní odkazy, zachování starých indexovaných URL | 13 statických redirectů v `astro.config.mjs`; staré URL s diakritikou zůstávají funkční přes meta refresh |
| D3 | **Kurzy jako kolekce `events` (1 md = 1 termín), 3 témata** | Kurzy byly na starém webu jen obrázky; potřebovali jsme strukturovaná data, vlastní URL, JSON-LD a archiv | 11 detailů + 3 rozcestníky; nový termín = nový md soubor, staré termíny zůstávají |
| D4 | **Dvojí název `title` (oficiální) + `headline` (náš)** | Klient chce respektovat názvy dohodnuté s lektory, ale zároveň mít hezké krátké názvy pro karty a SEO | Detail zobrazuje oba; e-mail a JSON-LD `name` používají oficiální, `alternateName` náš; `shortTitle` zrušen |
| D5 | **Povinný časový fond v `timeLabel`** | Akce se liší délkou (2 h až 2 dny); návštěvník musí hned vědět, kolik hodin to zabere | `timeLabel` obsahuje čas + hodiny, `duration` slovní rozsah; zobrazení na kartách, v detailu, rezervaci, mailu i hero kartičce |
| D6 | **Celý plakát vždy viditelný** | Plakáty jsou oficiální pozvánky s klíčovými informacemi; klient výslovně odmítl ořez i překryvy | `object-fit: contain`, bez overlay badge, bez hover zoomu; štítky stavu v meta řádku; archiv bez overlay „Zvětšit“; lightbox řeší zvětšení |
| D7 | **Žádné dekorativní číslování karet** | Čísla 01–04 nic nepřidávala, působila šablonovitě | Čísla odstraněna na homepage, `/whatsapp/` i bývalé `/rezervace/`; zůstala jen u skutečných kroků |
| D8 | **E-mailová rezervace: viditelný e-mail + předvyplněný mail** | Lidé často nepoužívají `mailto:` odkaz bez viditelné adresy; lektorka musí z mailu poznat kurz, termín a čas | E-mail v hero i booking boxu; předmět a tělo mailu obsahují oficiální název, termín, čas, místo a pole pro kontakt |
| D9 | **WhatsApp VIP skupina jako hlavní konverzní cíl** | Klient chce dostat lidi do své VIP skupiny, kde sdílí nové termíny jako první | CTA na všech stránkách, vlastní landing `/whatsapp/`, jednotjediný odkaz v `SITE.whatsapp` = `https://chat.whatsapp.com/C3ctJNDYevC9UuRiNTncmr` (dříve formulář Google Forms), všechny odkazy `rel="noopener nofollow"`; žádné vymyšlené slevy |
| D10 | **Archiv 2022–2026 kompletně ze starého webu (139 plakátů), výchozí filtr aktuální rok** | Zachovat historii a SEO obsah starého webu; 139 karet najednou je moc dlouhé | Grid 5/4/3/2 sloupce, filtr roků, lightbox; 2024 FB-only odkazy bez obrázků nejsou (nelze ze starého webu stáhnout) |
| D11 | **Dvě vrstvy auto-archivu: okamžitý klientský přesun + build 3× denně (03:00, 11:00, 21:00 UTC)** | Klientský JS zvládne okamžitou reakci na skončení kurzu v seznamech, ale detail, JSON-LD a sitemapa jsou statické; samotný noční build by nechal večerní kurz v HTML až do rána | `main.ts` odstraní skončené karty a na `/kurzy/` vytvoří řádky v „Proběhlo“; workflow cron `0 3,11,21 * * *` zapečetí stav i pro crawlery a bez JS; detail kurzu se přepne při nejbližším buildu (typicky do 22:00 Praha) |
| D12 | **Měření návštěvnosti: GA4 + Umami, žádné další trackery** | Klient chtěl měřit návštěvnost nového webu; Umami je jednoduché a bez cookie, GA4 známé z původního webu | V `BaseLayout.astro` jsou jen 2 měřicí skripty: GA4 `G-RDPH6Z9LCN` a Umami `navstevnost.pikapod.net` (website-id `76e101b3-a946-4971-ae5f-e80577700308`); žádný Meta pixel, cookie lišta ani další externí skripty; **GDPR text čeká na aktualizaci klientem/právníkem** |
| D13 | **Self-hosted fonty a vlastní SVG ikony** | Žádné externí požadavky, konzistentní vzhled | Menší závislosti; `Icon.astro` se rozšiřuje ručně |
| D14 | **Oficiální SVG logo s upraveným viewBoxem** | Dodané SVG mělo velký vnitřní padding, logo bylo v hlavičce malé | `viewBox="36 20 238 70"`, hlavička 174 px, mobil 146 px, footer 168 px s `invert(1)` |
| D15 | **Obrázky ručně optimalizované (WebP/JPG) v `public/`** | Jednoduchost, žádné image CDN, rychlý build | Žádný `srcset`/AVIF; při změně obrázku je třeba vytvořit WebP ručně (nebo později přejít na Astro `<Image>`) |
| D16 | **Právní texty převzaty věrně ze starého webu** | Právní texty se nemají svévolně měnit; obsahují původní formulace, telefon i překlepy | `storno.md` a `gdpr.md` jsou právně „konzervované“; jejich úprava vyžaduje pokyn klienta/právníka |
| D17 | **Žádné „Připravujeme“ u vypsaných kurzů; rezervace = zaplacení** | Klient potvrdil, že vypsaný kurz s termínem a plakátem je ihned v prodeji a místo je rezervované až po zaplacení kurzovného | Štítek `Rezervace otevřena` (dnes `Dnes`), CTA karty `Detail` (odkaz na detail kurzu), v booking boxu vždy `.booking-box__payment` s jasnou informací o platbě; FAQ na home, `/kurzy/` a `/rezervace/` to potvrzují |
| D18 | **Slug, URL, plakát a OG obrázek nesou `{series}-{YYYY-MM-DD}-{HHmm}` + validátor před buildem** | Kurzy se každoročně opakují, mění názvy a mohou mít dva termíny v jeden den; bez data/času v názvu souboru by hrozilo přepsání plakátu, kolize URL nebo záměna termínů | Všech 10 kurzů přejmenováno na datumové slugy (staré krátké slugy mají redirecty), `series` je povinné pole, `scripts/validate-events.mjs` hlídá shodu slugu, data, časů, popisků, obrázků a časového fondu; `npm run build` bez validace neproběhne |
| D19 | **Uzávěrka rezervací jako strukturované pole `bookingDeadline`** | Plakáty uvádějí „Rezervujte do …“; po tomto datu nesmí web lákat k rezervaci ani posílat předvyplněný rezervační mail | Volitelné ISO pole (konec dne `23:59:59` s offsetem, validátor hlídá, že je před `date`); před uzávěrkou karta/hero/box/JSON-LD (`validThrough`) ukazují „Rezervace do …“ / „Rezervace otevřeny do …“; po ní štítek `Rezervace uzavřeny`, karta CTA „Detail“, detail `.booking-box--closed` s „Zeptat se na místo“ a e-mailem lektorky na dotaz; karty klientsky hned, detail/JSON-LD při nejbližším buildu |
| D20 | **Tématické landing stránky `/temata/[slug]/` s ročníkem `{year}`** | Z popisů předchozích i aktuálních kurzů vznikají opakující se témata s poptávkou; chceme je zachytit pro SEO, posílat návštěvníky na aktuální nabídku a do VIP skupiny na WhatsApp, aniž by URL každý rok měnily | 22 témat v `src/content/topics/*.md` (8 původních + 14 nových z opakujících se kurzů/workshopů/akcí: věnce, jarní a velikonoční tvoření, korálky a sklo, mandaly, malování, šití a vyšívání, Canva, bonsaje, mechové obrazy, vlastnoruční dárky, tvoření pro rodiče s dětmi, dámské večery, přednášky a povídání, vernisáže); `series` páruje kurzy a `learn` bullety, `archiveKeywords` archiv; `{year}` se aplikuje na H1/title/description/FAQ/CTA při buildu (3× denně) + klientský fallback `[data-year]`; stabilní slug bez roku; `CollectionPage` + `ItemList` + `FAQPage` JSON-LD; prolinkování z `/kurzy/`, kategorií, detailů, archivu (`archive-topic`) a oboustranný blok „Mohlo by se vám líbit“ (`related` + zpětné odkazy) |
| D21 | **Kompletní OG/Twitter meta s reálnými rozměry, typem a altem** | Sociální sítě a náhledy potřebují správný `og:image:alt` k plakátu i rozměry/typ; generic alt u plakátu mate a chybějící `twitter:image:alt` snižuje přístupnost náhledů | `BaseLayout` doplňuje `og:image:secure_url`, `og:image:type`, `og:image:width/height` (parser `src/lib/imageMeta.ts`), `og:image:alt` per stránka (`posterAlt` u kurzů, `ogImageAlt` u témat a lokalit) a `twitter:image:alt`; audit 60 URL bez chybějících značek |
| D22 | **Lokální landing stránky `/kurzy/okoli/[mesto]/` + rozcestník `/kurzy/okoli/` pro spádová města v dojezdu** | Poptávka po kurzech je lokální („kurz macramé Kladno“, „workshop Praha“); samotné téma bez města v title/H1 nestačí a jedna stránka `/kurz/` nemůže cílit na více měst. Cílem je najít Atelier Mentolka při hledání podobného kurzu v okolí a přivést návštěvníka na aktuální nabídku či WhatsApp | 10 lokalit (Slaný, Kladno, Praha, Rakovník, Louny, Kralupy nad Vltavou, Mělník, Litoměřice, Žatec, Beroun) s unikátním obsahem (trasa, orientační dojezd, parkování, okolní obce, FAQ), H1/title s rokem `{year}` a stabilní slugs bez roku; každá zobrazuje všechny aktuální kurzy, chipy všech 22 témat, `WhatsAppCta` a FAQ; `LocalBusiness.areaServed` rozšířeno na 10 měst + 2 kraje, `hasMap`; prolinkování z `/kurzy/`, `/kontakt/`, patičky, témat (`topic-locations`) a zpět; žádné automatické téma × město stránky (ochrana proti tenkému/duplicitnímu obsahu); dojezdy orientační dle OSRM/Nominatim (12/2026) s upozorněním na stavbu D7 |
| D23 | **Minimalizace závislostí: jediná přímá závislost je `astro`** | Malý statický web nepotřebuje balíčky na fonty, sitemapu, validaci, OG rozměry ani typovou kontrolu v buildu; každý balíček přidává údržbu, velikost `node_modules` a bezpečnostní povrch | Odstraněny `@fontsource-variable/fraunces`, `@fontsource-variable/manrope`, `@astrojs/sitemap`, `@astrojs/check`, `typescript`; fonty jsou WOFF2 v `public/fonts/` + `src/styles/fonts.css` (OFL), sitemapa vlastní `scripts/generate-sitemap.mjs`, validace vlastní `scripts/validate-events.mjs`; `npm run build` = validace + `astro build` + sitemapa; `node_modules` tak obsahuje jen Astro a jeho transitivní/optional závislosti; dočasné testovací balíčky jen `--no-save` + `npm prune` |
| D24 | **Rozšíření témat podle archivu a obousměrné prolinkování témat s proběhlými akcemi** | Archiv 2022–2026 obsahuje řadu opakujících se námětů, které na webu neměly landing page (věnce, mandaly, korálky, malování, šití, dárky, rodiče s dětmi, dámské večery, přednášky, vernisáže); ze SEO i UX hlediska se vyplatí je zachytit a propojit s obsahem, který už máme | 14 nových témat → celkem 22; témata zobrazují **všechny** nalezené archivní tituly, ne jen prvních 6; archiv `/probehlo/` páruje karty přes `archiveKeywords` (od D25 předpočítané v `src/lib/content.ts`) a ukazuje chipy „Téma:“ (131 z 139 akcí; zbylých 8 jsou prodeje, oslavy a jednorázové akce bez tématu); blok „Mohlo by se vám líbit“ je řízený `related[]` a automaticky doplněný o zpětné odkazy; validátor hlídá existenci cílů `related` |
| D25 | **Jednotný datový přístup a memoizace při buildu (`src/lib/content.ts`, `getEventDerived`, sdílený `lightbox.ts`)** | Stránky dřív volaly `getCollection` a řadily/filtrovaly samy, témata znovu procházela archiv, stav akcí a `Intl` formátovače se počítaly opakovaně pro každou kartu i stránku | `getSiteContent()` načte kolekce jednou (paralelně), předpočítá mapy, archivní párování, balíky témat, související témata i `topicsBySeries` a v buildu je sdílí přes `Promise` cache (dev server načítá čerstvě); `getEventDerived` cachuje stav/štítek/cenu data akce přes `WeakMap`; `Intl` formátovače jsou modulové konstanty, `getNow()` je v buildu fixní; `resolveFaq` sdílí FAQ pro témata/lokality; `localBusinessSchema`/`websiteSchema` jsou konstanty; lightbox je jeden sdílený modul (`src/scripts/lightbox.ts`) místo kopie v každé stránce. Výstup HTML zůstal po refaktoru datové vrstvy byte-identical (84 souborů), lightbox otestován Playwrightem na dev i preview |
| D26 | **`/rezervace/` je přímý redirect na Reservanto** | Klient nechce mezipage s rozcestníkem rezervací – rezervace prostoru jde rovnou do Reservanta (`SITE.reservanto`) | `/rezervace/` je v `redirects` v `astro.config.mjs` → `https://booking.reservanto.cz/Modal/?id=18857` (Astro vygeneruje meta refresh 0 s canonical a noindex, není v sitemapě); `src/pages/rezervace.astro` a `src/content/pages/rezervace.md` odstraněny; odkaz „Rezervace“ v patičce míří přímo na Reservanto (`target="_blank" rel="noopener"`); build 60 stránek (59 URL v sitemapě) + 24 redirectů |
| D27 | **Rozlišení poptávky a rezervace na `/pronajem/`** | Tlačítko „Poptat termín“ u ceníkových karet nemá posílat rovnou do Reservanta – poptávka pronájmu se řeší e-mailem (termín, počet osob, představa), rezervace až přes Reservanto | `Poptat termín` (u každé ceny, v kartě „Rychlé info“ i v homepage sekci „Pronájem prostoru“), `Nezávazně poptat` i `Poslat poptávku` míří na `mailto:` s předmětem `Poptávka pronájmu Atelieru Mentolka` (u ceny i s názvem balíčku); `Rezervovat termín` v hero na `/pronajem/` zůstává na Reservanto |
| D28 | **Automatická detekce nové verze webu (bez tvrdého F5)** | Web je statický na GitHub Pages; prohlížeč i CDN mohou držet staré HTML/CSS/JS v cache, takže po nasazení uživatel nevidí změny, dokud nedá tvrdý refresh | `astro.config.mjs` počítá `buildId` (CI `GITHUB_RUN_ID`+`GITHUB_RUN_ATTEMPT`, lokálně čas startu) → Vite `define __BUILD_ID__` → `BUILD_ID` v `site.ts`; `BaseLayout` ho vypíše do `<html data-build-id>`, endpoint `src/pages/version.json.ts` generuje `/version.json`. `main.ts` kontroluje verzi po 1,5 s, při návratu na kartu, fokusu, bfcache a každou minutu (`fetch` s `cache: 'no-store'`); při rozdílu `location.replace` na `?_v={buildId}` (čerstvé HTML), `_v` se po načtení uklidí a `sessionStorage` brání smyčce. Ověřeno Playwrightem proti preview (reload + úklid URL + bez smyčky) |
| D29 | **Každá archivní akce (139) má vlastní trvalou stránku `/kurzy/{slug}/`** | Archiv měl jen grid s lightboxem a žádné jednotlivé URL, takže se ztrácela long-tail poptávka (workshop macramé sova, zážitková mozaika Slaný…) a nebylo kam posílat návštěvníky z témat; cílem je sbírat návštěvnost a nabídnout aktuální kurzy pod proběhlou akcí | Archivní `slug` (`{YYYY-MM-DD}-{ascii}`, výjimečně `{YYYY}-{ascii}`) je uložený v `probehlo.md`; stránky řeší router `kurzy/[slug].astro` + `ArchiveEventDetail.astro` (stejný namespace jako kurzy; 2027+ kurzy si nechávají stávající slug `{series}-{YYYY-MM-DD}-{HHmm}`). Detail: nahoře „Proběhlo“, datum, plakát celý, CTA WhatsApp + aktuální kurzy, pod tím 3 karty aktuální nabídky, témata, další archivní akce, Facebook, WhatsApp CTA. SEO: unikátní title (≤68) / description (≤175), canonical, OG z plakátu, `BreadcrumbList` + `WebPage` (bez `Event`). Odkazy z `/probehlo/` a archivního výpisu témat na detaily; validátor hlídá unikátní slug, shodu data/roku a obrázek; build 200 stránek (199 URL v sitemapě) |

---

## 12. Runbooky pro běžné úkoly

### 12.1 Změna textu / ceny / lektorky u existujícího kurzu

1. Otevři `src/content/events/{slug}.md`.
2. Uprav příslušné pole (cena → `price`/`priceLabel`; lektorka → `lecturer`, `lecturerNote`; text → Markdown tělo nebo `learn`/`includes`/`bring`/`notes`).
3. Pokud měníš název: oficiální `title` měň jen po dohodě s lektorkou; hezký název uprav v `headline` a případně `seoTitle`.
4. Zkontroluj, že `timeLabel` obsahuje hodiny, že `date`/`end`/`dateLabel`/`timeLabel` jsou konzistentní a že `bookingDeadline` (pokud je) je před `date` a odpovídá plakátu.
5. `npm run build` + kontrola karty a detailu (klidně jen `npm run preview`).

### 12.2 Přidání nového kurzu (zkráceně)

Viz § 4.1 – runbook a kompletní postup pro leták z chatu v [`POSTUP-NOVY-LETAK.md`](POSTUP-NOVY-LETAK.md). Nezapomeň:
- nový `.md` soubor (slug bez diakritiky),
- plakát WebP + OG JPG,
- `headline`, `timeLabel` s hodinami, `duration`, `bookingEmail`/`bookingUrl`,
- zkontrolovat e-mail lektorky (viditelný + předvyplněný mail),
- build + audit.

### 12.3 Nový termín existujícího kurzu (ročník, další termín, dva termíny v den)

1. Zvol nový slug `{series}-{YYYY-MM-DD}-{HHmm}` – stejný `series` jako původní kurz, nové datum a čas začátku; dva termíny v jeden den se liší časem (`-0900`, `-1400`).
2. Vytvoř nový `.md` soubor (starý nemazat – zůstane v archivu) a **nové** soubory `public/images/kurzy/{slug}.webp` + `public/images/og/{slug}.jpg` (i když je plakát stejný, zkopíruj ho; nesdílet soubor mezi termíny).
3. `title` dej podle nového plakátu (může být stejný nebo změněný), `headline` přizpůsob (např. měsíc/rok nebo dopoledne/odpoledne), vyplň nové `date`, `end`, `dateLabel`, `timeLabel`, `duration`, případně cenu, `bookingDeadline` a booking.
4. `npm run validate` + `npm run build` + kontrola karty a detailu; stejný `series` zajistí, že se nový termín zobrazí přednostně v „Mohlo by se vám líbit“ na starším termínu.

### 12.4 Přidání nové stránky

1. Obsah do `src/content/pages/novy-slug.md` (frontmatter `title`, `seoTitle`, `seoDescription`, `data`, Markdown tělo).
2. Šablona `src/pages/novy-slug.astro` (PageHero + sekce + Faq/WhatsAppCta + `schema`).
3. Odkaz v `Header.astro` / `Footer.astro`, případně `astro.config.mjs` redirect ze staré URL.
4. `npm run build`, audit.

### 12.5 Změna kontaktu / WhatsApp / Reservanto

- Uprav `SITE` v `src/lib/site.ts`; zkontroluj, že se změna propsala do hlavičky, patičky, kontaktní stránky, JSON-LD a všech CTA (`grep` na starou hodnotu).
- WhatsApp URL je jen v `SITE.whatsapp` (a v textu dokumentace); `WHATSAPP_CTA_LABEL` drž jednotný.

### 12.6 Změna obrázku / přidání fotky do galerie

1. Připrav WebP (max. šířka 1400 px, kvalita ~82; u plakátů 1200 px/q86; u OG JPG 900 px/q80).
2. Nahraj do správné složky v `public/images/…` a přidej položku do `data.gallery` / příslušného pole v md (alt text česky, výstižně).
3. U hlavních fotek (hero) pamatuj na `width`/`height` v HTML a `loading="lazy"` (hero `eager`/`fetchpriority="high"`).

### 12.7 Aktualizace právních textů

- Uprav příslušný md soubor (`storno.md`, `gdpr.md`), aktualizuj `updated` (datum) a `data.updatedLabel`.
- Neměň svévolně význam; u GDPR dávej pozor na rozpor mezi původním telefonem `+420605540167` v textu a aktuálním `+420 731 819 760` – historicky ponecháno, sjednotit jen po konzultaci s klientem/právníkem.

### 12.8 Úprava designu / přidání komponenty

- Drž se tokenů v `base.css` a stávajících tříd (BEM-ish). Nové barvy přidej jako token, ne hardcoded hodnoty roztroušené po souborech.
- Responzivita: vždy zkontroluj 390 px a 1440 px, žádný horizontální overflow.
- Přístupnost: focus viditelný, kontrast textu (hlavně na tmavých/barevných kartách), `aria-hidden` na dekorativní prvky, `<button type="button">`.
- Ikony přidej do `Icon.astro` (stroke 1.8, viewBox 24).
- Po změně `npm run build` + vizuální kontrola (reduced motion kvůli reveal).

### 12.9 Re-scrape starého webu (kdyby bylo potřeba)

Postup z § 8.3: čerstvé HTML → extrahovat `sitesv-images-rt/<ID>` → hned stahovat s `=w1600`/`=w2000` a `Referer`. Pro texty lze použít `webfetch` na `https://www.ateliermentolka.cz/...` nebo BeautifulSoup nad čerstvým HTML. Starý web je stále online (stav 12/2026), ale doporučuje se mít záložní kopii obsahu (nyní je vše důležité v Markdownu a `public/images`).

### 12.10 Nové nebo upravené tématické landing page (`/temata/…`)

1. **Námět z popisů kurzů a archivu:** projdi `events/*.md` (`learn`, `notes`, `excerpt`, tělo) a archiv `probehlo.md`; hledej opakující se náměty s jasným záměrem (např. macramé, adventní tvoření, mozaika, kaligrafie, líčení, parfémy, dorty, háčkování, ale i věnce, mandaly, korálky a sklo, malování, šití, vlastnoruční dárky, tvoření pro rodiče s dětmi, dámské večery, přednášky, vernisáže). Téma musí mít skutečnou oporu v kurzech/archivu – nevymýšlej témata bez obsahu.
2. **Soubor:** `src/content/topics/{slug}.md`; `slug` je stabilní malá ASCII pomlčková adresa **bez roku** (např. `macrame`, `vanocni-tvoreni`). URL bude `/temata/{slug}/`.
3. **Frontmatter:** vyplň `title`, `seoTitle`, `seoDescription`, `eyebrow`, `lead` (ročník piš jako `{year}`), `keywords[]`, `series[]` (přesné `series` z přiřazených kurzů), `archiveKeywords[]` (specifická slova, ověř proti false positives i false negatives), `related[]` (3–5 relevantních slugů témat – prolinkování „Mohlo by se vám líbit“), `color`, `icon`, `order`, `ogImage` (OG obrázek kurzu) + `ogImageAlt`, `faqTitle`, `faq[]`, `ctaTitle`, `ctaAccent`, `ctaText`.
4. **Obsah:** napiš unikátní Markdown tělo (bez pevného roku) – navazuj na `learn`/`notes` a popisy kurzů, nepřidávej neověřená tvrzení ani ceny/termíny natvrdo. Automaticky se doplní karty aktuálních termínů, seznam „Co se na kurzech naučíte“, archivní box, postranní odkazy, CTA a FAQ.
5. **Ověř:** `npm run validate` + `npm run build`; zkontroluj kartu v `/kurzy/`, chipy v kategorii a v detailu kurzu, `/temata/{slug}/` na desktopu i mobilu (žádný overflow), H1/title/description s aktuálním rokem, JSON-LD, blok „Mohlo by se vám líbit“ (včetně zpětných odkazů), archivní box (všechny unikátní tituly), odkazy z archivních karet `/probehlo/` na téma (chip „Téma:“) a odkazy na `/kurzy/`, `/probehlo/` a `SITE.whatsapp`. Nový ročník kurzu se do tématu propíše automaticky přes `series`; nové archivní tituly zkontroluj proti `archiveKeywords`.
6. **Dokumentace:** pokud přibylo nové téma nebo pravidlo, doplň ho do `AGENTS.md` a `README.md`.

### 12.11 Nová lokalita (dojezdové město)

1. **Vyber město:** ověř, že je v rozumné dojezdové vzdálenosti (cca do 45–50 minut autem) a že pro něj existuje reálná poptávka po kurzech. Cílený seznam drž v `src/content/locations/` (nyní 10 měst) a v `areaServed` v `src/lib/schema.ts`.
2. **Ověř dojezd:** zjisti přibližnou vzdálenost (km) a čas autem (min) a hlavní trasu (silnice/dálnice) – např. přes OSRM/Nominatim nebo Mapy.com. Hodnoty ber jako orientační (mimo špičku) a zaokrouhli; vždy zmiň navigaci a stavbu D7. Do `route` napiš hlavní tahy, do `distanceKm`/`driveMinutes` čísla.
3. **Soubor:** `src/content/locations/{mesto-bez-diakritiky}.md`; slug je malý ASCII s pomlčkami, **bez roku**. Vyplň povinné `title`, `seoTitle`, `seoDescription`, `eyebrow`, `lead`, `city`, `region`, `distanceKm`, `driveMinutes`, `route`; dále `nearby[]`, `keywords[]`, `color`, `icon`, `order`, `ogImage`/`ogImageAlt`, `note`, `faqTitle`, `faq[]`, `ctaTitle`, `ctaAccent`, `ctaText`. `title` i `seoTitle` dej s tokenem `{year}`, `seoTitle` ideálně ve tvaru „Kurzy a workshopy {Město} {year} – Atelier Mentolka“, `seoDescription` se vejde do 70–180 znaků.
4. **Unikátní obsah:** napiš Markdown tělo specifické pro město – trasu a orientační dojezd, okolní obce (`nearby`), co si z kurzu odnést, praktické rady (parkování dle `kontakt.md`, schody, stavba D7). Lokalitu piš jako „pro obyvatele města / dojezd z města“ – kurzy se konají jen v Tuřanech 77 u Slaného. FAQ přizpůsob městu (cesta, parkování, kdo se hodí, WhatsApp); vyhni se copy-paste ostatních měst.
5. **Ověř:** `npm run validate` + `npm run build`; zkontroluj `/kurzy/okoli/` (karta města), `/kurzy/okoli/{slug}/` (H1/title s rokem, karty dojezdu, kurzy, témata, FAQ, JSON-LD), odkazy z `/kurzy/` a `/kontakt/` i z témat (`topic-locations`), mobil 390 px a desktop 1440 px bez overflow. Po přidání města aktualizuj `areaServed` v `src/lib/schema.ts` a dokumentaci.

---

## 13. Otevřené otázky, rizika a TODO

### 13.1 K ověření s klientem / lektorkami

- [x] **Délka workshopu „Olejový parfém a rollon“:** kurz proběhl – neřešit (v datech zůstává 14:00–16:00 / 2 hodiny).
- [x] **Uzávěrky rezervací (`bookingDeadline`):** klient potvrdil, že si to řeší lektorky samy; u kaligrafie a olejového parfému zůstává `bookingDeadline` prázdné (rezervace otevřené do konce kurzu).
- [x] **Cena a odkaz kaligrafie:** doplněna cena **1 500 Kč** (`price: 1500`) a termín 25. 2. 2027, 17:00–20:00 (3 hodiny). Odkaz `lesopis.cz/p/kurz-krasopisu-slany1/` ověřen (HTTP 200).
- [x] **Mozaika – oficiální název:** potvrzeno v pořádku – oba termíny mají stejný oficiální název, `headline` je odlišuje (`– únor`, `– duben`).
- [x] **Oslavy – cena pronájmu:** potvrzeno, že cena pronájmu se liší podle sezóny (letní 2 700 Kč / zimní 3 000 Kč) – nesjednocujeme; `/oslavy/` uvádí 2 700 Kč.
- [ ] **GDPR text vs. realita (čeká na klienta/právníka):** `gdpr.md` přebírá původní text včetně zmínek o Google Analytics, Google Ads, Meta pixelu, původního telefonu `+420605540167` a správce webu „Hell Solutions s.r.o.“ Web nyní nově používá **GA4 (`G-RDPH6Z9LCN`) a Umami** – text je třeba aktualizovat (doplnit obě služby, případně cookie consent).
- [ ] **Favicon:** favicony jsou stále z původního kulatého loga (`logo-okrouhle.png`), hlavička používá nové oficiální SVG. Sjednotit, pokud klient dodá novou variantu.
- [x] **Fotky z Facebooku (2024):** potvrzeno v pořádku – nedoplňovat.
- [ ] **Témata – párování archivu:** `archiveKeywords` v `topics/*.md` jsou ručně zvolená slova; po přidání nových akcí do `probehlo.md` zkontroluj, zda archivní počty témat sedí (žádné false positives typu „pleť“/„pletení“) a zda nová kurzovní akce není mezi 8 neprolinkovanými (prodeje/oslavy). Nová témata drž provázaná přes `related[]` (3–5 relevantních).
- [ ] **Dojezdy lokalit:** vzdálenosti a časy v `locations/*.md` jsou orientační (OSRM/Nominatim, 12/2026, mimo špičku). Po otevření/zprovoznění úseků D7 nebo změnách tras je přepočítej a uprav `route`/`distanceKm`/`driveMinutes`; zároveň ověř, že parkování odpovídá aktuální situaci v `kontakt.md`.
- [x] **Ceny/rozměry obrazů:** potvrzeno v pořádku.
- [x] **Otevírací hodiny / geo souřadnice:** `geo` doplněno do `LocalBusiness` JSON-LD (`latitude: 50.2319175, longitude: 14.0295675`, ověřeno Nominatim pro Tuřany 77) i do meta `geo.position`/`ICBM`. `openingHours` záměrně nevyplněno – atelier funguje podle rezervací/akcí, nemá pevné otevírací hodiny.
- [x] **GA4 / měření:** doplněno do `BaseLayout.astro` – GA4 `G-RDPH6Z9LCN` a Umami (`navstevnost.pikapod.net`, website-id `76e101b3-a946-4971-ae5f-e80577700308`). Zbývá aktualizovat GDPR text (viz výše).

### 13.2 Technická vylepšení (nice-to-have)

- [ ] Automatizované testy (Playwright) přesunout z dočasného auditu do repozitáře (např. `scripts/audit.mjs` + `npm run audit`) – vyžaduje přidat `playwright-core` jako devDependency a v CI spouštět proti `astro preview`.
- [ ] `srcset`/AVIF pro velké galerie (nyní ruční WebP); případně přejít na `astro:assets` `<Image>`.
- [ ] Stav „Zrušeno“ (`cancelled`) v event schématu + `EventCancelled` JSON-LD.
- [ ] `LocalBusiness` JSON-LD vložit i na detail kurzu (silnější propojení `organizer @id`); `geo` už je v `LocalBusiness`, `openingHours` chybí (nemáme pevné hodiny).
- [ ] Automaticky generovat OG obrázky z plakátů při buildu (nyní ruční `/images/og/*.jpg`).
- [ ] Archiv: doplnit případné chybějící roky/fotky, pokud klient dodá; zvážit fulltextové hledání (nyní jen filtr roků).
- [ ] Pravidelná kontrola externích odkazů (Reservanto, FB, weby lektorek, články v `napsali-o-nas`) – v auditu se kontrolují jen interní odkazy.
- [ ] Automaticky přepočítávat dojezdy lokalit z mapového API (nyní ruční orientační hodnoty v `locations/*.md`). `geo` souřadnice už v `LocalBusiness` doplněné.
- [ ] Po přechodu na nový web nastavit na starém Google Sites přesměrování nebo alespoň výrazný odkaz na nový web; aktualizovat odkazy v Google Business Profile a na Facebooku.

### 13.3 Známá omezení

- Web je statický: změny se projeví až po commitu a běhu workflow (do ~1–2 min). Stav kurzů po skončení i uzavření rezervací (`bookingDeadline`) se na kartách aktualizuje okamžitě na klientovi, ale detail kurzu, JSON-LD (`validThrough` / `Event` se po uzávěrce ještě vkládá, jen s `validThrough` v minulosti) a sitemapa se plně promítnou až při nejbližším buildu (cron 3× denně, max ~8–10 h; typicky do 22:00 Praha).
- Ročník v tématech a lokalitách (`{year}`) se mění při buildu; klientský fallback v `main.ts` přepíše `[data-year]` a title/meta s `data-year`, ale statické HTML/JSON-LD pro crawlery zůstane do dalšího buildu staré. Pokud by se workflow po 60 dnech bez commitu vypnul, po Novém roce zkontroluj Actions a spusť build ručně.
- Lokální stránky pracují s orientačními dojezdy bez živých dopravních dat; kurzy se konají pouze v Tuřanech 77 u Slaného, nejde o pobočky v jednotlivých městech. Cílený seznam lokalit a `areaServed` jsou statické – nové město je potřeba přidat do `locations/*.md` a `schema.ts` ručně.
- Klientský `main.ts` na `/kurzy/` přesune skončené karty do „Proběhlo“ a přepočítá filtr; na homepage hero kartičku jen skryje (nenahradí ji dalším kurzem) – další build ji doplní. Pokud by měl web běžet dlouho bez rebuildů (vypnuté Actions), detaily by zůstaly statické.
- Plánované workflow GitHubu se po 60 dnech bez commitu vypnou – po delší pauze je zkontroluj a případně zapni/spusť ručně.
- Vyhledávání na webu neexistuje; kontaktní formulář je nahrazen předvyplněným `mailto:` (žádné Google Forms).
- Archiv zobrazuje jen plakáty/pozvánky, ne fotky z průběhu akcí (kromě fotek oslav v `/oslavy/` a pronájmu v `/pronajem/`).
- Jednojazyčný web (cs); bez `hreflang`.
- Žádný CMS – pro klienta je úprava přes Markdown/Git; při větším počtu správců zvážit CMS (Decap apod.), ale zatím nebylo cílem.

---

## 14. Rychlý tahák pro nového agenta / vývojáře

1. Přečti `README.md` a tento `AGENTS.md` (hlavně § 2 – závazná pravidla; termíny/opakování kurzů a slugy viz § 2.10).
2. `npm install && npm run dev` → otevři `http://localhost:4321`; před commitem `npm run validate` + `npm run build`.
3. Před jakoukoli změnou zjisti, které soubory se týká:
   - obsah kurzu → `src/content/events/{slug}.md`,
   - text stránky → `src/content/pages/{page}.md`,
   - vzhled → `src/styles/*.css` + příslušná `.astro` stránka/komponenta,
   - kontakty/CTA → `src/lib/site.ts`,
   - SEO/JSON-LD → `src/lib/schema.ts` + frontmatter,
   - témata → `src/content/topics/{slug}.md`, lokality → `src/content/locations/{mesto}.md`,
   - obrázky → `public/images/…`.
4. Po změně: `npm run build`, `npm run preview`, ruční kontrola (desktop + mobil) + pokud možno audit podle § 9.2.
5. Před commitem zkontroluj, že neporušuješ žádné pravidlo z § 2 (celé plakáty, časový fond, dvojí název, viditelný e-mail, žádná dekorativní čísla, žádné vymyšlené sliby), u témat a lokalit používej `{year}` místo pevných let (§ 4.6, § 4.7) a kurzy vždy lokalizuj do Tuřan 77 u Slaného.
6. Při nasazování postupuj podle § 10.2; po nasazení podle § 6.5.

---

*Tento soubor je živý dokument. Když přibude nové kurz, nová stránka, nové rozhodnutí nebo se změní postup, doplň sem zkušenost a aktualizuj příslušnou část – ať se příště nemusí objevovat stejné chyby znovu.*
