// Mock exam bank for the CCAR-P portal. Each exam lives in its own file under mocks/ and pushes one
// object onto MOCK_TESTS. index.html loads this file first, then the exams in order.
//
// Exam shape:
// {
//   id: "easy-1",                         // unique, used as the localStorage key
//   title: "Easy 1",
//   difficulty: "easy" | "medium" | "hard",
//   description: "...",
//   timeLimitMinutes: 60,
//   scenarios: {                          // shared scenarios, each used by 2–3 questions in a row
//     S1: { title: "...", text: "...",    // paragraphs separated by a blank line ("\n\n")
//           artifact: { label: "...", body: "..." } }   // optional log, config or table (monospace)
//   },
//   questions: [
//     {
//       id: "e1-q01",
//       domain: 1,                        // 1–7, matches DOMAINS in study-data.js
//       scenario: "S1",                   // a shared scenario, or omit for a standalone item
//       situation: "...",                 // standalone scenario text, or extra facts for this question only
//       artifact: { label, body },        // optional, shown with the situation
//       stem: "...",
//       select: 1,                        // number of options to select
//       options: [{ key: "A", type: "correct" | "over-engineered" | "symptom-patcher" |
//                   "constraint-violator" | "misconception", text: "...", why: "..." }],
//       answer: ["A"],                    // keys of the correct option(s); length equals select
//       takeaway: "..."                   // one-line lesson shown in review
//     }
//   ]
// }
//
// Items follow the style of the official exam guide's sample questions: the binding constraint sits
// inside the scenario rather than in its own box, and options differ in one decisive detail.
// Questions are original practice items written for this portal. They are not actual exam content.

window.MOCK_TESTS = [];
