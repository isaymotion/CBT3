# CBT Session Guide

Teach CBT skills page by page, with patients or on your own. It runs entirely in the browser, works offline after the first visit, and can be installed on phones and desktops.

**Live site:** https://isaymotion.github.io/CBT3/ (after GitHub Pages is switched on; see below)

## Features

- **27 pages** following the sequence of *The CBT Flip Chart* (Seth J. Gillihan, PhD; PESI Publishing, 2021): pages 1 to 15 teach the Think, Act, Be skills; pages 16 to 27 apply them to common problems.
- **Patient view and Therapist view** on every page. Patient view shows headings first (tap a card for the explanation); Therapist view adds talking points, a worked example and, for meditation, a short script.
- **English, Tagalog or both** on every page, worksheet and in Present mode. Think, Act, Be are rendered as Isip, Kilos, Malay. The Tagalog was approved by Dr. Navarro on 24 December 2026 (the PDF and Listen labels added in 1.8.0 are drafts for her to review).
- **Present mode** (`#/present/<page>`): the patient side alone, full screen, large type, Tagalog first when both languages are on.
- **Ten worksheets** (`#/worksheets`): CBT model, goals, examining a thought, spot the pattern, leaves and roots, behavioral activation plan, exposure ladder (with sorting), mindful activities, anger map, plan for maintaining gains. Print or save as PDF. Entries stay on the device; no patient identifiers should be typed.
- **Practice** (`#/practice`, added in 1.1.0):
  - **Teach-back** for every page: explain the patient side aloud, show the talking points, rate yourself.
  - **Review quiz**: four questions per page (108 in all) with spaced review (SM-2), so missed questions return sooner.
  - **Practice cases**: name the thinking pattern (10 types), fill the thoughts-feelings-actions triangle, check the four exposure principles, order an exposure ladder, and spot ladder items that are not safe.
  - **Think, Act, Be sorter** for pages 16 to 27 and **Compare conditions**, which sets the tools for each problem side by side.
- **Worked examples on all 27 pages** (Therapist view), in English and Tagalog.
- **How to Use** (menu > How to Use): short guides to each part of the app, with a guided tour on the real screens. The words and steps are in `data/howto.js`; `js/tour.js` is the shared engine and is the same file in every app.
- Shared isaymotion shell: menu, search (`/`), back and forward, light/dark theme, text size, colour themes, What's new, backup, offline copy.
- The wording, examples, diagrams, worksheets and Tagalog are original to this app. It does not reproduce the chart's pages or artwork and is meant to be used alongside a copy of the chart.
- **Read-aloud scripts** (added in 1.2.0): every page has a one-minute script in Therapist view, in English and in respectful Tagalog (`data/scripts.js`; page 14 keeps its own guided practice).
- **Tools** (`#/tools`, added in 1.2.0), linked from the pages they belong to and from Present mode:
  - **Breathing pacer** (pages 19, 22, 23): in for 4, out for 6, for 1, 3 or 5 minutes.
  - **Meditation timer** (page 14): 3, 5, 10 or 15 minutes, pause and resume, optional soft bell.
  - **Sleep diary** (page 26): one entry each morning; time in bed, time asleep and sleep efficiency are worked out, with a 7-morning average. Saved as a PDF.
  - **Session planner**: tick the pages for a session and get the matching worksheets and tools in one list; mark pages done; note the practice between sessions. Saved as a PDF.
  - The diary, the plan and the sitting count stay on the device and are included in the backup file. No patient names.
- **Glossary** (`#/glossary`, added in 1.3.0): 85 terms from the 27 pages in English and Tagalog, with a search box, section filters and links to the pages that teach each term (`data/glossary.js`).
- **Tap-to-define** (1.3.0): on a page, a word with a dotted underline is a glossary term taught on another page; tapping it opens the meaning in a small panel. Present mode stays plain.
- **Flashcards** (`#/practice/cards`, 1.3.0): one card per glossary term with spaced review (SM-2), by section or as a mixed review.
- **Section list** (1.3.0) in Therapist view: a `Jump to a section` drop-down on phones and upright tablets, a list beside the text on wide landscape screens, with the choice under Aa.
- **Full-screen pacer and timer** (1.4.0): `#/tools/breathe/full` and `#/tools/timer/full` show the tool in the Present mode look; Present mode opens them this way (`/full/<page>`), and Exit returns to that page.
- **Meaning-first flashcards** (1.4.0): Term first or Meaning first (store key `fcDir`); the front shows the definition with the term's own words hidden as "…".
- **Section list on How to use** (1.4.0).
- **Take-home pages** (1.5.0): `#/pages/<n>/takehome`, a one-page patient summary in one language on the screen (store key `hlang`), saved as a PDF in English, Tagalog or both, with a small practice from `data/takehome.js`.
- **PDFs** (1.8.0): **Create PDF** on worksheets, take-home pages, the sleep diary and the session planner makes a real PDF in English, Tagalog or both, on A4 or Letter, with the attribution and study-aid note in the footer. `js/pdf.js` writes the file (same file in CBT, CBT2 and CBT3, adapted from Stahl), `js/pdf-fonts.js` holds the fonts, `js/pdf-pages.js` says what is on each sheet. They load on first use and are in the offline copy. Store key `pdfPaper`.
- **Listen** (1.8.0): in Therapist view, reads the page or its script aloud. The player is the shared [isabella-voice](https://github.com/isaymotion/isabella-voice) one; `js/listen.js` only turns this app's content into text. English uses the device voice. Without the player the app works as before, with no Listen buttons.
- **Tagalog voice** (1.8.0): Tagalog plays recorded clips (Blessica) from Usap Tayo's audio pack and needs the internet; offline, a device voice reads instead. **After changing Tagalog wording on a page or script**, run `python3 tools/voice_lines.py <isabella-voice repo> > <Tagalog repo>/tools/extra-texts/cbt3.txt` and push that file: Usap Tayo's "Build Tagalog audio pack" job records the new lines.
- **Worked examples in Present mode** (1.5.0): `#/present/<n>/example`, one tap-to-open card per line; lines written for the therapist are left out.
- **Content check against the chart** (1.5.0): scripts, examples, quiz and glossary.
- **Six more practice sets** (1.3.0) that apply the skills to a condition: worry, procrastination, OCD, PTSD, anger and insomnia (18 sets in all).

## Files to upload

Upload everything in this folder to the root of the repository, keeping the folder structure:

```
.nojekyll               (empty file; tells GitHub Pages not to run Jekyll)
README.md
index.html              App shell (top bar, sidebar menu, footer, bottom tabs)
css/app.css             Styles (light and dark themes)
js/app.js               Router, menu, views (VIEWS), navigation (NAV), search, theme, backup
data/app-meta.js        App name, version, attribution (window.APP_META), menu links (window.APP_LINKS)
                        and the commented MIGRATE_KEYS example
data/changelog.js       What's new entries (window.APP_CHANGELOG)
data/hospital.js        Hospital, program, posts and year levels (window.HOSPITAL), shared across apps
data/strings.js         UI strings in English and Tagalog (window.STRINGS)
data/pages-1.js         Pages 1 to 15 (window.CBT_PAGES, window.CBT_SECTIONS)
data/pages-2.js         Pages 16 to 27
data/worksheets.js      Worksheet definitions (window.CBT_WORKSHEETS)
data/examples.js        Worked examples for pages 1, 5, 7 to 9, 11, 12, 14 to 24, 26, 27 (window.CBT_EXAMPLES)
data/quiz.js            Review questions, four per page (window.CBT_QUIZ); first choice is the correct one
data/vignettes.js       Practice cases and their answer buttons (window.CBT_VIGNETTES, window.CBT_CATS)
data/scripts.js         Read-aloud therapist scripts, one per page (window.CBT_SCRIPTS)
data/tools.js           Text for the breathing pacer, meditation timer, sleep diary and session planner (window.CBT_TOOLS)
data/glossary.js        Glossary terms; also the flashcards and tap-to-define (window.CBT_GLOSSARY). Ids must stay stable
js/skins.js             Shared colour themes
js/offline.js           Shared Offline copy panel
offline-files.json      File list for the Offline copy panel
icons/                  icon-192.png, icon-512.png, icon-maskable-512.png (required),
                        favicon-32.png, favicon-64.png, apple-touch-icon.png (recommended)
manifest.webmanifest    Install metadata
sw.js                   Offline cache
```

The header logo uses `icons/icon-192.png`.

## Publish on GitHub Pages

1. Create a new repository named `CBT3` on GitHub and upload all files in this folder, keeping the folder structure.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://isaymotion.github.io/CBT3/`.
5. On a phone, open that link, then use **Add to Home Screen** (iPhone Safari) or **Install app** (Android Chrome).

There is no build step and no dependencies. To preview locally, run `python3 -m http.server` in this folder and visit `http://localhost:8000`.

## Adding a screen

1. In `js/app.js`, inside the `APP VIEWS` section, add `VIEWS.myscreen = function (arg) { return '<div class="wrap page">...</div>'; };` (use `esc()` on any data).
2. Add one entry to the `NAV` array: `{ label: 'My screen', href: '#/myscreen', icon: 'star', group: 'Screens' }`. That adds it to the sidebar, the drawer and the home tiles.
3. Optional: add rows to `SEARCH_INDEX` (`{title, text, href, kind}`) so the screen shows up in search.
4. Add an entry to the top of `data/changelog.js` and bump the version (below).

Reusable CSS classes are in `css/app.css`: `btn`, `btn--solid`, `link-btn`, `filters`/`filter`, `seg`, `card`, `row`, `callout`, `table-wrap`, `page`/`page__head`, `crumb`, `empty`, `badge`, `meter`. Flashcards, quizzes and spaced repetition are not included; copy them from the Stahl or DSMVapp repos if a study app needs them.

## Shared data, languages and other apps

- `data/hospital.js` defines `window.HOSPITAL` (hospital name, program, province, posts, year levels, form prefix). It is shared across the apps: edit it in one place and copy the file to the others instead of hardcoding these values.
- `data/strings.js` defines `window.STRINGS = { en, tl }` for the shell's own UI text. Use `t('key')` in `js/app.js`; it falls back to English, then to the key. The Tagalog values were approved by Dr. Navarro on 24 December 2026; ask her to review any new ones. Add the same key to both languages when you add shell text.
- `window.APP_LINKS` (in `data/app-meta.js`) feeds the "Other apps" menu group. The entry matching this app's own repo slug is skipped, so the same list works in every app. These links never appear in the home tiles, search or tab bar.
- `window.MIGRATE_KEYS` (optional; a commented example is in `data/app-meta.js`) is for a restyled app whose storage prefix changed: at startup each saved key under an old prefix is copied under the new prefix and the old key removed, so saved progress survives.

## Version and What's new

- The app version is a semantic version string (for example `1.0.0`). It lives in `data/app-meta.js` (`version`), in the first entry of `data/changelog.js`, and in `sw.js` (`VERSION`).
- `data/changelog.js` is newest first. Each entry is `{version, date, title, items:[{type, text}]}` where `date` is ISO `YYYY-MM-DD` and `type` is `feature`, `update`, `correction` or `content`. Write plain sentences, sentence-case titles, no emoji, and start an item with the feature name and a colon.
- For every release: add the changelog entry at the top, update `version` in `data/app-meta.js`, set `VERSION` in `sw.js` to the same version (this makes returning users get the new files), and update "Latest version December 2026" in `index.html`, `data/app-meta.js` and this README.
- The unseen badge is keyed on the version string: visitors see a count of entries newer than the last version they opened on the What's new page.
- Storage keys start with `csg:v1:`, and cache names start with `cbt3-`. All isaymotion apps share one origin (`isaymotion.github.io`), so keep both unique per app. Do not change them after release, or saved data will be lost.

## Attribution

App created by Isabella Navarro, MD. Latest version December 2026. isaymotion@gmail.com

An independent study aid for psychiatry residents built from The CBT Flip Chart (Seth J. Gillihan, PhD; PESI Publishing, 2021). Not affiliated with or endorsed by the author or publisher. Not a substitute for the source book or for clinical judgment.
