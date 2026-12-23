# Postup: nový leták / kurz z chatu

Tento runbook popisuje, co se má stát, když uživatel pošle do chatu **leták (plakát) nového kurzu nebo workshopu** – ideálně jako obrázek/PDF v plném rozlišení, případně s doplňujícími poznámkami (cena, uzávěrka, booking e-mail/web, kapacita, věk…). Cílem je z letáku bezpečně vytvořit nový kurz na webu, ověřit ho a nahlásit, co případně chybí.

> Doporučený vstup od uživatele: celý plakát bez oříznutí (nejlépe originál, ne malý screenshot), název akce, pokud je na plakátu nečitelný, a případné doplňky, které na plakátu nejsou (cena, způsob rezervace, uzávěrka).

## 0. První reakce agenta po přijetí letáku

1. **Přečíst celý leták** (vision/OCR) – nadpis, podnadpis, datum, čas, cena, lektorka, e-mail/web, kapacita, věk, co je v ceně, s sebou, poznámky, logo, případně „Rezervujte do…“.
2. **Určit typ případu:**
   - nový kurz / nový termín stávajícího kurzu (nejčastější),
   - změna již zveřejněného kurzu (přesun data/času/ceny) – pozor na změnu slugu a redirect,
   - dva termíny stejného kurzu (i stejný den) – dva samostatné soubory,
   - úplně nový typ kurzu – zvážit nové téma (`/temata/…`) podle § 12.10 v `AGENTS.md`.
3. **Nevymýšlet fakta.** Co není na letáku ani v pokynech, se nedoplňuje odhadem (ceny, kapacita, hodnocení, slevy, přesný čas konce). Když je údaj potřeba a chybí, zeptat se uživatele; případně použít ověřenou formulaci („Cena na webu lektorky“), jen pokud to dává smysl.
4. **Ověřit nejasnosti hned** – zejména: rok a den v týdnu, čas začátku/konce, cena (včetně „od“ / variant), oficiální název, jméno lektorky, e-mail/web pro rezervaci, uzávěrka.

## 1. Extrakce dat z letáku – checklist

Z letáku vytáhnout a následně zkontrolovat:

| Údaj | Pole v `events/*.md` | Pravidlo |
| --- | --- | --- |
| Oficiální název z plakátu | `title` | Přesně podle plakátu, neměnit svévolně. Používá ho JSON-LD `Event.name` a e-mail lektorce. |
| Hezký krátký název pro web/SEO | `headline` | Náš optimalizovaný název pro karty, H1 a přehledy. Když se rovná `title`, štítek s oficiálním názvem se nezobrazí. |
| Stabilní klíč série | `series` | Malá ASCII písmena bez diakritiky, pomlčky, např. `zimni-venec`, `kaligrafie`. Stejný napříč ročníky. |
| Začátek a konec | `date`, `end` | ISO s offsetem `+01:00` (zima) / `+02:00` (letní čas), Europe/Prague. `end` musí být po `date`. |
| Lidský termín | `dateLabel` | Začíná správným českým dnem v týdnu + datum, např. `Čtvrtek 25. 2. 2027`. |
| Čas + časový fond | `timeLabel` | Vždy čas **a** počet hodin, např. `17:00–20:00 (3 hodiny)`; vícedenní `9:00–17:00 · 2 dny (celkem 16 hodin)`. |
| Délka slovně | `duration` | Obsahuje hodiny, např. `3 hodiny`, `8 hodin (1 den) / 16 hodin (2 dny)`. |
| Cena | `price`, `priceFrom`, `priceLabel` | Fixní cena číslem (`price: 1500`). Varianty/„od“ řeš `priceFrom: true` nebo `priceLabel` (např. „2 300 Kč / 1 den · 3 500 Kč / 2 dny“). Když plakát cenu neuvádí, nevymýšlet – vynechat nebo `priceLabel: "Cena na webu lektorky"`, pokud na web odkazuje. |
| Kategorie | `category` | Jedna z `tvoreni`, `krasa`, `kuchyne`. |
| Lektorka | `lecturer`, `lecturerNote` | Jméno + případná značka/web. |
| Rezervace e-mailem | `bookingEmail` | Validní e-mail. Adresa musí být vidět v hero i v rezervačním boxu. |
| Rezervace odkazem | `bookingUrl`, `bookingLabel` | Validní URL (Reservanto, web lektorky…). Když je `bookingUrl`, primární CTA je odkaz; e-mail (pokud je) je alternativa. |
| Uzávěrka | `bookingDeadline` | Jen když plakát říká „Rezervujte do…“: konec dne `T23:59:59` s offsetem, vždy před `date`. Text „do …“ z `bookingNote` vynechat – zobrazuje se automaticky. |
| Poznámka k rezervaci | `bookingNote` | Kapacita, podmínky, odkaz na web – jen věci, které nejsou v jiných polích. |
| Kapacita / věk | `capacity`, `age` | Přesně podle plakátu nebo pokynů. |
| Co se naučíte / v ceně / s sebou / dobré vědět | `learnTitle`, `learn[]`, `includes[]`, `bring[]`, `notes[]` | Pouze fakta z letáku; nic nedomýšlet. |
| Plakát | `poster`, `posterAlt` | `/images/kurzy/{slug}.webp`, popisný alt. |
| OG obrázek | `ogImage` | `/images/og/{slug}.jpg`. |
| SEO | `seoTitle`, `seoDescription`, `keywords[]`, `excerpt` | `seoTitle` cca 25–72 znaků, `seoDescription` cca 70–180 znaků, výstižný `excerpt`. |
| Pořadí při stejném datu | `sortOrder` | Volitelné, pro stabilní řazení. |

## 2. Slug, URL a kontrola duplicit a kolizí

**Před založením souboru vždy zkontrolovat existující data** – projít `src/content/events/*.md`, `public/images/kurzy/`, `public/images/og/` a `astro.config.mjs`:

- **Stejný slug / soubor už existuje** (`src/content/events/{slug}.md`): nikdy nepřepisovat bez výslovného pokynu; jde-li o stejný termín, pravděpodobně už je zveřejněný → ověřit, zda jde o duplicitní leták, nebo o změnu.
- **Stejný kurz (`series`) + stejný začátek (datum a čas) už existuje:** pravděpodobně duplicita – zkontrolovat, zda nejde o stejný leták jiné kvality; případně se zeptat, zda chce uživatele nahradit/aktualizovat původní termín.
- **Stejný název / `headline` / lektorka + stejné datum:** ověřit, zda nejde o omylem vložený druhý leták ke stejnému kurzu; případně zkontrolovat, zda nejde o dva různé termíny v jeden den (pak musí být různý čas a slug).
- **Stejný den, více kurzů:** povolené, ale musí mít různý `series` (nebo různý čas u stejné série); ověřit, že nejde o překlep v čase/datu.
- **Stejný kurz, jiný termín:** stejný `series`, nový slug; starý `.md` nechat v archivu.
- **Existující obrázky** `public/images/kurzy/{slug}.webp` nebo `public/images/og/{slug}.jpg`: nikdy nepřepsat existující soubor jiného kurzu; při kolizi názvů vyřešit slug (musí odpovídat `series-date-time`).
- **Kolize URL / redirectu:** ověřit, že nový slug nekoliduje s existující stránkou ani s klíčem v `redirects` v `astro.config.mjs`.
- **Datum a čas:** zkontrolovat, zda stejný kurz už neexistuje s jiným datem/časem (možná jen měníte existující termín – viz níže).

**Výsledek kontroly:** nový kurz / nový termín stávajícího kurzu / změna existujícího termínu / duplicita. Podle toho zvolit další postup – nikdy nevytvořit druhý duplicitní záznam bez upozornění uživatele.

### 2b. Když se mění termín nebo některý údaj u existujícího kurzu

Když leták upravuje již zveřejněný kurz (nebo údaje na letáku nesedí s tím, co je v datech):

- **Změna data/času:** zvolit nový slug `{series}-{YYYY-MM-DD}-{HHmm}`, přejmenovat `.md` i oba obrázky (`public/images/kurzy/{slug}.webp`, `public/images/og/{slug}.jpg`), upravit `date`, `end`, `dateLabel`, `timeLabel`, `duration`; zkontrolovat `bookingDeadline` (musí být před novým `date`), texty v Markdownu zmiňující datum/čas a případně `notes`. Do `astro.config.mjs` přidat redirect staré URL → nové URL.
- **Změna ceny:** upravit `price` / `priceFrom` / `priceLabel`; zkontrolovat texty v Markdownu a `seoDescription`, zda cenu nezmiňují.
- **Změna oficiálního názvu / lektorky / booking kanálu:** upravit `title` (oficiální z plakátu), `headline`, `lecturer`, `lecturerNote`, `bookingEmail`, `bookingUrl`, `bookingLabel`, `bookingNote`, `seoTitle`, `seoDescription`, `keywords`; zkontrolovat předvyplněný `mailto:` (oficiální název, termín, čas, místo) a viditelnost e-mailu v hero i rezervačním boxu.
- **Změna série / tématu:** zkontrolovat `series` a přiřazení v `src/content/topics/*.md` (`series[]`), případně `related[]`.
- **Nesedí údaj na letáku s existujícím záznamem** (např. jiný čas, cena, lektorka, datum): nehádat a tiše nepřepisovat – vypsat rozpor a zeptat se uživatele, která hodnota je správná.
- Po každé změně spustit `npm run validate` + `npm run build` a zkontrolovat, že staré URL (pokud se měnil slug) vrací redirect a nová URL funguje.

### 2c. Chybějící údaje na letáku – kdy a na co se zeptat

Když některý údaj na letáku chybí, je nečitelný nebo nejednoznačný, **nevymýšlet ho** – nejdřív se zeptat uživatele (klidně v jednom přehledném seznamu). Typicky se doplňuje:

- přesný **čas konce / délka** (pokud je na letáku jen začátek),
- **cena** (částka, případně „od“, varianty, co je v ceně) – nebo potvrzení, že cena bude na webu lektorky,
- **způsob rezervace** – e-mail lektorky, odkaz (Reservanto / web lektorky), případně obojí,
- **uzávěrka rezervací**, pokud plakát říká „Rezervujte do…“ (přesné datum/čas),
- **oficiální název** (pokud je nečitelný nebo si nejste jistí, co je název a co podnadpis),
- **lektorka** a její značka/web,
- **kapacita / věkové doporučení**,
- **kategorie** kurzu (`tvoreni` / `krasa` / `kuchyne`), pokud není jasná,
- co je **v ceně / s sebou / dobré vědět**,
- zda jde o **nový termín**, **změnu existujícího termínu**, nebo **duplicitu**,
- pokud je plakát nečitelný / malý / oříznutý: požádat o **celý plakát v lepším rozlišení** (ideálně originál).

Agent může připravit návrh/koncept, ale finální data a build dokončí až po potvrzení chybějících údajů; pokud uživatel výslovně řekne „doplň to nějak rozumně“, použít jen ověřenou formulaci (např. „Cena na webu lektorky“) a v reportu uvést, co zůstává k potvrzení.

## 3. Příprava obrázků

1. **Plakát uložit celý**, bez ořezávání obsahu (žádné `object-fit: cover`, žádné oříznutí textu/ceny/kontaktu). Zachovat poměr cca 0,704 (A4).
2. Výstup **`public/images/kurzy/{slug}.webp`** – max. šířka cca 1200 px, kvalita ~86, WebP. Název přesně podle slugu.
3. Výstup **`public/images/og/{slug}.jpg`** – max. šířka cca 900 px, kvalita ~80, JPG. Název přesně podle slugu.
4. `poster` = `/images/kurzy/{slug}.webp`, `ogImage` = `/images/og/{slug}.jpg`; oba soubory musí existovat (kontroluje validátor).
5. `posterAlt` napsat česky a výstižně (název, datum, čas, lektorka, místo), protože se používá i jako `og:image:alt`.
6. **Dva termíny stejného kurzu v jeden den** = dva samostatné soubory plakátu i OG (i když je plakát vizuálně stejný – zkopírovat pod oba slugy, nesdílet jeden soubor).

## 4. Vytvoření souboru kurzu

1. Založit `src/content/events/{slug}.md` (vzor: `src/content/events/macrame-sova-2027-01-23-0900.md` apod.) a vyplnit frontmatter podle checklistu výše.
2. Do Markdown těla napsat texty z letáku, typicky:
   - `##` úvodní odstavec (o čem kurz je),
   - `## O lektorce` (jen pokud jsou údaje na letáku / ověřené),
   - `## Co vás na kurzu čeká` + seznamy z `learn`,
   - `## Pro koho je kurz`,
   - případně `## Co je v ceně`, `## S sebou`, `## Dobré vědět`.
3. Do frontmatteru vyplnit `learnTitle`, `learn`, `includes`, `bring`, `notes`, jen pokud to odpovídá plakátu; nic nedoplňovat odhadem.
4. Zkontrolovat, že `timeLabel` obsahuje čas i hodiny, `duration` obsahuje hodiny, `dateLabel` má správný den v týdnu a `date`/`end` mají správný časový offset.
5. **Oficiální název** `title` nechat podle plakátu; hezký název dát do `headline` a případně `seoTitle`.

## 5. Témata a prolinkování

1. Zjistit, zda k novému kurzu existuje odpovídající téma v `src/content/topics/*.md` (např. `macrame`, `kaligrafie-krasopis`, `liceni-a-pece-o-plet`, `zdobeni-dortu`, `venc-a-sezonni-dekorace`…).
2. Pokud ano, **doplnit `series`** kurzu do `series[]` daného tématu – tím se kurz automaticky objeví na `/temata/{slug}/` (karta aktuálního termínu, případně `learn` bullety).
3. Pokud jde o nový opakující se námět bez tématu, zvážit založení nového tématu podle `AGENTS.md` § 12.10 (unikátní obsah, `archiveKeywords`, `related[]`, FAQ, CTA, `ogImage`).
4. Zkontrolovat, že nové téma je v `related[]` provázané s 3–5 souvisejícími tématy.
5. Kurz se automaticky objeví v `/kurzy/`, na homepage v kalendáři akcí (pokud patří mezi nejbližší termíny) a případně v hero kartě „Nejbližší kurz“, pokud je nejbližší budoucí akcí.

## 6. Validace a build

Spustit:

```bash
npm run validate
npm run build
```

Musí projít:
- validátor kurzů (slug/datum/čas/časový fond/obrázky/vazby),
- `astro build` (aktuálně 200 stránek = 61 základních + 139 archivních detailů; nový kurz = +1 stránka; s novým tématem/lokalitou/archivní akcí i další stránky),
- vlastní sitemapa (`dist/sitemap.xml`, počet URL odpovídá stránkám bez 404/redirectů).

Při chybě validátoru build skončí před `astro build` – opravit data, neobcházet validátor.

## 7. Kontrola výstupů po buildu

V `dist/` zkontrolovat:
- `dist/kurzy/{slug}/index.html` – H1 = `headline`, štítek s oficiálním názvem (pokud se liší), časový fond, cena, plakát celý, `Event` JSON-LD (cena, čas, lektorka, `validThrough` při uzávěrce).
- `dist/kurzy/index.html` – karta kurzu v přehledu, filtr podle kategorie, CTA „Detail“.
- `dist/index.html` – kurz v kalendáři akcí / hero kartě, pokud je nejbližší.
- `dist/temata/{tema}/index.html` – pokud bylo téma přiřazeno, zobrazuje se kurz mezi aktuálními termíny.
- `dist/sitemap.xml` – obsahuje novou URL `/kurzy/{slug}/`.
- `og:image`, `og:image:alt`, `twitter:image:alt` a canonical míří správně.
- Pokud kurz rezervuje e-mailem: adresa je vidět v hero i v rezervačním boxu a `mailto:` obsahuje oficiální název, termín, čas a místo.
- Pokud má `bookingUrl`: CTA odkaz míří na validní URL; e-mail lektorky (pokud je) je viditelný jako alternativa.
- Při uzávěrce `bookingDeadline`: karta zobrazuje „Rezervace do …“, detail „Rezervace otevřeny do …“ a JSON-LD `offers.validThrough`.

Případně otevřít `npm run preview` a zkontrolovat desktop 1440×900 i mobil 390×844 – žádný horizontální overflow, plakát celý, žádná chyba konzoly.

## 8. Dokumentace, počty a nasazení

1. Aktualizovat počty v `AGENTS.md` a `README.md`, pokud se změnil počet kurzů nebo stránek (např. „11 kurzů“, „200 stránek / 199 URL v sitemapě“ → nové hodnoty).
2. Pokud přibylo nové pravidlo, téma nebo lokalita, doplnit i příslušnou dokumentaci (`AGENTS.md`, `README.md`).
3. Změnu nasadit: commit + push do `main` (workflow na GitHub Pages), případně ručně spustit workflow. Workflow automaticky přepočítá i `lastmod` v sitemapě a stav kurzů 3× denně.
4. Repozitář je `https://github.com/Staticke-weby/AtelierMentolka.cz.git` (branch `main`, GitHub Pages zapnuté – viz `AGENTS.md` § 10.2); změnu stačí commitnout a pushnout.

## 9. Speciální případy

- **Dva termíny stejného kurzu (i stejný den):** dva `.md` soubory, dva slugy, dva plakáty, dva OG obrázky; klidně stejný `headline` nebo rozlišit „dopolední/odpolední“ / měsícem.
- **Změna již zveřejněného kurzu (přesun data/času):** přejmenovat `.md` i oba obrázky na nový slug, změnit `date`, `end`, `dateLabel`, `timeLabel`, `duration`, zkontrolovat `bookingDeadline` a texty v Markdownu, přidat redirect staré URL v `astro.config.mjs`.
- **Obsazeno:** `soldOut: true` – štítek „Obsazeno“, booking box nabídne WhatsApp a další kurzy.
- **Zrušení kurzu:** nemá automatický stav; dohodnout s klientem (skrýt/přesunout, případně doplnit do `title`/`notes` informaci o zrušení).
- **Kurz s e-mailem lektorky:** `bookingEmail` musí být viditelný v hero i v rezervačním boxu; předvyplněný mail se generuje přes `mailtoForEvent` v `src/lib/site.ts` (obsahuje oficiální název, datum, čas, místo a pole pro jméno/telefon/poznámku).
- **Kurz s cenou na webu lektorky (bez ceny na plakátu):** `price` vynechat, `priceLabel: "Cena na webu lektorky"`; odkaz na web lektorky dát do `bookingUrl`/`bookingLabel`.

## 10. Šablona výstupu pro uživatele po zpracování letáku

Po dokončení napsat krátký report:

- **Kurz:** `title` (oficiální) / `headline`, termín `dateLabel` + `timeLabel`, cena, lektorka, kategorie.
- **Soubory:** nový `src/content/events/{slug}.md`, plakát WebP, OG JPG; případně úprava témat (`series`).
- **Ověřeno:** `npm run validate` ✔, `npm run build` ✔ (počet stránek/URL), odkazy na detail/kartu/téma.
- **Duplicity / kolize:** zkontrolováno (existující slug, stejný termín, obrázky, URL) – bez kolizí, případně popsat nalezenou duplicitu/změnu.
- **K doplnění / potvrzení:** cokoli, co na letáku chybělo nebo bylo nejednoznačné (cena, uzávěrka, booking, věk, kapacita, přesný konec).
- **Nasazení:** připomenout commit/push nebo že web je zatím jen lokálně.

## 11. Kde všude se nový kurz objeví (přehled po přidání letáku)

Po vytvoření `.md` souboru a obrázků se nový kurz po `npm run build` (nebo při dalším plánovaném buildu) objeví / změní na těchto místech:

| Místo na webu | Co se stane | Odkud se bere |
| --- | --- | --- |
| `/kurzy/{slug}/` | Nová statická stránka detailu kurzu – H1 `headline`, štítek s oficiálním `title`, meta dlaždice (termín, čas, cena, lektorka, místo), plakát, Markdown obsah, rezervační box, `Event` JSON-LD, OG/Twitter meta. | `src/content/events/{slug}.md`, `poster`, `ogImage` |
| `/kurzy/` | Karta kurzu v gridu „Nejbližší kurzy a workshopy“ (pokud je budoucí), filtr podle kategorie, počet zobrazených kurzů, `ItemList` JSON-LD. | `upcoming` = `!isPastEvent`; řazení `sortEvents` |
| `/` homepage – hero karta „Nejbližší kurz“ | Zobrazí se nový kurz, jen pokud je aktuálně nejbližší budoucí akcí (`upcoming[0]`). Jinak zůstane předchozí nejbližší. | `upcoming[0]` |
| `/` homepage – „Kalendář akcí“ | Karta kurzu mezi nejbližšími (prvních 6 budoucích akcí) + `ItemList` JSON-LD. | `upcoming.slice(0, 6)` |
| `/kurzy/temata/{kategorie}/` | Karta kurzu v dané kategorii (`tvoreni` / `krasa` / `kuchyne`), počet termínů, `ItemList`. | `category` |
| `/temata/{téma}/` | Karta aktuálního termínu a počet termínů, pokud je kurz přiřazen přes `series` v `src/content/topics/{téma}.md` (`series[]`). | `series` v tématu |
| `/kurzy/okoli/{mesto}/` | Karta kurzu ve výpisu všech budoucích kurzů + počet termínů, `ItemList`. | všechny `upcoming` |
| `/kurzy/okoli/` | Beze změny (rozcestník měst, ne kurzů). | – |
| `sitemap.xml` | Přibude nová URL detailu `/kurzy/{slug}/`; při buildu se aktualizuje `lastmod`. | `scripts/generate-sitemap.mjs` |
| `/probehlo/` | **Beze změny** – archiv je ručně vedený ze starého webu (`probehlo.md`), nové kurzy se do něj automaticky nepřidávají; každá archivní akce má vlastní detail `/kurzy/{slug}/`. | `src/content/pages/probehlo.md` |

Pozn.: pokud kurz patří k tématu, je nutné ho do tématu přidat přes `series` – samotné založení kurzu téma neaktualizuje. Stejně tak pokud je potřeba nové téma, vzniká ručně podle `AGENTS.md` § 12.10.

## 12. Když termín proběhne (`end < now`) – co se kde automaticky změní

Stav se počítá z pole `end` (Europe/Prague): `getEventStatus` vrátí `past`, `isPastEvent` je `true`. Projeví se **hned na klientovi** (`main.ts`) a natrvalo při **nejbližším buildu** (push do `main`, ruční `workflow_dispatch` nebo plánovaný cron 3× denně 03:00 / 11:00 / 21:00 UTC).

| Místo na webu | Co se stane po skončení kurzu | Kdy se to projeví |
| --- | --- | --- |
| `/kurzy/{slug}/` (detail) | Stránka **zůstává na své URL** (SEO/historie). Stav se přepne na **Proběhlo**; v hero jsou místo rezervace tlačítka **„Hlídat další termín“** (WhatsApp) + **„Další kurzy a akce“**; rezervační box se změní na `.booking-box--past` („Tento termín už proběhl“, WhatsApp, e-mail); **`Event` JSON-LD se přestane vkládat** (zůstane `BreadcrumbList`). | při nejbližším buildu |
| `/kurzy/` | Karta zmizí z gridu budoucích kurzů a přesune se do sekce **„Tyto termíny už proběhly“** jako kompaktní `EventRow` (řazeno od nejnovějšího); přepočte se počet i filtr. | okamžitě na klientovi (`main.ts` přesune kartu do `[data-past-rows]`), natrvalo při buildu |
| `/` homepage – hero „Nejbližší kurz“ | Skončená karta se **skryje**; při nejbližším buildu se místo ní ukáže další nejbližší budoucí kurz (`upcoming[0]`), případně fallback „Nové termíny“ (WhatsApp), pokud žádný budoucí není. | karta se skryje hned na klientovi; nahrazení až při buildu |
| `/` homepage – „Kalendář akcí“ | Skončená karta se odstraní z gridu; při buildu se doplní další budoucí kurz (prvních 6 `upcoming`) a aktualizuje `ItemList` JSON-LD. | odstranění hned na klientovi; doplnění při buildu |
| `/kurzy/temata/{kategorie}/` | Kurz se přesune z karet aktuálních termínů do sekce **„Již proběhlo“** (`EventRow`); aktualizuje se počet i `ItemList`. | při buildu (klientsky jen zmizí karta z aktuálních) |
| `/temata/{téma}/` | Pokud je kurz přiřazen přes `series`, přesune se z „Aktuální nabídka“ do **„Již proběhlo“** (`EventRow`); pokud žádný budoucí termín nezbyl, zobrazí se empty-state s CTA na `/kurzy/` a WhatsApp. | při buildu (klientsky zmizí karta z aktuálních) |
| `/kurzy/okoli/{mesto}/` | Karta kurzu zmizí z výpisu budoucích kurzů (lokalita nemá sekci „Již proběhlo“); při 0 budoucích kurzech se ukáže empty-state. | při buildu |
| `/kurzy/okoli/` | Beze změny. | – |
| `sitemap.xml` | Detail kurzu v sitemapě **zůstává** (stránka stále existuje); aktualizuje se `lastmod` při buildu. | při buildu |
| `/probehlo/` (archiv) | **Nemění se automaticky** – je to ruční archiv starého webu (`probehlo.md`). Pokud chce klient proběhlý kurz přidat i sem, musí se ručně doplnit obrázek do `public/images/probehlo/{rok}/` a záznam do `probehlo.md` včetně `slug` (`{YYYY-MM-DD}-{ascii}`); vlastní stránka `/kurzy/{slug}/` se pak vygeneruje sama. | ručně |

**Související přechod – uzávěrka rezervací (`bookingDeadline < now`):** karta na `/kurzy/` (i jinde) okamžitě klientsky přepne štítek na „Rezervace uzavřeny“ a CTA na „Detail“; detail přepne na `.booking-box--closed` („Uzávěrka přihlášek už proběhla“, e-mail na dotaz) a JSON-LD `offers.validThrough` se propíše při nejbližším buildu.

**Pozn.:** web je statický – pokud by neběžel build (např. vypnuté Actions), klient toho zvládne jen část (skrytí karty v hero, přesun karty na `/kurzy/`, přepnutí štítku po uzávěrce); detaily, témata, kategorie, lokality a JSON-LD se srovnají až při dalším buildu.
