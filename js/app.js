/* CBT Session Guide - app shell: router, menu, search, theme, text size, language, backup, What's new.
   Plain ES5 in one IIFE, no build step. To add a screen: add one entry to VIEWS and one to NAV
   (see "APP VIEWS" below). Patterns come from the isaymotion Companion apps (Stahl / DSMVapp),
   MSEtrainer and sheatrainer. */
(function () {
  'use strict';

  /* ===== Storage (try/catch so the app works with storage blocked) ===== */
  var PREFIX = 'csg:v1:';
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(PREFIX + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ }
    },
    del: function (k) { try { localStorage.removeItem(PREFIX + k); } catch (e) {} }
  };

  /* ===== Key migration (for restyled apps whose storage PREFIX changed, so saved progress survives).
     map = { 'old:prefix:': 'sub-prefix' | function (rest, oldKey) { return 'new-suffix'; } }.
     Every localStorage key starting with an old prefix is copied under PREFIX, then the old key is removed.
     A string value is put in front of the rest of the key ('' just swaps the prefix); a function returns the new
     suffix (a falsy result skips that key). An existing key under PREFIX is never overwritten. ===== */
  function migrateKeys(map) {
    try {
      if (!map || typeof map !== 'object') return;
      var keys = [], i;
      for (i = 0; i < localStorage.length; i++) { var k0 = localStorage.key(i); if (k0) keys.push(k0); }
      Object.keys(map).forEach(function (oldP) {
        if (!oldP) return;
        var to = map[oldP], growing = PREFIX.indexOf(oldP) === 0;   // new prefix extends the old one: do not re-migrate
        keys.forEach(function (k) {
          if (k.indexOf(oldP) !== 0) return;
          if (growing && k.indexOf(PREFIX) === 0) return;
          var rest = k.slice(oldP.length), suffix = typeof to === 'function' ? to(rest, k) : (typeof to === 'string' ? to + rest : null);
          if (typeof suffix !== 'string' || !suffix) return;
          var nk = PREFIX + suffix;
          if (nk === k) return;
          try {
            if (localStorage.getItem(nk) == null) localStorage.setItem(nk, localStorage.getItem(k));
            localStorage.removeItem(k);
          } catch (e) { /* leave the old key in place */ }
        });
      });
    } catch (e) { /* storage unavailable */ }
  }
  if (window.MIGRATE_KEYS) migrateKeys(window.MIGRATE_KEYS);

  var META = window.APP_META || {};
  var CHANGELOG = window.APP_CHANGELOG || [];
  var ATTRIBUTION = META.attribution || '';
  var APP_NAME = META.name || document.title;
  var APP_LINKS = window.APP_LINKS || [];

  /* ===== Language: 'en' (default) or 'tl' (Tagalog). Shell UI strings live in data/strings.js. ===== */
  var STRINGS = window.STRINGS || {};
  var lang = store.get('lang', 'en') === 'tl' ? 'tl' : 'en';
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function t(key) {
    var s = STRINGS[lang] && has(STRINGS[lang], key) ? STRINGS[lang][key] : null;
    if (typeof s !== 'string' || !s) s = STRINGS.en && has(STRINGS.en, key) ? STRINGS.en[key] : null;
    return typeof s === 'string' && s ? s : key;
  }
  function tf(key, vars) { return t(key).replace(/\{(\w+)\}/g, function (m, k) { return vars && has(vars, k) ? String(vars[k]) : m; }); }
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[\[(.+?)\]\]/g, '<kbd>$1</kbd>'); }   // **bold** and [[key]] in strings
  function locale() { return lang === 'tl' ? 'fil' : undefined; }

  /* ===== Helpers ===== */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function fmtDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso));
    if (!m) return String(iso);
    return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString(locale(), { month: 'long', day: 'numeric', year: 'numeric' });
  }

  var main = document.getElementById('main');
  var sidenav = document.getElementById('sidenav');
  var backdrop = document.getElementById('nav-backdrop');
  var menuBtn = document.getElementById('menu-btn');
  var tabMenu = document.getElementById('tab-menu');
  var qInput = document.getElementById('q');
  var suggestBox = document.getElementById('suggest');

  /* ===== Icons (inline SVG, 24x24, stroke = currentColor). NAV items refer to these by key. ===== */
  var ICONS = {
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.8M12 16.8v.2"/>',
    home: '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    glossary: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h4"/>',
    cards: '<rect x="3.5" y="8" width="13" height="11.5" rx="2"/><path d="M7.5 8V6a1.5 1.5 0 0 1 1.5-1.5h10A1.5 1.5 0 0 1 20.5 6v8.5A1.5 1.5 0 0 1 19 16h-2.5"/>',
    news: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h6M9 16h6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    star: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.5 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.2a6.5 6.5 0 0 1 3.5 5.8"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    chevron: '<path d="M9 5l7 7-7 7"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    edit: '<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-4-4L4 16zM13.5 6.5l4 4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    screen: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    sound: '<path d="M4 9.5v5h3.500L12 18.500v-13L7.500 9.500zM15 9a4.200 4.200 0 0 1 0 6M17.600 6.500a7.800 7.800 0 0 1 0 11"/>',
    print: '<path d="M7 8V4h10v4M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v6H7z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
    loop: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5M4 20v-4.5h4.5"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || 'nav-ico') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.star) + '</svg>';
  }

  /* ===== NAV: one entry per screen. Builds the sidenav (grouped by `group`) and the home tiles.
     {label, href, icon, group}  Optional: tile:false (keep off the home grid), badge:'news' (unseen What's new count),
     tkey:'nav.x' (label comes from data/strings.js). The "Other apps" group is added after these from window.APP_LINKS. ===== */
  var NAV = [
    { label: 'Home', tkey: 'nav.home', href: '#/', icon: 'home', group: 'Start', tile: false },
    { label: 'Pages', tkey: 'nav.pages', href: '#/pages', icon: 'book', group: 'Screens', meta: function () { return tf('home.pagesMeta', { total: (window.CBT_PAGES || []).length, seen: (store.get('seen', []) || []).length }); } },
    { label: 'Worksheets', tkey: 'nav.worksheets', href: '#/worksheets', icon: 'edit', group: 'Screens', meta: function () { return tf('home.wsMeta', { n: (window.CBT_WORKSHEETS || []).length }); } },
    { label: 'Practice', tkey: 'nav.practice', href: '#/practice', icon: 'target', group: 'Screens', meta: function () { return tf('home.practiceMeta', { due: quizDue().length, tb: tbRated(), total: (window.CBT_PAGES || []).length }); } },
    { label: 'Glossary', tkey: 'nav.glossary', href: '#/glossary', icon: 'glossary', group: 'Screens', meta: function () { return tf('home.glossMeta', { n: (window.CBT_GLOSSARY || []).length, due: fcDue().length }); } },
    { label: 'Tools', tkey: 'nav.tools', href: '#/tools', icon: 'clock', group: 'Screens', meta: function () { return t('home.toolsMeta'); } },
    { label: 'Present to a patient', tkey: 'nav.present', href: '#/present', icon: 'screen', group: 'Screens', meta: function () { return t('home.presentMeta'); } },
    { label: 'Session and study tips', tkey: 'nav.guide', href: '#/guide', icon: 'info', group: 'Screens', meta: function () { return t('home.guideMeta'); } },
    /* ===== add your screens' NAV entries here, e.g. { label: 'Birthdays', href: '#/birthdays', icon: 'calendar', group: 'Screens' }, ===== */
    { label: 'How to Use', href: '#/how-to-use', icon: 'help', group: 'App', tile: false },
    { label: 'What’s new', tkey: 'nav.whatsNew', href: '#/whats-new', icon: 'news', group: 'App', tile: false, badge: 'news' },
    { label: 'About', tkey: 'nav.about', href: '#/about', icon: 'info', group: 'App', tile: false }
  ];
  var NAV_GROUPS = { Start: 'nav.start', Screens: 'nav.screens', App: 'nav.app' };   // group name -> strings key
  function navLabel(n) { return n.tkey ? t(n.tkey) : n.label; }

  /* ===== Search index: fill with {title, text, href, kind}. Rebuild it from your own data if you like.
     The shell's own entries (What's new, About) are added by shellIndex() so they follow the language. ===== */
  var SEARCH_INDEX = [
    /* { title: 'Example', text: 'Words people might search for.', href: '#/example', kind: 'Screen' } */
  ];
  function shellIndex() {
    return [
      { title: t('nav.whatsNew'), text: t('search.newsText'), href: '#/whats-new', kind: t('nav.app') },
      { title: t('nav.about'), text: t('search.aboutText'), href: '#/about', kind: t('nav.app') }
    ];
  }

  /* ===== Theme: auto (match device) / light / dark. No data-theme attribute = match device. ===== */
  var THEME_ICONS = {
    auto: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
    dark: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    light: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  var darkMQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function getTheme() {
    var cur = store.get('theme', 'auto');
    return cur === 'light' || cur === 'dark' ? cur : 'auto';
  }
  function applyTheme(mode) {
    var root = document.documentElement;
    if (mode === 'light' || mode === 'dark') root.setAttribute('data-theme', mode); else root.removeAttribute('data-theme');
    var dark = mode === 'dark' || (mode !== 'light' && darkMQ && darkMQ.matches);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#160E20' : '#421C6E');
    var btn = document.getElementById('theme-btn');
    if (btn) {
      var label = tf('theme.label', { name: t('theme.' + mode) });
      btn.innerHTML = THEME_ICONS[mode];
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
    var opts = document.querySelectorAll('[data-theme-opt]');
    for (var i = 0; i < opts.length; i++) opts[i].setAttribute('aria-pressed', opts[i].getAttribute('data-theme-opt') === mode ? 'true' : 'false');
    var radios = document.querySelectorAll('input[name="theme"],input[name="panelTheme"]');   // Theme segments: About page and Display panel
    for (var j = 0; j < radios.length; j++) radios[j].checked = radios[j].value === mode;
  }
  function setTheme(mode) {
    if (mode !== 'light' && mode !== 'dark') mode = 'auto';
    if (mode === 'auto') store.del('theme'); else store.set('theme', mode);
    applyTheme(mode);
  }
  applyTheme(getTheme());
  /* ===== Colour themes (js/skins.js, shared across the isaymotion apps) ===== */
  if (window.Skins) Skins.init({ get: function () { return store.get('skin', 'app'); }, set: function (v) { if (v === 'app') store.del('skin'); else store.set('skin', v); } });
  (function () {
    var btn = document.getElementById('theme-btn');
    if (btn) btn.addEventListener('click', function () {
      var cur = document.documentElement.getAttribute('data-theme') || 'auto';
      setTheme({ auto: 'light', light: 'dark', dark: 'auto' }[cur]);
    });
    function onDeviceChange() { applyTheme(document.documentElement.getAttribute('data-theme') || 'auto'); }
    if (darkMQ) { if (darkMQ.addEventListener) darkMQ.addEventListener('change', onDeviceChange); else if (darkMQ.addListener) darkMQ.addListener(onDeviceChange); }
  })();

  /* ===== Header height -> --top ===== */
  function headerH() { var t = document.querySelector('.topbar'); return t ? t.offsetHeight : 64; }
  function setTopVar() { document.documentElement.style.setProperty('--top', headerH() + 'px'); }
  window.addEventListener('resize', setTopVar);
  setTopVar();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setTopVar);

  /* ===== Section list placement (Aa panel): 'side' (default) or 'bar'. Used by the Therapist view of a page. ===== */
  var SECNAV_MQ = '(min-width:1000px) and (orientation:landscape),(min-width:1280px)';
  function applySecNav() { if (store.get('secNav', 'side') === 'bar') document.documentElement.setAttribute('data-secnav', 'bar'); else document.documentElement.removeAttribute('data-secnav'); }
  applySecNav();

  /* ===== Text size (Aa panel) ===== */
  var TEXT_SIZES = [['90', 'textsize.smaller'], ['100', 'textsize.default'], ['112.5', 'textsize.larger'], ['125', 'textsize.largest']];   // [value, strings key]
  function syncSizeRadios(v) {   // the text-size segment on the About page
    var radios = document.querySelectorAll('input[name="aboutTextSize"]');
    for (var i = 0; i < radios.length; i++) radios[i].checked = radios[i].value === v;
  }
  function applyTextSize(v) {
    var ok = TEXT_SIZES.some(function (z) { return z[0] === v; });
    document.documentElement.style.fontSize = ok && v !== '100' ? v + '%' : '';
    setTopVar();
  }
  (function () {
    var btn = document.getElementById('textSizeBtn');
    if (!btn) return;
    var panel = document.createElement('div');
    panel.className = 'text-size-panel'; panel.id = 'textSizePanel'; panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', t('textsize.title'));
    document.body.appendChild(panel);
    function build() {
      var cur = String(store.get('textSize', '100'));
      var th = document.documentElement.getAttribute('data-theme') || 'auto';
      panel.setAttribute('aria-label', t('display.title'));
      panel.innerHTML = '<div class="sheet__grip" aria-hidden="true"></div><div class="sheet__head"><h2 class="sheet__title">' + esc(t('display.title')) + '</h2><button type="button" class="btn sheet__done" data-close-panel>' + esc(t('display.done')) + '</button></div>' +
        '<p class="text-size-panel__title">' + esc(t('textsize.title')) + '</p><div class="seg">' + TEXT_SIZES.map(function (z, i) {
        return '<label><input type="radio" name="textSize" value="' + z[0] + '"' + (cur === z[0] ? ' checked' : '') + '><span style="font-size:' + (0.82 + i * 0.1).toFixed(2) + 'rem">' + esc(t(z[1])) + '</span></label>';
      }).join('') + '</div>' +
        '<p class="text-size-panel__title">' + esc(t('theme.title')) + '</p><div class="seg">' + ['auto', 'light', 'dark'].map(function (m) {
        return '<label><input type="radio" name="panelTheme" value="' + m + '"' + (th === m ? ' checked' : '') + '><span>' + esc(t('theme.' + m)) + '</span></label>';
      }).join('') + '</div>' + secNavSeg() + (window.Skins ? Skins.pickerHTML(t('skin.title')) : '');
    }
    function secNavSeg() {   // offered only where the choice applies (wide landscape screens)
      if (!window.matchMedia || !window.matchMedia(SECNAV_MQ).matches) return '';
      var sn = store.get('secNav', 'side') === 'bar' ? 'bar' : 'side';
      return '<p class="text-size-panel__title">' + esc(t('secnav.title')) + '</p><div class="seg">' + ['side', 'bar'].map(function (m) {
        return '<label><input type="radio" name="secNav" value="' + m + '"' + (sn === m ? ' checked' : '') + '><span>' + esc(t('secnav.' + m)) + '</span></label>';
      }).join('') + '</div>';
    }
    function open() { build(); panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); var f = panel.querySelector('input:checked'); if (f) f.focus(); }
    function close() { if (panel.hidden) return; panel.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); if (panel.hidden) open(); else close(); });
    panel.addEventListener('click', function (e) { if (e.target.closest('[data-close-panel]')) { close(); btn.focus(); } });
    window.openDisplayPanel = function () { setTimeout(open, 0); };
    panel.addEventListener('change', function (e) {
      if (e.target.name === 'skin' && window.Skins) Skins.set(e.target.value);
      if (e.target.name === 'panelTheme') setTheme(e.target.value);
      if (e.target.name === 'secNav') { if (e.target.value === 'bar') store.set('secNav', 'bar'); else store.del('secNav'); applySecNav(); route({ keepScroll: true }); }
      if (e.target.name === 'textSize') { store.set('textSize', e.target.value); applyTextSize(e.target.value); syncSizeRadios(e.target.value); }
    });
    document.addEventListener('click', function (e) { if (!panel.hidden && !panel.contains(e.target) && e.target !== btn && !btn.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { close(); btn.focus(); } });
    window.addEventListener('hashchange', close);
  })();

  /* ===== In-app back/forward buttons (index-stamped history) ===== */
  var HIST_KEY = PREFIX + 'hist';
  var hist = (function () { try { return JSON.parse(sessionStorage.getItem(HIST_KEY)) || { cur: 0, max: 0 }; } catch (e) { return { cur: 0, max: 0 }; } })();
  function saveHist() { try { sessionStorage.setItem(HIST_KEY, JSON.stringify(hist)); } catch (e) {} }
  function stamp(i) { try { history.replaceState({ spIdx: i }, ''); } catch (e) {} }
  function syncHist() {
    var st = history.state;
    if (st && typeof st.spIdx === 'number') {
      hist.cur = st.spIdx;
      if (hist.cur > hist.max) hist.max = hist.cur;
    } else {
      hist.cur = hist.cur + 1;     // a new page: anything that was ahead is discarded
      hist.max = hist.cur;
      stamp(hist.cur);
    }
    saveHist(); paintHist();
  }
  function paintHist() {
    var b = document.getElementById('nav-back'), f = document.getElementById('nav-fwd');
    if (b) b.disabled = hist.cur <= 0;
    if (f) f.disabled = hist.cur >= hist.max;
  }
  (function initHist() {
    var st = history.state;
    if (st && typeof st.spIdx === 'number') { hist.cur = st.spIdx; if (hist.max < hist.cur) hist.max = hist.cur; }
    else { hist = { cur: 0, max: 0 }; stamp(0); }
    saveHist(); paintHist();
    var b = document.getElementById('nav-back'), f = document.getElementById('nav-fwd');
    if (b) b.addEventListener('click', function () { if (!b.disabled) history.back(); });
    if (f) f.addEventListener('click', function () { if (!f.disabled) history.forward(); });
  })();

  /* Alt+Left / Alt+Right (ignores typing in fields and other modifiers) */
  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase();
    var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
    if (e.altKey && !typing && !e.ctrlKey && !e.metaKey && !e.shiftKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      if (e.key === 'ArrowLeft') history.back(); else history.forward();
    }
  });

  /* ===== Scroll restoration (only on back/forward, not on ordinary link clicks) ===== */
  var scrollMemo = {}, scrollKey = location.hash || '#/', fromHistory = false, scrollPending = false;
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('scroll', function () {
    if (scrollPending) return;
    scrollPending = true;
    setTimeout(function () { scrollPending = false; scrollMemo[scrollKey] = window.scrollY; }, 120);
  }, { passive: true });
  window.addEventListener('popstate', function (e) { fromHistory = !!(e.state && typeof e.state.spIdx === 'number'); });

  /* ===== Menu: docked sidebar on desktop, drawer on phones/tablets ===== */
  function isDrawerMode() { return window.matchMedia('(max-width: 1099px)').matches; }
  function setMenuExpanded(v) { [menuBtn, tabMenu].forEach(function (b) { if (b) b.setAttribute('aria-expanded', v ? 'true' : 'false'); }); }
  function openDrawer() {
    if (!isDrawerMode()) return;
    document.body.classList.add('drawer-open');
    backdrop.hidden = false;
    setMenuExpanded(true);
    var target = sidenav.querySelector('.sidenav__close');
    setTimeout(function () { if (target) target.focus(); }, 60);
  }
  function closeDrawer() {
    if (!document.body.classList.contains('drawer-open')) return;
    document.body.classList.remove('drawer-open');
    backdrop.hidden = true;
    setMenuExpanded(false);
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { openDrawer(); });
  if (tabMenu) tabMenu.addEventListener('click', function () { if (document.body.classList.contains('drawer-open')) closeDrawer(); else openDrawer(); });
  document.getElementById('nav-close').addEventListener('click', function () { closeDrawer(); if (menuBtn) menuBtn.focus(); });
  backdrop.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('drawer-open')) { closeDrawer(); if (menuBtn) menuBtn.focus(); } });
  sidenav.addEventListener('click', function (e) {
    var m = e.target.closest('[data-more]');
    if (!m) return;
    closeDrawer();
    if (m.getAttribute('data-more') === 'display' && window.openDisplayPanel) window.openDisplayPanel();
    if (m.getAttribute('data-more') === 'backup') { var bk = document.getElementById('backup'); if (bk) bk.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
  sidenav.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a && a.getAttribute('href') === location.hash) closeDrawer(); });
  /* ---------- Sidebar button: three views on iPad and desktop ----------
     Wide screens (sidebar docked, 1100px and up): sidebar shown -> sidebar hidden -> full screen -> shown.
     Tablets (721-1099px, where the sidebar is a drawer): normal -> full screen -> normal.
     Full screen hides the top bar, sidebar, bottom tabs and chapter contents rail so only the page shows.
     A small floating button in the top-right corner (or Esc) brings everything back, out of the way of
     the page's own buttons. Full screen is never remembered across reloads: the app
     always opens with its navigation in place. */
  var viewRoot = document.documentElement;
  var collapseBtn = document.getElementById('collapse-btn');
  var wideNav = window.matchMedia('(min-width: 1100px)');
  var ICON_PANEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.5 5v14" stroke="currentColor" stroke-width="2"/></svg>';
  var ICON_EXPAND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_SHRINK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var focusExit = document.createElement('button');
  focusExit.type = 'button'; focusExit.className = 'focus-exit'; focusExit.id = 'focus-exit'; focusExit.hidden = true;
  focusExit.innerHTML = ICON_SHRINK;
  document.body.appendChild(focusExit);
  var collapsedBeforeFocus = false, focusIdle = null;
  function inFocus() { return viewRoot.classList.contains('focus-mode'); }
  function nextView() {
    if (inFocus()) return 'show';
    if (wideNav.matches && !viewRoot.classList.contains('nav-collapsed')) return 'hide';
    return 'focus';
  }
  function labelCollapse() {
    var n = nextView(), key = n === 'hide' ? 'sidebar.hide' : n === 'focus' ? 'sidebar.focus' : 'sidebar.show';
    collapseBtn.setAttribute('aria-label', t(key));
    collapseBtn.setAttribute('title', t(key));
    collapseBtn.setAttribute('aria-expanded', String(!viewRoot.classList.contains('nav-collapsed') && !inFocus()));
    collapseBtn.innerHTML = n === 'hide' ? ICON_PANEL : ICON_EXPAND;
    focusExit.setAttribute('aria-label', t('focus.exit'));
    focusExit.setAttribute('title', t('focus.exit') + ' (Esc)');
  }
  function topPx() { return parseFloat(viewRoot.style.getPropertyValue('--top')) || 0; }
  /* Keep the line you were reading in the same place while the bars come and go. */
  function keepPlace(change) {
    var main = document.getElementById('main') || document.body, el = null, before = 0, gap = 0;
    if (window.scrollY > 0) {
      var r = main.getBoundingClientRect(), y0 = topPx();
      el = document.elementFromPoint(Math.min(Math.max(r.left + r.width / 2, 1), window.innerWidth - 1), y0 + 12);
      if (el && el.closest('.topbar, .sidenav, .focus-exit, .tabbar')) el = null;
      if (el) { before = el.getBoundingClientRect().top; gap = before - y0; }
    }
    change();
    if (el && el.isConnected) {
      var diff = el.getBoundingClientRect().top - (topPx() + gap);
      if (Math.abs(diff) > 1) window.scrollTo({ top: window.scrollY + diff, behavior: 'instant' });
    }
  }
  var standaloneApp = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
  function enterBrowserFullscreen() {   // also hides the browser's own bars where the browser allows it
    if (standaloneApp || fsElement()) return;
    var go = viewRoot.requestFullscreen || viewRoot.webkitRequestFullscreen;
    if (!go) return;
    try { var p = go.call(viewRoot); if (p && p.catch) p.catch(function () {}); } catch (e) { /* not allowed here: in-app full screen still works */ }
  }
  function leaveBrowserFullscreen() {
    if (!fsElement()) return;
    var stop = document.exitFullscreen || document.webkitExitFullscreen;
    try { var p = stop.call(document); if (p && p.catch) p.catch(function () {}); } catch (e) { /* already left */ }
  }
  function wakeExit() {
    if (!inFocus()) return;
    focusExit.classList.remove('is-idle');
    clearTimeout(focusIdle);
    focusIdle = setTimeout(function () { focusExit.classList.add('is-idle'); }, 2500);
  }
  function setNavView(v) {
    keepPlace(function () {
      if (v === 'focus') {
        if (document.body.classList.contains('drawer-open') && typeof closeDrawer === 'function') closeDrawer();
        collapsedBeforeFocus = viewRoot.classList.contains('nav-collapsed');
        viewRoot.classList.add('focus-mode', 'nav-collapsed');
        focusExit.hidden = false;
      } else {
        var collapsed = v === 'hidden' || (v === 'restore' && collapsedBeforeFocus);
        viewRoot.classList.remove('focus-mode');
        viewRoot.classList.toggle('nav-collapsed', collapsed);
        store.set('navCollapsed', collapsed);
        focusExit.hidden = true;
        focusExit.classList.remove('is-idle');
      }
      setTopVar();
    });
    if (v === 'focus') { enterBrowserFullscreen(); wakeExit(); } else leaveBrowserFullscreen();
    labelCollapse();
  }
  /* Leaving full screen: back to "sidebar shown" on wide screens (end of the cycle); elsewhere, as it was. */
  function exitFocus() { setNavView(wideNav.matches ? 'shown' : 'restore'); }
  collapseBtn.addEventListener('click', function () {
    var n = nextView();
    setNavView(n === 'hide' ? 'hidden' : n === 'focus' ? 'focus' : 'shown');
  });
  focusExit.addEventListener('click', function () { exitFocus(); collapseBtn.focus(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !inFocus() || document.body.matches('.drawer-open, .presenting, .is-teaching') || document.querySelector('dialog[open]')) return;
    exitFocus(); collapseBtn.focus();
  });
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (ev) {
    document.addEventListener(ev, function () { if (!fsElement() && inFocus()) exitFocus(); });   // browser's own Esc / X
  });
  ['mousemove', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, wakeExit, { passive: true }); });
  if (wideNav.addEventListener) wideNav.addEventListener('change', labelCollapse); else if (wideNav.addListener) wideNav.addListener(labelCollapse);
  labelCollapse();
  /* Keyboard: Ctrl/Cmd+\ presses the sidebar button (shown -> hidden -> full screen -> shown). */
  document.addEventListener('keydown', function (e) {
    if (e.key !== '\\' || !(e.ctrlKey || e.metaKey) || e.altKey) return;
    if (inFocus()) { e.preventDefault(); exitFocus(); }
    else if (collapseBtn.offsetParent !== null) { e.preventDefault(); collapseBtn.click(); }
  });

  /* APP_LINKS minus this app's own entry (matched on the repo slug at the end of the URL). Menu only: never tiles, search or tabs. */
  function otherApps() {
    if (!window.SHOW_OTHER_APPS) return [];   // off until she is ready to interlink the apps (data/app-meta.js)
    var me = String(META.repo || '').toLowerCase();
    return APP_LINKS.filter(function (a) {
      if (!a || !a.name || !/^https?:\/\//i.test(String(a.href || ''))) return false;
      var slug = String(a.href).replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop().toLowerCase();
      return !me || slug !== me;
    });
  }
  function currentKey() { var p = parts(); return p.length ? p[0] : 'home'; }
  function buildNav() {
    var cur = location.hash || '#/';
    if (cur === '#') cur = '#/';
    var groups = [], byName = {};
    NAV.forEach(function (n) {
      var g = n.group || 'Menu';
      if (!byName[g]) { byName[g] = { label: g, items: [] }; groups.push(byName[g]); }
      byName[g].items.push(n);
    });
    var html = groups.map(function (g) {
      return '<div class="nav-group"><div class="nav-label">' + esc(NAV_GROUPS[g.label] ? t(NAV_GROUPS[g.label]) : g.label) + '</div><ul>' + g.items.map(function (n) {
        var active = n.href === cur;
        return '<li><a class="nav-item' + (active ? ' is-active' : '') + '" href="' + esc(n.href) + '"' + (active ? ' aria-current="page"' : '') + '>' + icon(n.icon) + '<span>' + esc(navLabel(n)) + '</span>' +
          (n.badge ? '<span class="badge" data-badge="' + esc(n.badge) + '" hidden></span>' : '') + '</a></li>';
      }).join('') + '</ul></div>';
    }).join('');
    var others = otherApps();
    if (others.length) {
      html += '<div class="nav-group"><div class="nav-label">' + esc(t('nav.otherApps')) + '</div><ul>' + others.map(function (a) {
        return '<li><a class="nav-item" href="' + esc(a.href) + '" target="_blank" rel="noopener">' + icon('external') + '<span>' + esc(a.name) + '</span><span class="sr-only"> ' + esc(t('nav.newTab')) + '</span></a></li>';
      }).join('') + '</ul></div>';
    }
    html += '<div class="nav-group nav-group--more"><ul>' +
      '<li><button type="button" class="nav-item" data-more="display"><span class="nav-item__aa" aria-hidden="true">A<small>A</small></span><span>' + esc(t('more.display')) + '</span></button></li>' +
      '<li><button type="button" class="nav-item" data-more="backup"><svg class="nav-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m0 0l-4-4m4 4l4-4M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + esc(t('more.backup')) + '</span></button></li>' +
      (window.IsabellaVoice ? '<li><button type="button" class="nav-item" data-more="voice">' + icon('sound') + '<span>' + esc(t('more.voice')) + '</span></button></li>' : '') +
      '</ul></div>';
    document.getElementById('sidenav-body').innerHTML = html;
    var tabs = document.querySelectorAll('.tabbar [data-tab]');
    var key = currentKey();
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-tab') === key;
      if (tabs[i].tagName === 'A') { tabs[i].classList.toggle('is-active', on); if (on) tabs[i].setAttribute('aria-current', 'page'); else tabs[i].removeAttribute('aria-current'); }
    }
  }

  /* ===== What's new: unseen badge keyed on the version string ===== */
  function latestNewsVersion() { return CHANGELOG.length ? String(CHANGELOG[0].version) : ''; }
  function seenNewsVersion() {
    var s = store.get('seenNews', null);
    if (s == null) { s = latestNewsVersion(); store.set('seenNews', s); }   // brand-new visitors start up to date
    return s;
  }
  function unseenNews() {
    var seen = seenNewsVersion(), out = [];
    for (var i = 0; i < CHANGELOG.length; i++) {
      if (String(CHANGELOG[i].version) === seen) return out;
      out.push(CHANGELOG[i]);
    }
    return out;
  }
  function updateNavBadges() {
    var n = unseenNews().length;
    var els = document.querySelectorAll('[data-badge="news"]');
    for (var i = 0; i < els.length; i++) { els[i].textContent = n; els[i].hidden = !n; }
  }

  /* ===== Search ===== */
  var sugIndex = -1, sugTimer = null, searchKind = '';
  function terms(q) { return String(q).toLowerCase().replace(/[^\p{L}\p{N}\-\s.]/gu, ' ').split(/\s+/).filter(function (t) { return t.length > 0; }); }
  function runSearch(q) {
    var ts = terms(q);
    if (!ts.length) return [];
    var out = [];
    shellIndex().concat(window.HowTo ? HowTo.searchEntries().map(function (e) { e.kind = 'Guide'; return e; }) : [], SEARCH_INDEX).forEach(function (e) {
      var t = String(e.title || '').toLowerCase(), x = String(e.text || '').toLowerCase(), score = 0, ok = true;
      ts.forEach(function (w) {
        var iT = t.indexOf(w), iX = x.indexOf(w);
        if (iT < 0 && iX < 0) { ok = false; return; }
        if (iT >= 0) score += iT === 0 ? 6 : 4;
        if (iX >= 0) score += 1;
      });
      if (ok) out.push({ e: e, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.map(function (r) { return r.e; });
  }
  function highlight(text, ts) {
    text = String(text == null ? '' : text);
    if (!ts.length) return esc(text);
    var re = new RegExp('(' + ts.map(escRe).join('|') + ')', 'gi');
    return text.split(re).map(function (seg, i) { return i % 2 ? '<mark>' + esc(seg) + '</mark>' : esc(seg); }).join('');
  }
  function snippet(text, ts, len) {
    text = String(text || '');
    if (text.length <= len) return text;
    var low = text.toLowerCase(), at = -1;
    for (var i = 0; i < ts.length && at < 0; i++) at = low.indexOf(ts[i]);
    var start = Math.max(0, (at < 0 ? 0 : at) - 40);
    return (start > 0 ? '…' : '') + text.slice(start, start + len) + (start + len < text.length ? '…' : '');
  }
  function openSuggest(q) {
    q = String(q || '').trim();
    if (!q) { closeSuggest(); return; }
    var ts = terms(q), res = runSearch(q), shown = res.slice(0, 6);
    sugIndex = -1;
    qInput.removeAttribute('aria-activedescendant');
    if (!shown.length) {
      suggestBox.innerHTML = '<div class="suggest__empty">' + esc(tf('search.noMatches', { q: q })) + '</div>';
    } else {
      suggestBox.innerHTML = shown.map(function (e, i) {
        return '<a class="suggest__item" role="option" id="sug-' + i + '" href="' + esc(e.href) + '" aria-selected="false"><span class="suggest__meta"><span class="kind">' + esc(e.kind || '') + '</span><span>' + highlight(e.title, ts) + '</span></span><span class="suggest__text">' + highlight(snippet(e.text, ts, 140), ts) + '</span></a>';
      }).join('') + '<a class="suggest__item suggest__all" role="option" id="sug-all" href="#/search/' + encodeURIComponent(q) + '" aria-selected="false">' + esc(tf(res.length === 1 ? 'search.seeAll1' : 'search.seeAllN', { n: res.length })) + '</a>';
    }
    suggestBox.hidden = false;
    qInput.setAttribute('aria-expanded', 'true');
  }
  function closeSuggest() {
    if (!suggestBox) return;
    suggestBox.hidden = true; sugIndex = -1;
    qInput.setAttribute('aria-expanded', 'false');
    qInput.removeAttribute('aria-activedescendant');
  }
  function moveSug(d) {
    var items = suggestBox.querySelectorAll('.suggest__item');
    if (!items.length) return;
    sugIndex = (sugIndex + d + items.length) % items.length;
    items.forEach(function (it, i) { it.setAttribute('aria-selected', String(i === sugIndex)); });
    qInput.setAttribute('aria-activedescendant', items[sugIndex].id);
    items[sugIndex].scrollIntoView({ block: 'nearest' });
  }
  qInput.addEventListener('input', function () {
    clearTimeout(sugTimer);
    sugTimer = setTimeout(function () { openSuggest(qInput.value); }, 110);
  });
  qInput.addEventListener('focus', function () { if (qInput.value.trim()) openSuggest(qInput.value); });
  qInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (suggestBox.hidden) openSuggest(qInput.value); moveSug(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveSug(-1); }
    else if (e.key === 'Escape') { closeSuggest(); qInput.blur(); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      var items = suggestBox.querySelectorAll('.suggest__item');
      var target = sugIndex > -1 && items[sugIndex] ? items[sugIndex].getAttribute('href') : (qInput.value.trim() ? '#/search/' + encodeURIComponent(qInput.value.trim()) : null);
      closeSuggest();
      if (target) { if (location.hash === target) route(); else location.hash = target; qInput.blur(); }
    }
  });
  suggestBox.addEventListener('mousedown', function (e) { e.preventDefault(); });
  /* Phones: the search field lives behind the top bar's search icon and opens full screen */
  function isPhone() { return window.matchMedia('(max-width: 720px)').matches; }
  function openSearch() { document.body.classList.add('search-open'); qInput.focus(); if (qInput.value.trim()) openSuggest(qInput.value); }
  function closeSearch() { document.body.classList.remove('search-open'); closeSuggest(); }
  window.openSearch = function () { if (inFocus()) exitFocus(); if (isPhone()) openSearch(); else { qInput.focus(); qInput.select(); } };
  var searchBtn = document.getElementById('search-btn'), searchCancel = document.getElementById('search-cancel');
  if (searchBtn) searchBtn.addEventListener('click', function () { openSearch(); });
  if (searchCancel) searchCancel.addEventListener('click', function () { qInput.value = ''; closeSearch(); if (searchBtn) searchBtn.focus(); });
  qInput.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('search-open')) closeSearch(); });
  window.addEventListener('hashchange', function () { if (document.body.classList.contains('search-open')) closeSearch(); });
  qInput.addEventListener('blur', function () { setTimeout(closeSuggest, 120); });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !(e.target.matches && e.target.matches('input, textarea, select'))) { e.preventDefault(); window.openSearch(); qInput.select(); }
  });

  /* ===== Views ===== */
  var VIEWS = {};
  VIEWS['how-to-use'] = function (id) { return HowTo.page(id); };   // js/tour.js + data/howto.js
  var AFTER = {};      // optional: AFTER.myScreen = function (arg) { ...wire events after render... }
  var TITLES = { home: '' };   // key -> page title (the shell's own titles come from SHELL_TITLES)
  var SHELL_TITLES = { 'whats-new': 'nav.whatsNew', about: 'nav.about', search: 'search.title' };

  /* Home: eyebrow + headline, search field, optional Resume card, hub tiles, one What's-new line.
     Resume: define window.RESUME = function () { return { href, title, meta } or null; } in your screens section
     (e.g. the last unfinished draft or chapter). Tile status line: give a NAV entry meta: 'text' or meta: function () { return 'text'; }.
     A NAV entry with soon: true renders as a dashed "coming" tile. */
  function crumb(href, label) { return '<p class="crumb"><a href="' + href + '">' + icon('back', 'crumb__ico') + esc(label) + '</a></p>'; }
  VIEWS.home = function () {
    var tiles = NAV.filter(function (n) { return n.tile !== false && n.href !== '#/'; });
    var latest = CHANGELOG[0], unseen = unseenNews().length;
    var resume = typeof window.RESUME === 'function' ? window.RESUME() : null;
    function meta(n) { var m = typeof n.meta === 'function' ? n.meta() : n.meta; return m ? '<span class="hub__m">' + esc(m) + '</span>' : ''; }
    return '<div class="wrap home2">' +
      '<div class="home2__head"><p class="home2__eyebrow">' + esc(META.tagline || '') + '</p><h1 class="home2__h">' + esc(t('home.headline')) + '</h1></div>' +
      '<button type="button" class="home2__search" data-open-search><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L20 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>' + esc(t('search.placeholder')) + '</span></button>' +
      (resume ? '<a class="resume" href="' + esc(resume.href) + '"><span class="resume__ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="resume__body"><span class="resume__k">' + esc(t('home.resume')) + '</span><span class="resume__t">' + esc(resume.title) + '</span>' + (resume.meta ? '<span class="resume__m">' + esc(resume.meta) + '</span>' : '') + '</span>' + icon('chevron', 'resume__go') + '</a>' : '') +
      (tiles.length
        ? '<div class="hubs">' + tiles.map(function (n) {
            return '<a class="hub' + (n.soon ? ' hub--soon' : '') + '" href="' + esc(n.href) + '">' + icon(n.soon ? 'clock' : n.icon, 'hub__ico') + '<span class="hub__t">' + esc(navLabel(n)) + '</span>' + meta(n) + '</a>';
          }).join('') + '</div>'
        : '<div class="empty"><h2>' + esc(t('home.emptyTitle')) + '</h2><p>' + esc(t('home.emptyText')) + '</p></div>') +
      (latest ? '<a class="home2__news" href="#/whats-new">' + (unseen ? '<span class="home2__dot" aria-hidden="true"></span>' : '') + '<span>' + esc(tf('home.newIn', { version: latest.version, title: latest.title })) + '</span><span class="home2__see">' + esc(t('home.see')) + '</span></a>' : '') +
    '</div>';
  };
  AFTER.home = function () {
    var b = document.querySelector('[data-open-search]');
    if (b) b.addEventListener('click', function () { if (window.openSearch) window.openSearch(); });
  };

  VIEWS['whats-new'] = function () {
    var unseen = {};
    unseenNews().forEach(function (e) { unseen[String(e.version)] = true; });
    var html = '<div class="wrap page news"><header class="page__head"><h1>' + esc(t('nav.whatsNew')) + '</h1><p>' + esc(t('news.intro1')) + '<span class="news__new">' + esc(t('news.new')) + '</span>' + esc(t('news.intro2')) + '</p></header>' +
      CHANGELOG.map(function (e) {
        var isNew = !!unseen[String(e.version)];
        return '<article class="news__entry' + (isNew ? ' is-new' : '') + '"><div class="news__date"><time datetime="' + esc(e.date) + '">' + esc(fmtDate(e.date)) + '</time><span class="news__ver">' + esc(tf('news.version', { v: e.version })) + '</span>' + (isNew ? '<span class="news__new">' + esc(t('news.new')) + '</span>' : '') + '</div>' +
          '<div class="news__body"><h2>' + esc(e.title) + '</h2>' + (e.summary ? '<p>' + esc(e.summary) + '</p>' : '') + '<ul>' +
          (e.items || []).map(function (it) {
            var ty = String(it.type || 'feature'), tyLabel = t('news.type.' + ty);
            if (tyLabel === 'news.type.' + ty) tyLabel = ty.charAt(0).toUpperCase() + ty.slice(1);
            return '<li><span class="news__type news__type--' + esc(ty) + '">' + esc(tyLabel) + '</span><span class="news__text">' + esc(it.text) + (it.href ? ' <a href="' + esc(it.href) + '">' + esc(t('news.open')) + '</a>' : '') + '</span></li>';
          }).join('') + '</ul></div></article>';
      }).join('') +
      '<p class="news__note">' + esc(t('news.note')) + '<a href="mailto:isaymotion@gmail.com">isaymotion@gmail.com</a>.</p></div>';
    store.set('seenNews', latestNewsVersion());   // opening the page marks everything as seen
    return html;
  };

  function segGroup(name, label, opts, cur) {   // opts: [[value, label], ...]; radios inside the shared .seg control
    return '<fieldset class="setting"><legend>' + esc(label) + '</legend><div class="seg">' + opts.map(function (o) {
      return '<label><input type="radio" name="' + esc(name) + '" value="' + esc(o[0]) + '"' + (cur === o[0] ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
    }).join('') + '</div></fieldset>';
  }
  VIEWS.about = function () {
    var sizes = TEXT_SIZES.map(function (z) { return [z[0], t(z[1])]; });
    return '<div class="wrap page"><header class="page__head"><h1>' + esc(t('nav.about')) + '</h1><p>' + esc(META.tagline || '') + '</p></header>' +
      '<div class="prose"><p><strong>' + esc(APP_NAME) + '</strong> · ' + esc(t('about.version')) + ' ' + esc(META.version || '') + '</p><p>' + esc(ATTRIBUTION) + '</p></div>' +
      '<h2>' + esc(t('about.settings')) + '</h2><div class="card">' +
        segGroup('lang', t('about.language'), [['en', t('about.langEn')], ['tl', t('about.langTl')]], lang) +
        segGroup('theme', t('theme.title'), [['auto', t('theme.auto')], ['light', t('theme.light')], ['dark', t('theme.dark')]], getTheme()) +
        segGroup('aboutTextSize', t('textsize.title'), sizes, String(store.get('textSize', '100'))) +
        (window.Skins ? Skins.pickerHTML(t('skin.title')) : '') +
      '</div>' +
      '<h2>' + esc(t('about.tips')) + '</h2><div class="card"><ul class="prose" style="margin:0;padding-left:1.2em">' +
        [1, 2, 3, 4, 5].map(function (i) { return '<li>' + rich(t('about.tip' + i)) + '</li>'; }).join('') +
      '</ul></div></div>';
  };

  VIEWS.search = function (q) {
    q = String(q || '');
    var ts = terms(q), res = runSearch(q);
    var kinds = [];
    res.forEach(function (e) { var k = e.kind || ''; if (k && kinds.indexOf(k) < 0) kinds.push(k); });
    if (searchKind && kinds.indexOf(searchKind) < 0) searchKind = '';
    var shown = searchKind ? res.filter(function (e) { return e.kind === searchKind; }) : res;
    return '<div class="wrap page search-page"><header class="page__head"><h1>' + esc(t('search.title')) + '</h1><p>' +
        esc(q ? tf(shown.length === 1 ? 'search.count1' : 'search.countN', { n: shown.length, q: q }) : t('search.prompt')) + '</p></header>' +
      (kinds.length > 1 ? '<div class="filters" role="group" aria-label="' + esc(t('search.filterBy')) + '"><button type="button" class="filter" data-kind="" aria-pressed="' + (!searchKind) + '">' + esc(t('search.all')) + '</button>' +
        kinds.map(function (k) { return '<button type="button" class="filter" data-kind="' + esc(k) + '" aria-pressed="' + (searchKind === k) + '">' + esc(k) + '</button>'; }).join('') + '</div>' : '') +
      (shown.length
        ? '<div class="results">' + shown.map(function (e) {
            return '<div class="result"><a href="' + esc(e.href) + '"><span class="result__meta"><span class="kind">' + esc(e.kind || '') + '</span></span><span class="result__title">' + highlight(e.title, ts) + '</span><span class="result__text">' + highlight(snippet(e.text, ts, 220), ts) + '</span></a></div>';
          }).join('') + '</div>'
        : (q ? '<div class="empty"><h2>' + esc(t('search.noneTitle')) + '</h2><p>' + esc(t('search.noneText')) + '</p></div>' : ''))
      + '</div>';
  };
  AFTER.search = function (q) { if (qInput && document.activeElement !== qInput) qInput.value = q || ''; };

  function missingView() {
    return '<div class="wrap page"><div class="empty"><h2>' + esc(t('notfound.title')) + '</h2><p>' + esc(t('notfound.text')) + '</p><p><a class="btn btn--solid" href="#/">' + esc(t('notfound.home')) + '</a></p></div></div>';
  }

  /* ===== APP VIEWS: add your screens here =====
     1. Add a function to VIEWS that returns an HTML string:   VIEWS.birthdays = function (arg) { return '<div class="wrap page">...</div>'; };
        (arg = the part of the hash after the screen name, e.g. #/birthdays/march -> 'march'.) Use esc() on all data.
     2. Add one entry to NAV above (label, href '#/birthdays', icon key from ICONS, group).
     3. Optional: add rows to SEARCH_INDEX, an entry to TITLES, and AFTER.birthdays = function () { ... } to wire events.
     The Example screen below shows the reusable classes from css/app.css. Delete it when you no longer need it. */
  /* ----- CBT Session Guide screens: pages (patient view / therapist view), present mode, worksheets, guide ----- */
  var PAGES = (window.CBT_PAGES || []).slice().sort(function (a, b) { return a.n - b.n; });
  var SECTIONS = window.CBT_SECTIONS || [];
  var SHEETS = window.CBT_WORKSHEETS || [];
  var TAGS = { think: ['Think', 'Isip'], act: ['Act', 'Kilos'], be: ['Be', 'Malay'] };
  var QUIZ = window.CBT_QUIZ || [], CASES = window.CBT_VIGNETTES || [], CATS = window.CBT_CATS || {};
  var TOOLS = window.CBT_TOOLS || {}, TOOL_IDS = ['breathe', 'timer', 'sleep', 'planner'].filter(function (id) { return !!(window.CBT_TOOLS || {})[id]; });
  var GLOSS = window.CBT_GLOSSARY || [];
  function glById(id) { for (var i = 0; i < GLOSS.length; i++) if (GLOSS[i].id === id) return GLOSS[i]; return null; }
  (function addExamples() {   // data/examples.js: worked examples for pages that carry none of their own
    var ex = window.CBT_EXAMPLES || {};
    PAGES.forEach(function (p) { if (!p.ex && ex[p.n]) p.ex = ex[p.n]; });
  })();
  (function addScripts() {    // data/scripts.js: read-aloud scripts (1.2.0); a page's own inline script wins
    var sc = window.CBT_SCRIPTS || {};
    PAGES.forEach(function (p) { if (!p.script && sc[p.n]) p.script = sc[p.n]; });
  })();

  /* Content language is separate from the menu language: en | tl | both (default both). */
  function clang() { var v = store.get('clang', 'both'); return v === 'en' || v === 'tl' ? v : 'both'; }
  function one(p) { return !p ? '' : (clang() === 'tl' ? p[1] : p[0]); }          // plain text, one language
  function bi(p, tlFirst) {                                                        // HTML, one or both languages
    if (!p) return '';
    var c = clang();
    if (c === 'en') return '<span lang="en">' + esc(p[0]) + '</span>';
    if (c === 'tl') return '<span lang="fil">' + esc(p[1]) + '</span>';
    var a = tlFirst ? 1 : 0, b = tlFirst ? 0 : 1;
    return '<span class="bi"><span class="bi__a" lang="' + (a ? 'fil' : 'en') + '">' + esc(p[a]) + '</span><span class="bi__b" lang="' + (b ? 'fil' : 'en') + '">' + esc(p[b]) + '</span></span>';
  }
  /* Tap-to-define (1.3.0): on a page, the first mention of a glossary term taught on ANOTHER page becomes a button
     that opens its definition. GL_PAT holds the phrases per language, longest first. glUsed is set only while a
     page is being drawn, so Present mode, teach-back and every other screen stay plain. */
  var GL_PAT = [[], []], glUsed = null, glHome = 0, WORDCH = /[\p{L}\p{N}]/u;
  GLOSS.forEach(function (g) {
    if (g.k === 0) return;
    [0, 1].forEach(function (L) {
      (g.k ? g.k[L] : [g.t[L].replace(/\s*\(.*?\)/g, '')]).forEach(function (x) { if (x) GL_PAT[L].push({ s: x.toLowerCase(), id: g.id }); });
    });
  });
  GL_PAT.forEach(function (a) { a.sort(function (x, y) { return y.s.length - x.s.length; }); });
  function glLink(text, L) {
    var low = text.toLowerCase(), hits = [];
    if (!glUsed || low.length !== text.length) return esc(text);
    GL_PAT[L].forEach(function (p) {
      var key = p.id + ':' + L, at = -1, end;
      if (glUsed[key] || glById(p.id).pages[0] === glHome) return;
      while ((at = low.indexOf(p.s, at + 1)) >= 0) {
        end = at + p.s.length;
        if (at > 0 && WORDCH.test(low.charAt(at - 1))) continue;
        if (end < low.length && WORDCH.test(low.charAt(end)) && WORDCH.test(p.s.charAt(p.s.length - 1))) continue;
        if (hits.some(function (h) { return at < h.b && end > h.a; })) continue;
        hits.push({ a: at, b: end, id: p.id }); glUsed[key] = true; break;
      }
    });
    if (!hits.length) return esc(text);
    hits.sort(function (x, y) { return x.a - y.a; });
    var out = '', pos = 0;
    hits.forEach(function (h) {
      out += esc(text.slice(pos, h.a)) + '<button type="button" class="gl" data-gl="' + h.id + '">' + esc(text.slice(h.a, h.b)) + '</button>';
      pos = h.b;
    });
    return out + esc(text.slice(pos));
  }
  function biG(p, tlFirst) {   // bi() with tap-to-define links
    if (!p) return '';
    if (!glUsed) return bi(p, tlFirst);
    var c = clang();
    if (c === 'en') return '<span lang="en">' + glLink(p[0], 0) + '</span>';
    if (c === 'tl') return '<span lang="fil">' + glLink(p[1], 1) + '</span>';
    var a = tlFirst ? 1 : 0, b = tlFirst ? 0 : 1;
    return '<span class="bi"><span class="bi__a" lang="' + (a ? 'fil' : 'en') + '">' + glLink(p[a], a) + '</span><span class="bi__b" lang="' + (b ? 'fil' : 'en') + '">' + glLink(p[b], b) + '</span></span>';
  }
  function pageByN(n) { n = parseInt(n, 10); for (var i = 0; i < PAGES.length; i++) if (PAGES[i].n === n) return PAGES[i]; return null; }
  function sheetById(id) { for (var i = 0; i < SHEETS.length; i++) if (SHEETS[i].id === id) return SHEETS[i]; return null; }
  function secById(id) { for (var i = 0; i < SECTIONS.length; i++) if (SECTIONS[i].id === id) return SECTIONS[i]; return null; }
  function seenList() { var s = store.get('seen', []); return Array.isArray(s) ? s : []; }
  function markSeen(n) { var s = seenList(); if (s.indexOf(n) < 0) { s.push(n); store.set('seen', s); } }
  function tag(m, tlFirst) { return m && TAGS[m] ? '<span class="tag tag--' + m + '">' + bi(TAGS[m], tlFirst) + '</span>' : ''; }
  function langSeg() {
    return '<fieldset class="setting setting--inline"><legend class="sr-only">' + esc(t('pg.lang')) + '</legend><div class="seg seg--sm">' +
      [['en', 'English'], ['tl', 'Tagalog'], ['both', t('pg.both')]].map(function (o) {
        return '<label><input type="radio" name="clang" value="' + o[0] + '"' + (clang() === o[0] ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
      }).join('') + '</div></fieldset>';
  }

  /* ----- Blocks ----- */
  function triSVG(nodes, tlFirst) {
    var pos = [[160, 44], [62, 182], [258, 182]], both = clang() === 'both';
    function label(p, x, y) {
      if (!both) return '<text x="' + x + '" y="' + (y + 5) + '" class="tri__t">' + esc(one(p)) + '</text>';
      var a = tlFirst ? 1 : 0;
      return '<text x="' + x + '" y="' + (y - 2) + '" class="tri__t">' + esc(p[a]) + '</text><text x="' + x + '" y="' + (y + 15) + '" class="tri__s">' + esc(p[1 - a]) + '</text>';
    }
    return '<figure class="tri"><svg viewBox="0 0 320 226" role="img" aria-label="' + esc(nodes.map(function (n) { return one(n.h); }).join(', ')) + '">' +
      '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="tri__head"/></marker></defs>' +
      '<path d="M128 74L84 150" class="tri__arrow" marker-start="url(#ah)" marker-end="url(#ah)"/>' +
      '<path d="M192 74L236 150" class="tri__arrow" marker-start="url(#ah)" marker-end="url(#ah)"/>' +
      '<path d="M128 182L192 182" class="tri__arrow" marker-start="url(#ah)" marker-end="url(#ah)"/>' +
      nodes.slice(0, 3).map(function (n, i) {
        return '<g class="tri__n tri__n--' + (n.m || 'be') + '"><rect x="' + (pos[i][0] - 60) + '" y="' + (pos[i][1] - 28) + '" width="120" height="56" rx="28"/>' + label(n.h, pos[i][0], pos[i][1]) + '</g>';
      }).join('') + '</svg></figure>';
  }
  function renderBlock(b, open, tlFirst, g) {
    var B = g ? biG : bi;
    var head = b.h ? '<h2 class="blk__h">' + bi(b.h, tlFirst) + '</h2>' : '';
    if (b.t === 'tri') return triSVG(b.nodes, tlFirst);
    if (b.t === 'say') return '<p class="say">' + B(b.x, tlFirst) + '</p>';
    if (b.t === 'items') {
      return head + '<div class="its' + (b.plus ? ' its--plus' : '') + '">' + b.items.map(function (it) {
        var cls = 'it' + (it.m ? ' it--' + it.m : '');
        var top = tag(it.m, tlFirst) + '<span class="it__h">' + bi(it.h, tlFirst) + '</span>';
        return it.d
          ? '<details class="' + cls + '"' + (open ? ' open' : '') + '><summary>' + top + '</summary><p class="it__d">' + B(it.d, tlFirst) + '</p></details>'
          : '<div class="' + cls + ' it--flat">' + top + '</div>';
      }).join('') + '</div>';
    }
    if (b.t === 'flow') {
      return head + '<ol class="flow' + (b.loop ? ' flow--loop' : '') + '">' + b.steps.map(function (s) {
        var top = '<span class="it__h">' + bi(s.h, tlFirst) + '</span>';
        return '<li>' + (s.d ? '<details class="it"' + (open ? ' open' : '') + '><summary>' + top + '</summary><p class="it__d">' + B(s.d, tlFirst) + '</p></details>' : '<div class="it it--flat">' + top + '</div>') + '</li>';
      }).join('') + '</ol>' + (b.loop ? '<p class="flow__loop">' + icon('loop', 'flow__ico') + esc(t('pg.loop')) + '</p>' : '');
    }
    if (b.t === 'groups') {
      return head + '<div class="grps">' + b.groups.map(function (g) {
        return '<div class="grp' + (g.m ? ' grp--' + g.m : '') + '">' + (g.h ? '<h3>' + bi(g.h, tlFirst) + '</h3>' : '') + '<ul>' + g.items.map(function (x) { return '<li>' + B(x, tlFirst) + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div>';
    }
    return '';
  }
  function hasReveal(p) {
    return p.blocks.some(function (b) { return (b.items || b.steps || []).some(function (x) { return !!x.d; }); });
  }
  function exampleHTML(p, tlFirst, g) {
    var B = g ? biG : bi;
    if (!p.ex) return '';
    return '<section class="ex"><h2 class="blk__h">' + esc(t('pg.example')) + '</h2><p class="ex__h">' + bi(p.ex.h, tlFirst) + '</p><dl class="ex__rows">' +
      p.ex.rows.map(function (r) { return '<div><dt>' + bi(r[0], tlFirst) + '</dt><dd>' + B(r[1], tlFirst) + '</dd></div>'; }).join('') + '</dl>' +
      (g ? '<p class="pg__ws no-print"><a class="btn" href="#/present/' + p.n + '/example">' + icon('screen', 'btn__ico') + esc(t('pg.exPresent')) + '</a></p>' : '') + '</section>';
  }
  function listenSlot(id) {   // filled by js/listen.js once the shared player is in; stays empty without it
    var A = window.CSG && window.CSG._app;
    return '<span class="listen-slot no-print" data-listen-slot="' + id + '">' + (A && A.listenHTML ? A.listenHTML(id) : '') + '</span>';
  }
  function scriptHTML(p, g) {
    return p.script ? '<section class="ex"><h2 class="blk__h">' + bi(p.script.h) + '</h2><p class="script">' + (g ? biG : bi)(p.script.x) + '</p><p class="script__note">' + esc(t('pg.scriptNote')) + '</p>' + (g ? '<div class="script__listen no-print">' + listenSlot('script-' + p.n) + '</div>' : '') + '</section>' : '';
  }
  function toolsFor(n) { return TOOL_IDS.filter(function (id) { return TOOLS[id].pages.indexOf(n) >= 0; }); }
  function toolLinks(p) {
    var ids = toolsFor(p.n);
    if (!ids.length) return '';
    return '<p class="pg__ws pg__tools no-print">' + ids.map(function (id) {
      return '<a class="btn btn--solid" href="#/tools/' + id + '">' + icon(TOOLS[id].icon, 'btn__ico') + esc(t('to.tool')) + ': ' + esc(one(TOOLS[id].title)) + '</a>';
    }).join(' ') + '</p>';
  }
  function sheetLinks(p) {
    var list = SHEETS.filter(function (w) { return w.pages.indexOf(p.n) >= 0; });
    if (!list.length) return '';
    return '<p class="pg__ws no-print">' + list.map(function (w) {
      return '<a class="btn btn--solid" href="#/worksheets/' + esc(w.id) + '">' + icon('edit', 'btn__ico') + esc(t('pg.ws')) + ': ' + esc(one(w.title)) + '</a>';
    }).join(' ') + '</p>';
  }

  /* ----- Pages: list, then one page ----- */
  VIEWS.pages = function (n, sub) {
    if (n != null) return sub === 'takehome' ? takehomeView(n) : pageView(n);
    var seen = seenList();
    return '<div class="wrap page"><header class="page__head"><h1>' + esc(t('nav.pages')) + '</h1><p>' + esc(tf('pages.intro', { total: PAGES.length })) + '</p></header>' +
      '<div class="pg__bar no-print">' + langSeg() + '</div>' +
      SECTIONS.map(function (s) {
        var list = PAGES.filter(function (p) { return p.sec === s.id; });
        if (!list.length) return '';
        return '<section class="plist"><h2 class="plist__h plist__h--' + esc(s.id) + '">' + bi(s.h) + '</h2><ol>' + list.map(function (p) {
          var ws = SHEETS.some(function (w) { return w.pages.indexOf(p.n) >= 0; });
          return '<li><a class="prow" href="#/pages/' + p.n + '"><span class="prow__n">' + p.n + '</span><span class="prow__t">' + bi(p.title) + '</span>' +
            (ws ? '<span class="chip">' + esc(t('pages.ws')) + '</span>' : '') +
            (seen.indexOf(p.n) >= 0 ? '<span class="prow__seen" title="' + esc(t('pg.seen')) + '">' + icon('check', 'prow__ico') + '<span class="sr-only">' + esc(t('pg.seen')) + '</span></span>' : '') + '</a></li>';
        }).join('') + '</ol></section>';
      }).join('') + '</div>';
  };
  function pageNav(p, base, tail) {
    tail = tail || '';
    var prev = pageByN(p.n - 1), next = pageByN(p.n + 1);
    return '<nav class="pgnav no-print" aria-label="' + esc(t('pg.navLabel')) + '">' +
      (prev ? '<a class="btn" href="' + base + prev.n + tail + '">' + icon('back', 'btn__ico') + '<span>' + esc(t('pg.prev')) + '</span></a>' : '<span></span>') +
      '<span class="pgnav__n">' + esc(tf('pg.of', { n: p.n, total: PAGES.length })) + '</span>' +
      (next ? '<a class="btn" href="' + base + next.n + tail + '"><span>' + esc(t('pg.next')) + '</span>' + icon('chevron', 'btn__ico') + '</a>' : '<span></span>') + '</nav>';
  }
  function pageView(n) {
    var p = pageByN(n);
    if (!p) return missingView();
    var view = store.get('pview', 'patient') === 'therapist' ? 'therapist' : 'patient';
    var th = view === 'therapist', sec = secById(p.sec);
    markSeen(p.n); store.set('last', p.n);
    glUsed = {}; glHome = p.n;
    /* The page is cut into sections: the opening, each block with a heading, then (Therapist view) the worked example,
       the script and the talking points, then worksheets, tools and practice. Therapist view gets a section list. */
    var groups = [{ id: 'top', h: t('sn.top'), html: '<p class="pg__lead">' + biG(p.lead) + '</p>' }];
    p.blocks.forEach(function (b, i) {
      var html = renderBlock(b, th, false, true);
      if (b.h && b.t !== 'tri' && b.t !== 'say') groups.push({ id: 'b' + i, h: one(b.h), html: html });
      else groups[groups.length - 1].html += html;
    });
    if (th) {
      if (p.ex) groups.push({ id: 'ex', h: t('pg.example'), html: exampleHTML(p, false, true) });
      if (p.script) groups.push({ id: 'script', h: one(p.script.h), html: scriptHTML(p, true) });
      groups.push({ id: 'notes', h: t('pg.points'), html: '<section class="notes"><h2 class="blk__h">' + esc(t('pg.points')) + '</h2><ul>' + p.notes.map(function (x) { return '<li>' + biG(x) + '</li>'; }).join('') + '</ul></section>' });
    }
    glUsed = null;
    var secs = groups.concat([{ id: 'more', h: t('sn.more') }]), nav = th && secs.length >= 4;
    var body = groups.map(function (g) { return '<section class="sec" id="sec-' + g.id + '">' + g.html + '</section>'; }).join('');
    if (!th && hasReveal(p)) body = '<p class="pg__hint no-print">' + esc(t('pg.tap')) + ' <button type="button" class="link-btn" data-act="toggle-all">' + esc(t('pg.showAll')) + '</button></p>' + body;
    return '<div class="wrap page pg pg--' + view + '">' + crumb('#/pages', t('nav.pages')) +
      '<header class="page__head"><p class="pg__eyebrow">' + esc(tf('pg.of', { n: p.n, total: PAGES.length })) + (sec ? ' · ' + esc(one(sec.h)) : '') + '</p><h1>' + bi(p.title) + '</h1></header>' +
      '<div class="pg__bar no-print">' +
        '<fieldset class="setting setting--inline"><legend class="sr-only">' + esc(t('pg.view')) + '</legend><div class="seg seg--sm">' +
          [['patient', t('pg.patient')], ['therapist', t('pg.therapist')]].map(function (o) { return '<label><input type="radio" name="pview" value="' + o[0] + '"' + (view === o[0] ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>'; }).join('') +
        '</div></fieldset>' + langSeg() +
        '<a class="btn" href="#/present/' + p.n + '">' + icon('screen', 'btn__ico') + esc(t('pg.present')) + '</a>' +
        '<a class="btn" href="#/pages/' + p.n + '/takehome">' + icon('print', 'btn__ico') + esc(t('pg.takehome')) + '</a>' +
        (th ? listenSlot('page-' + p.n) : '') +
      '</div>' +
      (nav ? jumpBar('#/pages/' + p.n, secs) : '') +
      '<div class="' + (nav ? 'readgrid' : 'readplain') + '">' + (nav ? jumpNav('#/pages/' + p.n, secs, t('sn.list'), 'jumpnav--side no-print') : '') + '<div class="readcol">' +
      '<article class="pg__body">' + body + '</article>' +
      '<section class="sec sec--more" id="sec-more">' + sheetLinks(p) + toolLinks(p) + practiceLinks(p) + '</section>' +
      '<p class="pg__src">' + esc(tf('pg.book', { n: p.n })) + '</p>' +
      '</div></div>' +
      pageNav(p, '#/pages/') + '</div>';
  }
  /* Section list (1.3.0, shared pattern of the study apps): a list beside the text on wide landscape screens,
     a "Jump to a section" drop-down everywhere else; Aa > Section list chooses between them. */
  function jumpNav(href, secs, label, cls) {
    return '<nav class="jumpnav' + (cls ? ' ' + cls : '') + '" aria-label="' + esc(label) + '"><ol>' + secs.map(function (x, i) {
      return '<li><a href="' + href + '" data-jump="sec-' + x.id + '" data-sec="' + x.id + '"><span class="jumpnav__n">' + (i + 1) + '</span><span class="jumpnav__t">' + esc(x.h) + '</span></a></li>';
    }).join('') + '</ol></nav>';
  }
  function jumpBar(href, secs) {
    return '<div class="jump no-print"><details><summary><span class="jump__l">' + esc(t('sn.jump')) + '</span><span class="jump__cur" data-jump-cur></span></summary>' + jumpNav(href, secs, t('sn.jump')) + '</details></div>';
  }
  var spy = null;
  function stopSpy() { if (spy) { spy.disconnect(); spy = null; } }
  function startSpy() {
    stopSpy();
    var jb = main.querySelector('.jump'), links = main.querySelectorAll('.jumpnav a[data-sec]'), secs = main.querySelectorAll('.readgrid .sec'), cur = main.querySelector('[data-jump-cur]');
    if (!links.length || !secs.length) return;
    function mark(id) {
      var idx = 0, i;
      for (i = 0; i < links.length; i++) {
        var on = links[i].getAttribute('data-sec') === id;
        links[i].classList.toggle('is-current', on);
        if (on) { links[i].setAttribute('aria-current', 'true'); idx = i % secs.length; } else links[i].removeAttribute('aria-current');
      }
      if (cur) cur.textContent = tf('sn.of', { n: idx + 1, total: secs.length });
    }
    if ('IntersectionObserver' in window) {
      var off = headerH() + (jb && jb.offsetHeight ? jb.offsetHeight : 0) + 12;
      spy = new IntersectionObserver(function (entries) { entries.forEach(function (e) { if (e.isIntersecting) mark(e.target.id.replace(/^sec-/, '')); }); }, { rootMargin: '-' + off + 'px 0px -60% 0px' });
      for (var i = 0; i < secs.length; i++) spy.observe(secs[i]);
    }
    mark(secs[0].id.replace(/^sec-/, ''));
  }
  AFTER.pages = function (n) { if (n != null) startSpy(); };
  main.addEventListener('click', function (e) {
    var j = e.target.closest ? e.target.closest('[data-jump]') : null;
    if (!j) return;
    e.preventDefault();
    var d = j.closest('details'), target = document.getElementById(j.getAttribute('data-jump'));
    if (d) d.open = false;
    if (!target) return;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true });
  });

  /* Tap-to-define pop-up: one small panel, reused. */
  var glPop = null, glFrom = null;
  function glClose(refocus) {
    if (!glPop || glPop.hidden) return;
    glPop.hidden = true;
    if (refocus && glFrom && document.contains(glFrom)) glFrom.focus({ preventScroll: true });
    glFrom = null;
  }
  function glOpen(id, from) {
    var g = glById(id);
    if (!g) return;
    if (!glPop) {
      glPop = document.createElement('div');
      glPop.className = 'glpop no-print'; glPop.id = 'glpop'; glPop.hidden = true; glPop.tabIndex = -1;
      glPop.setAttribute('role', 'dialog');
      document.body.appendChild(glPop);
      glPop.addEventListener('click', function (e) { if (e.target.closest('[data-gl-close]')) glClose(true); else if (e.target.closest('a')) glClose(false); });
    }
    var home = pageByN(g.pages[0]);
    glPop.setAttribute('aria-label', one(g.t));
    glPop.innerHTML = '<div class="glpop__head"><p class="glpop__k">' + esc(t('gl.term')) + '</p><button type="button" class="glpop__x" data-gl-close aria-label="' + esc(t('gl.close')) + '">' + icon('close') + '</button></div>' +
      '<h2 class="glpop__t' + (g.m ? ' glpop__t--' + g.m : '') + '">' + bi(g.t) + '</h2><p class="glpop__d">' + bi(g.d) + '</p>' +
      '<p class="glpop__links">' + (home ? '<a class="btn" href="#/pages/' + home.n + '">' + icon('book', 'btn__ico') + esc(tf('pr.openPage', { n: home.n })) + '</a> ' : '') +
      '<a class="btn" href="#/glossary/' + g.id + '">' + icon('glossary', 'btn__ico') + esc(t('gl.open')) + '</a></p>';
    glFrom = from; glPop.hidden = false; glPop.focus({ preventScroll: true });
  }
  main.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.gl[data-gl]') : null;
    if (!b) return;
    e.stopPropagation();
    if (glPop && !glPop.hidden && glFrom === b) glClose(true); else glOpen(b.getAttribute('data-gl'), b);
  });
  document.addEventListener('click', function (e) { if (glPop && !glPop.hidden && !glPop.contains(e.target)) glClose(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && glPop && !glPop.hidden) glClose(true); });

  /* ----- Glossary (1.3.0): every term in both languages, searchable, filtered by flip chart section ----- */
  var glSec = '', glQ = '';
  function glSorted() {
    var L = clang() === 'tl' ? 1 : 0;
    return GLOSS.slice().sort(function (a, b) { return a.t[L].localeCompare(b.t[L], L ? 'fil' : 'en', { sensitivity: 'base' }); });
  }
  VIEWS.glossary = function (id) {
    var target = id == null ? null : glById(id);
    if (id != null && !target) return missingView();
    if (target) { glQ = ''; if (glSec && target.sec !== glSec) glSec = ''; }
    var list = glSorted().filter(function (g) { return !glSec || g.sec === glSec; });
    return '<div class="wrap page gls"><header class="page__head"><h1>' + esc(t('nav.glossary')) + '</h1><p>' + esc(tf('gl.intro', { n: GLOSS.length })) + '</p></header>' +
      '<div class="pg__bar no-print">' + langSeg() + '<a class="btn" href="#/practice/cards">' + icon('cards', 'btn__ico') + esc(t('pr.cards')) + '</a></div>' +
      '<div class="gls__find no-print"><label class="sr-only" for="gl-q">' + esc(t('gl.find')) + '</label><input type="search" id="gl-q" autocomplete="off" placeholder="' + esc(t('gl.find')) + '" value="' + esc(glQ) + '"></div>' +
      '<div class="filters no-print" role="group" aria-label="' + esc(t('gl.bySec')) + '"><button type="button" class="filter" data-glsec="" aria-pressed="' + (!glSec) + '">' + esc(t('search.all')) + '</button>' +
        SECTIONS.map(function (x) { return '<button type="button" class="filter" data-glsec="' + esc(x.id) + '" aria-pressed="' + (glSec === x.id) + '">' + esc(one(x.h)) + '</button>'; }).join('') + '</div>' +
      '<p class="gls__n" id="gl-n" role="status" aria-live="polite"></p>' +
      '<div class="its gls__list">' + list.map(function (g) {
        return '<details class="it' + (g.m ? ' it--' + g.m : '') + '" id="gl-' + g.id + '" data-text="' + esc((g.t[0] + ' ' + g.t[1] + ' ' + g.d[0] + ' ' + g.d[1]).toLowerCase()) + '"' + (target && target.id === g.id ? ' open' : '') + '>' +
          '<summary>' + tag(g.m) + '<span class="it__h">' + bi(g.t) + '</span></summary><p class="it__d">' + bi(g.d) + '</p>' +
          '<p class="gls__pages">' + g.pages.map(function (n) { var pg = pageByN(n); return pg ? '<a class="chip chip--link" href="#/pages/' + n + '">' + esc(tf('ws.page1', { n: n })) + ': ' + esc(one(pg.title)) + '</a>' : ''; }).join(' ') + '</p></details>';
      }).join('') + '</div>' +
      '<p class="gls__none" id="gl-none" hidden>' + esc(t('gl.none')) + '</p>' +
      '<p class="pg__src">' + esc(t('gl.src')) + '</p></div>';
  };
  function glFilter() {
    var q = glQ.trim().toLowerCase(), rows = main.querySelectorAll('.gls__list > details'), n = 0, i;
    for (i = 0; i < rows.length; i++) { var hide = !!q && rows[i].getAttribute('data-text').indexOf(q) < 0; rows[i].hidden = hide; if (!hide) n++; }
    var c = document.getElementById('gl-n'), none = document.getElementById('gl-none');
    if (c) c.textContent = tf('gl.count', { n: n });
    if (none) none.hidden = n > 0;
  }
  AFTER.glossary = function (id) {
    glFilter();
    var row = id == null ? null : document.getElementById('gl-' + id);
    if (row) window.requestAnimationFrame(function () { row.scrollIntoView({ block: 'center' }); });
  };
  main.addEventListener('input', function (e) { if (e.target && e.target.id === 'gl-q') { glQ = e.target.value; glFilter(); } });
  main.addEventListener('click', function (e) {
    var f = e.target.closest ? e.target.closest('[data-glsec]') : null;
    if (!f) return;
    glSec = f.getAttribute('data-glsec');
    if (location.hash !== '#/glossary') location.hash = '#/glossary'; else route({ keepScroll: true });
  });
  TITLES.pages = '';

  /* ----- Present mode: the patient view alone, large, Tagalog first when both languages are on ----- */
  VIEWS.present = function (n, sub) {
    var p = pageByN(n == null ? store.get('last', 1) : n);
    if (!p || (sub != null && (sub !== 'example' || !p.ex))) return missingView();
    markSeen(p.n); store.set('last', p.n);
    var ex = sub === 'example';
    return '<div class="present"><div class="present__bar no-print">' +
        '<a class="btn" href="#/pages/' + p.n + '">' + icon('close', 'btn__ico') + esc(t('pg.exit')) + '</a>' + langSeg() +
        '<button type="button" class="btn" data-act="toggle-all">' + esc(t('pg.showAll')) + '</button>' +
        (p.ex ? '<a class="btn" href="#/present/' + p.n + (ex ? '' : '/example') + '">' + icon(ex ? 'back' : 'book', 'btn__ico') + esc(t(ex ? 'pg.exBack' : 'pg.exOpen')) + '</a>' : '') +
        toolsFor(p.n).map(function (id) { return '<a class="btn" href="#/tools/' + id + (id === 'breathe' || id === 'timer' ? '/full/' + p.n : '') + '">' + icon(TOOLS[id].icon, 'btn__ico') + esc(one(TOOLS[id].title)) + '</a>'; }).join('') +
      '</div>' +
      '<article class="present__body pg__body">' + (ex ? exampleCards(p) :
        '<h1>' + bi(p.title, true) + '</h1><p class="pg__lead">' + bi(p.lead, true) + '</p>' +
        p.blocks.map(function (b) { return renderBlock(b, false, true); }).join('')) + '</article>' +
      pageNav(p, '#/present/', ex ? '/example' : '') + '</div>';
  };
  /* A worked example for the patient (1.5.0): each line is a card that opens on a tap. Lines written for the therapist stay out. */
  function patientRows(p) { return p.ex.rows.filter(function (r) { return !/^Note for the therapist/.test(r[0][0]); }); }
  function exampleCards(p) {
    return '<p class="pg__eyebrow">' + bi(p.title, true) + '</p><h1 class="present__ex">' + bi(p.ex.h, true) + '</h1><p class="pg__hint no-print">' + esc(t('pg.exHint')) + '</p>' +
      renderBlock({ t: 'items', items: patientRows(p).map(function (r) { return { h: r[0], d: r[1] }; }) }, false, true);
  }
  AFTER.present = function () { if (main.querySelector('.present')) wakeOn(); };   // the screen stays awake while a page is shown to a patient

  /* ----- Take-home page (1.5.0): #/pages/<n>/takehome, one printed page per flip chart page, in one language.
     Built from the page's patient side plus one small practice from data/takehome.js. Store key hlang (en | tl). ----- */
  function hlang() { var v = store.get('hlang', ''); return v === 'en' || v === 'tl' ? v : (clang() === 'en' ? 'en' : 'tl'); }
  function takehomeView(n) {
    var p = pageByN(n), tryIt = p && (window.CBT_TAKEHOME || {})[p.n];
    if (!p || !tryIt) return missingView();
    var L = hlang() === 'tl' ? 1 : 0, lang = L ? 'fil' : 'en', dict = (window.STRINGS || {})[L ? 'tl' : 'en'] || {};
    function x(pair) { return esc(pair[L]); }
    function s(k) { return esc(dict[k] || t(k)); }
    function row(it) { return '<li' + (it.m ? ' class="th--' + it.m + '"' : '') + '><b>' + x(it.h) + '</b>' + (it.d ? '<span>' + x(it.d) + '</span>' : '') + '</li>'; }
    var body = p.blocks.map(function (b) {
      var h = b.h ? '<h2>' + x(b.h) + '</h2>' : '';
      if (b.t === 'items') return h + '<ul class="th__list">' + b.items.map(row).join('') + '</ul>';
      if (b.t === 'flow') return h + '<ol class="th__list">' + b.steps.map(function (y) { return row({ h: [y.h[0].replace(/^\d+\.\s*/, ''), y.h[1].replace(/^\d+\.\s*/, '')], d: y.d }); }).join('') + '</ol>' + (b.loop ? '<p class="th__say">' + s('pg.loop') + '</p>' : '');
      if (b.t === 'groups') return h + '<ul class="th__list">' + b.groups.map(function (y) { return '<li' + (y.m ? ' class="th--' + y.m + '"' : '') + '>' + (y.h ? '<b>' + x(y.h) + '</b>' : '') + '<span>' + y.items.map(x).join(' · ') + '</span></li>'; }).join('') + '</ul>';
      if (b.t === 'say') return '<p class="th__say">' + x(b.x) + '</p>';
      if (b.t === 'tri') return '<p class="th__say">' + b.nodes.map(function (y) { return x(y.h); }).join(' ↔ ') + ' ↔ ' + x(b.nodes[0].h) + '</p>';
      return '';
    }).join('');
    return '<div class="wrap page th">' + crumb('#/pages/' + p.n, tf('ws.page1', { n: p.n }) + ': ' + one(p.title)) +
      '<div class="pg__bar no-print"><fieldset class="setting setting--inline"><legend class="sr-only">' + esc(t('th.lang')) + '</legend><div class="seg seg--sm">' +
        [['en', 'English'], ['tl', 'Tagalog']].map(function (o) { return '<label><input type="radio" name="hlang" value="' + o[0] + '"' + (hlang() === o[0] ? ' checked' : '') + '><span>' + o[1] + '</span></label>'; }).join('') + '</div></fieldset>' +
        pdfBtn(true) + '</div>' + pdfBox('th', p.n) +
      '<p class="ws__note no-print">' + esc(t('th.hint')) + '</p>' +
      '<article class="th__sheet" lang="' + lang + '"><p class="th__k">' + s('th.title') + '</p><h1>' + x(p.title) + '</h1><p class="th__lead">' + x(p.lead) + '</p>' + body +
        '<section class="th__try"><h2>' + s('th.try') + '</h2><p>' + x(tryIt) + '</p></section>' +
        '<p class="th__line"><span>' + s('th.notes') + '</span></p><p class="th__line"></p>' +
        '<p class="th__two"><span class="th__line"><span>' + s('th.next') + '</span></span><span class="th__line"><span>' + s('th.clinic') + '</span></span></p>' +
        '<p class="th__safe">' + s('th.safe') + '</p><p class="th__foot">' + esc(APP_NAME) + ' · ' + esc(dict['pg.of'] ? dict['pg.of'].replace('{n}', p.n).replace('{total}', PAGES.length) : '') + '</p></article>' +
      '</div>';
  }
  TITLES.present = '';

  /* ----- PDFs (1.8.0): a small panel under the buttons of a worksheet, take-home page, sleep diary or session plan.
     js/pdf.js writes the file, js/pdf-pages.js says what is on it; both load when first needed (and are in the offline copy). ----- */
  var PDFUI = {}, pdfLoading = null;   // PDFUI: the open panel's choices, for one address only
  function loadPdf() {
    if (pdfLoading) return pdfLoading;
    pdfLoading = ['js/pdf-fonts.js', 'js/pdf.js', 'js/pdf-pages.js'].reduce(function (p, src) {
      return p.then(function () {
        return new Promise(function (ok, no) {
          var x = document.createElement('script'); x.src = src; x.onload = ok; x.onerror = function () { x.remove(); no(new Error('load ' + src)); };
          document.head.appendChild(x);
        });
      });
    }, Promise.resolve()).then(function () { return window.SP_PDF; });
    pdfLoading.catch(function () { pdfLoading = null; });
    return pdfLoading;
  }
  function pdfBtn(solid) {
    var open = PDFUI.key === location.hash;
    return '<button type="button" class="btn' + (solid ? ' btn--solid' : '') + '" data-act="pdf-open" aria-controls="pdfbox" aria-expanded="' + open + '">' + icon('print', 'btn__ico') + esc(t('pdf.make')) + '</button>';
  }
  function pdfHasData(kind, arg) { return kind === 'ws' ? wsFilled(sheetById(arg)) > 0 : kind === 'sleep' ? sleepRows().length > 0 : false; }
  function pdfBox(kind, arg) {
    var mine = PDFUI.key === location.hash, L = mine && PDFUI.lang || (kind === 'th' ? hlang() : clang()), paper = store.get('pdfPaper', 'a4') === 'letter' ? 'letter' : 'a4';
    function row(key, name, opts, cur) {
      return '<fieldset class="setting setting--inline pdfbox__row"><legend>' + esc(t(key)) + '</legend><div class="seg seg--sm">' + opts.map(function (o) {
        return '<label><input type="radio" name="' + name + '" value="' + o[0] + '"' + (o[0] === cur ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
      }).join('') + '</div></fieldset>';
    }
    return '<section class="pdfbox no-print" id="pdfbox" aria-label="' + esc(t('pdf.make')) + '"' + (mine ? '' : ' hidden') + '>' +
      row('pdf.lang', 'pdflang', [['en', 'English'], ['tl', 'Tagalog'], ['both', t('pg.both')]], L) +
      row('pdf.paper', 'pdfpaper', [['a4', 'A4'], ['letter', 'Letter']], paper) +
      (kind === 'ws' || kind === 'sleep' ? row('pdf.what', 'pdfblank', [['0', t('pdf.filled')], ['1', t('pdf.blank')]], (mine && PDFUI.blank != null ? PDFUI.blank : !pdfHasData(kind, arg)) ? '1' : '0') : '') +
      '<div class="pdfbox__go"><button type="button" class="btn btn--solid" data-act="pdf-make" data-kind="' + kind + '" data-arg="' + esc(arg) + '">' + esc(t('pdf.save')) + '</button><p class="pdfbox__msg" role="status" aria-live="polite"></p></div></section>';
  }
  function pdfMake(btn) {
    var bx = document.getElementById('pdfbox'), msg = bx.querySelector('.pdfbox__msg');
    function val(n) { var x = bx.querySelector('input[name="' + n + '"]:checked'); return x ? x.value : ''; }
    function say(key, vars, bad) { msg.textContent = tf(key, vars); msg.classList.toggle('is-warn', !!bad); }
    var o = { lang: val('pdflang') || 'en', paper: val('pdfpaper') || 'a4', blank: val('pdfblank') === '1' };
    btn.disabled = true; say('pdf.working');
    loadPdf().then(function (P) {
      var sheet = window.CSG._app.pdfSheet(btn.getAttribute('data-kind'), btn.getAttribute('data-arg'), o);
      return P.generate(sheet.spec).then(function (r) {
        function told(how) {
          if (typeof how === 'function') {   // the share sheet needs its own tap
            msg.textContent = '';
            var again = document.createElement('button'); again.type = 'button'; again.className = 'btn btn--solid'; again.textContent = t('pdf.tap');
            again.addEventListener('click', function () { how().then(told); }); msg.appendChild(again);
          } else say(how === 'saved' ? 'pdf.done' : 'pdf.ready', { n: r.pages });
        }
        return P.deliver(r.blob, 'CBT-Guide-' + sheet.name + (o.blank && !/^session/.test(sheet.name) ? '-blank' : '') + (o.lang === 'tl' ? '-Tagalog' : o.lang === 'both' ? '-English-Tagalog' : '') + '.pdf').then(told);
      });
    }).catch(function (e) { if (window.console) console.error(e); say('pdf.err', null, true); })
      .then(function () { btn.disabled = false; });
  }

  /* ----- Worksheets ----- */
  function wsData(id) { var d = store.get('ws:' + id, {}); return d && typeof d === 'object' ? d : {}; }
  function wsInput(w, name, kind, c, d, labelText) {
    var v = d[name] == null ? '' : d[name], a = ' data-ws="' + esc(w.id) + '" name="' + esc(name) + '" aria-label="' + esc(labelText) + '"';
    if (kind === 'area') return '<textarea rows="3"' + a + '>' + esc(v) + '</textarea>';
    if (kind === 'num') return '<input type="number" inputmode="numeric" min="' + (c.min || 0) + '" max="' + (c.max || 10) + '"' + a + ' value="' + esc(v) + '">';
    if (kind === 'sel') return '<select' + a + '><option value=""></option>' + c.opts.map(function (o, i) { return '<option value="' + i + '"' + (String(v) === String(i) ? ' selected' : '') + '>' + esc(one(o)) + '</option>'; }).join('') + '</select>';
    return '<input type="text" autocomplete="off"' + a + ' value="' + esc(v) + '">';
  }
  function wsField(w, f, d) {
    var lab = '<h2 class="wsf__l">' + tag(f.m) + bi(f.label) + '</h2>', i, html = '';
    if (f.type === 'text' || f.type === 'area') return '<div class="wsf">' + lab + wsInput(w, f.id, f.type, f, d, one(f.label)) + '</div>';
    if (f.type === 'list') {
      for (i = 0; i < f.n; i++) html += '<li>' + wsInput(w, f.id + '.' + i, 'text', f, d, one(f.label) + ' ' + (i + 1)) + '</li>';
      return '<div class="wsf">' + lab + '<ol class="wsf__list">' + html + '</ol></div>';
    }
    if (f.type === 'pick') {
      return '<div class="wsf">' + lab + '<div class="picks">' + f.opts.map(function (o, k) {
        var name = f.id + '.' + k;
        return '<label class="pick"><input type="checkbox" data-ws="' + esc(w.id) + '" name="' + esc(name) + '"' + (d[name] ? ' checked' : '') + '><span>' + bi(o) + '</span></label>';
      }).join('') + '</div></div>';
    }
    if (f.type === 'table') {
      var rows = f.fixed ? f.fixed.length : f.rows;
      for (i = 0; i < rows; i++) {
        html += '<tr>' + (f.fixed ? '<th scope="row">' + bi(f.fixed[i]) + '</th>' : '') + f.cols.map(function (c) {
          return '<td' + (c.wide ? ' class="wide"' : '') + ' data-label="' + esc(one(c.label)) + '">' + wsInput(w, f.id + '.' + i + '.' + c.id, c.type, c, d, one(c.label) + ' ' + (i + 1)) + '</td>';
        }).join('') + '</tr>';
      }
      return '<div class="wsf">' + lab + '<div class="table-wrap"><table class="wst"><thead><tr>' + (f.fixed ? '<th></th>' : '') +
        f.cols.map(function (c) { return '<th' + (c.wide ? ' class="wide"' : '') + '>' + bi(c.label) + '</th>'; }).join('') + '</tr></thead><tbody>' + html + '</tbody></table></div>' +
        (f.sortBy ? '<p class="no-print"><button type="button" class="btn" data-act="ws-sort" data-ws-id="' + esc(w.id) + '" data-field="' + esc(f.id) + '">' + esc(t('ws.sort')) + '</button></p>' : '') + '</div>';
    }
    return '';
  }
  function wsFilled(w) { var d = wsData(w.id); return Object.keys(d).filter(function (k) { return d[k] !== '' && d[k] !== false && d[k] != null; }).length; }
  VIEWS.worksheets = function (id) {
    if (id == null) {
      return '<div class="wrap page"><header class="page__head"><h1>' + esc(t('nav.worksheets')) + '</h1><p>' + esc(t('ws.intro')) + '</p></header>' +
        '<div class="pg__bar no-print">' + langSeg() + '</div>' +
        '<div class="callout"><p class="callout__title">' + esc(t('ws.privacyTitle')) + '</p>' + esc(t('ws.privacy')) + '</div>' +
        '<ol class="plist plist--ws">' + SHEETS.map(function (w) {
          var n = wsFilled(w);
          return '<li><a class="prow" href="#/worksheets/' + esc(w.id) + '"><span class="prow__n">' + icon('edit', 'prow__ico') + '</span><span class="prow__t">' + bi(w.title) + '</span>' +
            '<span class="chip">' + esc(tf(w.pages.length > 1 ? 'ws.pagesN' : 'ws.page1', { n: w.pages.join(', ') })) + '</span>' + (n ? '<span class="chip chip--on">' + esc(t('ws.started')) + '</span>' : '') + '</a></li>';
        }).join('') + '</ol></div>';
    }
    var w = sheetById(id);
    if (!w) return missingView();
    var d = wsData(w.id);
    return '<div class="wrap page ws">' + crumb('#/worksheets', t('nav.worksheets')) +
      '<header class="page__head"><h1>' + bi(w.title) + '</h1><p>' + bi(w.intro) + '</p></header>' +
      '<div class="pg__bar no-print">' + langSeg() +
        pdfBtn(true) +
        '<button type="button" class="btn" data-act="ws-clear" data-ws-id="' + esc(w.id) + '">' + esc(t('ws.clear')) + '</button>' +
        '<a class="btn" href="#/pages/' + w.pages[0] + '">' + esc(tf('ws.toPage', { n: w.pages[0] })) + '</a>' +
      '</div>' + pdfBox('ws', w.id) +
      '<p class="ws__note no-print">' + esc(t('ws.privacy')) + '</p>' +
      '<form class="ws__form" autocomplete="off" onsubmit="return false">' + w.fields.map(function (f) { return wsField(w, f, d); }).join('') + '</form>' +
      '<p class="ws__status no-print" id="ws-status" role="status" aria-live="polite"></p>' +
      '<p class="print-only ws__foot">' + esc(APP_NAME) + ' · ' + esc(one(w.title)) + '</p></div>';
  };
  TITLES.worksheets = '';

  /* ----- How to use ----- */
  VIEWS.guide = function () {
    /* 1.4.0: the guide is cut into sections and gets the same section list as a page in Therapist view. */
    function list(k, n) { var out = '<ul class="prose guide__ul">'; for (var i = 1; i <= n; i++) out += '<li>' + rich(t('guide.' + k + '.' + i)) + '</li>'; return out + '</ul>'; }
    var secs = [['session', 7], ['tools', 5], ['study', 6], ['practice', 6], ['tl', 3]].map(function (x) {
      return { id: x[0], h: t('guide.' + x[0] + '.h'), html: '<h2>' + esc(t('guide.' + x[0] + '.h')) + '</h2>' + list(x[0], x[1]) };
    }).concat([
      { id: 'safe', h: t('guide.safe.h'), html: '<div class="callout callout--caution"><p class="callout__title">' + esc(t('guide.safe.h')) + '</p>' + esc(t('guide.safe.1')) + '</div>' },
      { id: 'src', h: t('guide.src.h'), html: '<div class="callout"><p class="callout__title">' + esc(t('guide.src.h')) + '</p>' + esc(t('guide.src.1')) + '</div>' }
    ]);
    return '<div class="wrap page guide"><header class="page__head"><h1>' + esc(t('nav.guide')) + '</h1><p>' + esc(t('guide.intro')) + '</p></header>' +
      jumpBar('#/guide', secs) +
      '<div class="readgrid">' + jumpNav('#/guide', secs, t('sn.list'), 'jumpnav--side no-print') + '<div class="readcol">' +
      secs.map(function (x) { return '<section class="sec" id="sec-' + x.id + '">' + x.html + '</section>'; }).join('') +
      '</div></div></div>';
  };
  AFTER.guide = function () { startSpy(); };

  window.RESUME = function () {
    var p = pageByN(store.get('last', 0));
    return p ? { href: '#/pages/' + p.n, title: one(p.title), meta: tf('pg.of', { n: p.n, total: PAGES.length }) } : null;
  };

  /* Search: every page (both languages) and every worksheet. */
  (function buildIndex() {
    function flat(x, out) {
      if (!x) return out;
      if (typeof x === 'string') { out.push(x); return out; }
      if (Array.isArray(x)) { x.forEach(function (y) { flat(y, out); }); return out; }
      if (typeof x === 'object') Object.keys(x).forEach(function (k) { if (k !== 't' && k !== 'm' && k !== 'n' && k !== 'sec' && k !== 'ws' && k !== 'ok') flat(x[k], out); });
      return out;
    }
    PAGES.forEach(function (p) {
      SEARCH_INDEX.push({ title: p.n + '. ' + p.title[0] + ' · ' + p.title[1], text: flat([p.lead, p.blocks, p.notes, p.ex, p.script, (window.CBT_TAKEHOME || {})[p.n]], []).join(' '), href: '#/pages/' + p.n, kind: 'Page' });
    });
    SHEETS.forEach(function (w) {
      SEARCH_INDEX.push({ title: w.title[0] + ' · ' + w.title[1], text: flat([w.intro, w.fields], []).join(' '), href: '#/worksheets/' + w.id, kind: 'Worksheet' });
    });
    CASES.forEach(function (c) {
      SEARCH_INDEX.push({ title: c.title[0] + ' · ' + c.title[1], text: flat([c.intro, c.scene, c.cards, c.steps, c.items], []).join(' '), href: '#/practice/cases/' + c.id, kind: 'Practice' });
    });
    TOOL_IDS.forEach(function (id) {
      var T = TOOLS[id];
      SEARCH_INDEX.push({ title: T.title[0] + ' · ' + T.title[1], text: flat([T.intro, T.how, T.cycle, T.f, T.pick, T.hw], []).join(' ') + ' tool gamit breathing paghinga timer meditation sleep diary tulog planner plano session', href: '#/tools/' + id, kind: 'Tool' });
    });
    GLOSS.forEach(function (g) {
      SEARCH_INDEX.push({ title: g.t[0] + (g.t[1] !== g.t[0] ? ' · ' + g.t[1] : ''), text: g.d[0] + ' ' + g.d[1], href: '#/glossary/' + g.id, kind: 'Glossary' });
    });
    SEARCH_INDEX.push({ title: 'Flashcards · Mga flashcard', text: 'flashcards cards terms spaced review glossary talahuluganan salita kahulugan', href: '#/practice/cards', kind: 'Practice' });
    SEARCH_INDEX.push({ title: 'Teach-back', text: 'teach-back explain aloud talking points rate yourself ipaliwanag', href: '#/practice/teach', kind: 'Practice' });
    SEARCH_INDEX.push({ title: 'Review quiz', text: 'quiz questions spaced review tanong', href: '#/practice/quiz', kind: 'Practice' });
    SEARCH_INDEX.push({ title: 'Think, Act, Be sorter · Uriin: Isip, Kilos, Malay', text: 'sorter sort tools think act be uriin isip kilos malay', href: '#/practice/sort', kind: 'Practice' });
    SEARCH_INDEX.push({ title: 'Compare conditions · Ihambing ang mga kondisyon', text: 'compare comparison conditions stress depression worry procrastination social anxiety panic PTSD OCD anger insomnia ihambing', href: '#/practice/compare', kind: 'Practice' });
  })();

  /* Events for these screens (delegated on <main>, so they survive re-rendering). */
  var wsTimer = null;
  function wsSave(el) {
    var id = el.getAttribute('data-ws'), d = wsData(id);
    d[el.name] = el.type === 'checkbox' ? el.checked : el.value;
    if (d[el.name] === '' || d[el.name] === false) delete d[el.name];
    if (Object.keys(d).length) store.set('ws:' + id, d); else store.del('ws:' + id);
    var st = document.getElementById('ws-status');
    if (st) { st.textContent = t('ws.saved'); clearTimeout(wsTimer); wsTimer = setTimeout(function () { st.textContent = ''; }, 1800); }
  }
  main.addEventListener('input', function (e) { if (e.target && e.target.getAttribute && e.target.getAttribute('data-ws')) wsSave(e.target); });
  main.addEventListener('change', function (e) {
    var n = e.target && e.target.name, v = e.target && e.target.value;
    if (n === 'clang') { store.set('clang', v); route({ keepScroll: true }); var a = main.querySelector('input[name="clang"]:checked'); if (a) a.focus(); }
    else if (n === 'fcdir') { if (v === 'd') store.set('fcDir', 'd'); else store.del('fcDir'); route({ keepScroll: true }); var c = main.querySelector('input[name="fcdir"]:checked'); if (c) c.focus(); }
    else if (n === 'hlang') { store.set('hlang', v); route({ keepScroll: true }); var hb = main.querySelector('input[name="hlang"]:checked'); if (hb) hb.focus(); }
    else if (n === 'pdflang') PDFUI.lang = v;
    else if (n === 'pdfpaper') store.set('pdfPaper', v);
    else if (n === 'pdfblank') PDFUI.blank = v === '1';
    else if (n === 'pview') { store.set('pview', v); route({ keepScroll: true }); var b = main.querySelector('input[name="pview"]:checked'); if (b) b.focus(); }
    else if (e.target && e.target.getAttribute && e.target.getAttribute('data-ws')) wsSave(e.target);
  });
  main.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!b) return;
    var act = b.getAttribute('data-act'), id = b.getAttribute('data-ws-id');
    if (act === 'toggle-all') {
      var ds = main.querySelectorAll('.pg__body details'), anyClosed = false, i;
      for (i = 0; i < ds.length; i++) if (!ds[i].open) anyClosed = true;
      for (i = 0; i < ds.length; i++) ds[i].open = anyClosed;
      var bs = main.querySelectorAll('[data-act="toggle-all"]');
      for (i = 0; i < bs.length; i++) bs[i].textContent = t(anyClosed ? 'pg.hideAll' : 'pg.showAll');
    } else if (act === 'pdf-open') {
      var bx = document.getElementById('pdfbox'), show = bx && bx.hidden;
      if (!bx) return;
      PDFUI = show ? { key: location.hash } : {}; bx.hidden = !show; b.setAttribute('aria-expanded', show ? 'true' : 'false');
      if (show) { loadPdf().catch(function () {}); var f1 = bx.querySelector('input:checked'); if (f1) f1.focus(); }
    } else if (act === 'pdf-make') {
      pdfMake(b);
    } else if (act === 'ws-clear') {
      if (window.confirm(t('ws.clearConfirm'))) { store.del('ws:' + id); route({ keepScroll: true }); }
    } else if (act === 'ws-sort') {
      var w = sheetById(id), f = null;
      if (w) w.fields.forEach(function (x) { if (x.id === b.getAttribute('data-field')) f = x; });
      if (!f) return;
      var d = wsData(id), rows = [], r;
      for (r = 0; r < f.rows; r++) {
        var row = {}, used = false;
        f.cols.forEach(function (c) { var k = f.id + '.' + r + '.' + c.id; if (d[k] != null && d[k] !== '') { row[c.id] = d[k]; used = true; } delete d[k]; });
        if (used) rows.push(row);
      }
      rows.sort(function (x, y) { return (parseFloat(x[f.sortBy]) || 0) - (parseFloat(y[f.sortBy]) || 0); });
      rows.forEach(function (row, i2) { Object.keys(row).forEach(function (c) { d[f.id + '.' + i2 + '.' + c] = row[c]; }); });
      store.set('ws:' + id, d); route({ keepScroll: true });
    }
  });

  /* ===== Practice (1.1.0): teach-back, review quiz with spaced repetition (SM-2, as in the other study apps),
     practice cases, Think/Act/Be sorter and the comparison across conditions.
     Routes: #/practice, #/practice/teach[/n], #/practice/quiz[/n|review], #/practice/cases[/id], #/practice/sort[/n|all], #/practice/compare.
     Store keys: srs (question id -> card), tb (page -> {r, d, x}), pr (set id -> {b, n, d}). ===== */
  var MODES = ['think', 'act', 'be'];
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  function mapOf(key) { var v = store.get(key, {}); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function srsNext(s, g) {
    s = s || { i: 0, e: 2.5, r: 0, l: 0 };
    var e = s.e, i, r = s.r, l = s.l || 0;
    if (g === 1) { e = Math.max(1.3, e - 0.2); i = 0; r = 0; l++; }
    else if (g === 2) { e = Math.max(1.3, e - 0.15); i = r === 0 ? 1 : Math.max(s.i + 1, Math.round(s.i * 1.2)); r++; }
    else if (g === 3) { i = r === 0 ? 2 : r === 1 ? 5 : Math.max(s.i + 1, Math.round(s.i * e)); r++; }
    else { e = e + 0.15; i = r === 0 ? 4 : Math.max(s.i + 2, Math.round(s.i * e * 1.3)); r++; }
    return { i: i, e: Math.round(e * 100) / 100, r: r, l: l, d: today() + i };
  }
  function quizFor(n) { return QUIZ.filter(function (q) { return q.p === n; }); }
  function quizDue() { var s = mapOf('srs'), d = today(); return QUIZ.filter(function (q) { return s[q.id] && s[q.id].d <= d; }); }
  function quizNew() { var s = mapOf('srs'); return QUIZ.filter(function (q) { return !s[q.id]; }); }
  function quizLearned(n) { var s = mapOf('srs'); return quizFor(n).filter(function (q) { return s[q.id] && s[q.id].r > 0; }).length; }
  function fcDue() { var c = mapOf('fc'), d = today(); return GLOSS.filter(function (g) { return c[g.id] && c[g.id].d <= d; }); }
  function fcNew() { var c = mapOf('fc'); return GLOSS.filter(function (g) { return !c[g.id]; }); }
  function fcKnown(sec) { var c = mapOf('fc'); return GLOSS.filter(function (g) { return g.sec === sec && c[g.id] && c[g.id].r > 0; }).length; }
  function tbRated() { var m = mapOf('tb'); return Object.keys(m).filter(function (k) { return m[k] && m[k].r; }).length; }
  function bestOf(id) { var m = mapOf('pr'); return m[id] || null; }
  function saveBest(id, a, n) { var m = mapOf('pr'), old = m[id]; if (!old || a >= old.b) { m[id] = { b: a, n: n, d: today() }; store.set('pr', m); } }
  function bestChip(id) { var b = bestOf(id); return b ? '<span class="chip chip--on">' + esc(tf('pr.best', { a: b.b, b: b.n })) + '</span>' : ''; }
  function nums(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }

  /* One running exercise at a time, kept in memory and tied to its route. */
  var SESS = null;
  function sess(make) { var key = location.hash; if (!SESS || SESS.key !== key) { SESS = make(); SESS.key = key; } return SESS; }
  function progress(i, n) { return '<div class="meter__bar prog" aria-hidden="true"><span style="width:' + Math.round(100 * i / Math.max(1, n)) + '%"></span></div>'; }
  function resultCard(a, n, backHref, backLabel) {
    return '<div class="card endcard" id="fb" tabindex="-1"><p class="endcard__k">' + esc(t('pr.done')) + '</p><p class="endcard__n">' + esc(tf('pr.score', { a: a, b: n })) + '</p>' +
      '<p class="pg__ws"><button type="button" class="btn btn--solid" data-act="p-restart">' + esc(t('pr.again')) + '</button> <a class="btn" href="' + backHref + '">' + esc(backLabel) + '</a></p></div>';
  }

  /* ----- Practice hub ----- */
  function practiceHub() {
    var tried = CASES.filter(function (c) { return bestOf(c.id); }).length;
    var tiles = [
      ['#/practice/teach', 'users', t('pr.teach'), tf('pr.teachMeta', { n: tbRated(), total: PAGES.length })],
      ['#/practice/quiz', 'check', t('pr.quiz'), tf('pr.quizMeta', { due: quizDue().length, fresh: quizNew().length })],
      ['#/practice/cards', 'cards', t('pr.cards'), tf('pr.quizMeta', { due: fcDue().length, fresh: fcNew().length })],
      ['#/practice/cases', 'list', t('pr.cases'), tf('pr.casesMeta', { done: tried, n: CASES.length })],
      ['#/practice/sort', 'target', t('pr.sort'), t('pr.sortMeta')],
      ['#/practice/compare', 'calendar', t('pr.compare'), t('pr.compareMeta')]
    ];
    return '<div class="wrap page"><header class="page__head"><h1>' + esc(t('nav.practice')) + '</h1><p>' + esc(t('pr.intro')) + '</p></header>' +
      '<div class="hubs">' + tiles.map(function (x) {
        return '<a class="hub" href="' + x[0] + '">' + icon(x[1], 'hub__ico') + '<span class="hub__t">' + esc(x[2]) + '</span><span class="hub__m">' + esc(x[3]) + '</span></a>';
      }).join('') + '</div><p class="pg__src">' + esc(t('pr.invented')) + '</p></div>';
  }
  function pageRows(href, chip) {   // the 27 pages grouped by section, each row with a status chip
    return SECTIONS.map(function (s) {
      var list = PAGES.filter(function (p) { return p.sec === s.id; });
      if (!list.length) return '';
      return '<section class="plist"><h2 class="plist__h plist__h--' + esc(s.id) + '">' + bi(s.h) + '</h2><ol>' + list.map(function (p) {
        return '<li><a class="prow" href="' + href + p.n + '"><span class="prow__n">' + p.n + '</span><span class="prow__t">' + bi(p.title) + '</span>' + chip(p) + '</a></li>';
      }).join('') + '</ol></section>';
    }).join('');
  }

  /* ----- Teach-back ----- */
  var tbOpen = null;   // page number whose talking points are showing
  function teachHome() {
    var m = mapOf('tb');
    return '<div class="wrap page">' + crumb('#/practice', t('nav.practice')) + '<header class="page__head"><h1>' + esc(t('pr.teach')) + '</h1><p>' + esc(t('tb.intro')) + '</p></header>' +
      '<div class="pg__bar no-print">' + langSeg() + '</div>' +
      pageRows('#/practice/teach/', function (p) {
        var r = m[p.n] && m[p.n].r;
        return '<span class="chip' + (r === 3 ? ' chip--on' : '') + (r ? ' chip--keep' : '') + '">' + esc(t(r ? 'tb.r' + r : 'tb.none')) + '</span>';
      }) + '</div>';
  }
  function teachRun(n) {
    var p = pageByN(n);
    if (!p) return missingView();
    var rec = mapOf('tb')[p.n] || {}, open = tbOpen === p.n, next = pageByN(p.n + 1);
    var html = '<div class="wrap page pg tb">' + crumb('#/practice/teach', t('pr.teach')) +
      '<header class="page__head"><p class="pg__eyebrow">' + esc(t('pr.teach')) + ' · ' + esc(tf('pg.of', { n: p.n, total: PAGES.length })) + '</p><h1>' + bi(p.title) + '</h1><p>' + esc(t('tb.how')) + '</p></header>' +
      '<div class="pg__bar no-print">' + langSeg() + '<a class="btn" href="#/pages/' + p.n + '">' + icon('book', 'btn__ico') + esc(tf('pr.openPage', { n: p.n })) + '</a></div>' +
      '<h2 class="blk__h">' + esc(t('tb.patientSide')) + '</h2>' +
      '<article class="pg__body"><p class="pg__lead">' + bi(p.lead) + '</p>' + p.blocks.map(function (b) { return renderBlock(b, open); }).join('') + '</article>' +
      '<div class="wsf tb__mine"><h2 class="wsf__l"><label for="tb-text">' + esc(t('tb.yours')) + '</label></h2><textarea id="tb-text" rows="4" data-tb="' + p.n + '">' + esc(rec.x || '') + '</textarea><p class="ws__note">' + esc(t('tb.note')) + '</p></div>' +
      '<p class="pg__ws"><button type="button" class="btn btn--solid" data-act="tb-reveal" data-n="' + p.n + '" aria-expanded="' + open + '">' + esc(t(open ? 'tb.hide' : 'tb.reveal')) + '</button></p>';
    if (open) {
      html += '<div id="fb" tabindex="-1"><section class="notes"><h2 class="blk__h">' + esc(t('pg.points')) + '</h2><ul>' + p.notes.map(function (x) { return '<li>' + bi(x) + '</li>'; }).join('') + '</ul></section>' +
        '<article class="pg__body">' + exampleHTML(p) + scriptHTML(p) + '</article>' +
        '<fieldset class="setting tb__rate"><legend>' + esc(t('tb.rate')) + '</legend><div class="seg">' + [1, 2, 3].map(function (r) {
          return '<label><input type="radio" name="tbrate" value="' + r + '" data-n="' + p.n + '"' + (rec.r === r ? ' checked' : '') + '><span>' + esc(t('tb.r' + r)) + '</span></label>';
        }).join('') + '</div></fieldset><p class="ws__status" id="tb-status" role="status" aria-live="polite"></p></div>';
    }
    return html + (next ? '<p class="pg__ws"><a class="btn" href="#/practice/teach/' + next.n + '"><span>' + esc(tf('tb.nextPage', { n: next.n })) + '</span>' + icon('chevron', 'btn__ico') + '</a></p>' : '') + '</div>';
  }

  /* ----- Review quiz ----- */
  function mkQuiz(list) {
    return { kind: 'quiz', deck: list.map(function (q) { return { q: q, order: shuffle(nums(q.c.length)) }; }), i: 0, picked: null, right: 0, total: list.length };
  }
  function quizHome() {
    var due = quizDue().length, fresh = quizNew().length;
    return '<div class="wrap page">' + crumb('#/practice', t('nav.practice')) + '<header class="page__head"><h1>' + esc(t('pr.quiz')) + '</h1><p>' + esc(t('qz.intro')) + '</p></header>' +
      '<div class="pg__bar no-print">' + langSeg() + '</div>' +
      '<div class="card qz__start"><p class="qz__meta">' + esc(due || fresh ? tf('pr.quizMeta', { due: due, fresh: fresh }) : t('qz.nothing')) + '</p>' +
        (due || fresh ? '<p><a class="btn btn--solid" href="#/practice/quiz/review">' + esc(t('qz.review')) + '</a></p>' : '') + '</div>' +
      '<h2 class="blk__h">' + esc(t('qz.byPage')) + '</h2>' +
      pageRows('#/practice/quiz/', function (p) {
        var n = quizFor(p.n).length, a = quizLearned(p.n);
        return '<span class="chip chip--keep' + (n && a === n ? ' chip--on' : '') + '">' + esc(tf('qz.learned', { a: a, b: n })) + '</span>';
      }) + '</div>';
  }
  function quizRun(arg) {
    var review = arg === 'review', p = review ? null : pageByN(arg);
    if (!review && !p) return missingView();
    var s = sess(function () {
      if (!review) return mkQuiz(quizFor(p.n));
      var fresh = quizNew().slice(0, 10);
      return mkQuiz(shuffle(quizDue()).concat(fresh).slice(0, 15));
    });
    var head = '<div class="wrap page qz">' + crumb('#/practice/quiz', t('pr.quiz')) +
      '<header class="page__head"><h1>' + (review ? esc(t('qz.review')) : esc(t('pr.quiz')) + ': ' + bi(p.title)) + '</h1></header><div class="pg__bar no-print">' + langSeg() + '</div>';
    if (!s.deck.length) return head + '<div class="empty"><p>' + esc(t(review ? 'qz.nothing' : 'qz.empty')) + '</p><p><a class="btn btn--solid" href="#/practice/quiz">' + esc(t('pr.quiz')) + '</a></p></div></div>';
    if (s.i >= s.deck.length) return head + resultCard(s.right, s.total, '#/practice/quiz', t('pr.quiz')) + '</div>';
    var it = s.deck[s.i], q = it.q, done = s.picked != null, ok = s.picked === 0;
    return head + progress(s.i, s.deck.length) +
      '<div class="card q-card"><p class="q-card__k">' + esc(tf('qz.question', { n: s.i + 1, total: s.deck.length })) + ' · <a href="#/pages/' + q.p + '">' + esc(tf('qz.fromPage', { n: q.p })) + '</a></p>' +
      '<h2 class="q-card__q">' + bi(q.q) + '</h2><ul class="choices">' + it.order.map(function (ci, k) {
        var cls = 'choice' + (done && ci === 0 ? ' is-correct' : '') + (done && ci === s.picked && ci !== 0 ? ' is-wrong' : '');
        return '<li><button type="button" class="' + cls + '" data-act="q-pick" data-i="' + k + '"' + (done ? ' disabled' : '') + '><span class="choice__key">' + 'ABCDE'.charAt(k) + '</span><span>' + bi(q.c[ci]) + '</span></button></li>';
      }).join('') + '</ul>' +
      (done ? '<div class="fb" id="fb" tabindex="-1"><p class="verdict ' + (ok ? 'is-right' : 'is-wrong') + '">' + esc(t(ok ? 'pr.correct' : 'pr.wrong')) + '</p><p class="fb__why">' + bi(q.why) + '</p>' +
        (ok
          ? '<p class="fb__how">' + esc(t('qz.how')) + '</p><div class="rate">' + [2, 3, 4].map(function (g) { return '<button type="button" class="btn' + (g === 3 ? ' btn--solid' : '') + '" data-act="q-rate" data-g="' + g + '">' + esc(t('qz.g' + g)) + '</button>'; }).join('') + '</div>'
          : (it.again ? '' : '<p class="fb__how">' + esc(t('qz.redo')) + '</p>') + '<div class="rate"><button type="button" class="btn btn--solid" data-act="q-rate" data-g="1">' + esc(t('pr.next')) + '</button></div>') +
        '</div>' : '') +
      '</div></div>';
  }

  /* ----- Flashcards (1.3.0): one card per glossary term, with the same spaced review as the quiz (store key "fc") ----- */
  function cardsHome() {
    var due = fcDue().length, fresh = fcNew().length;
    return '<div class="wrap page">' + crumb('#/practice', t('nav.practice')) + '<header class="page__head"><h1>' + esc(t('pr.cards')) + '</h1><p>' + esc(tf('fc.intro', { n: GLOSS.length })) + '</p></header>' +
      '<div class="pg__bar no-print">' + langSeg() + fcDirSeg() + '<a class="btn" href="#/glossary">' + icon('glossary', 'btn__ico') + esc(t('nav.glossary')) + '</a></div>' +
      '<div class="card qz__start"><p class="qz__meta">' + esc(due || fresh ? tf('pr.quizMeta', { due: due, fresh: fresh }) : t('fc.nothing')) + '</p>' +
        (due || fresh ? '<p><a class="btn btn--solid" href="#/practice/cards/review">' + esc(t('fc.review')) + '</a></p>' : '') + '</div>' +
      '<h2 class="blk__h">' + esc(t('fc.bySec')) + '</h2><ol class="plist plist--ws">' + SECTIONS.map(function (x) {
        var n = GLOSS.filter(function (g) { return g.sec === x.id; }).length, a = fcKnown(x.id);
        return n ? '<li><a class="prow" href="#/practice/cards/' + esc(x.id) + '"><span class="prow__n">' + icon('cards', 'prow__ico') + '</span><span class="prow__t">' + bi(x.h) + '</span>' +
          '<span class="chip chip--keep' + (a === n ? ' chip--on' : '') + '">' + esc(tf('fc.known', { a: a, b: n })) + '</span></a></li>' : '';
      }).join('') + '</ol></div>';
  }
  /* Meaning first (1.4.0): the front shows the definition with the term's own words masked, the back shows the term.
     Masked: the term (without its bracket), the bracket text, its tap-to-define phrases and each longer word of these. */
  var FC_STOP = ['less', 'thought', 'thoughts', 'practice', 'with', 'from', 'your', 'into', 'hindi', 'lang', 'isip', 'iniisip', 'ibang', 'pakiramdam', 'ginagawa', 'bago', 'matulog', 'pagsasanay', 'plano', 'gawi', 'katawan', 'ating', 'natin', 'para', 'kung'];
  function fcDir() { return store.get('fcDir', 't') === 'd' ? 'd' : 't'; }
  function maskDef(g, L) {
    var t = g.t[L], ph = [t.replace(/\s*\(.*?\)/g, '')], m = /\((.*?)\)/.exec(t), d = g.d[L];
    if (m) ph.push(m[1]);
    if (g.k && g.k[L]) ph = ph.concat(g.k[L]);
    ph.slice().forEach(function (x) {
      x.split(/[\s\-\/,\u201c\u201d"]+/).forEach(function (w) { w = w.replace(/[^\p{L}]/gu, ''); if (w.length >= 4 && FC_STOP.indexOf(w.toLowerCase()) < 0) ph.push(w); });
    });
    ph = ph.filter(function (x) { return x && x.length >= 3; }).sort(function (a, b) { return b.length - a.length; });
    ph.forEach(function (x) { d = d.replace(new RegExp('(^|[^\\p{L}])' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'giu'), '$1\u2026'); });
    return d.replace(/\u2026(\s*\u2026)+/g, '\u2026');
  }
  function fcDirSeg() {
    return '<fieldset class="setting setting--inline"><legend class="sr-only">' + esc(t('fc.dir')) + '</legend><div class="seg seg--sm">' +
      [['t', t('fc.dirT')], ['d', t('fc.dirD')]].map(function (o) {
        return '<label><input type="radio" name="fcdir" value="' + o[0] + '"' + (fcDir() === o[0] ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
      }).join('') + '</div></fieldset>';
  }
  function cardsRun(arg) {
    var review = arg === 'review', sec = review ? null : secById(arg);
    if (!review && !sec) return missingView();
    var s = sess(function () {
      var list = review ? shuffle(fcDue()).concat(fcNew()).slice(0, 15) : shuffle(GLOSS.filter(function (g) { return g.sec === sec.id; }));
      return { kind: 'fc', deck: list.map(function (g) { return { g: g }; }), i: 0, flipped: false, right: 0, total: list.length };
    });
    var head = '<div class="wrap page qz">' + crumb('#/practice/cards', t('pr.cards')) +
      '<header class="page__head"><h1>' + (review ? esc(t('fc.review')) : esc(t('pr.cards')) + ': ' + bi(sec.h)) + '</h1></header><div class="pg__bar no-print">' + langSeg() + fcDirSeg() + '</div>';
    if (!s.deck.length) return head + '<div class="empty"><p>' + esc(t('fc.nothing')) + '</p><p><a class="btn btn--solid" href="#/practice/cards">' + esc(t('pr.cards')) + '</a></p></div></div>';
    if (s.i >= s.deck.length) {
      return head + '<div class="card endcard" id="fb" tabindex="-1"><p class="endcard__k">' + esc(t('pr.done')) + '</p><p class="endcard__n">' + esc(tf('fc.score', { a: s.right, b: s.total })) + '</p>' +
        '<p class="pg__ws"><button type="button" class="btn btn--solid" data-act="p-restart">' + esc(t('pr.again')) + '</button> <a class="btn" href="#/practice/cards">' + esc(t('pr.cards')) + '</a></p></div></div>';
    }
    var g = s.deck[s.i].g, home = pageByN(g.pages[0]), gs = secById(g.sec), rev = fcDir() === 'd';
    return head + progress(s.i, s.deck.length) +
      '<div class="card q-card fc' + (g.m ? ' fc--' + g.m : '') + '"><p class="q-card__k">' + esc(tf('pr.cardOf', { n: s.i + 1, total: s.deck.length })) + (gs ? ' · ' + esc(one(gs.h)) : '') + '</p>' +
      (rev ? '<p class="q-card__q fc__t fc__t--d">' + bi([maskDef(g, 0), maskDef(g, 1)]) + '</p>' : '<h2 class="q-card__q fc__t">' + bi(g.t) + '</h2>') +
      (s.flipped
        ? '<div class="fb" id="fb" tabindex="-1">' + (rev ? '<h2 class="fc__ans">' + bi(g.t) + '</h2>' : '') + '<p class="fb__why fc__d">' + bi(g.d) + '</p>' +
          (home ? '<p class="fb__how"><a href="#/pages/' + home.n + '">' + esc(tf('ws.page1', { n: home.n })) + ': ' + esc(one(home.title)) + '</a></p>' : '') +
          '<p class="fb__how">' + esc(t('qz.how')) + '</p><div class="rate">' + [1, 2, 3, 4].map(function (k) {
            return '<button type="button" class="btn' + (k === 3 ? ' btn--solid' : '') + '" data-act="f-rate" data-g="' + k + '">' + esc(t('fc.g' + k)) + '</button>';
          }).join('') + '</div></div>'
        : '<p class="fb__how fc__ask">' + esc(t(rev ? 'fc.thinkD' : 'fc.think')) + '</p><div class="rate"><button type="button" class="btn btn--solid" data-act="f-flip">' + esc(t(rev ? 'fc.showD' : 'fc.show')) + '</button></div>') +
      '</div></div>';
  }

  /* ----- Classify exercises: practice cases with answer buttons, and the Think/Act/Be sorter ----- */
  function tabCats() { return MODES.map(function (m) { return { id: m, m: m, h: TAGS[m] }; }); }
  function sortSet(n) {   // build a sorter set from a page's own tagged items (pages 16 to 27)
    var p = pageByN(n), cards = [], cats = null;
    if (!p || p.n < 16) return null;
    p.blocks.forEach(function (b) {
      (b.items || []).forEach(function (it) { if (it.m) cards.push({ x: it.h, ok: [it.m], why: it.d || null, p: p.n }); });
      (b.groups || []).forEach(function (g) {
        if (!g.m) return;
        cats = cats || [];
        cats.push({ id: g.m, m: g.m, h: g.h });
        g.items.forEach(function (x) { cards.push({ x: x, ok: [g.m], why: null, p: p.n }); });
      });
    });
    if (cards.length < 3) return null;
    return { id: 'sort-' + p.n, kind: 'classify', catList: cats || tabCats(), cards: cards, title: p.title, ask: cats ? 'so.q16' : 'so.q', page: p.n };
  }
  function sortPages() { return PAGES.filter(function (p) { return !!sortSet(p.n); }); }
  function sortMixed() {
    var all = [];
    sortPages().forEach(function (p) { var s = sortSet(p.n); if (s.ask === 'so.q') all = all.concat(s.cards); });
    return { id: 'sort-all', kind: 'classify', catList: tabCats(), cards: shuffle(all).slice(0, 12), title: null, ask: 'so.q', mixed: true };
  }
  function catsOf(set) { return set.catList || CATS[set.cats] || []; }
  function catName(set, id) { var c = catsOf(set).filter(function (x) { return x.id === id; })[0]; return c ? one(c.h) : id; }
  function classifyPlay(set, head, backHref, backLabel) {
    var s = sess(function () { return { kind: 'cls', set: set, cards: set.mixed ? set.cards : shuffle(set.cards), i: 0, picked: null, right: 0 }; });
    var cats = catsOf(s.set);
    if (s.i >= s.cards.length) return head + resultCard(s.right, s.cards.length, backHref, backLabel) + '</div>';
    var c = s.cards[s.i], done = s.picked != null, ok = done && c.ok.indexOf(s.picked) >= 0;
    var others = c.ok.filter(function (id) { return id !== s.picked; }).map(function (id) { return catName(s.set, id); });
    return head + progress(s.i, s.cards.length) +
      (s.set.scene ? '<div class="callout"><p class="callout__title">' + esc(t('pr.scene')) + '</p>' + bi(s.set.scene) + '</div>' : '') +
      '<div class="card q-card"><p class="q-card__k">' + esc(tf('pr.cardOf', { n: s.i + 1, total: s.cards.length })) + (c.p && s.set.mixed ? ' · <a href="#/pages/' + c.p + '">' + esc(one(pageByN(c.p).title)) + '</a>' : '') + '</p>' +
      (s.set.ask ? '<p class="q-card__ask">' + esc(t(s.set.ask)) + '</p>' : '') +
      '<h2 class="q-card__q">' + bi(c.x) + '</h2><div class="cats cats--' + (cats.length > 4 ? 'many' : 'few') + '">' + cats.map(function (k) {
        var cls = 'choice cat' + (k.m ? ' cat--' + k.m : '') + (done && c.ok.indexOf(k.id) >= 0 ? ' is-correct' : '') + (done && k.id === s.picked && !ok ? ' is-wrong' : '');
        return '<button type="button" class="' + cls + '" data-act="c-pick" data-cat="' + esc(k.id) + '"' + (done ? ' disabled' : '') + '>' + bi(k.h) + '</button>';
      }).join('') + '</div>' +
      (done ? '<div class="fb" id="fb" tabindex="-1"><p class="verdict ' + (ok ? 'is-right' : 'is-wrong') + '">' + esc(t(ok ? 'pr.correct' : 'pr.wrong')) + '</p>' +
        (!ok ? '<p class="fb__how">' + esc(tf('pr.answer', { list: c.ok.map(function (id) { return catName(s.set, id); }).join(', ') })) + '</p>' : (others.length ? '<p class="fb__how">' + esc(tf('pr.alsoOk', { list: others.join(', ') })) + '</p>' : '')) +
        (c.why ? '<p class="fb__why">' + bi(c.why) + '</p>' : '') +
        '<div class="rate"><button type="button" class="btn btn--solid" data-act="c-next">' + esc(t('pr.next')) + '</button></div></div>' : '') +
      '</div></div>';
  }
  function sortHome() {
    return '<div class="wrap page">' + crumb('#/practice', t('nav.practice')) + '<header class="page__head"><h1>' + esc(t('pr.sort')) + '</h1><p>' + esc(t('so.intro')) + '</p></header>' +
      '<div class="pg__bar no-print">' + langSeg() + '</div>' +
      '<p class="pg__ws" style="margin:0 0 18px"><a class="btn btn--solid" href="#/practice/sort/all">' + esc(t('so.mixed')) + '</a></p>' +
      '<ol class="plist plist--ws">' + sortPages().map(function (p) {
        var s = sortSet(p.n);
        return '<li><a class="prow" href="#/practice/sort/' + p.n + '"><span class="prow__n">' + p.n + '</span><span class="prow__t">' + bi(p.title) + '</span><span class="chip">' + esc(tf('so.tools', { n: s.cards.length })) + '</span>' + bestChip(s.id) + '</a></li>';
      }).join('') + '</ol></div>';
  }
  function sortRun(arg) {
    var set = arg === 'all' ? (SESS && SESS.key === location.hash ? SESS.set : sortMixed()) : sortSet(arg);
    if (!set) return missingView();
    var head = '<div class="wrap page qz">' + crumb('#/practice/sort', t('pr.sort')) + '<header class="page__head"><h1>' + (set.title ? bi(set.title) : esc(t('so.mixed'))) + '</h1></header>' +
      '<div class="pg__bar no-print">' + langSeg() + (set.page ? '<a class="btn" href="#/pages/' + set.page + '">' + icon('book', 'btn__ico') + esc(tf('pr.openPage', { n: set.page })) + '</a>' : '') + '</div>';
    return classifyPlay(set, head, '#/practice/sort', t('pr.sort'));
  }

  /* ----- Practice cases ----- */
  var CASE_GROUPS = [['dist', 'cs.dist'], ['tfa', 'cs.tfa'], ['prin', 'cs.prin'], ['order', 'cs.order'], ['flag', 'cs.flag'], ['apply', 'cs.apply']];
  function caseGroup(c) { return c.grp || (c.kind === 'classify' ? c.cats : c.kind); }
  function caseById(id) { for (var i = 0; i < CASES.length; i++) if (CASES[i].id === id) return CASES[i]; return null; }
  function casesHome() {
    return '<div class="wrap page">' + crumb('#/practice', t('nav.practice')) + '<header class="page__head"><h1>' + esc(t('pr.cases')) + '</h1><p>' + esc(t('cs.intro')) + '</p></header>' +
      '<div class="pg__bar no-print">' + langSeg() + '</div>' +
      CASE_GROUPS.map(function (g) {
        var list = CASES.filter(function (c) { return caseGroup(c) === g[0]; });
        if (!list.length) return '';
        return '<section class="plist"><h2 class="plist__h">' + esc(t(g[1])) + '</h2><ol>' + list.map(function (c) {
          return '<li><a class="prow" href="#/practice/cases/' + esc(c.id) + '"><span class="prow__n">' + icon('edit', 'prow__ico') + '</span><span class="prow__t">' + bi(c.title) + '</span>' +
            '<span class="chip">' + esc(tf(c.pages.length > 1 ? 'ws.pagesN' : 'ws.page1', { n: c.pages.join(', ') })) + '</span>' + bestChip(c.id) + '</a></li>';
        }).join('') + '</ol></section>';
      }).join('') + '<p class="pg__src">' + esc(t('pr.invented')) + ' ' + esc(t('cs.planNote')) + '</p></div>';
  }
  function caseRun(id) {
    var c = caseById(id);
    if (!c) return missingView();
    var head = '<div class="wrap page qz">' + crumb('#/practice/cases', t('pr.cases')) + '<header class="page__head"><h1>' + bi(c.title) + '</h1><p>' + bi(c.intro) + '</p></header>' +
      '<div class="pg__bar no-print">' + langSeg() + '<a class="btn" href="#/pages/' + c.pages[0] + '">' + icon('book', 'btn__ico') + esc(tf('pr.openPage', { n: c.pages[0] })) + '</a></div>';
    if (c.kind === 'classify') return classifyPlay(c, head, '#/practice/cases', t('pr.cases'));
    var scene = '<div class="callout"><p class="callout__title">' + esc(t('pr.scene')) + '</p>' + bi(c.scene) + '</div>', s, body, right;
    if (c.kind === 'order') {
      s = sess(function () {
        var o = shuffle(nums(c.steps.length));
        if (o.every(function (v, i) { return v === i; })) o.reverse();
        return { kind: 'ord', set: c, order: o, checked: false };
      });
      right = s.order.filter(function (v, i) { return v === i; }).length;
      body = '<ol class="ord">' + s.order.map(function (si, pos) {
        var st = c.steps[si], ok = si === pos;
        return '<li class="ord__row' + (s.checked ? (ok ? ' is-correct' : ' is-wrong') : '') + '"><span class="ord__n">' + (pos + 1) + '</span><span class="ord__t">' + bi(st.x) +
          (s.checked ? '<small class="ord__d">' + esc(tf('cs.typical', { d: st.d })) + '</small>' : '') + '</span>' +
          (s.checked ? '' : '<span class="ord__btns"><button type="button" class="ord__b" data-act="o-move" data-i="' + pos + '" data-d="-1" aria-label="' + esc(t('cs.up')) + '"' + (pos === 0 ? ' disabled' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button>' +
            '<button type="button" class="ord__b" data-act="o-move" data-i="' + pos + '" data-d="1" aria-label="' + esc(t('cs.down')) + '"' + (pos === s.order.length - 1 ? ' disabled' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button></span>') + '</li>';
      }).join('') + '</ol>';
    } else {
      s = sess(function () { return { kind: 'flag', set: c, sel: {}, checked: false }; });
      right = c.items.filter(function (it, i) { return !!s.sel[i] === !!it.bad; }).length;
      body = '<fieldset class="flags"><legend class="wsf__l">' + esc(t(c.tick || 'cs.tick')) + '</legend>' + c.items.map(function (it, i) {
        var ok = !!s.sel[i] === !!it.bad;
        return '<div class="flag' + (s.checked ? (ok ? ' is-correct' : ' is-wrong') : '') + '"><label class="flag__l"><input type="checkbox" name="flag" data-i="' + i + '"' + (s.sel[i] ? ' checked' : '') + (s.checked ? ' disabled' : '') + '><span>' + bi(it.x) + '</span></label>' +
          (s.checked ? '<p class="flag__why"><strong>' + esc(t(it.bad ? (c.remove || 'cs.remove') : (c.keep || 'cs.keep'))) + '.</strong> ' + bi(it.why) + '</p>' : '') + '</div>';
      }).join('') + '</fieldset>';
    }
    return head + scene + body +
      (s.checked
        ? '<div class="fb fb--block" id="fb" tabindex="-1"><p class="verdict ' + (right === (c.steps || c.items).length ? 'is-right' : 'is-wrong') + '">' + esc(tf('pr.score', { a: right, b: (c.steps || c.items).length })) + '</p>' +
          '<p class="fb__how">' + esc(t(c.kind === 'order' ? 'cs.orderNote' : (c.note || 'cs.planNote'))) + '</p>' +
          '<p class="pg__ws"><button type="button" class="btn btn--solid" data-act="p-restart">' + esc(t('pr.again')) + '</button> <a class="btn" href="#/practice/cases">' + esc(t('pr.cases')) + '</a></p></div>'
        : '<p class="pg__ws no-print"><button type="button" class="btn btn--solid" data-act="x-check">' + esc(t('cs.check')) + '</button></p>') +
      '</div>';
  }

  /* ----- Compare conditions (pages 17 to 26) ----- */
  var cmpMode = 'all';
  function compareView() {
    var list = PAGES.filter(function (p) { return p.n >= 17 && p.n <= 26; });
    var modes = cmpMode === 'all' ? MODES : [cmpMode];
    return '<div class="wrap page cmp">' + crumb('#/practice', t('nav.practice')) + '<header class="page__head"><h1>' + esc(t('pr.compare')) + '</h1><p>' + esc(t('cm.intro')) + '</p></header>' +
      '<div class="pg__bar no-print">' + langSeg() +
        '<fieldset class="setting setting--inline"><legend class="sr-only">' + esc(t('cm.filter')) + '</legend><div class="seg seg--sm">' +
        [['all', t('cm.all')]].concat(MODES.map(function (m) { return [m, one(TAGS[m])]; })).map(function (o) {
          return '<label><input type="radio" name="cmpmode" value="' + o[0] + '"' + (cmpMode === o[0] ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
        }).join('') + '</div></fieldset></div>' +
      list.map(function (p) {
        var by = { think: [], act: [], be: [] };
        p.blocks.forEach(function (b) { (b.items || []).forEach(function (it) { if (it.m && by[it.m]) by[it.m].push(it.h); }); });
        return '<section class="cmp__row"><h2 class="cmp__h"><a href="#/pages/' + p.n + '"><span class="prow__n">' + p.n + '</span>' + bi(p.title) + '</a></h2><div class="grps cmp__cols">' + modes.map(function (m) {
          return '<div class="grp grp--' + m + '"><h3>' + bi(TAGS[m]) + '</h3>' + (by[m].length ? '<ul>' + by[m].map(function (h) { return '<li>' + bi(h) + '</li>'; }).join('') + '</ul>' : '<p class="cmp__none">' + esc(t('cm.none')) + '</p>') + '</div>';
        }).join('') + '</div></section>';
      }).join('') + '</div>';
  }

  VIEWS.practice = function (sub, arg) {
    if (sub == null) return practiceHub();
    if (sub === 'teach') return arg == null ? teachHome() : teachRun(arg);
    if (sub === 'quiz') return arg == null ? quizHome() : quizRun(arg);
    if (sub === 'cards') return arg == null ? cardsHome() : cardsRun(arg);
    if (sub === 'cases') return arg == null ? casesHome() : caseRun(arg);
    if (sub === 'sort') return arg == null ? sortHome() : sortRun(arg);
    if (sub === 'compare') return compareView();
    return missingView();
  };
  TITLES.practice = '';
  function practiceLinks(p) {   // shown at the foot of every page
    var n = quizFor(p.n).length, cases = CASES.filter(function (c) { return c.pages.indexOf(p.n) >= 0; }).length;
    return '<section class="pg__practice no-print"><h2 class="blk__h">' + esc(t('pr.thisPage')) + '</h2><p class="pg__ws" style="margin-top:0">' +
      '<a class="btn" href="#/practice/teach/' + p.n + '">' + icon('users', 'btn__ico') + esc(t('pr.teach')) + '</a> ' +
      (n ? '<a class="btn" href="#/practice/quiz/' + p.n + '">' + icon('check', 'btn__ico') + esc(tf('pr.quiz3', { n: n })) + '</a> ' : '') +
      (sortSet(p.n) ? '<a class="btn" href="#/practice/sort/' + p.n + '">' + icon('target', 'btn__ico') + esc(t('pr.sortThis')) + '</a> ' : '') +
      (cases ? '<a class="btn" href="#/practice/cases">' + icon('list', 'btn__ico') + esc(tf('pr.casesN', { n: cases })) + '</a> ' : '') +
      (GLOSS.some(function (g) { return g.sec === p.sec; }) ? '<a class="btn" href="#/practice/cards/' + p.sec + '">' + icon('cards', 'btn__ico') + esc(t('pr.cards')) + '</a>' : '') + '</p></section>';
  }

  /* Events for the practice screens. After an answer the screen is redrawn in place and focus moves to the feedback. */
  function redraw(focusFb) {
    route({ keepScroll: true });
    var fb = document.getElementById('fb');
    if (focusFb && fb) { fb.focus({ preventScroll: true }); if (fb.scrollIntoView) fb.scrollIntoView({ block: 'nearest' }); }
  }
  function toTop() { var c = main.querySelector('.q-card, .endcard'); if (c && c.getBoundingClientRect().top < headerH()) window.scrollTo(0, Math.max(0, window.scrollY + c.getBoundingClientRect().top - headerH() - 60)); }
  var tbTimer = null;
  main.addEventListener('input', function (e) {
    var el = e.target, n = el && el.getAttribute && el.getAttribute('data-tb');
    if (!n) return;
    var m = mapOf('tb'), rec = m[n] || {};
    if (el.value) rec.x = el.value; else delete rec.x;
    if (Object.keys(rec).length) m[n] = rec; else delete m[n];
    store.set('tb', m);
  });
  main.addEventListener('change', function (e) {
    var el = e.target, name = el && el.name;
    if (name === 'tbrate') {
      var n = el.getAttribute('data-n'), m = mapOf('tb'), rec = m[n] || {};
      rec.r = parseInt(el.value, 10); rec.d = today(); m[n] = rec; store.set('tb', m);
      var st = document.getElementById('tb-status');
      if (st) { st.textContent = t('tb.saved'); clearTimeout(tbTimer); tbTimer = setTimeout(function () { st.textContent = ''; }, 1800); }
    } else if (name === 'cmpmode') {
      cmpMode = el.value; route({ keepScroll: true });
      var again = main.querySelector('input[name="cmpmode"]:checked'); if (again) again.focus();
    } else if (name === 'flag' && SESS && SESS.kind === 'flag') {
      SESS.sel[el.getAttribute('data-i')] = el.checked;
    }
  });
  main.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!b) return;
    var act = b.getAttribute('data-act'), s = SESS;
    if (act === 'tb-reveal') {
      var n = parseInt(b.getAttribute('data-n'), 10);
      tbOpen = tbOpen === n ? null : n; redraw(tbOpen === n);
    } else if (act === 'p-restart') {
      SESS = null; route({ keepScroll: true }); toTop();
    } else if (!s || s.key !== location.hash) {
      return;
    } else if (act === 'q-pick' && s.kind === 'quiz' && s.picked == null) {
      var it = s.deck[s.i];
      s.picked = it.order[parseInt(b.getAttribute('data-i'), 10)];
      if (s.picked === 0 && !it.again) s.right++;
      redraw(true);
    } else if (act === 'q-rate' && s.kind === 'quiz' && s.picked != null) {
      var cur = s.deck[s.i], g = parseInt(b.getAttribute('data-g'), 10), srs = mapOf('srs');
      if (!cur.again) { srs[cur.q.id] = srsNext(srs[cur.q.id], s.picked === 0 ? g : 1); store.set('srs', srs); }
      if (s.picked !== 0 && !cur.again) s.deck.push({ q: cur.q, order: shuffle(nums(cur.q.c.length)), again: true });
      s.i++; s.picked = null; redraw(false); toTop();
    } else if (act === 'f-flip' && s.kind === 'fc' && !s.flipped) {
      s.flipped = true; redraw(true);
    } else if (act === 'f-rate' && s.kind === 'fc' && s.flipped) {
      var card = s.deck[s.i], fg = parseInt(b.getAttribute('data-g'), 10), fc = mapOf('fc');
      if (!card.again) { fc[card.g.id] = srsNext(fc[card.g.id], fg); store.set('fc', fc); if (fg > 1) s.right++; }
      if (fg === 1 && !card.again) s.deck.push({ g: card.g, again: true });
      s.i++; s.flipped = false; redraw(false); toTop();
    } else if (act === 'c-pick' && s.kind === 'cls' && s.picked == null) {
      s.picked = b.getAttribute('data-cat');
      if (s.cards[s.i].ok.indexOf(s.picked) >= 0) s.right++;
      redraw(true);
    } else if (act === 'c-next' && s.kind === 'cls') {
      s.i++; s.picked = null;
      if (s.i >= s.cards.length && !s.set.mixed) saveBest(s.set.id, s.right, s.cards.length);
      redraw(false); toTop();
    } else if (act === 'o-move' && s.kind === 'ord' && !s.checked) {
      var i = parseInt(b.getAttribute('data-i'), 10), j = i + parseInt(b.getAttribute('data-d'), 10);
      if (j < 0 || j >= s.order.length) return;
      var tmp = s.order[i]; s.order[i] = s.order[j]; s.order[j] = tmp;
      route({ keepScroll: true });
      var sel = '[data-act="o-move"][data-i="' + j + '"][data-d="' + b.getAttribute('data-d') + '"]', nb = main.querySelector(sel);
      if (nb && nb.disabled) nb = main.querySelector('[data-act="o-move"][data-i="' + j + '"]:not([disabled])');
      if (nb) nb.focus({ preventScroll: true });
    } else if (act === 'x-check' && (s.kind === 'ord' || s.kind === 'flag') && !s.checked) {
      s.checked = true;
      var total = (s.set.steps || s.set.items).length;
      var good = s.kind === 'ord' ? s.order.filter(function (v, k) { return v === k; }).length : s.set.items.filter(function (x, k) { return !!s.sel[k] === !!x.bad; }).length;
      saveBest(s.set.id, good, total);
      redraw(true);
    }
  });

  /* ===== Tools (1.2.0): breathing pacer, meditation timer, sleep diary, session planner.
     Text comes from data/tools.js (pairs). Nothing here leaves the device: the diary, the plan and the
     sitting count are stored under this app's prefix, so the backup panel covers them.
     A running pacer or timer lives in RUN and is stopped whenever the screen is redrawn. ===== */
  var RUN = null, MD = null, wake = null, audio = null;
  function el(id) { return document.getElementById(id); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(ms) { var s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + pad2(s % 60); }
  function isoToday() { var d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  var wakeN = 0;   // each request has a number, so a lock that arrives after the screen has moved on is released at once
  function wakeOn() {
    wakeOff();
    try {
      if (!navigator.wakeLock || !navigator.wakeLock.request) return;
      var n = wakeN;
      navigator.wakeLock.request('screen').then(function (w) { if (n === wakeN) wake = w; else w.release(); }, function () {});
    } catch (e) {}
  }
  function wakeOff() { wakeN++; try { if (wake) wake.release(); } catch (e) {} wake = null; }
  function stopRun() { if (RUN) { clearInterval(RUN.id); RUN = null; } wakeOff(); }
  function bell() {
    if (store.get('bell', true) === false) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audio = audio || new AC();
      if (audio.state !== 'running') audio.resume();   // iPhone reports 'interrupted' after a call or a locked screen
      var o = audio.createOscillator(), g = audio.createGain(), now = audio.currentTime;
      o.type = 'sine'; o.frequency.value = 528;
      g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(0.25, now + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
      o.connect(g); g.connect(audio.destination); o.start(now); o.stop(now + 2.7);
    } catch (e) {}
  }
  function pickNum(key, allowed, dflt) { var v = parseInt(store.get(key, dflt), 10); return allowed.indexOf(v) >= 0 ? v : dflt; }
  function minOpts(list) { return list.map(function (n) { return [String(n), tf('to.min', { n: n })]; }); }
  function toolHead(id) {
    var T = TOOLS[id];
    return crumb('#/tools', t('nav.tools')) + '<header class="page__head"><h1>' + bi(T.title) + '</h1><p>' + bi(T.intro) + '</p></header>';
  }
  function toolFoot(id) {
    var T = TOOLS[id];
    return (T.therapist ? '<div class="callout callout--caution no-print">' + bi(T.therapist) + '</div>' : '') +
      (T.pages.length ? '<p class="pg__ws no-print">' + T.pages.map(function (n) { var p = pageByN(n); return p ? '<a class="btn" href="#/pages/' + n + '">' + icon('book', 'btn__ico') + esc(n + '. ' + one(p.title)) + '</a>' : ''; }).join(' ') + '</p>' : '');
  }
  function toolsHub() {
    var metas = {
      breathe: t('to.meta.breathe'), timer: t('to.meta.timer'),
      sleep: tf('to.sleepMeta', { n: sleepRows().length }), planner: tf('to.planMeta', { n: planGet().pages.length })
    };
    return '<div class="wrap page"><header class="page__head"><h1>' + esc(t('nav.tools')) + '</h1><p>' + esc(t('to.intro')) + '</p></header>' +
      '<div class="hubs">' + TOOL_IDS.map(function (id) {
        return '<a class="hub" href="#/tools/' + id + '">' + icon(TOOLS[id].icon, 'hub__ico') + '<span class="hub__t">' + esc(one(TOOLS[id].title)) + '</span><span class="hub__m">' + esc(metas[id]) + '</span></a>';
      }).join('') + '</div><p class="pg__src">' + esc(t('to.noNames')) + '</p></div>';
  }

  /* ----- Breathing pacer: in for 4, out for 6 (one breath = 10 seconds) ----- */
  /* Full screen (1.4.0): #/tools/breathe/full and #/tools/timer/full use the Present mode look (no shell), for showing a
     patient. An optional page number after "full" makes Exit return to that Present mode page. */
  function fullBar(id, from) {
    var back = from && pageByN(from) ? '#/present/' + from : '#/tools/' + id;
    return '<div class="present__bar no-print"><a class="btn" href="' + back + '">' + icon('close', 'btn__ico') + esc(t('pg.exit')) + '</a>' + langSeg() + '</div>';
  }
  function fullBtn(id) { return '<a class="btn" href="#/tools/' + id + '/full">' + icon('screen', 'btn__ico') + esc(t('to.full')) + '</a>'; }
  function breatheView(full, from) {
    var T = TOOLS.breathe, mins = pickNum('brmin', [1, 3, 5], 3);
    var core = '<div class="pacer"><div class="pacer__ring" aria-hidden="true"><div class="pacer__dot" id="pacer-dot"></div></div>' +
        '<p class="pacer__phase" id="pacer-phase" role="status" aria-live="polite">' + bi(T.ready) + '</p><p class="pacer__n" id="pacer-n" aria-hidden="true">&nbsp;</p></div>' +
      '<div class="tool__ctl tool__ctl--mid no-print"><p><button type="button" class="btn btn--solid" data-act="br-toggle" id="br-btn">' + esc(t('to.start')) + '</button></p>' +
        segGroup('brmin', t('to.length'), minOpts([1, 3, 5]), String(mins)) + '</div>' +
      '<p class="tool__meta no-print" id="pacer-meta">&nbsp;</p>';
    if (full) return '<div class="present toolfull tool tool--breathe">' + fullBar('breathe', from) + '<h1 class="toolfull__h">' + bi(T.title) + '</h1>' + core + '</div>';
    return '<div class="wrap page tool tool--breathe">' + toolHead('breathe') +
      '<div class="pg__bar no-print">' + langSeg() + fullBtn('breathe') + '</div>' + core +
      '<section><h2 class="blk__h">' + esc(t('to.how')) + '</h2><ol class="tool__how">' + T.how.map(function (x) { return '<li>' + bi(x) + '</li>'; }).join('') + '</ol></section>' +
      toolFoot('breathe') + '</div>';
  }
  function brReset(text) {
    var T = TOOLS.breathe, dot = el('pacer-dot');
    stopRun();
    if (!dot) return;
    dot.className = 'pacer__dot'; dot.style.transitionDuration = '1s';
    el('pacer-phase').innerHTML = bi(text || T.ready); el('pacer-n').innerHTML = '&nbsp;';
    el('br-btn').textContent = t('to.start');
  }
  function brStart() {
    var T = TOOLS.breathe, dur = pickNum('brmin', [1, 3, 5], 3) * 60000, t0 = Date.now(), last = '';
    var dot = el('pacer-dot'), ph = el('pacer-phase'), num = el('pacer-n'), meta = el('pacer-meta');
    if (!dot) return;
    stopRun();
    function tick() {
      var e = Date.now() - t0;
      if (e >= dur) { brReset(T.done); meta.textContent = tf('to.breaths', { n: Math.round(dur / 10000) }); return; }
      var c = e % 10000, phase = c < 4000 ? 'in' : 'out';
      if (phase !== last) {
        last = phase;
        dot.style.transitionDuration = (phase === 'in' ? 4 : 6) + 's';
        dot.className = 'pacer__dot is-' + phase;
        ph.innerHTML = bi(phase === 'in' ? T.inn : T.out);
      }
      num.textContent = String(Math.ceil(((phase === 'in' ? 4000 : 10000) - c) / 1000));
      meta.textContent = tf('to.left', { t: mmss(dur - e) });
    }
    RUN = { kind: 'breathe', id: setInterval(tick, 100) };
    tick(); el('br-btn').textContent = t('to.stop'); wakeOn();
  }

  /* ----- Meditation timer ----- */
  function medLog() { var m = mapOf('med'); return { n: parseInt(m.n, 10) || 0, m: parseInt(m.m, 10) || 0 }; }
  function medLogText() { var g = medLog(); return g.n ? tf('to.medLog', g) : '\u00a0'; }
  function timerView(full, from) {
    var T = TOOLS.timer, mins = pickNum('mdmin', [3, 5, 10, 15], 3);
    MD = null;
    var core = '<div class="clock" id="md-clock" role="timer">' + mmss(mins * 60000) + '</div>' +
      '<p class="pacer__phase" id="md-status" role="status" aria-live="polite">&nbsp;</p>' +
      '<div class="tool__ctl' + (full ? ' tool__ctl--mid' : '') + ' no-print">' + segGroup('mdmin', t('to.length'), minOpts([3, 5, 10, 15]), String(mins)) +
        '<p><button type="button" class="btn btn--solid" data-act="md-toggle" id="md-btn">' + esc(t('to.start')) + '</button>' +
        '<button type="button" class="btn" data-act="md-reset">' + esc(t('to.reset')) + '</button></p>' +
        '<label class="tool__check"><input type="checkbox" name="bell"' + (store.get('bell', true) === false ? '' : ' checked') + '><span>' + esc(t('to.bell')) + '</span></label></div>' +
      '<p class="tool__meta no-print" id="md-log">' + esc(medLogText()) + '</p>';
    if (full) return '<div class="present toolfull tool tool--timer">' + fullBar('timer', from) + '<h1 class="toolfull__h">' + bi(T.title) + '</h1>' + core + '</div>';
    return '<div class="wrap page tool tool--timer">' + toolHead('timer') +
      '<div class="pg__bar no-print">' + langSeg() + fullBtn('timer') + '</div>' + core +
      '<section><h2 class="blk__h">' + bi(T.cycleH) + '</h2><ol class="tool__how">' + T.cycle.map(function (x) { return '<li>' + bi(x) + '</li>'; }).join('') + '</ol>' +
      '<p class="pg__src">' + esc(t('pg.loop')) + '</p></section>' +
      toolFoot('timer') + '</div>';
  }
  function mdToggle() {
    var T = TOOLS.timer, clock = el('md-clock'), status = el('md-status'), btn = el('md-btn');
    if (!clock) return;
    if (RUN && RUN.kind === 'timer') {                      // pause
      MD = { left: RUN.end - Date.now(), mins: RUN.mins };
      stopRun(); btn.textContent = t('to.resume'); status.textContent = t('to.paused');
      return;
    }
    var mins = MD ? MD.mins : pickNum('mdmin', [3, 5, 10, 15], 3), left = MD ? MD.left : mins * 60000;
    if (!MD) bell();
    MD = null; status.innerHTML = '&nbsp;';
    var end = Date.now() + left;
    function tick() {
      var rest = end - Date.now();
      if (rest <= 0) {
        stopRun(); clock.textContent = '0:00'; bell();
        status.innerHTML = bi(T.done); btn.textContent = t('to.start');
        var g = medLog(); store.set('med', { n: g.n + 1, m: g.m + mins, d: today() });
        el('md-log').textContent = medLogText();
        return;
      }
      clock.textContent = mmss(rest);
    }
    RUN = { kind: 'timer', id: setInterval(tick, 200), end: end, mins: mins };
    tick(); btn.textContent = t('to.pause'); wakeOn();
  }

  /* ----- Sleep diary: one row per morning. { d: 'YYYY-MM-DD', b: 'HH:MM' into bed, l: minutes to fall asleep,
     w: minutes awake in the night, k: 'HH:MM' final waking, o: 'HH:MM' out of bed, q: 1..5 } ----- */
  function sleepRows() { var a = store.get('sleep', []); return Array.isArray(a) ? a : []; }
  function hm(s) { var m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); return m ? parseInt(m[1], 10) * 60 + parseInt(m[2], 10) : null; }
  function sleepCalc(r) {
    var b = hm(r.b), k = hm(r.k), o = hm(r.o);
    if (b == null || k == null || o == null) return null;
    var tib = (o - b + 1440) % 1440, span = (k - b + 1440) % 1440, tst = span - (r.l || 0) - (r.w || 0);
    if (tib <= 0 || span > tib || tst < 0) return null;
    return { tib: tib, tst: tst, eff: Math.round(tst / tib * 100) };
  }
  function sleepAverage() {   // of the newest 7 mornings that add up
    var last = sleepRows().map(sleepCalc).filter(Boolean).slice(0, 7), sb = 0, ss = 0;
    if (!last.length) return null;
    last.forEach(function (c) { sb += c.tib; ss += c.tst; });
    return { tib: sb / last.length, tst: ss / last.length, eff: Math.round(ss / sb * 100) };
  }
  function durText(m) { m = Math.round(m); return tf('to.hm', { h: Math.floor(m / 60), m: pad2(m % 60) }); }
  function sleepView() {
    var T = TOOLS.sleep, rows = sleepRows(), F = T.f;
    function fld(k, input) { return '<label><span>' + bi(F[k]) + '</span>' + input + '</label>'; }
    var form = '<form class="sd__form no-print" id="sd-form" autocomplete="off" onsubmit="return false">' +
      fld('d', '<input type="date" id="sd-d" value="' + isoToday() + '" max="' + isoToday() + '">') +
      fld('b', '<input type="time" id="sd-b">') +
      fld('l', '<input type="number" inputmode="numeric" min="0" max="600" id="sd-l" placeholder="0">') +
      fld('w', '<input type="number" inputmode="numeric" min="0" max="600" id="sd-w" placeholder="0">') +
      fld('k', '<input type="time" id="sd-k">') +
      fld('o', '<input type="time" id="sd-o">') +
      fld('q', '<select id="sd-q"><option value=""></option>' + [1, 2, 3, 4, 5].map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select>') +
      '</form>' +
      '<p class="no-print"><button type="button" class="btn btn--solid" data-act="sd-add">' + icon('check', 'btn__ico') + esc(t('to.sdAdd')) + '</button></p>' +
      '<p class="sd__msg no-print" id="sd-msg" role="status" aria-live="polite"></p>';
    var calc = rows.map(function (r) { return sleepCalc(r); });
    var av = sleepAverage(), avg = '';
    if (av) {
      avg = '<h2 class="blk__h">' + bi(T.avgH) + '</h2><div class="sd__avg">' +
        '<div><span class="sd__k">' + bi(T.cols.tib) + '</span><span class="sd__v" id="sd-avg-tib">' + esc(durText(av.tib)) + '</span></div>' +
        '<div><span class="sd__k">' + bi(T.cols.tst) + '</span><span class="sd__v" id="sd-avg-tst">' + esc(durText(av.tst)) + '</span></div>' +
        '<div><span class="sd__k">' + bi(T.cols.eff) + '</span><span class="sd__v" id="sd-avg-eff">' + av.eff + '%</span></div></div>' +
        '<p class="pg__src" style="margin-top:0">' + bi(T.effHelp) + '</p>';
    }
    var C = T.cols;
    var table = rows.length
      ? '<div class="table-wrap"><table class="wst sd__table"><thead><tr><th>' + bi(C.d) + '</th><th>' + bi(C.tib) + '</th><th>' + bi(C.tst) + '</th><th>' + bi(C.eff) + '</th><th>' + bi(C.q) + '</th><th class="no-print"></th></tr></thead><tbody>' +
        rows.map(function (r, k) {
          var c = calc[k];
          return '<tr><td data-label="' + esc(one(C.d)) + '">' + esc(fmtDate(r.d)) + '</td>' +
            '<td data-label="' + esc(one(C.tib)) + '">' + esc(c ? durText(c.tib) : '') + '</td>' +
            '<td data-label="' + esc(one(C.tst)) + '">' + esc(c ? durText(c.tst) : '') + '</td>' +
            '<td data-label="' + esc(one(C.eff)) + '">' + (c ? c.eff + '%' : '') + '</td>' +
            '<td data-label="' + esc(one(C.q)) + '">' + esc(r.q || '') + '</td>' +
            '<td class="no-print"><button type="button" class="btn" data-act="sd-del" data-d="' + esc(r.d) + '" aria-label="' + esc(t('to.remove') + ' ' + fmtDate(r.d)) + '">' + esc(t('to.remove')) + '</button></td></tr>';
        }).join('') + '</tbody></table></div>'
      : '<p class="cmp__none">' + bi(T.empty) + '</p>';
    return '<div class="wrap page tool ws tool--sleep">' + toolHead('sleep') +
      '<div class="pg__bar no-print">' + langSeg() +
        pdfBtn() +
        (rows.length ? '<button type="button" class="btn" data-act="sd-clear">' + esc(t('to.sdClear')) + '</button>' : '') + '</div>' + pdfBox('sleep', '') +
      '<p class="ws__note no-print">' + esc(t('ws.privacy')) + '</p>' + form + avg + table + toolFoot('sleep') +
      '<p class="print-only ws__foot">' + esc(APP_NAME) + ' · ' + esc(one(T.title)) + '</p></div>';
  }
  function sdAdd() {
    var msg = el('sd-msg'), v = function (id) { var x = el(id); return x ? x.value : ''; };
    var r = { d: v('sd-d'), b: v('sd-b'), l: Math.max(0, parseInt(v('sd-l'), 10) || 0), w: Math.max(0, parseInt(v('sd-w'), 10) || 0), k: v('sd-k'), o: v('sd-o') };
    var q = parseInt(v('sd-q'), 10);
    if (q >= 1 && q <= 5) r.q = q;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.d) || hm(r.b) == null || hm(r.k) == null || hm(r.o) == null) { msg.textContent = t('to.sdNeed'); return; }
    if (!sleepCalc(r)) { msg.textContent = t('to.sdErr'); return; }
    var rows = sleepRows().filter(function (x) { return x.d !== r.d; });
    rows.push(r);
    rows.sort(function (a, b) { return a.d < b.d ? 1 : a.d > b.d ? -1 : 0; });
    store.set('sleep', rows.slice(0, 60));
    route({ keepScroll: true });
    var m2 = el('sd-msg'); if (m2) m2.textContent = t('ws.saved');
  }

  /* ----- Session planner: one current plan. { n: session number, pages: [..], done: [..], hw: text } ----- */
  function planGet() {
    var p = mapOf('plan');
    return { n: p.n || '', pages: Array.isArray(p.pages) ? p.pages : [], done: Array.isArray(p.done) ? p.done : [], hw: p.hw || '' };
  }
  function planSet(p) { if (p.n || p.pages.length || p.hw) store.set('plan', p); else store.del('plan'); }
  function plannerView() {
    var T = TOOLS.planner, P = planGet();
    var picks = SECTIONS.map(function (s) {
      var list = PAGES.filter(function (p) { return p.sec === s.id; });
      if (!list.length) return '';
      return '<div class="pl__sec"><h3>' + esc(one(s.h)) + '</h3><div class="picks">' + list.map(function (p) {
        return '<label class="pick"><input type="checkbox" name="pl-page" value="' + p.n + '"' + (P.pages.indexOf(p.n) >= 0 ? ' checked' : '') + '><span>' + esc(p.n + '. ' + one(p.title)) + '</span></label>';
      }).join('') + '</div></div>';
    }).join('');
    var todo = P.pages.filter(function (n) { return P.done.indexOf(n) < 0; });
    var plan = P.pages.length
      ? '<ol class="plan">' + P.pages.map(function (n) {
          var p = pageByN(n);
          if (!p) return '';
          var done = P.done.indexOf(n) >= 0;
          var links = '<a class="btn" href="#/present/' + n + '">' + icon('screen', 'btn__ico') + esc(t('pg.present')) + '</a>' +
            SHEETS.filter(function (w) { return w.pages.indexOf(n) >= 0; }).map(function (w) { return '<a class="btn" href="#/worksheets/' + esc(w.id) + '">' + icon('edit', 'btn__ico') + esc(one(w.title)) + '</a>'; }).join('') +
            toolsFor(n).map(function (id) { return '<a class="btn" href="#/tools/' + id + '">' + icon(TOOLS[id].icon, 'btn__ico') + esc(one(TOOLS[id].title)) + '</a>'; }).join('');
          return '<li' + (done ? ' class="is-done"' : '') + '><div class="plan__top"><label class="plan__chk"><input type="checkbox" name="pl-done" value="' + n + '"' + (done ? ' checked' : '') + '><span class="sr-only">' + esc(t('to.done') + ': ' + one(p.title)) + '</span></label>' +
            '<span class="plan__t"><a href="#/pages/' + n + '">' + esc(n + '. ') + bi(p.title) + '</a></span></div><div class="plan__links no-print">' + links + '</div></li>';
        }).join('') + '</ol>' +
        '<p class="pg__ws no-print">' + (todo.length
          ? '<a class="btn btn--solid" id="pl-start" href="#/present/' + todo[0] + '">' + icon('screen', 'btn__ico') + esc(tf('to.startAt', { n: todo[0] })) + '</a>'
          : '<span class="chip chip--on chip--keep">' + esc(t('to.allDone')) + '</span>') + '</p>'
      : '<p class="cmp__none">' + bi(T.none) + '</p>';
    return '<div class="wrap page tool ws tool--planner">' + toolHead('planner') +
      '<div class="pg__bar no-print">' + langSeg() +
        pdfBtn() +
        '<button type="button" class="btn" data-act="pl-clear">' + esc(t('to.planClear')) + '</button></div>' + pdfBox('plan', '') +
      '<p class="ws__note no-print">' + esc(t('ws.privacy')) + '</p>' +
      '<div class="pl__no"><label for="pl-n">' + esc(t('to.sessNo')) + '</label><input type="number" inputmode="numeric" min="1" max="99" id="pl-n" name="pl-n" value="' + esc(P.n) + '"></div>' +
      '<section class="no-print"><h2 class="blk__h">' + bi(T.pick) + '</h2>' + picks + '</section>' +
      '<section><h2 class="blk__h">' + bi(T.plan) + '</h2>' + plan + '</section>' +
      '<section><h2 class="blk__h"><label for="pl-hw">' + bi(T.hw) + '</label></h2><textarea rows="3" id="pl-hw" name="pl-hw">' + esc(P.hw) + '</textarea></section>' +
      '<p class="print-only ws__foot">' + esc(APP_NAME) + ' · ' + esc(one(T.title)) + '</p></div>';
  }

  VIEWS.tools = function (id) {
    if (id == null) return toolsHub();
    var full = arguments[1] === 'full', from = parseInt(arguments[2], 10) || 0;
    if (arguments[1] != null && !full) return missingView();
    if (id === 'breathe') return breatheView(full, from);
    if (id === 'timer') return timerView(full, from);
    if (full) return missingView();
    if (id === 'sleep') return sleepView();
    if (id === 'planner') return plannerView();
    return missingView();
  };
  TITLES.tools = '';

  main.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!b) return;
    var act = b.getAttribute('data-act');
    if (act === 'br-toggle') { if (RUN && RUN.kind === 'breathe') { brReset(); el('pacer-meta').innerHTML = '&nbsp;'; } else brStart(); }
    else if (act === 'md-toggle') mdToggle();
    else if (act === 'md-reset') route({ keepScroll: true });
    else if (act === 'sd-add') sdAdd();
    else if (act === 'sd-del') { store.set('sleep', sleepRows().filter(function (x) { return x.d !== b.getAttribute('data-d'); })); route({ keepScroll: true }); }
    else if (act === 'sd-clear') { if (window.confirm(t('to.sdClearConfirm'))) { store.del('sleep'); route({ keepScroll: true }); } }
    else if (act === 'pl-clear') { if (window.confirm(t('to.planClearConfirm'))) { store.del('plan'); route({ keepScroll: true }); } }
  });
  main.addEventListener('change', function (e) {
    var x = e.target, name = x && x.name;
    if (name === 'brmin' || name === 'mdmin') {
      store.set(name, parseInt(x.value, 10)); route({ keepScroll: true });
      var a = main.querySelector('input[name="' + name + '"]:checked'); if (a) a.focus();
    } else if (name === 'bell') {
      store.set('bell', !!x.checked);
    } else if (name === 'pl-page' || name === 'pl-done') {
      var P = planGet(), n = parseInt(x.value, 10), key = name === 'pl-page' ? 'pages' : 'done', at = P[key].indexOf(n);
      if (x.checked && at < 0) P[key].push(n);
      if (!x.checked && at >= 0) P[key].splice(at, 1);
      P.pages.sort(function (p, q) { return p - q; });
      P.done = P.done.filter(function (d) { return P.pages.indexOf(d) >= 0; });
      planSet(P); route({ keepScroll: true });
      var again = main.querySelector('input[name="' + name + '"][value="' + n + '"]'); if (again) again.focus({ preventScroll: true });
    }
  });
  main.addEventListener('input', function (e) {
    var x = e.target, name = x && x.name;
    if (name !== 'pl-hw' && name !== 'pl-n') return;
    var P = planGet();
    if (name === 'pl-hw') P.hw = x.value; else P.n = x.value.replace(/[^0-9]/g, '').slice(0, 2);
    planSet(P);
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden && RUN && RUN.kind === 'breathe') { brReset(); }
    // the browser drops the wake lock when the app goes to the background: ask again on return
    else if (!document.hidden && (RUN || (parts()[0] === 'present' && main.querySelector('.present')))) wakeOn();
  });

  /* ===== Router ===== */
  function parts() {
    var h = location.hash.replace(/^#\/?/, '');
    return h.split('/').filter(Boolean).map(function (p) { try { return decodeURIComponent(p); } catch (e) { return p; } });
  }
  function titleFor(key) {
    if (has(TITLES, key)) return TITLES[key];
    if (has(SHELL_TITLES, key)) return t(SHELL_TITLES[key]);
    for (var i = 0; i < NAV.length; i++) if (NAV[i].href === '#/' + key) return navLabel(NAV[i]);
    return key;
  }
  function setView(key, html, title) {
    stopRun(); MD = null;   // a redraw ends any running pacer or timer
    stopSpy(); glClose(false);
    main.innerHTML = html;
    document.body.classList.toggle('presenting', !!main.querySelector('.present'));   // Present mode and full-screen tools; a wrong address keeps the menus
    document.title = title ? title + ' — ' + APP_NAME : APP_NAME;
    buildNav();
    updateNavBadges();
  }
  function route(opts) {
    opts = opts || {};
    closeSuggest(); closeDrawer();
    var p = parts(), key = p.length ? p[0] : 'home', restoreY = null;
    if (!opts.keepScroll) {
      PDFUI = {};                                              // the PDF panel closes when the page changes
      scrollMemo[scrollKey] = window.scrollY;                 // the page we are leaving
      scrollKey = location.hash || '#/';
      restoreY = fromHistory && scrollMemo.hasOwnProperty(scrollKey) ? scrollMemo[scrollKey] : null;
      fromHistory = false;
    }
    var html, title, args = p.slice(1);
    if (key !== 'missing' && Object.prototype.hasOwnProperty.call(VIEWS, key) && typeof VIEWS[key] === 'function') {
      html = VIEWS[key].apply(null, args); title = titleFor(key);
    } else {
      key = 'missing'; html = missingView(); title = t('notfound.title');
    }
    setView(key, html, title);
    if (AFTER[key]) AFTER[key].apply(null, args);
    if (opts.focus) main.focus({ preventScroll: true });
    if (opts.keepScroll) return;
    if (restoreY !== null) { window.requestAnimationFrame(function () { window.scrollTo(0, restoreY); }); return; }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', function () { syncHist(); route({ focus: true }); });
  main.addEventListener('change', function (e) {   // About > Settings
    var n = e.target && e.target.name, v = e.target && e.target.value;
    if (n === 'lang') { setLang(v); var again = main.querySelector('input[name="lang"]:checked'); if (again) again.focus(); }
    else if (n === 'theme') setTheme(v);
    else if (n === 'skin' && window.Skins) Skins.set(v);
    else if (n === 'aboutTextSize') { store.set('textSize', v); applyTextSize(v); }
  });
  main.addEventListener('click', function (e) {
    var f = e.target.closest ? e.target.closest('.search-page .filter[data-kind]') : null;
    if (f) { searchKind = f.getAttribute('data-kind'); route({ keepScroll: true }); }
  });

  /* ===== Mobile tab bar: hides on scroll down, shows on scroll up ===== */
  (function initTabbar() {
    var lastY = window.scrollY, hold = 0, ticking = false;
    // Guard both: classList.add/remove rewrite the attribute even when nothing changes,
    // which would re-fire the MutationObserver below forever.
    function show() { if (document.body.classList.contains('tabbar-hidden')) document.body.classList.remove('tabbar-hidden'); }
    function hide() { if (!document.body.classList.contains('tabbar-hidden')) document.body.classList.add('tabbar-hidden'); }
    function update() {
      ticking = false;
      var y = window.scrollY, dy = y - lastY, max = document.documentElement.scrollHeight - window.innerHeight;
      var a = document.activeElement;
      var typing = !!(a && a.matches && a.matches('input, textarea, select'));
      if (Date.now() < hold || document.body.classList.contains('drawer-open') || typing || y < 80 || y > max - 80) { show(); lastY = y; }
      else if (dy > 10) { hide(); lastY = y; }
      else if (dy < -6) { show(); lastY = y; }
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('hashchange', function () { hold = Date.now() + 700; show(); });
    document.addEventListener('focusin', function (e) { if (e.target.matches && e.target.matches('input, textarea, select')) show(); });
    new MutationObserver(function () { if (document.body.classList.contains('drawer-open')) show(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  })();

  /* ===== Backup: export / import / undo (everything stored under PREFIX) ===== */
  var BK_APP = 'cbt3', BK_UNDO = BK_APP + ':undo-import';
  function bkCollect() {
    var data = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(PREFIX) === 0) data[k.slice(PREFIX.length)] = localStorage.getItem(k);
      }
    } catch (e) {}
    return data;
  }
  function bkReplace(data) {
    var keys = [];
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PREFIX) === 0) keys.push(k); }
    keys.forEach(function (k) { localStorage.removeItem(k); });
    Object.keys(data).forEach(function (k) { localStorage.setItem(PREFIX + k, data[k]); });
  }
  function bkSummary(data) {
    var n = Object.keys(data || {}).filter(function (k) { return k !== 'lastBackup'; }).length;
    return n ? tf(n === 1 ? 'backup.item1' : 'backup.itemN', { n: n }) : t('backup.nothing');
  }
  function bkDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return d.toLocaleDateString(locale(), { year: 'numeric', month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString(locale(), { hour: 'numeric', minute: '2-digit' });
  }
  function bkStatus(msg, isErr) {
    var el = document.getElementById('bk-status');
    if (!el) return;
    el.textContent = msg || '';
    el.classList.toggle('is-error', !!isErr);
  }
  function bkPaint() {
    var meta = document.getElementById('bk-meta'), un = document.getElementById('bk-undo');
    var last = store.get('lastBackup', null);
    if (meta) meta.textContent = tf('backup.onDevice', { summary: bkSummary(bkCollect()) }) + ' ' + (last && bkDate(last) ? tf('backup.lastExported', { date: bkDate(last) }) : t('backup.notExported'));
    var has = false;
    try { has = !!localStorage.getItem(BK_UNDO); } catch (e) {}
    if (un) un.hidden = !has;
  }
  function bkExport() {
    var now = new Date();
    store.set('lastBackup', now.toISOString());
    var data = bkCollect();
    var payload = { app: BK_APP, format: 1, exported: now.toISOString(), attribution: ATTRIBUTION, summary: bkSummary(data), data: data };
    var name = BK_APP + '-backup-' + now.getFullYear() + '-' + pad2(now.getMonth() + 1) + '-' + pad2(now.getDate()) + '.json';
    var json = JSON.stringify(payload, null, 1);
    var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
    var file = null;
    try { file = new File([json], name, { type: 'application/json' }); } catch (e) {}
    if (standalone && file && navigator.canShare && navigator.canShare({ files: [file] })) {
      // Installed apps on phones cannot always download files; the share sheet can save to Files or send it on.
      navigator.share({ files: [file], title: tf('backup.shareTitle', { app: APP_NAME }) }).then(function () {
        bkStatus(t('backup.shared')); bkPaint();
      }).catch(function () { bkStatus(t('backup.exportCancelled')); });
      return;
    }
    var url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    var a = document.createElement('a');
    a.href = url; a.download = name; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    bkStatus(tf('backup.saved', { name: name }));
    bkPaint();
  }
  function bkImport(file) {
    if (!file) return;
    var reader = new FileReader();
    var bad = tf('backup.notBackup', { app: APP_NAME });
    reader.onerror = function () { bkStatus(t('backup.unreadable'), true); };
    reader.onload = function () {
      var p;
      try { p = JSON.parse(reader.result); } catch (e) { bkStatus(bad, true); return; }
      var ok = p && p.app === BK_APP && p.data && typeof p.data === 'object' &&
        Object.keys(p.data).every(function (k) { return typeof p.data[k] === 'string' && k.length < 80; });
      if (ok) Object.keys(p.data).forEach(function (k) { try { JSON.parse(p.data[k]); } catch (e) { ok = false; } });
      if (!ok) { bkStatus(bad, true); return; }
      var msg = tf('backup.confirmImport', { date: bkDate(p.exported) || t('backup.unknownDate'), backup: bkSummary(p.data), device: bkSummary(bkCollect()) });
      if (!window.confirm(msg)) { bkStatus(t('backup.importCancelled')); return; }
      try {
        localStorage.setItem(BK_UNDO, JSON.stringify({ saved: new Date().toISOString(), data: bkCollect() }));
        bkReplace(p.data);
      } catch (e) { bkStatus(t('backup.importFailed'), true); return; }
      bkStatus(t('backup.imported'));
      setTimeout(function () { location.reload(); }, 700);
    };
    reader.readAsText(file);
  }
  function bkUndo() {
    var snap; try { snap = JSON.parse(localStorage.getItem(BK_UNDO)); } catch (e) {}
    if (!snap || !snap.data) { bkPaint(); return; }
    if (!window.confirm(tf('backup.confirmUndo', { summary: bkSummary(snap.data) }))) return;
    try { bkReplace(snap.data); localStorage.removeItem(BK_UNDO); } catch (e) { bkStatus(t('backup.undoFailed'), true); return; }
    bkStatus(t('backup.restored'));
    setTimeout(function () { location.reload(); }, 700);
  }
  (function initBackup() {
    var ex = document.getElementById('bk-export'), fi = document.getElementById('bk-file'), un = document.getElementById('bk-undo');
    if (!ex || !fi) return;
    ex.addEventListener('click', bkExport);
    fi.addEventListener('change', function () { bkImport(fi.files && fi.files[0]); fi.value = ''; });
    if (un) un.addEventListener('click', bkUndo);
    bkPaint();
  })();

  /* ===== Language switching: static markup (data-i18n / data-i18n-attr in index.html), then re-render ===== */
  function applyStatic() {
    document.documentElement.setAttribute('lang', lang);
    var els = document.querySelectorAll('[data-i18n]'), i, v;
    for (i = 0; i < els.length; i++) { v = t(els[i].getAttribute('data-i18n')); if (v !== els[i].getAttribute('data-i18n')) els[i].textContent = v; }
    els = document.querySelectorAll('[data-i18n-attr]');
    for (i = 0; i < els.length; i++) {
      var pairs = els[i].getAttribute('data-i18n-attr').split(';');
      for (var j = 0; j < pairs.length; j++) {
        var at = pairs[j].indexOf(':'), key = pairs[j].slice(at + 1);
        if (at > 0 && t(key) !== key) els[i].setAttribute(pairs[j].slice(0, at), t(key));
      }
    }
    var brand = document.querySelector('.brand');
    if (brand) brand.setAttribute('aria-label', tf('brand.home', { name: APP_NAME }));
    var panel = document.getElementById('textSizePanel');
    if (panel) panel.setAttribute('aria-label', t('textsize.title'));
    labelCollapse();
    applyTheme(getTheme());
  }
  function setLang(l) {
    lang = l === 'tl' ? 'tl' : 'en';
    store.set('lang', lang);
    applyStatic();
    bkPaint();
    var panel = document.getElementById('textSizePanel');
    if (panel && !panel.hidden) { panel.hidden = true; var tb = document.getElementById('textSizeBtn'); if (tb) tb.setAttribute('aria-expanded', 'false'); }
    route({ keepScroll: true });   // re-render the current view and the menu in the new language
  }

  /* What js/listen.js and js/pdf-pages.js need from this file. */
  window.CSG = { _app: {
    APP_NAME: APP_NAME, ATTRIBUTION: ATTRIBUTION, store: store, t: t, esc: esc, clang: clang, buildNav: buildNav, fmtDate: fmtDate, TAGS: TAGS, PAGES: PAGES, SHEETS: SHEETS,
    pageByN: pageByN, sheetById: sheetById, toolsFor: toolsFor, wsData: wsData, sleepRows: sleepRows, sleepCalc: sleepCalc, sleepAverage: sleepAverage, planGet: planGet
  } };

  /* ===== Start ===== */
  applyStatic();
  route();

  /* ===== Service worker (https or localhost only) ===== */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
