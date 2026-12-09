<div align="center">

<img src="public/logo/koma_logo.svg" alt="Koma" width="112" />

# Koma — Website

**Your manga, your library.**

The official website for [Koma](https://github.com/90377Sednaaa/koma-reader), a local-first manga
and comic reader for Android.

[![Release](https://img.shields.io/github/v/release/90377Sednaaa/koma-reader?label=Koma&style=flat-square&color=6E85F7)](https://github.com/90377Sednaaa/koma-reader/releases/latest)
[![Platform](https://img.shields.io/badge/Platform-Android%207.0%2B-3DDC84?style=flat-square&logo=android&logoColor=white)](https://github.com/90377Sednaaa/koma-reader/releases/latest)
[![License](https://img.shields.io/badge/License-Apache%202.0-blue?style=flat-square)](https://github.com/90377Sednaaa/koma-reader/blob/main/LICENSE)
[![Built with Astro](https://img.shields.io/badge/Built%20with-Astro-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)

[Website](https://koma-site.sedna90377.workers.dev) •
[Download Koma](https://github.com/90377Sednaaa/koma-reader/releases/latest) •
[App source](https://github.com/90377Sednaaa/koma-reader) •
[Issues](https://github.com/90377Sednaaa/koma-reader/issues)

</div>

> [!IMPORTANT]
> **This repository contains the website only.** The reader itself lives at
> [**90377Sednaaa/koma-reader**](https://github.com/90377Sednaaa/koma-reader).
>
> Koma hosts no content, ships with no built-in sources, and starts with an empty extension
> repository list. This site does not host, link to, or recommend any manga, comic, or scanlation
> source.

---

## What Koma is

A manga and comic reader that keeps everything on your device. Read local archives, import your
Mihon backup, download chapters for the commute — with no account, no server, and nothing watching
what you read.

- **Local archives first** — open a `.cbz`, a `.zip`, or a folder of images straight from your
  phone. No import step, no upload.
- **Your library survives** — back up to a single `.tachibk` file and restore it on any device,
  Mihon-compatible in both directions.
- **Koma Unfold** — a year-in-panels recap, monthly digests, and milestone badges, all computed
  from your own reading log on the device.
- **No accounts, no ads, no telemetry** — and no bundled content sources, by design.

Free and open source under Apache-2.0. Android 7.0+.

---

## A download button that cannot go stale

The site never hardcodes a version. It resolves the latest release from the GitHub Releases API
when the site is built, then checks again in your browser, so the buttons always point at the
current APK — and a draft release is never offered, because GitHub's `/releases/latest` cannot see
one.

That is also why the numbers on the page (version, file size, release date) are always real.

---

## Screenshots

<div align="center">
<table>
  <tr>
    <td align="center" width="33%">
      <img src="public/screenshots/unfold_yearly.jpg" alt="Koma Unfold yearly recap" width="220" />
      <br />
      <sub><b>Yearly Unfold</b> — your year in panels</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/screenshots/unfold_monthly.jpg" alt="Koma Unfold monthly digest" width="220" />
      <br />
      <sub><b>Monthly digest</b> — chapters, minutes, highlights</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/screenshots/unfold_milestones.jpg" alt="Koma Unfold milestones" width="220" />
      <br />
      <sub><b>Milestones</b> — streaks, chapters, series, minutes</sub>
    </td>
  </tr>
</table>
</div>

---

## About this repository

The site is a static [Astro](https://astro.build) build with no client framework and no backend.
It deploys as a Cloudflare Worker with static assets from `main`, and a published app release commits
`release.json` so Cloudflare rebuilds it.

Colours are copied from the app rather than invented: the `#050505` / `#F7F2EF` ink box from the
logo and `#7C4DFF` as the only accent, so the site and the reader look like the same product. The
site's editorial type is self-hosted Instrument Sans and JetBrains Mono — no third-party font
requests and no second display face.

<details>
<summary><b>Working on the site</b></summary>

<br />

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run preview  # serve dist/ locally
```

Astro 7 requires Node 22.23.4 or newer. On Windows, a Node 24.14.0 build exits with a libuv
assertion after printing `Complete!`; update Node or use the current release line if you hit it.

### Publishing to Cloudflare Workers Static Assets

Cloudflare's dashboard now routes new static sites through Workers with static assets. The root
`wrangler.jsonc` points the Worker at `./dist`, and `wrangler` is a local dev dependency.

Commit and push `wrangler.jsonc`, then in Cloudflare go to **Workers & Pages → Create application →
From Git repository → Continue with GitHub**, and pick `90377Sednaaa/koma-site`.

| Setting | Value |
| ------- | ----- |
| Project name | `koma-site` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |
| Environment variable | `NODE_VERSION=22` |

Click **Deploy**. The site publishes to `https://koma-site.sedna90377.workers.dev`; a custom
domain can be attached later. Cloudflare rebuilds on every push to `main`.

This repo's `.github/workflows/update-release.yml` fetches the app's Releases API, commits
`public/release.json` to `main`, and Cloudflare rebuilds. It runs on four triggers:

- **schedule** — every three hours. This is the one that cannot break, because it needs no secret:
  the workflow reads the public Releases API with its own `GITHUB_TOKEN`. A release reaches the site
  within three hours on its own.
- **push to `main`** — any other change to the site also refreshes the release data.
- **repository_dispatch `new_release`** — the fast path, seconds after publishing.
- **workflow_dispatch** — run it by hand from the Actions tab.

The fast path is optional. The app repository holds `.github/workflows/notify-site.yml`, which fires
on a published release and sends that dispatch using the `SITE_DISPATCH_TOKEN` secret — a fine-grained
token with `Contents: write` on this repository. **If that secret is missing the notification job
fails, and the site still updates on the next scheduled run.** Create the secret only if the
three-hour wait matters to you.

If the app repo is not `90377Sednaaa/koma-reader`, set the `APP_REPO` repository variable here.

Local builds have no `public/release.json`, so `src/lib/release.ts` falls back to the GitHub API and
then to the offline tag. The browser never calls GitHub: `src/scripts/site.ts` reads the same-origin
`/release.json` instead.

Link targets and site metadata live in `src/consts.ts`. Keep `SITE.url` there in sync with `site`
in `astro.config.mjs`; both only affect canonical and Open Graph URLs. Internal links and public
assets go through `sitePath()`, so a base can be added later without rewriting components.

Screenshots and the logo are **copies** from the app repo — re-copy them when the brand mark or the
Unfold captures change:

```bash
cp ../koma-reader/assets/logo/{koma_mark.svg,koma_logo.svg,Koma.png} public/logo/
cp ../koma-reader/screenshots/*.jpg public/screenshots/
```

`npm run og` regenerates `public/og.png`.

</details>

---

## Credits & License

- Koma is inspired by and compatible with [Mihon](https://github.com/mihonapp/mihon) extension and
  `.tachibk` backup formats.
- The website is licensed under the [Apache License 2.0](https://github.com/90377Sednaaa/koma-reader/blob/main/LICENSE),
  same as the app.
