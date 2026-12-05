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
      { h: "Other levers before changing tier", html: `<p>Effort level (lower effort on a stronger model can beat a weaker model), prompt caching, and routing (send easy traffic to a smaller tier, hard traffic to a larger one) when the stem describes mixed difficulty. When output speed is the binding constraint and budget allows, <b>fast mode</b> (<code>speed: "fast"</code>, up to 2.5× output tokens per second at premium pricing; available for Fable 5.2 and Opus 5.5, with Opus 5 in research preview; not with the Batch API) is another lever.</p>` }
    ],
    example: { title: "Worked example", html: `<p>A batch of 50k document summaries a night: quality floor 'legal-grade', no latency requirement, budget-sensitive. Evals show Sonnet meets the floor and Haiku doesn't. Choose Sonnet via the <b>Batch API</b>, which is about 50% off. Opus exceeds the floor at higher cost, and Haiku fails quality.</p>` },
    inExam: `Write each tier's pass or fail against every constraint. The answer is the cheapest row with all passes. Watch for 'streaming fixes latency' and 'best accuracy wins' distractors.`,
    traps: [
      { t: "Best model by default", d: "Choosing the most capable tier when a cheaper one clears every floor." },
      { t: "Streaming as a latency fix", d: "It doesn't shorten the time to a complete short answer such as a label or a JSON object." },
      { t: "Cascades for problems that don't exist", d: "Adding an escalation tier when the base tier already meets the floor adds latency and complexity." }
    ],
    rules: [
      ["Several tiers meet every constraint", "Choose the cheapest"],
      ["Latency budget on a short output", "Judge total completion time, not time to first token"],
      ["Mixed easy and hard traffic", "Route by difficulty, or use a strong model at lower effort; measure first"]
    ],
    terms: [
      ["Binding constraint", "A requirement whose violation disqualifies an option (a latency ceiling, quality floor or budget cap)."],
      ["Model tier", "A Claude family position (Haiku, Sonnet, Opus, Fable) trading speed and cost against capability."],
      ["Time to first token (TTFT)", "Latency until the first output token arrives. Different from total completion latency."]
    ],
    check: {
      q: "A fraud-scoring step must return a JSON verdict in under 800 ms p95 and reach a 95% F1 floor. Evals: Haiku 93% F1 / 300 ms; Sonnet 96.5% / 700 ms; Opus 97.8% / 1.9 s. Which tier?",
      options: ["Haiku, because it is cheapest and fastest", "Sonnet, because it is the cheapest tier meeting both constraints", "Opus, because fraud is high-stakes", "Opus with streaming"],
      answer: 1,
      why: "Haiku fails the F1 floor and Opus fails latency, with or without streaming, since the verdict is only usable once complete. Sonnet is the cheapest tier passing both."
    },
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
      ["Choosing a model", "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"],
      ["Pricing", "https://platform.claude.com/docs/en/about-claude/pricing"],
      ["Effort", "https://platform.claude.com/docs/en/build-with-claude/effort"],
      ["Fast mode", "https://platform.claude.com/docs/en/build-with-claude/fast-mode"],
      ["API and data retention (Covered Models)", "https://platform.claude.com/docs/en/manage-claude/api-and-data-retention"],
      ["Model deprecations", "https://platform.claude.com/docs/en/about-claude/model-deprecations"]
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
      { h: "Over-constraint", html: `<p>Fixed word counts, rigid templates that don't fit every input, or long lists of prohibitions make outputs worse for legitimate inputs. The exam calls this 'over-constraining legitimate variation'.</p>` }
    ],
    example: { title: "Worked example", html: `<p>Prompt: 'You are a helpful HR bot.' Problems: answers about payroll for other employees, and inconsistent formats. Revision: 'You answer employees' questions about published HR policy. Use only the policy documents provided; if the answer isn't there, say so and link the HR portal. Never discuss individual employees' data, because it's confidential and handled by HR staff. Answer in 2–5 sentences, then cite the policy section.'</p>` },
    inExam: `Choose the revision that fixes the <b>specific</b> missing dimension and keeps the variation the stem says is legitimate. Reject sampling tweaks, a second rewriting call, and all-caps rules.`,
    traps: [
      { t: "Over-constraining", d: "'Exactly 5 bullets of 20 words' breaks legitimate variation." },
      { t: "Sampling as a fix", d: "Temperature changes don't add missing specification. Current models (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5) also reject temperature, top_p and top_k with a 400 error." },
      { t: "Post-processing patch", d: "A second LLM to clean up outputs doubles cost instead of fixing the prompt." }
    ],
    rules: [
      ["Inconsistent format", "Specify structure (sections or schema); use structured outputs for machine consumers"],
      ["Off-scope answers", "State scope plus out-of-scope behavior, with the reason"],
      ["Length must vary with input", "Guide length by complexity, not a fixed count"]
    ],
    terms: [
      ["Underspecification", "A prompt that leaves scope, format or behavior to the model's discretion, causing inconsistent outputs."],
      ["Over-constraint", "Specification so rigid it degrades outputs for legitimate inputs."],
      ["Structured outputs", "API features (JSON schema output format, strict tool inputs) that guarantee schema-valid results."]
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
      ["Prompting best practices", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"],
      ["Prompt engineering overview", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"],
      ["Structured outputs", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"],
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
      { h: "Current-model notes (model migration guides, checked Dec 5, 2026)", html: `<ul><li>Current models use <b>adaptive thinking</b>: the model decides whether and how much to think, steered by <b>effort</b> (low → max). Manual budgets (<code>thinking: {type: "enabled", budget_tokens}</code>) are rejected. On Opus 5.5 and Fable 5.2 thinking is always on and can't be disabled. Sonnet 5.5 can skip up-front thinking with <code>thinking: {type: "between_tools"}</code>. Haiku 5.5 accepts <code>"disabled"</code> at high effort or below.</li><li>Assistant-message <b>prefill</b> returns a 400 error on current models, and so do sampling parameters (<code>temperature</code>, <code>top_p</code>, <code>top_k</code>). Use structured outputs or instructions instead.</li><li><b>Forced tool use</b> (<code>tool_choice</code> <code>any</code> or a named tool) is rejected on Opus 5.5, Sonnet 5.5 and Fable 5.2. Use <code>tool_choice: auto</code> with a <code>strict: true</code> tool, or JSON outputs via <code>output_config.format</code>.</li><li><b>Structured outputs</b> come in two forms: JSON outputs (<code>output_config.format</code>) and strict tool use (<code>strict: true</code>). Both use constrained decoding, so the response always matches the schema.</li><li><b>Don't ask for visible reasoning.</b> On current models, a prompt that asks for the model's reasoning in the output, such as a <code>&lt;thinking&gt;</code> section or a "reasoning" field in JSON, can trigger a <code>stop_reason: "refusal"</code> with category <code>reasoning_extraction</code>. Use adaptive thinking for reasoning.</li></ul>` }
    ],
    example: { title: "Worked example", html: `<p>Invoice extraction returns valid content but sometimes misses fields and sometimes emits malformed JSON. The failure is format, not reasoning, so use <b>structured outputs</b> with a schema. Adding thinking would cost tokens and fix nothing.</p>` },
    inExam: `Diagnose first. Is it a <i>format</i> failure (structured output or few-shot), a <i>reasoning</i> failure (thinking or effort), or a <i>specification</i> failure (a better instruction)? Don't pay for reasoning on extraction.`,
    traps: [
      { t: "Thinking for format problems", d: "More reasoning doesn't guarantee valid JSON." },
      { t: "Prefill on current models", d: "It's rejected. Use structured outputs." },
      { t: "A 'reasoning' field in the output schema", d: "Asking for chain-of-thought in visible text or JSON fields can trigger a reasoning_extraction refusal on current models. Let adaptive thinking do the reasoning and keep the output schema for the answer." },
      { t: "Homogeneous few-shot", d: "All-similar examples make the model copy surface features." }
    ],
    rules: [
      ["Malformed or missing fields", "Structured outputs (schema or strict tool)"],
      ["Style or format drift on judgment tasks", "Few-shot with diverse examples"],
      ["Multi-step reasoning errors", "Adaptive thinking with an appropriate effort"],
      ["Simple task, already working", "Zero-shot; don't add tokens"]
    ],
    terms: [
      ["Few-shot prompting", "Including worked input→output examples to steer format and judgment."],
      ["Adaptive thinking", "Native model reasoning whose depth Claude decides, controlled through the effort level."],
      ["Effort", "A request setting (low, medium, high, xhigh, max) that trades thoroughness against token spend and latency."]
    ],
    check: {
      q: "A ticket classifier assigns correct categories but writes the label with varying casing and extra commentary, breaking routing. Cheapest fix?",
      options: ["Enable max-effort thinking", "Structured output constraining the label to an enum", "Add 20 few-shot examples", "Switch to a larger tier"],
      answer: 1,
      why: "The reasoning is right; only the format varies. An enum-constrained structured output fixes it at minimal cost."
    },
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
      ["Thinking", "https://platform.claude.com/docs/en/build-with-claude/thinking"],
      ["Steering thinking (adaptive thinking and effort)", "https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost"],
      ["Effort", "https://platform.claude.com/docs/en/build-with-claude/effort"],
      ["Structured outputs", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"],
      ["Strict tool use", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use"],
      ["Refusals and fallback", "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"],
      ["Prompting best practices", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices"],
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
      { h: "What not to cut", html: `<p>Instructions, examples and data the task actually uses. 'Shorten the system prompt by 50%' without checking evals risks the quality floor. The objective says <b>without loss of task-relevant information</b>.</p>` }
    ],
    example: { title: "Worked example", html: `<p>Per call: 6k system prompt (identical), 15k tool schemas (40 tools, 3 used on average), 8k retrieved (top-20), 2k question. Plan: cache the system prompt, defer most tool schemas via tool search, and rerank to top-5. Relevant information stays and per-call billed input drops sharply.</p>` },
    inExam: `Find the largest component that repeats (cache it) or isn't used (defer or trim it). Answers that cut relevant content or switch models before fixing composition are usually distractors.`,
    traps: [
      { t: "Cutting relevant instructions", d: "Saving tokens by deleting what the task depends on breaks the quality floor." },
      { t: "Caching volatile content", d: "Content that changes on every request can't be cached." },
      { t: "Ignoring call volume", d: "A small per-call saving multiplied by millions of calls can be the biggest lever." }
    ],
    rules: [
      ["Large identical prefix on every call", "Prompt caching"],
      ["Many tools, few used per call", "Tool search with deferred loading"],
      ["Retrieved context mostly unused", "Lower top-k, add reranking"],
      ["Long loop with stale tool outputs", "Context editing or compaction"]
    ],
    terms: [
      ["Context composition", "The breakdown of a request's input: system, tools, retrieved content, history, question."],
      ["Token economics", "Analysis of token volume × call count × price to find where spend concentrates."],
      ["Deferred loading", "Marking tools to load only when found via tool search, instead of sending every schema up front."]
    ],
    check: {
      q: "An agent sends 30k tokens of tool definitions per call but uses about 2 tools per task; the system prompt is 4k and identical. Biggest reduction without losing task information?",
      options: ["Remove half the tools permanently", "Tool search with deferred loading so only needed schemas load", "Switch to a smaller model", "Truncate the system prompt"],
      answer: 1,
      why: "The largest unused component is the tool schemas. Deferring them keeps every capability available while loading only what's needed. A may remove needed tools, and C and D risk quality."
    },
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
      ["Pricing (tool-use tokens, long-context pricing)", "https://platform.claude.com/docs/en/about-claude/pricing"],
      ["Prompt caching", "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"],
      ["Tool search tool", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool"],
      ["Context editing", "https://platform.claude.com/docs/en/build-with-claude/context-editing"],
      ["Effective context engineering for AI agents (Anthropic)", "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"]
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
      { h: "Modular and Skill packaging", html: `<p>Instead of one huge prompt with every procedure, keep a small, stable core and package procedures as <b>Skills</b>: only names and descriptions sit in context, and full instructions load when relevant. The core stays cacheable and procedures are reusable across agents and teams.</p>` }
    ],
    example: { title: "Worked example", html: `<p>A legal agent's system prompt starts with 'Matter: {matter_id}', followed by 25k tokens of firm style guide. The hit rate is 0%. Fix: move the matter ID after the style guide (into the user turn), and set the breakpoint after the style guide. The 25k tokens then become a cache hit on every call for that firm.</p>` },
    inExam: `Find the <b>first byte that varies</b>. Everything before it is cacheable, nothing after it is. More breakpoints or a longer TTL never fixes a varying prefix.`,
    traps: [
      { t: "Timestamp at the top", d: "It invalidates the whole prefix on every request." },
      { t: "Per-request tool lists", d: "Tools render first, so changing them invalidates everything." },
      { t: "TTL as a fix", d: "A longer TTL can't help a prefix that changes on every request." },
      { t: "Unsorted JSON", d: "Non-deterministic serialization silently breaks byte-equality." }
    ],
    rules: [
      ["Hit rate near 0% with a big static prompt", "Find the first volatile byte and move it after the breakpoint"],
      ["Tools vary per request", "A deterministic full list, or tool search (which appends rather than swaps)"],
      ["Gap between requests of 5–60 min", "1-hour TTL"],
      ["Procedures needed only sometimes", "Package as Skills; keep the core prompt stable"]
    ],
    terms: [
      ["Cache breakpoint", "A cache_control marker. Content up to it is cached for reuse by identical prefixes."],
      ["TTL", "Cache lifetime: 5 minutes by default or 1 hour, refreshed on each read."],
      ["Prefix match", "Caching rule: a hit requires byte-identical content from the start of the request up to the breakpoint."],
      ["Silent invalidator", "Something that varies per request without anyone noticing (timestamp, unsorted JSON, tool set), causing cache misses."]
    ],
    check: {
      q: "Requests are built as: system prompt 'Request time: {timestamp to the second}. {12k policy}', static tools, then messages, with a breakpoint at the end of the system prompt. Requests arrive every few seconds, yet the cache hit rate is near 0%. Best fix?",
      options: ["Add breakpoints inside the policy", "Move the timestamp out of the system prompt, after the cached policy (for example into the latest user message)", "Switch to a 1-hour TTL", "Shorten the policy"],
      answer: 1,
      why: "The timestamp changes on every request and sits before the policy, so the prefix up to the breakpoint never matches. Moving it after the breakpoint makes the tools-plus-policy prefix identical across requests. Breakpoints inside the policy sit after the timestamp, so they can't match either. A longer TTL can't help a prefix that never repeats. Shortening the policy cuts content the task uses."
    },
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
      ["Cache diagnostics", "https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics"],
      ["Tool use with prompt caching", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-use-with-prompt-caching"],
      ["Per-message effort (keeps the cache)", "https://platform.claude.com/docs/en/build-with-claude/effort-per-message"],
      ["Agent Skills overview", "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview"]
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
      { h: "Session-length thinking", html: `<p>For a stated session length (hours, hundreds of tool calls), plan for context editing or compaction <i>within</i> the session and memory <i>across</i> sessions. Loading everything up front makes degradation worse.</p>` }
    ],
    example: { title: "Worked example", html: `<p>A data-migration agent runs for 8 hours. Its middle phase reads thousands of rows of tool output it never needs again, and on day 2 it should resume where it stopped. Use context editing for the stale results, the memory tool for a progress log and decisions, high effort on planning steps, and low effort on the subagent that validates rows.</p>` },
    inExam: `Stale outputs within a session → <b>editing</b>. A conversation too long to continue → <b>compaction</b>. Continuity across sessions → <b>memory</b>. Use effort per route, not max everywhere.`,
    traps: [
      { t: "Bigger context instead of lifecycle", d: "Loading more makes degradation worse in long sessions." },
      { t: "Max effort everywhere", d: "It multiplies cost and latency without fixing context clutter." },
      { t: "Restarting often", d: "Throws away continuity and causes contradictions." }
    ],
    rules: [
      ["Stale tool outputs crowd the window", "Context editing"],
      ["Conversation will exceed the window", "Compaction"],
      ["Must remember across sessions", "Memory tool"],
      ["Simple subagent or chat route", "Low or medium effort"],
      ["Complex planning or coding step", "High or xhigh effort"]
    ],
    terms: [
      ["Context editing", "A server-side strategy that clears old tool results or thinking blocks from the conversation before the model sees it."],
      ["Compaction", "Server-side summarization that replaces older turns, either on demand or automatically at a token threshold, so long conversations can continue."],
      ["Memory tool", "A tool that lets Claude store and retrieve files in a memory directory you host, persisting across sessions."],
      ["Cost per completed task", "Total spend divided by successfully finished tasks. The right lens for effort tuning."]
    ],
    check: {
      q: "A support agent handles long chats (several hundred turns over days) and must remember each customer's past resolutions across separate chats. Which pair?",
      options: ["Context editing + max effort", "Compaction for long chats + memory tool for cross-chat knowledge", "A 1M context loading all past chats", "Restart each chat with a full transcript dump"],
      answer: 1,
      why: "Long single chats need summarization to continue (compaction). Knowledge across separate chats needs persistence (memory)."
    },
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
      ["Compaction overview", "https://platform.claude.com/docs/en/build-with-claude/compaction"],
      ["Compaction on demand", "https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand"],
      ["Compaction at a token threshold", "https://platform.claude.com/docs/en/build-with-claude/compaction-threshold"],
      ["Memory tool", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool"],
      ["Effort", "https://platform.claude.com/docs/en/build-with-claude/effort"],
      ["Steering thinking", "https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost"],
      ["Effective context engineering for AI agents (Anthropic)", "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"]
    ]
  }
);
