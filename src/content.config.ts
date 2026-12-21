import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    /** Náš hezký optimalizovaný název pro karty, H1 a přehledy. Oficiální název z plakátu zůstává v `title`. */
    headline: z.string(),
    /** Stabilní klíč série kurzu napříč ročníky (základ slugu). Slug musí mít tvar "{series}-{YYYY-MM-DD}-{HHmm}". */
    series: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    keywords: z.array(z.string()).default([]),
    category: z.enum(['tvoreni', 'krasa', 'kuchyne']),
    excerpt: z.string(),
    date: z.coerce.date(),
    end: z.coerce.date(),
    dateLabel: z.string(),
    timeLabel: z.string().optional(),
    price: z.number().optional(),
    priceFrom: z.boolean().default(false),
    priceLabel: z.string().optional(),
    venue: z.string().default('Atelier Mentolka, Tuřany 77, Tuřany u Slaného'),
    lecturer: z.string(),
    lecturerNote: z.string().optional(),
    bookingEmail: z.string().optional(),
    bookingUrl: z.string().url().optional(),
    bookingLabel: z.string().optional(),
    /** Konec rezervací (ISO s časem a offsetem, typicky 23:59:59 v den uzávěrky z plakátu). Po tomto čase se rezervace automaticky uzavřou. */
    bookingDeadline: z.coerce.date().optional(),
    bookingNote: z.string().optional(),
    capacity: z.string().optional(),
    age: z.string().optional(),
    duration: z.string().optional(),
    learnTitle: z.string().default('Co vás na kurzu čeká'),
    learn: z.array(z.string()).default([]),
    includes: z.array(z.string()).default([]),
    bring: z.array(z.string()).default([]),
    notes: z.array(z.string()).default([]),
    poster: z.string(),
    posterAlt: z.string(),
    ogImage: z.string().optional(),
    featured: z.boolean().default(false),
    soldOut: z.boolean().default(false),
    sortOrder: z.number().default(0),
  }),
});

const categories = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/categories' }),
  schema: z.object({
    name: z.string(),
    title: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    keywords: z.array(z.string()).default([]),
    perex: z.string(),
    color: z.string().default('mint'),
    icon: z.string().default('sparkles'),
    order: z.number().default(0),
  }),
});

const paintings = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paintings' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    price: z.number(),
    dimensions: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    available: z.boolean().default(true),
    order: z.number().default(0),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    updated: z.coerce.date().optional(),
    data: z.any().optional(),
  }),
});

const topics = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/topics' }),
  schema: z.object({
    /** H1 stránky – může obsahovat token `{year}` (automaticky se doplní aktuální rok). */
    title: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    eyebrow: z.string(),
    lead: z.string(),
    keywords: z.array(z.string()).default([]),
    /** `series` kurzů, které na stránce tvoří aktuální nabídku i přehled proběhlých termínů. */
    series: z.array(z.string()).default([]),
    /** Klíčová slova pro párování akcí v archivu (`probehlo.md`) – bez diakritiky se porovnávají normalizovaně. */
    archiveKeywords: z.array(z.string()).default([]),
    /** Slugy souvisejících témat pro blok „Mohlo by se vám líbit“ (vzájemně prolinkovaná témata). */
    related: z.array(z.string()).default([]),
    color: z.enum(['mint', 'rose', 'honey']).default('mint'),
    icon: z.string().default('sparkles'),
    order: z.number().default(0),
    ogImage: z.string().optional(),
    ogImageAlt: z.string().optional(),
    faqTitle: z.string().default('Časté otázky k tématu'),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    ctaTitle: z.string().default('Chcete vědět o nových termínech'),
    ctaAccent: z.string().default('jako první?'),
    ctaText: z
      .string()
      .default(
        'Nové termíny kurzů a workshopů vypisujeme průběžně a malé skupiny se plní rychle. Ve VIP skupině na WhatsApp se o nich dozvíte jako první.',
      ),
  }),
});

const locations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/locations' }),
  schema: z.object({
    /** H1 stránky – může obsahovat token `{year}` (doplní se aktuální pražský rok). */
    title: z.string(),
    seoTitle: z.string(),
    seoDescription: z.string(),
    eyebrow: z.string(),
    lead: z.string(),
    /** Město, pro které je landing stránka cílená (např. Kladno). */
    city: z.string(),
    region: z.string(),
    /** Přibližná vzdálenost a doba jízdy autem z města do Atelieru (Tuřany 77). */
    distanceKm: z.number(),
    driveMinutes: z.number(),
    /** Hlavní trasa – silnice/dálnice, např. "po silnici 16 a dálnici D7". */
    route: z.string(),
    /** Menší obce v okolí města, které stránka také zmíní. */
    nearby: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    color: z.enum(['mint', 'rose', 'honey']).default('mint'),
    icon: z.string().default('map-pin'),
    order: z.number().default(0),
    ogImage: z.string().optional(),
    ogImageAlt: z.string().optional(),
    note: z.string().optional(),
    faqTitle: z.string().default('Časté otázky k dojezdu a kurzům'),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    ctaTitle: z.string().default('Chcete vědět o nových termínech kurzů?'),
    ctaAccent: z.string().default('Buďte ve skupině.'),
    ctaText: z
      .string()
      .default(
        'Nové termíny kurzů a workshopů vypisujeme průběžně a kapacity jsou malé. Ve VIP skupině na WhatsApp se o nich dozvíte jako první.',
      ),
  }),
});

export const collections = { events, categories, paintings, pages, topics, locations };
