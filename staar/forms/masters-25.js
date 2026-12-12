/* STAAR Algebra I practice · MASTERS · 25 questions · 30 points.
   Templates: banks/masters.js. Every test code builds a different test. */
STAAR.need(['banks/masters.js'], function () {
  var SLOTS = window.STAARBank.masters;
  STAAR.form({
    id: 'masters-25', tier: 'masters', title: 'Masters · 25 questions',
    generate: function (R) { return SLOTS.map(function (fn) { return fn(R); }); },
    slots: SLOTS
  });
});
