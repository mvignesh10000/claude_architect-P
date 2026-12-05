// Domain 1: Solution Design & Architecture (18%). Lesson fields are documented in README.md.
(window.LESSONS = window.LESSONS || []).push(
  {
    id: "1.1",
    domain: 1,
    title: "Task Delegation Between Claude and Humans",
    objective: "Determining which components of a described business process should be delegated to Claude, retained by humans, or handled collaboratively, and justifying each assignment against reversibility, stakes, and accountability.",
    intro: `Every scenario in this objective is a business process broken into steps. Your job is to put each step in one of three buckets (<b>Claude</b>, <b>human</b>, or <b>collaborative</b>) and justify the placement with three tests: <b>reversibility</b>, <b>stakes</b> and <b>accountability</b>. This is also where business problems are translated into Claude solutions: find the high-volume judgment work Claude can absorb, and keep the decisions a person must answer for.`,
    know: [
      { h: "The three tests", html: `<table><thead><tr><th>Test</th><th>Ask</th><th>Pushes toward</th></tr></thead><tbody>
        <tr><td>Reversibility</td><td>Can the action be undone cheaply if wrong?</td><td>Reversible → Claude; irreversible → human gate</td></tr>
        <tr><td>Stakes</td><td>What does an error cost: money, safety, legal exposure, reputation?</td><td>Low → Claude; high → human or collaborative</td></tr>
        <tr><td>Accountability</td><td>Must a named person answer for this decision (regulation, policy, contract)?</td><td>Yes → the human decides, and Claude prepares the evidence</td></tr></tbody></table>` },
      { h: "The three buckets", html: `<ul><li><b>Claude (autonomous):</b> reversible, low-stakes, high-volume work such as reading, extracting, classifying, matching, drafting internal notes, or querying read-only systems.</li><li><b>Collaborative:</b> Claude drafts, a human approves or edits. Use this for external communications, recommendations and mid-stakes changes.</li><li><b>Human (retained):</b> irreversible or accountable decisions such as payments above a threshold, clinical or legal judgments, hiring decisions and production data deletion. Claude can still speed these up by preparing an evidence pack.</li></ul>` },
      { h: "Translating the business problem", html: `<p>Before delegating, restate the problem as a measurable outcome (for example 'cut claim handling time 40% without raising reopen rate'). Then map the process, mark each step's volume and error cost, and delegate where volume is high and error cost is containable. Value comes from the steps you hand to Claude; risk is controlled by the steps you keep.</p>` }
    ],
    example: { title: "Worked example: insurance claims intake", html: `<ol><li>Read the claim form and attachments: <b>Claude</b> (read-only, reversible).</li><li>Extract fields and check policy coverage: <b>Claude</b>, with deterministic validation of the extracted fields.</li><li>Draft the customer acknowledgement: <b>collaborative</b> at first (external send), moving to Claude once eval evidence shows quality is stable.</li><li>Approve payouts above $10k: <b>human</b> (irreversible, accountable). Claude attaches a summary of the evidence.</li></ol>` },
    inExam: `Look for the one step that is irreversible or carries accountability, and gate only that one. Answers that gate <i>every</i> step (approval fatigue, no value delivered) or <i>no</i> step (unacceptable risk) are almost always distractors.`,
    traps: [
      { t: "Delegating by model confidence", d: "Letting Claude decide when its self-reported confidence is high. Confidence is not a deterministic control and does not transfer accountability." },
      { t: "Human everywhere", d: "Keeping humans on every step looks safe, but it fails the stated business goal (cycle time, cost)." },
      { t: "After-the-fact review for irreversible steps", d: "Reviewing an audit log later can't undo a payment or a deletion." }
    ],
    rules: [
      ["Step is read-only or easily reversed", "Delegate to Claude, with logging"],
      ["External communication or mid-stakes change", "Collaborative: Claude drafts, human approves (relax once evals justify it)"],
      ["Irreversible, high-stakes or legally accountable", "Human decides; Claude prepares the evidence pack"]
    ],
    terms: [
      ["Reversibility", "How cheaply and completely an action can be undone. The primary driver of where to place a human gate."],
      ["Collaborative delegation", "Claude produces a draft or recommendation and a human approves, edits or rejects it before it takes effect."],
      ["Evidence pack", "A Claude-prepared summary of the inputs, checks and anomalies that speeds up a human's accountable decision."]
    ],
    check: {
      q: "A bank automates mortgage-document review: read documents, extract income figures, flag inconsistencies, decide loan approval, and email the decision letter. Regulators hold the credit officer accountable for approval. Which delegation is best?",
      options: [
        "Claude performs all steps; credit officers audit a 10% sample weekly.",
        "Claude reads, extracts and flags autonomously; the credit officer decides approval using a Claude-prepared summary; decision letters are Claude-drafted and released after the officer's decision.",
        "Credit officers perform every step; Claude is used only for OCR.",
        "Claude approves loans when its confidence exceeds 98% and escalates the rest."
      ],
      answer: 1,
      why: "Reading, extracting and flagging are high-volume and reversible, so they go to Claude. Approval is accountable by regulation, so it stays human, made faster by the summary. The letter follows the human decision. Sampling (A) moves accountability to after the fact, C delivers almost no value, and D delegates an accountable decision to a confidence score."
    },
    exercise: {
      title: "Delegation matrix",
      minutes: 20,
      steps: [
        ["Pick a real process from your work and list 5–8 steps.", "The exam presents processes as step lists; practice decomposing them yourself.", "A numbered list of steps with their inputs and outputs."],
        ["Score each step 1–3 on reversibility, stakes and accountability.", "Explicit scores make the bucket choice defensible.", "A 3-column score table."],
        ["Assign each step to Claude, collaborative or human, and write a one-line justification.", "Exam options differ mainly in where the gate sits.", "Exactly the irreversible or accountable steps are gated."]
      ]
    },
    sources: [
      ["Building effective agents (Anthropic)", "https://www.anthropic.com/research/building-effective-agents"],
      ["Use case guides", "https://platform.claude.com/docs/en/about-claude/use-case-guides/overview"],
      ["Managed Agents permission policies (always_ask gates)", "https://platform.claude.com/docs/en/managed-agents/permission-policies"]
    ]
  },
  {
    id: "1.2",
    domain: 1,
    title: "End-to-End Architecture Evaluation",
    objective: "Evaluating whether a proposed end-to-end architecture (input, processing, output, feedback) satisfies stated scalability, maintainability, and access-control requirements, and identifying the component that fails first under a specified load or trust condition.",
    intro: `You'll be shown an architecture, often as a diagram or a component list. Walk it as <b>input → processing → output → feedback</b>, check it against the stated requirements, and name the <b>first component to fail</b> under the condition in the stem: a load spike, or an untrusted input.`,
    know: [
      { h: "Walk the four stages", html: `<table><thead><tr><th>Stage</th><th>What to check</th></tr></thead><tbody>
        <tr><td>Input</td><td>Who or what can send content? Is it authenticated, validated, size-limited? Is untrusted content separated from instructions?</td></tr>
        <tr><td>Processing</td><td>Model calls, retrieval, tools. Look for rate limits, concurrency, fan-out per request, shared quotas, and privileges held while reading untrusted data.</td></tr>
        <tr><td>Output</td><td>Validation (schema, policy), where outputs go, side effects, and who can see them.</td></tr>
        <tr><td>Feedback</td><td>How outcomes are captured (ratings, corrections, eval sampling) and fed back into prompts and evals. If this stage is missing, quality can't improve.</td></tr></tbody></table>` },
      { h: "Finding what fails first under load", html: `<ul><li>Multiply: <b>concurrency × calls per request</b> against each dependency's hard limit.</li><li>Fixed, shared limits fail before autoscaling ones: a third-party API quota, a legacy database's connection pool, or an org-level token-per-minute limit.</li><li>Synchronous chains add up their latencies: the slowest synchronous hop sets the p95.</li></ul>` },
      { h: "Finding what fails first under a trust condition", html: `<p>For 'a malicious user uploads a document' or 'a compromised MCP server', trace where untrusted content enters the context and which privileged tools are reachable from there. The first component to fail is the one that reads untrusted input <b>and</b> holds credentials or write access.</p>` },
      { h: "Maintainability and access control", html: `<ul><li>Maintainability: prompts versioned like code, tools behind stable interfaces, evals in CI, and model version pinned and configurable.</li><li>Access control: enforce it at the data layer (row-level security, retrieval filters, per-user tokens), never only in the prompt.</li></ul>` }
    ],
    example: { title: "Worked example", html: `<p>A support bot serves 500 concurrent chats, each making 2 calls per turn to an order API rate-limited at 50 req/s (shared with the website). Retrieval runs on an autoscaling vector database. The order API fails first: 1,000 calls per turn cycle against 50 req/s, and the website degrades with it. The fixes are caching order lookups, queueing with backoff, or negotiating a dedicated quota, not 'add more model capacity'.</p>` },
    inExam: `Pick the component with a <b>stated fixed limit</b> or the one that <b>combines untrusted input with privilege</b>. Ignore components described as autoscaling unless the stem gives them a ceiling.`,
    traps: [
      { t: "Blaming the model", d: "The context window or the model is rarely the first thing to fail under concurrency. Shared external quotas are." },
      { t: "Prompt-level access control", d: "'Instruct the model to only show the user's own records' is not an access control." },
      { t: "Ignoring the feedback loop", d: "An architecture with no outcome capture can't satisfy a requirement to improve over time." }
    ],
    rules: [
      ["Load scenario", "Compute concurrency × calls per request against each hard limit; the smallest ceiling fails first"],
      ["Trust scenario", "Find where untrusted content meets privileged tools; that component fails first"],
      ["Access-control requirement", "Enforce at the data or tool layer with the caller's identity"]
    ],
    terms: [
      ["Feedback loop", "The mechanism that captures production outcomes (ratings, corrections, sampled grades) and feeds them back into prompts, evals and data."],
      ["Fan-out", "The number of downstream calls one request triggers. Multiply it by concurrency to find load on dependencies."],
      ["Hard limit", "A fixed ceiling that does not autoscale, such as a vendor rate limit or a connection pool."]
    ],
    check: {
      q: "An HR assistant lets any employee upload documents for summarization. The same agent has a tool that reads the full HR database using a service account. A pen-tester embeds instructions in an uploaded PDF. Which component fails first under this trust condition?",
      options: [
        "The PDF parser, because PDFs can be malformed.",
        "The HR database tool, because it is reachable from a context that contains untrusted uploaded content and runs with service-account privilege.",
        "The model's context window, because the PDF may be large.",
        "The summarization output formatter."
      ],
      answer: 1,
      why: "The trust boundary is crossed where untrusted content (the upload) shares a context with a privileged tool (service-account HR access). That is the component injected instructions can abuse. Fix it by scoping the tool to the requesting user's identity, or by separating the summarizer from the HR tool."
    },
    exercise: {
      title: "Stress-walk an architecture",
      minutes: 25,
      steps: [
        ["Draw a Claude system you know as input → processing → output → feedback.", "This is the exam's standard lens.", "Four labelled stages with every dependency listed."],
        ["Annotate each dependency with its limit (req/s, tokens/min, connections) and whether it autoscales.", "Load questions turn on fixed, shared limits.", "One hard limit identified as the bottleneck at 10× load."],
        ["Mark every place untrusted content enters and every privileged tool.", "Trust questions turn on these intersections.", "At least one intersection identified, with a mitigation."]
      ]
    },
    sources: [
      ["Building effective agents (Anthropic)", "https://www.anthropic.com/research/building-effective-agents"],
      ["Rate limits", "https://platform.claude.com/docs/en/api/rate-limits"],
      ["Managed Agents secure deployment: risks", "https://platform.claude.com/docs/en/managed-agents/secure-deployment-risks"],
      ["Workspaces", "https://platform.claude.com/docs/en/manage-claude/workspaces"]
    ]
  },
  {
    id: "1.3",
    domain: 1,
    title: "Architectural Pattern Selection",
    objective: "Selecting among workflow, agentic, augmented-LLM, and Skills-based architectural patterns for a use case with stated reuse, governance, and risk-profile constraints, and justifying the delegation boundary the selected pattern establishes.",
    intro: `Pattern questions give you a use case and its constraints, then four architectures. The rule from Anthropic's agent guidance applies: <b>use the simplest pattern that meets the requirement</b>, and add autonomy only when the task needs it. The pattern you choose also sets the <b>delegation boundary</b>, meaning what code controls and what the model controls.`,
    know: [
      { h: "The four patterns", html: `<table><thead><tr><th>Pattern</th><th>Who controls the flow</th><th>Choose when</th></tr></thead><tbody>
        <tr><td><b>Augmented LLM</b></td><td>One call, with retrieval, tools or memory attached</td><td>A single-turn task needs external knowledge or one action</td></tr>
        <tr><td><b>Workflow</b></td><td>Your code: predefined paths</td><td>Steps are known in advance and repeat on every run; auditability, predictability and cost control matter</td></tr>
        <tr><td><b>Agent</b></td><td>The model chooses its own steps and tools in a loop</td><td>The path can't be specified ahead of time, the value justifies the cost and latency, and errors can be caught (tests, review, rollback)</td></tr>
        <tr><td><b>Skills-based</b></td><td>The model loads packaged instructions or scripts on demand</td><td>The same procedures must be reused and governed across many agents or teams, with only relevant expertise loaded per task</td></tr></tbody></table>` },
      { h: "Workflow sub-patterns", html: `<ul><li><b>Prompt chaining:</b> fixed sequence, with programmatic gates between steps.</li><li><b>Routing:</b> classify the input, then send it to a specialized path (distinct input categories).</li><li><b>Parallelization:</b> sectioning (independent subtasks) or voting (the same task run several times for confidence).</li><li><b>Orchestrator-workers:</b> a central model decides subtasks dynamically (subtasks can't be predicted).</li><li><b>Evaluator-optimizer:</b> generate, critique, refine; this needs clear evaluation criteria.</li></ul>` },
      { h: "Reading the constraints", html: `<ul><li><b>Reuse</b> across teams → Skills (packaged once, loaded when relevant).</li><li><b>Governance</b> or audit → workflow: code-controlled steps with logged structured outputs.</li><li><b>Risk profile:</b> high-stakes side effects → narrow the model's control. An agent proposes, code or a human disposes.</li></ul>` },
      { h: "How Skills work (Agent Skills docs)", html: `<ul><li><b>Progressive disclosure in three levels:</b> the <code>name</code> and <code>description</code> from the <code>SKILL.md</code> frontmatter are always loaded (about 100 tokens per Skill). The <code>SKILL.md</code> body loads when the Skill triggers (Anthropic suggests keeping it under 5k tokens). Bundled files load only when read, and scripts run with only their output entering context.</li><li>The <b>description decides triggering</b>, so it must say what the Skill does and when to use it.</li><li>Skills work across Claude Code, the Claude API (through the code execution tool's container), claude.ai and Managed Agents. On the API they aren't ZDR-eligible.</li><li>A third-party Skill is code and instructions that run with your agent's access. Treat it as a supply-chain dependency: review it, then pin it.</li></ul>` }
    ],
    example: { title: "Worked example", html: `<p>A university wants (a) the same five-step transcript evaluation for every application, (b) a student helpdesk where questions fall into admissions, financial aid and housing, and (c) a research assistant that explores unfamiliar literature. The fits are (a) <b>prompt chaining</b>, (b) <b>routing</b>, and (c) an <b>agent</b>. If ten departments need the same 'grading-policy' procedure inside their own agents, package it as a <b>Skill</b>.</p>` },
    inExam: `The exam penalizes over-engineering as much as under-engineering. A fixed pipeline handled by an autonomous agent is wrong, and so is one mega-prompt for a task that needs staged quality gates.`,
    traps: [
      { t: "An agent for a fixed pipeline", d: "Autonomy adds cost, latency and audit complexity when the steps never vary." },
      { t: "Chaining for distinct input categories", d: "When inputs fall into separate types, routing beats one chain trying to handle all of them." },
      { t: "Evaluator-optimizer without criteria", d: "The refine loop needs a measurable standard to evaluate against." },
      { t: "One monolithic prompt", d: "It gives you no intermediate outputs to validate or audit." }
    ],
    rules: [
      ["Known, identical steps every run", "Workflow (prompt chaining with gates)"],
      ["Distinct input categories", "Routing workflow"],
      ["Open-ended path, recoverable errors", "Agent"],
      ["The same procedure reused across agents or teams", "Skills"]
    ],
    terms: [
      ["Augmented LLM", "A single model call enhanced with retrieval, tools and/or memory. The basic building block."],
      ["Workflow", "A system where LLM calls and tools are orchestrated through predefined code paths."],
      ["Agent", "A system where the model dynamically directs its own process and tool use, in a loop with feedback from the environment."],
      ["Skill", "A folder with a SKILL.md (plus optional scripts or resources). Its description stays in context and the full contents load only when relevant."],
      ["Delegation boundary", "The line between what code or humans control and what the model decides."]
    ],
    check: {
      q: "A bank's compliance team must run an identical KYC review on each new corporate client: extract entities, screen against sanctions lists, check beneficial ownership, and produce a risk memo. Auditors must see every intermediate result. Which pattern fits?",
      options: [
        "An autonomous agent with all screening tools that decides which checks each client needs.",
        "A prompt-chained workflow with structured outputs per step, deterministic gates, and logging.",
        "Evaluator-optimizer: generate the memo and have Claude critique it until it is satisfied.",
        "A single prompt that produces the risk memo from the client file."
      ],
      answer: 1,
      why: "The steps are fixed and identical, and auditors need intermediate results, which points to a code-controlled workflow with logged structured outputs. The agent (A) adds variability, C lacks objective criteria and doesn't provide audit steps, and D hides the intermediate results."
    },
    exercise: {
      title: "Pattern selection matrix",
      minutes: 25,
      steps: [
        ["List five use cases from your organization.", "Exam stems are use cases with constraints.", "Five one-line descriptions."],
        ["For each, write down whether the path is predictable, the error cost, and the reuse and governance needs.", "These three facts decide the pattern.", "A table with three columns filled in."],
        ["Assign a pattern (and workflow sub-pattern) and name the delegation boundary.", "Justifying the boundary is part of the objective.", "One sentence per use case stating what code controls and what the model controls."]
      ]
    },
    sources: [
      ["Building effective agents (Anthropic)", "https://www.anthropic.com/research/building-effective-agents"],
      ["Agent Skills overview", "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview"],
      ["Skills in Claude Code", "https://code.claude.com/docs/en/skills"],
      ["Anthropic Academy: Introduction to agent skills", "https://anthropic.skilljar.com/introduction-to-agent-skills"]
    ]
  },
  {
    id: "1.4",
    domain: 1,
    title: "Orchestrator and Subagent Decomposition",
    objective: "Evaluating a proposed orchestrator/subagent decomposition for a multi-step workload against stated observability and error-recovery requirements, and identifying where task boundaries, control flow, or result synthesis will fail.",
    intro: `Multi-agent systems split a large task among subagents that each work in an isolated context and report back to an orchestrator. That parallelism, and the clean context each subagent gets, come with three failure seams: <b>task boundaries</b>, <b>control flow</b> and <b>result synthesis</b>. This lesson also covers decomposition techniques: how to cut a complex problem into delegable pieces.`,
    know: [
      { h: "Decomposition techniques", html: `<ul><li><b>By independent subtask</b> (sectioning): one subagent per competitor, document or region.</li><li><b>By capability:</b> research, analysis, writing, each with its own tool set.</li><li><b>By stage:</b> a pipeline of plan, execute and verify.</li><li><b>Good boundaries are</b> non-overlapping, collectively complete, and sized so each subagent's job fits comfortably in its context.</li></ul>` },
      { h: "Where decompositions fail", html: `<table><thead><tr><th>Seam</th><th>Failure</th><th>Fix</th></tr></thead><tbody>
        <tr><td>Task boundaries</td><td>Overlap (duplicate work, contradictions) or gaps (nobody owns a piece)</td><td>Explicit, mutually exclusive subtask specs with stated scope and output</td></tr>
        <tr><td>Control flow</td><td>Nobody owns retries, timeouts or partial failures; silent omissions</td><td>The orchestrator tracks each subagent's status and retries, re-plans, or reports the gap</td></tr>
        <tr><td>Result synthesis</td><td>Lost provenance, contradictions merged blindly, partial results treated as complete</td><td>Structured result contracts: claims, sources, status, confidence</td></tr></tbody></table>` },
      { h: "Context isolation", html: `<p>Subagents don't see the orchestrator's conversation. The orchestrator must pass exactly what each needs: objective, scope, output format and constraints. Sharing the full history with every subagent wastes tokens and blurs boundaries.</p><p class="small">The same ideas in Anthropic's products: Claude Code subagents run in their own context window with their own tools, model and turn limit (<code>maxTurns</code>; output is marked partial when the limit is hit). Managed Agents can delegate to subagents or write a dynamic workflow that runs many agents in the background and combines their results.</p>` },
      { h: "Observability requirements", html: `<p>Each subagent run should carry a trace ID linking it to the parent task, with its inputs, tool calls, status and outputs logged. That lets you answer 'which subagent produced this claim?' and 'why is this section missing?'.</p>` }
    ],
    example: { title: "Worked example", html: `<p>An orchestrator assigns 'research pricing' to one subagent and 'research enterprise plans' to another. Both report enterprise pricing, with different numbers. This is a task-boundary overlap. Rewrite the specs so they are mutually exclusive, and require each claim to carry a source URL so the orchestrator can resolve conflicts.</p>` },
    inExam: `Match the symptom to the seam. Contradictions or no provenance → <b>synthesis</b>. Silent omission after a failure → <b>control flow</b>. Duplicate or missing coverage → <b>boundaries</b>.`,
    traps: [
      { t: "More subagents", d: "Adding subagents multiplies the seams. It doesn't fix the seam that's failing." },
      { t: "A smarter orchestrator model", d: "A stronger model can't reconcile results that carry no provenance, or recover a section it never received." },
      { t: "Sharing all context", d: "Giving subagents the full parent history breaks isolation and bloats context." }
    ],
    rules: [
      ["Contradictory or untraceable results", "Structured result contracts with sources and status"],
      ["Silent gaps after subagent failure", "The orchestrator owns status tracking, retry, and explicit 'incomplete' marking"],
      ["Duplicate or missing coverage", "Mutually exclusive, collectively complete subtask specs"]
    ],
    terms: [
      ["Orchestrator", "The coordinating agent that plans subtasks, dispatches subagents, tracks their status and synthesizes results."],
      ["Subagent", "An agent run with its own isolated context, instructions and tools, delegated a bounded subtask."],
      ["Result contract", "The structured output schema a subagent must return (claims, sources, status), which enables synthesis and audit."],
      ["Provenance", "The traceable origin of each claim: which subagent produced it, and from which source."]
    ],
    check: {
      q: "A due-diligence system's orchestrator dispatches 8 subagents. When a subagent hits a rate limit and exits, the final report omits that section with no indication. Which seam failed, and what is the fix?",
      options: [
        "Task boundaries: split the work into 16 subagents.",
        "Result synthesis: switch the orchestrator to a larger model.",
        "Control flow: the orchestrator must track each subagent's status and retry with backoff or mark the section incomplete.",
        "Context isolation: give subagents the orchestrator's history."
      ],
      answer: 2,
      why: "A failure that silently disappears means nobody owned error recovery, which is a control-flow problem. The orchestrator must observe each subagent's status and act on failures."
    },
    exercise: {
      title: "Design a result contract",
      minutes: 20,
      steps: [
        ["Pick a multi-source research task and split it into 3–5 subagents.", "Practice drawing mutually exclusive boundaries.", "Subtask specs with no overlapping scope."],
        ["Define a JSON result schema with claims, sources, status and notes.", "Synthesis and audit depend on it.", "Every claim field has a source field."],
        ["Write the orchestrator rule for each status: complete, partial, failed.", "Control flow must be explicit.", "No status leads to a silent omission."]
      ]
    },
    sources: [
      ["Building effective agents (Anthropic)", "https://www.anthropic.com/research/building-effective-agents"],
      ["How we built our multi-agent research system (Anthropic)", "https://www.anthropic.com/research/multi-agent-research-system"],
      ["Subagents in Claude Code", "https://code.claude.com/docs/en/sub-agents"],
      ["Managed Agents multiagent orchestration", "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration"],
      ["OpenTelemetry tracing", "https://platform.claude.com/docs/en/manage-claude/opentelemetry"],
      ["Anthropic Academy: Introduction to subagents", "https://anthropic.skilljar.com/introduction-to-subagents"]
    ]
  },
  {
    id: "1.5",
    domain: 1,
    title: "Value-Based Architectural Decisions",
    objective: "Selecting the architectural option that maximizes measurable business outcome under a stated cost or SLA ceiling, weighing competing feature proposals against stated business value pillars such as efficiency, transformation, productivity, solution cost, and performance SLAs.",
    intro: `These items read like a steering-committee meeting: several feature proposals, a budget or SLA ceiling, and the business's value pillars. The right answer moves the <b>stated</b> pillar the most while staying <b>under</b> the ceiling. It is often the least glamorous option.`,
    know: [
      { h: "The value pillars", html: `<table><thead><tr><th>Pillar</th><th>Measured as</th></tr></thead><tbody>
        <tr><td>Efficiency</td><td>Time or cost per unit of work (handle time, cost per ticket)</td></tr>
        <tr><td>Productivity</td><td>Output per person (cases closed per agent, PRs merged)</td></tr>
        <tr><td>Transformation</td><td>New capability or business model (a service previously impossible)</td></tr>
        <tr><td>Solution cost</td><td>Total cost to build and run: tokens, infrastructure, people, maintenance</td></tr>
        <tr><td>Performance SLAs</td><td>Latency, availability and quality commitments that must hold</td></tr></tbody></table>` },
      { h: "Decision procedure", html: `<ol><li>Identify the pillar the stem says matters <b>most</b>.</li><li>Eliminate any option that breaks the ceiling (cost or SLA).</li><li>Among the rest, choose the largest measurable gain on that pillar per unit of cost.</li><li>Prefer options whose gain can be measured, with a baseline and a metric.</li></ol>` },
      { h: "Cost levers that keep value", html: `<p>Prompt caching, the Batch API (about 50% cheaper for asynchronous work), routing easy traffic to a smaller tier, and lower effort for simple routes. These cut solution cost without giving up the outcome.</p>` }
    ],
    example: { title: "Worked example", html: `<p>A contact center's pillar is <b>efficiency</b> (handle time), with a $40k/month ceiling. Proposals: (a) a voice clone of the CEO for greetings, (b) real-time after-call summary drafting, (c) a multi-agent sentiment analytics platform, (d) migrating to the top model tier everywhere. (b) cuts handle time directly at a modest token cost. (a) adds no efficiency, (c) blows the budget for insight rather than efficiency, and (d) raises cost with no evidence it helps handle time.</p>` },
    inExam: `Ignore 'innovative' and 'future-proof'. Find the KPI named in the stem, check the ceiling, and choose the option that moves that KPI.`,
    traps: [
      { t: "Optimizing the wrong pillar", d: "An option that improves quality when the stated pillar is cost." },
      { t: "Ceiling breach", d: "An option with the biggest gain that exceeds the budget or breaks the SLA." },
      { t: "Unmeasurable value", d: "Benefits with no metric or baseline can't be shown to maximize a measurable outcome." }
    ],
    rules: [
      ["Several proposals plus a ceiling", "Eliminate ceiling breakers, then maximize the stated pillar per unit of cost"],
      ["Cost pillar with fixed quality", "Caching, Batch, tier routing or effort tuning before cutting features"],
      ["Transformation claimed", "Require a measurable outcome and baseline"]
    ],
    terms: [
      ["Value pillar", "A business outcome category (efficiency, transformation, productivity, solution cost, performance SLA) used to rank options."],
      ["Cost ceiling", "The maximum spend the option must stay under. A hard constraint, not a preference."],
      ["Cost per completed task", "Total spend divided by successfully finished tasks. A better efficiency metric than cost per request."]
    ],
    check: {
      q: "A legal-ops team's stated pillar is productivity (contracts reviewed per lawyer per week), with a $15k/month model budget. Which proposal should the architect prioritize?",
      options: [
        "Clause-extraction pre-review that highlights non-standard terms for lawyers, at an estimated $6k/month.",
        "A firm-wide AI chatbot for all staff, at an estimated $22k/month.",
        "Rewriting the document-management system with an AI-native vendor.",
        "Generating marketing content about the firm's AI adoption."
      ],
      answer: 0,
      why: "Pre-review directly raises contracts reviewed per lawyer and stays within the ceiling. B breaks the budget, C is a large program with no direct productivity link, and D doesn't serve the pillar."
    },
    exercise: {
      title: "Value scorecard",
      minutes: 15,
      steps: [
        ["List three AI proposals in your organization.", "The exam weighs competing proposals.", "Three proposals with an estimated monthly cost."],
        ["Map each to one pillar and a measurable KPI with a baseline.", "Value must be measurable.", "A KPI with a baseline number for each."],
        ["Rank them by KPI gain per dollar under a ceiling you set.", "This mirrors the exam's selection logic.", "A clear first choice, with the ceiling respected."]
      ]
    },
    sources: [
      ["Pricing", "https://platform.claude.com/docs/en/about-claude/pricing"],
      ["Batch processing", "https://platform.claude.com/docs/en/build-with-claude/batch-processing"],
      ["Choosing a model", "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model"],
      ["Effort", "https://platform.claude.com/docs/en/build-with-claude/effort"]
    ]
  },
  {
    id: "1.6",
    domain: 1,
    title: "Deployment Surface and Agent Runtime Selection",
    objective: "Selecting a deployment surface (Anthropic API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry) and an agent runtime (Messages API loop, self-hosted Agent SDK or headless Claude Code, Claude Managed Agents) under data residency, compliance, model-availability, and operational-ownership constraints, and justifying the trade-offs the selection imposes on latency, feature availability, hosting, session state, sandboxing, and data custody.",
    intro: `Two decisions are tied together here: <b>where</b> Claude runs (the surface) and <b>who runs the agent loop</b> (the runtime). The constraint in the stem, usually residency, compliance or operational ownership, decides the surface. The surface then limits which runtimes you can use, and that is where the trade-offs come from.`,
    know: [
      { h: "Deployment surfaces", html: `<table><thead><tr><th>Surface</th><th>Strengths</th><th>Trade-offs</th></tr></thead><tbody>
        <tr><td>Anthropic API (first-party)</td><td>New models and features first; Managed Agents; Batch, Files, Skills, server tools</td><td>Anthropic processes the data; residency is limited to the API's controls (<code>inference_geo</code> "global" or "us" on Claude 4.6+ models, at 1.1× price for "us"; workspace geo "us" for data at rest)</td></tr>
        <tr><td>Amazon Bedrock</td><td>AWS operates the inference stack and is the data processor; AWS IAM, billing, commitments and attestations; global or regional endpoints. Anthropic's docs recommend Bedrock when you need FedRAMP High or AWS as the sole data processor</td><td>Features follow Bedrock's release schedule; Bedrock sets its own model lifecycle dates</td></tr>
        <tr><td>Google Vertex AI (now documented as "Claude Models on Google Cloud (Google managed)")</td><td>Google operates the models in its Agent Platform; Google Cloud IAM and billing; global, multi-region or regional endpoints</td><td>Possible feature lag; Google sets its own rate limits and lifecycle dates</td></tr>
        <tr><td>Microsoft Foundry</td><td>Azure Marketplace billing and Entra ID; deployments "Hosted on Azure" (Anthropic-operated service on Azure infrastructure, Global or US Data Zone) or "Hosted on Anthropic"</td><td>Some models and features only when hosted on Anthropic; check per-feature availability</td></tr></tbody></table>
        <p class="small">Anthropic now also operates two marketplace-billed versions of its own API: <b>Claude Platform on AWS</b> and <b>Claude Models on Google Cloud (Anthropic managed)</b>. Access and billing go through the cloud account, but Anthropic is the data processor and runs inference. On Claude Platform on AWS, features typically ship the same day as on the first-party API. Don't confuse them with Bedrock or Vertex AI, where the cloud provider operates inference.</p>` },
      { h: "Agent runtimes", html: `<table><thead><tr><th>Runtime</th><th>Who owns the loop, state and sandbox</th><th>Choose when</th></tr></thead><tbody>
        <tr><td>Messages API loop</td><td>You: you write the tool loop, store state, and run tools</td><td>Full control, custom approval flows, any surface</td></tr>
        <tr><td>Self-hosted Agent SDK / headless Claude Code</td><td>You host it; you get Claude Code's harness and built-in tools (files, bash, search), subagents, hooks and permissions</td><td>You need a capable coding or filesystem agent inside your own boundary</td></tr>
        <tr><td>Claude Managed Agents (beta)</td><td>A hosted agent harness: versioned agents, stateful sessions, an event stream, and a sandbox per session. By default Anthropic runs both the service and the cloud sandboxes. Variants: <b>self-hosted sandboxes</b> (your infrastructure runs the tools) and <b>self-hosted Managed Agents</b> (you run the service and its PostgreSQL store; model calls can go to Bedrock, Google Cloud, Foundry or your gateway)</td><td>You don't want to build the loop, state and sandbox yourself, and the surface you need offers it</td></tr></tbody></table>` },
      { h: "Facts to know (Anthropic developer docs, checked Dec 5, 2026)", html: `<ul><li><b>Where Managed Agents runs:</b> in beta on the Claude API, Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed). Since <b>December 1, 2026</b> it is also in beta on <b>Amazon Bedrock</b>, where AWS operates and bills it, IAM controls access, and the built-in tools run in your AWS account (for example on Bedrock AgentCore Runtime) or on your own machine. It is not listed for Microsoft Foundry or for Google-managed Vertex AI.</li><li><b>Retention:</b> Managed Agents is not eligible for ZDR or HIPAA readiness. Sessions are stateful and transcripts persist until you delete them. The only ZDR exception is self-hosted Managed Agents under a Legacy ZDR arrangement.</li><li><b>ZDR governs retention, not residency.</b> It never moves processing into your boundary.</li><li><b>Model availability differs by surface.</b> For example, the Fable and Mythos models require 30-day retention, Mythos is limited-access, and partner clouds set their own retirement dates.</li></ul><p class="small">The exam guide's official sample item 1 was written for a case where the hosted runtime isn't available on the required surface. The reasoning still holds: the surface you must use limits which runtimes you can choose, so always check current availability.</p>` }
    ],
    example: { title: "Worked example", html: `<p>A hospital requires PHI processing to stay on Azure under its existing Microsoft agreements, and would like a hosted agent loop. Residency and compliance are binding, so it uses <b>Claude in Microsoft Foundry</b> (hosted on Azure, with a signed BAA and the HIPAA configuration on its subscription) and a <b>self-hosted</b> runtime (a Messages API loop or the Agent SDK) in its own Azure environment. Managed Agents isn't offered on Foundry and isn't HIPAA-eligible anyway, so the hospital accepts owning session state and the sandbox, plus possible feature differences. A hosted Anthropic runtime would break the binding constraint.</p>` },
    inExam: `Name the binding constraint, pick the surface that satisfies it, then accept the trade-offs that surface brings. Reject any option that claims all requirements are met with 'no trade-off' when they conflict.`,
    traps: [
      { t: "ZDR as residency", d: "Zero data retention shortens how long data is kept. It does not keep processing in a region or boundary." },
      { t: "Hosted runtime everywhere", d: "Assuming Managed Agents exists on every surface, or that it works the same everywhere. It isn't on Foundry or Vertex AI, and on Bedrock it is an AWS-operated beta." },
      { t: "Marketplace billing ≠ cloud-operated inference", d: "Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed) are billed through the cloud, but Anthropic operates them and processes the data. If the obligation is 'the cloud provider must be the only processor', choose Bedrock or Vertex AI." },
      { t: "Mirroring data", d: "Copying documents into your cloud while still sending model inputs elsewhere doesn't satisfy residency." }
    ],
    rules: [
      ["Inputs must stay in our cloud boundary", "That cloud's Claude surface (cloud-operated: Bedrock or Vertex AI); a self-hosted runtime, or Managed Agents for Bedrock (beta) where offered; accept feature lag and the runtime trade-offs"],
      ["Want cloud billing and IAM with Claude API feature parity", "Claude Platform on AWS or Claude Models on Google Cloud (Anthropic managed); Anthropic is still the processor"],
      ["Newest features first and no residency constraint", "Anthropic API; Managed Agents if you don't want to own the harness"],
      ["Coding or filesystem agent in your own infrastructure", "Self-hosted Agent SDK or headless Claude Code"],
      ["Custom human approvals at every tool call", "Messages API loop you control"]
    ],
    terms: [
      ["Deployment surface", "Where Claude inference is served: Anthropic API, Amazon Bedrock, Google Vertex AI or Microsoft Foundry (plus Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed), which Anthropic operates)."],
      ["Self-hosted sandbox", "A Managed Agents option where Anthropic runs the service but the agent's tools execute on infrastructure you control."],
      ["Agent runtime", "What runs the agent loop and tools: your own Messages API loop, the self-hosted Agent SDK or headless Claude Code, or Claude Managed Agents."],
      ["Zero data retention (ZDR)", "An arrangement under which request data isn't retained after processing. It concerns retention, not location."],
      ["Data custody", "Who holds and controls the data, including session state and files, at each stage."]
    ],
    check: {
      q: "A fintech wants the newest Claude features as soon as they ship, has no residency obligation, and its two-person platform team doesn't want to operate agent infrastructure or sandboxes. Which choice fits?",
      options: [
        "Bedrock with a self-hosted Agent SDK in ECS.",
        "Anthropic API with Claude Managed Agents.",
        "Vertex AI with a custom Messages API loop.",
        "On-premise GPUs with an open model."
      ],
      answer: 1,
      why: "With no residency constraint, the feature-velocity and ownership preferences decide: the first-party API gets features first, and Managed Agents hosts the loop and sandbox. A and C make the small team run the runtime and may lag on features, and D ignores the requirement for Claude features."
    },
    exercise: {
      title: "Surface-and-runtime decision record",
      minutes: 20,
      steps: [
        ["List your organization's constraints: residency, compliance programs, cloud commitments, team ownership.", "Constraints decide the surface.", "Each constraint marked binding or a preference."],
        ["Choose a surface and a runtime.", "The runtime choice is limited by the surface.", "A pair, such as Bedrock + Agent SDK."],
        ["Write down the trade-offs you accept: latency, feature lag, hosting, session state, sandbox, custody.", "The objective asks you to justify trade-offs.", "At least three explicit trade-offs."]
      ]
    },
    sources: [
      ["Claude Managed Agents overview", "https://platform.claude.com/docs/en/managed-agents/overview"],
      ["Claude Managed Agents for Amazon Bedrock", "https://platform.claude.com/docs/en/managed-agents/amazon-bedrock"],
      ["Self-hosted Claude Managed Agents", "https://platform.claude.com/docs/en/managed-agents/self-hosted"],
      ["Choosing an agent environment (Managed Agents)", "https://platform.claude.com/docs/en/managed-agents/choosing-an-environment"],
      ["Claude in Amazon Bedrock", "https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock"],
      ["Claude Platform on AWS", "https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws"],
      ["Claude Models on Google Cloud: the two offerings", "https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/overview"],
      ["Claude in Microsoft Foundry", "https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry"],
      ["API and data retention (ZDR, HIPAA readiness)", "https://platform.claude.com/docs/en/manage-claude/api-and-data-retention"],
      ["Data residency", "https://platform.claude.com/docs/en/manage-claude/data-residency"],
      ["Agent SDK overview", "https://code.claude.com/docs/en/agent-sdk/overview"],
      ["Anthropic Academy: Claude Platform 101 (Managed Agents module)", "https://anthropic.skilljar.com/claude-platform-101"]
    ]
  }
);
