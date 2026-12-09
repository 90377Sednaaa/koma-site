# Repository instructions (Koma site)

Static Astro site for [Koma](https://github.com/90377Sednaaa/koma-reader). No framework runtime,
no client state, no backend. Deployed as a Cloudflare Worker with static assets from `main`.

## Hard rules

- **Never hardcode a version or an APK URL.** `src/lib/release.ts` is the only source. It reads the
  CI-generated `public/release.json` at build time, falls back to the GitHub Releases API for local
  builds, then to an offline tag. `src/scripts/site.ts` refreshes the page from same-origin
  `/release.json` — never call GitHub from the browser. A hardcoded APK link is a bug.
- **Never invent product claims.** Copy comes from the app repo's `PRODUCT.md` and `AGENTS.md`. There
  are no testimonials, store ratings, or download-count claims, because none exist. Do not add any.
- **Zero bundled sources is a guarantee, not a slogan.** Wording must stay literal: Koma ships with
  no built-in scrapers and an empty extension repository list.
- **Link targets live in `src/consts.ts`.** Do not hardcode `github.com/...` anywhere else.

## Release pipeline

`update-release.yml` fetches the app's Releases API and commits `public/release.json` to `main`;
Cloudflare's Git integration sees that push and rebuilds. It runs on a three-hour schedule, on every
push to `main`, on a `new_release` repository dispatch, and by hand. **The schedule is the primary
path**: it needs no cross-repo secret, so a release always reaches the site within three hours.

The app repo's `notify-site.yml` dispatch is the optional fast path and needs `SITE_DISPATCH_TOKEN`
(`Contents: write` on this repo) in the app repo. When that secret is absent the notification job
fails, and the site still updates on the next scheduled run — do not treat the red run as a site
outage. Set the `APP_REPO` variable if the app repo is not `koma-reader`.

Internal links and public assets go through `sitePath()` from `src/consts.ts`, so a future Astro
base can be added without rewriting the components. Keep `SITE.url` and `astro.config.mjs` `site` in
sync with the Cloudflare workers.dev domain or the custom domain attached later.

## Design tokens

`src/styles/global.css` is the only place tokens are defined, and they are copied from the app:

- background `#050505`, ink `#F7F2EF` — from `assets/logo/koma_logo.svg`
- accent `#7C4DFF` — `AppColors.primary`; used sparingly (focus rings, selection, one soft glow)
- danger `#FF5370` — `AppColors.danger`; only for genuine cautions, never decoration
- muted `#9AA0A6` — `AppTheme.pureDarkPalette.textMuted`
- Self-hosted Instrument Sans (display/body) and JetBrains Mono (facts, versions, file names). No
  third-party font requests and no second display face. Poppins remains the app's UI face; the
  site's cleaner editorial pairing is deliberate.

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
