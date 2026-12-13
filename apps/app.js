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
  var moved = [], reworded = [];
  function putBack() {
    moved.forEach(function (m) { if (m.ph.parentNode) m.ph.parentNode.replaceChild(m.node, m.ph); });
    reworded.forEach(function (r) { if (r.t.parentNode) r.t.nodeValue = r.was; });
    moved = []; reworded = [];
  }
  function figures(prompt, main, wide) {
    var col = main.querySelector('.figCol');
    if (!col) { col = document.createElement('div'); col.className = 'figCol'; main.appendChild(col); }
    putBack();                          /* graphs return to the problem first */
    col.innerHTML = '';
    var svgs = wide ? prompt.querySelectorAll('svg.grid') : [];
    if (!svgs.length) { main.classList.remove('hasFig'); main.classList.remove('figTable'); return; }
    Array.prototype.forEach.call(svgs, function (g) {
      var node = figFor(g, prompt);
      if (!prompt.contains(node)) return;
      var ph = document.createComment('fig'); node.parentNode.replaceChild(ph, node);
      moved.push({ node: node, ph: ph }); col.appendChild(node);
    });
    main.classList.add('hasFig');
    main.classList.toggle('figTable', !!col.querySelector('table'));
    fitFig();
    /* the graph now sits to the left, so "the graph below" would mislead */
    var w = document.createTreeWalker(prompt, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) {
      if (/\b(graph|grid|graphs|graphed)\b[^.?!]{0,40}?\bbelow\b/i.test(t.nodeValue)) {
        reworded.push({ t: t, was: t.nodeValue });
        t.nodeValue = t.nodeValue.replace(/(\b(?:graph|grid|graphs|graphed)\b[^.?!]{0,40}?)\bbelow\b/gi, '$1at left');
      }
    }
  }

  /* fit the graph into what is left of the screen above the action bar */
  function fitFig() {
    var main = document.querySelector('.main'), col = main && main.querySelector('.figCol'), bar = main && main.querySelector('.btnRow');
    if (!col || !main.classList.contains('hasFig')) return;
    var top = col.getBoundingClientRect().top + window.scrollY;
    var room = window.innerHeight - top - (bar ? bar.offsetHeight : 60) - 30;
    var n = col.querySelectorAll('svg').length || 1;
    main.style.setProperty('--figMax', Math.max(200, Math.floor(room / n)) + 'px');
  }
  window.addEventListener('resize', fitFig);
  var busy = false;
  function place() {
    if (busy) return;
    var prompt = document.getElementById('prompt'), main = document.querySelector('.main'), head = document.querySelector('.seHead');
    if (!prompt || !main || !head) return;
    busy = true;
    /* lay out by the room the card really has (a docked calculator takes some) */
    var cw = main.clientWidth;
    main.classList.toggle('wide', cw >= 880); main.classList.toggle('wider', cw >= 1100);
    try { figures(prompt, main, cw >= 880); } finally { setTimeout(function () { busy = false; }, 0); }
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
    var wide = main.clientWidth >= 760;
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

/* Desmos in every practice app: the same Texas STAAR testing calculator the
   STAAR tests use, in a pop-up panel. Button in the action bar; the panel
   drags by its title bar, resizes from the corner, expands, and remembers
   where it was (and whether it was open) when the student changes skill.
   Closing only hides it, so work in Desmos survives while the page is open. */
(function () {
  var URL = 'https://www.desmos.com/testing/texas/graphing';
  var KEY = 'a1p.desmosPanel';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(st) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="2.5"/><rect x="7" y="5.5" width="10" height="4" rx="1"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/></svg>';

  function start() {
    var bar = document.querySelector('.btnRow');
    if (!bar || document.getElementById('dsBtn')) return;
    var st = load();

    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn dsBtn'; btn.id = 'dsBtn';
    btn.setAttribute('aria-pressed', 'false'); btn.setAttribute('aria-controls', 'dsPanel');
    btn.innerHTML = ICON + '<span>Desmos</span>';
    var next = document.getElementById('nextBtn');
    bar.insertBefore(btn, next ? next.nextSibling : null);

    var p = document.createElement('div');
    p.className = 'dsPanel'; p.id = 'dsPanel'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Desmos calculator');
    p.innerHTML =
      '<div class="dsHead"><b>Desmos &middot; Texas STAAR</b>' +
        '<a class="dsTips" href="../staar/ref/desmos-staar-tips.pdf" target="_blank" rel="noopener">Tricks (PDF)</a>' +
        '<span class="dsBtns"><button type="button" class="dsDock" aria-label="Dock calculator beside the problem" title="Dock beside the problem">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M14 4v16"/></svg></button>' +
        '<button type="button" class="dsMax" aria-label="Expand calculator" title="Expand">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></button>' +
        '<button type="button" class="dsX" aria-label="Close calculator" title="Close">&times;</button></span></div>' +
      '<iframe title="Desmos Texas STAAR testing calculator" allow="clipboard-write"></iframe>' +
      '<div class="dsGrip" aria-hidden="true"></div>';
    document.body.appendChild(p);
    var frame = p.querySelector('iframe'), head = p.querySelector('.dsHead'), grip = p.querySelector('.dsGrip');

    function clampBox() {
      if (p.classList.contains('max') || p.classList.contains('docked') || !p.style.left) return;
      var W = window.innerWidth, H = window.innerHeight;
      var w = Math.min(p.offsetWidth, W - 8), h = Math.min(p.offsetHeight, H - 8);
      p.style.width = w + 'px'; p.style.height = h + 'px';
      p.style.left = Math.max(0, Math.min(W - w, p.offsetLeft)) + 'px';
      p.style.top = Math.max(0, Math.min(H - 44, p.offsetTop)) + 'px';
    }
    function remember() {
      save({ open: p.classList.contains('show'), max: p.classList.contains('max'), docked: p.classList.contains('docked'),
             box: p.style.left ? [p.offsetLeft, p.offsetTop, p.offsetWidth, p.offsetHeight] : null });
    }
    /* docked = a column on the right; the app makes room for it, so the
       calculator never covers the problem or the Check button */
    function layout() {
      var dock = p.classList.contains('show') && p.classList.contains('docked') && !p.classList.contains('max') && window.innerWidth >= 900;
      document.body.classList.toggle('dsDocked', dock);
      window.dispatchEvent(new Event('resize'));
    }
    function setDock(on) {
      p.classList.toggle('docked', on);
      if (on) { p.style.left = p.style.top = p.style.width = p.style.height = p.style.right = ''; }
      layout(); remember();
    }
    function show(on) {
      p.classList.toggle('show', on); btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on && !frame.src) frame.src = URL;
      if (on) clampBox();
      layout(); remember();
    }
    p.querySelector('.dsDock').addEventListener('click', function () { if (p.classList.contains('max')) p.classList.remove('max'); setDock(true); });
    btn.addEventListener('click', function () { show(!p.classList.contains('show')); });
    p.querySelector('.dsX').addEventListener('click', function () { show(false); btn.focus(); });
    p.querySelector('.dsMax').addEventListener('click', function () { p.classList.toggle('max'); layout(); remember(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && p.classList.contains('show') && p.classList.contains('max')) { p.classList.remove('max'); layout(); remember(); } });

    function pin() {
      var r = p.getBoundingClientRect();
      p.style.right = 'auto'; p.style.bottom = 'auto';
      p.style.left = r.left + 'px'; p.style.top = r.top + 'px'; p.style.width = r.width + 'px'; p.style.height = r.height + 'px';
      return r;
    }
    var d = null;
    head.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button, a') || p.classList.contains('max')) return;
      var wasDocked = p.classList.contains('docked'), r;
      if (wasDocked) {
        /* float a little smaller, under the pointer */
        var w = Math.min(460, window.innerWidth - 40), h = Math.min(520, window.innerHeight - 60);
        p.classList.remove('docked'); layout();
        p.style.width = w + 'px'; p.style.height = h + 'px';
        p.style.left = Math.max(0, Math.min(window.innerWidth - w, e.clientX - w / 2)) + 'px'; p.style.top = Math.max(0, e.clientY - 18) + 'px';
      }
      r = pin(); d = { dx: e.clientX - r.left, dy: e.clientY - r.top };
      p.classList.add('busy'); head.setPointerCapture(e.pointerId); e.preventDefault();
    });
    head.addEventListener('pointermove', function (e) {
      if (!d) return;
      p.style.left = Math.min(window.innerWidth - 80, Math.max(0, e.clientX - d.dx)) + 'px';
      p.style.top = Math.min(window.innerHeight - 44, Math.max(0, e.clientY - d.dy)) + 'px';
    });
    function endDrag() { if (d || g) { d = null; g = null; p.classList.remove('busy'); remember(); } }
    head.addEventListener('pointerup', endDrag); head.addEventListener('pointercancel', endDrag);
    var g = null;
    grip.addEventListener('pointerdown', function (e) {
      if (p.classList.contains('docked')) return;
      e.preventDefault(); var r = pin(); g = { x: e.clientX, y: e.clientY, w: r.width, h: r.height };
      p.classList.add('busy'); grip.setPointerCapture(e.pointerId);
    });
    grip.addEventListener('pointermove', function (e) {
      if (!g) return;
      p.style.width = Math.max(300, Math.min(window.innerWidth - p.offsetLeft, g.w + e.clientX - g.x)) + 'px';
      p.style.height = Math.max(260, Math.min(window.innerHeight - p.offsetTop, g.h + e.clientY - g.y)) + 'px';
    });
    grip.addEventListener('pointerup', endDrag); grip.addEventListener('pointercancel', endDrag);
    window.addEventListener('resize', clampBox);

    var docked = st.docked !== false;            /* docked unless the student floated it */
    if (docked) p.classList.add('docked');
    else if (st.box) { p.style.left = st.box[0] + 'px'; p.style.top = st.box[1] + 'px'; p.style.width = st.box[2] + 'px'; p.style.height = st.box[3] + 'px'; p.style.right = 'auto'; }
    if (st.max) p.classList.add('max');
    if (st.open) show(true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
