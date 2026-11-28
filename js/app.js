/* CT-GenAI practice app – vanilla JS, no dependencies. Progress is stored in localStorage. */
(function () {
  "use strict";

  // ---------- Constants ----------
  var STORE_KEY = "ctgenai-practice.v1";
  var TEST_SIZE = 20;
  var TESTS_PER_CHAPTER = 3;
  var PASS = 0.65;
  var MOCK_SIZE = 40;
  var MOCK_MINUTES = 60;
  var LETTERS = "ABCDEFGH";

  var CHAPTERS = window.CHAPTERS;
  var TOTAL_MIN = CHAPTERS.reduce(function (s, c) { return s + c.minutes; }, 0);

  // ---------- Question bank ----------
  var BANK = [];          // all questions
  var BY_ID = {};
  var LO_INDEX = {};      // code -> {code, k, text, chapter}
  CHAPTERS.forEach(function (ch) {
    ch.los.forEach(function (lo) { LO_INDEX[lo.code] = { code: lo.code, k: lo.k, text: lo.text, chapter: ch.id }; });
    var list = (window.QB && window.QB[ch.id]) || [];
    list.forEach(function (raw, i) {
      var q = {
        id: "c" + ch.id + "-" + String(i + 1).padStart(3, "0"),
        ch: ch.id,
        idx: i,
        test: i < TEST_SIZE * TESTS_PER_CHAPTER ? Math.floor(i / TEST_SIZE) + 1 : 0, // 0 = extra pool (adaptive only)
        lo: raw.lo,
        stem: raw.q,
        options: raw.o.map(function (o) { return { text: o[0], why: o[1] }; }),
        answer: Array.isArray(raw.a) ? raw.a.slice().sort() : [raw.a]
      };
      BANK.push(q);
      BY_ID[q.id] = q;
    });
  });

  // Official sample exams (kept out of BANK so chapter tests and practice stay separate,
  // but included in the learning-objective statistics).
  var OFFICIAL = (window.OFFICIAL_EXAMS || []).map(function (ex) {
    function build(raw, i, part) {
      var q = {
        id: "off-" + ex.id + "-" + part + String(i + 1).padStart(2, "0"),
        ch: LO_INDEX[raw.lo] ? LO_INDEX[raw.lo].chapter : 0,
        lo: raw.lo, pts: raw.pts || 1, official: ex.id,
        num: part === "x" ? "A" + (i + 1) : String(i + 1),
        stem: raw.q
      };
      if (raw.type === "match") {
        q.type = "match"; q.items = raw.items; q.choices = raw.choices; q.key = raw.key; q.why = raw.why;
        q.options = []; q.answer = [];
      } else {
        q.options = raw.o.map(function (o) { return { text: o[0], why: o[1] }; });
        q.answer = Array.isArray(raw.a) ? raw.a.slice().sort() : [raw.a];
      }
      BY_ID[q.id] = q;
      return q;
    }
    return {
      meta: ex,
      questions: ex.questions.map(function (r, i) { return build(r, i, "q"); }),
      extra: (ex.extra || []).map(function (r, i) { return build(r, i, "x"); })
    };
  });
  var ALL_Q = BANK.concat.apply(BANK, OFFICIAL.map(function (e) { return e.questions.concat(e.extra); }));
  function officialById(id) { return OFFICIAL.filter(function (e) { return e.meta.id === id; })[0]; }

  function chapterQuestions(chId) { return BANK.filter(function (q) { return q.ch === chId; }); }
  function testQuestions(chId, t) { return BANK.filter(function (q) { return q.ch === chId && q.test === t; }); }
  function chapterById(id) { return CHAPTERS.filter(function (c) { return c.id === id; })[0]; }

  // ---------- State ----------
  function blankState() { return { q: {}, attempts: [], sessions: {}, settings: { hoverBefore: false }, openChapters: {} }; }
  var state = load();
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(STORE_KEY));
      if (s && typeof s === "object") {
        var b = blankState();
        Object.keys(b).forEach(function (k) { if (!(k in s)) s[k] = b[k]; });
        return s;
      }
    } catch (e) { /* ignore */ }
    return blankState();
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

  // ---------- Helpers ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function pct(n, d) { return d ? Math.round((n / d) * 100) : 0; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function range(n) { var r = []; for (var i = 0; i < n; i++) r.push(i); return r; }
  function sameSet(a, b) { if (a.length !== b.length) return false; var x = a.slice().sort(), y = b.slice().sort(); return x.every(function (v, i) { return v === y[i]; }); }
  function fmtDate(t) { var d = new Date(t); return d.toLocaleDateString() + " " + d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }
  function fmtTime(sec) { sec = Math.max(0, Math.round(sec)); var m = Math.floor(sec / 60), s = sec % 60; return m + ":" + String(s).padStart(2, "0"); }
  var $app = document.getElementById("app");
  var $side = document.getElementById("sidebar");
  var $tip = document.getElementById("tooltip");
  var $topRight = document.getElementById("topbarRight");

  // ---------- Statistics ----------
  function qStat(id) { return state.q[id]; }

  function loStats(code) {
    var qs = ALL_Q.filter(function (q) { return q.lo === code; });
    var seen = 0, n = 0, c = 0, lastOk = 0;
    qs.forEach(function (q) {
      var s = qStat(q.id);
      if (!s) return;
      seen++; n += s.n; c += s.c; if (s.last) lastOk++;
    });
    var score = seen ? 0.6 * (lastOk / seen) + 0.4 * (c / n) : null;
    var status = score === null ? "new" : (seen < 2 && score < 0.65 ? "weak" : score >= 0.85 ? "strong" : score >= 0.65 ? "ok" : "weak");
    return { code: code, total: qs.length, seen: seen, answered: n, correct: c, lastOk: lastOk, score: score, status: status };
  }

  function chapterStats(chId) {
    var qs = chapterQuestions(chId);
    var seen = 0, mastered = 0, n = 0, c = 0;
    qs.forEach(function (q) { var s = qStat(q.id); if (s) { seen++; n += s.n; c += s.c; if (s.last) mastered++; } });
    return { total: qs.length, seen: seen, mastered: mastered, answered: n, correct: c, mastery: qs.length ? mastered / qs.length : 0 };
  }

  function overallStats() {
    var seen = 0, mastered = 0, n = 0, c = 0;
    BANK.forEach(function (q) { var s = qStat(q.id); if (s) { seen++; n += s.n; c += s.c; if (s.last) mastered++; } });
    var readiness = CHAPTERS.reduce(function (acc, ch) { return acc + chapterStats(ch.id).mastery * (ch.minutes / TOTAL_MIN); }, 0);
    return { total: BANK.length, seen: seen, mastered: mastered, answered: n, correct: c, readiness: readiness };
  }

  function lastAttempt(key) {
    for (var i = state.attempts.length - 1; i >= 0; i--) if (state.attempts[i].key === key) return state.attempts[i];
    return null;
  }
  function bestAttempt(key) {
    var best = null;
    state.attempts.forEach(function (a) { if (a.key === key && (!best || a.score / a.total > best.score / best.total)) best = a; });
    return best;
  }

  function weakLOs(limit) {
    var all = Object.keys(LO_INDEX).map(loStats);
    var weak = all.filter(function (s) { return s.status === "weak"; });
    weak.sort(function (a, b) { return a.score - b.score; });
    return limit ? weak.slice(0, limit) : weak;
  }

  // ---------- Sessions ----------
  function testKey(ch, t) { return "ch" + ch + "-t" + t; }

  function newSession(key, kind, title, qids, opts) {
    opts = opts || {};
    var s = {
      key: key, kind: kind, title: title, qids: qids,
      orders: {}, answers: {}, submitted: false,
      startedAt: Date.now(), submittedAt: null,
      timeLimitSec: opts.timeLimitSec || 0,
      points: !!opts.points, passPoints: opts.passPoints || 0,
      back: opts.back || "#dashboard"
    };
    qids.forEach(function (id) {
      var q = BY_ID[id];
      s.orders[id] = opts.shuffleOptions ? shuffle(range(q.options.length)) : range(q.options.length);
    });
    state.sessions[key] = s;
    save();
    return s;
  }

  function getOrCreateTestSession(ch, t) {
    var key = testKey(ch, t);
    var s = state.sessions[key];
    var ids = testQuestions(ch, t).map(function (q) { return q.id; });
    if (!s || !sameSet(s.qids, ids)) {
      s = newSession(key, "test", "Chapter " + ch + " – Test " + t, ids, { shuffleOptions: true, back: "#ch-" + ch + "-summary" });
    }
    return s;
  }

  // Adaptive selection: prioritises weak learning objectives, questions answered wrong last time, then unseen ones.
  function adaptivePick(pool, size, focusLOs) {
    var loScore = {};
    Object.keys(LO_INDEX).forEach(function (code) { var s = loStats(code); loScore[code] = s.score === null ? 0.5 : s.score; });
    var scored = pool.map(function (q) {
      var s = qStat(q.id);
      var p = (1 - loScore[q.lo]) * 2;
      if (!s) p += 0.9;
      else if (!s.last) p += 1.6;
      else if (s.c >= 2) p -= 0.8;
      if (focusLOs && focusLOs.indexOf(q.lo) >= 0) p += 2;
      p += Math.random() * 0.7;
      return { q: q, p: p };
    });
    scored.sort(function (a, b) { return b.p - a.p; });
    var perLO = {}, picked = [];
    var cap = focusLOs && focusLOs.length ? Math.ceil(size / focusLOs.length) + 2 : 5;
    scored.forEach(function (x) {
      if (picked.length >= size) return;
      var k = x.q.lo; perLO[k] = perLO[k] || 0;
      if (perLO[k] >= cap) return;
      perLO[k]++; picked.push(x.q);
    });
    // fill if caps left us short
    scored.forEach(function (x) { if (picked.length < size && picked.indexOf(x.q) < 0) picked.push(x.q); });
    return shuffle(picked).map(function (q) { return q.id; });
  }

  function startPractice(scope, focusLOs) {
    var pool, key, title, back;
    if (scope === "all") {
      pool = BANK; key = "practice-all"; title = "Adaptive practice – weak points (all chapters)"; back = "#dashboard";
    } else if (scope === "focus") {
      pool = BANK; key = "practice-focus"; title = "Focused practice – " + focusLOs.map(function (c) { return "GenAI-" + c; }).join(", "); back = "#dashboard";
    } else {
      pool = chapterQuestions(scope); key = "practice-ch" + scope; title = "Chapter " + scope + " – Adaptive practice"; back = "#ch-" + scope + "-summary";
    }
    var ids = adaptivePick(pool, Math.min(TEST_SIZE, pool.length), focusLOs);
    newSession(key, "practice", title, ids, { shuffleOptions: true, back: back });
    return key;
  }

  function startRetryWrong(fromKey) {
    var s = state.sessions[fromKey];
    if (!s) return null;
    var wrong = s.qids.filter(function (id) { return !isCorrect(BY_ID[id], s.answers[id] || []); });
    if (!wrong.length) return null;
    var key = "retry-" + fromKey;
    newSession(key, "practice", "Retry wrong answers – " + s.title, shuffle(wrong), { shuffleOptions: true, back: s.back });
    return key;
  }

  function startMock() {
    var per = CHAPTERS.map(function (ch) { return { ch: ch.id, n: Math.round(MOCK_SIZE * ch.minutes / TOTAL_MIN) }; });
    var diff = MOCK_SIZE - per.reduce(function (s, x) { return s + x.n; }, 0);
    per[1].n += diff; // adjust on the largest chapter (Ch. 2)
    var ids = [];
    per.forEach(function (x) {
      ids = ids.concat(shuffle(chapterQuestions(x.ch)).slice(0, x.n).map(function (q) { return q.id; }));
    });
    newSession("mock", "mock", "Mock exam (" + MOCK_SIZE + " questions, " + MOCK_MINUTES + " min)", ids, { shuffleOptions: true, timeLimitSec: MOCK_MINUTES * 60, back: "#dashboard" });
  }

  function isCorrect(q, sel) {
    sel = sel || [];
    if (q.type === "match") return q.key.every(function (k, i) { return sel[i] === k; });
    return sameSet(sel, q.answer);
  }
  function isAnswered(q, sel) {
    sel = sel || [];
    if (q.type === "match") return q.key.every(function (k, i) { return typeof sel[i] === "number" && sel[i] >= 0; });
    return sel.length > 0;
  }
  function sessionPoints(s) {
    var got = 0, total = 0;
    s.qids.forEach(function (id) { var q = BY_ID[id]; var p = q.pts || 1; total += p; if (isCorrect(q, s.answers[id])) got += p; });
    return { got: got, total: total };
  }

  function startOfficial(examId, part) {
    var ex = officialById(examId);
    if (!ex) return null;
    var extra = part === "extra";
    var qs = extra ? ex.extra : ex.questions;
    var key = "official-" + examId + (extra ? "-extra" : "");
    newSession(key, "official", ex.meta.shortTitle + (extra ? " – additional questions" : ""), qs.map(function (q) { return q.id; }), {
      points: true, passPoints: extra ? 0 : ex.meta.passPoints,
      timeLimitSec: extra ? 0 : ex.meta.minutes * 60, back: "#official"
    });
    return key;
  }

  function submitSession(s) {
    if (s.submitted) return;
    var correct = 0;
    var now = Date.now();
    s.qids.forEach(function (id) {
      var q = BY_ID[id];
      var ok = isCorrect(q, s.answers[id]);
      if (ok) correct++;
      var st = state.q[id] || { n: 0, c: 0, last: false, t: 0 };
      st.n++; if (ok) st.c++; st.last = ok; st.t = now;
      state.q[id] = st;
    });
    s.submitted = true;
    s.submittedAt = now;
    var att = { key: s.key, kind: s.kind, title: s.title, date: now, score: correct, total: s.qids.length, sec: Math.round((now - s.startedAt) / 1000) };
    if (s.points) { var pts = sessionPoints(s); att.score = pts.got; att.total = pts.total; att.unit = "pts"; }
    state.attempts.push(att);
    save();
  }

  // ---------- Router ----------
  function route() {
    hideTip();
    stopTimer();
    activeSession = null;
    // Routes are plain hash names (e.g. #ch-2-test-1) so they also work inside sandboxed frames.
    var h = currentHash.replace(/^#\/?/, "");
    var m;
    $side.classList.remove("open");
    if (!h || h === "dashboard") renderDashboard();
    else if ((m = /^ch-(\d+)(?:-(summary|practice|test-(\d+)))?$/.exec(h))) {
      var ch = parseInt(m[1], 10);
      if (!chapterById(ch)) return go("#dashboard");
      state.openChapters[ch] = true; save();
      if (m[3]) renderSession(getOrCreateTestSession(ch, Math.min(TESTS_PER_CHAPTER, parseInt(m[3], 10)) || 1));
      else if (m[2] === "practice") {
        var key = "practice-ch" + ch;
        if (!state.sessions[key]) startPractice(ch);
        renderSession(state.sessions[key]);
      } else renderSummary(ch);
    } else if (h === "practice" || h === "practice-focus") {
      var k = h === "practice-focus" ? "practice-focus" : "practice-all";
      if (!state.sessions[k]) { if (k === "practice-focus") return go("#dashboard"); startPractice("all"); }
      renderSession(state.sessions[k]);
    } else if (h.indexOf("retry-") === 0) {
      var s = state.sessions[h];
      if (!s) return go("#dashboard");
      renderSession(s);
    } else if (h === "mock") {
      if (!state.sessions.mock) renderMockIntro(); else renderSession(state.sessions.mock);
    } else if (h === "official") {
      renderOfficial();
    } else if ((m = /^official-(.+?)(-extra)?$/.exec(h)) && officialById(m[1])) {
      var okey = "official-" + m[1] + (m[2] || "");
      if (!state.sessions[okey]) startOfficial(m[1], m[2] ? "extra" : "main");
      renderSession(state.sessions[okey]);
    } else renderDashboard();
    renderSidebar();
    renderTopbar();
    window.scrollTo(0, 0);
  }
  var currentHash = location.hash || "#dashboard";
  var activeSession = null;
  function go(h) {
    currentHash = h;
    try { if (location.hash !== h) history.pushState(null, "", h); } catch (e) { /* sandboxed frame: keep in-memory route */ }
    route();
  }
  window.addEventListener("hashchange", function () {
    if (location.hash && location.hash !== currentHash) { currentHash = location.hash; route(); }
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    go(a.getAttribute("href"));
  });

  // ---------- In-page dialogs (browser confirm/alert are blocked in some frames) ----------
  function confirmBox(msg, yesLabel, onYes) {
    var wrap = document.createElement("div");
    wrap.className = "modal-backdrop";
    wrap.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><p>' + esc(msg) + '</p><div class="btn-row"><button class="btn ghost" data-act="no">Cancel</button><button class="btn" data-act="yes">' + esc(yesLabel) + "</button></div></div>";
    document.body.appendChild(wrap);
    wrap.querySelector('[data-act="yes"]').focus();
    wrap.addEventListener("click", function (e) {
      var act = e.target.getAttribute && e.target.getAttribute("data-act");
      if (act || e.target === wrap) { wrap.remove(); if (act === "yes") onYes(); }
    });
  }
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove("show"); }, 3500);
  }

  // ---------- Sidebar ----------
  function scoreBadge(key) {
    var a = lastAttempt(key);
    if (!a) return '<span class="badge">—</span>';
    var ok = a.score / a.total >= PASS;
    return '<span class="badge ' + (ok ? "good" : "bad") + '">' + a.score + "/" + a.total + "</span>";
  }
  function renderSidebar() {
    var h = currentHash;
    function item(href, label, extra, num) {
      var active = h === href ? " active" : "";
      return '<a class="nav-item' + active + '" href="' + href + '">' + (num ? '<span class="num">' + num + "</span>" : "") + '<span class="label">' + label + "</span>" + (extra || "") + "</a>";
    }
    var html = '<div class="nav-section">Overview</div>';
    html += item("#dashboard", "📊 Statistics &amp; progress");
    html += item("#practice", "🎯 Weak-point practice", scoreBadge("practice-all"));
    html += item("#mock", "⏱ Mock exam (40 Q)", scoreBadge("mock"));
    html += '<div class="nav-section">Official exams</div>';
    html += item("#official", "🏛 All official exams");
    OFFICIAL.forEach(function (e) {
      html += item("#official-" + e.meta.id, "📄 " + esc(e.meta.shortTitle), scoreBadge("official-" + e.meta.id));
    });
    html += '<div class="nav-section">Chapters</div>';
    CHAPTERS.forEach(function (ch) {
      var open = state.openChapters[ch.id] ? " open" : "";
      var cs = chapterStats(ch.id);
      html += '<div class="chapter' + open + '" data-ch="' + ch.id + '">';
      html += '<button class="nav-item ch-toggle" data-ch="' + ch.id + '"><span class="num">' + ch.id + '</span><span class="label">Chapter ' + ch.id + "<br><span class='small muted'>" + esc(ch.title) + '</span></span><span class="pct">' + pct(cs.mastered, cs.total) + '%</span><span class="chev">›</span></button>';
      html += '<div class="submenu">';
      html += item("#ch-" + ch.id + "-summary", "📘 Summary");
      for (var t = 1; t <= TESTS_PER_CHAPTER; t++) html += item("#ch-" + ch.id + "-test-" + t, "📝 Test " + t, scoreBadge(testKey(ch.id, t)));
      html += item("#ch-" + ch.id + "-practice", "🎯 Adaptive practice", scoreBadge("practice-ch" + ch.id));
      html += "</div></div>";
    });
    $side.innerHTML = html;
  }
  $side.addEventListener("click", function (e) {
    var b = e.target.closest(".ch-toggle");
    if (!b) return;
    var id = b.getAttribute("data-ch");
    state.openChapters[id] = !state.openChapters[id];
    save();
    b.parentElement.classList.toggle("open");
  });
  document.getElementById("menuBtn").addEventListener("click", function () { $side.classList.toggle("open"); });

  function renderTopbar() {
    var o = overallStats();
    var html = '<span title="Questions whose latest answer was correct">Learned: <b>' + pct(o.mastered, o.total) + "%</b></span>";
    var s = activeSession;
    if (s && s.timeLimitSec && !s.submitted) html = '<span class="timer" id="timer">--:--</span>' + html;
    $topRight.innerHTML = html;
  }

  // ---------- Summary page ----------
  function renderSummary(chId) {
    var ch = chapterById(chId);
    var cs = chapterStats(chId);
    var html = '<div class="crumbs">Chapter ' + ch.id + " · " + ch.minutes + " minutes of training · " + ch.los.length + " learning objectives</div>";
    html += "<h1>" + ch.id + ". " + esc(ch.title) + "</h1>";
    html += '<p class="muted">Summary based on the ISTQB® CT-GenAI Syllabus v1.0. Mastery for this chapter: <b>' + pct(cs.mastered, cs.total) + "%</b> (" + cs.mastered + "/" + cs.total + " questions correct on the latest try).</p>";

    html += '<div class="card"><h2 style="margin-top:0">Practice this chapter</h2><div class="test-cards">';
    for (var t = 1; t <= TESTS_PER_CHAPTER; t++) {
      var k = testKey(chId, t), la = lastAttempt(k), ba = bestAttempt(k);
      html += '<a class="test-card" href="#ch-' + chId + "-test-" + t + '"><div class="t">📝 Test ' + t + '</div><div class="small muted">' + TEST_SIZE + " questions</div>" +
        '<div class="small" style="margin-top:6px">' + (la ? "Last: <b>" + la.score + "/" + la.total + "</b> · Best: <b>" + ba.score + "/" + ba.total + "</b>" : "Not taken yet") + "</div></a>";
    }
    html += '<a class="test-card" href="#ch-' + chId + '-practice"><div class="t">🎯 Adaptive practice</div><div class="small muted">20 questions picked from your weak points in this chapter</div></a>';
    html += "</div></div>";

    html += '<div class="card"><h2 style="margin-top:0">Learning objectives</h2><ul class="lo-list">';
    ch.los.forEach(function (lo) {
      var s = loStats(lo.code);
      html += '<li><span class="lo-code">GenAI-' + lo.code + '</span><span class="k">' + lo.k + '</span><span style="flex:1">' + esc(lo.text) + '</span><span class="status ' + s.status + '">' + statusLabel(s) + "</span></li>";
    });
    html += "</ul></div>";

    html += '<div class="card"><h2 style="margin-top:0">Keywords</h2><div class="chips">' + ch.keywords.map(function (k) { return '<span class="chip">' + esc(k) + "</span>"; }).join("") + "</div></div>";
    html += '<div class="card summary"><h2 style="margin-top:0">Chapter summary</h2>' + ch.summary + "</div>";
    $app.innerHTML = html;
  }
  function statusLabel(s) {
    if (s.status === "new") return "Not started";
    var p = Math.round(s.score * 100) + "%";
    return (s.status === "strong" ? "Strong " : s.status === "ok" ? "OK " : "Weak ") + p;
  }

  // ---------- Quiz rendering ----------
  var timerHandle = null;
  function stopTimer() { if (timerHandle) { clearInterval(timerHandle); timerHandle = null; } }

  function renderMockIntro() {
    var html = '<div class="crumbs">Mock exam</div><h1>Mock exam</h1>';
    html += '<div class="card"><p>Simulates the real exam: <b>' + MOCK_SIZE + " questions</b> drawn from all chapters, weighted by the syllabus training time of each chapter, with a <b>" + MOCK_MINUTES + " minute</b> timer. Pass mark in this app: <b>" + Math.round(PASS * 100) + "%</b>.</p>" +
      '<p class="muted small">Check the official iSQI/ISTQB exam structure for the exact number of questions, points and time for your exam session.</p>' +
      '<div class="btn-row"><button class="btn" id="startMock">Start mock exam</button></div></div>';
    $app.innerHTML = html;
    document.getElementById("startMock").onclick = function () { startMock(); route(); };
  }

  function renderSession(s) {
    activeSession = s;
    var submitted = s.submitted;
    var answeredCount = s.qids.filter(function (id) { return isAnswered(BY_ID[id], s.answers[id]); }).length;
    var html = '<div class="crumbs"><a href="' + s.back + '">← Back</a></div>';
    html += '<div class="quiz-head"><div><h1>' + esc(s.title) + '</h1><div class="muted small">' + s.qids.length + " questions · " +
      (s.kind === "official" ? sessionPoints(s).total + " points · official ISTQB® questions in the original option order" + (s.timeLimitSec ? " · " + Math.round(s.timeLimitSec / 60) + " min timer" : "") :
       s.kind === "test" ? "fixed question set, options shuffled on each attempt" : "options shuffled") + "</div></div>";
    html += '<label class="switch" title="Show explanations when hovering over an option before submitting"><input type="checkbox" id="hoverToggle"' + (state.settings.hoverBefore ? " checked" : "") + "> Study mode: hover explanations before submit</label></div>";

    if (submitted) html += resultBlock(s);
    else html += '<div class="progress-line"><div id="progressFill" style="width:' + pct(answeredCount, s.qids.length) + '%"></div></div>';

    html += '<div id="questions" class="' + (submitted ? "reviewed" : "") + '">';
    s.qids.forEach(function (id, i) { html += questionBlock(s, BY_ID[id], i); });
    html += "</div>";

    if (!submitted) {
      html += '<div class="submit-bar"><span id="answeredInfo">' + answeredCount + " / " + s.qids.length + " answered</span>" +
        '<div class="btn-row"><button class="btn ghost" id="resetBtn">Clear answers</button><button class="btn" id="submitBtn">Submit test</button></div></div>';
    }
    $app.innerHTML = html;
    bindSession(s);
  }

  function resultBlock(s) {
    var correct = s.qids.filter(function (id) { return isCorrect(BY_ID[id], s.answers[id]); }).length;
    var total = s.qids.length, wrong = total - correct;
    var unanswered = s.qids.filter(function (id) { return !isAnswered(BY_ID[id], s.answers[id]); }).length;
    var p = pct(correct, total), pass = correct / total >= PASS;
    var pts = s.points ? sessionPoints(s) : null;
    var verdict;
    if (pts) {
      p = pct(pts.got, pts.total);
      var need = s.passPoints || Math.ceil(pts.total * PASS);
      pass = pts.got >= need;
      verdict = (pass ? "✅ Passed: " : "Not yet: ") + pts.got + " / " + pts.total + " points (pass mark " + need + " points)";
    } else {
      verdict = pass ? "✅ Passed (≥ " + Math.round(PASS * 100) + "%)" : "Not yet: you need ≥ " + Math.round(PASS * 100) + "% to pass";
    }
    // LO breakdown for this attempt
    var byLO = {};
    s.qids.forEach(function (id) {
      var q = BY_ID[id]; var r = byLO[q.lo] || (byLO[q.lo] = { n: 0, c: 0 });
      r.n++; if (isCorrect(q, s.answers[id])) r.c++;
    });
    var loRows = Object.keys(byLO).sort().map(function (code) {
      var r = byLO[code];
      return "<tr><td><span class='lo-code'>GenAI-" + code + "</span></td><td class='small'>" + esc(LO_INDEX[code].text) + "</td><td class='num'>" + r.c + "/" + r.n + "</td><td><div class='bar" + (r.c / r.n < PASS ? " weak" : "") + "'><div style='width:" + pct(r.c, r.n) + "%'></div></div></td></tr>";
    }).join("");
    var html = '<div class="card"><div class="result-hero"><div class="ring" style="--p:' + p + '"><div>' + p + '%</div></div><div>' +
      '<div class="verdict">' + verdict + "</div>" +
      '<div class="result-stats" style="margin:10px 0"><span class="stat-pill ok">✓ ' + correct + ' correct</span><span class="stat-pill ko">✗ ' + wrong + " wrong</span>" +
      (unanswered ? '<span class="stat-pill neutral">' + unanswered + " unanswered</span>" : "") +
      '<span class="stat-pill neutral">⏱ ' + fmtTime((s.submittedAt - s.startedAt) / 1000) + "</span></div>" +
      '<div class="btn-row">' +
      (wrong ? '<button class="btn" id="retryWrong">Retry only my wrong answers</button>' : "") +
      '<button class="btn secondary" id="retake">' + (s.kind === "test" || s.kind === "official" ? "Retake this test" : "New question set") + "</button>" +
      '<a class="btn ghost" href="#dashboard">View statistics</a></div></div></div>' +
      '<details style="margin-top:14px"><summary><b>Result by learning objective</b></summary><table class="tbl" style="margin-top:8px"><tr><th>LO</th><th>Objective</th><th>Score</th><th></th></tr>' + loRows + "</table></details>" +
      '<div class="filter-row"><button class="btn ghost" data-filter="all">Show all</button><button class="btn dark" data-filter="wrong">Only wrong (' + wrong + ')</button><button class="btn secondary" data-filter="right">Only correct (' + correct + ")</button></div>" +
      '<p class="hover-hint">Tip: hover over any option to see why it is correct or incorrect.</p></div>';
    return html;
  }

  function questionBlock(s, q, i) {
    var sel = s.answers[q.id] || [];
    var multi = q.answer.length > 1;
    var order = s.orders[q.id] || range(q.options.length);
    var submitted = s.submitted;
    var ok = submitted && isCorrect(q, sel);
    var cls = "card question" + (submitted ? (ok ? " is-right" : " is-wrong") : "");
    var html = '<div class="' + cls + '" id="q-' + q.id + '" data-qid="' + q.id + '" data-ok="' + (submitted ? (ok ? 1 : 0) : "") + '">';
    html += '<div class="q-top"><span class="q-num">Question ' + (q.official ? "#" + q.num : i + 1) + (q.official ? " (" + q.pts + (q.pts > 1 ? " points" : " point") + ")" : "") + '</span><span class="q-meta">GenAI-' + q.lo + " · " + LO_INDEX[q.lo].k + " · Ch. " + q.ch + "</span></div>";
    html += '<div class="q-stem">' + esc(q.stem) + "</div>";
    if (q.type === "match") return html + matchBlock(s, q, sel, ok) + "</div>";
    if (multi) html += '<div class="q-select">Select ' + (q.answer.length === 2 ? "TWO" : q.answer.length) + " options.</div>";
    html += '<div class="options">';
    order.forEach(function (oi, pos) {
      var o = q.options[oi];
      var checked = sel.indexOf(oi) >= 0;
      var isAns = q.answer.indexOf(oi) >= 0;
      var oc = "option";
      var mark = "";
      if (submitted) {
        if (isAns && checked) { oc += " correct"; mark = "✓ Your answer"; }
        else if (isAns) { oc += " correct missed"; mark = "✓ Correct answer"; }
        else if (checked) { oc += " wrong"; mark = "✗ Your answer"; }
      } else if (checked) oc += " selected";
      html += '<label class="' + oc + '" data-oi="' + oi + '">' +
        '<input type="' + (multi ? "checkbox" : "radio") + '" name="' + q.id + '" value="' + oi + '"' + (checked ? " checked" : "") + (submitted ? " disabled" : "") + ">" +
        '<span class="letter">' + LETTERS[pos] + ')</span><span class="otext">' + esc(o.text) + "</span>" + (mark ? '<span class="mark">' + mark + "</span>" : "") + "</label>";
    });
    html += "</div>";
    if (submitted) {
      var letters = order.map(function (oi, pos) { return q.answer.indexOf(oi) >= 0 ? LETTERS[pos] : null; }).filter(Boolean).join(", ");
      var why = q.answer.map(function (oi) { return esc(q.options[oi].why); }).join("<br>");
      html += '<div class="q-result ' + (ok ? "ok" : "ko") + '"><b>' + (ok ? "✓ Correct." : (sel.length ? "✗ Incorrect." : "✗ Not answered.") + " Correct answer: " + letters) + "</b><br>" + why + "</div>";
    }
    html += "</div>";
    return html;
  }

  function matchBlock(s, q, sel, ok) {
    var submitted = s.submitted;
    var html = '<div class="match">';
    q.items.forEach(function (item, i) {
      var v = typeof sel[i] === "number" ? sel[i] : -1;
      var right = v === q.key[i];
      html += '<div class="match-row' + (submitted ? (right ? " right" : " wrong") : "") + '"><span class="match-item">' + esc(item) + "</span>" +
        '<select data-qid="' + q.id + '" data-item="' + i + '"' + (submitted ? " disabled" : "") + ' aria-label="' + esc(item) + '"><option value="-1">Choose…</option>' +
        q.choices.map(function (c, ci) { return '<option value="' + ci + '"' + (ci === v ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("") + "</select>" +
        (submitted && !right ? '<span class="match-fix">✓ ' + esc(q.choices[q.key[i]]) + "</span>" : "") + "</div>";
    });
    html += "</div>";
    if (submitted) html += '<div class="q-result ' + (ok ? "ok" : "ko") + '"><b>' + (ok ? "✓ Correct." : "✗ Incorrect. The correct choice is shown under each wrong row.") + "</b><br>" + esc(q.why) + "</div>";
    return html;
  }

  function bindSession(s) {
    var root = document.getElementById("questions");
    var ht = document.getElementById("hoverToggle");
    ht.onchange = function () { state.settings.hoverBefore = ht.checked; save(); };

    if (!s.submitted) {
      root.addEventListener("change", function (e) {
        var inp = e.target;
        if (inp.tagName === "SELECT" && inp.getAttribute("data-qid")) {
          var mq = BY_ID[inp.getAttribute("data-qid")];
          var arr = (s.answers[mq.id] || []).slice();
          arr[parseInt(inp.getAttribute("data-item"), 10)] = parseInt(inp.value, 10);
          s.answers[mq.id] = arr;
          save();
          updateAnswered();
          return;
        }
        if (!inp.name) return;
        var q = BY_ID[inp.name];
        var multi = q.answer.length > 1;
        var oi = parseInt(inp.value, 10);
        var sel = (s.answers[q.id] || []).slice();
        if (multi) {
          if (inp.checked) { if (sel.indexOf(oi) < 0) sel.push(oi); } else sel = sel.filter(function (x) { return x !== oi; });
        } else sel = [oi];
        s.answers[q.id] = sel;
        save();
        var card = document.getElementById("q-" + q.id);
        card.querySelectorAll(".option").forEach(function (l) {
          l.classList.toggle("selected", sel.indexOf(parseInt(l.getAttribute("data-oi"), 10)) >= 0);
        });
        updateAnswered();
      });
      var updateAnswered = function () {
        var n = s.qids.filter(function (id) { return isAnswered(BY_ID[id], s.answers[id]); }).length;
        document.getElementById("answeredInfo").textContent = n + " / " + s.qids.length + " answered";
        document.getElementById("progressFill").style.width = pct(n, s.qids.length) + "%";
      };
      document.getElementById("submitBtn").onclick = function () {
        var missing = s.qids.filter(function (id) { return !isAnswered(BY_ID[id], s.answers[id]); }).length;
        var multiIncomplete = s.qids.filter(function (id) { var q = BY_ID[id]; var a = s.answers[id] || []; return q.answer.length > 1 && a.length && a.length !== q.answer.length; }).length;
        var msg = "";
        if (missing) msg += missing + " question(s) are unanswered. ";
        if (multiIncomplete) msg += multiIncomplete + " multi-select question(s) have the wrong number of options selected. ";
        var doSubmit = function () { submitSession(s); route(); };
        if (msg) confirmBox(msg + "Submit anyway?", "Submit", doSubmit); else doSubmit();
      };
      document.getElementById("resetBtn").onclick = function () {
        confirmBox("Clear all answers in this test?", "Clear answers", function () {
          s.answers = {}; s.startedAt = Date.now(); save(); route();
        });
      };
      if (s.timeLimitSec) startTimer(s);
    } else {
      var rw = document.getElementById("retryWrong");
      if (rw) rw.onclick = function () { var k = startRetryWrong(s.key); if (k) go("#retry-" + s.key); };
      document.getElementById("retake").onclick = function () {
        if (s.kind === "test") { delete state.sessions[s.key]; save(); route(); }
        else if (s.kind === "official") { var om = /^official-(.+?)(-extra)?$/.exec(s.key); startOfficial(om[1], om[2] ? "extra" : "main"); route(); }
        else if (s.kind === "mock") { startMock(); route(); }
        else if (s.key === "practice-all") { startPractice("all"); route(); }
        else if (s.key === "practice-focus") { startPractice("focus", weakLOs(5).map(function (w) { return w.code; })); route(); }
        else if (s.key.indexOf("practice-ch") === 0) { startPractice(parseInt(s.key.replace("practice-ch", ""), 10)); route(); }
        else if (s.key.indexOf("retry-") === 0) { var k = startRetryWrong(s.key.replace("retry-", "")); if (k) route(); else go(s.back); }
      };
      document.querySelectorAll("[data-filter]").forEach(function (b) {
        b.onclick = function () {
          var f = b.getAttribute("data-filter");
          root.querySelectorAll(".question").forEach(function (c) {
            var ok = c.getAttribute("data-ok") === "1";
            c.style.display = f === "all" || (f === "wrong" && !ok) || (f === "right" && ok) ? "" : "none";
          });
        };
      });
    }

    // Hover explanations
    root.addEventListener("mouseover", function (e) {
      var opt = e.target.closest(".option");
      if (!opt) return;
      if (!s.submitted && !state.settings.hoverBefore) return;
      var q = BY_ID[opt.closest(".question").getAttribute("data-qid")];
      var oi = parseInt(opt.getAttribute("data-oi"), 10);
      var o = q.options[oi];
      var correct = q.answer.indexOf(oi) >= 0;
      showTip(opt, (correct ? "✓ Why this is correct" : "✗ Why this is incorrect"), o.why, correct);
    });
    root.addEventListener("mouseout", function (e) {
      var opt = e.target.closest(".option");
      if (opt && !opt.contains(e.relatedTarget)) hideTip();
    });
  }

  function startTimer(s) {
    function tick() {
      var left = s.timeLimitSec - (Date.now() - s.startedAt) / 1000;
      var el = document.getElementById("timer");
      if (el) el.textContent = "⏱ " + fmtTime(left);
      if (left <= 0) { stopTimer(); submitSession(s); route(); toast("Time is up. Your mock exam was submitted."); }
    }
    tick();
    timerHandle = setInterval(tick, 1000);
  }

  // ---------- Tooltip ----------
  function showTip(el, title, text, correct) {
    $tip.innerHTML = '<span class="tt-title">' + esc(title) + "</span>" + esc(text);
    $tip.classList.toggle("is-correct", !!correct);
    $tip.classList.add("show");
    var r = el.getBoundingClientRect();
    var tw = Math.min(380, window.innerWidth - 24);
    $tip.style.maxWidth = tw + "px";
    var tr = $tip.getBoundingClientRect();
    var left = Math.min(Math.max(12, r.left + r.width / 2 - tr.width / 2), window.innerWidth - tr.width - 12);
    var top = r.top - tr.height - 10;
    if (top < 64) top = r.bottom + 10;
    $tip.style.left = left + "px";
    $tip.style.top = top + "px";
  }
  function hideTip() { $tip.classList.remove("show"); }
  window.addEventListener("scroll", hideTip, { passive: true });

  // ---------- Official exams page ----------
  function renderOfficial() {
    var html = '<div class="crumbs">Official exams</div><h1>Official CT-GenAI exams</h1>';
    html += '<p class="muted">Every official sample exam published for ISTQB® CT-GenAI so far. Real exam questions are confidential and are never published: these sample exams are the closest official material.</p>';
    html += '<div class="card"><h2 style="margin-top:0">Real exam format</h2><div class="exam-facts">' +
      '<div><b>40</b><span>questions</span></div><div><b>46</b><span>points (some questions are worth 2)</span></div>' +
      '<div><b>30</b><span>points to pass (65%)</span></div><div><b>60</b><span>minutes (+25% for non-native speakers)</span></div></div>' +
      '<p class="small muted">Questions and points as in the official sample exam and the ASTQB sample (46 points, pass 30). Confirm the details for your session with iSQI.</p></div>';

    html += '<div class="card"><h2 style="margin-top:0">Take in this app</h2><div class="test-cards">';
    OFFICIAL.forEach(function (e) {
      var k = "official-" + e.meta.id, la = lastAttempt(k), ba = bestAttempt(k);
      var total = e.questions.reduce(function (a, q) { return a + q.pts; }, 0);
      html += '<a class="test-card" href="#' + k + '"><div class="t">📄 ' + esc(e.meta.title) + '</div><div class="small muted">' + e.questions.length + " questions · " + total + " points · " + e.meta.minutes + " min timer</div>" +
        '<div class="small muted">' + esc(e.meta.version) + "</div>" +
        '<div class="small" style="margin-top:6px">' + (la ? "Last: <b>" + la.score + "/" + la.total + " pts</b> · Best: <b>" + ba.score + "/" + ba.total + " pts</b>" : "Not taken yet") + "</div></a>";
      if (e.extra.length) {
        var kx = k + "-extra", lx = lastAttempt(kx);
        html += '<a class="test-card" href="#' + kx + '"><div class="t">🧩 ' + esc(e.meta.shortTitle) + ' – additional questions</div><div class="small muted">' + e.extra.length + " ordering and matching questions from the appendix</div>" +
          '<div class="small" style="margin-top:6px">' + (lx ? "Last: <b>" + lx.score + "/" + lx.total + " pts</b>" : "Not taken yet") + "</div></a>";
      }
    });
    html += '<a class="test-card" href="#mock"><div class="t">⏱ Mock exam (this app)</div><div class="small muted">40 new questions in the real exam format, drawn from all chapters</div></a>';
    html += "</div>";
    OFFICIAL.forEach(function (e) {
      html += '<p class="small muted" style="margin-top:12px">' + esc(e.meta.source) + " Reproduced for non-commercial exam preparation with the source acknowledged. " +
        e.meta.links.map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + esc(l[0]) + "</a>"; }).join(" · ") + "</p>";
    });
    html += "</div>";

    html += '<div class="card"><h2 style="margin-top:0">Other official samples (open as PDF)</h2><p class="small muted">These are copyrighted with all rights reserved, so the app links to them instead of copying them.</p><ul class="link-list">' +
      '<li><b>ASTQB CT-GenAI v1.1 Sample Exam</b> (46 points, pass 30) · <a href="https://atsqa.org/assets/documents/ASTQB-GenAI_Sample-Questions.pdf" target="_blank" rel="noopener">Questions</a> · <a href="https://atsqa.org/assets/documents/ASTQB-GenAI_Sample-Answers.pdf" target="_blank" rel="noopener">Answers</a></li>' +
      '<li><b>ISTQB® Sample Exam set A v1.1</b> (for syllabus v1.1, German GTB edition) · <a href="https://isqi.org/ISTQB-Certified-Tester-Testing-with-Generative-AI-CT-GenAI/CT-GenAI" target="_blank" rel="noopener">iSQI CT-GenAI downloads</a></li>' +
      '<li><b>ISTQB® CT-GenAI Syllabus v1.0</b> · <a href="https://atsqa.org/assets/documents/CT-GenAI-Syllabus-v1.0.pdf" target="_blank" rel="noopener">PDF</a></li>' +
      "</ul></div>";
    $app.innerHTML = html;
  }

  // ---------- Dashboard ----------
  function renderDashboard() {
    var o = overallStats();
    var tests = state.attempts.filter(function (a) { return a.kind === "test"; });
    var avg = tests.length ? tests.reduce(function (s, a) { return s + a.score / a.total; }, 0) / tests.length : 0;
    var mocks = state.attempts.filter(function (a) { return a.kind === "mock"; });
    var doneTests = {};
    tests.forEach(function (a) { doneTests[a.key] = true; });

    var html = "<h1>Statistics &amp; progress</h1><p class='muted'>All progress is saved in this browser (localStorage).</p>";
    html += '<div class="kpis">' +
      kpi("Learned", pct(o.mastered, o.total) + "%", o.mastered + " of " + o.total + " questions correct on latest try", true) +
      kpi("Exam readiness", Math.round(o.readiness * 100) + "%", "Mastery weighted by chapter weight") +
      kpi("Accuracy", o.answered ? pct(o.correct, o.answered) + "%" : "—", o.correct + " / " + o.answered + " answers correct") +
      kpi("Coverage", pct(o.seen, o.total) + "%", o.seen + " of " + o.total + " questions seen") +
      kpi("Tests done", Object.keys(doneTests).length + " / " + CHAPTERS.length * TESTS_PER_CHAPTER, tests.length + " attempts · avg " + Math.round(avg * 100) + "%") +
      kpi("Mock exams", mocks.length ? mocks[mocks.length - 1].score + "/" + mocks[mocks.length - 1].total : "—", mocks.length ? mocks.length + " taken · last result" : "Not taken yet") +
      "</div>";

    // Weak points
    var weak = weakLOs(6);
    html += '<div class="card"><h2 style="margin-top:0">🎯 Your weak points</h2>';
    if (!o.answered) html += '<div class="empty">Take a test first. Your weak learning objectives will appear here.</div>';
    else if (!weak.length) html += '<div class="empty">No weak learning objectives right now. Keep practising: take the tests you have not done yet and the mock exam.</div>';
    else {
      html += '<p class="muted small">Learning objectives with a score below ' + Math.round(PASS * 100) + "% (latest answers count more). Practise them with targeted questions.</p>";
      html += '<table class="tbl"><tr><th>LO</th><th>Objective</th><th>Score</th><th></th><th></th></tr>';
      weak.forEach(function (w) {
        var lo = LO_INDEX[w.code];
        html += "<tr><td><span class='lo-code'>GenAI-" + w.code + "</span> <span class='k'>" + lo.k + "</span></td><td class='small'>" + esc(lo.text) + "</td><td class='num'>" + Math.round(w.score * 100) + "%</td><td><div class='bar weak'><div style='width:" + Math.round(w.score * 100) + "%'></div></div></td>" +
          "<td><a class='small' href='#ch-" + lo.chapter + "-summary'>Read summary</a></td></tr>";
      });
      html += '</table><div class="btn-row" style="margin-top:14px"><button class="btn" id="focusBtn">Practise these weak points (20 questions)</button><a class="btn secondary" href="#practice">Adaptive practice (all chapters)</a></div>';
    }
    html += "</div>";

    // Chapters
    html += '<div class="card"><h2 style="margin-top:0">Progress by chapter</h2>';
    CHAPTERS.forEach(function (ch) {
      var cs = chapterStats(ch.id);
      var mini = "";
      for (var t = 1; t <= TESTS_PER_CHAPTER; t++) mini += '<a href="#ch-' + ch.id + "-test-" + t + '" style="text-decoration:none">T' + t + " " + scoreBadge(testKey(ch.id, t)) + "</a>";
      html += '<div class="ch-row"><div><a href="#ch-' + ch.id + '-summary"><b>Ch. ' + ch.id + "</b></a> " + esc(ch.title) + '<div class="small muted">Exam weight ≈ ' + Math.round(ch.minutes / TOTAL_MIN * 100) + "% · accuracy " + (cs.answered ? pct(cs.correct, cs.answered) + "%" : "—") + '</div><div class="tests-mini" style="margin-top:4px">' + mini + "</div></div>" +
        '<div class="bar' + (cs.answered && cs.mastery < PASS ? " weak" : "") + '"><div style="width:' + pct(cs.mastered, cs.total) + '%"></div></div><div class="num" style="text-align:right;font-weight:700">' + pct(cs.mastered, cs.total) + "%</div></div>";
    });
    html += "</div>";

    // LO table
    html += '<div class="card"><h2 style="margin-top:0">All learning objectives</h2><div style="overflow-x:auto"><table class="tbl"><tr><th>LO</th><th>Objective</th><th>Seen</th><th>Accuracy</th><th>Status</th></tr>';
    Object.keys(LO_INDEX).forEach(function (code) {
      var s = loStats(code), lo = LO_INDEX[code];
      html += "<tr><td><span class='lo-code'>GenAI-" + code + "</span> <span class='k'>" + lo.k + "</span></td><td class='small'>" + esc(lo.text) + "</td><td class='num'>" + s.seen + "/" + s.total + "</td><td class='num'>" + (s.answered ? pct(s.correct, s.answered) + "%" : "—") + "</td><td><span class='status " + s.status + "'>" + statusLabel(s) + "</span></td></tr>";
    });
    html += "</table></div></div>";

    // History
    html += '<div class="card"><h2 style="margin-top:0">Recent attempts</h2>';
    if (!state.attempts.length) html += '<div class="empty">No attempts yet.</div>';
    else {
      html += '<table class="tbl"><tr><th>Date</th><th>Test</th><th>Score</th><th>Time</th></tr>';
      state.attempts.slice(-15).reverse().forEach(function (a) {
        var ok = a.score / a.total >= PASS;
        html += "<tr><td class='small'>" + fmtDate(a.date) + "</td><td>" + esc(a.title) + "</td><td class='num'><span class='badge " + (ok ? "good" : "bad") + "'>" + a.score + "/" + a.total + " (" + pct(a.score, a.total) + "%)</span></td><td class='num small'>" + fmtTime(a.sec) + "</td></tr>";
      });
      html += "</table>";
    }
    html += "</div>";

    html += '<div class="card"><h2 style="margin-top:0">Data</h2><div class="btn-row"><button class="btn ghost" id="exportBtn">Export progress (JSON)</button><label class="btn ghost">Import progress<input type="file" id="importFile" accept="application/json" hidden></label><button class="btn dark" id="resetAll">Reset all progress</button></div></div>';
    $app.innerHTML = html;

    var fb = document.getElementById("focusBtn");
    if (fb) fb.onclick = function () { startPractice("focus", weak.map(function (w) { return w.code; })); go("#practice-focus"); };
    document.getElementById("exportBtn").onclick = function () {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "ctgenai-progress.json"; a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    };
    document.getElementById("importFile").onchange = function (e) {
      var f = e.target.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try { var s = JSON.parse(r.result); if (!s.q || !s.attempts) throw new Error("bad"); state = s; save(); route(); toast("Progress imported."); }
        catch (err) { toast("This file is not a valid progress export. Choose a file made with Export progress."); }
      };
      r.readAsText(f);
    };
    document.getElementById("resetAll").onclick = function () {
      confirmBox("Delete ALL progress, statistics and test answers? This cannot be undone.", "Delete everything", function () {
        state = blankState(); save(); route(); toast("All progress was deleted.");
      });
    };
  }
  function kpi(label, value, sub, accent) {
    return '<div class="kpi' + (accent ? " accent" : "") + '"><div class="l">' + label + '</div><div class="v">' + value + '</div><div class="s">' + sub + "</div></div>";
  }

  route();
})();
