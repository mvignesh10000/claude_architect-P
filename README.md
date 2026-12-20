# CCAR-P Study Portal

A static study site for the **Claude Certified Architect – Professional (CCAR-P)** exam, built on the
official Exam Guide v1.1 (effective December 7, 2026). It is plain HTML, CSS and JavaScript with no build
step, so GitHub Pages can serve it as is.

- **Home**: exam facts, domain weights (with a v1.0 → v1.1 comparison), what the December 2026 blueprint emphasizes, and how to spot distractors.
- **Exam Guide**: every section of the official guide v1.1 (audience, details, scoring, registration, policies, conduct, NDA, recertification, support).
- **Curriculum**: 39 lessons, one per official v1.1 objective, grouped by domain, with a sidebar course tree and progress tracking. Each lesson has the official objective, what you need to know, a worked example, "In the exam", traps (what's wrong and what's correct), exam scenarios (choose and why), key terms, one or more practice scenarios, a build exercise and sources. Domain pages add flashcards (concept, answer and exam tip shown together) and your mock exam score for the domain.
- **Quick Reference**: a last-minute revision sheet, lesson by lesson. Exam scenarios in three columns (if the scenario says… / choose… / why), traps in two (❌ what's wrong / ✅ what's correct), and key terms per domain. A *Hide answers* toggle blurs the answers for self-testing; printable.
- **Glossary**: all lesson terms, searchable and filterable by domain.
- **Mock Exams**: five 32-item exams (Mock 1 with a 120-minute timer, Mocks 2–5 at the real exam's pace with 55 minutes), progress saved to `localStorage`, question palette with flags, auto-submit, scaled score (100–1,000, pass 720), percent correct by domain, and a review that explains every option.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page shell and navigation |
| `styles.css` | Card-based responsive styling |
| `app.js` | Hash routing, rendering, timer, local storage, scoring, review |
| `study-data.js` | Exam facts, domains, flashcards, distractor guide, exam guide sections |
| `lessons/d1.js` – `d7.js` | Curriculum lessons (`window.LESSONS`) |
| `mock-data.js` | Mock exam question bank (`window.MOCK_TESTS`) |

## Adding Tests 6–10

Append a new object to `window.MOCK_TESTS` in `mock-data.js`. The required shape is documented at the
top of that file. Each option has a `type` (`correct`, `over-engineered`, `symptom-patcher`,
`constraint-violator` or `misconception`) and a `why`. `answer` lists the correct keys, and its length
must equal `select`.

## Lesson format

Each file in `lessons/` pushes objects onto `window.LESSONS`:

```js
{
  id: "1.1", domain: 1, title, objective,        // objective = official v1.1 wording
  intro, know: [{ h, html }], example: { title, html }, inExam,   // trusted HTML
  traps: [{ t, d, fix }],                         // trap name, what's wrong, what's correct
  rules: [[scenario, choose, why]], terms: [[term, definition]],
  check: { q, options: [4 strings], answer: 0-3, why },
  more: [ /* optional extra practice scenarios, same shape as check */ ],
  exercise: { title, minutes, steps: [[do, why, whatYouShouldSee]] },
  sources: [[label, url]]
}
```

Plain-text fields are escaped when rendered; `intro`, `know[].html`, `example.html` and `inExam` are rendered as HTML.
The Quick Reference and Glossary are built from `rules`, `traps` and `terms`, so new lessons appear there automatically.
Each lesson's Sources list starts with the official exam guide PDF (`EXAM_FACTS.guideUrl` in `study-data.js`), followed by the lesson's `sources`. Use official Anthropic, Claude Code, MCP or Anthropic Academy pages, plus primary legal or standards sources (for example eCFR, GDPR text, NIST) for compliance terms, and check that each URL resolves.

## Run locally

Open `index.html` in a browser. No server is needed.

## Notes

- Lessons and mock questions are original study material, not exam content. This site is not affiliated with Anthropic.
- The scaled score is a linear approximation. The real exam's scale comes from a standard-setting study.
