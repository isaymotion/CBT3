# CBT Session Guide (repo isaymotion/CBT3): handoff

> **Read this first (22 Dec 2026, version 1.5.0, `main` at `e2d9404`).** The master copy of this handoff is `claude/handoff.md` in the claude.ai Project "CBT Flip Chart". Below is the 1.4.0 text; where it differs from this box, this box wins.
>
> - **New in 1.5.0:** `data/takehome.js` (`H(n, en, tl)` -> `window.CBT_TAKEHOME`) and `#/pages/<n>/takehome` (`takehomeView`, store key `hlang`, styles `.th*`); `#/present/<n>/example` (`exampleCards`, `patientRows`); `pageNav(p, base, tail)`; wake lock in Present mode (`AFTER.present`, `wakeN`); `setView` sets `body.presenting` from the presence of `.present`. 369 strings per language.
> - **Chart check done** for scripts, examples, quiz and glossary. Key points: page 20 "Break tasks down" answers BOTH fears; page 25 "enough time" means not being rushed; page 7 log is about a week, enjoyment and importance; page 22 breathing helps the person stay and does not prevent panic; page 10 "sustained" means long enough for new learning. Worksheets, Tools and cases only had the wording scan.
> - **Tests:** `qa.py` (expect `errors []`, `overflow [] 0`), then `qa15.py` (expect `1.5.0 errors [] problems 0`). With the PDF: `pdftotext <pdf> /home/claude/chart.txt && node overlap.js 8`. Do not edit repo files while `qa.py` runs.
> - **Next:** Tagalog corrections for 1.0.0 to 1.5.0; which kept therapist and safety additions to remove; Pass 7 (1.6.0): phone feedback, printing a whole session's take-home pages from the planner, line-by-line check of worksheets, Tools and cases, resident progress view.

Last updated: 19 Dec 2026, after Pass 5 (version 1.4.0) was pushed to `main` (commit `cfe1a52`).

## 1. Project and audience
- A bilingual (English + Tagalog) web app that follows *The CBT Flip Chart* (Seth J. Gillihan, PhD; PESI, 2021) page by page.
- Two audiences: psychiatry residents learning to deliver CBT psychoeducation, and patients in session (Present mode).
- Repo `isaymotion/CBT3`, branch `main` (site), branch `dev-tools` (this file as `HANDOFF.md` + test script `qa.py`). Live URL: https://isaymotion.github.io/CBT3/ (Dr. Navarro confirmed on 18 Dec 2026 that GitHub Pages is on).
- Sibling repo `isaymotion/CBT` is a different app (CBT Trainer, teal, cache prefix `cbt-`). Do not confuse or reuse its prefixes.

## 2. Fixed rules
- Load skills first: `isaymotion-app-design`, `isaymotion-study-app`, `usap-tayo-integration`. They own the shell, QA scripts and delivery rules.
- Attribution line, exact: `App created by Isabella Navarro, MD. Latest version <Month YYYY>. isaymotion@gmail.com`.
- App name "CBT Session Guide" (short "CBT Guide"), hue violet (268), storage prefix `csg:v1:`, cache prefix `cbt3-`.
- Copyright: concepts and page order follow the chart; ALL wording, examples, diagrams, worksheets, quiz questions, practice cases, glossary definitions and Tagalog are original. Never copy the chart's text, examples (e.g. its dog example) or artwork, and never commit the PDF.
- Content only from the chart's concepts. App-added supervision/safety notes are allowed but must read as notes for the therapist.
- Tagalog: everyday conversational Filipino, "tayo/natin" voice on patient pages, "po/ninyo" in scripts. Think/Act/Be = Isip/Kilos/Malay. Kept in English: CBT, mindfulness, exposure, panic, stress, OCD, PTSD, behavioral activation, imaginal exposure, obsession, compulsion, teach-back, quiz, flashcard. Reuse the Tagalog terms already on the pages (e.g. "Bukás-loob na pagtanggap", "Kusang pagbabalik ng alaala", "Sobrang alerto ang katawan", "mabagal at maluwag na paghinga", "Mga sitwasyong nag-uudyok"); print a page's headings before writing new text about it. All Tagalog is DRAFT until Dr. Navarro reviews; the app shows a draft notice.
- No patient identifiers anywhere; worksheets and teach-back notes store only on the device. Practice cases are invented and say so.
- Mode colours: think blue, act orange, be green (`--think --act --be`), deliberately not the chart's palette.
- App icon: her supplied pixel-art image (brain held in hands, "CBT FLIP" banner), cropped to the frame with the pale border replaced by dark teal `#183E4A`. Source sent to her as `CBT-Guide-icon.png`. PNG icons are palette-quantized to keep the offline copy small. `icons/icon.svg` was removed (nothing links it).
- User preferences: use subagents for simpler tasks (Claude keeps design, clinical content, final review). Give a handoff with a copy-paste restart prompt at the end of every 2 exchanges, or earlier when asked. She wants several passes so the Tagalog becomes comprehensive.
- Pushing: on 18 and 19 Dec 2026 she asked for the push in the same message as the work ("Push to repo after"), and that counted as her yes. If a request does not say to push, ask first.

## 3. Architecture and data formats
Plain HTML/CSS/JS, no build. `index.html`, `css/app.css` (app styles after the marker "CBT Session Guide: pages, present mode, worksheets"; Practice styles after "Practice (1.1.0)"; Tools styles after "Tools (1.2.0)"; glossary, flashcards and section list after "Glossary, tap-to-define, flashcards, section list (1.3.0)"), `js/app.js` (shell + app screens in the block starting "CBT Session Guide screens"; Practice in the block starting "Practice (1.1.0)"; Tools in the block starting "Tools (1.2.0)", just before the Router), `js/skins.js`, `js/offline.js`, `sw.js`, `offline-files.json`, `data/*.js`.

Every content text is a pair `["English", "Tagalog"]`.

`data/pages-1.js` (pages 1-15, also `CBT_SECTIONS`) and `data/pages-2.js` (16-27) build `window.CBT_PAGES`:
```js
{ n: 4, sec: "think", ws: "thoughts", title: [en, tl], lead: [en, tl],
  blocks: [ { t: "items", h: [en, tl], items: [ { m: "think", h: [en, tl], d: [en, tl] } ] } ],
  ex: { h: [en, tl], rows: [ [[en, tl], [en, tl]] ] },   // worked example (Therapist view)
  script: { h: [en, tl], x: [en, tl] },                   // inline on page 14 only; the rest come from data/scripts.js
  notes: [ [en, tl] ] }                                   // talking points (Therapist view)
```
Block types: `items` (tap-to-reveal cards; `m` = think|act|be; `plus`), `tri` (3 linked nodes), `flow` (`steps`, `loop: true` for a cycle), `groups` (`groups: [{h, m, items}]`), `say` (`x`).
Sections: `s1`, `think`, `act`, `be`, `s2`.

`data/examples.js` (1.1.0): `window.CBT_EXAMPLES = { <page n>: { h, rows } }` for the 20 pages without an inline `ex`; `js/app.js` attaches them at start-up (inline `ex` wins).

`data/quiz.js` (1.1.0): `Q(page, id, [q en, q tl], [[choice en, tl] x3], [why en, tl])` builds `window.CBT_QUIZ`. THE FIRST CHOICE IS THE CORRECT ONE (the app shuffles). Ids `p01a`..`p27d` must never change (spaced-review progress is keyed on them). 108 questions, 4 per page: a..c from 1.1.0, d added in 1.4.0 as one block at the end of the file. The d questions reuse the pages' Tagalog terms (e.g. "Pagpapalaki ng sakuna", "Tuon sa kasalukuyan", "Sabihin ang kailangan", "Maiikling yugto ng trabaho"); a term change on a page must also be mirrored here.

`data/vignettes.js` (1.1.0, six sets added in 1.3.0): `window.CBT_CATS` (answer buttons: `dist` 10 distortions, `tfa` thought/feeling/action, `prin` 4 exposure principles; from 1.3.0 also `ctrl` in/not in her hands, `fear` the two procrastination fears, `ocd` obsession/compulsion, `ptsd` the four approaches, `anger` event/experience/expression) and `window.CBT_VIGNETTES`, 18 sets:
```js
{ id, kind: "classify", cats: "dist"|"tfa"|"prin"|..., pages: [..], title, intro, scene?, cards: [ { x, ok: [catId, ...], why } ] }
{ id, kind: "order", pages, title, intro, scene, steps: [ { x, d } ] }       // written easiest first; d = typical rating
{ id, kind: "flag",  pages, title, intro, scene, items: [ { x, bad, why } ] } // tick the items that do not belong
```
Optional on any set: `grp: "apply"` (lists it under "Apply to a condition" on the cases screen; otherwise the group is `cats` or `kind`). Optional on a flag set: `tick`, `keep`, `remove`, `note` = strings keys that replace the exposure-ladder wording (used by `sleep-plan`).
Ids: dist-a, dist-b, tri-a, tri-b, tri-c, prin-a, ladder-meeting, ladder-bus, ladder-ocd, unsafe-drive, unsafe-street, unsafe-ocd, and from 1.3.0 worry-ctrl (p19), fear-two (p20), ocd-cycle (p24), ptsd-match (p23), anger-map (p25), sleep-plan (p26, flag). The sorter needs no data: it is built from each page's own `m` tags (pages 16-27; page 16 uses its group headings as buttons).

`data/worksheets.js` builds `window.CBT_WORKSHEETS` (10 sheets; field types text, area, list, table, pick; saved under `ws:<id>`).

`data/scripts.js` (1.2.0): `S(n, en, tl)` builds `window.CBT_SCRIPTS = { <page n>: { h, x } }`, a one-minute read-aloud therapist script for 26 pages (all but 14, which keeps its inline guided practice). `js/app.js` attaches them at start-up as `page.script` (inline wins) and `scriptHTML(p)` renders them in Therapist view and in teach-back, with the note string `pg.scriptNote`. Tagalog scripts use the "po/ninyo" register. Each script only restates ideas already on its page; they were written WITHOUT the PDF, from the app's own page content.

`data/tools.js` (1.2.0): `window.CBT_TOOLS = { breathe, timer, sleep, planner }`, each `{ icon, pages: [..], title, intro, ..., therapist }` (pairs). `pages` decides which flip chart pages and Present-mode bars link to the tool (`toolsFor(n)`, `toolLinks(p)`): breathe 19, 22, 23; timer 14; sleep 26; planner none.

`data/glossary.js` (1.3.0): `G(id, sec, pages, [term en, tl], [definition en, tl], opts)` builds `window.CBT_GLOSSARY`, 85 terms (s1 9, think 15, act 12, be 12, s2 37). One source for three features: the Glossary screen, the flashcards, and tap-to-define.
- `id` must never change (flashcard progress and `#/glossary/<id>` links are keyed on it). `pages[0]` is the term's home page.
- `opts.m` = think|act|be colour (defaults from `sec`). `opts.k` = `[[English phrases], [Tagalog phrases]]` that become tap-to-define links; left out = the term itself; `k: 0` = never linked (words too common to underline, e.g. stress, worry, mindfulness).
- Meaning-first cards (1.4.0): `maskDef(g, L)` in `js/app.js` hides the term's own words in the definition as "…" (the term without its bracket, the bracket text, the `k` phrases, and each word of these with 4+ letters not in `FC_STOP`). No data change was needed. A few definitions still hint at their term after masking (e.g. `leaves`, `exposure` lists its own principles); rewrite those definitions if she finds a card too easy. Store key `fcDir` (`d`, or deleted for term first), radios `name="fcdir"` on the cards home and runner.
- Each definition only restates the page it points to; written WITHOUT the PDF. 14 Tagalog terms are noun forms made from the pages' phrases and are not on the pages verbatim: goal, leaves, monitor, schedule, follow, accountable, ladder, uncertainty, discomfort, sensations, prevent, assert, winddown, effort. Ask her to check these first.

Tap-to-define (`glLink`, `biG` in `js/app.js`): only while `pageView` draws a page (`glUsed` is set), the first mention of a term per language becomes `<button class="gl" data-gl="id">`, skipping terms whose home page is the current page. Applied to the lead, reveal text, `say`, group items, example answers, scripts and talking points; NOT to headings, Present mode, teach-back or any other screen. Matching is plain `indexOf` with a Unicode word-boundary check (no regex lookbehind, for older iPhones). The pop-up is one reused `#glpop` panel (`glOpen`, `glClose`): Esc, outside click, a link inside it or any redraw closes it.

Full-screen tools (1.4.0): `#/tools/breathe/full[/<page>]` and `#/tools/timer/full[/<page>]` draw `breatheView(full, from)` / `timerView(full, from)` inside `.present.toolfull` (Present mode look; `setView` sets `body.presenting` when the screen is `tools` and `parts()[2] === 'full'`). Exit goes to `#/present/<page>` when a page number is given, otherwise to the tool page. Present mode's tool buttons open the full view with the page number. Tool pages have a Full screen button (`to.full`). Other `#/tools/<id>/<x>` routes show Page not found.

Section list on How to use (1.4.0): `VIEWS.guide` builds 7 sections (session, tools, study, practice, tl, safe, src) with `jumpBar(href, secs)` and `jumpNav(href, secs, label, cls)` (both now take an href, not a page) and `AFTER.guide` runs `startSpy()`. Shown in Patient and Therapist view alike.

Section list (design-skill pattern): `pageView` cuts a page into `<section class="sec" id="sec-...">`: `top` (lead + blocks without a heading), `b<i>` for each headed block, then in Therapist view `ex`, `script`, `notes`, then `more` (worksheets, tools, practice links). Therapist view with 4 or more sections shows `.jump` (drop-down bar, hides on scroll down via `body.tabbar-hidden`) and `.jumpnav--side` inside `.readgrid` (wide landscape: `(min-width:1000px) and (orientation:landscape),(min-width:1280px)`). `startSpy()` runs from `AFTER.pages`; `stopSpy()` in `setView`. Aa > Section list writes store key `secNav` (`bar`, or deleted for the default) and `applySecNav()` sets `html[data-secnav="bar"]`. Patient view has no section list.

UI strings: `data/strings.js`, keys `nav.* home.* pages.* pg.* ws.* guide.* pr.* tb.* qz.* cs.* so.* cm.* to.* gl.* fc.* sn.* secnav.*` in both `en` and `tl` (key sets must match; 354 keys each).

Routes: `#/pages`, `#/pages/<n>`, `#/present/<n>`, `#/worksheets`, `#/worksheets/<id>`, `#/guide`, `#/glossary`, `#/glossary/<id>` (opens and scrolls to that term), under one screen named `practice` (so the tab bar highlights): `#/practice`, `#/practice/teach[/<n>]`, `#/practice/quiz[/<n>|/review]`, `#/practice/cards[/review|/<section id>]`, `#/practice/cases[/<id>]`, `#/practice/sort[/<n>|/all]`, `#/practice/compare`, and under one screen named `tools`: `#/tools`, `#/tools/breathe`, `#/tools/timer`, `#/tools/sleep`, `#/tools/planner`, `#/tools/breathe/full[/<n>]`, `#/tools/timer/full[/<n>]`. Glossary and Tools are home tiles and menu entries, not tabs (the tab bar stays Home, Pages, Worksheets, Practice, More).
Store keys: `clang` (en|tl|both, default both), `pview` (patient|therapist), `seen`, `last`, `ws:<id>`, `srs` (question id -> SM-2 card `{i,e,r,l,d}`), `tb` (page -> `{r: 1..3, d, x: typed text}`), `pr` (set id -> `{b: best, n, d}`), from 1.2.0: `brmin` (1|3|5), `mdmin` (3|5|10|15), `bell` (false = off), `med` (`{n: sittings, m: minutes, d}`), `sleep` (array, newest first, max 60, of `{d:'YYYY-MM-DD', b:'HH:MM' into bed, l: min to fall asleep, w: min awake, k:'HH:MM' final waking, o:'HH:MM' out of bed, q: 1..5}`), `plan` (`{n: session number, pages: [..], done: [..], hw: text}`), and from 1.3.0: `fc` (glossary id -> SM-2 card, same shape as `srs`), `secNav` (`bar`); from 1.4.0: `fcDir` (`d`).
Running exercises live in memory in `SESS`, keyed by the route hash; `data-act` buttons: q-pick, q-rate, c-pick, c-next, o-move, x-check, p-restart, tb-reveal, f-flip, f-rate (flashcards: g 1 Again, 2 Hard, 3 Good, 4 Easy; Again returns the card once at the end of the round). Tools: br-toggle, md-toggle, md-reset, sd-add, sd-del, sd-clear, pl-clear; radios `brmin`, `mdmin`; checkboxes `bell`, `pl-page`, `pl-done`; inputs `pl-n`, `pl-hw`. Glossary: input `#gl-q` (filters rows in place by `data-text`), buttons `data-glsec`. Section list: links `data-jump`.
A running pacer or timer lives in `RUN` (interval id); `setView` calls `stopRun()` on every redraw, so changing language or length stops it. The pacer is one 10-second breath (4 in, 6 out) driven by a 100 ms tick that sets the dot's class and transition time. Sleep maths (`sleepCalc`): time in bed = out of bed minus into bed; asleep = final waking minus into bed, minus `l` and `w`; efficiency = asleep / in bed; an entry is refused when waking is after getting up or the result is negative.

## 4. Recipe for a pass
1. Clone main; load the three skills.
2. Edit data files and/or the screens blocks in `js/app.js`; add strings to BOTH language blocks; add NAV entry + tab if a new screen.
3. Bump the version in `data/app-meta.js`, `sw.js` (`VERSION`), and add a `data/changelog.js` entry (newest first). Add any new file to `CORE` in `sw.js` and to the `<script>` list in `index.html`.
4. Run `make_offline_list.py`, `check_design.py --browser`, then `qa.py`. Delete `_qa/`.
5. Update README features and commit. A push needs her explicit yes in chat (asking for the push in the request counts). The repo must also be attached to the session with push access first (the `add_repo` tool, owner `isaymotion`, repo `CBT3`, access `push`), or the git proxy answers 403. Then `git -c push.negotiate=true push origin main`.
6. Update this file in the project (`claude/handoff.md`) and as `HANDOFF.md` on `dev-tools`, with `qa.py` if it changed.

## 5. Commands
```bash
git clone --depth 1 https://github.com/isaymotion/cbt3 cbt3 && cd cbt3
git fetch --depth 1 origin dev-tools && git show FETCH_HEAD:qa.py > ../qa.py
D=<path of the isaymotion-app-design skill>
pip install playwright cairosvg --break-system-packages    # not preinstalled
python3 -m playwright install chromium                      # if the browser is missing
node --check js/app.js
python3 $D/scripts/make_offline_list.py .
python3 $D/scripts/check_design.py . --browser      # expect: PASS — design contract met
python3 -m http.server 8765 &                        # from the repo root
mkdir ../qa_out && cd ../qa_out && python3 ../qa.py  # expect: errors [] and overflow [] 0
```
`qa.py` (1.4.0 version, about 5 minutes) visits every route at phone/iPad/desktop sizes, tests worksheet save, sort and persistence, reveal-all and Present mode, and runs the Practice flows: quiz to the end card and SRS keys, a classify set and restart, ladder sorting to "5 of 5 correct", unsafe items to "6 of 6 correct", teach-back text and rating after reload, compare filter (30 -> 10 groups), Practice tab highlight. From 1.2.0: a script on all 27 pages, tool links on page 19 and in Present 22, the pacer, the timer, the sleep diary (a valid night giving 8 h 00 / 6 h 30 / 81%), the planner. From 1.3.0: glossary (85 terms, search "sakuna" -> 1, no-match message, Think filter -> 15, deep link `#/glossary/observer` open and in view), a glossary hit in search, tap-to-define on page 21 (ids alt, cat, exposure, mind, person; pop-up on screen; Esc closes and returns focus; none in Present or teach-back), the section list (beside the text at 1440x900, bar at 390 and 1024; jump lands the heading under the header; bar hides on scroll down and returns; none in Patient view), flashcards (Think deck: 16 turns, "14 of 15 known on the first try", 1 due), 18 case sets listed, sleep plan "8 of 8 correct" with the wording "Belongs in the plan", the worry set to its end card. From 1.4.0: 108 quiz questions, 4 on every page, ids unique, "QUESTION 1 OF 4"; Present 22 links to `#/tools/breathe/full/22`; full pacer hides the shell, runs, Exit -> `#/present/22`; full timer to 0:00 with Exit -> `#/tools/timer`; shell returns on the normal tool page; bad tool routes -> Page not found; meaning-first card (stored `"d"`, back shows the term, back to term first deletes the key); How to use with 7 sections (side list at 1440, bar at 390 and 1024), jump to "About the Tagalog". It writes screenshots into the current folder. Expected last lines: `errors []` and `overflow [] 0`.
Test notes: after changing `pview` or `clang` in localStorage, `goto` to the same hash does not redraw, so reload. Smooth scrolling after a jump needs about 1.8 s before measuring.

## 6. Status
| Item | State |
|---|---|
| Shell, offline list, README | Done (1.4.0) |
| App icon from her image | Done (1.1.0) |
| 27 pages, EN + TL, patient/therapist views | Done; Tagalog draft |
| Worked examples | All 27 pages (7 inline, 20 in `data/examples.js`); NOT yet checked against the chart PDF |
| Present mode | Done |
| Worksheets | 10 done |
| Teach-back, quiz (108 Q, 4 per page, SM-2), sorter, compare | Done (1.1.0, d questions 1.4.0); Tagalog draft; NOT yet checked against the chart PDF |
| Practice cases | 18 sets (12 from 1.1.0, 6 "Apply to a condition" from 1.3.0); Tagalog draft |
| Read-aloud therapist scripts, EN + TL, all 27 pages | Done (1.2.0); Tagalog draft; NOT yet checked against the chart PDF |
| Breathing pacer, meditation timer, sleep diary, session planner | Done (1.2.0); full-screen pacer and timer 1.4.0; Tagalog draft |
| Meaning-first flashcards, section list on How to use | Done (1.4.0) |
| Glossary (85 terms), tap-to-define, flashcards with spaced review | Done (1.3.0); Tagalog draft; definitions NOT yet checked against the chart PDF |
| Section list in Therapist view (bar / beside the text, Aa choice) | Done (1.3.0) |
| Pushed to GitHub | 1.4.0 on `main` (`cfe1a52`) |
| GitHub Pages enabled | Yes (she confirmed 18 Dec 2026) |
| Tagalog corrections from her | None yet (asked again 19 Dec 2026: "none yet") |
| CBT_Flip_Chart.pdf check | Not done: PDF not attached in the Pass 5 chat either |
| Print on a real device, offline download, install, bell sound on a phone | Untested |

## 7. Next steps
1. Ask her for Tagalog corrections for 1.0.0 to 1.4.0 (pages, examples, quiz including the 27 new d questions, cases, scripts, Tools text, the 85 glossary terms, the new 1.4.0 strings `to.full`, `fc.dir*`, `fc.thinkD`, `fc.showD`). Apply corrections first. A change to a term on a page must be mirrored in `data/glossary.js` (term and `k` phrases), `data/vignettes.js` `CBT_CATS` and the d questions in `data/quiz.js`.
2. With the PDF re-attached: check the 26 scripts, the 20 worked examples, the 108 quiz questions and the 85 glossary definitions against the chart (nothing added that the chart does not teach, nothing copied from it).
3. Pass 6 (version 1.5.0), suggested: her feedback from a real phone (bell, screen staying awake, the new full-screen pacer and timer, printing the diary and plan, tap-to-define pop-up above the tab bar); rewrite the few glossary definitions that still give their term away in Meaning first; a "Present" button on the worked examples so a resident can show one to a patient; a printable one-page summary per page (patient side) for take-home.
4. Later: link Tagalog phrases to Usap Tayo drills once it has stable deep links; turn on "Other apps" (`SHOW_OTHER_APPS`) when she wants the apps interlinked.

## 8. Pitfalls
- In CSS, do not set a default `--c` on `.it` or `.grp`; it overrides the mode colour. Use `var(--c, var(--ink-3))`.
- `.tag .bi .bi__b` needs that specificity or Present mode greys out the second language.
- Present mode hides the shell via `body.presenting`, toggled in `setView`.
- Screens are named `pages`, `worksheets`, `practice` and `tools` for both list and detail so the tab bar highlights correctly.
- `.result` belongs to the search page. The end-of-set card is `.endcard`; do not reuse `.result`.
- On phones `.prow .chip` is hidden unless it has `chip--on` or `chip--keep`.
- `check_sw.py` fails if `offline-files.json` is stale: rerun `make_offline_list.py` after any file change.
- Shell cwd resets between commands; use absolute paths.
- The repo URL path is case-sensitive on Pages (`/CBT3/`).
- `make_icons.py` writes large PNGs from a photo-like source; quantize to 256 colours afterwards.
- `.tool input[type=number]` sets width 100%; a narrower field inside a tool needs `.tool .x input` specificity (see `.tool .pl__no input`).
- Tool pages that need form styling carry both classes `tool ws`. Print buttons reuse `data-act="ws-print"`.
- `ws.privacy` already tells the user not to type names; `to.noNames` is the short form used on the Tools hub.
- To test the timer without waiting, shift `Date.now` in the page (qa.py does this); the timer works from an end timestamp.
- A new data file must be added in three places: the `<script>` list in `index.html`, `CORE` in `sw.js`, then `make_offline_list.py`.
- `html` already has `scroll-padding-top` (top bar + 16px). `.sec` therefore adds only 58px of `scroll-margin-top` for the Jump bar (0 in the side layout). Adding the header height again lands headings 72px too low.
- Never put a `.gl` button inside a `<summary>`, a link or a heading: `biG` is for body text only. Use plain `bi` there.
- `renderBlock(b, open, tlFirst, g)`: pass `g = true` only from `pageView`. Present mode and teach-back call it without `g` and must stay free of glossary links.
- Glossary rows are filtered in place (`hidden`), so `.gls__list details[hidden]{display:none}` is needed; `details` ignores the attribute without it in some browsers.
- New case sets written for a condition need `grp: "apply"`, or they join the group of their `cats`/`kind` and a new `cats` id shows no heading.
- `VIEWS.guide` sits about 500 lines before the Tools block, with `RESUME`, Practice and flashcards in between. When replacing a function by slicing text, end the slice at that function's own closing `};`, never at the next block marker (in Pass 5 this deleted the Practice code once; `mapOf is not defined` was the symptom).
- `jumpNav` and `jumpBar` take an href string (e.g. `'#/pages/' + p.n` or `'#/guide'`), not a page object.
- In full-screen tools the ids (`pacer-dot`, `br-btn`, `md-clock`, `md-log`...) must stay the same as on the normal tool page: `brStart` and `mdToggle` look them up by id.

## 9. Files to re-attach
- `CBT_Flip_Chart.pdf` (68 pages: each chart page has a therapist side then a client side). Needed for step 2 above (checking scripts, examples, quiz and glossary). Not needed for Pass 6 features.
