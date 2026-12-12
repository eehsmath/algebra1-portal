/* =====================================================================
   STAAR test generator helpers (window.STAARGen)
   ---------------------------------------------------------------------
   A form file can give `generate(R)` instead of a fixed `items` list.
   R is a seeded random source, so the same test code always rebuilds the
   same test: for resuming, for the review screen, and for the teacher.

   Test codes are 6 characters from an alphabet without look-alikes
   (no 0/O, 1/I/L), e.g. "K7Q2M9".
   ===================================================================== */
(function () {
  'use strict';
  var ALPHA = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

  function newCode() {
    var s = '', buf = new Uint32Array(6);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(buf);
    else for (var i = 0; i < 6; i++) buf[i] = Math.floor(Math.random() * 4294967296);
    for (var j = 0; j < 6; j++) s += ALPHA[buf[j] % ALPHA.length];
    return s;
  }
  function cleanCode(s) {
    s = String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
    return /^[0-9A-Z]{4,12}$/.test(s) ? s : null;
  }

  /* xmur3 string hash -> mulberry32 generator */
  function rng(seed) {
    var h = 1779033703 ^ seed.length;
    for (var i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909);
    var a = (h ^= h >>> 16) >>> 0;
    function next() {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    var R = {
      next: next,
      int: function (lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); },
      nz: function (lo, hi) { var v; do { v = R.int(lo, hi); } while (v === 0); return v; },
      pick: function (arr) { return arr[Math.floor(next() * arr.length)]; },
      sign: function () { return next() < 0.5 ? -1 : 1; },
      chance: function (p) { return next() < p; },
      shuffle: function (arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(next() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
    };
    return R;
  }

  /* ---------- number formatting ---------- */
  var MINUS = '−';
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function num(n) {                 // 3, −2, 0.5, 1,250 (no trailing zeros)
    var r = Math.round(n * 10000) / 10000;
    var s = Math.abs(r) >= 10000 ? Math.abs(r).toLocaleString('en-US', { maximumFractionDigits: 4 }) : String(Math.abs(r));
    return (r < 0 ? MINUS : '') + s;
  }
  function money(n) { return '$' + (Math.abs(n - Math.round(n)) < 1e-9 ? Math.round(n).toLocaleString('en-US') : n.toFixed(2)); }
  function frac(n, d, plain) {      // reduced fraction as HTML (or plain text "−3/2")
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d); n /= g; d /= g;
    if (d === 1) return num(n);
    var neg = n < 0; n = Math.abs(n);
    if (plain) return (neg ? MINUS : '') + n + '/' + d;
    return (neg ? MINUS : '') + '<span class="frac"><span>' + n + '</span><span>' + d + '</span></span>';
  }
  function m(s) { return '<span class="m">' + s + '</span>'; }
  var X = '<i>x</i>', Y = '<i>y</i>';
  function v(name) { return '<i>' + name + '</i>'; }
  function sup(e) { return '<sup>' + num(e) + '</sup>'; }

  /* terms: coef·var with sign handling.  first=true gives the leading term
     ("−3x", "x"); otherwise " + 3x" / " − x".  var '' means a constant. */
  function term(c, vr, first, coefHtml) {
    if (c === 0) return '';
    var abs = Math.abs(c), body;
    if (coefHtml != null) body = coefHtml + vr;
    else body = (vr && abs === 1) ? vr : num(abs) + (vr || '');
    if (first) return (c < 0 ? MINUS : '') + body;
    return (c < 0 ? ' ' + MINUS + ' ' : ' + ') + body;
  }
  /* polynomial a·x² + b·x + c (any of them may be 0) */
  function poly(a, b, c, vr) {
    vr = vr || X;
    var parts = [[a, vr + '<sup>2</sup>'], [b, vr], [c, '']], s = '';
    parts.forEach(function (p) { if (p[0] !== 0) s += term(p[0], p[1], s === ''); });
    return s || '0';
  }
  /* linear  m·x + b  with a fractional slope p/q */
  function linear(p, q, b, vr) {
    vr = vr || X;
    var s = '';
    if (p !== 0) {
      var g = gcd(p, q); p /= g; q /= g; if (q < 0) { p = -p; q = -q; }
      s = q === 1 ? term(p, vr, true) : (p < 0 ? MINUS : '') + frac(Math.abs(p), q) + vr;
    }
    if (b !== 0) s += term(b, '', s === '');
    return s || '0';
  }
  /* binomial (p·x + q) */
  function binom(p, q, vr) { return '(' + term(p, vr || X, true) + term(q, '', false) + ')'; }

  /* ---------- multiple choice ---------- */
  /* correct + wrong answers (HTML strings) -> {choices, answer}.  Wrong
     answers equal to the correct one or to each other are dropped, then
     `extra` fills the list back up to n. */
  function mc(R, correct, wrong, extra, n) {
    n = n || 4;
    var seen = {}, list = [correct];
    seen[plain(correct)] = true;
    (wrong || []).concat(extra || []).forEach(function (w) {
      if (list.length >= n || w == null) return;
      var k = plain(w); if (seen[k]) return; seen[k] = true; list.push(w);
    });
    if (list.length < n) throw new Error('mc: not enough distinct choices');
    var order = R.shuffle(list.map(function (_, i) { return i; }));
    return { choices: order.map(function (i) { return list[i]; }), answer: order.indexOf(0) };
  }
  function plain(html) {
    return String(html)
      .replace(/<span class="frac"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, '($1)/($2)')
      .replace(/<sup>(.*?)<\/sup>/g, '^$1')
      .replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  }
  function letter(i) { return 'ABCDEFGH'[i]; }

  window.STAARGen = {
    newCode: newCode, cleanCode: cleanCode, rng: rng,
    gcd: gcd, num: num, money: money, frac: frac, m: m, X: X, Y: Y, v: v, sup: sup,
    term: term, poly: poly, linear: linear, binom: binom, mc: mc, plain: plain, letter: letter, MINUS: MINUS
  };
})();
