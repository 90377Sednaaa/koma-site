import { SITE } from '../../consts';
import { type DocPage, h2, h3, p, ul, ol, steps, callout, table } from './types';

const generalFaq: DocPage = {
  slug: 'faq/general',
  group: 'FAQ',
  title: 'General',
  description: 'Quick answers about what Koma is, how it handles sources, and where you can install it.',
  blocks: [
    h2('what-is-koma', 'What is Koma?'),
    p('Koma is a free, open-source Android manga and comic reader (`app.koma.reader`) built with Flutter and Kotlin. Its tagline is **"Your manga, your library."** It combines an offline-capable local reader, optional Mihon-compatible extensions, four-tracker progress sync, and an on-device yearly recap (Koma Unfold), with no account system and no cloud backend.'),

    h2('is-koma-free', 'Is Koma free and open source?'),
    p(`Yes. Koma is licensed under [Apache-2.0](${SITE.licenseUrl}), has no paid tier, shows no ads, and collects no telemetry. You can inspect and build the code from [the source repository](${SITE.repoUrl}).`),

    h2('does-koma-have-built-in-sources', 'Does Koma come with built-in sources or manga?'),
    p('No. Koma hosts **zero content**, ships with **no built-in site scrapers**, and starts with an **empty extension repository list (`[]`)**. The only source active on a fresh install is **Local source** for your own `.cbz`, `.zip`, and image folders. Koma has no affiliation with content providers or third-party extension repositories.'),

    h2('why-not-google-play', 'Why is Koma not on Google Play Store?'),
    p(`Koma is distributed as signed APKs on [GitHub Releases](${SITE.releasesUrl}) and through [this site's Download page](/download/). User-installed extension APKs do not fit Google Play's policies on content aggregation, so direct APK distribution keeps the extension model intact. Only download Koma APKs from this site or the official GitHub repository.`),

    h2('is-there-an-ios-version', 'Is Koma available for iPhone or iPad?'),
    p('No. Koma is Android-only and requires **Android 7.0** or newer. Its extension hosting runs Android extension APKs in-process, which does not port to iOS. Any app on another platform using the Koma name is not published by this project.'),

    h2('is-koma-a-mihon-fork', 'Is Koma a Mihon fork?'),
    p(`Koma is an independent reader built with Flutter and Kotlin, not an official Mihon release. It is compatible with standard Mihon extension APK repositories and reads and writes Mihon-compatible \`.tachibk\` backups. Credit for the extension and backup formats it interoperates with belongs to [Mihon](${SITE.mihonRepoUrl}) and its contributors.`),

    h2('can-i-move-from-mihon', 'Can I move my library from Mihon or Tachiyomi?'),
    p('Yes. Export a `.tachibk` backup from Mihon and restore it in **Profile → Data & storage → Backup & restore**. Koma is bidirectional with `.tachibk` and canonicalizes keys so restoring twice does not duplicate titles. Follow the step-by-step instructions in [Source migration](/docs/guides/source-migration/).'),

    h2('can-i-read-light-novels-or-watch-anime', 'Can Koma read light novels or stream anime?'),
    p('No. Koma is an image-based comic and manga reader for paged and vertical-strip artwork, plus local image archives. It does not parse EPUB / text novels and does not play video.'),

    h2('why-so-many-apk-variants', 'Which APK file should I download?'),
    p('Most people should download **`arm64-v8a`**. Use **`universal`** only if you do not know your device architecture and want a single APK that runs anywhere. See the full comparison table on the [Download page](/download/).'),
  ],
};

const libraryFaq: DocPage = {
  slug: 'faq/library',
  group: 'FAQ',
  title: 'Library',
  description: 'Manage shelves, Continue vs Saved, incognito reading, and how library updates pick titles.',
  blocks: [
    h2('continue-vs-saved', 'What is the difference between Continue and Saved in Library?'),
    p('**Continue** surfaces series you are actively reading so you can jump back into the next chapter. **Saved** holds everything you have added to your library, grouped into shelves. You can switch how Saved is arranged with **Group By** (Categories, Source, Status, or Tracker).'),

    h2('how-to-add-to-library', 'How do I add a series to my library?'),
    p('Open a title from a source or Local source and tap the save / **Add to library** button on the detail page. To save searches and rails to your Home feed instead, long-press a saved search in Discover and choose **Pin to Feed** (Feed holds up to 20 reorderable rails).'),

    h2('how-to-organize', 'How do I organize my library with categories?'),
    p('Create shelves under **Profile → Categories**, then assign categories on a title page or by multi-selecting titles in Library. Drag categories in **Profile → Categories** to reorder them. For full steps, read the [Categories guide](/docs/guides/categories/).'),

    h2('what-is-incognito-mode', 'What does Incognito mode do?'),
    p('The **Incognito mode** switch on the **Profile** hub pauses saving reading history and chapter progress while you read, and skips auto-downloading the next chapter. Use it for reading sessions you do not want reflected in Reading History or Koma Unfold recaps. Turn it off to resume saving progress.'),

    h2('where-is-continue-reading-on-home', 'Where did Continue Reading go on Home?'),
    p('Home now merges Feed and Discover behind a swipeable **Feed ⇄ Discover** toggle. **Continue Reading** stays on **Feed** alongside your pinned Popular, Latest, and saved-search rails. The bottom navigation tabs are **Home · Library · Updates · Profile**.'),

    h2('what-are-downloaded-and-unread-filters', 'Can I filter my library by downloaded or unread chapters?'),
    p('Yes. Library has filter controls for unread and downloaded state inside shelves. Chapter view filters on a title page (such as **Downloaded only** and **Unread only**) apply per series rather than as one global switch on Profile.'),

    h2('why-are-titles-skipped-in-updates', 'Why are some saved titles skipped when I check for updates?'),
    p('Global library updates apply **Statuses included in updates**, **Smart Update Rules** (such as skipping titles with unread chapters or not-started titles), and **Categories included in global updates**. Review them in [Smart updates](/docs/faq/updates/smart/).'),
  ],
};

const smartUpdates: DocPage = {
  slug: 'faq/updates/smart',
  group: 'FAQ',
  title: 'Smart updates',
  description: 'Control how headless background chapter sweeps run, what they skip, and how notifications arrive.',
  blocks: [
    h2('how-library-updates-run', 'How do library updates run in Koma?'),
    p('Koma checks saved series natively in Kotlin with `BackgroundUpdateJobService` and a headless update runner working directly against Koma\'s local SQLite database (`koma_store_v1.db`, WAL-safe). That means scheduled sweeps do not need a Flutter UI isolate running in the foreground.'),
    p('Results arrive as grouped per-title notifications with quick actions (**Open**, **Mark read**, **Download**) and an unread badge on the **Updates** bottom-nav tab. Failures are collected on a persistent **Update Errors** screen rather than only flashing as toasts.'),

    h2('automatic-schedule', 'Automatic Schedule settings'),
    p('Open **Settings → Library & Chapter Updates** to configure automatic sweeps:'),
    ul(
      '**Automatic updates** and its schedule interval — including the **Every time you open Koma** option for checking whenever you launch the app.',
      '**Only on Wi-Fi** — restrict background update checks to unmetered Wi-Fi networks.',
      '**Only while charging** — defer scheduled sweeps until the device is plugged in.',
      '**Last updated** — the timestamp of the last chapter update sweep, shown right inside the Automatic Schedule card.',
    ),

    h2('statuses-included', 'Statuses included in updates'),
    p('**Statuses included in updates** chooses which reading statuses are checked (for example **Reading** versus **Plan to read** or **On hold**). This one checklist replaces older separate skip toggles, so keeping statuses current on your series is the cleanest way to steer updates.'),

    h2('smart-update-rules', 'Smart Update Rules'),
    p('These rules skip extra network work on titles that do not need checking right now:'),
    table(
      ['Rule', 'What it skips'],
      [
        ['**Skip titles with unread chapters**', 'Series that already have chapters you have not read yet.'],
        ['**Skip not-started titles**', 'Saved series you have never started reading.'],
        ['**Skip finished or cancelled series**', 'Titles whose **publication status** (from the source / metadata) is finished or cancelled — this only looks at publication state, never your personal reading status.'],
        ['**Predict release schedule**', 'Uses predicted release timing to avoid checking series that are unlikely to have a new chapter yet.'],
      ],
    ),

    h2('categories-in-global-updates', 'Categories included in global updates'),
    p('Use the **Categories included in global updates** section on the same settings screen to include or exclude specific shelves from global sweeps. You can still refresh a single excluded series by hand from its detail page.'),

    h2('notifications-and-errors', 'Notifications and Update Errors'),
    ul(
      '**New chapter notifications:** Turn chapter alerts on or off globally.',
      '**Hide titles in notifications:** Disguise notification text if you share your screen or prefer private notifications.',
      '**Notification action shortcuts:** Swipe or tap notification actions to mark a group read or queue downloads without opening the full app.',
      '**Update Errors screen:** Open entries here to see which sources failed and retry after fixing cookies, removing a dead extension, or migrating the title.',
    ),

    h2('sources-most-likely-to-fail', 'Why do online sources fail to update while Local source works?'),
    p('Local source never touches the network, so local chapter updates depend only on your files. Online extensions depend on third-party servers, rate limits, and cookies. If many online sources fail at once, check your connection and **Only on Wi-Fi** restrictions; if one source fails repeatedly, open its WebView session or check **Update Errors**.'),
  ],
};

const upcoming: DocPage = {
  slug: 'faq/updates/upcoming',
  group: 'FAQ',
  title: 'Upcoming',
  description: 'Browse upcoming chapter releases on a calendar and understand how release predictions work.',
  blocks: [
    h2('opening-upcoming-releases', 'How do I open Upcoming releases?'),
    p('Tap the **Upcoming releases** calendar icon on the **Updates** tab toolbar. Koma groups upcoming chapters by day and displays them on the **Upcoming releases** screen so you can see what is scheduled this week.'),

    h2('where-dates-come-from', 'Where do upcoming dates come from?'),
    p('Upcoming entries come from release information fetched during chapter update sweeps and saved to your library metadata. For series where exact timestamps are not published on a fixed day, Koma can estimate timing when **Predict release schedule** is enabled under **Settings → Library & Chapter Updates**.'),

    h2('why-missing-from-upcoming', 'Why is a series missing from Upcoming releases?'),
    ul(
      '**The series is excluded from updates:** Check **Statuses included in updates**, Smart Update Rules, and **Categories included in global updates**.',
      '**It has not been refreshed recently:** Run a manual update sweep from the **Updates** tab or open the series page so chapter data refreshes.',
      '**The source does not publish future dates:** Some extensions only report release timestamps after a chapter exists; prediction can estimate, not invent, official schedules.',
    ),
  ],
};

export const FAQ_A_PAGES: DocPage[] = [generalFaq, libraryFaq, smartUpdates, upcoming];
