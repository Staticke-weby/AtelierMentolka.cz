#!/usr/bin/env node
/**
 * Validace kurzů před buildem.
 *
 * Hlídá jednotný formát termínů, aby se při každoročním opakování kurzů, změnách názvů
 * nebo dvou termínech v jeden den nic nepopletlo:
 *
 *   slug (název souboru) = "{series}-{YYYY-MM-DD}-{HHmm}"   (čas začátku v Europe/Prague)
 *   poster                = "/images/kurzy/{slug}.webp"
 *   ogImage               = "/images/og/{slug}.jpg"
 *
 * Dále kontroluje shodu data/času ve slugu, v `date`, `dateLabel` a `timeLabel`,
 * existenci obrázků, časový fond (hodiny), povinná pole a odkazy v archivu.
 *
 * Spouští se automaticky před `astro check` v `npm run build`.
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const ROOT = process.cwd();
const EVENTS_DIR = path.join(ROOT, 'src', 'content', 'events');
const PUBLIC_DIR = path.join(ROOT, 'public');
const CATEGORIES = new Set(['tvoreni', 'krasa', 'kuchyne']);
const SLUG_RE = /^([a-z0-9]+(?:-[a-z0-9]+)*)-(\d{4})-(\d{2})-(\d{2})-(\d{2})(\d{2})$/;

const errors = [];
const warnings = [];

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!m) continue;
    const key = m[1];
    let value = m[2].trim();
    if (value === '') {
      data[key] = '';
      continue;
    }
    if (value.startsWith('"')) {
      try {
        data[key] = JSON.parse(value);
      } catch {
        data[key] = value.replace(/^"|"$/g, '');
      }
    } else if (value.startsWith("'") && value.endsWith("'")) {
      data[key] = value.slice(1, -1).replace(/''/g, "'");
    } else {
      data[key] = value;
    }
  }
  return data;
}

const praguePartsFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Prague',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
const weekdayFmt = new Intl.DateTimeFormat('cs-CZ', { timeZone: 'Europe/Prague', weekday: 'long' });

function pragueParts(date) {
  return Object.fromEntries(
    praguePartsFmt
      .formatToParts(date)
      .filter((p) => p.type !== 'literal')
      .map((p) => [p.type, p.value]),
  );
}

function fileOk(publicPath, minBytes = 1500) {
  if (!publicPath || !publicPath.startsWith('/')) return false;
  const abs = path.join(PUBLIC_DIR, publicPath.replace(/^\//, ''));
  if (!fs.existsSync(abs)) return false;
  return fs.statSync(abs).size >= minBytes;
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

// ---------------------------------------------------------------------------
// 1) Kurzy
// ---------------------------------------------------------------------------
const files = fs.existsSync(EVENTS_DIR)
  ? fs.readdirSync(EVENTS_DIR).filter((f) => f.endsWith('.md')).sort()
  : [];

if (files.length === 0) {
  errors.push('Ve složce src/content/events nejsou žádné .md soubory.');
}

const usedPosters = new Set();
const usedOgs = new Set();

for (const file of files) {
  const slug = file.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(EVENTS_DIR, file), 'utf8');
  const fm = parseFrontmatter(raw);
  if (!fm) {
    errors.push(`${file}: chybí validní YAML frontmatter (--- … ---).`);
    continue;
  }
  const where = `Kurz ${file}`;

  // Povinná pole
  for (const key of [
    'title',
    'headline',
    'series',
    'seoTitle',
    'seoDescription',
    'category',
    'excerpt',
    'date',
    'end',
    'dateLabel',
    'timeLabel',
    'duration',
    'lecturer',
    'poster',
    'posterAlt',
    'ogImage',
  ]) {
    if (!fm[key]) errors.push(`${where}: chybí povinné pole "${key}".`);
  }
  if (fm.category && !CATEGORIES.has(fm.category)) {
    errors.push(`${where}: neznámá category "${fm.category}" (povoleno: tvoreni, krasa, kuchyne).`);
  }

  // Datum a čas
  const date = new Date(fm.date ?? '');
  const end = new Date(fm.end ?? '');
  if (Number.isNaN(date.getTime())) {
    errors.push(`${where}: "date" není validní datum (${fm.date}).`);
  } else {
    const p = pragueParts(date);

    // Slug = series + datum + čas začátku
    const sm = slug.match(SLUG_RE);
    if (!sm) {
      errors.push(
        `${where}: slug "${slug}" nemá tvar "{series}-{YYYY-MM-DD}-{HHmm}" (např. zimni-venec-2026-12-19-1300).`,
      );
    } else {
      const [, base, y, mo, d, hh, mi] = sm;
      if (fm.series && fm.series !== base) {
        errors.push(`${where}: series "${fm.series}" neodpovídá základu slugu "${base}".`);
      }
      if (`${y}-${mo}-${d}` !== `${p.year}-${p.month}-${p.day}`) {
        errors.push(
          `${where}: datum ve slugu (${y}-${mo}-${d}) nesouhlasí s polem date (${p.year}-${p.month}-${p.day} v Europe/Prague).`,
        );
      }
      if (Number(hh) !== Number(p.hour) || Number(mi) !== Number(p.minute)) {
        errors.push(
          `${where}: čas začátku ve slugu (${hh}:${mi}) nesouhlasí s polem date (${p.hour}:${p.minute} v Europe/Prague).`,
        );
      }
    }

    // dateLabel – musí začínat správným českým dnem v týdnu a obsahovat den + měsíc + rok
    const label = fm.dateLabel ?? '';
    const weekday = weekdayFmt.format(date).toLocaleLowerCase('cs-CZ');
    if (label && !label.toLocaleLowerCase('cs-CZ').startsWith(weekday)) {
      errors.push(`${where}: dateLabel "${label}" nezačíná správným dnem v týdnu (${weekday}) pro datum ${p.day}. ${p.month}. ${p.year}.`);
    }
    if (label) {
      const hasDay = label.includes(`${Number(p.day)}.`);
      const hasMonthYear = label.includes(`${Number(p.month)}. ${p.year}`);
      if (!hasDay || !hasMonthYear) {
        errors.push(`${where}: dateLabel "${label}" neobsahuje správný den/měsíc/rok (${Number(p.day)}. ${Number(p.month)}. ${p.year}).`);
      }
    }

    // timeLabel – musí obsahovat čas začátku shodný s date a časový fond (hodiny)
    const tl = fm.timeLabel ?? '';
    const tm = tl.match(/(?:od\s+)?(\d{1,2})[:.](\d{2})/);
    if (tl && !tm) {
      errors.push(`${where}: timeLabel "${tl}" neobsahuje čas začátku (např. 13:00–16:00 (3 hodiny)).`);
    } else if (tm && (Number(tm[1]) !== Number(p.hour) || Number(tm[2]) !== Number(p.minute))) {
      errors.push(
        `${where}: timeLabel "${tl}" začíná časem ${tm[1]}:${tm[2]}, ale date je ${p.hour}:${p.minute} v Europe/Prague.`,
      );
    }
    if (tl && !/hodin|hodiny|hod\./i.test(tl)) {
      errors.push(`${where}: timeLabel "${tl}" neobsahuje časový fond (počet hodin, např. "(3 hodiny)").`);
    }
    if (fm.duration && !/hodin|hodiny|hod\./i.test(fm.duration)) {
      errors.push(`${where}: duration "${fm.duration}" neobsahuje počet hodin (např. "3 hodiny").`);
    }
  }
  if (fm.end) {
    if (Number.isNaN(end.getTime())) errors.push(`${where}: "end" není validní datum (${fm.end}).`);
    else if (!Number.isNaN(date.getTime()) && end.getTime() <= date.getTime()) {
      errors.push(`${where}: "end" musí být později než "date".`);
    }
  }

  // Obrázky – název musí přesně odpovídat slugu
  const expectedPoster = `/images/kurzy/${slug}.webp`;
  const expectedOg = `/images/og/${slug}.jpg`;
  if (fm.poster) {
    if (fm.poster !== expectedPoster) {
      errors.push(`${where}: poster musí být "${expectedPoster}" (je "${fm.poster}").`);
    }
    if (!fileOk(fm.poster)) errors.push(`${where}: soubor plakátu public${fm.poster} neexistuje nebo je prázdný.`);
    usedPosters.add(path.basename(fm.poster));
  }
  if (fm.ogImage) {
    if (fm.ogImage !== expectedOg) {
      errors.push(`${where}: ogImage musí být "${expectedOg}" (je "${fm.ogImage}").`);
    }
    if (!fileOk(fm.ogImage)) errors.push(`${where}: soubor OG obrázku public${fm.ogImage} neexistuje nebo je prázdný.`);
    usedOgs.add(path.basename(fm.ogImage));
  }

  // Rezervace
  if (!fm.bookingEmail && !fm.bookingUrl) {
    errors.push(`${where}: chybí bookingEmail nebo bookingUrl – kurz musí mít způsob rezervace.`);
  }
  if (fm.bookingEmail && !isEmail(fm.bookingEmail)) {
    errors.push(`${where}: bookingEmail "${fm.bookingEmail}" není validní e-mail.`);
  }
  if (fm.bookingUrl && !isHttpUrl(fm.bookingUrl)) {
    errors.push(`${where}: bookingUrl "${fm.bookingUrl}" není validní http(s) URL.`);
  }

  // Uzávěrka rezervací (nepovinné pole) – pokud je uvedená, musí být před začátkem kurzu.
  if (fm.bookingDeadline) {
    const raw = String(fm.bookingDeadline);
    const isoRe = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
    if (!isoRe.test(raw)) {
      errors.push(
        `${where}: bookingDeadline "${raw}" musí být ISO datum s časem a časovým posunem (např. "2027-01-10T23:59:59+01:00").`,
      );
    } else {
      const deadlineDate = new Date(raw);
      if (Number.isNaN(deadlineDate.getTime())) {
        errors.push(`${where}: bookingDeadline "${raw}" není validní datum.`);
      } else {
        if (!Number.isNaN(date.getTime()) && deadlineDate.getTime() >= date.getTime()) {
          errors.push(`${where}: bookingDeadline musí být před začátkem kurzu (date).`);
        }
        const dp = pragueParts(deadlineDate);
        if (dp.hour === '00' && dp.minute === '00') {
          warnings.push(
            `${where}: bookingDeadline je přesně 00:00 Praha – pokud plakát říká "do ${Number(dp.day)}. ${Number(dp.month)}. ${dp.year}", použij konec dne (T23:59:59 s offsetem).`,
          );
        }
      }
    }
  }

  // Délky SEO (jen varování, neblokuje build)
  if (fm.seoTitle && (fm.seoTitle.length < 25 || fm.seoTitle.length > 72)) {
    warnings.push(`${where}: seoTitle má ${fm.seoTitle.length} znaků (doporučeno 25–72).`);
  }
  if (fm.seoDescription && (fm.seoDescription.length < 70 || fm.seoDescription.length > 180)) {
    warnings.push(`${where}: seoDescription má ${fm.seoDescription.length} znaků (doporučeno 70–180).`);
  }
}

// Nepoužité obrázky v adresářích kurzů/OG (typicky zapomenutý starý název po přejmenování)
for (const [dir, expectedExt, used, label] of [
  ['kurzy', '.webp', usedPosters, 'plakát'],
  ['og', '.jpg', usedOgs, 'OG obrázek'],
]) {
  const absDir = path.join(PUBLIC_DIR, 'images', dir);
  if (!fs.existsSync(absDir)) continue;
  for (const f of fs.readdirSync(absDir)) {
    if (dir === 'og' && f === 'default.jpg') continue; // výchozí OG obrázek webu
    if (f.endsWith(expectedExt) && !used.has(f)) {
      warnings.push(`Nepoužitý ${label}: public/images/${dir}/${f} (neodpovídá žádnému slugu kurzu).`);
    }
  }
}

// ---------------------------------------------------------------------------
// 2) Archiv (probehlo.md) – slugy, datum, obrázky
// ---------------------------------------------------------------------------
const archiveMd = path.join(ROOT, 'src', 'content', 'pages', 'probehlo.md');
const ARCHIVE_SLUG_RE = /^(?:\d{4}-\d{2}-\d{2}|\d{4})-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const archiveEvents = [];
const archiveSlugs = new Set(files.map((f) => f.replace(/\.md$/, '')));

function yamlScalar(value) {
  const v = value.trim();
  if (v.startsWith("'") && v.endsWith("'")) return v.slice(1, -1).replace(/''/g, "'");
  if (v.startsWith('"') && v.endsWith('"')) {
    try {
      return JSON.parse(v);
    } catch {
      return v.slice(1, -1);
    }
  }
  return v;
}

if (fs.existsSync(archiveMd)) {
  const raw = fs.readFileSync(archiveMd, 'utf8');
  const refs = [...new Set(raw.match(/\/images\/probehlo\/[A-Za-z0-9_./-]+\.webp/g) ?? [])];
  for (const ref of refs) {
    if (!fileOk(ref, 1000)) errors.push(`Archiv: obrázek public${ref} neexistuje nebo je prázdný.`);
  }

  const lines = raw.split(/\r?\n/);
  let currentYear = '';
  let current = null;
  const flush = () => {
    if (current) {
      archiveEvents.push(current);
      current = null;
    }
  };
  for (const line of lines) {
    const yearMatch = line.match(/^\s*-\s+year:\s*(.+)$/);
    if (yearMatch) {
      flush();
      currentYear = yamlScalar(yearMatch[1]);
      continue;
    }
    const titleMatch = line.match(/^\s*-\s+title:\s*(.+)$/);
    if (titleMatch) {
      flush();
      current = { title: yamlScalar(titleMatch[1]), year: currentYear };
      continue;
    }
    if (!current) continue;
    const fieldMatch = line.match(/^\s+(slug|date|tag|image|alt):\s*(.+)$/);
    if (fieldMatch) {
      current[fieldMatch[1]] = yamlScalar(fieldMatch[2]);
    }
  }
  flush();

  for (const ev of archiveEvents) {
    const where = `Archiv „${ev.title || '(bez názvu)'}“`;
    for (const key of ['title', 'slug', 'date', 'tag', 'image', 'alt']) {
      if (!ev[key]) errors.push(`${where}: chybí povinné pole "${key}".`);
    }
    if (ev.slug) {
      if (!ARCHIVE_SLUG_RE.test(ev.slug)) {
        errors.push(`${where}: slug "${ev.slug}" musí mít tvar "{YYYY-MM-DD}-{nazev}" nebo "{YYYY}-{nazev}" malými ASCII písmeny/čísly s pomlčkami.`);
      } else if (archiveSlugs.has(ev.slug)) {
        errors.push(`${where}: slug "${ev.slug}" koliduje s jinou archivní akcí nebo kurzem.`);
      } else {
        archiveSlugs.add(ev.slug);
      }
    }
    if (ev.date) {
      const dm = ev.date.match(/^(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})$/);
      const range = ev.date.match(/^(\d{1,2})\.\s*[–-]\s*(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})$/);
      const ym = ev.date.match(/^(\d{4})$/);
      const iso = dm
        ? `${dm[3]}-${dm[2].padStart(2, '0')}-${dm[1].padStart(2, '0')}`
        : range
          ? `${range[4]}-${range[3].padStart(2, '0')}-${range[2].padStart(2, '0')}`
          : ym
            ? ym[1]
            : null;
      if (!iso) {
        errors.push(`${where}: date "${ev.date}" musí být ve tvaru "28. 11. 2026", "23.–24. 9. 2026" (nebo jen "2024").`);
      } else {
        if (ev.year && String(ev.year) !== iso.slice(0, 4)) {
          errors.push(`${where}: date "${ev.date}" nesouhlasí s rokem skupiny ${ev.year}.`);
        }
        if (ev.slug && !ev.slug.startsWith(`${iso}-`)) {
          errors.push(`${where}: slug "${ev.slug}" nezačíná datem "${iso}".`);
        }
      }
    }
  }
}

// ---------------------------------------------------------------------------
// 3) Obrazy – obrázky musí existovat
// ---------------------------------------------------------------------------
const paintingsDir = path.join(ROOT, 'src', 'content', 'paintings');
if (fs.existsSync(paintingsDir)) {
  for (const file of fs.readdirSync(paintingsDir).filter((f) => f.endsWith('.md'))) {
    const fm = parseFrontmatter(fs.readFileSync(path.join(paintingsDir, file), 'utf8'));
    if (fm?.image && !fileOk(fm.image)) {
      errors.push(`Obraz ${file}: obrázek public${fm.image} neexistuje nebo je prázdný.`);
    }
  }
}

// ---------------------------------------------------------------------------
// 3b) Napsali o nás – obrázky článků musí existovat
// ---------------------------------------------------------------------------
const pressMd = path.join(ROOT, 'src', 'content', 'pages', 'napsali-o-nas.md');
if (fs.existsSync(pressMd)) {
  const raw = fs.readFileSync(pressMd, 'utf8');
  const refs = [...new Set(raw.match(/\/images\/napsali-o-nas\/[A-Za-z0-9_./-]+\.webp/g) ?? [])];
  for (const ref of refs) {
    if (!fileOk(ref, 1000)) errors.push(`Napsali o nás: obrázek public${ref} neexistuje nebo je prázdný.`);
  }
}

// ---------------------------------------------------------------------------
// 3c) Spolupracujeme – loga partnerů musí existovat
// ---------------------------------------------------------------------------
const partnersMd = path.join(ROOT, 'src', 'content', 'pages', 'spolupracujeme.md');
if (fs.existsSync(partnersMd)) {
  const raw = fs.readFileSync(partnersMd, 'utf8');
  const refs = [...new Set(raw.match(/\/images\/spolupracujeme\/[A-Za-z0-9_./-]+\.webp/g) ?? [])];
  for (const ref of refs) {
    if (!fileOk(ref, 500)) errors.push(`Spolupracujeme: logo partnera public${ref} neexistuje nebo je prázdné.`);
  }
  const partnerCount = (raw.match(/^\s+-\s+name:/gm) ?? []).length;
  if (refs.length < partnerCount) {
    warnings.push(`Spolupracujeme: ${partnerCount} partnerů, ale jen ${refs.length} log (doporučeno logo u každého partnera).`);
  }
}

// ---------------------------------------------------------------------------
// 4) Témata (ročníkové landing stránky /temata/[slug]/)
// ---------------------------------------------------------------------------
const TOPICS_DIR = path.join(ROOT, 'src', 'content', 'topics');
const topicFiles = fs.existsSync(TOPICS_DIR)
  ? fs.readdirSync(TOPICS_DIR).filter((f) => f.endsWith('.md')).sort()
  : [];
const TOPIC_COLORS = new Set(['mint', 'rose', 'honey']);
const TOPIC_SLUGS = new Set(topicFiles.map((f) => f.replace(/\.md$/, '')));
const yearForCheck = Number(
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Prague', year: 'numeric' }).format(new Date()),
);

for (const file of topicFiles) {
  const slug = file.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(TOPICS_DIR, file), 'utf8');
  const fm = parseFrontmatter(raw);
  const where = `Téma ${file}`;
  if (!fm) {
    errors.push(`${where}: chybí validní YAML frontmatter (--- … ---).`);
    continue;
  }
  for (const key of ['title', 'seoTitle', 'seoDescription', 'eyebrow', 'lead']) {
    if (!fm[key]) errors.push(`${where}: chybí povinné pole "${key}".`);
  }
  if (fm.color && !TOPIC_COLORS.has(fm.color)) {
    errors.push(`${where}: color "${fm.color}" není platná (mint, rose, honey).`);
  }
  if (fm.ogImage && !fileOk(fm.ogImage)) {
    errors.push(`${where}: soubor OG obrázku public${fm.ogImage} neexistuje nebo je prázdný.`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    errors.push(`${where}: slug "${slug}" musí být malá ASCII písmena/čísla s pomlčkami.`);
  }
  const resolve = (value) => String(value ?? '').replace(/\{year\}/g, String(yearForCheck));
  const seoTitle = resolve(fm.seoTitle);
  const seoDescription = resolve(fm.seoDescription);
  const title = resolve(fm.title);
  if (seoTitle && (seoTitle.length < 25 || seoTitle.length > 72)) {
    warnings.push(`${where}: seoTitle má po doplnění roku ${seoTitle.length} znaků (doporučeno 25–72).`);
  }
  if (seoDescription && (seoDescription.length < 70 || seoDescription.length > 180)) {
    warnings.push(`${where}: seoDescription má ${seoDescription.length} znaků (doporučeno 70–180).`);
  }
  if (title && (title.length < 15 || title.length > 75)) {
    warnings.push(`${where}: title (H1) má po doplnění roku ${title.length} znaků (doporučeno 15–75).`);
  }
  const seriesMatch = raw.match(/^series:\s*\r?\n((?:\s+-\s+.+\r?\n?)+)/m);
  const archiveMatch = raw.match(/^archiveKeywords:\s*\r?\n((?:\s+-\s+.+\r?\n?)+)/m);
  if (!seriesMatch && !archiveMatch) {
    warnings.push(`${where}: chybí "series" i "archiveKeywords" – stránka nebude mít navázané kurzy ani archiv.`);
  }
  if (!/^faq:/m.test(raw)) {
    warnings.push(`${where}: chybí FAQ (doporučeno kvůli FAQPage a obsahu).`);
  }
  const relatedMatch = raw.match(/^related:\s*\r?\n((?:\s+-\s+.+\r?\n?)+)/m);
  if (!relatedMatch) {
    warnings.push(`${where}: chybí "related" – téma nebude mít blok „Mohlo by se vám líbit“.`);
  } else {
    const relatedSlugs = relatedMatch[1]
      .split(/\r?\n/)
      .map((l) => l.replace(/^\s+-\s+/, '').trim().replace(/^"|"$/g, ''))
      .filter(Boolean);
    for (const rel of relatedSlugs) {
      if (rel === slug) errors.push(`${where}: related nesmí odkazovat samo na sebe.`);
      else if (!TOPIC_SLUGS.has(rel)) errors.push(`${where}: related odkazuje na neexistující téma "${rel}".`);
    }
  }
}

// ---------------------------------------------------------------------------
// 5) Lokality (dojezd z okolních měst: /kurzy/okoli/[mesto]/)
// ---------------------------------------------------------------------------
const LOCATIONS_DIR = path.join(ROOT, 'src', 'content', 'locations');
const locationFiles = fs.existsSync(LOCATIONS_DIR)
  ? fs.readdirSync(LOCATIONS_DIR).filter((f) => f.endsWith('.md')).sort()
  : [];

for (const file of locationFiles) {
  const slug = file.replace(/\.md$/, '');
  const raw = fs.readFileSync(path.join(LOCATIONS_DIR, file), 'utf8');
  const fm = parseFrontmatter(raw);
  const where = `Lokalita ${file}`;
  if (!fm) {
    errors.push(`${where}: chybí validní YAML frontmatter (--- … ---).`);
    continue;
  }
  for (const key of [
    'title',
    'seoTitle',
    'seoDescription',
    'eyebrow',
    'lead',
    'city',
    'region',
    'distanceKm',
    'driveMinutes',
    'route',
  ]) {
    if (!fm[key]) errors.push(`${where}: chybí povinné pole "${key}".`);
  }
  if (fm.color && !TOPIC_COLORS.has(fm.color)) {
    errors.push(`${where}: color "${fm.color}" není platná (mint, rose, honey).`);
  }
  if (fm.ogImage && !fileOk(fm.ogImage)) {
    errors.push(`${where}: soubor OG obrázku public${fm.ogImage} neexistuje nebo je prázdný.`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    errors.push(`${where}: slug "${slug}" musí být malá ASCII písmena/čísla s pomlčkami.`);
  }
  const resolveLoc = (value) => String(value ?? '').replace(/\{year\}/g, String(yearForCheck));
  const locSeoTitle = resolveLoc(fm.seoTitle);
  const locSeoDescription = resolveLoc(fm.seoDescription);
  const locTitle = resolveLoc(fm.title);
  if (locSeoTitle && (locSeoTitle.length < 25 || locSeoTitle.length > 72)) {
    warnings.push(`${where}: seoTitle má po doplnění roku ${locSeoTitle.length} znaků (doporučeno 25–72).`);
  }
  if (locSeoDescription && (locSeoDescription.length < 70 || locSeoDescription.length > 180)) {
    warnings.push(`${where}: seoDescription má ${locSeoDescription.length} znaků (doporučeno 70–180).`);
  }
  if (locTitle && (locTitle.length < 15 || locTitle.length > 75)) {
    warnings.push(`${where}: title (H1) má po doplnění roku ${locTitle.length} znaků (doporučeno 15–75).`);
  }
  const distance = Number(fm.distanceKm);
  const minutes = Number(fm.driveMinutes);
  if (!Number.isFinite(distance) || distance <= 0 || distance > 150) {
    errors.push(`${where}: distanceKm "${fm.distanceKm}" musí být kladné číslo (km).`);
  }
  if (!Number.isFinite(minutes) || minutes <= 0 || minutes > 180) {
    errors.push(`${where}: driveMinutes "${fm.driveMinutes}" musí být kladné číslo (minuty).`);
  }
  if (!/^faq:/m.test(raw)) {
    warnings.push(`${where}: chybí FAQ (doporučeno kvůli FAQPage a obsahu).`);
  }
}

// ---------------------------------------------------------------------------
// Výstup
// ---------------------------------------------------------------------------
if (warnings.length) {
  console.log(`⚠ Varování (${warnings.length}):`);
  warnings.forEach((w) => console.log(`  - ${w}`));
}

if (errors.length) {
  console.error(`\n✖ Validace kurzů selhala (${errors.length} chyb):`);
  errors.forEach((e) => console.error(`  - ${e}`));
  console.error('\nOprav chyby ve frontmatteru / názvech souborů a spusť build znovu.');
  process.exit(1);
}

console.log(
  `✔ Validace kurzů: ${files.length} kurzů, ${archiveEvents.length} archivních akcí, ${topicFiles.length} témat a ${locationFiles.length} lokalit v pořádku (slug, datum, čas, časový fond, obrázky).`,
);
