/* Read aloud (1.8.0). This file only turns the pages and the scripts into plain text, in English or Tagalog; the player is
   the shared one at https://isaymotion.github.io/isabella-voice/voice.js (same for every app), loaded from here so that a slow
   or missing player never holds up the app. Without it (offline on a first visit) there are simply no Listen buttons.
   English is read by the device's own voice. Tagalog is played from Usap Tayo's audio pack (Blessica, the same natural
   Filipino voice): its GitHub job records every line in tools/extra-texts/cbt3.txt. AFTER CHANGING TAGALOG WORDING here, renew
   that file (README, "Tagalog voice"). A line without a clip, or no internet, falls back to a device voice: Filipino first, then
   one that reads Tagalog spelling closely (Indonesian, Malay, Spanish), never English. */
(function () {
  'use strict';
  var A = window.CSG && window.CSG._app;
  if (!A) return;
  if (window.IsabellaVoice) return start(window.IsabellaVoice);
  var tagV = document.createElement('script');
  tagV.src = 'https://isaymotion.github.io/isabella-voice/voice.js';
  tagV.onload = function () { if (window.IsabellaVoice) start(window.IsabellaVoice); };
  document.head.appendChild(tagV);

  function start(V) {
  var t = A.t, STR = window.STRINGS || {}, cur = {}, note = {}, synth = window.speechSynthesis || null;
  var CLIPS = 'https://isaymotion.github.io/Tagalog/audio/';
  function ui(k, L) { return (STR[L ? 'tl' : 'en'] || {})[k] || STR.en[k]; }
  function dot(s) { s = String(s || '').trim().replace(/…$/, ':'); return !s || /[.!?:…]["”’)]?$/.test(s) ? s : s + '.'; }
  /* The player turns "0–10" and "=" into English words, so a Tagalog track spells them out first. */
  var LETTER = { A: 'ey', B: 'bi', C: 'si', D: 'di', E: 'i', F: 'ef', G: 'dyi', H: 'eyts', I: 'ay', J: 'dyey', K: 'key', L: 'el', M: 'em', N: 'en', O: 'o', P: 'pi', Q: 'kyu', R: 'ar', S: 'es', T: 'ti', U: 'yu', V: 'bi', W: 'dabol-yu', X: 'eks', Y: 'way', Z: 'zi' };   // as in Usap Tayo: CBT -> si-bi-ti
  function tidy(s, L) {
    if (L) s = s.replace(/(\d)\s*[–-]\s*(?=\d)/g, '$1 hanggang ').replace(/\s=\s/g, ' ay ').replace(/(\d)%/g, '$1 porsiyento').replace(/\s*[↔→]\s*/g, ', ');
    /* The player cuts sentences at a full stop followed by a space. A stop before a closing quote, or inside "0.5", makes it run words together. */
    return s.replace(/([.!?;])([’”")\]]+)(?=\s|$)/g, '$2$1').replace(/(\d)\.(?=\d)/g, L ? '$1 punto ' : '$1 point ').replace(/[.!?;](?=[^\s.!?;])/g, ' ');
  }
  function respell(s) {   // Tagalog only, for the voice and never for the screen; same rules as js/pronounce.js in Usap Tayo
    return s.replace(/(^|[.!?…"“]\s*)I-(?=[a-z])/g, function (m, pre) { return pre.replace(/[.!?…]\s*$/, ', ') + 'i-'; })
      .replace(/\b[A-Z]{2,}\b/g, function (w) { return w.split('').map(function (c) { return LETTER[c]; }).join('-'); }).replace(/…\.$/, '…');
  }

  function blockItems(b, L) {
    function pairLine(h, d) { return d ? dot(h[L]) + ' ' + dot(d[L]) : dot(h[L]); }
    if (b.t === 'items') return b.items.map(function (x) { return pairLine(x.h, x.d); });
    if (b.t === 'flow') return b.steps.map(function (x) { return pairLine(x.h, x.d); }).concat(b.loop ? [ui('pg.loop', L)] : []);
    if (b.t === 'groups') return b.groups.reduce(function (a, g) { return a.concat(g.h ? [dot(g.h[L])] : [], g.items.map(function (x) { return dot(x[L]); })); }, []);
    if (b.t === 'say') return [dot(b.x[L])];
    if (b.t === 'tri') return [dot(b.nodes.map(function (n) { return n.h[L]; }).join(', '))];
    return [];
  }
  function track(id, L) {   // id: "page-3" or "script-3"; L: 0 English, 1 Tagalog
    var m = /^(page|script)-(\d+)$/.exec(id), p = m && A.pageByN(m[2]);
    if (!p) return null;
    var title = ui('ws.page1', L).replace('{n}', p.n) + ': ' + p.title[L], secs = [], key = id + '/' + (L ? 'tl' : 'en');
    function sec(sid, h, items) { secs.push({ id: sid, title: h, items: items.filter(Boolean).map(function (s) { return tidy(s, L); }) }); }
    function script() { sec('script', p.script.h[L], [p.script.x[L]]); }
    if (m[1] === 'script') { if (!p.script) return null; script(); return { key: key, title: title, sections: secs }; }
    sec('top', p.title[L], [dot(p.lead[L])]);
    p.blocks.forEach(function (b, i) {   // the same sections as on the screen
      if (b.h && b.t !== 'tri' && b.t !== 'say') sec('b' + i, b.h[L], blockItems(b, L));
      else { var last = secs[secs.length - 1]; last.items = last.items.concat(blockItems(b, L).map(function (s) { return tidy(s, L); })); }
    });
    if (p.ex) sec('ex', ui('pg.example', L), [dot(p.ex.h[L])].concat(p.ex.rows.map(function (r) { return dot(r[0][L]) + ' ' + dot(r[1][L]); })));
    if (p.script) script();
    sec('notes', ui('pg.points', L), p.notes.map(function (x) { return dot(x[L]); }));
    return { key: key, title: title, sections: secs };
  }
  A.voiceTrack = track;   // used by the checks

  /* ---------- a voice for Tagalog ---------- */
  function tlVoice() {
    var all = synth ? synth.getVoices() : [], near = [/^id/i, /^ms/i, /^es/i], i, v;
    if (!all.length) return { kind: 'unknown', voice: null };   // some Android browsers list no voices: ask for Filipino and let the phone decide
    v = all.filter(function (x) { return /^(fil|tl)\b/i.test(x.lang.replace('_', '-')) || /filipino|tagalog/i.test(x.name); });
    if (v.length) return { kind: 'fil', voice: v.filter(function (x) { return /natural|neural|premium|enhanced|google/i.test(x.name); })[0] || v[0] };
    for (i = 0; i < near.length; i++) { v = all.filter(function (x) { return near[i].test(x.lang); }); if (v.length) return { kind: 'near', voice: v.filter(function (x) { return x.localService; })[0] || v[0] }; }
    return { kind: 'none', voice: null };
  }
  /* The pieces the player will speak, cut the same way as in voice.js: for the recording list and to fetch the next clip early. */
  function pieces(tr) {
    var out = [];
    tr.sections.forEach(function (sec) {
      [sec.title].concat(sec.items).forEach(function (it) {
        var c = '';
        (V.say(it).match(/[^.!?;]+[.!?;]+(?=\s|$)|[^.!?;]+$|[^\s]+/g) || []).forEach(function (p) { if (c && (c + p).length > 200) { out.push(c.trim()); c = ''; } c += p; });
        if (c.trim()) out.push(c.trim());
      });
    });
    return /\/tl$/.test(tr.key) ? out.map(respell) : out;
  }
  A.voicePieces = pieces;
  function clipKey(text) {   // file name of a line in the audio pack: must match js/audio-key.js in Usap Tayo
    var b = new TextEncoder().encode(String(text).normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase());
    return [2166136261, 0x9747b28c].map(function (h) { h >>>= 0; for (var i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 16777619) >>> 0; } return ('0000000' + h.toString(16)).slice(-8); }).join('');
  }
  A.voiceKey = clipKey;
  var player = null, now = null, noClips = false, after = {};   // now: the line being played; noClips: a clip failed, keep one voice for the rest
  function paintNote() { document.querySelectorAll('[data-listen-slot]').forEach(function (s) { var n = note[s.getAttribute('data-listen-slot')], el = s.querySelector('.listen-note'); if (el) el.textContent = n ? t(n) : ''; }); }
  if (synth) {
    var speak = synth.speak, cancel = synth.cancel;
    var deviceTl = function (u) {
      var b = tlVoice(), id = (V.state().key || '').split('/')[0];
      if (b.kind === 'near' || b.kind === 'none') { note = {}; note[id] = 'ls.' + b.kind; paintNote(); }
      if (b.kind === 'none') { if (u.onerror) u.onerror({ error: 'canceled' }); return; }
      u.voice = b.voice; u.lang = b.voice ? b.voice.lang : 'fil-PH'; speak.call(synth, u);
    };
    synth.speak = function (u) {
      if (!/\/tl$/.test(V.state().key || '')) return speak.call(synth, u);
      u.text = respell(u.text);
      if (noClips || navigator.onLine === false) return deviceTl(u);
      var me = now = {};
      function live(fn) { return function (e) { if (now === me) fn(e); }; }
      var fail = live(function () { now = null; noClips = true; deviceTl(u); });
      player = player || new Audio();   // one element reused, so iPhones let the next line start by itself
      player.onplaying = live(function () { if (u.onstart) u.onstart(); });
      player.onended = live(function () { now = null; if (u.onend) u.onend(); });
      player.onerror = fail;
      player.src = CLIPS + clipKey(u.text) + '.mp3';
      player.defaultPlaybackRate = player.playbackRate = Math.max(0.6, Math.min(1.6, u.rate / 0.95));
      var p = player.play();
      if (p && p.catch) p.catch(live(function (e) {
        if (!e || e.name === 'AbortError') return;
        if (e.name === 'NotAllowedError') { now = null; if (u.onerror) u.onerror({ error: 'not-allowed' }); } else fail();
      }));
      if (after[u.text]) fetch(CLIPS + clipKey(after[u.text]) + '.mp3').catch(function () {});   // so the next line follows without a gap
    };
    synth.cancel = function () { now = null; if (player && !player.paused) player.pause(); return cancel.call(synth); };
  }

  V.init({ app: 'cbt3', get: A.store.get, set: A.store.set, tabbar: '.tabbar' });
  var ICON = '<svg class="btn__ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.6 6.5a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
  function label(key) {
    if (cur.key === key) return t(cur.playing ? 'ls.pause' : 'ls.resume');
    return A.clang() !== 'both' ? t('ls.listen') : t(/\/tl$/.test(key) ? 'ls.tl' : 'ls.en');
  }
  A.listenHTML = function (id) {
    var c = A.clang();
    return (c === 'both' ? ['en', 'tl'] : [c]).map(function (L) {
      var key = id + '/' + L;
      return '<button type="button" class="btn listen-btn" data-listen="' + key + '">' + ICON + '<span>' + A.esc(label(key)) + '</span></button>';
    }).join('') + '<span class="listen-note" role="status">' + A.esc(note[id] ? t(note[id]) : '') + '</span>';
  };
  function fill() { document.querySelectorAll('[data-listen-slot]').forEach(function (s) { s.innerHTML = A.listenHTML(s.getAttribute('data-listen-slot')); }); }
  document.addEventListener('isabellavoice', function (e) {
    cur = e.detail;
    var tell = document.querySelector('.iv-t span');   // the player says "Device voice" for anything it did not record itself
    if (tell && now && /Device voice/.test(tell.textContent)) tell.textContent = tell.textContent.replace('Device voice', 'Filipino voice');
    document.querySelectorAll('[data-listen]').forEach(function (b) { var l = label(b.getAttribute('data-listen')), s = b.querySelector('span'); if (s.textContent !== l) s.textContent = l; });
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-listen]');
    if (b) {
      var k = b.getAttribute('data-listen').split('/'), tr = track(k[0], k[1] === 'tl' ? 1 : 0);
      if (cur.key !== tr.key) { note = {}; paintNote(); noClips = false; after = {}; if (k[1] === 'tl') pieces(tr).forEach(function (x, i, all) { after[x] = all[i + 1]; }); }
      V.toggle(tr);
    }
    if (e.target.closest('[data-more="voice"]')) setTimeout(V.settings, 0);
  });
  /* Nothing reads aloud over the patient's screen, the breathing pacer or the meditation timer. */
  window.addEventListener('hashchange', function () { if (V.state().key && /^#\/(present|tools\/(breathe|timer))/.test(location.hash)) V.close(); });
  fill(); A.buildNav();   // the first page and the menu were drawn before the player was in
  }
})();
