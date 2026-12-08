/* Koma site interaction layer: navigation, pointer-tracked cards, magnetic
   buttons, the Unfold and Reader switchers, the copy control, the live release
   refresh, and the fitted footer wordmark. Every effect is optional: the page
   reads without it and rests under reduced motion. */

import { sitePath } from '../consts';

const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(pointer: fine)');
const prefersReduced = () => reduceQuery.matches;

/* --- navigation --------------------------------------------------------- */

const nav = document.querySelector<HTMLElement>('[data-nav]');
const onScroll = () => {
  nav?.classList.toggle('is-scrolled', window.scrollY > 10);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* The download action belongs to the page, not to the nav on the first screen.
   It takes the empty slot in the bar once the hero has scrolled past. */
const heroSection = document.querySelector<HTMLElement>('[data-hero]');

if (nav && heroSection && 'IntersectionObserver' in window) {
  const heroGate = new IntersectionObserver(
    ([entry]) => nav.classList.toggle('is-past-hero', !entry.isIntersecting),
    { rootMargin: '-80px 0px 0px 0px', threshold: 0 },
  );
  heroGate.observe(heroSection);
} else {
  nav?.classList.add('is-past-hero');
}

const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menu = document.querySelector<HTMLElement>('[data-menu]');

function setMenu(open: boolean) {
  if (!menuToggle || !menu) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  const label = menuToggle.querySelector<HTMLElement>('.menu-btn__label');
  if (label) label.textContent = open ? 'Close' : 'Menu';
  menu.hidden = !open;
  document.documentElement.classList.toggle('menu-open', open);
  if (open) {
    menu.querySelector<HTMLElement>('a, button')?.focus();
  } else {
    menuToggle.focus();
  }
}

menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  setMenu(open);
});

menu?.querySelectorAll<HTMLElement>('[data-menu-link]').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (!menu || menu.hidden) return;
  if (event.key === 'Escape') {
    setMenu(false);
    return;
  }
  if (event.key !== 'Tab') return;
  const focusable = Array.from(
    menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
  ).filter((element) => element.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 960 && menu && !menu.hidden) setMenu(false);
});

/* --- current section in the nav ---------------------------------------- */

const sectionIds = ['unfold', 'reader', 'privacy', 'install', 'faq'];
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-link'));

if ('IntersectionObserver' in window && navLinks.length) {
  const visible = new Set<string>();

  const setCurrent = () => {
    const id = sectionIds.find((sectionId) => visible.has(sectionId)) ?? '';
    for (const link of navLinks) {
      if (id && link.getAttribute('href') === `/#${id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      }
      setCurrent();
    },
    { rootMargin: '-38% 0px -56% 0px', threshold: 0 },
  );
  for (const id of sectionIds) {
    const section = document.getElementById(id);
    if (section) spy.observe(section);
  }
}

/* --- pointer-tracked card highlight ------------------------------------ */

for (const card of document.querySelectorAll<HTMLElement>('[data-spotlight]')) {
  card.addEventListener('pointermove', (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  });
}

/* --- magnetic buttons -------------------------------------------------- */

if (finePointer.matches) {
  for (const button of document.querySelectorAll<HTMLElement>('[data-magnetic]')) {
    button.addEventListener('pointermove', (event) => {
      if (prefersReduced()) return;
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
      button.style.transform = `translate(${(x * 4).toFixed(2)}px, ${(y * 4 - 2).toFixed(2)}px)`;
    });
    button.addEventListener('pointerleave', () => {
      button.style.transform = '';
    });
  }
}

/* --- hero pointer parallax --------------------------------------------- */

const hero = document.querySelector<HTMLElement>('[data-hero]');
const stage = hero?.querySelector<HTMLElement>('[data-parallax-stage]');
const layers = stage ? Array.from(stage.querySelectorAll<HTMLElement>('[data-depth]')) : [];

function resetParallax() {
  for (const layer of layers) {
    layer.style.setProperty('--px', '0px');
    layer.style.setProperty('--py', '0px');
  }
}

if (hero && layers.length && finePointer.matches) {
  hero.addEventListener('pointermove', (event) => {
    if (prefersReduced()) return;
    const rect = hero.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    for (const layer of layers) {
      const depth = Number(layer.dataset.depth || '0');
      layer.style.setProperty('--px', `${(nx * 14 * depth).toFixed(2)}px`);
      layer.style.setProperty('--py', `${(ny * 10 * depth).toFixed(2)}px`);
    }
  });
  hero.addEventListener('pointerleave', resetParallax);
}

/* --- Koma Unfold switcher ---------------------------------------------- */

type UnfoldId = 'year' | 'month' | 'mile';

const unfold = document.querySelector<HTMLElement>('[data-unfold]');
const unfoldStage = unfold?.querySelector<HTMLElement>('[data-unfold-stage]');
const unfoldTabs = Array.from(
  unfold?.querySelectorAll<HTMLButtonElement>('[data-unfold-tab]') ?? [],
);
const unfoldPhones = Array.from(
  unfold?.querySelectorAll<HTMLButtonElement>('[data-unfold-phone]') ?? [],
);
const unfoldLive = unfold?.querySelector<HTMLElement>('[data-unfold-live]');
const unfoldHeading = unfold?.querySelector<HTMLElement>('[data-unfold-heading]');

const unfoldNames: Record<UnfoldId, string> = {
  year: 'yearly story',
  month: 'monthly digest',
  mile: 'milestones',
};

const unfoldHeadings: Record<UnfoldId, string> = {
  year: 'Your year in panels.',
  month: 'Monthly digest.',
  mile: 'Milestones.',
};

function setUnfold(id: string) {
  if (!unfoldStage) return;
  unfoldStage.dataset.active = id;
  for (const tab of unfoldTabs) {
    tab.setAttribute('aria-pressed', String(tab.dataset.unfoldTab === id));
  }
  for (const phone of unfoldPhones) {
    phone.setAttribute('aria-pressed', String(phone.dataset.unfoldPhone === id));
  }
  if (unfoldHeading && id in unfoldHeadings) {
    unfoldHeading.textContent = unfoldHeadings[id as UnfoldId];
  }
  if (unfoldLive && id in unfoldNames) {
    unfoldLive.textContent = `Showing the ${unfoldNames[id as UnfoldId]}.`;
  }
}

for (const tab of unfoldTabs) {
  tab.addEventListener('click', () => setUnfold(tab.dataset.unfoldTab || 'year'));
}
for (const phone of unfoldPhones) {
  phone.addEventListener('click', () => setUnfold(phone.dataset.unfoldPhone || 'year'));
}

/* The Unfold section advances as it passes the viewport: yearly story first,
   then the monthly digest, then milestones. Clicks still work as a fallback. */
const unfoldOrder: UnfoldId[] = ['year', 'month', 'mile'];
let unfoldQueued = false;

function setUnfoldFromScroll() {
  unfoldQueued = false;
  if (!unfold || !unfoldStage) return;
  const rect = unfold.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) return;
  const progress = (window.innerHeight * 0.6 - rect.top) / rect.height;
  const index = progress < 0.35 ? 0 : progress < 0.62 ? 1 : 2;
  setUnfold(unfoldOrder[index]);
}

function queueUnfoldFromScroll() {
  if (unfoldQueued) return;
  unfoldQueued = true;
  requestAnimationFrame(setUnfoldFromScroll);
}

window.addEventListener('scroll', queueUnfoldFromScroll, { passive: true });
window.addEventListener('resize', queueUnfoldFromScroll);
queueUnfoldFromScroll();

const motionToggle = unfold?.querySelector<HTMLButtonElement>('[data-motion-toggle]');
const motionLabel = unfold?.querySelector<HTMLElement>('[data-motion-label]');

motionToggle?.addEventListener('click', () => {
  if (!unfold) return;
  const paused = unfold.dataset.motion !== 'off';
  unfold.dataset.motion = paused ? 'off' : 'on';
  motionToggle.setAttribute('aria-pressed', String(paused));
  if (motionLabel) motionLabel.textContent = paused ? 'Resume motion' : 'Pause motion';
});

/* --- reader mode switcher ---------------------------------------------- */

const reader = document.querySelector<HTMLElement>('[data-reader-stage]');
const modeSwitch = document.querySelector<HTMLElement>('.mode-switch');
const modeButtons = Array.from(
  document.querySelectorAll<HTMLButtonElement>('[data-reader-mode]'),
);
const readerPhones = Array.from(
  document.querySelectorAll<HTMLButtonElement>('[data-reader-phone]'),
);
const readerLive = document.querySelector<HTMLElement>('[data-reader-live]');

function setReaderMode(mode: string) {
  if (!reader) return;
  reader.dataset.active = mode;
  modeSwitch?.setAttribute('data-mode', mode);
  for (const button of modeButtons) {
    const active = button.dataset.readerMode === mode;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  }
  for (const phone of readerPhones) {
    phone.setAttribute('aria-pressed', String(phone.dataset.readerPhone === mode));
  }
  if (readerLive) {
    readerLive.textContent = mode === 'webtoon' ? 'Webtoon reading mode.' : 'Paged reading mode.';
  }
}

for (const button of modeButtons) {
  button.addEventListener('click', () => setReaderMode(button.dataset.readerMode || 'paged'));
}
for (const phone of readerPhones) {
  phone.addEventListener('click', () => setReaderMode(phone.dataset.readerPhone || 'paged'));
}

/* --- copy the checksum command ----------------------------------------- */

function copyText(text: string) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise<void>((resolve, reject) => {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    try {
      document.execCommand('copy');
      resolve();
    } catch (error) {
      reject(error);
    } finally {
      area.remove();
    }
  });
}

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy;
    if (!value) return;
    try {
      await copyText(value);
      const label = button.querySelector<HTMLElement>('[data-copy-label]');
      button.classList.add('is-copied');
      if (label) label.textContent = 'Copied';
      window.setTimeout(() => {
        button.classList.remove('is-copied');
        if (label) label.textContent = 'Copy';
      }, 1800);
    } catch {
      /* Clipboard access can be denied; the command stays selectable. */
    }
  });
}

/* --- keep the release facts current ------------------------------------- */

interface LatestRelease {
  tag: string;
  publishedAt: string;
  url: string;
  assets: { name: string; size: number; url: string }[];
}

const releaseMarker = document.querySelector<HTMLElement>('[data-release]');
const releaseTag = releaseMarker?.dataset.tag;

if (releaseTag) {
  fetch(sitePath('/release.json'), { cache: 'no-store' })
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
    .then((release: LatestRelease) => {
      if (!release || release.tag === releaseTag) return;

      for (const element of document.querySelectorAll<HTMLElement>('[data-version]')) {
        element.textContent = release.tag;
      }

      const published = new Date(release.publishedAt);
      if (!Number.isNaN(published.getTime())) {
        const label = published.toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        });
        for (const element of document.querySelectorAll<HTMLElement>('[data-release-date]')) {
          element.textContent = label;
        }
      }

      for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-release-notes]')) {
        link.href = release.url;
      }
      for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-release-link]')) {
        link.href = release.url;
        link.textContent = `Open ${release.tag} on GitHub`;
      }

      for (const asset of release.assets ?? []) {
        const match = /-(arm64-v8a|armeabi-v7a|x86_64|universal)\.apk$/.exec(asset.name ?? '');
        if (!match) continue;
        const abi = match[1];
        for (const link of document.querySelectorAll<HTMLAnchorElement>(`[data-download="${abi}"]`)) {
          link.href = asset.url;
        }
        if (!asset.size) continue;
        for (const cell of document.querySelectorAll<HTMLElement>(`[data-size="${abi}"]`)) {
          cell.textContent = `${(asset.size / 1048576).toFixed(1)} MB`;
        }
      }
    })
    .catch(() => {
      /* Offline or rate limited: the build-time release stays on screen. */
    });
}

/* --- fit and light the footer wordmark ---------------------------------- */

const mega = document.querySelector<HTMLElement>('[data-mega]');
const megaWord = mega?.querySelector<HTMLElement>('[data-mega-word]');

function fitMega() {
  if (!mega || !megaWord) return;

  const style = getComputedStyle(mega);
  const padding = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
  const available = mega.clientWidth - padding;
  const wordStyle = getComputedStyle(megaWord);
  const fontSize = parseFloat(wordStyle.fontSize);
  const wordWidth = megaWord.getBoundingClientRect().width;
  const tracking = parseFloat(wordStyle.letterSpacing);

  if (!available || !fontSize || !wordWidth) return;

  /* letter-spacing adds an advance after the last glyph; remove it from the
     measured box so the ink, not the trailing space, spans the gutters. */
  const visualWidth = Number.isFinite(tracking) ? wordWidth - tracking : wordWidth;
  if (visualWidth <= 0) return;

  mega.style.setProperty('--mega-size', `${(fontSize * available) / visualWidth}px`);
}

if (mega && megaWord) {
  let megaFrame = 0;
  const queueMegaFit = () => {
    cancelAnimationFrame(megaFrame);
    megaFrame = requestAnimationFrame(fitMega);
  };

  queueMegaFit();
  window.addEventListener('resize', queueMegaFit, { passive: true });
  document.fonts?.ready.then(queueMegaFit).catch(() => {});

  mega.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = mega.getBoundingClientRect();
    const style = getComputedStyle(mega);
    mega.style.setProperty('--mx', `${event.clientX - rect.left - parseFloat(style.paddingLeft)}px`);
    mega.style.setProperty('--my', `${event.clientY - rect.top - parseFloat(style.paddingTop)}px`);
  });

  mega.addEventListener('pointerleave', () => {
    mega.style.removeProperty('--mx');
    mega.style.removeProperty('--my');
  });
}

/* --- reduced motion changes -------------------------------------------- */

reduceQuery.addEventListener?.('change', () => {
  resetParallax();
  for (const button of document.querySelectorAll<HTMLElement>('[data-magnetic]')) {
    button.style.transform = '';
  }
});
