// Domain 6: Stakeholder Communication & Lifecycle Management (7%).
(window.LESSONS = window.LESSONS || []).push(
  {
    id: "6.1",
    domain: 6,
    title: "Unsupportable Commitments in Requirements and SLAs",
    objective: "Identifying a commitment in discovery notes or a draft SLA that the proposed Claude architecture cannot meet, and specifying the requirement clarification or architectural change that resolves it.",
    intro: `You'll read discovery notes or a draft SLA and find the commitment the architecture <b>can't keep</b>. Then choose the fix: turn it into a measurable requirement, or change the architecture so it can be met. Structured discovery is how these get caught early.`,
    know: [
      { h: "Red-flag commitments", html: `<ul><li><b>Absolutes about model behavior:</b> '100% accurate', 'never hallucinates', 'identical answer every time'.</li><li><b>Latency below physics:</b> a 1 s p99 for 300-page document analysis or multi-tool agent loops.</li><li><b>Availability above dependencies:</b> 99.99% when relying on one provider and region with no fallback.</li><li><b>Data promises the surface can't keep:</b> 'data never leaves our region' on a surface or feature that processes elsewhere.</li><li><b>Unbounded scope:</b> 'answers any question about anything'.</li></ul>` },
      { h: "Resolutions", html: `<table><thead><tr><th>Approach</th><th>Example</th></tr></thead><tbody>
        <tr><td>Clarify into a measurable target</td><td>'≥ 95% recall on the maintained gold set, measured monthly'</td></tr>
        <tr><td>Add a control for the residual risk</td><td>Human review for flagged cases; a 'not found' policy</td></tr>
        <tr><td>Change the architecture</td><td>Asynchronous processing for long documents; caching; fallback routing; a different surface for residency</td></tr>
        <tr><td>Tier the SLA</td><td>Latency targets by input size; separate interactive and batch SLAs</td></tr></tbody></table>` },
      { h: "Structured discovery checklist", html: `<p>Stakeholders and decision owners · business outcome and KPI · inputs and data sources (quality, access) · constraints (regulatory, residency, latency, budget) · risk tolerance and failure cost · integration points · success criteria and how they'll be measured.</p>` },
      { h: "The Architect in go-to-market (official prep course)", html: `<p>The <i>Stakeholder Engagement, Lifecycle &amp; GTM</i> prep course expects the Architect to "lead the Architect's role in a partner go-to-market motion through discovery, a scenario-based demo, technical objection handling, and joint scoping with the Anthropic Applied AI team, so an enterprise opportunity does not stall on questions only you can answer".</p><p><b>Exam scope:</b> the course labels this objective, and its demo, joint-scoping and objection-handling sections, as <b>Partner-Track content that the Architect exam doesn't test</b>. Learn it for partner work, but don't expect exam questions on it.</p>
<p>It also asks you to "run a structured discovery conversation with a non-technical stakeholder" and turn what you learn into architectural requirements and documented assumptions, so that the design traces back to the business case, not to your own technical preference. Unsupportable commitments are cheapest to catch at this stage.</p>` },
      { h: "Discovery and SLAs (official prep course)", html: `<ul>
<li>Lifecycle: discovery, design, handoff, monitoring, iteration.</li>
<li>Discovery is listening and writing down, not designing. Ask what the system must do, must not do, must cost and must prove, and record a translation table: what was said, the constraint, the decision, the assumption.</li>
<li>An SLA states what is measured, what counts as a breach and what happens then. Each threshold traces to a user expectation, business criticality or an eval criterion.</li>
<li>Production volume often runs one to two orders of magnitude above the pilot, so forecast consumption before launch.</li>
</ul>` }
    ],
    example: { title: "Worked example", html: `<p>Discovery notes: 'Bot must resolve 100% of billing questions without human handoff.' That's unsupportable, since some questions need account actions or judgment. Resolution: target 'resolve ≥ 70% without handoff, with correct handoff for the rest (≥ 98% correct routing)', and design the escalation path.</p>` },
    inExam: `Find the absolute or the physically impossible number. The fix is a measurable, eval-backed target plus a control. Not 'remove the SLA', and not 'a second model pass to make it 100%'.`,
    traps: [
      { t: "Doubling down", d: "Adding another model pass to reach an impossible absolute.", fix: "Replace the absolute with a measurable, eval-backed target and a control for the residual risk." },
      { t: "Dropping the commitment", d: "The stakeholder still needs something they can rely on.", fix: "Keep a commitment, made measurable and supportable." },
      { t: "A faster, weaker model", d: "Meets one commitment by breaking another.", fix: "Keep both commitments: tier the SLA or change the architecture instead of trading quality for speed." },
      { t: "Designing during discovery", d: "Proposing solutions in the first meeting stops the stakeholder telling you constraints.", fix: "During discovery, listen and record constraints and assumptions; design afterwards." }
    ],
    rules: [
      ["The requirement or SLA states an absolute about model behavior ('100% accurate', 'never hallucinates', 'always cites the correct section', 'identical answer every time')", "A measurable target on a maintained eval set (e.g. '≥ 97% on the quarterly gold set'), plus a control for the residual risk (human review of flagged cases, a 'not found' policy)", "An absolute can't be met or measured; the target keeps the stakeholder's intent and the control covers the remainder."],
      ["A latency promise ignores input size (e.g. 'under 2 seconds for any contract' with 400-page contracts)", "A tiered SLA (latency targets by input size) or an asynchronous design for long inputs", "Latency below physics for large inputs can't be engineered away."],
      ["Availability promised above the dependency's (e.g. 99.99% on one provider and region with no fallback)", "Fallback routing, or a revised target", "A system can't be more available than its single dependency without a fallback."],
      ["'Data never leaves our region' on a surface or feature that processes elsewhere", "Change the architecture: a surface and region that keep processing in the boundary", "The commitment must match what the surface actually does."],
      ["'Answers any question about anything' (unbounded scope)", "Define the scope and the behavior for out-of-scope questions", "Unbounded scope can't be tested or met."],
      ["'Resolve 100% of billing questions without human handoff'", "A resolution target (e.g. ≥ 70% without handoff) plus correct routing of the rest (e.g. ≥ 98%), with a designed escalation path", "Some questions need account actions or judgment, so handoff must be designed, not banned."],
      ["An option adds a second model pass to reach an impossible absolute", "Reject it; set a measurable target with a control", "Doubling down still can't guarantee 100%."],
      ["An option drops the commitment entirely", "Reject it; replace it with something measurable", "The stakeholder still needs something they can rely on."],
      ["An option meets the latency promise with a faster, weaker model", "Reject it if it breaks the quality commitment", "It meets one commitment by breaking another."],
      ["An SLA is being written", "State what is measured, what counts as a breach and what happens then; trace each threshold to a user expectation, business criticality or an eval criterion", "That is the prep course's definition of a usable SLA."],
      ["Forecasting production usage from a pilot", "Forecast consumption before launch, planning for volume well above the pilot", "The prep course warns production volume often runs one to two orders of magnitude above the pilot, so forecast consumption before launch."],
      ["The first discovery meeting with a non-technical stakeholder", "Listen and record: must do, must not do, must cost, must prove; keep a translation table (said → constraint → decision → assumption)", "Designing during discovery stops the stakeholder telling you constraints."],
      ["What to cover in structured discovery", "Stakeholders and decision owners, business outcome and KPI, inputs and data sources, constraints (regulatory, residency, latency, budget), risk tolerance and failure cost, integration points, success criteria and how they'll be measured", "Unsupportable commitments are cheapest to catch at this stage."]
    ],
    terms: [
      ["SLA", "Service level agreement: commitments on availability, latency or quality, with consequences."],
      ["Structured discovery", "A systematic requirements-gathering process covering outcomes, constraints, data, risks and success criteria."],
      ["Residual risk", "The risk that remains after controls; it must be stated, not hidden."]
    ],
    check: {
      q: "A draft SLA: 'The assistant's answers will always cite the correct policy section.' Measured citation correctness is 97%. Best revision?",
      options: ["Keep it and add a second model to verify citations", "'≥ 97% citation correctness on the quarterly gold set, with answers lacking a verifiable citation flagged for review and a correction process'", "Remove the citation feature", "Promise 100% after fine-tuning"],
      answer: 1,
      why: "This turns the absolute into an eval-backed target and adds a control for the remaining 3%."
    },
    more: [
      {
        q: "A sales lead promised a client that a contract-review assistant will 'never miss a liability clause' and return results 'in under 2 seconds for any contract'. Contracts run up to 400 pages. What should the architect do before signing?",
        options: [
          "Accept both commitments and tune the prompt until they hold",
          "Replace them with measurable, tiered targets: a recall floor on a maintained gold set with human review of flagged contracts, and latency targets by contract size, with long contracts processed asynchronously",
          "Drop both commitments from the contract without telling the client",
          "Switch to the fastest model so the latency promise holds"
        ],
        answer: 1,
        why: "'Never' isn't measurable or achievable for a model, and a 2-second answer for 400 pages ignores input size. Turning each promise into a measured target with a control for the residual risk keeps the client's intent and is supportable. A faster model trades away the quality the client cares about."
      }
    ],
    exercise: {
      title: "SLA red-pen",
      minutes: 15,
      steps: [
        ["Take an AI feature spec or SLA draft.", "The exam presents drafts.", "A document."],
        ["Highlight absolutes and numbers without evidence.", "Spot unsupportable commitments.", "At least two flagged items."],
        ["Rewrite each as a measurable target plus a control, or change the architecture.", "The objective asks you to resolve them.", "Revised wording for each."]
      ]
    },
    sources: [
      ["Reduce latency", "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency"],
      ["Rate limits", "https://platform.claude.com/docs/en/api/rate-limits"],
      ["Define and run evaluations: develop tests", "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"],
      ["Official prep course: Stakeholder Engagement, Lifecycle & GTM", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/stakeholder-engagement-lifecycle-gtm"]
    ]
  },
  {
    id: "6.2",
    domain: 6,
    title: "Architecture Decision Records",
    objective: "Evaluating a draft architecture decision record against a stakeholder constraint it fails to address, and selecting the revision that makes the trade-off and its residual risk explicit without overstating certainty about model behavior.",
    intro: `An ADR (architecture decision record) records why a design was chosen. On the exam, a draft ADR <b>misses a stakeholder's constraint</b> or <b>overstates certainty</b> about model behavior. Choose the revision that names the trade-off and residual risk honestly.`,
    know: [
      { h: "ADR anatomy", html: `<ol><li><b>Context:</b> the problem, stakeholders and constraints (including the one being tested).</li><li><b>Decision:</b> what was chosen.</li><li><b>Alternatives considered:</b> and why each was rejected.</li><li><b>Consequences:</b> the trade-offs accepted (cost, latency, feature lag, ownership).</li><li><b>Residual risk:</b> what can still go wrong, how likely, how it's monitored, and who owns it.</li></ol>` },
      { h: "Calibrated language", html: `<table><thead><tr><th>Overstated</th><th>Calibrated</th></tr></thead><tbody>
        <tr><td>'The model will never return PII.'</td><td>'Redaction plus output filtering; 0 leaks in 5,000 red-team cases; production sampling weekly; incident runbook X.'</td></tr>
        <tr><td>'Claude always follows the format.'</td><td>'Structured outputs enforce the schema; semantic correctness is 96% on the eval set.'</td></tr></tbody></table>` },
      { h: "Present a trade-off someone can decide on (official prep course)", html: `<p>The <i>Stakeholder Engagement, Lifecycle &amp; GTM</i> course asks you to present an architectural trade-off "by pairing each choice with a cost, a risk, and what a reversal would take, so executive and procurement reviews reach a decision instead of stalling". An ADR's options section can use the same shape:</p>
<table><thead><tr><th>Option</th><th>Cost</th><th>Risk</th><th>What reversing it takes</th></tr></thead><tbody>
<tr><td>(each option)</td><td>money, time, people</td><td>what can go wrong, and how likely</td><td>effort and time to undo the choice later</td></tr></tbody></table>` },
      { h: "Tradeoffs and documentation (official prep course)", html: `<ul>
<li>Present each tradeoff as what you gain, what you give up and what reversing it would cost (plus compliance posture where regulated).</li>
<li>Decision records name the decision and date, rejected alternatives, the tradeoff, the owner, the evidence and audit status. The test: could a successor make a safe change from it?</li>
<li>Record the entry point: direct API by default; Bedrock or Vertex AI with an explicit region (not the global endpoint) and possible feature lag; Microsoft Foundry (which varies by hosting form, so check residency per route). Before integration starts, write an <b>entry-point responsibility map</b>: which entry point (API, Claude Code, Bedrock, Vertex AI, Foundry) owns which task, and why.</li>
</ul>` }
    ],
    example: { title: "Worked example", html: `<p>A draft ADR picks the first-party API for its features but ignores Legal's constraint that inputs stay in the company's cloud. The revision either changes the decision (cloud surface, with feature lag accepted) or records Legal's explicit acceptance with the risk stated. It must not claim ZDR 'addresses residency'.</p>` },
    inExam: `Choose the revision that adds the missing constraint, states the trade-off accepted for it, and describes model behavior in measured, monitored terms.`,
    traps: [
      { t: "Certainty language", d: "'Will always', 'never', 'guaranteed' about model outputs.", fix: "Describe model behavior in measured, monitored terms (rates, controls, monitoring, owner)." },
      { t: "Burying the constraint", d: "Mentioning it without stating how the decision handles it.", fix: "State how the decision handles the constraint and what trade-off is accepted." },
      { t: "Over-hedging", d: "Vague 'AI may be wrong sometimes' without metrics or monitoring is also weak.", fix: "Give metrics, monitoring and an owner instead of a vague disclaimer." },
      { t: "Presenting only the recommended option", d: "A review stalls when stakeholders can't see what they give up. Show each option's cost, risk and reversal effort.", fix: "Show each option's cost, risk and reversal effort." },
      { t: "Approving a price without the reversal cost", d: "The course's case: a per-call price was approved without anyone seeing what undoing the choice would cost later.", fix: "Show what reversing the choice would cost before approving." }
    ],
    rules: [
      ["A draft ADR ignores a stakeholder's constraint (e.g. Legal requires inputs to stay in the company's cloud)", "Add the constraint to the context and either change the decision or record the explicit acceptance, with the trade-off and residual risk", "Mentioning a constraint without saying how the decision handles it buries it."],
      ["A draft ADR claims certainty about model behavior ('quality will be identical', 'never returns PII', 'routes every document correctly')", "Replace it with measured rates, the controls, the monitoring and the owner (e.g. '94% on the eval set; misroutes go to a human queue within 4 hours')", "Certainty language contradicts how models behave and gives a reader nothing to act on."],
      ["Two stakeholders have different constraints (CFO on cost, support lead on a 92% quality floor)", "Address both with numbers: the saving, the eval score against the floor, the margin, and the monitoring and fallback if it slips", "A good ADR shows each constraint is met and how the residual risk is watched."],
      ["The ADR says 'AI may be wrong sometimes'", "Replace it with metrics, monitoring and an owner", "Over-hedging is also weak: a generic disclaimer isn't actionable."],
      ["The ADR shows only the recommended option", "Show every option with its cost, its risk and what reversing it would take", "Reviews stall when stakeholders can't see what they give up."],
      ["A price is being approved", "Include the cost of reversing the choice later", "The prep course's case approved a per-call price without anyone seeing the reversal cost."],
      ["The ADR claims ZDR 'addresses residency'", "Remove the claim; residency needs the right surface and region", "ZDR governs retention, not processing location."],
      ["What an ADR must contain", "Context (problem, stakeholders, constraints), decision and date, alternatives and why rejected, consequences (trade-offs), residual risk, owner, evidence and audit status", "The test: could a successor make a safe change from it?"],
      ["Recording the entry point", "Direct API by default; Bedrock or Vertex AI with an explicit region (not the global endpoint) and possible feature lag; Foundry checked per hosting form", "Residency and features differ by route."],
      ["Before integration starts", "Write an entry-point responsibility map: which entry point (API, Claude Code, Bedrock, Vertex AI, Foundry) owns which task, and why", "The prep course asks for it before integration."]
    ],
    terms: [
      ["ADR", "Architecture decision record: a short document capturing a decision, its context, alternatives and consequences."],
      ["Calibrated claim", "A statement about model behavior backed by measured rates and monitoring rather than absolutes."]
    ],
    check: {
      q: "An ADR states: 'We chose Haiku; quality will be identical to Opus for our use case.' The CFO's constraint was cost; the support lead's was a quality floor of 92%. Best revision?",
      options: ["Keep the wording; it is confident", "'Chose Haiku for cost (≈X% lower). On our 1,200-case eval Haiku scores 93.1% against a 92% floor (Opus 95.4%). Residual risk: a 1.1-point margin, monitored weekly with an automatic route to a larger tier if the score falls below 92%.'", "Remove the quality claim entirely", "Say 'quality may vary'"],
      answer: 1,
      why: "It addresses both stakeholders' constraints, states the trade-off with numbers, and makes the residual risk and its monitoring explicit."
    },
    more: [
      {
        q: "An ADR for a document-routing agent says: 'Decision: Claude routes every document correctly.' Review notes say routing accuracy is 94% on the eval set and misroutes go to a human queue within 4 hours. How should the ADR be rewritten?",
        options: [
          "Keep it: the wording shows confidence to stakeholders",
          "State the measured accuracy, the human-queue control for misroutes, the monitoring that tracks it, and who owns the residual risk",
          "Remove the accuracy figure so the ADR doesn't go stale",
          "Add a disclaimer that AI can make mistakes"
        ],
        answer: 1,
        why: "An ADR should record calibrated evidence and the residual risk with its control and owner. 'Every document correctly' is certainty language the data contradicts, and a generic disclaimer says nothing a reader can act on."
      }
    ],
    exercise: {
      title: "ADR rewrite",
      minutes: 20,
      steps: [
        ["Write a one-page ADR for a past decision.", "Practice the format.", "Five sections filled in."],
        ["List every stakeholder constraint and check each is addressed.", "This is the gap the exam tests.", "No constraint missing."],
        ["Replace every absolute with a measured claim plus monitoring.", "Calibrated certainty.", "Zero 'always' or 'never' statements."]
      ]
    },
    sources: [
      ["Building effective agents (Anthropic)", "https://www.anthropic.com/research/building-effective-agents"],
      ["Define and run evaluations: develop tests", "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"],
      ["Official prep course: Stakeholder Engagement, Lifecycle & GTM", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/stakeholder-engagement-lifecycle-gtm"]
    ]
  },
  {
    id: "6.3",
    domain: 6,
    title: "Operational Handoff Completeness",
    objective: "Identifying the missing assumption, dependency, or runbook element in a handoff package that would block the team receiving a Claude system entering operation, and specifying the documentation that closes the gap.",
    intro: `A Claude system moves from the build team to operations. Find the missing piece that would <b>block the receiving team</b> on day one or during the first incident: an unstated assumption, an unowned dependency, or a missing runbook entry.`,
    know: [
      { h: "Handoff package checklist", html: `<table><thead><tr><th>Area</th><th>Must include</th></tr></thead><tbody>
        <tr><td>Assumptions</td><td>Traffic profile, input types and languages, data sources and freshness, quality floor and eval thresholds</td></tr>
        <tr><td>Dependencies</td><td>Model IDs and versions with <b>deprecation and retirement dates</b>; surfaces and regions; MCP servers and their owners, SLAs and escalation contacts; external APIs and quotas</td></tr>
        <tr><td>Secrets and access</td><td>Which keys exist, where stored, who owns them, the rotation procedure</td></tr>
        <tr><td>Runbooks</td><td>Rate limits or overload, provider outage and fallback, quality regression, cost spike, model migration, rollback of a prompt change, security incident (injection, leak)</td></tr>
        <tr><td>Quality operations</td><td>How to run the eval suite, release gates, prompt version management, monitoring dashboards and alert meanings</td></tr>
        <tr><td>Ownership</td><td>On-call, escalation paths, decision owners for prompt or model changes</td></tr></tbody></table>` },
      { h: "After handoff: the feedback loop (official prep course)", html: `<p>The <i>Stakeholder Engagement, Lifecycle &amp; GTM</i> course asks you to "build and operate a stakeholder feedback loop across the deployment lifecycle, naming what triggers review, what an SLA breach requires, and when to iterate versus re-architect, with governance checkpoints built into the same loop". A handoff package should therefore name:</p>
<ul>
<li><b>Review triggers</b> (the course's governance table): an eval score crossing its threshold, p95 latency over its budget, cost per interaction over the agreed budget, and scheduled checkpoints (such as confirming residency or a periodic output audit) that fire whatever the metrics say.</li>
<li><b>SLA breach response:</b> who is told, by when, and what is done.</li>
<li><b>Iterate or re-architect:</b> first diagnose whether the cause is the prompt, the data or model drift. Then iterate (prompt, retrieval, configuration) while the design can still meet the requirement, and re-architect when the design itself can't.</li>
<li><b>Governance checkpoints</b> in the same loop, not in a separate process.</li>
</ul>
<p>The <i>Team Enablement &amp; Operational Productivity</i> course adds "connecting symptoms to architecture causes and building the team toward self-sufficiency": the receiving team should be able to diagnose and fix problems without the people who built the system.</p>` },
      { h: "After handoff (official prep course)", html: `<ul>
<li>Run a feedback loop: signals, triage, decide, act, review. Agree a governance table before launch and schedule regulated checkpoints.</li>
<li>An outcome document has six fields: use case and scope, metric before, metric after, the control, who owns the measurement, and what can be reused (the course marks the reuse field as partner-track).</li>
</ul>` }
    ],
    example: { title: "Worked example", html: `<p>The handoff includes diagrams and dashboards. In week one an alert fires for a 40% refusal-rate spike, and ops doesn't know whether it's normal or what to do. Missing: a runbook entry explaining the alert, likely causes (prompt change, new input type), diagnostic steps, and who decides on a rollback.</p>` },
    inExam: `Pick the item that would actually <b>block operations</b>: an unowned dependency, an undocumented retirement date, or a missing runbook for a likely incident. More diagrams or a chatbot over the docs don't close a content gap.`,
    traps: [
      { t: "Diagrams instead of runbooks", d: "Structure doesn't say what to do or whom to call.", fix: "Write runbooks that say what each alert means, what to do and whom to call." },
      { t: "Indefinite build-team support", d: "Defeats the handoff.", fix: "Make the receiving team self-sufficient with runbooks, owners and eval procedures." },
      { t: "Undocumented model lifecycle", d: "Missing retirement dates cause surprise outages. Record the dates for the platform you actually run on: Bedrock and Vertex AI set their own, which can differ from Anthropic's.", fix: "Record model deprecation and retirement dates for the platform actually in use." },
      { t: "Rationale in one person's head", d: "In the course's case the reasoning wasn't written down, and a later change broke residency.", fix: "Write the rationale and assumptions into the handoff (ADRs, assumption register)." }
    ],
    rules: [
      ["Ops sees an alert (e.g. a 40% refusal-rate spike) and doesn't know whether it's normal or what to do", "A runbook entry: what the alert means, likely causes, diagnostic steps, and who decides on a rollback", "Dashboards show the signal; only a runbook says what to do."],
      ["Nobody knows who owns an MCP server or external API the system depends on", "A dependency register with owners, SLAs and escalation contacts", "An unowned dependency blocks the first incident."],
      ["A model deprecation surprises the on-call team", "A model register with model IDs, deprecation and retirement dates (for the platform actually used), and a migration and rollback procedure", "Bedrock and Vertex AI set their own dates, which can differ from Anthropic's."],
      ["The eval suite exists but nobody knows how to run it or what gates a release", "A quality-operations runbook: how to run evals, the datasets, pass thresholds per slice, who approves releases", "Release gating depends on that operational knowledge."],
      ["The handoff has diagrams, a repo link and a demo video only", "Add runbooks, the eval suite with thresholds, the model lifecycle dates, and owners", "Structure doesn't tell anyone what to do when something changes."],
      ["Keys and secrets are undocumented", "Document which keys exist, where they're stored, who owns them and the rotation procedure", "Ops can't rotate or revoke what it doesn't know about."],
      ["Assumptions aren't written down (traffic profile, input types and languages, data freshness, quality floor)", "Record them in the handoff package", "In the prep course's case the reasoning wasn't written down, and a later change broke residency."],
      ["The build team offers to support the system indefinitely", "Reject it; make the receiving team self-sufficient", "Indefinite support defeats the handoff."],
      ["Which incidents need runbooks", "Rate limits or overload, provider outage and fallback, quality regression, cost spike, model migration, prompt-change rollback, security incident (injection, leak)", "These are the likely first incidents."],
      ["What triggers a review after launch", "An eval score crossing its threshold, p95 over budget, cost per interaction over budget, plus scheduled checkpoints (residency confirmation, periodic output audit)", "The prep course's governance table; checkpoints fire whatever the metrics say."],
      ["An SLA breach happens", "The handoff names who is told, by when, and what is done", "Breach response must be agreed before it happens."],
      ["Quality has dropped: iterate or re-architect?", "Diagnose first (prompt, data or model drift); iterate while the design can still meet the requirement, re-architect when it can't", "That is the prep course's decision rule."],
      ["Ownership after handoff", "On-call, escalation paths, and decision owners for prompt or model changes", "Someone must be able to decide in an incident."]
    ],
    terms: [
      ["Runbook", "Step-by-step operational procedures for known events and incidents."],
      ["Dependency register", "A list of external components with owners, versions, SLAs and contacts."],
      ["Prompt version management", "Versioning, review and rollback for prompts, treated like code."]
    ],
    check: {
      q: "In week two the receiving team learns that the eval suite exists but nobody knows how to run it or what thresholds gate releases. What is missing?",
      options: ["More architecture diagrams", "A quality-operations runbook: how to run evals, datasets used, pass thresholds per slice, and who approves releases", "A chatbot over the code", "Extending the contractor's engagement"],
      answer: 1,
      why: "The gap is operational knowledge for release gating. Documenting how to run evals and what the thresholds are closes it."
    },
    more: [
      {
        q: "A build team hands a support agent to operations. The package has architecture diagrams, the repo link and a demo video. Three weeks later the provider deprecates the pinned model and the on-call engineer doesn't know how to test a replacement. What was missing from the handoff?",
        options: [
          "A higher-level architecture diagram",
          "Runbooks for model migration and rollback, the eval suite with its thresholds and how to run it, and the model's deprecation and retirement dates",
          "A longer demo video",
          "An agreement that the build team supports the system indefinitely"
        ],
        answer: 1,
        why: "Operations needs to act without the builders: the model lifecycle, how to re-run the evals that gate a change, and step-by-step runbooks. Diagrams and demos explain the design but don't tell anyone what to do when something changes."
      }
    ],
    exercise: {
      title: "Handoff audit",
      minutes: 20,
      steps: [
        ["Imagine you're the receiving on-call team for a system you built.", "Take the receiver's view.", "A list of first-week questions."],
        ["Check each against the six checklist areas.", "Find the blocking gaps.", "At least two gaps."],
        ["Write the missing runbook or register entry.", "The objective asks for the documentation that closes the gap.", "A concrete document section."]
      ]
    },
    sources: [
      ["Model deprecations", "https://platform.claude.com/docs/en/about-claude/model-deprecations"],
      ["Migration guides", "https://platform.claude.com/docs/en/about-claude/models/migration-guide"],
      ["Errors", "https://platform.claude.com/docs/en/api/errors"],
      ["Rate limits", "https://platform.claude.com/docs/en/api/rate-limits"],
      ["OpenTelemetry tracing", "https://platform.claude.com/docs/en/manage-claude/opentelemetry"],
      ["Official prep course: Stakeholder Engagement, Lifecycle & GTM", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/stakeholder-engagement-lifecycle-gtm"],
      ["Official prep course: Team Enablement & Operational Productivity", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/developer-productivity-enablement"]
    ]
  }
);
