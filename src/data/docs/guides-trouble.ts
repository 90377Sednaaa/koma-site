import { SITE } from '../../consts';
import { type DocPage, h2, h3, p, ul, steps, callout, code } from './types';

const commonIssues: DocPage = {
  slug: 'guides/troubleshooting/common-issues',
  group: 'Guides',
  title: 'Common issues',
  description: 'Fixes for install conflicts, repository errors, Cloudflare challenges, offline chapters, and expired tracker sessions.',
  blocks: [
    h2('install-update-fails', 'An update will not install over my current Koma'),
    p('Android only installs an APK over an existing install when **both APKs are signed with the same signing key**. Official releases from GitHub Releases and this site are CI-signed with the same release key, and every release is verified by installing it over an existing CI-signed build before publishing.'),
    callout(
      'warning',
      'Do not uninstall just to force an update',
      'Uninstalling Koma deletes your private library database, reading history, and downloaded chapters in app storage. Export a backup first, and only uninstall if you are switching between differently signed builds.',
    ),
    steps(
      'Back up with **Profile → Data & storage → Backup & restore** → **Export** before troubleshooting signatures.',
      'Download the matching `.apk` for your ABI (`arm64-v8a` on almost all phones) from the official [GitHub Releases](' + SITE.releasesUrl + ').',
      'Open the APK and install over your existing Koma so Android performs an upgrade rather than a fresh install.',
    ),

    h2('repo-url-fails', 'A repository URL fails to add'),
    p('When you paste a repository URL, Koma normalizes it, checks it against repositories you already added, and resolves an extension index file. It looks for `index.pb` (Mihon protobuf index), `index.min.json` (legacy/custom array JSON), and `index.json` (Mihon v2 JSON object), plus sibling `repo.json` metadata.'),
    ul(
      '**“That repository is already added.”** The URL already matches a configured repository after normalization (trailing slashes and `/index.pb` vs `/index.min.json` are normalized).',
      '**HTTP 404 / no index found:** The host does not serve an index file at that path. Check that you copied the full repository URL, not a web page or a single `.apk` link.',
      '**Invalid link error:** The link must use `https://` and point to a repository directory or a supported index filename.',
      '**Network timeouts or DNS errors:** Test another source to see if your connection is blocking the host, or try a **DNS over HTTPS** provider in Settings → Advanced.',
    ),

    h2('signature-mismatch', 'Extension APK refused: signature mismatch, package mismatch, or downgrade'),
    p('Koma pins the signing certificate fingerprint of installed extensions and verifies downloads before loading them. The native installer refuses an APK whose signing certificate differs from the expected fingerprint, whose package name does not match, or whose versionCode is lower than what is installed.'),
    ul(
      '**Why it happens:** Two repositories distribute extensions built from the same source under different signing keys, or a repository serves an older build than the one installed.',
      '**What not to do:** Uninstalling an extension deletes its local session and can strand library entries attached to its sources.',
      '**Safer fix:** Migrate affected titles to an equivalent source on the repository you plan to keep ([Source migration](/docs/guides/source-migration/)), then uninstall the conflicting extension and install from the new repo.',
    ),

    h2('cloudflare-challenges', 'HTTP 403, Cloudflare loops, or pages failing to load'),
    p('Some extension hosts sit behind bot-protection challenges that require a browser cookie. Koma supports WebView sessions so you can pass challenges inside the app.'),
    steps(
      'Open the extension\'s WebView (from Extension Info / source browser WebView action) and complete the challenge until the page loads.',
      'Close the WebView and retry the chapter or catalog request so Koma reuses the session cookies.',
      'If the loop continues, go to **Settings → Advanced → Clear cookies & WebView data**. This clears corrupted cookies and Cloudflare state — note that it also resets extension WebView logins.',
    ),

    h2('offline-chapter-wont-open', 'A chapter will not open while offline'),
    p('Koma\'s offline rule is strict: only chapters already downloaded (or stored as local `.cbz` / image folders) open with no network. Tapping an undownloaded chapter while offline opens a clean offline state screen rather than throwing a raw network exception.'),
    p('Connect to Wi-Fi, make sure **Settings → Downloads → Wi-Fi only** is not pausing queued downloads, and wait for chapters to finish downloading in the **Download queue** before leaving signal range.'),

    h2('tracker-session-expired', 'One tracker keeps asking me to log in again'),
    p('Kitsu and MangaUpdates sessions can expire upstream. Koma tracks `reconnectNeeded` per tracker: one tracker\'s expired session does not log you out of the others. Open **Settings → Integrations**, select the affected tracker, and sign in again. Check **Sync results** afterward to confirm pending updates flushed.'),

    h2('duplicates-after-restore', 'Duplicate entries after restoring a backup twice'),
    p('Newer Koma versions canonicalize bookmark keys before restoring and run `LibraryKeyMigration` at launch to collapse legacy pre-canonical keys onto their current extension IDs. If you restored with an older build and see duplicates, update Koma and restart the app once so launch migration can run. Back up first if unsure.'),

    h2('app-lock-recovery', 'App Lock prompt or biometric issue'),
    p('If biometric prompts misbehave after switching fingerprints or rotating devices, use **device PIN / credential** fallback when offered. App Lock uses `BIOMETRIC_WEAK | DEVICE_CREDENTIAL` compatibility and includes a recovery path through system Settings so a locked session is not permanently stranded.'),
  ],
};

const diagnosis: DocPage = {
  slug: 'guides/troubleshooting/diagnosis',
  group: 'Guides',
  title: 'Diagnosis',
  description: 'Gather your version number and redacted crash logs, and file a useful bug report that maintainers can act on.',
  blocks: [
    h2('find-version-and-device', 'Find your app version and device details'),
    ul(
      'In Koma, open **Profile → About Koma**. The About header shows the exact version label (`_versionService` is kept in sync with `pubspec.yaml` and checked by tests).',
      'Note which APK variant you installed (`arm64-v8a`, `armeabi-v7a`, `x86_64`, or `universal`) and your Android version / device model.',
      'Check the [Changelogs](/changelogs/) page to see whether a newer release already mentions a fix for what you are seeing.',
    ),

    h2('crash-and-error-logs', 'Crash & Error Logs'),
    p('Koma records local crash and error logs that you can inspect and export yourself:'),
    steps(
      'Open **Settings**, scroll to the **Advanced** section, and tap **Crash & Error Logs**.',
      'Review the summary and stored entries on the Crash Logs screen.',
      'Share or copy the log to attach to a bug report — nothing is uploaded automatically.',
    ),
    callout(
      'tip',
      'Automatic redaction is built in',
      'When Koma exports crash logs, it automatically redacts bearer tokens, cookies, JWTs, secrets, URL paths and query strings, and device storage paths. Still read through a log once before posting it publicly to be sure nothing personal remains.',
    ),

    h2('report-a-bug', 'Report a bug from inside Koma'),
    steps(
      'Go to **Profile → About Koma → Report a bug**.',
      'Koma opens a **pre-filled GitHub issue** in your browser with version information filled in.',
      'Add clear reproduction steps (1 → 2 → 3), what you expected to happen, and what happened instead.',
      'Attach redacted logs or cropped screenshots if they show the problem. Hide personal titles, account names, or cookies.',
    ),
    p(`You can also open an issue directly on [GitHub Issues](${SITE.issuesUrl}) using the structured bug report or feature request forms.`),

    h2('content-policy-on-issues', 'What you cannot ask for in issues'),
    callout(
      'warning',
      'Repository and scraper requests are closed automatically',
      'Per CONTRIBUTING.md, issues, discussions, or pull requests that link to, recommend, or request built-in scrapers, third-party extension repositories, or copyrighted content are closed immediately. Report reader bugs and app features only.',
    ),

    h2('good-bug-report-checklist', 'A good bug report includes'),
    ul(
      'App version from **About Koma** and Android OS version',
      'Device model and whether the issue happens in one extension, all extensions, or Local source only',
      'Whether the failure occurs on Wi-Fi, mobile data, and offline',
      'Exact menu path (for example `Profile → Data & storage → Backup & restore`) and screenshots with private titles hidden',
      'Crash & Error Logs export if the app crashed or froze',
    ),
  ],
};

const contribute: DocPage = {
  slug: 'contribute',
  group: 'Contribute',
  title: 'Contribute',
  description: 'Help build Koma — report bugs, write code, improve docs, and keep the project clean under its content policy.',
  blocks: [
    h2('ways-to-contribute', 'Ways to help'),
    p('Koma is licensed under Apache-2.0 and built with Flutter and Kotlin. The most useful contributions right now are well-written bug reports, reproducible reader issues, code with tests, and documentation improvements on this website.'),
    h3('bug-reports-and-ideas', 'Bug reports and feature requests'),
    p(`Open the structured forms under [GitHub Issues](${SITE.newIssueUrl}), or tap **Profile → About Koma → Report a bug** inside the app to open a pre-filled issue. For diagnosis steps and log locations, read [Diagnosis](/docs/guides/troubleshooting/diagnosis/).`),

    h2('content-and-legal-policy', 'Content and legal policy'),
    callout(
      'warning',
      'Read this before opening a pull request',
      'PRs that add built-in online content scrapers, site-specific CDN or hotlink headers, or default third-party extension repository URLs will not be accepted. Do not post, request, or link to third-party extension repositories or copyrighted manga/comics in Issues, Discussions, or Pull Requests.',
    ),
    p('Only submit original artwork, icons, fonts, or screenshots, or assets explicitly licensed under an Apache-2.0-compatible open license (such as CC0, CC-BY, MIT, or OFL). Never commit store showcase screenshots that show third-party scraper site names.'),

    h2('building-from-source', 'Building Koma from source'),
    p('You will need **Flutter 3.50.4** (Dart SDK `^3.14.0`) and **JDK 21** with the Android SDK for Android builds:'),
    code(
      `git clone ${SITE.repoUrl}.git
cd koma-reader
git checkout -b my-topic-branch
flutter pub get`,
      'bash',
    ),
    p('All four trackers (**AniList**, **MyAnimeList**, **Kitsu**, **MangaUpdates**) and all four public suggestion sources work with zero build configuration using Koma\'s public OAuth client IDs. Forks or custom builds can optionally override them by copying `anilist_secrets.example.json` to `anilist_secrets.json` (no client secrets are required).'),

    h2('verification-gates', 'Run all verification checks before a PR'),
    p('Every pull request should pass all three project gates locally:'),
    code(
      `flutter analyze
flutter test
cd android && gradle :app:testDebugUnitTest`,
      'bash',
    ),
    p('On Windows PowerShell use `./gradlew :app:testDebugUnitTest` inside `android/` if `gradle` is not on your PATH. If your shell exports `HTTP_PROXY` / `HTTPS_PROXY`, unset them for `flutter test` (or set `NO_PROXY=localhost,127.0.0.1`) so `flutter_tester` localhost WebSockets are not intercepted.'),
    code(
      `# Release builds (omit --dart-define-from-file if building without custom OAuth overrides)
flutter build apk --release --split-per-abi`,
      'bash',
    ),

    h2('workflow-and-license', 'Workflow and release rules'),
    ul(
      'Fork the repository and branch from `main` with a focused topic branch.',
      'Write or update tests covering your change; keep commits focused and descriptive.',
      'Keep `version:` in `pubspec.yaml` and `_version` / `_buildNumber` in `app_version_service.dart` strictly in sync (enforced by a unit test).',
      'Open a pull request against `main` describing the user-facing change.',
      'By contributing, you agree that your contributions are licensed under the [Apache License 2.0](' + SITE.licenseUrl + '). See [CONTRIBUTING.md](' + SITE.contributingUrl + ') for the full policy.',
    ),
    p(`Maintainers publish releases in two phases: CI publishes a **draft** first, a maintainer verifies an upgrade install over an existing CI-signed build (confirming library and SQLite migrations survive), and only then publishes. Publishing is what makes a release visible to in-app update checks and to [the website](/download/).`),

    h2('contributing-to-this-website', 'Improving this website'),
    p(`This site lives in [koma-site](${SITE.siteRepoUrl}). It is a static Astro build with no framework runtime, deployed on Cloudflare Workers. Release data comes from \`public/release.json\` and \`src/lib/release.ts\` — never hardcode a version or an APK URL in components.`),
  ],
};

export const TROUBLE_PAGES: DocPage[] = [commonIssues, diagnosis, contribute];
