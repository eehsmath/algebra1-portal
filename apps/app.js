/* Practice apps — header link to STAAR-style practice for the skill on
   screen. The app writes "TEKS A.12C" into #seTag whenever the skill
   changes; this keeps the link pointed at that skill. */
(function () {
  function sync() {
    var tag = document.getElementById('seTag'), link = document.getElementById('staarLink');
    if (!tag || !link) return;
    var m = /A\.\d+[A-Z]/.exec(tag.textContent || '');
    if (!m) { link.hidden = true; return; }
    var title = (document.getElementById('seTitle') || {}).textContent || '';
    link.hidden = false;
    link.href = '../staar/test.html?practice=' + encodeURIComponent(m[0]) + (title ? '&title=' + encodeURIComponent(title) : '');
    link.setAttribute('aria-label', 'STAAR-style practice for ' + m[0] + (title ? ' ' + title : ''));
  }
  function start() {
    var tag = document.getElementById('seTag');
    sync();
    if (tag && window.MutationObserver) new MutationObserver(sync).observe(tag, { childList: true, characterData: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* Focus layout: show each question-type toggle row in the title row so the
   problem gets the space. The rows stay where the app builds them (inside
   #prompt, so the app's own wiring by id keeps working); we only tag them
   and place them with CSS, and reserve room in the title row. */
(function () {
  function rowFor(seg, prompt) {
    var best = seg, row = seg.parentElement;
    while (row && row !== prompt) {
      var other = (row.textContent || '').length - (seg.textContent || '').length;
      if (other > 24 || row.querySelectorAll('.drSeg,.drTog').length > 2 || row.querySelector('input,.given,svg,canvas,table')) break;
      best = row; row = row.parentElement;
    }
    return best;
  }
  /* A given that sits on its own line gets the big treatment; one in the
     middle of a sentence stays text-sized so the sentence still reads. */
  function sib(n, dir) {
    n = dir < 0 ? n.previousSibling : n.nextSibling;
    while (n && n.nodeType === 3 && !/\S/.test(n.nodeValue)) n = dir < 0 ? n.previousSibling : n.nextSibling;
    return n;
  }
  function wordy(n, dir) {
    if (!n) return false;
    if (n.nodeType === 3) return /[A-Za-z0-9(]/.test(n.nodeValue);
    if (n.nodeType !== 1 || n.tagName === 'BR') return false;
    var d = getComputedStyle(n).display;
    return d.indexOf('inline') === 0 && !n.classList.contains('given') && /\S/.test(n.textContent);
  }
  /* a long expression shrinks to stay on one line instead of wrapping */
  function fitGivens(prompt) {
    Array.prototype.forEach.call(prompt.querySelectorAll('.given.givenBig'), function (g) {
      var room = prompt.clientWidth - 4, fs = parseFloat(getComputedStyle(g).fontSize), guard = 0;
      while (g.offsetWidth > room && fs > 22 && guard++ < 40) { fs -= 2; g.style.fontSize = fs + 'px'; }
    });
  }
  function sizeGivens(prompt) {
    /* givens side by side (like the two equations of a system) share one size */
    var groups = [];
    Array.prototype.forEach.call(prompt.querySelectorAll('.given'), function (g) {
      var p = sib(g, -1), last = groups[groups.length - 1];
      if (last && p && p === last[last.length - 1]) last.push(g); else groups.push([g]);
    });
    groups.forEach(function (gr) {
      var big = !wordy(sib(gr[0], -1), -1) && !wordy(sib(gr[gr.length - 1], 1), 1);
      gr.forEach(function (g) { g.classList.toggle('givenBig', big); g.style.fontSize = ''; });
    });
    fitGivens(prompt);
  }
  /* Graphs go in a figure column beside the question on wide screens.
     The grids are display-only pictures, so moving them changes nothing
     about how the question works. */
  function figFor(svg, prompt) {
    var best = svg, row = svg.parentElement;
    while (row && row !== prompt) {
      if (row.querySelector('input,select,button,.given,.drSeg,.drTog') || row.querySelectorAll('svg.grid').length > 1) break;
      var other = (row.textContent || '').length - (svg.textContent || '').length;
      if (other > 80 && !row.classList.contains('graphRow')) break;
      best = row; row = row.parentElement;
    }
    return best;
  }
  function figures(prompt, main, wide) {
    var col = main.querySelector('.figCol');
    if (!col) { col = document.createElement('div'); col.className = 'figCol'; main.appendChild(col); }
    var svgs = wide ? prompt.querySelectorAll('svg.grid') : [];
    if (!svgs.length) {
      col.innerHTML = ''; main.classList.remove('hasFig'); main.classList.remove('figTable'); return;
    }
    col.innerHTML = '';
    Array.prototype.forEach.call(svgs, function (g) { col.appendChild(figFor(g, prompt)); });
    main.classList.add('hasFig');
    main.classList.toggle('figTable', !!col.querySelector('table'));
    fitFig();
    /* the graph now sits to the left, so "the graph below" would mislead */
    var w = document.createTreeWalker(prompt, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) {
      if (/\b(graph|grid|graphs|graphed)\b[^.?!]{0,40}?\bbelow\b/i.test(t.nodeValue))
        t.nodeValue = t.nodeValue.replace(/(\b(?:graph|grid|graphs|graphed)\b[^.?!]{0,40}?)\bbelow\b/gi, '$1at left');
    }
  }
  /* fit the graph into what is left of the screen above the action bar */
  function fitFig() {
    var main = document.querySelector('.main'), col = main && main.querySelector('.figCol'), bar = main && main.querySelector('.btnRow');
    if (!col || !main.classList.contains('hasFig')) return;
    var top = col.getBoundingClientRect().top + window.scrollY;
    var room = window.innerHeight - top - (bar ? bar.offsetHeight : 70) - 48;
    var n = col.querySelectorAll('svg').length || 1;
    main.style.setProperty('--figMax', Math.max(300, Math.floor(room / n)) + 'px');
  }
  window.addEventListener('resize', fitFig);
  var busy = false;
  function place() {
    if (busy) return;
    var prompt = document.getElementById('prompt'), main = document.querySelector('.main'), head = document.querySelector('.seHead');
    if (!prompt || !main || !head) return;
    busy = true;
    try { figures(prompt, main, window.matchMedia('(min-width: 1000px)').matches); } finally { setTimeout(function () { busy = false; }, 0); }
    sizeGivens(prompt);
    var rows = [];
    Array.prototype.forEach.call(prompt.querySelectorAll('.drSeg,.drTog'), function (seg) {
      var r = rowFor(seg, prompt);
      if (rows.indexOf(r) < 0) rows.push(r);
    });
    /* setting bars the app builds inside the answer area (e.g. the domain &
       range graph-type picker) */
    var aa = document.getElementById('answerArea');
    if (aa) Array.prototype.forEach.call(aa.querySelectorAll('.drCtl'), function (r) {
      if (r.querySelector('.drSeg,.drTog') && rows.indexOf(r) < 0) rows.push(r);
    });
    var wide = window.matchMedia('(min-width: 1000px)').matches;
    var top = head.offsetTop, w = 0;
    rows.forEach(function (r) {
      r.classList.toggle('liftRow', wide);
      r.style.top = wide ? top + 'px' : '';
      if (wide) { top += r.offsetHeight + 6; w = Math.max(w, r.offsetWidth); }
    });
    main.style.setProperty('--liftW', wide && rows.length ? (w + 20) + 'px' : '0px');
    main.style.setProperty('--liftH', wide && rows.length ? (top - head.offsetTop) + 'px' : '0px');
  }
  /* feedback, hint and steps live together in one help stack */
  function helpStack() {
    var main = document.querySelector('.main'), btn = main && main.querySelector('.btnRow');
    if (!main || !btn || main.querySelector('.helpCol')) return;
    var col = document.createElement('div'); col.className = 'helpCol';
    Array.prototype.forEach.call(main.querySelectorAll(':scope > .fb, :scope > .note, :scope > .stepsBox'), function (n) { col.appendChild(n); });
    main.insertBefore(col, btn);
    function check() {
      var on = Array.prototype.some.call(col.children, function (n) {
        return n.offsetHeight > 0 && /\S/.test(n.textContent || '');
      });
      if (main.classList.contains('hasHelp') !== on) {
        main.classList.toggle('hasHelp', on);
        var pr = document.getElementById('prompt'); if (pr) fitGivens(pr);
      }
    }
    new MutationObserver(check).observe(col, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style'] });
    check();
  }
  function start() {
    var prompt = document.getElementById('prompt');
    if (!prompt || !window.MutationObserver) return;
    helpStack();
    place();
    new MutationObserver(place).observe(prompt, { childList: true });
    var aa = document.getElementById('answerArea');
    if (aa) new MutationObserver(place).observe(aa, { childList: true });
    window.addEventListener('resize', place);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
