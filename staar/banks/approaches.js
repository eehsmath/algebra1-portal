/* =====================================================================
   STAAR Algebra I practice · APPROACHES question bank (25 templates)
   ---------------------------------------------------------------------
   Modeled on the Approaches STAAR Blitz packet: the same STAAR item
   formats as Meets, but each question asks for one skill in one step,
   with friendlier numbers (integers, slopes like 2 or −3, a = 1
   quadratics). Same blueprint as Meets 25: categories 5/5/7/5/3,
   30 points, every STAAR item type.
   Desmos directions use x and y only (no function names), because the
   Texas STAAR calculator can't define functions like f(x).
   ===================================================================== */
(function () {
  var G = window.STAARGen, F = window.SM.frac, RAD = window.SM.rad;
  var num = G.num, money = G.money, frac = G.frac, m = G.m, X = G.X, Y = G.Y, v = G.v;
  var term = G.term, poly = G.poly, linear = G.linear, binom = G.binom, mc = G.mc, MINUS = G.MINUS;
  function pt(x, y) { return '(' + num(x) + ', ' + num(y) + ')'; }
  function center(s) { return '<p style="text-align:center">' + s + '</p>'; }
  function sys(a, b) { return '<span class="m" style="display:inline-block;border-left:2px solid currentColor;padding-left:8px;line-height:1.7">' + a + '<br>' + b + '</span>'; }
  function opTxt(op) { return { '<': '&lt;', '<=': '≤', '>': '&gt;', '>=': '≥', '=': '=' }[op]; }
  function flip(op) { return { '<': '>', '<=': '>=', '>': '<', '>=': '<=' }[op]; }
  function lin(mm, b) { return linear(mm, 1, b); }           // integer-slope line text
  function table(h1, h2, rows) {
    return '<table class="data"><thead><tr><th scope="col">' + h1 + '</th><th scope="col">' + h2 + '</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td>' + num(r[0]) + '</td><td>' + num(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  function key(ch) { return G.letter(ch.answer) + '. ' + ch.choices[ch.answer]; }

  /* 1 · A.12B · evaluate a function (MC) */
  function a01(R) {
    var a = R.nz(-5, 6), b = R.nz(-9, 9), x = R.nz(-5, 5);
    while (a === 1 || a === -1) a = R.nz(-5, 6);
    var val = a * x + b;
    var ch = mc(R, num(val), [num(a * x - b), num(a + x + b), num(-a * x + b)], [num(val + a), num(a * b * x), num(val - 2)]);
    var fx = m(v('f') + '(' + X + ') = ' + lin(a, b));
    return {
      se: 'A.12B', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>The function ' + fx + ' is given.</p><p>What is the value of ' + m(v('f') + '(' + num(x) + ')') + '?</p>', key: key(ch),
      hint: m(v('f') + '(' + num(x) + ')') + ' means replace every ' + X + ' with ' + num(x) + '.',
      steps: ['Substitute: ' + m(v('f') + '(' + num(x) + ') = ' + num(a) + '(' + num(x) + ')' + term(b, '', false)) + '.',
        'Multiply first: ' + m(num(a) + '(' + num(x) + ') = ' + num(a * x)) + '.',
        'Then add: ' + m(num(a * x) + term(b, '', false) + ' = ' + num(val)) + '.'],
      desmos: ['Type ' + m(Y + ' = ' + lin(a, b)) + '.', 'Tap the line where ' + m(X + ' = ' + num(x)) + ', or type ' + m(num(a) + '(' + num(x) + ')' + term(b, '', false)) + ' on a new line. Both give ' + num(val) + '.']
    };
  }

  /* 2 · A.3B · rate of change from a table (MC) */
  function a02(R) {
    var r = R.nz(-6, 6), d = R.pick([1, 2, 3]), x0 = R.int(-4, 2), y0 = R.int(-10, 12), rows = [];
    for (var i = 0; i < 4; i++) rows.push([x0 + i * d, y0 + r * i * d]);
    var ch = mc(R, num(r), [num(-r), num(r * d), frac(1, r)], [num(r + 1), num(r - 1), num(y0)]);
    return {
      se: 'A.3B', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: '<p style="margin-top:0">The table shows some points on the graph of a linear function.</p>' + table(X, Y, rows),
      stem: '<p>What is the rate of change of ' + Y + ' with respect to ' + X + '?</p>', key: key(ch),
      hint: 'Rate of change = change in ' + Y + ' ÷ change in ' + X + '.',
      steps: ['Pick two rows: ' + pt(rows[0][0], rows[0][1]) + ' and ' + pt(rows[1][0], rows[1][1]) + '.',
        'Change in ' + Y + ': ' + m(num(rows[1][1]) + ' − (' + num(rows[0][1]) + ') = ' + num(r * d)) + '. Change in ' + X + ': ' + m(num(rows[1][0]) + ' − (' + num(rows[0][0]) + ') = ' + d) + '.',
        'Rate of change: ' + m(F(num(r * d), d) + ' = ' + num(r)) + '. ' + (r < 0 ? 'Negative: ' + Y + ' goes down as ' + X + ' goes up.' : 'Positive: ' + Y + ' goes up as ' + X + ' goes up.')],
      desmos: ['Tap + and choose table. Enter the ' + X + '-values in ' + m(X + '<sub>1</sub>') + ' and the ' + Y + '-values in ' + m(Y + '<sub>1</sub>') + '.',
        'Type ' + m(Y + '<sub>1</sub> ~ <i>m</i>' + X + '<sub>1</sub> + <i>b</i>') + '. Desmos shows ' + m('<i>m</i> = ' + num(r)) + '.']
    };
  }

  /* 3 · A.5A · solve a two-step equation (typed) */
  function a03(R) {
    var x = R.nz(-9, 9), a = R.pick([2, 3, 4, 5, 6, -2, -3, -4]), b = R.nz(-12, 12), c = a * x + b;
    var both = R.chance(0.4), e = 0;
    if (both) { e = R.int(1, 3); while (e === a) e = R.int(1, 3); c = a * x + b - e * x; }
    var lhs = term(a, X, true) + term(b, '', false), rhs = both ? term(e, X, true) + term(c, '', false) : num(c);
    var k = a - e;
    return {
      se: 'A.5A', cat: 3, type: 'eq', pts: 1,
      stem: '<p>What value of ' + X + ' makes this equation true?</p>' + center(m(lhs + ' = ' + rhs)),
      direct: 'Type your answer in the box.', answer: { kind: 'num', value: x }, key: m(X + ' = ' + num(x)),
      hint: both ? 'Get the ' + X + '-terms on one side first.' : 'Undo the ' + (b > 0 ? 'adding' : 'subtracting') + ' first, then undo the multiplying.',
      steps: (both ? ['Subtract ' + m(term(e, X, true)) + ' from both sides: ' + m(term(k, X, true) + term(b, '', false) + ' = ' + num(c)) + '.'] : []).concat([
        (b > 0 ? 'Subtract ' + b : 'Add ' + (-b)) + ' on both sides: ' + m(term(k, X, true) + ' = ' + num(c - b)) + '.',
        'Divide both sides by ' + num(k) + ': ' + m(X + ' = ' + num(x)) + '.',
        'Check: ' + m(num(a) + '(' + num(x) + ')' + term(b, '', false) + ' = ' + num(a * x + b)) + (both ? ' and the right side is ' + num(e * x + c) : '') + '.']),
      desmos: ['Type ' + m(Y + ' = ' + lhs) + ' and ' + m(Y + ' = ' + rhs) + '.', 'Tap where they cross: ' + pt(x, a * x + b) + '. The ' + X + '-value, ' + num(x) + ', is the answer. (Zoom out with the wrench if you can’t see it.)']
    };
  }

  /* 4 · A.7C · one translation of x² (MC) */
  function a04(R) {
    var horiz = R.chance(0.5), s = R.nz(-6, 6), S = Math.abs(s), u = S > 1 ? 's' : '';
    var g = horiz ? '(' + X + term(-s, '', false) + ')<sup>2</sup>' : X + '<sup>2</sup>' + term(s, '', false);
    function d(dir) { return 'Translated ' + S + ' unit' + u + ' ' + dir; }
    var right = horiz ? d(s > 0 ? 'right' : 'left') : d(s > 0 ? 'up' : 'down');
    var ch = mc(R, right, horiz ? [d(s > 0 ? 'left' : 'right'), d(s > 0 ? 'up' : 'down'), d(s > 0 ? 'down' : 'up')] : [d(s > 0 ? 'down' : 'up'), d(s > 0 ? 'right' : 'left'), d(s > 0 ? 'left' : 'right')]);
    return {
      se: 'A.7C', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>The graph of ' + m(v('f') + '(' + X + ') = ' + X + '<sup>2</sup>') + ' is transformed to the graph of ' + m(v('g') + '(' + X + ') = ' + g) + '.</p><p>Which describes the transformation?</p>', key: key(ch),
      hint: horiz ? 'A number inside the parentheses moves the graph left or right, the opposite of its sign.' : 'A number added outside moves the graph up or down.',
      steps: horiz ? ['The change is inside the parentheses, so the graph moves left or right.', m('(' + X + term(-s, '', false) + ')') + ' moves the vertex to ' + m(X + ' = ' + num(s)) + ': ' + S + ' ' + (s > 0 ? 'right' : 'left') + '.']
        : ['The ' + num(s) + ' is outside the square, so the graph moves up or down.', 'Every ' + Y + '-value changes by ' + num(s) + ': ' + S + ' ' + (s > 0 ? 'up' : 'down') + '.'],
      desmos: ['Type ' + m(Y + ' = ' + X + '<sup>2</sup>') + ' and ' + m(Y + ' = ' + g) + '.', 'Tap the vertex of each: (0, 0) and ' + (horiz ? pt(s, 0) : pt(0, s)) + '.']
    };
  }

  /* 5 · A.9C · exponential function from a table (MC) */
  function a05(R) {
    var a = R.pick([1, 2, 3, 4, 5, 10]), b = R.pick([2, 3, 4]), rows = [];
    for (var x = 0; x < 4; x++) rows.push([x, a * Math.pow(b, x)]);
    function f(p, q) { return m(Y + ' = ' + num(p) + '(' + num(q) + ')<sup>' + X + '</sup>'); }
    var ch = mc(R, f(a, b), [f(b, a), m(Y + ' = ' + term(b, X, true) + term(a, '', false)), f(a * b, b)], [f(a, b + 1), m(Y + ' = ' + num(a) + X + '<sup>' + b + '</sup>')]);
    return {
      se: 'A.9C', cat: 5, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: table(X, Y, rows), stem: '<p>Which exponential function represents the table?</p>', key: key(ch),
      hint: 'Find the ' + Y + '-value when ' + m(X + ' = 0') + ', then what each ' + Y + '-value is multiplied by.',
      steps: ['When ' + m(X + ' = 0') + ', ' + m(Y + ' = ' + a) + ', so the starting value is ' + m('<i>a</i> = ' + a) + '.',
        'Each ' + Y + '-value is ' + b + ' times the one before (' + rows[1][1] + ' ÷ ' + rows[0][1] + ' = ' + b + '), so ' + m('<i>b</i> = ' + b) + '.',
        'The function is ' + f(a, b) + '.'],
      desmos: ['Type ' + m(Y + ' = ' + num(a) + '(' + b + ')<sup>' + X + '</sup>') + '.', 'Tap the curve at ' + m(X + ' = 0, 1, 2, 3') + ': you get ' + rows.map(function (r) { return r[1]; }).join(', ') + ', matching the table.']
    };
  }

  /* 6 · A.11B · product of monomials (drag and drop, 2 pts) */
  function a06(R) {
    var a = R.int(2, 6), b = R.int(2, 6), p = R.int(1, 6), q = R.int(1, 6);
    while (p + q === a * b || p * q === a * b || p + q === p * q) { p = R.int(1, 6); q = R.int(2, 6); }
    var co = a * b, ex = p + q;
    function mono(c, e) { return num(c) + X + (e === 1 ? '' : '<sup>' + e + '</sup>'); }
    var tiles = [num(co), num(ex)], extras = [a + b, p * q, co + 1, ex + 1, ex - 1, a * b * 2];
    extras.forEach(function (w) { var t = num(w); if (tiles.indexOf(t) === -1 && tiles.length < 6 && w > 0) tiles.push(t); });
    tiles = R.shuffle(tiles);
    return {
      se: 'A.11B', cat: 1, type: 'dnd', pts: 2,
      stem: '<p>Which expression is equivalent to ' + m('(' + mono(a, p) + ')(' + mono(b, q) + ')') + '?</p>',
      direct: 'Drag the correct number into each box. Not all numbers will be used.',
      template: '<span class="m">{{0}} <i>x</i>{{1:sup}}</span>', tiles: tiles, answer: [num(co), num(ex)],
      key: m(mono(co, ex)),
      hint: 'Multiply the numbers. Add the exponents of ' + X + '.',
      steps: ['Multiply the coefficients: ' + m(a + ' · ' + b + ' = ' + co) + '.',
        'Same base, so add the exponents: ' + m(X + (p === 1 ? '' : '<sup>' + p + '</sup>') + ' · ' + X + (q === 1 ? '' : '<sup>' + q + '</sup>') + ' = ' + X + '<sup>' + p + ' + ' + q + '</sup> = ' + X + '<sup>' + ex + '</sup>') + '.',
        'The answer is ' + m(mono(co, ex)) + '.'],
      desmos: ['Check with a number: type ' + m('(' + a + '·2' + (p === 1 ? '' : '<sup>' + p + '</sup>') + ')(' + b + '·2' + (q === 1 ? '' : '<sup>' + q + '</sup>') + ')') + ' and ' + m(co + '·2<sup>' + ex + '</sup>') + '.', 'Both give ' + num(co * Math.pow(2, ex)) + ', so the expressions match.']
    };
  }

  /* 7 · A.3D · graph y op mx + b (STAAR graphing module) */
  function a07(R) {
    var mm, b, op;
    do { mm = R.pick([1, -1, 2, -2, 3, -3]); b = R.int(-3, 3); } while (Math.abs(mm + b) > 5 || Math.abs(b - mm) > 5);
    op = R.pick(['<', '<=', '>', '>=']);
    var dashed = op === '<' || op === '>', above = op[0] === '>';
    return {
      se: 'A.3D', cat: 2, type: 'graph', pts: 1,
      stem: '<p>Graph the solution set of the inequality ' + m(Y + ' ' + opTxt(op) + ' ' + lin(mm, b)) + '.</p>',
      graph: { x: [-6, 6], y: [-6, 6], alt: 'Coordinate plane from negative 6 to 6 on both axes' },
      answer: { m: mm, b: b, op: op },
      key: 'A ' + (dashed ? 'dashed' : 'solid') + ' line through ' + pt(0, b) + ' and ' + pt(1, mm + b) + ', with the region ' + (above ? 'above' : 'below') + ' the line shaded.',
      hint: 'Start at the ' + Y + '-intercept, ' + num(b) + ', and use the slope, ' + num(mm) + '. &lt; or &gt; means dashed; ≤ or ≥ means solid.',
      steps: ['The ' + Y + '-intercept is ' + num(b) + ': plot ' + pt(0, b) + '.',
        'The slope is ' + num(mm) + ' = ' + F(num(mm), '1') + ': from ' + pt(0, b) + ' go ' + (mm > 0 ? 'up ' : 'down ') + Math.abs(mm) + ' and right 1 to ' + pt(1, mm + b) + '.',
        'The symbol is ' + opTxt(op) + ', so the line is ' + (dashed ? 'dashed' : 'solid') + '.',
        m(Y + ' ' + opTxt(op)) + ' means shade ' + (above ? 'above' : 'below') + ' the line.'],
      desmos: ['Type ' + m(Y + ' ' + opTxt(op) + ' ' + lin(mm, b)) + '. Desmos shades the solutions.',
        'On the test: select Graph 1, click ' + pt(0, b) + ' and ' + pt(1, mm + b) + ', set Line Type to ' + (dashed ? 'dashed' : 'solid') + ', then select Solution Set and click the side Desmos shaded.']
    };
  }

  /* 8 · A.2I · system from a situation (MC) */
  function a08(R) {
    var C = R.pick([
      { s: function (N, T) { return 'A class sold ' + N + ' pies and cakes at a bake sale. Pies cost $' + C.p[0] + ' each and cakes cost $' + C.p[1] + ' each. The class made $' + T + '.'; }, a: 'p', b: 'c', n: ['the number of pies', 'the number of cakes'], p: [8, 12] },
      { s: function (N, T) { return 'A farm has ' + N + ' chickens and cows. Chickens have ' + C.p[0] + ' legs and cows have ' + C.p[1] + ' legs. Altogether there are ' + T + ' legs.'; }, a: 'h', b: 'c', n: ['the number of chickens', 'the number of cows'], p: [2, 4] },
      { s: function (N, T) { return 'Marco bought ' + N + ' notebooks and folders. Notebooks cost $' + C.p[0] + ' and folders cost $' + C.p[1] + '. He spent $' + T + '.'; }, a: 'n', b: 'f', n: ['the number of notebooks', 'the number of folders'], p: [3, 1] }
    ]);
    var u = R.int(3, 14), w = R.int(3, 14), N = u + w, T = C.p[0] * u + C.p[1] * w, A = v(C.a), B = v(C.b);
    function cf(c, x) { return c === 1 ? x : c + x; }
    var right = sys(A + ' + ' + B + ' = ' + N, cf(C.p[0], A) + ' + ' + cf(C.p[1], B) + ' = ' + T);
    var ch = mc(R, right, [sys(A + ' + ' + B + ' = ' + T, cf(C.p[0], A) + ' + ' + cf(C.p[1], B) + ' = ' + N),
      sys(A + ' + ' + B + ' = ' + N, cf(C.p[1], A) + ' + ' + cf(C.p[0], B) + ' = ' + T),
      sys(cf(C.p[0], A) + ' + ' + cf(C.p[1], B) + ' = ' + N, A + ' + ' + B + ' = ' + (C.p[0] + C.p[1]))]);
    return {
      se: 'A.2I', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>' + C.s(N, T) + '</p><p>Which system of equations can be used to find ' + A + ', ' + C.n[0] + ', and ' + B + ', ' + C.n[1] + '?</p>',
      key: G.letter(ch.answer) + '. ' + m(A + ' + ' + B + ' = ' + N) + ' and ' + m(cf(C.p[0], A) + ' + ' + cf(C.p[1], B) + ' = ' + T),
      hint: 'One equation counts how many. The other adds up the totals.',
      steps: ['How many in all: ' + m(A + ' + ' + B + ' = ' + N) + '.', 'Total: each of the first kind is ' + C.p[0] + ' and each of the second is ' + C.p[1] + ', so ' + m(cf(C.p[0], A) + ' + ' + cf(C.p[1], B) + ' = ' + T) + '.'],
      desmos: ['Use ' + X + ' for ' + A + ' and ' + Y + ' for ' + B + ': type ' + m(X + ' + ' + Y + ' = ' + N) + ' and ' + m(cf(C.p[0], X) + ' + ' + cf(C.p[1], Y) + ' = ' + T) + '.', 'They cross at ' + pt(u, w) + ': ' + u + ' and ' + w + ' fit both facts in the story.']
    };
  }

  /* 9 · A.6A · domain and range of a graphed parabola (inline, 2 pts) */
  function a09(R) {
    var up = R.chance(0.5), h = R.int(-3, 3), k = up ? R.int(-4, 1) : R.int(-1, 4), a = up ? 1 : -1;
    var rangeR = 'y ' + (up ? '≥ ' : '≤ ') + num(k), rangeOpp = 'y ' + (up ? '≤ ' : '≥ ') + num(k);
    var rX = 'y ' + (up ? '≥ ' : '≤ ') + num(h === k ? k + (up ? -2 : 2) : h);
    var dOpts = R.shuffle(['all real numbers', 'x ≥ ' + num(h), 'x ≤ ' + num(h), 'x ≥ ' + num(k === h ? h + 1 : k)]);
    var rOpts = R.shuffle([rangeR, rangeOpp, 'all real numbers', rX]);
    return {
      se: 'A.6A', cat: 4, type: 'inline', pts: 2,
      stim: { graph: { x: [-6, 6], y: [-6, 6], fns: [{ f: function (x) { return a * (x - h) * (x - h) + k; } }], pts: [{ x: h, y: k }], alt: 'Parabola opening ' + (up ? 'up' : 'down') + ' with vertex at ' + h + ', ' + k },
              below: 'The graph continues without end in the directions shown.' },
      stem: '<p>The graph of a quadratic function is shown.</p><p>The domain is {{0}}, and the range is {{1}}.</p>',
      menus: [dOpts, rOpts], answer: [dOpts.indexOf('all real numbers'), rOpts.indexOf(rangeR)],
      key: 'Domain: all real numbers. Range: ' + m(rangeR.replace('y', Y)) + '.',
      hint: 'Domain: the ' + X + '-values (left to right). Range: the ' + Y + '-values (bottom to top). The vertex is the ' + (up ? 'lowest' : 'highest') + ' point.',
      steps: ['The parabola keeps going left and right forever, so the domain is all real numbers.',
        'It opens ' + (up ? 'up' : 'down') + ', so the vertex ' + pt(h, k) + ' is the ' + (up ? 'lowest' : 'highest') + ' point.',
        'The ' + Y + '-values start at ' + num(k) + ' and go ' + (up ? 'up' : 'down') + ': the range is ' + m(rangeR.replace('y', Y)) + '.'],
      desmos: ['Domain & Range tutor tool (in the review): set the ' + Y + '-band to start at ' + num(k) + ' and tap the other end so it shows an arrow.',
        'In Desmos, type ' + m(Y + ' = ' + (a < 0 ? MINUS : '') + '(' + X + term(-h, '', false) + ')<sup>2</sup>' + term(k, '', false)) + ' and tap the vertex: ' + pt(h, k) + '.']
    };
  }

  /* 10 · A.10E · factor x² + bx + c (MC) */
  function a10(R) {
    var r, s;
    do { r = R.nz(-8, 8); s = R.nz(-8, 8); } while (r === s || r === -s || r + s === 0);
    var B = r + s, Cc = r * s;
    var right = m(binom(1, r) + binom(1, s));
    var ch = mc(R, right, [m(binom(1, -r) + binom(1, -s)), m(binom(1, r) + binom(1, -s)), m(binom(1, -r) + binom(1, s))], [m(binom(1, B) + binom(1, 1))]);
    return {
      se: 'A.10E', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which expression is equivalent to ' + m(poly(1, B, Cc)) + '?</p>', key: key(ch),
      hint: 'Find two numbers that multiply to ' + num(Cc) + ' and add to ' + num(B) + '.',
      steps: ['Two numbers with product ' + num(Cc) + ' and sum ' + num(B) + ': ' + num(r) + ' and ' + num(s) + '.', 'So ' + m(poly(1, B, Cc) + ' = ' + binom(1, r) + binom(1, s)) + '.', 'Check by multiplying: ' + m(X + '<sup>2</sup>' + term(s, X, false) + term(r, X, false) + term(Cc, '', false)) + ' = ' + m(poly(1, B, Cc)) + '.'],
      desmos: ['Type ' + m(Y + ' = ' + poly(1, B, Cc)) + ' and ' + m(Y + ' = ' + binom(1, r) + binom(1, s)) + '.', 'The two graphs are the same parabola, so the expressions are equivalent. Try a wrong choice: it makes a different graph.']
    };
  }

  /* 11 · A.3C · intercept of a graphed line (hot spot) */
  function a11(R) {
    var mm, b, x0;
    do { mm = R.pick([1, -1, 2, -2, 3, -3]); x0 = R.nz(-4, 4); b = -mm * x0; } while (Math.abs(b) > 8 || b === 0);
    var askZero = R.chance(0.5), pts = [];
    for (var x = -9; x <= 9; x++) { var y = mm * x + b; if (Math.abs(y) <= 9) pts.push([x, y]); }
    var others = R.shuffle(pts.filter(function (p) { return !(p[1] === 0) && !(p[0] === 0); })).slice(0, 2);
    var chosen = [[x0, 0], [0, b]].concat(others).sort(function (p, q) { return p[0] - q[0]; });
    var hots = chosen.map(function (p, i) { return { id: 'ABCD'[i], x: p[0], y: p[1] }; });
    var target = askZero ? [x0, 0] : [0, b];
    var ans = hots.filter(function (h) { return h.x === target[0] && h.y === target[1]; })[0].id;
    return {
      se: 'A.3C', cat: 2, type: 'hot', pts: 1,
      stem: '<p>The graph of a linear function is shown.</p><p>Select the point that is the ' + (askZero ? X : Y) + '-intercept of the line.</p>',
      graph: { x: [-10, 10], y: [-10, 10], fns: [{ f: function (x) { return mm * x + b; } }], alt: 'A line with four selectable points' },
      hots: hots, answer: ans, key: 'The point ' + pt(target[0], target[1]) + '.',
      hint: 'The ' + (askZero ? X : Y) + '-intercept is where the line crosses the ' + (askZero ? X : Y) + '-axis.',
      steps: [askZero ? 'On the ' + X + '-axis, ' + m(Y + ' = 0') + '.' : 'On the ' + Y + '-axis, ' + m(X + ' = 0') + '.', 'The line crosses the ' + (askZero ? X : Y) + '-axis at ' + pt(target[0], target[1]) + '.'],
      desmos: ['Type ' + m(Y + ' = ' + lin(mm, b)) + ' (slope ' + num(mm) + ', ' + Y + '-intercept ' + num(b) + ', read from the graph).', 'Tap where it crosses the ' + (askZero ? X : Y) + '-axis: ' + pt(target[0], target[1]) + '.']
    };
  }

  /* 12 · A.5C · solve a system by substitution (MC) */
  function a12(R) {
    var x, y, m1, m2, b1, b2;
    do { x = R.nz(-6, 6); y = R.int(-8, 8); m1 = R.nz(-4, 4); m2 = R.nz(-4, 4); } while (m1 === m2 || x === y || x === -y);
    b1 = y - m1 * x; b2 = y - m2 * x;
    var ch = mc(R, pt(x, y), [pt(y, x), pt(-x, y), pt(x, -y)], [pt(x + 1, y), pt(0, b1)]);
    return {
      se: 'A.5C', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>What is the solution to this system of equations?</p>' + center(sys(Y + ' = ' + lin(m1, b1), Y + ' = ' + lin(m2, b2))), key: key(ch),
      hint: 'Both equations equal ' + Y + ', so set the right sides equal.',
      steps: ['Set them equal: ' + m(lin(m1, b1) + ' = ' + lin(m2, b2)) + '.',
        'Solve: ' + m(term(m1 - m2, X, true) + ' = ' + num(b2 - b1)) + ', so ' + m(X + ' = ' + num(x)) + '.',
        'Put ' + num(x) + ' into the first equation: ' + m(Y + ' = ' + num(m1) + '(' + num(x) + ')' + term(b1, '', false) + ' = ' + num(y)) + '.',
        'The solution is ' + pt(x, y) + '.'],
      desmos: ['Type both equations.', 'Tap where the lines cross: ' + pt(x, y) + '.']
    };
  }

  /* 13 · A.8A · solve x² + bx + c = 0 or x² = k (MC) */
  function a13(R) {
    var sq = R.chance(0.35), ch, stem, steps, desmos, right;
    function pair(a, b) { if (a > b) { var t = a; a = b; b = t; } return m(X + ' = ' + num(a) + ' and ' + X + ' = ' + num(b)); }
    if (sq) {
      var r = R.int(2, 9), k = r * r;
      right = pair(-r, r);
      ch = mc(R, right, [pair(-k, k), m(X + ' = ' + num(r) + ' only'), pair(r, k)], [m(X + ' = ' + num(k / 2) + ' only')]);
      stem = '<p>What are the solutions to ' + m(X + '<sup>2</sup> = ' + k) + '?</p>';
      steps = ['Take the square root of both sides. Remember both the positive and negative root.', m(num(r) + '<sup>2</sup> = ' + k) + ' and ' + m('(' + num(-r) + ')<sup>2</sup> = ' + k) + ', so ' + right + '.'];
      desmos = ['Type ' + m(Y + ' = ' + X + '<sup>2</sup>') + ' and ' + m(Y + ' = ' + k) + '.', 'Tap the two crossing points: ' + pt(-r, k) + ' and ' + pt(r, k) + '.'];
    } else {
      var p, q;
      do { p = R.nz(-8, 8); q = R.nz(-8, 8); } while (p === q || p === -q);
      var B = -(p + q), Cc = p * q;
      right = pair(p, q);
      ch = mc(R, right, [pair(-p, -q), pair(p, -q), pair(-p, q)], [pair(B, Cc)]);
      stem = '<p>What are the solutions to ' + m(poly(1, B, Cc) + ' = 0') + '?</p>';
      steps = ['Factor: ' + m(poly(1, B, Cc) + ' = ' + binom(1, -p) + binom(1, -q)) + '.', 'Set each factor equal to 0: ' + m(X + term(-p, '', false) + ' = 0') + ' and ' + m(X + term(-q, '', false) + ' = 0') + '.', 'So ' + right + '.'];
      desmos = ['Type ' + m(Y + ' = ' + poly(1, B, Cc)) + '.', 'Tap the ' + X + '-intercepts: ' + pt(Math.min(p, q), 0) + ' and ' + pt(Math.max(p, q), 0) + '.'];
    }
    return { se: 'A.8A', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key(ch),
      hint: sq ? 'Undo the square with a square root, and don’t forget the negative answer.' : 'Factor, then set each factor equal to 0.', steps: steps, desmos: desmos };
  }

  /* 14 · A.9D · y-intercept of a graphed exponential (MC) */
  function a14(R) {
    var a = R.pick([1, 2, 3, 4]), grow = R.chance(0.5), b = grow ? 2 : 0.5, yTop = a * 8 + 2;
    var askInt = R.chance(0.6), right, wrong;
    if (askInt) { right = pt(0, a); wrong = [pt(a, 0), pt(1, a * b), pt(0, a * b)]; }
    else { right = grow ? 'It is increasing.' : 'It is decreasing.'; wrong = [grow ? 'It is decreasing.' : 'It is increasing.', 'It is constant.', 'It increases, then decreases.']; }
    var ch = mc(R, right, wrong, askInt ? [pt(0, 0)] : []);
    return {
      se: 'A.9D', cat: 5, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: { graph: { x: [-4, 4], y: [-2, yTop], ys: yTop > 16 ? 2 : 1, fns: [{ f: function (x) { return a * Math.pow(b, x); } }], pts: [{ x: 0, y: a }, { x: 1, y: a * b }], alt: (grow ? 'Increasing' : 'Decreasing') + ' exponential curve through (0, ' + a + ')' } },
      stem: '<p>The graph of an exponential function is shown.</p><p>' + (askInt ? 'What is the ' + Y + '-intercept of the graph?' : 'Which statement describes the function as ' + X + ' increases?') + '</p>', key: key(ch),
      hint: askInt ? 'The ' + Y + '-intercept is where the graph crosses the ' + Y + '-axis.' : 'Read the graph from left to right.',
      steps: askInt ? ['The ' + Y + '-axis is where ' + m(X + ' = 0') + '.', 'The curve crosses it at ' + pt(0, a) + '.'] : ['Move left to right along the curve.', 'The ' + Y + '-values ' + (grow ? 'get larger: it is increasing.' : 'get smaller: it is decreasing.')],
      desmos: ['The points ' + pt(0, a) + ' and ' + pt(1, a * b) + ' are on the graph. Type ' + m(Y + ' = ' + (a === 1 ? '' : num(a)) + '(' + num(b) + ')<sup>' + X + '</sup>') + '.', 'Tap the ' + Y + '-axis crossing: ' + pt(0, a) + '.']
    };
  }

  /* 15 · A.2A · domain of a graphed line segment (MC) */
  function a15(R) {
    var x1 = R.int(-5, -1), x2 = R.int(1, 5), mm = R.pick([1, -1, 0.5, -0.5, 2, -2]), b = R.int(-2, 2);
    while (Math.abs(mm * x1 + b) > 6 || Math.abs(mm * x2 + b) > 6) { mm = R.pick([1, -1, 0.5, -0.5]); b = R.int(-1, 1); }
    var y1 = mm * x1 + b, y2 = mm * x2 + b, lo = Math.min(y1, y2), hi = Math.max(y1, y2), askD = R.chance(0.6);
    function iv(v1, a, c) { return m(num(a) + ' ≤ ' + v1 + ' ≤ ' + num(c)); }
    var right = askD ? iv(X, x1, x2) : iv(Y, lo, hi);
    var ch = mc(R, right, askD ? [iv(X, lo, hi), iv(Y, x1, x2), iv(Y, lo, hi)] : [iv(Y, x1, x2), iv(X, lo, hi), iv(X, x1, x2)], [iv(askD ? X : Y, -6, 6), iv(askD ? X : Y, x1 - 1, x2 + 1), iv(askD ? X : Y, lo - 1, hi + 1), iv(askD ? X : Y, 0, x2)]);
    return {
      se: 'A.2A', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: { graph: { x: [-6, 6], y: [-6, 6], fns: [{ f: function (x) { return mm * x + b; }, dom: [x1, x2] }], pts: [{ x: x1, y: y1 }, { x: x2, y: y2 }], alt: 'Line segment from ' + x1 + ', ' + y1 + ' to ' + x2 + ', ' + y2 } },
      stem: '<p>The graph of a linear function is shown. It starts and stops at the points shown.</p><p>What is the ' + (askD ? 'domain' : 'range') + ' of the function?</p>', key: key(ch),
      hint: askD ? 'Domain: the ' + X + '-values, from the leftmost point to the rightmost point.' : 'Range: the ' + Y + '-values, from the lowest point to the highest point.',
      steps: ['The endpoints are ' + pt(x1, y1) + ' and ' + pt(x2, y2) + '.', askD ? 'The ' + X + '-values go from ' + num(x1) + ' to ' + num(x2) + ', so the domain is ' + right + '.' : 'The ' + Y + '-values go from ' + num(lo) + ' to ' + num(hi) + ', so the range is ' + right + '.'],
      desmos: ['Type ' + m(Y + ' = ' + linear(mm * 2, 2, b) + ' {' + num(x1) + ' ≤ ' + X + ' ≤ ' + num(x2) + '}') + ' to draw only this piece.', 'Tap the two endpoints to read their coordinates.']
    };
  }

  /* 16 · A.4C · predict with a trend line (MC) */
  function a16(R) {
    var C = R.pick([{ x: 'hours practiced', y: 'points scored', u: 'hours' }, { x: 'weeks of saving', y: 'dollars saved', u: 'weeks' }, { x: 'minutes of exercise', y: 'calories burned', u: 'minutes' }]);
    var mm = R.int(3, 12), b = R.int(5, 40), xp = R.int(6, 15), pred = mm * xp + b;
    var ch = mc(R, num(pred), [num(mm * xp), num(mm + xp + b), num((xp - b) / mm > 0 ? Math.round((xp - b) / mm * 100) / 100 : mm * (xp + b))], [num(pred + mm)]);
    return {
      se: 'A.4C', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>A trend line for data about ' + C.x + ', ' + X + ', and ' + C.y + ', ' + Y + ', is ' + m(Y + ' = ' + mm + X + ' + ' + b) + '.</p><p>Based on the trend line, what is the predicted number of ' + C.y + ' for ' + xp + ' ' + C.u + '?</p>', key: key(ch),
      hint: 'Put ' + xp + ' in for ' + X + '.',
      steps: ['Substitute: ' + m(Y + ' = ' + mm + '(' + xp + ') + ' + b) + '.', 'Multiply, then add: ' + m(mm * xp + ' + ' + b + ' = ' + pred) + '.'],
      desmos: ['Type ' + m(Y + ' = ' + mm + X + ' + ' + b) + ' and tap it at ' + m(X + ' = ' + xp) + ', or type ' + m(mm + '·' + xp + ' + ' + b) + '. Both give ' + pred + '.']
    };
  }

  /* 17 · A.11A · simplify a square root (MC) */
  function a17(R) {
    var s = R.int(2, 7), t = R.pick([2, 3, 5, 6, 7]), k = s * s * t;
    function r(c, n) { return m((c === 1 ? '' : num(c)) + RAD(String(n))); }
    var ch = mc(R, r(s, t), [r(t, s), r(s * s, t), r(s, s * t)], [r(s + 1, t), r(2, k / 2)]);
    return {
      se: 'A.11A', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which expression is equivalent to ' + m(RAD(String(k))) + '?</p>', key: key(ch),
      hint: 'Find the largest perfect square that divides ' + k + '.',
      steps: [m(k + ' = ' + s * s + ' · ' + t) + ', and ' + s * s + ' is a perfect square.', m(RAD(String(k)) + ' = ' + RAD(String(s * s)) + ' · ' + RAD(String(t)) + ' = ' + s + RAD(String(t))) + '.'],
      desmos: ['Type ' + m(RAD(String(k))) + ' and ' + m(s + RAD(String(t))) + ' on separate lines.', 'Both show ' + num(Math.round(Math.sqrt(k) * 1000) / 1000) + ', so they are equal.']
    };
  }

  /* 18 · A.7A · key features read from a graph (true/false grid, 2 pts) */
  function a18(R) {
    var r1, r2;
    do { r1 = R.int(-5, 3); r2 = R.int(-3, 5); } while (r1 >= r2 || (r1 + r2) % 2 !== 0 || r2 - r1 < 2 || r2 - r1 > 6);
    var a = R.chance(0.5) ? 1 : -1, h = (r1 + r2) / 2, k = a * (h - r1) * (h - r2);
    if (Math.abs(k) > 9) { r1 = h - 2; r2 = h + 2; k = a * (h - r1) * (h - r2); }
    var tr = R.shuffle([true, true, false, false]);
    var rows = [
      tr[0] ? 'The vertex is ' + m(pt(h, k)) + '.' : 'The vertex is ' + m(pt(k, h)) + '.',
      tr[1] ? 'The axis of symmetry is ' + m(X + ' = ' + num(h)) + '.' : 'The axis of symmetry is ' + m(Y + ' = ' + num(k)) + '.',
      tr[2] ? 'The ' + X + '-intercepts are ' + m(pt(r1, 0)) + ' and ' + m(pt(r2, 0)) + '.' : 'The ' + X + '-intercepts are ' + m(pt(-r2, 0)) + ' and ' + m(pt(-r1, 0)) + '.',
      tr[3] ? 'The graph opens ' + (a > 0 ? 'upward' : 'downward') + '.' : 'The graph opens ' + (a > 0 ? 'downward' : 'upward') + '.'
    ];
    if (!tr[0] && h === k) rows[0] = 'The vertex is ' + m(pt(h, -k === k ? k + 1 : -k)) + '.';
    if (!tr[2] && r1 === -r2) rows[2] = 'The ' + X + '-intercepts are ' + m(pt(r1 - 1, 0)) + ' and ' + m(pt(r2 + 1, 0)) + '.';
    return {
      se: 'A.7A', cat: 4, type: 'grid', pts: 2,
      stim: { graph: { x: [-10, 10], y: [-10, 10], fns: [{ f: function (x) { return a * (x - r1) * (x - r2); } }], pts: [{ x: h, y: k }, { x: r1, y: 0 }, { x: r2, y: 0 }], alt: 'Parabola with vertex ' + h + ', ' + k + ' crossing the x-axis at ' + r1 + ' and ' + r2 } },
      stem: '<p>The graph of a quadratic function is shown.</p><p>Is each statement true or false?</p>',
      direct: 'Select True or False for each statement.', corner: 'Statement',
      rows: rows, cols: ['True', 'False'], answer: tr.map(function (t) { return t ? 0 : 1; }),
      key: tr.map(function (t) { return t ? 'True' : 'False'; }).join(', ') + '.',
      hint: 'The vertex is the turning point. The axis of symmetry is the vertical line through it.',
      steps: ['Vertex (turning point): ' + pt(h, k) + '.', 'Axis of symmetry: the vertical line ' + m(X + ' = ' + num(h)) + '.', X + '-intercepts: ' + pt(r1, 0) + ' and ' + pt(r2, 0) + '.', 'It opens ' + (a > 0 ? 'upward' : 'downward') + '.'],
      desmos: ['Type ' + m(Y + ' = ' + (a < 0 ? MINUS : '') + binom(1, -r1) + binom(1, -r2)) + '.', 'Tap the gray points to see the vertex and the ' + X + '-intercepts.']
    };
  }

  /* 19 · A.2C · line from a table (drag and drop, 2 pts) */
  function a19(R) {
    var mm = R.nz(-5, 5), b = R.nz(-9, 9), d = R.pick([1, 2]), x0 = R.int(-3, 1), rows = [];
    while (Math.abs(mm) === Math.abs(b)) b = R.nz(-9, 9);
    for (var i = 0; i < 4; i++) rows.push([x0 + i * d, mm * (x0 + i * d) + b]);
    var tiles = [num(mm), num(b), num(-mm), num(-b), num(rows[0][1]), num(mm * d)];
    var seen = {}; tiles = tiles.filter(function (t) { if (seen[t]) return false; seen[t] = true; return true; });
    var e = 1; while (tiles.length < 6) { var t = num(b + 3 * e++); if (!seen[t]) { seen[t] = true; tiles.push(t); } }
    tiles = R.shuffle(tiles);
    return {
      se: 'A.2C', cat: 3, type: 'dnd', pts: 2,
      stim: table(X, Y, rows),
      stem: '<p>The table shows points on a line.</p><p>Complete the equation of the line.</p>',
      direct: 'Drag the correct value into each box. Not all values will be used.',
      template: '<span class="m"><i>y</i> = </span>{{0}}<span class="m"><i>x</i> + </span>{{1}}',
      tiles: tiles, answer: [num(mm), num(b)], key: m(Y + ' = ' + lin(mm, b)),
      hint: 'Slope: change in ' + Y + ' ÷ change in ' + X + '. Then find ' + Y + ' when ' + m(X + ' = 0') + '.',
      steps: ['Slope: ' + m(F(num(rows[1][1]) + ' − (' + num(rows[0][1]) + ')', num(rows[1][0]) + ' − (' + num(rows[0][0]) + ')') + ' = ' + F(num(mm * d), d) + ' = ' + num(mm)) + '.',
        'Use ' + pt(rows[0][0], rows[0][1]) + ': ' + m(num(rows[0][1]) + ' = ' + num(mm) + '(' + num(rows[0][0]) + ') + <i>b</i>') + ', so ' + m('<i>b</i> = ' + num(b)) + '.',
        'The line is ' + m(Y + ' = ' + lin(mm, b)) + '.'],
      desmos: ['Make a table with the four points. Type ' + m(Y + '<sub>1</sub> ~ <i>m</i>' + X + '<sub>1</sub> + <i>b</i>') + '.', 'Desmos shows ' + m('<i>m</i> = ' + num(mm)) + ' and ' + m('<i>b</i> = ' + num(b)) + '.']
    };
  }

  /* 20 · A.3E · vertical shift of a line (MC) */
  function a20(R) {
    var d = R.nz(-7, 7), D = Math.abs(d), u = D > 1 ? 's' : '';
    function s(w) { return 'The graph of ' + v('f') + ' is shifted ' + w + ' ' + D + ' unit' + u + '.'; }
    var ch = mc(R, s(d > 0 ? 'up' : 'down'), [s(d > 0 ? 'down' : 'up'), s(d > 0 ? 'right' : 'left'), s(d > 0 ? 'left' : 'right')]);
    return {
      se: 'A.3E', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>The function ' + m(v('f') + '(' + X + ') = ' + X) + ' is transformed to ' + m(v('g') + '(' + X + ') = ' + v('f') + '(' + X + ')' + term(d, '', false)) + '.</p><p>How does the graph of ' + v('g') + ' compare to the graph of ' + v('f') + '?</p>', key: key(ch),
      hint: 'Adding or subtracting outside ' + v('f') + '(' + X + ') moves the graph up or down.',
      steps: [m(v('g') + '(' + X + ') = ' + X + term(d, '', false)) + ': every ' + Y + '-value ' + (d > 0 ? 'goes up' : 'goes down') + ' by ' + D + '.', 'So the graph shifts ' + (d > 0 ? 'up' : 'down') + ' ' + D + '.'],
      desmos: ['Type ' + m(Y + ' = ' + X) + ' and ' + m(Y + ' = ' + X + term(d, '', false)) + '.', 'The second line crosses the ' + Y + '-axis at ' + num(d) + ' instead of 0.']
    };
  }

  /* 21 · A.5B · solve a two-step inequality (MC) */
  function a21(R) {
    var a = R.pick([2, 3, 4, 5, -2, -3, -4]), s = R.nz(-8, 8), b = R.nz(-10, 10), op = R.pick(['<', '<=', '>', '>=']);
    var c = a * s + b, res = a > 0 ? op : flip(op);
    function ans(o, val) { return m(X + ' ' + opTxt(o) + ' ' + num(val)); }
    var ch = mc(R, ans(res, s), [ans(flip(res), s), ans(res, -s), ans(res, (c + b) / a)], [ans(flip(res), -s)]);
    return {
      se: 'A.5B', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which values of ' + X + ' make the inequality ' + m(term(a, X, true) + term(b, '', false) + ' ' + opTxt(op) + ' ' + num(c)) + ' true?</p>', key: key(ch),
      hint: 'Solve like an equation. ' + (a < 0 ? 'You will divide by a negative, so flip the sign.' : 'Dividing by a positive number keeps the sign the same.'),
      steps: [(b > 0 ? 'Subtract ' + b : 'Add ' + (-b)) + ': ' + m(term(a, X, true) + ' ' + opTxt(op) + ' ' + num(c - b)) + '.',
        'Divide by ' + num(a) + (a < 0 ? ' and flip the sign' : '') + ': ' + ans(res, s) + '.'],
      desmos: ['Type ' + m(Y + ' = ' + term(a, X, true) + term(b, '', false)) + ' and ' + m(Y + ' = ' + num(c)) + '. They cross at ' + pt(s, c) + '.', 'The answer is the side of ' + m(X + ' = ' + num(s)) + ' where the line is ' + (op[0] === '>' ? 'above' : 'below') + ' ' + m(Y + ' = ' + num(c)) + '.']
    };
  }

  /* 22 · A.10D · multiply two binomials (MC) */
  function a22(R) {
    var p, q;
    do { p = R.nz(-8, 8); q = R.nz(-8, 8); } while (p + q === 0 || p === q);
    var right = m(poly(1, p + q, p * q));
    var ch = mc(R, right, [m(poly(1, 0, p * q)), m(poly(1, p * q, p + q)), m(poly(1, p + q, -p * q))], [m(poly(2, p + q, p * q))]);
    return {
      se: 'A.10D', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which expression is equivalent to ' + m(binom(1, p) + binom(1, q)) + '?</p>', key: key(ch),
      hint: 'Multiply each term in the first by each term in the second.',
      steps: ['First, outer, inner, last: ' + m(X + '·' + X + ' + ' + X + '(' + num(q) + ') + ' + num(p) + '(' + X + ') + ' + num(p) + '(' + num(q) + ')') + '.', 'That is ' + m(X + '<sup>2</sup>' + term(q, X, false) + term(p, X, false) + term(p * q, '', false)) + '.', 'Combine: ' + right + '.'],
      desmos: ['Type ' + m(Y + ' = ' + binom(1, p) + binom(1, q)) + ' and ' + m(Y + ' = ' + poly(1, p + q, p * q)) + '.', 'The graphs match exactly, so they are equivalent.']
    };
  }

  /* 23 · A.6B · vertex form to standard form, a = 1 (MC) */
  function a23(R) {
    var h = R.nz(-5, 5), k = R.nz(-9, 9);
    while (k === h * h) k = R.nz(-9, 9);
    var B = -2 * h, Cc = h * h + k;
    function f(b2, c2) { return m(v('f') + '(' + X + ') = ' + poly(1, b2, c2)); }
    var ch = mc(R, f(B, Cc), [f(-h, h * h + k), f(B, k - h * h), f(0, h * h + k)], [f(-B, Cc)]);
    return {
      se: 'A.6B', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which function is equivalent to ' + m(v('f') + '(' + X + ') = (' + X + term(-h, '', false) + ')<sup>2</sup>' + term(k, '', false)) + '?</p>', key: key(ch),
      hint: m('(' + X + term(-h, '', false) + ')<sup>2</sup>') + ' means ' + m('(' + X + term(-h, '', false) + ')(' + X + term(-h, '', false) + ')') + '.',
      steps: [m('(' + X + term(-h, '', false) + ')(' + X + term(-h, '', false) + ') = ' + poly(1, B, h * h)) + '.', (k > 0 ? 'Add ' + k : 'Subtract ' + (-k)) + ': ' + m(poly(1, B, Cc)) + '.'],
      desmos: ['Type ' + m(Y + ' = (' + X + term(-h, '', false) + ')<sup>2</sup>' + term(k, '', false)) + ' and ' + m(Y + ' = ' + poly(1, B, Cc)) + '.', 'They are the same parabola, with vertex ' + pt(h, k) + '.']
    };
  }

  /* 24 · A.2D · constant of variation (MC) */
  function a24(R) {
    var k = R.nz(-6, 8), x = R.nz(-6, 8);
    while (Math.abs(k) === 1 || Math.abs(x) === 1 || Math.abs(k) === Math.abs(x)) { k = R.nz(-6, 8); x = R.nz(-6, 8); }
    var y = k * x;
    var ch = mc(R, num(k), [num(y), frac(x, y), num(y - x)], [num(-k), num(x)]);
    return {
      se: 'A.2D', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>' + Y + ' varies directly with ' + X + '. When ' + m(X + ' = ' + num(x)) + ', ' + m(Y + ' = ' + num(y)) + '.</p><p>What is the constant of variation?</p>', key: key(ch),
      hint: 'Direct variation is ' + m(Y + ' = <i>k</i>' + X) + '. Solve for ' + m('<i>k</i>') + '.',
      steps: ['Use ' + m(Y + ' = <i>k</i>' + X) + ': ' + m(num(y) + ' = <i>k</i>(' + num(x) + ')') + '.', 'Divide: ' + m('<i>k</i> = ' + F(num(y), num(x)) + ' = ' + num(k)) + '.'],
      desmos: ['Type ' + m(num(y) + '/' + (x < 0 ? '(' + num(x) + ')' : num(x))) + '. Desmos shows ' + num(k) + '.']
    };
  }

  /* 25 · A.9B · read an exponential function (multiselect, 2 pts) */
  function a25(R) {
    var grow = R.chance(0.5), a = R.pick([50, 100, 200, 300, 500, 800]), b = grow ? R.pick([2, 3, 1.5]) : R.pick([0.5, 0.25, 0.75]);
    var correct = ['The starting value is ' + num(a) + '.', 'The function is ' + (grow ? 'increasing' : 'decreasing') + '.'];
    var wrong = ['The starting value is ' + num(b) + '.', 'The function is ' + (grow ? 'decreasing' : 'increasing') + '.', 'The ' + Y + '-value goes up by ' + num(b) + ' each time ' + X + ' goes up by 1.'];
    var all = R.shuffle(correct.concat(wrong)), ans = [all.indexOf(correct[0]), all.indexOf(correct[1])].sort();
    return {
      se: 'A.9B', cat: 5, type: 'multi', pts: 2, limit: 2,
      stem: '<p>An exponential function is ' + m(Y + ' = ' + num(a) + '(' + num(b) + ')<sup>' + X + '</sup>') + '.</p><p>Which statements are true?</p>',
      direct: 'Select TWO correct answers.', choices: all, answer: ans, key: ans.map(G.letter).join(' and ') + '.',
      hint: 'In ' + m(Y + ' = <i>a</i>(<i>b</i>)<sup>' + X + '</sup>') + ', ' + m('<i>a</i>') + ' is the start. ' + m('<i>b</i> &gt; 1') + ' grows; ' + m('0 &lt; <i>b</i> &lt; 1') + ' shrinks.',
      steps: [m('<i>a</i> = ' + num(a)) + ' is the value when ' + m(X + ' = 0') + ': the starting value.', m('<i>b</i> = ' + num(b)) + (grow ? ' is greater than 1, so it is increasing.' : ' is between 0 and 1, so it is decreasing.'), 'The ' + Y + '-value is multiplied by ' + num(b) + ' each step, not increased by ' + num(b) + '.'],
      desmos: ['Type ' + m(Y + ' = ' + a + '(' + num(b) + ')<sup>' + X + '</sup>') + ' and zoom out with the wrench.', 'Tap ' + pt(0, a) + ' and read the graph left to right.']
    };
  }

  window.STAARBank = window.STAARBank || {};
  window.STAARBank.approaches = [a01, a02, a03, a04, a05, a06, a07, a08, a09, a10, a11, a12, a13, a14, a15, a16, a17, a18, a19, a20, a21, a22, a23, a24, a25];
})();
