# CCAR-P Study Portal

A static study site for the **Claude Certified Architect – Professional (CCAR-P)** exam, built on the
official Exam Guide v1.1 (effective December 7, 2026). It is plain HTML, CSS and JavaScript with no build
step, so GitHub Pages can serve it as is.

- **Home**: exam facts, domain weights (with a v1.0 → v1.1 comparison), what the December 2026 blueprint emphasizes, and how to spot distractors.
- **Study Guide**: the 7 domains with their official objectives and flip-style flashcards.
- **Mock Exams**: 120-minute timer, progress saved to `localStorage`, question palette with flags, auto-submit, scaled score (100–1,000, pass 720), percent correct by domain, and a review that explains every option.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page shell and navigation |
| `styles.css` | Card-based responsive styling |
| `app.js` | Hash routing, rendering, timer, local storage, scoring, review |
| `study-data.js` | Exam facts, domains, objectives, flashcards, distractor guide |
| `mock-data.js` | Mock exam question bank (`window.MOCK_TESTS`) |

## Adding Tests 2–10

Append a new object to `window.MOCK_TESTS` in `mock-data.js`. The required shape is documented at the
top of that file. Each option has a `type` (`correct`, `over-engineered`, `symptom-patcher`,
`constraint-violator` or `misconception`) and a `why`. `answer` lists the correct keys, and its length
must equal `select`.

## Run locally

Open `index.html` in a browser. No server is needed.

## Notes

- Mock questions are original practice items, not exam content. This site is not affiliated with Anthropic.
- The scaled score is a linear approximation. The real exam's scale comes from a standard-setting study.
