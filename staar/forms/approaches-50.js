/* STAAR Algebra I practice · APPROACHES · 50 questions · 59 points.
   The approaches 25-question bank (banks/approaches.js) plus the second-half bank
   (banks/extra.js) at level 1. Together: categories 10/11/13/10/6,
   59 points. Every test code builds a different test. */
STAAR.need(['banks/approaches.js', 'banks/extra.js'], function () {
  var CORE = window.STAARBank.approaches, EXTRA = window.STAARBank.extra, LEVEL = 1;
  STAAR.form({
    id: 'approaches-50', tier: 'approaches', title: 'Approaches · 50 questions',
    generate: function (R) {
      return CORE.map(function (fn) { return fn(R); }).concat(EXTRA.map(function (fn) { return fn(R, LEVEL); }));
    },
    slots: CORE.concat(EXTRA)
  });
});
