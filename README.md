# ISTQB® CT-GenAI Exam Practice

A local web app to prepare for the **ISTQB® Certified Tester – Testing with Generative AI (CT-GenAI)** exam.
All content is based on the official **CT-GenAI Syllabus v1.0 (25/07/2025)**.

## Features

- **Sidebar by chapter** (Chapters 1–5, as in the syllabus). Each chapter opens a sub-menu with:
  - 📘 **Summary**: chapter summary, learning objectives (with K-levels) and keywords
  - 📝 **Test 1, Test 2, Test 3**: 20 exam-style questions each (300 questions in total)
  - 🎯 **Adaptive practice**: 20 questions picked from your weak points in that chapter
- **Submit button** with a score (correct / wrong / unanswered), pass or fail at 65%, and a breakdown by learning objective
- **Review mode**: correct answers are highlighted, your wrong answers are marked, and you can filter to "only wrong" or "only correct"
- **Hover explanations**: hover over any option to see *why* it is correct or incorrect
  (shown after submitting; turn on *Study mode* to see them before submitting)
- **Retry only my wrong answers** after every test
- **Statistics dashboard**:
  - Learned %, exam readiness (weighted by chapter weight), accuracy, coverage
  - Progress per chapter and per test
  - Status for every learning objective (Strong / OK / Weak / Not started)
  - **Weak points** with a one-click *focused practice* that generates questions for those objectives
  - History of attempts
- ⏱ **Mock exam**: 40 questions across all chapters (weighted by syllabus training time), 60-minute timer
- 🏛 **Official exams** tab:
  - **ISTQB® Sample Exam A (official)**: all 40 questions (46 points, pass at 30), with a 60-minute timer, points-based scoring and the official justification for every option
  - The 3 additional ordering and matching questions from the sample exam's appendix
  - Links to the other official samples (ASTQB sample exam, Sample Exam A v1.1 on iSQI)
  - Real exam questions are confidential and never published, so these sample exams are the closest official material
- Options are shuffled on every attempt, so you learn the content and not the letter
- Progress is saved in your browser (localStorage), with **export/import** to JSON

## Run locally

Requires [Node.js](https://nodejs.org/) (any recent version). There are no dependencies to install.

```bash
git clone https://github.com/AlbertShima/ISTQB-CT-Generative-AI.git
```

```bash
cd ISTQB-CT-Generative-AI
```

```bash
npm start
```

Then open <http://localhost:3000>.

Without Node.js, you can also just double-click `index.html`. It works directly from the file system.

## Validate the question bank

```bash
npm test
```

This checks that every chapter has 60 questions, every learning objective is covered, answer keys are valid, and the explanations match the answer key.

## Project structure

```
index.html              App shell
css/style.css           Styles (3-colour palette: green, white, gray)
js/app.js               App logic: routing, tests, scoring, statistics, adaptive practice
js/data/chapters.js     Chapters, learning objectives, keywords, summaries
js/data/questions-chN.js  Question bank for chapter N (Q1–20 = Test 1, Q21–40 = Test 2, Q41–60 = Test 3)
scripts/validate.js     Question bank validator
server.js               Tiny static server (no dependencies)
```

### Adding questions

Append to the array in `js/data/questions-chN.js`:

```js
{ lo: "2.2.5", q: "Question text…", o: [
  ["Option A", "Correct. Why…"],
  ["Option B", "Incorrect. Why…"],
  ["Option C", "Incorrect. Why…"],
  ["Option D", "Incorrect. Why…"]], a: 0 }
```

For "Select TWO" questions, use 5 options and `a: [i, j]`. Questions after number 60 in a chapter are used only by adaptive practice and the mock exam.

## Disclaimer

The chapter tests, adaptive practice and mock exam use original practice questions written for this app. They are **not** official ISTQB® exam questions.

`js/data/official-exam-a.js` contains the ISTQB® CT-GenAI Sample Exam set A v1.0 and its answers, © International Software Testing Qualifications Board (ISTQB®), authors Abbas Ahmad, Alessandro Collino and Bruno Legeard. It is reproduced for non-commercial exam preparation with the source acknowledged, as the sample exam's copyright notice permits. Official files: [questions](https://istqb.org/wp-content/uploads/sdm-uploads/ISTQB-CT-GenAI_Sample-Exam-A-Questions_v1.0.pdf), [answers](https://atsqa.org/assets/documents/ISTQB-CT-GenAI_Sample-Exam-A-Answers_v1.0.pdf).

Check the official exam structure (number of questions, points, duration) with iSQI / ISTQB® for your exam session.
ISTQB® is a registered trademark of the International Software Testing Qualifications Board.
