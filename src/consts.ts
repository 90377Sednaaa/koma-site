export const SITE = {
  name: 'Koma',
  tagline: 'Your manga, your library.',
  description:
    'Koma is a local-first manga and comic reader for Android. Your library, reading history, and downloads stay on your device — no accounts, no ads, no telemetry, no bundled content sources.',
  // Change this the moment a custom domain is attached. It is only used for
  // canonical + Open Graph URLs, never for fetching anything.
  url: 'https://koma-site.pages.dev',
  repo: '90377Sednaaa/koma-reader',
  repoUrl: 'https://github.com/90377Sednaaa/koma-reader',
  releasesUrl: 'https://github.com/90377Sednaaa/koma-reader/releases',
  issuesUrl: 'https://github.com/90377Sednaaa/koma-reader/issues',
  license: 'Apache-2.0',
  licenseUrl: 'https://github.com/90377Sednaaa/koma-reader/blob/main/LICENSE',
  minAndroid: '7.0',
  author: '90377Sednaaa',
} as const;

export const NAV = [
  { label: 'Unfold', href: '/#unfold' },
  { label: 'Reader', href: '/#reader' },
  { label: 'Privacy', href: '/#privacy' },
  { label: 'Install', href: '/#install' },
  { label: 'FAQ', href: '/#faq' },
] as const;
