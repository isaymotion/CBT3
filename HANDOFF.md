# CBT Session Guide (repo isaymotion/CBT3): handoff

Last updated: 18 Dec 2026, after Pass 2 (version 1.1.0) was pushed to `main` (commit `0cdead0`).

## 1. Project and audience
- A bilingual (English + Tagalog) web app that follows *The CBT Flip Chart* (Seth J. Gillihan, PhD; PESI, 2021) page by page.
- Two audiences: psychiatry residents learning to deliver CBT psychoeducation, and patients in session (Present mode).
- Repo `isaymotion/CBT3`, branch `main` (site), branch `dev-tools` (this file as `HANDOFF.md` + test script `qa.py`). Live URL once Pages is on: https://isaymotion.github.io/CBT3/ (Dr. Navarro must enable Settings > Pages > main / root; asked twice, not yet confirmed).
- Sibling repo `isaymotion/CBT` is a different app (CBT Trainer, teal, cache prefix `cbt-`). Do not confuse or reuse its prefixes.

## 2. Fixed rules
- Load skills first: `isaymotion-app-design`, `isaymotion-study-app`, `usap-tayo-integration`. They own the shell, QA scripts and delivery rules.
- Attribution line, exact: `App created by Isabella Navarro, MD. Latest version <Month YYYY>. isaymotion@gmail.com`.
- App name "CBT Session Guide" (short "CBT Guide"), hue violet (268), storage prefix `csg:v1:`, cache prefix `cbt3-`.
- Copyright: concepts and page order follow the chart; ALL wording, examples, diagrams, worksheets, quiz questions, practice cases and Tagalog are original. Never copy the chart's text, examples (e.g. its dog example) or artwork, and never commit the PDF.
- Content only from the chart's concepts. App-added supervision/safety notes are allowed but must read as notes for the therapist.
- Tagalog: everyday conversational Filipino, "tayo/natin" voice on patient pages, "po/ninyo" in scripts. Think/Act/Be = Isip/Kilos/Malay. Kept in English: CBT, mindfulness, exposure, panic, stress, OCD, PTSD, behavioral activation, teach-back, quiz. Reuse the Tagalog terms already on the pages (e.g. "Bukás-loob na pagtanggap", "Kusang pagbabalik ng alaala", "Sobrang alerto ang katawan", "mabagal at maluwag na paghinga", "Mga sitwasyong nag-uudyok"); print a page's headings before writing new text about it. All Tagalog is DRAFT until Dr. Navarro reviews; the app shows a draft notice.
- No patient identifiers anywhere; worksheets and teach-back notes store only on the device. Practice cases are invented and say so.
- Mode colours: think blue, act orange, be green (`--think --act --be`), deliberately not the chart's palette.
- App icon: her supplied pixel-art image (brain held in hands, "CBT FLIP" banner), cropped to the frame with the pale border replaced by dark teal `#183E4A`. Source sent to her as `CBT-Guide-icon.png`. PNG icons are palette-quantized to keep the offline copy small. `icons/icon.svg` was removed (nothing links it).
- User preferences: use subagents for simpler tasks (Claude keeps design, clinical content, final review). Give a handoff with a copy-paste restart prompt at the end of every 2 exchanges, or earlier when asked. She wants several passes so the Tagalog becomes comprehensive.

## 3. Architecture and data formats
Plain HTML/CSS/JS, no build. `index.html`, `css/app.css` (app styles after the marker "CBT Session Guide: pages, present mode, worksheets"; Practice styles after "Practice (1.1.0)"), `js/app.js` (shell + app screens in the block starting "CBT Session Guide screens"; Practice in the block starting "Practice (1.1.0)"), `js/skins.js`, `js/offline.js`, `sw.js`, `offline-files.json`, `data/*.js`.

Every content text is a pair `["English", "Tagalog"]`.

`data/pages-1.js` (pages 1-15, also `CBT_SECTIONS`) and `data/pages-2.js` (16-27) build `window.CBT_PAGES`:
```js
{ n: 4, sec: "think", ws: "thoughts", title: [en, tl], lead: [en, tl],
  blocks: [ { t: "items", h: [en, tl], items: [ { m: "think", h: [en, tl], d: [en, tl] } ] } ],
  ex: { h: [en, tl], rows: [ [[en, tl], [en, tl]] ] },   // worked example (Therapist view)
  script: { h: [en, tl], x: [en, tl] },                   // optional, page 14 only so far
  notes: [ [en, tl] ] }                                   // talking points (Therapist view)
```
Block types: `items` (tap-to-reveal cards; `m` = think|act|be; `plus`), `tri` (3 linked nodes), `flow` (`steps`, `loop: true` for a cycle), `groups` (`groups: [{h, m, items}]`), `say` (`x`).
Sections: `s1`, `think`, `act`, `be`, `s2`.

`data/examples.js` (1.1.0): `window.CBT_EXAMPLES = { <page n>: { h, rows } }` for the 20 pages without an inline `ex`; `js/app.js` attaches them at start-up (inline `ex` wins).

`data/quiz.js` (1.1.0): `Q(page, id, [q en, q tl], [[choice en, tl] x3], [why en, tl])` builds `window.CBT_QUIZ`. THE FIRST CHOICE IS THE CORRECT ONE (the app shuffles). Ids `p01a`..`p27c` must never change (spaced-review progress is keyed on them). 81 questions, 3 per page.

`data/vignettes.js` (1.1.0): `window.CBT_CATS` (answer buttons: `dist` 10 distortions, `tfa` thought/feeling/action, `prin` 4 exposure principles) and `window.CBT_VIGNETTES`, 12 sets:
```js
{ id, kind: "classify", cats: "dist"|"tfa"|"prin", pages: [..], title, intro, scene?, cards: [ { x, ok: [catId, ...], why } ] }
{ id, kind: "order", pages, title, intro, scene, steps: [ { x, d } ] }       // written easiest first; d = typical rating
{ id, kind: "flag",  pages, title, intro, scene, items: [ { x, bad, why } ] } // tick the items that do not belong
```
Current ids: dist-a, dist-b, tri-a, tri-b, tri-c, prin-a, ladder-meeting, ladder-bus, ladder-ocd, unsafe-drive, unsafe-street, unsafe-ocd. The sorter needs no data: it is built from each page's own `m` tags (pages 16-27; page 16 uses its group headings as buttons).

`data/worksheets.js` builds `window.CBT_WORKSHEETS` (10 sheets; field types text, area, list, table, pick; saved under `ws:<id>`).

UI strings: `data/strings.js`, keys `nav.* home.* pages.* pg.* ws.* guide.* pr.* tb.* qz.* cs.* so.* cm.*` in both `en` and `tl` (key sets must match; 265 keys each).

Routes: `#/pages`, `#/pages/<n>`, `#/present/<n>`, `#/worksheets`, `#/worksheets/<id>`, `#/guide`, and under one screen named `practice` (so the tab bar highlights): `#/practice`, `#/practice/teach[/<n>]`, `#/practice/quiz[/<n>|/review]`, `#/practice/cases[/<id>]`, `#/practice/sort[/<n>|/all]`, `#/practice/compare`.
Store keys: `clang` (en|tl|both, default both), `pview` (patient|therapist), `seen`, `last`, `ws:<id>`, `srs` (question id -> SM-2 card `{i,e,r,l,d}`), `tb` (page -> `{r: 1..3, d, x: typed text}`), `pr` (set id -> `{b: best, n, d}`).
Running exercises live in memory in `SESS`, keyed by the route hash; `data-act` buttons: q-pick, q-rate, c-pick, c-next, o-move, x-check, p-restart, tb-reveal.

## 4. Recipe for a pass
1. Clone main; load the three skills.
2. Edit data files and/or the screens blocks in `js/app.js`; add strings to BOTH language blocks; add NAV entry + tab if a new screen.
3. Bump the version in `data/app-meta.js`, `sw.js` (`VERSION`), and add a `data/changelog.js` entry (newest first). Add any new file to `CORE` in `sw.js` and to the `<script>` list in `index.html`.
4. Run `make_offline_list.py`, `check_design.py --browser`, then `qa.py`. Delete `_qa/`.
5. Update README features and commit. ASK HER before pushing: a push needs her explicit yes in chat. The repo must also be attached to the session with push access first (the `add_repo` tool, owner `isaymotion`, repo `CBT3`, access `push`), or the git proxy answers 403. Then `git -c push.negotiate=true push origin main`.
6. Update this file in the project (`claude/handoff.md`) and as `HANDOFF.md` on `dev-tools`, with `qa.py` if it changed.

## 5. Commands
```bash
git clone --depth 1 https://github.com/isaymotion/cbt3 cbt3 && cd cbt3
git fetch --depth 1 origin dev-tools && git show FETCH_HEAD:qa.py > ../qa.py
D=<path of the isaymotion-app-design skill>
pip install playwright cairosvg --break-system-packages    # not preinstalled
node --check js/app.js
python3 $D/scripts/make_offline_list.py .
python3 $D/scripts/check_design.py . --browser      # expect: PASS — design contract met
python3 -m http.server 8765 &                        # from the repo root
mkdir ../qa_out && cd ../qa_out && python3 ../qa.py  # expect: errors [] and overflow [] 0
```
`qa.py` (1.1.0 version) visits every route at phone/iPad/desktop sizes, tests worksheet save, sort and persistence, reveal-all and Present mode, and runs the Practice flows: quiz to the end card and SRS keys, a classify set and restart, ladder sorting to "5 of 5 correct", unsafe items to "6 of 6 correct", teach-back text and rating after reload, compare filter (30 -> 10 groups), Practice tab highlight. It writes screenshots into the current folder.

## 6. Status
| Item | State |
|---|---|
| Shell, offline list, README | Done (1.1.0) |
| App icon from her image | Done (1.1.0) |
| 27 pages, EN + TL, patient/therapist views | Done; Tagalog draft |
| Worked examples | All 27 pages (7 inline, 20 in `data/examples.js`); NOT yet checked against the chart PDF |
| Present mode | Done |
| Worksheets | 10 done |
| Teach-back, quiz (81 Q, SM-2), practice cases (12 sets), sorter, compare | Done (1.1.0); Tagalog draft |
| Pushed to GitHub | 1.1.0 on `main` (`0cdead0`) |
| Full Tagalog therapist scripts, breathing pacer, meditation timer, sleep diary, session planner | Not started (Pass 3) |
| Flashcards, glossary, section list on long pages | Not started |
| GitHub Pages enabled | Unknown; asked twice, no answer yet |
| Print on a real device, offline download, install | Untested |

## 7. Next steps
1. Get her answers: (a) is GitHub Pages on, (b) any Tagalog corrections for 1.0.0 or 1.1.0. Apply corrections first.
2. Pass 3 (version 1.2.0): full Tagalog read-aloud therapist scripts per page (like page 14's), breathing pacer (in 4, out 6) for pages 19, 22, 23, meditation timer for page 14, sleep diary for page 26, session planner.
3. Check the 20 new worked examples and the quiz against the chart PDF (needs the PDF re-attached).
4. Later: glossary with tap-to-define, section list on long pages, more quiz questions per page (keep ids stable), more vignette sets (worry sorting, anger map, sleep).

## 8. Pitfalls
- In CSS, do not set a default `--c` on `.it` or `.grp`; it overrides the mode colour. Use `var(--c, var(--ink-3))`.
- `.tag .bi .bi__b` needs that specificity or Present mode greys out the second language.
- Present mode hides the shell via `body.presenting`, toggled in `setView`.
- Screens are named `pages`, `worksheets` and `practice` for both list and detail so the tab bar highlights correctly.
- `.result` belongs to the search page. The end-of-set card is `.endcard`; do not reuse `.result`.
- On phones `.prow .chip` is hidden unless it has `chip--on` or `chip--keep`.
- `check_sw.py` fails if `offline-files.json` is stale: rerun `make_offline_list.py` after any file change.
- Shell cwd resets between commands; use absolute paths.
- The repo URL path is case-sensitive on Pages (`/CBT3/`).
- `make_icons.py` writes large PNGs from a photo-like source; quantize to 256 colours afterwards.

## 9. Files to re-attach
- `CBT_Flip_Chart.pdf` (68 pages: each chart page has a therapist side then a client side). Needed for step 3 above and for Pass 3 scripts. Not needed for the timers, pacer, sleep diary or planner.
