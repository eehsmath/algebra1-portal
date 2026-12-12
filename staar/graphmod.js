/* =====================================================================
   STAAR-style graphing module ("2.0" graphing items)
   ---------------------------------------------------------------------
   Copies the online STAAR graphing interaction on purpose, clunky parts
   included, so students practice the format and not only the math:
     - a column of mode buttons: "Graph 1" (and "Graph 2" for a system),
       each with its own Line Type menu (solid / dashed), and
       "Solution Set"; the active one gets a heavy border and an arrow
     - Graph mode: click two grid points and a line connects them; drag a
       point to move it; a selected point shows a gray halo and can be
       removed with Delete or Backspace
     - Solution Set mode: click a region the lines make to shade it,
       click again to unshade it
     - blue frame, magenta axes with arrowheads, dark slate line and points

   ITEM FIELDS
     graph:  {x:[-6,6], y:[-6,6]}            window (integer grid)
     answer: {m, b, op}  or  [{m,b,op}, …]   one line per inequality,
             meaning  y op m·x + b,  op one of  =  <  <=  >  >=
   RESPONSE
     {g:[{p:[[x,y],[x,y]], d:false}, …], sel:['+-', …]}
     sel holds one key per shaded region: for each line, '+' if the
     region is above it (right of it, for a vertical line), '-' if below.
   ===================================================================== */
(function () {
  'use strict';
  var SVGNS = 'http://www.w3.org/2000/svg';
  var COLORS = ['#2e5a5f', '#7a3e9d'];           // Graph 1 slate, Graph 2 purple
  var BORDER = ['#2e5a5f', '#8a3fb0'];
  var REGION = '#8e9daa', KEY = '#0f6b3d', AXIS = '#d6336c', FRAME = '#1f3fff';

  function sv(tag, attrs) { var n = document.createElementNS(SVGNS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); return n; }
  function h(tag, attrs, html) { var n = document.createElement(tag); for (var k in (attrs || {})) n.setAttribute(k, attrs[k]); if (html != null) n.innerHTML = html; return n; }
  function targets(it) { return Array.isArray(it.answer) ? it.answer : [it.answer]; }
  function isIneq(it) { return targets(it).some(function (a) { return a.op !== '='; }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- geometry ---------- */
  function lineOf(p) {           // two distinct points -> {v:true,x} or {m,b}
    if (!p || p.length < 2) return null;
    var a = p[0], c = p[1];
    if (a[0] === c[0] && a[1] === c[1]) return null;
    if (a[0] === c[0]) return { v: true, x: a[0] };
    var m = (c[1] - a[1]) / (c[0] - a[0]);
    return { m: m, b: a[1] - m * a[0] };
  }
  function side(L, x, y) {       // >0 above / right, <0 below / left
    return L.v ? x - L.x : y - (L.m * x + L.b);
  }
  function keyAt(lines, x, y) {
    var k = '';
    for (var i = 0; i < lines.length; i++) {
      var s = side(lines[i], x, y);
      if (Math.abs(s) < 1e-9) return null;   // on a line
      k += s > 0 ? '+' : '-';
    }
    return k;
  }
  /* window rectangle clipped by half-planes (Sutherland–Hodgman) */
  function regionPoly(box, lines, key) {
    var poly = [[box.x0, box.y0], [box.x1, box.y0], [box.x1, box.y1], [box.x0, box.y1]];
    lines.forEach(function (L, i) {
      var sgn = key[i] === '+' ? 1 : -1, out = [];
      for (var j = 0; j < poly.length; j++) {
        var P = poly[j], Q = poly[(j + 1) % poly.length];
        var fp = sgn * side(L, P[0], P[1]), fq = sgn * side(L, Q[0], Q[1]);
        if (fp >= 0) out.push(P);
        if ((fp >= 0) !== (fq >= 0)) { var t = fp / (fp - fq); out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]); }
      }
      poly = out;
    });
    return poly;
  }

  /* ---------- the STAAR-look grid ---------- */
  function grid(spec) {
    var x0 = spec.x[0], x1 = spec.x[1], y0 = spec.y[0], y1 = spec.y[1];
    var S = spec.px || 40, pad = 26;
    var W = (x1 - x0) * S, H = (y1 - y0) * S;
    function X(x) { return pad + (x - x0) * S; }
    function Y(y) { return pad + (y1 - y) * S; }
    var svg = sv('svg', { viewBox: '0 0 ' + (W + pad * 2) + ' ' + (H + pad * 2), width: W + pad * 2, height: H + pad * 2, 'class': 'sgraph', role: 'img', 'aria-label': spec.alt || 'Coordinate plane' });
    var defs = sv('defs', {});
    var mk = sv('marker', { id: 'ah' + Math.random().toString(36).slice(2), viewBox: '0 0 10 10', refX: 6, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' });
    mk.appendChild(sv('path', { d: 'M0,0 L10,5 L0,10 Z', fill: AXIS }));
    defs.appendChild(mk);
    var clip = sv('clipPath', { id: 'gc' + Math.random().toString(36).slice(2) });
    clip.appendChild(sv('rect', { x: pad, y: pad, width: W, height: H }));
    defs.appendChild(clip);
    svg.appendChild(defs);
    svg.appendChild(sv('rect', { x: pad, y: pad, width: W, height: H, fill: '#fff' }));
    var g = sv('g', {}); svg.appendChild(g);
    var v;
    for (v = x0; v <= x1; v++) g.appendChild(sv('line', { x1: X(v), y1: Y(y0), x2: X(v), y2: Y(y1), stroke: '#d9dde0', 'stroke-width': 1 }));
    for (v = y0; v <= y1; v++) g.appendChild(sv('line', { x1: X(x0), y1: Y(v), x2: X(x1), y2: Y(v), stroke: '#d9dde0', 'stroke-width': 1 }));
    var shade = sv('g', { 'clip-path': 'url(#' + clip.id + ')' }); svg.appendChild(shade);
    var axes = sv('g', {}); svg.appendChild(axes);
    axes.appendChild(sv('line', { x1: X(x0) + 4, y1: Y(0), x2: X(x1) - 4, y2: Y(0), stroke: AXIS, 'stroke-width': 3, 'marker-start': 'url(#' + mk.id + ')', 'marker-end': 'url(#' + mk.id + ')' }));
    axes.appendChild(sv('line', { x1: X(0), y1: Y(y0) - 4, x2: X(0), y2: Y(y1) + 4, stroke: AXIS, 'stroke-width': 3, 'marker-start': 'url(#' + mk.id + ')', 'marker-end': 'url(#' + mk.id + ')' }));
    function txt(x, y, s, anchor) { var t = sv('text', { x: x, y: y, 'font-size': 13, fill: '#222', 'text-anchor': anchor || 'middle', 'font-family': 'Arial, sans-serif' }); t.textContent = s; axes.appendChild(t); }
    for (v = x0 + 1; v < x1; v++) if (v) txt(X(v), Y(0) + 18, minus(v));
    for (v = y0 + 1; v < y1; v++) if (v) txt(X(0) - 7, Y(v) + 4, minus(v), 'end');
    txt(X(x1) + 14, Y(0) + 4, 'x'); txt(X(0), Y(y1) - 10, 'y');
    var work = sv('g', { 'clip-path': 'url(#' + clip.id + ')' }); svg.appendChild(work);
    var pts = sv('g', {}); svg.appendChild(pts);
    svg.appendChild(sv('rect', { x: pad, y: pad, width: W, height: H, fill: 'none', stroke: FRAME, 'stroke-width': 3 }));
    return { svg: svg, X: X, Y: Y, S: S, pad: pad, shade: shade, work: work, pts: pts,
             box: { x0: x0, x1: x1, y0: y0, y1: y1 },
             inv: function (px, py) { return [x0 + (px - pad) / S, y1 - (py - pad) / S]; } };
  }
  function svgPt(svg, e) { var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
  function drawLine(G, L, color, dash, width, opacity) {
    var b = G.box, a, c;
    if (L.v) { a = [L.x, b.y0 - 1]; c = [L.x, b.y1 + 1]; }
    else { a = [b.x0 - 1, L.m * (b.x0 - 1) + L.b]; c = [b.x1 + 1, L.m * (b.x1 + 1) + L.b]; }
    var ln = sv('line', { x1: G.X(a[0]), y1: G.Y(a[1]), x2: G.X(c[0]), y2: G.Y(c[1]), stroke: color, 'stroke-width': width || 4, 'stroke-linecap': 'round' });
    if (dash) ln.setAttribute('stroke-dasharray', '12 9');
    if (opacity) ln.setAttribute('stroke-opacity', opacity);
    return ln;
  }
  function polyEl(G, poly, fill, op) {
    return sv('polygon', { points: poly.map(function (p) { return G.X(p[0]) + ',' + G.Y(p[1]); }).join(' '), fill: fill, 'fill-opacity': op });
  }

  /* ---------- normalize / answered / grade / describe ---------- */
  function norm(it, r) {
    var n = targets(it).length;
    var out = { g: [], sel: [] };
    if (r && r.pts) { out.g.push({ p: r.pts.slice(), d: !!r.dash }); }        // first-version responses
    else if (r && r.g) { out.g = r.g.map(function (x) { return { p: (x.p || []).slice(), d: !!x.d }; }); out.sel = (r.sel || []).slice(); }
    while (out.g.length < n) out.g.push({ p: [], d: false });
    return out;
  }
  function complete(r) { return r.g.map(function (x) { return lineOf(x.p); }); }
  function answered(it, r) { if (!r) return false; var R = norm(it, r); return R.g.some(function (x) { return x.p.length === 2; }); }
  function grade(it, r) {
    if (!r) return false;
    var R = norm(it, r), T = targets(it), lines = complete(R);
    if (lines.some(function (L) { return !L; })) return false;
    var used = [], want = '';
    for (var i = 0; i < lines.length; i++) {
      var L = lines[i], hit = -1;
      for (var j = 0; j < T.length; j++) {
        if (used.indexOf(j) !== -1 || L.v) continue;
        if (Math.abs(L.m - T[j].m) < 1e-9 && Math.abs(L.b - T[j].b) < 1e-9) { hit = j; break; }
      }
      if (hit === -1) return false;
      used.push(hit);
      var op = T[hit].op;
      if (op !== '=') {
        if (R.g[i].d !== (op === '<' || op === '>')) return false;
        want += op[0] === '>' ? '+' : '-';
      } else want += '?';
    }
    if (!isIneq(it)) return true;
    if (R.sel.length !== 1) return false;
    var s = R.sel[0];
    for (var k = 0; k < want.length; k++) if (want[k] !== '?' && s[k] !== want[k]) return false;
    return true;
  }
  function describe(it, r) {
    var R = norm(it, r), parts = [];
    R.g.forEach(function (x, i) {
      if (x.p.length < 2) { parts.push('Graph ' + (i + 1) + ': not finished'); return; }
      parts.push('Graph ' + (i + 1) + ': ' + (x.d ? 'dashed' : 'solid') + ' line through (' + x.p.map(function (q) { return minus(q[0]) + ', ' + minus(q[1]); }).join(') and (') + ')');
    });
    if (isIneq(it)) parts.push(R.sel.length ? (R.sel.length + ' region' + (R.sel.length > 1 ? 's' : '') + ' shaded') : 'no region shaded');
    return 'You graphed: ' + parts.join('; ') + '.';
  }

  /* ---------- render ---------- */
  function render(it, body, r, review, onChange) {
    var T = targets(it), n = T.length, ineq = isIneq(it);
    var R = norm(it, r);
    var mode = 0;                 // 0..n-1 = Graph k, 'sol' = Solution Set
    var selPt = null;             // [graphIndex, pointIndex]
    var wrap = h('div', { 'class': 'sgWrap' });
    var side = h('div', { 'class': 'sgModes', role: 'group', 'aria-label': 'Graphing tools' });
    var G = grid(it.graph || { x: [-6, 6], y: [-6, 6] });
    var stage = h('div', { 'class': 'sgStage' }); stage.appendChild(G.svg);
    wrap.appendChild(side); wrap.appendChild(stage);

    function save() { if (!review) onChange(JSON.parse(JSON.stringify(R))); }

    /* mode buttons */
    var boxes = [];
    for (var i = 0; i < n; i++) (function (i) {
      var box = h('div', { 'class': 'sgMode', 'data-c': i, style: '--c:' + BORDER[i] });
      var btn = h('button', { type: 'button', 'class': 'sgTitle' }, 'Graph ' + (i + 1));
      box.appendChild(btn);
      if (ineq) {
        var lt = h('label', { 'class': 'sgLT' }, 'Line Type ');
        var sel = h('select', { 'aria-label': 'Graph ' + (i + 1) + ' line type' }, '<option value="0">solid</option><option value="1">dashed</option>');
        sel.value = R.g[i].d ? '1' : '0';
        if (review) sel.disabled = true;
        sel.addEventListener('change', function () { R.g[i].d = sel.value === '1'; mode = i; save(); draw(); });
        sel.addEventListener('focus', function () { if (mode !== i) { mode = i; draw(); } });
        lt.appendChild(sel); box.appendChild(lt);
      }
      btn.addEventListener('click', function () { mode = i; selPt = null; draw(); });
      if (review) btn.disabled = true;
      side.appendChild(box); boxes.push(box);
    })(i);
    if (ineq) {
      var solBox = h('div', { 'class': 'sgMode sol', style: '--c:#1f4fd8' });
      var solBtn = h('button', { type: 'button', 'class': 'sgTitle' }, 'Solution Set');
      solBtn.addEventListener('click', function () { mode = 'sol'; selPt = null; draw(); });
      if (review) solBtn.disabled = true;
      solBox.appendChild(solBtn); side.appendChild(solBox); boxes.push(solBox);
    }
    if (!review) {
      var reset = h('button', { type: 'button', 'class': 'sgReset' }, 'Reset graph');
      reset.addEventListener('click', function () { R = norm(it, null); selPt = null; mode = 0; side.querySelectorAll('select').forEach(function (s) { s.value = '0'; }); onChange(null); draw(); });
      side.appendChild(reset);
    }

    function draw() {
      boxes.forEach(function (b, k) { var on = (k === mode) || (mode === 'sol' && b.classList.contains('sol')); b.classList.toggle('on', !review && on); });
      [G.shade, G.work, G.pts].forEach(function (g) { while (g.firstChild) g.removeChild(g.firstChild); });
      var lines = complete(R);
      /* answer key (review) */
      if (review) {
        var keyLines = T.map(function (a) { return { m: a.m, b: a.b }; });
        if (ineq) {
          var kk = T.map(function (a) { return a.op === '=' ? '+' : (a.op[0] === '>' ? '+' : '-'); }).join('');
          G.shade.appendChild(polyEl(G, regionPoly(G.box, keyLines, kk), KEY, 0.22));
        }
        keyLines.forEach(function (L, j) { G.work.appendChild(drawLine(G, L, KEY, T[j].op === '<' || T[j].op === '>', 10, 0.35)); });
      }
      /* shaded regions */
      if (ineq && lines.every(Boolean) && lines.length) {
        R.sel.forEach(function (k) { if (k.length === lines.length) G.shade.appendChild(polyEl(G, regionPoly(G.box, lines, k), REGION, 0.62)); });
      }
      /* lines and points */
      R.g.forEach(function (x, gi) {
        var L = lineOf(x.p);
        if (L) G.work.appendChild(drawLine(G, L, COLORS[gi], ineq && x.d, 4));
        x.p.forEach(function (q, pi) {
          var isSel = selPt && selPt[0] === gi && selPt[1] === pi;
          if (isSel) G.pts.appendChild(sv('circle', { cx: G.X(q[0]), cy: G.Y(q[1]), r: 30, fill: '#e6eaec', 'fill-opacity': .85, stroke: '#8a959b', 'stroke-dasharray': '3 4', 'stroke-width': 2 }));
          var c = sv('circle', { cx: G.X(q[0]), cy: G.Y(q[1]), r: 12, fill: COLORS[gi], stroke: '#14232e', 'stroke-width': 2, 'class': 'sgPt', 'data-g': gi, 'data-p': pi });
          G.pts.appendChild(c);
        });
      });
      G.svg.style.cursor = review ? 'default' : (mode === 'sol' ? 'pointer' : 'crosshair');
    }

    if (!review) {
      var drag = null;
      function snap(e) {
        var p = svgPt(G.svg, e), v = G.inv(p.x, p.y), b = G.box;
        var x = Math.round(v[0]), y = Math.round(v[1]);
        return [Math.max(b.x0 + 1, Math.min(b.x1 - 1, x)), Math.max(b.y0 + 1, Math.min(b.y1 - 1, y))];
      }
      G.svg.addEventListener('pointerdown', function (e) {
        var t = e.target;
        if (mode !== 'sol' && t.classList && t.classList.contains('sgPt')) {
          var gi = +t.getAttribute('data-g'), pi = +t.getAttribute('data-p');
          /* Lines of a system often cross at a grid point. If the student is
             still placing points on the active graph, a click on the OTHER
             graph's point there adds a point to the active graph instead of
             grabbing that one. */
          if (gi !== mode && R.g[mode] && R.g[mode].p.length < 2) { drag = null; return; }
          mode = gi; selPt = [gi, pi]; drag = { gi: gi, pi: pi, moved: false };
          try { G.svg.setPointerCapture(e.pointerId); } catch (err) {}
          e.preventDefault(); draw(); return;
        }
        drag = null;
      });
      G.svg.addEventListener('pointermove', function (e) {
        if (!drag) return;
        var q = snap(e), cur = R.g[drag.gi].p[drag.pi];
        if (cur[0] !== q[0] || cur[1] !== q[1]) { R.g[drag.gi].p[drag.pi] = q; drag.moved = true; draw(); }
      });
      G.svg.addEventListener('pointerup', function (e) {
        if (drag) { if (drag.moved) save(); drag = null; return; }
        var p = svgPt(G.svg, e), v = G.inv(p.x, p.y), b = G.box;
        if (v[0] < b.x0 || v[0] > b.x1 || v[1] < b.y0 || v[1] > b.y1) return;
        if (mode === 'sol') {
          var lines = complete(R);
          if (!lines.length || !lines.every(Boolean)) return;
          var k = keyAt(lines, v[0], v[1]); if (!k) return;
          var at = R.sel.indexOf(k);
          if (at === -1) R.sel.push(k); else R.sel.splice(at, 1);
          save(); draw(); return;
        }
        var g = R.g[mode];
        if (g.p.length >= 2) return;                 // like STAAR: drag a point to move it
        var q = snap(e);
        if (g.p.length === 1 && g.p[0][0] === q[0] && g.p[0][1] === q[1]) return;
        g.p.push(q); selPt = [mode, g.p.length - 1];
        if (g.p.length === 2) R.sel = R.sel.filter(function (s) { return s.length === complete(R).filter(Boolean).length; });
        save(); draw();
      });
      wrap.tabIndex = -1;
      document.addEventListener('keydown', function onKey(e) {
        if (!document.body.contains(wrap)) { document.removeEventListener('keydown', onKey); return; }
        if (!selPt || (e.key !== 'Delete' && e.key !== 'Backspace')) return;
        if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
        e.preventDefault();
        R.g[selPt[0]].p.splice(selPt[1], 1); selPt = null; R.sel = [];
        save(); draw();
      });
    }
    draw();
    body.appendChild(wrap);
  }

  /* instructions in the STAAR wording */
  function directions(it) {
    var n = targets(it).length, ineq = isIneq(it);
    var li = ['First, select the Graph 1 button to graph the line' + (ineq ? ' and choose the line style' : '') + '. To graph a line, select two points in the coordinate plane. A line will connect the points.'];
    if (n > 1) li.push('Then select the Graph 2 button to graph the line' + (ineq ? ' and choose the line style' : '') + '.');
    if (ineq) li.push('Then select the Solution Set button to select the desired region.');
    return '<ul class="sgDir">' + li.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>';
  }

  window.STAARGraph = { render: render, grade: grade, answered: answered, describe: describe, directions: directions, _lineOf: lineOf, _keyAt: keyAt };
})();
