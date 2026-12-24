import { SITE, TRACKERS, DOCS_PATH } from '../../consts';
import { type DocPage, h2, h3, p, ul, steps, callout, code, table, tabs } from './types';

const gettingStarted: DocPage = {
  slug: 'guides/getting-started',
  group: 'Guides',
  title: 'Getting started',
  description: 'Install Koma, open your first local archive or source, and set up a library you actually own.',
  blocks: [
    h2('installation-guide', 'Installation guide'),
    h3('downloading-koma', 'Downloading Koma'),
    steps(
      `Open the [Download page](/download/) and pick **arm64-v8a** for almost every modern Android phone.`,
      'After the download finishes, open the `.apk` file from your browser or file manager.',
      'If Android asks, allow **Install unknown apps** for the app you opened the file with, then confirm the install.',
    ),
    p(`Koma requires **Android ${SITE.minAndroid} or later**. Pre-built releases are signed by CI and published with a \`SHA256SUMS.txt\` checksum file.`),

    h3('keeping-koma-updated', 'Keeping Koma updated'),
    p('Koma checks GitHub for new releases in the background (throttled to once every 12 hours) and also lets you check by hand. Go to **Profile → About Koma → Check for updates**. The full-screen **What\'s New** page shows the release notes and includes a **Skip this version** option if you prefer to stay on your current build.'),
    p('You can also download any release directly from [GitHub Releases](' + SITE.releasesUrl + '). Only releases published by GitHub Releases are offered to users — draft releases are never shown.'),

    h2('first-launch', 'What you see on first launch'),
    p('Koma has no login wall and no account system. It opens straight into the main shell with four bottom tabs: **Home · Library · Updates · Profile**.'),
    p('Until you install an extension, Koma shows an onboarding card on Home with two buttons: **Open Local Manga** and **Add Extension Repository**. Either one works without creating an account or turning off privacy protections.'),

    h2('adding-sources', 'Adding sources'),
    p('Koma is a reader client. It hosts no manga, ships with no built-in site scrapers, and starts with an empty extension repository list. You bring your own files or choose your own sources:'),
    tabs('Ways to add content', [
      {
        label: 'Local source',
        text: 'Read `.cbz`, `.zip`, or folders of images already on your phone. Open Local Manga from the Home onboarding card, or go to Profile → Data & storage → Local manga. Point Koma at a folder you can reach from other apps so it stays easy to add files.',
        link: { label: 'Read the Local source guide', href: '/docs/guides/local-source/' },
      },
      {
        label: 'External repositories',
        text: 'Open Profile → Extensions and switch to the Discover tab to add a third-party Mihon extension repository URL yourself. Koma shows the repository host in a confirmation dialog before anything is added, and verifies extension APK signing certificates.',
        link: { label: 'Extension FAQ', href: '/docs/faq/browse/extensions/' },
      },
      {
        label: 'Repo deep links',
        text: 'Links using the `tachiyomi://add-repo?url=...` or `mihon://add-repo?url=...` scheme open Koma and show the same explicit confirmation dialog. Koma never adds a repository silently from a link.',
        link: { label: 'Getting started troubleshooting', href: '/docs/guides/troubleshooting/common-issues/' },
      },
    ]),
    callout(
      'info',
      'Zero bundled sources is a guarantee',
      'Koma starts with an empty repository list (`[]`) and ships with no built-in online sources. Issues or pull requests that link to, recommend, or request extension repositories or built-in scrapers are closed under the project\'s content policy.',
    ),

    h2('adding-series-to-library', 'Adding series to your library'),
    steps(
      'On **Home**, tap **Discover** on the Feed ⇄ Discover toggle, or switch to a source from your source picker.',
      'Browse **Popular** or **Latest**, use the **Filter** pills on a source, or type a title into search. Use **Enabled languages** in Settings to filter which source languages appear.',
      'Open a title to read its synopsis, genres, and chapter list.',
      'Tap the save / **Add to library** action to put it in **Library**. Pick categories and a reading status to keep your shelves tidy.',
    ),
    p('Once titles are in your library, swipe between **Feed** and **Discover** on Home. Feed keeps **Continue Reading** plus up to 20 reorderable Popular, Latest, and saved-search rails.'),

    h2('recommended-next-steps', 'Recommended next steps'),
    ul(
      `Connect **AniList**, **MyAnimeList**, **Kitsu**, or **MangaUpdates** in [Tracking](/docs/guides/tracking/) if you want progress synced to your accounts.`,
      `Turn on automatic local backups in [Backups](/docs/guides/backups/) so a lost phone does not wipe your reading history.`,
      'Set **Appearance** (Light, Dark, or Pure black dark mode, plus a custom accent color) to match how you read at night.',
      `Learn [Reader settings](/docs/guides/reader-settings/) to tune reading direction, page-turn feel, double-page spreads, and tap zones.`,
    ),
  ],
};

const tracking: DocPage = {
  slug: 'guides/tracking',
  group: 'Guides',
  title: 'Tracking',
  description: 'Link AniList, MyAnimeList, Kitsu, and MangaUpdates at the same time and keep progress on your own terms.',
  blocks: [
    h2('supported-trackers', 'Supported trackers'),
    p('Koma supports four trackers at once, with zero build configuration and no client secrets baked into your setup:'),
    table(
      ['Tracker', 'Sign-in method', 'Notes'],
      [
        [`[AniList](${TRACKERS.anilist})`, 'OAuth (Implicit Grant, `koma://anilist`)', 'Supports one-tap library import and AniList metadata enrichment.'],
        [`[MyAnimeList](${TRACKERS.myanimelist})`, 'OAuth2 PKCE (`koma://mal`)', 'Uses Koma\'s public OAuth client ID out of the box.'],
        [`[Kitsu](${TRACKERS.kitsu})`, 'Password grant session', 'Session tokens are stored on-device in Android Keystore.'],
        [`[MangaUpdates](${TRACKERS.mangaupdates})`, 'API v1 session login', 'Sessions can expire and are reconnected individually.'],
      ],
    ),
    p('Unlike single-tracker setups, Koma lets you link **more than one tracker to the same title**. One manga entry can sync chapter progress, reading status, and score to AniList and MangaUpdates together.'),

    h2('connecting-accounts', 'Connecting accounts'),
    steps(
      'Open **Settings → Integrations** (you can also tap the profile banner at the top of **Profile**).',
      'Choose a tracker and complete its sign-in flow. OAuth sign-ins use Android app links back into Koma; Kitsu and MangaUpdates create a session directly.',
      'Repeat for each tracker you want to use. Each connection is independent.',
    ),
    callout(
      'tip',
      'Tokens stay on the device',
      'Tracker tokens and sessions are stored locally using Android Keystore-backed secure storage. Koma has no server, so your credentials never pass through a Koma backend. Disconnect a tracker from Integrations at any time to remove its saved session.',
    ),

    h2('linking-titles', 'Linking a title to trackers'),
    steps(
      'Open a title\'s detail page.',
      'Open the **Tracking** sheet from the Tracker / Status / Rate bar.',
      'Search for the matching entry on each connected tracker and tap to link it. Link more than one tracker on the same title if you use them together.',
      'Set your status, chapter progress, and score. Linked trackers receive your updates.',
    ),
    h3('auto-track-when-saved', 'Auto-track when saved'),
    p('In **Integrations**, enable **Auto-track when saved** to have Koma automatically link new library saves to connected trackers. Use the per-tracker chips (**AniList**, **MyAnimeList**, **Kitsu**, **MangaUpdates**) to choose exactly which trackers participate — leave it off for trackers you prefer to link by hand.'),

    h2('anilist-import', 'One-tap AniList library import'),
    p('If your reading list already lives on AniList, the AniList import screen pulls in your list and matches entries against the extension sources you have configured. It marks chapters you already read on AniList as read locally so your progress carries over.'),
    p('Matching is paced against AniList\'s `X-RateLimit-*` headers with priority queueing. A large list can take a while on the first import; keep the screen open or retry unfinished matches later.'),

    h2('sync-results', 'Sync results and expired sessions'),
    p('The **Sync results** card on Integrations summarizes what synced, updated, or lost its mapping. Tap a number on the card to open the matching title list, or long-press a title in the details sheet to copy its name.'),
    p('If one tracker\'s session expires (for example an HTTP 401 from MangaUpdates or Kitsu), Koma isolates that failure and shows a reconnect prompt for that tracker only. Your other connected trackers keep syncing. Reopen **Integrations** and sign in to the affected tracker to restore it.'),

    h2('recommendations', 'Recommendations and suggestions'),
    p('Koma can show recommendations and related titles from **AniList, MyAnimeList (Jikan), Kitsu, and MangaUpdates** side by side with consensus ranking, or filtered to a single source using the filter pills. Choose which suggestion sources appear under **Integrations → Discovery** or **Suggestions**.'),

    h2('trackers-in-backups', 'Trackers in backups and migration'),
    p('Linked trackers and their remote entry IDs export in both `.tachibk` (using Mihon\'s sync IDs `1`, `2`, `3`, and `7`) and standalone `.json` backups. When you run [Source migration](/docs/guides/source-migration/), Koma re-keys local tracker links to the migrated entries so you do not have to re-link them by hand.'),
  ],
};

const backups: DocPage = {
  slug: 'guides/backups',
  group: 'Guides',
  title: 'Backups',
  description: 'Save and restore your library with Mihon-compatible .tachibk files or lossless Koma JSON snapshots.',
  blocks: [
    h2('backup-formats', 'Backup formats'),
    table(
      ['Format', 'Container', 'Best for'],
      [
        ['`.tachibk`', 'Gzipped proto2 (Mihon format)', 'Moving between Koma and Mihon-compatible apps, plus Koma metadata via an additive field.'],
        ['`.json` (Koma JSON)', 'Standalone JSON', 'Keeping every Koma-specific extra field in a plain, inspectable file.'],
      ],
    ),
    p('Koma writes a standard Mihon `.tachibk` and stores extra Koma metadata on an additive protobuf field (`Backup` field 50, schema version 1) that readers ignoring unknown fields simply skip. Multi-tracker links also map to Mihon sync IDs `1`, `2`, `3`, and `7` inside `.tachibk`.'),
    callout(
      'info',
      'Backups do not include downloaded image files',
      'Like Mihon backups, a `.tachibk` or Koma JSON backup stores library entries, chapter read/bookmark state, categories, reading history, tracker mappings, and settings. It does not pack downloaded chapter images into the file — re-download chapters after restoring on a new device, or keep `.cbz` archives in a folder you back up yourself.',
    ),

    h2('manual-export', 'Creating a manual backup'),
    steps(
      'Go to **Profile → Data & storage → Backup & restore**.',
      'Choose **Export** and review the checklist of what to include (such as **Local progress**, **History**, **Trackers**, and **Extension settings**).',
      'Pick `.tachibk` for cross-reader compatibility or JSON for a lossless Koma snapshot, then choose where to save or share the file.',
      'Save a copy somewhere off the phone too — cloud drive, computer, or SD card — because backups left only inside app-private storage are deleted on uninstall.',
    ),

    h2('restore-modes', 'Restoring: Merge vs Replace'),
    p('When you select a backup file to restore, Koma lets you choose how to combine it with your current library and which parts to apply:'),
    table(
      ['Option', 'What it does', 'When to use it'],
      [
        ['**Merge**', 'Merges entries into your library without wiping titles already there. Existing pins, statuses, and ratings are kept; completed chapters are unioned, and the newer position wins.', 'Restoring onto a phone that already has a library, or importing someone\'s list into your own.'],
        ['**Replace library**', 'Replaces your library contents with the backup contents.', 'Starting fresh from a clean snapshot on a new or reset install.'],
      ],
    ),
    steps(
      'Open **Backup & restore** and choose **Restore**.',
      'Select your `.tachibk` or `.json` file.',
      'Choose **Merge** or **Replace library** and toggle the components you want (progress, history, trackers, extension settings).',
      'Tap **Apply** and wait for the confirmation before opening chapters.',
    ),
    callout(
      'warning',
      'Export before you Replace',
      'Replace library removes entries that are not in the backup file. Make a fresh manual export first if there is any chance you want to go back.',
    ),

    h2('duplicate-protection', 'How Koma prevents duplicate titles'),
    p('Restoring twice should never create two rows for the same series. Before matching restored rows, Koma canonicalizes bookmark keys and folds legacy source identifiers onto the extension identity recorded in that export. Reading progress moves with the folded key.'),
    p('The same fold runs as a `LibraryKeyMigration` at app launch, so a library that already restored twice collapses duplicate rows automatically on a newer version of Koma.'),

    h2('automatic-local-backups', 'Automatic local backups'),
    p('The **Automatic local backups** card on the Backup & restore screen saves rotating snapshots into a folder on your phone:'),
    ul(
      '**Retention:** Keeps up to **5** snapshots in the chosen backup folder, pruning older ones.',
      '**Frequency:** **Daily** (24 hours), **3 days** (72 hours), or **Weekly** (168 hours).',
      '**Format:** `.tachibk (Mihon)` or `JSON` using labeled segmented controls.',
      '**Backup folder:** Uses an app folder by default. Tap **Change** to pick a shared folder (for example inside `Documents`), or tap the reset icon to return to the default folder.',
    ),
    p('Existing snapshots are listed on the same screen with human-readable timestamps and sizes, and you can **Restore** or share them directly. Snapshots in app-private storage do not survive uninstall — pick a shared folder with **Change** if you want automatic backups to outlive a reinstall.'),

    h2('restoring-into-mihon', 'Restoring a Koma backup into Mihon'),
    p('Because `.tachibk` uses standard Mihon proto fields for library items, chapters, categories, history, and tracker sync IDs, Mihon can restore it. Koma-only extras carried in the additive field or custom JSON are only restored by Koma, so expect minor Koma-specific metadata to be skipped by Mihon.'),
  ],
};

const sourceMigration: DocPage = {
  slug: 'guides/source-migration',
  group: 'Guides',
  title: 'Source migration',
  description: 'Bring a library from Mihon, or move titles to new extension sources in bulk without losing progress.',
  blocks: [
    h2('from-mihon-to-koma', 'Moving from Mihon to Koma'),
    p('Koma reads Mihon `.tachibk` backups directly and works with standard Mihon extension repositories. Moving from Mihon takes three parts: the library file, your extension repositories, and (optionally) your tracker links.'),
    steps(
      'In Mihon, create a backup (`.tachibk`) and copy it to your phone\'s shared storage.',
      `Install Koma from the [Download page](/download/) and open it.`,
      'Go to **Profile → Data & storage → Backup & restore**, choose **Restore**, and pick the `.tachibk` file.',
      'Choose **Merge** (or **Replace library** on a completely fresh install), leave **Local progress**, **History**, and **Trackers** checked, and tap **Apply**.',
      'Add your own extension repositories under **Profile → Extensions** if you want online sources. Your local `.tachibk` entries remain visible even before matching extensions.',
    ),
    p('Local source titles use the same Local source identity in Mihon `.tachibk` files, so local entries map cleanly as long as your files follow the [Local source folder layout](/docs/guides/local-source/).'),

    h2('migrate-between-sources', 'Migrating between sources inside Koma'),
    p('When an extension is removed, abandoned, or blocked, or you simply prefer another source for a series, Koma has a dedicated **Migrate library** hub plus a multi-select shortcut for batch moves.'),
    ul(
      '**Migrate library hub:** Open **Profile → Migrate library** to move titles between sources and review entries whose source is missing or uninstalled.',
      '**Mass migrate shortcut:** Multi-select titles in your library and open **Mass migrate** inside the migration sheet to run the same flow on just the selected titles.',
    ),

    h2('batch-migration-steps', 'Running a batch migration'),
    steps(
      'Open **Profile → Migrate library** (or select titles and tap **Mass migrate**).',
      'Choose the target source(s) or extension to migrate into.',
      'Drag to reorder **target priority**. Koma tries higher-priority targets first when matching titles.',
      'Review the **selective transfer flags** to decide exactly what moves to the new entry.',
      'Tap **Find matches**, review matched candidates, and confirm to enqueue them.',
      'Watch progress on the **mass migration queue** screen until jobs finish.',
    ),
    h3('transfer-flags', 'Selective transfer flags'),
    table(
      ['Flag', 'What it transfers'],
      [
        ['**Reading progress & chapters**', 'Copies read status and last page position to the matching chapter on the new source.'],
        ['**Fill read chapters up to highest read**', 'Marks chapters read up to the highest read chapter number (`<= maxChapterRead`) — useful when chapter numbering differs slightly between sources.'],
        ['**Categories**', 'Adds the migrated title to the same categories.'],
        ['**Trackers**', 'Re-keys your local tracker links to the migrated library entry so progress sync keeps pointing at the same remote tracker IDs.'],
        ['**Custom cover**', 'Carries over a custom cover you set on the original entry.'],
        ['**Delete original**', 'Removes the old source entry after migration. Leave this off until you have checked the new entries.'],
      ],
    ),
    callout(
      'warning',
      'Leave “Delete original” off until you verify',
      'Keeping the original entry costs nothing but a little library space and makes it easy to check chapter numbering or bookmarks side by side. Delete originals yourself after confirming the migration.',
    ),

    h2('migration-checklist', 'What to check after migrating'),
    ul(
      'Open one or two migrated titles and confirm **Continue reading** points to the right chapter.',
      'Check **Library** categories and filters so nothing landed in an unexpected shelf.',
      'Open **Tracking** on a migrated title to confirm the tracker links re-keyed cleanly.',
      'Run a manual export in **Backup & restore** once the migrated library looks right.',
    ),
  ],
};

const categories: DocPage = {
  slug: 'guides/categories',
  group: 'Guides',
  title: 'Categories',
  description: 'Group your library into shelves, drag them into your preferred order, and group shelves by source, status, or tracker.',
  blocks: [
    h2('how-categories-work', 'How categories work'),
    p('Categories are your custom shelves for organizing saved titles — for example separating ongoing series, manga to read later, or series you follow for a specific artist. A title can belong to more than one category.'),
    p('On **Library**, the top-level tabs are **Continue** (what you are actively reading) and **Saved** (your saved collection). By default, saved titles are grouped by **Categories**.'),

    h2('managing-categories', 'Creating, renaming, and deleting categories'),
    p('Open **Profile → Categories** to manage shelves:'),
    h3('creating-a-category', 'Creating a category'),
    steps(
      'Tap **Add** on the Categories screen.',
      'Enter a category name in the dialog and tap **Add** to save it.',
    ),
    h3('renaming-and-reordering', 'Renaming and reordering'),
    p('Use the rename action on a category row to open **Rename category** and save a new name. Drag rows by their drag handles to reorder shelves — custom order applies in Library when grouped by Categories.'),
    h3('deleting-a-category', 'Deleting a category'),
    p('Tap delete on a category row and confirm the dialog. Koma removes that category from the titles assigned to it; **it does not delete the titles from your library or erase their chapter progress**.'),

    h2('assigning-titles', 'Assigning titles to categories'),
    p('Set categories from a title\'s detail page, or multi-select several titles in **Library** and apply categories in one batch. Keeping categories small and specific makes global update rules easier to control.'),

    h2('group-by', 'Grouping and filtering in Library'),
    p('Library **Group By** changes how shelves are laid out without editing category membership:'),
    table(
      ['Group By mode', 'Shelf layout'],
      [
        ['**Categories** (default)', 'Groups saved titles by your custom categories.'],
        ['**Source**', 'Groups titles by the extension or Local source they belong to.'],
        ['**Status**', 'Groups titles by reading status (such as Reading or Plan to read).'],
        ['**Tracker**', 'Groups titles by linked tracker status.'],
      ],
    ),
    p('Library filters (such as unread or downloaded filters) narrow what shows inside each shelf. To choose which categories are checked during global library updates, see [Smart updates](/docs/faq/updates/smart/).'),
  ],
};

export const CORE_GUIDE_PAGES: DocPage[] = [gettingStarted, tracking, backups, sourceMigration, categories];
