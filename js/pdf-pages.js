/* What goes on each PDF of this app: worksheets, take-home pages, the sleep diary and the session plan, in English, Tagalog
   or both. Loaded on demand together with js/pdf.js (the PDF writer) and js/pdf-fonts.js. Nothing is written twice: the text
   comes from data/*.js and data/strings.js, and the entries from this device. A pair is ["English", "Tagalog"]. */
(function () {
  'use strict';
  var A = window.CSG._app, STR = window.STRINGS || {}, MODE = { think: '#1F5FA8', act: '#B4500A', be: '#23764A' };

  function builder(lang) {
    var tlFirst = false;
    function P(p) {   // pair -> what this language prints
      if (!p) return '';
      if (lang === 'en') return p[0];
      if (lang === 'tl') return p[1] || p[0];
      return p[0] === p[1] || !p[1] ? p[0] : tlFirst ? [p[1], p[0]] : [p[0], p[1]];
    }
    function S(key, vars) {   // app string in both languages, as a pair
      return P(['en', 'tl'].map(function (L) {
        var s = (STR[L] || {})[key] || (STR.en || {})[key] || key;
        return s.replace(/\{(\w+)\}/g, function (m, k) { return vars && vars[k] != null ? String(vars[k]) : m; });
      }));
    }
    function one(x) { return Array.isArray(x) ? x.join(' / ') : x; }
    return { P: P, S: S, one: one, tlFirst: function () { tlFirst = true; } };
  }
  function spec(o) {
    return {
      app: A.APP_NAME, color: '#421C6E', paper: o.paper, title: o.title, kicker: o.kicker, heading: o.heading, lead: o.lead, blocks: o.blocks, maxPages: o.maxPages, fontSize: o.fontSize,
      footer: [A.ATTRIBUTION, 'An independent teaching and study aid that follows The CBT Flip Chart (Seth J. Gillihan, PhD; PESI Publishing, 2021). Not affiliated with or endorsed by the author or publisher. Not a substitute for the source book or for clinical judgment.']
    };
  }

  /* ---------- worksheets ---------- */
  function worksheet(id, o) {
    var w = A.sheetById(id), B = builder(o.lang), P = B.P, d = o.blank ? {} : A.wsData(id), blocks = [];
    w.fields.forEach(function (f) {
      var lab = f.m ? P([A.TAGS[f.m][0] + ': ' + f.label[0], A.TAGS[f.m][1] + ': ' + f.label[1]]) : P(f.label), i;
      if (f.type === 'text' || f.type === 'area') blocks.push({ t: 'field', label: lab, value: d[f.id], lines: f.type === 'area' ? 3 : 1 });
      else if (f.type === 'list') { var v = []; for (i = 0; i < f.n; i++) v.push(d[f.id + '.' + i] || ''); blocks.push({ t: 'list', label: lab, values: v, n: f.n }); }
      else if (f.type === 'pick') blocks.push({ t: 'checks', label: lab, items: f.opts.map(function (x, k) { return { x: P(x), on: !!d[f.id + '.' + k] }; }) });
      else if (f.type === 'table') {
        var cols = (f.fixed ? [{ x: '', w: 1.3 }] : []).concat(f.cols.map(function (c) { return { x: P(c.label), w: c.wide ? 3.4 : c.type === 'sel' ? 1.7 : 1.3, center: c.type === 'num' }; })), rows = [];
        for (i = 0; i < (f.fixed ? f.fixed.length : f.rows); i++) rows.push((f.fixed ? [P(f.fixed[i])] : []).concat(f.cols.map(function (c) {
          var x = d[f.id + '.' + i + '.' + c.id];
          return x == null || x === '' ? '' : c.type === 'sel' ? P(c.opts[+x]) : String(x);
        })));
        blocks.push({ t: 'table', label: lab, cols: cols, rows: rows, boldFirst: !!f.fixed, minH: 21 });
      }
    });
    return { name: 'worksheet-' + id, spec: spec({ paper: o.paper, title: w.title[0], kicker: B.one(B.S('pg.ws')), heading: P(w.title), lead: P(w.intro), blocks: blocks }) };
  }

  /* ---------- take-home pages: the patient side of one page and its small practice ---------- */
  function takehome(n, o) {
    var p = A.pageByN(n), B = builder(o.lang), P = B.P, S = B.S, blocks = [];
    B.tlFirst();   // the patient reads this one
    function num(x) { return x.map(function (s) { return s.replace(/^\d+\.\s*/, ''); }); }
    function item(it) { return { h: P(it.h), d: it.d ? P(it.d) : '', c: MODE[it.m] }; }
    p.blocks.forEach(function (b) {
      if (b.h) blocks.push({ t: 'h', x: P(b.h) });
      if (b.t === 'items') blocks.push({ t: 'items', items: b.items.map(item) });
      else if (b.t === 'flow') { blocks.push({ t: 'items', num: true, items: b.steps.map(function (y) { return item({ h: num(y.h), d: y.d }); }) }); if (b.loop) blocks.push({ t: 'p', x: S('pg.loop') }); }
      else if (b.t === 'groups') blocks.push({ t: 'items', items: b.groups.map(function (g) {
        var list = [0, 1].map(function (L) { return g.items.map(function (x) { return x[L]; }).join(' · '); });
        return g.h ? { h: P(g.h), d: P(list), c: MODE[g.m] } : { h: P(list), d: '', c: MODE[g.m] };
      }) });
      else if (b.t === 'say') blocks.push({ t: 'p', x: P(b.x), b: true });
      else if (b.t === 'tri') blocks.push({ t: 'p', b: true, x: P([0, 1].map(function (L) { return b.nodes.concat(b.nodes[0]).map(function (y) { return y.h[L]; }).join(' ↔ '); })) });
    });
    blocks.push({ t: 'box', h: S('th.try'), x: P(window.CBT_TAKEHOME[p.n]) });
    blocks.push({ t: 'field', label: S('th.notes'), lines: 2 });
    blocks.push({ t: 'two', a: S('th.next'), b: S('th.clinic') });
    blocks.push({ t: 'p', x: S('th.safe'), b: true });
    return { name: 'take-home-page-' + p.n, spec: spec({ paper: o.paper, title: p.title[0], kicker: B.one(S('th.title')) + ' · ' + B.one(S('pg.of', { n: p.n, total: A.PAGES.length })), heading: P(p.title), lead: P(p.lead), blocks: blocks, maxPages: o.lang === 'both' ? 2 : 1 }) };
  }

  /* ---------- sleep diary: the mornings on this device, or an empty form for two weeks ---------- */
  function sleep(o) {
    var T = window.CBT_TOOLS.sleep, B = builder(o.lang), P = B.P, S = B.S, rows = o.blank ? [] : A.sleepRows(), blocks = [], C = T.cols;
    function dur(m) { m = Math.round(m); var x = S('to.hm', { h: Math.floor(m / 60), m: ('0' + m % 60).slice(-2) }); return Array.isArray(x) ? x[0] : x; }   // "6 h 55 min" reads the same in both
    if (rows.length) {
      var avg = A.sleepAverage();
      if (avg) blocks.push({ t: 'box', h: P(T.avgH), x: [[C.tib, dur(avg.tib)], [C.tst, dur(avg.tst)], [C.eff, avg.eff + '%']].map(function (x) { return B.one(P(x[0])) + ': ' + x[1]; }).join('\n') });
      blocks.push({ t: 'table', cols: [{ x: P(C.d), w: 1.5 }, { x: P(C.tib), w: 1.3, center: 1 }, { x: P(C.tst), w: 1.3, center: 1 }, { x: P(C.eff), w: 1.2, center: 1 }, { x: P(C.q), w: 1, center: 1 }], minH: 16,
        rows: rows.map(function (r) { var c = A.sleepCalc(r); return [A.fmtDate(r.d), c ? dur(c.tib) : '', c ? dur(c.tst) : '', c ? c.eff + '%' : '', r.q ? String(r.q) : '']; }) });
      blocks.push({ t: 'p', x: P(T.effHelp) });
    } else {
      var e = []; for (var i = 0; i < 14; i++) e.push(['', '', '', '', '', '', '']);
      blocks.push({ t: 'table', cols: ['d', 'b', 'l', 'w', 'k', 'o', 'q'].map(function (k) { return { x: P(T.f[k]) }; }), rows: e, minH: 17 });
      blocks.push({ t: 'p', x: P(T.effHelp) });
    }
    return { name: 'sleep-diary', spec: spec({ paper: o.paper, title: T.title[0], kicker: B.one(S('to.tool')), heading: P(T.title), lead: P(T.intro), blocks: blocks, fontSize: 10 }) };
  }

  /* ---------- session plan ---------- */
  function planner(o) {
    var T = window.CBT_TOOLS.planner, B = builder(o.lang), P = B.P, S = B.S, pl = A.planGet(), blocks = [], heads = P(T.plan);
    function named(key, x) { return P(['en', 'tl'].map(function (L, k) { return ((STR[L] || {})[key] || STR.en[key]) + ': ' + x[k]; })); }
    pl.pages.forEach(function (n) {
      var p = A.pageByN(n), sub = []; if (!p) return;
      A.SHEETS.forEach(function (w) { if (w.pages.indexOf(n) >= 0) sub.push(['pg.ws', w.title]); });
      A.toolsFor(n).forEach(function (id) { sub.push(['to.tool', window.CBT_TOOLS[id].title]); });
      blocks.push({ t: 'tick', x: P([n + '. ' + p.title[0], n + '. ' + p.title[1]]), on: pl.done.indexOf(n) >= 0, sub: sub.map(function (s) { return named(s[0], s[1]); }) });
    });
    blocks.push({ t: 'field', label: P(T.hw), value: pl.hw, lines: 4 });
    return { name: 'session-plan', spec: spec({ paper: o.paper, title: T.plan[0], kicker: pl.n ? B.one(S('to.sessNo')) + ': ' + pl.n : B.one(P(T.title)), heading: heads, lead: '', blocks: blocks }) };
  }

  A.pdfSheet = function (kind, arg, o) { return { ws: worksheet, th: takehome, sleep: function (x, y) { return sleep(y); }, plan: function (x, y) { return planner(y); } }[kind](arg, o); };
})();
