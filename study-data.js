// Study content for the CCAR-P portal.
// Objectives are taken from the official "Claude Certified Architect – Professional Exam Guide",
// v1.1, effective December 7, 2026. Flashcards are study notes written for this portal.

window.EXAM_FACTS = {
  code: "CCAR-P",
  guideVersion: "Exam Guide v1.1 · effective December 7, 2026",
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

// v1.0 weights are as reported by third-party study site aicertguides.com (Exam Guide v1.0, July 2026);
// v1.1 weights are from the official v1.1 guide.
window.WEIGHT_CHANGES = {
  v10: { items: "63", source: "Exam Guide v1.0 (July 2026), as reported by aicertguides.com" },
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
    objectives: [
      ["Task Delegation Between Claude and Humans", "Decide which parts of a business process go to Claude, which stay with humans, and which are shared, and justify each choice by reversibility, stakes and accountability."],
      ["End-to-End Architecture Evaluation", "Check whether an input → processing → output → feedback architecture meets its scalability, maintainability and access-control requirements, and find the component that fails first."],
      ["Architectural Pattern Selection", "Choose a workflow, agentic, augmented-LLM or Skills-based pattern under stated reuse, governance and risk constraints, and justify where it draws the delegation boundary."],
      ["Orchestrator and Subagent Decomposition", "Find where task boundaries, control flow or result synthesis will fail, judged against the stated observability and error-recovery requirements."],
      ["Value-Based Architectural Decisions", "Pick the option with the best measurable business outcome under a cost or SLA ceiling (efficiency, transformation, productivity, solution cost, performance SLAs)."],
      ["Deployment Surface and Agent Runtime Selection", "Choose the Anthropic API, Bedrock, Vertex AI or Foundry, then a Messages API loop, self-hosted Agent SDK or headless Claude Code, or Managed Agents. Justify the latency, feature, hosting, session-state, sandboxing and custody trade-offs."]
    ],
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
        back: "The <b>Anthropic API</b> gets new features first. <b>Cloud marketplace surfaces</b> keep inference inside a cloud boundary where the firm already holds attestations, uses its commitments and IAM, but features can lag the first-party API.",
        tip: "Zero-data-retention governs how long data is kept, not where it is processed. ZDR never satisfies a residency obligation (official sample item 1)."
      },
      {
        front: "Agent runtimes: who owns the loop, state and sandbox?",
        back: "<b>Messages API loop</b>: you own the loop, state and tools.<br><b>Agent SDK / headless Claude Code</b>: Claude Code's harness and built-in tools, hosted on your infrastructure.<br><b>Claude Managed Agents</b>: Anthropic runs the loop and a per-session sandbox container, with versioned agent configs.",
        tip: "Per Anthropic's developer docs (Nov 2026), Managed Agents is not offered on Bedrock, Vertex or Foundry and is not currently ZDR or HIPAA-BAA eligible. Check the current status, but expect 'hosted runtime plus a residency constraint' to mean a trade-off."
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
    objectives: [
      ["Model Tier Selection", "Select the tier that satisfies all binding latency, cost and quality constraints, and say why each rejected tier fails."],
      ["System Prompt Diagnosis and Revision", "Find the underspecification behind degraded or inconsistent output, and choose the revision that constrains scope, format and behavior without over-constraining."],
      ["Prompting Technique Selection", "Zero-shot, few-shot, prompted reasoning vs. native thinking, structured output: fix the observed failure without unnecessary token cost."],
      ["Context Composition and Token Economics", "Analyze context composition and caching against a token budget and call volume to find savings without losing task-relevant information."],
      ["Cache Breakpoints and Reusable Packaging", "Put stable content before dynamic content and use modular or Skill-based packaging to maximize reuse."],
      ["Reasoning Effort and Context Lifecycle", "Allocate effort and choose context editing, the memory tool or compaction for long-running agents."]
    ],
    cards: [
      {
        front: "Model tier selection: the rule",
        back: "Choose the <b>cheapest tier that meets every binding constraint</b>. Haiku: high-volume, latency-sensitive classification and extraction. Sonnet: a balance for everyday coding and agents. Opus: complex reasoning and long agentic work. Fable: the most capable tier. List prices as of Nov 2026 (input/output per MTok): Haiku 5.5 $0.10/$0.50 · Sonnet 5.5 $2/$10 · Opus 5.5 $4/$20 · Fable 5.2 $8/$40.",
        tip: "The exam asks why each rejected tier fails. Name the specific constraint each one breaks."
      },
      {
        front: "Diagnosing an underspecified system prompt",
        back: "Symptoms: format drift, scope creep, inconsistent tone, guessing on edge cases. Fix by stating role, scope, output format and edge-case behavior, and explain why a rule exists.",
        tip: "Over-constraining is a trap. A rigid template that breaks legitimate variation is the wrong revision."
      },
      {
        front: "Choosing a prompting technique",
        back: "<b>Zero-shot</b> for simple, well-specified tasks. <b>Few-shot</b> for consistent format and style. <b>Native (adaptive) thinking with effort</b> rather than 'think step by step' text on current models. <b>Structured outputs</b> (JSON schema or strict tools) when you need a guaranteed schema.",
        tip: "Don't pay for deep reasoning on simple extraction. Match the technique to the failure you observed."
      },
      {
        front: "Prompt caching essentials",
        back: "Caching is a <b>prefix match</b> in the order tools → system → messages, and any byte change invalidates everything after it. Max <b>4 breakpoints</b>. TTL is 5 min by default (write ≈1.25× base input) or 1 h (write ≈2×). Reads ≈0.1× base, lower on some newest models. The minimum cacheable prefix is model-dependent (≈512–4,096 tokens); shorter prefixes silently do not cache.",
        tip: "Silent invalidators: timestamps in the system prompt, unsorted JSON, a changing tool list. Verify with <code>cache_read_input_tokens</code>."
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
        back: "<code>output_config.effort</code>: low · medium · high · xhigh · max. Use low for subagents and simple routes, high or above for intelligence-sensitive or long-horizon agentic work. Effort is the first quality-for-cost lever after free wins such as caching.",
        tip: "Before building a multi-model cascade, try the strongest model at lower effort and measure."
      },
      {
        front: "Context lifecycle: editing vs. compaction vs. memory",
        back: "<b>Context editing</b> clears stale tool results or thinking blocks.<br><b>Compaction</b> summarizes earlier context on the server as it nears a threshold.<br><b>Memory tool</b> persists knowledge in files you control, across sessions and context resets.",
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
    objectives: [
      ["Least-Privilege Tool Configuration", "Decide which tool connections to remove, scope down, or replace with a context-efficient access pattern."],
      ["Authentication and Authorization Posture", "Find credential exposure and privilege-escalation risks, and specify the mitigation for each."],
      ["Relieving the Binding Performance Constraint", "Choose the change (retrieval depth, model tier, caching, call pattern) that relieves the binding constraint at the least cost to the other."],
      ["Instrumentation and Monitoring Gaps", "Find why a failure went undetected and choose the monitoring that would have caught it."],
      ["Retrieval Architecture Selection", "Choose a pre-built RAG pipeline, agentic search, or full-corpus context. When indexing, specify contextual retrieval and fallback."],
      ["Connection Mechanism Selection", "Choose MCP, a direct API/CLI call or an agent-to-agent handoff based on latency, security and statefulness."],
      ["Progressive Discovery vs. Monolithic Context Loading", "Choose the strategy whose context economics fit the workload's context demands and latency tolerance."],
      ["Production Reliability Controls", "Rate-limit handling, retry and backoff, idempotency for side-effecting tools, fallback routing, without introducing duplicate effects."]
    ],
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
        back: "<b>MCP</b>: an open standard for exposing tools, resources and prompts to many clients. Choose it for reuse, discoverability and governance. Transports: stdio (local) and Streamable HTTP (remote).<br><b>Direct API/CLI</b>: one integration, lowest latency, no extra server.<br><b>Agent-to-agent handoff</b>: another autonomous agent owns that domain's state and decisions.",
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
        back: "<b>429 rate limit</b>: honor <code>retry-after</code>, exponential backoff with jitter, queueing.<br><b>Overload / 5xx</b>: retry, then fallback routing.<br><b>Side-effecting tools</b>: idempotency keys, so a retry returns the original result.<br><b>Async bulk work</b>: the Batch API, about 50% cheaper.",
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
    objectives: [
      ["Evaluation Coverage Gaps", "Find the missing metric dimension (accuracy, groundedness, latency, cost, safety, security) or grading target that let a failure reach production."],
      ["Deriving Evaluations from Business Processes", "Derive the success criterion from the business outcome, and choose test methods that cover the deployed distribution."],
      ["LLM-as-Judge Design and Bias", "Correct position, verbosity, self-preference or judge-drift bias when judge results disagree with human review."],
      ["Experimental Design for Configuration Comparison", "Compare two configurations within a stated sample and cost budget, including enough trials per case to separate the effect from run-to-run variance."],
      ["Root-Cause Isolation from Logs and Traces", "Tell apart prompt failure, retrieval failure, hallucination, tool or subagent error, and model mismatch, and specify the fix."],
      ["Cost and Latency Optimization", "Use telemetry, including cache hit rates, to find where spend concentrates, and optimize without breaching the quality floor."],
      ["Model Version Migration", "Choose pin, re-tune, re-baseline or defer, based on the deprecation timeline and regression results."]
    ],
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
    objectives: [
      ["Guardrail Placement", "Choose the control that closes a described misuse path without degrading the stated legitimate use case."],
      ["Prompt Injection Surface and Controls", "Keep untrusted content from retrieved documents, tool results, MCP server responses and third-party Skills from being treated as instruction."],
      ["Risk Assessment and Ranking", "Rank attack surface, failure modes, token and quota exhaustion, and dependency or supply-chain risk by exposure."],
      ["Human-in-the-Loop Checkpoints", "Gate irreversible or high-stakes actions without stalling acceptable-risk paths."],
      ["Architectural Controls for Compliance Obligations", "Data residency and deployment surface, retention and ZDR, PII redaction, audit logging, tenant isolation: choose the set that provides evidence for the obligation."],
      ["Bias Source Identification and Mitigation", "Tell data bias from prompt-framing bias and evaluation-design bias, and mitigate at the source."]
    ],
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
        tip: "Retention is not residency. GDPR erasure must reach logs, caches and vector stores. HIPAA needs a BAA-covered path for PHI."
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
    objectives: [
      ["Unsupportable Commitments in Requirements and SLAs", "Find a commitment the architecture cannot meet and specify the clarification or change that resolves it."],
      ["Architecture Decision Records", "Revise the ADR so the trade-off and residual risk are explicit, without overstating certainty about model behavior."],
      ["Operational Handoff Completeness", "Find the missing assumption, dependency or runbook element, and the documentation that closes the gap."]
    ],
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
    objectives: [
      ["Packaging and Distributing Claude Code Workflows", "Package plugins (skills, hooks, subagents, commands, MCP configuration), distribute them through marketplaces and managed settings, and decide which controls are central and which belong to teams."],
      ["Agent SDK and Claude Code Configuration", "Configure permission modes, hooks, subagent definitions and headless or CI operation within safety and automation guardrails."],
      ["Accountability for AI-Generated Code", "Find the control that keeps human ownership of AI-generated code."]
    ],
    cards: [
      {
        front: "Claude Code permission modes",
        back: "<b>default</b>: prompts for anything not pre-approved.<br><b>acceptEdits</b>: auto-approves file edits and common filesystem commands.<br><b>plan</b>: read-only analysis, no changes.<br><b>auto</b>: a classifier checks each action in the background and blocks risky ones.<br><b>dontAsk</b>: anything not pre-approved is denied, never prompted.<br><b>bypassPermissions</b>: everything runs; for isolated containers or VMs only.",
        tip: "Unattended CI usually means dontAsk with an explicit allowlist, or a sandbox. bypassPermissions on a runner with network access and secrets is the wrong answer. Admins can disable bypass mode in managed settings."
      },
      {
        front: "Plugins, marketplaces & managed settings",
        back: "A <b>plugin</b> bundles skills, subagents, hooks and MCP servers into one installable unit. A <b>marketplace</b> (<code>.claude-plugin/marketplace.json</code>) is a catalog of plugins. <b>Managed settings</b> let an organization allowlist or block marketplaces, force-install plugins and enforce permission policy.",
        tip: "Enforce safety centrally (deny rules, allowed MCP servers, bypass disabled). Leave convenience to teams (skills, commands)."
      },
      {
        front: "Hooks vs. CLAUDE.md",
        back: "<b>Hooks</b> are commands run at lifecycle events (e.g. PreToolUse, PostToolUse). They are deterministic: block a dangerous command, run the formatter or tests after an edit. <b>CLAUDE.md</b> holds project instructions the model reads; it is advisory.",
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
