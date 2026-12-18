# CBT Session Guide (repo isaymotion/CBT3): handoff

Last updated: 18 Dec 2026, after Pass 1 (version 1.0.0).

## 1. Project and audience
- A bilingual (English + Tagalog) web app that follows *The CBT Flip Chart* (Seth J. Gillihan, PhD; PESI, 2021) page by page.
- Two audiences: psychiatry residents learning to deliver CBT psychoeducation, and patients in session (Present mode).
- Repo `isaymotion/CBT3`, branch `main` (site), branch `dev-tools` (this file + test script). Live URL once Pages is on: https://isaymotion.github.io/CBT3/ (Dr. Navarro must enable Settings > Pages > main / root; not confirmed done).
- Sibling repo `isaymotion/CBT` is a different app (CBT Trainer, teal, cache prefix `cbt-`). Do not confuse or reuse its prefixes.

## 2. Fixed rules
- Load skills first: `isaymotion-app-design`, `isaymotion-study-app`, `usap-tayo-integration`. They own the shell, QA scripts and delivery rules.
- Attribution line, exact: `App created by Isabella Navarro, MD. Latest version <Month YYYY>. isaymotion@gmail.com`.
- App name "CBT Session Guide" (short "CBT Guide"), hue violet (268), storage prefix `csg:v1:`, cache prefix `cbt3-`.
- Copyright: concepts and page order follow the chart; ALL wording, examples, diagrams, worksheets and Tagalog are original. Never copy the chart's text, examples (e.g. its dog example) or artwork, and never commit the PDF.
- Content only from the chart's concepts. App-added supervision/safety notes are allowed but must read as notes for the therapist.
- Tagalog: everyday conversational Filipino, "tayo/natin" voice on patient pages, "po/ninyo" in scripts. Think/Act/Be = Isip/Kilos/Malay. Kept in English: CBT, mindfulness, exposure, panic, stress, OCD, PTSD, behavioral activation. All Tagalog is DRAFT until Dr. Navarro reviews; the app shows a draft notice.
- No patient identifiers anywhere; worksheets store only on the device.
- Mode colours: think blue, act orange, be green (`--think --act --be`), deliberately not the chart's palette.
- User preferences: use subagents for simpler tasks (Claude keeps design, clinical content, final review). Give a handoff with a copy-paste restart prompt at the end of every 2 exchanges, or earlier when asked. She wants several passes so the Tagalog becomes comprehensive.

## 3. Architecture and data formats
Plain HTML/CSS/JS, no build. `index.html`, `css/app.css` (app styles appended after the marker "CBT Session Guide: pages, present mode, worksheets"), `js/app.js` (shell + app screens in the block starting "CBT Session Guide screens"), `js/skins.js`, `js/offline.js`, `sw.js`, `offline-files.json`, `data/*.js`.

Every content text is a pair `["English", "Tagalog"]`.

`data/pages-1.js` (pages 1-15, also `CBT_SECTIONS`) and `data/pages-2.js` (16-27) build `window.CBT_PAGES`:
```js
{ n: 4, sec: "think", ws: "thoughts", title: [en, tl], lead: [en, tl],
  blocks: [ { t: "items", h: [en, tl], items: [ { m: "think", h: [en, tl], d: [en, tl] } ] } ],
  ex: { h: [en, tl], rows: [ [[en, tl], [en, tl]] ] },   // optional worked example (Therapist view)
  script: { h: [en, tl], x: [en, tl] },                   // optional, page 14 only so far
  notes: [ [en, tl] ] }                                   // talking points (Therapist view)
```
Block types: `items` (tap-to-reveal cards; `m` = think|act|be; `plus`), `tri` (3 linked nodes), `flow` (`steps`, `loop: true` for a cycle), `groups` (`groups: [{h, m, items}]`), `say` (`x`).
Sections: `s1`, `think`, `act`, `be`, `s2`.

`data/worksheets.js` builds `window.CBT_WORKSHEETS`:
```js
{ id: "exposure", pages: [10, 21, 22], title: [en, tl], intro: [en, tl],
  fields: [ { id: "ladder", type: "table", rows: 8, sortBy: "diff", label: [en, tl],
              cols: [ { id: "diff", type: "num", min: 0, max: 10, label: [en, tl] } ] } ] }
```
Field types: text, area, list (`n`), table (`rows` or `fixed` row labels; col types text|num|sel), pick (`opts`). Saved under store key `ws:<id>`.

UI strings: `data/strings.js`, keys `nav.* home.* pages.* pg.* ws.* guide.*` in both `en` and `tl` (key sets must match).

Routes: `#/pages`, `#/pages/<n>`, `#/present/<n>`, `#/worksheets`, `#/worksheets/<id>`, `#/guide`. Store keys: `clang` (en|tl|both, default both), `pview` (patient|therapist), `seen` (array), `last`.

## 4. Recipe for a pass
1. Clone main; load the three skills.
2. Edit data files and/or the screens block in `js/app.js`; add strings to BOTH language blocks; add NAV entry + tab if a new screen.
3. Bump the version in `data/app-meta.js`, `sw.js` (`VERSION`), and add a `data/changelog.js` entry (newest first). Add any new file to `CORE` in `sw.js` and to the `<script>` list in `index.html`.
4. Run `make_offline_list.py`, `check_design.py --browser`, then `qa.py`. Delete `_qa/`.
5. Update README features, commit, push main. Update this file (project `claude/handoff.md` and `HANDOFF.md` on dev-tools).

## 5. Commands
```bash
git clone --depth 1 https://github.com/isaymotion/cbt3 cbt3 && cd cbt3
git fetch --depth 1 origin dev-tools && git show FETCH_HEAD:qa.py > ../qa.py
D=<path of the isaymotion-app-design skill>
node --check js/app.js
python3 $D/scripts/make_offline_list.py .
python3 $D/scripts/check_design.py . --browser      # expect: PASS — design contract met
python3 -m http.server 8765 &                        # from the repo root
python3 ../qa.py                                     # expect: errors [] and overflow [] 0
```
`qa.py` visits every route at phone/iPad/desktop sizes in every view and language, tests worksheet save, sort and persistence, reveal-all and Present mode, and writes screenshots next to itself. Needs `pip install playwright cairosvg --break-system-packages` (cairosvg is for `make_icons.py`).

## 6. Status
| Item | State |
|---|---|
| Shell, icons, offline list, README | Done (1.0.0) |
| 27 pages, EN + TL, patient/therapist views | Done; Tagalog draft |
| Worked examples | 7 of 27 pages (2, 3, 4, 6, 10, 13, 25); read-aloud script on page 14 |
| Present mode | Done |
| Worksheets | 10 done |
| Teach-back, vignettes, Think/Act/Be sorter, quizzes | Not started (Pass 2) |
| Full Tagalog therapist scripts, breathing pacer, meditation timer, sleep diary, session planner | Not started (Pass 3) |
| Flashcards/SRS, glossary, section list on long pages | Not started |
| GitHub Pages enabled | Unknown; ask her |
| Print on a real device, offline download, install | Untested |

## 7. Next steps (Pass 2, version 1.1.0)
1. Ask whether Pages is on and whether she has Tagalog corrections; apply them first.
2. Teach-back mode on each page: show patient side, resident types or says the explanation, reveal talking points, self-rate (store per page).
3. Practice vignettes (new `data/vignettes.js`, bilingual): label the distortion (10 types), fill the triangle, order an exposure ladder and check the four principles, spot unsafe ladder items.
4. Think/Act/Be sorter for pages 16-27, plus a comparison view across conditions.
5. Quiz per page with spaced review, using the SM-2 pattern in the design skill's `references/js-patterns.md` section 8.
6. Add worked examples to the pages that lack one.

## 8. Pitfalls
- In CSS, do not set a default `--c` on `.it` or `.grp`; it overrides the mode colour. Use `var(--c, var(--ink-3))`.
- `.tag .bi .bi__b` needs that specificity or Present mode greys out the second language.
- Present mode hides the shell via `body.presenting`, toggled in `setView`.
- Screens are named `pages` and `worksheets` for both list and detail so the tab bar highlights correctly.
- `check_sw.py` fails if `offline-files.json` is stale: rerun `make_offline_list.py` after any file change.
- Shell cwd resets between commands; use absolute paths.
- The repo URL path is case-sensitive on Pages (`/CBT3/`).

## 9. Files to re-attach
- `CBT_Flip_Chart.pdf` (68 pages: each chart page has a therapist side then a client side). Needed only when checking or deepening content against the chart (worked examples, Pass 3 scripts). Not needed for Pass 2 features built on the existing data.
