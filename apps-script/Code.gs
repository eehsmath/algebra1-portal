/* =====================================================================
   EEHS Algebra 1 Portal — Sync backend + teacher tools (Google Apps Script)
   ---------------------------------------------------------------------
   ONE FILE, SIX JOBS:

   1. SYNC BACKEND (doGet / doPost).
      The portal's browser code calls this to push/pull student progress.
      - doPost merges (never overwrites) incoming data into the row.
      - doGet returns the row's data with the teacher-typed name stamped in.

   2. TEACHER TOOLS (menu built by onOpen).
      A "Portal Tools" menu appears in the Sheet menubar. From it:
      - Sync names/classes/teachers from roster
      - Export / refresh Class Report tab
      - Reset an SE for one student
      - Reset a standard for one student
      - Reset one student completely
      - Clear an entire class
      - Set counts on one SE manually
      All destructive actions require a two-step type-to-confirm.

   3. TEACHER REPORT (doGet ?report=all).
      A read-only, bulk JSON endpoint for teacher-portal.html — the
      whole-roster web dashboard (Summary/Detail views, sort, filter by
      teacher/class period, CSV export). Same URL and deployment as the
      sync backend above, dispatched by the "report" query param — no
      separate Apps Script project. See handleTeacherReport_ /
      readRosterMap_ further down.

   4. TEACHER PORTAL: delete one item (doPost {action:'clearItem'}).
      Lets teacher-portal.html remove exactly one skill's data or one CRC
      practice-test log entry from a student's row, without touching
      anything else — the "×" buttons next to a module/test in the report's
      expanded detail view. Portal-aware, unlike job 2's menu tools. See
      handleClearItem_ further down. Deliberately has no passphrase/auth
      gate (can only delete data that already exists, keyed by an exact
      id/kind/key match); deleting a whole student's ROW is a job for
      editing the sheet directly, not this endpoint.

   5. STAAR PRACTICE TESTS (Algebra 1). The student blob carries two
      extra keys, both merged in mergeData_ below:
        staar        finished-attempt summaries, ~250-400 characters each,
                     kept per form as the best score plus the 3 most recent
                     (6 forms -> 24 attempts at most, ~10,000 characters).
        staarResume  one unfinished test; newest `at` wins. A
                     {cleared:true, at} tombstone marks it finished.
      The question-by-question answers never come here — they stay on the
      student's device — so a record cannot outgrow the 50,000-character
      cell limit. Portal Tools > "Check record sizes" shows the largest.

   6. TEACHER PASSWORD. The teacher tracker (job 3) and the delete-one-
      item tool (job 4) only answer when the request carries the teacher
      password. Set it from Portal Tools > "Set teacher password"; only a
      SHA-256 hash is stored (Script Properties), never the password.
      Until a password is set, job 3 keeps working the old open way so
      nothing breaks mid-update. Student syncing (job 1) never needs it.

   SHEET LAYOUT (tab named "Sheet1"):
     A: id        -> student's 6-digit ID (sync key)
     B: name      -> TEACHER-EDITED (or roster-synced). Portal reads and displays. Never overwritten by doPost/doGet.
     C: updated   -> ISO timestamp of last sync. Script-written.
     D: dataJSON  -> full progress blob. Script-written.
     E: class     -> TEACHER-EDITED (or roster-synced). Optional class tag (e.g. "3rd period"). Portal ignores it.
     F: teacher   -> TEACHER-EDITED (or roster-synced). Which teacher this student belongs to. Portal ignores
                     it; read by the Teacher Report (job 3) and by the roster-sync/Class Report tools (job 2).

   ROSTER TAB (tab named "Roster", optional but recommended):
     Header row: id | name | class | teacher
     One row per student. "Sync names/classes/teachers from roster" copies these into Sheet1 for any
     matching id — the Roster wins, but a BLANK Roster cell never overwrites an existing Sheet1 value.
     The Teacher Report (job 3) also reads this tab directly on every request, so the live web report is
     always current even between manual roster-sync runs.

   ---------------------------------------------------------------------
   REDEPLOY NOTE (important):
     After you EDIT this script you must publish the change, or students keep
     hitting the old code:
        Deploy > Manage deployments > (pencil/edit) > Version: New version > Deploy
     Do NOT use "New deployment" for edits — that creates a *different* URL
     and breaks the one pasted into portal.js (and teacher-portal.html, which
     uses this same URL). Same URL, new version.
   ===================================================================== */

var SHEET_NAME = 'Sheet1';
var TSI_SHEET_NAME = 'TSI';        // TSI student data — same column layout as Sheet1 (job 3b)
var CLASS_TAB  = 'Class Report';   // where the class export lands
var COL_ID = 0, COL_NAME = 1, COL_UPDATED = 2, COL_DATA = 3, COL_CLASS = 4; // 0-based
var COL_TEACHER = 5; // column F — added when the teacher column was added to the sheet

/* Every sync/report request now carries a `portal` tag ('algebra' | 'tsi').
   Anything missing or unrecognized (in particular every existing Algebra 1
   client, which has never sent this field) resolves to Sheet1 — so nothing
   that was already working changes behavior. */
function sheetNameForPortal_(portal) {
  return (portal === 'tsi') ? TSI_SHEET_NAME : SHEET_NAME;
}
function sheetForPortal_(portal) {
  var name = sheetNameForPortal_(portal);
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!sh) throw new Error('Sheet tab "' + name + '" not found.');
  return sh;
}

/* Back-compat alias for the teacher-menu tools (job 2) below, which are
   Algebra-1-only for now and always want Sheet1 regardless of any portal tag. */
function sheet_() {
  return sheetForPortal_('algebra');
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/* Find the 1-based row for an id, or -1. */
function findRow_(sheet, id) {
  var rows = sheet.getDataRange().getValues();
  var key = String(id).trim();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][COL_ID]).trim() === key) return i + 1;
  }
  return -1;
}

/* ================================================================== */
/*  SYNC BACKEND                                                       */
/* ================================================================== */

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);

    // Teacher-portal "delete one item" action — routed first, entirely
    // separate from the student self-sync path below (which always
    // identifies itself with body.code, never body.action).
    if (body.action === 'report' || body.action === 'clearItem' || body.action === 'checkKey') {
      var auth = checkTeacherKey_(body.teacherKey);
      if (!auth.ok) return json_({ ok: false, error: auth.error, auth: true });
      if (body.action === 'checkKey') return json_({ ok: true, passwordSet: auth.passwordSet });
      if (body.action === 'clearItem') return handleClearItem_(body);
      return handleTeacherReport_({ parameter: { portal: body.portal } });
    }

    var sheet = sheetForPortal_(body.portal);
    var id = String(body.code || '').trim();
    if (!/^\d{6}$/.test(id)) return json_({ ok: false, error: 'bad id' });

    var incoming = body.data || {};
    var rowIdx = findRow_(sheet, id);
    var now = new Date().toISOString();

    if (rowIdx === -1) {
      // First time we've seen this id. Name (B) and class (E) stay blank for the teacher.
      sheet.appendRow([id, '', now, JSON.stringify(incoming), '']);
      return json_({ ok: true, created: true });
    }

    // Merge incoming progress with what's already stored (no count regressions).
    var storedJSON = sheet.getRange(rowIdx, COL_DATA + 1).getValue();
    var stored = {};
    try { stored = JSON.parse(storedJSON) || {}; } catch (err) { stored = {}; }
    var merged = mergeData_(stored, incoming);

    // Write updated + dataJSON only. Columns B (name) and E (class) are left untouched.
    sheet.getRange(rowIdx, COL_UPDATED + 1).setValue(now);
    sheet.getRange(rowIdx, COL_DATA + 1).setValue(JSON.stringify(merged));
    return json_({ ok: true, merged: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/* ================================================================== */
/*  TEACHER PORTAL: delete one item                                    */
/*  ------------------------------------------------------------------ */
/*  Removes exactly one skill's data (body.kind === 'skill', body.key   */
/*  ...also one STAAR practice-test attempt: body.kind === 'staar',     */
/*  body.key is that attempt's `t` timestamp.                           */
/*  is the skill id, e.g. 'A.2C' or 'GSR.4') or one CRC practice-test    */
/*  log entry (body.kind === 'test', body.key is that entry's `t`       */
/*  timestamp) from one student's row — nothing else in the row is      */
/*  touched. Portal-aware (body.portal picks Algebra 1 vs TSI), unlike   */
/*  the Algebra-1-only menu reset tools above.                          */
/*                                                                       */
/*  Deliberately has no passphrase/auth gate: the sheet itself is the   */
/*  real source of truth a teacher can always inspect directly, this    */
/*  endpoint can only ever delete data that already exists keyed by an  */
/*  exact id/kind/key match (no bulk or wildcard delete), and a whole-  */
/*  row delete — the actually destructive case — is handled by editing  */
/*  the sheet directly instead, not through this endpoint at all.       */
/* ================================================================== */
function handleClearItem_(body) {
  try {
    var sheet = sheetForPortal_(body.portal);
    var id = String(body.id || '').trim();
    if (!/^\d{6}$/.test(id)) return json_({ ok: false, error: 'bad id' });
    var rowIdx = findRow_(sheet, id);
    if (rowIdx === -1) return json_({ ok: false, error: 'student not found' });

    var storedJSON = sheet.getRange(rowIdx, COL_DATA + 1).getValue();
    var data = {};
    try { data = JSON.parse(storedJSON) || {}; } catch (err) { data = {}; }

    if (body.kind === 'skill') {
      var skillId = String(body.key || '');
      if (!data.skills || !data.skills[skillId]) return json_({ ok: false, error: 'no such skill record' });
      delete data.skills[skillId];
    } else if (body.kind === 'test') {
      var t = Number(body.key);
      if (!data.tests || !data.tests.length) return json_({ ok: false, error: 'no test log' });
      var before = data.tests.length;
      data.tests = data.tests.filter(function (entry) { return entry.t !== t; });
      if (data.tests.length === before) return json_({ ok: false, error: 'test entry not found' });
    } else if (body.kind === 'staar') {
      var st = Number(body.key);
      if (!data.staar || !data.staar.length) return json_({ ok: false, error: 'no STAAR log' });
      var beforeS = data.staar.length;
      data.staar = data.staar.filter(function (entry) { return entry.t !== st; });
      if (data.staar.length === beforeS) return json_({ ok: false, error: 'STAAR attempt not found' });
    } else {
      return json_({ ok: false, error: 'unknown kind' });
    }

    sheet.getRange(rowIdx, COL_UPDATED + 1).setValue(new Date().toISOString());
    sheet.getRange(rowIdx, COL_DATA + 1).setValue(JSON.stringify(data));
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

function doGet(e) {
  if (e.parameter && e.parameter.report === 'all') {
    if (teacherKeyHash_()) return json_({ ok: false, error: 'This report now needs the teacher password. Open the updated tracker page.', auth: true });
    return handleTeacherReport_(e);
  }
  try {
    var sheet = sheetForPortal_(e.parameter && e.parameter.portal);
    var id = String((e.parameter && e.parameter.code) || '').trim();
    if (!id) return json_({ found: false });

    var rowIdx = findRow_(sheet, id);
    if (rowIdx === -1) return json_({ found: false });

    var row = sheet.getRange(rowIdx, 1, 1, 5).getValues()[0];
    var data = {};
    try { data = JSON.parse(row[COL_DATA]) || {}; } catch (err) { data = {}; }

    data.student = data.student || {};
    data.student.name = String(row[COL_NAME] || '');
    data.student.code = id;

    return json_({ found: true, data: data });
  } catch (err) {
    return json_({ found: false, error: String(err) });
  }
}

/* =====================================================================
   MERGE — take the record forward, never backward.
   Per skill: max attempts, max correct (clamped to attempts), max hints,
   max level, latest timestamp; MIN attempts-to-mastery (first stamp wins);
   answer-history from whichever side has more attempts. Sessions: max per day.
   TSI practice tests: `tests` unions both sides (newest 40); `resume` keeps
   whichever snapshot has the later `at`.

   NOTE: `out` is rebuilt from scratch, so ANY key not handled explicitly
   below is dropped on every merge. That is what silently discarded the
   TSI `tests` and `resume` keys — new rows stored them verbatim via
   appendRow, existing rows lost them here, which looked like "saving works
   for a new ID but not a real one". If you add a new top-level key to the
   client blob, add a rule for it here too or it will not survive.
   ===================================================================== */
function mergeData_(a, b) {
  a = a || {}; b = b || {};
  var out = { v: 1, student: {}, skills: {}, sessions: {} };

  out.student.code = (b.student && b.student.code) || (a.student && a.student.code) || '';
  out.student.name = ''; // placeholder; doGet overwrites from column B

  var skillA = a.skills || {}, skillB = b.skills || {};
  var ids = {};
  Object.keys(skillA).forEach(function (k) { ids[k] = true; });
  Object.keys(skillB).forEach(function (k) { ids[k] = true; });

  Object.keys(ids).forEach(function (k) {
    var x = skillA[k] || {}, y = skillB[k] || {};
    var ax = num_(x.a), ay = num_(y.a);
    var attempts = Math.max(ax, ay);
    var correct = Math.min(attempts, Math.max(num_(x.c), num_(y.c)));
    var hist = (ay >= ax ? y.h : x.h);
    // attempts-to-mastery: keep the FIRST stamp we ever saw. If only one side
    // has it, that wins. If both have it, take the smaller (earlier) value.
    var am = null;
    if (x.am != null && y.am != null) am = Math.min(num_(x.am), num_(y.am));
    else if (x.am != null) am = num_(x.am);
    else if (y.am != null) am = num_(y.am);
    var skill = {
      a: attempts,
      c: correct,
      h: Array.isArray(hist) ? hist.slice(-20) : [],
      lv: Math.max(num_(x.lv) || 1, num_(y.lv) || 1),
      t: Math.max(num_(x.t), num_(y.t)),
      hints: Math.max(num_(x.hints), num_(y.hints))
    };
    if (am != null) skill.am = am;
    out.skills[k] = skill;
  });

  var sessA = a.sessions || {}, sessB = b.sessions || {};
  var days = {};
  Object.keys(sessA).forEach(function (d) { days[d] = true; });
  Object.keys(sessB).forEach(function (d) { days[d] = true; });
  Object.keys(days).forEach(function (d) {
    var x = sessA[d] || {}, y = sessB[d] || {};
    out.sessions[d] = { a: Math.max(num_(x.a), num_(y.a)), c: Math.max(num_(x.c), num_(y.c)) };
  });

  /* ---- practice-test log (TSI adaptive CRC test) ----
     Union of both sides, de-duped on timestamp+code, oldest trimmed at 40.
     Same take-it-forward rule as skills: a device posting an empty list
     can never erase history already in the sheet. */
  var log = [], seenT = {};
  (Array.isArray(a.tests) ? a.tests : [])
    .concat(Array.isArray(b.tests) ? b.tests : [])
    .forEach(function (t) {
      if (!t || typeof t !== 'object') return;
      var key = String(t.t) + '|' + String(t.code || '');
      if (seenT[key]) return;
      seenT[key] = true;
      log.push(t);
    });
  log.sort(function (x, y) { return num_(x.t) - num_(y.t); });
  if (log.length > 40) log = log.slice(log.length - 40);
  if (log.length) out.tests = log;

  /* ---- unfinished practice test ----
     Newest snapshot wins on `at`, so a device that has been offline cannot
     clobber a pause made more recently somewhere else. A {cleared:true}
     tombstone is how the client says "this test is finished"; it carries a
     timestamp so it beats the snapshot it replaces, while an OLD tombstone
     cannot delete a newer pause. */
  var ra = a.resume, rb = b.resume, pickR = null;
  if (ra && rb) pickR = (num_(rb.at) >= num_(ra.at)) ? rb : ra;
  else pickR = rb || ra || null;
  if (pickR && !pickR.cleared) out.resume = pickR;

  /* ---- STAAR practice tests (Algebra 1) ----
     Union of both sides, de-duped on timestamp+form, then per form keep
     the best score plus the 3 most recent. Mirrors pruneStaar() in
     portal.js, so the device and the sheet always agree. */
  var staar = pruneStaar_((Array.isArray(a.staar) ? a.staar : []).concat(Array.isArray(b.staar) ? b.staar : []));
  if (staar.length) out.staar = staar;

  /* ---- unfinished STAAR test ----
     Newest `at` wins. Unlike the TSI resume above, the {cleared:true}
     tombstone is KEPT (it is ~30 characters): a device that was offline
     with an older half-finished snapshot must not bring back a test the
     student already submitted somewhere else. */
  var sa = a.staarResume, sb = b.staarResume, pickS = null;
  if (sa && sb) pickS = (num_(sb.at) >= num_(sa.at)) ? sb : sa;
  else pickS = sb || sa || null;
  if (pickS) out.staarResume = pickS;

  return out;
}

var STAAR_RECENT = 3;
function pruneStaar_(list) {
  var byForm = {}, seen = {};
  list.forEach(function (x) {
    if (!x || typeof x !== 'object' || !x.f) return;
    var key = String(x.t) + '|' + x.f;
    if (seen[key]) return;
    seen[key] = true;
    (byForm[x.f] = byForm[x.f] || []).push(x);
  });
  var out = [];
  Object.keys(byForm).forEach(function (f) {
    var arr = byForm[f].sort(function (p, q) { return num_(p.t) - num_(q.t); });
    var keep = arr.slice(-STAAR_RECENT);
    var best = null;
    arr.forEach(function (x) {
      var r = num_(x.m) ? num_(x.s) / num_(x.m) : 0;
      var rb = best && num_(best.m) ? num_(best.s) / num_(best.m) : -1;
      if (r > rb) best = x;
    });
    if (best && keep.indexOf(best) === -1) keep.unshift(best);
    out = out.concat(keep);
  });
  return out.sort(function (p, q) { return num_(p.t) - num_(q.t); });
}

function num_(v) { v = Number(v); return isFinite(v) ? v : 0; }

/* ================================================================== */
/*  TEACHER MENU                                                       */
/* ================================================================== */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Portal Tools')
    .addItem('Sync names/classes/teachers from roster', 'menuIdentifyFromRoster')
    .addSeparator()
    .addItem('Export / refresh Class Report', 'menuExportClassReport')
    .addSeparator()
    .addItem('Reset an SE for one student', 'menuResetSE')
    .addItem('Reset a standard for one student', 'menuResetStandard')
    .addItem('Reset one student completely', 'menuResetStudent')
    .addSeparator()
    .addItem('Reset an SE for a class', 'menuResetSEForClass')
    .addItem('Reset a standard for a class', 'menuResetStandardForClass')
    .addItem('Clear an entire class', 'menuClearClass')
    .addSeparator()
    .addItem('Set counts on one SE manually', 'menuSetCounts')
    .addSeparator()
    .addItem('TSI: clear unfinished practice-test counts', 'menuClearAbandonedCRC')
    .addSeparator()
    .addItem('Check record sizes', 'menuCheckRecordSizes')
    .addSeparator()
    .addItem('Set teacher password', 'menuSetTeacherPassword')
    .addItem('Remove teacher password', 'menuRemoveTeacherPassword')
    .addToUi();
}

/* ==========================================================================
   TSI: CLEAR UNFINISHED PRACTICE-TEST COUNTS   (one-time cleanup)
   --------------------------------------------------------------------------
   Until the client was changed to record a practice test only when it is
   FINISHED, every answered question went into the CRC.* strand counters as it
   happened. A student who started a test and walked away still left 9 or 15
   questions behind, and record() only ever increments, so those could not be
   taken back out.

   This clears the CRC.* strand counters for students who have NO finished test
   at all (no CRC.TEST key) — their counts are entirely leftovers from tests
   nobody completed. Students WITH a finished test are left alone: their
   counters may blend finished and unfinished questions, and there is no way to
   tell which is which after the fact, so guessing would be worse than leaving
   an honest number the report already flags with an asterisk.

   Safe to run more than once. Nothing outside CRC.AR/QR/PSR/GSR is touched —
   standards practice, sessions, and the practice-test log are all untouched.
   ========================================================================== */
function menuClearAbandonedCRC() {
  var STRAND_KEYS = ['CRC.AR', 'CRC.QR', 'CRC.PSR', 'CRC.GSR'];
  var sheet = sheet_();
  var rows = sheet.getDataRange().getValues();

  var hits = [], totalItems = 0;
  for (var i = 1; i < rows.length; i++) {
    var data = {};
    try { data = JSON.parse(rows[i][COL_DATA]) || {}; } catch (e) { continue; }
    var skills = data.skills || {};
    if (skills['CRC.TEST']) continue;              // finished at least one test — leave alone
    var items = 0;
    STRAND_KEYS.forEach(function (k) { if (skills[k]) items += num_(skills[k].a); });
    if (!items) continue;
    hits.push({ rowIdx: i + 1, id: String(rows[i][COL_ID] || '').trim(),
                name: rows[i][COL_NAME] || '', items: items });
    totalItems += items;
  }

  if (!hits.length) {
    ui_().alert('Nothing to clear', 'No students have practice-test counts without a finished test.', ui_().ButtonSet.OK);
    return;
  }

  var preview = hits.slice(0, 12).map(function (h) {
    return '  \u2022 ' + (h.name || h.id) + ' \u2014 ' + h.items + ' questions';
  }).join('\n');
  if (hits.length > 12) preview += '\n  \u2026and ' + (hits.length - 12) + ' more';

  var resp = ui_().alert('Clear unfinished practice-test counts?',
    hits.length + ' student(s) have practice-test questions on record but have never finished a test.\n' +
    'This clears ' + totalItems + ' question(s) from their CRC strand counters.\n\n' +
    preview + '\n\n' +
    'Standards practice, sessions, finished-test history and any test still in progress are NOT touched. ' +
    'Students who HAVE finished a test are left alone.\n\nProceed?',
    ui_().ButtonSet.YES_NO);
  if (resp !== ui_().Button.YES) return;

  var cleared = 0;
  hits.forEach(function (h) {
    var row = readRow_(h.rowIdx);
    var skills = row.data.skills || {};
    STRAND_KEYS.forEach(function (k) { delete skills[k]; });
    row.data.skills = skills;
    writeData_(h.rowIdx, row.data);
    cleared++;
  });

  ui_().alert('Done', 'Cleared practice-test counts for ' + cleared + ' student(s).\n' +
    'Refresh the teacher report to see the change.', ui_().ButtonSet.OK);
}

function ui_() { return SpreadsheetApp.getUi(); }

/* ==========================================================================
   TEACHER PASSWORD   (job 6)
   Only a salted SHA-256 hash is kept, in Script Properties (not on any
   sheet tab, so sharing the spreadsheet doesn't share it). Wrong guesses
   are counted for 10 minutes; after 20 the tracker is locked until the
   count expires, which makes guessing impractical.
   ========================================================================== */
var KEY_PROP = 'TEACHER_KEY_HASH', SALT_PROP = 'TEACHER_KEY_SALT';
var BAD_KEY_CACHE = 'badTeacherKeyCount', BAD_KEY_LIMIT = 20, BAD_KEY_WINDOW = 600;

function hashKey_(key, salt) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + '|' + String(key), Utilities.Charset.UTF_8);
  return bytes.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}
function teacherKeyHash_() { return PropertiesService.getScriptProperties().getProperty(KEY_PROP); }

/* {ok:true, passwordSet} or {ok:false, error}. No password set yet: open. */
function checkTeacherKey_(key) {
  var props = PropertiesService.getScriptProperties();
  var hash = props.getProperty(KEY_PROP);
  if (!hash) return { ok: true, passwordSet: false };
  var cache = CacheService.getScriptCache();
  var bad = Number(cache.get(BAD_KEY_CACHE) || 0);
  if (bad >= BAD_KEY_LIMIT) return { ok: false, error: 'Too many wrong passwords. Wait 10 minutes and try again.' };
  if (key && hashKey_(key, props.getProperty(SALT_PROP) || '') === hash) return { ok: true, passwordSet: true };
  cache.put(BAD_KEY_CACHE, String(bad + 1), BAD_KEY_WINDOW);
  return { ok: false, error: key ? 'That password isn\u2019t right.' : 'Enter the teacher password.' };
}

function menuSetTeacherPassword() {
  var a = ui_().prompt('Set teacher password', 'Choose a password for the teacher tracker (at least 8 characters).\nEveryone who uses the tracker will need it.', ui_().ButtonSet.OK_CANCEL);
  if (a.getSelectedButton() !== ui_().Button.OK) return;
  var pw = a.getResponseText();
  if (!pw || pw.length < 8) { ui_().alert('Use at least 8 characters. No changes made.'); return; }
  var b = ui_().prompt('Set teacher password', 'Type the same password again:', ui_().ButtonSet.OK_CANCEL);
  if (b.getSelectedButton() !== ui_().Button.OK) return;
  if (b.getResponseText() !== pw) { ui_().alert('The two passwords didn\u2019t match. No changes made.'); return; }
  var salt = Utilities.getUuid();
  var props = PropertiesService.getScriptProperties();
  props.setProperty(SALT_PROP, salt);
  props.setProperty(KEY_PROP, hashKey_(pw, salt));
  CacheService.getScriptCache().remove(BAD_KEY_CACHE);
  ui_().alert('Teacher password set.\n\nThe tracker now asks for it, and the old open report link no longer returns student data. Student progress saving is not affected.');
}

function menuRemoveTeacherPassword() {
  if (!teacherKeyHash_()) { ui_().alert('No teacher password is set.'); return; }
  if (!confirmTyped_('Remove teacher password', 'This makes the teacher report open again to anyone who has the web app link.', 'REMOVE')) return;
  var props = PropertiesService.getScriptProperties();
  props.deleteProperty(KEY_PROP); props.deleteProperty(SALT_PROP);
  ui_().alert('Teacher password removed.');
}

/* ==========================================================================
   CHECK RECORD SIZES   (read-only)
   Each student's progress lives in ONE cell (column D), and a Google Sheets
   cell holds at most 50,000 characters. This lists the largest records on
   every subject tab so a problem shows up long before it happens. Nothing
   is changed.
   ========================================================================== */
var CELL_LIMIT = 50000;
function menuCheckRecordSizes() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var lines = [];
  [{ label: 'Algebra 1 (Sheet1)', name: SHEET_NAME }, { label: 'TSI', name: TSI_SHEET_NAME }].forEach(function (t) {
    var sh = ss.getSheetByName(t.name);
    if (!sh) { lines.push(t.label + ': tab not found.'); return; }
    var rows = sh.getDataRange().getValues(), sizes = [];
    for (var i = 1; i < rows.length; i++) {
      var id = String(rows[i][COL_ID] || '').trim(); if (!id) continue;
      sizes.push({ id: id, name: String(rows[i][COL_NAME] || ''), n: String(rows[i][COL_DATA] || '').length });
    }
    if (!sizes.length) { lines.push(t.label + ': no students yet.'); return; }
    sizes.sort(function (p, q) { return q.n - p.n; });
    var avg = Math.round(sizes.reduce(function (s, x) { return s + x.n; }, 0) / sizes.length);
    lines.push(t.label + ': ' + sizes.length + ' students, average ' + avg.toLocaleString() + ' characters.');
    sizes.slice(0, 5).forEach(function (x) {
      lines.push('   ' + (x.name || x.id) + ': ' + x.n.toLocaleString() + ' (' + Math.round(100 * x.n / CELL_LIMIT) + '% of the 50,000 limit)');
    });
  });
  ui_().alert('Record sizes', lines.join('\n') + '\n\nAnything under about 60% is comfortable.', ui_().ButtonSet.OK);
}

/* Standard -> SE list, mirrors the portal REGISTRY. */
var REGISTRY = [
  { id: 'A.2',  modules: ['A.2A','A.2B','A.2C','A.2D','A.2E','A.2F','A.2G','A.2H','A.2I'] },
  { id: 'A.3',  modules: ['A.3A','A.3B','A.3C','A.3D','A.3E','A.3F','A.3G','A.3H'] },
  { id: 'A.4',  modules: ['A.4A','A.4B','A.4C'] },
  { id: 'A.5',  modules: ['A.5A','A.5B','A.5C'] },
  { id: 'A.6',  modules: ['A.6A','A.6B','A.6C'] },
  { id: 'A.7',  modules: ['A.7A','A.7B','A.7C'] },
  { id: 'A.8',  modules: ['A.8A','A.8B'] },
  { id: 'A.9',  modules: ['A.9A','A.9B','A.9C','A.9D','A.9E'] },
  { id: 'A.10', modules: ['A.10A','A.10B','A.10C','A.10D','A.10E','A.10F'] },
  { id: 'A.11', modules: ['A.11A','A.11B'] },
  { id: 'A.12', modules: ['A.12A','A.12B','A.12C','A.12D','A.12E'] }
];
function regByStandard_(id){
  for (var i = 0; i < REGISTRY.length; i++) if (REGISTRY[i].id === id) return REGISTRY[i];
  return null;
}

/* ---- helpers to read / write a single student row ---- */

function readRow_(rowIdx){
  var sheet = sheet_();
  var row = sheet.getRange(rowIdx, 1, 1, 5).getValues()[0];
  var data = {};
  try { data = JSON.parse(row[COL_DATA]) || {}; } catch(e) { data = {}; }
  return { id: String(row[COL_ID]||'').trim(), name: row[COL_NAME]||'',
           updated: row[COL_UPDATED]||'', data: data, cls: row[COL_CLASS]||'' };
}

function writeData_(rowIdx, data){
  var sheet = sheet_();
  sheet.getRange(rowIdx, COL_UPDATED + 1).setValue(new Date().toISOString());
  sheet.getRange(rowIdx, COL_DATA + 1).setValue(JSON.stringify(data));
}

function promptId_(promptLabel){
  var resp = ui_().prompt(promptLabel, 'Enter the student\'s 6-digit ID:', ui_().ButtonSet.OK_CANCEL);
  if (resp.getSelectedButton() !== ui_().Button.OK) return null;
  var id = resp.getResponseText().trim();
  if (!/^\d{6}$/.test(id)){ ui_().alert('That doesn\'t look like a 6-digit ID.'); return null; }
  var rowIdx = findRow_(sheet_(), id);
  if (rowIdx === -1){ ui_().alert('No record found for ID ' + id + '.'); return null; }
  return { id: id, rowIdx: rowIdx };
}

function promptText_(label, help){
  var resp = ui_().prompt(label, help, ui_().ButtonSet.OK_CANCEL);
  if (resp.getSelectedButton() !== ui_().Button.OK) return null;
  return resp.getResponseText().trim();
}

/* Type-to-confirm: user must type the phrase EXACTLY. Returns true if confirmed. */
function confirmTyped_(title, message, phrase){
  var resp = ui_().prompt(title, message + '\n\nType ' + phrase + ' to confirm:', ui_().ButtonSet.OK_CANCEL);
  if (resp.getSelectedButton() !== ui_().Button.OK) return false;
  if (resp.getResponseText().trim() !== phrase){
    ui_().alert('Confirmation text did not match. No changes made.');
    return false;
  }
  return true;
}

/* ================================================================== */
/*  MENU: reset an SE for one student                                  */
/* ================================================================== */
function menuResetSE(){
  var pick = promptId_('Reset an SE');
  if (!pick) return;
  var se = promptText_('Which SE?', 'Enter the SE id to reset (e.g. A.2C):');
  if (!se) return;
  se = se.toUpperCase();
  var row = readRow_(pick.rowIdx);
  var skills = row.data.skills || {};
  if (!skills[se]){
    ui_().alert('This student has no record for ' + se + '. Nothing to reset.');
    return;
  }
  if (!confirmTyped_('Reset ' + se,
    'This will clear all progress on ' + se + ' for ID ' + pick.id + '.\n' +
    'The student\'s work on other SEs is not affected.',
    'RESET')) return;
  delete skills[se];
  row.data.skills = skills;
  writeData_(pick.rowIdx, row.data);
  ui_().alert('Cleared ' + se + ' for ' + pick.id + '.');
}

/* ================================================================== */
/*  MENU: reset a standard (all its SEs) for one student               */
/* ================================================================== */
function menuResetStandard(){
  var pick = promptId_('Reset a standard');
  if (!pick) return;
  var std = promptText_('Which standard?', 'Enter the standard id to reset (e.g. A.2):');
  if (!std) return;
  std = std.toUpperCase();
  var reg = regByStandard_(std);
  if (!reg){ ui_().alert('Unknown standard: ' + std); return; }
  var row = readRow_(pick.rowIdx);
  var skills = row.data.skills || {};
  var toClear = reg.modules.filter(function(m){ return skills[m]; });
  if (!toClear.length){
    ui_().alert('This student has no records under ' + std + '. Nothing to reset.');
    return;
  }
  if (!confirmTyped_('Reset ' + std,
    'This will clear ALL SEs under ' + std + ' for ID ' + pick.id + ':\n' +
    toClear.join(', '),
    'RESET')) return;
  toClear.forEach(function(m){ delete skills[m]; });
  row.data.skills = skills;
  writeData_(pick.rowIdx, row.data);
  ui_().alert('Cleared ' + toClear.length + ' SE(s) under ' + std + ' for ' + pick.id + '.');
}

/* ================================================================== */
/*  MENU: reset one student completely                                 */
/* ================================================================== */
function menuResetStudent(){
  var pick = promptId_('Reset a student completely');
  if (!pick) return;
  var row = readRow_(pick.rowIdx);
  if (!confirmTyped_('Reset ' + pick.id,
    'This will wipe ALL progress for ID ' + pick.id + ', including STAAR practice-test scores.\n' +
    'Their name (column B) and class (column E) are kept.',
    'RESET ' + pick.id)) return;
  row.data.skills = {};
  row.data.sessions = {};
  delete row.data.staar;
  row.data.staarResume = { cleared: true, at: Date.now() }; // so a device can't push an old unfinished test back
  writeData_(pick.rowIdx, row.data);
  ui_().alert('Full reset done for ' + pick.id + '.');
}

/* ================================================================== */
/*  MENU: reset an SE for every student in a class                     */
/* ================================================================== */
function menuResetSEForClass(){
  var cls = promptText_('Reset an SE for a class',
    'Enter the class tag (matches column E). Example: 3rd period');
  if (!cls) return;
  var se = promptText_('Which SE?', 'Enter the SE id to reset (e.g. A.2C):');
  if (!se) return;
  se = se.toUpperCase();

  var matches = classMatches_(cls);
  if (!matches.length){
    ui_().alert('No students have "' + cls + '" in column E.');
    return;
  }
  // Only touch students who actually have a record for this SE.
  var toChange = matches.filter(function(m){
    var row = readRow_(m.rowIdx);
    return row.data.skills && row.data.skills[se];
  });
  if (!toChange.length){
    ui_().alert('Found ' + matches.length + ' student(s) in "' + cls + '", but none has a record for ' + se + '. Nothing to reset.');
    return;
  }
  if (!confirmTyped_('Reset ' + se + ' for ' + cls,
    'This will clear ' + se + ' for ' + toChange.length + ' student(s) tagged "' + cls + '".\n' +
    'Other SEs are not affected.',
    'RESET')) return;
  toChange.forEach(function(m){
    var row = readRow_(m.rowIdx);
    delete row.data.skills[se];
    writeData_(m.rowIdx, row.data);
  });
  ui_().alert('Cleared ' + se + ' for ' + toChange.length + ' student(s) in class "' + cls + '".');
}

/* ================================================================== */
/*  MENU: reset a standard (all its SEs) for every student in a class  */
/* ================================================================== */
function menuResetStandardForClass(){
  var cls = promptText_('Reset a standard for a class',
    'Enter the class tag (matches column E). Example: 3rd period');
  if (!cls) return;
  var std = promptText_('Which standard?', 'Enter the standard id to reset (e.g. A.2):');
  if (!std) return;
  std = std.toUpperCase();
  var reg = regByStandard_(std);
  if (!reg){ ui_().alert('Unknown standard: ' + std); return; }

  var matches = classMatches_(cls);
  if (!matches.length){
    ui_().alert('No students have "' + cls + '" in column E.');
    return;
  }
  // Precompute which SEs each matched student actually has under this standard.
  // We also skip students with nothing under the standard so the summary is honest.
  var plan = [];
  matches.forEach(function(m){
    var row = readRow_(m.rowIdx);
    var skills = row.data.skills || {};
    var hits = reg.modules.filter(function(mm){ return skills[mm]; });
    if (hits.length) plan.push({ rowIdx: m.rowIdx, id: m.id, hits: hits });
  });
  if (!plan.length){
    ui_().alert('Found ' + matches.length + ' student(s) in "' + cls + '", but none has any records under ' + std + '. Nothing to reset.');
    return;
  }
  var totalClears = plan.reduce(function(sum, p){ return sum + p.hits.length; }, 0);
  if (!confirmTyped_('Reset ' + std + ' for ' + cls,
    'This will clear ALL SEs under ' + std + ' for ' + plan.length + ' student(s) tagged "' + cls + '".\n' +
    'A total of ' + totalClears + ' SE record(s) will be removed.\n' +
    'Other standards are not affected.',
    'RESET')) return;
  plan.forEach(function(p){
    var row = readRow_(p.rowIdx);
    p.hits.forEach(function(mm){ delete row.data.skills[mm]; });
    writeData_(p.rowIdx, row.data);
  });
  ui_().alert('Cleared ' + std + ' for ' + plan.length + ' student(s) in class "' + cls + '" (' + totalClears + ' SE records removed).');
}

/* Shared helper for the class-scoped actions: find all rows whose column E
   matches `cls` (case-insensitive, trimmed). */
function classMatches_(cls){
  var sheet = sheet_();
  var rows = sheet.getDataRange().getValues();
  var target = String(cls || '').trim().toLowerCase();
  var out = [];
  for (var i = 1; i < rows.length; i++){
    if (String(rows[i][COL_CLASS]||'').trim().toLowerCase() === target){
      out.push({ rowIdx: i + 1, id: String(rows[i][COL_ID]||'').trim() });
    }
  }
  return out;
}

/* ================================================================== */
/*  MENU: clear an entire class                                        */
/* ================================================================== */
function menuClearClass(){
  var cls = promptText_('Clear a class',
    'Enter the class tag (matches column E). Example: 3rd period');
  if (!cls) return;
  var matches = classMatches_(cls);
  if (!matches.length){
    ui_().alert('No students have "' + cls + '" in column E.');
    return;
  }
  if (!confirmTyped_('Clear class: ' + cls,
    'Found ' + matches.length + ' student(s) tagged as "' + cls + '".\n' +
    'This will wipe ALL progress for every one of them, including STAAR practice-test scores. Names and class tags are kept.',
    cls)) return;
  matches.forEach(function(m){
    var row = readRow_(m.rowIdx);
    row.data.skills = {};
    row.data.sessions = {};
    delete row.data.staar;
    row.data.staarResume = { cleared: true, at: Date.now() };
    writeData_(m.rowIdx, row.data);
  });
  ui_().alert('Cleared progress for ' + matches.length + ' student(s) in class "' + cls + '".');
}

/* ================================================================== */
/*  MENU: manually set counts on one SE                                */
/* ================================================================== */
function menuSetCounts(){
  var pick = promptId_('Set counts manually');
  if (!pick) return;
  var se = promptText_('Which SE?', 'Enter the SE id (e.g. A.2C):');
  if (!se) return;
  se = se.toUpperCase();
  var attemptsStr = promptText_('New TOTAL attempts', 'Enter a whole number >= 0:');
  if (attemptsStr === null) return;
  var correctStr = promptText_('New TOTAL correct', 'Enter a whole number, no larger than attempts:');
  if (correctStr === null) return;
  var attempts = parseInt(attemptsStr, 10);
  var correct = parseInt(correctStr, 10);
  if (!isFinite(attempts) || attempts < 0 || !isFinite(correct) || correct < 0 || correct > attempts){
    ui_().alert('Invalid numbers. Attempts must be >= 0, correct must be <= attempts.');
    return;
  }
  if (!confirmTyped_('Set ' + se + ' counts',
    'Set ' + se + ' for ID ' + pick.id + ' to:\n' +
    'attempts = ' + attempts + ', correct = ' + correct + '.\n\n' +
    'This overwrites the current counts. Recent-10 history is cleared, so recent accuracy\n' +
    'will show 0% until the student answers more questions.',
    'SET')) return;
  var row = readRow_(pick.rowIdx);
  var skills = row.data.skills || (row.data.skills = {});
  var s = skills[se] || (skills[se] = { a:0, c:0, h:[], lv:1, t:0, hints:0 });
  s.a = attempts; s.c = correct; s.h = [];
  s.t = Date.now();
  writeData_(pick.rowIdx, row.data);
  ui_().alert('Updated ' + se + ' for ' + pick.id + '.');
}

/* ================================================================== */
/*  MENU: identify students from a roster tab                          */
/*  Reads a tab named "Roster" (id | name | class | teacher, header     */
/*  row 1). For every synced student who matches a Roster row, name,    */
/*  class, and teacher are set to whatever the Roster says — the        */
/*  Roster is the source of truth for matched students, so moving a kid */
/*  to a new period/teacher in the Roster and re-running this updates   */
/*  Sheet1 to match.                                                     */
/*  - A BLANK cell in the Roster never overwrites an existing Sheet1    */
/*    value — so a Roster row with a name but no period yet won't wipe  */
/*    a class you already set.                                          */
/*  - A synced ID with no match in the Roster is left completely alone, */
/*    no error — that's just a student who isn't on your roster yet.    */
/*  - Because the Roster now wins for matched students, make corrections*/
/*    to those students in the Roster tab, not directly in Sheet1 — a   */
/*    direct Sheet1 edit will be overwritten on the next run if the     */
/*    Roster still holds the old value.                                 */
/* ================================================================== */
function menuIdentifyFromRoster(){
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var roster = ss.getSheetByName('Roster');
  if (!roster){
    ui_().alert('No "Roster" tab found.\n\n' +
      'Create a tab named exactly "Roster" with a header row: id | name | class | teacher\n' +
      'One row per student, then run this again.');
    return;
  }

  var rosterRows = roster.getDataRange().getValues();
  if (rosterRows.length < 2){
    ui_().alert('The Roster tab is empty (just a header row, or nothing at all). Nothing to match.');
    return;
  }
  // Build id -> {name, class, teacher} from the Roster tab. Last row wins on duplicate ids.
  var rosterMap = {};
  for (var r = 1; r < rosterRows.length; r++){
    var rid = String(rosterRows[r][0] || '').trim();
    if (!/^\d{6}$/.test(rid)) continue;   // skip blank/malformed roster rows quietly
    rosterMap[rid] = {
      name: String(rosterRows[r][1] || '').trim(),
      cls:  String(rosterRows[r][2] || '').trim(),
      teacher: String(rosterRows[r][3] || '').trim()
    };
  }

  // Same student roster applies to every subject tab — run it against each
  // one that actually exists (Sheet1 always; TSI once that tab is present).
  var targets = [{ label: 'Algebra 1 (Sheet1)', name: SHEET_NAME }, { label: 'TSI', name: TSI_SHEET_NAME }];
  var report = [];
  targets.forEach(function(t){
    var sh = ss.getSheetByName(t.name);
    if (!sh){ report.push(t.label + ': tab not found, skipped.'); return; }
    var stats = applyRosterToSheet_(sh, rosterMap);
    report.push(t.label + ':\n' +
      '  Matched: ' + stats.matchedRows + ' | Not on roster: ' + stats.unmatched + '\n' +
      '  Names filled/changed: ' + stats.filledName + '/' + stats.changedName + '   ' +
      'Classes filled/changed: ' + stats.filledClass + '/' + stats.changedClass + '   ' +
      'Teachers filled/changed: ' + stats.filledTeacher + '/' + stats.changedTeacher);
  });

  invalidateRosterCache_(); // so the very next teacher-report load reflects this sync, not a stale cached map

  ui_().alert(
    'Roster sync complete.\n\n' + report.join('\n\n') + '\n\n' +
    'The Roster is now the source of truth for matched students on every subject\n' +
    'tab above — to correct a name, class period, or teacher going forward, edit\n' +
    'the Roster tab and re-run this, rather than editing a subject tab directly.'
  );
}

/* Apply one roster map to one subject sheet (Sheet1 or TSI — same column
   layout on both). A BLANK Roster cell never overwrites an existing value,
   so partial roster data can't wipe something already set directly on the
   sheet. Returns the same counters the old single-sheet version reported,
   so nothing about the per-tab math changed — it's just reusable now. */
function applyRosterToSheet_(sheet, rosterMap){
  var dataRows = sheet.getDataRange().getValues();
  var filledName = 0, changedName = 0, filledClass = 0, changedClass = 0,
      filledTeacher = 0, changedTeacher = 0, matchedRows = 0, unmatched = 0;

  for (var i = 1; i < dataRows.length; i++){
    var id = String(dataRows[i][COL_ID] || '').trim();
    if (!id) continue;
    var entry = rosterMap[id];
    if (!entry){ unmatched++; continue; }   // not on the roster — leave as-is, no error

    matchedRows++;
    var curName = String(dataRows[i][COL_NAME] || '').trim();
    var curClass = String(dataRows[i][COL_CLASS] || '').trim();
    var curTeacher = String(dataRows[i][COL_TEACHER] || '').trim();
    var rowIdx = i + 1;

    if (entry.name && entry.name !== curName){
      sheet.getRange(rowIdx, COL_NAME + 1).setValue(entry.name);
      if (curName) changedName++; else filledName++;
    }
    if (entry.cls && entry.cls !== curClass){
      sheet.getRange(rowIdx, COL_CLASS + 1).setValue(entry.cls);
      if (curClass) changedClass++; else filledClass++;
    }
    if (entry.teacher && entry.teacher !== curTeacher){
      sheet.getRange(rowIdx, COL_TEACHER + 1).setValue(entry.teacher);
      if (curTeacher) changedTeacher++; else filledTeacher++;
    }
  }

  return {
    filledName: filledName, changedName: changedName,
    filledClass: filledClass, changedClass: changedClass,
    filledTeacher: filledTeacher, changedTeacher: changedTeacher,
    matchedRows: matchedRows, unmatched: unmatched
  };
}

/* ================================================================== */
/*  MENU: export / refresh Class Report tab                            */
/*  One row per student per skill. Long format. Refresh any time.      */
/* ================================================================== */
function menuExportClassReport(){
  var sheet = sheet_();
  var rows = sheet.getDataRange().getValues();

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var out = ss.getSheetByName(CLASS_TAB);
  if (out) ss.deleteSheet(out);            // fresh each time
  out = ss.insertSheet(CLASS_TAB);

  var headers = ['id','name','class','teacher','skill_kind','skill_id',
    'total_attempts','total_correct','overall_accuracy','recent_10_accuracy',
    'hints','current_level','attempts_to_mastery','last_active','status'];
  out.appendRow(headers);
  out.setFrozenRows(1);
  out.getRange(1,1,1,headers.length).setFontWeight('bold').setBackground('#2f6cff').setFontColor('#ffffff');

  var body = [];
  for (var i = 1; i < rows.length; i++){
    var id = String(rows[i][COL_ID]||'').trim();
    if (!id) continue;
    var name = rows[i][COL_NAME]||'';
    var cls  = rows[i][COL_CLASS]||'';
    var teacher = rows[i][COL_TEACHER]||'';
    var data = {}; try { data = JSON.parse(rows[i][COL_DATA]) || {}; } catch(e){ data = {}; }
    var skills = data.skills || {};

    REGISTRY.forEach(function(reg){
      var agg = aggregateSkills_(skills, reg.modules);
      body.push(rowForCSV_(id, name, cls, teacher, 'standard', reg.id, agg));
      reg.modules.forEach(function(m){
        if (skills[m]) body.push(rowForCSV_(id, name, cls, teacher, 'se', m, statsFor_(skills[m])));
      });
    });
  }
  if (body.length){
    out.getRange(2, 1, body.length, headers.length).setValues(body);
  }
  out.setColumnWidth(1, 90);   // id
  out.setColumnWidth(2, 160);  // name
  out.setColumnWidth(3, 120);  // class
  out.setColumnWidth(4, 140);  // teacher (new)
  out.setColumnWidth(6, 90);   // skill_id (was column 5 before teacher was inserted)
  out.setColumnWidth(14, 110); // last_active (was column 13)
  out.setColumnWidth(15, 110); // status (was column 14)

  ui_().alert('Class Report updated (' + body.length + ' rows). Open the "' + CLASS_TAB + '" tab.\n\n' +
              'To download as CSV: File > Download > Comma-separated values.');
}

/* Compute stats for one SE record. Mirrors portal.js computeStats. */
function statsFor_(s){
  if (!s || !s.a) return { attempts:0, correct:0, recentAcc:0, mastered:false, level:1, last:0, hints:0, atm:null };
  var last10 = (s.h||[]).slice(-10);
  var recent = last10.length ? last10.reduce(function(x,y){return x+y;},0) / last10.length : 0;
  var mastered = s.a >= 15 && last10.length >= 10 && recent >= 0.8;
  return {
    attempts: s.a, correct: s.c, recentAcc: recent, mastered: mastered,
    level: s.lv || 1, last: s.t || 0, hints: s.hints || 0,
    atm: (s.am != null ? s.am : null)
  };
}

/* Aggregate an SE list into a rollup for the standard row. */
function aggregateSkills_(skills, ids){
  var attempts = 0, correct = 0, hints = 0, last = 0, recentSum = 0, recentN = 0,
      masteredCount = 0, level = 1;
  ids.forEach(function(m){
    var s = statsFor_(skills[m]);
    attempts += s.attempts; correct += s.correct; hints += s.hints;
    if (s.last > last) last = s.last;
    if (s.attempts){ recentSum += s.recentAcc; recentN += 1; }
    if (s.mastered) masteredCount += 1;
    if (s.level > level) level = s.level;
  });
  return {
    attempts: attempts, correct: correct,
    recentAcc: recentN ? recentSum/recentN : 0,
    mastered: ids.length > 0 && masteredCount === ids.length,
    level: level, last: last, hints: hints, atm: null   // ATM only meaningful at SE level
  };
}

function statusText_(st){
  if (!st.attempts) return 'Not started';
  return st.mastered ? 'Polished' : 'In progress';
}

function rowForCSV_(id, name, cls, teacher, kind, skillId, st){
  return [
    id, name, cls, teacher, kind, skillId,
    st.attempts,
    st.attempts ? st.correct : '',
    st.attempts ? +(st.correct/st.attempts).toFixed(4) : '',
    st.attempts ? +st.recentAcc.toFixed(4) : '',
    st.hints || 0,
    st.level || 1,
    st.atm != null ? st.atm : '',
    st.last ? Utilities.formatDate(new Date(st.last), Session.getScriptTimeZone(), 'yyyy-MM-dd') : '',
    statusText_(st)
  ];
}
/* ================================================================== */
/*  TEACHER REPORT — bulk read-only endpoint, called via                */
/*  doGet with ?report=all (see the one-line dispatch at the top of    */
/*  doGet). Returns every synced student's raw progress data plus       */
/*  resolved name/class/teacher, so teacher-portal.html can do all the  */
/*  mastery/rollup math itself via portal.js — the exact same logic     */
/*  the student-side report already uses, so nothing here duplicates    */
/*  that math (statsFor_/aggregateSkills_ above stay dedicated to the    */
/*  Class Report export, which is a separate, offline-snapshot feature). */
/*                                                                       */
/*  Name/class/teacher resolution follows the SAME rule                 */
/*  menuIdentifyFromRoster already establishes: the Roster tab wins      */
/*  when it has a value for that id; a blank Roster cell falls back to   */
/*  whatever's already in Sheet1 (columns B/E/F) instead of overwriting  */
/*  it with blank. Doing this join at request time (rather than only     */
/*  when someone runs "Sync names/classes/teachers from roster") means   */
/*  the live report always reflects the Roster's current contents, even  */
/*  between manual syncs.                                                */
/* ================================================================== */
function handleTeacherReport_(e) {
  try {
    var sheet = sheetForPortal_(e.parameter && e.parameter.portal);
    var rows = sheet.getDataRange().getValues();
    var rosterMap = readRosterMap_();

    var students = [];
    for (var i = 1; i < rows.length; i++) {
      var id = String(rows[i][COL_ID] || '').trim();
      if (!id) continue; // skip a blank template row

      var rosterEntry = rosterMap[id] || {};
      var name = rosterEntry.name || String(rows[i][COL_NAME] || '');
      var cls = rosterEntry.cls || String(rows[i][COL_CLASS] || '');
      var teacher = rosterEntry.teacher || String(rows[i][COL_TEACHER] || '');

      var parsed = null,
        parseError = false;
      var raw = rows[i][COL_DATA];
      if (raw !== null && raw !== undefined && String(raw).trim() !== '') {
        try {
          parsed = JSON.parse(raw);
        } catch (err) {
          parseError = true;
        }
      }

      students.push({
        id: id,
        name: name,
        teacher: teacher,
        class: cls,
        updated: rows[i][COL_UPDATED] ? String(rows[i][COL_UPDATED]) : '',
        data: parsed,
        parseError: parseError,
      });
    }

    return json_({
      ok: true,
      generatedAt: new Date().toISOString(),
      studentCount: students.length,
      students: students,
    });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/* Reads the Roster tab (id | name | class | teacher, header row 1) into
   id -> {name, cls, teacher}. Same column positions menuIdentifyFromRoster
   reads. A malformed/blank id is skipped quietly, same validation as
   menuIdentifyFromRoster's own roster-row check. Returns {} (not an error)
   if there's no "Roster" tab at all, since the report should still work —
   just with every teacher/class coming from Sheet1's own columns.

   Cached for ROSTER_CACHE_SECONDS: this tab barely changes mid-session (it's
   edited by hand or via "Sync from roster," not by students), unlike the
   main sheet's student data, which must never be cached — a teacher hitting
   Refresh during tutoring/testing needs to see a student's just-finished
   work immediately, not whatever was true up to a minute ago. Caching only
   this half of handleTeacherReport_'s two full-sheet reads cuts real work
   on every request without costing any freshness where it actually matters. */
var ROSTER_CACHE_KEY = 'rosterMap_v1';
var ROSTER_CACHE_SECONDS = 300; // 5 minutes
function readRosterMap_() {
  var cache = CacheService.getScriptCache();
  var cached = cache.get(ROSTER_CACHE_KEY);
  if (cached) {
    try { return JSON.parse(cached); } catch (err) { /* fall through and rebuild */ }
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var roster = ss.getSheetByName('Roster');
  var map = {};
  if (roster) {
    var rows = roster.getDataRange().getValues();
    for (var r = 1; r < rows.length; r++) {
      var rid = String(rows[r][0] || '').trim();
      if (!/^\d{6}$/.test(rid)) continue;
      map[rid] = {
        name: String(rows[r][1] || '').trim(),
        cls: String(rows[r][2] || '').trim(),
        teacher: String(rows[r][3] || '').trim(),
      };
    }
  }

  try { cache.put(ROSTER_CACHE_KEY, JSON.stringify(map), ROSTER_CACHE_SECONDS); } catch (err) { /* cache write failing is not fatal */ }
  return map;
}

/* Menu tools that edit the Roster tab (or Sheet1 rows from it) call this so
   the very next report request rebuilds instead of serving a just-stale
   cached map for up to 5 more minutes. Cheap and safe to call even if
   nothing is actually cached yet. */
function invalidateRosterCache_() {
  try { CacheService.getScriptCache().remove(ROSTER_CACHE_KEY); } catch (err) { /* ignore */ }
}