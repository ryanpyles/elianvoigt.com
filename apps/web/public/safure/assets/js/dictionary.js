/* Safure–English dictionary. Loads assets/data/dictionary.json and renders
   entries in batches. Siratu is set with the shipped fonts from romanization. */
(function () {
  'use strict';
  var PN = ['verb', 'doer', 'result', 'place', 'tool', 'idea', 'quality', 'instance'];
  var ORDER = 'p b m f v w t d n þ l r s z š ž č j k g q h ħ a i e è u o ò'.split(' ');
  var CONS = ORDER.slice(0, 23);
  var BATCH = 40;

  var state = { tab: 'roots', dir: 'v', reg: 'f', q: '', fld: '', org: '', letter: '' };
  var data = null, hits = [], shown = 0;

  var $ = function (id) { return document.getElementById(id); };
  var list = $('list'), count = $('count'), more = $('more');

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  // Romanized input variants: ch sh zh th hh, and accents dropped by keyboards.
  function norm(s) {
    return s.toLowerCase().trim()
      .replace(/ch/g, 'č').replace(/sh/g, 'š').replace(/zh/g, 'ž').replace(/th/g, 'þ').replace(/hh/g, 'ħ');
  }
  function fold(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }
  function siratu(w) { return w.replace(/-/g, ''); }
  function sxClass() { return 'sxb ' + state.dir + (state.reg === 'c' ? ' c' : ''); }

  function rootKey(R) { return R.replace(/-/g, '').toLowerCase(); }
  function firstLetter(s) {
    var t = s.toLowerCase().replace(/^-/, '');
    return t.charAt(0);
  }

  function index() {
    data.roots.forEach(function (r) {
      var sx = [r[0].toLowerCase(), rootKey(r[0])];
      var en = [r[1]];
      r[5].forEach(function (f) { sx.push(f[0].replace(/-/g, '')); if (f[1]) en.push(f[1]); });
      r[6].forEach(function (e) { sx.push(e[0]); en.push(e[1]); });
      r.sx = sx.join(' '); r.en = fold(en.join(' | ')); r.letter = firstLetter(rootKey(r[0]));
    });
    data.words.forEach(function (w) {
      w.sx = (/^[A-ZÈÒÞČĦŠŽ]/.test(w[0]) ? w[0] : w[0].toLowerCase()).replace(/-/g, '').replace(/ /g, ' '); w.en = fold(w[1] + ' | ' + w[5]); w.letter = firstLetter(w[0]);
    });
    data.plain = data.words.filter(function (w) { return w[3] !== 'country'; });
    data.countries = data.words.filter(function (w) { return w[3] === 'country'; })
      .sort(function (a, b) { return a[1].localeCompare(b[1], 'en'); });
  }

  function matches(item) {
    if (state.fld && item[2] !== state.fld) return false;
    if (state.org !== '' && String(state.tab === 'roots' ? item[3] : item[4]) !== state.org) return false;
    if (state.letter && item.letter !== state.letter) return false;
    if (!state.q) return true;
    var q = norm(state.q), f = fold(state.q.trim()), raw = state.q.toLowerCase().trim();
    var toks = item.sx.split(' ');
    for (var i = 0; i < toks.length; i++) {
      if (toks[i].indexOf(q) === 0 || toks[i].indexOf(raw) === 0 || fold(toks[i]).indexOf(f) === 0) return true;
    }
    var re = new RegExp('(^|[^a-z])' + f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    return re.test(item.en);
  }

  function hl(text) {
    if (!state.q) return esc(text);
    var f = state.q.trim();
    if (f.length < 2) return esc(text);
    var i = fold(text).indexOf(fold(f));
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + f.length)) + '</mark>' + esc(text.slice(i + f.length));
  }

  function rootHTML(r) {
    var id = 'r-' + rootKey(r[0]);
    var sx = r[5].map(function (f) {
      return '<span' + (f[2] === 'r' ? ' class="x"' : '') + '>' + esc(siratu(f[0])) + '</span>';
    }).join('<br>');
    var rows = r[5].map(function (f, i) {
      var reg = f[2] === 'r';
      return '<tr' + (reg ? ' class="r"' : '') + '><td class="pn">' + PN[i] + '</td><td class="w">' + hl(f[0]) +
        '</td><td class="g">' + (reg ? 'regular' : hl(f[1])) + '</td></tr>';
    }).join('');
    var ext = r[6].length ? '<p class="ext">Also: ' + r[6].map(function (e) {
      return '<i>' + esc(e[0]) + '</i> ' + hl(e[1]);
    }).join(' · ') + '</p>' : '';
    var org = r[3]
      ? '<span class="tag n">New</span>' + (r[4] ? 'Shaped on ' + esc(r[4].replace(/^([^:]+): /, '$1 ')) : 'Coined for Safure')
      : '<span class="tag">Established</span>' + (r[4] ? 'Modelled on ' + esc(r[4]) : 'From the grammar and texts');
    return '<article class="ent" id="' + id + '"><div><h3><span class="rt">' + esc(r[0]) + '</span>' + hl(r[1]) +
      '</h3><p class="org">' + org + ' · ' + esc(r[2]) + '</p><table class="pf">' + rows + '</table>' + ext +
      '</div><div class="sxbw"><div class="' + sxClass() + '" aria-hidden="true">' + sx + '</div></div></article>';
  }

  function countryHTML(w) {
    return '<article class="wrow" id="c-' + encodeURIComponent(w[1]) + '"><div class="' + sxClass() + '" aria-hidden="true">' +
      esc(w[0]) + '</div><div><h3>' + hl(w[0]) + '</h3><p class="g">' + hl(w[1]) + '</p><p class="meta">' + esc(w[5]) + '</p></div></article>';
  }

  function wordHTML(w) {
    var org = w[4] ? '<span class="tag n">New</span>' + (w[5] ? 'Shaped on ' + esc(w[5].replace(/^([^:]+): /, '$1 ')) : 'Coined for Safure') : '<span class="tag">Established</span>';
    var kind = { primitive: 'primitive', 'function': 'function word', number: 'number', phrase: 'phrase', derived: 'derived form', compound: 'compound', loan: 'loan word', 'loan-coast': 'loan word (Coast)', 'loan-upland': 'loan word (Upland)', name: 'name' }[w[3]] || w[3];
    return '<article class="wrow" id="w-' + encodeURIComponent(w[0]) + '"><div class="' + sxClass() + '" aria-hidden="true">' +
      esc(siratu(w[0])) + '</div><div><h3>' + hl(w[0]) + '</h3><p class="g">' + hl(w[1]) + '</p><p class="meta">' + org +
      ' · ' + esc(w[2]) + ' · ' + kind + '</p></div></article>';
  }

  function poolFor(tab) {
    if (tab === 'roots') return data.roots;
    if (tab === 'countries') return data.countries;
    return data.plain;
  }

  function renderMore() {
    var src = hits.slice(shown, shown + BATCH);
    var html = src.map(state.tab === 'roots' ? rootHTML : state.tab === 'countries' ? countryHTML : wordHTML).join('');
    list.insertAdjacentHTML('beforeend', html);
    shown += src.length;
  }

  function run() {
    var pool = poolFor(state.tab);
    hits = pool.filter(matches);
    if (state.q) {
      var q = norm(state.q), f = fold(state.q.trim());
      var score = function (x) {
        var toks = x.sx.split(' ');
        if (toks.indexOf(q) !== -1) return 0;
        var head = fold(state.tab === 'roots' ? x[1] : x[1]);
        var heads = head.split(/[;,] */);
        for (var i = 0; i < heads.length; i++) {
          var h = heads[i].replace(/^(be|a|an|the|to) /, '');
          if (h === f || heads[i] === f) return 1;
          if (h.indexOf(f + ' ') === 0) return 2;
        }
        if (state.tab === 'roots') {
          for (var j = 0; j < x[5].length; j++) {
            if (x[5][j][2] !== 'r' && fold(x[5][j][1]).split(/[;,] */).indexOf(f) !== -1) return 3;
          }
        }
        return 4;
      };
      hits = hits.map(function (x, i) { return [score(x), i, x]; })
        .sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; })
        .map(function (a) { return a[2]; });
    }
    shown = 0; list.innerHTML = '';
    var noun = state.tab === 'roots' ? (hits.length === 1 ? 'root' : 'roots') : state.tab === 'countries' ? (hits.length === 1 ? 'country' : 'countries') : (hits.length === 1 ? 'word' : 'words');
    count.textContent = hits.length ? hits.length.toLocaleString('en') + ' ' + noun + (state.tab === 'roots' ? ', ' + (hits.length * 8).toLocaleString('en') + ' pattern words' : '') : 'No matches. Try the other section, or fewer letters.';
    renderMore();
    var p = new URLSearchParams();
    if (state.q) p.set('q', state.q);
    if (state.tab !== 'roots') p.set('t', state.tab);
    var qs = p.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  }

  function restyle() {
    Array.prototype.forEach.call(list.querySelectorAll('.sxb'), function (el) { el.className = sxClass(); });
  }

  function fields() {
    var sel = $('fld'), cur = sel.value, set = {};
    poolFor(state.tab).forEach(function (x) { set[x[2]] = (set[x[2]] || 0) + 1; });
    sel.innerHTML = '<option value="">All fields</option>' + Object.keys(set).sort().map(function (k) {
      return '<option value="' + esc(k) + '">' + esc(k) + ' (' + set[k] + ')</option>';
    }).join('');
    sel.value = set[cur] ? cur : ''; state.fld = sel.value;
  }

  function letters() {
    var box = $('letters');
    var ls = state.tab === 'roots' ? CONS : ORDER;
    box.innerHTML = '<button type="button" data-l="" aria-pressed="' + (!state.letter) + '">All</button>' +
      ls.map(function (l) { return '<button type="button" data-l="' + l + '" aria-pressed="' + (state.letter === l) + '">' + l + '</button>'; }).join('');
  }

  function seg(group, fn) {
    var bs = document.querySelectorAll('[data-g="' + group + '"] button');
    Array.prototype.forEach.call(bs, function (b) {
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(bs, function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true'); fn(b.getAttribute('data-v'));
      });
    });
  }
  function press(group, v) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-g="' + group + '"] button'), function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === v));
    });
  }

  function wire() {
    var t;
    $('q').addEventListener('input', function (e) { clearTimeout(t); t = setTimeout(function () { state.q = e.target.value; run(); }, 160); });
    $('fld').addEventListener('change', function (e) { state.fld = e.target.value; run(); });
    $('org').addEventListener('change', function (e) { state.org = e.target.value; run(); });
    $('letters').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      state.letter = b.getAttribute('data-l'); letters(); run();
    });
    seg('tab', function (v) { state.tab = v; state.letter = ''; fields(); letters(); run(); });
    seg('dir', function (v) { state.dir = v; restyle(); });
    seg('reg', function (v) { state.reg = v; restyle(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        if (es[0].isIntersecting && shown < hits.length) renderMore();
      }, { rootMargin: '600px 0px' }).observe(more);
    } else {
      window.addEventListener('scroll', function () {
        if (shown < hits.length && more.getBoundingClientRect().top < innerHeight + 600) renderMore();
      });
    }
  }

  function boot() {
    var p = new URLSearchParams(location.search);
    state.q = p.get('q') || '';
    var t0 = p.get('t'); if (t0 === 'words' || t0 === 'countries') { state.tab = t0; press('tab', t0); }
    $('q').value = state.q;
    // A link to #r-sfr opens that root directly.
    var h = location.hash.match(/^#r-(.+)$/);
    if (h && !state.q) { state.q = decodeURIComponent(h[1]).split('').join('-'); $('q').value = state.q; }
    fields(); letters(); wire(); run();
    if (h) { var el = document.getElementById('r-' + h[1]); if (el) el.scrollIntoView(); }
  }

  fetch('assets/data/dictionary.json').then(function (r) { return r.json(); }).then(function (d) {
    data = d; index(); boot();
  }).catch(function () {
    count.textContent = 'The dictionary could not be loaded. The data is at assets/data/dictionary.json.';
  });
})();
