/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Add an entry for every release, then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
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
