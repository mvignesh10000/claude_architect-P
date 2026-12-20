(function () {
  "use strict";

  const app = document.getElementById("app");
  const sidebar = document.getElementById("sidebar");
  const STORE_PREFIX = "ccarp:v1:";
  const DONE_KEY = STORE_PREFIX + "done";
  const PASS_SCORE = 720;
  const LESSONS = window.LESSONS;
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
  const lessonsOf = (d) => LESSONS.filter((l) => l.domain === d);
  const load = (testId) => JSON.parse(localStorage.getItem(STORE_PREFIX + testId) || "null");
  const save = (testId, attempt) => localStorage.setItem(STORE_PREFIX + testId, JSON.stringify(attempt));
  const clear = (testId) => localStorage.removeItem(STORE_PREFIX + testId);
  const getDone = () => new Set(JSON.parse(localStorage.getItem(DONE_KEY) || "[]"));
  const setDone = (id, on) => {
    const s = getDone();
    on ? s.add(id) : s.delete(id);
    localStorage.setItem(DONE_KEY, JSON.stringify([...s]));
  };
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
  const lessonHref = (l) => `#/learn/${l.domain}/${l.id}`;
  const DIFFICULTY = { easy: "Easy", medium: "Medium", hard: "Hard" };
  const paras = (s) => String(s).split(/\n{2,}/).map((p) => `<p>${esc(p)}</p>`).join("");
  const artifactBlock = (a) => a ? `<figure class="artifact"><figcaption>${esc(a.label)}</figcaption><pre>${esc(a.body)}</pre></figure>` : "";
  // Position of a question inside its shared scenario: scenario number, question k of m.
  const scenarioPos = (test, q) => {
    const group = test.questions.filter((x) => x.scenario === q.scenario);
    return { n: Object.keys(test.scenarios).indexOf(q.scenario) + 1, k: group.indexOf(q) + 1, m: group.length };
  };
  // Scenario text (shared or standalone), any artifact, and the question stem.
  function itemBody(test, q) {
    let html = "";
    if (q.scenario) {
      const sc = test.scenarios[q.scenario];
      const p = scenarioPos(test, q);
      html += `<div class="block scenario"><span class="block-label">Scenario ${p.n} · ${esc(sc.title)} · question ${p.k} of ${p.m}</span>${paras(sc.text)}${artifactBlock(sc.artifact)}</div>`;
    }
    if (q.situation) html += `<div class="block situation"><span class="block-label">${q.scenario ? "Additional information for this question" : "Standalone scenario"}</span>${paras(q.situation)}${artifactBlock(q.artifact)}</div>`;
    return html + `<p class="stem">${esc(q.stem)}</p>`;
  }
  const progressBar = (n, total, color) =>
    `<span class="pbar"><span style="width:${total ? (n / total) * 100 : 0}%;${color ? "background:" + color : ""}"></span></span>`;

  // Percent correct per domain across every submitted mock exam.
  function mockStats() {
    const byDomain = {};
    window.MOCK_TESTS.forEach((t) => {
      const a = load(t.id);
      if (!a || !a.result) return;
      Object.entries(a.result.byDomain).forEach(([d, b]) => {
        byDomain[d] = byDomain[d] || { correct: 0, total: 0 };
        byDomain[d].correct += b.correct;
        byDomain[d].total += b.total;
      });
    });
    return byDomain;
  }

  function stopTimer() {
    if (timerHandle) clearInterval(timerHandle);
    timerHandle = null;
  }

  // ---------- router ----------
  function router() {
    stopTimer();
    const hash = location.hash.replace(/^#\/?/, "");
    const [view, p1, p2] = hash.split("/");
    if (view === "study") { location.replace("#/learn" + (p1 ? "/" + p1 : "")); return; }
    const nav = { "": "home", review: "exams", exam: "exams" }[view] ?? view;
    document.querySelectorAll(".nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === nav));
    const withSidebar = ["learn", "reference", "glossary", "guide"].includes(view);
    document.body.classList.toggle("has-sidebar", withSidebar);
    document.body.classList.remove("sidebar-open");
    window.scrollTo({ top: 0, behavior: "instant" });

    if (view === "guide") renderGuide();
    else if (view === "learn" && p2 && LESSONS.some((l) => l.id === p2)) renderLesson(p2);
    else if (view === "learn" && domainById(Number(p1))) renderDomain(Number(p1));
    else if (view === "learn") renderLearn();
    else if (view === "reference") renderReference(domainById(Number(p1)) ? Number(p1) : null);
    else if (view === "glossary") renderGlossary();
    else if (view === "exams") renderExams();
    else if (view === "exam" && testById(p1)) renderExam(p1);
    else if (view === "review" && testById(p1)) renderReview(p1);
    else renderHome();
    if (withSidebar) renderSidebar(view, Number(p1) || null, p2 || null);
  }

  // ---------- sidebar ----------
  function renderSidebar(view, domainId, lessonId) {
    const done = getDone();
    sidebar.innerHTML = `
      <div class="sb-progress">
        <div class="sb-progress-top"><b>Your progress</b><span>${done.size}/${LESSONS.length} lessons</span></div>
        ${progressBar(done.size, LESSONS.length)}
      </div>
      <a class="sb-link ${view === "guide" ? "current" : ""}" href="#/guide">📘 Exam Guide (v1.1)</a>
      <a class="sb-link ${view === "learn" && !domainId ? "current" : ""}" href="#/learn">🧭 Curriculum overview</a>
      ${window.DOMAINS.map((d) => {
        const ls = lessonsOf(d.id);
        const n = ls.filter((l) => done.has(l.id)).length;
        return `
          <details class="sb-domain" style="--c:${d.color}" ${domainId === d.id ? "open" : ""}>
            <summary><span class="sb-dnum">${d.id}</span><span class="sb-dname">${esc(d.short)}</span><span class="sb-dmeta">${n}/${ls.length} · ${d.weight}%</span></summary>
            <a class="sb-lesson ${view === "learn" && domainId === d.id && !lessonId ? "current" : ""}" href="#/learn/${d.id}">Domain overview</a>
            ${ls.map((l) => `
              <a class="sb-lesson ${l.id === lessonId ? "current" : ""} ${done.has(l.id) ? "done" : ""}" href="${lessonHref(l)}">
                <span class="tick">${done.has(l.id) ? "✓" : ""}</span><span>${l.id} ${esc(l.title)}</span>
              </a>`).join("")}
          </details>`;
      }).join("")}
      <a class="sb-link ${view === "reference" ? "current" : ""}" href="#/reference">📋 Quick Reference</a>
      <a class="sb-link ${view === "glossary" ? "current" : ""}" href="#/glossary">🔤 Glossary</a>
      <a class="sb-link" href="#/exams">⏱ Mock Exams</a>`;
  }

  // ---------- home ----------
  function renderHome() {
    const F = window.EXAM_FACTS;
    const W = window.WEIGHT_CHANGES;
    const ex = window.DISTRACTOR_EXAMPLE;
    const done = getDone();
    app.innerHTML = `
      <section class="hero">
        <p class="eyebrow">${esc(F.guideVersion)}</p>
        <h1>Claude Certified Architect – Professional</h1>
        <p class="lead">An exam-focused study portal for <b>CCAR-P</b>: a ${LESSONS.length}-lesson curriculum mapped one-to-one to the official objectives, the full exam guide, a quick reference, a glossary, and timed mock exams with option-by-option feedback.</p>
        <div class="hero-actions">
          <a class="btn primary" href="#/learn">${done.size ? `Continue learning (${done.size}/${LESSONS.length})` : "Start the curriculum"}</a>
          <a class="btn" href="#/guide">Read the exam guide</a>
          <a class="btn" href="#/exams">Take a mock exam</a>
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
      <p class="muted small">${esc(F.retake)} ${esc(F.scoreReport)} <a href="#/guide">Full exam details →</a></p>

      <h2 class="section-title">Domain weights</h2>
      <div class="card">
        <div class="weights">
          ${window.DOMAINS.map((d) => `
            <a class="weight-row" href="#/learn/${d.id}">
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

  // ---------- exam guide ----------
  function renderGuide() {
    const G = window.EXAM_GUIDE;
    app.innerHTML = `
      <nav class="crumbs"><a href="#/">Home</a> › Exam Guide</nav>
      <h1 class="page-title">CCAR-P Exam Guide, summarized</h1>
      <p class="lead">Everything in the official <a href="${esc(window.EXAM_FACTS.guideUrl)}" target="_blank" rel="noopener"><b>Exam Guide v1.1</b></a> (effective December 7, 2026), section by section: who the exam is for, the format, scoring, registration, policies and recertification. The objectives themselves are the <a href="#/learn">curriculum lessons</a>.</p>
      <div class="card toc">
        <b>Contents</b>
        <ol>${G.map((s) => `<li><a href="#/guide" data-jump="${s.id}">${esc(s.title.replace(/^\d+\.\s*/, ""))}</a></li>`).join("")}</ol>
      </div>
      ${G.map((s) => `
        <section class="card guide-sec" id="g-${s.id}">
          <h2>${esc(s.title)}</h2>
          ${s.html || ""}
          ${s.table ? `<table class="kv">${s.table.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>` : ""}
        </section>`).join("")}`;
    app.querySelectorAll("[data-jump]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("g-" + a.dataset.jump).scrollIntoView({ behavior: "smooth" });
    }));
  }

  // ---------- curriculum overview ----------
  function renderLearn() {
    const done = getDone();
    const cards = window.DOMAINS.reduce((n, d) => n + d.cards.length, 0);
    app.innerHTML = `
      <nav class="crumbs"><a href="#/">Home</a> › Curriculum</nav>
      <h1 class="page-title">CCAR-P Curriculum</h1>
      <p class="stat-line">${LESSONS.length} lessons · 7 domains · ${cards} flashcards · ${glossaryTerms().length} glossary terms</p>
      <p class="lead">One lesson per official v1.1 objective. Each lesson gives the official objective, what you need to know, a worked example, how it shows up in the exam, the traps, a practice scenario, a hands-on build exercise and sources in the official documentation.</p>
      <div class="card how">
        <h3>How to use this curriculum</h3>
        <ol>
          <li>Work through the domains in order, or start with the heaviest: <b>D3 Integration (21%)</b> and <b>D1 Solution Design (18%)</b>.</li>
          <li>In each lesson, answer the practice scenario before reading the explanation, then mark the lesson complete.</li>
          <li>Do the build exercises. The exam presents configs, logs, traces and eval results, and hands-on practice is the fastest way to read them.</li>
          <li>Revise with the <a href="#/reference">Quick Reference</a> and <a href="#/glossary">Glossary</a>, then sit a timed <a href="#/exams">mock exam</a>. Your mock results appear on each domain page.</li>
        </ol>
        <div class="overall">${progressBar(done.size, LESSONS.length)}<span>${done.size}/${LESSONS.length} lessons complete</span></div>
      </div>
      <div class="grid domains">
        ${window.DOMAINS.map((d) => {
          const ls = lessonsOf(d.id);
          const n = ls.filter((l) => done.has(l.id)).length;
          return `
            <a class="card domain-card" href="#/learn/${d.id}" style="--c:${d.color}">
              <div class="domain-top"><span class="domain-num">DOMAIN ${d.id}</span><span class="domain-weight">${d.weight}%</span></div>
              <h3>${esc(d.name)}</h3>
              <p>${esc(d.summary)}</p>
              <div class="domain-meta">${ls.length} lessons · ${d.cards.length} flashcards</div>
              <div class="overall">${progressBar(n, ls.length, d.color)}<span>${n}/${ls.length}</span></div>
            </a>`;
        }).join("")}
      </div>`;
  }

  // ---------- domain ----------
  function renderDomain(id) {
    const d = domainById(id);
    const ls = lessonsOf(id);
    const done = getDone();
    const n = ls.filter((l) => done.has(l.id)).length;
    const prev = domainById(id - 1), next = domainById(id + 1);
    const stat = mockStats()[id];
    app.innerHTML = `
      <nav class="crumbs"><a href="#/learn">Curriculum</a> › Domain ${d.id}</nav>
      <div class="domain-header" style="--c:${d.color}">
        <span class="domain-num">DOMAIN ${d.id}</span>
        <h1>${esc(d.name)}</h1>
        <span class="weight-pill">${d.weight}% of scored items</span>
        <p class="lead">${esc(d.summary)}</p>
        <div class="overall">${progressBar(n, ls.length, d.color)}<span>${n}/${ls.length} lessons complete</span></div>
      </div>

      <h2 class="section-title">Lessons</h2>
      <ol class="lesson-list">
        ${ls.map((l) => `
          <li><a class="card lesson-row ${done.has(l.id) ? "done" : ""}" href="${lessonHref(l)}" style="--c:${d.color}">
            <span class="lr-num">${l.id}</span>
            <span class="lr-body"><b>${esc(l.title)}</b><span class="lr-obj">${esc(l.objective)}</span></span>
            <span class="lr-tick">${done.has(l.id) ? "✓ Done" : "→"}</span>
          </a></li>`).join("")}
      </ol>

      <h2 class="section-title">Your mock exam performance</h2>
      <div class="card">
        ${stat
          ? `<div class="weight-row static"><span class="weight-name">D${d.id} across submitted mock exams</span>${progressBar(stat.correct, stat.total, d.color)}<span class="weight-pct">${Math.round((stat.correct / stat.total) * 100)}% <span class="muted small">(${stat.correct}/${stat.total})</span></span></div>`
          : `<p class="muted">No submitted mock exams yet. <a href="#/exams">Take one</a> to see your score for this domain.</p>`}
      </div>

      <h2 class="section-title">Flashcards</h2>
      <div class="grid flashcards">
        ${d.cards.map((c) => `
          <article class="flashcard" style="--c:${d.color}">
            <span class="fc-label">Concept</span><h3 class="fc-q">${c.front}</h3>
            <div class="fc-a">${c.back}</div>
            <div class="fc-tip"><b>Exam tip:</b> ${c.tip}</div>
          </article>`).join("")}
      </div>

      <p><a class="btn" href="#/reference/${d.id}">📋 Quick reference for Domain ${d.id}</a></p>
      <div class="pager">
        ${prev ? `<a class="btn" href="#/learn/${prev.id}">← D${prev.id} ${esc(prev.short)}</a>` : "<span></span>"}
        ${next ? `<a class="btn" href="#/learn/${next.id}">D${next.id} ${esc(next.short)} →</a>` : `<a class="btn primary" href="#/exams">Take a mock exam →</a>`}
      </div>`;
  }

  // ---------- lesson ----------
  function renderLesson(lessonId) {
    const i = LESSONS.findIndex((l) => l.id === lessonId);
    const l = LESSONS[i];
    const d = domainById(l.domain);
    const prev = LESSONS[i - 1], next = LESSONS[i + 1];
    const isDone = getDone().has(l.id);
    // Rotate the practice options by a per-lesson offset so the answer isn't always in the same slot.
    const shift = [...l.id].reduce((a, c) => a + c.charCodeAt(0), 0) % 4;
    const order = [0, 1, 2, 3].map((k) => (k + shift) % 4);
    const checks = [l.check, ...(l.more || [])];
    const doneBtn = (cls) => `<button class="btn ${isDone ? "done" : "primary"} ${cls}" data-done>${isDone ? "✓ Completed" : "Mark complete"}</button>`;

    app.innerHTML = `
      <nav class="crumbs"><a href="#/learn">Curriculum</a> › <a href="#/learn/${d.id}">Domain ${d.id}</a> › Task ${l.id}</nav>
      <header class="lesson-head" style="--c:${d.color}">
        <span class="domain-num">Domain ${d.id} · Task ${l.id}</span>
        <h1>${esc(l.title)}</h1>
        <div class="lesson-actions">${doneBtn("")}<span class="muted small">${esc(d.name)} · ${d.weight}% of the exam</span></div>
      </header>

      <div class="callout objective-box"><span class="callout-label">Official exam objective (v1.1)</span><p>${esc(l.objective)}</p></div>
      <div class="lesson-intro">${l.intro}</div>

      <h2 class="section-title">What you need to know</h2>
      ${l.know.map((k) => `<section class="card know"><h3>${esc(k.h)}</h3>${k.html}</section>`).join("")}

      <div class="callout example-box"><span class="callout-label">${esc(l.example.title)}</span>${l.example.html}</div>
      <div class="callout exam-box"><span class="callout-label">In the exam</span><p>${l.inExam}</p></div>

      <h2 class="section-title">Exam traps</h2>
      <div class="grid traps">
        ${l.traps.map((t) => `<div class="trap"><b>⚠ ${esc(t.t)}</b><p>${esc(t.d)}</p><p class="trap-fix"><b>✅ Correct:</b> ${esc(t.fix)}</p></div>`).join("")}
      </div>

      <h2 class="section-title">Exam scenarios: what to choose</h2>
      <table class="rules rev">
        <thead><tr><th>If the exam scenario says…</th><th>Choose…</th><th>Why</th></tr></thead>
        <tbody>${l.rules.map(([s, c, w]) => `<tr><td data-label="Scenario">${esc(s)}</td><td class="choose" data-label="Choose">${esc(c)}</td><td data-label="Why">${esc(w)}</td></tr>`).join("")}</tbody>
      </table>

      <h2 class="section-title">Key terms</h2>
      <dl class="terms">${l.terms.map(([t, def]) => `<div><dt>${esc(t)}</dt><dd>${esc(def)}</dd></div>`).join("")}</dl>

      <h2 class="section-title">Practice scenario${checks.length > 1 ? "s" : ""}</h2>
      ${checks.map((c, n) => `
      <div class="card practice" data-pc="${n}">
        ${checks.length > 1 ? `<span class="muted small">Scenario ${n + 1} of ${checks.length}</span>` : ""}
        <p class="stem">${esc(c.q)}</p>
        <div class="options">
          ${order.map((k, pos) => `
            <label class="option"><input type="radio" name="pc${n}" value="${k}">
              <span class="opt-key">${"ABCD"[pos]}</span><span class="opt-text">${esc(c.options[k])}</span></label>`).join("")}
        </div>
        <button class="btn primary" data-check disabled>Check answer</button>
        <div class="feedback" hidden></div>
      </div>`).join("")}

      <h2 class="section-title">Build exercise</h2>
      <div class="card exercise">
        <div class="ex-top"><b>${esc(l.exercise.title)}</b><span class="chip" style="--c:${d.color}">⏱ ${l.exercise.minutes} min</span></div>
        <table class="rules">
          <thead><tr><th>#</th><th>Do</th><th>Why</th><th>What you should see</th></tr></thead>
          <tbody>${l.exercise.steps.map(([a, b, c], n) => `<tr><td>${n + 1}</td><td>${esc(a)}</td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join("")}</tbody>
        </table>
      </div>

      <h2 class="section-title">Sources</h2>
      <ul class="sources">${[[`CCAR-P Exam Guide v1.1, official PDF (objective "${l.title}")`, window.EXAM_FACTS.guideUrl], ...l.sources].map(([label, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a></li>`).join("")}</ul>

      <div class="lesson-foot">
        ${prev ? `<a class="btn" href="${lessonHref(prev)}">← ${prev.id} ${esc(prev.title)}</a>` : "<span></span>"}
        ${doneBtn("")}
        ${next ? `<a class="btn" href="${lessonHref(next)}">${next.id} ${esc(next.title)} →</a>` : `<a class="btn primary" href="#/exams">Mock exams →</a>`}
      </div>`;

    app.querySelectorAll("[data-done]").forEach((b) => b.addEventListener("click", () => {
      setDone(l.id, !getDone().has(l.id));
      const y = window.scrollY;
      router();
      window.scrollTo({ top: y, behavior: "instant" });
    }));

    app.querySelectorAll(".practice").forEach((card) => {
      const c = checks[Number(card.dataset.pc)];
      const check = card.querySelector("[data-check]");
      const fb = card.querySelector(".feedback");
      card.querySelectorAll("input").forEach((inp) => inp.addEventListener("change", () => {
        check.disabled = false;
        card.querySelectorAll(".option").forEach((lbl) => lbl.classList.toggle("selected", lbl.querySelector("input").checked));
      }));
      check.addEventListener("click", () => {
        const pick = Number(card.querySelector("input:checked").value);
        const ok = pick === c.answer;
        card.querySelectorAll(".option").forEach((lbl) => {
          const k = Number(lbl.querySelector("input").value);
          lbl.classList.toggle("is-answer", k === c.answer);
          lbl.classList.toggle("is-wrong-pick", k === pick && !ok);
        });
        fb.hidden = false;
        fb.className = "feedback " + (ok ? "ok" : "bad");
        fb.innerHTML = `<b>${ok ? "✓ Correct." : `✗ Not quite. The answer is ${"ABCD"[order.indexOf(c.answer)]}.`}</b> ${esc(c.why)}`;
      });
    });
  }

  // ---------- quick reference (revision sheet) ----------
  function renderReference(only) {
    const ds = only ? [domainById(only)] : window.DOMAINS;
    const shown = ds.flatMap((d) => lessonsOf(d.id));
    const count = (k) => shown.reduce((n, l) => n + l[k].length, 0);
    app.innerHTML = `<div class="ref-page">
      <nav class="crumbs"><a href="#/learn">Curriculum</a> › Quick Reference</nav>
      <div class="page-head">
        <h1 class="page-title">Quick Reference: last-minute revision</h1>
        <div class="no-print ref-actions">
          <button class="btn" id="quiz" aria-pressed="false">🙈 Hide answers</button>
          <button class="btn" id="print">🖨 Print / save as PDF</button>
        </div>
      </div>
      <p class="lead">${count("rules")} exam scenarios and ${count("traps")} traps, lesson by lesson. Read the scenario, decide what you'd choose, then check the answer and the reason. Turn on <b>Hide answers</b> to test yourself: click a hidden cell to reveal it.</p>
      <div class="tabs no-print">
        <a class="btn small ${only ? "" : "active"}" href="#/reference">All domains</a>
        ${window.DOMAINS.map((d) => `<a class="btn small ${only === d.id ? "active" : ""}" href="#/reference/${d.id}">D${d.id}</a>`).join("")}
      </div>
      ${ds.map((d) => `
        <section class="ref-domain" style="--c:${d.color}">
          <h2>Domain ${d.id} · ${esc(d.name)} <span class="weight-pill">${d.weight}%</span></h2>
          ${lessonsOf(d.id).map((l) => `
            <article class="ref-lesson">
              <h3><a href="${lessonHref(l)}">${l.id} ${esc(l.title)}</a></h3>
              <h4>Scenarios: what to choose</h4>
              <table class="rules rev">
                <thead><tr><th>If the exam scenario says…</th><th>Choose…</th><th>Why</th></tr></thead>
                <tbody>${l.rules.map(([s, c, w]) => `<tr><td data-label="Scenario">${esc(s)}</td><td class="ans choose" data-label="Choose">${esc(c)}</td><td class="ans" data-label="Why">${esc(w)}</td></tr>`).join("")}</tbody>
              </table>
              <h4>Exam traps</h4>
              <table class="rules rev">
                <thead><tr><th>❌ What's wrong (the trap)</th><th>✅ What's correct</th></tr></thead>
                <tbody>${l.traps.map((t) => `<tr><td class="wrong" data-label="❌ Wrong"><b>${esc(t.t)}.</b> ${esc(t.d)}</td><td class="ans right" data-label="✅ Correct">${esc(t.fix)}</td></tr>`).join("")}</tbody>
              </table>
            </article>`).join("")}
          <h3>Key terms</h3>
          <dl class="terms">${lessonsOf(d.id).flatMap((l) => l.terms.map(([t, def]) => `<div><dt>${esc(t)}</dt><dd>${esc(def)}</dd></div>`)).join("")}</dl>
        </section>`).join("")}
      </div>`;
    const page = app.querySelector(".ref-page");
    app.querySelector("#print").addEventListener("click", () => window.print());
    const quiz = app.querySelector("#quiz");
    quiz.addEventListener("click", () => {
      const on = page.classList.toggle("ref-quiz");
      quiz.setAttribute("aria-pressed", String(on));
      quiz.textContent = on ? "👁 Show answers" : "🙈 Hide answers";
      page.querySelectorAll(".ans.shown").forEach((c) => c.classList.remove("shown"));
    });
    app.querySelectorAll(".ans").forEach((c) => c.addEventListener("click", () => {
      if (page.classList.contains("ref-quiz")) c.closest("tr").querySelectorAll(".ans").forEach((a) => a.classList.toggle("shown"));
    }));
  }

  // ---------- glossary ----------
  function glossaryTerms() {
    const map = new Map();
    LESSONS.forEach((l) => l.terms.forEach(([term, def]) => {
      const key = term.toLowerCase();
      if (map.has(key)) map.get(key).lessons.push(l);
      else map.set(key, { term, def, domain: l.domain, lessons: [l] });
    }));
    return [...map.values()].sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));
  }

  function renderGlossary() {
    const terms = glossaryTerms();
    app.innerHTML = `
      <nav class="crumbs"><a href="#/learn">Curriculum</a> › Glossary</nav>
      <h1 class="page-title">Glossary</h1>
      <p class="lead">${terms.length} terms from the curriculum. Each links to the lesson that teaches it.</p>
      <div class="filters">
        <input type="search" id="q" placeholder="Search terms and definitions…" aria-label="Search glossary">
        <select id="dom" aria-label="Filter by domain">
          <option value="">All domains</option>
          ${window.DOMAINS.map((d) => `<option value="${d.id}">D${d.id} · ${esc(d.short)}</option>`).join("")}
        </select>
        <span class="muted small" id="count"></span>
      </div>
      <dl class="terms glossary">
        ${terms.map((t) => `
          <div data-text="${esc((t.term + " " + t.def).toLowerCase())}" data-domains="${[...new Set(t.lessons.map((l) => l.domain))].join(" ")}">
            <dt>${esc(t.term)} ${domainChip(t.domain)}</dt>
            <dd>${esc(t.def)} <span class="muted small">See ${t.lessons.map((l) => `<a href="${lessonHref(l)}">${l.id}</a>`).join(", ")}</span></dd>
          </div>`).join("")}
      </dl>
      <p class="muted" id="none" hidden>No terms match.</p>`;
    const q = app.querySelector("#q"), dom = app.querySelector("#dom");
    const filter = () => {
      const text = q.value.trim().toLowerCase();
      let shown = 0;
      app.querySelectorAll(".glossary > div").forEach((row) => {
        const hit = (!text || row.dataset.text.includes(text)) && (!dom.value || row.dataset.domains.split(" ").includes(dom.value));
        row.hidden = !hit;
        if (hit) shown++;
      });
      app.querySelector("#count").textContent = `${shown} shown`;
      app.querySelector("#none").hidden = shown > 0;
    };
    q.addEventListener("input", filter);
    dom.addEventListener("change", filter);
    filter();
  }

  // ---------- exams list ----------
  function renderExams() {
    const card = (t) => {
      const a = load(t.id);
      const multi = t.questions.filter((q) => q.select > 1).length;
      const sets = Object.keys(t.scenarios).length;
      const standalone = t.questions.filter((q) => !q.scenario).length;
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
          <h3>${esc(t.title)} <span class="diff diff-${t.difficulty}">${DIFFICULTY[t.difficulty]}</span></h3>
          <p>${esc(t.description)}</p>
          <div class="exam-meta">${t.questions.length} items · ${sets} scenario sets + ${standalone} standalone · ${multi} multiple-response · ${t.timeLimitMinutes} min</div>
          ${status}
          <div class="exam-actions">${actions}</div>
        </div>`;
    };
    app.innerHTML = `
      <h1 class="page-title">Mock Exams</h1>
      <p class="lead">Items follow the official sample style: a long scenario with the binding constraint inside it, and options that differ in one detail. Most scenarios carry 2–3 questions; the rest are standalone. Progress saves in your browser, so a refresh won't lose answers or time. The score is scaled to 100–1,000; you pass at ${PASS_SCORE}.</p>
      ${Object.keys(DIFFICULTY).map((d) => `
        <h2 class="section-title">${DIFFICULTY[d]}</h2>
        <div class="grid exams">${window.MOCK_TESTS.filter((t) => t.difficulty === d).map(card).join("")}</div>`).join("")}`;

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
          ${itemBody(test, q)}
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
              const tip = qq.scenario ? `Scenario ${scenarioPos(test, qq).n}` : "Standalone";
              return `<button class="pal ${cls}" data-go="${i}" title="${tip}" aria-label="Question ${i + 1}, ${tip}">${i + 1}</button>`;
            }).join("")}
          </div>
          <div class="legend"><span class="pal answered"></span>Answered <span class="pal flagged"></span>Flagged <span class="pal"></span>Unanswered</div>
        </aside>
      </div>`;

    const go = (i) => { attempt.current = i; save(testId, attempt); renderExam(testId); window.scrollTo({ top: 0, behavior: "instant" }); };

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
          <li><b>${Object.keys(test.scenarios).length}</b> scenario sets share one scenario across 2–3 questions; <b>${test.questions.filter((q) => !q.scenario).length}</b> items are standalone.</li>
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
              <a class="weight-row" href="#/learn/${d.id}" title="Study this domain">
                <span class="weight-name">D${d.id} · ${esc(d.short)}</span>
                <span class="weight-bar"><span style="width:${pct}%;background:${d.color}"></span></span>
                <span class="weight-pct">${pct}% <span class="muted small">(${b.correct}/${b.total})</span></span>
              </a>`;
          }).join("")}
          <p class="muted small">Click a domain to revise its lessons.</p>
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
              ${itemBody(test, q)}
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

  document.getElementById("menu").addEventListener("click", () => document.body.classList.toggle("sidebar-open"));
  window.addEventListener("hashchange", router);
  router();
})();
