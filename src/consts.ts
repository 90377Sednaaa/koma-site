export const SITE = {
  name: 'Koma',
  tagline: 'Your manga, your library.',
  description:
    'Koma is a local-first manga and comic reader for Android. Your library, reading history, and downloads stay on your device — no accounts, no ads, no telemetry, no bundled content sources.',
  // Change this the moment a custom domain is attached. It is only used for
  // canonical + Open Graph URLs, never for fetching anything.
  url: 'https://koma-site.sedna90377.workers.dev',
  repo: '90377Sednaaa/koma-reader',
  repoUrl: 'https://github.com/90377Sednaaa/koma-reader',
  siteRepoUrl: 'https://github.com/90377Sednaaa/koma-site',
  siteIssuesUrl: 'https://github.com/90377Sednaaa/koma-site/issues',
  releasesUrl: 'https://github.com/90377Sednaaa/koma-reader/releases',
  issuesUrl: 'https://github.com/90377Sednaaa/koma-reader/issues',
  newIssueUrl: 'https://github.com/90377Sednaaa/koma-reader/issues/new/choose',
  changelogUrl: 'https://github.com/90377Sednaaa/koma-reader/blob/main/CHANGELOG.md',
  contributingUrl: 'https://github.com/90377Sednaaa/koma-reader/blob/main/CONTRIBUTING.md',
  licenseUrl: 'https://github.com/90377Sednaaa/koma-reader/blob/main/LICENSE',
  actionsUrl: 'https://github.com/90377Sednaaa/koma-reader/actions',
  mihonRepoUrl: 'https://github.com/mihonapp/mihon',
  license: 'Apache-2.0',
  minAndroid: '7.0',
  author: '90377Sednaaa',
  authorUrl: 'https://github.com/90377Sednaaa',
} as const;

/** Official tracker sites referenced by guides. */
export const TRACKERS = {
  anilist: 'https://anilist.co',
  myanimelist: 'https://myanimelist.net',
  kitsu: 'https://kitsu.app',
  mangaupdates: 'https://www.mangaupdates.com',
} as const;

/** Prefix a site-root path with Astro's base when one is configured. */
export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path: string): string {
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}

export const DOCS_PATH = '/docs/guides/getting-started/';

export const NAV = [
  { label: 'Unfold', href: '/#unfold' },
  { label: 'Reader', href: '/#reader' },
  { label: 'Privacy', href: '/#privacy' },
  { label: 'Install', href: '/#install' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Docs', href: '/docs/' },
] as const;
