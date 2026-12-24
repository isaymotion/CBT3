/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>. */
window.HOWTO = {
  prefix: 'csg:v1:',
  restore: ['last', 'seen'],   // the tour opens page 1: put the last page and the viewed count back afterwards
  quick: ['around', 'pages', 'worksheets', 'practice', 'display', 'backup'],
  topics: [
    {
      id: 'pages', title: 'Teach a page to a patient', summary: 'Present in English, Tagalog or both',
      body: [
        { steps: ['Tap **Pages** and pick one of the 27 pages.', 'Read **Therapist view** first: it has the talking points, a worked example and a script to read aloud.', 'Choose **English**, **Tagalog** or **Both**.', 'Tap **Present**. The patient sees only the patient side, in large type.', 'Ask what each heading might mean, then tap the card to show the explanation.'] },
        'Pages 1 to 15 teach the skills. Pages 16 to 27 use them for common problems.',
        '**Take-home page** gives you a one-page summary to print.',
        { note: 'The Tagalog is a draft until it has been reviewed.' }
      ],
      tour: [
        { quick: true, home: true, target: ['.tabbar a[href="#/pages"]', { sel: '#sidenav a[href="#/pages"]', text: 'Each page teaches one skill or one problem, like a flip chart. Click to see all 27.' }], title: 'Pick a page', text: 'There are 27 pages. Each one teaches one skill or one problem, like a flip chart.' },
        { quick: true, at: '#/pages/1', target: ['main .pg__bar .seg', 'main .seg'], title: 'Two views of each page', text: 'Therapist view has the talking points and an example. Patient view shows only what the patient needs.' },
        { quick: true, at: '#/pages/1', target: 'main a[href="#/present/1"]', title: 'Show it to a patient', text: 'Present opens the patient side alone, full screen and in large type. Tap Exit there to come back.' },
        { at: '#/pages/1', target: 'main a[href="#/pages/1/takehome"]', title: 'Something to take home', text: 'A one-page summary with a small practice, ready to print.' }
      ]
    },
    {
      id: 'worksheets', title: 'Fill in a worksheet', summary: 'Ten sheets to use together',
      body: [
        { steps: ['Tap **Worksheets** and choose a sheet.', 'Fill it in with the patient, or for your own practice.', 'Tap **Print or save as PDF** so the patient can take it home.', 'Then tap **Clear this sheet**, so nothing is left on your device.'] },
        { note: 'Do not type a patient’s name or any identifying detail.' }
      ],
      tour: [
        { quick: true, at: '#/worksheets', target: 'main a[href="#/worksheets/model"]', title: 'Fill in a worksheet', text: 'Do it together, print it, then clear the sheet. Never type a patient’s name.' }
      ]
    },
    {
      id: 'practice', title: 'Practice before you teach', summary: 'Teach-back, quiz, cards and cases',
      body: [
        { list: ['**Teach-back**: explain a page aloud, then check yourself against the talking points.', '**Review quiz**: questions you miss come back sooner.', '**Flashcards**: one card for each of the 85 glossary terms.', '**Practice cases**: name the pattern, fill the triangle, or put an exposure ladder in order.', '**Compare conditions**: see which tools go with which problem.'] },
        'The practice cases are invented.'
      ],
      tour: [
        { quick: true, at: '#/practice', target: 'main a[href="#/practice/teach"]', title: 'Practice before you teach', text: 'Explain a page aloud, then check yourself against the talking points.' },
        { at: '#/practice', target: 'main a[href="#/practice/quiz"]', title: 'Review quiz', text: 'Answer a few each day. Questions you miss come back sooner.' },
        { at: '#/practice', target: 'main a[href="#/practice/cases"]', title: 'Practice cases', text: 'Short exercises on the skills that are hardest to apply.' }
      ]
    },
    {
      id: 'tools', title: 'Use the session tools', summary: 'Breathing, timer, sleep diary, planner',
      body: [
        { list: ['**Breathing pacer**: a circle to follow, in for 4 and out for 6.', '**Meditation timer**: 3 to 15 minutes.', '**Sleep diary**: one entry each morning, and the app works out the sleep efficiency.', '**Session planner**: tick the pages for a session to see the worksheets and tools that go with them.'] },
        'They are under **Tools** in the menu. For more ideas, open **Session and study tips** in the menu.'
      ],
      tour: [
        { at: '#/tools', target: 'main a[href="#/tools/breathe"]', title: 'Breathe together', text: 'Let the patient follow the circle. You can open it full screen.' },
        { at: '#/tools', target: 'main a[href="#/tools/planner"]', title: 'Plan a session', text: 'Tick the pages you will cover and see the worksheets and tools that go with them.' }
      ]
    }
  ]
};
