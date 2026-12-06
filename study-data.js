// Study content for the CCAR-P portal.
// Exam facts and exam-guide sections summarize the official "Claude Certified Architect – Professional Exam Guide",
// v1.1, effective December 7, 2026. Flashcards are study notes written for this portal.

window.EXAM_FACTS = {
  code: "CCAR-P",
  guideVersion: "Exam Guide v1.1 · effective December 7, 2026",
  guideUrl: "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946420/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf",
  facts: [
    { label: "Exam code", value: "CCAR-P" },
    { label: "Items", value: "70", note: "60 scored + 10 unscored (unscored items are not identified)" },
    { label: "Item format", value: "Scenario-based MCQ", note: "Each item states how many responses to select" },
    { label: "Time limit", value: "120 min", note: "≈ 1 min 43 s per item" },
    { label: "Passing score", value: "720", note: "Scaled score on a 100–1,000 scale" },
    { label: "Fee", value: "$175 USD", note: "Applies to every attempt" },
    { label: "Validity", value: "12 months", note: "Free non-proctored renewal assessment if on time" },
    { label: "Delivery", value: "Proctored", note: "Pearson OnVUE online or test center" }
  ],
  retake: "Retake waits: 14 days after the 1st fail, 30 days after the 2nd, 90 days after the 3rd. Max 4 attempts per rolling 12 months.",
  scoreReport: "Pass/fail with a scaled score, plus percent-correct by domain (domain percentages do not decide pass/fail)."
};

// Both weight sets come from Anthropic's official exam guide PDFs, linked on Anthropic Academy (anthropic-partners.skilljar.com, the CCAR-P prep path).
// The earlier guide (63 items) is the July 2026 v1.0 blueprint; its Nov 2026 reprint is labelled v1.1 for registration
// and support updates only. The Dec 7, 2026 guide (also labelled v1.1) revised the objectives and weights.
window.WEIGHT_CHANGES = {
  v10: { items: "63", source: "official Exam Guide v1.0 blueprint (July 2026; reissued in Nov 2026 with registration updates only)" },
  v11: { items: "70 (60 scored)", source: "Official Exam Guide v1.1 (Dec 7, 2026)" },
  rows: [
    { domain: 1, v10: 17, v11: 18 },
    { domain: 2, v10: 13, v11: 13 },
    { domain: 3, v10: 19, v11: 21 },
    { domain: 4, v10: 16, v11: 17 },
    { domain: 5, v10: 14, v11: 16 },
    { domain: 6, v10: 14, v11: 7 },
    { domain: 7, v10: 7, v11: 8 }
  ]
};

window.UPDATES = [
  {
    title: "Model Context Protocol (MCP)",
    icon: "🔌",
    body: "Integration is now the heaviest domain (21%). Expect to choose between MCP, a direct API/CLI call and an agent-to-agent handoff on latency, security and statefulness, and to treat MCP server responses as an untrusted injection surface."
  },
  {
    title: "Claude Code & Agent SDK",
    icon: "⌨️",
    body: "Domain 7 names permission modes (default, acceptEdits, plan, auto, dontAsk, bypassPermissions), hooks, subagent definitions, headless/CI operation, and plugins distributed through marketplaces and managed settings."
  },
  {
    title: "Agent vs. Workflow orchestration",
    icon: "🧭",
    body: "Pattern selection now lists workflow, agentic, augmented-LLM and Skills-based patterns, plus deployment surface and agent runtime choice: Messages API loop, self-hosted Agent SDK or headless Claude Code, and Claude Managed Agents."
  },
  {
    title: "Progressive Discovery",
    icon: "🪜",
    body: "This is an explicit objective: weigh progressive discovery (tool search, Skills, on-demand loading) against loading everything into context up front, judged on context economics and latency tolerance."
  },
  {
    title: "Context lifecycle & effort",
    icon: "♻️",
    body: "Context editing, the memory tool and compaction for long-running agents; reasoning effort allocation; cache breakpoints with stable content before dynamic content."
  },
  {
    title: "Governance got heavier",
    icon: "🛡️",
    body: "Domain 5 rises to 16%. It covers injection through retrieved documents, tool results, MCP servers and third-party Skills; human-in-the-loop gates placed by reversibility; and controls that provide evidence for GDPR/HIPAA obligations."
  }
];

window.DISTRACTORS = [
  {
    key: "correct",
    name: "The Correct Answer",
    icon: "✅",
    desc: "Fixes the root cause, satisfies every stated constraint, and is no bigger than the problem. It often looks less impressive than the others."
  },
  {
    key: "over-engineered",
    name: "The Over-Engineered Answer",
    icon: "🏗️",
    desc: "Technically valid but adds infrastructure, agents or services the scenario never asked for. Watch for 'without adding infrastructure', 'smallest change', 'least operational overhead'."
  },
  {
    key: "symptom-patcher",
    name: "The Symptom Patcher",
    icon: "🩹",
    desc: "Makes the visible symptom less frequent (longer timeouts, more retries, a stronger prompt) but leaves the failure mechanism in place. A prompt instruction is never an enforceable control."
  },
  {
    key: "constraint-violator",
    name: "The Constraint Violator",
    icon: "⛔",
    desc: "Strong architecture that quietly breaks the one constraint in the stem: data residency, auditability, latency ceiling, budget, or 'no new vendors'."
  }
];

window.DISTRACTOR_EXAMPLE = {
  situation: "A hospital network runs a Claude-based discharge-summary assistant on Amazon Bedrock in its own AWS account, inside its HIPAA boundary. Clinicians report that summaries sometimes omit medication changes.",
  constraint: "The fix must ship this sprint without adding new infrastructure.",
  options: [
    { type: "correct", text: "Add the structured medication-change list from the EHR export to the prompt and require it as a mandatory section in the structured output schema, then add an eval check for that section." },
    { type: "over-engineered", text: "Build a multi-agent pipeline where a pharmacist-agent reviews every summary produced by a writer-agent, coordinated by an orchestrator." },
    { type: "symptom-patcher", text: "Add 'IMPORTANT: NEVER omit medication changes' to the system prompt in capital letters." },
    { type: "constraint-violator", text: "Move the workload to a third-party RAG vendor whose medical index is known to improve medication recall." }
  ]
};

window.DOMAINS = [
  {
    id: 1,
    name: "Solution Design & Architecture",
    short: "Design",
    weight: 18,
    color: "#d97757",
    summary: "Turn a business problem into an architecture. Choose the pattern (workflow, agent, augmented LLM, Skills), split the work between Claude and humans, decompose orchestrators and subagents, and pick the deployment surface and agent runtime.",
    cards: [
      {
        front: "Workflow vs. Agent vs. Augmented LLM vs. Skills: what decides it?",
        back: "<b>Augmented LLM</b>: one call enriched with retrieval, tools and memory.<br><b>Workflow</b>: your code runs LLM calls along fixed paths (chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer).<br><b>Agent</b>: the model chooses its own steps and tools in a loop.<br><b>Skills</b>: packaged instructions or scripts loaded only when relevant, reusable across agents.",
        tip: "If the steps are known in advance and identical every run, a workflow beats an agent. Pick an agent only when the path cannot be specified ahead of time and errors can be caught."
      },
      {
        front: "How do you split a process between Claude and humans?",
        back: "Score each step on <b>reversibility</b>, <b>stakes</b> and <b>accountability</b>. Claude takes reversible, low-stakes, high-volume steps. Humans keep irreversible or legally accountable decisions. Collaborative means Claude drafts and a human approves.",
        tip: "Answers that gate every step or no step are almost always wrong. Gate the irreversible step only."
      },
      {
        front: "Where do orchestrator/subagent designs break?",
        back: "<b>Task boundaries</b>: overlap or gaps between subagents.<br><b>Control flow</b>: no owner for retries or partial failures.<br><b>Result synthesis</b>: lost provenance or conflicting results.<br>Subagents have isolated context, so the orchestrator must pass what they need and ask for structured results with sources.",
        tip: "If the stem stresses observability, choose the option that gives each subagent a traceable, structured output contract."
      },
      {
        front: "'Which component fails first?' How do you approach it?",
        back: "Follow the load or trust condition through the pipeline. Look for single synchronous dependencies, shared rate limits, unbounded fan-out, and components that both read untrusted input and hold privileged credentials.",
        tip: "The answer is the first bottleneck under the condition in the stem. That is not always the most obviously weak component."
      },
      {
        front: "Deployment surfaces: Anthropic API vs. Bedrock / Vertex AI / Foundry",
        back: "The <b>Anthropic API</b> gets new features first. On <b>Bedrock</b> and <b>Vertex AI</b> (now \"Claude Models on Google Cloud (Google managed)\"), the cloud provider operates inference inside a boundary where the firm already holds attestations, commitments and IAM, but features follow the cloud's schedule. <b>Foundry</b> bills through Azure, with deployments hosted on Azure or on Anthropic. <b>Claude Platform on AWS</b> and <b>Claude Models on Google Cloud (Anthropic managed)</b> are billed through the cloud, but Anthropic operates them and processes the data.",
        tip: "Zero-data-retention governs how long data is kept, not where it is processed. ZDR never satisfies a residency obligation (official sample item 1)."
      },
      {
        front: "Agent runtimes: who owns the loop, state and sandbox?",
        back: "<b>Messages API loop</b>: you own the loop, state and tools.<br><b>Agent SDK / headless Claude Code</b>: Claude Code's harness and built-in tools, hosted on your infrastructure.<br><b>Claude Managed Agents</b> (beta): a hosted loop with versioned agents, stateful sessions and a sandbox per session. Options include self-hosted sandboxes and fully self-hosted Managed Agents.",
        tip: "As of Dec 5, 2026, Managed Agents runs on the Claude API, Claude Platform on AWS and Google Cloud (Anthropic managed), and since Dec 1 on Bedrock as an AWS-operated beta. It isn't on Foundry or Vertex AI, and it isn't ZDR- or HIPAA-eligible. Expect 'hosted runtime plus a residency constraint' to mean a trade-off."
      },
      {
        front: "Value-based decisions",
        back: "Rank options by measurable business outcome (efficiency, transformation, productivity, solution cost, performance SLAs) under the stated cost or SLA ceiling. Reject any feature that adds cost without moving the stated pillar.",
        tip: "'Most innovative' is not a criterion. Choose the option that moves the stated KPI within the ceiling."
      }
    ]
  },
  {
    id: 2,
    name: "Claude Models, Prompting & Context Engineering",
    short: "Prompting",
    weight: 13,
    color: "#6a9bcc",
    summary: "Choose the model tier, fix underspecified prompts, choose prompting techniques, manage token economics and caching, and allocate reasoning effort and context lifecycle for long-running agents.",
    cards: [
      {
        front: "Model tier selection: the rule",
        back: "Choose the <b>cheapest tier that meets every binding constraint</b>. Haiku: high-volume, latency-sensitive classification, extraction and routing. Sonnet: the best mix of speed and intelligence. Opus: long-running agentic coding and knowledge work, and Anthropic's suggested starting point. Fable: demanding reasoning and long-horizon work. List prices, Dec 2026 (input/output per MTok): Haiku 5.5 $0.10/$0.50 (prompts up to 100k tokens; $0.50/$2.50 above) · Sonnet 5.5 $2/$10 · Opus 5.5 $4/$20 · Fable 5.2 $8/$40.",
        tip: "The exam asks why each rejected tier fails. Name the specific constraint each one breaks. Retention can be one: Fable and Mythos require 30-day retention and aren't available under Legacy ZDR."
      },
      {
        front: "Diagnosing an underspecified system prompt",
        back: "Symptoms: format drift, scope creep, inconsistent tone, guessing on edge cases. Fix by stating role, scope, output format and edge-case behavior, and explain why a rule exists.",
        tip: "Over-constraining is a trap. A rigid template that breaks legitimate variation is the wrong revision."
      },
      {
        front: "Choosing a prompting technique",
        back: "<b>Zero-shot</b> for simple, well-specified tasks. <b>Few-shot</b> for consistent format and style. <b>Native (adaptive) thinking with effort</b> rather than 'think step by step' text on current models. <b>Structured outputs</b> (<code>output_config.format</code> or <code>strict: true</code> tools) when you need a guaranteed schema.",
        tip: "Don't pay for deep reasoning on simple extraction. Current models reject prefill, sampling parameters and (on Opus 5.5, Sonnet 5.5 and Fable 5.2) forced tool_choice. Asking for reasoning in the visible output can trigger a reasoning_extraction refusal."
      },
      {
        front: "Prompt caching essentials",
        back: "Caching is a <b>prefix match</b> in the order tools → system → messages, and any byte change invalidates everything after it. Use automatic caching (one top-level <code>cache_control</code>) or explicit breakpoints, at most <b>4</b>. TTL is 5 min by default (write 1.25× base input) or 1 h (write 2×). Reads cost 0.1× base, but 0.05× on Opus/Sonnet 5.5 and 0.025× on Fable 5.2. The minimum is 512 tokens on current models (up to 4,096 on older ones); shorter prompts silently don't cache. Each breakpoint looks back at most 20 blocks.",
        tip: "Silent invalidators: timestamps in the system prompt, unsorted JSON, a changing tool list, a changed effort or thinking setting. Verify with <code>cache_read_input_tokens</code> or cache diagnostics."
      },
      {
        front: "Stable before dynamic",
        back: "Order content as tool definitions → frozen system prompt → reference documents → conversation history → the per-request question. Put the breakpoint after the last stable block.",
        tip: "If a scenario puts the user's name or a date at the top of the system prompt, that is the cache bug."
      },
      {
        front: "Skills as reusable packaging",
        back: "A Skill is a folder with a <code>SKILL.md</code> (plus optional scripts). Only its name and description sit in context by default; Claude loads the full contents when the task calls for it. Skills keep the base prompt small and stable, which also helps caching, and can be shared across teams and agents.",
        tip: "Skills are progressive disclosure for instructions, as tool search is for tool schemas."
      },
      {
        front: "Reasoning effort",
        back: "<code>output_config.effort</code>: low · medium · high · xhigh · max. The default is high, except medium on Opus 5.5 and Haiku 5.5. Use low for subagents and simple routes, high for complex reasoning, and xhigh for agentic work running over 30 minutes. Effort is soft guidance; <code>max_tokens</code> is the hard cap on thinking plus reply.",
        tip: "Before building a multi-model cascade, try the strongest model at lower effort and measure."
      },
      {
        front: "Context lifecycle: editing vs. compaction vs. memory",
        back: "<b>Context editing</b> clears stale tool results or thinking blocks on the server.<br><b>Compaction</b> (beta) replaces older turns with a summary Claude writes, either on demand or automatically at a token threshold.<br><b>Memory tool</b> (client-side) persists knowledge in files under <code>/memories</code> that you store, across sessions and context resets.",
        tip: "Tool-heavy loop full of stale outputs → editing. A very long conversation that needs continuity → compaction. Knowledge needed in tomorrow's session → memory."
      }
    ]
  },
  {
    id: 3,
    name: "Integration",
    short: "Integration",
    weight: 21,
    color: "#788c5d",
    summary: "The heaviest domain. Covers least-privilege tools, auth posture, retrieval architecture, MCP vs. API vs. agent-to-agent, progressive discovery, monitoring gaps, and reliability controls such as retries, idempotency and fallback.",
    cards: [
      {
        front: "Least privilege for agents and subagents",
        back: "Remove tools the task doesn't need. Scope the rest (read-only, specific resources, specific tenants). Replace a broad tool such as raw SQL with a narrow one such as <code>get_order(id)</code>. Each subagent gets only its own tools. Fewer tools also improves tool-selection accuracy and saves context.",
        tip: "Least privilege bounds the damage from prompt injection, so it is often the answer to security questions too."
      },
      {
        front: "Auth posture red flags",
        back: "Long-lived keys in prompts, context or the sandbox. A shared service account acting for many users (confused deputy, privilege escalation). Tokens broader than the task needs. Mitigations: per-user delegated auth (OAuth), short-lived scoped tokens, secrets kept out of model context (e.g. injected at egress).",
        tip: "If the agent can do more than the requesting user could, that is the escalation path."
      },
      {
        front: "MCP vs. direct API/CLI vs. agent-to-agent",
        back: "<b>MCP</b>: an open standard for exposing tools, resources and prompts to many clients. Choose it for reuse, discoverability and governance. Transports: stdio (local) and Streamable HTTP (remote, OAuth 2.1 with audience-bound tokens). Spec 2026-07-28 is stateless: no session handshake, and state travels as explicit handles.<br><b>Direct API/CLI</b>: one integration, lowest latency, no extra server.<br><b>Agent-to-agent handoff</b>: another autonomous agent owns that domain's state and decisions.",
        tip: "'Used by one service, latency critical' usually means a direct call. 'Many agents and teams reuse it' usually means MCP."
      },
      {
        front: "Progressive discovery vs. monolithic context",
        back: "<b>Progressive</b>: load an index or descriptions first and fetch details on demand (tool search with deferred loading, Skills, file navigation). Better for large catalogs, cheaper, often more accurate, but adds round trips.<br><b>Monolithic</b>: load everything up front. Fewer round trips; best when the context is small and all of it is needed.",
        tip: "Tool search appends schemas rather than swapping them, so the cached prefix survives. Swapping tool lists mid-session breaks the cache."
      },
      {
        front: "Retrieval architecture selection",
        back: "<b>Pre-built RAG</b>: large corpus, high query volume, tight latency.<br><b>Agentic search</b> (grep, search APIs): freshness, multi-hop questions, structured corpora such as code; higher latency.<br><b>Full corpus in context</b>: a small corpus that fits, usually cached; simplest, but the most tokens per call.",
        tip: "Choose by corpus size, freshness and query pattern, not by what's fashionable."
      },
      {
        front: "Contextual retrieval and fallback",
        back: "Prepend chunk-specific context before embedding and BM25 indexing (contextual embeddings plus contextual BM25), then rerank. Anthropic's Contextual Retrieval post (2024) reports the top-20 retrieval failure rate cut by 49%, and by 67% with reranking. Apply metadata filters (tenant, ACL, date) at retrieval time. Fallback: if retrieval confidence is low, broaden to keyword search or say 'not found'.",
        tip: "Access control belongs in retrieval filters, not in a prompt telling the model to ignore other tenants' data."
      },
      {
        front: "Relieving the binding constraint",
        back: "First identify the binding constraint: accuracy or latency. Then choose the change that relieves it at the least cost to the other. Caching often helps both. If latency is binding, cut retrieval depth or tier only if accuracy holds. If accuracy is binding, add reranking, deeper retrieval or more effort.",
        tip: "A distractor will improve the non-binding metric."
      },
      {
        front: "Production reliability controls",
        back: "<b>429 rate limit</b>: honor <code>retry-after</code>, exponential backoff with jitter, queueing.<br><b>529 overloaded / 5xx</b>: retry, then fallback routing. The SDKs already retry twice by default.<br><b>Side-effecting tools</b>: idempotency keys, so a retry returns the original result.<br><b>Refusals</b> (HTTP 200, <code>stop_reason: \"refusal\"</code>): discard partial output; use fallback to another model.<br><b>Async bulk work</b>: the Batch API, 50% cheaper.",
        tip: "Retries plus side effects without idempotency means duplicates (official sample item 2). Longer timeouts only make the race rarer."
      },
      {
        front: "Instrumentation for agentic systems",
        back: "Trace every model call, tool call and subagent with correlation IDs. Log <code>stop_reason</code>, token usage, cache hits and tool errors. Watch for silent failures (200 OK but wrong) with sampled, LLM-graded checks on production traffic and alerts on distribution shifts.",
        tip: "Uptime and latency dashboards do not catch quality regressions. The gap is usually semantic monitoring."
      }
    ]
  },
  {
    id: 4,
    name: "Evaluation, Testing & Optimization",
    short: "Evaluation",
    weight: 17,
    color: "#b07cc6",
    summary: "Cover eval gaps, derive evals from business outcomes, de-bias LLM judges, design sound experiments, isolate root causes from traces, optimize cost and latency, and migrate model versions safely.",
    cards: [
      {
        front: "Evaluation coverage dimensions",
        back: "Accuracy · Groundedness · Latency · Cost · Safety · Security. And the <b>grading target</b>: the final answer, the trajectory (tool calls), or the retrieved context.",
        tip: "If a correct-sounding but unsupported answer shipped, groundedness was missing, not accuracy."
      },
      {
        front: "Deriving evals from the business process",
        back: "Define success from the business outcome (e.g. 'ticket resolved without reopen'), not 'sounds good'. Sample cases from the real deployed distribution, including edge cases. Mix code-graded, LLM-graded and human-graded checks.",
        tip: "A synthetic, happy-path eval set does not cover the deployed distribution."
      },
      {
        front: "LLM-as-judge biases and fixes",
        back: "<b>Position</b>: swap the order and average.<br><b>Verbosity</b>: a rubric that ignores length, or length-controlled comparisons.<br><b>Self-preference</b>: a different judge model, calibrated against human labels.<br><b>Judge drift</b>: pin the judge version and recheck it on a gold set.",
        tip: "Always calibrate the judge against human agreement before trusting it."
      },
      {
        front: "Comparing two configurations properly",
        back: "Same eval set, paired by case. Multiple trials per case to measure run-to-run variance. Change one variable at a time. Report confidence intervals. The trial count is set by variance versus the expected effect size.",
        tip: "A single run of each config cannot separate signal from noise."
      },
      {
        front: "Root-cause isolation from traces",
        back: "<b>Retrieval failure</b>: the right document never reached the context.<br><b>Hallucination</b>: the right context was present but the answer is unsupported.<br><b>Prompt failure</b>: an instruction is consistently ignored or ambiguous.<br><b>Tool/subagent error</b>: an error payload or bad parameters.<br><b>Model mismatch</b>: the task is beyond the tier or effort.",
        tip: "Start with what the model actually saw in its context."
      },
      {
        front: "Cost and latency optimization",
        back: "Find where tokens and time concentrate. A low cache hit rate points to a silent invalidator. Then tune effort, route easy traffic to a smaller tier, cap output length, and send async work to the Batch API (about 50% off).",
        tip: "Every optimization must keep the stated quality floor. Judge cost per completed task, not per request."
      },
      {
        front: "Model version migration",
        back: "Read the deprecation timeline. Run the regression suite on the candidate version, then choose: <b>pin</b> (stable until retirement), <b>re-tune prompts</b>, <b>re-baseline evals</b>, or <b>defer</b>, managing behavioral drift within the timeline.",
        tip: "You can't pin past the retirement date, and you shouldn't migrate without regression evidence."
      }
    ]
  },
  {
    id: 5,
    name: "Governance, Safety & Risk Management",
    short: "Governance",
    weight: 16,
    color: "#c2410c",
    summary: "Place guardrails, close prompt-injection surfaces, rank risks, gate irreversible actions with humans, map compliance obligations to controls, and trace bias to its source.",
    cards: [
      {
        front: "Guardrail placement",
        back: "Put the control on the misuse path, at the input, the output, or the tool-call boundary. Prefer deterministic controls at the tool boundary (allowlists, parameter validation, rate caps) over prompt-only instructions.",
        tip: "The right control closes the misuse path and leaves the legitimate use case working."
      },
      {
        front: "Prompt-injection surfaces",
        back: "Retrieved documents · tool results · MCP server responses · third-party Skills · emails, web pages and tickets. Anything the model reads that an outsider could write.",
        tip: "A risky mix: access to private data + exposure to untrusted content + a way to send data out. Remove one of the three."
      },
      {
        front: "Injection controls that work",
        back: "Least-privilege tools, so injected instructions can't do much. Human approval for sensitive actions. Keep operator instructions in the system channel, separate from untrusted data. Vet and pin MCP servers and Skills. Block exfiltration paths (arbitrary URLs, outbound email).",
        tip: "'Tell the model to ignore instructions in documents' alone is a symptom patch, not a control."
      },
      {
        front: "Risk ranking",
        back: "Categories: attack surface, failure modes, token or quota exhaustion (runaway loops: budgets, max turns), and dependency or supply chain (unpinned MCP servers, third-party Skills). Rank by exposure = likelihood × impact.",
        tip: "An agent with write access that reads untrusted input usually ranks first."
      },
      {
        front: "Human-in-the-loop placement",
        back: "Gate by <b>reversibility and stakes</b>. Put a pre-execution gate on the irreversible step (payments, billing changes, deletions, external sends). Constrain low-risk steps deterministically instead of gating them.",
        tip: "Self-reported model confidence is not a reliable gate for irreversible actions (official sample item 3). Gating everything causes approval fatigue."
      },
      {
        front: "Compliance obligation → control",
        back: "<b>Residency</b>: deployment surface and region. <b>Retention</b>: ZDR or retention configuration. <b>PII</b>: detect and redact before the model and the logs. <b>Auditability</b>: immutable logs of prompts, tool calls and approvals. <b>Multi-tenant</b>: per-tenant isolation of indexes, credentials and caches.",
        tip: "Retention is not residency. GDPR erasure must reach logs, caches and vector stores. HIPAA needs a BAA-covered path for PHI, and HIPAA readiness doesn't cover Claude Code or Managed Agents. Batch, Files, Skills, the MCP connector and Managed Agents aren't ZDR-eligible."
      },
      {
        front: "Bias: find the source",
        back: "<b>Data bias</b>: a skewed corpus or retrieval set, so fix the data. <b>Prompt-framing bias</b>: proxies or leading framing in the prompt, so revise the prompt. <b>Evaluation-design bias</b>: an unrepresentative eval set or biased judge, so fix the eval. Evidence: counterfactual tests that swap only the group attribute.",
        tip: "Choose the mitigation that matches the evidence. Don't retrain or fine-tune when the prompt is the cause."
      }
    ]
  },
  {
    id: 6,
    name: "Stakeholder Communication & Lifecycle",
    short: "Stakeholders",
    weight: 7,
    color: "#0f766e",
    summary: "Spot commitments Claude can't keep, write honest Architecture Decision Records (ADRs), and hand off a system that the receiving team can actually operate.",
    cards: [
      {
        front: "Unsupportable commitments",
        back: "'100% accuracy' · 'never hallucinates' · 'identical output every time' · a p99 latency below what the model plus retrieval can deliver · uptime above the provider SLA with no fallback.",
        tip: "Fix: turn it into a measurable, eval-backed target (e.g. ≥95% on the gold set, monitored), or change the architecture (human review, fallback, caching)."
      },
      {
        front: "A good ADR",
        back: "Context → Decision → Alternatives considered → Consequences → <b>Residual risk</b> and how it is monitored. Write 'eval shows 94% on N cases, monitored weekly', not 'the model will always…'.",
        tip: "Choose the revision that names the stakeholder's constraint and the trade-off accepted for it."
      },
      {
        front: "Handoff package checklist",
        back: "Runbook (rate limits, provider outage, model deprecation, rollback) · dependencies (keys and secret owners, MCP servers, model versions, quotas) · assumptions (traffic profile, data sources) · eval suite and how to run it · dashboards and alerts · escalation contacts · prompt version management.",
        tip: "The missing item is usually whatever blocks the receiving team on their first incident."
      },
      {
        front: "Structured discovery",
        back: "Stakeholders · success metrics · regulatory, latency and cost constraints · data availability and quality · risk tolerance · who owns which decision. Turn each into a measurable requirement.",
        tip: "Ask about data residency and audit needs early. They decide the deployment surface."
      }
    ]
  },
  {
    id: 7,
    name: "Developer Productivity & Operational Enablement",
    short: "Dev Productivity",
    weight: 8,
    color: "#a16207",
    summary: "Package and distribute Claude Code workflows across an organization, configure Claude Code and the Agent SDK safely (including CI), and keep humans accountable for AI-generated code.",
    cards: [
      {
        front: "Claude Code permission modes",
        back: "<b>default</b> (\"Manual\"): prompts for anything not pre-approved.<br><b>acceptEdits</b>: auto-approves file edits and common filesystem commands.<br><b>plan</b>: analysis only; edits wait until you approve the plan.<br><b>auto</b>: a classifier checks each action in the background and blocks risky ones. It's the default starting mode for interactive sessions from v2.1.283.<br><b>dontAsk</b>: anything not pre-approved is denied, never prompted.<br><b>bypassPermissions</b>: everything runs; for isolated containers or VMs only.",
        tip: "Unattended CI usually means dontAsk with an explicit allowlist, or a sandbox. bypassPermissions on a runner with network access and secrets is the wrong answer. Deny rules apply in every mode, and admins can disable bypass and auto mode in managed settings."
      },
      {
        front: "Plugins, marketplaces & managed settings",
        back: "A <b>plugin</b> bundles skills, subagents, hooks and MCP servers into one installable unit. A <b>marketplace</b> (<code>.claude-plugin/marketplace.json</code>) is a catalog of plugins. <b>Managed settings</b> let an organization allowlist or block marketplaces (<code>strictKnownMarketplaces</code>, <code>blockedMarketplaces</code>), force-enable plugins (<code>extraKnownMarketplaces</code> + <code>enabledPlugins</code>), and enforce permission and MCP policy (<code>allowManagedPermissionRulesOnly</code>, <code>allowedMcpServers</code>).",
        tip: "Enforce safety centrally (deny rules, allowed MCP servers, bypass disabled). Leave convenience to teams (skills, commands)."
      },
      {
        front: "Hooks vs. CLAUDE.md",
        back: "<b>Hooks</b> are handlers (command, http, mcp_tool, prompt or agent) run at lifecycle events (e.g. PreToolUse, PostToolUse, Stop). They are deterministic: block a dangerous command, run the formatter or tests after an edit. <b>CLAUDE.md</b> holds project instructions the model reads; it is advisory.",
        tip: "'Must always happen' means a hook. 'Should know about' means CLAUDE.md."
      },
      {
        front: "Subagent definitions",
        back: "Markdown files with frontmatter (e.g. in <code>.claude/agents/</code>), each with its own system prompt, tool restrictions and model choice. Each runs in an isolated context window, so the main thread stays clean.",
        tip: "Give a subagent read-only tools when its job is review or research."
      },
      {
        front: "Headless / CI operation",
        back: "Run non-interactively (<code>claude -p</code>, Agent SDK) with a narrow allowed-tools list, no interactive prompts, credentials scoped to the job, and output in structured form for the pipeline.",
        tip: "In CI, anything that would prompt must be pre-decided: allowed or denied."
      },
      {
        front: "Accountability for AI-generated code",
        back: "A named human owner reviews and approves every merge (branch protection or required reviewers). CI tests and security scans gate merges. Attribution makes AI involvement visible.",
        tip: "'A second AI reviews the first AI's code' does not keep human ownership. Choose the required human approval."
      }
    ]
  }
];

// Section-by-section summary of the official Exam Guide v1.1 (paraphrased; read the official PDF before booking).
window.EXAM_GUIDE = [
  {
    id: "about",
    title: "1. About this certification",
    html: "<p>CCAR-P confirms that you can design, build and deliver production-grade AI solutions with Claude <b>as the architect</b>. It assumes the full scope of the Foundations credential (CCAR-F) and is meant for people who own the whole lifecycle of a Claude solution:</p><ul><li>designing and prototyping solutions: choosing models, architectures, deployment surfaces and API patterns per use case;</li><li>building them: engineering prompts and context, and integrating Claude through APIs, orchestration tools and data pipelines;</li><li>ensuring quality through evaluation, monitoring and observability;</li><li>building security, compliance and governance into the design;</li><li>communicating architectural decisions to stakeholders.</li></ul>"
  },
  {
    id: "purpose",
    title: "2. Purpose and value of the credential",
    html: "<p>It gives employers, clients and teams an independent check that you can turn business requirements into scalable, secure, reliable Claude architectures. Holders can show they are able to:</p><ul><li>Design end-to-end enterprise Claude architectures (reference architectures, integration patterns, feasibility scoping under regulatory, security and cost constraints) and lead design decisions through to deployment</li><li>Select appropriate models, architectures, deployment surfaces and API patterns for specific use cases</li><li>Implement prompt engineering and context strategies to guide model behavior</li><li>Integrate Claude into production systems using APIs, orchestration tools and data pipelines</li><li>Apply evaluation, monitoring and observability practices to ensure solution quality</li><li>Incorporate security, compliance and governance into system design</li><li>Collaborate with cross-functional stakeholders and communicate architectural decisions</li></ul>"
  },
  {
    id: "audience",
    title: "3. Intended audience",
    html: "<p><b>Who:</b> mid- to senior-level solution architects, AI/ML engineers, technical leads and senior software engineers who work where business requirements meet technical implementation.</p><p><b>Typical background:</b> 3+ years in systems architecture or platform engineering; at least 6 months of hands-on Claude experience in production; a strong grounding in modular design, separation of concerns and scalability.</p><p><b>What they do:</b> own or significantly contribute to the full lifecycle from discovery to operation, covering model selection, prompt engineering, tool and agent orchestration, context management, defenses against attacks, compliance and governance. They lead architecture decisions; advise clients or internal teams; brief security, legal and executive stakeholders on attack surface and risk; debug complex systems; analyze logs; review code and architecture diagrams; and guide teams into production. Industries: financial services, healthcare, retail, technology, education, government.</p><p><b>Tools they use daily:</b> the Claude Developer Platform, Agent Skills, Claude Code and the Claude Agent SDK, the Model Context Protocol, and Claude Managed Agents. They understand how the Anthropic API differs from Amazon Bedrock, Google Vertex AI and Microsoft Foundry. They are comfortable with production cloud, regulated enterprises with data residency and audit obligations, multi-tenant SaaS, CI/CD, retrieval infrastructure, observability and evaluation tooling, and enterprise identity and secrets management.</p>"
  },
  {
    id: "details",
    title: "4. Exam details at a glance",
    table: [
      ["Credential", "Claude Certified Architect – Professional"],
      ["Exam code", "CCAR-P"],
      ["Number of items", "70: 60 scored + 10 unscored. Unscored items are not identified and do not affect your score."],
      ["Item format", "Scenario-based multiple-choice. Each item states how many responses to select."],
      ["Time limit", "120 minutes"],
      ["Delivery", "Proctored: online proctored and/or test center, per program policy"],
      ["Prerequisites", "None. CCAR-F is recommended preparation but not required; the credential is awarded on exam performance alone."],
      ["Passing score", "Scaled score of 720 on a 100–1,000 scale"],
      ["Exam fee", "$175 USD"],
      ["Validity period", "12 months from the date the credential is awarded"],
      ["Result reporting", "Pass/fail with a scaled score (100–1,000), plus percent correct by domain"]
    ]
  },
  {
    id: "blueprint",
    title: "5. Exam content outline (blueprint)",
    html: "<p>Seven domains with approximate weights of the <b>scored</b> items: D1 Solution Design and Architecture 18% · D2 Claude Models, Prompting, and Context Engineering 13% · D3 Integration 21% · D4 Evaluation, Testing, and Optimization 17% · D5 Governance, Safety, and Risk Management 16% · D6 Stakeholder Communication and Lifecycle Management 7% · D7 Developer Productivity and Operational Enablement 8%. Weights come from a job-task analysis and content-validation surveys. Every objective in the blueprint is a lesson in the <a href=\"#/learn\">Curriculum</a>.</p>"
  },
  {
    id: "prepare",
    title: "6. How to prepare",
    html: "<p>No single course is required, and no resource guarantees a pass. The guide recommends:</p><ul><li>Studying the blueprint and self-assessing against each objective</li><li>Reviewing the CCAR-F exam guide, whose scope is assumed knowledge</li><li>Reviewing official Anthropic documentation for the Claude Developer Platform, Agent Skills, Claude Code and the Agent SDK, Claude Managed Agents and MCP, and the feature-availability and data-handling differences across the Anthropic API, Bedrock, Vertex AI and Foundry</li><li>Designing and delivering at least one end-to-end Claude solution in production: model and surface selection, prompt and context engineering, retrieval or tool integration, an evaluation suite, observability, and layered guardrails</li><li>Practicing the Professional skills: evaluating architectures and orchestrator/subagent decompositions against constraints; diagnosing prompt, retrieval and tool failures from logs and traces; calibrating LLM-as-judge evaluators against human review; choosing reliability and security controls for integrations; placing guardrails and human-in-the-loop gates by reversibility and stakes; mapping compliance obligations to controls; reviewing requirements, decision records and handoff packages for gaps</li><li>Practicing on artifacts produced by others (architecture diagrams, configuration files, logs and traces, evaluation results, code), because exam scenarios present them</li><li>Working through the guide's sample questions</li></ul>"
  },
  {
    id: "samples",
    title: "7. What the official sample items teach",
    html: "<p>The guide includes three illustrative items (not from the live bank). The reasoning patterns they model:</p><ul><li><b>Domain 1 (residency vs. hosted runtime):</b> a residency obligation backed by existing attestations is a hard constraint. Choose the cloud surface that satisfies it and accept its trade-offs: feature lag and owning the agent runtime and session state. Zero-data-retention governs <i>how long</i> data is held, not <i>where</i> it is processed. An option claiming 'no trade-off' should be rejected.</li><li><b>Domain 3 (duplicate payments after retries):</b> when a side-effecting tool executed but the client timed out and retried, the fix is an <b>idempotency key</b>. Tuning timeouts or retry counts only makes the race rarer, batch processing doesn't fit synchronous side effects, and a prompt instruction cannot control a retry that happens in the client wrapper.</li><li><b>Domain 5 (approval gates everywhere):</b> gates belong where <b>reversibility and stakes</b> demand them, here an immediate, unrecoverable billing charge. Read-only steps need no gate, a reversible and auditable update can run, and outbound email can be constrained deterministically. Post-execution review can't stop an irreversible charge, and self-reported confidence is not a deterministic control.</li></ul>"
  },
  {
    id: "scoring",
    title: "8. How the exam is scored",
    html: "<ul><li><b>Criterion-referenced:</b> you are measured against a fixed performance standard, not against other candidates.</li><li><b>Passing standard:</b> set by a formal standard-setting study in which subject-matter experts judge what a minimally qualified candidate should achieve. The scaled range is 100–1,000 and the cut score is 720.</li><li><b>Unscored items:</b> each form contains a small number of unscored items being trialled for future forms. They are not identified and are mixed in with scored items, so give every item your full effort and allow time for all of them.</li><li><b>Result reporting:</b> pass/fail plus a scaled score, and percent correct per domain. The domain percentages are for feedback only; pass/fail depends on the total scaled score.</li></ul>"
  },
  {
    id: "registration",
    title: "9. Registration and scheduling",
    html: "<p>Registration runs through the <b>Anthropic Partner Academy</b> and <b>Pearson</b>:</p><ol><li>Open your certification page on the Anthropic Partner Academy and review the exam details.</li><li>Download the Exam Guide; review the Certification Terms and Conditions and the Certification Exam Policy.</li><li>Click Register, confirm your exam and exam profile, then select Continue to Pearson.</li><li>At Pearson, choose online proctoring or a test center, pick a date and time, and check out. The price reflects any partner discount.</li><li>If already registered, use Go to my Pearson account to schedule, take your exam, or view results and receipts.</li><li><b>Changes:</b> OnVUE (online) exams can be cancelled or rescheduled up to <b>1 hour</b> before the appointment, test-center exams up to <b>48 hours</b> before. Later changes forfeit the fee. Rescheduling keeps your price, including any discount. Cancelling triggers an automatic refund of what you paid at Pearson checkout, within 7–10 business days. If you paid through the Partner Academy before 8 a.m. PT on November 12, 2026, Anthropic refunds you after you cancel, which can take a few extra days. If a refund hasn't arrived after 10 business days, email certifications-support@anthropic.com.</li></ol>"
  },
  {
    id: "policies",
    title: "10. Exam policies",
    html: "<ul><li><b>Identification:</b> bring valid, unexpired, government-issued photo ID whose name exactly matches your registration. Correct your name in your Partner Academy exam profile before scheduling. OnVUE updates sync in near real time; test-center updates sync once a day, so update at least 24 hours ahead. You can change your name yourself once; it locks when you confirm your profile, and later changes go through certifications-support@anthropic.com.</li><li><b>Accommodations:</b> reasonable accommodations are available for documented disabilities or needs. Request them through Pearson (pearsonvue.com/us/en/test-takers/accommodations) and get them approved <i>before</i> you schedule.</li><li><b>Retakes:</b> waits grow with each failed attempt: 14 days after the 1st, 30 after the 2nd, 90 after the 3rd. Maximum 4 attempts per exam in a rolling 12 months. Limits are per exam. The fee applies to every attempt.</li><li><b>No-show or late arrival:</b> missing the exam or arriving after the late-arrival window forfeits the fee, and you must re-register.</li></ul>"
  },
  {
    id: "conduct",
    title: "11. Exam-day experience and rules of conduct",
    html: "<ul><li>Stay in view of the proctor and webcam for the whole session (online).</li><li>Keep your workspace clear of notes, books, phones, second monitors and other materials.</li><li>Don't communicate with anyone during the exam.</li><li>Don't capture, copy, photograph or reproduce any exam content.</li><li><b>Prohibited:</b> mobile phones, smart watches, smart glasses, headphones, study materials and recording devices. Any permitted items (such as proctor-provided scratch paper) are specified by Pearson.</li><li><b>Misconduct</b> (cheating, accessing prohibited resources, disclosing content) can invalidate your result, revoke your credentials and/or ban you from future exams.</li></ul>"
  },
  {
    id: "nda",
    title: "12. Confidentiality and non-disclosure",
    html: "<p>Before the exam begins you must accept an NDA: all exam content (questions, options, scenarios) is Anthropic's confidential property and may not be disclosed, reproduced or distributed. If you decline, the session ends and <b>no refund</b> is issued.</p>"
  },
  {
    id: "recert",
    title: "13. Credential maintenance and recertification",
    html: "<ul><li>Valid for <b>12 months</b> from award, because the technology changes quickly.</li><li><b>On-time renewal:</b> review what has changed and complete a <b>free, non-proctored</b> assessment on the Anthropic Partner Academy.</li><li><b>If it lapses:</b> retake the full exam at the full fee.</li><li>If exam content changes significantly, Anthropic may require the full exam instead of the renewal assessment.</li><li>Holders remain bound by the rules of conduct.</li></ul>"
  },
  {
    id: "support",
    title: "14. Candidate support, appeals and privacy",
    html: "<ul><li><b>certifications-support@anthropic.com:</b> trouble signing in or reaching Pearson, an exam missing from your Pearson account, a missing partner discount, or profile details you can't change.</li><li><b>Pearson support</b> (pearsonvue.com/us/en/anthropic.html): exam-day problems, other checkout issues, scheduling, rescheduling, cancelling, accommodations and results.</li><li><b>Appeals:</b> within 14 days of being notified of a decision, or within 14 days of your exam date for a result concern, submitted to Pearson support. The standard-setting outcome and the content of individual items cannot be appealed.</li><li><b>Privacy:</b> registration and testing data are handled under Anthropic's and Pearson's privacy policies and applicable data-protection law.</li></ul>"
  },
  {
    id: "versions",
    title: "15. Document control",
    html: "<p>Read the official PDF on <a href=\"https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional\" target=\"_blank\" rel=\"noopener\">Anthropic Academy</a>: <a href=\"" + window.EXAM_FACTS.guideUrl + "\" target=\"_blank\" rel=\"noopener\">CCAR-P Exam Guide v1.1, effective Dec 7, 2026</a>. Its document control lists v1.0 (July 2026, initial publication) and v1.1 (December 2026, revised objectives, descriptions and sample items). The earlier 63-item guide, still linked on the same page, also calls itself v1.1, dated November 2026 for registration and support updates. Check the effective date, not only the version number.</p>",
    table: [["v1.0 · July 2026", "Initial publication"], ["v1.1 · December 2026", "Revised objectives, descriptions and sample items (effective Dec 7, 2026)"]]
  }
];
