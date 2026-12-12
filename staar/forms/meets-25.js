/* STAAR Algebra I practice · MEETS · 25 questions · 30 points.
   The 25 question templates live in banks/meets.js (shared with meets-50).
   Every test code builds a different test; see that file for the blueprint. */
STAAR.need(['banks/meets.js'], function () {
  var SLOTS = window.STAARBank.meets;
  STAAR.form({
    id: 'meets-25', tier: 'meets', title: 'Meets · 25 questions',
    generate: function (R) { return SLOTS.map(function (fn) { return fn(R); }); },
    slots: SLOTS
  });
});
