import { getCollection, type CollectionEntry } from 'astro:content';
import { getNow, isPastEvent, normalizeText, sortEvents, type EventEntry } from './site';

export type CategoryEntry = CollectionEntry<'categories'>;
export type TopicEntry = CollectionEntry<'topics'>;
export type LocationEntry = CollectionEntry<'locations'>;
export type PageEntry = CollectionEntry<'pages'>;
export type PaintingEntry = CollectionEntry<'paintings'>;

export interface ArchiveEvent {
  title: string;
  slug: string;
  date: string;
  tag: string;
  image: string;
  alt: string;
}

export interface ArchiveEventEntry extends ArchiveEvent {
  year: string;
  topics: TopicEntry[];
}

export interface ArchiveYear {
  year: string;
  events: ArchiveEvent[];
}

export interface ArchiveUniqueEvent {
  title: string;
  slug: string;
  date: string;
  tag: string;
  year: string;
}

export interface TopicArchiveMatch {
  count: number;
  unique: ArchiveUniqueEvent[];
}

export interface TopicBundle {
  matched: EventEntry[];
  upcoming: EventEntry[];
  past: EventEntry[];
  learn: string[];
  categories: CategoryEntry[];
}

export interface SiteContent {
  events: EventEntry[];
  upcomingEvents: EventEntry[];
  pastEvents: EventEntry[];
  eventsById: Map<string, EventEntry>;
  categories: CategoryEntry[];
  categoriesById: Map<string, CategoryEntry>;
  topics: TopicEntry[];
  topicsById: Map<string, TopicEntry>;
  locations: LocationEntry[];
  locationsById: Map<string, LocationEntry>;
  pages: PageEntry[];
  pagesById: Map<string, PageEntry>;
  paintings: PaintingEntry[];
  archiveYears: ArchiveYear[];
  archiveTotal: number;
  archiveEvents: ArchiveEventEntry[];
  archiveEventsBySlug: Map<string, ArchiveEventEntry>;
  archiveTopicsByTitle: Map<string, TopicEntry[]>;
  topicArchive: Map<string, TopicArchiveMatch>;
  topicBundles: Map<string, TopicBundle>;
  topicRelated: Map<string, TopicEntry[]>;
  topicsBySeries: Map<string, TopicEntry[]>;
}

const IS_BUILD = import.meta.env.PROD;

const byOrder = <T extends { data: { order: number } }>(items: T[]): T[] =>
  [...items].sort((a, b) => a.data.order - b.data.order);

const byId = <T extends { id: string }>(items: T[]): Map<string, T> => new Map(items.map((item) => [item.id, item]));

function loadSiteContent(): Promise<SiteContent> {
  return (async () => {
    const [rawEvents, rawCategories, rawTopics, rawLocations, rawPages, rawPaintings] = await Promise.all([
      getCollection('events'),
      getCollection('categories'),
      getCollection('topics'),
      getCollection('locations'),
      getCollection('pages'),
      getCollection('paintings'),
    ]);

    const now = getNow();
    const events = sortEvents(rawEvents);
    const upcomingEvents = events.filter((e) => !isPastEvent(e, now));
    const pastEvents = sortEvents(rawEvents, 'desc').filter((e) => isPastEvent(e, now));

    const categories = byOrder(rawCategories);
    const topics = byOrder(rawTopics);
    const locations = byOrder(rawLocations);
    const pages = rawPages;
    const paintings = byOrder(rawPaintings);

    const eventsById = byId(events);
    const categoriesById = byId(categories);
    const topicsById = byId(topics);
    const locationsById = byId(locations);
    const pagesById = byId(pages);

    // 1) Archiv (probehlo.md) – roky sestupně a předpočítané párování na témata.
    const probehlo = pagesById.get('probehlo');
    const rawArchiveYears = (probehlo?.data.data?.years ?? []) as ArchiveYear[];
    const archiveYears = [...rawArchiveYears].sort((a, b) => Number(b.year) - Number(a.year));
    const archiveTotal = archiveYears.reduce((sum, y) => sum + (y.events?.length ?? 0), 0);

    const archiveTopicsByTitle = new Map<string, TopicEntry[]>();
    const archiveEvents: ArchiveEventEntry[] = [];
    const archiveEventsBySlug = new Map<string, ArchiveEventEntry>();
    const topicArchive = new Map<string, TopicArchiveMatch>();
    const topicKeywords = new Map<string, string[]>();
    const seenPerTopic = new Map<string, Set<string>>();
    for (const topic of topics) {
      topicKeywords.set(
        topic.id,
        topic.data.archiveKeywords.map((keyword) => normalizeText(keyword).trim()).filter(Boolean),
      );
      topicArchive.set(topic.id, { count: 0, unique: [] });
      seenPerTopic.set(topic.id, new Set());
    }

    for (const y of archiveYears) {
      for (const ev of y.events ?? []) {
        const normalizedTitle = normalizeText(ev.title);
        const matchedTopics: TopicEntry[] = [];
        for (const topic of topics) {
          const keywords = topicKeywords.get(topic.id) ?? [];
          if (keywords.length === 0) continue;
          if (!keywords.some((needle) => normalizedTitle.includes(needle))) continue;
          matchedTopics.push(topic);
          const match = topicArchive.get(topic.id)!;
          match.count += 1;
          const seen = seenPerTopic.get(topic.id)!;
          if (!seen.has(normalizedTitle)) {
            seen.add(normalizedTitle);
            match.unique.push({ title: ev.title, slug: ev.slug, date: ev.date, tag: ev.tag, year: y.year });
          }
        }
        if (matchedTopics.length > 0) {
          const existing = archiveTopicsByTitle.get(normalizedTitle);
          if (existing) {
            for (const topic of matchedTopics) {
              if (!existing.includes(topic)) existing.push(topic);
            }
          } else {
            archiveTopicsByTitle.set(normalizedTitle, matchedTopics);
          }
        }
        const entry: ArchiveEventEntry = { ...ev, year: y.year, topics: matchedTopics };
        archiveEvents.push(entry);
        archiveEventsBySlug.set(ev.slug, entry);
      }
    }

    // 2) Témata – kurzy podle `series`, seznam learn a kategorie, které se k tématu vážou.
    const topicBundles = new Map<string, TopicBundle>();
    for (const topic of topics) {
      const seriesSet = new Set(topic.data.series);
      const matched = sortEvents(events.filter((e) => seriesSet.has(e.data.series)));
      const upcoming = matched.filter((e) => !isPastEvent(e, now));
      const past = sortEvents(matched, 'desc').filter((e) => isPastEvent(e, now));
      const learn = [...new Set(matched.flatMap((e) => e.data.learn ?? []))].slice(0, 8);
      const matchedCategories = categories.filter((c) => matched.some((e) => e.data.category === c.id));
      topicBundles.set(topic.id, { matched, upcoming, past, learn, categories: matchedCategories });
    }

    // 3) Související témata – explicitně definovaná v `related` + automatické zpětné odkazy.
    const topicRelated = new Map<string, TopicEntry[]>();
    for (const topic of topics) {
      const explicit = topic.data.related
        .map((id) => topicsById.get(id))
        .filter((x): x is TopicEntry => Boolean(x));
      const explicitIds = new Set(explicit.map((x) => x.id));
      const backlinks = topics.filter(
        (other) => other.id !== topic.id && other.data.related.includes(topic.id) && !explicitIds.has(other.id),
      );
      topicRelated.set(topic.id, [...explicit, ...backlinks]);
    }

    // 4) Téma podle `series` kurzu (pro odkazy z detailu kurzu na témata).
    const topicsBySeries = new Map<string, TopicEntry[]>();
    for (const topic of topics) {
      for (const series of topic.data.series) {
        const list = topicsBySeries.get(series);
        if (list) list.push(topic);
        else topicsBySeries.set(series, [topic]);
      }
    }

    return {
      events,
      upcomingEvents,
      pastEvents,
      eventsById,
      categories,
      categoriesById,
      topics,
      topicsById,
      locations,
      locationsById,
      pages,
      pagesById,
      paintings,
      archiveYears,
      archiveTotal,
      archiveEvents,
      archiveEventsBySlug,
      archiveTopicsByTitle,
      topicArchive,
      topicBundles,
      topicRelated,
      topicsBySeries,
    };
  })();
}

let buildCache: Promise<SiteContent> | null = null;

/**
 * Jediný vstupní bod k obsahovým kolekcím a odvozeným datům.
 *
 * V produkčním buildu se kolekce načtou a odvodí (seřazení, mapy, párování archivu a témat,
 * související témata) jen jednou a všechny stránky sdílí stejný výsledek.
 * V dev serveru se načítají čerstvě, aby se změny v Markdownu projevily okamžitě.
 */
export function getSiteContent(): Promise<SiteContent> {
  if (!IS_BUILD) return loadSiteContent();
  if (!buildCache) buildCache = loadSiteContent();
  return buildCache;
}
