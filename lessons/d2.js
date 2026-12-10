// Domain 2: Claude Models, Prompting & Context Engineering (13%).
(window.LESSONS = window.LESSONS || []).push(
  {
    id: "2.1",
    domain: 2,
    title: "Model Tier Selection",
    objective: "Selecting the Claude model tier that satisfies all binding latency, cost, and quality constraints for a stated workload profile, and identifying why each rejected alternative fails.",
    intro: `Tier questions give a workload (volume, latency budget, quality floor, budget) and measured or described tier behavior. Pick the <b>cheapest tier that meets every binding constraint</b>, and be ready to name the constraint each rejected tier breaks.`,
    know: [
      { h: "The tiers (current lineup in Anthropic's Models overview, checked Dec 5, 2026)", html: `<table><thead><tr><th>Tier</th><th>Anthropic's description</th><th>Default effort</th><th>List price in/out per MTok</th></tr></thead><tbody>
        <tr><td>Haiku 5.5</td><td>High-volume, latency-sensitive tasks such as classification, extraction and routing; fastest</td><td>medium</td><td>$0.10 / $0.50 for prompts up to 100k tokens; $0.50 / $2.50 above that</td></tr>
        <tr><td>Sonnet 5.5</td><td>The best combination of speed and intelligence; fast</td><td>high</td><td>$2 / $10</td></tr>
        <tr><td>Opus 5.5</td><td>Long-running agentic coding and knowledge work. Anthropic's suggested starting point for most workloads</td><td>medium</td><td>$4 / $20</td></tr>
        <tr><td>Fable 5.2</td><td>Demanding reasoning and long-horizon agentic work, or when Opus 5.5 at higher effort still falls short in your evals</td><td>high</td><td>$8 / $40</td></tr></tbody></table>
        <p class="small">All four have a 1M-token context window, 128K max output, adaptive thinking and tool use. Mythos 5.2 matches Fable 5.2's price but is limited to organizations verified through Anthropic's programs. Prices change; the exam tests the reasoning, not the numbers.</p>` },
      { h: "Constraints that aren't about speed or quality", html: `<ul><li><b>Data retention:</b> the Fable and Mythos models are "Covered Models" that require 30-day data retention, so they aren't available under Legacy ZDR unless Anthropic expressly authorizes it. A ZDR obligation can rule out a tier.</li><li><b>Surface availability and lifecycle:</b> check that the tier exists on the required surface, and note its retirement date (for example, "not sooner than September 22, 2027" for Opus 5.5 on Anthropic-operated platforms).</li><li><b>Token counts:</b> Claude Opus 4.7 and later use a newer tokenizer that produces about 30% more tokens for the same text, so cost comparisons with older models must use measured token counts.</li></ul>` },
      { h: "Binding vs. non-binding constraints", html: `<ul><li><b>Binding:</b> a stated ceiling or floor (p95 &lt; 400 ms, ≥ 97% accuracy, ≤ $X/month). An option that breaks one is wrong.</li><li><b>Non-binding:</b> 'higher accuracy is nice'. Once the floor is met, extra quality doesn't justify extra cost or latency.</li><li>Check latency with the full output in mind. Streaming improves time to first token, not total completion time.</li></ul>` },
      { h: "Other levers before changing tier", html: `<p>Effort level (lower effort on a stronger model can beat a weaker model), prompt caching, and routing (send easy traffic to a smaller tier, hard traffic to a larger one) when the stem describes mixed difficulty. When output speed is the binding constraint and budget allows, <b>fast mode</b> (<code>speed: "fast"</code>, up to 2.5× output tokens per second at premium pricing; available for Fable 5.2 and Opus 5.5, with Opus 5 in research preview; not with the Batch API) is another lever.</p>` },
      { h: "The five selection factors", html: `<ol><li><b>Capability:</b> does the model clear the task's quality bar on <i>your</i> eval? Measure it; don't read it off a leaderboard.</li><li><b>Latency:</b> time to first token plus output speed. In chains and agent loops each call waits for the previous one, so small per-call delays add up along the critical path.</li><li><b>Cost:</b> price × tokens × volume. Compare models on <b>cost per completed task</b>, not price per token: a cheaper model that needs retries can cost more.</li><li><b>Context and output limits:</b> hard limits for long-document and long-generation work.</li><li><b>Platform and lifecycle:</b> which models a deployment surface offers, and when they retire there.</li></ol>` },
      { h: "Two documented ways to start", html: `<p>Anthropic's 'Choosing a model' guide gives two starting strategies. Both end with your own eval deciding.</p><table><thead><tr><th>Efficiency-first</th><th>Capability-first</th></tr></thead><tbody><tr><td>Start on Haiku 5.5, test thoroughly, upgrade only where you measure a gap. Good for prototypes, tight latency, cost-sensitive and high-volume work.</td><td>Start on Opus 5.5, get it working, then lower effort or move parts to smaller models. If Opus 5.5 at xhigh or max effort still falls short, try Fable 5.2. Good for complex reasoning and high-autonomy agents.</td></tr></tbody></table><p>Claude Academy's 'Choosing the right model' lesson makes the same point practically: build 20–30 representative examples, run them from the cheapest tier upward, and stop at the cheapest model whose output you would actually ship.</p>` },
      { h: "Levers inside one model: effort and fast mode", html: `<ul><li><b>Effort</b> (low, medium, high, xhigh, max) trades intelligence for latency and cost within one model. The docs say tuning effort is often a better lever than switching models. Defaults differ: <b>medium</b> on Opus 5.5 and Haiku 5.5, <b>high</b> on the others.</li><li><b>Fast mode</b> (<code>speed: "fast"</code>) runs the same model up to 2.5× faster in output tokens per second, at premium pricing. Intelligence doesn't change. It is available on Fable 5.2 and Opus 5.5 (research preview on Opus 5).</li><li>Anthropic's cost guide: if quality is fine but cost is high, try lower effort first; if quality isn't good enough, restore effort or try the next tier up at its default effort.</li><li>When outputs can be checked (tests, a verifier), running at low effort and re-running only the failures at high effort cost about 40% less than running everything at high in Anthropic's tests, at the same pass rate.</li></ul>` },
      { h: "Combining models", html: `<ul><li><b>Routing:</b> send each kind of request to the cheapest model that handles it (for example Haiku classifies, Sonnet drafts, Opus only for the hardest documents).</li><li><b>Advisor:</b> a lower-cost executor runs the loop and consults a stronger model on hard decisions. It only helps if the executor actually consults it.</li><li><b>Orchestrator:</b> a strong model splits work and hands bulk pieces to lower-cost workers. In Anthropic's measurements this won mainly when the work was larger than one context window, or routine with a long cost tail.</li><li>Rule from the docs: <b>tune one model first</b> (sweep effort), and add a second model only if the pair beats the single model at every effort level you tried.</li></ul>` },
      { h: "Lifecycle discipline", html: `<ul><li>Every Claude model ID is a <b>pinned snapshot</b>; from the 4.6 generation on, even dateless IDs such as <code>claude-sonnet-5-5</code> are pinned.</li><li>Lifecycle states: <b>Active → Legacy → Deprecated → Retired</b>. Requests to a retired model fail (404 <code>not_found_error</code> on the Claude API).</li><li>Anthropic gives at least <b>60 days' notice</b> before retiring a publicly released model.</li><li>Amazon Bedrock and Google-managed Claude on Google Cloud set <b>their own</b> retirement dates, so the same model can retire on different dates on different surfaces.</li></ul>` },
      { h: "What the official prep course adds", html: `<ul>
<li>The course starts on <b>Sonnet</b>: move up to Opus only when an eval shows Sonnet misses the quality bar, and down to Haiku only when an eval confirms the loss is acceptable. Anthropic's current model guide offers two starting strategies (efficiency-first or capability-first). Both say <b>your own eval decides</b>, and exam answers follow that.</li>
<li><b>A model swap is a release.</b> Gate it with a representative test set, a grading function and a pass threshold <b>set before you run the eval</b>.</li>
<li>Score per segment, not only the average. In the course's worked case a downgrade failed the pre-set floor on two document types, so the team routed those types to the stronger model and moved the rest. That partial migration still cut cost.</li>
<li>Not choosing a tier is choosing the most expensive one. The course's 'Opus everywhere' case cut cost by routing each step to the cheapest tier that passed its eval, and by removing extended thinking from a classifier that didn't need it.</li>
</ul>` }
    ],
    example: { title: "Worked example", html: `<p>A batch of 50k document summaries a night: quality floor 'legal-grade', no latency requirement, budget-sensitive. Evals show Sonnet meets the floor and Haiku doesn't. Choose Sonnet via the <b>Batch API</b>, which is about 50% off. Opus exceeds the floor at higher cost, and Haiku fails quality.</p>` },
    inExam: `Write each tier's pass or fail against every constraint. The answer is the cheapest row with all passes. Watch for 'streaming fixes latency' and 'best accuracy wins' distractors.`,
    traps: [
      { t: "Best model by default", d: "Choosing the most capable tier when a cheaper one clears every floor.", fix: "Choose the cheapest tier that clears every binding constraint." },
      { t: "Streaming as a latency fix", d: "It doesn't shorten the time to a complete short answer such as a label or a JSON object.", fix: "Judge latency on total completion time for short outputs; streaming only improves time to first token." },
      { t: "Cascades for problems that don't exist", d: "Adding an escalation tier when the base tier already meets the floor adds latency and complexity.", fix: "Use only the base tier when it already meets the floor; add escalation only for a measured gap." },
      { t: "Downsizing without re-running evals", d: "A cheaper tier is only a saving if it still clears the quality bar on your data. Measure before switching.", fix: "Re-run your eval on the cheaper tier before switching." },
      { t: "Comparing price per token", d: "Compare cost per completed task. Retries and failed attempts on a cheaper model can cost more than one pass on a stronger one.", fix: "Compare cost per completed task, including retries and escalations." },
      { t: "Same retirement date everywhere", d: "Partner-operated surfaces (Bedrock, Google-managed) set their own lifecycle dates. Check the surface you deploy on.", fix: "Check the retirement date on the surface you actually deploy on." },
      { t: "Setting the threshold after the results", d: "Write the acceptance threshold and rollback criterion before the eval runs. Otherwise you're fitting the standard to the outcome.", fix: "Write the acceptance threshold and rollback criterion before running the eval." },
      { t: "Judging a swap on the overall average", d: "An average can hide a segment that regresses badly. Check each slice that matters against its own floor.", fix: "Score each segment that matters against its own floor, not just the average." }
    ],
    rules: [
      ["Eval table: several tiers meet every stated constraint (latency, quality floor, budget)", "Choose the cheapest tier that passes every constraint", "Once a floor is met, extra quality is non-binding and doesn't justify extra cost or latency."],
      ["A latency budget on a short output (a label or a JSON verdict) and an option says 'just stream it'", "Judge total completion time, not time to first token", "Streaming only improves time to first token. A verdict is usable only when it is complete."],
      ["Traffic mixes easy and hard requests", "Route by difficulty (small tier for easy, larger for hard), or use a strong model at lower effort. Measure first", "Each request goes to the cheapest model that handles it."],
      ["Quality is fine but cost is too high", "Lower the effort on the current model before changing tier", "Anthropic's docs say tuning effort is often a better lever than switching models."],
      ["Quality isn't good enough", "Restore effort, or try the next tier up at its default effort", "Anthropic's cost guide gives this order; don't jump straight to the top tier."],
      ["Output speed is the binding constraint and the budget allows a premium", "Fast mode (speed: \"fast\") on a supported model (Fable 5.2, Opus 5.5)", "Up to 2.5× output tokens per second with the same intelligence, at premium pricing. Not available with the Batch API."],
      ["Outputs can be machine-checked (tests, a verifier)", "Run at low effort and re-run only the failures at high effort", "In Anthropic's tests this cost about 40% less than running everything at high, at the same pass rate."],
      ["Someone proposes adding a second model (router, advisor or orchestrator)", "Tune one model first (sweep effort). Add the second only if the pair beats the single model at every effort level you tried", "That is the rule in Anthropic's docs for combining models."],
      ["A team plans to move a step to a cheaper tier because the price per token is lower", "Compare cost per completed task on a representative eval, including retries and escalations", "Retries and escalations caused by missed quality can erase a per-token saving."],
      ["A model swap is about to be evaluated", "Write the test set, grading function and pass threshold before the run, and score each segment against its own floor", "Setting the bar after the results fits the standard to the outcome, and an average can hide a segment that regresses."],
      ["A downgrade passes overall but fails the floor on two document types", "Partial migration: route the failing types to the stronger model and move the rest", "The prep course's worked case still cut cost this way without breaking the floor."],
      ["A ZDR obligation applies and the Fable or Mythos tier is proposed", "Rule it out unless Anthropic authorizes it; these require 30-day retention", "Data retention is a constraint that has nothing to do with speed or quality."],
      ["A cost comparison uses an older model's token counts", "Measure token counts on the new model", "Claude Opus 4.7 and later use a newer tokenizer that produces about 30% more tokens for the same text."],
      ["Deploying on Bedrock or Google-managed Claude", "Check that surface's own model availability and retirement dates", "Partner-operated surfaces set their own lifecycle dates, so the same model can retire on different dates."]
    ],
    terms: [
      ["Binding constraint", "A requirement whose violation disqualifies an option (a latency ceiling, quality floor or budget cap)."],
      ["Model tier", "A Claude family position (Haiku, Sonnet, Opus, Fable) trading speed and cost against capability."],
      ["Time to first token (TTFT)", "Latency until the first output token arrives. Different from total completion latency."],
      ["Cost per completed task", "Total spend divided by tasks that actually succeed. The right unit for comparing models."],
      ["Pinned snapshot", "A model ID whose behavior doesn't change. All Claude model IDs are pinned, including dateless IDs from the 4.6 generation on."],
      ["Fast mode", "A request option that runs the same model with a faster inference configuration, up to 2.5× output speed at premium pricing."],
      ["Advisor strategy", "A lower-cost executor model that consults a stronger model only on hard decisions."]
    ],
    check: {
      q: "A fraud-scoring step must return a JSON verdict in under 800 ms p95 and reach a 95% F1 floor. Evals: Haiku 93% F1 / 300 ms; Sonnet 96.5% / 700 ms; Opus 97.8% / 1.9 s. Which tier?",
      options: ["Haiku, because it is cheapest and fastest", "Sonnet, because it is the cheapest tier meeting both constraints", "Opus, because fraud is high-stakes", "Opus with streaming"],
      answer: 1,
      why: "Haiku fails the F1 floor and Opus fails latency, with or without streaming, since the verdict is only usable once complete. Sonnet is the cheapest tier passing both."
    },
    more: [
      {
        q: "A team moved a support-triage step from Opus 5.5 to Haiku 5.5 to save money. Per-token cost fell 40×, but monthly spend barely changed and escalations doubled. What should the architect have measured before switching?",
        options: [
          "Time to first token on both models",
          "Cost per completed task on a representative eval, including retries and escalations",
          "The models' public benchmark scores",
          "Whether Haiku 5.5 supports streaming"
        ],
        answer: 1,
        why: "Anthropic's cost guidance says to compare models on cost per completed task, not per token. Retries and escalations caused by missed quality erase a per-token saving."
      }
    ],
    exercise: {
      title: "Tier decision table",
      minutes: 15,
      steps: [
        ["Pick a workload and write its binding constraints.", "Separate binding from nice-to-have.", "A list of 2–4 hard constraints."],
        ["Fill a table: tier × constraint, pass or fail (use your evals or published guidance).", "The exam expects reasons for each rejection.", "One reason per rejected tier."],
        ["Choose the cheapest all-pass tier, and note whether effort tuning or routing could do better.", "Effort and routing are alternatives to switching tier.", "A tier choice plus one alternative lever."]
      ]
    },
    sources: [
      ["Models overview", "https://platform.claude.com/docs/en/models/overview"],
      ["Choosing for cost and intelligence", "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence"],
      ["Choosing a model", "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"],
      ["Pricing", "https://platform.claude.com/docs/en/about-claude/pricing"],
      ["Effort", "https://platform.claude.com/docs/en/build-with-claude/effort"],
      ["Fast mode", "https://platform.claude.com/docs/en/build-with-claude/fast-mode"],
      ["Model deprecations", "https://platform.claude.com/docs/en/about-claude/model-deprecations"],
      ["Claude Academy: Choosing the right model (Claude Platform 101)", "https://academy.claude.com/courses/claude-platform-101/choosing-the-right-model"],
      ["API and data retention (Covered Models)", "https://platform.claude.com/docs/en/manage-claude/api-and-data-retention"],
      ["Official prep course: Claude Platform & Solution Design", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/claude-platform-solution-design"]
    ]
  },
  {
    id: "2.2",
    domain: 2,
    title: "System Prompt Diagnosis and Revision",
    objective: "Diagnosing the underspecification in a system prompt that produces degraded or inconsistent output, and selecting the revision that constrains scope, format, and behavior without over-constraining legitimate variation.",
    intro: `When outputs are inconsistent, the cause is usually a prompt that leaves <b>scope</b>, <b>format</b> or <b>behavior</b> unspecified, so the model fills the gap differently each time. The right revision specifies what matters and <b>explains why</b>, while leaving room for variation the use case legitimately needs.`,
    know: [
      { h: "Symptom → missing specification", html: `<table><thead><tr><th>Symptom</th><th>Missing</th></tr></thead><tbody>
        <tr><td>Answers drift into topics the product doesn't cover</td><td>Scope (what is in and out, and what to do when out of scope)</td></tr>
        <tr><td>Format varies (bullets one day, essays the next)</td><td>Output structure (sections, schema, length guidance)</td></tr>
        <tr><td>Tone or stance varies; unwanted advice</td><td>Role and behavioral boundaries, with the reason</td></tr>
        <tr><td>Guesses on ambiguous input</td><td>Edge-case policy (ask, say 'not found', escalate)</td></tr></tbody></table>` },
      { h: "Good revisions", html: `<ul><li>State the audience and goal, then the constraints, <b>with reasons</b> ('don't give legal advice; attorneys own that'). Current models generalize from reasons better than from capitalized MUSTs.</li><li>Specify structure (headings or a schema). Use structured outputs when a machine consumes the result.</li><li>Give the policy for edge cases and out-of-scope requests.</li><li>Let content length scale with input complexity unless a fixed length is truly needed.</li></ul>` },
      { h: "Over-constraint", html: `<p>Fixed word counts, rigid templates that don't fit every input, or long lists of prohibitions make outputs worse for legitimate inputs. The exam calls this 'over-constraining legitimate variation'.</p>` },
      { h: "The system prompt is a contract", html: `<p>Put what applies to <b>every</b> request in the system prompt: role, audience, standing policy, and the output contract. Put each request's data in the user turn. A role in the system prompt focuses Claude's behavior and tone, and a stable system prompt is also the part you can cache. Restating policy in each user turn, worded differently each time, is less consistent and pays full price on every call.</p>` },
      { h: "Anthropic's prompting rules that matter most here", html: `<ul><li><b>Be clear and direct.</b> A good test: would a colleague with little context understand the prompt? If not, Claude will fill the gaps differently each time.</li><li><b>Give the reason.</b> Explaining why a rule exists ('this is read aloud by a text-to-speech engine, so never use ellipses') helps Claude generalize correctly.</li><li><b>Separate content with XML tags</b> (instructions, context, examples, user input), especially when untrusted text is mixed in.</li><li><b>Put long documents at the top</b>, above the instructions and the question.</li><li><b>Soften shouting.</b> Recent models follow the system prompt closely; aggressive 'CRITICAL/MUST' wording that older models needed can now cause over-triggering.</li></ul>` },
      { h: "Give the model an escape hatch", html: `<p>If the output format forces an answer, the model will invent one. Say what to do when it can't answer honestly: return <code>null</code> for a missing field, or 'I don't have enough information' when the sources don't cover the question. Anthropic's hallucination guidance pairs this permission with grounding: quote the source first, cite claims, and answer only from the provided material.</p>` },
      { h: "Templates are code; the prompt is one guardrail layer", html: `<ul><li>Keep prompts as versioned templates with named slots, reviewed and covered by evals, so a change can be diffed, tested and rolled back.</li><li>Instructions shape behavior but can't <b>guarantee</b> it. Back them with input checks (size, format, sensitive data, untrusted content kept in tags) and output checks (schema and business-rule validation) before anything downstream uses the result.</li><li>Every block needs a fallback (a human queue or a structured error), or a safety control becomes an outage.</li></ul>` }
    ],
    example: { title: "Worked example", html: `<p>Prompt: 'You are a helpful HR bot.' Problems: answers about payroll for other employees, and inconsistent formats. Revision: 'You answer employees' questions about published HR policy. Use only the policy documents provided; if the answer isn't there, say so and link the HR portal. Never discuss individual employees' data, because it's confidential and handled by HR staff. Answer in 2–5 sentences, then cite the policy section.'</p>` },
    inExam: `Choose the revision that fixes the <b>specific</b> missing dimension and keeps the variation the stem says is legitimate. Reject sampling tweaks, a second rewriting call, and all-caps rules.`,
    traps: [
      { t: "Over-constraining", d: "'Exactly 5 bullets of 20 words' breaks legitimate variation.", fix: "Guide length and structure by input complexity; keep fixed counts only where truly required." },
      { t: "Sampling as a fix", d: "Temperature changes don't add missing specification. On current models, sending temperature, top_p or top_k returns a 400 error (Fable 5.2 and Opus 5.5 reject them outright; Sonnet 5.5 and Haiku 5.5 reject non-default values).", fix: "Add the missing specification (scope, format, edge-case policy) to the prompt." },
      { t: "Post-processing patch", d: "A second LLM to clean up outputs doubles cost instead of fixing the prompt.", fix: "Fix the prompt itself instead of paying for a second clean-up call." },
      { t: "Policy restated in every user turn", d: "Standing rules belong in the system prompt, where they are consistent and cacheable.", fix: "Put standing rules once in the system prompt, where they are consistent and cacheable." },
      { t: "Mandatory fields with no escape hatch", d: "Forcing a value for every field makes the model invent data. Allow null or 'not found' and say when to use it.", fix: "Allow null or 'not found' and say exactly when to use it." },
      { t: "Prompt as the only guardrail", d: "Instructions are probabilistic. Sensitive workflows also need programmatic input and output validation.", fix: "Back the prompt with programmatic input and output validation, each with a fallback." }
    ],
    rules: [
      ["Outputs vary in format (bullets one day, essays the next)", "Specify the structure (sections or a schema); use structured outputs when a machine reads the result", "The format was unspecified, so the model filled the gap differently each time."],
      ["The assistant answers off-scope questions sometimes and refuses them other times (e.g. competitor products)", "State the scope and a consistent out-of-scope behavior, with the business reason", "The inconsistency comes from an unspecified out-of-scope policy. Reasons help the model generalize."],
      ["Tone or stance varies, or the assistant gives advice it shouldn't (legal, medical)", "Define the role and behavioral boundaries, and give the reason ('attorneys own legal advice')", "Current models generalize from reasons better than from capitalized MUSTs."],
      ["The model guesses on ambiguous input", "Give an edge-case policy: ask, say 'not found', or escalate", "Without a policy for the edge case, the model invents one."],
      ["Answer length must vary with the input", "Guide length by input complexity, not a fixed count", "Fixed word or bullet counts over-constrain legitimate variation."],
      ["The model invents values for fields the document doesn't contain (e.g. a fake PO number)", "Make the field nullable, say when to return null or 'not found', and ground answers in quoted source text", "The output contract forced an answer, so the model made one up. An escape hatch removes the pressure."],
      ["Untrusted text (user input, documents) is mixed in with instructions", "Wrap each content type in its own XML tag", "Tags keep instructions, context, examples and untrusted input clearly apart."],
      ["An older prompt full of CRITICAL / MUST now over-triggers on a current model", "Soften the language and explain the reason instead", "Recent models follow the system prompt closely; shouting that older models needed now causes over-triggering."],
      ["The same standing policy is restated, worded differently, in every user turn", "Put it once in the system prompt; send only per-request data in the user turn", "The system prompt is the contract: more consistent, and the stable part you can cache."],
      ["A fix proposes changing temperature or adding a second LLM to clean up outputs", "Reject it; fix the missing specification in the prompt", "Sampling parameters return a 400 error on current models, and a clean-up call doubles cost without fixing the cause."],
      ["Long documents are placed after the instructions and question", "Put long documents at the top, above the instructions and the question", "That is Anthropic's prompting guidance for long-context prompts."],
      ["The workflow is sensitive and the prompt is its only safeguard", "Add programmatic input checks and output validation (schema and business rules), each with a fallback", "Instructions are probabilistic; checks without a fallback turn a safety control into an outage."]
    ],
    terms: [
      ["Underspecification", "A prompt that leaves scope, format or behavior to the model's discretion, causing inconsistent outputs."],
      ["Over-constraint", "Specification so rigid it degrades outputs for legitimate inputs."],
      ["Structured outputs", "API features (JSON schema output format, strict tool inputs) that guarantee schema-valid results."],
      ["Escape hatch", "An explicit instruction for what to do when the task can't be done honestly, such as returning null or saying the answer isn't in the sources."],
      ["Output contract", "The format and rules every response must follow, stated in the system prompt and checked in code."]
    ],
    check: {
      q: "A product-support assistant sometimes answers competitor-product questions and sometimes refuses them; managers want consistent, helpful behavior. Best revision?",
      options: [
        "Add 'NEVER mention competitors' in capitals.",
        "Define scope (our products), plus a consistent policy for competitor questions: acknowledge, explain that you only support our products, and point to relevant features, with the business reason.",
        "Lower the temperature to make outputs deterministic.",
        "Route all outputs through a second model that deletes competitor mentions."
      ],
      answer: 1,
      why: "The inconsistency comes from an unspecified out-of-scope policy. B specifies it, with a reason, and keeps the answers helpful."
    },
    more: [
      {
        q: "An extraction prompt requires all 12 schema fields. When an invoice lacks a PO number, Claude fills in a plausible-looking one. Which revision fixes this at the source?",
        options: [
          "Add 'NEVER INVENT DATA' in bold capitals",
          "Make the PO field nullable and tell Claude to return null when the document doesn't contain it, quoting the source text for fields it does fill",
          "Switch to a larger model",
          "Lower the temperature to 0"
        ],
        answer: 1,
        why: "The contract forced an answer, so the model invented one. An escape hatch (nullable field, explicit rule) plus grounding removes the pressure. Shouting doesn't change the contract, a bigger model faces the same contract, and current models reject non-default temperature."
      }
    ],
    exercise: {
      title: "Prompt diagnosis drill",
      minutes: 20,
      steps: [
        ["Take a production prompt and collect 10 varied outputs.", "Diagnosis starts from observed symptoms.", "At least two inconsistency types noted."],
        ["Map each symptom to scope, format, behavior or edge-case policy.", "This mirrors the exam's diagnosis step.", "Each symptom linked to one missing dimension."],
        ["Revise with reasons, then re-run the same inputs.", "Verify that you fixed the problem without over-constraining.", "Consistent structure, with length still varying sensibly."]
      ]
    },
    sources: [
      ["Build with Claude overview", "https://platform.claude.com/docs/en/build-with-claude/overview"],
      ["Structured outputs", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"],
      ["Prompting best practices", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"],
      ["Reduce hallucinations", "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"],
      ["Increase output consistency", "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/increase-consistency"],
      ["Effective context engineering for AI agents", "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"],
      ["Prompt engineering overview", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"],
      ["Migrating to Claude Opus 5.5 (sampling parameters, prefill)", "https://platform.claude.com/docs/en/models/opus-5-5/migration-guide"]
    ]
  },
  {
    id: "2.3",
    domain: 2,
    title: "Prompting Technique Selection",
    objective: "Applying the prompting technique (zero-shot, few-shot, prompted reasoning versus native thinking, structured output) that addresses an observed failure pattern for a task of stated complexity without unnecessary token cost.",
    intro: `Each technique fixes a particular failure. The exam describes the failure and the task complexity; you pick the <b>cheapest technique that fixes that failure</b>.`,
    know: [
      { h: "Technique ↔ failure", html: `<table><thead><tr><th>Technique</th><th>Fixes</th><th>Cost note</th></tr></thead><tbody>
        <tr><td>Zero-shot (clear instructions)</td><td>Simple, well-specified tasks</td><td>Cheapest; start here</td></tr>
        <tr><td>Few-shot examples</td><td>Inconsistent format or style; subtle labeling conventions</td><td>Adds input tokens (cacheable); use diverse examples so the model doesn't overfit</td></tr>
        <tr><td>Native (adaptive) thinking + effort</td><td>Multi-step reasoning errors, math, planning</td><td>Thinking tokens are billed; tune effort per route</td></tr>
        <tr><td>Prompted reasoning ('think step by step' in text)</td><td>A legacy approach on models without native thinking</td><td>On current models, prefer native thinking with effort</td></tr>
        <tr><td>Structured output (schema / strict tools)</td><td>Malformed or missing fields; parser failures</td><td>Guarantees the schema; doesn't by itself fix the reasoning</td></tr></tbody></table>` },
      { h: "Current-model notes (model migration guides, checked Dec 5, 2026)", html: `<ul><li>Current models use <b>adaptive thinking</b>: the model decides whether and how much to think, steered by <b>effort</b> (low → max). Manual budgets (<code>thinking: {type: "enabled", budget_tokens}</code>) are rejected. On Opus 5.5 and Fable 5.2 thinking is always on and can't be disabled. Sonnet 5.5 can skip up-front thinking with <code>thinking: {type: "between_tools"}</code>. Haiku 5.5 accepts <code>"disabled"</code> at high effort or below.</li><li>Assistant-message <b>prefill</b> returns a 400 error on current models, and so do sampling parameters (<code>temperature</code>, <code>top_p</code>, <code>top_k</code>). Use structured outputs or instructions instead.</li><li><b>Forced tool use</b> (<code>tool_choice</code> <code>any</code> or a named tool) is rejected on Opus 5.5, Sonnet 5.5 and Fable 5.2. Use <code>tool_choice: auto</code> with a <code>strict: true</code> tool, or JSON outputs via <code>output_config.format</code>.</li><li><b>Structured outputs</b> come in two forms: JSON outputs (<code>output_config.format</code>) and strict tool use (<code>strict: true</code>). Both use constrained decoding, so the response always matches the schema.</li><li><b>Don't ask for visible reasoning.</b> On current models, a prompt that asks for the model's reasoning in the output, such as a <code>&lt;thinking&gt;</code> section or a "reasoning" field in JSON, can trigger a <code>stop_reason: "refusal"</code> with category <code>reasoning_extraction</code>. Use adaptive thinking for reasoning.</li></ul>` },
      { h: "The escalation ladder", html: `<p>Climb only as far as the failure requires, because each step adds recurring tokens:</p><ol><li><b>Clearer instructions and structure</b> (free). If rules are being ignored, fix the wording, ordering and tags first: any technique added on top of an ambiguous prompt inherits the ambiguity.</li><li><b>Few-shot examples.</b> Anthropic recommends 3–5 examples that are <b>relevant</b>, <b>diverse</b> (include edge cases and near-misses) and <b>wrapped in &lt;example&gt; tags</b>. Examples teach format and category boundaries that prose can't pin down.</li><li><b>Reasoning</b> (native adaptive thinking, tuned with effort; prompted step-by-step only where thinking is off on a model that allows it). Use it for genuine multi-step reasoning: calculations, multi-criteria decisions, contract analysis.</li></ol>` },
      { h: "Failure → cheapest fix", html: `<table><thead><tr><th>Symptom</th><th>Cheapest effective fix</th><th>Why not the others</th></tr></thead><tbody>
        <tr><td>Stated rules ignored</td><td>Clearer instruction and structure</td><td>Techniques on ambiguity keep the ambiguity</td></tr>
        <tr><td>Format drifts</td><td>Structured outputs (machine consumer) or an exact-format example</td><td>Reasoning adds tokens the task doesn't need</td></tr>
        <tr><td>Inconsistent labels at category boundaries</td><td>Few-shot with boundary (near-miss) examples</td><td>Reasoning shows a path but not where the boundary is</td></tr>
        <tr><td>Wrong answers on multi-step reasoning</td><td>Thinking/effort (prompted CoT only on older models that allow it)</td><td>Examples show answers, not the steps</td></tr>
        <tr><td>Any of the above</td><td>Never 'upgrade the model' first</td><td>It fixes none of them, at the highest recurring cost</td></tr></tbody></table>` },
      { h: "When you need the reasoning visible", html: `<p>The prompting best-practices page lists manual chain-of-thought as a <b>fallback for when thinking is off</b>: ask Claude to think through the problem first and put the final answer in <code>&lt;answer&gt;</code> tags. But every current model (Fable 5.x, Mythos 5.x, Opus 5.5 and 5, Sonnet 5.5, Haiku 5.5) may refuse a prompt that asks it to write out its reasoning, with category <code>reasoning_extraction</code>. On those models, ask instead for a <b>short explanation</b>, the <b>evidence</b> behind a result, or a <b>summary of actions</b>, and read summarized thinking (<code>thinking: {type: "adaptive", display: "summarized"}</code>) when you need to audit it. The docs also note that a general instruction like "think thoroughly" often beats a hand-written step list.</p>` }
    ],
    example: { title: "Worked example", html: `<p>Invoice extraction returns valid content but sometimes misses fields and sometimes emits malformed JSON. The failure is format, not reasoning, so use <b>structured outputs</b> with a schema. Adding thinking would cost tokens and fix nothing.</p>` },
    inExam: `Diagnose first. Is it a <i>format</i> failure (structured output or few-shot), a <i>reasoning</i> failure (thinking or effort), or a <i>specification</i> failure (a better instruction)? Don't pay for reasoning on extraction.`,
    traps: [
      { t: "Thinking for format problems", d: "More reasoning doesn't guarantee valid JSON.", fix: "For format problems, use structured outputs; keep thinking for reasoning failures." },
      { t: "Prefill on current models", d: "It's rejected. Use structured outputs.", fix: "Use structured outputs or instructions instead of prefill." },
      { t: "A 'reasoning' field in the output schema", d: "Asking for chain-of-thought in visible text or JSON fields can trigger a reasoning_extraction refusal on current models. Let adaptive thinking do the reasoning and keep the output schema for the answer.", fix: "Keep the output schema for the answer and let adaptive thinking do the reasoning; ask for a short explanation or evidence if needed." },
      { t: "Homogeneous few-shot", d: "All-similar examples make the model copy surface features.", fix: "Use diverse examples, including edge cases and near-misses." },
      { t: "Few-shot for a reasoning failure", d: "Examples of finished answers don't teach the steps. Use thinking or effort.", fix: "For a reasoning failure, use adaptive thinking tuned with effort." },
      { t: "Prompting old tricks on new models", d: "Prefill, budget_tokens and sampling parameters return 400 errors on current models.", fix: "Use current API features: adaptive thinking with effort, structured outputs, default sampling." }
    ],
    rules: [
      ["Malformed JSON or missing fields break the parser", "Structured outputs (JSON outputs via output_config.format, or a strict: true tool)", "Constrained decoding guarantees the schema. Thinking would add tokens and fix nothing."],
      ["Style or format drifts on a judgment task", "Few-shot: 3–5 relevant, diverse examples in <example> tags", "Examples teach format and style that prose can't pin down."],
      ["Classification wobbles on near-identical cases at a category boundary", "Few-shot with near-miss boundary examples", "Reasoning shows a path, but not where the boundary lies."],
      ["Wrong answers on multi-step reasoning (calculations, multi-criteria decisions)", "Adaptive thinking at an appropriate effort", "Examples show finished answers, not the steps."],
      ["Simple task that already works", "Stay zero-shot; don't add tokens", "Every technique adds recurring cost; climb only as far as the failure requires."],
      ["Stated rules are being ignored", "Clearer instructions and structure first (wording, ordering, tags)", "Any technique added on top of an ambiguous prompt inherits the ambiguity."],
      ["Staff must be able to check the model's reasoning in the response", "Adaptive thinking for the reasoning, plus a short explanation or evidence in the answer; read summarized thinking for audits", "On current models, asking for the reasoning itself in the output (a <thinking> tag or a 'reasoning' JSON field) can trigger a reasoning_extraction refusal."],
      ["The code uses assistant prefill, budget_tokens, or temperature/top_p/top_k on a current model", "Remove them: use structured outputs or instructions, and adaptive thinking with effort", "All of these return a 400 error on current models."],
      ["The code forces a tool with tool_choice any or a named tool on Opus 5.5, Sonnet 5.5 or Fable 5.2", "tool_choice: auto with a strict: true tool, or JSON outputs via output_config.format", "Forced tool use is rejected on those models."],
      ["The labels are right but written with varying casing and extra commentary, breaking routing", "Structured output constraining the label to an enum", "The reasoning is fine; only the format varies, so the cheapest fix is a format fix."],
      ["Any of these failures, and an option says 'upgrade the model'", "Reject it as a first move; diagnose the failure type", "A bigger model fixes none of them specifically, at the highest recurring cost."]
    ],
    terms: [
      ["Few-shot prompting", "Including worked input→output examples to steer format and judgment."],
      ["Adaptive thinking", "Native model reasoning whose depth Claude decides, controlled through the effort level."],
      ["Effort", "A request setting (low, medium, high, xhigh, max) that trades thoroughness against token spend and latency."],
      ["Escalation ladder", "Instructions → examples → reasoning, climbed only as far as the observed failure requires."],
      ["Near-miss example", "An example that looks like one class but belongs to another, used to teach a boundary."]
    ],
    check: {
      q: "A ticket classifier assigns correct categories but writes the label with varying casing and extra commentary, breaking routing. Cheapest fix?",
      options: ["Enable max-effort thinking", "Structured output constraining the label to an enum", "Add 20 few-shot examples", "Switch to a larger tier"],
      answer: 1,
      why: "The reasoning is right; only the format varies. An enum-constrained structured output fixes it at minimal cost."
    },
    more: [
      {
        q: "A bank's assistant computes multi-month fee refunds (fee × months, minus any earlier partial refund). Totals are often wrong, though the layout is fine. Staff must be able to check the arithmetic. Best fix?",
        options: [
          "Add five examples of correct final totals",
          "Keep adaptive thinking on at a suitable effort and ask for a short breakdown of the inputs (fee, months, earlier refund) next to the total",
          "Use structured outputs with a numeric total field",
          "Move to Fable 5.2"
        ],
        answer: 1,
        why: "It's a multi-step reasoning failure, so adaptive thinking (tuned with effort) is the fix, and a short breakdown of the inputs lets staff check the arithmetic. On current models, asking for the full reasoning in a tag can trigger a reasoning_extraction refusal, so ask for an explanation or evidence instead. Examples of totals don't teach the steps, a schema only fixes format, and a bigger model is the costliest non-diagnostic move."
      }
    ],
    exercise: {
      title: "Technique ladder",
      minutes: 20,
      steps: [
        ["Pick a task and its observed failure.", "The technique follows from the failure.", "The failure labelled as format, reasoning or specification."],
        ["Apply the cheapest matching technique and measure on 20 cases.", "Climb the ladder only when needed.", "A before/after pass rate."],
        ["Record the token delta.", "The objective says 'without unnecessary token cost'.", "Tokens per call before and after."]
      ]
    },
    sources: [
      ["Steering thinking", "https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost"],
      ["Effort", "https://platform.claude.com/docs/en/build-with-claude/effort"],
      ["Structured outputs", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"],
      ["Building with thinking", "https://platform.claude.com/docs/en/build-with-claude/thinking"],
      ["Prompting best practices", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"],
      ["Strict tool use", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use"],
      ["Refusals and fallback", "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"],
      ["Migrating to Claude Opus 5.5", "https://platform.claude.com/docs/en/models/opus-5-5/migration-guide"]
    ]
  },
  {
    id: "2.4",
    domain: 2,
    title: "Context Composition and Token Economics",
    objective: "Analyzing context composition and caching behavior against a token budget and a defined call volume to determine where token consumption can be reduced without loss of task-relevant information.",
    intro: `Think of the context as a budget. You'll be given what is in it (system prompt, tool definitions, retrieved chunks, history) and how often it is sent. Find the tokens that are <b>repeated</b> (cache them), <b>irrelevant</b> (remove them) or <b>loaded too early</b> (defer them), without dropping anything the task needs.`,
    know: [
      { h: "Doing the arithmetic", html: `<p><b>Monthly input cost ≈ Σ(tokens per component × calls) × price</b>, with cached reads billed at a fraction of base input. A 20k-token system prompt × 1M calls is 20B tokens. Cached reads at 0.1× base turn that into the cost of roughly 2B uncached tokens (or 1B at the 0.05× read rate of Opus 5.5 and Sonnet 5.5), plus the cache writes.</p><ul class="small"><li>Thinking tokens are billed as output. Thinking blocks from earlier turns that stay in context are billed as input.</li><li>Any request with tools also carries a tool-use system prompt (about 286 tokens on the current models) on top of your tool definitions.</li><li>Haiku 5.5 charges more per token once a prompt is over 100k tokens, cache reads included, so trimming a prompt below that line can cut its price five-fold.</li><li>Measure before you cut: the token counting endpoint returns exact counts, including the effect of context editing.</li></ul>` },
      { h: "Where tokens hide", html: `<ul><li><b>Tool definitions:</b> dozens of schemas on every call. Use tool search / deferred loading.</li><li><b>Retrieval:</b> top-k too high, or overlapping chunks. Tune k, rerank, deduplicate.</li><li><b>History:</b> stale tool outputs in long loops. Use context editing or compaction.</li><li><b>Boilerplate:</b> repeated policy text. Move it to a cached prefix or a Skill loaded on demand.</li></ul>` },
      { h: "What not to cut", html: `<p>Instructions, examples and data the task actually uses. 'Shorten the system prompt by 50%' without checking evals risks the quality floor. The objective says <b>without loss of task-relevant information</b>.</p>` },
      { h: "What fills the window", html: `<p>Everything Claude sees on a turn counts: the system prompt, the whole message history (including tool results, images and documents), tool definitions, and the output it generates, including thinking. The whole history is resent every turn, so a 50k-token conversation over 20 turns bills about 1M input tokens. At volume this 'replay bill' can outweigh the model choice.</p>` },
      { h: "Context rot: bigger isn't better", html: `<p>Anthropic's context-window docs: as token count grows, accuracy and recall degrade, a phenomenon called <b>context rot</b>, so what you put in context matters as much as how much fits. All current models have a 1M-token window, but loading a whole library into it lowers quality, raises cost on every call and adds latency. Aim for the smallest set of high-signal tokens that gets the job done.</p>` },
      { h: "Measure before you cut", html: `<ul><li>The <code>usage</code> block on every response reports input, output, cache-write and cache-read tokens.</li><li>The token counting endpoint estimates a request before you send it (an estimate, with its own rate limits).</li><li>Overflow: on Claude 4.5 and later models, a request whose input plus <code>max_tokens</code> exceeds the window is accepted, and generation stops with <code>stop_reason: "model_context_window_exceeded"</code> if it hits the limit. Alert on it.</li></ul>` },
      { h: "The toolkit, and what caching does not do", html: `<ul><li><b>Curate:</b> send the fields a question needs, not the whole record.</li><li><b>Retrieve:</b> when the corpus is bigger than a sensible context, fetch only the relevant passages (Domain 3).</li><li><b>Compact</b> long conversations and <b>edit</b> stale tool results (lesson 2.6).</li><li><b>Defer</b> tool definitions with tool search; keep output contracts tight.</li><li><b>Caching doesn't free window space.</b> The docs are explicit: cached prefixes still occupy the context window. Caching changes the price of those tokens, not whether they count.</li><li><b>Truncation isn't optimization.</b> Cutting to a fixed length by position silently drops whatever was at the end; curation selects by relevance.</li></ul>` },
      { h: "Context strategies (official prep course)", html: `<p>Keep four things apart: the <b>context window</b> (all the model can see on this call), <b>retrieval</b> (fetched into the window at query time), <b>application state</b> (owned by your system and reached through tools) and <b>memory or summaries</b> (which your application stores and passes back).</p>
<ul>
<li><b>Monolithic:</b> everything in one prompt. Fits bounded tasks and stable, cacheable prefixes; breaks as context piles up turn after turn.</li>
<li><b>Progressive:</b> carry only what the next step needs. The default for most production work, but caching is harder and the exact input at step N is harder to reconstruct.</li>
<li><b>Retrieval:</b> for corpora too large or changing too fast to load; recall and chunking become systems you must evaluate.</li>
<li><b>Compaction:</b> summarize long runs; it's one-way and can drop exact IDs, numbers or earlier decisions.</li>
</ul>
<p>Real systems combine them. Ask what the model needs at the start, from recent steps, on demand, and what can be compressed. Budget for the largest realistic conversation plus margin; the window is a ceiling, not a target.</p>` }
    ],
    example: { title: "Worked example", html: `<p>Per call: 6k system prompt (identical), 15k tool schemas (40 tools, 3 used on average), 8k retrieved (top-20), 2k question. Plan: cache the system prompt, defer most tool schemas via tool search, and rerank to top-5. Relevant information stays and per-call billed input drops sharply.</p>` },
    inExam: `Find the largest component that repeats (cache it) or isn't used (defer or trim it). Answers that cut relevant content or switch models before fixing composition are usually distractors.`,
    traps: [
      { t: "Cutting relevant instructions", d: "Saving tokens by deleting what the task depends on breaks the quality floor.", fix: "Keep everything the task uses; cut only repeated, unused or early-loaded tokens." },
      { t: "Caching volatile content", d: "Content that changes on every request can't be cached.", fix: "Cache only content that is identical across requests; put volatile content after the breakpoint." },
      { t: "Ignoring call volume", d: "A small per-call saving multiplied by millions of calls can be the biggest lever.", fix: "Multiply per-call savings by call volume before ranking levers." },
      { t: "Caching to make room", d: "Cached tokens still count toward the context window. Use curation, compaction or context editing to make room.", fix: "Make room with curation, compaction or context editing." },
      { t: "Moving to a bigger window and loading more", d: "Context rot lowers accuracy as context grows, and every extra token is billed on every call.", fix: "Send the smallest set of high-signal tokens; retrieve or compact instead of loading more." },
      { t: "Fixed-length truncation", d: "Cutting by position loses the later sections without any signal. Select by relevance instead.", fix: "Select content by relevance (curation), not by position." }
    ],
    rules: [
      ["A large identical prefix (system prompt, policy, tools) is sent on every call", "Prompt caching", "Cached reads cost a fraction of base input (0.1× on most models, 0.05× on Opus 5.5 and Sonnet 5.5)."],
      ["Dozens of tool definitions are sent, but each task uses only a few", "Tool search with deferred loading", "Every capability stays available, but only the schemas a task needs are loaded."],
      ["Most of the retrieved context goes unused (top-k too high, overlapping chunks)", "Lower top-k, rerank and deduplicate", "Relevant information stays while billed input drops."],
      ["A long agent loop is clogged with stale tool outputs", "Context editing or compaction", "Old outputs are cleared or summarized instead of being resent every turn."],
      ["Requests approach the window limit and someone proposes caching to make room", "Curate, compact or edit the context; caching won't help", "Cached prefixes still occupy the context window. Caching changes the price of tokens, not whether they count."],
      ["Quality falls as conversations or loaded documents grow", "Context rot: trim, compact or retrieve rather than loading more", "Accuracy and recall degrade as token count grows; aim for the smallest set of high-signal tokens."],
      ["You need the exact size of a request before sending it", "The token counting endpoint", "It returns counts, including the effect of context editing, so you measure before you cut."],
      ["Someone proposes 'shorten the system prompt by 50%' to save money", "Only cut what the task doesn't use, and check evals", "The objective is to save tokens without losing task-relevant information."],
      ["A small per-call saving on a very high-volume endpoint", "Count it: tokens × calls × price", "Small savings multiplied by millions of calls can be the biggest lever."],
      ["Long conversations get expensive even though each message is short", "Compaction or trimming of history", "The whole history is resent every turn (a 50k conversation over 20 turns bills about 1M input tokens)."],
      ["A Haiku 5.5 prompt is slightly over 100k tokens", "Trim it below 100k if the task allows", "Haiku 5.5 charges more per token above 100k (cache reads included), so trimming can cut the price about five-fold."],
      ["Responses end with stop_reason: \"model_context_window_exceeded\"", "Alert on it and reduce input (curate, compact) or max_tokens", "On Claude 4.5 and later the request is accepted, but generation stops when it hits the window limit."],
      ["The corpus is too large or changes too fast to load", "Retrieval (fetch the relevant passages at query time)", "Loading a whole library lowers quality, raises cost on every call and adds latency."],
      ["Context is cut to a fixed length by position", "Select by relevance instead (curation)", "Position-based truncation silently drops whatever was at the end."]
    ],
    terms: [
      ["Context composition", "The breakdown of a request's input: system, tools, retrieved content, history, question."],
      ["Token economics", "Analysis of token volume × call count × price to find where spend concentrates."],
      ["Deferred loading", "Marking tools to load only when found via tool search, instead of sending every schema up front."],
      ["Context rot", "Anthropic's term for accuracy and recall degrading as the token count in context grows."],
      ["Replay bill", "The cost of resending the full history on every turn of a conversation."]
    ],
    check: {
      q: "An agent sends 30k tokens of tool definitions per call but uses about 2 tools per task; the system prompt is 4k and identical. Biggest reduction without losing task information?",
      options: ["Remove half the tools permanently", "Tool search with deferred loading so only needed schemas load", "Switch to a smaller model", "Truncate the system prompt"],
      answer: 1,
      why: "The largest unused component is the tool schemas. Deferring them keeps every capability available while loading only what's needed. A may remove needed tools, and C and D risk quality."
    },
    more: [
      {
        q: "A claims assistant's long sessions hit the context limit. A developer proposes enabling prompt caching on the policy documents to make room. What's the right response?",
        options: [
          "Agree: cached tokens don't count toward the window",
          "Disagree: cached prefixes still occupy the window. Use compaction for the long history and send only the policy sections each question needs",
          "Agree, but use the 1-hour TTL",
          "Switch to a model with a larger window"
        ],
        answer: 1,
        why: "The context-window docs say cached prefixes still occupy the window; caching changes price, not size. Compaction and curation reduce what's in the window. All current models already have a 1M window."
      }
    ],
    exercise: {
      title: "Token budget audit",
      minutes: 20,
      steps: [
        ["Measure token counts per context component (use the count_tokens endpoint).", "You can't optimize what you haven't measured.", "A table of component → tokens."],
        ["Multiply by monthly call volume.", "Volume decides priority.", "The top component by monthly tokens."],
        ["Apply cache, defer or trim to the top two, then re-run evals.", "Keep the quality floor.", "A token reduction with an unchanged eval score."]
      ]
    },
    sources: [
      ["Token counting", "https://platform.claude.com/docs/en/build-with-claude/token-counting"],
      ["Tool search tool", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool"],
      ["Context windows", "https://platform.claude.com/docs/en/build-with-claude/context-windows"],
      ["Effective context engineering for AI agents", "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"],
      ["Pricing (tool-use tokens, long-context pricing)", "https://platform.claude.com/docs/en/about-claude/pricing"],
      ["Prompt caching", "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"],
      ["Context editing", "https://platform.claude.com/docs/en/build-with-claude/context-editing"],
      ["Official prep course: Claude Platform & Solution Design", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/claude-platform-solution-design"]
    ]
  },
  {
    id: "2.5",
    domain: 2,
    title: "Cache Breakpoints and Reusable Packaging",
    objective: "Applying cache breakpoints and modular or Skill-based packaging to a repeated prompt sequence so that stable content precedes dynamic content and reuse is maximized across the stated call pattern.",
    intro: `Prompt caching is a <b>prefix match</b>. Everything up to a breakpoint must be byte-identical to an earlier request for a cache hit. Get the order right and put the breakpoints in the right places; for content that should load only when relevant, use modular prompts or Skills.`,
    know: [
      { h: "Caching rules (Claude API docs)", html: `<ul><li>Render order: <b>tools → system → messages</b>. A change anywhere invalidates everything after it.</li><li>Two ways to turn it on: <b>automatic caching</b> (one top-level <code>cache_control</code>; the breakpoint moves forward as the conversation grows) or <b>explicit breakpoints</b> on blocks. There are at most <b>4 breakpoints</b> per request, and automatic caching uses one of them.</li><li>TTL: <b>5 minutes</b> by default (write = 1.25× base input) or <b>1 hour</b> (write = 2×). A read refreshes the TTL. The lifetime counts from the start of the request, so time spent streaming a long response uses it up.</li><li>Reads cost 0.1× base input on most models, 0.05× on Opus 5.5 and Sonnet 5.5, and 0.025× on Fable 5.2 and 5.1.</li><li>Minimum cacheable prompt: 512 tokens on the current models (Fable 5.x, Opus 5.5 and 5, Sonnet 5.5, Haiku 5.5), up to 4,096 on some older ones. Shorter prompts silently don't cache.</li><li><b>20-block lookback:</b> each breakpoint checks at most 20 earlier positions for an entry a previous request wrote. A conversation that adds 20 or more blocks between writes needs a second breakpoint.</li><li>Changing <code>tool_choice</code>, adding or removing images, or changing the thinking configuration or the effort level invalidates the message cache, and on some models the system and tool caches too. To vary effort mid-conversation without a cache miss, use a per-message effort change (beta).</li><li>Caches are isolated per organization and, on the Claude API, per workspace.</li><li>Verify with <code>cache_read_input_tokens</code> / <code>cache_creation_input_tokens</code>, or use <b>cache diagnostics</b>: pass the previous response's ID and the API reports where the two requests diverged.</li></ul>` },
      { h: "Ordering for reuse", html: `<ol><li>Tool definitions: deterministic, identical order every time.</li><li>System prompt: frozen; no timestamps, user names or request IDs.</li><li>Large reference documents.</li><li>Conversation history (an automatic or last breakpoint moves forward as it grows).</li><li>The volatile question or per-request data <b>after</b> the last breakpoint.</li></ol>` },
      { h: "Choosing a TTL", html: `<p>Requests sharing a prefix less than 5 minutes apart keep the 5-minute cache warm for free. Use 1 hour only for gaps of 5–60 minutes, where its higher write cost pays off.</p>` },
      { h: "Modular and Skill packaging", html: `<p>Instead of one huge prompt with every procedure, keep a small, stable core and package procedures as <b>Skills</b>: only names and descriptions sit in context, and full instructions load when relevant. The core stays cacheable and procedures are reusable across agents and teams.</p>` },
      { h: "Rules that break caches in practice", html: `<ul><li><b>Order is tools → system → messages.</b> A change at one level invalidates that level and everything after it. Changing a <b>tool definition</b> invalidates the whole cache. Changing <b>effort</b>, thinking settings or fast-mode speed mid-session can also invalidate cached content.</li><li><b>The 20-block lookback.</b> At each breakpoint the system checks back at most 20 content blocks for an earlier cache entry. If a growing conversation adds more than 20 blocks between writes, the lookback misses and you pay for a fresh write. Add a second breakpoint closer to the earlier position.</li><li><b>Writes happen only at breakpoints.</b> Put <code>cache_control</code> on the last block that stays the same across requests, not on a block after a changing timestamp.</li><li><b>Too-short prefixes</b> are processed uncached with <b>no error</b> (512 tokens minimum on the current models; up to 4,096 on some older ones). Check <code>cache_read_input_tokens</code> in <code>usage</code>.</li><li><b>Automatic caching</b>: one top-level <code>cache_control</code> moves the breakpoint forward as a conversation grows. It uses one of the 4 breakpoint slots and isn't available on Bedrock's <code>bedrock-runtime</code> endpoint.</li></ul>` },
      { h: "Three reuse mechanisms, three questions", html: `<table><thead><tr><th>Mechanism</th><th>Answers</th><th>Put here</th></tr></thead><tbody>
        <tr><td>Prompt caching</td><td>'This prefix repeats on every call. How do I stop paying full price for it?'</td><td>Standing policy, tool definitions, long reference text, few-shot examples</td></tr>
        <tr><td>Modular prompts</td><td>'Ten features each keep their own copy of the same policy. How do I keep them in sync?'</td><td>Shared, versioned sections assembled per feature; shared sections first so they also form a common cached prefix</td></tr>
        <tr><td>Agent Skills</td><td>'A long procedure is needed only sometimes. How do I avoid paying for it on every call?'</td><td>On-demand expertise and multi-file procedures</td></tr></tbody></table>` },
      { h: "How Skills load (progressive disclosure)", html: `<table><thead><tr><th>Level</th><th>When it loads</th><th>Cost</th></tr></thead><tbody>
        <tr><td>1. Metadata (<code>name</code>, <code>description</code> from YAML frontmatter)</td><td>Always, at startup</td><td>About 100 tokens per Skill</td></tr>
        <tr><td>2. <code>SKILL.md</code> body</td><td>When the request matches the description</td><td>Under 5k tokens</td></tr>
        <tr><td>3. Bundled files and scripts</td><td>Only when read or run</td><td>Nothing until used; scripts run and only their output enters context</td></tr></tbody></table><p>The <code>description</code> is the trigger, so it must say what the Skill does <b>and when to use it</b>. On the Messages API, Skills run inside the <b>code execution tool's</b> container. Custom Skills <b>don't sync across surfaces</b> (Claude API, claude.ai, Claude Code); API Skills are shared workspace-wide.</p>` },
      { h: "Do the cache arithmetic", html: `<p>Writes cost 1.25× base input (5-minute TTL) or 2× (1-hour); reads are a small fraction of base. Each read refreshes the TTL for free, so steady traffic keeps a cache warm indefinitely. For rare traffic that arrives after the TTL expires, you pay the write premium every time and never read, so 'cache everything' isn't automatically right. Anthropic's cost guide found caching was usually the single largest cost lever in its measurements.</p>` }
    ],
    example: { title: "Worked example", html: `<p>A legal agent's system prompt starts with 'Matter: {matter_id}', followed by 25k tokens of firm style guide. The hit rate is 0%. Fix: move the matter ID after the style guide (into the user turn), and set the breakpoint after the style guide. The 25k tokens then become a cache hit on every call for that firm.</p>` },
    inExam: `Find the <b>first byte that varies</b>. Everything before it is cacheable, nothing after it is. More breakpoints or a longer TTL never fixes a varying prefix.`,
    traps: [
      { t: "Timestamp at the top", d: "It invalidates the whole prefix on every request.", fix: "Move timestamps and other per-request values after the last cache breakpoint." },
      { t: "Per-request tool lists", d: "Tools render first, so changing them invalidates everything.", fix: "Keep the tool list deterministic, or use tool search, which appends instead of swapping." },
      { t: "TTL as a fix", d: "A longer TTL can't help a prefix that changes on every request.", fix: "Remove what varies from the prefix; a TTL only helps a prefix that repeats." },
      { t: "Unsorted JSON", d: "Non-deterministic serialization silently breaks byte-equality.", fix: "Serialize JSON deterministically so identical content stays byte-identical." },
      { t: "Caching sporadic traffic", d: "If requests arrive further apart than the TTL, every call pays the write premium and never gets a read.", fix: "Cache only prefixes whose requests arrive within the TTL." },
      { t: "Tool list that changes per request", d: "Tools sit first in the cache order, so changing a tool definition invalidates everything after it.", fix: "Keep the tool list stable across requests (or use deferred loading)." },
      { t: "Breakpoint after the volatile block", d: "Writes only happen at breakpoints. Put cache_control on the last stable block, not on a block that follows a timestamp.", fix: "Put cache_control on the last stable block." }
    ],
    rules: [
      ["Cache hit rate is near 0% despite a big static prompt", "Find the first byte that varies and move it after the breakpoint", "Caching is a prefix match: everything before the first varying byte is cacheable, nothing after it is."],
      ["The system prompt starts with a timestamp, user name, request ID or matter ID", "Move it after the cached content (e.g. into the latest user message)", "A value that changes every request at the top invalidates the whole prefix."],
      ["Tools are added or removed per request (e.g. by user plan)", "Send a deterministic full tool list, or use tool search (which appends rather than swaps)", "Render order is tools → system → messages, so a tool change invalidates everything after it."],
      ["Requests sharing a prefix arrive 5–60 minutes apart", "1-hour TTL", "The 5-minute cache would expire between requests; the 1-hour write (2× base) pays off at those gaps."],
      ["Requests arrive less than 5 minutes apart", "Keep the default 5-minute TTL", "Each read refreshes the TTL for free, so steady traffic keeps it warm."],
      ["Traffic is sporadic, with requests further apart than the TTL", "Don't cache that prefix", "Every call would pay the write premium (1.25× or 2×) and never get a read."],
      ["A long conversation's hit rate drops after many turns", "Add a second breakpoint closer to the earlier cache write", "Each breakpoint looks back at most 20 blocks for an earlier entry."],
      ["A long procedure is needed only sometimes but sits in every prompt", "Package it as a Skill and keep the core prompt small and stable", "Only the Skill's name and description stay loaded; the body loads when triggered."],
      ["The same policy is copied into many feature prompts and drifts out of sync", "A modular prompt library, with shared sections first", "Shared sections stay in sync and also form a common cached prefix."],
      ["A prompt is under 512 tokens and shows no cache reads", "Expected: it's below the minimum cacheable length on current models", "Too-short prefixes are processed uncached with no error; check cache_read_input_tokens."],
      ["Cache misses appear after changing effort, thinking settings, tool_choice or images mid-conversation", "Keep those settings stable; for effort, use a per-message effort change (beta)", "These changes invalidate the message cache, and on some models the system and tool caches too."],
      ["cache_control is placed on a block that follows a changing value", "Put cache_control on the last block that stays the same across requests", "Writes happen only at breakpoints, so a breakpoint after a volatile block never matches."],
      ["JSON in the prompt is serialized in a different key order each time", "Serialize deterministically (sorted keys)", "Non-deterministic serialization silently breaks byte equality."],
      ["You need to know why two requests didn't share a cache entry", "Check cache_read_input_tokens / cache_creation_input_tokens, or use cache diagnostics with the previous response's ID", "Diagnostics report where the two requests diverged."]
    ],
    terms: [
      ["Cache breakpoint", "A cache_control marker. Content up to it is cached for reuse by identical prefixes."],
      ["TTL", "Cache lifetime: 5 minutes by default or 1 hour, refreshed on each read."],
      ["Prefix match", "Caching rule: a hit requires byte-identical content from the start of the request up to the breakpoint."],
      ["Silent invalidator", "Something that varies per request without anyone noticing (timestamp, unsorted JSON, tool set), causing cache misses."],
      ["Lookback window", "The 20 content blocks the cache checks backwards from a breakpoint to find an earlier cache entry."],
      ["Automatic caching", "A single top-level cache_control that places the breakpoint on the last cacheable block and moves it forward as the conversation grows."],
      ["Progressive disclosure", "Skills' three-level loading: metadata always, SKILL.md when triggered, bundled files only when used."]
    ],
    check: {
      q: "Requests are built as: system prompt 'Request time: {timestamp to the second}. {12k policy}', static tools, then messages, with a breakpoint at the end of the system prompt. Requests arrive every few seconds, yet the cache hit rate is near 0%. Best fix?",
      options: ["Add breakpoints inside the policy", "Move the timestamp out of the system prompt, after the cached policy (for example into the latest user message)", "Switch to a 1-hour TTL", "Shorten the policy"],
      answer: 1,
      why: "The timestamp changes on every request and sits before the policy, so the prefix up to the breakpoint never matches. Moving it after the breakpoint makes the tools-plus-policy prefix identical across requests. Breakpoints inside the policy sit after the timestamp, so they can't match either. A longer TTL can't help a prefix that never repeats. Shortening the policy cuts content the task uses."
    },
    more: [
      {
        q: "An agent caches its system prompt, but every few requests the team adds or removes a tool depending on the user's plan. Cache hit rate is near zero. Most likely cause?",
        options: [
          "The system prompt is below the minimum cacheable length",
          "Tool definitions come first in the cache order, so changing them invalidates the system and message caches too",
          "The TTL is too short",
          "There are more than 4 breakpoints"
        ],
        answer: 1,
        why: "The cache order is tools → system → messages. Changing a tool definition invalidates the whole cache. Keep the tool list stable (or use tool search / deferred loading) so the prefix doesn't change."
      }
    ],
    exercise: {
      title: "Cache audit",
      minutes: 20,
      steps: [
        ["Log cache_read and cache_creation tokens for 50 requests.", "Verification beats assumption.", "A hit-rate baseline."],
        ["Diff two consecutive request bodies byte by byte.", "Find the first varying byte.", "The exact field that varies."],
        ["Reorder so that field follows the breakpoint, then re-measure.", "Stable before dynamic.", "A higher cache_read share."]
      ]
    },
    sources: [
      ["Prompt caching", "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"],
      ["Agent Skills overview", "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview"],
      ["Optimizing for cost and intelligence", "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence"],
      ["Cache diagnostics", "https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics"],
      ["Tool use with prompt caching", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-use-with-prompt-caching"],
      ["Per-message effort (keeps the cache)", "https://platform.claude.com/docs/en/build-with-claude/effort-per-message"]
    ]
  },
  {
    id: "2.6",
    domain: 2,
    title: "Reasoning Effort and Context Lifecycle",
    objective: "Allocating reasoning effort and selecting a context lifecycle strategy (context editing, memory tool, compaction) that sustains task performance across the stated session length for a long-running agent workload with stated latency and accuracy requirements.",
    intro: `Long-running agents degrade when their context fills with stale material, and they forget everything between sessions. Choose the <b>context lifecycle tool</b> that matches the symptom, and set <b>effort</b> per route to balance accuracy against latency and cost.`,
    know: [
      { h: "Lifecycle tools (Claude API)", html: `<table><thead><tr><th>Tool</th><th>What it does</th><th>Use when</th></tr></thead><tbody>
        <tr><td><b>Context editing</b></td><td>Server-side clearing before the prompt reaches Claude: <code>clear_tool_uses_20250919</code> replaces the oldest tool results with placeholders once input passes a trigger (default 100k input tokens, keeping the last 3 tool uses); <code>clear_thinking_20251015</code> controls how many turns keep thinking blocks. Clearing invalidates the cache from that point, so use <code>clear_at_least</code> to make each clear worth it</td><td>Tool-heavy loops whose old outputs are no longer needed</td></tr>
        <tr><td><b>Compaction</b> (beta)</td><td>Claude writes a summary on the server that replaces older turns. <b>On demand</b>: your code asks for the summary when it chooses, and can keep recent turns verbatim or compact in the background. Anthropic recommends this kind where it's available. <b>At a token threshold</b>: the API compacts inside an ordinary request once input reaches your trigger (default 150k)</td><td>Very long conversations or agent runs that must keep going with continuity</td></tr>
        <tr><td><b>Memory tool</b></td><td>A client-side tool (<code>memory_20250818</code>): Claude asks to view, create, edit or delete files under <code>/memories</code>, and your handler stores them wherever you choose. It must reject paths outside <code>/memories</code></td><td>Knowledge or decisions needed tomorrow or by other sessions. Combine it with context editing so Claude saves what matters before old results are cleared</td></tr></tbody></table>` },
      { h: "Effort allocation", html: `<ul><li>Effort levels: <b>low, medium, high, xhigh, max</b>, set per request with <code>output_config.effort</code>. The default is <b>high</b> on most models and <b>medium</b> on Opus 5.5 and Haiku 5.5, so a request that omits effort runs one level lower on Opus 5.5 than on Opus 5.</li><li>Anthropic's guidance: low for simple, speed-sensitive work such as subagents; medium for balanced agentic tasks; high for complex reasoning and coding; xhigh for long-running agentic and coding tasks (over 30 minutes); max only where evals show headroom. Run an effort sweep on your own evals instead of carrying settings over from an older model.</li><li>Effort is soft guidance. <code>max_tokens</code> is the hard cap on thinking plus response, so raise it at high effort or above. If you see <code>stop_reason: "max_tokens"</code>, either raise the cap or lower the effort.</li><li>Changing the top-level effort between requests can invalidate the prompt cache. On supported models, a per-message effort change (beta) varies effort mid-conversation and keeps the cache.</li><li>Lower effort means fewer, more consolidated tool calls and shorter turns, which lowers latency.</li><li>Judge by cost per <b>completed task</b>: a cheap step that causes retries isn't cheaper.</li></ul>` },
      { h: "Session-length thinking", html: `<p>For a stated session length (hours, hundreds of tool calls), plan for context editing or compaction <i>within</i> the session and memory <i>across</i> sessions. Loading everything up front makes degradation worse.</p>` },
      { h: "Layering the four patterns", html: `<p>Claude Academy's Platform 101 lesson on context management describes four patterns that production agents usually combine: <b>just-in-time context</b> (load only what's needed now and let tools fetch the rest), <b>server-side compaction</b>, <b>prompt caching</b> for the stable parts, and the <b>memory tool</b> for what must survive between sessions. Claude Managed Agents turn caching and compaction on by default.</p>` }
    ],
    example: { title: "Worked example", html: `<p>A data-migration agent runs for 8 hours. Its middle phase reads thousands of rows of tool output it never needs again, and on day 2 it should resume where it stopped. Use context editing for the stale results, the memory tool for a progress log and decisions, high effort on planning steps, and low effort on the subagent that validates rows.</p>` },
    inExam: `Stale outputs within a session → <b>editing</b>. A conversation too long to continue → <b>compaction</b>. Continuity across sessions → <b>memory</b>. Use effort per route, not max everywhere.`,
    traps: [
      { t: "Bigger context instead of lifecycle", d: "Loading more makes degradation worse in long sessions.", fix: "Use the lifecycle tools: context editing, compaction and memory." },
      { t: "Max effort everywhere", d: "It multiplies cost and latency without fixing context clutter.", fix: "Set effort per route; use max only where evals show headroom." },
      { t: "Restarting often", d: "Throws away continuity and causes contradictions.", fix: "Keep the session going with compaction and carry knowledge across sessions with memory." },
      { t: "Memory tool as hosted storage", d: "The memory tool is client-side: your application stores and serves the files. Plan retention, access control and path validation yourself.", fix: "Your application stores the memory files: plan retention, access control and path validation (reject paths outside /memories)." },
      { t: "Context editing to keep meaning", d: "Clearing drops content. If later steps need the gist of earlier turns, compaction (a summary) fits better.", fix: "Use compaction when later steps need the gist of earlier turns." }
    ],
    rules: [
      ["Stale tool outputs crowd the window inside one session", "Context editing: tool result clearing (clear_tool_uses_20250919)", "Old results are replaced with placeholders once input passes a trigger (default 100k tokens, keeping the last 3 tool uses)."],
      ["A conversation will exceed the window and must continue with continuity", "Compaction (on demand where available)", "Claude writes a summary that replaces older turns, so the meaning of earlier turns survives."],
      ["The agent must remember things across sessions, or resume tomorrow", "The memory tool (client-side files under /memories)", "Context editing and compaction work inside a session; memory persists between sessions."],
      ["Simple subagent or chat route", "Low or medium effort", "Anthropic's guidance: low for simple, speed-sensitive work such as subagents; medium for balanced agentic tasks."],
      ["Complex planning or coding step", "High effort; xhigh for long-running agentic or coding tasks (over 30 minutes)", "Spend effort where the reasoning is; use max only where evals show headroom."],
      ["Earlier turns still matter, but in summary form", "Compaction, not context editing", "Clearing drops content; compaction keeps the gist."],
      ["A migrated agent (Opus 5 → Opus 5.5, effort not set) plans more shallowly on hard tasks", "Set effort explicitly per route and re-run evals", "Opus 5.5 defaults to medium effort; Opus 5 defaulted to high."],
      ["Responses stop with stop_reason: \"max_tokens\" at high effort", "Raise max_tokens or lower the effort", "Effort is soft guidance; max_tokens is the hard cap on thinking plus response."],
      ["Someone proposes max effort everywhere to fix a long session's quality", "Reject it; fix the context lifecycle and set effort per route", "Max effort multiplies cost and latency without clearing context clutter."],
      ["Context editing is about to clear results Claude may still need later", "Combine it with the memory tool so Claude saves what matters before the clear", "Cleared content is gone from the window."],
      ["Context editing clears often and cache hits drop", "Use clear_at_least so each clear removes enough to be worth it", "Clearing invalidates the cache from that point."],
      ["An 8-hour agent run that resumes the next day", "Context editing for stale results, the memory tool for progress and decisions, high effort for planning, low effort for simple subagents", "Combine the lifecycle tools: within a session, across sessions, and effort per route."]
    ],
    terms: [
      ["Context editing", "A server-side strategy that clears old tool results or thinking blocks from the conversation before the model sees it."],
      ["Compaction", "Server-side summarization that replaces older turns, either on demand or automatically at a token threshold, so long conversations can continue."],
      ["Memory tool", "A tool that lets Claude store and retrieve files in a memory directory you host, persisting across sessions."],
      ["Cost per completed task", "Total spend divided by successfully finished tasks. The right lens for effort tuning."],
      ["Compaction on demand", "Your application asks for a server-written summary and swaps it in for the older turns."],
      ["Threshold compaction", "The API compacts automatically when input tokens reach a trigger you set."],
      ["Just-in-time context", "Loading only what the current step needs and letting tools fetch more when asked."]
    ],
    check: {
      q: "A support agent handles long chats (several hundred turns over days) and must remember each customer's past resolutions across separate chats. Which pair?",
      options: ["Context editing + max effort", "Compaction for long chats + memory tool for cross-chat knowledge", "A 1M context loading all past chats", "Restart each chat with a full transcript dump"],
      answer: 1,
      why: "Long single chats need summarization to continue (compaction). Knowledge across separate chats needs persistence (memory)."
    },
    more: [
      {
        q: "An agent built on Opus 5 is migrated to Opus 5.5 with the same requests (effort not set). Reviewers say plans got shallower on the hardest tasks, while simple tasks are fine. First thing to check?",
        options: [
          "Whether compaction is enabled",
          "The effort level: Opus 5.5 defaults to medium while Opus 5 defaulted to high, so set effort explicitly for the planning route",
          "Whether the memory tool is storing plans",
          "The cache hit rate"
        ],
        answer: 1,
        why: "The effort docs note that a request omitting effort runs one level lower on Opus 5.5 (default medium) than on Opus 5 (default high). Set effort per route and re-run evals."
      }
    ],
    exercise: {
      title: "Lifecycle plan",
      minutes: 15,
      steps: [
        ["Describe a long-running agent: session length, tool calls, cross-session needs.", "The objective is driven by session length.", "Three facts recorded."],
        ["Assign editing, compaction or memory to each need.", "Each tool addresses a different symptom.", "One tool per need, with a reason."],
        ["Assign effort per route (planner, workers, validators).", "Allocate effort; don't set it globally.", "An effort level per route."]
      ]
    },
    sources: [
      ["Context editing", "https://platform.claude.com/docs/en/build-with-claude/context-editing"],
      ["Compaction", "https://platform.claude.com/docs/en/build-with-claude/compaction"],
      ["Memory tool", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool"],
      ["Effort", "https://platform.claude.com/docs/en/build-with-claude/effort"],
      ["Claude Academy: Context management (Claude Platform 101)", "https://academy.claude.com/courses/claude-platform-101/context-management"],
      ["Compaction on demand", "https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand"],
      ["Compaction at a token threshold", "https://platform.claude.com/docs/en/build-with-claude/compaction-threshold"],
      ["Steering thinking", "https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost"],
      ["Effective context engineering for AI agents (Anthropic)", "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"]
    ]
  }
);
