# Koma site

The public website for [Koma](https://github.com/90377Sednaaa/koma-reader), a local-first manga
and comic reader for Android. Static Astro build, deployed on Cloudflare Pages.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview  # serve dist/ locally
```

## Deploying

Cloudflare Pages, connected to `main`:

| Setting          | Value           |
| ---------------- | --------------- |
| Framework preset | Astro           |
| Build command    | `npm run build` |
| Output directory | `dist`          |
| Node version     | 22              |

`public/_headers` and `public/_redirects` are Cloudflare-specific and are copied verbatim into
`dist/`. GitHub Pages ignores them, so if the host ever changes those two files need a
replacement (Pages wants a `CNAME` file and has no header support).

## Where the version comes from

The site never hardcodes a version. `src/lib/release.ts` reads
`https://api.github.com/repos/90377Sednaaa/koma-reader/releases/latest` at **build** time, and
`src/pages/index.astro` re-reads it **in the browser** so the download buttons stay correct
between deploys. Draft releases are invisible to `/releases/latest`, which is exactly what you
want: a draft Koma build is never offered here.

If the build is offline or rate-limited, `release.ts` falls back to the last known tag and derives
asset URLs from it. Bump `FALLBACK_TAG` when a release lands and the site has not rebuilt.

## Layout

```
public/
  logo/            brand mark (koma_mark.svg, koma_logo.svg, Koma.png) — copied from the app repo
  screenshots/     Koma Unfold captures — copied from the app repo's screenshots/
  _headers         Cloudflare cache + security headers
  _redirects       /download -> latest release
src/
  consts.ts        site metadata, nav, repo URLs — the only place to edit links
  lib/release.ts   GitHub Releases reader with an offline fallback
  layouts/Base.astro
  components/      Nav, Hero, Features, Unfold, Install, Faq, Closing, Footer
  pages/           index, privacy, 404
  styles/global.css  design tokens + primitives
```

## Design tokens

Taken from the app so the site and the reader agree — do not invent new ones:

| Token      | Value     | Source                               |
| ---------- | --------- | ------------------------------------ |
| Background | `#050505` | `assets/logo/koma_logo.svg` ink box  |
| Ink        | `#F7F2EF` | same                                 |
| Accent     | `#7C4DFF` | `AppColors.primary`                  |
| Danger     | `#FF5370` | `AppColors.danger`                   |
| Muted text | `#9AA0A6` | `AppTheme.pureDarkPalette.textMuted` |
| Typeface   | Poppins   | `kKomaFontFamily`, 400/500/600 only  |

`#FF5370` is reserved for genuine cautions (the signing-key note) — never for decoration. Utility
icons stay monochrome, per the app's no-neon rule.

## Keeping assets in sync

`public/logo/` and `public/screenshots/` are copies, not symlinks:

```bash
cp ../koma-reader/assets/logo/{koma_mark.svg,koma_logo.svg,Koma.png} public/logo/
cp ../koma-reader/screenshots/*.jpg public/screenshots/
```

Re-copy only when the brand mark or the Unfold captures change. Screenshots must never show
third-party source names, same rule as the app repo.

## Content rules

- Every claim on the page is sourced from `PRODUCT.md` / `AGENTS.md` in the app repo. No
  testimonials, download counts, or store ratings — none exist.
- "Zero bundled sources" is a product guarantee, not marketing. Do not soften it.
- Link targets live in `src/consts.ts`. Nothing else should hardcode a repo URL.
