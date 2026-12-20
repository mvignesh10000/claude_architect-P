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
      { h: "Translating the business problem", html: `<p>Before delegating, restate the problem as a measurable outcome (for example 'cut claim handling time 40% without raising reopen rate'). Then map the process, mark each step's volume and error cost, and delegate where volume is high and error cost is containable. Value comes from the steps you hand to Claude; risk is controlled by the steps you keep.</p>` },
      { h: "Problem first: job, constraints, success criterion", html: `<p>Before choosing any pattern or model, pin down three things:</p><ol><li><b>The job to be done:</b> who does the work today, how long it takes, what it costs, where it goes wrong. 'AI for the control room' is not a job; 'summarizing shift reports, which takes most of each supervisor's day' is.</li><li><b>The constraint set:</b> latency tolerance, cost ceiling, accuracy floor, acceptable risk, data sensitivity, regulation. Constraints eliminate architectures: a strict latency SLA rules out long sequential chains; an audit requirement rules out unpredictable agent paths.</li><li><b>The success criterion:</b> a metric, a baseline and a target, written before the build. Anthropic's 'Define success criteria' guide asks for criteria that are specific, measurable, achievable and relevant (for example task fidelity, consistency, latency, price).</li></ol>` },
      { h: "The fit test: is this an LLM problem at all?", html: `<p>Claude fits work that needs language understanding, synthesis, judgment over unstructured input or flexible conversation. Where rules fully specify the task (tax calculation, fixed-schema validation, threshold checks), ordinary code is cheaper, faster, exactly correct and easier to audit. Most real systems are <b>hybrids</b>: Claude reads and extracts, code validates and calculates. Sending a rule-bound calculation through a model adds cost, latency and an error rate, and no capability.</p>` },
      { h: "Name the task shape early", html: `<table><thead><tr><th>Task shape</th><th>Architecture implication</th><th>How you evaluate it</th></tr></thead><tbody>
        <tr><td>Classification</td><td>Single call, constrained output</td><td>Accuracy on a labeled set</td></tr>
        <tr><td>Extraction</td><td>Structured output + schema validation</td><td>Field-level precision and recall</td></tr>
        <tr><td>Summarization</td><td>Single call, grounding checks</td><td>Faithfulness rubric</td></tr>
        <tr><td>Generation</td><td>Draft-for-review, tone constraints</td><td>Rubric-graded quality</td></tr>
        <tr><td>Conversation</td><td>Context management, session state</td><td>Multi-turn quality and safety</td></tr>
        <tr><td>Agentic action</td><td>Tools, guardrails, observability</td><td>End-to-end task success</td></tr></tbody></table><p>An extraction problem built as a chatbot throws away the schema it naturally has.</p>` },
      { h: "Start narrow, then widen autonomy", html: `<p>Start with the narrowest workflow that delivers measurable value (for example, drafting summaries inside the tool supervisors already use), prove it, then expand. A general-purpose assistant has no baseline to beat and no success criterion anyone can state. Claude Academy's human-agent teams course gives the same advice for delegation: give every human and agent a defined role, keep judgment calls with people, and <b>grant autonomy in proportion to demonstrated reliability</b>, expanding it deliberately.</p>` }
    ],
    example: { title: "Worked example: insurance claims intake", html: `<ol><li>Read the claim form and attachments: <b>Claude</b> (read-only, reversible).</li><li>Extract fields and check policy coverage: <b>Claude</b>, with deterministic validation of the extracted fields.</li><li>Draft the customer acknowledgement: <b>collaborative</b> at first (external send), moving to Claude once eval evidence shows quality is stable.</li><li>Approve payouts above $10k: <b>human</b> (irreversible, accountable). Claude attaches a summary of the evidence.</li></ol>` },
    inExam: `Look for the one step that is irreversible or carries accountability, and gate only that one. Answers that gate <i>every</i> step (approval fatigue, no value delivered) or <i>no</i> step (unacceptable risk) are almost always distractors.`,
    traps: [
      { t: "Delegating by model confidence", d: "Letting Claude decide when its self-reported confidence is high. Confidence is not a deterministic control and does not transfer accountability.", fix: "Place each step by reversibility, stakes and accountability. The accountable decision stays with a human, and Claude supplies the evidence pack." },
      { t: "Human everywhere", d: "Keeping humans on every step looks safe, but it fails the stated business goal (cycle time, cost).", fix: "Gate only the irreversible or accountable step, and let Claude run the reversible, high-volume steps on its own." },
      { t: "After-the-fact review for irreversible steps", d: "Reviewing an audit log later can't undo a payment or a deletion.", fix: "Put a human approval gate before the irreversible action runs, not a log review after it." },
      { t: "A general assistant when one workflow is named", d: "If the business case names one high-volume cost driver, target it directly. A broad assistant has no baseline and spreads risk.", fix: "Build a narrow workflow aimed at the named cost driver, inside the existing tool, with a baseline and a target." },
      { t: "Choosing an architecture before constraints", d: "Constraints eliminate architectures. The professional order is problem → constraints → success criterion → solution shape.", fix: "Work in order: problem → constraints → success criterion → solution shape." },
      { t: "Model calls for rule-bound steps", d: "Payout math or fixed-schema checks belong in code: cheaper, faster and exactly correct.", fix: "Draw a hybrid boundary: Claude reads and extracts, deterministic code validates and calculates." }
    ],
    rules: [
      ["A process step only reads, extracts, classifies or matches data, and a mistake is cheap to undo (e.g. reading claim forms and attachments)", "Delegate it to Claude autonomously, with logging", "Reversible, low-stakes, high-volume work is where Claude adds the value. Putting a human gate on it only adds approval fatigue."],
      ["The step sends something outside the company or makes a mid-stakes change (e.g. the customer acknowledgement email)", "Collaborative: Claude drafts, a human approves or edits. Relax the gate once evals show stable quality", "An external send is visible and hard to recall, so a person checks it at first. Autonomy then grows with proven reliability."],
      ["The step is irreversible or high-stakes, or a regulator or policy holds a named person accountable (loan approval, payouts above a threshold, hiring, deleting production data)", "The human decides; Claude prepares an evidence pack to speed up the decision", "Accountability can't be handed to a model, and an irreversible action can't be undone by a later review. The evidence pack keeps most of the speed gain."],
      ["An option lets Claude act alone whenever its confidence score is high (e.g. 'auto-approve above 98% confidence')", "Reject it. Keep the accountable step with the human", "Self-reported confidence is not a deterministic control and does not transfer accountability."],
      ["The options gate every step with a human, or gate no step at all", "Gate only the irreversible or accountable step", "Gating everything fails the cycle-time or cost goal; gating nothing accepts unacceptable risk. Both are standard distractors."],
      ["A step is fully specified by rules (tax or payout math, fixed-schema validation, threshold checks)", "Deterministic code, not a model call", "Code is cheaper, faster, exactly correct and easier to audit. A model call adds cost, latency and an error rate with no added capability."],
      ["The business case names one measured cost driver (e.g. '70% of handler time goes on summaries and letters')", "A narrow workflow aimed at that driver, inside the tool people already use", "It has a baseline and a measurable target. A general-purpose assistant has no baseline and spreads risk."],
      ["A collaborative step has proved reliable over time", "Widen autonomy deliberately, backed by eval results", "Autonomy is granted in proportion to demonstrated reliability (Claude Academy, human-agent teams)."],
      ["The stem asks for a model or pattern before anyone has named the constraints or the success criterion", "Pin down the job, the constraints and the success criterion (metric, baseline, target) first, then choose the solution shape", "Constraints eliminate architectures: a strict latency SLA rules out long sequential chains, and an audit requirement rules out unpredictable agent paths."],
      ["The task is pulling fields out of documents (extraction)", "Structured output with schema validation, evaluated by field-level precision and recall", "Name the task shape early: an extraction problem built as a chatbot throws away the schema it naturally has."]
    ],
    terms: [
      ["Reversibility", "How cheaply and completely an action can be undone. The primary driver of where to place a human gate."],
      ["Collaborative delegation", "Claude produces a draft or recommendation and a human approves, edits or rejects it before it takes effect."],
      ["Evidence pack", "A Claude-prepared summary of the inputs, checks and anomalies that speeds up a human's accountable decision."],
      ["Success criterion", "A metric, baseline and target agreed before building, against which the solution is judged."],
      ["Task shape", "The kind of work (classification, extraction, summarization, generation, conversation, agentic action), which implies architecture and evaluation."],
      ["Hybrid boundary", "The deliberate split between steps handled by deterministic code and steps handled by Claude."]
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
    more: [
      {
        q: "An insurer's time-and-motion study shows 70% of claims-handler time goes on summarizing claim files and drafting settlement letters. Handlers must still approve every settlement. What should the architect propose first?",
        options: [
          "An autonomous agent that settles claims end to end",
          "A general claims chatbot for any question",
          "A summarization and letter-drafting workflow inside the existing claims tool, with handlers approving each settlement",
          "A fine-tuned router that assigns claims to handlers"
        ],
        answer: 2,
        why: "It targets the measured cost driver, keeps the accountable decision (approval) with the handler, and has a clear baseline. A breaks the approval requirement, B has no measurable target, and D doesn't address the 70%."
      }
    ],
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
      ["Define success criteria and build evaluations", "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"],
      ["Claude Academy: Building effective human-agent teams", "https://academy.claude.com/courses/building-effective-human-agent-teams"],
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
      { h: "Maintainability and access control", html: `<ul><li>Maintainability: prompts versioned like code, tools behind stable interfaces, evals in CI, and model version pinned and configurable.</li><li>Access control: enforce it at the data layer (row-level security, retrieval filters, per-user tokens), never only in the prompt.</li></ul>` },
      { h: "A finer six-stage view", html: `<p>The four stages (input → processing → output → feedback) expand to six when you need to locate a gap precisely:</p><ol><li><b>Input:</b> ingest, validate, normalize. Decide PII handling here, before anything reaches the model.</li><li><b>Context assembly:</b> retrieval, memory and prompt construction, everything that decides what the model sees.</li><li><b>Processing:</b> one augmented call, a workflow of calls, or an agent loop.</li><li><b>Output:</b> schema checks, business-rule checks, guardrail screening and a designed failure path. Model output is untrusted until validated; a schema-valid reply can still quote a price you don't have.</li><li><b>Delivery:</b> synchronous reply, async job, event, or <b>draft for human review</b> (a risk decision as much as a UX one).</li><li><b>Feedback:</b> user corrections, graded samples of live traffic, monitoring, all routed to where they change prompts, retrieval and design.</li></ol><p>The two stages most often missing in real designs (and in exam options) are <b>output validation</b> and the <b>feedback loop</b>.</p>` },
      { h: "Design for failure", html: `<ul><li><b>Timeouts, retries with backoff and idempotency</b> on every model and tool call. A retry that repeats a side effect (a second refund) is an incident you caused yourself.</li><li><b>A degraded path for every failure:</b> queue for a human, serve a cached answer, or return an explicit error. An empty response that looks like success is the worst outcome, because nobody checks it.</li><li><b>Blast radius:</b> ask what happens downstream when the model is wrong. A wrong internal note costs an edit; a wrong customer-facing refund costs money and trust. Same model, different architecture.</li></ul>` }
    ],
    example: { title: "Worked example", html: `<p>A support bot serves 500 concurrent chats, each making 2 calls per turn to an order API rate-limited at 50 req/s (shared with the website). Retrieval runs on an autoscaling vector database. The order API fails first: 1,000 calls per turn cycle against 50 req/s, and the website degrades with it. The fixes are caching order lookups, queueing with backoff, or negotiating a dedicated quota, not 'add more model capacity'.</p>` },
    inExam: `Pick the component with a <b>stated fixed limit</b> or the one that <b>combines untrusted input with privilege</b>. Ignore components described as autoscaling unless the stem gives them a ceiling.`,
    traps: [
      { t: "Blaming the model", d: "The context window or the model is rarely the first thing to fail under concurrency. Shared external quotas are.", fix: "Check shared external quotas and fixed limits first: concurrency × calls per request against each hard limit." },
      { t: "Prompt-level access control", d: "'Instruct the model to only show the user's own records' is not an access control.", fix: "Enforce access at the data or tool layer, using the caller's identity." },
      { t: "Ignoring the feedback loop", d: "An architecture with no outcome capture can't satisfy a requirement to improve over time.", fix: "Capture outcomes (ratings, corrections, graded samples) and feed them back into prompts and evals." },
      { t: "No designed failure path", d: "Silent empty or partial output looks like success. Every failure mode needs a visible degraded path.", fix: "Design a visible degraded path for every failure: human queue, cached answer or explicit error." },
      { t: "Schema-valid means correct", d: "Structured outputs guarantee the shape, not the business facts. Add business-rule checks at the output stage.", fix: "Check the schema and the business rules (amounts, prices, IDs against the system of record)." }
    ],
    rules: [
      ["Load question: 'N concurrent users, each request makes K calls to a dependency with a fixed limit'. Which component fails first?", "Multiply concurrency × calls per request and compare with each hard limit. The smallest fixed, shared ceiling fails first", "Fixed, shared limits (a vendor API quota, a legacy database's connection pool, an org token-per-minute limit) fail before anything that autoscales."],
      ["A component is described as autoscaling and the stem gives it no ceiling", "Don't pick it as the first to fail", "The exam marks the bottleneck with a stated fixed limit. An autoscaling part only fails first if the stem gives it a ceiling."],
      ["Trust question: a malicious upload, a poisoned web page or a compromised MCP server. Which component fails first?", "The component where untrusted content shares a context with a privileged tool (credentials or write access)", "That is the tool injected instructions can abuse. Fix it by scoping the tool to the caller's identity, or by keeping it away from the untrusted input."],
      ["Requirement: each user may see only their own records", "Enforce it at the data or tool layer with the caller's identity (row-level security, retrieval filters, per-user tokens)", "A prompt instruction is not an access control: it can be ignored or injected around."],
      ["The system must improve over time, but nothing records which outputs were wrong", "Add the feedback stage: graded samples of live traffic and user corrections, routed back into prompts and evals", "Without outcome capture, quality can't be measured or improved. Changing the model first is a guess."],
      ["Outputs pass the schema but still contain wrong facts (e.g. a refund amount that doesn't match the order)", "Add business-rule validation at the output stage", "Structured outputs guarantee the shape, not the business facts."],
      ["Errors go straight to customers or move money", "Draft-for-review delivery or stronger output checks, scaled to the blast radius", "A wrong internal note costs an edit; a wrong customer-facing refund costs money and trust. Same model, different architecture."],
      ["A model or tool call can fail, time out or be retried", "Timeouts, retries with backoff and idempotency, plus a visible degraded path (human queue, cached answer or explicit error)", "A retry without idempotency can repeat a side effect such as a second refund, and a silent empty response looks like success."],
      ["A synchronous chain of calls must meet a p95 latency target", "Add up the hop latencies and target the slowest synchronous hop", "Synchronous latencies add, so the slowest hop sets the p95."],
      ["Requirement: the system must stay maintainable through model and prompt changes", "Version prompts like code, put tools behind stable interfaces, run evals in CI, and pin the model version in config", "Each change can then be diffed, tested and rolled back."]
    ],
    terms: [
      ["Feedback loop", "The mechanism that captures production outcomes (ratings, corrections, sampled grades) and feeds them back into prompts, evals and data."],
      ["Fan-out", "The number of downstream calls one request triggers. Multiply it by concurrency to find load on dependencies."],
      ["Hard limit", "A fixed ceiling that does not autoscale, such as a vendor rate limit or a connection pool."],
      ["Blast radius", "How much damage a wrong model output can do downstream; it sets how much validation and review are needed."],
      ["Degraded path", "A designed fallback (human queue, cached answer, explicit error) used when a call or dependency fails."]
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
    more: [
      {
        q: "A supermarket's email assistant sends refund replies directly to customers. The reply schema is enforced, yet some replies quote refund amounts that don't match the order. Quality can't be tracked because nothing records which replies were wrong. Which two stages are missing?",
        options: [
          "Input normalization and context assembly",
          "Business-rule output validation and a feedback loop",
          "Processing and delivery",
          "A larger model and a longer context"
        ],
        answer: 1,
        why: "Schema checks don't catch wrong amounts, so business-rule validation is missing at the output stage, and nothing feeds wrong replies back for improvement. These are the two stages most often missing."
      }
    ],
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
      ["Rate limits (Claude API docs)", "https://platform.claude.com/docs/en/api/rate-limits"],
      ["Structured outputs", "https://platform.claude.com/docs/en/build-with-claude/structured-outputs"],
      ["Building effective agents", "https://www.anthropic.com/research/building-effective-agents"],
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
      { h: "Each workflow pattern has a precondition", html: `<table><thead><tr><th>Pattern</th><th>Selection cue (precondition)</th></tr></thead><tbody>
        <tr><td>Prompt chaining</td><td>The task splits cleanly into fixed, sequential subtasks; code gates can check each step</td></tr>
        <tr><td>Routing</td><td>Distinct input categories that are better handled separately</td></tr>
        <tr><td>Parallelization</td><td>Independent subtasks (sectioning) or a need for several opinions (voting)</td></tr>
        <tr><td>Orchestrator-workers</td><td>Subtasks can't be predicted in advance</td></tr>
        <tr><td>Evaluator-optimizer</td><td>Clear evaluation criteria exist and iteration measurably helps</td></tr></tbody></table><p>If the precondition is missing, the pattern is wrong: evaluator-optimizer with no written standard has nothing to check against, and orchestrator-workers on known steps does chaining's job at extra cost.</p>` },
      { h: "Argue a choice the way the exam does", html: `<p>A defensible pattern choice has four parts: (1) the pattern matches the selection cue in the stem; (2) it meets every stated requirement; (3) nothing simpler would do; (4) nothing more complex is worth its cost. Anthropic's guidance: find the simplest solution that works and add complexity only when it demonstrably improves outcomes.</p>` },
      { h: "Where agents run on the Claude Platform", html: `<p>Anthropic offers two ways to build agents: the <b>Messages API</b> (you write the loop, for fine-grained control) and <b>Claude Managed Agents</b> (a pre-built harness running in managed infrastructure, best for long-running and asynchronous work). Managed Agents are defined by an <b>agent</b> (model, system prompt, tools, MCP servers, Skills), an <b>environment</b> (cloud sandbox or self-hosted sandbox), <b>sessions</b> and <b>events</b>. Choosing a pattern and choosing a runtime are separate decisions (see lesson 1.6).</p>` },
      { h: "How Skills work (Agent Skills docs)", html: `<ul><li><b>Progressive disclosure in three levels:</b> the <code>name</code> and <code>description</code> from the <code>SKILL.md</code> frontmatter are always loaded (about 100 tokens per Skill). The <code>SKILL.md</code> body loads when the Skill triggers (Anthropic suggests keeping it under 5k tokens). Bundled files load only when read, and scripts run with only their output entering context.</li><li>The <b>description decides triggering</b>, so it must say what the Skill does and when to use it.</li><li>Skills work across Claude Code, the Claude API (through the code execution tool's container), claude.ai and Managed Agents. On the API they aren't ZDR-eligible.</li><li>A third-party Skill is code and instructions that run with your agent's access. Treat it as a supply-chain dependency: review it, then pin it.</li></ul>` },
      { h: "How the official prep course frames the choice", html: `<ul>
<li>Patterns sit on a spectrum: augmented LLM, then workflows (prompt chaining, routing, parallelization, evaluator-optimizer), then agents.</li>
<li>The course weighs five factors: <b>predictability, error cost, observability, latency and cost</b>. The tightest constraint decides, and when error cost is the binding one, it picks the pattern.</li>
<li>It names five reference architectures (an agent, RAG, a document-processing pipeline built on evaluator-optimizer, routing, and a coding agent) and says to combine them when different parts of a system fail in different ways.</li>
<li>Its most common mistake: using retrieval as a stand-in for <b>live state</b>. A balance or order status lives in your system and needs a tool call, not a search over indexed documents.</li>
</ul>` }
    ],
    example: { title: "Worked example", html: `<p>A university wants (a) the same five-step transcript evaluation for every application, (b) a student helpdesk where questions fall into admissions, financial aid and housing, and (c) a research assistant that explores unfamiliar literature. The fits are (a) <b>prompt chaining</b>, (b) <b>routing</b>, and (c) an <b>agent</b>. If ten departments need the same 'grading-policy' procedure inside their own agents, package it as a <b>Skill</b>.</p>` },
    inExam: `The exam penalizes over-engineering as much as under-engineering. A fixed pipeline handled by an autonomous agent is wrong, and so is one mega-prompt for a task that needs staged quality gates.`,
    traps: [
      { t: "An agent for a fixed pipeline", d: "Autonomy adds cost, latency and audit complexity when the steps never vary.", fix: "Use a prompt-chained workflow, so code controls the fixed steps." },
      { t: "Chaining for distinct input categories", d: "When inputs fall into separate types, routing beats one chain trying to handle all of them.", fix: "Route: classify the input, then send it down a specialized path." },
      { t: "Evaluator-optimizer without criteria", d: "The refine loop needs a measurable standard to evaluate against.", fix: "Write the evaluation criteria first. If there are none, use a simpler pattern." },
      { t: "One monolithic prompt", d: "It gives you no intermediate outputs to validate or audit.", fix: "Split the work into chained steps with structured outputs and gates you can validate and log." },
      { t: "Orchestrator-workers on known steps", d: "If you can write the steps down in advance, prompt chaining does the same work more cheaply and predictably.", fix: "Use prompt chaining for steps you can write down in advance." },
      { t: "Agent for an audited process", d: "Agent paths change from run to run, which conflicts with an audit requirement to see the same steps every time.", fix: "Use a workflow with logged, structured outputs at every step." },
      { t: "Retrieval for live data", d: "Indexed documents go stale. Current records such as balances, orders or tickets come from a tool call to the system that owns them.", fix: "Call a tool on the system of record for current state; keep retrieval for documents." }
    ],
    rules: [
      ["The same steps run in the same order every time (e.g. an identical KYC review) and auditors must see each intermediate result", "Workflow: prompt chaining with structured outputs per step, code gates and logging", "Code controls the path, so every run is predictable and auditable. An agent's path changes from run to run."],
      ["Inputs fall into distinct categories that are best handled differently (e.g. admissions, financial aid and housing questions)", "Routing workflow: classify the input, then send it down a specialized path", "Each path can be tuned for its category. One chain that handles every type does each of them less well."],
      ["The path can't be written down in advance, the value justifies the cost and latency, and errors can be caught (tests, review, rollback)", "Agent", "Only open-ended tasks need the model to choose its own steps, and recoverable errors make that autonomy safe."],
      ["The same procedure must be reused and governed across many agents or teams", "Package it as a Skill", "Written once, versioned, and loaded only when relevant: about 100 tokens of metadata until it triggers."],
      ["Subtasks can't be predicted; each finding decides the next step", "Orchestrator-workers", "A central model plans subtasks at run time. If you could write the steps down, prompt chaining would be cheaper."],
      ["A written quality standard exists and a revision pass measurably helps (e.g. a 12-point brand checklist)", "Evaluator-optimizer", "Both preconditions hold: clear criteria to check against, and measurable gain from iterating."],
      ["Subtasks are independent, or several opinions are needed for confidence", "Parallelization: sectioning (independent parts) or voting (the same task run several times)", "Independent work runs at the same time, and voting raises confidence in the answer."],
      ["A single-turn task needs outside knowledge or one action", "Augmented LLM: one call with retrieval, tools or memory attached", "It is the simplest pattern that meets the need. No loop is required."],
      ["The question needs live data (an account balance, order status, ticket state)", "A tool call to the system that owns the record, not retrieval", "Indexed documents go stale. Using retrieval for live state is the prep course's most common mistake."],
      ["The task has high-stakes side effects", "Narrow the model's control: the agent proposes, code or a human disposes", "The risk profile sets the delegation boundary."],
      ["Two options both meet every requirement", "Choose the simpler one", "Anthropic's guidance: use the simplest solution that works and add complexity only when it measurably improves outcomes."],
      ["Different parts of one system fail in different ways (e.g. live lookups, document Q&A and a fixed review pipeline)", "Combine reference architectures, one per part", "The prep course says to combine its reference architectures (agent, RAG, document pipeline, routing, coding agent) when parts fail differently."]
    ],
    terms: [
      ["Augmented LLM", "A single model call enhanced with retrieval, tools and/or memory. The basic building block."],
      ["Workflow", "A system where LLM calls and tools are orchestrated through predefined code paths."],
      ["Agent", "A system where the model dynamically directs its own process and tool use, in a loop with feedback from the environment."],
      ["Skill", "A folder with a SKILL.md (plus optional scripts or resources). Its description stays in context and the full contents load only when relevant."],
      ["Delegation boundary", "The line between what code or humans control and what the model decides."],
      ["Selection cue", "The fact in a scenario that satisfies a pattern's precondition and points to it."],
      ["Claude Managed Agents", "Anthropic's hosted agent harness: agents, environments (sandboxes), sessions and events, for long-running and async work."]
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
    more: [
      {
        q: "A marketing team wants product copy that meets a written 12-point brand checklist. First drafts usually fail 2–3 points, and a revision pass addressing the failed points fixes them. Which pattern fits?",
        options: [
          "Routing",
          "Evaluator-optimizer",
          "Orchestrator-workers",
          "A single augmented call"
        ],
        answer: 1,
        why: "Both preconditions hold: clear evaluation criteria (the checklist) and measurable improvement from iteration. Routing needs distinct input categories, orchestrator-workers needs unpredictable subtasks, and a single call has already been shown to miss points."
      }
    ],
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
      ["Claude Managed Agents overview", "https://platform.claude.com/docs/en/managed-agents/overview"],
      ["Skills in Claude Code", "https://code.claude.com/docs/en/skills"],
      ["Claude Academy: Introduction to agent skills", "https://academy.claude.com/courses/introduction-to-agent-skills"],
      ["Official prep course: Claude Platform & Solution Design", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/claude-platform-solution-design"]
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
      { h: "Observability requirements", html: `<p>Each subagent run should carry a trace ID linking it to the parent task, with its inputs, tool calls, status and outputs logged. That lets you answer 'which subagent produced this claim?' and 'why is this section missing?'.</p>` },
      { h: "When multi-agent is worth it", html: `<p>Anthropic's write-up of its multi-agent research system says multi-agent works best for <b>breadth-first</b> work: many independent directions explored in parallel. In their data, agents use about <b>4×</b> the tokens of chat, and multi-agent systems about <b>15×</b>, so the task's value must pay for it. It struggles when agents must share context tightly or depend on each other's intermediate results (most coding tasks have fewer truly parallel parts than research). Anthropic's cost guide adds: in its measurements, delegating to cheaper workers won mainly when the work was <b>larger than one context window</b> or routine with a long cost tail; for one dependent chain, a single model at lower effort did better.</p>` },
      { h: "What every subagent brief must contain", html: `<p>A subagent knows only what its brief says (unless it is a <i>fork</i> that inherits the conversation, a Claude Code option). Anthropic's research team found that without detailed task descriptions, subagents duplicate work, leave gaps or miss information. Each brief needs:</p><ol><li>an explicit <b>objective</b></li><li>an expected <b>output format</b></li><li><b>tool and source guidance</b></li><li>clear <b>task boundaries</b></li></ol>` },
      { h: "Failure signatures", html: `<table><thead><tr><th>Signature in the output</th><th>Root cause</th><th>Fix</th></tr></thead><tbody>
        <tr><td>Systematic gaps (a whole aspect missing)</td><td>Narrow decomposition by the orchestrator</td><td>Rewrite the decomposition to cover the full goal</td></tr>
        <tr><td>Near-identical sections</td><td>Overlapping scopes</td><td>Partition boundaries in the briefs</td></tr>
        <tr><td>Ten agents for a one-fact check</td><td>Effort not scaled to complexity</td><td>Match agent count and tool budget to task difficulty</td></tr>
        <tr><td>Confident claims nobody can trace</td><td>Findings passed as free prose</td><td>Structured claim + source fields across every boundary</td></tr></tbody></table><p>Duplication <i>and</i> gaps together point to the orchestrator's briefs, not to subagent capability. Adding more agents with the same briefs adds more overlap.</p>` },
      { h: "Decomposition techniques (fixed vs dynamic, four axes)", html: `<ul><li><b>Fixed</b> (design time, prompt chaining) when you can write the steps in advance; <b>dynamic</b> (run time, orchestrator-workers) when each finding decides the next step.</li><li>Axes: by <b>stage</b> (extract → analyze → draft → review), by <b>section</b> (one unit per document, in parallel), by <b>perspective</b> (security view + performance view, or voting), by <b>specialism</b> (different tools, prompts or models).</li><li><b>Attention dilution:</b> one pass over too much material gives uneven depth. The fix has two required parts: per-unit local passes <b>plus</b> a separate integration pass for cross-unit issues. A bigger model or window doesn't fix uneven attention.</li><li>Pass <b>schema-structured</b> results between stages and add code <b>acceptance gates</b> so one invented field in stage 2 doesn't become a confident conclusion in stage 5.</li><li>Don't decompose unless quality measurably improves, the task can't fit one context, or stages need independent verification.</li></ul>` },
      { h: "Orchestration mechanics", html: `<ul><li>Parallel where independent, sequential where dependent.</li><li>Checkpoint long runs so a failure resumes instead of restarting (restarts are expensive at ~15× tokens).</li><li>Route communication through the orchestrator by default: it concentrates control and observability.</li><li>In Claude Managed Agents, an agent can delegate to <b>subagents</b> (each in its own session thread), run a <b>dynamic workflow</b> (a program that runs many agents and combines results), or consult an <b>advisor</b> model. You can restrict delegation to predefined, versioned agents by turning off inline agents.</li></ul>` }
    ],
    example: { title: "Worked example", html: `<p>An orchestrator assigns 'research pricing' to one subagent and 'research enterprise plans' to another. Both report enterprise pricing, with different numbers. This is a task-boundary overlap. Rewrite the specs so they are mutually exclusive, and require each claim to carry a source URL so the orchestrator can resolve conflicts.</p>` },
    inExam: `Match the symptom to the seam. Contradictions or no provenance → <b>synthesis</b>. Silent omission after a failure → <b>control flow</b>. Duplicate or missing coverage → <b>boundaries</b>.`,
    traps: [
      { t: "More subagents", d: "Adding subagents multiplies the seams. It doesn't fix the seam that's failing.", fix: "Find which seam is failing (task boundaries, control flow or synthesis) and fix that seam." },
      { t: "A smarter orchestrator model", d: "A stronger model can't reconcile results that carry no provenance, or recover a section it never received.", fix: "Require structured results with provenance and status, and make the orchestrator track failures." },
      { t: "Sharing all context", d: "Giving subagents the full parent history breaks isolation and bloats context.", fix: "Pass each subagent only what it needs: objective, scope, output format and constraints." },
      { t: "Multi-agent for a single-context task", d: "If one agent handles it in one context with no parallel breadth, the ~15× token cost buys nothing.", fix: "Use a single agent; keep multi-agent for parallel, breadth-first work." },
      { t: "Bigger model for uneven depth", d: "Attention dilution is a decomposition problem: use local passes plus an integration pass.", fix: "Use per-unit local passes plus a separate integration pass." },
      { t: "Assuming shared knowledge", d: "Non-fork subagents don't see the orchestrator's conversation or each other's findings. Put everything needed in the brief.", fix: "Write complete briefs: objective, output format, tool and source guidance, and boundaries." }
    ],
    rules: [
      ["Subagents return contradictory figures, or nobody can tell where a claim came from", "Structured result contracts: claim, source, status and confidence", "Synthesis can only resolve conflicts it can trace. A smarter orchestrator can't reconcile results that carry no provenance."],
      ["A subagent fails (rate limit, timeout) and its section silently disappears from the final report", "Control flow: the orchestrator tracks each subagent's status and retries with backoff, or marks the section incomplete", "A silent omission means nobody owned error recovery."],
      ["Two subagents cover the same ground, or part of the goal has no owner", "Rewrite the briefs as mutually exclusive, collectively complete subtask specs", "Overlap and gaps come from how the orchestrator split the work, not from the subagents' ability."],
      ["Duplicated sections and gaps appear together", "Fix the orchestrator's decomposition and briefs. Don't add agents", "More agents with the same briefs only add more overlap."],
      ["High-value, breadth-first research across many independent directions", "An orchestrator with parallel subagents", "Multi-agent works best for parallel breadth, and the task's value must pay for about 15× the tokens of chat."],
      ["The task fits in one context and its steps depend tightly on each other (most coding tasks)", "A single agent, at lower effort if cost matters", "Multi-agent struggles when agents must share context or each other's intermediate results, and the ~15× token cost buys nothing."],
      ["One pass over a long document flags an issue in one section but misses the same issue in later sections", "Per-section passes plus a separate integration pass", "This is attention dilution, a decomposition problem. A bigger model or window doesn't fix uneven attention."],
      ["Subagents duplicate work or miss information they were assumed to know", "Give every brief an objective, output format, tool and source guidance, and clear boundaries", "A non-fork subagent sees only its brief, not the orchestrator's conversation."],
      ["Ten subagents are launched for a one-fact check", "Scale agent count and tool budget to the task's difficulty", "Effort should match complexity; over-spawning only multiplies cost."],
      ["A long multi-agent run fails midway and has to start again from the beginning", "Checkpoint the run so a failure resumes instead of restarting", "Restarts are expensive when the run uses ~15× chat tokens."],
      ["You must answer 'which subagent produced this claim?' or 'why is this section missing?'", "A trace ID per subagent run, linked to the parent task, with inputs, tool calls, status and outputs logged", "Traceable runs turn synthesis and control-flow failures into something you can diagnose."],
      ["A value invented in stage 2 turns into a confident conclusion by stage 5", "Pass schema-structured results between stages, with code acceptance gates", "A gate between stages stops one bad field from compounding."]
    ],
    terms: [
      ["Orchestrator", "The coordinating agent that plans subtasks, dispatches subagents, tracks their status and synthesizes results."],
      ["Subagent", "An agent run with its own isolated context, instructions and tools, delegated a bounded subtask."],
      ["Result contract", "The structured output schema a subagent must return (claims, sources, status), which enables synthesis and audit."],
      ["Provenance", "The traceable origin of each claim: which subagent produced it, and from which source."],
      ["Attention dilution", "Uneven depth when one pass covers too much material."],
      ["Integration pass", "A separate pass that looks for issues spanning units that per-unit passes can't see."],
      ["Acceptance gate", "A code check between stages that stops bad intermediate output from flowing on."],
      ["Subagent brief", "The task description a subagent receives: objective, output format, tool/source guidance, boundaries."]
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
    more: [
      {
        q: "A contract-review pipeline asks one call to review a 300-page master agreement. It flags an indemnity cap issue in section 4 but misses the identical issue in sections 9 and 17. What's the right fix?",
        options: [
          "Move to a model with a larger context window",
          "Per-section review passes plus a separate integration pass for cross-section issues",
          "Add 'be thorough' to the prompt",
          "Run the same single pass three times and vote"
        ],
        answer: 1,
        why: "Inconsistent depth on identical patterns is attention dilution. Local passes give every section full attention; the integration pass catches issues that span sections. The document already fits in context, so a bigger window doesn't help."
      }
    ],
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
      ["Subagents in Claude Code", "https://code.claude.com/docs/en/sub-agents"],
      ["How we built our multi-agent research system", "https://www.anthropic.com/research/multi-agent-research-system"],
      ["Multiagent orchestration (Managed Agents)", "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration"],
      ["Optimizing for cost and intelligence", "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence"],
      ["OpenTelemetry tracing", "https://platform.claude.com/docs/en/manage-claude/opentelemetry"],
      ["Claude Academy: Introduction to subagents", "https://academy.claude.com/courses/introduction-to-subagents"]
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
      { h: "Cost levers that keep value", html: `<p>Prompt caching (reads cost a small fraction of base input, and caching also cuts time to first token), the Batch API (50% off for work that can wait; most batches finish within an hour, and requests not processed within 24 hours expire), routing easy traffic to a smaller tier, and lower effort for simple routes. These cut solution cost without giving up the outcome.</p>` },
      { h: "Efficiency or transformation?", html: `<p>Ask one question: <b>does the capability already exist in the business?</b> Doing an existing process faster or cheaper is <b>efficiency</b>, whatever the vendor slide calls it. A capability the business couldn't offer before (a new service, a new decision speed) is <b>transformation</b>. <b>Productivity</b> is about people assisted by AI (output per person, time to competence), not automated processes.</p>` },
      { h: "Caching and batching pull latency in opposite directions", html: `<ul><li><b>Caching</b> helps the request path: a repeated static prefix (system prompt, policy, tools) is cheaper and faster to process.</li><li><b>Batching</b> helps work outside the request path: half price, but results arrive later. Good for overnight rewrites; wrong for a user who is waiting.</li><li>Multi-agent designs multiply token use (~15× chat in Anthropic's data), so name the pillar that pays for it.</li></ul>` },
      { h: "Engineer the SLA; don't assume it", html: `<ul><li><b>Latency:</b> split the p95 budget into per-stage budgets. Sequential stages add up, so a 3-second p95 can't contain two sequential large-model calls with long outputs.</li><li><b>Availability:</b> targets force fallback design: degraded modes, queues, human fallback.</li><li><b>Quality:</b> an accuracy SLA needs an eval connected to the feedback loop; an unmeasured quality SLA means nothing.</li><li><b>Value case:</b> measure the baseline before building, state the hypothesis (pillar, metric, target, method), and check it after launch.</li></ul>` }
    ],
    example: { title: "Worked example", html: `<p>A contact center's pillar is <b>efficiency</b> (handle time), with a $40k/month ceiling. Proposals: (a) a voice clone of the CEO for greetings, (b) real-time after-call summary drafting, (c) a multi-agent sentiment analytics platform, (d) migrating to the top model tier everywhere. (b) cuts handle time directly at a modest token cost. (a) adds no efficiency, (c) blows the budget for insight rather than efficiency, and (d) raises cost with no evidence it helps handle time.</p>` },
    inExam: `Ignore 'innovative' and 'future-proof'. Find the KPI named in the stem, check the ceiling, and choose the option that moves that KPI.`,
    traps: [
      { t: "Optimizing the wrong pillar", d: "An option that improves quality when the stated pillar is cost.", fix: "Find the pillar named in the stem and choose the option that moves it." },
      { t: "Ceiling breach", d: "An option with the biggest gain that exceeds the budget or breaks the SLA.", fix: "Eliminate every option over the budget or SLA first, then compare what's left." },
      { t: "Unmeasurable value", d: "Benefits with no metric or baseline can't be shown to maximize a measurable outcome.", fix: "Prefer options with a baseline, a metric and a target that can be checked after launch." },
      { t: "Calling automation 'transformation'", d: "Automating an existing process is efficiency. Transformation needs a capability the business didn't have.", fix: "Call faster or cheaper versions of an existing process efficiency; keep 'transformation' for genuinely new capability." },
      { t: "Largest model for every step", d: "Right-size per step against your own eval; the smallest model that clears the bar serves the cost pillar.", fix: "Right-size each step to the smallest model that passes your eval." }
    ],
    rules: [
      ["Several feature proposals plus a budget or SLA ceiling", "Eliminate every option that breaks the ceiling, then choose the biggest measurable gain on the stated pillar per unit of cost", "An option that breaks a ceiling is wrong however big its gain."],
      ["The pillar is cost and quality must stay where it is", "Prompt caching, the Batch API, tier routing or effort tuning before cutting features", "These cut solution cost without giving up the outcome."],
      ["An existing process is made faster or cheaper, even if the proposal calls it 'transformation'", "Efficiency pillar", "Transformation needs a capability the business didn't have before."],
      ["A new service or capability the business couldn't offer before", "Transformation pillar, with a measurable outcome and baseline", "Even transformation must be shown with a metric; a claim alone is not value."],
      ["The KPI is output per person (cases closed per agent, contracts reviewed per lawyer)", "Productivity pillar: AI that assists the people doing the work", "Productivity is about people assisted by AI, not about fully automated processes."],
      ["Nobody is waiting for the result (overnight rewrites, bulk summaries)", "Batch API at 50% off, outside the request path", "Most batches finish within an hour and requests not processed within 24 hours expire, so it suits waiting-tolerant work, not live users."],
      ["A static prefix (policy, system prompt, tools) repeats on every live request", "Prompt caching", "It makes the repeated prefix cheaper and cuts time to first token on the request path."],
      ["A benefit is described only as 'innovative' or 'future-proof', with no metric", "Ask for a measured baseline and a stated hypothesis: pillar, metric, target and method", "Value that can't be measured can't be shown to beat the alternatives."],
      ["A tight p95 (e.g. 3 seconds) must cover several model calls", "Split the p95 into per-stage budgets; sequential stages add up", "Two sequential large-model calls with long outputs can't fit inside a tight p95."],
      ["The proposal promises an accuracy SLA", "Back it with an eval connected to the feedback loop", "An unmeasured quality SLA means nothing."],
      ["An availability target is stated", "Design fallbacks: degraded modes, queues, a human fallback", "Availability targets force fallback design; the model alone can't promise uptime."],
      ["A proposal moves every step to the largest model", "Right-size each step against your own eval: the smallest model that clears the bar", "Raising cost with no evidence of gain on the pillar fails the value test."]
    ],
    terms: [
      ["Value pillar", "A business outcome category (efficiency, transformation, productivity, solution cost, performance SLA) used to rank options."],
      ["Cost ceiling", "The maximum spend the option must stay under. A hard constraint, not a preference."],
      ["Cost per completed task", "Total spend divided by successfully finished tasks. A better efficiency metric than cost per request."],
      ["p95 budget", "The time within which 95 of every 100 requests must finish, split into per-stage budgets."],
      ["Value hypothesis", "The pillar, metric, target and measurement method stated before building and checked after."],
      ["KPI (key performance indicator)", "A measurable business outcome, such as resolution rate or hours saved, used to judge whether a solution delivers value."]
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
    more: [
      {
        q: "A hotel chain's pillar is cost (cost per room description vs. staff time), with no latency requirement. 40,000 descriptions must be rewritten after a brand refresh. Which design best serves the pillar?",
        options: [
          "Real-time generation on the largest model as each page is viewed",
          "The smallest model that passes the brand-quality eval, run through the Batch API overnight, with the static brand guide cached",
          "A multi-agent pipeline with a reviewer agent per description",
          "Fast mode on Opus to finish sooner"
        ],
        answer: 1,
        why: "Nobody is waiting, so batching halves the price; right-sizing against an eval and caching the static brand guide cut cost further. The other options add cost the pillar doesn't justify."
      }
    ],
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
      ["Batch processing (Claude API docs)", "https://platform.claude.com/docs/en/build-with-claude/batch-processing"],
      ["Pricing", "https://platform.claude.com/docs/en/about-claude/pricing"],
      ["Optimizing for cost and intelligence", "https://platform.claude.com/docs/en/about-claude/models/optimizing-for-cost-and-intelligence"],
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
        <tr><td>Amazon Bedrock</td><td>AWS operates the inference stack and is the data processor, with zero operator access (Anthropic personnel have no access to the inference infrastructure); AWS IAM, billing, commitments and attestations; global or regional endpoints. Anthropic's docs recommend Bedrock when you need FedRAMP High or AWS as the sole data processor</td><td>Features follow Bedrock's release schedule; Bedrock sets its own model lifecycle dates</td></tr>
        <tr><td>Google Vertex AI (now documented as "Claude Models on Google Cloud (Google managed)")</td><td>Google operates the models in its Agent Platform; Google Cloud IAM and billing; global, multi-region or regional endpoints</td><td>Possible feature lag; Google sets its own rate limits and lifecycle dates</td></tr>
        <tr><td>Microsoft Foundry</td><td>Azure Marketplace billing and Entra ID; deployments "Hosted on Azure" (Anthropic-operated service on Azure infrastructure, Global or US Data Zone) or "Hosted on Anthropic"</td><td>Some models and features only when hosted on Anthropic; check per-feature availability. HIPAA needs a BAA with Anthropic plus the HIPAA configuration on the Azure subscription</td></tr></tbody></table>
        <p class="small">Anthropic now also operates two marketplace-billed versions of its own API: <b>Claude Platform on AWS</b> and <b>Claude Models on Google Cloud (Anthropic managed)</b>. Access and billing go through the cloud account, but Anthropic is the data processor and runs inference. On Claude Platform on AWS, features typically ship the same day as on the first-party API. Don't confuse them with Bedrock or Vertex AI, where the cloud provider operates inference.</p>` },
      { h: "Agent runtimes", html: `<table><thead><tr><th>Runtime</th><th>Who owns the loop, state and sandbox</th><th>Choose when</th></tr></thead><tbody>
        <tr><td>Messages API loop</td><td>You: you write the tool loop, store state, and run tools</td><td>Full control, custom approval flows, any surface</td></tr>
        <tr><td>Self-hosted Agent SDK / headless Claude Code</td><td>You host it; you get Claude Code's harness and built-in tools (files, bash, search), subagents, hooks and permissions</td><td>You need a capable coding or filesystem agent inside your own boundary</td></tr>
        <tr><td>Claude Managed Agents (beta)</td><td>A hosted agent harness: versioned agents, stateful sessions, an event stream, and a sandbox per session. By default Anthropic runs both the service and the cloud sandboxes. Variants: <b>self-hosted sandboxes</b> (your infrastructure runs the tools) and <b>self-hosted Managed Agents</b> (you run the service and its PostgreSQL store; model calls can go to Bedrock, Google Cloud, Foundry or your gateway)</td><td>You don't want to build the loop, state and sandbox yourself, and the surface you need offers it</td></tr></tbody></table>` },
      { h: "Facts to know (Anthropic developer docs, checked Dec 5, 2026)", html: `<ul><li><b>Where Managed Agents runs:</b> in beta on the Claude API, Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed). Since <b>December 1, 2026</b> it is also in beta on <b>Amazon Bedrock</b>, where AWS operates and bills it, IAM controls access, and the built-in tools run in your AWS account (for example on Bedrock AgentCore Runtime) or on your own machine. It is not listed for Microsoft Foundry or for Google-managed Vertex AI.</li><li><b>Retention:</b> Managed Agents is not eligible for ZDR or HIPAA readiness. Sessions are stateful and transcripts persist until you delete them. The only ZDR exception is self-hosted Managed Agents under a Legacy ZDR arrangement.</li><li><b>ZDR governs retention, not residency.</b> It never moves processing into your boundary.</li><li><b>Model availability differs by surface.</b> For example, the Fable and Mythos models require 30-day retention, Mythos is limited-access, and partner clouds set their own retirement dates.</li></ul><p class="small">The exam guide's official sample item 1 was written for a case where the hosted runtime isn't available on the required surface. The reasoning still holds: the surface you must use limits which runtimes you can choose, so always check current availability.</p>` },
      { h: "What the runtime choice trades", html: `<table><thead><tr><th>Trade-off</th><th>Messages API loop</th><th>Self-hosted Agent SDK / headless Claude Code</th><th>Claude Managed Agents</th></tr></thead><tbody>
        <tr><td>Session state</td><td>You store it</td><td>You store it</td><td>Anthropic keeps the event history; fetch it any time</td></tr>
        <tr><td>Sandbox for tools</td><td>You build it</td><td>You run it (containers, permissions)</td><td>Managed cloud sandbox, a self-hosted sandbox, or fully self-hosted Managed Agents</td></tr>
        <tr><td>Caching and compaction</td><td>You configure them</td><td>Built into the harness (automatic prompt caching and auto-compaction)</td><td>On by default</td></tr>
        <tr><td>Data custody</td><td>Yours</td><td>Yours</td><td>Stateful sessions persist until deleted; not ZDR/HIPAA-eligible</td></tr>
        <tr><td>Surfaces</td><td>All</td><td>All (point it at any surface)</td><td>Claude API, Bedrock (AWS-operated beta), Claude Platform on AWS, Google Cloud (Anthropic managed)</td></tr></tbody></table>` },
      { h: "Three layers to keep apart (official prep course)", html: `<p>The <i>Claude Platform &amp; Solution Design</i> prep course asks you to "distinguish between the Claude entry points a user sees, the build-time interfaces an engineer codes against, and the delivery routes an enterprise procures", and to rule out the ones a governance or regulated-industry constraint forbids <b>before any other trade-off applies</b>.</p>
<ul>
<li><b>Entry points a user sees:</b> Claude.ai (consumer tiers and Claude for Work), Claude Code, and the agents that extend Claude into a specific place: Claude Cowork on the desktop, Claude in Chrome and Claude for Excel.</li>
<li><b>Build-time interfaces an engineer codes against:</b> the direct API, the language SDKs, MCP, and the Agent SDK. They layer on one another rather than competing.</li>
<li><b>Delivery routes an enterprise procures:</b> the Anthropic API, Amazon Bedrock, Google Cloud, Microsoft Foundry (the surfaces in the table above).</li>
</ul>
<p>The same course asks where each entry point fits "and what customization belongs at each layer". Apply the hard constraint first, then compare the options that are left.</p>` },
      { h: "Decision rules from the prep course", html: `<ul>
<li><b>Which interface:</b> one request and one response, use the API or an SDK (the SDK is the default; drop to raw HTTP only for a feature the SDK doesn't expose yet). The same tools needed from several Claude clients, use MCP. Claude acting over many turns inside your own product, use the Agent SDK.</li>
<li><b>Anthropic SDK vs Agent SDK:</b> the Anthropic SDK wraps the API and doesn't run a loop. The Agent SDK runs the same loop that powers Claude Code; you trade fine control of the loop for not writing it.</li>
<li><b>MCP vs API tool use:</b> different layers, not alternatives. MCP is how a tool is shared and discovered across clients; tool use is how Claude calls a tool in one request. If only one client will use it, MCP adds overhead without payback.</li>
<li><b>Delivery route:</b> the model behaves the same on every route. The route decides billing, identity, region and contract, so follow the cloud commitment the partner already has. Cloud routes can lag the first-party API on new features.</li>
<li><b>Regulated constraints rule options out first.</b> For example, privileged legal review goes through the API or SDK behind the firm's own app and logging gateway, and a BAA covers a specific configuration, not every route.</li>
</ul>` }
    ],
    example: { title: "Worked example", html: `<p>A hospital requires PHI processing to stay on Azure under its existing Microsoft agreements, and would like a hosted agent loop. Residency and compliance are binding, so it uses <b>Claude in Microsoft Foundry</b> (hosted on Azure, with a signed BAA and the HIPAA configuration on its subscription) and a <b>self-hosted</b> runtime (a Messages API loop or the Agent SDK) in its own Azure environment. Managed Agents isn't offered on Foundry and isn't HIPAA-eligible anyway, so the hospital accepts owning session state and the sandbox, plus possible feature differences. A hosted Anthropic runtime would break the binding constraint.</p>` },
    inExam: `Name the binding constraint, pick the surface that satisfies it, then accept the trade-offs that surface brings. Reject any option that claims all requirements are met with 'no trade-off' when they conflict.`,
    traps: [
      { t: "ZDR as residency", d: "Zero data retention shortens how long data is kept. It does not keep processing in a region or boundary.", fix: "For residency, use a surface or setting that processes inside the required boundary (a cloud-operated surface in the right region, or the API's inference_geo and workspace geo controls)." },
      { t: "Hosted runtime everywhere", d: "Assuming Managed Agents exists on every surface, or that it works the same everywhere. It isn't on Foundry or Vertex AI, and on Bedrock it is an AWS-operated beta.", fix: "Check runtime availability on the required surface. Managed Agents is on the Claude API, Claude Platform on AWS, Google Cloud (Anthropic managed) and Bedrock (beta); elsewhere, self-host the loop." },
      { t: "Marketplace billing ≠ cloud-operated inference", d: "Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed) are billed through the cloud, but Anthropic operates them and processes the data. If the obligation is 'the cloud provider must be the only processor', choose Bedrock or Vertex AI.", fix: "If the cloud provider must be the only processor, choose Bedrock or Vertex AI." },
      { t: "Mirroring data", d: "Copying documents into your cloud while still sending model inputs elsewhere doesn't satisfy residency.", fix: "Send the model inputs themselves to a surface that processes inside the required boundary." },
      { t: "ZDR assumed for every model", d: "Fable 5.x requires 30-day retention and isn't available under Legacy ZDR unless Anthropic authorizes it. A ZDR requirement can rule a model out.", fix: "Check each model's retention terms, and choose a ZDR-eligible tier or get Anthropic's authorization." },
      { t: "HIPAA everywhere", d: "Anthropic's HIPAA readiness covers the Claude API, Claude Platform on AWS, Google Cloud (Anthropic managed) and Foundry with configuration. Bedrock and Google-managed Vertex follow their own compliance terms; Managed Agents and Claude Code aren't covered.", fix: "Use only HIPAA-covered surfaces and HIPAA-eligible features, with a BAA and the required configuration." },
      { t: "Comparing cost or latency before compliance", d: "If a governance or residency rule rules out a route, its price or speed doesn't matter. Eliminate first, then weigh trade-offs.", fix: "Eliminate the routes the constraint forbids, then compare cost and latency." },
      { t: "Claude Code for non-engineering staff", d: "The course's bank case: branch staff don't run terminals. Pick the entry point after naming the user; a web app on the API fits an operational workflow.", fix: "Name the user first. Operational staff get a web app built on the API." },
      { t: "MCP by default", d: "MCP earns its cost when the same tools are reused across Claude clients. With one client, plain tool use is simpler.", fix: "Use plain tool use for one client; use MCP when the tools are shared across Claude clients." },
      { t: "Compliance checks in subagents", d: "A high-consequence check belongs in deterministic server-side code or hooks, not in a model-driven subagent.", fix: "Put high-consequence checks in deterministic server-side code or hooks." }
    ],
    rules: [
      ["'Model inputs must stay inside our AWS or Google Cloud boundary', or 'the cloud provider must be the only data processor'", "That cloud's cloud-operated surface (Amazon Bedrock or Vertex AI) with a self-hosted runtime, or Managed Agents on Bedrock (beta) where offered. Accept feature lag", "On Bedrock and Vertex AI the cloud provider operates inference. Anthropic's docs recommend Bedrock for FedRAMP High or AWS as the sole processor."],
      ["The company wants cloud marketplace billing and IAM, plus feature parity with the Claude API", "Claude Platform on AWS, or Claude Models on Google Cloud (Anthropic managed)", "Billing goes through the cloud, but Anthropic runs inference and processes the data, so these don't satisfy a 'cloud provider is the only processor' rule."],
      ["Newest features first, no residency constraint, and a small team that doesn't want to run agent infrastructure", "The Anthropic API with Claude Managed Agents", "The first-party API gets features first, and Managed Agents hosts the loop, session state and sandbox."],
      ["A coding or filesystem agent must run inside your own infrastructure", "The self-hosted Agent SDK or headless Claude Code", "You get Claude Code's harness (files, bash, search, subagents, hooks, permissions) inside your own boundary."],
      ["Custom human approval at every tool call, or full control of the agent loop", "A Messages API loop you write", "You own the loop, so you can insert any approval flow, and it works on every surface."],
      ["PHI must be processed on the first-party API", "A HIPAA-enabled organization with a BAA, using only HIPAA-eligible features (e.g. the Messages API, prompt caching, the memory tool)", "Managed Agents, Batch processing, the Files API and code execution are not HIPAA-eligible."],
      ["ZDR is required and the Fable or Mythos tier is wanted", "Check eligibility first: these models require 30-day retention and aren't available under Legacy ZDR unless Anthropic authorizes it", "A ZDR obligation can rule a model out."],
      ["A hosted agent harness is wanted inside AWS", "Managed Agents on Amazon Bedrock (beta, operated and billed by AWS) or Claude Platform on AWS. Check each one's data terms", "On Bedrock, AWS operates it and the built-in tools run in your AWS account; on Claude Platform on AWS, Anthropic is the processor."],
      ["A hospital must keep PHI on Azure under its Microsoft agreements and would like a hosted agent loop", "Claude in Microsoft Foundry (hosted on Azure, BAA plus the HIPAA configuration) with a self-hosted runtime in its own Azure environment", "Managed Agents isn't offered on Foundry and isn't HIPAA-eligible, so the hospital accepts owning session state and the sandbox."],
      ["An option says zero data retention (ZDR) satisfies a data residency requirement", "Reject it", "ZDR governs how long data is kept, not where it is processed."],
      ["A governance or residency rule applies and the options also differ on price or speed", "Eliminate the routes the rule forbids first, then compare cost and latency", "A forbidden route's price or speed doesn't matter."],
      ["One request, one response, inside your own app", "The API through an Anthropic SDK (raw HTTP only for a feature the SDK doesn't expose yet)", "The SDK wraps the API and doesn't run a loop; it's the default build-time interface."],
      ["The same tools are needed from several Claude clients", "Expose them as an MCP server", "MCP is how a tool is shared and discovered across clients. With only one client, plain tool use is simpler."],
      ["Claude must act over many turns inside your own product, and you don't want to write the loop", "The Agent SDK", "It runs the same loop that powers Claude Code; you trade fine control of the loop for not writing it."],
      ["The users are non-engineering staff (e.g. bank branch employees)", "A web app built on the API, not Claude Code", "Name the user before choosing the entry point. Branch staff don't work in terminals."],
      ["A high-consequence compliance check sits inside a multi-agent system", "Deterministic server-side code or hooks, not a model-driven subagent", "A check that must always run can't depend on a model choosing to run it."],
      ["The enterprise already has a cloud commitment and nothing regulatory or feature-related blocks it", "Use that cloud's delivery route", "The model behaves the same on every route. The route decides billing, identity, region and contract."]
    ],
    terms: [
      ["Deployment surface", "Where Claude inference is served: Anthropic API, Amazon Bedrock, Google Vertex AI (Claude Models on Google Cloud, Google managed) or Microsoft Foundry, plus the Anthropic-operated marketplace options Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed)."],
      ["Self-hosted sandbox", "A Managed Agents option where Anthropic runs the service but the agent's tools execute on infrastructure you control."],
      ["Agent runtime", "What runs the agent loop and tools: your own Messages API loop, the self-hosted Agent SDK or headless Claude Code, or Claude Managed Agents."],
      ["Zero data retention (ZDR)", "An arrangement under which request data isn't retained after processing. It concerns retention, not location."],
      ["Data custody", "Who holds and controls the data, including session state and files, at each stage."],
      ["inference_geo", "A per-request (or workspace-default) setting that pins where model inference runs, such as US-only."],
      ["HIPAA readiness", "A signed BAA plus a HIPAA-enabled organization, limited to features marked HIPAA-eligible."]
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
    more: [
      {
        q: "A healthcare startup on the first-party Claude API signs a BAA and enables HIPAA readiness. It plans a Managed Agents session that reads patient notes, plus overnight Batch jobs that summarize them. What's the problem?",
        options: [
          "Nothing: a BAA covers every API feature",
          "Managed Agents and Batch processing aren't HIPAA-eligible, so PHI must go through eligible features such as the Messages API instead",
          "HIPAA requires Amazon Bedrock",
          "PHI is fine if prompt caching is turned off"
        ],
        answer: 1,
        why: "HIPAA readiness applies only to features marked eligible. The docs list Messages API, prompt caching and the memory tool as eligible, but Managed Agents, Batch processing, the Files API and code execution as not eligible."
      }
    ],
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
      ["Agent SDK overview", "https://code.claude.com/docs/en/agent-sdk/overview"],
      ["API and data retention (ZDR, HIPAA eligibility)", "https://platform.claude.com/docs/en/manage-claude/api-and-data-retention"],
      ["Data residency", "https://platform.claude.com/docs/en/manage-claude/data-residency"],
      ["Claude in Microsoft Foundry", "https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry"],
      ["Claude Models on Google Cloud", "https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/overview"],
      ["Claude Platform on AWS", "https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws"],
      ["Claude Academy: Claude Platform 101 (Managed Agents module)", "https://academy.claude.com/courses/claude-platform-101"],
      ["Official prep course: Claude Platform & Solution Design", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/claude-platform-solution-design"]
    ]
  }
);
