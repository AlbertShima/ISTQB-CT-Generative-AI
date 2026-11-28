#!/usr/bin/env node
/* Validates the question banks: counts, answer keys, LO codes and explanation consistency. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..", "js", "data");
const ctx = { window: {} };
vm.createContext(ctx);
["chapters.js", "questions-ch1.js", "questions-ch2.js", "questions-ch3.js", "questions-ch4.js", "questions-ch5.js", "official-exam-a.js"].forEach((f) => {
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
});

const { CHAPTERS, QB } = ctx.window;
let errors = 0;
const err = (m) => { errors++; console.error("✗ " + m); };
const stems = new Set();
const posCount = {};

CHAPTERS.forEach((ch) => {
  const los = new Set(ch.los.map((l) => l.code));
  const qs = QB[ch.id] || [];
  if (qs.length < 60) err(`Chapter ${ch.id}: only ${qs.length} questions (need 60 for 3 tests)`);
  const loCount = {};
  qs.forEach((q, i) => {
    const id = `ch${ch.id} q${i + 1} (test ${Math.floor(i / 20) + 1})`;
    if (!los.has(q.lo)) err(`${id}: unknown LO ${q.lo}`);
    loCount[q.lo] = (loCount[q.lo] || 0) + 1;
    if (!q.q || !Array.isArray(q.o)) return err(`${id}: malformed`);
    if (stems.has(q.q)) err(`${id}: duplicate question text`);
    stems.add(q.q);
    const ans = Array.isArray(q.a) ? q.a : [q.a];
    if (Array.isArray(q.a) && q.o.length < 5) err(`${id}: multi-select should have 5 options`);
    if (Array.isArray(q.a) && !/Select (TWO|THREE)/.test(q.q)) err(`${id}: multi-select stem should say 'Select TWO'`);
    ans.forEach((a) => { if (!(a >= 0 && a < q.o.length)) err(`${id}: answer index ${a} out of range`); });
    q.o.forEach((o, oi) => {
      if (!Array.isArray(o) || o.length !== 2 || !o[0] || !o[1]) return err(`${id}: option ${oi} malformed`);
      const isAns = ans.includes(oi);
      if (isAns && !/^Correct/.test(o[1])) err(`${id}: option ${oi} is the answer but explanation does not start with 'Correct'`);
      if (!isAns && /^Correct/.test(o[1])) err(`${id}: option ${oi} is not the answer but explanation starts with 'Correct'`);
    });
    if (!Array.isArray(q.a)) posCount[q.a] = (posCount[q.a] || 0) + 1;
  });
  const missing = [...los].filter((c) => !loCount[c]);
  if (missing.length) err(`Chapter ${ch.id}: LOs without questions: ${missing.join(", ")}`);
  console.log(`Chapter ${ch.id}: ${qs.length} questions · per LO: ${Object.entries(loCount).map(([k, v]) => k + "=" + v).join(" ")}`);
});
// Official Sample Exam A: compare against the answer key table of the official answers document.
const OFFICIAL_KEY_A = "d c b d b ae d b c b a a b c c a a a c d b b d d a b c bd a a c b b d b b a c c a".split(" ");
const OFFICIAL_LO_A = "1.1.1 1.1.2 1.1.2 1.1.3 1.1.4 1.2.1 1.2.2 2.1.1 2.1.1 2.1.2 2.1.3 2.2.1 2.2.2 2.2.3 2.2.4 2.2.5 2.3.1 2.3.2 3.1.1 3.1.2 3.1.3 3.1.4 3.2.1 3.2.2 3.2.2 3.2.3 3.3.1 3.4.1 4.1.1 4.1.2 4.1.3 4.2.1 4.2.2 5.1.1 5.1.2 5.1.3 5.1.4 5.2.1 5.2.2 5.2.3".split(" ");
const exA = (ctx.window.OFFICIAL_EXAMS || []).find((e) => e.id === "istqb-a");
if (!exA) err("Official exam A missing");
else {
  if (exA.questions.length !== 40) err(`Official exam A has ${exA.questions.length} questions (expected 40)`);
  let points = 0;
  exA.questions.forEach((q, i) => {
    const ans = (Array.isArray(q.a) ? q.a : [q.a]).map((x) => "abcde"[x]).sort().join("");
    if (ans !== OFFICIAL_KEY_A[i]) err(`Official A #${i + 1}: key ${ans} != official ${OFFICIAL_KEY_A[i]}`);
    if (q.lo !== OFFICIAL_LO_A[i]) err(`Official A #${i + 1}: LO ${q.lo} != ${OFFICIAL_LO_A[i]}`);
    q.o.forEach((o, oi) => {
      const isAns = (Array.isArray(q.a) ? q.a : [q.a]).includes(oi);
      if (isAns !== /^Correct/.test(o[1])) err(`Official A #${i + 1}: explanation of option ${oi} does not match the key`);
    });
    points += q.pts;
  });
  if (points !== 46) err(`Official exam A has ${points} points (expected 46)`);
  (exA.extra || []).forEach((q, i) => {
    if (q.key.length !== q.items.length || q.key.some((k) => k < 0 || k >= q.choices.length)) err(`Official A extra #${i + 1}: bad key`);
  });
  console.log(`Official Sample Exam A: ${exA.questions.length} questions, ${points} points, ${(exA.extra || []).length} additional questions`);
}
console.log("Single-answer key distribution (A/B/C/D):", [0, 1, 2, 3].map((i) => posCount[i] || 0).join(" / "));
if (errors) { console.error(`\n${errors} problem(s) found.`); process.exit(1); }
console.log("\n✓ All question banks are valid.");
