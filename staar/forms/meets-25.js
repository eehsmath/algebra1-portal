/* =====================================================================
   STAAR Algebra I practice · MEETS · 25 questions · 30 points
   GENERATED: every test code builds a different test.
   ---------------------------------------------------------------------
   Modeled on the Meets STAAR Blitz packet (two-step, mostly in context,
   every STAAR item type). Each of the 25 slots is a question template:
   numbers, contexts and wrong answers are drawn from the test code's
   random source, and the key, steps and Desmos directions are built from
   the same numbers so they always match.

   Blueprint (reporting categories 1-5): 5 / 5 / 7 / 5 / 3 items.
   The 10 lowest-performing readiness SEs (2021-2025) appear once each:
   A.11B (6), A.3D (7), A.5C (12), A.7C (4), A.6A (9), A.9C (5),
   A.2I (8), A.5A (3), A.2A (15), A.8A (13).
   Desmos directions use y and x only: the Texas STAAR calculator does not
   allow defining functions like C(n) = ….
   ===================================================================== */
(function () {
  var G = window.STAARGen, F = window.SM.frac, RAD = window.SM.rad;
  var num = G.num, money = G.money, frac = G.frac, m = G.m, X = G.X, Y = G.Y, v = G.v;
  var term = G.term, poly = G.poly, linear = G.linear, binom = G.binom, mc = G.mc, MINUS = G.MINUS;
  function sq(s) { return s + '<sup>2</sup>'; }
  function pt(x, y) { return '(' + num(x) + ', ' + num(y) + ')'; }
  function sys(a, b) { return '<span class="m" style="display:inline-block;border-left:2px solid currentColor;padding-left:8px;line-height:1.7">' + a + '<br>' + b + '</span>'; }
  function center(s) { return '<p style="text-align:center">' + s + '</p>'; }
  function opTxt(op) { return { '<': '&lt;', '<=': '≤', '>': '&gt;', '>=': '≥', '=': '=' }[op]; }
  function flip(op) { return { '<': '>', '<=': '>=', '>': '<', '>=': '<=', '=': '=' }[op]; }

  /* ================================================================ */
  /*  1 · A.12B · evaluate a function in context (MC)                  */
  /* ================================================================ */
  function q01(R) {
    var C = R.pick([
      { fn: 'C', vr: 'n', thing: 'rent a kayak', unit: 'hour', units: 'hours', fixed: [25, 60], rate: [8, 9.5, 12, 12.5, 15], plural: 'kayaks', setup: 'to rent a kayak for' },
      { fn: 'P', vr: 'h', thing: 'hire a plumber', unit: 'hour', units: 'hours', fixed: [40, 85], rate: [35, 42.5, 45, 55], plural: 'plumbers', setup: 'to hire a plumber for' },
      { fn: 'G', vr: 'm', thing: 'join a gym', unit: 'month', units: 'months', fixed: [20, 75], rate: [18, 22.5, 25, 29], plural: 'gyms', setup: 'to belong to a gym for' }
    ]);
    var a = R.int(C.fixed[0] / 5, C.fixed[1] / 5) * 5, b = R.pick(C.rate), n = R.int(3, 8);
    var val = a + b * n, fv = v(C.fn) + '(' + v(C.vr) + ')', fn = v(C.fn) + '(' + n + ')';
    var right = m(fn + ' = ' + num(val)) + '; it costs ' + money(val) + ' ' + C.setup + ' ' + n + ' ' + C.units + '.';
    var ch = mc(R, right, [
      m(fn + ' = ' + num((a + b) * n)) + '; it costs ' + money((a + b) * n) + ' ' + C.setup + ' ' + n + ' ' + C.units + '.',
      m(fn + ' = ' + num(val)) + '; it costs ' + money(val) + ' for ' + n + ' ' + C.plural + ' for 1 ' + C.unit + '.',
      m(fn + ' = ' + num(b * n)) + '; it costs ' + money(b * n) + ' ' + C.setup + ' ' + n + ' ' + C.units + '.'
    ], [m(fn + ' = ' + num(a * n)) + '; it costs ' + money(a * n) + ' ' + C.setup + ' ' + n + ' ' + C.units + '.']);
    return {
      se: 'A.12B', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>The function ' + m(fv + ' = ' + num(a) + ' + ' + num(b) + v(C.vr)) + ' gives the total cost, in dollars, ' + C.setup + ' ' + v(C.vr) + ' ' + C.units + '.</p><p>What is ' + m(fn) + ', and what does it represent?</p>',
      key: G.letter(ch.answer) + '. ' + right,
      hint: m(fn) + ' means: put ' + n + ' in for ' + v(C.vr) + '.',
      steps: [
        'Substitute ' + n + ' for ' + v(C.vr) + ': ' + m(fn + ' = ' + num(a) + ' + ' + num(b) + '(' + n + ')') + '.',
        'Multiply first: ' + m(num(b) + '(' + n + ') = ' + num(b * n)) + '. Then add: ' + m(num(a) + ' + ' + num(b * n) + ' = ' + num(val)) + '.',
        v(C.vr) + ' is the number of ' + C.units + ' and ' + v(C.fn) + ' is the total cost, so ' + money(val) + ' is the cost for ' + n + ' ' + C.units + '.'
      ],
      desmos: [
        'The STAAR calculator can’t use function names like ' + fv + ', so type ' + m(Y + ' = ' + num(a) + ' + ' + num(b) + X) + '.',
        'Tap the line at ' + m(X + ' = ' + n) + ', or type ' + m(num(a) + ' + ' + num(b) + '·' + n) + ' on a new line. Both give ' + num(val) + '.'
      ]
    };
  }

  /* ================================================================ */
  /*  2 · A.3B · rate of change from a table, in context (MC)           */
  /* ================================================================ */
  function q02(R) {
    var dec = R.chance(0.5), d = R.pick([2, 3]), x0 = R.int(1, 3), rows = [], i;
    var r, y0, C;
    if (dec) {
      r = -R.pick([25, 30, 35, 40, 45, 50]); y0 = -r * 3 * d + R.int(1, 8) * 5;
      C = { intro: 'A truck driver recorded how many miles were left on a trip after driving for different numbers of hours.', xh: 'Time Driving (hours)', yh: 'Miles Left', what: 'miles left', per: 'hour',
            good: 'the driver has ' + -r + ' fewer miles left each hour', opp: 'the driver has ' + -r + ' more miles left each hour' };
    } else {
      r = R.pick([6, 8, 12, 15, 18]); y0 = R.int(2, 12) * 5;
      C = { intro: 'Water is pumped into a tank at a constant rate. The table shows the gallons in the tank after different numbers of minutes.', xh: 'Time (minutes)', yh: 'Water in Tank (gallons)', what: 'gallons in the tank', per: 'minute',
            good: 'the tank gains ' + r + ' gallons each minute', opp: 'the tank loses ' + r + ' gallons each minute' };
    }
    for (i = 0; i < 4; i++) rows.push([x0 + i * d, y0 + r * i * d]);
    var dy = rows[1][1] - rows[0][1];
    var right = m(num(r)) + '; ' + C.good + '.';
    var ch = mc(R, right, [
      m(num(-r)) + '; ' + C.opp + '.',
      m(num(dy)) + '; ' + (dec ? 'the driver has ' + Math.abs(dy) + ' fewer miles left each hour' : 'the tank gains ' + dy + ' gallons each minute') + '.',
      m(frac(1, r)) + '; ' + (dec ? 'the driver drives 1 mile every ' + -r + ' hours' : 'the tank gains 1 gallon every ' + r + ' minutes') + '.'
    ]);
    var table = '<table class="data"><thead><tr><th scope="col">' + C.xh + '</th><th scope="col">' + C.yh + '</th></tr></thead><tbody>' +
      rows.map(function (rw) { return '<tr><td>' + num(rw[0]) + '</td><td>' + num(rw[1]) + '</td></tr>'; }).join('') + '</tbody></table>';
    return {
      se: 'A.3B', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: '<p style="margin-top:0">' + C.intro + ' The relationship is linear.</p>' + table,
      stem: '<p>What is the rate of change of the ' + C.what + ' with respect to time, and what does it represent?</p>',
      key: G.letter(ch.answer) + '. ' + right,
      hint: 'Rate of change = change in ' + C.what + ' ÷ change in time.',
      steps: [
        'Use two rows, ' + pt(rows[0][0], rows[0][1]) + ' and ' + pt(rows[1][0], rows[1][1]) + '.',
        'Change in ' + C.what + ': ' + m(num(rows[1][1]) + ' − ' + num(rows[0][1]) + ' = ' + num(dy)) + '. Change in time: ' + m(num(rows[1][0]) + ' − ' + num(rows[0][0]) + ' = ' + d) + '.',
        'Rate of change: ' + m(F(num(dy), d) + ' = ' + num(r)) + ' per ' + C.per + '.',
        r < 0 ? 'It is negative, so the amount goes down by ' + -r + ' every ' + C.per + '.' : 'It is positive, so the amount goes up by ' + r + ' every ' + C.per + '.'
      ],
      desmos: [
        'Tap + and choose table. Put the times in the ' + m(X + '<sub>1</sub>') + ' column and the other values in the ' + m(Y + '<sub>1</sub>') + ' column.',
        'On a new line type ' + m(Y + '<sub>1</sub> ~ <i>m</i>' + X + '<sub>1</sub> + <i>b</i>') + '. Desmos shows ' + m('<i>m</i> = ' + num(r)) + ', the rate of change.'
      ]
    };
  }

  /* ================================================================ */
  /*  3 · A.5A · solve a linear equation with distributing (typed)      */
  /* ================================================================ */
  function q03(R) {
    var x, a, b, c, d, e, f;
    do {
      x = R.nz(-6, 9); a = R.int(2, 5); b = R.int(1, 3); c = R.nz(-7, 7); d = R.nz(-9, 9); e = R.int(1, 3);
      f = a * (b * x + c) + d - e * x;
    } while (a * b === e || f === 0 || Math.abs(f) > 40);
    var lhs = num(a) + binom(b, c), L = lhs + term(d, '', false), Rh = term(e, X, true) + term(f, '', false);
    var k1 = a * b, k2 = a * c + d;
    return {
      se: 'A.5A', cat: 3, type: 'eq', pts: 1,
      stem: '<p>What value of ' + X + ' makes this equation true?</p>' + center(m(L + ' = ' + Rh)),
      direct: 'Type your answer in the box.',
      answer: { kind: 'num', value: x },
      key: m(X + ' = ' + num(x)),
      hint: 'Distribute the ' + a + ' first, then get the ' + X + '-terms on one side.',
      steps: [
        'Distribute: ' + m(term(k1, X, true) + term(a * c, '', false) + term(d, '', false) + ' = ' + Rh) + '.',
        'Combine like terms: ' + m(term(k1, X, true) + term(k2, '', false) + ' = ' + Rh) + '.',
        'Subtract ' + m(term(e, X, true)) + ' from both sides: ' + m(term(k1 - e, X, true) + term(k2, '', false) + ' = ' + num(f)) + '.',
        (k2 ? (k2 > 0 ? 'Subtract ' + num(k2) : 'Add ' + num(-k2)) + ': ' : '') + m(term(k1 - e, X, true) + ' = ' + num(f - k2)) + ', so ' + m(X + ' = ' + num(x)) + '.',
        'Check: both sides equal ' + num(e * x + f) + ' when ' + m(X + ' = ' + num(x)) + '.'
      ],
      desmos: [
        'Type each side as its own line: ' + m(Y + ' = ' + L) + ' and ' + m(Y + ' = ' + Rh) + '.',
        'Tap where the two lines cross: ' + pt(x, e * x + f) + '. The ' + X + '-value, ' + num(x) + ', is the solution. (Use the wrench to widen the window if you can’t see it.)'
      ]
    };
  }

  /* ================================================================ */
  /*  4 · A.7C · transformations of f(x) = x² (MC, two angles)          */
  /* ================================================================ */
  function q04(R) {
    var h = R.nz(-5, 5), k = R.nz(-6, 6);
    while (Math.abs(h) === Math.abs(k)) k = R.nz(-6, 6);
    var gx = '(' + X + term(-h, '', false) + ')<sup>2</sup>' + term(k, '', false);
    function desc(hh, kk) { return 'A translation ' + Math.abs(hh) + ' unit' + (Math.abs(hh) > 1 ? 's' : '') + ' ' + (hh > 0 ? 'right' : 'left') + ' and ' + Math.abs(kk) + ' unit' + (Math.abs(kk) > 1 ? 's' : '') + ' ' + (kk > 0 ? 'up' : 'down'); }
    function eq(hh, kk) { return m(v('g') + '(' + X + ') = (' + X + term(-hh, '', false) + ')<sup>2</sup>' + term(kk, '', false)); }
    var byEquation = R.chance(0.5), ch, stem, key;
    if (byEquation) {
      ch = mc(R, desc(h, k), [desc(-h, k), desc(h, -k), desc(-h, -k)]);
      stem = '<p>The graph of ' + m(v('f') + '(' + X + ') = ' + sq(X)) + ' is transformed to create the graph of ' + m(v('g') + '(' + X + ') = ' + gx) + '.</p><p>Which describes the transformation from the graph of ' + v('f') + ' to the graph of ' + v('g') + '?</p>';
    } else {
      ch = mc(R, eq(h, k), [eq(-h, k), eq(h, -k), eq(-h, -k)]);
      stem = '<p>The graph of ' + m(v('f') + '(' + X + ') = ' + sq(X)) + ' is translated ' + Math.abs(h) + ' unit' + (Math.abs(h) > 1 ? 's' : '') + ' ' + (h > 0 ? 'right' : 'left') + ' and ' + Math.abs(k) + ' unit' + (Math.abs(k) > 1 ? 's' : '') + ' ' + (k > 0 ? 'up' : 'down') + ' to create the graph of ' + v('g') + '.</p><p>Which function represents ' + v('g') + '?</p>';
    }
    key = G.letter(ch.answer) + '. ' + ch.choices[ch.answer];
    return {
      se: 'A.7C', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key,
      hint: 'Inside the parentheses works the opposite way: ' + m(X + ' − ' + Math.abs(h)) + ' moves right, ' + m(X + ' + ' + Math.abs(h)) + ' moves left.',
      steps: [
        'Vertex form is ' + m('<i>a</i>(' + X + ' − <i>h</i>)<sup>2</sup> + <i>k</i>') + ', with vertex ' + m('(<i>h</i>, <i>k</i>)') + '.',
        m('<i>h</i> = ' + num(h)) + ': ' + Math.abs(h) + ' ' + (h > 0 ? 'right' : 'left') + '. Inside the parentheses that is ' + m(X + term(-h, '', false)) + '.',
        m('<i>k</i> = ' + num(k)) + ': ' + Math.abs(k) + ' ' + (k > 0 ? 'up' : 'down') + '.',
        'The vertex moves from (0, 0) to ' + pt(h, k) + '.'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + sq(X)) + ' and ' + m(Y + ' = ' + gx) + '.',
        'Tap each vertex: (0, 0) and ' + pt(h, k) + '. The graph moved ' + Math.abs(h) + ' ' + (h > 0 ? 'right' : 'left') + ' and ' + Math.abs(k) + ' ' + (k > 0 ? 'up' : 'down') + '.'
      ]
    };
  }

  /* ================================================================ */
  /*  5 · A.9C · write an exponential model (MC)                       */
  /* ================================================================ */
  function q05(R) {
    var grow = R.chance(0.55), rp = R.pick([2, 3, 4, 5, 6, 8]);
    var C = grow
      ? R.pick([{ s: 'A town has a population of', n: [12, 48], mult: 1000, after: 'population', fn: 'p', unit: 'years', what: 'grow' },
                { s: 'A savings account starts with', n: [8, 30], mult: 100, after: 'balance, in dollars,', fn: 'b', unit: 'years', what: 'earn' }])
      : R.pick([{ s: 'A lake has a fish population of', n: [6, 30], mult: 1000, after: 'fish population', fn: 'f', unit: 'years', what: 'shrink' },
                { s: 'A new laptop is worth', n: [6, 18], mult: 100, after: 'value, in dollars,', fn: 'v', unit: 'years', what: 'lose value' }]);
    var P = R.int(C.n[0], C.n[1]) * C.mult, Pt = P.toLocaleString('en-US');
    var bR = grow ? 1 + rp / 100 : 1 - rp / 100, bW = grow ? 1 - rp / 100 : 1 + rp / 100;
    var t = v('t'), fn = m(v(C.fn) + '(' + t + ')');
    function f(b) { return m(v(C.fn) + '(' + t + ') = ' + Pt + '(' + num(b) + ')<sup>' + t + '</sup>'); }
    var sent = grow ? (C.fn === 'b' ? C.s + ' $' + Pt + ' and earns ' + rp + '% interest each year, compounded yearly.' : C.s + ' ' + Pt + '. The population is expected to grow by ' + rp + '% each year.')
                    : (C.fn === 'v' ? C.s + ' $' + Pt + '. Its value drops by ' + rp + '% each year.' : C.s + ' ' + Pt + '. The population is expected to decrease by ' + rp + '% each year.');
    var ch = mc(R, f(bR), [f(bW), f(rp / 100), f(grow ? 1 + rp / 10 : 1 - rp / 10)], [f(rp)]);
    return {
      se: 'A.9C', cat: 5, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>' + sent + '</p><p>Which function best models the ' + C.after + ' ' + fn + ', after ' + t + ' years?</p>',
      key: G.letter(ch.answer) + '. ' + f(bR),
      hint: grow ? 'Growing by r% means multiplying by 1 + r each year.' : 'Losing r% means keeping 100% − r%, so multiply by 1 − r.',
      steps: [
        'An exponential model is ' + m(Y + ' = <i>a</i>·<i>b</i><sup>' + t + '</sup>') + '. The starting amount is ' + m('<i>a</i> = ' + Pt) + '.',
        (grow ? 'Growing by ' + rp + '% means keeping 100% and adding ' + rp + '%: ' : 'Losing ' + rp + '% means keeping ' + (100 - rp) + '%: ') + m('<i>b</i> = ' + num(bR)) + '.',
        m(num(bW)) + ' would be ' + (grow ? 'a ' + rp + '% decrease' : 'a ' + rp + '% increase') + ', and ' + m(num(rp / 100)) + ' keeps only ' + rp + '% each year.'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + P + '(' + num(bR) + ')<sup>' + X + '</sup>') + '. Use the wrench to make the window large enough.',
        'Tap the curve at ' + m(X + ' = 1') + ': ' + num(P * bR) + '. That is ' + Pt + (grow ? ' plus ' : ' minus ') + num(P * rp / 100) + ', and ' + num(P * rp / 100) + ' is ' + rp + '% of ' + Pt + '.'
      ]
    };
  }

  /* ================================================================ */
  /*  6 · A.11B · laws of exponents (drag and drop, 2 pts)              */
  /* ================================================================ */
  function q06(R) {
    var product = R.chance(0.55), a, b, p, q, r, s, co, ex, ey;
    for (;;) {
      if (product) { a = R.int(2, 6); b = R.int(2, 6); co = a * b; }
      else { b = R.int(2, 5); co = R.int(2, 6); a = b * co; }
      p = R.int(-4, 8); r = R.int(-4, 8); q = R.int(-4, 8); s = R.int(-4, 8);
      ex = product ? p + r : p - r; ey = product ? q + s : q - s;
      if (ex < 1 || ey < 1 || ex > 9 || ey > 9 || ex === ey || co === ex || co === ey) continue;
      if (p === 0 || q === 0 || r === 0 || s === 0) continue;
      if (!(p < 0 || q < 0 || r < 0 || s < 0)) continue;     // always one negative exponent
      break;
    }
    function mono(c, e1, e2) { return num(c) + X + '<sup>' + num(e1) + '</sup>' + Y + '<sup>' + num(e2) + '</sup>'; }
    var expr = product ? '(' + mono(a, p, q) + ')(' + mono(b, r, s) + ')' : F(mono(a, p, q), mono(b, r, s));
    var wrong = product ? [a + b, p * r, q * s, p - r, q - s] : [a - b, a * b, p + r, q + s, Math.round(p / (r || 1))];
    var tiles = [String(co), String(ex), String(ey)].map(num);
    wrong.forEach(function (w) { var t = num(w); if (tiles.indexOf(t) === -1 && tiles.length < 7) tiles.push(t); });
    var fill = 1; while (tiles.length < 7) { var t2 = num(ex + ey + fill++); if (tiles.indexOf(t2) === -1) tiles.push(t2); }
    tiles = R.shuffle(tiles);
    var rule = product ? 'add' : 'subtract';
    return {
      se: 'A.11B', cat: 1, type: 'dnd', pts: 2,
      stem: '<p>Which expression is equivalent to ' + m(expr) + '?' + (product ? '' : ' Assume ' + X + ' and ' + Y + ' are not zero.') + '</p>',
      direct: 'Drag the correct number into each box. Not all numbers will be used.',
      template: '<span class="m">{{0}} <i>x</i>{{1:sup}} <i>y</i>{{2:sup}}</span>',
      tiles: tiles, answer: [num(co), num(ex), num(ey)],
      key: m(mono(co, ex, ey)),
      hint: product ? 'Multiply the numbers. When you multiply powers with the same base, add the exponents.' : 'Divide the numbers. When you divide powers with the same base, subtract the exponents (top minus bottom).',
      steps: [
        (product ? 'Multiply the coefficients: ' + m(a + ' · ' + b + ' = ' + co) : 'Divide the coefficients: ' + m(a + ' ÷ ' + b + ' = ' + co)) + '.',
        (product ? 'Product' : 'Quotient') + ' of powers for ' + X + ': ' + rule + ' the exponents, ' + m(num(p) + (product ? ' + ' : ' − ') + '(' + num(r) + ') = ' + num(ex)) + '.',
        'For ' + Y + ': ' + m(num(q) + (product ? ' + ' : ' − ') + '(' + num(s) + ') = ' + num(ey)) + '.',
        'The expression is ' + m(mono(co, ex, ey)) + '.'
      ],
      desmos: [
        'Check with numbers. Pick ' + m(X + ' = 2') + ' and ' + m(Y + ' = 3') + '.',
        'Type the original with 2 for ' + X + ' and 3 for ' + Y + ', then type ' + m(num(co) + '·2<sup>' + ex + '</sup>·3<sup>' + ey + '</sup>') + '. Both give ' + num(co * Math.pow(2, ex) * Math.pow(3, ey)) + ', so they match.'
      ]
    };
  }

  /* ================================================================ */
  /*  7 · A.3D · graph a linear inequality (STAAR graphing module)      */
  /* ================================================================ */
  function q07(R) {
    var S, b, op;
    for (;;) {
      S = R.pick([[1, 2], [-1, 2], [2, 3], [-2, 3], [1, 1], [-1, 1], [2, 1], [-2, 1], [1, 3], [-1, 3], [3, 2], [-3, 2]]);
      b = R.int(-3, 4); op = R.pick(['<', '<=', '>', '>=']);
      if (Math.abs(b + S[0]) <= 5 && Math.abs(b - S[0]) <= 5 && S[1] <= 5) break;
    }
    var p = S[0], q = S[1];
    /* q·y op p·x + q·b   ->   (−p)x + q·y op q·b ; make the x-term positive */
    var A = -p, B = q, Cc = q * b, shown = op;
    if (A < 0) { A = -A; B = -B; Cc = -Cc; shown = flip(op); }
    var std = term(A, X, true) + term(B, Y, false) + ' ' + opTxt(shown) + ' ' + num(Cc);
    var dashed = op === '<' || op === '>', above = op[0] === '>';
    var p2 = [q, b + p];
    return {
      se: 'A.3D', cat: 2, type: 'graph', pts: 1,
      stem: '<p>Graph the solution set of the inequality ' + m(std) + '.</p>',
      graph: { x: [-6, 6], y: [-6, 6], alt: 'Coordinate plane from negative 6 to 6 on both axes' },
      answer: { m: p / q, b: b, op: op },
      key: 'A ' + (dashed ? 'dashed' : 'solid') + ' line through points such as ' + pt(0, b) + ' and ' + pt(p2[0], p2[1]) + ', with the region ' + (above ? 'above' : 'below') + ' the line shaded.',
      hint: 'Get ' + Y + ' by itself. &lt; or &gt; means a dashed line; ≤ or ≥ means solid.',
      steps: [
        'Solve for ' + Y + ': ' + m(Y + ' ' + opTxt(op) + ' ' + linear(p, q, b)) + (B < 0 ? ' (dividing by a negative flips the sign)' : '') + '.',
        'Boundary line: ' + Y + '-intercept ' + num(b) + ', slope ' + m(frac(p, q)) + '. Two grid points: ' + pt(0, b) + ' and ' + pt(p2[0], p2[1]) + '.',
        'The symbol is ' + opTxt(op) + ', so the line is ' + (dashed ? 'dashed' : 'solid') + '.',
        m(Y + ' ' + opTxt(op)) + ' means shade ' + (above ? 'above' : 'below') + ' the line. Check a point you shaded in the original inequality.'
      ],
      desmos: [
        'Type ' + m(std) + ' exactly as written. Desmos draws the line and shades the solutions.',
        'Tap the line to find grid points such as ' + pt(0, b) + ' and ' + pt(p2[0], p2[1]) + '. On the test: Graph 1, click those points, set Line Type to ' + (dashed ? 'dashed' : 'solid') + ', then Solution Set and click the side Desmos shaded.'
      ]
    };
  }

  /* ================================================================ */
  /*  8 · A.2I · write a system from a situation (MC)                   */
  /* ================================================================ */
  function q08(R) {
    var C = R.pick([
      { intro: function (N, T) { return 'Jada has only $' + C.p[0] + ' bills and $' + C.p[1] + ' bills in her wallet. She has ' + N + ' bills worth a total of $' + T + '.'; }, a: 'f', b: 't', an: '$' , names: ['the number of $5 bills', 'the number of $10 bills'], p: [5, 10] },
      { intro: function (N, T) { return 'A museum sold ' + N + ' tickets in one day for a total of $' + T + '. Adult tickets cost $' + C.p[0] + ' and child tickets cost $' + C.p[1] + '.'; }, a: 'a', b: 'c', names: ['the number of adult tickets', 'the number of child tickets'], p: [R.pick([12, 14, 15, 16]), R.pick([6, 7, 8, 9])] },
      { intro: function (N, T) { return 'A quiz has ' + N + ' questions worth a total of ' + T + ' points. Multiple-choice questions are worth ' + C.p[0] + ' points each and short-answer questions are worth ' + C.p[1] + ' points each.'; }, a: 'm', b: 's', names: ['the number of multiple-choice questions', 'the number of short-answer questions'], p: [R.pick([2, 3]), R.pick([5, 6])] }
    ]);
    if (C.names[0].indexOf('$5') !== -1) C.p = [5, 10];
    var u = R.int(6, 18), w = R.int(4, 15), N = u + w, T = C.p[0] * u + C.p[1] * w;
    var A = v(C.a), Bv = v(C.b);
    function S2(e1, e2) { return sys(e1, e2); }
    var right = S2(A + ' + ' + Bv + ' = ' + N, C.p[0] + A + ' + ' + C.p[1] + Bv + ' = ' + T);
    var ch = mc(R, right, [
      S2(A + ' + ' + Bv + ' = ' + T, C.p[0] + A + ' + ' + C.p[1] + Bv + ' = ' + N),
      S2(A + ' + ' + Bv + ' = ' + N, C.p[1] + A + ' + ' + C.p[0] + Bv + ' = ' + T),
      S2(C.p[0] + A + ' + ' + Bv + ' = ' + N, A + ' + ' + C.p[1] + Bv + ' = ' + T)
    ]);
    return {
      se: 'A.2I', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>' + C.intro(N, T) + '</p><p>Which system of equations can be used to find ' + A + ', ' + C.names[0] + ', and ' + Bv + ', ' + C.names[1] + '?</p>',
      key: G.letter(ch.answer) + '. ' + m(A + ' + ' + Bv + ' = ' + N) + ' and ' + m(C.p[0] + A + ' + ' + C.p[1] + Bv + ' = ' + T),
      hint: 'One equation counts the items. The other adds up their values.',
      steps: [
        'Count the items: ' + m(A + ' + ' + Bv + ' = ' + N) + '.',
        'Each of the first kind is worth ' + C.p[0] + ', so together they are worth ' + m(C.p[0] + A) + '. The second kind: ' + m(C.p[1] + Bv) + '.',
        'Total value: ' + m(C.p[0] + A + ' + ' + C.p[1] + Bv + ' = ' + T) + '.'
      ],
      desmos: [
        'Use ' + X + ' for ' + A + ' and ' + Y + ' for ' + Bv + '. Type ' + m(X + ' + ' + Y + ' = ' + N) + ' and ' + m(C.p[0] + X + ' + ' + C.p[1] + Y + ' = ' + T) + '.',
        'Tap the intersection: ' + pt(u, w) + '. Check: ' + u + ' + ' + w + ' = ' + N + ' and ' + (C.p[0] * u) + ' + ' + (C.p[1] * w) + ' = ' + T + ', so the system fits the story.'
      ]
    };
  }

  /* ================================================================ */
  /*  9 · A.6A · domain and range of a graphed quadratic (inline, 2)    */
  /* ================================================================ */
  function q09(R) {
    var up = R.chance(0.5), h = R.int(-3, 3), k = up ? R.int(-5, 1) : R.int(-1, 5), a = up ? 1 : -1;
    if (R.chance(0.3)) a *= 2;
    var rangeR = 'y ' + (up ? '≥ ' : '≤ ') + num(k), rangeOpp = 'y ' + (up ? '≤ ' : '≥ ') + num(k);
    var rangeX = 'y ' + (up ? '≥ ' : '≤ ') + num(h);
    if (h === k) rangeX = 'y ' + (up ? '≥ ' : '≤ ') + num(k + (up ? 2 : -2));
    var dOpts = R.shuffle(['all real numbers', 'x ≥ ' + num(h), 'x ≤ ' + num(h), num(h - 3) + ' ≤ x ≤ ' + num(h + 3)]);
    var rOpts = R.shuffle([rangeR, rangeOpp, 'all real numbers', rangeX]);
    var fx = function (x) { return a * (x - h) * (x - h) + k; };
    return {
      se: 'A.6A', cat: 4, type: 'inline', pts: 2,
      stim: { graph: { x: [-6, 6], y: [-6, 6], fns: [{ f: fx }], alt: 'Parabola opening ' + (up ? 'up' : 'down') + ' with vertex at ' + h + ', ' + k },
              below: 'The graph of ' + v('h') + ' continues without end in the directions shown.' },
      stem: '<p>The graph of quadratic function ' + v('h') + ' is shown.</p><p>The domain of ' + v('h') + ' is {{0}}, and the range of ' + v('h') + ' is {{1}}.</p>',
      menus: [dOpts, rOpts],
      answer: [dOpts.indexOf('all real numbers'), rOpts.indexOf(rangeR)],
      key: 'Domain: all real numbers. Range: ' + m(rangeR.replace('y', Y)) + '.',
      hint: 'Domain is about ' + X + '-values (left and right). Range is about ' + Y + '-values (up and down). Find the ' + (up ? 'lowest' : 'highest') + ' point.',
      steps: [
        'Domain: a parabola keeps going left and right forever, so every ' + X + '-value is used. The domain is all real numbers.',
        'Range: the parabola opens ' + (up ? 'up' : 'down') + ', so the vertex ' + pt(h, k) + ' is the ' + (up ? 'lowest' : 'highest') + ' point.',
        'Every ' + Y + '-value from ' + num(k) + (up ? ' up' : ' down') + ' is on the graph, so the range is ' + m(rangeR.replace('y', Y)) + '.'
      ],
      desmos: [
        'Domain & Range tutor tool (in the review): drag the ' + Y + '-axis band so one end sits at ' + num(k) + ' (closed) and tap the other end until it shows an arrow.',
        'In Desmos, type ' + m(Y + ' = ' + (a === 1 ? '' : a === -1 ? MINUS : num(a)) + '(' + X + term(-h, '', false) + ')<sup>2</sup>' + term(k, '', false)) + ' and tap the vertex: ' + pt(h, k) + ' is the ' + (up ? 'minimum' : 'maximum') + '.',
        'Type ' + m(rangeR.replace('y', Y)) + '. The shading covers the whole parabola, which confirms the range.'
      ]
    };
  }

  /* ================================================================ */
  /* 10 · A.10E · factor a trinomial (MC)                              */
  /* ================================================================ */
  function q10(R) {
    var p, q, r;
    do { p = R.pick([2, 3, 5]); q = R.nz(-7, 7); r = R.nz(-7, 7); } while (G.gcd(p, q) !== 1 || p * r + q === 0 || Math.abs(q) === Math.abs(r) || Math.abs(p * r + q) === 1);
    var A = p, B = p * r + q, Cc = q * r;
    var ask = R.chance(0.5) ? 'p' : 'r';
    var right = ask === 'p' ? m(term(p, X, true) + term(q, '', false)) : m(X + term(r, '', false));
    var ch = mc(R, right, [
      ask === 'p' ? m(term(p, X, true) + term(-q, '', false)) : m(X + term(-r, '', false)),
      ask === 'p' ? m(X + term(-r, '', false)) : m(term(p, X, true) + term(-q, '', false)),
      m(term(p, X, true) + term(r, '', false)),
      m(X + term(q, '', false))
    ]);
    var p2 = ask === 'p' ? m(X + term(r, '', false)) : m(term(p, X, true) + term(q, '', false));
    return {
      se: 'A.10E', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which expression is a factor of ' + m(poly(A, B, Cc)) + '?</p>',
      key: G.letter(ch.answer) + '. ' + right,
      hint: 'Find two numbers that multiply to ' + m(A + '(' + num(Cc) + ') = ' + num(A * Cc)) + ' and add to ' + num(B) + '.',
      steps: [
        m('<i>a</i>·<i>c</i> = ' + A + '(' + num(Cc) + ') = ' + num(A * Cc)) + '. The numbers ' + num(p * r) + ' and ' + num(q) + ' multiply to ' + num(A * Cc) + ' and add to ' + num(B) + '.',
        'Split the middle term: ' + m(term(A, X + '<sup>2</sup>', true) + term(p * r, X, false) + term(q, X, false) + term(Cc, '', false)) + '.',
        'Group and factor: ' + m(binom(p, q) + binom(1, r)) + '. So ' + right + ' is a factor (and so is ' + p2 + ').'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + poly(A, B, Cc)) + ' and tap the ' + X + '-intercepts: ' + pt(-r, 0) + ' and ' + pt(-q / p, 0) + '.',
        'A zero at ' + m(X + ' = ' + num(-q / p)) + ' means ' + m(term(p, X, true) + term(q, '', false) + ' = 0') + ', and a zero at ' + m(X + ' = ' + num(-r)) + ' means ' + m(X + term(r, '', false) + ' = 0') + '. Those are the factors.'
      ]
    };
  }

  /* ================================================================ */
  /* 11 · A.3C · zero or y-intercept of a graphed line (hot spot)      */
  /* ================================================================ */
  function q11(R) {
    var S, x0, b, m1;
    for (;;) {
      S = R.pick([[2, 3], [-2, 3], [1, 2], [-1, 2], [1, 1], [-1, 1], [3, 2], [-3, 2], [2, 1], [-2, 1], [3, 4], [-3, 4]]);
      x0 = S[1] * R.nz(-3, 3); m1 = S[0] / S[1]; b = -m1 * x0;
      if (Math.abs(b) <= 8 && Math.abs(x0) <= 8 && b !== 0) break;
    }
    var askZero = R.chance(0.6);
    var pts = [];
    for (var k = -12; k <= 12; k++) { var xx = k * S[1]; var yy = m1 * xx + b; if (Math.abs(xx) <= 9 && Math.abs(yy) <= 9) pts.push([xx, yy]); }
    var key1 = [x0, 0], key2 = [0, b];
    var others = R.shuffle(pts.filter(function (p) { return !(p[0] === x0 && p[1] === 0) && !(p[0] === 0 && p[1] === b); })).slice(0, 2);
    var chosen = [key1, key2].concat(others).sort(function (p, q) { return p[0] - q[0]; });
    var hots = chosen.map(function (p, i) { return { id: 'ABCD'[i], x: p[0], y: p[1] }; });
    var target = askZero ? key1 : key2, ans = hots.filter(function (h) { return h.x === target[0] && h.y === target[1]; })[0].id;
    return {
      se: 'A.3C', cat: 2, type: 'hot', pts: 1,
      stem: '<p>The graph of linear function ' + v('f') + ' is shown.</p><p>Select the point on the graph that represents ' + (askZero ? 'the zero of ' + v('f') : 'the ' + Y + '-intercept of ' + v('f')) + '.</p>',
      graph: { x: [-10, 10], y: [-10, 10], fns: [{ f: function (x) { return m1 * x + b; } }], alt: 'A line with four selectable points' },
      hots: hots, answer: ans,
      key: 'The point ' + pt(target[0], target[1]) + (askZero ? ', where the line crosses the ' + X + '-axis.' : ', where the line crosses the ' + Y + '-axis.'),
      hint: askZero ? 'A zero is the ' + X + '-value that makes ' + m(v('f') + '(' + X + ') = 0') + ': where the graph meets the ' + X + '-axis.' : 'The ' + Y + '-intercept is where the graph meets the ' + Y + '-axis, where ' + m(X + ' = 0') + '.',
      steps: askZero ? [
        'The zero of a function is where ' + m(v('f') + '(' + X + ') = 0') + ', so ' + Y + ' is 0.',
        'Points with ' + m(Y + ' = 0') + ' are on the ' + X + '-axis. The line crosses the ' + X + '-axis at ' + pt(x0, 0) + '.',
        pt(0, b) + ' is the ' + Y + '-intercept, a common wrong choice.'
      ] : [
        'The ' + Y + '-intercept is the point where ' + m(X + ' = 0') + '.',
        'The line crosses the ' + Y + '-axis at ' + pt(0, b) + '.',
        pt(x0, 0) + ' is the zero (the ' + X + '-intercept), a common wrong choice.'
      ],
      desmos: [
        'Read two points from the graph, then type the line in slope-intercept form: ' + m(Y + ' = ' + linear(S[0], S[1], b)) + '.',
        'Tap where the line crosses the ' + (askZero ? X : Y) + '-axis: ' + pt(target[0], target[1]) + '.'
      ]
    };
  }

  /* ================================================================ */
  /* 12 · A.5C · solve a system in context (MC)                        */
  /* ================================================================ */
  function q12(R) {
    var C = R.pick([
      { what: 'tickets to a play', one: 'ticket', many: 'tickets', a: 'adult', b: 'student', p: [[10, 14], [5, 8]] },
      { what: 'plants for a fundraiser', one: 'plant', many: 'plants', a: 'large', b: 'small', p: [[12, 18], [4, 7]] },
      { what: 'shirts for a club', one: 'shirt', many: 'shirts', a: 'long-sleeve', b: 'short-sleeve', p: [[15, 20], [8, 12]] }
    ]);
    var pa = R.int(C.p[0][0], C.p[0][1]), pb = R.int(C.p[1][0], C.p[1][1]);
    var a = R.int(30, 140), b = R.int(30, 140); while (a === b) b = R.int(30, 140);
    var N = a + b, T = pa * a + pb * b, askA = R.chance(0.6), ans = askA ? a : b, other = askA ? b : a;
    var wrong = [other, Math.round(T / (askA ? pa : pb)), Math.round(N / 2), ans + 10, ans - 10];
    var ch = mc(R, num(ans), wrong.filter(function (w) { return w > 0 && w !== ans; }).map(num));
    return {
      se: 'A.5C', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>A school sold ' + N + ' ' + C.what + '. Each ' + C.a + ' ' + C.one + ' cost ' + money(pa) + ' and each ' + C.b + ' ' + C.one + ' cost ' + money(pb) + '. The school collected ' + money(T) + ' in all.</p><p>How many ' + (askA ? C.a : C.b) + ' ' + C.many + ' were sold?</p>',
      key: G.letter(ch.answer) + '. ' + num(ans),
      hint: 'Write one equation for how many were sold and one for the money.',
      steps: [
        'Let ' + v('a') + ' = ' + C.a + ' and ' + v('s') + ' = ' + C.b + ': ' + m(v('a') + ' + ' + v('s') + ' = ' + N) + ' and ' + m(pa + v('a') + ' + ' + pb + v('s') + ' = ' + T) + '.',
        'From the first equation, ' + m(v('s') + ' = ' + N + ' − ' + v('a')) + '. Substitute: ' + m(pa + v('a') + ' + ' + pb + '(' + N + ' − ' + v('a') + ') = ' + T) + '.',
        m((pa - pb) + v('a') + ' + ' + (pb * N) + ' = ' + T) + ', so ' + m((pa - pb) + v('a') + ' = ' + (T - pb * N)) + ' and ' + m(v('a') + ' = ' + a) + '. Then ' + m(v('s') + ' = ' + b) + '.',
        'Check: ' + (pa * a) + ' + ' + (pb * b) + ' = ' + T + '. The question asks for ' + (askA ? C.a : C.b) + ', so the answer is ' + ans + '. (' + other + ' is the other kind, a trap answer.)'
      ],
      desmos: [
        'Type ' + m(X + ' + ' + Y + ' = ' + N) + ' and ' + m(pa + X + ' + ' + pb + Y + ' = ' + T) + ' (' + X + ' = ' + C.a + ', ' + Y + ' = ' + C.b + '). Use the wrench to set both axes to about 0–' + (Math.ceil(N / 50) * 50) + '.',
        'Tap the intersection: ' + pt(a, b) + '. The ' + (askA ? X : Y) + '-value, ' + ans + ', answers the question.'
      ]
    };
  }

  /* ================================================================ */
  /* 13 · A.8A · solve a quadratic equation (MC)                       */
  /* ================================================================ */
  function q13(R) {
    var p, q, r;
    do { p = R.pick([1, 2, 2, 3]); q = R.nz(-7, 7); r = R.nz(-7, 7); } while (G.gcd(p, q) !== 1 || (p === 1 && Math.abs(q) === Math.abs(r)) || p * r + q === 0 || (p > 1 && q % p === 0));
    var A = p, B = p * r + q, Cc = q * r;
    /* solutions always listed smallest first, so a reordered pair can't sneak in as a 'different' choice */
    function pair(s1, s2) {
      var v1 = val(s1), v2 = val(s2); if (Math.abs(v1 - v2) < 1e-9) return null; if (v1 > v2) { var t0 = s1; s1 = s2; s2 = t0; }
      return m(X + ' = ' + s1 + ' and ' + X + ' = ' + s2);
    }
    function val(h) { var t2 = G.plain(h).replace(MINUS, '-'), fr = /^(-?)\((\d+)\)\/\((\d+)\)$/.exec(t2); return fr ? (fr[1] ? -1 : 1) * fr[2] / fr[3] : parseFloat(t2); }
    var sA = frac(-q, p), sB = num(-r);
    var right = pair(sA, sB);
    var ch = mc(R, right, [pair(frac(q, p), num(r)), pair(num(-q), num(-r)), pair(frac(-r, p), num(-q))], [pair(num(B), num(Cc)), pair(frac(q, p), num(-r)), pair(frac(-q, p), num(r)), pair(num(q), num(r)), pair(num(-B), num(-Cc))]);
    var disc = B * B - 4 * A * Cc, sd = Math.round(Math.sqrt(disc));
    return {
      se: 'A.8A', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>What are the solutions to ' + m(poly(A, B, Cc) + ' = 0') + '?</p>',
      key: G.letter(ch.answer) + '. ' + right,
      hint: 'Factor, or use the quadratic formula on the reference sheet.',
      steps: [
        'Factor: ' + m(poly(A, B, Cc) + ' = ' + binom(p, q) + binom(1, r)) + '.',
        'Set each factor to 0: ' + m(term(p, X, true) + term(q, '', false) + ' = 0') + ' gives ' + m(X + ' = ' + sA) + '; ' + m(X + term(r, '', false) + ' = 0') + ' gives ' + m(X + ' = ' + sB) + '.',
        'Or with the quadratic formula: ' + m(X + ' = ' + F(num(-B) + ' ± ' + RAD(String(disc)), String(2 * A)) + ' = ' + F(num(-B) + ' ± ' + sd, String(2 * A))) + '.'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + poly(A, B, Cc)) + '.',
        'Tap the ' + X + '-intercepts: ' + pt(-q / p, 0) + ' and ' + pt(-r, 0) + '.' + (p > 1 ? ' ' + num(-q / p) + ' is the same as ' + m(sA) + '.' : '')
      ]
    };
  }

  /* ================================================================ */
  /* 14 · A.9D · key features of a graphed exponential (MC)            */
  /* ================================================================ */
  function q14(R) {
    var a = R.pick([1, 2, 3, 4]), grow = R.chance(0.5), b = grow ? 2 : 0.5;
    var ymax = grow ? a * 8 : a * 8, yTop = Math.ceil((ymax + 1) / 2) * 2;
    var stim = { graph: { x: grow ? [-4, 4] : [-4, 4], y: [-2, yTop], ys: yTop > 16 ? 2 : 1, fns: [{ f: function (x) { return a * Math.pow(b, x); } }],
      pts: [{ x: 0, y: a }, { x: 1, y: a * b }, { x: -1, y: a / b }], alt: (grow ? 'Increasing' : 'Decreasing') + ' exponential curve through (0, ' + a + ')' } };
    var right = 'The ' + Y + '-intercept is ' + num(a) + ', and ' + v('f') + ' ' + (grow ? 'increases' : 'decreases') + ' as ' + X + ' increases.';
    var ch = mc(R, right, [
      'The ' + Y + '-intercept is ' + num(a) + ', and ' + v('f') + ' ' + (grow ? 'decreases' : 'increases') + ' as ' + X + ' increases.',
      'The ' + Y + '-intercept is ' + num(a * b) + ', and ' + v('f') + ' ' + (grow ? 'increases' : 'decreases') + ' as ' + X + ' increases.',
      'The graph of ' + v('f') + ' crosses the ' + X + '-axis at ' + m(X + ' = ' + num(a)) + '.'
    ]);
    return {
      se: 'A.9D', cat: 5, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stim: stim,
      stem: '<p>The graph of exponential function ' + v('f') + ' is shown.</p><p>Which statement about ' + v('f') + ' is true?</p>',
      key: G.letter(ch.answer) + '. ' + right,
      hint: 'Find where the graph crosses the ' + Y + '-axis, then read the graph from left to right.',
      steps: [
        'The ' + Y + '-intercept is where ' + m(X + ' = 0') + ': the point ' + pt(0, a) + '.',
        'Moving right, the ' + Y + '-values go ' + num(a / b) + ', ' + num(a) + ', ' + num(a * b) + ', … They get ' + (grow ? 'larger, so ' + v('f') + ' increases.' : 'smaller, so ' + v('f') + ' decreases.'),
        'The curve gets close to the ' + X + '-axis but never touches it, so it has no ' + X + '-intercept.'
      ],
      desmos: [
        'The points ' + pt(0, a) + ' and ' + pt(1, a * b) + ' show it starts at ' + num(a) + ' and ' + (grow ? 'doubles' : 'halves') + ' each step. Type ' + m(Y + ' = ' + (a === 1 ? '' : num(a)) + '(' + num(b) + ')<sup>' + X + '</sup>') + '.',
        'Tap the ' + Y + '-axis crossing: ' + pt(0, a) + '. Trace to the right: the ' + Y + '-values ' + (grow ? 'grow quickly.' : 'shrink toward 0.')
      ]
    };
  }

  /* ================================================================ */
  /* 15 · A.2A · domain in context (MC)                                */
  /* ================================================================ */
  function q15(R) {
    var C = R.pick([
      { fn: 'w', start: 'A water tank holds', unit: 'gallons', rateTxt: 'drains at a constant rate of', per: 'gallons per minute', until: 'until it is empty', tv: 't', tunit: 'minutes', left: 'the number of gallons left' },
      { fn: 'h', start: 'A candle is', unit: 'centimeters tall', rateTxt: 'burns down at a constant rate of', per: 'centimeters per hour', until: 'until it is gone', tv: 't', tunit: 'hours', left: 'the height of the candle, in centimeters,' },
      { fn: 'g', start: 'A car’s gas tank holds', unit: 'gallons', rateTxt: 'uses gas at a constant rate of', per: 'gallons per hour of driving', until: 'until the tank is empty', tv: 't', tunit: 'hours', left: 'the gallons of gas left' }
    ]);
    var r = R.pick([2, 3, 4, 5, 6]), Tm = R.int(4, 15), Q = r * Tm, t = v(C.tv), fn = v(C.fn);
    var right = m('0 ≤ ' + t + ' ≤ ' + Tm);
    var ch = mc(R, right, [m('0 ≤ ' + fn + ' ≤ ' + Q), m(t + ' ≥ 0'), m('0 ≤ ' + t + ' ≤ ' + Q)], [m('0 ≤ ' + t + ' ≤ ' + r)]);
    return {
      se: 'A.2A', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>' + C.start + ' ' + Q + ' ' + C.unit + '. It ' + C.rateTxt + ' ' + r + ' ' + C.per + ' ' + C.until + '. The function ' + m(fn + '(' + t + ') = ' + Q + ' − ' + r + t) + ' gives ' + C.left + ' after ' + t + ' ' + C.tunit + '.</p><p>What is the domain of ' + fn + ' in this situation?</p>',
      key: G.letter(ch.answer) + '. ' + right,
      hint: 'Domain uses ' + t + ', the ' + C.tunit + '. When does it run out?',
      steps: [
        'The domain is the set of ' + t + '-values (' + C.tunit + ') that make sense.',
        'Time starts at ' + m(t + ' = 0') + '. It runs out when ' + m(Q + ' − ' + r + t + ' = 0') + ', so ' + m(t + ' = ' + Tm) + '.',
        'The domain is ' + right + '. (' + m('0 ≤ ' + fn + ' ≤ ' + Q) + ' is the range.)'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + Q + ' − ' + r + X) + ' and tap the ' + X + '-intercept: ' + pt(Tm, 0) + '. It runs out at ' + Tm + ' ' + C.tunit + '.',
        'To see only the real situation, type ' + m(Y + ' = ' + Q + ' − ' + r + X + ' {0 ≤ ' + X + ' ≤ ' + Tm + '}') + '.'
      ]
    };
  }

  /* ================================================================ */
  /* 16 · A.4C · predict from a trend line (MC)                        */
  /* ================================================================ */
  function q16(R) {
    var C = R.pick([
      { xl: 'Hours Studied', yl: 'Test Score', x: 'the number of hours some students studied', y: 'their test scores', ask: 'test score for a student who studies', unit: 'hours', mm: [2.4, 4.8], bb: [40, 52] },
      { xl: 'Temperature (°F)', yl: 'Drinks Sold', x: 'the high temperature, in degrees Fahrenheit, on some days', y: 'the number of cold drinks a stand sold', ask: 'number of drinks sold on a day when the high is', unit: '°F', mm: [2.5, 4.5], bb: [-150, -90], scale: 5, x0: 55 }
    ]);
    var mm = Math.round((C.mm[0] + R.next() * (C.mm[1] - C.mm[0])) * 10) / 10, bb = R.int(C.bb[0], C.bb[1]);
    var sc = C.scale || 1, xs0 = C.x0 || 0;
    var xp = C.scale ? xs0 + R.int(9, 12) * sc : R.int(9, 12);
    var pred = Math.round((mm * xp + bb) * 100) / 100;
    var data = [];
    for (var i = 1; i <= 8; i++) { var xx = xs0 + i * sc; data.push({ x: xx, y: Math.round(mm * xx + bb + R.int(-3, 3)) }); }
    var ys = data.map(function (d) { return d.y; }), ylo = Math.floor((Math.min.apply(null, ys) - 6) / 10) * 10, yhi = Math.ceil((Math.max.apply(null, ys) + 6) / 10) * 10;
    var ystep = yhi - ylo > 120 ? 20 : 10; ylo = Math.floor(ylo / ystep) * ystep; yhi = Math.ceil(yhi / ystep) * ystep;
    var ch = mc(R, num(pred), [num(Math.round(mm * xp * 100) / 100), num(Math.round((mm + bb + xp) * 100) / 100), num(Math.round(mm * (xp + bb) * 100) / 100)], [num(Math.round((pred + 10) * 100) / 100)]);
    var line = linear(mm * 10, 10, bb);
    return {
      se: 'A.4C', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: { graph: { x: [xs0, xs0 + 10 * sc], y: [ylo, yhi], xs: sc, ys: ystep, xl: C.xl, yl: C.yl, pts: data, fns: [{ f: function (x) { return mm * x + bb; }, dash: true }], alt: 'Scatterplot with a dashed trend line' },
              below: 'The trend line is ' + m(Y + ' = ' + num(mm) + X + term(bb, '', false)) + '.' },
      stem: '<p>The scatterplot shows ' + C.x + ', ' + X + ', and ' + C.y + ', ' + Y + '. A trend line for the data is shown.</p><p>Based on the trend line, what is the predicted ' + C.ask + ' ' + xp + ' ' + C.unit + '?</p>',
      key: G.letter(ch.answer) + '. ' + num(pred),
      hint: 'Put ' + xp + ' in for ' + X + ' in the trend line.',
      steps: [
        'Substitute ' + m(X + ' = ' + xp) + ': ' + m(Y + ' = ' + num(mm) + '(' + xp + ')' + term(bb, '', false)) + '.',
        m(num(mm) + '(' + xp + ') = ' + num(Math.round(mm * xp * 100) / 100)) + ', and ' + m(num(Math.round(mm * xp * 100) / 100) + term(bb, '', false) + ' = ' + num(pred)) + '.'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + num(mm) + X + term(bb, '', false)) + ' and tap the line at ' + m(X + ' = ' + xp) + ', or type ' + m(num(mm) + '·' + xp + term(bb, '', false)) + ' on a new line. Both give ' + num(pred) + '.'
      ]
    };
  }

  /* ================================================================ */
  /* 17 · A.11A · simplify a radical with a variable (MC)              */
  /* ================================================================ */
  function q17(R) {
    var s = R.int(2, 6), t = R.pick([2, 3, 5, 6, 7]), n = R.int(1, 4), k = s * s * t;
    function ans(c, e, rt) { return m(num(c) + X + (e === 1 ? '' : '<sup>' + e + '</sup>') + RAD(String(rt))); }
    var right = ans(s, n, t);
    var ch = mc(R, right, [ans(s * s, n, t), ans(t, n, s), ans(s, 2 * n, t)], [ans(s, n + 1, t), ans(s + 1, n, t), ans(s, n, s * t)]);
    return {
      se: 'A.11A', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which expression is equivalent to ' + m(RAD(k + X + '<sup>' + 2 * n + '</sup>')) + '? Assume ' + m(X + ' ≥ 0') + '.</p>',
      key: G.letter(ch.answer) + '. ' + right,
      hint: 'Find the largest perfect square that divides ' + k + '.',
      steps: [
        m(k + ' = ' + (s * s) + ' · ' + t) + ', and ' + m(RAD(String(s * s)) + ' = ' + s) + '.',
        m(RAD(X + '<sup>' + 2 * n + '</sup>') + ' = ' + X + (n === 1 ? '' : '<sup>' + n + '</sup>')) + ' because ' + m('(' + X + (n === 1 ? '' : '<sup>' + n + '</sup>') + ')<sup>2</sup> = ' + X + '<sup>' + 2 * n + '</sup>') + ': take half the exponent.',
        'So ' + m(RAD(k + X + '<sup>' + 2 * n + '</sup>')) + ' = ' + right + '.'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + RAD(k + X + '<sup>' + 2 * n + '</sup>')) + ' and ' + m(Y + ' = ' + s + X + (n === 1 ? '' : '<sup>' + n + '</sup>') + RAD(String(t))) + '.',
        'For ' + m(X + ' ≥ 0') + ' the two graphs are the same curve. Try a wrong choice: it makes a different curve.'
      ]
    };
  }

  /* ================================================================ */
  /* 18 · A.7A · key features, true/false table (match grid, 2 pts)    */
  /* ================================================================ */
  function q18(R) {
    var r1, r2;
    do { r1 = R.int(-7, 6); r2 = R.int(-6, 8); } while (r1 >= r2 || (r1 + r2) % 2 !== 0 || r1 + r2 === 0 || r1 * r2 === 0 || r1 === -r2);
    var B = -(r1 + r2), Cc = r1 * r2, h = (r1 + r2) / 2, k = h * h + B * h + Cc;
    var fx = m(v('f') + '(' + X + ') = ' + poly(1, B, Cc));
    var truth = R.shuffle([true, true, false, false]);
    var rows = [
      truth[0] ? 'The vertex is ' + m(pt(h, k)) + '.' : 'The vertex is ' + m(pt(h, -k)) + '.',
      truth[1] ? 'The axis of symmetry is ' + m(X + ' = ' + num(h)) + '.' : 'The axis of symmetry is ' + m(X + ' = ' + num(-h)) + '.',
      truth[2] ? 'The zeros of ' + v('f') + ' are ' + num(r1) + ' and ' + num(r2) + '.' : 'The zeros of ' + v('f') + ' are ' + num(-r2) + ' and ' + num(-r1) + '.',
      truth[3] ? 'The ' + Y + '-intercept is ' + m(pt(0, Cc)) + '.' : 'The ' + Y + '-intercept is ' + m(pt(0, -Cc)) + '.'
    ];
    return {
      se: 'A.7A', cat: 4, type: 'grid', pts: 2,
      stem: '<p>Consider the function ' + fx + '.</p><p>Is each statement about the graph of ' + v('f') + ' true or false?</p>',
      direct: 'Select True or False for each statement.', corner: 'Statement',
      rows: rows, cols: ['True', 'False'], answer: truth.map(function (t) { return t ? 0 : 1; }),
      key: truth.map(function (t) { return t ? 'True' : 'False'; }).join(', ') + '.',
      hint: 'Axis of symmetry: ' + m(X + ' = ' + F('−<i>b</i>', '2<i>a</i>')) + ' from the reference sheet.',
      steps: [
        'Axis of symmetry: ' + m(X + ' = ' + F(num(-B), '2(1)') + ' = ' + num(h)) + '.',
        'Vertex: ' + m(v('f') + '(' + num(h) + ') = ' + num(k)) + ', so ' + pt(h, k) + '.',
        'Zeros: ' + m(poly(1, B, Cc) + ' = ' + binom(1, -r1) + binom(1, -r2)) + ', so ' + num(r1) + ' and ' + num(r2) + '.',
        Y + '-intercept: ' + m(v('f') + '(0) = ' + num(Cc)) + ', so ' + pt(0, Cc) + '.',
        'Compare each statement to these facts.'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + poly(1, B, Cc)) + '.',
        'Tap the gray points: the vertex ' + pt(h, k) + ', the ' + X + '-intercepts ' + pt(r1, 0) + ' and ' + pt(r2, 0) + ', and the ' + Y + '-intercept ' + pt(0, Cc) + '.'
      ]
    };
  }

  /* ================================================================ */
  /* 19 · A.2C · equation of a line through two points (dnd, 2 pts)    */
  /* ================================================================ */
  function q19(R) {
    var S, b, x1, x2, mS;
    for (;;) {
      S = R.pick([[-3, 2], [3, 2], [-2, 3], [2, 3], [-1, 2], [1, 2], [-4, 3], [4, 3], [5, 2], [-5, 2], [3, 1], [-3, 1], [2, 1]]);
      b = R.nz(-8, 8); x1 = S[1] * R.int(-3, -1); x2 = S[1] * R.int(1, 3);
      mS = frac(S[0], S[1], false);
      if (Math.abs(b) !== Math.abs(S[0]) && Math.abs(b) !== S[1]) break;
    }
    var y1 = S[0] / S[1] * x1 + b, y2 = S[0] / S[1] * x2 + b;
    var tiles = [frac(S[0], S[1]), frac(-S[0], S[1]), frac(S[1], S[0]), num(b), num(-b), num(y1)];
    var seen = {}; tiles = tiles.filter(function (t) { var k = G.plain(t); if (seen[k]) return false; seen[k] = true; return true; });
    var extra = 1; while (tiles.length < 6) { var t = num(b + 2 * extra++); if (!seen[t]) { seen[t] = true; tiles.push(t); } }
    tiles = R.shuffle(tiles);
    return {
      se: 'A.2C', cat: 3, type: 'dnd', pts: 2,
      stem: '<p>A line passes through the points ' + m(pt(x1, y1)) + ' and ' + m(pt(x2, y2)) + '.</p><p>Complete the equation of the line in slope-intercept form.</p>',
      direct: 'Drag the correct value into each box. Not all values will be used.',
      template: '<span class="m"><i>y</i> = </span>{{0}}<span class="m"><i>x</i> + </span>{{1}}',
      tiles: tiles, answer: [frac(S[0], S[1]), num(b)],
      key: m(Y + ' = ' + linear(S[0], S[1], b)),
      hint: 'Find the slope first with the slope formula on the reference sheet.',
      steps: [
        'Slope: ' + m('<i>m</i> = ' + F(num(y2) + ' − (' + num(y1) + ')', num(x2) + ' − (' + num(x1) + ')') + ' = ' + F(num(y2 - y1), num(x2 - x1)) + ' = ' + mS) + '.',
        'Use ' + pt(x1, y1) + ' in ' + m(Y + ' = <i>mx</i> + <i>b</i>') + ': ' + m(num(y1) + ' = ' + mS + '(' + num(x1) + ') + <i>b</i> = ' + num(S[0] / S[1] * x1) + ' + <i>b</i>') + ', so ' + m('<i>b</i> = ' + num(b)) + '.',
        'Check with ' + pt(x2, y2) + ': ' + m(mS + '(' + num(x2) + ')' + term(b, '', false) + ' = ' + num(y2)) + '.'
      ],
      desmos: [
        'Make a table with ' + m(X + '<sub>1</sub>') + ' = ' + num(x1) + ', ' + num(x2) + ' and ' + m(Y + '<sub>1</sub>') + ' = ' + num(y1) + ', ' + num(y2) + '.',
        'Type ' + m(Y + '<sub>1</sub> ~ <i>m</i>' + X + '<sub>1</sub> + <i>b</i>') + '. Desmos shows ' + m('<i>m</i> = ' + num(S[0] / S[1])) + (S[1] > 1 ? ' (that is ' + mS + ')' : '') + ' and ' + m('<i>b</i> = ' + num(b)) + '.'
      ]
    };
  }

  /* ================================================================ */
  /* 20 · A.3E · transformations of f(x) = x (MC)                      */
  /* ================================================================ */
  function q20(R) {
    var stretch = R.chance(0.5), ch, stem, steps, desmos, hint;
    var opts = { steeper: 'The graph of ' + v('g') + ' is steeper than the graph of ' + v('f') + '.', less: 'The graph of ' + v('g') + ' is less steep than the graph of ' + v('f') + '.' };
    if (stretch) {
      var aN = R.pick([[2, 1], [3, 1], [4, 1], [1, 2], [1, 3], [1, 4], [3, 2], [5, 2]]), a = aN[0] / aN[1], aH = frac(aN[0], aN[1]);
      var gx = aN[1] === 1 ? m(v('g') + '(' + X + ') = ' + aN[0] + X) : m(v('g') + '(' + X + ') = ' + aH + X);
      var right = a > 1 ? opts.steeper : opts.less;
      ch = mc(R, right, [a > 1 ? opts.less : opts.steeper, 'The graph of ' + v('g') + ' is the graph of ' + v('f') + ' shifted up ' + num(aN[0]) + ' unit' + (aN[0] > 1 ? 's' : '') + '.', 'The graph of ' + v('g') + ' is the graph of ' + v('f') + ' shifted right ' + num(aN[0]) + ' unit' + (aN[0] > 1 ? 's' : '') + '.']);
      stem = '<p>How does the graph of ' + gx + ' compare to the graph of ' + m(v('f') + '(' + X + ') = ' + X) + '?</p>';
      hint = m(v('g') + '(' + X + ') = ' + (aN[1] === 1 ? aN[0] : aH) + '·' + v('f') + '(' + X + ')') + '. What happens to every ' + Y + '-value?';
      steps = ['Every ' + Y + '-value is multiplied by ' + (aN[1] === 1 ? aN[0] : aH) + ': a vertical ' + (a > 1 ? 'stretch' : 'compression') + '.',
        'The slope changes from 1 to ' + (aN[1] === 1 ? aN[0] : aH) + ', so the graph is ' + (a > 1 ? 'steeper' : 'less steep') + '.', 'Both lines still pass through (0, 0), so there is no shift.'];
      desmos = ['Type ' + m(Y + ' = ' + X) + ' and ' + m(Y + ' = ' + (aN[1] === 1 ? aN[0] : num(a)) + X) + '. Both go through (0, 0); compare how fast each one climbs.'];
    } else {
      var d = R.nz(-7, 7), dd = Math.abs(d), u = dd > 1 ? 's' : '';
      var right2 = 'The graph of ' + v('g') + ' is the graph of ' + v('f') + ' shifted ' + (d > 0 ? 'up' : 'down') + ' ' + dd + ' unit' + u + '.';
      ch = mc(R, right2, ['The graph of ' + v('g') + ' is the graph of ' + v('f') + ' shifted ' + (d > 0 ? 'down' : 'up') + ' ' + dd + ' unit' + u + '.', opts.steeper, opts.less]);
      stem = '<p>The function ' + m(v('f') + '(' + X + ') = ' + X) + ' is transformed to ' + m(v('g') + '(' + X + ') = ' + v('f') + '(' + X + ')' + term(d, '', false)) + '.</p><p>Which statement describes the graph of ' + v('g') + '?</p>';
      hint = 'Adding a number outside ' + v('f') + '(' + X + ') moves every point up or down.';
      steps = [m(v('g') + '(' + X + ') = ' + X + term(d, '', false)) + ': every ' + Y + '-value ' + (d > 0 ? 'increases' : 'decreases') + ' by ' + dd + '.', 'The slope is still 1, so the steepness doesn’t change.', 'The ' + Y + '-intercept moves from 0 to ' + num(d) + ': a shift ' + (d > 0 ? 'up' : 'down') + ' ' + dd + '.'];
      desmos = ['Type ' + m(Y + ' = ' + X) + ' and ' + m(Y + ' = ' + X + term(d, '', false)) + '. The lines are parallel; the second crosses the ' + Y + '-axis at ' + num(d) + '.'];
    }
    return { se: 'A.3E', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: G.letter(ch.answer) + '. ' + ch.choices[ch.answer], hint: hint, steps: steps, desmos: desmos };
  }

  /* ================================================================ */
  /* 21 · A.5B · solve a linear inequality (MC)                        */
  /* ================================================================ */
  function q21(R) {
    var a, p, mm, s, n, op;
    do { a = R.pick([-4, -3, -2, 2, 3, 4]); p = R.nz(-6, 6); mm = R.int(1, 3); s = R.nz(-6, 7); n = a * (s - p) - mm * s; op = R.pick(['<', '<=', '>', '>=']); } while (a === mm || n === 0);
    /* a(x − p) op m·x + n   <=>   (a − m)(x − s) op 0 */
    var res = (a - mm) > 0 ? op : flip(op);
    var lhs = num(a) + binom(1, -p), rhs = term(mm, X, true) + term(n, '', false);
    function ans(o, val) { return m(X + ' ' + opTxt(o) + ' ' + num(val)); }
    var right = ans(res, s);
    var ch = mc(R, right, [ans(flip(res), s), ans(res, -s), ans(flip(res), -s)]);
    var k = a - mm, cst = n + a * p;
    return {
      se: 'A.5B', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which values of ' + X + ' make the inequality ' + m(lhs + ' ' + opTxt(op) + ' ' + rhs) + ' true?</p>',
      key: G.letter(ch.answer) + '. ' + right,
      hint: 'Distribute, then collect the ' + X + '-terms on one side. Flip the sign only if you multiply or divide by a negative.',
      steps: [
        'Distribute: ' + m(term(a, X, true) + term(-a * p, '', false) + ' ' + opTxt(op) + ' ' + rhs) + '.',
        'Subtract ' + m(term(mm, X, true)) + ' and ' + (-a * p > 0 ? 'subtract ' + num(-a * p) : 'add ' + num(a * p)) + ': ' + m(term(k, X, true) + ' ' + opTxt(op) + ' ' + num(cst)) + '.',
        'Divide by ' + num(k) + (k < 0 ? ' (negative, so flip the sign)' : ' (positive, so no flip)') + ': ' + right + '.',
        'Check ' + m(X + ' = ' + num(res[0] === '<' ? s - 1 : s + 1)) + ' in the original: it should make the inequality true.'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + lhs) + ' and ' + m(Y + ' = ' + rhs) + '. They cross at ' + pt(s, mm * s + n) + '.',
        'Find where the first line is ' + (op[0] === '>' ? 'above' : 'below') + ' the second: that side of ' + m(X + ' = ' + num(s)) + ' is the solution, ' + right + '.'
      ]
    };
  }

  /* ================================================================ */
  /* 22 · A.10D · multiply binomials, area (MC)                        */
  /* ================================================================ */
  function q22(R) {
    var p, q, r, s;
    do { p = R.int(2, 5); r = R.int(2, 5); q = R.nz(-7, 7); s = R.nz(-7, 7); } while (p * s + q * r === 0 || p * s - q * r === 0);
    var A = p * r, B = p * s + q * r, Cc = q * s;
    var right = m(poly(A, B, Cc));
    var ch = mc(R, right, [m(poly(A, 0, Cc)), m(poly(A, p * s - q * r, Cc)), m(poly(0, p + r, q + s))], [m(poly(A, B, -Cc))]);
    return {
      se: 'A.10D', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>A rectangle has a length of ' + m(binom(p, q)) + ' units and a width of ' + m(binom(r, s)) + ' units.</p><p>Which expression represents the area of the rectangle in square units?</p>',
      key: G.letter(ch.answer) + '. ' + right,
      hint: 'Area = length × width. Multiply every term by every term.',
      steps: [
        'Area = ' + m(binom(p, q) + binom(r, s)) + '.',
        'Multiply: ' + m(term(A, X + '<sup>2</sup>', true) + term(p * s, X, false) + term(q * r, X, false) + term(Cc, '', false)) + '.',
        'Combine the middle terms: ' + right + '.'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + binom(p, q) + binom(r, s)) + ' and ' + m(Y + ' = ' + poly(A, B, Cc)) + '.',
        'The second graph lands exactly on the first, so the expressions are equivalent.'
      ]
    };
  }

  /* ================================================================ */
  /* 23 · A.6B · vertex form to standard form (MC)                     */
  /* ================================================================ */
  function q23(R) {
    var a = R.pick([2, 3, -2, -3]), h = R.nz(-4, 4), k = R.nz(-6, 6);
    var B = -2 * a * h, Cc = a * h * h + k;
    function f(bb, cc) { return m(v('f') + '(' + X + ') = ' + poly(a, bb, cc)); }
    var right = f(B, Cc);
    var ch = mc(R, right, [f(B, h * h + k), f(-a * h, Cc), f(-B, Cc)], [f(0, Cc)]);
    return {
      se: 'A.6B', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which function is equivalent to ' + m(v('f') + '(' + X + ') = ' + num(a) + '(' + X + term(-h, '', false) + ')<sup>2</sup>' + term(k, '', false)) + '?</p>',
      key: G.letter(ch.answer) + '. ' + right,
      hint: 'Square the binomial first: ' + m('(' + X + term(-h, '', false) + ')<sup>2</sup> = (' + X + term(-h, '', false) + ')(' + X + term(-h, '', false) + ')') + '.',
      steps: [
        m('(' + X + term(-h, '', false) + ')<sup>2</sup> = ' + poly(1, -2 * h, h * h)) + '.',
        'Multiply by ' + num(a) + ': ' + m(poly(a, B, a * h * h)) + '. (Every term gets the ' + num(a) + ', including the ' + (h * h) + '.)',
        (k > 0 ? 'Add ' + k : 'Subtract ' + -k) + ': ' + m(poly(a, B, Cc)) + '.'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + num(a) + '(' + X + term(-h, '', false) + ')<sup>2</sup>' + term(k, '', false)) + ' and each choice. Only ' + m(Y + ' = ' + poly(a, B, Cc)) + ' lands exactly on it.',
        'Quick check: both have the vertex ' + pt(h, k) + '.'
      ]
    };
  }

  /* ================================================================ */
  /* 24 · A.2D · direct variation in context (MC)                      */
  /* ================================================================ */
  function q24(R) {
    var C = R.pick([
      { s: function (y1, x1) { return 'The amount of money Lucia earns varies directly with the number of hours she works. She earns ' + money(y1) + ' for ' + x1 + ' hours of work.'; }, q: function (x2) { return 'How much will Lucia earn for ' + x2 + ' hours of work?'; }, k: [9.5, 11, 12.5, 14, 15.25], x: [6, 16], fmt: money, per: 'dollars per hour' },
      { s: function (y1, x1) { return 'The distance a car travels at a constant speed varies directly with the time it drives. It travels ' + num(y1) + ' miles in ' + x1 + ' hours.'; }, q: function (x2) { return 'How many miles will it travel in ' + x2 + ' hours?'; }, k: [45, 52, 58, 62, 65], x: [2, 6], fmt: num, per: 'miles per hour' },
      { s: function (y1, x1) { return 'The cost of apples varies directly with their weight. ' + x1 + ' pounds of apples cost ' + money(y1) + '.'; }, q: function (x2) { return 'What is the cost of ' + x2 + ' pounds of apples?'; }, k: [1.25, 1.5, 1.75, 2.25], x: [3, 8], fmt: money, per: 'dollars per pound' }
    ]);
    var k = R.pick(C.k), x1 = R.int(C.x[0], C.x[1]), x2 = R.int(C.x[0] + 1, C.x[1] * 2); while (x2 === x1) x2 = R.int(C.x[0] + 1, C.x[1] * 2);
    var y1 = Math.round(k * x1 * 100) / 100, y2 = Math.round(k * x2 * 100) / 100;
    var ch = mc(R, C.fmt(y2), [C.fmt(Math.round((y1 + (x2 - x1)) * 100) / 100), C.fmt(Math.round(y1 * x1 / x2 * 100) / 100), C.fmt(x1 * x2)], [C.fmt(Math.round((y2 + k) * 100) / 100), C.fmt(Math.round((y2 - k) * 100) / 100)]);
    return {
      se: 'A.2D', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>' + C.s(y1, x1) + '</p><p>' + C.q(x2) + '</p>',
      key: G.letter(ch.answer) + '. ' + C.fmt(y2),
      hint: 'Find the amount for 1 unit first.',
      steps: [
        'Direct variation: ' + m(Y + ' = <i>k</i>' + X) + '. ' + m('<i>k</i> = ' + F(num(y1), x1) + ' = ' + num(k)) + ' ' + C.per + '.',
        m(Y + ' = ' + num(k) + '(' + x2 + ') = ' + num(y2)) + '.'
      ],
      desmos: [
        'Type ' + m(num(y1) + '/' + x1) + ' to get ' + num(k) + '. Then type ' + m(Y + ' = ' + num(k) + X) + ' and tap the line at ' + m(X + ' = ' + x2) + ': ' + num(y2) + '.'
      ]
    };
  }

  /* ================================================================ */
  /* 25 · A.9B · interpret a and b in an exponential (multiselect, 2)  */
  /* ================================================================ */
  function q25(R) {
    var grow = R.chance(0.4), rp = R.pick([5, 8, 10, 12, 15, 20]), b = grow ? 1 + rp / 100 : 1 - rp / 100;
    var C = grow ? R.pick([{ what: 'The value of a rare coin', unit: 'dollars', s: 'was bought', P: [2, 9] }, { what: 'The number of followers of a new account', unit: '', s: 'was opened', P: [4, 15] }])
                 : R.pick([{ what: 'The value of a car', unit: 'dollars', s: 'was bought', P: [18, 32] }, { what: 'The value of a phone', unit: 'dollars', s: 'was bought', P: [6, 12] }]);
    var P = R.int(C.P[0], C.P[1]) * (C.unit ? 1000 : 100), Pt = P.toLocaleString('en-US'), $ = C.unit ? '$' : '', t = v('t');
    var correct = [
      C.what + ' was ' + $ + Pt + ' when it ' + C.s + '.',
      C.what + (grow ? ' increases by ' : ' decreases by ') + rp + '% each year.'
    ];
    var wrong = [
      C.what + (grow ? ' increases by ' : ' decreases by ') + Math.round(b * 100) + '% each year.',
      C.what + ' changes by the same ' + (C.unit ? 'number of dollars' : 'amount') + ' each year.',
      C.what + (grow ? ' decreases by ' : ' increases by ') + rp + '% each year.'
    ];
    var all = R.shuffle(correct.concat(wrong));
    return {
      se: 'A.9B', cat: 5, type: 'multi', pts: 2, limit: 2,
      stem: '<p>' + C.what + ', ' + t + ' years after it ' + C.s + ', is modeled by ' + m(v('v') + '(' + t + ') = ' + Pt + '(' + num(b) + ')<sup>' + t + '</sup>') + '.</p><p>Which statements are true?</p>',
      direct: 'Select TWO correct answers.',
      choices: all, answer: [all.indexOf(correct[0]), all.indexOf(correct[1])].sort(),
      key: [all.indexOf(correct[0]), all.indexOf(correct[1])].sort().map(G.letter).join(' and ') + '.',
      hint: 'In ' + m(Y + ' = <i>a</i>·<i>b</i><sup>' + t + '</sup>') + ', <i>a</i> is the starting value. What percent does ' + m('<i>b</i> = ' + num(b)) + ' keep?',
      steps: [
        m('<i>a</i> = ' + Pt) + ' is the value when ' + m(t + ' = 0') + '.',
        m('<i>b</i> = ' + num(b)) + (grow ? ' means 100% plus ' + rp + '%, so it grows ' + rp + '% each year.' : ' means it keeps ' + (100 - rp) + '% each year, so it loses ' + rp + '%.'),
        'Exponential change is the same percent each year, not the same amount: ' + num(Math.abs(P * b - P)) + ' the first year, then ' + num(Math.round(Math.abs(P * b * b - P * b) * 100) / 100) + '.'
      ],
      desmos: [
        'Type ' + m(Y + ' = ' + P + '(' + num(b) + ')<sup>' + X + '</sup>') + ' and set the window so you can see it.',
        'Tap (0, ' + P + '). Tap ' + m(X + ' = 1') + ': ' + num(Math.round(P * b * 100) / 100) + ', a change of ' + num(Math.round(Math.abs(P * b - P) * 100) / 100) + ' (' + rp + '% of ' + Pt + '). Tap ' + m(X + ' = 2') + ' to see the next change is a different amount.'
      ]
    };
  }

  var SLOTS = [q01, q02, q03, q04, q05, q06, q07, q08, q09, q10, q11, q12, q13, q14, q15, q16, q17, q18, q19, q20, q21, q22, q23, q24, q25];

  STAAR.form({
    id: 'meets-25',
    tier: 'meets',
    title: 'Meets · 25 questions',
    generate: function (R) { return SLOTS.map(function (fn) { return fn(R); }); },
    slots: SLOTS
  });
})();
