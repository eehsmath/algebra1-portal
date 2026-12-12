/* STAAR Algebra I practice · APPROACHES · 25 questions · 30 points.
   Templates: banks/approaches.js. Every test code builds a different test. */
STAAR.need(['banks/approaches.js'], function () {
  var SLOTS = window.STAARBank.approaches;
  STAAR.form({
    id: 'approaches-25', tier: 'approaches', title: 'Approaches · 25 questions',
    generate: function (R) { return SLOTS.map(function (fn) { return fn(R); }); },
    slots: SLOTS
  });
});
