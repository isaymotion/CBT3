/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Add an entry for every release, then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
  {
    version: '1.8.0',
    date: '2026-12-25',
    title: 'Real PDFs, and Listen',
    items: [
      { type: 'feature', text: 'Create PDF: worksheets, take-home pages, the sleep diary and the session plan are now made as real PDF files inside the app, in English, Tagalog or both, on A4 or Letter. Worksheets and the sleep diary can also be saved as a blank form to fill in by hand.', href: '#/worksheets' },
      { type: 'feature', text: 'Listen: in Therapist view, the app reads the page aloud, section by section, in English or Tagalog. Each read-aloud script has its own Listen button. Tagalog is a natural recorded Filipino voice, the same as in Usap Tayo, and needs the internet. English uses the voice built into your device.', href: '#/pages' }
    ]
  },
  {
    version: '1.7.0',
    date: '2026-12-24',
    title: 'How to Use, with a guided tour',
    items: [
      { type: 'feature', text: 'New How to Use page in the menu: short guides to each part of the app. Tap Show me on a topic and the app points to the real buttons, one step at a time. New users are offered a short tour the first time they open the app.', href: '#/how-to-use' }
    ]
  },
  {
    version: '1.6.1',
    date: '2026-12-24',
    title: 'Tagalog approved, Review quiz description corrected',
    items: [
      { type: 'correction', text: 'The Review quiz screen said three questions for each page. There are four.' },
      { type: 'update', text: 'The Tagalog has been approved by Dr. Navarro, so the draft notices have been removed.' }
    ]
  },
  {
    version: '1.6.0',
    date: '2026-12-23',
    title: 'Full screen from the sidebar button',
    items: [
      { type: 'feature', text: 'On computers and iPad landscape, press the sidebar button once to hide the menu and again for full screen: the top bar, menu and bottom tabs disappear and the page fills the screen. On iPad portrait one press does it. The round button in the top-right corner, or Esc, brings everything back.' }
    ]
  },
  {
    version: '1.5.2',
    date: '2026-12-23',
    title: 'Top bar moved back up',
    items: [
      { type: 'correction', text: 'The top bar on iPhone sat too low after the last update. The extra space above it is now half as tall.' }
    ]
  },
  {
    version: '1.5.1',
    date: '2026-12-22',
    title: 'Clear top bar on iPhone',
    items: [
      { type: 'correction', text: 'On newer iPhones the top bar looked blurred when the app was opened from the Home Screen. The bar now sits below the blurred area.' },
      { type: 'update', text: 'Optional: to remove the extra space above the bar, export a backup first, then delete the app from the Home Screen and add it again from Safari. Deleting it can erase your progress, so do not skip the backup.' }
    ]
  },
  {
    version: '1.5.0',
    date: '2026-12-22',
    title: 'Take-home pages, examples in Present mode, content checked against the chart',
    items: [
      { type: 'feature', text: 'A take-home page for each of the 27 pages: a one-page summary in English or Tagalog with one small practice and space for notes. Open a page and choose Take-home page.', href: '#/pages/4/takehome' },
      { type: 'feature', text: 'Worked examples can be shown to a patient: in Present mode choose Example, then tap each line to open it.', href: '#/present/4/example' },
      { type: 'correction', text: 'Scripts, examples, quiz and glossary were checked against The CBT Flip Chart. Main corrections: breaking tasks down answers both procrastination fears; giving yourself enough time in anger means not being rushed; the activity log rates enjoyment and importance for about a week; in panic, slow breathing helps you stay, it does not prevent the attack.' },
      { type: 'content', text: 'Some wording and examples that sat too close to the chart were rewritten, including the guided practice on page 14.', href: '#/pages/14' },
      { type: 'update', text: 'The screen stays awake in Present mode, and the meditation timer keeps it awake after you switch apps and return. Meaning-first cards no longer give the term away.' }
    ]
  },
  {
    version: '1.4.0',
    date: '2026-12-19',
    title: 'Full-screen pacer and timer, more quiz questions, meaning-first cards',
    items: [
      { type: 'feature', text: 'Full screen for the breathing pacer and the meditation timer: a large, quiet view without the menus, for showing a patient. From Present mode the tool opens this way and Exit goes back to the page.', href: '#/tools/breathe/full' },
      { type: 'content', text: 'A fourth review question for every page: 108 questions in all. Your spaced-review progress on the first 81 is kept.', href: '#/practice/quiz' },
      { type: 'feature', text: 'Flashcards can now show the meaning first: the term’s own words are hidden, you name the term, then turn the card. Choose Term first or Meaning first above the cards.', href: '#/practice/cards' },
      { type: 'feature', text: 'How to use now has the section list: Jump to a section on phones, a list beside the text on wide screens.', href: '#/guide' }
    ]
  },
  {
    version: '1.3.0',
    date: '2026-12-18',
    title: 'Glossary, flashcards and a section list',
    items: [
      { type: 'feature', text: 'Glossary of 85 terms from the 27 pages, in English and Tagalog, with a search box, section filters and links to the pages that teach each term.', href: '#/glossary' },
      { type: 'feature', text: 'Tap-to-define: on a page, a word with a dotted underline is a term taught on another page. Tap it to read the meaning without leaving the page.', href: '#/pages/21' },
      { type: 'feature', text: 'Flashcards: one card for each glossary term, with spaced review. Say the meaning, turn the card, rate yourself.', href: '#/practice/cards' },
      { type: 'feature', text: 'Section list in Therapist view: Jump to a section on phones and upright tablets, a list beside the text on wide screens. Choose between them under Aa.' },
      { type: 'content', text: 'Six new practice sets that apply the skills to a condition: worry, procrastination, OCD, PTSD, anger and insomnia.', href: '#/practice/cases' }
    ]
  },
  {
    version: '1.2.0',
    date: '2026-12-18',
    title: 'Read-aloud scripts and in-session tools',
    items: [
      { type: 'content', text: 'Read-aloud script on every page in Therapist view: about one minute each, in English and in respectful Tagalog. Use it as a start, then say it your own way.', href: '#/pages/1' },
      { type: 'feature', text: 'Breathing pacer for pages 19, 22 and 23: in for 4, out for 6, for one, three or five minutes.', href: '#/tools/breathe' },
      { type: 'feature', text: 'Meditation timer for page 14: 3 to 15 minutes with a soft bell at the start and the end.', href: '#/tools/timer' },
      { type: 'feature', text: 'Sleep diary for page 26: one entry each morning, with time in bed, time asleep and sleep efficiency worked out for you. Kept on this device only.', href: '#/tools/sleep' },
      { type: 'feature', text: 'Session planner: tick the pages for a session and see the matching worksheets and tools in one list, ready to present.', href: '#/tools/planner' },
      { type: 'update', text: 'New Tools screen on the home page and in the menu. Pages and Present mode link straight to the tool that goes with them.' }
    ]
  },
  {
    version: '1.1.0',
    date: '2026-12-18',
    title: 'Practice: teach-back, quiz, cases and sorter',
    items: [
      { type: 'feature', text: 'Teach-back on every page: explain the patient side aloud, show the talking points, then rate yourself. Ratings are kept on this device.', href: '#/practice/teach' },
      { type: 'feature', text: 'Review quiz: three questions for each of the 27 pages, with spaced review so missed questions come back sooner.', href: '#/practice/quiz' },
      { type: 'feature', text: 'Practice cases: name the thinking pattern, fill the thoughts-feelings-actions triangle, order an exposure ladder, check the four principles and spot items that are not safe.', href: '#/practice/cases' },
      { type: 'feature', text: 'Think, Act, Be sorter for pages 16 to 27, and a side-by-side comparison of the tools for each condition.', href: '#/practice/compare' },
      { type: 'content', text: 'Worked examples added to the 20 pages that had none, in English and Tagalog. Every page now has one in Therapist view.' },
      { type: 'update', text: 'New app icon, and a Practice tab in the bottom bar.' }
    ]
  },
  {
    version: '1.0.0',
    date: '2026-12-18',
    title: 'First release',
    items: [
      { type: 'content', text: 'All 27 pages of the flip chart sequence in English and Tagalog: the Think, Act, Be skills, then their use in stress, depression, worry, procrastination, social anxiety, panic, PTSD, OCD, anger, insomnia and maintaining gains.', href: '#/pages' },
      { type: 'feature', text: 'Patient view and Therapist view on every page. Cards show a heading first; tap to show the explanation.' },
      { type: 'feature', text: 'Present mode: the patient side alone, full screen, with Tagalog first when both languages are on.', href: '#/present' },
      { type: 'feature', text: 'Ten fill-in worksheets that can be printed or saved as PDF, including the exposure ladder with sorting.', href: '#/worksheets' },
      { type: 'feature', text: 'Content language switch on every page: English, Tagalog or both. Tagalog text is a draft awaiting review.' }
    ]
  }
];
