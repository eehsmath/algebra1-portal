/* STAAR Algebra I practice · MASTERS · 50 questions · 59 points.
   The masters 25-question bank (banks/masters.js) plus the second-half bank
   (banks/extra.js) at level 3. Together: categories 10/11/13/10/6,
   59 points. Every test code builds a different test. */
STAAR.need(['banks/masters.js', 'banks/extra.js'], function () {
  var CORE = window.STAARBank.masters, EXTRA = window.STAARBank.extra, LEVEL = 3;
  STAAR.form({
    id: 'masters-50', tier: 'masters', title: 'Masters · 50 questions',
    generate: function (R) {
      return CORE.map(function (fn) { return fn(R); }).concat(EXTRA.map(function (fn) { return fn(R, LEVEL); }));
    },
    slots: CORE.concat(EXTRA)
  });
});
