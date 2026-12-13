/* =====================================================================
   STAAR practice test player
   ---------------------------------------------------------------------
   One engine for every tier and length. A form file (forms/*.js) calls
   STAAR.form({...}) to register its items; test.html?form=<id> runs it.

   ITEM TYPES (item.type)                 RESPONSE SHAPE (state.ans[i])
     mc       multiple choice              choice index
     multi    multiselect                  [indexes]
     dnd      drag and drop                [tile index per slot] (null = empty)
     inline   inline choice (drop-downs)   [option index per menu]
     eq       equation editor (typed)      string
     graph    graph a line / inequality    {pts:[[x,y],[x,y]], dash:bool, shade:[x,y]|null}
     hot      hot spot on a graph          hot id
     grid     match table grid             [column index per row]

   Every item also carries:  id, se ('A.11B'), cat (1-5), pts (1|2),
   stem (HTML), optional stim (HTML string or {graph:spec}), and for the
   review screen: hint (string), steps ([..]), desmos ([..]), key (HTML
   describing the correct answer).

   SCORING. 1-point items are all-or-nothing. 2-point items earn 2 for a
   fully correct response and 1 when exactly one part is wrong (one slot,
   one menu, one row, or for multiselect one correct choice missed and at
   most one wrong choice picked) — an approximation of STAAR partial
   credit.

   SAVING. Finished attempts go through Portal.staarRecord() as a small
   summary (score, points by reporting category and by SE) that syncs to
   the teacher sheet. The question-by-question answers stay on this
   device only (DETAIL_KEY) so the sheet record stays small.
   ===================================================================== */
(function () {
  'use strict';

  var FORMS = window.STAAR_FORMS = window.STAAR_FORMS || {};
  var DESMOS_URL = 'https://www.desmos.com/testing/texas/graphing';
  var TIPS_URL = 'ref/desmos-staar-tips.pdf';
  var DETAIL_KEY = 'eehsAlg1.staarDetail.v1';
  var TIERS = {
    approaches: { name: 'Approaches', color: '#9a4a06' },
    meets:      { name: 'Meets',      color: '#1d4ed8' },
    masters:    { name: 'Masters',    color: '#6d28d9' }
  };
  var CATS = [
    'Number & algebraic methods',
    'Describing & graphing linear functions',
    'Writing & solving linear functions',
    'Quadratic functions & equations',
    'Exponential functions & equations'
  ];

  /* ------------------------------------------------------------------ */
  /*  Small helpers                                                      */
  /* ------------------------------------------------------------------ */
  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    if (html != null) n.innerHTML = html;
    return n;
  }
  var SVGNS = 'http://www.w3.org/2000/svg';
  function sv(tag, attrs) {
    var n = document.createElementNS(SVGNS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function minus(n) { return String(n).replace('-', '−'); }
  function fmt(n) {
    if (Math.abs(n - Math.round(n)) < 1e-9) return minus(Math.round(n));
    return minus(Math.round(n * 100) / 100);
  }
  function pct(e, p) { return p ? Math.round(100 * e / p) : 0; }

  /* Math markup helpers for form authors (window.SM). */
  var SM = window.SM = {
    frac: function (a, b) { return '<span class="frac"><span>' + a + '</span><span>' + b + '</span></span>'; },
    rad: function (a) { return '√<span class="rad">' + a + '</span>'; },
    m: function (s) { return '<span class="m">' + s + '</span>'; }
  };

  /* ------------------------------------------------------------------ */
  /*  Expression parser (no eval) — for typed answers and graph plots    */
  /*  Supports + - * / ^ ( ) √, implicit multiplication, x and y.        */
  /* ------------------------------------------------------------------ */
  function normalize(s) {
    return String(s || '')
      .replace(/[−–—]/g, '-').replace(/[×·⋅]/g, '*')
      .replace(/÷/g, '/').replace(/≤/g, '<=').replace(/≥/g, '>=')
      .replace(/\s+/g, '').replace(/sqrt/gi, '√').replace(/X/g, 'x').replace(/Y/g, 'y');
  }
  function tokenize(s) {
    var t = [], i = 0, m;
    while (i < s.length) {
      var c = s[i];
      if ((m = /^\d*\.?\d+/.exec(s.slice(i)))) { t.push({ k: 'n', v: parseFloat(m[0]) }); i += m[0].length; continue; }
      if (c === 'x' || c === 'y') { t.push({ k: 'v', v: c }); i++; continue; }
      if ('+-*/^()√'.indexOf(c) !== -1) { t.push({ k: c }); i++; continue; }
      return null;
    }
    return t;
  }
  function parseExpr(str) {
    var toks = tokenize(normalize(str));
    if (!toks || !toks.length) return null;
    var p = 0;
    function peek() { return toks[p]; }
    function expr() {
      var a = term();
      while (peek() && (peek().k === '+' || peek().k === '-')) {
        var op = toks[p++].k, b = term(), x = a;
        a = op === '+' ? (function (x, b) { return function (v) { return x(v) + b(v); }; })(x, b)
                       : (function (x, b) { return function (v) { return x(v) - b(v); }; })(x, b);
      }
      return a;
    }
    function startsFactor(t) { return t && (t.k === 'n' || t.k === 'v' || t.k === '(' || t.k === '√'); }
    function term() {
      var a = unary();
      for (;;) {
        var t = peek();
        if (t && (t.k === '*' || t.k === '/')) {
          p++; var b = unary(), x = a;
          a = t.k === '*' ? (function (x, b) { return function (v) { return x(v) * b(v); }; })(x, b)
                          : (function (x, b) { return function (v) { return x(v) / b(v); }; })(x, b);
        } else if (startsFactor(t)) {
          var b2 = pow(), x2 = a;
          a = (function (x, b) { return function (v) { return x(v) * b(v); }; })(x2, b2);
        } else break;
      }
      return a;
    }
    function unary() {
      if (peek() && peek().k === '-') { p++; var a = unary(); return function (v) { return -a(v); }; }
      if (peek() && peek().k === '+') { p++; return unary(); }
      return pow();
    }
    function pow() {
      var a = atom();
      if (peek() && peek().k === '^') { p++; var b = unary(); return function (v) { return Math.pow(a(v), b(v)); }; }
      return a;
    }
    function atom() {
      var t = toks[p++];
      if (!t) throw 0;
      if (t.k === 'n') return function () { return t.v; };
      if (t.k === 'v') return function (v) { return v[t.v]; };
      if (t.k === '√') { var a = pow(); return function (v) { return Math.sqrt(a(v)); }; }
      if (t.k === '(') { var e = expr(); if (!peek() || peek().k !== ')') throw 0; p++; return e; }
      throw 0;
    }
    try { var f = expr(); if (p !== toks.length) return null; return f; } catch (e) { return null; }
  }
  var SAMPLE = [-2.7, -1.3, 0.4, 1.9, 3.1];
  function sameFn(f, g) {
    for (var i = 0; i < SAMPLE.length; i++) {
      var a = f({ x: SAMPLE[i], y: 0.7 }), b = g({ x: SAMPLE[i], y: 0.7 });
      if (!isFinite(a) || !isFinite(b) || Math.abs(a - b) > 1e-6 * Math.max(1, Math.abs(b))) return false;
    }
    return true;
  }
  /* Grade a typed response against item.answer:
       {kind:'num', value:n}         "5", "x = 5", "10/2"
       {kind:'expr', expr:'...'}     any equivalent expression in x
       {kind:'eq', expr:'...'}       "y = <equivalent expression>" (either side) */
  function gradeTyped(resp, ans) {
    var s = normalize(resp);
    if (!s) return false;
    if (ans.kind === 'num') {
      var rhs = s.indexOf('=') !== -1 ? s.split('=').pop() : s;
      var f = parseExpr(rhs);
      if (!f) return false;
      var v = f({ x: NaN, y: NaN });
      return isFinite(v) && Math.abs(v - ans.value) < 1e-6 * Math.max(1, Math.abs(ans.value));
    }
    var target = parseExpr(ans.expr);
    if (ans.kind === 'expr') { var g = parseExpr(s); return !!(g && sameFn(g, target)); }
    if (ans.kind === 'eq') {
      var parts = s.split('=');
      if (parts.length !== 2) return false;
      var side = parts[0] === 'y' ? parts[1] : (parts[1] === 'y' ? parts[0] : null);
      var h = side && parseExpr(side);
      return !!(h && sameFn(h, target));
    }
    return false;
  }

  /* ------------------------------------------------------------------ */
  /*  Graph component (SVG)                                              */
  /*  spec: {x:[min,max], y:[min,max], xs:step, ys:step, xt/yt: label    */
  /*         every n steps, xl/yl: axis titles, fns:[{f:'expr'|fn,       */
  /*         dom:[a,b], dash}], pts:[{x,y,open}], hots:[{id,x,y}],       */
  /*         shade:{f, above, dash}}                                     */
  /* ------------------------------------------------------------------ */
  function makeGraph(spec, opts) {
    opts = opts || {};
    var W = spec.w || 440, H = spec.h || 440;
    var padL = spec.xl || spec.yl ? 56 : 30, padB = spec.xl ? 50 : 28, padT = 14, padR = 16;
    var x0 = spec.x[0], x1 = spec.x[1], y0 = spec.y[0], y1 = spec.y[1];
    var xs = spec.xs || 1, ys = spec.ys || 1;
    function X(x) { return padL + (x - x0) / (x1 - x0) * W; }
    function Y(y) { return padT + (y1 - y) / (y1 - y0) * H; }
    function invX(px) { return x0 + (px - padL) / W * (x1 - x0); }
    function invY(py) { return y1 - (py - padT) / H * (y1 - y0); }
    var svg = sv('svg', { viewBox: '0 0 ' + (W + padL + padR) + ' ' + (H + padT + padB), width: W + padL + padR, height: H + padT + padB, 'class': 'graph', role: 'img', 'aria-label': spec.alt || 'Coordinate grid' });
    var g = sv('g'); svg.appendChild(g);
    var i, v;
    for (v = Math.ceil(x0 / xs) * xs; v <= x1 + 1e-9; v += xs) g.appendChild(sv('line', { x1: X(v), y1: Y(y0), x2: X(v), y2: Y(y1), 'class': 'gl' }));
    for (v = Math.ceil(y0 / ys) * ys; v <= y1 + 1e-9; v += ys) g.appendChild(sv('line', { x1: X(x0), y1: Y(v), x2: X(x1), y2: Y(v), 'class': 'gl' }));
    var axY = (y0 <= 0 && y1 >= 0) ? 0 : y0, axX = (x0 <= 0 && x1 >= 0) ? 0 : x0;
    g.appendChild(sv('line', { x1: X(x0), y1: Y(axY), x2: X(x1), y2: Y(axY), 'class': 'ax' }));
    g.appendChild(sv('line', { x1: X(axX), y1: Y(y0), x2: X(axX), y2: Y(y1), 'class': 'ax' }));
    var xt = (spec.xt || (x1 - x0 > 12 ? 2 : 1)) * xs, yt = (spec.yt || (y1 - y0 > 12 ? 2 : 1)) * ys;
    for (v = Math.ceil(x0 / xt) * xt; v <= x1 + 1e-9; v += xt) {
      if (Math.abs(v) < 1e-9 && axX === 0 && axY === 0) continue;
      var tx = sv('text', { x: X(v), y: Y(axY) + 17, 'class': 'tk', 'text-anchor': 'middle' }); tx.textContent = fmt(v); g.appendChild(tx);
    }
    for (v = Math.ceil(y0 / yt) * yt; v <= y1 + 1e-9; v += yt) {
      if (Math.abs(v) < 1e-9 && axX === 0 && axY === 0) continue;
      var ty = sv('text', { x: X(axX) - 6, y: Y(v) + 4, 'class': 'tk', 'text-anchor': 'end' }); ty.textContent = fmt(v); g.appendChild(ty);
    }
    if (axX === 0 && axY === 0) { var o = sv('text', { x: X(0) - 6, y: Y(0) + 16, 'class': 'tk', 'text-anchor': 'end' }); o.textContent = '0'; g.appendChild(o); }
    if (spec.xl) { var a1 = sv('text', { x: padL + W / 2, y: padT + H + 44, 'class': 'tk', 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700 }); a1.textContent = spec.xl; g.appendChild(a1); }
    if (spec.yl) { var a2 = sv('text', { x: 16, y: padT + H / 2, 'class': 'tk', 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 700, transform: 'rotate(-90 16 ' + (padT + H / 2) + ')' }); a2.textContent = spec.yl; g.appendChild(a2); }

    var layer = sv('g'); svg.appendChild(layer);
    function fnOf(f) { if (typeof f === 'function') return f; var p = parseExpr(f); return function (x) { return p ? p({ x: x, y: 0 }) : NaN; }; }
    function plot(f, dom, dash, cls) {
      var fx = fnOf(f), a = dom ? Math.max(dom[0], x0) : x0, b = dom ? Math.min(dom[1], x1) : x1;
      var d = '', pen = false, N = 240;
      for (i = 0; i <= N; i++) {
        var x = a + (b - a) * i / N, y = fx(x);
        if (!isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ',' + Y(y).toFixed(1); pen = true;
      }
      var path = sv('path', { d: d, 'class': cls || 'fn' });
      if (dash) path.setAttribute('stroke-dasharray', '10 7');
      layer.appendChild(path);
      return path;
    }
    function shadeLinear(f, above, color) {
      var fx = fnOf(f);
      var pts = [[X(x0), Y(fx(x0))], [X(x1), Y(fx(x1))]];
      var edge = above ? Y(y1 + (y1 - y0) * 3) : Y(y0 - (y1 - y0) * 3);
      var poly = sv('polygon', { points: pts[0].join(',') + ' ' + pts[1].join(',') + ' ' + X(x1) + ',' + edge + ' ' + X(x0) + ',' + edge, fill: color || '#1a6a85', 'fill-opacity': '0.18' });
      return poly;
    }
    var clip = sv('clipPath', { id: 'clip' + Math.random().toString(36).slice(2) });
    clip.appendChild(sv('rect', { x: padL, y: padT, width: W, height: H }));
    svg.insertBefore(clip, svg.firstChild);
    layer.setAttribute('clip-path', 'url(#' + clip.id + ')');

    if (spec.shade) layer.appendChild(shadeLinear(spec.shade.f, spec.shade.above));
    (spec.fns || []).forEach(function (fn) { plot(fn.f, fn.dom, fn.dash); });
    (spec.pts || []).forEach(function (p) {
      layer.appendChild(sv('circle', { cx: X(p.x), cy: Y(p.y), r: 5.5, fill: p.open ? '#fff' : '#1a6a85', stroke: '#1a6a85', 'stroke-width': 2.5 }));
    });
    var top = sv('g'); svg.appendChild(top);
    return { svg: svg, X: X, Y: Y, invX: invX, invY: invY, layer: layer, top: top, plot: plot, shadeLinear: shadeLinear, spec: spec,
             box: { x0: x0, x1: x1, y0: y0, y1: y1, padL: padL, padT: padT, W: W, H: H } };
  }
  function svgPoint(svg, evt) {
    var pt = svg.createSVGPoint(); pt.x = evt.clientX; pt.y = evt.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  }

  /* ------------------------------------------------------------------ */
  /*  Domain & Range tool — draggable bands on both axes (the Domain/    */
  /*  Range Lab's band, laid over any graph in a question).              */
  /*  End types cycle on tap: closed -> open -> arrow (no end) -> closed */
  /* ------------------------------------------------------------------ */
  function drDefault(G) {
    var b = G.box, sx = G.spec.xs || 1, sy = G.spec.ys || 1;
    function snapIn(v, s) { return Math.round(v / s) * s; }
    return {
      x: { lo: snapIn(b.x0 + (b.x1 - b.x0) * 0.3, sx), hi: snapIn(b.x0 + (b.x1 - b.x0) * 0.6, sx), lt: 'closed', ht: 'closed' },
      y: { lo: snapIn(b.y0 + (b.y1 - b.y0) * 0.3, sy), hi: snapIn(b.y0 + (b.y1 - b.y0) * 0.6, sy), lt: 'closed', ht: 'closed' }
    };
  }
  function drText(axis, band) {
    var v = axis, lo = band.lo, hi = band.hi, L = band.lt, Hh = band.ht;
    if (L === 'inf' && Hh === 'inf') return 'all real numbers';
    if (L === 'inf') return v + (Hh === 'closed' ? ' ≤ ' : ' < ') + fmt(hi);
    if (Hh === 'inf') return v + (L === 'closed' ? ' ≥ ' : ' > ') + fmt(lo);
    if (Math.abs(lo - hi) < 1e-9 && L === 'closed' && Hh === 'closed') return v + ' = ' + fmt(lo);
    return fmt(lo) + (L === 'closed' ? ' ≤ ' : ' < ') + v + (Hh === 'closed' ? ' ≤ ' : ' < ') + fmt(hi);
  }
  function attachDR(G, dr, onChange, readout) {
    var grp = sv('g'); G.top.appendChild(grp);
    var b = G.box, color = '#e0335a';
    var axY = (b.y0 <= 0 && b.y1 >= 0) ? 0 : b.y0, axX = (b.x0 <= 0 && b.x1 >= 0) ? 0 : b.x0;
    function draw() {
      while (grp.firstChild) grp.removeChild(grp.firstChild);
      ['x', 'y'].forEach(function (ax) {
        var band = dr[ax], isX = ax === 'x';
        var lo = band.lt === 'inf' ? (isX ? b.x0 : b.y0) : band.lo, hi = band.ht === 'inf' ? (isX ? b.x1 : b.y1) : band.hi;
        var p1 = isX ? [G.X(lo), G.Y(axY)] : [G.X(axX), G.Y(lo)], p2 = isX ? [G.X(hi), G.Y(axY)] : [G.X(axX), G.Y(hi)];
        grp.appendChild(sv('rect', isX ? { x: Math.min(p1[0], p2[0]), y: p1[1] - 11, width: Math.abs(p2[0] - p1[0]), height: 22, fill: color, 'fill-opacity': .16 }
                                       : { x: p1[0] - 11, y: Math.min(p1[1], p2[1]), width: 22, height: Math.abs(p2[1] - p1[1]), fill: color, 'fill-opacity': .16 }));
        grp.appendChild(sv('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: color, 'stroke-width': 5 }));
        [['lo', 'lt', p1, -1], ['hi', 'ht', p2, 1]].forEach(function (e) {
          var type = band[e[1]], p = e[2], h;
          if (type === 'inf') {
            h = sv('path', { d: isX ? ('M' + (p[0] - e[3] * 14) + ',' + (p[1] - 9) + ' L' + p[0] + ',' + p[1] + ' L' + (p[0] - e[3] * 14) + ',' + (p[1] + 9) + ' Z')
                                    : ('M' + (p[0] - 9) + ',' + (p[1] + e[3] * 14) + ' L' + p[0] + ',' + p[1] + ' L' + (p[0] + 9) + ',' + (p[1] + e[3] * 14) + ' Z'), fill: color });
          } else {
            h = sv('circle', { cx: p[0], cy: p[1], r: 9, fill: type === 'closed' ? color : '#fff', stroke: color, 'stroke-width': 3.5 });
          }
          h.setAttribute('class', 'drHandle');
          h.setAttribute('data-ax', ax); h.setAttribute('data-end', e[0]);
          grp.appendChild(h);
          var hit = sv('circle', { cx: p[0], cy: p[1], r: 20, fill: 'transparent', 'class': 'drHandle', 'data-ax': ax, 'data-end': e[0] });
          grp.appendChild(hit);
        });
      });
      if (readout) readout.innerHTML = '<div>Domain: ' + esc(drText('x', dr.x)) + '</div><div>Range: ' + esc(drText('y', dr.y)) + '</div>';
    }
    var drag = null;
    grp.addEventListener('pointerdown', function (e) {
      var t = e.target; if (!t.getAttribute('data-ax')) return;
      e.preventDefault();
      drag = { ax: t.getAttribute('data-ax'), end: t.getAttribute('data-end'), moved: false, sx: e.clientX, sy: e.clientY };
      try { G.svg.setPointerCapture(e.pointerId); } catch (err) {}
    });
    G.svg.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 4) drag.moved = true;
      if (!drag.moved) return;
      var p = svgPoint(G.svg, e), band = dr[drag.ax], isX = drag.ax === 'x';
      var step = (isX ? (G.spec.xs || 1) : (G.spec.ys || 1)) / 2;
      var v = isX ? G.invX(p.x) : G.invY(p.y);
      var lim = isX ? [b.x0, b.x1] : [b.y0, b.y1];
      v = Math.max(lim[0], Math.min(lim[1], Math.round(v / step) * step));
      if (drag.end === 'lo') { band.lo = Math.min(v, band.hi); if (band.lt === 'inf') band.lt = 'closed'; }
      else { band.hi = Math.max(v, band.lo); if (band.ht === 'inf') band.ht = 'closed'; }
      draw();
    });
    function up() {
      if (!drag) return;
      if (!drag.moved) {
        var band = dr[drag.ax], k = drag.end === 'lo' ? 'lt' : 'ht';
        band[k] = band[k] === 'closed' ? 'open' : band[k] === 'open' ? 'inf' : 'closed';
        draw();
      }
      drag = null; onChange();
    }
    G.svg.addEventListener('pointerup', up);
    G.svg.addEventListener('pointercancel', up);
    draw();
  }

  /* ------------------------------------------------------------------ */
  /*  State                                                              */
  /* ------------------------------------------------------------------ */
  var FORM = null, ITEMS = [], S = null, MODE = 'test', REVIEW = null;
  var TOOL = { hl: false, elim: false, dr: false, reader: false };

  function freshState(seed) {
    return { f: FORM.id, seed: seed || null, o: ORDER_V, i: 0, ans: ITEMS.map(function () { return null; }), flags: [], notes: [], hl: {}, elim: {}, dr: {} };
  }
  /* Build the question list. A generated form makes a new test from each
     code; a fixed form ignores the code. */
  /* `ordered` (default true) shows the questions in a shuffled order drawn
     from its own random stream, so the generator's questions are untouched
     and a shared code still gives everyone the same order. Tests saved
     before shuffling existed have no `o` flag and rebuild unshuffled. */
  var ORDER_V = 1;
  function buildItems(seed, ordered) {
    if (!FORM.generate) { ITEMS = FORM.items; return; }
    ITEMS = FORM.generate(window.STAARGen.rng(FORM.id + ':' + seed));
    ITEMS.forEach(function (it, k) { it.id = it.id || (FORM.id + '-' + seed + '-' + (k + 1)); });
    if (ordered !== false) ITEMS = window.STAARGen.rng(FORM.id + ':order:' + seed).shuffle(ITEMS);
  }
  /* Progress saves on this device after every answer. It goes to the
     teacher sheet at most once a minute (and when the tab is hidden, and
     on submit), so a class testing together stays far under the Apps
     Script limit on simultaneous requests. */
  var saveTimer = null, lastPush = 0, PUSH_EVERY = 60000;
  function persist() {
    if (MODE !== 'test') return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      var push = Date.now() - lastPush > PUSH_EVERY;
      if (push) lastPush = Date.now();
      try { window.Portal.staarSaveResume(clone(S), { push: push }); } catch (e) {}
    }, 600);
  }

  /* ------------------------------------------------------------------ */
  /*  Answered? / scoring / text of a response                           */
  /* ------------------------------------------------------------------ */
  function answered(it, r) {
    if (r == null) return false;
    switch (it.type) {
      case 'mc': case 'hot': return true;
      case 'multi': return r.length > 0;
      case 'dnd': case 'inline': case 'grid': return r.some(function (x) { return x != null; });
      case 'eq': return String(r).trim() !== '';
      case 'graph': return window.STAARGraph.answered(it, r);
    }
    return false;
  }
  function partsScore(it, wrong, parts) {
    if (wrong === 0) return it.pts;
    if (it.pts === 2 && parts > 1 && wrong === 1) return 1;
    return 0;
  }
  function scoreItem(it, r) {
    if (!answered(it, r)) return 0;
    var w;
    switch (it.type) {
      case 'mc': return r === it.answer ? it.pts : 0;
      case 'hot': return r === it.answer ? it.pts : 0;
      case 'multi':
        var right = r.filter(function (x) { return it.answer.indexOf(x) !== -1; }).length;
        var wrongPicks = r.length - right, n = it.answer.length;
        if (right === n && wrongPicks === 0) return it.pts;
        if (it.pts === 2 && right === n - 1 && wrongPicks <= 1 && n > 1) return 1;
        return 0;
      case 'dnd':
        w = it.answer.filter(function (a, k) {
          var t = r[k]; if (t == null) return true;
          var accept = Array.isArray(a) ? a : [a];
          return accept.map(String).indexOf(String(it.tiles[t])) === -1;
        }).length;
        return partsScore(it, w, it.answer.length);
      case 'inline': case 'grid':
        w = it.answer.filter(function (a, k) { return r[k] !== a; }).length;
        return partsScore(it, w, it.answer.length);
      case 'eq': return gradeTyped(r, it.answer) ? it.pts : 0;
      case 'graph': return window.STAARGraph.grade(it, r) ? it.pts : 0;
    }
    return 0;
  }
  function gradeGraph(it, r) { return window.STAARGraph.grade(it, r); }
  function responseText(it, r) {
    if (!answered(it, r)) return 'No answer';
    switch (it.type) {
      case 'mc': return 'You chose ' + 'ABCDEFGH'[r] + '.';
      case 'hot': return 'You selected point ' + esc(r) + '.';
      case 'multi': return 'You chose ' + r.slice().sort().map(function (k) { return 'ABCDEFGH'[k]; }).join(', ') + '.';
      case 'eq': return 'You typed: ' + esc(r);
      case 'graph': return window.STAARGraph.describe(it, r);
      case 'dnd': return 'You placed: ' + r.map(function (t) { return t == null ? '(empty)' : it.tiles[t]; }).join(' | ');
      case 'inline': return 'You chose: ' + r.map(function (o, k) { return o == null ? '(blank)' : it.menus[k][o]; }).join(' | ');
      case 'grid': return 'Your rows: ' + r.map(function (c, k) { return (k + 1) + ' → ' + (c == null ? '(blank)' : it.cols[c]); }).join('; ');
    }
    return '';
  }

  /* ------------------------------------------------------------------ */
  /*  Rendering one item                                                 */
  /* ------------------------------------------------------------------ */
  var curGraph = null;   // graph on screen (for the Domain & Range tool)
  function render() {
    var it = ITEMS[S.i], box = $('#item');
    box.innerHTML = '';
    curGraph = null;
    var review = MODE === 'review';
    var r = review ? REVIEW.ans[S.i] : S.ans[S.i];

    var hasStim = !!it.stim;
    var stimPane = null;
    if (hasStim) {
      stimPane = el('section', { 'class': 'pane stim', 'aria-label': 'Information for this question' });
      if (typeof it.stim === 'string') stimPane.appendChild(el('div', { 'class': 'stimText', 'data-hl': 'stim' }, it.stim));
      else if (it.stim.graph) {
        if (it.stim.above) stimPane.appendChild(el('div', { 'class': 'stimText', 'data-hl': 'stimA' }, it.stim.above));
        var G = makeGraph(it.stim.graph);
        stimPane.appendChild(G.svg);
        curGraph = G;
        if (it.stim.below) stimPane.appendChild(el('div', { 'class': 'stimText', 'data-hl': 'stimB' }, it.stim.below));
      }
      box.appendChild(stimPane);
    }

    var q = el('section', { 'class': 'pane q', 'aria-label': 'Question ' + (S.i + 1) });
    q.appendChild(el('div', { 'class': 'qnum' }, (PRAC ? 'Practice question ' + PRAC.n + ' · ' + esc(it.se) : 'Question ' + (S.i + 1) + ' of ' + ITEMS.length) +
      (it.pts > 1 ? ' <span class="qpts">' + it.pts + ' points</span>' : '') +
      (review && !PRAC ? ' <span class="qpts">' + esc(it.se) + ' · Category ' + it.cat + '</span>' : '')));
    if (it.type !== 'inline') q.appendChild(el('div', { 'class': 'stem', 'data-hl': 'stem' }, it.stem));
    if (it.direct) q.appendChild(el('div', { 'class': 'direct' }, it.direct));
    var body = el('div');
    q.appendChild(body);
    box.appendChild(q);

    RENDER[it.type](it, body, r, review, q);

    /* restore highlights */
    var saved = S.hl[S.i];
    if (saved && !review) $all('[data-hl]', box).forEach(function (n) { if (saved[n.getAttribute('data-hl')] != null) n.innerHTML = saved[n.getAttribute('data-hl')]; });

    if (PRAC && !review && PRAC.hintShown && it.hint) q.appendChild(el('div', { 'class': 'pracHint' }, '<b>Hint.</b> ' + it.hint));
    if (review) {
      renderReviewHelp(it, r, q);
      if (curGraph && stimPane) renderTutor(stimPane, q);
    }
    updateNav();
    $('#flagBtn').setAttribute('aria-pressed', S.flags[S.i] ? 'true' : 'false');
    $('#noteText').value = S.notes[S.i] || '';
    window.scrollTo(0, 0);
  }

  function setAns(v) { if (MODE !== 'test' && MODE !== 'practice') return; S.ans[S.i] = v; persist(); updateNav(); }

  var RENDER = {
    mc: function (it, body, r, review) { renderChoices(it, body, r, review, false); },
    multi: function (it, body, r, review) { renderChoices(it, body, r, review, true); },

    hot: function (it, body, r, review) {
      var G = makeGraph(it.graph);
      it.hots.forEach(function (h) {
        var c = sv('circle', { cx: G.X(h.x), cy: G.Y(h.y), r: 11, 'class': 'hot', tabindex: review ? -1 : 0, role: 'button', 'aria-label': 'Point ' + h.id + ' at (' + fmt(h.x) + ', ' + fmt(h.y) + ')' });
        if (r === h.id) c.classList.add('sel');
        if (review) { if (h.id === it.answer) c.classList.add('keyOk'); else if (r === h.id) c.classList.add('keyBad'); }
        else {
          var pick = function () { setAns(h.id); $all('.hot', G.svg).forEach(function (n) { n.classList.remove('sel'); }); c.classList.add('sel'); };
          c.addEventListener('click', pick);
          c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
        }
        G.top.appendChild(c);
      });
      var wrap = el('div', { style: 'display:flex;justify-content:center' }); wrap.appendChild(G.svg);
      body.appendChild(wrap);
    },

    eq: function (it, body, r, review) {
      var wrap = el('div', { 'class': 'eqBox' });
      var lab = el('label', { 'class': 'sr', 'for': 'eqIn' }, 'Your answer');
      var inp = el('input', { 'class': 'eqInput', id: 'eqIn', type: 'text', autocomplete: 'off', spellcheck: 'false', inputmode: 'text' });
      inp.value = r || '';
      if (review) inp.disabled = true;
      inp.addEventListener('input', function () { setAns(inp.value); });
      wrap.appendChild(lab); wrap.appendChild(inp);
      if (!review) {
        var keys = ['7', '8', '9', '+', 'x', '(', ')', '^', '4', '5', '6', '−', 'y', '=', '<', '>', '1', '2', '3', '×', '/', '√', '≤', '≥', '0', '.', '←', 'Clear'];
        var pad = el('div', { 'class': 'keypad', role: 'group', 'aria-label': 'Equation keypad' });
        keys.forEach(function (k) {
          var b = el('button', { type: 'button', 'class': 'key' + (k === 'Clear' ? ' wide' : ''), 'aria-label': k === '←' ? 'Backspace' : k }, esc(k));
          b.addEventListener('click', function () {
            var s = inp.selectionStart != null ? inp.selectionStart : inp.value.length, e2 = inp.selectionEnd != null ? inp.selectionEnd : s;
            if (k === 'Clear') { inp.value = ''; s = 0; }
            else if (k === '←') { if (s === e2 && s > 0) s--; inp.value = inp.value.slice(0, s) + inp.value.slice(e2); }
            else { var ins = k === '√' ? '√(' : k; inp.value = inp.value.slice(0, s) + ins + inp.value.slice(e2); s += ins.length; }
            inp.focus(); inp.setSelectionRange(s, s); setAns(inp.value);
          });
          pad.appendChild(b);
        });
        wrap.appendChild(pad);
      }
      body.appendChild(wrap);
    },

    inline: function (it, body, r, review, q) {
      r = r || it.menus.map(function () { return null; });
      var html = it.stem.replace(/\{\{(\d+)\}\}/g, function (m, k) { return '<span data-menu="' + k + '"></span>'; });
      var stem = el('div', { 'class': 'stem' }, html);
      q.insertBefore(stem, body);
      $all('[data-menu]', stem).forEach(function (spot) {
        var k = +spot.getAttribute('data-menu');
        var s = el('select', { 'class': 'inlineSel', 'aria-label': 'Choice ' + (k + 1) });
        s.appendChild(el('option', { value: '' }, 'Select…'));
        it.menus[k].forEach(function (o, j) { var op = el('option', { value: j }, o); s.appendChild(op); });
        s.value = r[k] == null ? '' : r[k];
        if (review) { s.disabled = true; s.style.borderColor = r[k] === it.answer[k] ? 'var(--ok)' : 'var(--bad)'; }
        s.addEventListener('change', function () { var cur = (S.ans[S.i] || it.menus.map(function () { return null; })).slice(); cur[k] = s.value === '' ? null : +s.value; setAns(cur); });
        spot.appendChild(s);
      });
    },

    grid: function (it, body, r, review) {
      r = r || it.rows.map(function () { return null; });
      var t = el('table', { 'class': 'grid' });
      var head = '<thead><tr><th scope="col">' + (it.corner || '') + '</th>' + it.cols.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead>';
      t.innerHTML = head;
      var tb = el('tbody');
      it.rows.forEach(function (row, k) {
        var tr = el('tr');
        tr.appendChild(el('th', { scope: 'row', style: 'font-weight:400' }, row));
        it.cols.forEach(function (c, j) {
          var td = el('td');
          var b = el('button', { type: 'button', 'class': 'gridCell', role: 'radio', 'aria-checked': r[k] === j ? 'true' : 'false', 'aria-label': 'Row ' + (k + 1) + ': ' + el('div', null, c).textContent }, r[k] === j ? '✓' : '');
          if (review) {
            b.disabled = true;
            if (it.answer[k] === j) td.className = 'keyOk'; else if (r[k] === j) td.className = 'keyBad';
          } else b.addEventListener('click', function () {
            var cur = (S.ans[S.i] || it.rows.map(function () { return null; })).slice(); cur[k] = j; setAns(cur);
            $all('button', tr).forEach(function (x, jj) { x.setAttribute('aria-checked', jj === j ? 'true' : 'false'); x.textContent = jj === j ? '✓' : ''; });
          });
          td.appendChild(b); tr.appendChild(td);
        });
        tb.appendChild(tr);
      });
      t.appendChild(tb);
      body.appendChild(t);
    },

    dnd: function (it, body, r, review) {
      r = (r || it.answer.map(function () { return null; })).slice();
      var tpl = el('div', { 'class': 'dndTemplate' });
      var parts = it.template.split(/(\{\{\d+(?::sup)?\}\})/);
      var picked = null;
      function used(t) { return !it.reuse && r.indexOf(t) !== -1; }
      function commit() { setAns(r.slice()); draw(); }
      var tilesBox = el('div', { 'class': 'tiles', role: 'group', 'aria-label': 'Answer tiles' });
      function draw() {
        tpl.innerHTML = '';
        parts.forEach(function (p) {
          var m = /^\{\{(\d+)(:sup)?\}\}$/.exec(p);
          if (!m) { if (p) tpl.appendChild(el('span', null, p)); return; }
          var k = +m[1];
          var slot = el('button', { type: 'button', 'class': 'slot' + (m[2] ? ' sup' : '') + (r[k] != null ? ' filled' : ''), 'data-slot': k, 'aria-label': 'Box ' + (k + 1) + (r[k] != null ? ', holds ' + el('div', null, it.tiles[r[k]]).textContent : ', empty') }, r[k] != null ? it.tiles[r[k]] : '');
          if (review) {
            slot.disabled = true;
            var acc = Array.isArray(it.answer[k]) ? it.answer[k] : [it.answer[k]];
            slot.style.borderColor = (r[k] != null && acc.map(String).indexOf(String(it.tiles[r[k]])) !== -1) ? 'var(--ok)' : 'var(--bad)';
          } else slot.addEventListener('click', function () {
            if (picked != null) { r[k] = picked; picked = null; commit(); }
            else if (r[k] != null) { r[k] = null; commit(); }
          });
          tpl.appendChild(slot);
        });
        tilesBox.innerHTML = '';
        it.tiles.forEach(function (t, j) {
          var b = el('button', { type: 'button', 'class': 'tile' + (used(j) ? ' used' : '') + (picked === j ? ' picked' : ''), 'data-tile': j }, t);
          if (review || used(j)) b.disabled = true;
          else {
            b.addEventListener('click', function () { if (b._dragged) { b._dragged = false; return; } picked = picked === j ? null : j; draw(); });
            b.addEventListener('pointerdown', function (e) { startDrag(e, b, j); });
          }
          tilesBox.appendChild(b);
        });
      }
      function startDrag(e, b, j) {
        if (e.button && e.button !== 0) return;
        var ghost = null, sx = e.clientX, sy = e.clientY, over = null;
        function mv(ev) {
          if (!ghost && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 6) return;
          if (!ghost) { ghost = b.cloneNode(true); ghost.style.cssText = 'position:fixed;z-index:99;pointer-events:none;opacity:.9;'; document.body.appendChild(ghost); }
          ghost.style.left = (ev.clientX - 30) + 'px'; ghost.style.top = (ev.clientY - 24) + 'px';
          var under = document.elementFromPoint(ev.clientX, ev.clientY);
          var s2 = under && under.closest && under.closest('.slot');
          if (over && over !== s2) over.classList.remove('over');
          over = s2; if (over) over.classList.add('over');
        }
        function upH(ev) {
          document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', upH);
          if (ghost) {
            ghost.remove(); b._dragged = true;
            if (over) { r[+over.getAttribute('data-slot')] = j; picked = null; commit(); }
            setTimeout(function () { b._dragged = false; }, 0);
          }
        }
        document.addEventListener('pointermove', mv); document.addEventListener('pointerup', upH);
      }
      draw();
      body.appendChild(tpl);
      body.appendChild(tilesBox);
      if (!review) body.appendChild(el('div', { 'class': 'graphHelp', style: 'text-align:left;margin-top:10px' }, 'Drag a tile into a box, or tap a tile and then tap a box. Tap a filled box to empty it.'));
    },

    graph: function (it, body, r, review) {
      body.insertAdjacentHTML('beforebegin', window.STAARGraph.directions(it));
      window.STAARGraph.render(it, body, r, review, function (v) {
        if (MODE !== 'test') return;
        S.ans[S.i] = v; persist(); updateNav();
      });
    }
  };

  function renderChoices(it, body, r, review, multi) {
    var list = el('div', { 'class': 'choices', role: multi ? 'group' : 'radiogroup', 'aria-label': 'Answer choices' });
    var elim = S.elim[S.i] || [];
    var sel = multi ? (r || []) : r;
    it.choices.forEach(function (c, k) {
      var on = multi ? sel.indexOf(k) !== -1 : sel === k;
      var b = el('button', { type: 'button', 'class': 'choice' + (multi ? ' multi' : '') + (elim.indexOf(k) !== -1 && !review ? ' struck' : ''), role: multi ? 'checkbox' : 'radio', 'aria-checked': on ? 'true' : 'false' },
        '<span class="bub">' + 'ABCDEFGH'[k] + '</span><span class="choiceTxt" data-hl="c' + k + '">' + c + '</span>');
      if (review) {
        var isKey = multi ? it.answer.indexOf(k) !== -1 : it.answer === k;
        if (isKey) { b.classList.add('keyOk'); b.insertAdjacentHTML('beforeend', '<span class="tag">Correct</span>'); }
        else if (on) { b.classList.add('keyBad'); b.insertAdjacentHTML('beforeend', '<span class="tag">Your answer</span>'); }
        b.disabled = true;
      } else b.addEventListener('click', function () {
        if (TOOL.hl) return;
        if (TOOL.elim) {
          var e2 = (S.elim[S.i] = S.elim[S.i] || []), at = e2.indexOf(k);
          if (at === -1) e2.push(k); else e2.splice(at, 1);
          b.classList.toggle('struck'); persist(); return;
        }
        if (multi) {
          var cur = (S.ans[S.i] || []).slice(), at2 = cur.indexOf(k);
          if (at2 === -1) { if (it.limit && cur.length >= it.limit) return; cur.push(k); } else cur.splice(at2, 1);
          setAns(cur.length ? cur : null);
          b.setAttribute('aria-checked', at2 === -1 ? 'true' : 'false');
        } else {
          setAns(k);
          $all('.choice', list).forEach(function (x, j) { x.setAttribute('aria-checked', j === k ? 'true' : 'false'); });
        }
      });
      list.appendChild(b);
    });
    body.appendChild(list);
  }

  /* Tutor tools — review only, never during a test. The Domain & Range
     tool (from the Domain/Range Lab) is laid over the question's graph,
     with hints for using it. */
  var DR_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 18h18M6 3v18"/><circle cx="10" cy="18" r="2" fill="currentColor"/><circle cx="18" cy="18" r="2"/></svg>';
  function renderTutor(stimPane, q) {
    var box = el('div', { 'class': 'tutor' });
    var head = el('div', { 'class': 'tutorHead' }, '<span class="tutorTag">Tutor tool</span>');
    var btn = el('button', { type: 'button', 'class': 'tutorBtn', 'aria-pressed': TOOL.dr ? 'true' : 'false' }, DR_ICON + 'Domain &amp; Range tool');
    btn.addEventListener('click', function () { TOOL.dr = !TOOL.dr; render(); });
    head.appendChild(btn);
    head.appendChild(el('span', { style: 'font-size:15px;color:#5c1426' }, TOOL.dr ? 'The bands are on the graph.' : 'Lay draggable domain and range bands on the graph.'));
    box.appendChild(head);
    if (TOOL.dr) {
      var dr = S.dr[S.i] || drDefault(curGraph);
      S.dr[S.i] = dr;
      var read = el('div', { 'class': 'drRead', 'aria-live': 'polite' });
      stimPane.appendChild(read);
      attachDR(curGraph, dr, function () {}, read);
      box.appendChild(el('div', { 'class': 'drHints' },
        '<b>How to use it</b><ul>' +
        '<li><b>Domain</b> (the band on the <i>x</i>-axis): drag the ends so the band covers every <i>x</i>-value the graph uses, from left to right.</li>' +
        '<li><b>Range</b> (the band on the <i>y</i>-axis): drag the ends to cover every <i>y</i>-value, from the bottom to the top.</li>' +
        '<li>Tap an end to switch: <b>closed dot</b> (that value is included) \u2192 <b>open dot</b> (not included) \u2192 <b>arrow</b> (keeps going forever).</li>' +
        '<li>For a parabola, the vertex is the highest or lowest point, so it sets one end of the range. Arrows or \u201ccontinues without end\u201d mean that side never stops.</li>' +
        '<li>Read your answer in the pink box under the graph, then compare it to the answer choices.</li></ul>'));
    }
    q.appendChild(box);
  }

  /* Review screen: hint / steps / Desmos tabs under each question */
  function renderReviewHelp(it, r, q) {
    var got = scoreItem(it, r);
    var cls = got === it.pts ? 'ok' : got > 0 ? 'part' : 'bad';
    var line = el('div', { 'class': 'keyLine ' + cls },
      '<b>' + (got === it.pts ? 'Correct' : got > 0 ? 'Partly correct' : 'Not correct') + ' · ' + got + ' of ' + it.pts + ' point' + (it.pts > 1 ? 's' : '') + '.</b> ' +
      responseText(it, r) + (it.key ? '<br>Correct answer: ' + it.key : ''));
    q.appendChild(line);
    var tabs = [['steps', 'Steps'], ['desmos', 'Desmos'], ['hint', 'Hint']].filter(function (t) { return it[t[0]] && it[t[0]].length; });
    if (!tabs.length) return;
    var help = el('div', { 'class': 'help' });
    var bar = el('div', { 'class': 'helpTabs', role: 'tablist' });
    var pane = el('div', { 'class': 'helpBody', role: 'tabpanel' });
    function show(k) {
      $all('button', bar).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-k') === k ? 'true' : 'false'); });
      var v = it[k];
      pane.innerHTML = (Array.isArray(v) ? '<ol>' + v.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' : v) +
        (k === 'desmos' ? '<p class="dsTips"><a href="' + TIPS_URL + '" target="_blank" rel="noopener">Desmos tricks reminder (PDF)</a></p>' : '');
    }
    tabs.forEach(function (t) {
      var b = el('button', { type: 'button', role: 'tab', 'data-k': t[0] }, t[1]);
      b.addEventListener('click', function () { show(t[0]); });
      bar.appendChild(b);
    });
    help.appendChild(bar); help.appendChild(pane);
    q.appendChild(help);
    show(tabs[0][0]);
  }

  /* ------------------------------------------------------------------ */
  /*  Navigation                                                         */
  /* ------------------------------------------------------------------ */
  function updateNav() {
    if (PRAC) { practiceButtons(); return; }
    var nav = $('#qtabs');
    nav.innerHTML = '';
    ITEMS.forEach(function (it, k) {
      var b = el('button', { type: 'button', 'class': 'qtab', 'aria-label': 'Question ' + (k + 1) }, String(k + 1));
      if (MODE === 'review') {
        var g = scoreItem(it, REVIEW.ans[k]);
        b.classList.add(g === it.pts ? 'reviewOk' : g > 0 ? 'reviewPart' : 'reviewBad');
      } else {
        if (answered(it, S.ans[k])) b.classList.add('answered');
        if (S.flags[k]) b.classList.add('flagged');
      }
      if (k === S.i && !$('#item').classList.contains('hidden')) { b.classList.add('current'); b.setAttribute('aria-current', 'step'); }
      b.addEventListener('click', function () { go(k); });
      nav.appendChild(b);
    });
    $('#prevBtn').disabled = S.i === 0;
    $('#nextBtn').textContent = S.i === ITEMS.length - 1 ? (MODE === 'review' ? 'Results' : 'Review') : 'Next';
  }
  function go(k) { showScreen('item'); S.i = k; persist(); render(); }
  function showScreen(which) {
    ['item', 'reviewScreen', 'results', 'gate', 'startScreen'].forEach(function (id) { $('#' + id).classList.toggle('hidden', id !== which); });
    $('#chrome').classList.toggle('hidden', !(which === 'item' || which === 'reviewScreen'));
    $('#footer').classList.toggle('hidden', which !== 'item');
  }

  function openReviewScreen() {
    if (MODE === 'review') { showResults(REVIEW); return; }
    showScreen('reviewScreen');
    var grid = $('#revGrid'); grid.innerHTML = '';
    var un = 0, fl = 0;
    ITEMS.forEach(function (it, k) {
      var a = answered(it, S.ans[k]); if (!a) un++; if (S.flags[k]) fl++;
      var c = el('button', { type: 'button', 'class': 'revCell' + (a ? '' : ' unans') },
        '<b>' + (k + 1) + '</b><br>' + (a ? 'Answered' : 'Not answered') + (S.flags[k] ? ' · Flagged' : ''));
      c.addEventListener('click', function () { go(k); });
      grid.appendChild(c);
    });
    $('#revSummary').textContent = (ITEMS.length - un) + ' of ' + ITEMS.length + ' answered' + (fl ? ', ' + fl + ' flagged' : '') + '.';
    $('#revWarn').textContent = un ? 'You have ' + un + ' unanswered question' + (un > 1 ? 's' : '') + '. Unanswered questions score 0 points.' : '';
    updateNav();
  }

  /* ------------------------------------------------------------------ */
  /*  Submit + results                                                   */
  /* ------------------------------------------------------------------ */
  function summarize(ans) {
    var s = 0, m = 0, c = CATS.map(function () { return [0, 0]; }), se = {};
    ITEMS.forEach(function (it, k) {
      var g = scoreItem(it, ans[k]);
      s += g; m += it.pts;
      c[it.cat - 1][0] += g; c[it.cat - 1][1] += it.pts;
      var e = se[it.se] || (se[it.se] = [0, 0]); e[0] += g; e[1] += it.pts;
    });
    return { s: s, m: m, c: c, se: se };
  }
  function submit() {
    var sum = summarize(S.ans);
    /* se is packed as "12B:1/1,3D:0/1,…" (the "A." dropped) to keep each
       synced attempt near 250 characters — see the size note in Code.gs. */
    var se = Object.keys(sum.se).map(function (k) { return k.replace(/^A\./, '') + ':' + sum.se[k][0] + '/' + sum.se[k][1]; }).join(',');
    var att = { t: Date.now(), f: FORM.id, s: sum.s, m: sum.m, c: sum.c, se: se };
    if (S.seed) { att.k = S.seed; att.o = ORDER_V; }   /* test code (+ order version): rebuilds the exact test */
    try { window.Portal.staarRecord(att); } catch (e) {}
    try {
      var all = JSON.parse(localStorage.getItem(DETAIL_KEY) || '{}');
      all[att.t] = { f: FORM.id, k: S.seed, o: S.o, ans: S.ans };
      var keys = Object.keys(all).sort(); while (keys.length > 12) delete all[keys.shift()];
      localStorage.setItem(DETAIL_KEY, JSON.stringify(all));
    } catch (e) {}
    clearTimeout(saveTimer);
    REVIEW = { t: att.t, k: S.seed, ans: S.ans.slice(), sum: sum };
    showResults(REVIEW);
  }
  function showResults(rv) {
    MODE = 'review';
    document.body.classList.remove('hlMode', 'elimMode');
    showScreen('results');
    var sum = rv.sum || summarize(rv.ans);
    var p = pct(sum.s, sum.m);
    $('#resScore').textContent = p + '%';
    $('#resPts').textContent = sum.s + ' of ' + sum.m + ' points';
    $('#resLow').classList.toggle('hidden', p >= 50);
    $('#resDate').textContent = new Date(rv.t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) + (rv.k ? ' \u00b7 Test code ' + rv.k : '');
    var bars = $('#resBars'); bars.innerHTML = '';
    CATS.forEach(function (name, k) {
      var c = sum.c[k]; if (!c[1]) return;
      var q = pct(c[0], c[1]);
      bars.appendChild(el('div', { 'class': 'barRow' }, '<span>' + (k + 1) + ' · ' + esc(name) + '</span><b style="text-align:right">' + c[0] + ' / ' + c[1] + '</b><div class="bar"><div class="' + (q < 50 ? 'low' : '') + '" style="width:' + q + '%"></div></div>'));
    });
    var miss = $('#resMissed'); miss.innerHTML = '';
    ITEMS.forEach(function (it, k) {
      var g = scoreItem(it, rv.ans[k]);
      var b = el('button', { type: 'button', 'class': 'revCell', style: 'border-color:' + (g === it.pts ? '#9fd3b4' : g ? '#e5c46b' : '#f0a99d') },
        '<b>' + (k + 1) + '</b> · ' + esc(it.se) + '<br>' + g + ' / ' + it.pts + ' pt' + (it.pts > 1 ? 's' : ''));
      b.addEventListener('click', function () { reviewAt(k); });
      miss.appendChild(b);
    });
  }
  function reviewAt(k) {
    MODE = 'review';
    S.i = k;
    showScreen('item');
    $('#toolsBar').classList.add('reviewing');
    render();
  }

  /* ------------------------------------------------------------------ */
  /*  Tools                                                              */
  /* ------------------------------------------------------------------ */
  function setTool(name, on, btn) {
    TOOL[name] = on;
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  function wireTools() {
    /* Desmos (Texas STAAR testing calculator) */
    var calcBtn = $('#tCalc'), calc = $('#calcPanel'), loaded = false;
    calcBtn.addEventListener('click', function () {
      var on = !calc.classList.contains('show');
      calc.classList.toggle('show', on); calcBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on && !loaded) { $('#calcFrame').src = DESMOS_URL; loaded = true; }
    });
    $('#calcX').addEventListener('click', function () { calc.classList.remove('show'); calcBtn.setAttribute('aria-pressed', 'false'); });

    /* Reference sheet */
    var refBtn = $('#tRef'), ref = $('#refPanel');
    refBtn.addEventListener('click', function () { var on = !ref.classList.contains('show'); ref.classList.toggle('show', on); refBtn.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    $('#refX').addEventListener('click', function () { ref.classList.remove('show'); refBtn.setAttribute('aria-pressed', 'false'); });

    /* Notepad (one note per question) */
    var noteBtn = $('#tNote'), note = $('#notePanel');
    noteBtn.addEventListener('click', function () { var on = !note.classList.contains('show'); note.classList.toggle('show', on); noteBtn.setAttribute('aria-pressed', on ? 'true' : 'false'); if (on) $('#noteText').focus(); });
    $('#noteX').addEventListener('click', function () { note.classList.remove('show'); noteBtn.setAttribute('aria-pressed', 'false'); });
    $('#noteText').addEventListener('input', function () { if (MODE === 'test') { S.notes[S.i] = this.value; persist(); } });

    /* Highlighter */
    var hlBtn = $('#tHl');
    hlBtn.addEventListener('click', function () {
      setTool('hl', !TOOL.hl, hlBtn); document.body.classList.toggle('hlMode', TOOL.hl);
      if (TOOL.hl && TOOL.elim) { setTool('elim', false, $('#tElim')); document.body.classList.remove('elimMode'); }
    });
    document.addEventListener('mouseup', function () {
      if (!TOOL.hl || MODE !== 'test') return;
      var sel = window.getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) return;
      var range = sel.getRangeAt(0);
      var host = range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentNode;
      host = host && host.closest && host.closest('[data-hl]');
      if (!host) return;
      var mk = document.createElement('mark'); mk.className = 'hl';
      try { range.surroundContents(mk); } catch (e) { mk.appendChild(range.extractContents()); range.insertNode(mk); }
      sel.removeAllRanges();
      saveHl(host);
    });
    document.addEventListener('click', function (e) {
      if (!TOOL.hl || MODE !== 'test') return;
      var mk = e.target.closest && e.target.closest('mark.hl'); if (!mk) return;
      var host = mk.closest('[data-hl]');
      while (mk.firstChild) mk.parentNode.insertBefore(mk.firstChild, mk);
      mk.remove(); if (host) saveHl(host);
    });
    function saveHl(host) { var m = S.hl[S.i] = S.hl[S.i] || {}; m[host.getAttribute('data-hl')] = host.innerHTML; persist(); }

    /* Answer eliminator */
    var elBtn = $('#tElim');
    elBtn.addEventListener('click', function () {
      setTool('elim', !TOOL.elim, elBtn); document.body.classList.toggle('elimMode', TOOL.elim);
      if (TOOL.elim && TOOL.hl) { setTool('hl', false, hlBtn); document.body.classList.remove('hlMode'); }
    });

    /* Line reader */
    var lrBtn = $('#tReader'), lr = $('#lineReader');
    lrBtn.addEventListener('click', function () { setTool('reader', !TOOL.reader, lrBtn); lr.classList.toggle('show', TOOL.reader); placeReader(window.innerHeight / 2); });
    function placeReader(y) {
      var h = 64, top = Math.max(0, y - h / 2);
      $('.shade.a', lr).style.cssText = 'top:0;height:' + top + 'px';
      $('.win', lr).style.top = top + 'px';
      $('.shade.b', lr).style.cssText = 'top:' + (top + h) + 'px;bottom:0';
    }
    document.addEventListener('pointermove', function (e) { if (TOOL.reader) placeReader(e.clientY); });


    /* Flag for review */
    $('#flagBtn').addEventListener('click', function () {
      if (MODE !== 'test') return;
      S.flags[S.i] = !S.flags[S.i]; this.setAttribute('aria-pressed', S.flags[S.i] ? 'true' : 'false'); persist(); updateNav();
    });

    /* Panels (calculator, reference, notepad): drag by the title bar,
       resize from the blue corner grip, and expand to fill the question
       area below the tool bar — the same three moves the STAAR test
       allows. While dragging, the Desmos iframe ignores the pointer so it
       can't swallow the drag. */
    function pinToLeftTop(p) {
      var r = p.getBoundingClientRect();
      p.style.transform = 'none'; p.style.right = 'auto'; p.style.bottom = 'auto';
      p.style.left = r.left + 'px'; p.style.top = r.top + 'px';
      p.style.width = r.width + 'px'; p.style.height = r.height + 'px';
      return r;
    }
    function questionArea() {
      var bar = $('#toolsBar').getBoundingClientRect(), foot = $('#footer');
      var top = Math.max(0, bar.bottom);
      var bottom = foot.classList.contains('hidden') ? 0 : foot.getBoundingClientRect().height;
      return { top: top, bottom: bottom };
    }
    $all('.panel').forEach(function (p) {
      var head = $('.panelHead', p), d = null, saved = null;
      head.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button, a') || p.classList.contains('max')) return;
        var r = pinToLeftTop(p); d = { dx: e.clientX - r.left, dy: e.clientY - r.top };
        p.classList.add('busy'); head.setPointerCapture(e.pointerId);
      });
      head.addEventListener('pointermove', function (e) {
        if (!d) return;
        p.style.left = Math.min(window.innerWidth - 80, Math.max(0, e.clientX - d.dx)) + 'px';
        p.style.top = Math.min(window.innerHeight - 50, Math.max(0, e.clientY - d.dy)) + 'px';
      });
      head.addEventListener('pointerup', function () { d = null; p.classList.remove('busy'); });

      var grip = $('.rsz', p);
      if (grip) {
        var g = null;
        grip.addEventListener('pointerdown', function (e) {
          e.preventDefault();
          var r = pinToLeftTop(p); g = { x: e.clientX, y: e.clientY, w: r.width, h: r.height };
          p.classList.add('busy'); grip.setPointerCapture(e.pointerId);
        });
        grip.addEventListener('pointermove', function (e) {
          if (!g) return;
          var r = p.getBoundingClientRect();
          p.style.width = Math.max(300, Math.min(window.innerWidth - r.left - 4, g.w + e.clientX - g.x)) + 'px';
          p.style.height = Math.max(220, Math.min(window.innerHeight - r.top - 4, g.h + e.clientY - g.y)) + 'px';
        });
        grip.addEventListener('pointerup', function () { g = null; p.classList.remove('busy'); });
      }

      var maxBtn = $('.panelMax', p);
      if (maxBtn) maxBtn.addEventListener('click', function () {
        if (!p.classList.contains('max')) {
          pinToLeftTop(p);
          saved = { left: p.style.left, top: p.style.top, width: p.style.width, height: p.style.height };
          var a = questionArea();
          p.style.left = '0px'; p.style.top = a.top + 'px'; p.style.width = '100vw'; p.style.height = 'calc(100vh - ' + (a.top + a.bottom) + 'px)';
          p.classList.add('max'); maxBtn.setAttribute('aria-label', 'Restore size'); maxBtn.title = 'Restore size';
        } else {
          if (saved) { p.style.left = saved.left; p.style.top = saved.top; p.style.width = saved.width; p.style.height = saved.height; }
          p.classList.remove('max'); maxBtn.setAttribute('aria-label', 'Expand'); maxBtn.title = 'Expand';
        }
      });
    });
    /* keep an expanded panel fitted to the question area */
    window.addEventListener('resize', function () {
      $all('.panel.max').forEach(function (p) { var a = questionArea(); p.style.top = a.top + 'px'; p.style.height = 'calc(100vh - ' + (a.top + a.bottom) + 'px)'; });
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Start-up                                                           */
  /* ------------------------------------------------------------------ */
  function startTest(state) {
    MODE = 'test';
    if (state) buildItems(state.seed, !!state.o);
    else {
      var code = FORM.generate ? (window.STAARGen.cleanCode($('#codeIn') && $('#codeIn').value) || window.STAARGen.newCode()) : null;
      buildItems(code);
      state = freshState(code);
    }
    S = state;
    showCode();
    $('#toolsBar').classList.remove('reviewing');
    showScreen('item');
    render();
    persist();
  }
  function showCode() {
    var tag = $('#codeTag');
    if (tag) { tag.textContent = S && S.seed ? 'Test code ' + S.seed : ''; tag.classList.toggle('hidden', !(S && S.seed)); }
  }
  function begin() {
    var params = new URLSearchParams(location.search);
    var rv = params.get('review');
    if (rv) {
      var all = {}; try { all = JSON.parse(localStorage.getItem(DETAIL_KEY) || '{}'); } catch (e) {}
      var d = all[rv];
      if (d && d.f === FORM.id && (d.k || !FORM.generate)) {
        buildItems(d.k, !!d.o);
        if (d.ans && d.ans.length === ITEMS.length) { S = freshState(d.k); S.o = d.o; REVIEW = { t: +rv, k: d.k, ans: d.ans }; showCode(); showResults(REVIEW); return; }
      }
      $('#startMsg').textContent = (d && d.f === FORM.id && !d.k) ? 'That test was taken before tests became generated, so its questions can\u2019t be shown again. Your score is still in your test history.' : 'The question-by-question review for that test is saved on the device where it was taken. Your score is still in your test history.';
    }
    var res = window.Portal.staarResume();
    showScreen('startScreen');
    var urlCode = window.STAARGen ? window.STAARGen.cleanCode(params.get('code')) : null;
    if (FORM.generate) {
      $('#codeBox').classList.remove('hidden');
      if (urlCode) $('#codeIn').value = urlCode;
    }
    var resumeBox = $('#resumeBox');
    var resOk = false;
    if (res && res.f === FORM.id && res.ans) {
      if (FORM.generate && res.seed) { buildItems(res.seed, !!res.o); resOk = res.ans.length === ITEMS.length; }
      else if (!FORM.generate) resOk = res.ans.length === ITEMS.length;
    }
    if (resOk) {
      var n = ITEMS.filter(function (it, k) { return answered(it, res.ans[k]); }).length;
      resumeBox.classList.remove('hidden');
      $('#resumeInfo').textContent = 'You answered ' + n + ' of ' + ITEMS.length + ' questions and stopped at question ' + ((res.i || 0) + 1) + '.' + (res.seed ? ' (Test code ' + res.seed + ')' : '');
      $('#resumeBtn').onclick = function () { startTest(res); };
      $('#startBtn').textContent = 'Start a new test';
    } else if (res && res.f && res.f !== FORM.id) {
      var other = FORMS[res.f];
      $('#startMsg').textContent = 'You have an unfinished ' + (other ? other.title : 'practice test') + '. Starting this test replaces it.';
    }
    $('#startBtn').onclick = function () { startTest(null); };
  }
  function boot() {
    var id = new URLSearchParams(location.search).get('form') || '';
    FORM = FORMS[id];
    if (!FORM) { document.body.innerHTML = '<div class="center card"><h1>Test not found</h1><p><a href="index.html">Back to STAAR practice tests</a></p></div>'; return; }
    buildItems('PREVIEW');
    var tier = TIERS[FORM.tier] || TIERS.meets;
    document.title = FORM.title + ' · STAAR practice';
    $('#formTitle').textContent = 'STAAR Algebra I practice';
    var tag = $('#tierTag'); tag.textContent = tier.name + ' · ' + ITEMS.length + ' questions'; tag.style.color = tier.color;
    $('#startTitle').textContent = tier.name + ' practice test · ' + ITEMS.length + ' questions';
    $('#startTitle').style.color = tier.color;
    $('#startPts').textContent = ITEMS.reduce(function (a, it) { return a + it.pts; }, 0) + ' points';
    wireTools();
    $('#prevBtn').addEventListener('click', function () { if (S.i > 0) go(S.i - 1); });
    $('#nextBtn').addEventListener('click', function () { if (S.i < ITEMS.length - 1) go(S.i + 1); else openReviewScreen(); });
    $('#reviewBtn').addEventListener('click', openReviewScreen);
    $('#backToTest').addEventListener('click', function () { go(S.i); });
    $('#submitBtn').addEventListener('click', function () { $('#confirmBox').classList.remove('hidden'); this.classList.add('hidden'); });
    $('#confirmNo').addEventListener('click', function () { $('#confirmBox').classList.add('hidden'); $('#submitBtn').classList.remove('hidden'); });
    $('#confirmYes').addEventListener('click', function () { $('#confirmBox').classList.add('hidden'); $('#submitBtn').classList.remove('hidden'); submit(); });
    $('#resReview').addEventListener('click', function () { reviewAt(0); });

    var mode = window.Portal.mode();
    function who() { $('#who').textContent = window.Portal.mode() === 'student' ? ((window.Portal.studentName() || 'ID ' + window.Portal.studentId())) : 'Guest · not saved'; }
    if (mode === 'none') {
      showScreen('gate');
      var inp = $('#gateId');
      inp.addEventListener('input', function () { inp.value = inp.value.replace(/\D/g, '').slice(0, 6); });
      $('#gateGo').addEventListener('click', function () {
        var v = inp.value.trim(), msg = $('#gateMsg');
        if (!window.Portal.validId(v)) { msg.textContent = 'Enter your 6-digit student ID.'; return; }
        msg.textContent = 'Checking…'; this.disabled = true; var btn = this;
        window.Portal.identify(v, function (ok, err) { btn.disabled = false; if (!ok) { msg.textContent = err; return; } who(); begin(); });
      });
      $('#gateGuest').addEventListener('click', function () { window.Portal.startGuest(); who(); begin(); });
    } else {
      who();
      begin();
      if (mode === 'student') window.Portal.refresh(function () { who(); });
    }
  }

  /* Shared question banks. A form file calls STAAR.need(['banks/x.js'], fn):
     the banks load in order, then fn registers the form. boot waits for
     every pending need. Outside a browser (the checkers) the banks are
     already loaded, so fn runs right away. */
  var LOADED = {}, pendingNeeds = 0, afterNeeds = [];
  function need(files, cb) {
    if (typeof document === 'undefined') { cb(); return; }
    pendingNeeds++;
    var i = 0;
    (function nextFile() {
      if (i >= files.length) {
        try { cb(); } finally { if (--pendingNeeds === 0) afterNeeds.splice(0).forEach(function (f) { f(); }); }
        return;
      }
      var f = files[i++];
      if (LOADED[f]) { nextFile(); return; }
      var sc = document.createElement('script');
      sc.src = f + '?v=' + (window.STAAR_V || '1');
      sc.onload = function () { LOADED[f] = true; nextFile(); };
      sc.onerror = function () { nextFile(); };
      document.body.appendChild(sc);
    })();
  }
  function whenNeedsDone(fn) { if (pendingNeeds === 0) fn(); else afterNeeds.push(fn); }

  /* ------------------------------------------------------------------ */
  /*  STAAR-style PRACTICE for one SE  (test.html?practice=A.5A)         */
  /*  One question at a time from every bank template that covers the   */
  /*  SE, at the chosen level. Check shows the answer with the Steps /  */
  /*  Desmos / Hint tabs, and the attempt is recorded under the SE the  */
  /*  same way the practice apps record it, so it counts toward the     */
  /*  student's progress on the portal.                                 */
  /* ------------------------------------------------------------------ */
  var PRACTICE_BANKS = ['banks/approaches.js', 'banks/meets.js', 'banks/masters.js', 'banks/extra.js', 'banks/practice.js'];
  var LEVELS = ['approaches', 'meets', 'masters'], LEVEL_KEY = 'eehsAlg1.staarPracticeLevel';
  var PRAC = null;
  /* Every template, tagged with the SE it writes and the level(s) it serves. */
  function templateIndex() {
    var B = window.STAARBank || {}, out = [], probe = window.STAARGen.rng('probe');
    function add(fn, L, lv) { try { var it = fn(probe, L); out.push({ fn: fn, L: L, level: lv, se: it.se }); } catch (e) {} }
    (B.approaches || []).forEach(function (fn) { add(fn, undefined, 'approaches'); });
    (B.meets || []).forEach(function (fn) { add(fn, undefined, 'meets'); });
    (B.masters || []).forEach(function (fn) { add(fn, undefined, 'masters'); });
    (B.extra || []).forEach(function (fn) { [1, 2, 3].forEach(function (L) { add(fn, L, LEVELS[L - 1]); }); });
    (B.practice || []).forEach(function (fn) { [1, 2, 3].forEach(function (L) { add(fn, L, LEVELS[L - 1]); }); });
    return out;
  }
  function practicePool(se, level) { return PRAC.index.filter(function (t) { return t.se === se && t.level === level; }); }
  function practiceNext() {
    var pool = practicePool(PRAC.se, PRAC.level);
    if (!pool.length) pool = PRAC.index.filter(function (t) { return t.se === PRAC.se; });
    var R = window.STAARGen.rng(PRAC.se + ':' + Date.now() + ':' + Math.random()), it = null, tries = 0;
    /* rotate templates so the same one doesn't come up twice in a row */
    var order = R.shuffle(pool).sort(function (a, b) { return (a.fn === PRAC.lastFn) - (b.fn === PRAC.lastFn); });
    while (!it && tries < order.length * 3) { var t = order[tries % order.length]; tries++; try { it = t.fn(R, t.L); PRAC.lastFn = t.fn; } catch (e) { it = null; } }
    if (!it) return;
    PRAC.n++; it.id = 'practice-' + PRAC.se + '-' + PRAC.n;
    PRAC.hintShown = false; PRAC.hintLogged = false;
    ITEMS = [it]; S = freshState(null); MODE = 'practice'; REVIEW = null;
    $('#toolsBar').classList.remove('reviewing');
    showScreen('item'); render();
  }
  function practiceCheck() {
    var it = ITEMS[0], r = S.ans[0];
    if (!answered(it, r)) { var m = $('#pracMsg'); m.textContent = 'Answer the question first, then check it.'; return; }
    var got = scoreItem(it, r), ok = got === it.pts;
    PRAC.tries++; if (ok) PRAC.right++;
    try { window.Portal.record(PRAC.se, ok); } catch (e) {}
    MODE = 'review'; REVIEW = { ans: [r] };
    $('#toolsBar').classList.add('reviewing');
    render(); practiceBar();
  }
  function practiceButtons() {
    var checked = MODE === 'review', it = ITEMS[0];
    var prev = $('#prevBtn'), next = $('#nextBtn');
    prev.textContent = PRAC.hintShown ? 'Hint shown' : 'Hint';
    prev.disabled = checked || PRAC.hintShown || !(it && it.hint);
    prev.classList.toggle('hidden', checked);
    next.textContent = checked ? 'Next question' : 'Check';
    var m = $('#pracMsg'); if (m) m.textContent = '';
  }
  function practiceBar() {
    var bar = $('#pracBar'); if (!bar) return;
    var counts = {}; LEVELS.forEach(function (lv) { counts[lv] = practicePool(PRAC.se, lv).length; });
    bar.innerHTML = '<div class="pracInfo"><span class="pracSe">' + esc(PRAC.se) + '</span><span class="pracTitle">' + esc(PRAC.title || 'STAAR-style practice') + '</span></div>' +
      '<div class="pracLevels" role="group" aria-label="Question level">' + LEVELS.map(function (lv) {
        var t = TIERS[lv];
        return '<button type="button" class="pracLv" data-lv="' + lv + '" aria-pressed="' + (lv === PRAC.level) + '" style="--c:' + t.color + '"' + (counts[lv] ? '' : ' disabled title="No ' + t.name + ' questions for this SE yet"') + '>' + t.name + '</button>';
      }).join('') + '</div>' +
      '<div class="pracScore" aria-live="polite">This visit <b>' + PRAC.right + ' / ' + PRAC.tries + '</b></div>' +
      '<a class="pracSwitch" href="' + esc(appUrlFor(PRAC.se)) + '">Switch to regular practice</a>' +
      '<span class="msg" id="pracMsg" role="status"></span>';
    $all('.pracLv', bar).forEach(function (b) {
      b.addEventListener('click', function () {
        PRAC.level = b.getAttribute('data-lv'); try { localStorage.setItem(LEVEL_KEY, PRAC.level); } catch (e) {}
        practiceBar(); practiceNext();
      });
    });
  }
  /* the practice app for an SE:  A.12C -> ../apps/teks-a12.html?se=A.12C */
  function appUrlFor(se) { var m = /^A\.(\d+)/.exec(se); return m ? '../apps/teks-a' + m[1] + '.html?se=' + encodeURIComponent(se) : '../index.html'; }
  function bootPractice() {
    var params = new URLSearchParams(location.search);
    var se = String(params.get('practice') || '').toUpperCase().replace(/^A\.?/, 'A.');
    var idx = templateIndex(), have = idx.some(function (t) { return t.se === se; });
    if (!have) { document.body.innerHTML = '<div class="center card" style="margin-top:40px"><h1>No STAAR practice for ' + esc(se) + ' yet</h1><p><a href="../index.html">Back to the portal</a></p></div>'; return; }
    var lv = params.get('level'); if (LEVELS.indexOf(lv) === -1) { try { lv = localStorage.getItem(LEVEL_KEY); } catch (e) {} }
    if (LEVELS.indexOf(lv) === -1) lv = 'meets';
    PRAC = { se: se, level: lv, index: idx, n: 0, tries: 0, right: 0, title: params.get('title') || '' };
    if (!practicePool(se, lv).length) PRAC.level = LEVELS.filter(function (l) { return practicePool(se, l).length; })[0];
    FORM = { id: 'practice-' + se, tier: PRAC.level, title: 'STAAR practice · ' + se };
    document.title = se + ' · STAAR-style practice';
    document.body.classList.add('practiceMode');
    $('#formTitle').textContent = 'STAAR-style practice';
    var tag = $('#tierTag'); tag.textContent = se; tag.style.color = 'var(--teal-d)';
    var back = $('.hdrIn a'); if (back) { back.href = '../index.html'; back.innerHTML = '&lsaquo; Portal'; }
    var bar = el('div', { id: 'pracBar', 'class': 'pracBar' });
    $('#item').parentNode.insertBefore(bar, $('#item'));
    wireTools();
    $('#prevBtn').addEventListener('click', function () {
      if (MODE !== 'practice' || PRAC.hintShown) return;
      PRAC.hintShown = true;
      if (!PRAC.hintLogged) { PRAC.hintLogged = true; try { window.Portal.hint(PRAC.se); } catch (e) {} }
      render();
    });
    $('#nextBtn').addEventListener('click', function () { if (MODE === 'review') practiceNext(); else practiceCheck(); });
    function who() { $('#who').textContent = window.Portal.mode() === 'student' ? ((window.Portal.studentName() || 'ID ' + window.Portal.studentId())) : 'Guest · not saved'; }
    function go1() { who(); practiceBar(); practiceNext(); }
    var mode = window.Portal.mode();
    if (mode === 'none') {
      showScreen('gate');
      $('#gate h1').textContent = 'Before you practice';
      $('#gate p').textContent = 'Enter your 6-digit student ID so this practice counts toward your progress.';
      var inp = $('#gateId');
      inp.addEventListener('input', function () { inp.value = inp.value.replace(/\D/g, '').slice(0, 6); });
      $('#gateGo').addEventListener('click', function () {
        var v = inp.value.trim(), msg = $('#gateMsg'), btn = this;
        if (!window.Portal.validId(v)) { msg.textContent = 'Enter your 6-digit student ID.'; return; }
        msg.textContent = 'Checking…'; btn.disabled = true;
        window.Portal.identify(v, function (ok, err) { btn.disabled = false; if (!ok) { msg.textContent = err; return; } go1(); });
      });
      $('#gateGuest').addEventListener('click', function () { window.Portal.startGuest(); go1(); });
    } else { go1(); if (mode === 'student') window.Portal.refresh(function () { who(); }); }
  }

  window.STAAR = {
    form: function (f) { FORMS[f.id] = f; },
    _practiceIndex: function () { return templateIndex(); },
    need: need,
    boot: boot,
    /* test.html calls this: loads forms/<id>.js for ?form=<id>, then boots. */
    load: function () {
      var prac = new URLSearchParams(location.search).get('practice');
      if (prac) { need(PRACTICE_BANKS, function () {}); whenNeedsDone(bootPractice); return; }
      var id = new URLSearchParams(location.search).get('form') || '';
      if (!/^[a-z]+-\d+$/.test(id)) { boot(); return; }
      if (FORMS[id]) { boot(); return; }
      var sc = document.createElement('script');
      sc.src = 'forms/' + id + '.js?v=' + (window.STAAR_V || '1');
      sc.onload = function () { whenNeedsDone(boot); }; sc.onerror = boot;
      document.body.appendChild(sc);
    },
    /* exposed for tests and the form checker */
    _scoreItem: scoreItem, _gradeTyped: gradeTyped, _gradeGraph: gradeGraph, _parseExpr: parseExpr, _summarize: function (ans) { return summarize(ans); },
    _setForm: function (id, seed, noShuffle) { FORM = FORMS[id]; buildItems(seed || 'TEST', noShuffle ? false : undefined); return ITEMS; },
    _items: function () { return ITEMS; }, _state: function () { return S; },
    TIERS: TIERS, CATS: CATS
  };
})();
