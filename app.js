(function () {
  "use strict";

  const app = document.getElementById("app");
  const STORE_PREFIX = "ccarp:v1:";
  const PASS_SCORE = 720;
  const TYPE_LABELS = {
    "correct": "Correct answer",
    "over-engineered": "Over-engineered",
    "symptom-patcher": "Symptom patcher",
    "constraint-violator": "Constraint violator",
    "misconception": "Misconception"
  };
  let timerHandle = null;

  // ---------- helpers ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const domainById = (id) => window.DOMAINS.find((d) => d.id === id);
  const testById = (id) => window.MOCK_TESTS.find((t) => t.id === id);
  const load = (testId) => JSON.parse(localStorage.getItem(STORE_PREFIX + testId) || "null");
  const save = (testId, attempt) => localStorage.setItem(STORE_PREFIX + testId, JSON.stringify(attempt));
  const clear = (testId) => localStorage.removeItem(STORE_PREFIX + testId);
  const fmtTime = (ms) => {
    const t = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0");
  };
  const domainChip = (id) => {
    const d = domainById(id);
    return `<span class="chip" style="--c:${d.color}">D${d.id} · ${esc(d.short)}</span>`;
  };
  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

  function stopTimer() {
    if (timerHandle) clearInterval(timerHandle);
    timerHandle = null;
  }

  function setActiveNav(route) {
    document.querySelectorAll(".nav a").forEach((a) => {
      a.classList.toggle("active", route.startsWith(a.dataset.route));
    });
  }

  // ---------- router ----------
  function router() {
    stopTimer();
    const hash = location.hash.replace(/^#\/?/, "");
    const [view, param] = hash.split("/");
    setActiveNav(view === "review" ? "exam" : view || "home");
    window.scrollTo(0, 0);
    if (view === "study" && param) return renderDomain(Number(param));
    if (view === "study") return renderStudy();
    if (view === "exams") return renderExams();
    if (view === "exam" && testById(param)) return renderExam(param);
    if (view === "review" && testById(param)) return renderReview(param);
    renderHome();
  }

  // ---------- home ----------
  function renderHome() {
    const F = window.EXAM_FACTS;
    const W = window.WEIGHT_CHANGES;
    const ex = window.DISTRACTOR_EXAMPLE;
    app.innerHTML = `
      <section class="hero">
        <p class="eyebrow">${esc(F.guideVersion)}</p>
        <h1>Claude Certified Architect – Professional</h1>
        <p class="lead">An exam-focused study portal for <b>CCAR-P</b>: card-based notes for all seven domains, a guide to the exam's distractor patterns, and timed mock exams with option-by-option feedback.</p>
        <div class="hero-actions">
          <a class="btn primary" href="#/exams">Start a mock exam</a>
          <a class="btn" href="#/study">Open the study guide</a>
        </div>
      </section>

      <h2 class="section-title">Exam at a glance</h2>
      <div class="grid facts">
        ${F.facts.map((f) => `
          <div class="card fact">
            <div class="fact-label">${esc(f.label)}</div>
            <div class="fact-value">${esc(f.value)}</div>
            ${f.note ? `<div class="fact-note">${esc(f.note)}</div>` : ""}
          </div>`).join("")}
      </div>
      <p class="muted small">${esc(F.retake)} ${esc(F.scoreReport)}</p>

      <h2 class="section-title">Domain weights</h2>
      <div class="card">
        <div class="weights">
          ${window.DOMAINS.map((d) => `
            <a class="weight-row" href="#/study/${d.id}">
              <span class="weight-name">D${d.id} · ${esc(d.name)}</span>
              <span class="weight-bar"><span style="width:${d.weight * 4}%;background:${d.color}"></span></span>
              <span class="weight-pct">${d.weight}%</span>
            </a>`).join("")}
        </div>
        <details class="compare">
          <summary>What changed from v1.0 to v1.1 (Dec 7, 2026)?</summary>
          <table>
            <thead><tr><th>Domain</th><th>v1.0 (${esc(W.v10.items)} items)</th><th>v1.1 (${esc(W.v11.items)})</th><th>Δ</th></tr></thead>
            <tbody>
              ${W.rows.map((r) => {
                const d = r.v11 - r.v10;
                return `<tr><td>D${r.domain} · ${esc(domainById(r.domain).short)}</td><td>${r.v10}%</td><td>${r.v11}%</td><td class="${d > 0 ? "up" : d < 0 ? "down" : ""}">${d > 0 ? "+" : ""}${d}</td></tr>`;
              }).join("")}
            </tbody>
          </table>
          <p class="muted small">v1.0: ${esc(W.v10.source)}. v1.1: ${esc(W.v11.source)}. If you sit the exam on or after Dec 7, 2026, use the v1.1 weights.</p>
        </details>
      </div>

      <h2 class="section-title">What the December 2026 blueprint emphasizes</h2>
      <div class="grid updates">
        ${window.UPDATES.map((u) => `
          <div class="card update">
            <div class="update-icon">${u.icon}</div>
            <h3>${esc(u.title)}</h3>
            <p>${esc(u.body)}</p>
          </div>`).join("")}
      </div>

      <h2 class="section-title">Exam caveats: how to spot distractors</h2>
      <div class="card caveat">
        <div class="flow">
          <div class="flow-step"><span class="flow-num">1</span><b>Situation</b><p>A real enterprise setup: industry, systems, scale, what's already in place.</p></div>
          <div class="flow-arrow">→</div>
          <div class="flow-step highlight"><span class="flow-num">2</span><b>Constraint</b><p>The phrase that rules options out: "without adding infrastructure", "lowest latency", "must be auditable", "inputs stay in our cloud".</p></div>
          <div class="flow-arrow">→</div>
          <div class="flow-step"><span class="flow-num">3</span><b>Options</b><p>One correct answer and distractors built from a few recurring types.</p></div>
        </div>
        <div class="grid distractors">
          ${window.DISTRACTORS.map((d) => `
            <div class="distractor type-${d.key}">
              <div class="d-head"><span>${d.icon}</span> ${esc(d.name)}</div>
              <p>${esc(d.desc)}</p>
            </div>`).join("")}
        </div>
        <div class="worked">
          <h3>Worked example: label each option before revealing</h3>
          <p><b>Situation:</b> ${esc(ex.situation)}</p>
          <p class="constraint-line"><b>Constraint:</b> ${esc(ex.constraint)}</p>
          <ul class="worked-options">
            ${ex.options.map((o, i) => `
              <li><button class="reveal" data-i="${i}" aria-label="Reveal option type">Reveal</button>
                <span>${esc(o.text)}</span>
                <span class="badge type-${o.type}" hidden>${esc(TYPE_LABELS[o.type])}</span></li>`).join("")}
          </ul>
        </div>
        <div class="tips">
          <h3>Reading routine (about 1 min 40 s per item)</h3>
          <ol>
            <li>Read the <b>stem question first</b>, then the scenario. Underline the constraint.</li>
            <li>Check how many responses it asks for (one or two).</li>
            <li>Eliminate every option that violates the constraint, even if it is better architecture.</li>
            <li>Among the rest, prefer the one that fixes the <b>mechanism</b> (root cause) over one that makes the symptom rarer.</li>
            <li>Prefer the <b>smallest sufficient</b> change. Extra agents, services or vendors are usually wrong.</li>
            <li>Prompt-only fixes are never enforceable controls for security, compliance or side effects.</li>
            <li>Distrust absolute answers ("no trade-off", "100%", "always") about model behavior.</li>
          </ol>
        </div>
      </div>`;

    app.querySelectorAll(".reveal").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.nextElementSibling.nextElementSibling.hidden = false;
        btn.remove();
      });
    });
  }

  // ---------- study ----------
  function renderStudy() {
    app.innerHTML = `
      <h1 class="page-title">Study Guide: the 7 official domains</h1>
      <p class="lead">Each domain lists the official objectives from the v1.1 exam guide, followed by flashcards. Click a card to flip it.</p>
      <div class="grid domains">
        ${window.DOMAINS.map((d) => `
          <a class="card domain-card" href="#/study/${d.id}" style="--c:${d.color}">
            <div class="domain-top"><span class="domain-num">D${d.id}</span><span class="domain-weight">${d.weight}%</span></div>
            <h3>${esc(d.name)}</h3>
            <p>${esc(d.summary)}</p>
            <div class="domain-meta">${d.objectives.length} objectives · ${d.cards.length} flashcards</div>
          </a>`).join("")}
      </div>`;
  }

  function renderDomain(id) {
    const d = domainById(id);
    if (!d) return renderStudy();
    const prev = domainById(id - 1), next = domainById(id + 1);
    app.innerHTML = `
      <a class="back" href="#/study">← All domains</a>
      <div class="domain-header" style="--c:${d.color}">
        <span class="domain-num">Domain ${d.id}</span>
        <h1>${esc(d.name)}</h1>
        <span class="weight-pill">${d.weight}% of scored items</span>
        <p class="lead">${esc(d.summary)}</p>
      </div>

      <h2 class="section-title">Official objectives</h2>
      <div class="grid objectives">
        ${d.objectives.map(([t, desc]) => `
          <div class="card objective" style="--c:${d.color}"><h4>${esc(t)}</h4><p>${esc(desc)}</p></div>`).join("")}
      </div>

      <h2 class="section-title">Flashcards <span class="muted small">(click to flip)</span></h2>
      <div class="grid flashcards">
        ${d.cards.map((c) => `
          <button class="flashcard" style="--c:${d.color}" aria-pressed="false">
            <div class="fc-front"><span class="fc-label">Concept</span><div class="fc-q">${c.front}</div><span class="fc-hint">Tap to reveal ↻</span></div>
            <div class="fc-back"><span class="fc-label">Answer</span><div class="fc-a">${c.back}</div><div class="fc-tip"><b>Exam tip:</b> ${c.tip}</div></div>
          </button>`).join("")}
      </div>

      <div class="pager">
        ${prev ? `<a class="btn" href="#/study/${prev.id}">← D${prev.id} ${esc(prev.short)}</a>` : "<span></span>"}
        ${next ? `<a class="btn" href="#/study/${next.id}">D${next.id} ${esc(next.short)} →</a>` : `<a class="btn primary" href="#/exams">Take a mock exam →</a>`}
      </div>`;

    app.querySelectorAll(".flashcard").forEach((card) => {
      card.addEventListener("click", () => {
        const flipped = card.classList.toggle("flipped");
        card.setAttribute("aria-pressed", String(flipped));
      });
    });
  }

  // ---------- exams list ----------
  function renderExams() {
    app.innerHTML = `
      <h1 class="page-title">Mock Exams</h1>
      <p class="lead">Every item follows Situation → Constraint → Options. Progress saves in your browser, so a refresh won't lose answers or time. The score is scaled to 100–1,000; you pass at ${PASS_SCORE}.</p>
      <div class="grid exams">
        ${window.MOCK_TESTS.map((t) => {
          const a = load(t.id);
          const multi = t.questions.filter((q) => q.select > 1).length;
          let status = `<span class="status">Not started</span>`;
          let actions = `<a class="btn primary" href="#/exam/${t.id}">Start</a>`;
          if (a && a.result) {
            status = `<span class="status ${a.result.passed ? "pass" : "fail"}">Last score ${a.result.scaled} · ${a.result.passed ? "PASS" : "FAIL"}</span>`;
            actions = `<a class="btn primary" href="#/review/${t.id}">Review</a><button class="btn" data-retake="${t.id}">Retake</button>`;
          } else if (a) {
            const answered = Object.values(a.answers).filter((x) => x.length).length;
            status = `<span class="status progress">In progress · ${answered}/${t.questions.length} answered</span>`;
            actions = `<a class="btn primary" href="#/exam/${t.id}">Resume</a><button class="btn" data-retake="${t.id}">Restart</button>`;
          }
          return `
            <div class="card exam-card">
              <h3>${esc(t.title)}</h3>
              <p>${esc(t.description)}</p>
              <div class="exam-meta">${t.questions.length} items · ${multi} multiple-response · ${t.timeLimitMinutes} min</div>
              ${status}
              <div class="exam-actions">${actions}</div>
            </div>`;
        }).join("")}
        <div class="card exam-card placeholder">
          <h3>More mock exams</h3>
          <p>The engine supports up to 10 tests. Add them to <code>mock-data.js</code> using the documented format.</p>
        </div>
      </div>`;

    app.querySelectorAll("[data-retake]").forEach((b) => {
      b.addEventListener("click", () => {
        if (!confirm("Discard the saved attempt and start fresh?")) return;
        clear(b.dataset.retake);
        location.hash = "#/exam/" + b.dataset.retake;
      });
    });
  }

  // ---------- exam runner ----------
  function renderExam(testId) {
    const test = testById(testId);
    const attempt = load(testId);
    if (attempt && attempt.result) { location.hash = "#/review/" + testId; return; }
    if (!attempt) return renderExamIntro(test);

    const q = test.questions[attempt.current];
    const picked = attempt.answers[q.id] || [];
    const flagged = !!attempt.flagged[q.id];

    app.innerHTML = `
      <div class="exam-bar">
        <div><b>${esc(test.title)}</b> <span class="muted">· Question ${attempt.current + 1} of ${test.questions.length}</span></div>
        <div class="timer" id="timer" aria-live="off">--:--</div>
        <button class="btn danger" id="submit">Submit exam</button>
      </div>

      <div class="exam-layout">
        <article class="card question">
          <div class="q-top">${domainChip(q.domain)}<button class="flag ${flagged ? "on" : ""}" id="flag">${flagged ? "⚑ Flagged" : "⚐ Flag for review"}</button></div>
          <div class="block situation"><span class="block-label">Situation</span><p>${esc(q.situation)}</p></div>
          <div class="block constraint"><span class="block-label">Constraint</span><p>${esc(q.constraint)}</p></div>
          <p class="stem">${esc(q.stem)}</p>
          <p class="select-hint">Select ${q.select === 1 ? "ONE" : q.select === 2 ? "TWO" : q.select} answer${q.select > 1 ? "s" : ""}.</p>
          <div class="options" role="${q.select === 1 ? "radiogroup" : "group"}">
            ${q.options.map((o) => `
              <label class="option ${picked.includes(o.key) ? "selected" : ""}">
                <input type="${q.select === 1 ? "radio" : "checkbox"}" name="opt" value="${o.key}" ${picked.includes(o.key) ? "checked" : ""}>
                <span class="opt-key">${o.key}</span><span class="opt-text">${esc(o.text)}</span>
              </label>`).join("")}
          </div>
          <div class="q-nav">
            <button class="btn" id="prev" ${attempt.current === 0 ? "disabled" : ""}>← Previous</button>
            <button class="btn primary" id="next" ${attempt.current === test.questions.length - 1 ? "disabled" : ""}>Next →</button>
          </div>
        </article>

        <aside class="card palette">
          <h4>Questions</h4>
          <div class="palette-grid">
            ${test.questions.map((qq, i) => {
              const cls = [
                i === attempt.current ? "current" : "",
                (attempt.answers[qq.id] || []).length ? "answered" : "",
                attempt.flagged[qq.id] ? "flagged" : ""
              ].join(" ");
              return `<button class="pal ${cls}" data-go="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`;
            }).join("")}
          </div>
          <div class="legend"><span class="pal answered"></span>Answered <span class="pal flagged"></span>Flagged <span class="pal"></span>Unanswered</div>
        </aside>
      </div>`;

    const go = (i) => { attempt.current = i; save(testId, attempt); renderExam(testId); window.scrollTo(0, 0); };

    app.querySelectorAll(".option input").forEach((input) => {
      input.addEventListener("change", () => {
        let sel = attempt.answers[q.id] || [];
        if (q.select === 1) sel = [input.value];
        else if (input.checked) {
          sel = sel.concat(input.value);
          if (sel.length > q.select) sel.shift();
        } else sel = sel.filter((k) => k !== input.value);
        attempt.answers[q.id] = sel;
        save(testId, attempt);
        app.querySelectorAll(".option").forEach((lbl) => {
          const inp = lbl.querySelector("input");
          inp.checked = sel.includes(inp.value);
          lbl.classList.toggle("selected", inp.checked);
        });
        const pal = app.querySelector(`.pal[data-go="${attempt.current}"]`);
        pal.classList.toggle("answered", sel.length > 0);
      });
    });
    app.querySelector("#flag").addEventListener("click", () => {
      attempt.flagged[q.id] = !attempt.flagged[q.id];
      save(testId, attempt);
      renderExam(testId);
    });
    app.querySelector("#prev").addEventListener("click", () => go(attempt.current - 1));
    app.querySelector("#next").addEventListener("click", () => go(attempt.current + 1));
    app.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => go(Number(b.dataset.go))));
    app.querySelector("#submit").addEventListener("click", () => {
      const unanswered = test.questions.filter((qq) => !(attempt.answers[qq.id] || []).length).length;
      const flaggedCount = Object.values(attempt.flagged).filter(Boolean).length;
      const msg = `Submit ${test.title}?` +
        (unanswered ? `\n\n${unanswered} question(s) unanswered.` : "") +
        (flaggedCount ? `\n${flaggedCount} question(s) flagged for review.` : "");
      if (confirm(msg)) submitExam(testId);
    });

    const timerEl = app.querySelector("#timer");
    const tick = () => {
      const left = attempt.deadline - Date.now();
      timerEl.textContent = fmtTime(left);
      timerEl.classList.toggle("low", left < 10 * 60 * 1000);
      if (left <= 0) { stopTimer(); submitExam(testId); }
    };
    tick();
    timerHandle = setInterval(tick, 1000);
  }

  function renderExamIntro(test) {
    const counts = {};
    test.questions.forEach((q) => { counts[q.domain] = (counts[q.domain] || 0) + 1; });
    app.innerHTML = `
      <a class="back" href="#/exams">← All mock exams</a>
      <div class="card intro">
        <h1>${esc(test.title)}</h1>
        <p class="lead">${esc(test.description)}</p>
        <ul class="intro-list">
          <li><b>${test.questions.length}</b> items · <b>${test.timeLimitMinutes} minutes</b>. The timer keeps running if you close or refresh the page.</li>
          <li>Each item states how many responses to select. Multiple-response items score only when every selection is right.</li>
          <li>Flag items and come back to them from the question palette.</li>
          <li>When time runs out, the exam is submitted automatically.</li>
          <li>Score is scaled linearly to 100–1,000 (pass ${PASS_SCORE}).</li>
        </ul>
        <div class="intro-domains">
          ${Object.keys(counts).sort().map((d) => `${domainChip(Number(d))}<span class="muted small">×${counts[d]}</span>`).join(" ")}
        </div>
        <button class="btn primary big" id="begin">Begin exam</button>
      </div>`;
    app.querySelector("#begin").addEventListener("click", () => {
      const now = Date.now();
      save(test.id, { startedAt: now, deadline: now + test.timeLimitMinutes * 60 * 1000, answers: {}, flagged: {}, current: 0 });
      renderExam(test.id);
    });
  }

  function submitExam(testId) {
    const test = testById(testId);
    const attempt = load(testId);
    if (!attempt || attempt.result) return;
    const byDomain = {};
    let correct = 0;
    test.questions.forEach((q) => {
      const ok = sameSet(attempt.answers[q.id] || [], q.answer);
      if (ok) correct++;
      byDomain[q.domain] = byDomain[q.domain] || { correct: 0, total: 0 };
      byDomain[q.domain].total++;
      if (ok) byDomain[q.domain].correct++;
    });
    const scaled = Math.round(100 + 900 * (correct / test.questions.length));
    attempt.submittedAt = Math.min(Date.now(), attempt.deadline);
    attempt.result = { correct, total: test.questions.length, scaled, passed: scaled >= PASS_SCORE, byDomain };
    save(testId, attempt);
    stopTimer();
    location.hash = "#/review/" + testId;
  }

  // ---------- review ----------
  function renderReview(testId) {
    const test = testById(testId);
    const attempt = load(testId);
    if (!attempt || !attempt.result) { location.hash = "#/exam/" + testId; return; }
    const r = attempt.result;
    const used = attempt.submittedAt - attempt.startedAt;
    const gaugePct = ((r.scaled - 100) / 900) * 100;
    const passPct = ((PASS_SCORE - 100) / 900) * 100;

    app.innerHTML = `
      <a class="back" href="#/exams">← All mock exams</a>
      <div class="grid score-grid">
        <div class="card score ${r.passed ? "pass" : "fail"}">
          <div class="score-label">${esc(test.title)} · Scaled score</div>
          <div class="score-value">${r.scaled}<span>/1000</span></div>
          <div class="verdict">${r.passed ? "PASS" : "FAIL"} <span class="muted">(pass mark ${PASS_SCORE})</span></div>
          <div class="gauge"><span class="gauge-fill" style="width:${gaugePct}%"></span><span class="gauge-pass" style="left:${passPct}%"></span></div>
          <div class="score-meta">${r.correct}/${r.total} correct · time used ${fmtTime(used)}</div>
          <p class="muted small">Linear approximation. The real exam's scaled score comes from a standard-setting study.</p>
          <button class="btn" id="retake">Retake this exam</button>
        </div>
        <div class="card breakdown">
          <h3>Percent correct by domain</h3>
          ${window.DOMAINS.filter((d) => r.byDomain[d.id]).map((d) => {
            const b = r.byDomain[d.id];
            const pct = Math.round((b.correct / b.total) * 100);
            return `
              <a class="weight-row" href="#/study/${d.id}" title="Study this domain">
                <span class="weight-name">D${d.id} · ${esc(d.short)}</span>
                <span class="weight-bar"><span style="width:${pct}%;background:${d.color}"></span></span>
                <span class="weight-pct">${pct}% <span class="muted small">(${b.correct}/${b.total})</span></span>
              </a>`;
          }).join("")}
          <p class="muted small">Click a domain to revise it.</p>
        </div>
      </div>

      <div class="review-filter" role="tablist">
        <button class="btn small active" data-filter="all">All</button>
        <button class="btn small" data-filter="wrong">Incorrect</button>
        <button class="btn small" data-filter="flagged">Flagged</button>
      </div>

      <div class="review-list">
        ${test.questions.map((q, i) => {
          const picked = attempt.answers[q.id] || [];
          const ok = sameSet(picked, q.answer);
          return `
            <article class="card review-item ${ok ? "ok" : "bad"}" data-wrong="${!ok}" data-flagged="${!!attempt.flagged[q.id]}">
              <div class="q-top">
                <span class="q-num">Q${i + 1}</span>${domainChip(q.domain)}
                <span class="result ${ok ? "ok" : "bad"}">${ok ? "✓ Correct" : picked.length ? "✗ Incorrect" : "– Unanswered"}</span>
                ${attempt.flagged[q.id] ? `<span class="flag on">⚑ Flagged</span>` : ""}
              </div>
              <div class="block situation"><span class="block-label">Situation</span><p>${esc(q.situation)}</p></div>
              <div class="block constraint"><span class="block-label">Constraint</span><p>${esc(q.constraint)}</p></div>
              <p class="stem">${esc(q.stem)}</p>
              <div class="review-options">
                ${q.options.map((o) => {
                  const isAns = q.answer.includes(o.key);
                  const isPick = picked.includes(o.key);
                  return `
                    <div class="r-opt ${isAns ? "is-answer" : ""} ${isPick && !isAns ? "is-wrong-pick" : ""}">
                      <div class="r-head">
                        <span class="opt-key">${o.key}</span>
                        <span class="badge type-${o.type}">${esc(TYPE_LABELS[o.type] || o.type)}</span>
                        ${isPick ? `<span class="your-pick">Your answer</span>` : ""}
                      </div>
                      <p class="r-text">${esc(o.text)}</p>
                      <p class="r-why"><b>Why ${o.key} is ${isAns ? "right" : "wrong"}:</b> ${esc(o.why)}</p>
                    </div>`;
                }).join("")}
              </div>
              <p class="takeaway"><b>Takeaway:</b> ${esc(q.takeaway)}</p>
            </article>`;
        }).join("")}
      </div>`;

    app.querySelector("#retake").addEventListener("click", () => {
      if (!confirm("Discard this result and retake the exam?")) return;
      clear(testId);
      location.hash = "#/exam/" + testId;
    });
    app.querySelectorAll("[data-filter]").forEach((b) => {
      b.addEventListener("click", () => {
        app.querySelectorAll("[data-filter]").forEach((x) => x.classList.toggle("active", x === b));
        const f = b.dataset.filter;
        app.querySelectorAll(".review-item").forEach((item) => {
          item.hidden = (f === "wrong" && item.dataset.wrong !== "true") || (f === "flagged" && item.dataset.flagged !== "true");
        });
      });
    });
  }

  window.addEventListener("hashchange", router);
  router();
})();
