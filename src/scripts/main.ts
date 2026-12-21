// Progressive enhancement: reveal animations, current year, smart expiry of events.
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReduced && 'IntersectionObserver' in window) {
  // Hide reveal elements only once JS is actually running – if the module fails to load, content stays visible.
  document.documentElement.classList.add('reveal-ready');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
  // Safety net: make sure everything is visible even if the observer never fires (e.g. print, odd embeds).
  window.setTimeout(() => {
    document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.2) el.classList.add('is-visible');
    });
  }, 1800);
} else {
  document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
}

// ---------- Client-side auto-archiving ----------
// The site is static, so an event can already be over before the next scheduled rebuild.
// We hide expired cards immediately and, on /kurzy/, build a compact "Proběhlo" row from the card data.
const now = Date.now();

function createPastRow(card: HTMLElement): HTMLElement | null {
  const href = card.dataset.href;
  const headline = card.dataset.headline;
  const end = Number(card.dataset.eventEnd);
  if (!href || !headline || !Number.isFinite(end)) return null;

  const make = (tag: string, className?: string, text?: string) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const date = new Date(end);
  const fmt = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('cs-CZ', { timeZone: 'Europe/Prague', ...options }).format(date);
  const day = fmt({ day: 'numeric' });
  const month = fmt({ month: 'short' }).replace('.', '');
  const year = fmt({ year: 'numeric' });

  const row = make('article', 'event-row event-row--past');
  row.dataset.eventCard = 'past';
  row.dataset.eventEnd = String(end);
  row.dataset.category = card.dataset.category ?? '';
  row.dataset.eventArchived = 'true';

  const posterLink = make('a', 'event-row__poster') as HTMLAnchorElement;
  posterLink.href = href;
  posterLink.tabIndex = -1;
  posterLink.setAttribute('aria-hidden', 'true');
  const img = document.createElement('img');
  img.src = card.dataset.poster ?? '';
  img.alt = '';
  img.width = 96;
  img.height = 136;
  img.loading = 'lazy';
  img.decoding = 'async';
  posterLink.append(img);

  const dateBox = make('div', 'event-row__date');
  dateBox.setAttribute('aria-hidden', 'true');
  dateBox.append(make('span', 'event-row__day', day), make('span', 'event-row__month', `${month} ${year}`));

  const main = make('div', 'event-row__main');
  const meta = make('div', 'event-row__meta');
  meta.append(
    make('span', `tag tag--${card.dataset.categoryColor ?? 'mint'}`, card.dataset.categoryLabel ?? 'Kurz'),
    make('span', 'event-row__badge', 'Proběhlo'),
  );
  const h3 = make('h3');
  const titleLink = make('a', undefined, headline) as HTMLAnchorElement;
  titleLink.href = href;
  h3.append(titleLink);
  const sub = make('p', 'event-row__sub');
  const dateLabel = card.dataset.dateLabel ?? '';
  const timeLabel = card.dataset.timeLabel ?? '';
  sub.append(make('span', undefined, timeLabel ? `${dateLabel} · ${timeLabel}` : dateLabel));
  if (card.dataset.lecturer) sub.append(make('span', undefined, card.dataset.lecturer));
  main.append(meta, h3, sub);

  const side = make('div', 'event-row__side');
  if (card.dataset.priceShort) side.append(make('strong', 'event-row__price', card.dataset.priceShort));
  const detail = make('a', 'event-row__link', 'Detail →') as HTMLAnchorElement;
  detail.href = href;
  side.append(detail);

  row.append(posterLink, dateBox, main, side);
  return row;
}

const pastSection = document.querySelector<HTMLElement>('[data-past-events]');
const pastRows = document.querySelector<HTMLElement>('[data-past-rows]');
let archivedNow = 0;

// Homepage hero card "Nejbližší kurz"
document.querySelectorAll<HTMLElement>('[data-home-next][data-event-end]').forEach((el) => {
  const end = Number(el.dataset.eventEnd);
  if (Number.isFinite(end) && end < now) {
    el.dataset.eventArchived = 'true';
    el.hidden = true;
  }
});

// Event cards in "nejbližší" grids: remove expired cards; on /kurzy/ immediately add them to "Proběhlo".
document.querySelectorAll<HTMLElement>('[data-event-card="upcoming"][data-event-end]').forEach((card) => {
  const end = Number(card.dataset.eventEnd);
  if (!Number.isFinite(end) || end >= now) return;
  card.dataset.eventArchived = 'true';
  if (pastRows) {
    const row = createPastRow(card);
    if (row) {
      pastRows.prepend(row);
      archivedNow += 1;
    }
  }
  card.remove();
});

if (archivedNow > 0 && pastSection) {
  pastSection.hidden = false;
  pastSection.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
}

// Recompute the course filter counter and empty state after cards were removed.
if (archivedNow > 0) {
  window.setTimeout(() => {
    document.querySelector<HTMLButtonElement>('[data-filter-bar] .filter-chip.is-active')?.click();
  }, 0);
}

// ---------- Uzávěrka rezervací (bookingDeadline) ----------
// Kurz ještě neproběhl, ale uzávěrka už ano: karta zůstává v nabídce, jen se uzavře CTA.
document.querySelectorAll<HTMLElement>('[data-event-card="upcoming"][data-booking-deadline]').forEach((card) => {
  const deadline = Number(card.dataset.bookingDeadline);
  if (!Number.isFinite(deadline) || deadline >= now) return;
  card.dataset.bookingClosed = 'true';

  const badge = card.querySelector<HTMLElement>('[data-card-badge]');
  if (badge && badge.textContent?.includes('Rezervace otevřena')) {
    badge.textContent = 'Rezervace uzavřeny';
    badge.classList.remove('event-card__badge--upcoming');
    badge.classList.add('event-card__badge--closed');
  }

  const deadlineEl = card.querySelector<HTMLElement>('[data-card-deadline]');
  if (deadlineEl) deadlineEl.hidden = true;

  const moreLabel = card.querySelector<HTMLElement>('[data-card-more-label]');
  if (moreLabel) moreLabel.textContent = 'Detail';

  const more = card.querySelector<HTMLElement>('[data-card-more]');
  if (more) more.setAttribute('aria-label', `Zobrazit detail: ${card.dataset.headline ?? ''}`);
});

// ---------- Ročník v tématech (pojistka bez nového buildu) ----------
// Ročník se počítá při buildu; kdyby po Novém roce build neproběhl, přepíšeme
// alespoň viditelné ročníky označené [data-year] a title/meta s ročníkem.
const htmlEl = document.documentElement;
const buildYear = Number(htmlEl.dataset.buildYear);
const currentPragueYear = Number(
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Prague', year: 'numeric' }).format(new Date()),
);
if (Number.isFinite(buildYear) && Number.isFinite(currentPragueYear) && currentPragueYear !== buildYear) {
  htmlEl.dataset.buildYear = String(currentPragueYear);
  const replaceYear = (value: string) => value.replace(new RegExp(`\\b${buildYear}\\b`, 'g'), String(currentPragueYear));
  document.querySelectorAll<HTMLElement>('[data-year]').forEach((el) => {
    if (el instanceof HTMLMetaElement) {
      el.content = replaceYear(el.content);
    } else if (el.tagName === 'TITLE') {
      el.textContent = replaceYear(el.textContent ?? '');
    } else {
      el.textContent = String(currentPragueYear);
    }
  });
}

// ---------- Automatická kontrola nové verze webu ----------
// Stránky jsou statické a prohlížeč si je může držet v cache. Při návratu na kartu,
// fokusu a jednou za minutu ověříme /version.json; když je na serveru novější build,
// stránku načteme znovu s cache-busting parametrem, takže se změny projeví bez tvrdého F5.
const buildId = htmlEl.dataset.buildId;
const UPDATE_RELOAD_KEY = 'mentolka-reloaded-for-build';
let updateCheckRunning = false;

function checkForNewBuild(): void {
  if (!buildId || updateCheckRunning) return;
  updateCheckRunning = true;
  fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { buildId?: string } | null) => {
      const nextId = data?.buildId;
      if (!nextId || nextId === buildId) return;
      // Pojistka proti smyčce, kdyby CDN ještě chvíli servírovala staré HTML.
      try {
        if (sessionStorage.getItem(UPDATE_RELOAD_KEY) === nextId) return;
        sessionStorage.setItem(UPDATE_RELOAD_KEY, nextId);
      } catch {
        /* sessionStorage nemusí být dostupné */
      }
      const url = new URL(window.location.href);
      if (url.searchParams.get('_v') === nextId) return;
      url.searchParams.set('_v', nextId);
      window.location.replace(url.toString());
    })
    .catch(() => {
      /* offline nebo chvilkový výpadek – zkusíme znovu později */
    })
    .finally(() => {
      updateCheckRunning = false;
    });
}

if (buildId) {
  // Po reloadu s ?_v=… uklidíme z adresy technický parametr.
  const currentUrl = new URL(window.location.href);
  if (currentUrl.searchParams.has('_v')) {
    currentUrl.searchParams.delete('_v');
    window.history.replaceState(null, '', currentUrl.pathname + currentUrl.search + currentUrl.hash);
  }
  window.setTimeout(checkForNewBuild, 1500);
  window.setInterval(checkForNewBuild, 60_000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForNewBuild();
  });
  window.addEventListener('focus', checkForNewBuild);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) checkForNewBuild();
  });
}
