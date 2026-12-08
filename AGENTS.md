# Repository instructions (Koma site)

Static Astro site for [Koma](https://github.com/90377Sednaaa/koma-reader). No framework runtime,
no client state, no backend. Deployed on Cloudflare Pages.

## Hard rules

- **Never hardcode a version or an APK URL.** `src/lib/release.ts` is the only source. It reads the
  GitHub Releases API at build time with a fallback tag, and `src/pages/index.astro` refreshes it in
  the browser. A hardcoded `koma-v1.0.7-arm64-v8a.apk` link is a bug even when it currently works.
- **Never invent product claims.** Copy comes from the app repo's `PRODUCT.md` and `AGENTS.md`. There
  are no testimonials, store ratings, or download-count claims, because none exist. Do not add any.
- **Zero bundled sources is a guarantee, not a slogan.** Wording must stay literal: Koma ships with
  no built-in scrapers and an empty extension repository list.
- **Link targets live in `src/consts.ts`.** Do not hardcode `github.com/...` anywhere else.

## Design tokens

`src/styles/global.css` is the only place tokens are defined, and they are copied from the app:

- background `#050505`, ink `#F7F2EF` — from `assets/logo/koma_logo.svg`
- accent `#7C4DFF` — `AppColors.primary`; used sparingly (dots, focus rings, one soft glow)
- danger `#FF5370` — `AppColors.danger`; only for genuine cautions, never decoration
- muted `#9AA0A6` — `AppTheme.pureDarkPalette.textMuted`
- Self-hosted Instrument Sans (display/body), Instrument Serif italic (editorial accent), and
  JetBrains Mono (facts, versions, file names). No third-party font requests. Poppins remains the
  app's UI face; the site's editorial pairing is deliberate.

Per the app's no-neon rule: utility icons stay monochrome on neutral fills. No colored icon wells,
no multi-color icon borders, no gradients on type. Do not add a second accent hue.

## Assets

`public/logo/` and `public/screenshots/` are **copies** from the app repo. Re-copy rather than edit
in place; see the README. Screenshots must never show third-party source names.

## Verification

```bash
npm run build
```

The build must pass with the network available *and* be tolerant when it is not — `release.ts`
swallows fetch failures on purpose. If a change makes the build throw when the API is unreachable,
it is wrong.

Check a change visually at 1440px and 390px before calling it done. There is no test suite.
