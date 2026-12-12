/* =====================================================================
   STAAR Algebra I practice · MEETS · 25 questions · 30 points
   ---------------------------------------------------------------------
   Original items modeled on the Meets STAAR Blitz packet (two-step,
   mostly in context, every STAAR item type).
   Blueprint (reporting categories 1-5): 5 / 5 / 7 / 5 / 3 items.
   The 10 lowest-performing readiness SEs (2021-2025) each appear once:
   A.11B (6), A.3D (7), A.5C (12), A.7C (4), A.6A (9), A.9C (5),
   A.2I (8), A.5A (3), A.2A (15), A.8A (13).
   Note for Desmos directions: the Texas STAAR calculator does not allow
   defining functions like C(n) = …, so directions always use y and x.
   ===================================================================== */
(function () {
  var F = SM.frac, R = SM.rad;
  var x = '<i>x</i>', y = '<i>y</i>', t = '<i>t</i>', n = '<i>n</i>';
  function m(s) { return '<span class="m">' + s + '</span>'; }
  function sys(a, b) { return '<span class="m" style="display:inline-block;border-left:2px solid currentColor;padding-left:8px;line-height:1.6">' + a + '<br>' + b + '</span>'; }

  var mHalf3 = F('−3', '2'), pHalf3 = F('3', '2'), m23 = F('−2', '3');

  STAAR.form({
    id: 'meets-25',
    tier: 'meets',
    title: 'Meets · 25 questions',
    items: [

      /* 1 */ {
        id: 'm25-01', se: 'A.12B', cat: 1, type: 'mc', pts: 1,
        stem: '<p>The function ' + m('<i>C</i>(' + n + ') = 45 + 12.5' + n) + ' gives the total cost, in dollars, to rent a kayak for ' + n + ' hours.</p><p>What is ' + m('<i>C</i>(6)') + ', and what does it represent?</p>',
        choices: [
          m('<i>C</i>(6) = 345') + '; it costs $345 to rent a kayak for 6 hours.',
          m('<i>C</i>(6) = 120') + '; it costs $120 to rent a kayak for 6 hours.',
          m('<i>C</i>(6) = 120') + '; it costs $120 to rent 6 kayaks for 1 hour.',
          m('<i>C</i>(6) = 75') + '; it costs $75 for each of the 6 hours.'
        ],
        answer: 1,
        key: 'B. ' + m('<i>C</i>(6) = 120') + '; it costs $120 to rent a kayak for 6 hours.',
        hint: 'C(6) means: put 6 in for n.',
        steps: [
          'Substitute 6 for ' + n + ': ' + m('<i>C</i>(6) = 45 + 12.5(6)') + '.',
          'Multiply first: ' + m('12.5(6) = 75') + '. Then add: ' + m('45 + 75 = 120') + '.',
          n + ' is the number of hours and <i>C</i> is the total cost, so $120 is the cost for 6 hours.'
        ],
        desmos: [
          'The STAAR calculator can’t use function names like <i>C</i>(' + n + '), so type ' + m(y + ' = 45 + 12.5' + x) + '.',
          'Tap the line where ' + m(x + ' = 6') + ', or type ' + m('45 + 12.5·6') + ' on a new line. Both give 120.'
        ]
      },

      /* 2 */ {
        id: 'm25-02', se: 'A.3B', cat: 2, type: 'mc', pts: 1,
        stim: '<p style="margin-top:0">A truck driver recorded how many miles were left on a trip after driving for different numbers of hours. The relationship is linear.</p>' +
          '<table class="data"><thead><tr><th scope="col">Time Driving (hours)</th><th scope="col">Miles Left</th></tr></thead><tbody>' +
          '<tr><td>2</td><td>410</td></tr><tr><td>5</td><td>275</td></tr><tr><td>8</td><td>140</td></tr><tr><td>11</td><td>5</td></tr></tbody></table>',
        stem: '<p>What is the rate of change of the miles left with respect to time, and what does it represent?</p>',
        choices: [
          m('45') + '; the driver has 45 more miles left each hour.',
          m('−135') + '; the driver has 135 fewer miles left each hour.',
          m('−45') + '; the driver has 45 fewer miles left each hour.',
          m('−' + F('1', '45')) + '; the driver drives 1 mile every 45 hours.'
        ],
        answer: 2,
        key: 'C. ' + m('−45') + '; the driver has 45 fewer miles left each hour.',
        hint: 'Rate of change = change in miles left ÷ change in hours.',
        steps: [
          'Use two rows, (2, 410) and (5, 275).',
          'Change in miles left: ' + m('275 − 410 = −135') + '. Change in hours: ' + m('5 − 2 = 3') + '.',
          'Rate of change: ' + m(F('−135', '3') + ' = −45') + ' miles per hour.',
          'It is negative, so the miles left go down by 45 every hour.'
        ],
        desmos: [
          'Tap + and choose table. Enter the times in the ' + m(x + '<sub>1</sub>') + ' column and the miles left in the ' + m(y + '<sub>1</sub>') + ' column.',
          'On a new line type ' + m(y + '<sub>1</sub> ~ <i>m</i>' + x + '<sub>1</sub> + <i>b</i>') + '. Desmos shows ' + m('<i>m</i> = −45') + ', the rate of change.'
        ]
      },

      /* 3 */ {
        id: 'm25-03', se: 'A.5A', cat: 3, type: 'eq', pts: 1,
        stem: '<p>What value of ' + x + ' makes this equation true?</p><p style="text-align:center">' + m('3(2' + x + ' − 5) + 4 = 2' + x + ' + 9') + '</p>',
        direct: 'Type your answer in the box.',
        answer: { kind: 'num', value: 5 },
        key: m(x + ' = 5'),
        hint: 'Distribute the 3 first, then get the ' + x + '-terms on one side.',
        steps: [
          'Distribute: ' + m('6' + x + ' − 15 + 4 = 2' + x + ' + 9') + '.',
          'Combine like terms: ' + m('6' + x + ' − 11 = 2' + x + ' + 9') + '.',
          'Subtract ' + m('2' + x) + ' from both sides: ' + m('4' + x + ' − 11 = 9') + '.',
          'Add 11: ' + m('4' + x + ' = 20') + ', so ' + m(x + ' = 5') + '.',
          'Check: ' + m('3(10 − 5) + 4 = 19') + ' and ' + m('2(5) + 9 = 19') + '.'
        ],
        desmos: [
          'Type each side as its own line: ' + m(y + ' = 3(2' + x + ' − 5) + 4') + ' and ' + m(y + ' = 2' + x + ' + 9') + '.',
          'Tap where the two lines cross: (5, 19). The ' + x + '-value, 5, is the solution.'
        ]
      },

      /* 4 */ {
        id: 'm25-04', se: 'A.7C', cat: 4, type: 'mc', pts: 1,
        stem: '<p>The graph of ' + m('<i>f</i>(' + x + ') = ' + x + '<sup>2</sup>') + ' is transformed to create the graph of ' + m('<i>g</i>(' + x + ') = (' + x + ' + 3)<sup>2</sup> − 2') + '.</p><p>Which describes the transformation from the graph of <i>f</i> to the graph of <i>g</i>?</p>',
        choices: [
          'A translation 3 units right and 2 units down',
          'A translation 3 units left and 2 units up',
          'A translation 3 units right and 2 units up',
          'A translation 3 units left and 2 units down'
        ],
        answer: 3,
        key: 'D. A translation 3 units left and 2 units down',
        hint: 'Inside the parentheses works the opposite way: ' + m(x + ' + 3') + ' moves the graph left.',
        steps: [
          'Vertex form is ' + m('<i>a</i>(' + x + ' − <i>h</i>)<sup>2</sup> + <i>k</i>') + '. Write ' + m(x + ' + 3') + ' as ' + m(x + ' − (−3)') + ', so ' + m('<i>h</i> = −3') + ': left 3.',
          m('<i>k</i> = −2') + ': down 2.',
          'The vertex moves from (0, 0) to (−3, −2).'
        ],
        desmos: [
          'Type ' + m(y + ' = ' + x + '<sup>2</sup>') + ' and ' + m(y + ' = (' + x + ' + 3)<sup>2</sup> − 2') + '.',
          'Tap each vertex: (0, 0) and (−3, −2). The graph moved 3 left and 2 down.'
        ]
      },

      /* 5 */ {
        id: 'm25-05', se: 'A.9C', cat: 5, type: 'mc', pts: 1,
        stem: '<p>A town has a population of 18,000. The population is expected to grow by 3% each year.</p><p>Which function best models the population, ' + m('<i>p</i>(' + t + ')') + ', after ' + t + ' years?</p>',
        choices: [
          m('<i>p</i>(' + t + ') = 18,000(0.97)<sup>' + t + '</sup>'),
          m('<i>p</i>(' + t + ') = 18,000(1.03)<sup>' + t + '</sup>'),
          m('<i>p</i>(' + t + ') = 18,000(1.3)<sup>' + t + '</sup>'),
          m('<i>p</i>(' + t + ') = 18,000(0.03)<sup>' + t + '</sup>')
        ],
        answer: 1,
        key: 'B. ' + m('<i>p</i>(' + t + ') = 18,000(1.03)<sup>' + t + '</sup>'),
        hint: 'Growing by r% means multiplying by 1 + r each year.',
        steps: [
          'An exponential model is ' + m(y + ' = <i>a</i>·<i>b</i><sup>' + t + '</sup>') + '. The starting amount is ' + m('<i>a</i> = 18,000') + '.',
          'Growing by 3% means keeping 100% and adding 3%: ' + m('<i>b</i> = 1 + 0.03 = 1.03') + '.',
          '0.97 would be a 3% decrease, and 1.3 would be a 30% increase.'
        ],
        desmos: [
          'Type ' + m(y + ' = 18000(1.03)<sup>' + x + '</sup>') + '. Use the wrench to make the window large enough (for example, ' + y + ' up to 30,000).',
          'Tap the curve at ' + m(x + ' = 1') + ': 18,540. That is 18,000 plus 540, and 540 is 3% of 18,000.'
        ]
      },

      /* 6 */ {
        id: 'm25-06', se: 'A.11B', cat: 1, type: 'dnd', pts: 2,
        stem: '<p>Which expression is equivalent to ' + m('(4' + x + '<sup>5</sup>' + y + '<sup>−2</sup>)(3' + x + '<sup>−2</sup>' + y + '<sup>6</sup>)') + '?</p>',
        direct: 'Drag the correct number into each box. Not all numbers will be used.',
        template: '<span class="m">{{0}} <i>x</i>{{1:sup}} <i>y</i>{{2:sup}}</span>',
        tiles: ['7', '12', '3', '−10', '4', '8', '−3'],
        answer: ['12', '3', '4'],
        key: m('12' + x + '<sup>3</sup>' + y + '<sup>4</sup>'),
        hint: 'Multiply the numbers. When you multiply powers with the same base, add the exponents.',
        steps: [
          'Multiply the coefficients: ' + m('4 · 3 = 12') + '.',
          'Product of powers for ' + x + ': ' + m(x + '<sup>5</sup>·' + x + '<sup>−2</sup> = ' + x + '<sup>5 + (−2)</sup> = ' + x + '<sup>3</sup>') + '.',
          'For ' + y + ': ' + m(y + '<sup>−2</sup>·' + y + '<sup>6</sup> = ' + y + '<sup>−2 + 6</sup> = ' + y + '<sup>4</sup>') + '.',
          'The expression is ' + m('12' + x + '<sup>3</sup>' + y + '<sup>4</sup>') + '.'
        ],
        desmos: [
          'Check with numbers. Pick ' + m(x + ' = 2') + ' and ' + m(y + ' = 3') + '.',
          'Type ' + m('(4·2<sup>5</sup>·3<sup>−2</sup>)(3·2<sup>−2</sup>·3<sup>6</sup>)') + '. Desmos shows 7776.',
          'Type your answer the same way: ' + m('12·2<sup>3</sup>·3<sup>4</sup>') + ' = 7776. Same value, so they match.'
        ]
      },

      /* 7 */ {
        id: 'm25-07', se: 'A.3D', cat: 2, type: 'graph', pts: 1,
        stem: '<p>Graph the solution set of the inequality ' + m(x + ' + 2' + y + ' &gt; 6') + '.</p>',
        graph: { x: [-6, 6], y: [-6, 6], alt: 'Coordinate plane from negative 6 to 6 on both axes' },
        answer: { m: -0.5, b: 3, op: '>' },
        key: 'A dashed line through points such as (0, 3) and (4, 1), with the region above the line shaded.',
        hint: 'Get ' + y + ' by itself. &gt; or &lt; means a dashed line.',
        steps: [
          'Solve for ' + y + ': ' + m('2' + y + ' &gt; −' + x + ' + 6') + ', so ' + m(y + ' &gt; −' + F('1', '2') + x + ' + 3') + '.',
          'Plot the boundary line: ' + y + '-intercept 3, slope ' + m('−' + F('1', '2')) + '. Two points on the grid: (0, 3) and (4, 1).',
          'The symbol is &gt; (not ≥), so the line is dashed.',
          m(y + ' &gt;') + ' means shade above. Check (0, 0): ' + m('0 + 0 &gt; 6') + ' is false, so (0, 0) is not shaded.'
        ],
        desmos: [
          'Type ' + m(x + ' + 2' + y + ' &gt; 6') + ' exactly as written. Desmos draws the dashed line and shades the solutions.',
          'Tap the line to find points on it, such as (0, 3) and (4, 1). On the test grid: Graph 1, click those two points, set Line Type to dashed, then Solution Set and click the side Desmos shaded.'
        ]
      },

      /* 8 */ {
        id: 'm25-08', se: 'A.2I', cat: 3, type: 'mc', pts: 1,
        stem: '<p>Jada has only $5 bills and $10 bills in her wallet. She has 23 bills worth a total of $160.</p><p>Which system of equations can be used to find <i>f</i>, the number of $5 bills, and ' + t + ', the number of $10 bills?</p>',
        choices: [
          sys('<i>f</i> + ' + t + ' = 160', '5<i>f</i> + 10' + t + ' = 23'),
          sys('<i>f</i> + ' + t + ' = 23', '10<i>f</i> + 5' + t + ' = 160'),
          sys('<i>f</i> + ' + t + ' = 23', '5<i>f</i> + 10' + t + ' = 160'),
          sys('5<i>f</i> + ' + t + ' = 23', '<i>f</i> + 10' + t + ' = 160')
        ],
        answer: 2,
        key: 'C. ' + m('<i>f</i> + ' + t + ' = 23') + ' and ' + m('5<i>f</i> + 10' + t + ' = 160'),
        hint: 'One equation counts bills. The other adds up dollars.',
        steps: [
          'Count the bills: ' + m('<i>f</i> + ' + t + ' = 23') + '.',
          'Each $5 bill is worth 5 dollars, so the fives are worth ' + m('5<i>f</i>') + '. The tens are worth ' + m('10' + t) + '.',
          'Total value: ' + m('5<i>f</i> + 10' + t + ' = 160') + '.'
        ],
        desmos: [
          'Use ' + x + ' for <i>f</i> and ' + y + ' for ' + t + '. Type ' + m(x + ' + ' + y + ' = 23') + ' and ' + m('5' + x + ' + 10' + y + ' = 160') + '.',
          'Tap the intersection: (14, 9). 14 fives and 9 tens make 23 bills and $70 + $90 = $160, so the system works.'
        ]
      },

      /* 9 */ {
        id: 'm25-09', se: 'A.6A', cat: 4, type: 'inline', pts: 2,
        stim: { graph: { x: [-6, 6], y: [-6, 6], fns: [{ f: function (v) { return -(v + 1) * (v + 1) + 5; } }], alt: 'Downward parabola with vertex at negative 1, 5' },
                below: 'The graph of <i>h</i> continues without end in the directions shown.' },
        stem: '<p>The graph of quadratic function <i>h</i> is shown.</p><p>The domain of <i>h</i> is {{0}}, and the range of <i>h</i> is {{1}}.</p>',
        menus: [
          ['x ≤ −1', 'all real numbers', '−4 ≤ x ≤ 2', 'x ≥ −1'],
          ['y ≥ 5', 'y ≤ 5', 'all real numbers', 'y ≤ −1']
        ],
        answer: [1, 1],
        key: 'Domain: all real numbers. Range: ' + m(y + ' ≤ 5') + '.',
        hint: 'Domain is about ' + x + '-values (left and right). Range is about ' + y + '-values (up and down). Find the highest point.',
        steps: [
          'Domain: a parabola keeps going left and right forever, so every ' + x + '-value is used. The domain is all real numbers.',
          'Range: the parabola opens down, so the vertex (−1, 5) is the highest point.',
          'Every ' + y + '-value from 5 down is on the graph, so the range is ' + m(y + ' ≤ 5') + '.'
        ],
        desmos: [
          'Domain & Range tool: drag the ' + y + '-axis band so its top end sits at 5 (closed), and tap the bottom end until it shows an arrow. The readout says ' + m(y + ' ≤ 5') + '.',
          'In Desmos, type ' + m(y + ' = −(' + x + ' + 1)<sup>2</sup> + 5') + ' and tap the vertex: (−1, 5) is the maximum.',
          'Type ' + m(y + ' ≤ 5') + '. The shading covers the whole parabola, which confirms the range.'
        ]
      },

      /* 10 */ {
        id: 'm25-10', se: 'A.10E', cat: 1, type: 'mc', pts: 1,
        stem: '<p>Which expression is a factor of ' + m('2' + x + '<sup>2</sup> + 7' + x + ' − 15') + '?</p>',
        choices: [m('2' + x + ' − 3'), m(x + ' − 5'), m('2' + x + ' + 3'), m(x + ' − 3')],
        answer: 0,
        key: 'A. ' + m('2' + x + ' − 3'),
        hint: 'Find two numbers that multiply to ' + m('2(−15) = −30') + ' and add to 7.',
        steps: [
          m('<i>a</i>·<i>c</i> = 2(−15) = −30') + '. The numbers 10 and −3 multiply to −30 and add to 7.',
          'Split the middle term: ' + m('2' + x + '<sup>2</sup> + 10' + x + ' − 3' + x + ' − 15') + '.',
          'Group: ' + m('2' + x + '(' + x + ' + 5) − 3(' + x + ' + 5) = (2' + x + ' − 3)(' + x + ' + 5)') + '.'
        ],
        desmos: [
          'Type ' + m(y + ' = 2' + x + '<sup>2</sup> + 7' + x + ' − 15') + ' and tap the ' + x + '-intercepts: (−5, 0) and (1.5, 0).',
          'A zero at ' + m(x + ' = 1.5') + ' means ' + m('2' + x + ' − 3 = 0') + ', so ' + m('2' + x + ' − 3') + ' is a factor. (The zero at −5 gives ' + m(x + ' + 5') + '.)'
        ]
      },

      /* 11 */ {
        id: 'm25-11', se: 'A.3C', cat: 2, type: 'hot', pts: 1,
        stem: '<p>The graph of linear function <i>f</i> is shown.</p><p>Select the point on the graph that represents the zero of <i>f</i>.</p>',
        graph: { x: [-10, 10], y: [-10, 10], fns: [{ f: function (v) { return 2 / 3 * v - 4; } }], alt: 'Line rising from lower left to upper right with four selectable points' },
        hots: [{ id: 'A', x: -3, y: -6 }, { id: 'B', x: 0, y: -4 }, { id: 'C', x: 3, y: -2 }, { id: 'D', x: 6, y: 0 }],
        answer: 'D',
        key: 'The point (6, 0), where the line crosses the ' + x + '-axis.',
        hint: 'A zero is the ' + x + '-value that makes ' + m('<i>f</i>(' + x + ') = 0') + ': where the graph meets the ' + x + '-axis.',
        steps: [
          'The zero of a function is where ' + m('<i>f</i>(' + x + ') = 0') + ', so ' + y + ' is 0.',
          'Points with ' + m(y + ' = 0') + ' are on the ' + x + '-axis. The line crosses the ' + x + '-axis at (6, 0).',
          '(0, −4) is the ' + y + '-intercept, a common wrong choice.'
        ],
        desmos: [
          'The line goes through (0, −4) and (3, −2), so its slope is ' + F('2', '3') + '. Type ' + m(y + ' = ' + F('2', '3') + x + ' − 4') + '.',
          'Tap where the line crosses the ' + x + '-axis: (6, 0).'
        ]
      },

      /* 12 */ {
        id: 'm25-12', se: 'A.5C', cat: 3, type: 'mc', pts: 1,
        stem: '<p>A school theater sold 220 tickets to a play. Adult tickets cost $12 each, and student tickets cost $8 each. The theater collected $2,240 from ticket sales.</p><p>How many adult tickets were sold?</p>',
        choices: ['100', '120', '140', '280'],
        answer: 1,
        key: 'B. 120 adult tickets',
        hint: 'Write one equation for the number of tickets and one for the money.',
        steps: [
          'Let <i>a</i> be adult tickets and <i>s</i> student tickets: ' + m('<i>a</i> + <i>s</i> = 220') + ' and ' + m('12<i>a</i> + 8<i>s</i> = 2240') + '.',
          'From the first equation, ' + m('<i>s</i> = 220 − <i>a</i>') + '. Substitute: ' + m('12<i>a</i> + 8(220 − <i>a</i>) = 2240') + '.',
          m('4<i>a</i> + 1760 = 2240') + ', so ' + m('4<i>a</i> = 480') + ' and ' + m('<i>a</i> = 120') + '.',
          'Check: 120 adults and 100 students. ' + m('1440 + 800 = 2240') + '. (100 is the number of student tickets, a trap answer.)'
        ],
        desmos: [
          'Type ' + m(x + ' + ' + y + ' = 220') + ' and ' + m('12' + x + ' + 8' + y + ' = 2240') + '. Use the wrench to set both axes to about 0–300.',
          'Tap the intersection: (120, 100). ' + x + ' is adult tickets, so 120.'
        ]
      },

      /* 13 */ {
        id: 'm25-13', se: 'A.8A', cat: 4, type: 'mc', pts: 1,
        stem: '<p>What are the solutions to ' + m('2' + x + '<sup>2</sup> − 3' + x + ' − 9 = 0') + '?</p>',
        choices: [
          m(x + ' = −' + pHalf3 + ' and ' + x + ' = 3'),
          m(x + ' = ' + pHalf3 + ' and ' + x + ' = −3'),
          m(x + ' = −9 and ' + x + ' = 2'),
          m(x + ' = −' + F('1', '2') + ' and ' + x + ' = 9')
        ],
        answer: 0,
        key: 'A. ' + m(x + ' = −' + pHalf3 + ' and ' + x + ' = 3'),
        hint: 'Factor, or use the quadratic formula on the reference sheet.',
        steps: [
          'Factor: ' + m('2' + x + '<sup>2</sup> − 3' + x + ' − 9 = (2' + x + ' + 3)(' + x + ' − 3)') + '.',
          'Set each factor to 0: ' + m('2' + x + ' + 3 = 0') + ' gives ' + m(x + ' = −' + pHalf3) + '; ' + m(x + ' − 3 = 0') + ' gives ' + m(x + ' = 3') + '.',
          'Or with the quadratic formula: ' + m(x + ' = ' + F('3 ± ' + R('9 + 72'), '4') + ' = ' + F('3 ± 9', '4')) + ', so 3 or −1.5.'
        ],
        desmos: [
          'Type ' + m(y + ' = 2' + x + '<sup>2</sup> − 3' + x + ' − 9') + '.',
          'Tap the ' + x + '-intercepts: (−1.5, 0) and (3, 0). −1.5 is the same as ' + m('−' + pHalf3) + '.'
        ]
      },

      /* 14 */ {
        id: 'm25-14', se: 'A.9D', cat: 5, type: 'mc', pts: 1,
        stim: { graph: { x: [-4, 6], y: [-2, 12], fns: [{ f: function (v) { return 4 * Math.pow(0.5, v); } }], pts: [{ x: 0, y: 4 }, { x: 1, y: 2 }, { x: -1, y: 8 }], alt: 'Decreasing exponential curve through (negative 1, 8), (0, 4) and (1, 2)' } },
        stem: '<p>The graph of exponential function <i>f</i> is shown.</p><p>Which statement about <i>f</i> is true?</p>',
        choices: [
          'The ' + y + '-intercept is 0.5, and <i>f</i> decreases as ' + x + ' increases.',
          'The ' + y + '-intercept is 4, and <i>f</i> increases as ' + x + ' increases.',
          'The graph of <i>f</i> crosses the ' + x + '-axis at ' + m(x + ' = 4') + '.',
          'The ' + y + '-intercept is 4, and <i>f</i> decreases as ' + x + ' increases.'
        ],
        answer: 3,
        key: 'D. The ' + y + '-intercept is 4, and <i>f</i> decreases as ' + x + ' increases.',
        hint: 'Find where the graph crosses the ' + y + '-axis, then read the graph from left to right.',
        steps: [
          'The ' + y + '-intercept is where ' + m(x + ' = 0') + ': the point (0, 4).',
          'Moving right, the ' + y + '-values go 8, 4, 2, … They get smaller, so <i>f</i> decreases.',
          'The curve gets close to the ' + x + '-axis but never touches it, so it has no ' + x + '-intercept.'
        ],
        desmos: [
          'The points (0, 4) and (1, 2) show it starts at 4 and halves each step. Type ' + m(y + ' = 4(0.5)<sup>' + x + '</sup>') + '.',
          'Tap the ' + y + '-axis crossing: (0, 4). Trace to the right: the ' + y + '-values shrink toward 0.'
        ]
      },

      /* 15 */ {
        id: 'm25-15', se: 'A.2A', cat: 3, type: 'mc', pts: 1,
        stem: '<p>A water tank holds 60 gallons. It drains at a constant rate of 4 gallons per minute until it is empty. The function ' + m('<i>w</i>(' + t + ') = 60 − 4' + t) + ' gives the number of gallons left after ' + t + ' minutes.</p><p>What is the domain of <i>w</i> in this situation?</p>',
        choices: [m('0 ≤ <i>w</i> ≤ 60'), m(t + ' ≥ 0'), m('0 ≤ ' + t + ' ≤ 15'), m('0 ≤ ' + t + ' ≤ 60')],
        answer: 2,
        key: 'C. ' + m('0 ≤ ' + t + ' ≤ 15'),
        hint: 'Domain uses ' + t + ', the minutes. When does the tank run out?',
        steps: [
          'The domain is the set of ' + t + '-values (minutes) that make sense.',
          'Time starts at ' + m(t + ' = 0') + '. The tank is empty when ' + m('60 − 4' + t + ' = 0') + ', so ' + m(t + ' = 15') + '.',
          'The domain is ' + m('0 ≤ ' + t + ' ≤ 15') + '. (' + m('0 ≤ <i>w</i> ≤ 60') + ' is the range.)'
        ],
        desmos: [
          'Type ' + m(y + ' = 60 − 4' + x) + ' and tap the ' + x + '-intercept: (15, 0). The tank is empty at 15 minutes.',
          'To see only the real situation, type ' + m(y + ' = 60 − 4' + x + ' {0 ≤ ' + x + ' ≤ 15}') + '.'
        ]
      },

      /* 16 */ {
        id: 'm25-16', se: 'A.4C', cat: 2, type: 'mc', pts: 1,
        stim: { graph: { x: [0, 10], y: [40, 100], ys: 10, xl: 'Hours Studied', yl: 'Test Score',
                         pts: [{ x: 1, y: 52 }, { x: 2, y: 53 }, { x: 3, y: 59 }, { x: 4, y: 60 }, { x: 5, y: 63 }, { x: 6, y: 68 }, { x: 7, y: 70 }, { x: 8, y: 74 }],
                         fns: [{ f: function (v) { return 3.2 * v + 48; }, dash: true }], alt: 'Scatterplot of hours studied and test scores with a dashed trend line' },
                below: 'The trend line is ' + m(y + ' = 3.2' + x + ' + 48') + '.' },
        stem: '<p>The scatterplot shows the number of hours, ' + x + ', some students studied and their test scores, ' + y + '. A trend line for the data is shown.</p><p>Based on the trend line, what is the predicted test score for a student who studies 9 hours?</p>',
        choices: ['28.8', '60.2', '182.4', '76.8'],
        answer: 3,
        key: 'D. 76.8',
        hint: 'Put 9 in for ' + x + ' in the trend line.',
        steps: [
          'Substitute ' + m(x + ' = 9') + ': ' + m(y + ' = 3.2(9) + 48') + '.',
          m('3.2(9) = 28.8') + ', and ' + m('28.8 + 48 = 76.8') + '.'
        ],
        desmos: [
          'Type ' + m(y + ' = 3.2' + x + ' + 48') + ' and tap the line at ' + m(x + ' = 9') + ', or type ' + m('3.2·9 + 48') + ' on a new line. Both give 76.8.'
        ]
      },

      /* 17 */ {
        id: 'm25-17', se: 'A.11A', cat: 1, type: 'mc', pts: 1,
        stem: '<p>Which expression is equivalent to ' + m(R('72' + x + '<sup>6</sup>')) + '? Assume ' + m(x + ' ≥ 0') + '.</p>',
        choices: [m('36' + x + '<sup>3</sup>' + R('2')), m('6' + x + '<sup>3</sup>' + R('2')), m('2' + x + '<sup>3</sup>' + R('6')), m('6' + x + '<sup>2</sup>' + R('2'))],
        answer: 1,
        key: 'B. ' + m('6' + x + '<sup>3</sup>' + R('2')),
        hint: 'Find the largest perfect square that divides 72.',
        steps: [
          m('72 = 36 · 2') + ', and ' + m(R('36') + ' = 6') + '.',
          m(R(x + '<sup>6</sup>') + ' = ' + x + '<sup>3</sup>') + ' because ' + m('(' + x + '<sup>3</sup>)<sup>2</sup> = ' + x + '<sup>6</sup>') + '. (Half the exponent, not a third.)',
          'So ' + m(R('72' + x + '<sup>6</sup>') + ' = 6' + x + '<sup>3</sup>' + R('2')) + '.'
        ],
        desmos: [
          'Type ' + m(y + ' = ' + R('72' + x + '<sup>6</sup>')) + ' and ' + m(y + ' = 6' + x + '<sup>3</sup>' + R('2')) + '.',
          'For ' + m(x + ' ≥ 0') + ' the two graphs are exactly the same curve. Try a wrong choice: it makes a different curve.'
        ]
      },

      /* 18 */ {
        id: 'm25-18', se: 'A.7A', cat: 4, type: 'grid', pts: 2,
        stem: '<p>Consider the function ' + m('<i>f</i>(' + x + ') = ' + x + '<sup>2</sup> − 2' + x + ' − 8') + '.</p><p>Is each statement about the graph of <i>f</i> true or false?</p>',
        direct: 'Select True or False for each statement.',
        corner: 'Statement',
        rows: [
          'The vertex is ' + m('(1, −9)') + '.',
          'The axis of symmetry is ' + m(x + ' = −1') + '.',
          'The zeros of <i>f</i> are −2 and 4.',
          'The ' + y + '-intercept is ' + m('(0, 8)') + '.'
        ],
        cols: ['True', 'False'],
        answer: [0, 1, 0, 1],
        key: 'True, False, True, False.',
        hint: 'Axis of symmetry: ' + m(x + ' = ' + F('−<i>b</i>', '2<i>a</i>')) + ' from the reference sheet.',
        steps: [
          'Axis of symmetry: ' + m(x + ' = ' + F('−(−2)', '2(1)') + ' = 1') + ', not −1. Statement 2 is false.',
          'Vertex: ' + m('<i>f</i>(1) = 1 − 2 − 8 = −9') + ', so (1, −9). Statement 1 is true.',
          'Zeros: ' + m(x + '<sup>2</sup> − 2' + x + ' − 8 = (' + x + ' − 4)(' + x + ' + 2)') + ', so 4 and −2. Statement 3 is true.',
          y + '-intercept: ' + m('<i>f</i>(0) = −8') + ', so (0, −8). Statement 4 is false.'
        ],
        desmos: [
          'Type ' + m(y + ' = ' + x + '<sup>2</sup> − 2' + x + ' − 8') + '.',
          'Tap the gray points: the vertex (1, −9), the ' + x + '-intercepts (−2, 0) and (4, 0), and the ' + y + '-intercept (0, −8).'
        ]
      },

      /* 19 */ {
        id: 'm25-19', se: 'A.2C', cat: 3, type: 'dnd', pts: 2,
        stem: '<p>A line passes through the points ' + m('(−2, 7)') + ' and ' + m('(4, −2)') + '.</p><p>Complete the equation of the line in slope-intercept form.</p>',
        direct: 'Drag the correct value into each box. Not all values will be used.',
        template: '<span class="m"><i>y</i> = </span>{{0}}<span class="m"><i>x</i> + </span>{{1}}',
        tiles: [mHalf3, pHalf3, m23, '4', '10', '−4'],
        answer: [mHalf3, '4'],
        key: m(y + ' = ' + mHalf3 + x + ' + 4'),
        hint: 'Find the slope first with the slope formula on the reference sheet.',
        steps: [
          'Slope: ' + m('<i>m</i> = ' + F('−2 − 7', '4 − (−2)') + ' = ' + F('−9', '6') + ' = ' + mHalf3) + '.',
          'Use (−2, 7) in ' + m(y + ' = <i>mx</i> + <i>b</i>') + ': ' + m('7 = ' + mHalf3 + '(−2) + <i>b</i> = 3 + <i>b</i>') + ', so ' + m('<i>b</i> = 4') + '.',
          'Check with (4, −2): ' + m(mHalf3 + '(4) + 4 = −6 + 4 = −2') + '.'
        ],
        desmos: [
          'Make a table with ' + m(x + '<sub>1</sub>') + ' = −2, 4 and ' + m(y + '<sub>1</sub>') + ' = 7, −2.',
          'Type ' + m(y + '<sub>1</sub> ~ <i>m</i>' + x + '<sub>1</sub> + <i>b</i>') + '. Desmos shows ' + m('<i>m</i> = −1.5') + ' (that is ' + mHalf3 + ') and ' + m('<i>b</i> = 4') + '.'
        ]
      },

      /* 20 */ {
        id: 'm25-20', se: 'A.3E', cat: 2, type: 'mc', pts: 1,
        stem: '<p>How does the graph of ' + m('<i>g</i>(' + x + ') = 3' + x) + ' compare to the graph of ' + m('<i>f</i>(' + x + ') = ' + x) + '?</p>',
        choices: [
          'The graph of <i>g</i> is steeper than the graph of <i>f</i>.',
          'The graph of <i>g</i> is less steep than the graph of <i>f</i>.',
          'The graph of <i>g</i> is the graph of <i>f</i> shifted up 3 units.',
          'The graph of <i>g</i> is the graph of <i>f</i> shifted right 3 units.'
        ],
        answer: 0,
        key: 'A. The graph of <i>g</i> is steeper than the graph of <i>f</i>.',
        hint: m('<i>g</i>(' + x + ') = 3·<i>f</i>(' + x + ')') + '. What happens to every ' + y + '-value?',
        steps: [
          m('<i>g</i>(' + x + ') = 3<i>f</i>(' + x + ')') + ' multiplies every ' + y + '-value by 3: a vertical stretch.',
          'The slope changes from 1 to 3, so <i>g</i> rises 3 units for every 1 unit right: steeper.',
          'Both lines still pass through (0, 0), so there is no shift.'
        ],
        desmos: [
          'Type ' + m(y + ' = ' + x) + ' and ' + m(y + ' = 3' + x) + '. Both go through (0, 0), and ' + m(y + ' = 3' + x) + ' climbs faster.'
        ]
      },

      /* 21 */ {
        id: 'm25-21', se: 'A.5B', cat: 3, type: 'mc', pts: 1,
        stem: '<p>Which values of ' + x + ' make the inequality ' + m('−3(' + x + ' − 4) ≥ 2' + x + ' − 8') + ' true?</p>',
        choices: [m(x + ' ≥ 4'), m(x + ' ≤ −4'), m(x + ' ≥ −4'), m(x + ' ≤ 4')],
        answer: 3,
        key: 'D. ' + m(x + ' ≤ 4'),
        hint: 'Distribute, then collect the ' + x + '-terms on one side. Flip the sign only if you divide by a negative.',
        steps: [
          'Distribute: ' + m('−3' + x + ' + 12 ≥ 2' + x + ' − 8') + '.',
          'Add ' + m('3' + x) + ' and add 8: ' + m('20 ≥ 5' + x) + '.',
          'Divide by 5 (positive, so no flip): ' + m('4 ≥ ' + x) + ', which is ' + m(x + ' ≤ 4') + '.',
          'Check ' + m(x + ' = 0') + ': ' + m('12 ≥ −8') + ' is true, and 0 is in ' + m(x + ' ≤ 4') + '.'
        ],
        desmos: [
          'Type ' + m(y + ' = −3(' + x + ' − 4)') + ' and ' + m(y + ' = 2' + x + ' − 8') + '. They cross at (4, 0).',
          'The first line is above the second (≥) to the left of ' + m(x + ' = 4') + ', so the solution is ' + m(x + ' ≤ 4') + '.'
        ]
      },

      /* 22 */ {
        id: 'm25-22', se: 'A.10D', cat: 1, type: 'mc', pts: 1,
        stem: '<p>A rectangle has a length of ' + m('(3' + x + ' − 4)') + ' units and a width of ' + m('(2' + x + ' + 5)') + ' units.</p><p>Which expression represents the area of the rectangle in square units?</p>',
        choices: [
          m('6' + x + '<sup>2</sup> − 20'),
          m('6' + x + '<sup>2</sup> + 23' + x + ' − 20'),
          m('6' + x + '<sup>2</sup> + 7' + x + ' − 20'),
          m('5' + x + ' + 1')
        ],
        answer: 2,
        key: 'C. ' + m('6' + x + '<sup>2</sup> + 7' + x + ' − 20'),
        hint: 'Area = length × width. Multiply every term by every term.',
        steps: [
          'Area = ' + m('(3' + x + ' − 4)(2' + x + ' + 5)') + '.',
          'Multiply: ' + m('6' + x + '<sup>2</sup> + 15' + x + ' − 8' + x + ' − 20') + '.',
          'Combine the middle terms: ' + m('6' + x + '<sup>2</sup> + 7' + x + ' − 20') + '.'
        ],
        desmos: [
          'Type ' + m(y + ' = (3' + x + ' − 4)(2' + x + ' + 5)') + ' and ' + m(y + ' = 6' + x + '<sup>2</sup> + 7' + x + ' − 20') + '.',
          'The second graph lands exactly on the first, so the expressions are equivalent.'
        ]
      },

      /* 23 */ {
        id: 'm25-23', se: 'A.6B', cat: 4, type: 'mc', pts: 1,
        stem: '<p>Which function is equivalent to ' + m('<i>f</i>(' + x + ') = 2(' + x + ' − 3)<sup>2</sup> + 1') + '?</p>',
        choices: [
          m('<i>f</i>(' + x + ') = 2' + x + '<sup>2</sup> − 12' + x + ' + 19'),
          m('<i>f</i>(' + x + ') = 2' + x + '<sup>2</sup> − 12' + x + ' + 10'),
          m('<i>f</i>(' + x + ') = 2' + x + '<sup>2</sup> + 19'),
          m('<i>f</i>(' + x + ') = 2' + x + '<sup>2</sup> − 6' + x + ' + 10')
        ],
        answer: 0,
        key: 'A. ' + m('<i>f</i>(' + x + ') = 2' + x + '<sup>2</sup> − 12' + x + ' + 19'),
        hint: 'Square the binomial first: ' + m('(' + x + ' − 3)<sup>2</sup> = (' + x + ' − 3)(' + x + ' − 3)') + '.',
        steps: [
          m('(' + x + ' − 3)<sup>2</sup> = ' + x + '<sup>2</sup> − 6' + x + ' + 9') + '.',
          'Multiply by 2: ' + m('2' + x + '<sup>2</sup> − 12' + x + ' + 18') + '. (Every term gets the 2, including the 9.)',
          'Add 1: ' + m('2' + x + '<sup>2</sup> − 12' + x + ' + 19') + '.'
        ],
        desmos: [
          'Type ' + m(y + ' = 2(' + x + ' − 3)<sup>2</sup> + 1') + ' and each choice. Only ' + m(y + ' = 2' + x + '<sup>2</sup> − 12' + x + ' + 19') + ' lands exactly on it.',
          'Quick check: both have the vertex (3, 1).'
        ]
      },

      /* 24 */ {
        id: 'm25-24', se: 'A.2D', cat: 3, type: 'mc', pts: 1,
        stem: '<p>The amount of money Lucia earns varies directly with the number of hours she works. She earns $114 for 12 hours of work.</p><p>How much will Lucia earn for 20 hours of work?</p>',
        choices: ['$122', '$152', '$190', '$240'],
        answer: 2,
        key: 'C. $190',
        hint: 'Find how much she earns per hour first.',
        steps: [
          'Direct variation: ' + m(y + ' = <i>k</i>' + x) + '. ' + m('<i>k</i> = ' + F('114', '12') + ' = 9.5') + ' dollars per hour.',
          m(y + ' = 9.5(20) = 190') + '.'
        ],
        desmos: [
          'Type ' + m('114/12') + ' to get 9.5. Then type ' + m(y + ' = 9.5' + x) + ' and tap the line at ' + m(x + ' = 20') + ': 190.'
        ]
      },

      /* 25 */ {
        id: 'm25-25', se: 'A.9B', cat: 5, type: 'multi', pts: 2, limit: 2,
        stem: '<p>The value of a car, in dollars, ' + t + ' years after it was bought is modeled by ' + m('<i>v</i>(' + t + ') = 24,000(0.85)<sup>' + t + '</sup>') + '.</p><p>Which statements are true?</p>',
        direct: 'Select TWO correct answers.',
        choices: [
          'The car was worth $24,000 when it was bought.',
          'The car loses 85% of its value each year.',
          'The car loses 15% of its value each year.',
          'The car loses the same number of dollars each year.',
          'The car’s value increases by 85% each year.'
        ],
        answer: [0, 2],
        key: 'A and C.',
        hint: 'In ' + m(y + ' = <i>a</i>·<i>b</i><sup>' + t + '</sup>') + ', <i>a</i> is the starting value. What percent does <i>b</i> = 0.85 keep?',
        steps: [
          m('<i>a</i> = 24,000') + ' is the value when ' + m(t + ' = 0') + ': A is true.',
          m('<i>b</i> = 0.85') + ' means the car keeps 85% each year, so it loses ' + m('100% − 85% = 15%') + ': C is true.',
          'Exponential decay loses the same percent, not the same dollar amount: $3,600 the first year, then $3,060.'
        ],
        desmos: [
          'Type ' + m(y + ' = 24000(0.85)<sup>' + x + '</sup>') + ' and set the window to about 0–30,000.',
          'Tap (0, 24000). Tap ' + m(x + ' = 1') + ': 20,400, a drop of 3,600 (15% of 24,000). Tap ' + m(x + ' = 2') + ': 17,340, a drop of 3,060, a different dollar amount.'
        ]
      }
    ]
  });
})();
