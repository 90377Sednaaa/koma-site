import { SITE } from '../../consts';
import { type DocPage, h2, p, ul, steps, callout, table } from './types';

const extensionsFaq: DocPage = {
  slug: 'faq/browse/extensions',
  group: 'FAQ',
  title: 'Extensions',
  description: 'How Mihon-compatible extensions work in Koma, how to add repositories, and why signature checks block some APKs.',
  blocks: [
    h2('what-are-extensions', 'What are extensions in Koma?'),
    p('Extensions are standard Mihon-compatible extension APKs that add online content sources to Koma. Koma hosts them in-process using its Kotlin `MihonExtensionManager` and includes WebView session handling so sources that rely on browser cookies can work. **Koma ships with zero extensions pre-installed.**'),

    h2('how-to-add-a-repository', 'How do I add an extension repository?'),
    steps(
      'Open **Profile → Extensions** and switch from **Installed (n)** to the **Discover** tab.',
      'Paste a repository URL into the repository URL field (formats such as an `https://.../index.pb` or repository directory URL work) and tap **Add**.',
      'Read the confirmation dialog, which shows the repository host, and confirm only if you trust that source.',
      'Once indexed, find available extensions in Discover, check their language, and install the ones you want.',
    ),
    p('Koma also accepts `tachiyomi://add-repo?url=...` and `mihon://add-repo?url=...` deep links opened from a browser. Every path goes through the same explicit confirmation — Koma never adds a repository from a link without asking.'),
    p('If Discover shows nothing, you have not added a repository yet (the list starts empty). Accepted index files include `index.pb`, `index.min.json`, `index.json`, and sibling `repo.json` metadata.'),

    h2('where-to-find-repositories', 'Where can I find extension repository URLs?'),
    p('Koma does not publish, link to, or recommend third-party extension repositories, and the community forums and issue tracker do not allow sharing them either. You must obtain repository URLs from third-party publishers yourself and decide whether you trust them. Remember that an extension repository is a standing source of installable code.'),

    h2('signature-verification', 'How does signing-certificate verification work?'),
    p('Koma records SHA-256 signing-certificate fingerprints for repository packages and verifies them before loading or installing APKs. The native installer also checks that an APK\'s package name matches the expected package and refuses version downgrades.'),
    ul(
      '**Normal updates from the same repository** carry the same certificate and install cleanly.',
      '**Switching to a different repository for the same extension** often fails because a different publisher signs with a different key.',
      '**Installing APKs downloaded from random mirrors** is blocked if their certificate fingerprint does not match. Do not bypass signature warnings for untrusted APKs.',
    ),
    callout(
      'info',
      'Migrating before switching extension publishers',
      'If you must replace an extension signed by a different key, migrate its library titles to another source first so chapter progress and bookmarks transfer cleanly, then uninstall the old extension. See [Source migration](/docs/guides/source-migration/).',
    ),

    h2('updating-extensions', 'How do I update installed extensions?'),
    p('The **Installed (n)** tab on the Extensions screen shows a badge count when updates are pending, includes extension update notifications, and provides an **Update all** action. Extension Info screens show the repository display name and per-extension settings (`Extension preferences`).'),

    h2('extension-settings-and-webview', 'Extension settings, language filters, and WebView logins'),
    p('Open **Extension Info** for an installed extension to change its source preferences, clear session data, or open its WebView. To narrow which source languages appear in pickers, open **Settings → Enabled languages** (this filters content source languages, not Koma\'s menu language).'),

    h2('offline-and-uninstalled-extensions', 'What happens to my library if I uninstall an extension?'),
    p('Saved titles remain in your local library database, marked with a missing/uninstalled source badge so you know why chapters cannot be fetched from them. Reinstall the same extension or run [Migrate library](/docs/guides/source-migration/) to move those entries to a working source.'),
  ],
};

const localSourceFaq: DocPage = {
  slug: 'faq/browse/local-source',
  group: 'FAQ',
  title: 'Local source',
  description: 'Common questions about reading CBZ, ZIP, and image folders offline from your phone.',
  blocks: [
    h2('formats-supported', 'What formats does Local source support?'),
    p('Local source reads `.cbz` archives, `.zip` archives, and plain folders of images (`.jpg`, `.jpeg`, `.png`, `.webp`). It also reads `ComicInfo.xml` metadata inside CBZ archives. For a full walkthrough, see the [Local source guide](/docs/guides/local-source/).'),

    h2('need-extensions-for-local', 'Do I need extensions or internet for Local source?'),
    p('Neither. Local source is built into Koma, works without adding any extension repository, and opens files offline. It is the default source when you first launch Koma.'),

    h2('why-files-not-appearing', 'Why aren\'t my CBZ files showing up?'),
    ul(
      '**Check the nesting:** Local source expects `Root folder / Series Name / Chapter.cbz` (or chapter subfolders). Loose `.cbz` files placed directly in the root without a series subfolder will not appear as series.',
      '**Rescan:** Tap the **Rescan folder** refresh icon on the Local manga screen after copying new files.',
      '**Hidden folders:** Any folder whose name starts with `.` is skipped.',
      '**Right folder selected:** Confirm the path shown on Local manga is the folder you copied files into using the **Choose folder** icon.',
    ),

    h2('moving-cbz-into-koma-folder', 'Where do I put CBZ files if I used the default folder?'),
    p('Without changing settings, Local source uses a `local_manga` folder inside Koma\'s private app documents directory. Because Android hides app-private folders from most file managers, tap **Choose folder** on the Local manga screen and select a folder in shared storage (like `Documents` or a folder you create named `Manga`) where you can freely copy files.'),

    h2('can-mihon-read-same-files', 'Can I share the same local manga folder between Mihon and Koma?'),
    p('Yes, as long as both point at the same folder structure on shared storage. Koma follows the standard Mihon-style `<Series>/<Chapter.cbz>` layout and uses the shared Local source identity in `.tachibk` backups. Point each app at the folder separately.'),
  ],
};

const downloadsFaq: DocPage = {
  slug: 'faq/downloads',
  group: 'FAQ',
  title: 'Downloads',
  description: 'Queue chapters for offline reading, control Wi-Fi rules and auto-download, and clean up storage safely.',
  blocks: [
    h2('how-to-download-chapters', 'How do I download chapters for offline reading?'),
    p('Open a title\'s chapter list and use the download action on chapters or use multi-select / download-all controls to queue them. Watch active jobs on the **Download queue** screen (**Profile → Download queue**), which shows active and paused counts, progress notifications, and a shortcut to download settings.'),

    h2('download-settings', 'Where are download settings?'),
    p('Download preferences are unified under **Settings → Downloads** (with a quick shortcut inside the Download Queue):'),
    table(
      ['Setting', 'What it does'],
      [
        ['**Wi-Fi only**', 'Pauses chapter downloads while on mobile data so downloads only run on Wi-Fi.'],
        ['**Auto-download next chapter** (auto-download ahead)', 'Automatically queues the next unread chapter while you read — respects Wi-Fi-only rules and Incognito mode.'],
        ['**Keep last read chapters**', 'Controls automatic cleanup of older downloaded chapters once you have read past them, keeping only a small buffer on disk.'],
        ['**Parallel page downloads**', 'Controls how many pages download at once per image host (found in Settings).'],
      ],
    ),

    h2('where-downloads-live', 'Where are downloaded chapters stored?'),
    p('Koma stores downloaded chapters in its private app documents directory under `downloads/`. That keeps them tidy and protected from other apps, and Local source can read them without re-importing. Because they are in private app storage, Android deletes downloaded chapters if you **uninstall** Koma or clear its app data from system Settings.'),

    h2('offline-chapter-rules', 'Which chapters open when I have no internet?'),
    p('Chapters that finished downloading — and any files read through Local source — open offline without network errors. Opening an undownloaded chapter offline takes you to a clear offline state screen. In-progress downloads resume when a usable connection returns.'),

    h2('global-downloaded-only-toggle', 'Is there a global “Downloaded only” switch?'),
    p('There is a per-title **Downloaded only** filter in chapter view options and library filter support, plus the top-level **Incognito mode** toggle on Profile. A single global "Downloaded only" toggle on the Profile hub was intentionally left out in favor of per-title filters and Incognito as the sole top-level switch.'),

    h2('deleting-downloads-safely', 'How do I free up space without losing my library?'),
    p('Deleting downloaded chapters from the Download queue or a title\'s chapter list removes image files only — it never removes the saved title, bookmarks, or reading history from your library. Also see [Storage FAQ](/docs/faq/storage/) for clearing caches.'),
  ],
};

const readerFaq: DocPage = {
  slug: 'faq/reader',
  group: 'FAQ',
  title: 'Reader',
  description: 'Paged and webtoon modes, double-page spreads, page-turn presets, per-series settings, and Koma expressions.',
  blocks: [
    h2('reading-modes', 'What reading modes does Koma have?'),
    p('Koma supports **Left-to-Right** (paged), **Right-to-Left** (paged manga direction), and **Vertical / Webtoon** (continuous vertical strip) modes. Each series remembers its reading mode and supports per-series reader overrides so changing one title does not have to disturb your defaults.'),

    h2('double-page-spreads', 'How do double-page spreads work?'),
    p('In paged mode you can choose **Off**, **Smart Pan**, or **Split Halves** for spread mode. Smart Pan treats wide spreads with a pan transition, while Split Halves displays a wide landscape image as two sequential pages (useful on narrow phone screens).'),

    h2('page-turn-feel', 'Why does page turning feel too slow or too fast?'),
    p('Open **Reader Settings** (in the reader or **Profile → Reader Settings**) and pick a **Page-turn feel** preset: **Smooth** (default cushioned), **Balanced**, or **Snappy**. The exact physics numbers for each preset are listed in the [Reader settings guide](/docs/guides/reader-settings/).'),

    h2('webtoon-resume-position', 'Does vertical webtoon mode remember my page?'),
    p('Yes. Vertical mode saves the real page index through live viewport hit-testing rather than estimating from cumulative image heights, so reopening a webtoon chapter resumes where you stopped — and switching between Vertical and Horizontal preserves your place across sessions.'),

    h2('koma-expressions', 'What are Koma expressions and how do I hide them?'),
    p('**Koma expressions** are the mascot illustrations Koma shows for loading, finishing, and previous-chapter panels and empty states (three randomly chosen static loading illustrations are part of the set). To hide mascots while keeping the Koma brand mark, toggle off **Koma expressions** in **Appearance**.'),

    h2('late-night-reading', 'How do I make pages comfortable to read at night?'),
    ul(
      'Turn on **Pure black dark mode** in Appearance for a true `#000000` AMOLED background.',
      'In the reader settings sheet, adjust **Dim**, **Warmth**, and the **color filter** to soften bright white pages.',
      'Keep **Keep screen on** enabled (on by default) so the screen does not lock mid-chapter.',
    ),

    h2('settings-not-sticking', 'Why do my reader changes only affect some titles?'),
    p('Per-series overrides take priority over global defaults on titles where you customized reader settings in the chapter. Reset per-series settings on that title (or change them from **Reader Settings**) if you want the global preset to apply.'),
  ],
};

const settingsFaq: DocPage = {
  slug: 'faq/settings',
  group: 'FAQ',
  title: 'Settings',
  description: 'Find settings fast, customize appearance and accent colors, and understand privacy and advanced options.',
  blocks: [
    h2('settings-search', 'Can I search settings instead of browsing menus?'),
    p('Yes. **Settings Search** indexes setting labels so you can jump straight to options like Lock timeout, DNS over HTTPS, or Wi-Fi only without remembering which hub row they live under.'),

    h2('appearance-options', 'What can I customize in Appearance?'),
    ul(
      '**Theme:** Light, Dark, and **Pure black dark mode** (true black AMOLED base).',
      '**Custom accent color:** Pick an accent color with a color picker to replace the default primary tint — switches use white active thumbs on accent tracks.',
      '**Adaptive / Dynamic cover theme:** Tint manga details and reader chrome from cover art, with selectable **Cover palette style**.',
      '**Date format** and **Koma expressions** toggles.',
      'Shimmer loading skeletons adapt to Light, Dark, and AMOLED themes and respect Reduced Motion.',
    ),

    h2('primary-source-and-languages', 'What are Primary source, Enabled languages, and Manga Preferences?'),
    ul(
      '**Primary source:** Chooses the default source used when searching or opening sources from Home.',
      '**Enabled languages:** Filters extension sources by content language (English, Spanish, French, Japanese, and more). Choosing specific languages hides sources in other languages from source pickers. This is a content-source filter — Koma\'s own interface labels remain in English.',
      '**Manga Preferences:** Chooses what metadata and controls show while browsing and viewing manga.',
    ),

    h2('privacy-security-settings', 'Which settings control privacy and security?'),
    ul(
      '**App Lock** with biometric/PIN and **Lock timeout**.',
      '**Secure screen** modes: Off, Always, or Incognito only.',
      '**DNS over HTTPS** (Off, Cloudflare, Google, AdGuard) and **Parallel page downloads**.',
      '**Clear cookies & WebView data** in Settings → Advanced to reset extension logins and Cloudflare state.',
      '**Crash & Error Logs** in Settings → Advanced to view locally recorded errors.',
    ),
    p('Details on each security feature are in the [Privacy & security guide](/docs/guides/privacy-security/).'),

    h2('settings-in-backups', 'Are settings restored from backups?'),
    p('Backups can include extension settings (and Koma preferences in supported backup flows) via the export checklist on the **Backup & restore** screen. Review which boxes are ticked before applying a restore if you have carefully tuned settings on your current device.'),
  ],
};

const storageFaq: DocPage = {
  slug: 'faq/storage',
  group: 'FAQ',
  title: 'Storage',
  description: 'What lives on your phone, what clearing caches removes, and how to keep data safe across uninstalls.',
  blocks: [
    h2('where-data-lives', 'Where does Koma store my data?'),
    table(
      ['Data', 'Location on device', 'Survives uninstall?'],
      [
        ['Library, bookmarks, progress, history, downloads index', 'SQLite database `koma_store_v1.db` in private app storage', '**No** — export a backup first'],
        ['Downloaded chapter images', 'App-private documents directory under `downloads/`', '**No**'],
        ['Tracker tokens and sessions', 'Android Keystore-backed secure storage', '**No** — sign in again after reinstall'],
        ['Local source archives (default path)', 'Private app documents `local_manga/` unless you chose another folder', 'Only if moved to a shared folder you picked'],
        ['Local source archives (custom folder)', 'The folder you picked via **Choose folder** (e.g. `Documents/Koma`)', '**Yes** — they are normal files outside app-private storage'],
        ['Automatic backup snapshots (custom folder)', 'The backup folder you selected with **Change**', '**Yes** when stored in a shared folder'],
      ],
    ),

    h2('data-and-storage-screen', 'What does Profile → Data & storage show?'),
    p('**Data & storage** is your one-stop hub for space and files:'),
    ul(
      '**Downloaded manga** — summary of downloaded chapters and total bytes.',
      '**Local manga** — opens the Local source browser for `.cbz`, `.zip`, and image folders.',
      '**Clear cover cache**, **Clear reader cache**, and **Clear HTTP & page cache** — each showing how much space it occupies.',
      '**Backup & restore** — export or restore your library and manage automatic snapshots.',
    ),

    h2('is-clearing-caches-safe', 'Is clearing caches safe?'),
    p('Yes. Clearing cover cache, reader page cache, or HTTP/page cache removes temporary copies that Koma can rebuild from your local archives, downloads, or online sources on demand. **Clearing cache does not delete your saved library, categories, reading progress, or settings.** The first open of a remote chapter after clearing reader cache may take a moment to re-decode or re-fetch pages.'),

    h2('freeing-up-space', 'How can I reclaim space from downloaded manga?'),
    p('Use **Keep last read chapters** cleanup in **Settings → Downloads** so older read chapters do not pile up, or delete specific chapters from the Download queue / title chapter list. Also consider moving large local `.cbz` collections to an SD card or shared folder rather than keeping everything inside app-private storage.'),

    h2('android-auto-backup', 'Does Android automatically back up Koma to Google Drive?'),
    p('No. Koma sets `android:allowBackup="false"` in its Android manifest on purpose so your private reading database and downloaded files are not silently copied into Google\'s cloud backup. To move devices safely, use Koma\'s explicit **Backup & restore** export and save the `.tachibk` file yourself.'),

    h2('database-upgrades', 'Will a Koma update wipe my database?'),
    p('No. Koma upgrades over existing installs migrate the local SQLite database forward (currently schema v8 with `PRAGMA foreign_keys = ON`, cascade-safe download upserts, and a partial unread-chapter index). Every official release is tested by installing the release candidate over an existing CI-signed build before publishing, specifically to confirm library data and migrations survive.'),
  ],
};

export const FAQ_B_PAGES: DocPage[] = [
  extensionsFaq,
  localSourceFaq,
  downloadsFaq,
  readerFaq,
  settingsFaq,
  storageFaq,
];
