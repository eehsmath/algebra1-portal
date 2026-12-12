/* STAAR Algebra I practice · MEETS · 50 questions · 59 points.
   The meets 25-question bank (banks/meets.js) plus the second-half bank
   (banks/extra.js) at level 2. Together: categories 10/11/13/10/6,
   59 points. Every test code builds a different test. */
STAAR.need(['banks/meets.js', 'banks/extra.js'], function () {
  var CORE = window.STAARBank.meets, EXTRA = window.STAARBank.extra, LEVEL = 2;
  STAAR.form({
    id: 'meets-50', tier: 'meets', title: 'Meets · 50 questions',
    generate: function (R) {
      return CORE.map(function (fn) { return fn(R); }).concat(EXTRA.map(function (fn) { return fn(R, LEVEL); }));
    },
    slots: CORE.concat(EXTRA)
  });
});
