import type { CollectionEntry } from 'astro:content';

declare const __BUILD_ID__: string;

/** Identifikátor aktuálního buildu (v CI ID workflow běhu, lokálně čas startu). Nahrazuje se přes Vite `define`. */
export const BUILD_ID = typeof __BUILD_ID__ === 'string' ? __BUILD_ID__ : 'dev';

export const SITE = {
  url: 'https://www.ateliermentolka.cz',
  name: 'Atelier Mentolka',
  tagline: 'Místo, kde se tvoří nápady i vzpomínky.',
  description:
    'Kreativní kurzy, workshopy, pronájem multifunkčního prostoru a dětské oslavy v Tuřanech u Slaného.',
  email: 'atelier.mentolka@seznam.cz',
  phone: '+420 731 819 760',
  phoneHref: 'tel:+420731819760',
  phoneDisplay: '731 819 760',
  address: {
    name: 'Atelier Mentolka',
    street: 'Tuřany 77',
    city: '273 79 Tuřany u Slaného',
    full: 'Tuřany 77, 273 79 Tuřany u Slaného',
  },
  company: {
    name: 'Minty Events s.r.o.',
    address: 'Rybná 716/24, Staré Město, 110 00 Praha 1',
    ico: '17665191',
  },
  facebook: 'https://www.facebook.com/ateliermentolka/',
  whatsapp: 'https://chat.whatsapp.com/C3ctJNDYevC9UuRiNTncmr',
  reservanto: 'https://booking.reservanto.cz/Modal/?id=18857',
  map: 'https://www.google.com/maps/search/?api=1&query=Atelier+Mentolka+Tu%C5%99any+77+273+79',
  ogImage: '/images/og/default.jpg',
  ogImageAlt: 'Atelier Mentolka – multifunkční prostor v Tuřanech u Slaného',
} as const;

export const WHATSAPP_CTA_LABEL = 'Přidat se do VIP skupiny na WhatsApp';

export const MAIN_NAV = [
  { label: 'Kurzy a akce', href: '/kurzy/' },
  { label: 'Pronájem', href: '/pronajem/' },
  { label: 'Oslavy', href: '/oslavy/' },
  { label: 'Obrazy', href: '/obrazy/' },
  {
    label: 'O atelieru',
    href: '/o-nas/',
    children: [
      { label: 'O nás', href: '/o-nas/' },
      { label: 'Proběhlo', href: '/probehlo/' },
      { label: 'Napsali o nás', href: '/napsali-o-nas/' },
      { label: 'Spolupracujeme', href: '/spolupracujeme/' },
      { label: 'Kontakt', href: '/kontakt/' },
    ],
  },
] as const;

export const CATEGORY_META: Record<string, { label: string; color: string; slug: string }> = {
  tvoreni: { label: 'Tvoření a ruční práce', color: 'mint', slug: 'tvoreni' },
  krasa: { label: 'Krása, péče a vůně', color: 'rose', slug: 'krasa' },
  kuchyne: { label: 'Sladké pečení', color: 'honey', slug: 'kuchyne' },
};

export type EventEntry = CollectionEntry<'events'>;
export type EventStatus = 'upcoming' | 'today' | 'past' | 'soldout';
/** Stav pro štítky na kartách/detailu – navíc 'closed' = termín ještě neproběhl, ale skončila uzávěrka rezervací. */
export type EventBadgeState = EventStatus | 'closed';

// V produkčním buildu je „teď“ fixní pro celý build (všechny stránky vidí stejný stav)
// a odvozená data akcí se počítají jednou. V dev serveru se čas i stav počítají živě.
const IS_BUILD = import.meta.env.PROD;
const BUILD_NOW = new Date();

export function getNow(): Date {
  return IS_BUILD ? BUILD_NOW : new Date();
}

// Formátovače jsou relativně drahé na vytvoření – sdílíme je pro celý build.
const CZK_FMT = new Intl.NumberFormat('cs-CZ');
const PRAGUE_DATE_KEY_FMT = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Prague',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});
const PRAGUE_YEAR_FMT = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Prague',
  year: 'numeric',
});
const SHORT_DATE_FMT = new Intl.DateTimeFormat('cs-CZ', {
  timeZone: 'Europe/Prague',
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
});
const SHORT_DATE_TIME_FMT = new Intl.DateTimeFormat('cs-CZ', {
  timeZone: 'Europe/Prague',
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});
const LONG_DATE_FMT = new Intl.DateTimeFormat('cs-CZ', {
  timeZone: 'Europe/Prague',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
const LONG_DATE_TIME_FMT = new Intl.DateTimeFormat('cs-CZ', {
  timeZone: 'Europe/Prague',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});
const DEADLINE_TIME_FMT = new Intl.DateTimeFormat('cs-CZ', {
  timeZone: 'Europe/Prague',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
const DAY_FMT = new Intl.DateTimeFormat('cs-CZ', { timeZone: 'Europe/Prague', day: 'numeric' });
const MONTH_SHORT_FMT = new Intl.DateTimeFormat('cs-CZ', { timeZone: 'Europe/Prague', month: 'short' });
const YEAR_FMT = new Intl.DateTimeFormat('cs-CZ', { timeZone: 'Europe/Prague', year: 'numeric' });

export function formatPrice(value: number): string {
  return CZK_FMT.format(value) + ' Kč';
}

/** Czech date key (YYYY-MM-DD) in Europe/Prague timezone. */
export function pragueDateKey(date: Date): string {
  return PRAGUE_DATE_KEY_FMT.format(date);
}

/**
 * Aktuální rok v Europe/Prague – pro ročníkové landing stránky (`/temata/…`),
 * H1, title a meta popisky. Po Novém roce se aktualizuje při nejbližším buildu
 * (workflow běží 3× denně) a klientsky v `main.ts` jako pojistka bez rebuildu.
 */
export function getPragueYear(now: Date = getNow()): number {
  return Number(PRAGUE_YEAR_FMT.format(now));
}

/** Nahradí token `{year}` aktuálním pražským rokem (pro title, description, texty). */
export function resolveYearTokens(text: string, year: number = getPragueYear()): string {
  return text.replace(/\{year\}/g, String(year));
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Připraví HTML pro nadpis/lead s ročníkem: `{year}` se nahradí
 * `<span data-year>YYYY</span>`, který `main.ts` po Novém roce přepíše i bez nového buildu.
 * Obyčejný text se escapuje.
 */
export function renderYearHtml(template: string, year: number = getPragueYear()): string {
  return template
    .split('{year}')
    .map((part) => escapeHtmlText(part))
    .join(`<span data-year>${year}</span>`);
}

/**
 * Pro důvěryhodné HTML (např. odpovědi FAQ s odkazy): `{year}` nahradí živým rokem
 * ve `<span data-year>`, ostatní HTML ponechá beze změny.
 */
export function resolveYearTokensHtml(html: string, year: number = getPragueYear()): string {
  return html.replace(/\{year\}/g, `<span data-year>${year}</span>`);
}

/** Textová odpověď FAQ bez HTML – pro JSON-LD `FAQPage`. */
export function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * FAQ s ročníkem pro stránky témat a lokalit: `display` pro zobrazení (odkazy + `<span data-year>`),
 * `plain` bez HTML pro JSON-LD `FAQPage`. Počítá se jednou na stránce.
 */
export function resolveFaq(
  faq: { q: string; a: string }[],
  year: number = getPragueYear(),
): { display: { q: string; a: string }[]; plain: { q: string; a: string }[] } {
  return {
    display: faq.map((item) => ({
      q: resolveYearTokens(item.q, year),
      a: resolveYearTokensHtml(item.a, year),
    })),
    plain: faq.map((item) => ({
      q: resolveYearTokens(item.q, year),
      a: plainText(resolveYearTokens(item.a, year)),
    })),
  };
}

/** Normalizace pro párování témat a archivu (bez diakritiky, malá písmena). */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function shortPragueDate(date: Date, withTime = false): string {
  return (withTime ? SHORT_DATE_TIME_FMT : SHORT_DATE_FMT).format(date).replace(/\s+/g, ' ');
}

export function longPragueDate(date: Date, withTime = false): string {
  return (withTime ? LONG_DATE_TIME_FMT : LONG_DATE_FMT).format(date);
}

export interface EventDerived {
  status: EventStatus;
  badgeState: EventBadgeState;
  isPast: boolean;
  bookingClosed: boolean;
  isBookable: boolean;
  headline: string;
  href: string;
  priceText: string;
  priceShort: string | null;
  deadlineLabel: string;
  dateParts: { day: string; month: string; year: string };
}

function computeEventStatus(event: EventEntry, now: Date): EventStatus {
  if (event.data.soldOut) return 'soldout';
  const end = event.data.end ?? event.data.date;
  if (end.getTime() < now.getTime()) return 'past';
  if (pragueDateKey(event.data.date) === pragueDateKey(now)) return 'today';
  return 'upcoming';
}

function computeEventDerived(event: EventEntry, now: Date): EventDerived {
  const d = event.data;
  const status = computeEventStatus(event, now);
  const bookingClosed = !!d.bookingDeadline && d.bookingDeadline.getTime() < now.getTime();
  const badgeState: EventBadgeState = status === 'upcoming' && bookingClosed ? 'closed' : status;
  const isBookable = (status === 'upcoming' || status === 'today') && !bookingClosed;
  const priceShort = eventPriceShort(event);
  const priceText = eventPriceText(event);
  return {
    status,
    badgeState,
    isPast: status === 'past',
    bookingClosed,
    isBookable,
    headline: eventHeadline(event),
    href: `/kurzy/${event.id}/`,
    priceText,
    priceShort,
    deadlineLabel: d.bookingDeadline ? formatBookingDeadline(d.bookingDeadline) : '',
    dateParts: {
      day: DAY_FMT.format(d.date),
      month: MONTH_SHORT_FMT.format(d.date).replace('.', ''),
      year: YEAR_FMT.format(d.date),
    },
  };
}

const eventDerivedCache = new WeakMap<EventEntry, EventDerived>();

/** Odvozená data akce (stav, štítek, cena, datum…) – v buildu se pro každou akci počítají jen jednou. */
export function getEventDerived(event: EventEntry, now?: Date): EventDerived {
  if (now !== undefined) return computeEventDerived(event, now);
  if (IS_BUILD) {
    const cached = eventDerivedCache.get(event);
    if (cached) return cached;
  }
  const derived = computeEventDerived(event, getNow());
  if (IS_BUILD) eventDerivedCache.set(event, derived);
  return derived;
}

export function getEventStatus(event: EventEntry, now?: Date): EventStatus {
  return now === undefined ? getEventDerived(event).status : computeEventStatus(event, now);
}

export function isPastEvent(event: EventEntry, now?: Date): boolean {
  return getEventStatus(event, now) === 'past';
}

/** Uzávěrka rezervací (bookingDeadline) už uplynula? Neřeší, zda kurz sám neproběhl – to řeší getEventStatus. */
export function isBookingClosed(event: EventEntry, now?: Date): boolean {
  if (now === undefined) return getEventDerived(event).bookingClosed;
  const deadline = event.data.bookingDeadline;
  return !!deadline && deadline.getTime() < now.getTime();
}

/** Dá se na kurz právě teď rezervovat? (termín neproběhl, není vyprodán a neuplynula uzávěrka) */
export function isEventBookable(event: EventEntry, now?: Date): boolean {
  if (now === undefined) return getEventDerived(event).isBookable;
  const status = computeEventStatus(event, now);
  return (status === 'upcoming' || status === 'today') && !isBookingClosed(event, now);
}

/** Stav pro štítek: po uzávěrce rezervací (a před začátkem kurzu) ukážeme 'closed'. Dnes má přednost před closed. */
export function getEventBadgeState(event: EventEntry, now?: Date): EventBadgeState {
  if (now === undefined) return getEventDerived(event).badgeState;
  const status = computeEventStatus(event, now);
  if (status === 'upcoming' && isBookingClosed(event, now)) return 'closed';
  return status;
}

/** Lidsky čitelná uzávěrka rezervací – u konce dne (23:59) jen datum, u přesného času i čas. */
export function formatBookingDeadline(date: Date): string {
  const time = DEADLINE_TIME_FMT.format(date);
  const dateOnly = shortPragueDate(date);
  return time === '23:59' ? dateOnly : `${dateOnly} v ${time}`;
}

export function sortEvents(events: EventEntry[], order: 'asc' | 'desc' = 'asc'): EventEntry[] {
  return [...events].sort((a, b) => {
    const diff = a.data.date.getTime() - b.data.date.getTime();
    if (diff !== 0) return order === 'asc' ? diff : -diff;
    return a.data.sortOrder - b.data.sortOrder;
  });
}

/** Hezký optimalizovaný název pro web (karty, H1, přehledy). Oficiální název z plakátu je v `event.data.title`. */
export function eventHeadline(event: EventEntry): string {
  return event.data.headline ?? event.data.title;
}

export function eventPriceText(event: EventEntry): string {
  const d = event.data;
  if (d.priceLabel) return d.priceLabel;
  if (typeof d.price === 'number') return (d.priceFrom ? 'od ' : '') + formatPrice(d.price);
  return 'Cena na dotaz';
}

export function eventPriceShort(event: EventEntry): string | null {
  const d = event.data;
  if (typeof d.price !== 'number') return null;
  return (d.priceFrom ? 'od ' : '') + formatPrice(d.price);
}

export function eventBadgeLabel(status: EventBadgeState): string {
  switch (status) {
    case 'today':
      return 'Dnes';
    case 'past':
      return 'Proběhlo';
    case 'soldout':
      return 'Obsazeno';
    case 'closed':
      return 'Rezervace uzavřeny';
    default:
      // Vypsaný kurz s termínem a plakátem je rovnou k rezervaci – nepoužíváme „Připravujeme“.
      return 'Rezervace otevřena';
  }
}

export function mailtoForEvent(event: EventEntry): string {
  const d = event.data;
  if (!d.bookingEmail) return `mailto:${SITE.email}`;
  const when = [d.dateLabel, d.timeLabel].filter(Boolean).join(', ');
  // V e-mailu lektorce používám oficiální název z plakátu, aby kurz poznala podle svého názvu.
  const subject = `Rezervace kurzu v Atelieru Mentolka: ${d.title} – ${d.dateLabel}`;
  const body = [
    'Dobrý den,',
    '',
    `mám zájem o rezervaci místa na kurzu „${d.title}“ v Atelieru Mentolka.`,
    `Termín: ${when}`,
    'Místo konání: Atelier Mentolka, Tuřany 77, Tuřany u Slaného',
    '',
    'Jméno a příjmení:',
    'Telefon:',
    'Poznámka:',
    '',
    'Děkuji,',
  ].join('\r\n');
  return `mailto:${d.bookingEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** Zkrátí text na hranici slova na maximální délku (bez přidání výpustky). */
function truncateAtWord(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const slice = text.slice(0, maxLen + 1);
  const lastSpace = slice.lastIndexOf(' ');
  const base = lastSpace > 0 ? slice.slice(0, lastSpace) : text.slice(0, maxLen);
  return base.replace(/[\s,.;:–—-]+$/, '').trimEnd();
}

/** SEO titulek archivní akce (max. 68 znaků, s rokem/datem a značkou, případně zkráceným názvem). */
export function archiveSeoTitle(title: string, year: string, date?: string): string {
  const max = 68;
  const stamp = date ?? year;
  const suffix = ` (${stamp}) | Atelier Mentolka`;
  if (title.length + suffix.length <= max) return `${title}${suffix}`;
  const withBrand = ' | Atelier Mentolka';
  if (!date && title.length + withBrand.length <= max) return `${title}${withBrand}`;
  const room = max - suffix.length - 1;
  return `${truncateAtWord(title, room)}…${suffix}`;
}

/** Unikátní popisek archivní akce (70–175 znaků) – vychází z názvu, tagu a data. */
export function archiveSeoDescription(title: string, tag: string, date: string): string {
  const prefix = 'Akce „';
  const when = /^\d{4}$/.test(date) ? `v roce ${date}` : date;
  const suffix = `“ (${tag}) proběhla ${when} v Atelieru Mentolka. Plakát a aktuální kurzy najdete na webu.`;
  const max = 175;
  const room = max - prefix.length - suffix.length - 1;
  const safeTitle = title.length <= room ? title : `${truncateAtWord(title, room)}…`;
  return `${prefix}${safeTitle}${suffix}`;
}

/** Strip trailing slash etc. for canonical URLs. */
export function canonicalUrl(pathname: string, base: URL | string): string {
  const baseUrl = typeof base === 'string' ? new URL(base) : base;
  const url = new URL(pathname, baseUrl.origin);
  // keep the path as generated, normalize duplicate slashes
  url.pathname = url.pathname.replace(/\/{2,}/g, '/');
  url.search = '';
  url.hash = '';
  return url.toString();
}
