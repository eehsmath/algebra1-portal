/* =====================================================================
   STAAR Algebra I · PRACTICE-ONLY bank (7 templates, levels 1-3)
   ---------------------------------------------------------------------
   Standards the test banks don't write questions for, so every SE on
   the portal has a STAAR-style practice option:
   A.2G, A.3F, A.3G, A.3H, A.9E, A.12A, A.12E.
   Used only by STAAR practice (test.html?practice=…), not by the tests.
   ===================================================================== */
(function () {
  var G = window.STAARGen, F = window.SM.frac;
  var num = G.num, frac = G.frac, m = G.m, X = G.X, Y = G.Y, v = G.v;
  var term = G.term, linear = G.linear, mc = G.mc, MINUS = G.MINUS, DS = G.DS;
  function pt(x, y) { return '(' + num(x) + ', ' + num(y) + ')'; }
  function center(s) { return '<p style="text-align:center">' + s + '</p>'; }
  function sys(a, b) { return '<span class="m" style="display:inline-block;border-left:2px solid currentColor;padding-left:8px;line-height:1.7">' + a + '<br>' + b + '</span>'; }
  function opTxt(op) { return { '<': '&lt;', '<=': '≤', '>': '&gt;', '>=': '≥' }[op]; }
  function key(ch) { return G.letter(ch.answer) + '. ' + ch.choices[ch.answer]; }
  function lattice(mm, b) {
    for (var x = -5; x <= 5; x++) { var y = mm * x + b; if (Math.abs(y - Math.round(y)) < 1e-9 && Math.abs(y) <= 5) {
      for (var x2 = x + 1; x2 <= 5; x2++) { var y2 = mm * x2 + b; if (Math.abs(y2 - Math.round(y2)) < 1e-9 && Math.abs(y2) <= 5) return [[x, Math.round(y)], [x2, Math.round(y2)]]; } } }
    return null;
  }
  var SL = [[1, 1], [-1, 1], [2, 1], [-2, 1], [1, 2], [-1, 2], [3, 1], [-3, 1], [2, 3], [-2, 3], [3, 2], [-3, 2]];

  /* P1 · A.2G · horizontal and vertical lines (MC) */
  function p01(R, L) {
    var a = R.nz(-8, 8), b = R.nz(-8, 8); while (Math.abs(a) === Math.abs(b)) b = R.nz(-8, 8);
    var horiz = R.chance(0.5), withSlope = L > 1;
    function c(eq, sl) { return withSlope ? m(eq) + '; the slope is ' + sl + '.' : m(eq); }
    var right = horiz ? c(Y + ' = ' + num(b), '0') : c(X + ' = ' + num(a), 'undefined');
    var wrongs = horiz ? [c(X + ' = ' + num(a), 'undefined'), c(Y + ' = ' + num(a), '0'), withSlope ? c(Y + ' = ' + num(b), 'undefined') : c(X + ' = ' + num(b), '0')]
                       : [c(Y + ' = ' + num(b), '0'), c(X + ' = ' + num(b), 'undefined'), withSlope ? c(X + ' = ' + num(a), '0') : c(Y + ' = ' + num(a), '0')];
    var axis = L === 3 ? (horiz ? 'perpendicular to the ' + Y + '-axis' : 'perpendicular to the ' + X + '-axis') : (horiz ? 'parallel to the ' + X + '-axis' : 'parallel to the ' + Y + '-axis');
    var ch = mc(R, right, wrongs, [c(Y + ' = ' + num(a + b), '0')]);
    return {
      se: 'A.2G', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>A line passes through ' + m(pt(a, b)) + ' and is ' + axis + '.</p><p>Which ' + (withSlope ? 'statement describes the line' : 'equation represents the line') + '?</p>', key: key(ch),
      hint: horiz ? 'This line is horizontal: every point on it has the same ' + Y + '-value.' : 'This line is vertical: every point on it has the same ' + X + '-value.',
      steps: [horiz ? 'Parallel to the ' + X + '-axis (perpendicular to the ' + Y + '-axis) means horizontal.' : 'Parallel to the ' + Y + '-axis (perpendicular to the ' + X + '-axis) means vertical.',
        horiz ? 'Every point has ' + Y + ' = ' + num(b) + ', so the equation is ' + m(Y + ' = ' + num(b)) + '.' : 'Every point has ' + X + ' = ' + num(a) + ', so the equation is ' + m(X + ' = ' + num(a)) + '.',
        horiz ? 'Horizontal lines have no rise: slope 0.' : 'Vertical lines have no run, and you can’t divide by 0: the slope is undefined.'],
      desmos: ['Type ' + (horiz ? m(Y + ' = ' + num(b)) : m(X + ' = ' + num(a))) + ' and plot ' + pt(a, b) + '.', 'The line goes through the point and runs ' + (horiz ? 'left-right' : 'up-down') + '.']
    };
  }

  /* P2 · A.3F · read the solution of a graphed system (MC) */
  function p02(R, L) {
    var A, B, x0, y0;
    for (;;) {
      A = R.pick(L === 1 ? SL.slice(0, 8) : SL); B = R.pick(L === 1 ? SL.slice(0, 8) : SL);
      if (A[0] * B[1] === B[0] * A[1]) continue;
      x0 = A[1] * B[1] * R.int(-1, 1) || R.int(-3, 3); y0 = R.int(-4, 4);
      var b1 = y0 - A[0] / A[1] * x0, b2 = y0 - B[0] / B[1] * x0;
      if (!lattice(A[0] / A[1], b1) || !lattice(B[0] / B[1], b2) || Math.abs(b1) > 8 || Math.abs(b2) > 8) continue;
      if (x0 === y0 || x0 === -y0) continue;
      break;
    }
    var f1 = function (x) { return A[0] / A[1] * x + b1; }, f2 = function (x) { return B[0] / B[1] * x + b2; };
    var ch = mc(R, pt(x0, y0), [pt(y0, x0), pt(0, b1), pt(-x0, y0)], [pt(0, b2), pt(x0, -y0), pt(x0 + 1, y0), pt(x0, y0 + 2), pt(y0, -x0), pt(x0 - 2, y0 - 1)]);
    var eqs = L === 3 ? '<p>The system is ' + sys(Y + ' = ' + linear(A[0], A[1], b1), Y + ' = ' + linear(B[0], B[1], b2)) + '</p>' : '';
    return {
      se: 'A.3F', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: { graph: { x: [-10, 10], y: [-10, 10], fns: [{ f: f1 }, { f: f2 }], alt: 'Two lines that cross at one point' } },
      stem: '<p>A system of two linear equations is graphed.</p>' + eqs + '<p>What is the solution to the system?</p>', key: key(ch),
      hint: 'The solution is the point that is on both lines: where they cross.',
      steps: ['A solution must make both equations true, so it has to be on both lines.', 'The lines cross at ' + pt(x0, y0) + '.', 'Check: ' + m(num(A[0] / A[1]) + '(' + num(x0) + ')' + term(b1, '', false) + ' = ' + num(y0)) + ' for the first line, and the second line also gives ' + num(y0) + '.'],
      desmos: ['Type ' + m(Y + ' = ' + linear(A[0], A[1], b1)) + ' and ' + m(Y + ' = ' + linear(B[0], B[1], b2)) + ' (read slope and ' + Y + '-intercept from the graph).', 'Tap the intersection: ' + pt(x0, y0) + '.']
    };
  }

  /* P3 · A.3G · estimate a solution that isn't on the grid (MC) */
  function p03(R, L) {
    var A, B, b1, b2, xi, yi;
    for (;;) {
      A = R.pick(SL); B = R.pick(SL); b1 = R.int(-5, 5); b2 = R.int(-5, 5);
      if (A[0] * B[1] === B[0] * A[1]) continue;
      xi = (b2 - b1) / (A[0] / A[1] - B[0] / B[1]); yi = A[0] / A[1] * xi + b1;
      if (Math.abs(xi) > 6 || Math.abs(yi) > 6) continue;
      var fx = Math.abs(xi * 2 - Math.round(xi * 2)), fy = Math.abs(yi * 2 - Math.round(yi * 2));
      if (fx < 0.2 && fy < 0.2 && L > 1) continue;               // want a point between grid lines
      break;
    }
    var ex = Math.round(xi * 2) / 2, ey = Math.round(yi * 2) / 2;
    var ch = mc(R, pt(ex, ey), [pt(ey, ex), pt(-ex, ey), pt(ex + 2, ey - 2)], [pt(ex, -ey), pt(ex - 2, ey + 2), pt(ex + 1.5, ey), pt(ex, ey - 1.5), pt(ex + 3, ey + 3)]);
    return {
      se: 'A.3G', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: { graph: { x: [-10, 10], y: [-10, 10], fns: [{ f: function (x) { return A[0] / A[1] * x + b1; } }, { f: function (x) { return B[0] / B[1] * x + b2; } }], alt: 'Two lines that cross between grid lines' } },
      stem: '<p>The graphs of ' + m(Y + ' = ' + linear(A[0], A[1], b1)) + ' and ' + m(Y + ' = ' + linear(B[0], B[1], b2)) + ' are shown.</p><p>Which ordered pair is the best estimate of the solution to the system?</p>', key: key(ch),
      hint: 'Find where the lines cross, then pick the choice closest to that point.',
      steps: ['Set them equal: ' + m(linear(A[0], A[1], b1) + ' = ' + linear(B[0], B[1], b2)) + '.', 'Solving gives about ' + pt(Math.round(xi * 100) / 100, Math.round(yi * 100) / 100) + '.', 'The closest choice is ' + pt(ex, ey) + '.'],
      desmos: ['Type both equations and tap where they cross: about ' + pt(Math.round(xi * 100) / 100, Math.round(yi * 100) / 100) + '.', 'Pick the answer choice nearest that point.']
    };
  }

  /* P4 · A.3H · system of inequalities: a point in the solution set (L1) or graph it (L2/L3) */
  function p04(R, L) {
    var Ls;
    for (;;) {
      Ls = [0, 1].map(function () { var S = R.pick(L < 3 ? SL.slice(0, 8) : SL); return { p: S, m: S[0] / S[1], b: R.int(-3, 3), op: R.pick(['<', '<=', '>', '>=']) }; });
      if (Ls[0].p[0] * Ls[1].p[1] === Ls[1].p[0] * Ls[0].p[1]) continue;
      if (!lattice(Ls[0].m, Ls[0].b) || !lattice(Ls[1].m, Ls[1].b)) continue;
      var xi = (Ls[1].b - Ls[0].b) / (Ls[0].m - Ls[1].m); if (Math.abs(xi) > 4 || Math.abs(Ls[0].m * xi + Ls[0].b) > 4) continue;
      break;
    }
    function ineq(l) { return Y + ' ' + opTxt(l.op) + ' ' + linear(l.p[0], l.p[1], l.b); }
    function holds(l, x, y) { var t = l.m * x + l.b; return { '<': y < t, '<=': y <= t + 1e-9, '>': y > t, '>=': y >= t - 1e-9 }[l.op]; }
    var stemSys = center(sys(ineq(Ls[0]), ineq(Ls[1])));
    var steps = Ls.map(function (l, k) { return 'Inequality ' + (k + 1) + ': ' + (l.op === '<' || l.op === '>' ? 'dashed' : 'solid') + ' boundary ' + m(Y + ' = ' + linear(l.p[0], l.p[1], l.b)) + ', solutions ' + (l.op[0] === '>' ? 'above' : 'below') + ' it.'; });
    if (L === 1) {
      var good = [], bad = [];
      for (var x = -6; x <= 6; x++) for (var y = -6; y <= 6; y++) {
        var a = holds(Ls[0], x, y), b = holds(Ls[1], x, y);
        if (a && b) good.push([x, y]); else if (a !== b) bad.push([x, y]);
      }
      if (!good.length || bad.length < 6) return p04(R, L);
      var g = R.pick(good), w = R.shuffle(bad).slice(0, 3);
      var ch = mc(R, pt(g[0], g[1]), w.map(function (q) { return pt(q[0], q[1]); }), R.shuffle(bad).slice(0, 4).map(function (q) { return pt(q[0], q[1]); }));
      return {
        se: 'A.3H', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
        stem: '<p>Which ordered pair is in the solution set of this system?</p>' + stemSys, key: key(ch),
        hint: 'Test each point in BOTH inequalities. It has to make both true.',
        steps: steps.concat(['Check ' + pt(g[0], g[1]) + ': it makes both inequalities true. Each other choice fails at least one.']),
        desmos: ['The test calculator can’t graph inequalities, but it can check a point. For each choice, type the right side of each inequality with the choice’s ' + X + '-value, like ' + m(linear(Ls[0].p[0], Ls[0].p[1], Ls[0].b).split(X).join('(' + num(g[0]) + ')')) + ' for ' + pt(g[0], g[1]) + '.', 'Compare each result to the point’s ' + Y + '-value with the inequality’s symbol. The answer makes BOTH inequalities true; every other choice fails at least one.'],
      };
    }
    return {
      se: 'A.3H', cat: 2, type: 'graph', pts: 1,
      stem: '<p>Graph the solution set of the system.</p>' + stemSys,
      graph: { x: [-6, 6], y: [-6, 6], alt: 'Coordinate plane from negative 6 to 6 on both axes' },
      answer: Ls.map(function (l) { return { m: l.m, b: l.b, op: l.op }; }),
      key: Ls.map(function (l) { var q = lattice(l.m, l.b); return (l.op === '<' || l.op === '>' ? 'dashed' : 'solid') + ' line through ' + pt(q[0][0], q[0][1]) + ' and ' + pt(q[1][0], q[1][1]); }).join('; ') + '. The solution set is the region on the correct side of both.',
      hint: 'Use Graph 1 and Graph 2 for the two boundary lines, then pick the one region on the correct side of both.',
      steps: steps.concat(['The solution set is the overlap of the two shaded half-planes.']),
      desmos: ['The test calculator can’t graph inequalities, so graph the boundaries: type ' + m(Y + ' = ' + linear(Ls[0].p[0], Ls[0].p[1], Ls[0].b)) + ' and ' + m(Y + ' = ' + linear(Ls[1].p[0], Ls[1].p[1], Ls[1].b)) + ', and tap two grid points on each to click in Graph 1 and Graph 2.', 'To choose the region, plot a test point like (0, 0) (if it isn’t on a line) and check it in both inequalities. If it makes both true, click its region in Solution Set; if not, test a point in another region.']
    };
  }

  /* P5 · A.9E · exponential regression and prediction (MC) */
  function p05(R, L) {
    var C = R.pick([{ s: 'The table shows the number of users of a new app, ' + Y + ', ' + X + ' months after it launched.', h1: 'Month, ' + X, h2: 'Users, ' + Y, a: [180, 420], b: [1.3, 1.5, 1.6, 1.8], u: 'users' },
                    { s: 'The table shows the value, ' + Y + ', in dollars, of a car ' + X + ' years after it was bought.', h1: 'Year, ' + X, h2: 'Value, ' + Y + ' ($)', a: [18000, 32000], b: [0.82, 0.85, 0.88, 0.9], u: 'dollars' }]);
    var a = R.int(C.a[0] / 10, C.a[1] / 10) * 10, b = R.pick(C.b), xs = [0, 1, 2, 3, 4, 5];
    var ys = xs.map(function (x) { return Math.round(a * Math.pow(b, x) * (1 + R.int(-15, 15) / 1000)); });
    /* exponential fit on ln y (very close to the calculator's fit with this little scatter) */
    var lx = 0, ly = 0, n = xs.length, sxy = 0, sxx = 0;
    xs.forEach(function (x, i) { lx += x; ly += Math.log(ys[i]); }); lx /= n; ly /= n;
    xs.forEach(function (x, i) { sxy += (x - lx) * (Math.log(ys[i]) - ly); sxx += (x - lx) * (x - lx); });
    var B = Math.exp(sxy / sxx), A = Math.exp(ly - sxy / sxx * lx), xp = L === 3 ? 9 : L === 2 ? 8 : 6;
    var pred = Math.round(A * Math.pow(B, xp));
    var mx = lx, my = ys.reduce(function (s2, y) { return s2 + y; }, 0) / n, lin = 0, lxx = 0;
    xs.forEach(function (x, i) { lin += (x - mx) * (ys[i] - my); lxx += (x - mx) * (x - mx); });
    var linPred = Math.round(my + lin / lxx * (xp - mx));
    var w2 = Math.round(A * Math.pow(B, xp - 1)), w3 = Math.round(A * B * xp);
    var ch = mc(R, num(pred), [num(linPred), num(w2), num(w3)], [num(Math.round(pred * 1.35)), num(Math.round(pred * 0.7))]);
    return {
      se: 'A.9E', cat: 5, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: '<p style="margin-top:0">' + C.s + '</p><table class="data"><thead><tr><th scope="col">' + C.h1 + '</th><th scope="col">' + C.h2 + '</th></tr></thead><tbody>' + xs.map(function (x, i) { return '<tr><td>' + x + '</td><td>' + num(ys[i]) + '</td></tr>'; }).join('') + '</tbody></table>',
      stem: '<p>An exponential function is a reasonable fit for the data. Based on an exponential regression, which is closest to the predicted number of ' + C.u + ' when ' + m(X + ' = ' + xp) + '?</p>', key: key(ch),
      hint: 'Use an exponential regression: ' + m(Y + '<sub>1</sub> ~ <i>ab</i><sup>' + X + '<sub>1</sub></sup>') + '. Then evaluate it at ' + m(X + ' = ' + xp) + '.',
      steps: ['The ' + Y + '-values are multiplied by about the same number each step (' + num(Math.round(ys[1] / ys[0] * 100) / 100) + ', ' + num(Math.round(ys[2] / ys[1] * 100) / 100) + ', …), so an exponential model fits.',
        'Exponential regression: about ' + m(Y + ' = ' + num(Math.round(A)) + '(' + num(Math.round(B * 1000) / 1000) + ')<sup>' + X + '</sup>') + '.',
        'At ' + m(X + ' = ' + xp) + ': about ' + num(pred) + '. A linear model gives ' + num(linPred) + ', which ignores the curve.'],
      desmos: [DS.table(xs.map(function (x, i) { return [x, ys[i]]; })), DS.reg('Exponential', 'about ' + m(Y + ' = ' + num(Math.round(A)) + '(' + num(Math.round(B * 1000) / 1000) + ')<sup>' + X + '</sup>')), 'To predict at ' + m(X + ' = ' + xp) + ' (beyond the data), tap ⋮ → <b>Export as custom regression</b>, then type ' + m('<i>a</i><i>b</i><sup>' + xp + '</sup>') + ' on a new line: about ' + num(pred) + '. (Or tap the curve at ' + m(X + ' = ' + xp) + '.)']
    };
  }

  /* P6 · A.12A · is it a function? (MC) */
  function p06(R, L) {
    function pairs(func) {
      var xs = R.shuffle([-4, -3, -2, -1, 0, 1, 2, 3, 4, 5]).slice(0, 4), out = xs.map(function (x) { return [x, R.int(-6, 6)]; });
      if (!func) { var k = R.int(0, 3), y; do { y = R.int(-6, 6); } while (y === out[k][1]); out.push([out[k][0], y]); out = R.shuffle(out); }
      return out;
    }
    function show(p) { return L === 2 ? '<table class="data" style="display:inline-table"><tr><th scope="row">' + X + '</th>' + p.map(function (q) { return '<td>' + num(q[0]) + '</td>'; }).join('') + '</tr><tr><th scope="row">' + Y + '</th>' + p.map(function (q) { return '<td>' + num(q[1]) + '</td>'; }).join('') + '</tr></table>' : m('{' + p.map(function (q) { return pt(q[0], q[1]); }).join(', ') + '}'); }
    var right, wrongs, askNot = L === 3 && R.chance(0.5);
    if (L === 3) {
      var FUN = [Y + ' = ' + X + '<sup>2</sup> − 4', Y + ' = |' + X + '|', Y + ' = 3', Y + ' = 2' + X + ' + 1', Y + ' = √' + X];
      var NOT = [X + ' = ' + Y + '<sup>2</sup>', X + ' = 5', X + '<sup>2</sup> + ' + Y + '<sup>2</sup> = 9', Y + '<sup>2</sup> = ' + X + ' + 1'];
      if (askNot) { right = m(R.pick(NOT)); wrongs = R.shuffle(FUN).slice(0, 3).map(m); }
      else { right = m(R.pick(FUN)); wrongs = R.shuffle(NOT).slice(0, 3).map(m); }
    } else { right = show(pairs(true)); wrongs = [show(pairs(false)), show(pairs(false)), show(pairs(false))]; }
    var ch = mc(R, right, wrongs, L < 3 ? [show(pairs(false)), show(pairs(false))] : []);
    return {
      se: 'A.12A', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which relation is ' + (askNot ? '<b>NOT</b> a function' : 'a function') + '?</p>', key: key(ch),
      hint: 'A function gives each input (' + X + '-value) exactly one output (' + Y + '-value).',
      steps: L === 3 ? ['For an equation, ask: can one ' + X + '-value give two different ' + Y + '-values?', 'Equations like ' + m(X + ' = ' + Y + '<sup>2</sup>') + ', circles, and vertical lines (' + m(X + ' = 5') + ') give two or more ' + Y + '-values for one ' + X + ', so they are not functions.', 'The answer is ' + right + '.']
        : ['Look for an ' + X + '-value that appears twice with different ' + Y + '-values.', 'Each wrong choice repeats an ' + X + '-value with a different ' + Y + '-value, so it is not a function.', 'In the answer, every ' + X + '-value appears only once.'],
      desmos: [L === 3 ? 'The test calculator only graphs equations solved for ' + Y + '. An equation that can’t be written as ' + m(Y + ' = ') + ' one expression, like ' + m(X + ' = ' + Y + '<sup>2</sup>') + ' (that needs ' + m(Y + ' = ±√' + X) + '), gives two ' + Y + '-values for one ' + X + ': not a function. Type the ' + m(Y + ' = …') + ' choices to see each passes the vertical line test.' : 'Plot each choice’s points: type them as a list, like ' + m('(1, 2), (3, 4)') + '. If two points line up on the same vertical line, that relation is not a function.']
    };
  }

  /* P7 · A.12E · solve a literal equation for a variable (MC) */
  function p07(R, L) {
    var Q = [
      [{ f: '<i>d</i> = <i>rt</i>', v: 't', a: '<i>t</i> = ' + F('<i>d</i>', '<i>r</i>'), w: ['<i>t</i> = <i>dr</i>', '<i>t</i> = ' + F('<i>r</i>', '<i>d</i>'), '<i>t</i> = <i>d</i> − <i>r</i>'], why: ['Divide both sides by <i>r</i>.'] },
       { f: '<i>A</i> = <i>lw</i>', v: 'w', a: '<i>w</i> = ' + F('<i>A</i>', '<i>l</i>'), w: ['<i>w</i> = <i>Al</i>', '<i>w</i> = ' + F('<i>l</i>', '<i>A</i>'), '<i>w</i> = <i>A</i> − <i>l</i>'], why: ['Divide both sides by <i>l</i>.'] },
       { f: '<i>V</i> = <i>Bh</i>', v: 'h', a: '<i>h</i> = ' + F('<i>V</i>', '<i>B</i>'), w: ['<i>h</i> = <i>VB</i>', '<i>h</i> = ' + F('<i>B</i>', '<i>V</i>'), '<i>h</i> = <i>V</i> − <i>B</i>'], why: ['Divide both sides by <i>B</i>.'] }],
      [{ f: '<i>P</i> = 2<i>l</i> + 2<i>w</i>', v: 'w', a: '<i>w</i> = ' + F('<i>P</i> − 2<i>l</i>', '2'), w: ['<i>w</i> = <i>P</i> − <i>l</i>', '<i>w</i> = ' + F('<i>P</i>', '2') + ' − 2<i>l</i>', '<i>w</i> = ' + F('<i>P</i> + 2<i>l</i>', '2')], why: ['Subtract 2<i>l</i> from both sides: <i>P</i> − 2<i>l</i> = 2<i>w</i>.', 'Divide both sides by 2.'] },
       { f: '<i>y</i> = <i>mx</i> + <i>b</i>', v: 'x', a: '<i>x</i> = ' + F('<i>y</i> − <i>b</i>', '<i>m</i>'), w: ['<i>x</i> = ' + F('<i>y</i>', '<i>m</i>') + ' − <i>b</i>', '<i>x</i> = ' + F('<i>y</i> + <i>b</i>', '<i>m</i>'), '<i>x</i> = <i>m</i>(<i>y</i> − <i>b</i>)'], why: ['Subtract <i>b</i>: <i>y</i> − <i>b</i> = <i>mx</i>.', 'Divide by <i>m</i>.'] },
       { f: '3<i>x</i> + 4<i>y</i> = 12', v: 'y', a: '<i>y</i> = ' + F('12 − 3<i>x</i>', '4'), w: ['<i>y</i> = 12 − 3<i>x</i> − 4', '<i>y</i> = ' + F('12 + 3<i>x</i>', '4'), '<i>y</i> = ' + F('12', '4') + ' − 3<i>x</i>'], why: ['Subtract 3<i>x</i>: 4<i>y</i> = 12 − 3<i>x</i>.', 'Divide every term by 4.'] }],
      [{ f: '<i>C</i> = ' + F('5', '9') + '(<i>F</i> − 32)', v: 'F', a: '<i>F</i> = ' + F('9', '5') + '<i>C</i> + 32', w: ['<i>F</i> = ' + F('5', '9') + '<i>C</i> + 32', '<i>F</i> = ' + F('9', '5') + '(<i>C</i> + 32)', '<i>F</i> = ' + F('9', '5') + '<i>C</i> − 32'], why: ['Multiply both sides by ' + F('9', '5') + ': ' + F('9', '5') + '<i>C</i> = <i>F</i> − 32.', 'Add 32 to both sides.'] },
       { f: '<i>A</i> = ' + F('1', '2') + '<i>h</i>(<i>b</i><sub>1</sub> + <i>b</i><sub>2</sub>)', v: 'h', a: '<i>h</i> = ' + F('2<i>A</i>', '<i>b</i><sub>1</sub> + <i>b</i><sub>2</sub>'), w: ['<i>h</i> = ' + F('<i>A</i>', '2(<i>b</i><sub>1</sub> + <i>b</i><sub>2</sub>)'), '<i>h</i> = 2<i>A</i> − <i>b</i><sub>1</sub> − <i>b</i><sub>2</sub>', '<i>h</i> = ' + F('2<i>A</i>', '<i>b</i><sub>1</sub>') + ' + <i>b</i><sub>2</sub>'], why: ['Multiply both sides by 2: 2<i>A</i> = <i>h</i>(<i>b</i><sub>1</sub> + <i>b</i><sub>2</sub>).', 'Divide by (<i>b</i><sub>1</sub> + <i>b</i><sub>2</sub>).'] },
       { f: '<i>ax</i> − <i>by</i> = <i>c</i>', v: 'y', a: '<i>y</i> = ' + F('<i>ax</i> − <i>c</i>', '<i>b</i>'), w: ['<i>y</i> = ' + F('<i>c</i> − <i>ax</i>', '<i>b</i>'), '<i>y</i> = ' + F('<i>ax</i> + <i>c</i>', '<i>b</i>'), '<i>y</i> = <i>ax</i> − <i>c</i> − <i>b</i>'], why: ['Subtract <i>ax</i>: −<i>by</i> = <i>c</i> − <i>ax</i>.', 'Divide by −<i>b</i>: <i>y</i> = ' + F('<i>c</i> − <i>ax</i>', '−<i>b</i>') + ' = ' + F('<i>ax</i> − <i>c</i>', '<i>b</i>') + '.'] }]
    ];
    var q = R.pick(Q[L - 1]);
    var ch = mc(R, m(q.a), q.w.map(m));
    return {
      se: 'A.12E', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>The formula ' + m(q.f) + ' is given.</p><p>Which equation is solved for ' + v(q.v) + '?</p>', key: key(ch),
      hint: 'Undo operations around ' + v(q.v) + ' in reverse order, doing the same thing to both sides.',
      steps: q.why.concat(['So ' + m(q.a) + '.']),
      desmos: ['Check with numbers: choose values for the other letters, work out ' + v(q.v) + ' from the original formula, then see which choice gives the same value.']
    };
  }

  window.STAARBank = window.STAARBank || {};
  window.STAARBank.practice = [p01, p02, p03, p04, p05, p06, p07];
})();
