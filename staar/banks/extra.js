/* =====================================================================
   STAAR Algebra I practice · SECOND-HALF bank for the 50-question tests
   ---------------------------------------------------------------------
   25 templates, each written once with three difficulty levels:
     L = 1 Approaches  (one step, friendly numbers)
     L = 2 Meets       (two steps, context, negatives)
     L = 3 Masters     (fractions/decimals, abstract, multi-step)
   A 50-question test is its tier's 25-question bank plus these 25 at
   the tier's level, so the full test reaches the STAAR blueprint:
   categories 10/11/13/10/6 and 59 points.  This half: 5/6/6/5/3,
   29 points (four 2-point items).  It brings in standards the 25-
   question banks don't cover (A.10A-C, A.12D, A.3A, A.4A-B, A.2B,
   A.2F, A.6C, A.7B, A.8B, A.9A) and repeats eight of the 10 hardest.
   ===================================================================== */
(function () {
  var G = window.STAARGen, F = window.SM.frac, RAD = window.SM.rad;
  var num = G.num, money = G.money, frac = G.frac, m = G.m, X = G.X, Y = G.Y, v = G.v;
  var term = G.term, poly = G.poly, linear = G.linear, binom = G.binom, mc = G.mc, MINUS = G.MINUS, DS = G.DS;
  function pt(x, y) { return '(' + num(x) + ', ' + num(y) + ')'; }
  function center(s) { return '<p style="text-align:center">' + s + '</p>'; }
  function sys(a, b) { return '<span class="m" style="display:inline-block;border-left:2px solid currentColor;padding-left:8px;line-height:1.7">' + a + '<br>' + b + '</span>'; }
  function opTxt(op) { return { '<': '&lt;', '<=': '≤', '>': '&gt;', '>=': '≥', '=': '=' }[op]; }
  function key(ch) { return G.letter(ch.answer) + '. ' + ch.choices[ch.answer]; }
  function ex(base, e) { return e === 1 ? base : base + '<sup>' + num(e) + '</sup>'; }
  function cubic(a, b, c, d, vr) {                        // a·x³ + b·x² + c·x + d
    vr = vr || X; var s = '';
    [[a, vr + '<sup>3</sup>'], [b, vr + '<sup>2</sup>'], [c, vr], [d, '']].forEach(function (p) { if (p[0] !== 0) s += term(p[0], p[1], s === ''); });
    return s || '0';
  }
  function table(h1, h2, rows) {
    return '<table class="data"><thead><tr><th scope="col">' + h1 + '</th><th scope="col">' + h2 + '</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td>' + num(r[0]) + '</td><td>' + num(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  function lattice(mm, b) {
    for (var x = -5; x <= 5; x++) { var y = mm * x + b; if (Math.abs(y - Math.round(y)) < 1e-9 && Math.abs(y) <= 5) {
      for (var x2 = x + 1; x2 <= 5; x2++) { var y2 = mm * x2 + b; if (Math.abs(y2 - Math.round(y2)) < 1e-9 && Math.abs(y2) <= 5) return [[x, Math.round(y)], [x2, Math.round(y2)]]; } } }
    return null;
  }
  var SLOPES = [[1, 1], [-1, 1], [2, 1], [-2, 1], [3, 1], [-3, 1], [1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [3, 2], [-3, 2]];

  /* E1 · A.10A · add or subtract polynomials (MC) */
  function e01(R, L) {
    var a = R.int(1, 6), b = R.nz(-9, 9), c = R.nz(-9, 9), d = R.int(1, 6) * (L > 1 ? R.sign() : 1), e = R.nz(-9, 9), f = R.nz(-9, 9);
    while (a + d === 0 || b + e === 0 || b - e === 0 || c + f === 0 || c - f === 0 || a - d === 0) { d = R.int(1, 6) * R.sign(); e = R.nz(-9, 9); f = R.nz(-9, 9); }
    var sub = L === 2 || (L === 3 && R.chance(0.4)), tri = L === 3 && !sub;
    var stem, right, wrongs, steps;
    if (tri) {
      var g = R.int(1, 4), h = R.nz(-6, 6), k = R.nz(-6, 6);
      var A = a + d + g, B = b + e + h, Cc = c + f + k;
      while (!B || !Cc) { h = R.nz(-6, 6); k = R.nz(-6, 6); B = b + e + h; Cc = c + f + k; }
      stem = '<p>A triangle has sides with lengths, in units, of ' + m(poly(a, b, c)) + ', ' + m(poly(d, e, f)) + ', and ' + m(poly(g, h, k)) + ', where ' + X + ' is a positive integer.</p><p>Which expression represents the perimeter of the triangle in units?</p>';
      right = m(poly(A, B, Cc)); wrongs = [m(poly(A, b - e + h, Cc)), m(poly(A, B, c - f + k)), m(poly(a * d * g, B, Cc))];
      steps = ['Perimeter = the sum of the three sides.', 'Add like terms: ' + m(X + '<sup>2</sup>') + ': ' + a + ' + ' + num(d) + ' + ' + g + ' = ' + A + '; ' + X + ': ' + num(b) + ' + ' + num(e) + ' + ' + num(h) + ' = ' + num(B) + '; numbers: ' + num(c) + ' + ' + num(f) + ' + ' + num(k) + ' = ' + num(Cc) + '.', 'Perimeter: ' + right + '.'];
    } else {
      var s = sub ? -1 : 1, A2 = a + s * d, B2 = b + s * e, C2 = c + s * f;
      stem = '<p>Which expression is equivalent to ' + m('(' + poly(a, b, c) + ') ' + (sub ? '−' : '+') + ' (' + poly(d, e, f) + ')') + '?</p>';
      right = m(poly(A2, B2, C2));
      wrongs = sub ? [m(poly(A2, b + e, c + f)), m(poly(A2, B2, c + f)), m(poly(a + d, b + e, c + f))] : [m(poly(a + d, b - e, c + f)), m(poly(a * d, b * e, c * f)), m(poly(a + d, b + e + c + f, 0))];
      steps = [sub ? 'Subtracting a polynomial means subtracting every term: change the sign of each term in the second polynomial.' : 'Remove the parentheses; nothing changes sign when you add.',
        'Combine like terms: ' + m(X + '<sup>2</sup>') + ' terms give ' + num(A2) + ', ' + X + ' terms give ' + num(B2) + ', constants give ' + num(C2) + '.', 'Answer: ' + right + '.'];
    }
    var ch = mc(R, right, wrongs, [m(poly((tri ? a + d + 1 : a + d + 2), b, c))]);
    return { se: 'A.10A', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key(ch),
      hint: tri ? 'Add all three sides. Only combine terms with the same power of ' + X + '.' : 'Combine like terms. ' + (sub ? 'Distribute the minus sign to every term first.' : ''), steps: steps,
      desmos: ['Type the original expression as ' + m(Y + ' = …') + ' and your answer as a second line.', 'If the graphs lie exactly on top of each other, the expressions are equivalent.'] };
  }

  /* E2 · A.10B · multiply polynomials (MC) */
  function e02(R, L) {
    var right, wrongs, stem, steps, desm;
    if (L === 1) {
      var c = R.int(2, 6), a = R.int(1, 5), b = R.nz(-9, 9);
      stem = '<p>Which expression is equivalent to ' + m(c + X + binom(a, b)) + '?</p>';
      right = m(poly(c * a, c * b, 0)); wrongs = [m(poly(0, c * a, c * b)), m(poly(c * a, b, 0)), m(poly(c + a, c * b, 0))];
      steps = ['Distribute ' + m(c + X) + ' to both terms.', m(c + X + ' · ' + term(a, X, true) + ' = ' + term(c * a, X + '<sup>2</sup>', true)) + ' and ' + m(c + X + ' · ' + num(b) + ' = ' + term(c * b, X, true)) + '.', 'Answer: ' + right + '.'];
      desm = 'Type ' + m(Y + ' = ' + c + X + binom(a, b)) + ' and ' + m(Y + ' = ' + poly(c * a, c * b, 0)) + '.';
    } else {
      var p = L === 2 ? 1 : R.int(2, 3), q = R.nz(-5, 5), r = L === 2 ? 1 : R.int(1, 2) * R.sign(), s2 = R.nz(-5, 5), t = R.nz(-6, 6);
      /* (p x + q)(r x² + s x + t) */
      var A = p * r, B = p * s2 + q * r, Cc = p * t + q * s2, D = q * t;
      while (!B || !Cc) { s2 = R.nz(-5, 5); B = p * s2 + q * r; Cc = p * t + q * s2; }
      stem = '<p>Which expression is equivalent to ' + m(binom(p, q) + '(' + poly(r, s2, t) + ')') + '?</p>';
      right = m(cubic(A, B, Cc, D)); wrongs = [m(cubic(A, p * s2, p * t, D)), m(cubic(A, B, Cc, -D)), m(cubic(0, A, B + Cc, D))];
      steps = ['Multiply ' + m(term(p, X, true)) + ' by each term: ' + m(cubic(p * r, p * s2, p * t, 0)) + '.', 'Multiply ' + m(num(q)) + ' by each term: ' + m(poly(q * r, q * s2, q * t)) + '.', 'Combine like terms: ' + right + '.'];
      desm = 'Type ' + m(Y + ' = ' + binom(p, q) + '(' + poly(r, s2, t) + ')') + ' and ' + m(Y + ' = ' + cubic(A, B, Cc, D)) + '.';
    }
    var ch = mc(R, right, wrongs, L === 1 ? [m(poly(c * a + 1, c * b, 0)), m(poly(c * a, -c * b, 0)), m(poly(a, c * b, 0))] : [m(cubic(A, B, -Cc, D)), m(cubic(-A, B, Cc, D))]);
    return { se: 'A.10B', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key(ch),
      hint: 'Multiply every term in the first factor by every term in the second, then combine like terms.', steps: steps,
      desmos: [desm, 'The graphs match exactly, so the expressions are equivalent.'] };
  }

  /* E3 · A.12D · nth term of an arithmetic sequence (dnd, 2) */
  function e03(R, L) {
    var d = L === 1 ? R.int(2, 9) : R.nz(-15, 12), a1 = R.int(-10, 50);
    if (L === 3) d = R.pick([-14, -7, -3.5, 2.5, 4.5, -6]);
    while (Math.abs(d) < 2) d = R.nz(-15, 12);
    var c = a1 - d, terms = [1, 2, 3, 4, 5].map(function (n) { return a1 + (n - 1) * d; });
    while (c === 0 || c === d) { a1 += 3; c = a1 - d; terms = [1, 2, 3, 4, 5].map(function (n) { return a1 + (n - 1) * d; }); }
    var tiles = [num(d), num(c)];
    [a1, -d, a1 + d, -c, terms[4]].forEach(function (w) { var t = num(w); if (tiles.indexOf(t) === -1 && tiles.length < 7) tiles.push(t); });
    var k = 1; while (tiles.length < 7) { var t2 = num(c + 5 * k++); if (tiles.indexOf(t2) === -1) tiles.push(t2); }
    var given = L === 3 ? 'The 4th term of an arithmetic sequence is ' + num(terms[3]) + ' and the 9th term is ' + num(a1 + 8 * d) + '.'
      : 'The first five terms of a sequence are ' + terms.map(function (t, i) { return m('<i>a</i><sub>' + (i + 1) + '</sub> = ' + num(t)); }).join(', ') + '.';
    return {
      se: 'A.12D', cat: 1, type: 'dnd', pts: 2,
      stem: '<p>' + given + '</p><p>Complete an equation that can be used to find the ' + v('n') + 'th term of the sequence, ' + m('<i>a</i><sub><i>n</i></sub>') + '.</p>',
      direct: 'Drag the correct answer into each box. Not all answers will be used.',
      template: '<span class="m"><i>a</i><sub><i>n</i></sub> = </span>{{0}}<span class="m"><i>n</i> + </span>{{1}}', tiles: R.shuffle(tiles), answer: [num(d), num(c)],
      key: m('<i>a</i><sub><i>n</i></sub> = ' + num(d) + '<i>n</i>' + term(c, '', false)),
      hint: 'The common difference goes with ' + v('n') + '. The number added is the term before the first one (the "0th" term).',
      steps: [L === 3 ? 'From the 4th to the 9th term is 5 steps: ' + m(F(num(a1 + 8 * d) + ' − (' + num(terms[3]) + ')', '5') + ' = ' + num(d)) + '.' : 'Common difference: ' + m(num(terms[1]) + ' − (' + num(terms[0]) + ') = ' + num(d)) + '.',
        'The formula is ' + m('<i>a</i><sub><i>n</i></sub> = ' + num(d) + '<i>n</i> + <i>c</i>') + '. Use the first term: ' + m(num(a1) + ' = ' + num(d) + '(1) + <i>c</i>') + ', so ' + m('<i>c</i> = ' + num(c)) + '.',
        'Check ' + m('<i>n</i> = 3') + ': ' + m(num(d) + '(3)' + term(c, '', false) + ' = ' + num(terms[2])) + '.'],
      desmos: [DS.table(L === 3 ? [[4, terms[3]], [9, a1 + 8 * d]] : terms.map(function (t, i) { return [i + 1, t]; })) + ' (Use the term number for ' + X + ' and the term for ' + Y + '.)', DS.reg('Linear', m(Y + ' = ' + num(d) + X + term(c, '', false))) + ' So ' + m('<i>a</i><sub><i>n</i></sub> = ' + num(d) + '<i>n</i>' + term(c, '', false)) + '.']
    };
  }

  /* E4 · A.11B · rational and negative exponents (MC) */
  function e04(R, L) {
    var right, wrongs, stem, steps;
    if (L === 1) {
      var a = R.int(2, 7), b = R.int(2, 5);
      stem = '<p>Which expression is equivalent to ' + m('(' + ex(X, a) + ')<sup>' + b + '</sup>') + '?</p>';
      right = m(ex(X, a * b)); wrongs = [m(ex(X, a + b)), m(ex(X, Math.pow(a, b))), m(b + ex(X, a))];
      steps = ['Power of a power: multiply the exponents.', m(a + ' · ' + b + ' = ' + a * b) + ', so the answer is ' + right + '.'];
    } else if (L === 2) {
      var p, q, r;
      do { p = R.int(1, 7); q = R.pick([2, 3, 4, 5]); r = R.int(2, 6); } while (G.gcd(p, q) !== 1 || (p * r) % q === 0 || p === 1 && r === q);
      stem = '<p>Which expression is equivalent to ' + m('(' + X + '<sup>' + F(p, q) + '</sup>)<sup>' + r + '</sup>') + '?</p>';
      var e1 = frac(p * r, q);
      right = m(X + '<sup>' + e1 + '</sup>'); wrongs = [m(X + '<sup>' + frac(p + r * q, q) + '</sup>'), m(X + '<sup>' + frac(p * r, q * r) + '</sup>'), m(X + '<sup>' + frac(p, q * r) + '</sup>')];
      wrongs.push(m(X + '<sup>' + frac(p * r + 1, q) + '</sup>'));
      steps = ['Power of a power: multiply the exponents.', m(F(p, q) + ' · ' + r + ' = ' + F(p * r, q)) + (G.gcd(p * r, q) > 1 ? ' = ' + e1 : '') + '.', 'Answer: ' + right + '.'];
    } else {
      var c = R.pick([2, 3]), n = R.pick([2, 3]), s, t;
      do { s = R.nz(-4, 4); t = R.nz(-4, 4); } while (s * -n === t * -n || Math.abs(s) === Math.abs(t));
      var co = Math.pow(c, n);
      stem = '<p>Which expression is equivalent to ' + m('(' + c + ex(X, s) + ex(Y, t) + ')<sup>' + MINUS + n + '</sup>') + ' for all values of ' + X + ' and ' + Y + ' where the expression is defined?</p>';
      var fm = function (top1, ex1, ex2) { var nume = (ex1 > 0 ? ex(X, ex1) : '') + (ex2 > 0 ? ex(Y, ex2) : '') || '1'; var den = top1 + (ex1 < 0 ? ex(X, -ex1) : '') + (ex2 < 0 ? ex(Y, -ex2) : ''); return m(F(nume, den)); };
      right = fm(co, -s * n, -t * n);
      wrongs = [fm(co, s * n, t * n), fm(c * n, -s * n, -t * n), fm(co, -s - n, -t - n)];
      steps = ['A negative outside exponent: ' + m('(' + c + ex(X, s) + ex(Y, t) + ')<sup>' + MINUS + n + '</sup> = ' + F('1', '(' + c + ex(X, s) + ex(Y, t) + ')<sup>' + n + '</sup>')) + '.',
        'Power of a product: ' + m(c + '<sup>' + n + '</sup> = ' + co) + ', ' + X + ' exponent ' + m(num(s) + ' · ' + n + ' = ' + num(s * n)) + ', ' + Y + ' exponent ' + m(num(t) + ' · ' + n + ' = ' + num(t * n)) + '.',
        'Move negative exponents across the fraction bar to make them positive: ' + right + '.'];
    }
    var extra = [];
    if (L === 1) extra = [m(ex(X, a * b + 1)), m(ex(X, a * b + a)), m((a * b) + X)];
    if (L === 3) extra = [fm(co, s * n, -t * n), fm(co, -s * n, t * n), fm(c, -s * n, -t * n), fm(co, -s + n, -t + n)];
    var ch = mc(R, right, wrongs, extra);
    return { se: 'A.11B', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key(ch),
      hint: 'Power of a power: multiply exponents.' + (L === 3 ? ' A negative exponent means reciprocal.' : ''), steps: steps,
      desmos: ['Check with a number: let ' + m(X + ' = 2') + (L === 3 ? ' and ' + m(Y + ' = 3') : '') + '. Type the original with that value and each choice with that value.', 'The one that gives the same decimal is equivalent.'] };
  }

  /* E5 · A.10C · divide polynomials (MC) */
  function e05(R, L) {
    var right, wrongs, stem, steps, desm, w = L === 3 ? v('w') : X;
    if (L === 1) {
      var g = R.int(2, 5), a = R.int(1, 6), b = R.nz(-9, 9), c = R.nz(-9, 9);
      stem = '<p>Which expression is equivalent to ' + m(F(cubic(g * a, g * b, g * c, 0), g + X)) + ' for ' + m(X + ' ≠ 0') + '?</p>';
      right = m(poly(a, b, c)); wrongs = [m(poly(g * a, g * b, g * c)), m(cubic(a, b, c, 0)), m(poly(a, b, g * c))];
      steps = ['Divide each term by ' + m(g + X) + '.', m(F(term(g * a, X + '<sup>3</sup>', true), g + X) + ' = ' + term(a, X + '<sup>2</sup>', true)) + ', ' + m(F(term(g * b, X + '<sup>2</sup>', true), g + X) + ' = ' + term(b, X, true)) + ', ' + m(F(term(g * c, X, true), g + X) + ' = ' + num(c)) + '.', 'Answer: ' + right + '.'];
      desm = 'Type ' + m(Y + ' = (' + cubic(g * a, g * b, g * c, 0) + ')/(' + g + X + ')') + ' and your answer. They match everywhere except ' + m(X + ' = 0') + '.';
    } else {
      var p = L === 2 ? 1 : R.pick([2, 3]), q = R.nz(-6, 6), r = L === 2 ? 1 : R.pick([2, 4]), s = R.nz(-8, 8);
      while (p * s === q * r) s = R.nz(-8, 8);
      var g2 = L === 3 && R.chance(0.5) ? 2 : 1;   /* (g·(rx + s))(px + q) / (px + q) */
      var A = g2 * r * p, B = g2 * (r * q + s * p), Cc = g2 * s * q;
      stem = '<p>What is the quotient ' + m(F(poly(A, B, Cc, w), binom(p, q, w))) + ' for all values of ' + w + ' where the expression is defined?</p>';
      right = m(term(g2 * r, w, true) + term(g2 * s, '', false));
      wrongs = [m(term(g2 * r, w, true) + term(-g2 * s, '', false)), m(term(g2 * s, w, true) + term(g2 * r, '', false)), m(term(g2 * r * p, w, true) + term(g2 * s, '', false))];
      wrongs.push(m(w + term(g2 * s, '', false)));
      steps = ['Factor the top: ' + m(poly(A, B, Cc, w) + ' = ' + (g2 > 1 ? g2 : '') + binom(r, s, w) + binom(p, q, w)) + '.', 'Cancel the common factor ' + m(binom(p, q, w)) + '.', 'The quotient is ' + right + '.'];
      desm = 'Type ' + m(Y + ' = (' + poly(A, B, Cc) + ')/' + binom(p, q)) + ' (use ' + X + ' for ' + w + ') and ' + m(Y + ' = ' + term(g2 * r, X, true) + term(g2 * s, '', false)) + '. They are the same line (with one missing point).';
    }
    var ch = mc(R, right, wrongs, L === 1 ? [m(poly(a, b, 0))] : [m(term(g2 * r, w, true) + term(q, '', false)), m(term(g2 * r, w, true) + term(g2 * s + 1, '', false)), m(term(g2 * r + 1, w, true) + term(g2 * s, '', false))]);
    return { se: 'A.10C', cat: 1, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key(ch),
      hint: L === 1 ? 'Divide every term on top by the bottom.' : 'Factor the top so one factor matches the bottom, then cancel.', steps: steps,
      desmos: [desm] };
  }

  /* E6 · A.3A · slope from two points or from standard form (MC) */
  function e06(R, L) {
    var right, wrongs, stem, steps, desm;
    if (L < 3) {
      var S = L === 1 ? R.pick([[2, 1], [-3, 1], [4, 1], [-1, 1], [5, 1], [-2, 1]]) : R.pick([[2, 3], [-3, 4], [5, 2], [-1, 3], [3, 5], [-4, 3]]);
      var x1 = R.int(-8, 4), y1 = R.int(-9, 9), k = R.int(1, 3), x2 = x1 + S[1] * k, y2 = y1 + S[0] * k;
      stem = '<p>What is the slope of the line that passes through ' + m(pt(x1, y1)) + ' and ' + m(pt(x2, y2)) + '?</p>';
      right = m(frac(S[0], S[1])); wrongs = [m(frac(S[1], S[0])), m(frac(-S[0], S[1])), m(frac(-S[1], S[0]))];
      wrongs.push(m(frac(y2 + y1, x2 + x1 || 1)));
      steps = ['Slope formula (reference sheet): ' + m('<i>m</i> = ' + F(Y + '<sub>2</sub> − ' + Y + '<sub>1</sub>', X + '<sub>2</sub> − ' + X + '<sub>1</sub>')) + '.', m('<i>m</i> = ' + F(num(y2) + ' − (' + num(y1) + ')', num(x2) + ' − (' + num(x1) + ')') + ' = ' + F(num(y2 - y1), num(x2 - x1)) + ' = ' + frac(S[0], S[1])) + '.'];
      desm = DS.plot([[x1, y1], [x2, y2]]) + ' ' + DS.table([[x1, y1], [x2, y2]]) + ' ' + DS.reg('Linear', m(Y + ' = ' + linear(S[0], S[1], y1 - S[0] / S[1] * x1))) + ' The number multiplied by ' + X + ' is the slope. ' + DS.exportMB;
    } else {
      var A, B, Cc;
      do { A = R.nz(-9, 9); B = R.nz(-9, 9); } while (G.gcd(A, B) !== 1 || Math.abs(A) === Math.abs(B));
      Cc = A * B * R.nz(-3, 3);
      stem = '<p>The graph of a line is represented by the equation ' + m(term(A, X, true) + term(B, Y, false) + ' = ' + num(Cc)) + '.</p><p>Which value represents the rate of change of ' + Y + ' with respect to ' + X + '?</p>';
      right = m(frac(-A, B)); wrongs = [m(frac(A, B)), m(frac(-B, A)), m(frac(B, A))];
      steps = ['Solve for ' + Y + ': ' + m(term(B, Y, true) + ' = ' + term(-A, X, true) + term(Cc, '', false)) + '.', 'Divide by ' + num(B) + ': ' + m(Y + ' = ' + linear(-A, B, Cc / B)) + '.', 'The rate of change (slope) is ' + right + '.'];
      desm = 'The test calculator can’t graph a line written with ' + X + ' and ' + Y + ' on the same side. Solve for ' + Y + ', then type ' + m(Y + ' = ' + linear(-A, B, Cc / B)) + '. The number multiplied by ' + X + ' is the rate of change, ' + m(frac(-A, B)) + '.';
    }
    var ch = mc(R, right, wrongs, L < 3 ? [m(num(S[0] + 1)), m(num(-S[0] - 1)), m(num(2 * S[0]))] : [m(frac(A, 1)), m(frac(Cc, B)), m(frac(-A, B + 1))]);
    return { se: 'A.3A', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key(ch),
      hint: L < 3 ? 'Slope = change in ' + Y + ' ÷ change in ' + X + '.' : 'Solve for ' + Y + '. The number multiplied by ' + X + ' is the rate of change.', steps: steps, desmos: [desm] };
  }

  /* E7 · A.3B · rate of change read from a graph (MC) */
  function e07(R, L) {
    var C = L === 1 ? null : R.pick([{ x: 'Time (hours)', y: 'Water Level (meters)', what: 'the water level', unit: 'meters per hour', up: 'rises', dn: 'falls' }, { x: 'Time (minutes)', y: 'Temperature (°F)', what: 'the temperature', unit: 'degrees per minute', up: 'rises', dn: 'falls' }]);
    var S = L === 3 ? R.pick([[-3, 2], [5, 2], [-5, 4], [3, 4], [-2, 3]]) : R.pick([[2, 1], [-3, 1], [1, 2], [-1, 2], [4, 1], [-2, 1]]);
    var r = S[0] / S[1], xs = C ? [0, 10] : [-10, 10], ylo = C ? 0 : -10, yhi = C ? 20 : 10, b, tries = 0;
    do { b = C ? (r < 0 ? R.int(10, 19) : R.int(1, 8)) : R.int(-4, 4); tries++; }
    while (tries < 50 && [S[1], 2 * S[1], C ? 10 : 0].some(function (x) { var y = r * x + b; return y < ylo + 1 || y > yhi - 1; }));
    var p1 = [S[1] * 1, r * S[1] + b], p2 = [S[1] * 2, r * 2 * S[1] + b];
    var right = C ? 'It ' + (r < 0 ? C.dn : C.up) + ' at a rate of ' + frac(Math.abs(S[0]), S[1]) + ' ' + (Math.abs(r) === 1 ? C.unit.replace(/^(\w+?)s /, '$1 ') : C.unit) + '.' : m(frac(S[0], S[1]));
    var U = function (val) { return Math.abs(val - 1) < 1e-9 ? C.unit.replace(/^(\w+?)s /, '$1 ') : C.unit; };
    var wrongs = C ? ['It ' + (r < 0 ? C.up : C.dn) + ' at a rate of ' + frac(Math.abs(S[0]), S[1]) + ' ' + U(Math.abs(r)) + '.', 'It ' + (r < 0 ? C.dn : C.up) + ' at a rate of ' + frac(S[1], Math.abs(S[0])) + ' ' + U(S[1] / Math.abs(S[0])) + '.', 'It ' + (r < 0 ? C.dn : C.up) + ' at a rate of ' + num(Math.abs(S[0]) + S[1]) + ' ' + C.unit + '.']
      : [m(frac(S[1], S[0])), m(frac(-S[0], S[1])), m(num(b))];
    var ch = mc(R, right, wrongs, [C ? 'It stays the same.' : m(frac(-S[1], S[0]))]);
    return {
      se: 'A.3B', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: { graph: { x: xs, y: [ylo, yhi], xl: C ? C.x : '', yl: C ? C.y : '', fns: [C ? { f: function (x) { return r * x + b; }, dom: [0, 10] } : { f: function (x) { return r * x + b; } }], pts: [{ x: p1[0], y: p1[1] }, { x: p2[0], y: p2[1] }], alt: 'A line through ' + p1.join(', ') + ' and ' + p2.join(', ') } },
      stem: C ? '<p>The graph shows how ' + C.what + ' changes over time. The relationship is linear.</p><p>Which statement describes the rate of change of ' + C.what + '?</p>' : '<p>The graph of a linear function is shown.</p><p>What is the rate of change of ' + Y + ' with respect to ' + X + '?</p>', key: key(ch),
      hint: 'Use the two marked points: change in ' + Y + ' ÷ change in ' + X + '.',
      steps: ['Marked points: ' + pt(p1[0], p1[1]) + ' and ' + pt(p2[0], p2[1]) + '.', 'Rate: ' + m(F(num(p2[1]) + ' − ' + num(p1[1]), num(p2[0]) + ' − ' + num(p1[0])) + ' = ' + F(num(p2[1] - p1[1]), num(p2[0] - p1[0])) + ' = ' + frac(S[0], S[1])) + '.', r < 0 ? 'Negative: it goes down.' : 'Positive: it goes up.'],
      desmos: [DS.table([p1, p2]), DS.reg('Linear', m(Y + ' = ' + linear(S[0], S[1], b)), 'The number multiplied by ' + X + ', ' + num(Math.round(r * 10000) / 10000) + ', is the rate of change.')] };
  }

  /* E8 · A.4A · correlation from r or from data (MC) */
  function e08(R, L) {
    function corr(xs, ys) { var n = xs.length, mx = 0, my = 0, i; for (i = 0; i < n; i++) { mx += xs[i]; my += ys[i]; } mx /= n; my /= n; var sxy = 0, sxx = 0, syy = 0; for (i = 0; i < n; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) * (xs[i] - mx); syy += (ys[i] - my) * (ys[i] - my); } return sxy / Math.sqrt(sxx * syy); }
    function word(r) { return (Math.abs(r) >= 0.7 ? 'Strong' : 'Weak') + ' ' + (r < 0 ? 'negative' : 'positive') + ' correlation'; }
    var r, stim = '', stem, steps;
    if (L === 1) {
      r = R.pick([0.94, 0.88, -0.91, -0.85, 0.21, -0.18, 0.12, -0.27]);
      stem = '<p>The correlation coefficient for a set of data is ' + m('<i>r</i> = ' + num(r)) + '.</p><p>Which describes the correlation?</p>';
      steps = ['The sign tells the direction: ' + (r < 0 ? 'negative' : 'positive') + '.', 'Values close to 1 or ' + MINUS + '1 are strong; values close to 0 are weak. ' + num(r) + ' is ' + (Math.abs(r) >= 0.7 ? 'close to ' + (r < 0 ? MINUS : '') + '1: strong.' : 'close to 0: weak.')];
      var ch1 = mc(R, word(r), [word(-r), word(r > 0 ? (Math.abs(r) >= 0.7 ? 0.2 : 0.9) : (Math.abs(r) >= 0.7 ? -0.2 : -0.9)), word(r > 0 ? (Math.abs(r) >= 0.7 ? -0.2 : -0.9) : (Math.abs(r) >= 0.7 ? 0.2 : 0.9))]);
      return { se: 'A.4A', cat: 2, type: 'mc', pts: 1, choices: ch1.choices, answer: ch1.answer, stem: stem, key: key(ch1), hint: 'Sign = direction. Size (close to 1 or close to 0) = strength.', steps: steps, desmos: ['No calculator needed: read the sign and the size of ' + m('<i>r</i>') + '.'] };
    }
    var strong = R.chance(0.5), neg = R.chance(0.5), xs = [], ys = [], i, ctx = R.pick([{ a: 'Year', b: 'Number of Visitors', s: 'the number of visitors to a park each year' }, { a: 'Hours of Sleep', b: 'Quiz Score', s: 'students’ hours of sleep and quiz scores' }, { a: 'Price ($)', b: 'Number Sold', s: 'the price of an item and the number sold' }]);
    for (var tries = 0; tries < 200; tries++) {
      xs = []; ys = [];
      var x0 = ctx.a === 'Year' ? 2011 : R.int(2, 6), slope = (neg ? -1 : 1) * R.int(3, 9);
      for (i = 0; i < 7; i++) { xs.push(x0 + i); ys.push(Math.max(1, Math.round(50 + slope * i + (strong ? R.int(-4, 4) : R.int(-40, 40))))); }
      r = corr(xs, ys);
      if (strong ? Math.abs(r) > 0.8 && (r < 0) === neg : Math.abs(r) < 0.4 && Math.abs(r) > 0.03) break;
    }
    var rr = Math.round(r * 100) / 100, rw = strong ? Math.round(R.int(5, 25)) / 100 * (rr < 0 ? -1 : 1) : (rr < 0 ? -1 : 1) * R.int(82, 95) / 100;
    if (rr === 0) rr = 0.05;
    function opt(wd, val) { return wd + ', because ' + m('<i>r</i> ≈ ' + num(val)); }
    var right = opt(word(rr), rr);
    var ch = mc(R, right, [opt(word(rw), rr), opt(word(rr), rw), opt(word(rw), rw)], [opt(word(-rr), -rr)]);
    stim = '<p style="margin-top:0">The table shows ' + ctx.s + '.</p><table class="data"><thead><tr><th scope="col">' + ctx.a + '</th><th scope="col">' + ctx.b + '</th></tr></thead><tbody>' + xs.map(function (x, k) { return '<tr><td>' + x + '</td><td>' + ys[k] + '</td></tr>'; }).join('') + '</tbody></table>';
    return {
      se: 'A.4A', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stim: stim,
      stem: '<p>Which best describes the strength of the linear association in the data?</p>', key: key(ch),
      hint: 'Use the calculator to find ' + m('<i>r</i>') + ', then match its sign and size.',
      steps: ['Compute ' + m('<i>r</i>') + ' with a linear regression: ' + m('<i>r</i> ≈ ' + num(rr)) + '.', (rr < 0 ? 'Negative' : 'Positive') + ' sign: ' + (rr < 0 ? 'as one goes up, the other goes down.' : 'they go up together.'), (Math.abs(rr) >= 0.7 ? 'Close to ' + (rr < 0 ? MINUS : '') + '1: strong.' : 'Close to 0: weak.') + ' The statement must have the right words AND the right ' + m('<i>r</i>') + '.'],
      desmos: [DS.table(xs.map(function (x, k) { return [x, ys[k]]; })), DS.reg('Linear', 'the trend line', DS.r(num(Math.round(r * 10000) / 10000)) + ' Its sign gives the direction and its size (close to 1 or to 0) gives the strength.')]
    };
  }

  /* E9 · A.4B · association vs causation (MC) */
  function e09(R, L) {
    var CAUSE = ['When more gallons of water are put into an aquarium, the weight of the aquarium increases.', 'When the amount of time an athlete runs at a steady pace increases, the distance she runs increases.', 'When the temperature of an oven is raised, a pan of water in it heats up faster.', 'When a phone battery is charged longer, the number of minutes the phone can be used increases.', 'When more weight is put on a spring, the spring stretches more.', 'When a car drives more miles, it uses more gas.'];
    var ASSOC = ['When ice cream sales increase, the number of sunburns increases.', 'When the number of spectators at a football game increases, the home team wins more often.', 'When a town has more firefighters at a fire, the damage from the fire is greater.', 'When students own more books at home, their test scores tend to be higher.', 'When more people wear shorts, more people buy cold drinks.', 'When a city has more libraries, it has more traffic jams.'];
    var askCause = L < 3 && R.chance(0.6), pickA = R.shuffle(ASSOC), pickC = R.shuffle(CAUSE);
    var right = askCause ? pickC[0] : pickA[0];
    var wrongs = askCause ? pickA.slice(0, 3) : pickC.slice(0, 3);
    var ch = mc(R, right, wrongs);
    return {
      se: 'A.4B', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>Which situation best represents ' + (askCause ? 'causation' : 'association but <b>NOT</b> causation') + '?</p>', key: key(ch),
      hint: 'Causation: one thing directly makes the other happen. Association only: they change together, often because of a third thing.',
      steps: ['Ask: does the first change directly cause the second?', askCause ? 'In the answer, the first change physically produces the second.' : 'In the answer, both change together but neither causes the other; a third factor (like hot weather or city size) affects both.', 'In each of the other choices, ' + (askCause ? 'the two only happen together; a third factor explains both.' : 'the first change directly causes the second.')],
      desmos: ['No calculator needed. Look for a third factor that could explain both changes.']
    };
  }

  /* E10 · A.3D · graph an inequality or system (graphing module) */
  function e10(R, L) {
    var lines = [], i, n = L === 3 ? 2 : 1;
    for (;;) {
      lines = [];
      for (i = 0; i < n; i++) {
        var S = L === 1 ? R.pick([[1, 1], [-1, 1], [2, 1], [-2, 1]]) : R.pick(SLOPES), b = R.int(-3, 3);
        lines.push({ p: S, m: S[0] / S[1], b: b, op: R.pick(['<', '<=', '>', '>=']) });
      }
      if (lines.some(function (l) { return !lattice(l.m, l.b); })) continue;
      if (n === 2) { var a = lines[0], c = lines[1]; if (a.p[0] * c.p[1] === c.p[0] * a.p[1]) continue; var xi = (c.b - a.b) / (a.m - c.m); if (Math.abs(xi) > 4 || Math.abs(a.m * xi + a.b) > 4) continue; }
      break;
    }
    function shown(l) {
      if (L !== 2) return Y + ' ' + opTxt(l.op) + ' ' + linear(l.p[0], l.p[1], l.b);
      var A = -l.p[0], B = l.p[1], Cc = l.p[1] * l.b, op = l.op;      /* standard form */
      if (A < 0 || (A === 0 && B < 0)) { A = -A; B = -B; Cc = -Cc; op = { '<': '>', '<=': '>=', '>': '<', '>=': '<=' }[op]; }
      return term(A, X, true) + term(B, Y, A === 0) + ' ' + opTxt(op) + ' ' + num(Cc);
    }
    var TPx = [0, 0], TPok = true;
    (function () { var cands = [[0, 0], [0, 4], [0, -4], [4, 0], [-4, 0], [3, 3], [-3, -3], [3, -3], [-3, 3]];
      for (var i = 0; i < cands.length; i++) { var c = cands[i]; if (lines.every(function (l) { return Math.abs(c[1] - (l.m * c[0] + l.b)) > 0.4; })) { TPx = c; break; } }
      TPok = lines.every(function (l) { var t = l.m * TPx[0] + l.b; return l.op[0] === '>' ? TPx[1] > t : TPx[1] < t; }); })();
    function desc(l) { var g = lattice(l.m, l.b); return 'a ' + (l.op === '<' || l.op === '>' ? 'dashed' : 'solid') + ' line through ' + pt(g[0][0], g[0][1]) + ' and ' + pt(g[1][0], g[1][1]) + ', shading ' + (l.op[0] === '>' ? 'above' : 'below'); }
    return {
      se: 'A.3D', cat: 2, type: 'graph', pts: 1,
      stem: n === 2 ? '<p>Graph the solution set of the system.</p>' + center(sys(shown(lines[0]), shown(lines[1]))) : '<p>Graph the solution set of the inequality ' + m(shown(lines[0])) + '.</p>',
      graph: { x: [-6, 6], y: [-6, 6], alt: 'Coordinate plane from negative 6 to 6 on both axes' },
      answer: n === 2 ? lines.map(function (l) { return { m: l.m, b: l.b, op: l.op }; }) : { m: lines[0].m, b: lines[0].b, op: lines[0].op },
      key: lines.map(desc).join('; ') + (n === 2 ? '. The solution set is the overlap.' : '.'),
      hint: (L === 2 ? 'Solve for ' + Y + ' first (flip the sign if you divide by a negative). ' : '') + '&lt; or &gt;: dashed. ≤ or ≥: solid. ' + Y + ' &gt; or ≥: shade above.',
      steps: lines.map(function (l, k) { return (n === 2 ? 'Inequality ' + (k + 1) + ': ' : '') + 'in slope-intercept form, ' + m(Y + ' ' + opTxt(l.op) + ' ' + linear(l.p[0], l.p[1], l.b)) + ': ' + desc(l) + '.'; }).concat([n === 2 ? 'Use Graph 1 and Graph 2 for the two lines; the solution set is the region on the correct side of both.' : 'Check a point in your shaded region in the original inequality.']),
      desmos: lines.map(function (l, k) { return (k ? 'Then ' : 'The test calculator can’t graph inequalities, so graph the boundary: ') + 'type ' + m(Y + ' = ' + linear(l.p[0], l.p[1], l.b)) + ' and tap two grid points' + (n === 2 ? ' to click in Graph ' + (k + 1) : ' to click in Graph 1') + '.'; }).concat(['Pick the side with a test point: plot a point off the line' + (n === 2 ? 's' : '') + ', like ' + DS.pts([[TPx[0], TPx[1]]]) + ', and check it in the inequalit' + (n === 2 ? 'ies' : 'y') + '. ' + (TPok ? 'It works, so the solution set is the region that holds it.' : (n === 2 ? 'It doesn’t make both true, so try a point in another region until one does.' : 'It doesn’t work, so the solution set is the other side.'))])
    };
  }

  /* E11 · A.3E · equation after transforming a linear function (MC) */
  function e11(R, L) {
    var mm = R.nz(-4, 4), b = R.nz(-6, 6), k = R.nz(-5, 5), a = R.pick([2, 3, -1, -2]);
    while (Math.abs(mm) === 1 && L === 1) mm = R.nz(-4, 4);
    var fx = term(mm, X, true) + term(b, '', false), g, desc, right, wrongs;
    if (L === 1) { desc = 'shifted ' + (k > 0 ? 'up ' : 'down ') + Math.abs(k) + ' unit' + (Math.abs(k) > 1 ? 's' : ''); right = [mm, b + k]; wrongs = [[mm, b - k], [mm + k, b], [mm * k, b]]; g = v('f') + '(' + X + ')' + term(k, '', false); }
    else if (L === 2) { desc = Math.abs(a) === 1 ? 'reflected across the ' + X + '-axis' : 'vertically stretched by a factor of ' + num(Math.abs(a)) + (a < 0 ? ' and reflected across the ' + X + '-axis' : ''); right = [a * mm, a * b]; wrongs = [[a * mm, b], [mm, a * b], [mm + a, b + a]]; g = (a === -1 ? MINUS : num(a)) + v('f') + '(' + X + ')'; }
    else { desc = null; right = [a * mm, a * b + k]; wrongs = [[a * mm, a * (b + k)], [a * mm, b + k], [mm + a, b + k]]; g = (a === -1 ? MINUS : num(a)) + v('f') + '(' + X + ')' + term(k, '', false); }
    function L2(p) { return m(v('g') + '(' + X + ') = ' + (p[0] === 0 ? num(p[1]) : term(p[0], X, true) + term(p[1], '', false))); }
    var ch = mc(R, L2(right), wrongs.map(L2), [L2([right[0], -right[1]]), L2([-right[0], right[1]])]);
    return {
      se: 'A.3E', cat: 2, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>The function ' + m(v('f') + '(' + X + ') = ' + fx) + ' is transformed to ' + (desc ? 'create function ' + v('g') + ', the graph of ' + v('f') + ' ' + desc : m(v('g') + '(' + X + ') = ' + g)) + '.</p><p>Which equation represents ' + v('g') + '?</p>', key: key(ch),
      hint: 'Write ' + m(v('g') + '(' + X + ') = ' + g) + ', then replace ' + m(v('f') + '(' + X + ')') + ' with ' + m(fx) + ' and simplify.',
      steps: [m(v('g') + '(' + X + ') = ' + g) + '.', 'Substitute: ' + m(v('g') + '(' + X + ') = ' + (L === 1 ? '(' + fx + ')' + term(k, '', false) : (a === -1 ? MINUS : num(a)) + '(' + fx + ')' + (L === 3 ? term(k, '', false) : ''))) + '.', 'Simplify: ' + L2(right) + '.'],
      desmos: ['Type ' + m(Y + ' = ' + fx) + ' and your answer for ' + v('g') + '.', 'Check: the ' + Y + '-intercept of ' + v('g') + ' should be ' + num(right[1]) + ' and its slope ' + num(right[0]) + '.']
    };
  }

  /* E12 · A.2B · equation of a line from a point and slope, or two points (MC) */
  function e12(R, L) {
    var S = L === 3 ? R.pick([[2, 3], [-3, 4], [5, 2], [-1, 3], [3, 5]]) : [R.nz(-5, 5), 1];
    var b = R.nz(-9, 9), x1 = S[1] * R.nz(-3, 3), y1 = S[0] / S[1] * x1 + b, x2 = x1 + S[1] * R.int(1, 3), y2 = S[0] / S[1] * x2 + b;
    var given = L === 1 ? 'has a slope of ' + m(num(S[0])) + ' and passes through ' + m(pt(x1, y1)) : 'passes through ' + m(pt(x1, y1)) + ' and ' + m(pt(x2, y2));
    function eq(p, q, bb) { return m(Y + ' = ' + linear(p, q, bb)); }
    var right = eq(S[0], S[1], b);
    var ch = mc(R, right, [eq(S[0], S[1], y1), eq(S[0], S[1], -b), eq(S[1], S[0], b)], [eq(-S[0], S[1], b), eq(S[0], S[1], b + 1)]);
    return {
      se: 'A.2B', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>A line ' + given + '.</p><p>Which equation represents the line?</p>', key: key(ch),
      hint: (L === 1 ? '' : 'Find the slope first. ') + 'Then put a point into ' + m(Y + ' = <i>mx</i> + <i>b</i>') + ' and solve for ' + m('<i>b</i>') + '.',
      steps: (L === 1 ? [] : ['Slope: ' + m(F(num(y2) + ' − (' + num(y1) + ')', num(x2) + ' − (' + num(x1) + ')') + ' = ' + frac(S[0], S[1])) + '.']).concat([
        'Substitute ' + pt(x1, y1) + ': ' + m(num(y1) + ' = ' + frac(S[0], S[1]) + '(' + num(x1) + ') + <i>b</i>') + '.', m(num(y1) + ' = ' + num(S[0] / S[1] * x1) + ' + <i>b</i>') + ', so ' + m('<i>b</i> = ' + num(b)) + '.', 'Equation: ' + right + '.']),
      desmos: ['Type each answer choice and the point' + (L === 1 ? '' : 's') + ' ' + pt(x1, y1) + (L === 1 ? '' : ' and ' + pt(x2, y2)) + '.', 'The correct line passes through ' + (L === 1 ? 'the point and has slope ' + num(S[0]) : 'both points') + '.']
    };
  }

  /* E13 · A.2F · parallel and perpendicular lines (MC) */
  function e13(R, L) {
    var S = R.pick([[2, 1], [-3, 1], [1, 2], [-2, 3], [3, 4], [-4, 1], [5, 2]]), b = R.nz(-8, 8), par = L === 1 ? true : L === 2 ? false : R.chance(0.5);
    var tgt = par ? S : [-S[1], S[0]]; if (tgt[1] < 0) tgt = [-tgt[0], -tgt[1]];
    var x1 = tgt[1] * R.nz(-3, 3), y1 = R.nz(-8, 8), b2 = y1 - tgt[0] / tgt[1] * x1;
    function eq(p, q, bb) { return m(Y + ' = ' + linear(p, q, bb)); }
    var stem, right = eq(tgt[0], tgt[1], b2), wrongs, rec = [S[1], S[0]]; if (rec[1] < 0) rec = [-rec[0], -rec[1]];
    if (L === 1) { stem = '<p>Which line is parallel to ' + eq(S[0], S[1], b) + ' and passes through ' + m(pt(x1, y1)) + '?</p>'; wrongs = [eq(-S[1] * (S[0] < 0 ? -1 : 1), Math.abs(S[0]), y1 + S[1] / S[0] * x1), eq(S[0], S[1], b), eq(S[0], S[1], -b2)]; }
    else { stem = '<p>Line ' + v('k') + ' is represented by ' + eq(S[0], S[1], b) + '. Which line is ' + (par ? 'parallel' : 'perpendicular') + ' to line ' + v('k') + ' and passes through ' + m(pt(x1, y1)) + '?</p>';
      var other = par ? [-S[1], S[0]] : S; if (other[1] < 0) other = [-other[0], -other[1]];
      wrongs = [eq(other[0], other[1], y1 - other[0] / other[1] * x1), eq(rec[0], rec[1], y1 - rec[0] / rec[1] * x1), eq(tgt[0], tgt[1], b)]; }
    var ch = mc(R, right, wrongs, [eq(tgt[0], tgt[1], -b2 || 1), eq(-tgt[0], tgt[1], b2)]);
    return {
      se: 'A.2F', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key(ch),
      hint: par ? 'Parallel lines have the same slope.' : 'Perpendicular slopes are opposite reciprocals: flip the fraction and change the sign.',
      steps: ['Slope of the given line: ' + m(frac(S[0], S[1])) + '. ' + (par ? 'Parallel slope: ' : 'Perpendicular slope: ') + m(frac(tgt[0], tgt[1])) + '.',
        'Use ' + pt(x1, y1) + ': ' + m(num(y1) + ' = ' + frac(tgt[0], tgt[1]) + '(' + num(x1) + ') + <i>b</i>') + ', so ' + m('<i>b</i> = ' + num(b2)) + '.', 'Answer: ' + right + '.'],
      desmos: ['Type the given line and your answer, and plot ' + pt(x1, y1) + '.', par ? 'Your line passes through the point and never meets the given line.' : 'Your line passes through the point and makes a right angle with the given line (lock the viewport so the axes are square).']
    };
  }

  /* E14 · A.2D · direct variation: constant and a new value (dnd, 2) */
  function e14(R, L) {
    var k = L === 1 ? R.int(2, 9) : L === 2 ? R.nz(-8, 8) : R.pick([1.5, -2.5, 0.75, -0.5, 3.5, -1.25]);
    while (Math.abs(k) === 1) k = R.nz(-8, 8);
    var x1 = R.nz(-6, 8), x2 = R.nz(-9, 9); while (x2 === x1 || Math.abs(x2) === Math.abs(x1) || x2 === 1) x2 = R.nz(-9, 9);
    if (L === 3) { x1 = R.pick([4, -4, 8, 6, -2]); x2 = R.pick([-6, 10, 12, -8]); if (x2 === x1) x2 = 14; }
    var y1 = k * x1, y2 = k * x2;
    var tiles = [num(k), num(y2)];
    [-k, y1, 1 / k, -y2, k * x1 * x2, y2 + k].forEach(function (w) { var t = num(Math.round(w * 100) / 100); if (tiles.indexOf(t) === -1 && tiles.length < 7) tiles.push(t); });
    var c = 1; while (tiles.length < 7) { var t2 = num(y2 + 7 * c++); if (tiles.indexOf(t2) === -1) tiles.push(t2); }
    return {
      se: 'A.2D', cat: 3, type: 'dnd', pts: 2,
      stem: '<p>The value of ' + Y + ' varies directly with ' + X + '. When the value of ' + X + ' is ' + num(x1) + ', the value of ' + Y + ' is ' + num(y1) + '.</p><p>What is the constant of variation, and what is the value of ' + Y + ' when ' + m(X + ' = ' + num(x2)) + '?</p>',
      direct: 'Drag the correct answer into each box. Not all answers will be used.',
      template: 'The constant of variation is {{0}}, and the value of <i>y</i> when <i>x</i> = ' + num(x2) + ' is {{1}}.', tiles: R.shuffle(tiles), answer: [num(k), num(y2)],
      key: 'Constant ' + num(k) + '; ' + m(Y + ' = ' + num(y2)) + '.',
      hint: 'Direct variation: ' + m(Y + ' = <i>k</i>' + X) + '. Find ' + m('<i>k</i> = ' + F(Y, X)) + ' first.',
      steps: [m('<i>k</i> = ' + F(num(y1), num(x1)) + ' = ' + num(k)) + '.', 'So ' + m(Y + ' = ' + num(k) + X) + '. When ' + m(X + ' = ' + num(x2)) + ': ' + m(Y + ' = ' + num(k) + '(' + num(x2) + ') = ' + num(y2)) + '.'],
      desmos: ['Type ' + m(num(y1) + '/(' + num(x1) + ')') + ' to get ' + num(k) + '.', 'Type ' + m(Y + ' = ' + num(k) + X) + ' and tap it at ' + m(X + ' = ' + num(x2)) + ': ' + num(y2) + '.']
    };
  }

  /* E15 · A.5A · solve a linear equation (typed) */
  function e15(R, L) {
    var x = R.nz(-9, 9), a, b, c, d, lhs, rhs, steps;
    if (L === 1) {
      do { a = R.int(2, 9); c = R.int(1, 8); b = R.nz(-12, 12); } while (a === c); d = a * x + b - c * x;
      lhs = term(a, X, true) + term(b, '', false); rhs = term(c, X, true) + term(d, '', false);
      steps = ['Subtract ' + m(term(c, X, true)) + ' from both sides: ' + m(term(a - c, X, true) + term(b, '', false) + ' = ' + num(d)) + '.', (b > 0 ? 'Subtract ' + b : 'Add ' + (-b)) + ': ' + m(term(a - c, X, true) + ' = ' + num(d - b)) + '.', 'Divide by ' + num(a - c) + ': ' + m(X + ' = ' + num(x)) + '.'];
    } else if (L === 2) {
      var p = R.int(2, 5), q = R.nz(-6, 6), r = R.int(2, 4), s = R.nz(-6, 6), e = R.nz(-9, 9);
      while (p === r) r = R.int(2, 5);
      var f = p * (x + q) + e - r * (x + s);
      lhs = num(p) + binom(1, q) + term(e, '', false); rhs = num(r) + binom(1, s) + term(f, '', false);
      steps = ['Distribute both sides: ' + m(term(p, X, true) + term(p * q + e, '', false) + ' = ' + term(r, X, true) + term(r * s + f, '', false)) + '.', 'Collect ' + X + '-terms and numbers: ' + m(term(p - r, X, true) + ' = ' + num(r * s + f - p * q - e)) + '.', 'Divide: ' + m(X + ' = ' + num(x)) + '.'];
    } else {
      var A = R.pick([0.5, 1.5, 2.5, 0.25, 1.2]), B = R.int(2, 8), C2 = R.pick([0.5, 0.75, 1.5, 2]), D;
      while (A === C2) C2 = R.pick([0.5, 0.75, 1.5, 2]);
      x = R.nz(-8, 8) * 4; D = Math.round((A * (x - B) - C2 * x) * 1000) / 1000;
      lhs = num(A) + binom(1, -B); rhs = term(C2, X, true) + term(D, '', false);
      steps = ['Distribute: ' + m(term(A, X, true) + term(-A * B, '', false) + ' = ' + rhs) + '.', 'Collect terms: ' + m(term(Math.round((A - C2) * 1000) / 1000, X, true) + ' = ' + num(Math.round((D + A * B) * 1000) / 1000)) + '.', 'Divide: ' + m(X + ' = ' + num(x)) + '. (Multiplying both sides by 100 first clears the decimals, if you prefer.)'];
    }
    return {
      se: 'A.5A', cat: 3, type: 'eq', pts: 1,
      stem: '<p>What value of ' + X + ' makes this equation true?</p>' + center(m(lhs + ' = ' + rhs)),
      direct: 'Type your answer in the box.', answer: { kind: 'num', value: x }, key: m(X + ' = ' + num(x)),
      hint: L === 1 ? 'Get all the ' + X + '-terms on one side first.' : 'Distribute first, then collect ' + X + '-terms on one side.', steps: steps,
      desmos: [DS.solve(lhs, rhs, x), 'Or type ' + m(Y + ' = ' + lhs) + ' and ' + m(Y + ' = ' + rhs) + ' and tap the intersection; its ' + X + '-value is ' + num(x) + '.']
    };
  }

  /* E16 · A.5C · solve a system (MC) */
  function e16(R, L) {
    var x, y, a1, b1, a2, b2, stem, ans, ch, steps, C;
    if (L === 3) {
      x = R.pick([1.25, 2.5, 3.75, 4.5, 6.5]); y = R.pick([0.75, 1.5, 2.25, 3.5]);
    } else { x = R.int(L === 1 ? 1 : 15, L === 1 ? 9 : 60); y = R.int(L === 1 ? -8 : 10, L === 1 ? 9 : 60); }
    do { a1 = R.int(1, 5); b1 = R.int(1, 5) * (L === 1 ? R.sign() : 1); a2 = R.int(1, 5) * (L === 1 ? R.sign() : 1); b2 = R.int(1, 6); } while (a1 * b2 === a2 * b1 || a1 === b1 || (L > 1 && (a2 < 0 || b1 < 0)));
    var T1 = Math.round((a1 * x + b1 * y) * 100) / 100, T2 = Math.round((a2 * x + b2 * y) * 100) / 100;
    if (L === 1) {
      stem = '<p>What is the solution to the system of equations?</p>' + center(sys(term(a1, X, true) + term(b1, Y, false) + ' = ' + num(T1), term(a2, X, true) + term(b2, Y, false) + ' = ' + num(T2)));
      ch = mc(R, pt(x, y), [pt(y, x), pt(-x, y), pt(x, -y)], [pt(x + 1, y - 1), pt(0, T1 / b1)]);
    } else {
      C = R.pick([{ a: 'adult tickets', b: 'student tickets', u: 'ticket' }, { a: 'large candles', b: 'small candles', u: 'candle' }, { a: 'hardcover books', b: 'paperback books', u: 'book' }]);
      var askX = R.chance(0.5); ans = askX ? x : y;
      var one = function (n, w) { return n + ' ' + (n === 1 ? w.replace(/s$/, '') : w); };
      stem = '<p>A store sells ' + C.a + ' and ' + C.b + ' at fixed prices. ' + one(a1, C.a) + ' and ' + one(b1, C.b) + ' cost ' + money(T1) + '. ' + one(a2, C.a) + ' and ' + one(b2, C.b) + ' cost ' + money(T2) + '.</p>';
      if (L === 2) stem = '<p>The system models a situation where ' + X + ' is the number of ' + C.a + ' and ' + Y + ' is the number of ' + C.b + ' sold.</p>' + center(sys(term(a1, X, true) + term(b1, Y, false) + ' = ' + num(T1), term(a2, X, true) + term(b2, Y, false) + ' = ' + num(T2)));
      stem += '<p>' + (L === 3 ? 'What is the price of one ' + (askX ? C.a : C.b).replace(/s$/, '') + '?' : 'How many ' + (askX ? C.a : C.b) + ' were sold?') + '</p>';
      var fmt = L === 3 ? money : num;
      ch = mc(R, fmt(ans), [fmt(askX ? y : x), fmt(Math.round(T1 / (a1 + b1) * 100) / 100), fmt(Math.round((T2 - T1) * 100) / 100)], [fmt(ans + 1), fmt(Math.round((ans + 2.5) * 100) / 100), fmt(ans + 5), fmt(x + y)]);
    }
    steps = ['Equations: ' + m(term(a1, X, true) + term(b1, Y, false) + ' = ' + num(T1)) + ' and ' + m(term(a2, X, true) + term(b2, Y, false) + ' = ' + num(T2)) + '.',
      'Eliminate ' + X + ': multiply the first by ' + num(a2) + ' and the second by ' + num(a1) + ', then subtract: ' + m(term(a2 * b1 - a1 * b2, Y, true) + ' = ' + num(Math.round((a2 * T1 - a1 * T2) * 100) / 100)) + ', so ' + m(Y + ' = ' + num(y)) + '.',
      'Substitute back: ' + m(X + ' = ' + num(x)) + '. ' + (L === 1 ? 'The solution is ' + pt(x, y) + '.' : 'Answer the question that was asked.')];
    return {
      se: 'A.5C', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key(ch),
      hint: 'Use elimination, or graph both equations and find where they cross.', steps: steps,
      desmos: ['Solve each equation for ' + Y + ' so the test calculator can graph it: ' + m(Y + ' = (' + num(T1) + term(-a1, X, false) + ')/' + (b1 < 0 ? '(' + num(b1) + ')' : b1)) + ' and ' + m(Y + ' = (' + num(T2) + term(-a2, X, false) + ')/' + b2) + '.', 'Tap the intersection: ' + pt(x, y) + '.' + (L === 1 ? '' : ' Then answer the question that was asked.')]
    };
  }

  /* E17 · A.2A · domain or range of a linear function in context (MC) */
  function e17(R, L) {
    var C = R.pick([
      { s: function (r, Q) { return 'A phone plan has ' + Q + ' minutes. Each day, ' + r + ' minutes are used.'; }, fn: 'm', in: 'd', what: 'the minutes left after', unit: 'days' },
      { s: function (r, Q) { return 'A tank holds ' + Q + ' liters of water. It drains at ' + r + ' liters per minute until it is empty.'; }, fn: 'w', in: 't', what: 'the liters left after', unit: 'minutes' },
      { s: function (r, Q) { return 'A hiker starts ' + Q + ' meters above a lake and walks down at ' + r + ' meters per minute until reaching the lake.'; }, fn: 'h', in: 't', what: 'the hiker’s height above the lake after', unit: 'minutes' }
    ]);
    var r = R.pick([2, 3, 4, 5, 6, 8, 10]), Tm = R.int(5, 20), Q = r * Tm, askR = L === 3 || (L === 2 && R.chance(0.5)), t = v(C.in), f = v(C.fn);
    var right = askR ? m('0 ≤ ' + f + ' ≤ ' + Q) : m('0 ≤ ' + t + ' ≤ ' + Tm);
    var wrongs = askR ? [m('0 ≤ ' + f + ' ≤ ' + Tm), m('0 ≤ ' + t + ' ≤ ' + Tm), m(f + ' ≥ 0')] : [m('0 ≤ ' + t + ' ≤ ' + Q), m('0 ≤ ' + f + ' ≤ ' + Q), m(t + ' ≥ 0')];
    var ch = mc(R, right, wrongs, [askR ? m('0 ≤ ' + f + ' ≤ ' + (Q - r)) : m('0 ≤ ' + t + ' ≤ ' + r)]);
    return {
      se: 'A.2A', cat: 3, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>' + C.s(r, Q) + ' The function ' + m(f + '(' + t + ') = ' + Q + ' − ' + r + t) + ' gives ' + C.what + ' ' + t + ' ' + C.unit + '.</p><p>What is the ' + (askR ? 'range' : 'domain') + ' of the function in this situation?</p>', key: key(ch),
      hint: askR ? 'Range = the possible outputs, ' + f + '. What are the largest and smallest values it can be?' : 'Domain = the possible inputs, ' + t + '. When does it start, and when does it stop?',
      steps: ['It starts at ' + m(t + ' = 0') + ' with ' + m(f + ' = ' + Q) + '.', 'It stops when ' + m(Q + ' − ' + r + t + ' = 0') + ', so ' + m(t + ' = ' + Tm) + ' and ' + m(f + ' = 0') + '.', (askR ? 'The outputs go from 0 to ' + Q + ': ' : 'The inputs go from 0 to ' + Tm + ': ') + right + '.'],
      desmos: ['Type ' + m(Y + ' = ' + Q + ' − ' + r + X) + ' and tap where it crosses the axes: ' + pt(0, Q) + ' and ' + pt(Tm, 0) + '.', 'Only the part between those points fits the story: ' + t + ' from 0 to ' + Tm + ' and ' + f + ' from 0 to ' + Q + '.']
    };
  }

  /* E18 · A.7B · zeros and factors (MC) */
  function e18(R, L) {
    var right, wrongs, stem, steps, desm;
    function pr(a, b) { if (a > b) { var t = a; a = b; b = t; } return a + ' and ' + b; }
    if (L === 1) {
      var p = R.nz(-8, 8), q = R.nz(-8, 8); while (p === q || p === -q) q = R.nz(-8, 8);
      stem = '<p>What are the zeros of ' + m(v('f') + '(' + X + ') = ' + binom(1, -p) + binom(1, -q)) + '?</p>';
      right = pr(num(p), num(q)); wrongs = [pr(num(-p), num(-q)), pr(num(p), num(-q)), pr(num(-p), num(q))];
      steps = ['A zero makes ' + m(v('f') + '(' + X + ') = 0') + '. Set each factor equal to 0.', m(X + term(-p, '', false) + ' = 0') + ' → ' + m(X + ' = ' + num(p)) + '; ' + m(X + term(-q, '', false) + ' = 0') + ' → ' + m(X + ' = ' + num(q)) + '.'];
      desm = 'Type ' + m(Y + ' = ' + binom(1, -p) + binom(1, -q)) + ' and tap the ' + X + '-intercepts: ' + pt(Math.min(p, q), 0) + ' and ' + pt(Math.max(p, q), 0) + '.';
    } else if (L === 2) {
      var r1 = R.nz(-7, 7), r2 = R.nz(-7, 7); while (r1 === r2 || r1 === -r2) r2 = R.nz(-7, 7);
      stem = '<p>The zeros of a quadratic function ' + v('f') + ' are ' + num(r1) + ' and ' + num(r2) + '.</p><p>Which could be ' + v('f') + '?</p>';
      function fq(a, b) { return m(v('f') + '(' + X + ') = ' + binom(1, a) + binom(1, b)); }
      right = fq(-r1, -r2); wrongs = [fq(r1, r2), fq(-r1, r2), fq(r1, -r2)];
      steps = ['A zero at ' + m(X + ' = <i>c</i>') + ' gives the factor ' + m('(' + X + ' − <i>c</i>)') + '.', 'Zeros ' + num(r1) + ' and ' + num(r2) + ' give ' + m(binom(1, -r1)) + ' and ' + m(binom(1, -r2)) + '.'];
      desm = 'Type each choice and tap its ' + X + '-intercepts. Only ' + right + ' crosses at ' + num(r1) + ' and ' + num(r2) + '.';
    } else {
      var a, b, sq = R.chance(0.5);
      do { a = R.int(2, 5); b = R.nz(-9, 9); } while (G.gcd(a, b) !== 1);
      if (sq) { stem = '<p>Which statement about ' + m(v('f') + '(' + X + ') = ' + poly(a * a, 2 * a * b, b * b)) + ' is true?</p>';
        right = 'The zero is ' + m(frac(-b, a)) + ' because ' + m(v('f') + '(' + X + ') = (' + term(a, X, true) + term(b, '', false) + ')<sup>2</sup>') + '.';
        wrongs = ['The zeros are ' + m('±' + frac(Math.abs(b), a)) + ' because ' + m(v('f') + '(' + X + ') = ' + binom(a, -Math.abs(b)) + binom(a, Math.abs(b))) + '.', 'The zero is ' + m(frac(b, a)) + ' because ' + m(v('f') + '(' + X + ') = (' + term(a, X, true) + term(b, '', false) + ')<sup>2</sup>') + '.', 'The zeros are ' + m(num(a * a)) + ' and ' + m(num(b * b)) + ' because ' + m(v('f') + '(' + X + ') = ' + binom(a * a, b) + binom(1, b)) + '.'];
        steps = [m(poly(a * a, 2 * a * b, b * b)) + ' is a perfect square: ' + m('(' + term(a, X, true) + term(b, '', false) + ')<sup>2</sup>') + '.', 'Set ' + m(term(a, X, true) + term(b, '', false) + ' = 0') + ': ' + m(X + ' = ' + frac(-b, a)) + '. It is the only zero.'];
        desm = 'Type ' + m(Y + ' = ' + poly(a * a, 2 * a * b, b * b)) + '. The vertex touches the ' + X + '-axis at ' + pt(-b / a, 0) + ': one zero.';
      } else { var c2 = R.nz(-7, 7); while (c2 * a === -b) c2 = R.nz(-7, 7);
        stem = '<p>Which statement about ' + m(v('f') + '(' + X + ') = ' + poly(a, b + a * c2, b * c2)) + ' is true?</p>';
        right = 'The zeros are ' + m(frac(-b, a)) + ' and ' + m(num(-c2)) + ' because ' + m(v('f') + '(' + X + ') = ' + binom(a, b) + binom(1, c2)) + '.';
        wrongs = ['The zeros are ' + m(frac(b, a)) + ' and ' + m(num(c2)) + ' because ' + m(v('f') + '(' + X + ') = ' + binom(a, b) + binom(1, c2)) + '.', 'The zeros are ' + m(num(-b)) + ' and ' + m(num(-c2)) + ' because ' + m(v('f') + '(' + X + ') = ' + binom(1, b) + binom(a, c2)) + '.', 'The zeros are ' + m(frac(-c2, a)) + ' and ' + m(num(-b)) + ' because ' + m(v('f') + '(' + X + ') = ' + binom(a, c2) + binom(1, b)) + '.'];
        steps = ['Factor: ' + m(poly(a, b + a * c2, b * c2) + ' = ' + binom(a, b) + binom(1, c2)) + ' (multiply it out to check).', 'Zeros: ' + m(term(a, X, true) + term(b, '', false) + ' = 0') + ' → ' + m(X + ' = ' + frac(-b, a)) + '; ' + m(X + term(c2, '', false) + ' = 0') + ' → ' + m(X + ' = ' + num(-c2)) + '.'];
        desm = 'Type ' + m(Y + ' = ' + poly(a, b + a * c2, b * c2)) + ' and tap the ' + X + '-intercepts: ' + num(Math.round(-b / a * 1000) / 1000) + ' and ' + num(-c2) + '.'; }
    }
    var extra7 = L === 3 ? ['The zeros are ' + m(num(a)) + ' and ' + m(num(b)) + ' because ' + m(v('f') + '(' + X + ')') + ' has ' + m('<i>a</i> = ' + a) + '.', 'The function has no real zeros because ' + m(v('f') + '(0) = ' + num(sq ? b * b : 1)) + '.', 'The zeros are ' + m(frac(b, a)) + ' and ' + m(num(a)) + ' because the factors are ' + m(binom(a, -b)) + ' and ' + m(binom(1, -a)) + '.'] : [pr(num(p || 1), num(-(q || 1) * 2)), pr(num(0), num(1))];
    var ch = mc(R, right, wrongs, extra7);
    return { se: 'A.7B', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key(ch),
      hint: 'Zeros are the ' + X + '-values that make a factor equal 0.', steps: steps, desmos: [desm] };
  }

  /* E19 · A.6C · quadratic function from its graph (MC) */
  function e19(R, L) {
    var a = L === 3 ? R.pick([-1, 2, -2, 0.5]) : (L === 2 ? R.pick([1, -1]) : 1), h = R.nz(-4, 4), k = R.int(-5, 4);
    if (a < 0 && k < 0) k = -k + 1; if (a > 0 && k > 3) k = -k;
    var B = -2 * a * h, Cc = a * h * h + k, std = L >= 2;
    function vf(aa, hh, kk) { return m(v('h') + '(' + X + ') = ' + (aa === 1 ? '' : aa === -1 ? MINUS : num(aa)) + '(' + X + term(-hh, '', false) + ')<sup>2</sup>' + term(kk, '', false)); }
    function sf(aa, bb, cc) { return m(v('h') + '(' + X + ') = ' + poly(aa, bb, cc)); }
    var right = std ? sf(a, B, Cc) : vf(a, h, k);
    var wrongs = std ? [sf(a, -B, Cc), sf(-a, -B, -Cc), sf(a, B, k)] : [vf(a, -h, k), vf(a, h, -k), vf(a, k, h)];
    var ch = mc(R, right, wrongs, std ? [sf(a, -B, -Cc), sf(a, B, Cc + 2)] : [vf(a, -h, -k), vf(-a, h, k)]);
    return {
      se: 'A.6C', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: { graph: { x: [-8, 8], y: [-8, 8], fns: [{ f: function (x) { return a * (x - h) * (x - h) + k; } }], pts: [{ x: h, y: k }, { x: h + 1, y: a + k }, { x: h - 1, y: a + k }], alt: 'Parabola with vertex ' + h + ', ' + k } },
      stem: '<p>The graph of quadratic function ' + v('h') + ' is shown.</p><p>Which function best represents ' + v('h') + '?</p>', key: key(ch),
      hint: 'Read the vertex' + (L === 3 ? ' and how far the graph rises or falls 1 unit from it (that is ' + m('<i>a</i>') + ')' : '') + '. Use vertex form, then expand if needed.',
      steps: ['Vertex: ' + pt(h, k) + '. One unit to either side, the graph is at ' + Y + ' = ' + num(a + k) + ', so ' + m('<i>a</i> = ' + num(a + k) + ' − (' + num(k) + ') = ' + num(a)) + '.',
        'Vertex form: ' + vf(a, h, k) + '.', std ? 'Expand: ' + m((a === 1 ? '' : a === -1 ? MINUS : num(a)) + '(' + poly(1, -2 * h, h * h) + ')' + term(k, '', false) + ' = ' + poly(a, B, Cc)) + '.' : 'That is the answer.'],
      desmos: ['Type each answer choice.', 'The right one has its vertex at ' + pt(h, k) + ' and passes through ' + pt(h + 1, a + k) + '.']
    };
  }

  /* E20 · A.8B · predict with a quadratic regression (MC) */
  function e20(R, L) {
    var C = R.pick([{ s: 'An experiment recorded the speed of a car, ' + X + ', in miles per hour, and its gas mileage, ' + Y + ', in miles per gallon.', h1: 'Speed, ' + X, h2: 'Miles per Gallon, ' + Y, xs: [20, 30, 35, 40, 50, 60], a: -0.012, h: 45, k: 30.5, ask: 'the miles per gallon when the speed is', xp: [55, 65, 25] },
                    { s: 'A ball was thrown. The table shows its height, ' + Y + ', in feet, ' + X + ' seconds after it was thrown.', h1: 'Time, ' + X, h2: 'Height, ' + Y, xs: [0, 0.5, 1, 1.5, 2, 2.5], a: -16, h: 1.4, k: 38, ask: 'the height of the ball, in feet, at', xp: [2.75, 1.25, 0.75] }]);
    var a = C.a * (1 + R.int(-10, 10) / 100), h = C.h + R.int(-2, 2) * (C.h > 10 ? 1 : 0.05), k = C.k + R.int(-3, 3) * (C.h > 10 ? 0.3 : 1);
    var ys = C.xs.map(function (x) { return Math.round((a * (x - h) * (x - h) + k + R.int(-3, 3) * (C.h > 10 ? 0.1 : 0.4)) * 10) / 10; });
    /* least squares y = p x² + q x + r */
    var S = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], T = [0, 0, 0];
    C.xs.forEach(function (x, i) { var row = [x * x, x, 1]; for (var u = 0; u < 3; u++) { T[u] += row[u] * ys[i]; for (var w = 0; w < 3; w++) S[u][w] += row[u] * row[w]; } });
    function solve3(M, b) { M = M.map(function (r, i) { return r.concat([b[i]]); }); for (var c = 0; c < 3; c++) { var p = c; for (var r = c + 1; r < 3; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; var t = M[c]; M[c] = M[p]; M[p] = t; for (r = 0; r < 3; r++) if (r !== c) { var f = M[r][c] / M[c][c]; for (var cc = c; cc < 4; cc++) M[r][cc] -= f * M[c][cc]; } } return [M[0][3] / M[0][0], M[1][3] / M[1][1], M[2][3] / M[2][2]]; }
    var co = solve3(S, T), xp = L === 3 ? C.xp[0] : R.pick(C.xp.slice(1).concat([C.xp[0]]));
    var pred = Math.round((co[0] * xp * xp + co[1] * xp + co[2]) * 10) / 10;
    /* linear regression prediction as a distractor */
    var n = C.xs.length, mx = C.xs.reduce(function (s, x) { return s + x; }, 0) / n, my = ys.reduce(function (s, y) { return s + y; }, 0) / n, sxy = 0, sxx = 0;
    C.xs.forEach(function (x, i) { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) * (x - mx); });
    var lin = Math.round((my + sxy / sxx * (xp - mx)) * 10) / 10;
    var ch = mc(R, num(pred), [num(lin), num(Math.round((pred + Math.max(3, Math.abs(pred) * 0.3)) * 10) / 10), num(ys[ys.length - 1])], [num(Math.round((pred - 4) * 10) / 10), num(Math.round(k * 10) / 10)]);
    return {
      se: 'A.8B', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stim: '<p style="margin-top:0">' + C.s + '</p>' + table(C.h1, C.h2, C.xs.map(function (x, i) { return [x, ys[i]]; })),
      stem: '<p>A quadratic function can be used to model the data. Which value best estimates ' + C.ask + ' ' + num(xp) + (C.h > 10 ? ' miles per hour' : ' seconds') + '?</p>', key: key(ch),
      hint: 'Use a quadratic regression, ' + m(Y + '<sub>1</sub> ~ <i>a</i>' + X + '<sub>1</sub><sup>2</sup> + <i>b</i>' + X + '<sub>1</sub> + <i>c</i>') + ', then evaluate at ' + m(X + ' = ' + num(xp)) + '.',
      steps: ['Quadratic regression: about ' + m(Y + ' = ' + num(Math.round(co[0] * 10000) / 10000) + X + '<sup>2</sup>' + term(Math.round(co[1] * 1000) / 1000, X, false) + term(Math.round(co[2] * 100) / 100, '', false)) + '.',
        'Substitute ' + m(X + ' = ' + num(xp)) + ': about ' + num(pred) + '.', 'A linear model gives about ' + num(lin) + ', which ignores the curve, so it is not the best estimate.'],
      desmos: ['Tap + and choose table. Enter the data from the table in ' + m(X + '<sub>1</sub>') + ' and ' + m(Y + '<sub>1</sub>') + '.', DS.reg('Quadratic', 'about ' + m(Y + ' = ' + num(Math.round(co[0] * 10000) / 10000) + X + '<sup>2</sup>' + term(Math.round(co[1] * 1000) / 1000, X, false) + term(Math.round(co[2] * 100) / 100, '', false))), 'To predict at ' + m(X + ' = ' + num(xp)) + (xp > C.xs[C.xs.length - 1] ? ' (beyond the data)' : '') + ', tap ⋮ → <b>Export as custom regression</b>, then type ' + m('<i>a</i>(' + num(xp) + ')<sup>2</sup> + <i>b</i>(' + num(xp) + ') + <i>c</i>') + ' on a new line: about ' + num(pred) + '. (You can also tap the curve at ' + m(X + ' = ' + num(xp)) + '.)']
    };
  }

  /* E21 · A.6A · domain and range of part of a parabola (multiselect, 2) */
  function e21(R, L) {
    var a = R.pick([1, -1]), h = R.int(-2, 2), k = a > 0 ? R.int(-4, 0) : R.int(0, 4), x1, x2;
    var f = function (x) { return a * (x - h) * (x - h) + k; };
    do {
      if (L === 1) { x1 = h; x2 = h + R.int(2, 3); } else { x1 = h - R.int(1, 3); x2 = h + R.int(1, 3); if (x2 - h === h - x1) x2++; }
    } while (Math.abs(f(x1)) > 7 || Math.abs(f(x2)) > 7 || x2 > 6);
    var ff = f, ys = [f(x1), f(x2), L === 1 ? f(x1) : k];
    var lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys), yEnd = [Math.min(f(x1), f(x2)), Math.max(f(x1), f(x2))];
    function d(p, q, w) { return 'The ' + w + ' is the set of all real numbers greater than or equal to ' + num(p) + ' and less than or equal to ' + num(q) + '.'; }
    var correct = [d(x1, x2, 'domain'), d(lo, hi, 'range')];
    var wrong = [d(lo, hi, 'domain'), d(x1, x2, 'range'), (yEnd[0] !== lo || yEnd[1] !== hi) ? d(yEnd[0], yEnd[1], 'range') : 'The range is the set of all real numbers.', 'The domain is the set of all real numbers.'];
    var seen = {}, all = correct.slice(); correct.forEach(function (c) { seen[c] = 1; });
    wrong.forEach(function (w) { if (!seen[w] && all.length < 6) { seen[w] = 1; all.push(w); } });
    if (all.length < 6) all.push('The range is the set of all real numbers less than or equal to ' + num(hi + 1) + '.');
    all = R.shuffle(all);
    var ans = [all.indexOf(correct[0]), all.indexOf(correct[1])].sort();
    return {
      se: 'A.6A', cat: 4, type: 'multi', pts: 2, limit: 2,
      stim: { graph: { x: [-6, 6], y: [-8, 8], fns: [{ f: f, dom: [x1, x2] }], pts: [{ x: x1, y: f(x1) }, { x: x2, y: f(x2) }], alt: 'Part of a parabola from x = ' + x1 + ' to x = ' + x2 } },
      stem: '<p>Part of a quadratic function is graphed. It starts and stops at the points shown.</p><p>Which statements about the domain and range of the part shown are true?</p>',
      direct: 'Select TWO correct answers.', choices: all, answer: ans, key: ans.map(G.letter).join(' and ') + '.',
      hint: 'Domain: from the leftmost ' + X + ' to the rightmost ' + X + '. Range: from the lowest point to the highest point, which may be the vertex, not an endpoint.',
      steps: ['Endpoints: ' + pt(x1, f(x1)) + ' and ' + pt(x2, f(x2)) + '. Domain: ' + m(num(x1) + ' ≤ ' + X + ' ≤ ' + num(x2)) + '.',
        L === 1 ? 'The graph goes from one endpoint to the other: range ' + m(num(lo) + ' ≤ ' + Y + ' ≤ ' + num(hi)) + '.' : 'The vertex ' + pt(h, k) + ' is between the endpoints, so it is the ' + (a > 0 ? 'lowest' : 'highest') + ' point. Range: ' + m(num(lo) + ' ≤ ' + Y + ' ≤ ' + num(hi)) + '.'],
      desmos: [DS.plot([[x1, f(x1)], [x2, f(x2)], [h, k]]) + ' (the two endpoints and the vertex)', 'The domain is the ' + X + '-values from ' + num(x1) + ' to ' + num(x2) + '. For the range, use the lowest and highest ' + Y + '-values of those points: ' + num(lo) + ' to ' + num(hi) + '.']
    };
  }

  /* E22 · A.7C · transformations of x²: equation or vertex (MC) */
  function e22(R, L) {
    var h = R.nz(-5, 5), k = R.nz(-6, 6), right, wrongs, stem, steps;
    function g(aa, hh, kk) { return m(v('g') + '(' + X + ') = ' + (aa === 1 ? '' : aa === -1 ? MINUS : num(aa)) + '(' + X + term(-hh, '', false) + ')<sup>2</sup>' + term(kk, '', false)); }
    if (L === 1) {
      stem = '<p>The graph of ' + m(v('f') + '(' + X + ') = ' + X + '<sup>2</sup>') + ' is translated ' + Math.abs(h) + ' unit' + (Math.abs(h) > 1 ? 's' : '') + ' ' + (h > 0 ? 'right' : 'left') + ' and ' + Math.abs(k) + ' unit' + (Math.abs(k) > 1 ? 's' : '') + ' ' + (k > 0 ? 'up' : 'down') + ' to create ' + v('g') + '.</p><p>Which function represents ' + v('g') + '?</p>';
      right = g(1, h, k); wrongs = [g(1, -h, k), g(1, h, -k), g(1, k, h)];
      steps = ['Left/right goes inside, with the opposite sign: ' + m('(' + X + term(-h, '', false) + ')<sup>2</sup>') + '.', 'Up/down goes outside: ' + m(term(k, '', false)) + '.', 'So ' + right + '.'];
    } else {
      var a = L === 2 ? R.pick([2, 3, -1]) : R.pick([-2, -3, 0.5, -0.5]);
      var words = (a < 0 ? 'reflected across the ' + X + '-axis, ' : '') + (Math.abs(a) !== 1 ? 'vertically ' + (Math.abs(a) > 1 ? 'stretched' : 'compressed') + ' by a factor of ' + num(Math.abs(a)) + ', ' : '') + 'and translated ' + Math.abs(h) + ' ' + (h > 0 ? 'right' : 'left') + ' and ' + Math.abs(k) + ' ' + (k > 0 ? 'up' : 'down');
      stem = '<p>The graph of ' + m(v('f') + '(' + X + ') = ' + X + '<sup>2</sup>') + ' is ' + words + ' to create the graph of ' + v('g') + '.</p><p>Which function represents ' + v('g') + '?</p>';
      right = g(a, h, k); wrongs = [g(-a, h, k), g(a, -h, k), g(1 / a, h, k)];
      if (Math.abs(a) === 1) wrongs[2] = g(a, h, -k);
      steps = [(a < 0 ? 'Reflect: the ' + m('<i>a</i>') + '-value is negative. ' : '') + (Math.abs(a) !== 1 ? (Math.abs(a) > 1 ? 'Stretch' : 'Compress') + ' by ' + num(Math.abs(a)) + ': ' : '') + m('<i>a</i> = ' + num(a)) + '.', 'Translation: ' + m('<i>h</i> = ' + num(h)) + ' (inside, opposite sign), ' + m('<i>k</i> = ' + num(k)) + ' (outside).', 'So ' + right + '.'];
    }
    var ch = mc(R, right, wrongs, [g(1, -h, -k)]);
    return { se: 'A.7C', cat: 4, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key(ch),
      hint: 'Vertex form ' + m(Y + ' = <i>a</i>(' + X + ' − <i>h</i>)<sup>2</sup> + <i>k</i>') + ': ' + m('<i>a</i>') + ' stretches or flips, ' + m('<i>h</i>') + ' moves left/right, ' + m('<i>k</i>') + ' moves up/down.', steps: steps,
      desmos: ['Type ' + m(Y + ' = ' + X + '<sup>2</sup>') + ' and your answer.', 'The vertex should be at ' + pt(h, k) + ' and the shape should match the description.'] };
  }

  /* E23 · A.9A · domain and range of an exponential function (inline, 2) */
  function e23(R, L) {
    var a = R.pick([2, 3, 4, 5, 6, 10, 20, 0.5]), b = R.pick([2, 3, 4, 0.5, 0.25, 1.5, 0.2]), k = L === 1 ? 0 : R.nz(-6, 6);
    if (L === 3 && R.chance(0.5)) a = -a;
    var dOpts = R.shuffle(['all real numbers', 'x ≥ 0', 'x &gt; 0', 'x ≥ ' + num(a)]);
    var rr = a > 0 ? 'y &gt; ' + num(k) : 'y &lt; ' + num(k);
    var rOpts = R.shuffle([rr, a > 0 ? 'y ≥ ' + num(k) : 'y ≤ ' + num(k), a > 0 ? 'y &lt; ' + num(k) : 'y &gt; ' + num(k), 'all real numbers']);
    var fx = (a === 1 ? '' : num(a)) + '(' + num(b) + ')<sup>' + X + '</sup>' + term(k, '', false);
    return {
      se: 'A.9A', cat: 5, type: 'inline', pts: 2,
      stem: '<p>Consider the function ' + m(v('f') + '(' + X + ') = ' + fx) + '.</p><p>The domain of ' + v('f') + ' is {{0}}, and the range of ' + v('f') + ' is {{1}}.</p>',
      menus: [dOpts, rOpts], answer: [dOpts.indexOf('all real numbers'), rOpts.indexOf(rr)],
      key: 'Domain: all real numbers. Range: ' + m(rr.replace('y', Y)) + '.',
      hint: 'Any ' + X + ' can be an exponent. The graph levels off at its horizontal asymptote, ' + m(Y + ' = ' + num(k)) + ', but never reaches it.',
      steps: ['Domain: you can raise ' + num(b) + ' to any power, so all real numbers.',
        m(num(Math.abs(a)) + '(' + num(b) + ')<sup>' + X + '</sup>') + ' is always positive' + (a < 0 ? ', so ' + m(num(a) + '(' + num(b) + ')<sup>' + X + '</sup>') + ' is always negative' : '') + '. It gets close to 0 but never equals 0.',
        k ? 'Adding ' + num(k) + ' moves everything ' + (k > 0 ? 'up' : 'down') + ', so the outputs are ' + (a > 0 ? 'greater' : 'less') + ' than ' + num(k) + '.' : 'So the outputs are ' + (a > 0 ? 'greater' : 'less') + ' than 0.',
        'Range: ' + m(rr.replace('y', Y)) + ' (not ' + (a > 0 ? '≥' : '≤') + ', because the asymptote is never reached).'],
      desmos: ['Type ' + m(Y + ' = ' + fx) + ' and ' + m(Y + ' = ' + num(k)) + '.', 'Zoom out: the curve gets close to ' + m(Y + ' = ' + num(k)) + ' but never touches it, and it extends left and right forever.']
    };
  }

  /* E24 · A.9D · horizontal asymptote (MC) */
  function e24(R, L) {
    var a = R.pick([3, 8, 16, 25, 40]), b = R.pick([0.75, 0.5, 2, 1.5, 3]), k = L === 1 ? 0 : R.nz(-9, 9);
    var fx = Y + ' = ' + num(a) + '(' + num(b) + ')<sup>' + X + '</sup>' + term(k, '', false);
    var right = m(Y + ' = ' + num(k));
    var ch = mc(R, right, [m(Y + ' = ' + num(a)), m(X + ' = ' + num(k)), m(Y + ' = ' + num(a + k))], [m(Y + ' = ' + num(b)), m(X + ' = 0'), m(Y + ' = ' + num(-a)), m(Y + ' = 1')]);
    return {
      se: 'A.9D', cat: 5, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer,
      stem: '<p>What is the equation of the asymptote of the graph of ' + m(fx) + '?</p>', key: key(ch),
      hint: 'The exponential part, ' + m(num(a) + '(' + num(b) + ')<sup>' + X + '</sup>') + ', gets closer and closer to 0. What is left?',
      steps: ['As ' + X + ' goes ' + (b > 1 ? 'left' : 'right') + ', ' + m(num(a) + '(' + num(b) + ')<sup>' + X + '</sup>') + ' approaches 0.', 'Then ' + Y + ' approaches ' + m('0' + term(k, '', false) + ' = ' + num(k)) + '.', 'The horizontal asymptote is ' + right + '. (' + num(a + k) + ' is the ' + Y + '-intercept, not the asymptote.)'],
      desmos: ['Type ' + m(fx) + ' and zoom out.', 'Trace to the ' + (b > 1 ? 'left' : 'right') + ': the ' + Y + '-values level off at ' + num(k) + '.']
    };
  }

  /* E25 · A.9C · write an exponential model (MC) */
  function e25(R, L) {
    var right, wrongs, stem, steps, desm;
    function f(a, b, e) { return m(Y + ' = ' + num(a) + '(' + b + ')<sup>' + (e || X) + '</sup>'); }
    if (L === 1) {
      var a = R.pick([20, 50, 100, 200, 500]), b = R.pick([2, 3]);
      stem = '<p>A colony starts with ' + a + ' bacteria and ' + (b === 2 ? 'doubles' : 'triples') + ' every hour.</p><p>Which function gives the number of bacteria, ' + Y + ', after ' + X + ' hours?</p>';
      right = f(a, num(b)); wrongs = [f(b, num(a)), m(Y + ' = ' + num(a) + ' + ' + b + X), m(Y + ' = ' + num(a * b) + X)];
      steps = ['Starting amount: ' + m('<i>a</i> = ' + a) + '.', (b === 2 ? 'Doubling' : 'Tripling') + ' means multiplying by ' + b + ' each hour: ' + m('<i>b</i> = ' + b) + '.', 'So ' + right + '.'];
      desm = 'Type ' + m(Y + ' = ' + a + '(' + b + ')<sup>' + X + '</sup>') + ' and tap ' + m(X + ' = 0, 1, 2') + ': ' + [a, a * b, a * b * b].join(', ') + '.';
    } else if (L === 2) {
      var P = R.int(4, 40) * 100, rp = R.pick([3, 4, 6, 8, 12, 15]), grow = R.chance(0.5), bb = grow ? 1 + rp / 100 : 1 - rp / 100;
      stem = '<p>' + (grow ? 'A town’s population is ' + P.toLocaleString('en-US') + ' and grows by ' + rp + '% each year.' : 'A machine is worth $' + P.toLocaleString('en-US') + ' and loses ' + rp + '% of its value each year.') + '</p><p>Which function models ' + (grow ? 'the population' : 'its value') + ', ' + Y + ', after ' + X + ' years?</p>';
      right = f(P, num(bb)); wrongs = [f(P, num(grow ? 1 - rp / 100 : 1 + rp / 100)), f(P, num(rp / 100)), f(P, num(rp))];
      steps = ['Start: ' + m('<i>a</i> = ' + num(P)) + '.', (grow ? 'Growing ' + rp + '%: keep 100% and add ' + rp + '%, so ' : 'Losing ' + rp + '%: keep ' + (100 - rp) + '%, so ') + m('<i>b</i> = ' + num(bb)) + '.', 'Model: ' + right + '.'];
      desm = 'Type ' + m(Y + ' = ' + P + '(' + num(bb) + ')<sup>' + X + '</sup>') + ' and tap ' + m(X + ' = 1') + ': ' + num(P * bb) + ', which is ' + rp + '% ' + (grow ? 'more' : 'less') + ' than ' + num(P) + '.';
    } else {
      var a3 = R.pick([8, 12, 20, 25, 40]), half = R.pick([2, 3, 5]), up = R.chance(0.5);
      stem = '<p>' + (up ? 'A population of ' + a3 + ' insects doubles every ' + half + ' days.' : 'A ' + a3 + '-milligram sample of a substance loses half its mass every ' + half + ' days.') + '</p><p>Which function gives the amount, ' + Y + ', after ' + X + ' days?</p>';
      var e = F(X, half);
      right = f(a3, up ? '2' : F(1, 2), e); wrongs = [f(a3, up ? '2' : F(1, 2), half + X), f(a3, num(up ? 2 * half : 0.5 * half)), f(a3, up ? F(1, 2) : '2', e)];
      steps = ['Start: ' + m('<i>a</i> = ' + a3) + '.', 'Every ' + half + ' days the amount is multiplied by ' + (up ? '2' : F(1, 2)) + '. The number of ' + half + '-day periods in ' + X + ' days is ' + m(F(X, half)) + '.', 'So ' + right + '. Check: at ' + m(X + ' = ' + half) + ', ' + Y + ' = ' + num(up ? a3 * 2 : a3 / 2) + '.'];
      desm = 'Type ' + m(Y + ' = ' + a3 + '(' + (up ? '2' : '1/2') + ')<sup>' + X + '/' + half + '</sup>') + ' and tap ' + m(X + ' = ' + half) + ': ' + num(up ? a3 * 2 : a3 / 2) + '.';
    }
    var ch = mc(R, right, wrongs);
    return { se: 'A.9C', cat: 5, type: 'mc', pts: 1, choices: ch.choices, answer: ch.answer, stem: stem, key: key(ch),
      hint: 'Exponential model: ' + m(Y + ' = <i>a</i>(<i>b</i>)<sup>' + X + '</sup>') + '. ' + m('<i>a</i>') + ' is the start; ' + m('<i>b</i>') + ' is what you multiply by each period.', steps: steps, desmos: [desm] };
  }

  window.STAARBank = window.STAARBank || {};
  window.STAARBank.extra = [e01, e02, e03, e04, e05, e06, e07, e08, e09, e10, e11, e12, e13, e14, e15, e16, e17, e18, e19, e20, e21, e22, e23, e24, e25];
})();
