/* =====================================================================
   STAAR Algebra I practice · MASTERS question bank (25 templates)
   ---------------------------------------------------------------------
   Modeled on the Masters STAAR Blitz packet: multi-step, abstract or
   decimal contexts, negative and fractional exponents, recursive
   sequences, asymptotes, factored form from zeros, systems of
   inequalities in the graphing module. All 10 historically hardest
   readiness SEs appear: A.11B (1), A.3D (6), A.5A (11), A.2I (12),
   A.5C (13), A.2A (14), A.7C (18), A.6A (19), A.8A (20), A.9C (23).
   Blueprint: categories 5/5/7/5/3, 30 points.
   ===================================================================== */
(function () {
  var G = window.STAARGen, F = window.SM.frac, RAD = window.SM.rad;
  var num = G.num, money = G.money, frac = G.frac, m = G.m, X = G.X, Y = G.Y, v = G.v;
  var term = G.term, poly = G.poly, linear = G.linear, binom = G.binom, mc = G.mc, MINUS = G.MINUS, DS = G.DS;
  function pt(x, y) { return '(' + num(x) + ', ' + num(y) + ')'; }
  function center(s) { return '<p style="text-align:center">' + s + '</p>'; }
  function sys(a, b) { return '<span class="m" style="display:inline-block;border-left:2px solid currentColor;padding-left:8px;line-height:1.7">' + a + '<br>' + b + '</span>'; }
  function opTxt(op) { return { '<': '&lt;', '<=': '≤', '>': '&gt;', '>=': '≥', '=': '=' }[op]; }
  function flip(op) { return { '<': '>', '<=': '>=', '>': '<', '>=': '<=' }[op]; }
  function key(ch) { return G.letter(ch.answer) + '. ' + ch.choices[ch.answer]; }
  function ex(base, e) { return e === 1 ? base : base + '<sup>' + num(e) + '</sup>'; }
  function table(h1, h2, rows, fmt) {
    fmt = fmt || num;
    return '<table class="data"><thead><tr><th scope="col">' + h1 + '</th><th scope="col">' + h2 + '</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td>' + num(r[0]) + '</td><td>' + fmt(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  /* two grid points with integer coordinates in −5..5 on y = mx + b, or null */
  function lattice(mm, b) {
    for (var x = -5; x <= 5; x++) { var y = mm * x + b; if (Math.abs(y - Math.round(y)) < 1e-9 && Math.abs(y) <= 5) {
      for (var x2 = x + 1; x2 <= 5; x2++) { var y2 = mm * x2 + b; if (Math.abs(y2 - Math.round(y2)) < 1e-9 && Math.abs(y2) <= 5) return [[x, Math.round(y)], [x2, Math.round(y2)]]; } } }
    return null;
  }
  /* point-slope text  y − y1 = m(x − x1) */
  function ptSlope(x1, y1, p, q) {
    var sl = frac(p, q), xs = x1 === 0 ? X : '(' + X + term(-x1, '', false) + ')';
    return (y1 === 0 ? Y : Y + term(-y1, '', false)) + ' = ' + (p === q ? '' : p === -q ? MINUS : sl) + xs;
  }

  /* 1 · A.11B · power of a product and quotient, negative exponents (dnd, 2) */
  function q01(R) {
    var c, n, d, p, q, r, s, E, Fe, co;
    for (;;) {
      c = R.pick([2, 3]); n = R.pick([2, 3]); d = R.pick([1, 2, 3, 4, 6, 8, 9]);
      if (Math.pow(c, n) % d) continue;
      co = Math.pow(c, n) / d;
      p = R.nz(-3, 4); q = R.nz(-3, 4); r = R.nz(-4, 6); s = R.nz(-4, 6);
      E = p * n - r; Fe = q * n - s;
      if (co < 2 || !E || !Fe || E === Fe || Math.abs(E) > 12 || Math.abs(Fe) > 12 || co === E || co === Fe) continue;
      if (!(p < 0 || q < 0 || r < 0 || s < 0)) continue;
      break;
    }
    function mono(cc, a, b) { return (cc === 1 ? '' : num(cc)) + ex(X, a) + ex(Y, b); }
    var expr = F('(' + mono(c, p, q) + ')<sup>' + n + '</sup>', mono(d, r, s));
    var tiles = [num(co), num(E), num(Fe)];
    [p + n - r, q + n - s, p * n + r, q * n + s, c * n / d, -E, -Fe].forEach(function (w) {
      var t = num(w); if (w && tiles.indexOf(t) === -1 && tiles.length < 8 && Math.abs(w - Math.round(w)) < 1e-9) tiles.push(t);
    });
    var k = 1; while (tiles.length < 8) { var t2 = num(E + Fe + k++); if (tiles.indexOf(t2) === -1) tiles.push(t2); }
    tiles = R.shuffle(tiles);
    return {
      se: 'A.11B', cat: 1, type: 'dnd', pts: 2,
      stem: '<p>Which expression is equivalent to ' + m(expr) + ' for all values of ' + X + ' and ' + Y + ' where the expression is defined?</p>',
      direct: 'Drag the correct number into each box. Not all numbers will be used.',
      template: '<span class="m">{{0}} <i>x</i>{{1:sup}} <i>y</i>{{2:sup}}</span>', tiles: tiles, answer: [num(co), num(E), num(Fe)],
      key: m(num(co) + ex(X, E) + ex(Y, Fe)),
      hint: 'Power of a product first: raise the number and multiply each exponent by ' + n + '. Then divide: subtract exponents (top minus bottom).',
      steps: [
        'Power of a product: ' + m('(' + mono(c, p, q) + ')<sup>' + n + '</sup> = ' + mono(Math.pow(c, n), p * n, q * n)) + '.',
        'Divide the numbers: ' + m(Math.pow(c, n) + ' ÷ ' + d + ' = ' + num(co)) + '.',
        'Quotient of powers: ' + m(X + ': ' + num(p * n) + ' − (' + num(r) + ') = ' + num(E)) + ' and ' + m(Y + ': ' + num(q * n) + ' − (' + num(s) + ') = ' + num(Fe)) + '.',
        'The expression is ' + m(num(co) + ex(X, E) + ex(Y, Fe)) + '. (Negative exponents are fine here; the boxes ask for the exponent.)'],
      desmos: ['Check with numbers: let ' + m(X + ' = 2') + ' and ' + m(Y + ' = 3') + '. Type the original with those values.',
        'Then type ' + m(num(co) + '·2<sup>' + num(E) + '</sup>·3<sup>' + num(Fe) + '</sup>') + '. Both give ' + num(Math.round(co * Math.pow(2, E) * Math.pow(3, Fe) * 10000) / 10000) + '.']
    };
  }

  /* 2 · A.12C · recursive sequence, first four terms (MC) */
  function q02(R) {
    var arith = R.chance(0.5), a, d, terms, w1, w2, w3, rule, i;
    function L(arr) { return arr.map(num).join(', '); }
    if (arith) {
      a = R.int(-12, 25); d = R.nz(-9, 9); while (Math.abs(d) < 2) d = R.nz(-9, 9);
      terms = [0, 1, 2, 3].map(function (k) { return a + k * d; });
      w1 = [0, 1, 2, 3].map(function (k) { return a * Math.pow(d, k); });
      w2 = [1, 2, 3, 4].map(function (k) { return a + k * d; });
      w3 = [0, 1, 2, 3].map(function (k) { return a - k * d; });
      rule = m(v('f') + '(' + v('n') + ') = ' + v('f') + '(' + v('n') + ' − 1)' + term(d, '', false));
    } else {
      d = R.pick([2, 3, -2, -3]); a = R.pick([1, 2, 3, 4, 5, -2, -3]);
      terms = [0, 1, 2, 3].map(function (k) { return a * Math.pow(d, k); });
      w1 = [0, 1, 2, 3].map(function (k) { return a + k * d; });
      w2 = [1, 2, 3, 4].map(function (k) { return a * Math.pow(d, k); });
      w3 = [0, 1, 2, 3].map(function (k) { return a * Math.pow(-d, k); });
      rule = m(v('f') + '(' + v('n') + ') = ' + num(d) + v('f') + '(' + v('n') + ' − 1)');
    }
    var ch = mc(R, L(terms), [L(w1), L(w2), L(w3)], [L(terms.map(function (t) { return t + 1; }))]);
    return {
      se: 'A.12C', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>A sequence is defined by ' + m(v('f') + '(1) = ' + num(a)) + ' and ' + rule + ' for each whole number ' + v('n') + ', where ' + m(v('n') + ' &gt; 1') + '.</p><p>What are the first four terms of the sequence?</p>', key: key(ch),
      hint: 'Each term comes from the one before it. Start with ' + m(v('f') + '(1)') + '.',
      steps: [m(v('f') + '(1) = ' + num(terms[0])) + '.'].concat([1, 2, 3].map(function (k) {
        return m(v('f') + '(' + (k + 1) + ') = ' + (arith ? v('f') + '(' + k + ')' + term(d, '', false) + ' = ' + num(terms[k - 1]) + term(d, '', false) : num(d) + '·' + v('f') + '(' + k + ') = ' + num(d) + '(' + num(terms[k - 1]) + ')') + ' = ' + num(terms[k])) + '.';
      })),
      desmos: arith ? ['Each term ' + (d > 0 ? 'adds ' + d : 'subtracts ' + (-d)) + '. Type ' + m(num(a) + term(d, '', false)) + ', then keep ' + (d > 0 ? 'adding' : 'subtracting') + ' on new lines.', 'Or type ' + m(Y + ' = ' + num(a) + ' + ' + (d < 0 ? '(' + num(d) + ')' : d) + '(' + X + ' − 1)') + ' and tap ' + m(X + ' = 1, 2, 3, 4') + '.']
        : ['Each term is multiplied by ' + num(d) + '. Type ' + m(Y + ' = ' + num(a) + '(' + num(d) + ')<sup>' + X + ' − 1</sup>') + ' and make a table with ' + m(X + ' = 1, 2, 3, 4') + '.', 'The table shows ' + L(terms) + '.']
    };
  }

  /* 3 · A.10E · two factors of a trinomial with a negative leading term (multiselect, 2) */
  function q03(R) {
    var p, q, s;
    do { p = R.int(2, 7); q = R.nz(-9, 9); s = R.nz(-9, 9); } while (G.gcd(p, q) !== 1 || Math.abs(q) === Math.abs(s) || p * s + q === 0 || Math.abs(q) === p || Math.abs(s) === 1 && Math.abs(q) === 1);
    /* f = −(p x + q)(x + s) */
    var A = -p, B = -(p * s + q), Cc = -q * s;
    var f1 = R.chance(0.5) ? [p, q] : [-p, -q], f2 = R.chance(0.5) ? [1, s] : [-1, -s];
    function b(c) { return m(binom(c[0], c[1])); }
    var correct = [b(f1), b(f2)];
    var cand = [[p, -q], [-p, q], [1, -s], [-1, s], [Math.abs(q), p], [p, s], [-p, -s], [1, q]];
    function isFactor(c) { return (c[0] === p && c[1] === q) || (c[0] === -p && c[1] === -q) || (c[0] === 1 && c[1] === s) || (c[0] === -1 && c[1] === -s); }
    var seen = {}; correct.forEach(function (c) { seen[G.plain(c)] = 1; });
    var wrong = [];
    R.shuffle(cand).forEach(function (c) { var t = b(c), k = G.plain(t); if (wrong.length < 4 && !isFactor(c) && !seen[k]) { seen[k] = 1; wrong.push(t); } });
    var all = R.shuffle(correct.concat(wrong)), ans = [all.indexOf(correct[0]), all.indexOf(correct[1])].sort();
    return {
      se: 'A.10E', cat: 1, type: 'multi', pts: 2, limit: 2,
      stem: '<p>Which expressions are factors of ' + m(poly(A, B, Cc)) + '?</p>',
      direct: 'Select TWO correct answers.', choices: all, answer: ans, key: ans.map(G.letter).join(' and ') + '.',
      hint: 'Factor out ' + MINUS + '1 first, then factor what is left. A factor times ' + MINUS + '1 is still a factor.',
      steps: ['Factor out ' + MINUS + '1: ' + m(poly(A, B, Cc) + ' = ' + MINUS + '(' + poly(p, p * s + q, q * s) + ')') + '.',
        'Factor: ' + m(poly(p, p * s + q, q * s) + ' = ' + binom(p, q) + binom(1, s)) + '.',
        'So ' + m(binom(p, q)) + ' and ' + m(binom(1, s)) + ' are factors, and so are their opposites ' + m(binom(-p, -q)) + ' and ' + m(binom(-1, -s)) + '.',
        'The two listed factors are ' + correct.join(' and ') + '.'],
      desmos: ['Type ' + m(Y + ' = ' + poly(A, B, Cc)) + ' and tap the ' + X + '-intercepts: ' + pt(-q / p, 0) + ' and ' + pt(-s, 0) + '.',
        'A factor is 0 at a zero. ' + m(binom(p, q)) + ' is 0 when ' + m(X + ' = ' + num(-q / p)) + ' and ' + m(binom(1, s)) + ' is 0 when ' + m(X + ' = ' + num(-s)) + '.']
    };
  }

  /* 4 · A.10F · factor completely: GCF then difference of squares (MC) */
  function q04(R) {
    var k = R.pick([2, 3, 4, 5, 6, -2, -3]), a = R.int(2, 9), sq = R.chance(0.3);
    var right, ch, P;
    if (!sq) {
      P = poly(k, 0, -k * a * a);
      right = m(num(k) + binom(1, -a) + binom(1, a));
      ch = mc(R, right, [m(num(k) + '(' + X + term(-a, '', false) + ')<sup>2</sup>'), m(binom(k, -a) + binom(1, a)), m(num(k) + binom(1, -a * a) + binom(1, a * a))], [m(binom(1, -k * a) + binom(1, k * a))]);
    } else {
      P = poly(k, -2 * k * a, k * a * a);
      right = m(num(k) + '(' + X + term(-a, '', false) + ')<sup>2</sup>');
      ch = mc(R, right, [m(num(k) + binom(1, -a) + binom(1, a)), m(num(k) + '(' + X + term(a, '', false) + ')<sup>2</sup>'), m('(' + term(k, X, true) + term(-a, '', false) + ')<sup>2</sup>')], [m(num(k) + '(' + X + term(-a * a, '', false) + ')<sup>2</sup>')]);
    }
    return {
      se: 'A.10F', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which expression shows ' + m(P) + ' factored completely?</p>', key: key(ch),
      hint: 'Take out the greatest common factor, ' + num(k) + ', first. Then look at what is left.',
      steps: sq ? ['GCF: ' + m(P + ' = ' + num(k) + '(' + poly(1, -2 * a, a * a) + ')') + '.', m(poly(1, -2 * a, a * a)) + ' is a perfect square trinomial: ' + m('(' + X + term(-a, '', false) + ')<sup>2</sup>') + '.', 'Completely factored: ' + right + '.']
        : ['GCF: ' + m(P + ' = ' + num(k) + '(' + poly(1, 0, -a * a) + ')') + '.', m(poly(1, 0, -a * a)) + ' is a difference of squares: ' + m(X + '<sup>2</sup> − ' + a + '<sup>2</sup> = ' + binom(1, -a) + binom(1, a)) + '.', 'Completely factored: ' + right + '.'],
      desmos: ['Type ' + m(Y + ' = ' + P) + ' and the answer as a second line. The graphs match exactly.', 'Tap the ' + X + '-intercepts: ' + (sq ? pt(a, 0) + ' only (the vertex touches the axis).' : pt(-a, 0) + ' and ' + pt(a, 0) + '.')]
    };
  }

  /* 5 · A.11A · simplify a radical with variables (MC) */
  function q05(R) {
    var s = R.int(2, 6), t = R.pick([2, 3, 5, 6, 7]), e = R.int(1, 3), f = R.int(1, 3), o = R.pick([0, 1]);
    var inside = (s * s * t) + ex(X, 2 * e + o) + ex(Y, 2 * f);
    function ans(c, xe, ye, rt) { return m((c === 1 ? '' : num(c)) + ex(X, xe) + ex(Y, ye) + RAD(rt)); }
    var rt = t + (o ? X : '');
    var right = ans(s, e, f, rt);
    var ch = mc(R, right, [ans(s, 2 * e, 2 * f, rt), ans(s * s, e, f, rt), o ? ans(s, e + 1, f, String(t)) : ans(t, e, f, String(s))], [ans(s, e, f, (s * t) + (o ? X : '')), ans(s + 1, e, f, rt)]);
    return {
      se: 'A.11A', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which expression is equivalent to ' + m(RAD(inside)) + ', where ' + m(X + ' ≥ 0') + ' and ' + m(Y + ' ≥ 0') + '?</p>', key: key(ch),
      hint: 'Split into perfect squares and leftovers. A perfect square power has an even exponent; take half of it out.',
      steps: [m(s * s * t + ' = ' + s * s + ' · ' + t) + ', so ' + num(s) + ' comes out and ' + t + ' stays inside.',
        o ? m(ex(X, 2 * e + 1) + ' = ' + ex(X, 2 * e) + ' · ' + X) + ': ' + m(ex(X, e)) + ' comes out and one ' + X + ' stays inside.' : m(RAD(ex(X, 2 * e)) + ' = ' + ex(X, e)) + '.',
        m(RAD(ex(Y, 2 * f)) + ' = ' + ex(Y, f)) + '.', 'Together: ' + right + '.'],
      desmos: ['Check with numbers: let ' + m(X + ' = 2') + ' and ' + m(Y + ' = 3') + '. Type the original with those values and type the answer with those values.', 'Both give the same decimal. A wrong choice gives a different decimal.']
    };
  }

  /* 6 · A.3D · graph a system of two linear inequalities (graphing module) */
  function q06(R) {
    var S = [[1, 1], [-1, 1], [2, 1], [-2, 1], [1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [3, 2], [-3, 2], [0, 1]];
    var L1, L2;
    for (;;) {
      var a = R.pick(S), b = R.pick(S), b1 = R.int(-3, 3), b2 = R.int(-3, 3);
      if (a[0] * b[1] === b[0] * a[1]) continue;
      L1 = { m: a[0] / a[1], b: b1, p: a, op: R.pick(['<', '<=', '>', '>=']) }; L2 = { m: b[0] / b[1], b: b2, p: b, op: R.pick(['<', '<=', '>', '>=']) };
      if (!lattice(L1.m, L1.b) || !lattice(L2.m, L2.b)) continue;
      var xi = (L2.b - L1.b) / (L1.m - L2.m), yi = L1.m * xi + L1.b;
      if (Math.abs(xi) > 4 || Math.abs(yi) > 4) continue;
      if ((L1.op === '<' || L1.op === '>') === (L2.op === '<' || L2.op === '>') && R.chance(0.7)) continue;
      break;
    }
    function ineq(L) { return Y + ' ' + opTxt(L.op) + ' ' + linear(L.p[0], L.p[1], L.b); }
    var TP = [0, 0];
    (function () { for (var yy = 5; yy >= -5; yy--) for (var xx = -5; xx <= 5; xx++) { var ok = [L1, L2].every(function (l) { var t = l.m * xx + l.b; return l.op[0] === '>' ? yy > t + 0.5 : yy < t - 0.5; }); if (ok) { TP = [xx, yy]; return; } } })();
    function desc(L) { var g = lattice(L.m, L.b); return 'a ' + (L.op === '<' || L.op === '>' ? 'dashed' : 'solid') + ' line through ' + pt(g[0][0], g[0][1]) + ' and ' + pt(g[1][0], g[1][1]); }
    var sideTxt = function (L) { return (L.op[0] === '>' ? 'above' : 'below') + ' ' + m(Y + ' = ' + linear(L.p[0], L.p[1], L.b)); };
    return {
      se: 'A.3D', cat: 2, type: 'graph', pts: 1,
      stem: '<p>Graph the solution set of this system of inequalities.</p>' + center(sys(ineq(L1), ineq(L2))),
      graph: { x: [-6, 6], y: [-6, 6], alt: 'Coordinate plane from negative 6 to 6 on both axes' },
      answer: [{ m: L1.m, b: L1.b, op: L1.op }, { m: L2.m, b: L2.b, op: L2.op }],
      key: 'Graph 1: ' + desc(L1) + '. Graph 2: ' + desc(L2) + '. Shade the region that is ' + sideTxt(L1) + ' and ' + sideTxt(L2) + '.',
      hint: 'Graph each boundary line on its own Graph button. The solution set is where both shadings overlap.',
      steps: ['First inequality: ' + desc(L1) + '. Its solutions are ' + sideTxt(L1) + '.',
        'Second inequality: ' + desc(L2) + '. Its solutions are ' + sideTxt(L2) + '.',
        'The lines cross at ' + pt(Math.round(((L2.b - L1.b) / (L1.m - L2.m)) * 100) / 100, Math.round((L1.m * (L2.b - L1.b) / (L1.m - L2.m) + L1.b) * 100) / 100) + '. The solution set is the one region that is on the correct side of both lines.',
        'Check a point in that region in both inequalities.'],
      desmos: ['The test calculator can’t graph inequalities, so graph the two boundary lines: type ' + m(Y + ' = ' + linear(L1.p[0], L1.p[1], L1.b)) + ' and ' + m(Y + ' = ' + linear(L2.p[0], L2.p[1], L2.b)) + '. Tap grid points on each to click in Graph 1 and Graph 2.', 'To find the right region, plot a test point inside one region, like ' + DS.pts([[TP[0], TP[1]]]) + ', and check it in both inequalities. The solution set is the one region whose points make BOTH true.']
    };
  }

  /* 7 · A.3C · graph a line given in standard form (graphing module) */
  function q07(R) {
    var p, q, b, A, B, Cc;
    for (;;) {
      var S = R.pick([[2, 3], [-2, 3], [1, 2], [-1, 2], [3, 2], [-3, 2], [3, 4], [-3, 4], [4, 3], [-4, 3], [-1, 1], [2, 1], [-2, 1]]);
      p = S[0]; q = S[1]; b = R.nz(-4, 4);
      if (!lattice(p / q, b)) continue;
      A = -p; B = q; Cc = q * b; if (A < 0) { A = -A; B = -B; Cc = -Cc; }
      break;
    }
    var std = term(A, X, true) + term(B, Y, false) + ' = ' + num(Cc), g = lattice(p / q, b);
    return {
      se: 'A.3C', cat: 2, type: 'graph', pts: 1,
      stem: '<p>Graph the line represented by the equation ' + m(std) + '.</p>',
      graph: { x: [-6, 6], y: [-6, 6], alt: 'Coordinate plane from negative 6 to 6 on both axes' },
      answer: { m: p / q, b: b, op: '=' },
      key: 'The line through ' + pt(g[0][0], g[0][1]) + ' and ' + pt(g[1][0], g[1][1]) + ' (slope ' + frac(p, q) + ', ' + Y + '-intercept ' + num(b) + ').',
      hint: 'Solve for ' + Y + ', or find the intercepts: let ' + m(X + ' = 0') + ', then let ' + m(Y + ' = 0') + '.',
      steps: ['Solve for ' + Y + ': ' + m(term(B, Y, true) + ' = ' + term(-A, X, true) + term(Cc, '', false)) + ', so ' + m(Y + ' = ' + linear(p, q, b)) + '.',
        'The ' + Y + '-intercept is ' + num(b) + ' and the slope is ' + m(frac(p, q)) + '.',
        'Two grid points: ' + pt(g[0][0], g[0][1]) + ' and ' + pt(g[1][0], g[1][1]) + '. Click them to draw the line.'],
      desmos: ['The test calculator can’t graph a line written with ' + X + ' and ' + Y + ' on the same side, so solve for ' + Y + ' first: ' + m(Y + ' = ' + linear(p, q, b)) + '. Type that.', 'Tap the line to find grid points such as ' + pt(g[0][0], g[0][1]) + ' and ' + pt(g[1][0], g[1][1]) + '. Click those two points in the graphing module.']
    };
  }

  /* 8 · A.3B · rate of change from a decimal table (inline, 2) */
  function q08(R) {
    var C = R.pick([
      { intro: 'The altitude of an airplane is changing at a constant rate. The table shows the altitude ' + Y + ', in feet, after ' + X + ' minutes.', h1: 'Time, ' + X + ' (minutes)', h2: 'Altitude, ' + Y + ' (feet)', what: 'The altitude of the airplane', unit: 'feet per minute', rates: [-3000, -2400, -1800, -1500, 1200, 2000], base: [24000, 36000] },
      { intro: 'The water level in a reservoir is changing at a constant rate. The table shows the depth ' + Y + ', in inches, after ' + X + ' days.', h1: 'Time, ' + X + ' (days)', h2: 'Depth, ' + Y + ' (inches)', what: 'The depth of the water', unit: 'inches per day', rates: [-4, -2.5, -1.5, 1.5, 2, 3.5], base: [80, 140] }
    ]);
    var r = R.pick(C.rates), y0 = R.int(C.base[0] / 100, C.base[1] / 100) * 100;
    if (Math.abs(r) < 10) y0 = R.int(C.base[0], C.base[1]);
    var ts = R.pick([[1.5, 3.25, 6], [0.5, 2.25, 4], [1, 2.5, 5.5], [0.75, 3, 4.5]]);
    var rows = ts.map(function (t) { return [t, Math.round((y0 + r * t) * 100) / 100]; });
    var dy = Math.round((rows[1][1] - rows[0][1]) * 100) / 100, R0 = Math.abs(r);
    var opts1 = ['increases', 'decreases'];
    var opts2 = R.shuffle([num(R0), num(Math.abs(dy)), num(Math.round(R0 / 2 * 100) / 100), num(R0 * 2)].filter(function (x, i, a) { return a.indexOf(x) === i; }));
    while (opts2.length < 4) opts2.push(num(R0 + opts2.length * 7));
    return {
      se: 'A.3B', cat: 2, type: 'inline', pts: 2,
      stim: '<p style="margin-top:0">' + C.intro + '</p>' + table(C.h1, C.h2, rows),
      stem: '<p>Complete the statement that describes the rate of change of ' + Y + ' with respect to ' + X + '.</p><p>' + C.what + ' {{0}} at a rate of {{1}} ' + C.unit + '.</p>',
      menus: [opts1, opts2], answer: [r < 0 ? 1 : 0, opts2.indexOf(num(R0))],
      key: C.what + ' ' + (r < 0 ? 'decreases' : 'increases') + ' at a rate of ' + num(R0) + ' ' + C.unit + '.',
      hint: 'Rate = change in ' + Y + ' ÷ change in ' + X + '. The ' + X + '-values are not evenly spaced, so divide.',
      steps: ['Use the first two rows: change in ' + Y + ' = ' + m(num(rows[1][1]) + ' − ' + num(rows[0][1]) + ' = ' + num(dy)) + ', change in ' + X + ' = ' + m(num(ts[1]) + ' − ' + num(ts[0]) + ' = ' + num(ts[1] - ts[0])) + '.',
        'Rate: ' + m(F(num(dy), num(ts[1] - ts[0])) + ' = ' + num(r)) + ' ' + C.unit + '.',
        (r < 0 ? 'Negative, so it decreases' : 'Positive, so it increases') + ' by ' + num(R0) + ' ' + C.unit + '. (' + num(Math.abs(dy)) + ' is the change over ' + num(ts[1] - ts[0]) + ' units of time, not 1.)'],
      desmos: [DS.table(rows), DS.reg('Linear', m(Y + ' = ' + num(r) + X + term(rows[0][1] - r * ts[0], '', false)), 'The number multiplied by ' + X + ', ' + num(r) + ', is the rate: ' + (r < 0 ? 'negative, so it decreases' : 'positive, so it increases') + ' by ' + num(R0) + ' ' + C.unit + '.')]
    };
  }

  /* 9 · A.4C · use a trend line backward: find x for a target y (MC) */
  function q09(R) {
    var C = R.pick([{ x: 'hours a student studies', y: 'test score', need: 'to earn a predicted score of', u: 'hours', mm: [3.5, 4, 4.5, 5.5, 6], b: [38, 55] },
                    { x: 'number of employees at a store', y: 'weekly sales, in hundreds of dollars', need: 'for predicted weekly sales of', u: 'employees', mm: [2.5, 3.2, 4.5, 5.25], b: [12, 30] }]);
    var mm = R.pick(C.mm), b = R.int(C.b[0], C.b[1]), x = R.int(4, 12), y = Math.round((mm * x + b) * 100) / 100;
    var ch = mc(R, num(x), [num(Math.round((mm * y + b) * 100) / 100), num(Math.round((y + b) / mm * 100) / 100), num(Math.round((y / mm) * 100) / 100)], [num(x + 2), num(x - 2)]);
    return {
      se: 'A.4C', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>The equation ' + m(Y + ' = ' + num(mm) + X + ' + ' + b) + ' models the relationship between the ' + C.x + ', ' + X + ', and the ' + C.y + ', ' + Y + '.</p><p>Based on the model, what value of ' + X + ' is predicted ' + C.need + ' ' + num(y) + '?</p>', key: key(ch),
      hint: 'This time you know ' + Y + '. Put ' + num(y) + ' in for ' + Y + ' and solve for ' + X + '.',
      steps: ['Substitute ' + m(Y + ' = ' + num(y)) + ': ' + m(num(y) + ' = ' + num(mm) + X + ' + ' + b) + '.', 'Subtract ' + b + ': ' + m(num(Math.round((y - b) * 100) / 100) + ' = ' + num(mm) + X) + '.', 'Divide by ' + num(mm) + ': ' + m(X + ' = ' + num(x)) + '.'],
      desmos: [DS.solve(num(mm) + X + ' + ' + b, num(y), x), 'Or type ' + m(Y + ' = ' + num(mm) + X + ' + ' + b) + ' and ' + m(Y + ' = ' + num(y)) + ', set the window with the wrench, and tap where they cross: ' + pt(x, y) + '.']
    };
  }

  /* 10 · A.3E · combined change to f(x) = x (MC) */
  function q10(R) {
    var A = R.pick([[2, 1], [3, 1], [1, 2], [1, 3], [-2, 1], [-1, 2], [-3, 1], [-1, 1]]), a = A[0] / A[1], k = R.nz(-6, 6);
    function steep(x) { var s = Math.abs(x); return s > 1 ? 'steeper than' : s < 1 ? 'less steep than' : 'the same steepness as'; }
    function d(aa, kk) { return 'The graph of ' + v('g') + ' is ' + steep(aa) + ' the graph of ' + v('f') + ', ' + (aa < 0 ? 'slants the opposite way, ' : 'slants the same way, ') + 'and has a ' + Y + '-intercept of ' + num(kk) + '.'; }
    var right = d(a, k);
    var ch = mc(R, right, [d(-a, k), d(a, -k), d(1 / a, k)], [d(-1 / a, k), d(a, 0)]);
    var gx = (A[1] === 1 ? (A[0] === -1 ? MINUS : num(A[0])) : frac(A[0], A[1])) + v('f') + '(' + X + ')' + term(k, '', false);
    return {
      se: 'A.3E', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>The function ' + m(v('f') + '(' + X + ') = ' + X) + ' is transformed to ' + m(v('g') + '(' + X + ') = ' + gx) + '.</p><p>Which statement best compares the graphs?</p>', key: key(ch),
      hint: 'Write ' + m(v('g') + '(' + X + ')') + ' in slope-intercept form. Compare its slope to 1 and find its ' + Y + '-intercept.',
      steps: [m(v('g') + '(' + X + ') = ' + linear(A[0], A[1], k)) + ': slope ' + m(frac(A[0], A[1])) + ', ' + Y + '-intercept ' + num(k) + '.',
        'The slope of ' + v('f') + ' is 1. ' + (Math.abs(a) > 1 ? 'The absolute value ' + num(Math.abs(a)) + ' is more than 1: steeper.' : Math.abs(a) < 1 ? 'The absolute value ' + frac(Math.abs(A[0]), A[1]) + ' is less than 1: less steep.' : 'The absolute value is 1: same steepness.'),
        a < 0 ? 'The slope is negative, so the line falls left to right, the opposite of ' + v('f') + '.' : 'The slope is positive, like ' + v('f') + '.'],
      desmos: ['Type ' + m(Y + ' = ' + X) + ' and ' + m(Y + ' = ' + linear(A[0], A[1], k)) + '.', 'Compare how fast each rises or falls, and tap where the second crosses the ' + Y + '-axis: ' + pt(0, k) + '.']
    };
  }

  /* 11 · A.5A · equation with a fraction and variables on both sides (typed) */
  function q11(R) {
    var a, bb, c, d, e, f, x, g;
    for (;;) {
      a = R.pick([1, 2, 3, 5]); bb = R.pick([2, 3, 4]); if (G.gcd(a, bb) !== 1) continue;
      c = R.nz(-3, 4); d = R.nz(-4, 4); e = R.nz(-9, 9); f = R.nz(-6, 6); x = R.nz(-8, 8);
      if (a * c === f) continue;
      g = a * c * x + a * d - e - f * x;
      if (g === 0 || Math.abs(g) > 60) continue; break;
    }
    var L = F(a, bb) + binom(bb * c, bb * d) + term(-e, '', false), Rr = term(f, X, true) + term(g, '', false);
    var k = a * c - f;
    return {
      se: 'A.5A', cat: 3, type: 'eq', pts: 1,
      stem: '<p>What value of ' + X + ' makes this equation true?</p>' + center(m(L + ' = ' + Rr)),
      direct: 'Type your answer in the box.', answer: { kind: 'num', value: x }, key: m(X + ' = ' + num(x)),
      hint: 'Distribute ' + F(a, bb) + ' first: ' + bb + ' divides evenly into both terms.',
      steps: ['Distribute: ' + m(F(a, bb) + binom(bb * c, bb * d) + ' = ' + term(a * c, X, true) + term(a * d, '', false)) + '.',
        'The equation is ' + m(term(a * c, X, true) + term(a * d - e, '', false) + ' = ' + Rr) + '.',
        'Collect ' + X + '-terms: ' + m(term(k, X, true) + ' = ' + num(g - a * d + e)) + '.',
        'Divide by ' + num(k) + ': ' + m(X + ' = ' + num(x)) + '.'],
      desmos: [DS.solve(L, Rr, x), 'Or type ' + m(Y + ' = ' + L) + ' and ' + m(Y + ' = ' + Rr) + ' and tap the intersection: ' + pt(x, f * x + g) + '.']
    };
  }

  /* 12 · A.2I · system from two purchases (MC) */
  function q12(R) {
    var C = R.pick([{ a: 'hot dogs', a1: 'hot dog', b: 'bags of popcorn', b1: 'bag of popcorn', who: 'family', x: 'the price in dollars of a hot dog', y: 'the price in dollars of a bag of popcorn' },
                    { a: 'notebooks', a1: 'notebook', b: 'packs of pens', b1: 'pack of pens', who: 'student', x: 'the price in dollars of a notebook', y: 'the price in dollars of a pack of pens' },
                    { a: 'adult tickets', a1: 'adult ticket', b: 'child tickets', b1: 'child ticket', who: 'group', x: 'the price in dollars of an adult ticket', y: 'the price in dollars of a child ticket' }]);
    var px = R.pick([1.25, 1.5, 2.25, 2.5, 3.75, 4.5, 6.5]), py = R.pick([0.75, 1, 1.75, 2, 3.25]);
    var n1, k1, n2, k2;
    do { n1 = R.int(1, 5); k1 = R.int(1, 5); n2 = R.int(1, 6); k2 = R.int(1, 6); } while (n1 * k2 === n2 * k1 || n1 === k1 || n2 === k2 || (n1 === n2 && k1 === k2));
    var T1 = n1 * px + k1 * py, T2 = n2 * px + k2 * py;
    function e(a, b, t) { return term(a, X, true) + term(b, Y, false) + ' = ' + num(t); }
    var right = sys(e(n1, k1, T1), e(n2, k2, T2));
    var ch = mc(R, right, [sys(e(n2, k2, T1), e(n1, k1, T2)), sys(e(n1, n2, T1), e(k1, k2, T2)), sys(e(k1, n1, T1), e(k2, n2, T2))], [sys(e(n1, k1, T2), e(n2, k2, T1)), sys(e(k1, k2, T1), e(n1, n2, T2)), sys(e(n2, k1, T1), e(n1, k2, T2)), sys(e(n1, k1, T1 + T2), e(n2, k2, T2))]);
    return {
      se: 'A.2I', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>One ' + C.who + ' paid ' + money(T1) + ' for ' + n1 + ' ' + (n1 === 1 ? C.a1 : C.a) + ' and ' + k1 + ' ' + (k1 === 1 ? C.b1 : C.b) + '. Another ' + C.who + ' paid ' + money(T2) + ' for ' + n2 + ' ' + (n2 === 1 ? C.a1 : C.a) + ' and ' + k2 + ' ' + (k2 === 1 ? C.b1 : C.b) + '.</p><p>Which system of equations can be used to determine ' + C.x + ', ' + X + ', and ' + C.y + ', ' + Y + '?</p>', key: key(ch),
      hint: 'Write one equation for each ' + C.who + ': (number of the first item)' + X + ' + (number of the second)' + Y + ' = what they paid.',
      steps: ['First ' + C.who + ': ' + n1 + ' at ' + X + ' dollars and ' + k1 + ' at ' + Y + ' dollars: ' + m(e(n1, k1, T1)) + '.', 'Second ' + C.who + ': ' + m(e(n2, k2, T2)) + '.', 'Each equation keeps one ' + C.who + '’s numbers together with that ' + C.who + '’s total.'],
      desmos: ['Plot the prices as a point: type ' + DS.pts([[px, py]]) + ' (' + X + ' = ' + money(px) + ', ' + Y + ' = ' + money(py) + '). The right system must work for this point.', 'Check each equation with those numbers: type ' + m(n1 + '(' + num(px) + ') + ' + k1 + '(' + num(py) + ')') + ' = ' + num(T1) + ' and ' + m(n2 + '(' + num(px) + ') + ' + k2 + '(' + num(py) + ')') + ' = ' + num(T2) + '. A wrong system misses at least one total.']
    };
  }

  /* 13 · A.5C · solve a two-purchase system with decimals (MC) */
  function q13(R) {
    var C = R.pick([{ a: 'cup of coffee', as: 'cups of coffee', b: 'doughnut', bs: 'doughnuts', place: 'a coffee shop' }, { a: 'smoothie', as: 'smoothies', b: 'muffin', bs: 'muffins', place: 'a café' }, { a: 'large pizza', as: 'large pizzas', b: 'salad', bs: 'salads', place: 'a restaurant' }]);
    var pa = R.pick([2.5, 3.75, 4.25, 3.2, 1.8, 2.9]), pb = R.pick([0.95, 1.2, 1.35, 1.6, 2.15]);
    var a1, b1, a2, b2;
    do { a1 = R.int(1, 3); b1 = R.int(1, 4); a2 = R.int(1, 4); b2 = R.int(1, 5); } while (a1 * b2 === a2 * b1 || (a1 === a2 && b1 === b2));
    var T1 = Math.round((a1 * pa + b1 * pb) * 100) / 100, T2 = Math.round((a2 * pa + b2 * pb) * 100) / 100, askA = R.chance(0.6);
    var ans = askA ? pa : pb;
    var ch = mc(R, money(ans), [money(askA ? pb : pa), money(Math.round((T2 - T1) * 100) / 100), money(Math.round(T1 / (a1 + b1) * 100) / 100)], [money(T1), money(Math.round((ans + 0.5) * 100) / 100)]);
    function pl(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
    return {
      se: 'A.5C', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Two customers bought food at ' + C.place + '. Each ' + C.a + ' costs the same amount, and each ' + C.b + ' costs the same amount.</p><ul><li>The first customer paid ' + money(T1) + ' for ' + pl(a1, C.a, C.as) + ' and ' + pl(b1, C.b, C.bs) + '.</li><li>The second customer paid ' + money(T2) + ' for ' + pl(a2, C.a, C.as) + ' and ' + pl(b2, C.b, C.bs) + '.</li></ul><p>What is the cost of 1 ' + (askA ? C.a : C.b) + '?</p>', key: key(ch),
      hint: 'Write two equations, then use elimination or the calculator to solve.',
      steps: ['Let ' + X + ' = cost of a ' + C.a + ' and ' + Y + ' = cost of a ' + C.b + ': ' + m(term(a1, X, true) + term(b1, Y, false) + ' = ' + num(T1)) + ' and ' + m(term(a2, X, true) + term(b2, Y, false) + ' = ' + num(T2)) + '.',
        'Eliminate: multiply the first by ' + a2 + ' and the second by ' + a1 + ', then subtract to get ' + m(term(a2 * b1 - a1 * b2, Y, true) + ' = ' + num(Math.round((a2 * T1 - a1 * T2) * 100) / 100)) + ', so ' + m(Y + ' = ' + num(pb)) + '.',
        'Substitute back: ' + m(X + ' = ' + num(pa)) + '.', 'The question asks for the ' + (askA ? C.a : C.b) + ': ' + money(ans) + '.'],
      desmos: ['Solve each equation for ' + Y + ' so the test calculator can graph it: ' + m(Y + ' = (' + num(T1) + ' − ' + a1 + X + ')/' + b1) + ' and ' + m(Y + ' = (' + num(T2) + ' − ' + a2 + X + ')/' + b2) + '. Zoom in near the origin.', 'Tap the intersection: ' + pt(pa, pb) + '. ' + X + ' is the price of a ' + C.a + ' and ' + Y + ' is the price of a ' + C.b + '.']
    };
  }

  /* 14 · A.2A · discrete domain and range in context (MC) */
  function q14(R) {
    var C = R.pick([{ s: 'A swimming pool can be rented for $' , per: ' per hour', thing: 'hours the pool is rented', u: 'hour' },
                    { s: 'A party room can be rented for $', per: ' per hour', thing: 'hours the room is rented', u: 'hour' },
                    { s: 'A boat tour costs $', per: ' per person', thing: 'people on the tour', u: 'person' }]);
    var r = R.pick([45, 60, 75, 85, 110, 125]), n = R.int(2, 4), lo = C.u === 'person' ? R.int(1, 2) : 1;
    var dom = [], rng = []; for (var i = lo; i < lo + n; i++) { dom.push(i); rng.push(r * i); }
    function set(a) { return '{' + a.map(num).join(', ') + '}'; }
    function c(d, rr) { return 'Domain: ' + d + '<br>Range: ' + rr; }
    var ch = mc(R, c(set(dom), set(rng)), [c(set(rng), set(dom)), c('all real numbers', 'all real numbers'), c('all integers greater than or equal to 0', 'all integers greater than or equal to 0')], [c(set(dom), 'all real numbers from ' + num(rng[0]) + ' to ' + num(rng[n - 1]))]);
    var allowed = C.u === 'person' ? 'The tour takes groups of ' + num(lo) + ' to ' + num(lo + n - 1) + ' people.' : 'It can be rented for ' + dom.slice(0, -1).map(num).join(', ') + (n > 2 ? ',' : '') + ' or ' + num(dom[n - 1]) + ' hours.';
    return {
      se: 'A.2A', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>' + C.s + r + C.per + '. ' + allowed + ' The total cost in dollars is a function of the number of ' + C.thing + '.</p><p>What are the domain and range of the function for this situation?</p>', key: key(ch).replace('<br>', '; '),
      hint: 'Domain = the inputs that are allowed (number of ' + C.u + 's). Range = the costs those inputs produce.',
      steps: ['The inputs are only ' + set(dom) + ', so the domain is ' + set(dom) + '.', 'Cost = ' + r + ' × input: ' + dom.map(function (d) { return r + '(' + d + ') = ' + r * d; }).join(', ') + '.', 'The range is ' + set(rng) + '. Only these values happen, so it is not all real numbers.'],
      desmos: [DS.plot(dom.map(function (d, i) { return [d, rng[i]]; })), 'Only these points happen in the story, so the domain is the set of ' + X + '-values ' + set(dom) + ' and the range is the set of ' + Y + '-values ' + set(rng) + '.']
    };
  }

  /* 15 · A.2E · line through a point, parallel or perpendicular (MC) */
  function q15(R) {
    var p, q, x1, y1, A, B, Cc, b0, par = R.chance(0.5);
    var S = R.pick([[4, 5], [-4, 5], [2, 3], [-2, 3], [3, 4], [-3, 4], [5, 2], [-5, 2], [3, 1], [-3, 1]]);
    p = S[0]; q = S[1]; x1 = R.nz(-6, 6); y1 = R.nz(-6, 6); b0 = R.nz(-6, 6);
    A = -p; B = q; Cc = q * b0; if (A < 0) { A = -A; B = -B; Cc = -Cc; }
    var mp = par ? [p, q] : [-q, p];
    if (mp[1] < 0) { mp = [-mp[0], -mp[1]]; }
    var right = m(ptSlope(x1, y1, mp[0], mp[1]));
    var opp = par ? [-q, p] : [p, q], neg = [-mp[0], mp[1]], rec = [mp[1], mp[0]];
    if (rec[1] < 0) rec = [-rec[0], -rec[1]];
    var ch = mc(R, right, [m(ptSlope(x1, y1, neg[0], neg[1])), m(ptSlope(x1, y1, opp[0] * (opp[1] < 0 ? -1 : 1), Math.abs(opp[1]))), m(ptSlope(-x1, -y1, mp[0], mp[1]))], [m(ptSlope(x1, y1, rec[0], rec[1]))]);
    return {
      se: 'A.2E', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Line ' + v('p') + ' is represented by ' + m(term(A, X, true) + term(B, Y, false) + ' = ' + num(Cc)) + '.</p><p>Which equation best represents the line that passes through ' + m(pt(x1, y1)) + ' and is ' + (par ? 'parallel' : 'perpendicular') + ' to line ' + v('p') + '?</p>', key: key(ch),
      hint: 'Find the slope of line ' + v('p') + ' first. ' + (par ? 'Parallel lines have the same slope.' : 'Perpendicular slopes are opposite reciprocals.'),
      steps: ['Solve for ' + Y + ': ' + m(Y + ' = ' + linear(p, q, b0)) + ', so line ' + v('p') + ' has slope ' + m(frac(p, q)) + '.',
        par ? 'A parallel line has the same slope, ' + m(frac(p, q)) + '.' : 'A perpendicular line has slope ' + m(frac(mp[0], mp[1])) + ' (flip the fraction and change the sign).',
        'Point-slope form ' + m(Y + ' − ' + Y + '<sub>1</sub> = <i>m</i>(' + X + ' − ' + X + '<sub>1</sub>)') + ' with ' + pt(x1, y1) + ': ' + right + '.'],
      desmos: ['Type line ' + v('p') + ' solved for ' + Y + ': ' + m(Y + ' = ' + linear(p, q, b0)) + '. Type your answer solved for ' + Y + ' too: ' + m(Y + ' = ' + linear(mp[0], mp[1], y1 - mp[0] / mp[1] * x1)) + ', and plot ' + DS.pts([[x1, y1]]) + '.', par ? 'Your line passes through the point and never meets line ' + v('p') + '.' : 'Your line passes through the point and crosses line ' + v('p') + ' at a right angle.']
    };
  }

  /* 16 · A.2H · write an inequality from a situation (dnd, 2) */
  function q16(R) {
    var C = R.pick([
      { s: function (a, b, T) { return 'A customer is ordering hats and T-shirts online. Each hat costs $' + a + ' and each T-shirt costs $' + b + '. The customer gets free shipping if the order is <b>more than</b> $' + T + '.'; }, ask: 'all combinations of hats, ' + X + ', and T-shirts, ' + Y + ', that qualify for free shipping', op: '>' },
      { s: function (a, b, T) { return 'A club is buying snacks. Bags of chips cost $' + a + ' each and bottles of water cost $' + b + ' each. The club can spend <b>at most</b> $' + T + '.'; }, ask: 'all combinations of bags of chips, ' + X + ', and bottles of water, ' + Y + ', the club can buy', op: '<=' },
      { s: function (a, b, T) { return 'On a quiz show, easy questions are worth ' + a + ' points and hard questions are worth ' + b + ' points. A player needs <b>at least</b> ' + T + ' points to win.'; }, ask: 'all combinations of easy questions, ' + X + ', and hard questions, ' + Y + ', that give a win', op: '>=' },
      { s: function (a, b, T) { return 'A truck can carry <b>less than</b> ' + T + ' pounds. Boxes weigh ' + a + ' pounds each and crates weigh ' + b + ' pounds each.'; }, ask: 'all combinations of boxes, ' + X + ', and crates, ' + Y + ', the truck can carry', op: '<' }
    ]);
    var a = R.int(3, 12), b = R.int(4, 15); while (a === b) b = R.int(4, 15);
    var T = R.int(4, 30) * 10; while (T === a || T === b) T += 10;
    var tiles = [num(a), num(b), num(T), '&lt;', '≤', '&gt;', '≥', num(a + b)];
    var symTile = opTxt(C.op);
    return {
      se: 'A.2H', cat: 3, type: 'dnd', pts: 2,
      stem: '<p>' + C.s(a, b, T) + '</p><p>Write an inequality that represents ' + C.ask + '.</p>',
      direct: 'Drag the correct answer into each box. Not all answers will be used.',
      template: '{{0}}<span class="m"><i>x</i> + </span>{{1}}<span class="m"><i>y</i></span> {{2}} {{3}}',
      tiles: R.shuffle(tiles), answer: [num(a), num(b), symTile, num(T)],
      key: m(a + X + ' + ' + b + Y + ' ' + symTile + ' ' + T),
      hint: 'Match the words to a symbol: more than &gt;, less than &lt;, at least ≥, at most ≤.',
      steps: ['The first item: ' + a + ' each, so ' + m(a + X) + '. The second: ' + m(b + Y) + '.', 'Total: ' + m(a + X + ' + ' + b + Y) + '.',
        'The words say <b>' + { '>': 'more than', '<': 'less than', '>=': 'at least', '<=': 'at most' }[C.op] + '</b>, so use ' + symTile + ': ' + m(a + X + ' + ' + b + Y + ' ' + symTile + ' ' + T) + '.'],
      desmos: (function () { var V = 4 * a + 5 * b, ok = ({ '<': V < T, '<=': V <= T, '>': V > T, '>=': V >= T })[C.op]; return ['The test calculator can’t graph an inequality, but it can check one. Pick a combination, like ' + m(X + ' = 4') + ' and ' + m(Y + ' = 5') + ', and type ' + m(a + '(4) + ' + b + '(5)') + ': Desmos shows ' + V + '.', num(V) + ' ' + symTile + ' ' + T + ' is ' + (ok ? 'true' : 'false') + ', so 4 and 5 ' + (ok ? 'is' : 'is not') + ' a combination that works. Check that this matches the story: the total is ' + V + ', and the story needs ' + { '>': 'more than', '<': 'less than', '>=': 'at least', '<=': 'at most' }[C.op] + ' ' + T + '.']; })()
    };
  }

  /* 17 · A.5B · inequality with a fraction coefficient (MC) */
  function q17(R) {
    var p, q, t, c, op, sgn;
    do { p = R.int(1, 5); q = R.pick([2, 3, 4, 5]); } while (G.gcd(p, q) !== 1);
    sgn = R.sign(); t = R.nz(-4, 4); c = R.nz(-9, 9); op = R.pick(['<', '<=', '>', '>=']);
    var s = q * t, kk = sgn * p / q, d = Math.round(kk * s + c), res = sgn > 0 ? op : flip(op);
    var coef = (sgn < 0 ? MINUS : '') + (p === 1 ? '' : '') + F(p, q) + X;
    var lhs = coef + term(c, '', false);
    function ans(o, val) { return m(X + ' ' + opTxt(o) + ' ' + num(val)); }
    var ch = mc(R, ans(res, s), [ans(flip(res), s), ans(res, -s), ans(res, Math.round((d - c) * sgn * p / q * 100) / 100)], [ans(flip(res), -s), ans(res, d - c)]);
    return {
      se: 'A.5B', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>What is the solution set of ' + m(lhs + ' ' + opTxt(op) + ' ' + num(d)) + '?</p>', key: key(ch),
      hint: 'Undo the ' + num(c) + ' first, then multiply by the reciprocal ' + (sgn < 0 ? MINUS : '') + F(q, p) + '. ' + (sgn < 0 ? 'It is negative, so flip the sign.' : ''),
      steps: [(c > 0 ? 'Subtract ' + c : 'Add ' + (-c)) + ': ' + m(coef + ' ' + opTxt(op) + ' ' + num(d - c)) + '.',
        'Multiply both sides by ' + (sgn < 0 ? MINUS : '') + F(q, p) + (sgn < 0 ? ' (negative, so flip the sign)' : '') + ': ' + ans(res, s) + '.',
        'Check ' + m(X + ' = ' + num(res[0] === '<' ? s - q : s + q)) + ' in the original: it should be true.'],
      desmos: DS.ineq(coef + term(c, '', false), opTxt(op), num(d), s, s + q, Math.round((sgn * p / q * (s + q) + c) * 1000) / 1000, d, ({ '<': sgn * p / q * (s + q) + c < d, '<=': sgn * p / q * (s + q) + c <= d, '>': sgn * p / q * (s + q) + c > d, '>=': sgn * p / q * (s + q) + c >= d })[op], ans(res, s))
    };
  }

  /* 18 · A.7C · vertex after f(x + h) and other changes, decimals (MC) */
  function q18(R) {
    var h = R.pick([7.2, 2.5, -3.5, 4.25, -1.5, 6, -5]), k = R.pick([0, 0, 3, -4, 2.5, -1]), c = R.pick([1, -1, 2, -3, 0.5]);
    var inside = v('f') + '(' + X + (h > 0 ? ' + ' + num(h) : ' − ' + num(-h)) + ')';
    var gx = (c === 1 ? '' : c === -1 ? MINUS : num(c)) + inside + term(k, '', false);
    var ch = mc(R, pt(-h, k), [pt(h, k), pt(-h, -k === k ? k + 1 : -k), pt(k, -h)], [pt(h, -k), pt(-h, c * k + (c === 1 ? 1 : 0))]);
    return {
      se: 'A.7C', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>If ' + m(v('f') + '(' + X + ') = ' + X + '<sup>2</sup>') + ' and ' + m(v('g') + '(' + X + ') = ' + gx) + ', what is the vertex of the graph of ' + v('g') + '?</p>', key: key(ch),
      hint: 'Adding inside ' + m(v('f') + '( )') + ' moves the graph left. Adding outside moves it up. Multiplying by ' + num(c) + ' changes the shape, not the vertex.',
      steps: [m(X + (h > 0 ? ' + ' + num(h) : ' − ' + num(-h))) + ' inside: the vertex moves ' + num(Math.abs(h)) + ' ' + (h > 0 ? 'left' : 'right') + ', to ' + m(X + ' = ' + num(-h)) + '.',
        k ? m(term(k, '', false)) + ' outside: the vertex moves ' + num(Math.abs(k)) + ' ' + (k > 0 ? 'up' : 'down') + '.' : 'Nothing is added outside, so it does not move up or down.',
        c !== 1 ? 'The factor ' + num(c) + (c < 0 ? ' flips the parabola over and' : '') + ' stretches or shrinks it, but the vertex stays put.' : 'There is no stretch.',
        'The vertex is ' + pt(-h, k) + '.'],
      desmos: ['Type ' + m(Y + ' = ' + (c === 1 ? '' : c === -1 ? MINUS : num(c)) + '(' + X + (h > 0 ? ' + ' + num(h) : ' − ' + num(-h)) + ')<sup>2</sup>' + term(k, '', false)) + '.', 'Tap the vertex: ' + pt(-h, k) + '.']
    };
  }

  /* 19 · A.6A · range from standard form (MC) */
  function q19(R) {
    var a, h, k;
    if (R.chance(0.4)) { a = -1; h = R.pick([10, 15, 20, 25, 30]); k = h * h; }      /* like  −x² + 60x  */
    else { a = R.pick([-1, -2, 1, 2, 3]); h = R.nz(-6, 6); k = R.int(-12, 12); }
    var B = -2 * a * h, Cc = a * h * h + k, up = a > 0;
    function phr(o, val) { return 'All real numbers ' + (o === '>=' ? 'greater than or equal to ' : 'less than or equal to ') + num(val); }
    var right = phr(up ? '>=' : '<=', k);
    var ch = mc(R, right, [phr(up ? '<=' : '>=', k), phr(up ? '>=' : '<=', h), 'All real numbers'], ['All real numbers from 0 to ' + num(Math.abs(k)), phr(up ? '>=' : '<=', Cc)]);
    return {
      se: 'A.6A', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>What is the range of the function ' + m(v('f') + '(' + X + ') = ' + poly(a, B, Cc)) + '?</p>', key: key(ch),
      hint: 'The range depends on the vertex. Use ' + m(X + ' = ' + F('−<i>b</i>', '2<i>a</i>')) + ' to find it.',
      steps: ['Axis of symmetry: ' + m(X + ' = ' + F(num(-B), '2(' + num(a) + ')') + ' = ' + num(h)) + '.',
        'Vertex ' + Y + '-value: ' + m(v('f') + '(' + num(h) + ') = ' + num(k)) + '.',
        m('<i>a</i> = ' + num(a)) + ' is ' + (up ? 'positive, so it opens up and ' + num(k) + ' is the minimum' : 'negative, so it opens down and ' + num(k) + ' is the maximum') + '.',
        'Range: ' + right.toLowerCase() + '.'],
      desmos: ['Type ' + m(Y + ' = ' + poly(a, B, Cc)) + ' and zoom out with the wrench until you see the vertex.', 'Tap the vertex: ' + pt(h, k) + '. Its ' + Y + '-value is the ' + (up ? 'lowest' : 'highest') + ' output.']
    };
  }

  /* 20 · A.8A · quadratic formula with irrational solutions (MC) */
  function q20(R) {
    var a, b, c, D;
    for (;;) {
      a = R.pick([1, 1, 2, 3]); b = R.int(-9, 9); c = R.nz(-9, 9); D = b * b - 4 * a * c;
      if (D <= 0) continue; var r = Math.round(Math.sqrt(D)); if (r * r === D) continue;
      break;
    }
    function simp(n) { var s = 1, t = n; for (var f = Math.floor(Math.sqrt(n)); f > 1; f--) if (n % (f * f) === 0) { s = f; t = n / (f * f); break; } return [s, t]; }
    function sol(B, Dd, den) {
      var st = simp(Dd), s = st[0], t = st[1], g = G.gcd(G.gcd(Math.abs(B), s), Math.abs(den)) || 1;
      if (den < 0) { B = -B; den = -den; }
      var top = (B === 0 ? '' : num(B / g) + ' ± ') + (s / g === 1 ? '' : num(s / g)) + RAD(String(t)), bot = den / g;
      return m(X + ' = ' + (bot === 1 ? (B === 0 ? '±' + (s / g === 1 ? '' : num(s / g)) + RAD(String(t)) : top) : F(B === 0 ? '±' + (s / g === 1 ? '' : num(s / g)) + RAD(String(t)) : top, String(bot))));
    }
    var right = sol(-b, D, 2 * a);
    var D2 = b * b + 4 * a * c;
    var wrong = [sol(b, D, 2 * a), D2 > 0 && Math.pow(Math.round(Math.sqrt(D2)), 2) !== D2 ? sol(-b, D2, 2 * a) : sol(-b, D, a), sol(-b, D, a)];
    function ns(n) { var r2 = Math.round(Math.sqrt(n)); return n > 0 && r2 * r2 !== n; }
    var extra = [sol(b, D, a)];
    [4, 8, -4, 12, 20].forEach(function (dd) { if (ns(D + dd)) extra.push(sol(-b, D + dd, 2 * a)); });
    var ch = mc(R, right, wrong, extra);
    return {
      se: 'A.8A', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>What are the solutions to ' + m(poly(a, b, c) + ' = 0') + '?</p>', key: key(ch),
      hint: 'It doesn’t factor. Use the quadratic formula from the reference sheet with ' + m('<i>a</i> = ' + num(a) + ', <i>b</i> = ' + num(b) + ', <i>c</i> = ' + num(c)) + '.',
      steps: ['Discriminant: ' + m('<i>b</i><sup>2</sup> − 4<i>ac</i> = (' + num(b) + ')<sup>2</sup> − 4(' + num(a) + ')(' + num(c) + ') = ' + D) + '.',
        m(X + ' = ' + F(num(-b) + ' ± ' + RAD(String(D)), String(2 * a))) + '.',
        simp(D)[0] > 1 ? m(RAD(String(D)) + ' = ' + simp(D)[0] + RAD(String(simp(D)[1]))) + '. Simplify: ' + right + '.' : 'This is already simplified: ' + right + '.'],
      desmos: ['Type ' + m(Y + ' = ' + poly(a, b, c)) + ' and tap the ' + X + '-intercepts: about ' + num(Math.round((-b - Math.sqrt(D)) / (2 * a) * 1000) / 1000) + ' and ' + num(Math.round((-b + Math.sqrt(D)) / (2 * a) * 1000) / 1000) + '.',
        'Type each answer choice’s two values as decimals (for example ' + m('(' + num(-b) + ' + √(' + D + '))/' + (2 * a)) + ') and see which matches.']
    };
  }

  /* 21 · A.7A · features from standard form, a ≠ 1 (true/false grid, 2) */
  function q21(R) {
    var a = R.pick([2, -2, 3, -1, -3]), h = R.nz(-4, 4), k = R.int(-9, 9);
    var B = -2 * a * h, Cc = a * h * h + k, up = a > 0;
    var tr = R.shuffle([true, true, false, false]);
    var rows = [
      tr[0] ? 'The ' + (up ? 'minimum' : 'maximum') + ' value of ' + v('f') + ' is ' + num(k) + '.' : 'The ' + (up ? 'maximum' : 'minimum') + ' value of ' + v('f') + ' is ' + num(k) + '.',
      tr[1] ? 'The axis of symmetry is ' + m(X + ' = ' + num(h)) + '.' : 'The axis of symmetry is ' + m(X + ' = ' + num(-h)) + '.',
      tr[2] ? 'The ' + Y + '-intercept is ' + m(pt(0, Cc)) + '.' : 'The ' + Y + '-intercept is ' + m(pt(0, Cc === k ? Cc + a : k)) + '.',
      tr[3] ? m(v('f') + '(' + num(h - 2) + ') = ' + v('f') + '(' + num(h + 2) + ')') : m(v('f') + '(' + num(h - 2) + ') = ' + v('f') + '(' + num(-h + 2 === h - 2 ? h + 3 : -h + 2) + ')')
    ];
    return {
      se: 'A.7A', cat: 4, type: 'grid', pts: 2,
      stem: '<p>Consider the function ' + m(v('f') + '(' + X + ') = ' + poly(a, B, Cc)) + '.</p><p>Is each statement true or false?</p>',
      direct: 'Select True or False for each statement.', corner: 'Statement',
      rows: rows, cols: ['True', 'False'], answer: tr.map(function (t) { return t ? 0 : 1; }),
      key: tr.map(function (t) { return t ? 'True' : 'False'; }).join(', ') + '.',
      hint: 'Find the vertex with ' + m(X + ' = ' + F('−<i>b</i>', '2<i>a</i>')) + '. Points the same distance from the axis have the same ' + Y + '-value.',
      steps: ['Axis: ' + m(X + ' = ' + F(num(-B), '2(' + num(a) + ')') + ' = ' + num(h)) + '. Vertex: ' + pt(h, k) + '.',
        m('<i>a</i> = ' + num(a)) + (up ? ' &gt; 0, so ' + num(k) + ' is the minimum.' : ' &lt; 0, so ' + num(k) + ' is the maximum.'),
        Y + '-intercept: ' + m(v('f') + '(0) = ' + num(Cc)) + '.',
        num(h - 2) + ' and ' + num(h + 2) + ' are both 2 away from ' + m(X + ' = ' + num(h)) + ', so their outputs are equal.'],
      desmos: ['Type ' + m(Y + ' = ' + poly(a, B, Cc)) + '.', 'Tap the vertex ' + pt(h, k) + ' and the ' + Y + '-intercept ' + pt(0, Cc) + '. Tap the curve at ' + m(X + ' = ' + num(h - 2)) + ' and ' + m(X + ' = ' + num(h + 2)) + ' to compare.']
    };
  }

  /* 22 · A.7B · factored form from two zeros, one a fraction (MC) */
  function q22(R) {
    var p, q, r;
    do { p = R.nz(-7, 7); q = R.pick([2, 3, 4, 5]); r = R.nz(-8, 8); } while (G.gcd(p, q) !== 1 || p / q === r);
    /* zeros  −p/q  and  r   ->  (q x + p)(x − r) */
    function f(a1, b1, a2, b2) { return m(v('h') + '(' + X + ') = ' + binom(a1, b1) + binom(a2, b2)); }
    var right = f(q, p, 1, -r);
    var ch = mc(R, right, [f(q, -p, 1, r), f(p, q, 1, -r), f(q, p, 1, r)], [f(q, -p, 1, -r), f(1, p, q, -r)]);
    return {
      se: 'A.7B', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>For quadratic function ' + v('h') + ', ' + m(v('h') + '(' + frac(-p, q) + ') = 0') + ' and ' + m(v('h') + '(' + num(r) + ') = 0') + '.</p><p>What is a possible equation for ' + v('h') + ' in factored form?</p>', key: key(ch),
      hint: 'A zero at ' + m(X + ' = <i>c</i>') + ' gives a factor that equals 0 there. For a fraction, clear the denominator.',
      steps: ['Zero at ' + m(X + ' = ' + num(r)) + ': factor ' + m(binom(1, -r)) + '.',
        'Zero at ' + m(X + ' = ' + frac(-p, q)) + ': ' + m(X + ' = ' + frac(-p, q)) + ' → ' + m(term(q, X, true) + ' = ' + num(-p)) + ' → ' + m(term(q, X, true) + term(p, '', false) + ' = 0') + ', factor ' + m(binom(q, p)) + '.',
        'So ' + right + '.'],
      desmos: ['Type ' + m(Y + ' = ' + binom(q, p) + binom(1, -r)) + '.', 'Tap the ' + X + '-intercepts: ' + pt(-p / q, 0) + ' and ' + pt(r, 0) + '. ' + num(-p / q) + ' is ' + frac(-p, q) + '.']
    };
  }

  /* 23 · A.9C · exponential from a table that starts at x = 1 (MC) */
  function q23(R) {
    var B = R.pick([[3, 2], [2, 1], [3, 1], [1, 2], [4, 3], [2, 3]]), k = R.pick([1, 2, 3]);
    var u = B[0], w = B[1], a = w === 1 ? k * R.pick([2, 3, 5]) : k * Math.pow(w, 4);
    if (w === 3) a = Math.pow(w, 4);
    var rows = [1, 2, 3, 4].map(function (x) { return [x, a * Math.pow(u / w, x)]; });
    function g(aa, p, q) { return m(v('g') + '(' + X + ') = ' + num(aa) + '(' + frac(p, q) + ')<sup>' + X + '</sup>'); }
    var g1 = rows[0][1];
    var ch = mc(R, g(a, u, w), [g(g1, u, w), g(a, w, u), g(g1, w, u)], [g(a * u / w * u / w, u, w)]);
    return {
      se: 'A.9C', cat: 5, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: '<p style="margin-top:0">The table represents some points on the graph of an exponential function.</p>' + table(X, v('g') + '(' + X + ')', rows),
      stem: '<p>Which function represents the relationship shown in the table?</p>', key: key(ch),
      hint: 'Find the common ratio first. The table starts at ' + m(X + ' = 1') + ', so ' + num(g1) + ' is NOT the starting value.',
      steps: ['Common ratio: ' + m(num(rows[1][1]) + ' ÷ ' + num(rows[0][1]) + ' = ' + frac(u, w)) + ', so ' + m('<i>b</i> = ' + frac(u, w)) + '.',
        'Work backward to ' + m(X + ' = 0') + ': ' + m(num(g1) + ' ÷ ' + frac(u, w) + ' = ' + num(a)) + ', so ' + m('<i>a</i> = ' + num(a)) + '.',
        'The function is ' + g(a, u, w) + '. Check: ' + m(num(a) + '(' + frac(u, w) + ')<sup>1</sup> = ' + num(g1)) + '.'],
      desmos: [DS.table(rows), DS.reg('Exponential', 'about ' + m(Y + ' = ' + num(a) + '(' + num(u / w) + ')<sup>' + X + '</sup>'), 'The starting value is ' + num(a) + ' (not ' + num(g1) + ') and the multiplier is ' + num(u / w) + ' = ' + frac(u, w) + '.')]
    };
  }

  /* 24 · A.9D · which statement is NOT true (asymptote, intercepts) (MC) */
  function q24(R) {
    var a = R.pick([4, 8, 12, 16, 20, 50]), b = R.pick([0.5, 0.75, 0.25, 2, 3, 1.5]), k = R.pick([0, 0, 0, 3, -2, 5]);
    var grow = b > 1, fx = num(a) + '(' + num(b) + ')<sup>' + X + '</sup>' + term(k, '', false);
    var trueS = ['The ' + Y + '-intercept is ' + m(pt(0, a + k)) + '.', 'The graph is ' + (grow ? 'increasing' : 'decreasing') + ' for all values of ' + X + '.', 'The graph has a horizontal asymptote at ' + m(Y + ' = ' + num(k)) + '.'];
    var falseS = R.pick([
      'The ' + X + '-intercept is ' + m(pt(b, 0)) + '.',
      'The graph has a horizontal asymptote at ' + m(Y + ' = ' + num(a)) + '.',
      'The graph is ' + (grow ? 'decreasing' : 'increasing') + ' for all values of ' + X + '.',
      k ? 'The ' + Y + '-intercept is ' + m(pt(0, a)) + '.' : 'The graph has a vertical asymptote at ' + m(X + ' = 0') + '.'
    ]);
    var ch = mc(R, falseS, trueS);
    return {
      se: 'A.9D', cat: 5, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which statement about the graph of ' + m(Y + ' = ' + fx) + ' is <b>NOT</b> true?</p>', key: key(ch),
      hint: 'Check each statement. You are looking for the false one.',
      steps: [Y + '-intercept: ' + m(X + ' = 0') + ' gives ' + m(num(a) + '(1)' + term(k, '', false) + ' = ' + num(a + k)) + '.',
        m('<i>b</i> = ' + num(b)) + (grow ? ' &gt; 1, so it increases everywhere.' : ' is between 0 and 1, so it decreases everywhere.'),
        'As ' + X + ' ' + (grow ? 'goes to the left' : 'goes to the right') + ', ' + m(num(a) + '(' + num(b) + ')<sup>' + X + '</sup>') + ' gets close to 0, so the curve levels off at ' + m(Y + ' = ' + num(k)) + ': the horizontal asymptote.',
        'So the statement that is not true is: ' + falseS],
      desmos: ['Type ' + m(Y + ' = ' + fx) + ' and zoom out.', 'Tap the ' + Y + '-intercept ' + pt(0, a + k) + '. Trace ' + (grow ? 'left' : 'right') + ': the ' + Y + '-values get close to ' + num(k) + ' but never reach it.']
    };
  }

  /* 25 · A.9B · interpret an investment model (MC) */
  function q25(R) {
    var P = R.int(8, 60) * 50, rp = R.pick([1.5, 2, 2.5, 3, 4, 5]), b = 1 + rp / 100;
    var C = R.pick([{ w: 'deposited money into an investment account', A: 'A' }, { w: 'put money in a savings account', A: 'S' }]);
    var ch = mc(R, 'The initial deposit was ' + money(P) + '.', ['The initial deposit was ' + money(Math.round(P * b * 100) / 100) + '.', 'The amount in the account increases by ' + num(Math.round(b * 100 * 100) / 100) + '% each year.', 'The amount in the account decreases by ' + num(rp) + '% each year.'], ['The amount in the account increases by ' + money(Math.round(P * rp) / 100) + ' each year.']);
    return {
      se: 'A.9B', cat: 5, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>An investor ' + C.w + ' that earns interest compounded annually. The function ' + m(v(C.A) + '(' + v('t') + ') = ' + num(P) + '(' + num(b) + ')<sup><i>t</i></sup>') + ' models the amount of money in the account, in dollars, after ' + v('t') + ' years.</p><p>Which statement best interprets one value in the function?</p>', key: key(ch),
      hint: 'In ' + m('<i>a</i>(<i>b</i>)<sup><i>t</i></sup>') + ', ' + m('<i>a</i>') + ' is the value when ' + m('<i>t</i> = 0') + '.',
      steps: ['When ' + m('<i>t</i> = 0') + ', ' + m(v(C.A) + '(0) = ' + num(P) + '(' + num(b) + ')<sup>0</sup> = ' + num(P)) + ': the initial deposit.',
        m('<i>b</i> = ' + num(b) + ' = 1 + ' + num(rp / 100)) + ', so the amount grows by ' + num(rp) + '% each year, not ' + num(Math.round(b * 10000) / 100) + '%.',
        'The growth is a percent, so the dollar amount added changes each year.'],
      desmos: ['Type ' + m(Y + ' = ' + P + '(' + num(b) + ')<sup>' + X + '</sup>') + ' and set the window to about 0 to 20 for ' + X + ' and 0 to ' + (P * 2) + ' for ' + Y + '.', 'Tap ' + pt(0, P) + '. Tap ' + m(X + ' = 1') + ': ' + num(Math.round(P * b * 100) / 100) + ', up ' + rp + '% from ' + num(P) + '.']
    };
  }

  window.STAARBank = window.STAARBank || {};
  window.STAARBank.masters = [q01, q02, q03, q04, q05, q06, q07, q08, q09, q10, q11, q12, q13, q14, q15, q16, q17, q18, q19, q20, q21, q22, q23, q24, q25];
})();
