import { type DocPage, h2, h3, p, ul, steps, callout, code, table } from './types';

const localSource: DocPage = {
  slug: 'guides/local-source',
  group: 'Guides',
  title: 'Local source',
  description: 'Read .cbz, .zip, and image folders offline with Koma\'s built-in Local source — no extensions or account needed.',
  blocks: [
    h2('what-local-source-does', 'What Local source does'),
    p('**Local source** is built into Koma and works out of the box, even with zero extensions installed. It scans a folder you choose and reads `.cbz` archives, `.zip` archives, and folders of image files entirely offline.'),
    p('Local source is the default source in Koma. Local titles live in the same library, support categories, reading history, reading stats, Koma Unfold, and `.tachibk` backups alongside extension titles.'),

    h2('folder-structure', 'Folder structure'),
    p('Local source expects one folder per series, with chapters inside it as `.cbz` / `.zip` archives or subfolders of images:'),
    code(
      `<your-manga-folder>/
  <Series Title>/
    cover.jpg              (optional series cover)
    Chapter 01.cbz         (.cbz or .zip archive)
    Chapter 02.zip
    Chapter 03/            (or a folder of images)
      001.jpg
      002.png
      003.webp`,
      'Folder layout',
    ),
    ul(
      '**One level of series folders:** Each immediate subfolder of your chosen root folder is treated as a series title (its name becomes the title name).',
      '**Chapter sorting:** Archives and chapter folders are sorted in natural order (`Chapter 2` before `Chapter 10`).',
      '**Hidden folders skipped:** Folders starting with `.` (such as `.thumbnails`) are ignored.',
      '**Optional cover:** Name a cover image `cover.jpg` inside the series folder, or let Koma resolve a page image.',
    ),

    h2('choosing-a-folder', 'Choosing and rescanning your folder'),
    steps(
      'Go to **Profile → Data & storage → Local manga** (or tap **Open Local Manga** on the Home onboarding card).',
      'Tap the **Choose folder** icon (folder icon in the top-right corner) to pick a directory on your phone or SD card.',
      'After copying new `.cbz` files into that folder from your computer or file manager, open Local manga and tap **Rescan folder** (the refresh icon).',
    ),
    callout(
      'tip',
      'Pick a shared folder, not app-private storage',
      'By default Local source points at a `local_manga` directory inside Koma\'s private app documents directory, which other apps cannot write to. Use **Choose folder** to select a shared location such as `Documents/Koma` or `Manga` so you can copy files in from a file manager — and so the files survive uninstalling Koma.',
    ),

    h2('creating-cbz-archives', 'Making a CBZ archive'),
    p('A `.cbz` file is simply a ZIP archive of page images with a `.cbz` extension. Inside the archive, name pages with leading zeros (`001.jpg`, `002.jpg`) so pages sort correctly inside the chapter.'),
    steps(
      'Put all page images for one chapter into one folder.',
      'Include a `ComicInfo.xml` file in the root of the archive if you want metadata such as series, title, or writer embedded — Koma supports `ComicInfo.xml` metadata.',
      'Zip the contents (on Windows: select the files, then **Send to → Compressed (zipped) folder**). Make sure images sit at the root of the zip, not inside another nested folder.',
      'Rename the resulting `.zip` file to `.cbz`.',
      'Move the `.cbz` into `<your-manga-folder>/<Series Title>/` and run **Rescan folder** in Koma.',
    ),

    h2('offline-and-storage-behavior', 'Offline behavior and caches'),
    p('Local source never makes network requests to fetch local chapters. Opening a local chapter extracts or reads pages through Koma\'s image pipeline; extracted page cache can be cleared safely from **Data & storage → Clear reader cache** because pages are read again from your `.cbz` on demand.'),
    p('If you move your manga folder to a new directory later, pick the new folder with **Choose folder**. Titles matched by series folder name keep their place, and deleting leftover duplicates from Library is safe when removing old paths.'),

    h2('local-source-backups', 'Backing up local titles'),
    p('`.tachibk` exports use the shared Local source ID so Mihon-compatible readers recognize local entries. Always keep your `.cbz` archives in their folder when restoring to a new device — `.tachibk` saves your reading state for local titles, not the image files themselves.'),
  ],
};

const readerSettings: DocPage = {
  slug: 'guides/reader-settings',
  group: 'Guides',
  title: 'Reader settings',
  description: 'Tune reading direction, spreads, page-turn feel, color filters, and controls to your exact reading style.',
  blocks: [
    h2('global-vs-per-title', 'Global defaults and per-series overrides'),
    p('Koma keeps a global set of reader defaults and lets individual titles override them. Change global defaults in **Settings → Reader settings** or **Profile → Reader Settings**; open a chapter and tap the screen to open the in-reader settings panel for per-series adjustments.'),
    p('Your last reading mode for a series is remembered, and Vertical mode saves your real position so reopening a chapter resumes where you left off instead of jumping back to page 1.'),

    h2('reading-mode-and-layout', 'Reading mode and layout'),
    table(
      ['Setting', 'Options', 'Notes'],
      [
        ['**Reading mode**', 'Left-to-Right, Right-to-Left, Vertical (webtoon strip)', 'LTR and RTL are paged; Vertical is a continuous strip for webtoons and manhwa.'],
        ['**Double-page spreads**', 'Off, Smart Pan, Split Halves', 'Controls how wide double-page artwork behaves on phones and tablets.'],
        ['**Border crop**', 'On / Off (auto border crop)', 'Trims page margins automatically so artwork fills more of the screen.'],
        ['**Scale type & background**', 'Scale options + reader background color', 'Background color is painted on frame 0 so opening a chapter does not flash.'],
        ['**Vertical page gap**', 'Slider (default 0)', 'Spacing between images in Vertical / webtoon strip mode.'],
      ],
    ),

    h2('page-turn-feel', 'Page-turn feel'),
    p('Paged modes offer three presets for swipe physics and tap turns. All three are available in both Reader Settings and **Profile → Reader Settings**:'),
    table(
      ['Preset', 'Settle floor', 'Velocity scaling', 'Tap turn duration', 'Character'],
      [
        ['**Smooth** (default)', '340 ms', '4.5×', '360 ms', 'Cushioned settle with a slightly longer tap transition.'],
        ['**Balanced**', '240 ms', '4.0×', '260 ms', 'Middle ground between cushioned and immediate.'],
        ['**Snappy**', '16 ms', '4.0×', '200 ms', 'Near-instant release with short tap transitions.'],
      ],
    ),
    p('Very fast flicks measure travel from raw touch down to touch up (matching AndroidX ViewPager behavior), so quick 1–2 frame swipes right after opening a chapter turn cleanly instead of snapping back.'),

    h2('gestures-and-controls', 'Gestures, taps, and volume keys'),
    ul(
      '**Tap paging** and **Invert taps** control whether tapping screen zones turns pages and which direction they move.',
      '**Tap zone layout** and **Controls zone** adjust where taps turn pages versus toggling reader chrome.',
      '**Controls tap sensitivity** tunes how easy it is to tap the edge of the reader without turning a page by accident.',
      '**Volume paging** turns pages with hardware volume keys; **Invert volume** flips which key goes forward.',
      '**Double-tap zoom** and **Double-tap zoom speed** set magnification and animation on double tap.',
      '**Auto-scroll speed** runs from 0.5× to 5.0× (default 1.5×) for hands-free reading.',
    ),

    h2('color-and-comfort', 'Color filters and late-night comfort'),
    p('Use the reader settings sheet to apply a **color filter** to soften bright pages, plus **Dim** (darkens the page layer without changing system brightness) and **Warmth** (shifts colors warmer for low-light reading). Pair these with **Pure black dark mode** in Appearance for OLED screens at night.'),

    h2('prefetch-and-downloads', 'Prefetching and downloads in the reader'),
    ul(
      '**Prefetch ahead:** How many pages Koma prepares before you swipe to them. Adjustable from **2 to 12** pages (default **5**), and automatically scaled to the active image-cache budget.',
      '**Preload next on Wi-Fi only:** Restricts background page preloading to Wi-Fi.',
      '**Auto-download next chapter** and **Auto-download Wi-Fi only:** Queues the next chapter for offline reading while you finish the current one (skipped automatically during Incognito mode).',
      '**Continuous chapter chain:** Neighbour chapters warm in the background so swiping across chapter boundaries pages through one continuous list rather than remounting the reader.',
    ),

    h2('hud-and-screen', 'Display indicators and screen behavior'),
    table(
      ['Setting', 'Default', 'What it controls'],
      [
        ['**Show page number**', 'On', 'Displays the current page counter.'],
        ['**Show battery / Show clock**', 'Off', 'Overlays battery and time inside the reader HUD.'],
        ['**Keep screen on**', 'On', 'Prevents Android from sleeping mid-chapter.'],
        ['**Orientation lock**', 'Off / system', 'Locks portrait or landscape for the session.'],
        ['**Display cutout**', 'On', 'Allows pages to draw into punch-hole / notch areas.'],
        ['**Page transitions / Always show chapter transition**', 'On', 'Controls animation between pages and Previous / Finished panels at chapter boundaries.'],
      ],
    ),
    p('Koma avoids locking high-refresh-rate display modes so Android LTPO panels can adapt dynamically, and reader top/bottom bars use clean opaque dark surfaces while reading instead of live backdrop blurs.'),
  ],
};

const unfold: DocPage = {
  slug: 'guides/unfold',
  group: 'Guides',
  title: 'Koma Unfold',
  description: 'Your year in panels — yearly story recaps, monthly digests, milestone badges, and reading stats computed on your phone.',
  blocks: [
    h2('what-is-unfold', 'What Koma Unfold is'),
    p('Koma Unfold turns your on-device reading log into a personal reading journal and yearly recap: **"Your year in panels."** Everything is computed strictly on your device from local reading logs — no cloud analytics service processes your habits.'),
    p('You can open Koma Unfold straight from the **Koma Unfold** banner on the outside of the **Profile** hub. It is never buried inside Settings.'),

    h2('yearly-stories', 'Yearly Unfold stories'),
    p('Yearly Unfold presents your year as an animated, swipeable story sequence (tap or swipe through panels, with a shareable summary card at the end). Depending on what you read during the year, it covers:'),
    ul(
      'Total chapters read and series explored',
      'Your top titles and top genres',
      'Reading personas based on your habits',
      'A shareable summary card you can save or send without sharing raw account data',
    ),

    h2('monthly-digests', 'Monthly Unfold digests'),
    p('Monthly digests break your year down month by month so you do not have to wait until December to look back:'),
    ul(
      'Chapters read and estimated reading time for that month',
      'Active reading days',
      'Top series of the month',
      '**Reading Highlights** such as *The Midnight Binger* and your longest streak',
    ),

    h2('milestones', 'Milestones'),
    p('Milestones are collectible badges unlocked as your reading log grows — for chapters read, series read, minutes spent reading, and reading streaks across the year. Open Unfold and switch to the Milestones view to see earned and upcoming badges.'),

    h2('reading-stats-and-history', 'Reading stats and Reading History'),
    p('Separate from Unfold\'s story cards, Koma keeps practical reading logs on Profile:'),
    ul(
      '**Profile → Reading stats:** Streaks, totals, and activity heatmaps. Day bucketing uses local calendar days so daylight-saving time changes do not drop heatmap cells or break streaks.',
      '**Profile → Reading history:** Chapters grouped by day with session durations. Tap the **play** icon on an entry to launch straight into that chapter (or open the title page if its source is unavailable).',
    ),

    h2('incognito-and-unfold', 'Incognito mode and what happens to recaps'),
    p('When **Incognito mode** is on (Profile hub), Koma skips recording new reading history and progress while you read. Those sessions do not appear in Reading History or feed your Unfold recaps — which is the point of incognito.'),
    callout(
      'tip',
      'Include History when backing up Unfold data',
      'Unfold is calculated from your saved reading log. On **Backup & restore**, leave **History** and **Local progress** checked when exporting if you want your streaks and year-in-panels stats to survive moving to a new phone.',
    ),
  ],
};

const privacySecurity: DocPage = {
  slug: 'guides/privacy-security',
  group: 'Guides',
  title: 'Privacy & security',
  description: 'App Lock, Secure screen, Incognito mode, DNS over HTTPS, and the network boundaries Koma enforces.',
  blocks: [
    h2('local-first-baseline', 'The local-first baseline'),
    p('Koma has no user accounts, no cloud backend, no ads, and no telemetry. Library state, reading progress, and history live in a local SQLite database (`koma_store_v1.db`, WAL mode) in private storage on your device.'),
    p('Two Android manifest protections are set on release builds: `allowBackup="false"` (Android Auto Backup does not silently copy Koma\'s private data to your Google account) and `usesCleartextTraffic="false"` (plain HTTP traffic is blocked by the platform).'),

    h2('incognito-mode', 'Incognito mode'),
    p('Toggle **Incognito mode** on the **Profile** hub for a one-tap switch. While global Incognito is active, Koma:'),
    ul(
      'Pauses saving chapter progress and reading history entries',
      'Skips auto-downloading the next chapter while reading',
    ),
    p('Incognito is Koma\'s single top-level privacy toggle on the Profile hub. Turn it off when you want progress tracking to resume.'),

    h2('app-lock', 'App Lock (biometric and PIN)'),
    p('App Lock requires biometric verification or your device PIN / credential to open Koma, and blurs content when switching apps. Configure it from Settings (App Lock rows and **App lock timeout** under General settings).'),
    ul(
      'Supports `BIOMETRIC_WEAK | DEVICE_CREDENTIAL` so device PIN fallback works on compatible devices.',
      'The **Lock timeout** setting controls how quickly Koma locks again after going to the background.',
      'Opening Android Settings while unlocked does not bounce-lock the session.',
      'If biometric hardware is unavailable or locked out, recover through system device-credential verification.',
    ),

    h2('secure-screen', 'Secure screen'),
    p('The **Secure screen** option in Settings applies Android\'s secure window flag so screenshots, screen recordings, and recent-apps previews are blocked on Koma\'s screen. Three modes are supported:'),
    table(
      ['Mode', 'Behavior'],
      [
        ['**Off**', 'Screenshots are allowed everywhere.'],
        ['**Always**', 'Secure window protection is active across Koma.'],
        ['**Incognito only**', 'Secure protection turns on automatically whenever global Incognito is on or any extension has incognito enabled.'],
      ],
    ),
    p('Turn Secure screen on before taking screenshots of settings, and remember to turn it back to **Off** afterwards — Android blocks screenshots of a secure window by design.'),

    h2('network-privacy', 'DNS over HTTPS and WebView cookies'),
    ul(
      '**DNS over HTTPS** (Settings → Advanced) can be set to **Off** (system DNS), **Cloudflare** (`1.1.1.1`), **Google** (`8.8.8.8`), or **AdGuard** (`94.140.14.14`).',
      '**Clear cookies & WebView data** (Settings → Advanced) resets extension logins and Cloudflare cookies. Use it when an extension\'s web session is stuck or corrupted — it signs you out of those extension web sessions.',
    ),

    h2('extension-trust-boundary', 'What Koma can and cannot protect you from'),
    callout(
      'warning',
      'Extensions are third-party code',
      'Koma verifies the SHA-256 signing certificate of extension APKs before loading them, but once loaded, an extension makes its own network requests to the websites it targets. Koma cannot see or filter all traffic an extension performs. Only install extension APKs and repositories from publishers you trust.',
    ),
    p('On the site and in the browser, Koma never calls GitHub from client-side scripts for release info — pages fetch only same-origin `/release.json` and `/search-index.json`.'),

    h2('log-redaction', 'Crash log privacy'),
    p('Exported crash logs go through automatic redaction before sharing. Koma strips bearer tokens, cookies, JWTs, secrets, URL paths and query strings, and device file paths so logs are safer to attach to a public bug report. Always glance over any log file yourself before posting it.'),
  ],
};

export const READER_GUIDE_PAGES: DocPage[] = [localSource, readerSettings, unfold, privacySecurity];
