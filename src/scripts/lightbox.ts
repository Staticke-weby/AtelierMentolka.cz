export interface LightboxOptions {
  dialogSelector: string;
  triggerSelector: string;
  imgSelector: string;
  captionSelector: string;
  closeSelector: string;
  prevSelector: string;
  nextSelector: string;
  /** Vrátí jen aktuálně viditelné triggery (např. po filtru archivu). */
  visibleTriggers?: (triggers: HTMLElement[]) => HTMLElement[];
  /** Zdroj obrázku (výchozí href odkazu, případně data-src). */
  getSrc?: (trigger: HTMLElement) => string;
  getAlt?: (trigger: HTMLElement) => string;
  onOpen?: (event: Event) => void;
}

/**
 * Sdílený lightbox (`<dialog>`) pro galerie, archiv i články.
 * Otevírá se kliknutím na trigger, šipky v dialogu i na klávesnici, klik mimo zavře.
 */
export function initLightbox(options: LightboxOptions): void {
  const dialog = document.querySelector<HTMLDialogElement>(options.dialogSelector);
  const triggers = Array.from(document.querySelectorAll<HTMLElement>(options.triggerSelector));
  if (!dialog || triggers.length === 0) return;

  const img = dialog.querySelector<HTMLImageElement>(options.imgSelector);
  const caption = dialog.querySelector<HTMLElement>(options.captionSelector);
  const getVisible = options.visibleTriggers ?? ((list: HTMLElement[]) => list);
  const getSrc = options.getSrc ?? ((trigger: HTMLElement) => (trigger as HTMLAnchorElement).href);
  const getAlt = options.getAlt ?? ((trigger: HTMLElement) => trigger.dataset.caption ?? '');
  let currentIndex = 0;

  const apply = (trigger: HTMLElement) => {
    const src = getSrc(trigger);
    const alt = getAlt(trigger);
    if (img) {
      img.src = src;
      img.alt = alt;
    }
    if (caption) caption.textContent = alt;
  };

  const show = (index: number) => {
    const visible = getVisible(triggers);
    if (visible.length === 0) return;
    currentIndex = (index + visible.length) % visible.length;
    apply(visible[currentIndex]);
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      options.onOpen?.(event);
      const visible = getVisible(triggers);
      const index = visible.indexOf(trigger);
      currentIndex = index >= 0 ? index : 0;
      apply(trigger);
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
  });

  dialog.querySelector(options.closeSelector)?.addEventListener('click', () => dialog.close());
  dialog.querySelector(options.prevSelector)?.addEventListener('click', () => show(currentIndex - 1));
  dialog.querySelector(options.nextSelector)?.addEventListener('click', () => show(currentIndex + 1));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(currentIndex - 1);
    if (event.key === 'ArrowRight') show(currentIndex + 1);
  });
}
