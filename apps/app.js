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
