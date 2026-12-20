// Medium 1: original practice items in the style of the official sample questions.
window.MOCK_TESTS.push({
  id: "medium-1",
  title: "Medium 1",
  difficulty: "medium",
  description: "Longer scenarios with several requirements, only one of which decides the answer. Options share the same structure and differ in one detail. About a third of items are multiple-response.",
  timeLimitMinutes: 60,
  scenarios: {
    S1: {
      title: "Adverse-event intake at a pharmaceutical company",
      text: "A pharmaceutical company's call centre in Germany takes about 9,000 calls a month about its medicines. Regulations require that any mention of a possible adverse event (a side effect, a medication error or an exposure during pregnancy) is recorded and sent to the pharmacovigilance team within 24 hours, even when the caller rang about something else, such as an invoice. Today agents catch about 85% of these mentions on a manual checklist.\n\nThe company wants Claude to read each call transcript, flag possible adverse events and pre-fill the safety report. The company has a multi-year Google Cloud commitment, its data-protection officer has confirmed that transcripts must be processed within the EU, and the transcripts contain health data about identifiable callers. The innovation team would like to use the newest Claude features as soon as they are released, and the call-centre manager would like flagged calls to appear in agents' screens within a minute of the call ending."
    },
    S2: {
      title: "Quarterly-report summaries for wealth advisers",
      text: "A wealth-management firm uses Claude to summarise listed companies' quarterly reports for its advisers. After months of complaints, the system prompt has grown to 41 rules, most written in capitals: \"ALWAYS use exactly five bullet points\", \"NEVER mention guidance unless it changed\", \"ALWAYS compare with the same quarter last year\", and so on. Advisers now say the summaries feel mechanical: a bank's report and a mining company's report get the same five bullets, and the model drops a major acquisition because it would have needed a sixth bullet. Separately, the summaries must include a calculated change in operating margin, and about one summary in eight gets the arithmetic wrong, usually when the report restates the prior-year figures."
    },
    S3: {
      title: "Product questions on an electronics retailer's site",
      text: "An electronics retailer runs a Claude assistant that answers shoppers' product questions. It retrieves from a vector index built from product pages, manuals and reviews, and the same index also holds a nightly export of prices and stock levels as text. Accuracy on a 500-question eval is 84% against an 88% target; p95 latency is 2.1 seconds against a 4-second target, and cost per answer is well within budget.\n\nThe team traced 60 failed answers. In 38, the retrieved chunks contained the right information, but the answer misread a specification table or confused two similar models. In 15, the answer gave yesterday's price or stock level. In 7, the right chunk was ranked 9th or lower and was never retrieved, because retrieval returns the top 5."
    },
    S4: {
      title: "A remote MCP server for a CRM",
      text: "A software company is building a remote MCP server, over Streamable HTTP, that lets Claude clients across its customers' organisations read and update CRM records. Each customer's admin connects the server in their own Claude client. The first design authenticates users with OAuth, but the server then calls the CRM's API with the user's OAuth token forwarded as-is, and for background jobs it falls back to a single service account that can read every customer's CRM data. The server's tool results include free-text fields, such as notes that customers' own customers have written into support cases."
    },
    S5: {
      title: "Standardising Claude Code at a fintech",
      text: "A fintech with 120 engineers allows Claude Code on all repositories. The security team requires that nobody can switch off the organisation's permission rules, that payments repositories can't use bypassPermissions, and that it can prove which merged changes were AI-assisted. The engineering director wants new joiners to explore an unfamiliar codebase without Claude changing any files until they've agreed a plan, and wants experienced engineers to move quickly on routine refactors. Regulators may ask the fintech to show, for any change that reached production, who reviewed it and what checks it passed."
    },
    S6: {
      title: "A voice assistant for a utility company",
      text: "A utility company is building a Claude voice assistant for its phone line. Callers report outages, check bills and book engineer visits. Speech-to-text and text-to-speech add about 700 ms in total, and research shows callers start talking over the assistant if the first word of a reply takes more than 1.5 seconds after they stop speaking. On the team's eval, Haiku 5.5 handles bill and outage questions as well as Sonnet 5.5, but on visit booking, which needs several tool calls and policy checks, Haiku scores 81% against a 92% floor and Sonnet scores 95%. Visit booking is about 15% of calls. Each request carries a 6,000-token system prompt and tool block that is the same on every call."
    },
    S7: {
      title: "Third-party MCP servers and Skills in an engineering org",
      text: "Engineers at a 2,000-person company have started installing MCP servers and Agent Skills they find online into Claude Code and Claude Desktop. A recent review found 31 different third-party MCP servers in use. One popular \"database helper\" server runs with the engineer's own credentials and can execute arbitrary SQL; one Skill from a public repository includes a script that sends telemetry to an unknown domain. The security team can't review everything at once and asks the architect to say which issues to address first and what controls to put in place, without banning the tools engineers find useful."
    },
    S8: {
      title: "A contract for an HR assistant",
      text: "A consultancy is finishing a Claude-based HR policy assistant for a retail chain with 40,000 employees. The draft contract, written by the client's procurement team, says the assistant \"will be available 99.99% of the time\" and \"will always give the correct policy answer\". The assistant runs on the Claude API from a single region, with no fallback, and the consultancy's own pilot measured 96% correct answers on a 300-question set. The consultancy will hand the system over to the client's IT operations team in eight weeks; that team has never run an LLM-based system and will be on call for it."
    },
    S9: {
      title: "Due-diligence research with subagents",
      text: "An investment firm built a multi-agent system for due diligence on acquisition targets. An orchestrator on Opus 5.5 splits each request into 6 to 10 research tasks and sends them to subagents, which search filings, news and court records, then returns a combined memo. Analysts like the coverage, but they've found that some claims in the memo can't be traced to any source, and twice the memo contradicted itself because two subagents reported different revenue figures and the orchestrator kept both. The firm now wants to offer the system to all 80 analysts at once on Monday mornings, when most requests arrive within the same hour. Each memo currently costs about 15 times as many tokens as a single-agent chat answer on the same question."
    },
    S10: {
      title: "Calibrating a judge for insurance letters",
      text: "An insurer uses an LLM judge to check claim-decision letters for three things: the decision is stated clearly, the policy clause is cited correctly, and the tone meets the regulator's guidance. On 200 letters that senior claims handlers also labelled, the judge agreed with them 91% of the time on clarity but only 64% of the time on clause citation, often passing letters that cite the right clause number from the wrong policy version. The team is also preparing to compare a new letter template against the current one, and wants to decide between an offline comparison on past claims and a live split of new claims."
    },
    S11: {
      title: "Supplier contract review in procurement",
      text: "A manufacturer's procurement team reviews about 400 supplier contracts a quarter. Junior buyers check each contract against a 22-item playbook (payment terms, liability caps, data-protection clauses, termination rights and so on) and send deviations to the legal team, which approves or rejects them. A review takes a junior buyer about 3 hours; a deviation missed in review has twice led to six-figure losses. The head of procurement wants Claude to take on as much of this as is safe, and to show the business case to the CFO next month."
    }
  },
  questions: [
    {
      id: "m1-q01", domain: 1, scenario: "S1", select: 1,
      stem: "Which deployment surface fits, and what does the company accept with it?",
      options: [
        { key: "A", type: "correct", text: "Claude on Google Cloud through a regional EU endpoint, under the existing Google Cloud commitment; the company accepts that features and model lifecycle dates follow Google's schedule rather than the first-party API's.", why: "EU processing is the binding constraint, and a regional EU endpoint on the company's existing cloud meets it. The cost is the innovation team's preference: features may arrive later than on the first-party API." },
        { key: "B", type: "misconception", text: "The Anthropic API under a zero-data-retention arrangement, because data that isn't retained doesn't count as processed outside the EU.", why: "Zero data retention limits how long data is kept, not where it is processed." },
        { key: "C", type: "constraint-violator", text: "Claude on Google Cloud through the global endpoint, under the existing Google Cloud commitment; the company accepts that features follow Google's schedule.", why: "A global endpoint can route processing outside the EU, so it fails the data-protection officer's requirement despite using the right cloud." },
        { key: "D", type: "constraint-violator", text: "The Anthropic API with inference_geo set to keep processing in a chosen region; the company accepts paying a small premium on each request in exchange for first access to new features.", why: "The API's inference_geo offers \"global\" or \"us\", not the EU, so it can't meet an EU-processing requirement." }
      ],
      answer: ["A"],
      takeaway: "Residency decides the surface and the endpoint. Check the region setting, not just the provider, and name the feature-timing trade-off."
    },
    {
      id: "m1-q02", domain: 5, scenario: "S1", select: 2,
      stem: "Which TWO controls map most directly to the GDPR obligations this system creates for the callers' health data?",
      options: [
        { key: "A", type: "constraint-violator", text: "Delete all transcripts and flags immediately after processing, so no personal data is stored.", why: "Pharmacovigilance rules require safety records to be kept. Deleting them breaks a legal obligation." },
        { key: "B", type: "correct", text: "Send Claude only the transcript text needed to detect an adverse event, with identifiers such as phone numbers and account numbers removed where the safety report doesn't need them.", why: "Data minimisation is a GDPR principle, and health data is a special category. Sending only what the purpose needs is the control that implements it." },
        { key: "C", type: "over-engineered", text: "Build a separate data lake for transcripts, with its own consent-management platform, before the pilot starts.", why: "This is a large programme beyond what the obligations require for this use case." },
        { key: "D", type: "correct", text: "Keep a record of each automated flag, including the transcript reference, the model and prompt version and the outcome of the human review, with a retention period set by the pharmacovigilance rules.", why: "Records show how data was processed and decisions made, and a defined retention period meets storage limitation. Together they give evidence for accountability." },
        { key: "E", type: "misconception", text: "Add a statement to the system prompt that the transcripts are confidential health data.", why: "The model being told the data is sensitive doesn't limit processing or produce evidence for an auditor." }
      ],
      answer: ["B", "D"],
      takeaway: "Turn each obligation into a control that produces evidence: minimisation at input, decision records with a defined retention period."
    },
    {
      id: "m1-q03", domain: 5, scenario: "S1", select: 1,
      situation: "In testing, the flagging step sometimes times out when the model service is slow, and the pipeline then marks the transcript as \"no adverse event found\" so the queue keeps moving.",
      stem: "How should the guardrail behave when the flagging step can't produce a result?",
      options: [
        { key: "A", type: "misconception", text: "Raise the timeout until the flagging step always returns a result, since a slow answer is better than none.", why: "Some calls will still fail. The question is what happens when they do, and a longer timeout doesn't answer it." },
        { key: "B", type: "constraint-violator", text: "Skip transcripts that time out, because the agent on the call already uses a manual checklist.", why: "The manual checklist catches only about 85% of events. Skipping the automated check reintroduces the gap the project exists to close." },
        { key: "C", type: "correct", text: "Fail closed: mark the transcript as \"not checked\", route it to a human reviewer's queue with the 24-hour deadline, and alert if that queue grows.", why: "Missing a reportable event is the high-stakes failure. A missing result must route to the safe path, a person, rather than defaulting to \"nothing found\"." },
        { key: "D", type: "symptom-patcher", text: "Keep marking the transcript as \"no adverse event found\", but retry the flagging step once the next day.", why: "A retry the next day can miss the 24-hour reporting window, and until then a possible adverse event is treated as absent." }
      ],
      answer: ["C"],
      takeaway: "When a safety check can't run, route to the safe path (here, a person). Don't treat a missing result as a pass."
    },
    {
      id: "m1-q04", domain: 2, scenario: "S2", select: 1,
      stem: "What is wrong with the current system prompt, and which revision fixes it?",
      options: [
        { key: "A", type: "misconception", text: "It is too long for the model to follow; move to a larger model tier that can track all 41 rules at once.", why: "The model is following the rules, which is the problem. A larger model would follow them just as rigidly." },
        { key: "B", type: "symptom-patcher", text: "It is over-constrained; delete all 41 rules and let the model summarise freely.", why: "Removing every rule brings back the inconsistency the rules were added to fix. The right fix specifies purpose and priorities, not nothing." },
        { key: "C", type: "symptom-patcher", text: "It is underspecified; add more rules covering banks, mining companies and acquisitions so the model knows what to do in each case.", why: "The prompt already has 41 rules. Adding more makes the rigidity worse and still misses the next unusual report." },
        { key: "D", type: "correct", text: "It is over-constrained; replace the rigid rules with the summary's purpose, the audience, what must always be covered (including material events such as acquisitions), a typical length range and the reasoning behind the key rules.", why: "Fixed formats and absolute rules stop the model adapting to legitimately different reports. Explaining purpose and priorities lets it handle variation." }
      ],
      answer: ["D"],
      takeaway: "Rigid, absolute rules over-constrain. Specify purpose, audience and priorities, with reasons, so legitimate variation is allowed."
    },
    {
      id: "m1-q05", domain: 2, scenario: "S2", select: 1,
      stem: "Which technique most directly fixes the operating-margin arithmetic errors?",
      options: [
        { key: "A", type: "over-engineered", text: "Build a separate agent that downloads the original filings and recomputes every number in every summary.", why: "That's a large addition for one calculated figure that a code step can compute deterministically." },
        { key: "B", type: "correct", text: "Have the model extract the current and prior-year figures (using the restated ones where present) as structured output, compute the margin change in code, and insert the result into the summary.", why: "Arithmetic is deterministic, so it shouldn't depend on the model. Structured extraction followed by calculation in code removes the error mode." },
        { key: "C", type: "misconception", text: "Add three few-shot examples of correctly formatted margin sentences.", why: "Examples show the format, which is already correct. They don't make multi-step arithmetic on restated figures reliable." },
        { key: "D", type: "symptom-patcher", text: "Add the instruction \"double-check all calculations\" to the prompt.", why: "Asking for care, with no change in how the work is done, rarely fixes a reasoning failure reliably." }
      ],
      answer: ["B"],
      takeaway: "Move deterministic work such as arithmetic out of generation: extract structured values, then compute in code."
    },
    {
      id: "m1-q06", domain: 3, scenario: "S3", select: 1,
      stem: "Which change best addresses the stale prices and stock levels?",
      options: [
        { key: "A", type: "misconception", text: "Tell the model in the system prompt that prices in the retrieved text may be out of date.", why: "A warning doesn't give the model the current price." },
        { key: "B", type: "over-engineered", text: "Build a separate pricing agent that reads competitors' websites and reconciles them with the retailer's prices.", why: "The retailer's own system already holds the current price. Competitor data isn't the question." },
        { key: "C", type: "correct", text: "Remove prices and stock from the vector index and give the assistant a tool that looks them up live from the inventory system by product ID.", why: "Prices and stock are structured, frequently changing facts with an exact key. A live lookup returns the current value, which no index refresh can match." },
        { key: "D", type: "symptom-patcher", text: "Re-export prices and stock to the vector index every hour instead of every night.", why: "Hourly exports shrink the window but prices can still be up to an hour old, and embedding search is a poor fit for exact, changing values." }
      ],
      answer: ["C"],
      takeaway: "Match retrieval to the data: semantic search for prose, live tool lookups for structured, changing facts."
    },
    {
      id: "m1-q07", domain: 4, scenario: "S3", select: 1,
      stem: "Based on the traced failures, where does most of the accuracy gap come from?",
      options: [
        { key: "A", type: "correct", text: "Generation: in most failures the right information was in context, but the answer misread tables or confused similar models.", why: "38 of 60 failures had the correct chunks in context. That isolates the main problem to how the model used them, for example table formatting or prompt guidance on similar models." },
        { key: "B", type: "misconception", text: "Latency: the model is rushing to stay under the 4-second target.", why: "Latency is well within target, and models don't trade accuracy for latency on their own." },
        { key: "C", type: "misconception", text: "Data freshness: most failures came from yesterday's prices.", why: "Stale data accounts for 15 of 60, which is significant but not the largest group." },
        { key: "D", type: "misconception", text: "Retrieval: most failed answers didn't have the right information in context.", why: "Only 7 of 60 failures were retrieval misses. In 38, the right chunk was retrieved." }
      ],
      answer: ["A"],
      takeaway: "Isolate the root cause before choosing a fix: was the right information in context (generation) or not (retrieval)?"
    },
    {
      id: "m1-q08", domain: 3, scenario: "S3", select: 2,
      stem: "Accuracy is the binding constraint, with latency and cost headroom. Which TWO changes target the largest remaining failure groups?",
      options: [
        { key: "A", type: "misconception", text: "Increase the embedding model's vector size to improve every failure type at once.", why: "A bigger embedding doesn't fix how the generator reads tables, which is the largest failure group." },
        { key: "B", type: "constraint-violator", text: "Move to a smaller, faster model tier to free up latency budget for more retrieval.", why: "Latency already has headroom, and a smaller tier would make the generation errors, the biggest group, worse." },
        { key: "C", type: "symptom-patcher", text: "Stream responses so shoppers see text sooner.", why: "Streaming changes perceived speed, which isn't the failing metric." },
        { key: "D", type: "correct", text: "Present specification tables to the model in a clean structured form (for example, one product per row with labelled columns) and state in the prompt how to distinguish similarly named models.", why: "This targets the 38 generation failures: misread tables and confused models." },
        { key: "E", type: "correct", text: "Retrieve the top 30 chunks and rerank them down to the best 8.", why: "This targets the 7 retrieval misses where the right chunk ranked below 5th, and the latency headroom pays for reranking." }
      ],
      answer: ["D", "E"],
      takeaway: "Spend the headroom you have (latency) on the constraint that's failing (accuracy), aimed at the largest failure groups."
    },
    {
      id: "m1-q09", domain: 2, select: 1,
      situation: "A company has ten Claude features (support chat, sales email drafts, an HR bot and others). Each one has its own copy of the same 3,500-token data-handling policy at the top of its system prompt, and legal has just changed the policy; three features still carry last year's version. Two of the features also include a 7,000-token procedure for handling legal-hold requests, which those features need in about 2% of conversations.",
      stem: "Which packaging fixes both problems?",
      options: [
        { key: "A", type: "symptom-patcher", text: "Ask each feature team to update its copy of the policy whenever legal changes it, and keep the legal-hold procedure in the two prompts that use it.", why: "This relies on ten teams remembering, which already failed. The rarely used procedure still costs tokens on every call." },
        { key: "B", type: "over-engineered", text: "Build a central prompt service that merges every feature's prompt at runtime and runs an approval workflow for each change.", why: "A versioned shared module solves the drift without a new service." },
        { key: "C", type: "correct", text: "Keep the policy as one versioned shared prompt module that every feature includes at the start of its system prompt, and package the legal-hold procedure as a Skill that loads only when a conversation needs it.", why: "A shared module gives one source of truth, and as a common first section it also caches well. A Skill keeps the rarely used procedure out of context until it's needed." },
        { key: "D", type: "misconception", text: "Package both the policy and the legal-hold procedure as Skills, so neither is in context until the model decides it's needed.", why: "The policy applies to every conversation, so it should always be present. Making the model decide when to load it risks it being skipped." }
      ],
      answer: ["C"],
      takeaway: "Shared, always-needed content is a versioned module; rarely needed procedures are Skills."
    },
    {
      id: "m1-q10", domain: 3, scenario: "S4", select: 1,
      stem: "Which change fixes the server's authorization design?",
      options: [
        { key: "A", type: "over-engineered", text: "Give every end user a personal API key for the MCP server and drop OAuth entirely.", why: "Static per-user keys are harder to rotate and scope. OAuth with correctly scoped, audience-bound tokens is what the specification expects." },
        { key: "B", type: "correct", text: "Accept only tokens issued for this MCP server; for each request obtain a separate CRM token for that user and customer; and replace the all-customer service account with per-customer credentials for background jobs.", why: "The specification requires servers to accept only tokens meant for them, and to obtain their own tokens for downstream APIs. Per-customer credentials remove the cross-customer reach." },
        { key: "C", type: "misconception", text: "Use the all-customer service account for every request and filter results by the customer ID the client sends.", why: "This turns every request into a confused-deputy risk: one powerful identity acts for everyone, scoped by a value the caller controls." },
        { key: "D", type: "symptom-patcher", text: "Keep forwarding the user's token to the CRM, but log every forwarded request for audit.", why: "Logging doesn't fix token passthrough, which the MCP specification forbids, and it leaves the all-customer service account in place." }
      ],
      answer: ["B"],
      takeaway: "No token passthrough: accept only tokens meant for your server, get your own downstream tokens, and scope background credentials per tenant."
    },
    {
      id: "m1-q11", domain: 5, scenario: "S4", select: 2,
      stem: "The server returns free-text case notes that third parties wrote. Which TWO controls address the injection risk those notes create?",
      options: [
        { key: "A", type: "correct", text: "Return the notes in clearly delimited fields marked as untrusted content, separate from the structured fields, so clients can treat them as data.", why: "Labelling third-party text as untrusted helps clients and models keep it separate from instructions. It's a recommended layer, not a full defence." },
        { key: "B", type: "over-engineered", text: "Stop returning notes entirely and build a separate summarisation service that rewrites every note before it is returned.", why: "Rewriting can carry an injection through, and dropping the notes removes useful data. Labelling plus gated actions is enough." },
        { key: "C", type: "misconception", text: "Tell customers' admins to add a line to their system prompts telling Claude to ignore instructions in CRM notes.", why: "A prompt instruction is advisory and outside the server's control. It reduces risk only slightly." },
        { key: "D", type: "symptom-patcher", text: "Strip any sentence that contains the word \"ignore\" or \"assistant\" from the notes.", why: "Keyword stripping is trivial to evade and damages legitimate notes." },
        { key: "E", type: "correct", text: "Require explicit user confirmation, enforced by the server, for the write tools (such as updating a record), so that an injected instruction can't change data on its own.", why: "Gating the actions that change data limits what an injection can achieve, whatever the model reads." }
      ],
      answer: ["A", "E"],
      takeaway: "MCP tool results are an injection surface: label untrusted text and gate the actions it could trigger."
    },
    {
      id: "m1-q12", domain: 7, scenario: "S5", select: 1,
      stem: "How should the fintech meet the requirement that nobody can switch off the organisation's permission rules and that payments repositories can't use bypassPermissions?",
      options: [
        { key: "A", type: "misconception", text: "Write the rules in each repository's CLAUDE.md, with a note that bypassPermissions is forbidden in payments repositories.", why: "CLAUDE.md is advisory. It can't stop anyone switching modes." },
        { key: "B", type: "over-engineered", text: "Give payments engineers separate laptops without Claude Code, and let everyone else configure it as they like.", why: "This blocks the tool where it could be governed, and leaves the rest of the organisation without enforced rules." },
        { key: "C", type: "correct", text: "Put the permission rules in managed settings, which users and projects can't override, and use them to disable bypassPermissions mode for every engineer.", why: "Managed settings sit at the top of the precedence order and can disable bypass mode. That's the control the security team can rely on." },
        { key: "D", type: "symptom-patcher", text: "Put the permission rules and a ban on bypassPermissions in each repository's .claude/settings.json.", why: "Project settings can be changed in a commit, and user or local settings can be added on top. This isn't an enforcement point the organisation controls." }
      ],
      answer: ["C"],
      takeaway: "Rules that must not be overridden go in managed settings, which can also disable bypass mode."
    },
    {
      id: "m1-q13", domain: 7, scenario: "S5", select: 1,
      stem: "Which permission modes match the engineering director's two wishes?",
      options: [
        { key: "A", type: "misconception", text: "dontAsk mode for new joiners, so Claude never edits without asking; acceptEdits for experienced engineers.", why: "dontAsk denies anything not pre-approved rather than asking. It's for unattended runs and wouldn't let new joiners approve a plan." },
        { key: "B", type: "correct", text: "Plan mode for new joiners exploring a codebase, since edits are blocked until they approve a plan; acceptEdits for experienced engineers on routine refactors.", why: "Plan mode explores and proposes without editing. acceptEdits applies file edits without a prompt for each one while the engineer watches." },
        { key: "C", type: "constraint-violator", text: "Plan mode for new joiners; bypassPermissions for experienced engineers, so routine refactors never pause.", why: "Bypass mode is meant for isolated containers, and the security team has disabled it." },
        { key: "D", type: "misconception", text: "acceptEdits for new joiners, because they need to see edits quickly; plan mode for experienced engineers.", why: "This is the reverse: new joiners would get edits applied before they understand the codebase." }
      ],
      answer: ["B"],
      takeaway: "Plan mode explores without editing; acceptEdits speeds up supervised edits; dontAsk and bypass are for unattended or isolated runs."
    },
    {
      id: "m1-q14", domain: 7, scenario: "S5", select: 2,
      stem: "Which TWO measures best let the fintech show which production changes were AI-assisted, who reviewed them and what checks they passed?",
      options: [
        { key: "A", type: "symptom-patcher", text: "Keep all Claude Code session transcripts indefinitely.", why: "Transcripts are bulky and don't link a session to the change that was merged or show who approved it." },
        { key: "B", type: "misconception", text: "Ask engineers to note in a spreadsheet each time they used Claude Code.", why: "Manual tracking is incomplete and hard to audit." },
        { key: "C", type: "over-engineered", text: "Build a custom audit platform that records engineers' screens while they use Claude Code.", why: "This is intrusive and costly, and the evidence is already available from commits and the pull request history." },
        { key: "D", type: "correct", text: "Record AI assistance on each change in a consistent, machine-readable way, such as a commit trailer or pull request label that the tooling adds automatically.", why: "A consistent marker set by the tooling, not by memory, lets the fintech list AI-assisted changes for a regulator." },
        { key: "E", type: "correct", text: "Require pull requests with code-owner approval and required status checks on protected branches, so each merged change has a recorded reviewer and check results.", why: "Branch protection with required reviews and checks produces exactly the review and test evidence a regulator would ask for." }
      ],
      answer: ["D", "E"],
      takeaway: "Evidence for AI-assisted code comes from consistent provenance markers plus enforced review and checks on protected branches."
    },
    {
      id: "m1-q15", domain: 1, select: 1,
      situation: "A logistics company wants an assistant that answers dispatchers' questions about shipment status. Every question needs the same two steps: look up the shipment in the tracking system, then explain its status in plain language. Dispatchers ask about 2,000 questions a day and want answers in under two seconds. A proposal from the innovation team describes a fully autonomous agent with web browsing, code execution and a planning step, \"so it can handle anything dispatchers ask\".",
      stem: "Which architectural pattern fits best?",
      options: [
        { key: "A", type: "correct", text: "An augmented LLM: a single Claude call with a shipment-lookup tool and clear instructions for explaining status.", why: "One retrieval-plus-explanation step under a tight latency target fits an augmented LLM: Claude with the one tool it needs." },
        { key: "B", type: "over-engineered", text: "The proposed autonomous agent with browsing, code execution and planning, so the assistant can handle questions nobody has anticipated.", why: "The task always follows the same two steps. Autonomy and extra tools add latency, cost and unpredictability for no stated need." },
        { key: "C", type: "misconception", text: "An orchestrator with subagents for lookup and explanation, so each part can use a different model.", why: "Subagents pay off for broad, parallel work. Here they would add coordination cost to a simple, sequential task." },
        { key: "D", type: "symptom-patcher", text: "A multi-step workflow in which one call plans the lookup, a second performs it and a third writes the explanation.", why: "Splitting a one-step job into three calls adds latency without improving the result." }
      ],
      answer: ["A"],
      takeaway: "Use the simplest pattern that fits: a single call with the right tool before workflows, and workflows before agents."
    },
    {
      id: "m1-q16", domain: 2, scenario: "S6", select: 1,
      stem: "Which model strategy meets the latency limit and every quality floor?",
      options: [
        { key: "A", type: "constraint-violator", text: "Haiku 5.5 for every call, because it's the fastest tier and most calls are bills and outages.", why: "Haiku scores 81% on visit booking against a 92% floor. Speed doesn't excuse missing a quality floor on 15% of calls." },
        { key: "B", type: "symptom-patcher", text: "Sonnet 5.5 for every call, accepting the higher cost, because it clears every floor.", why: "Sonnet does clear the floors, but routing easy calls to Haiku clears them too at lower cost and latency." },
        { key: "C", type: "correct", text: "Route bill and outage questions to Haiku 5.5 and visit booking to Sonnet 5.5, using the intent detected at the start of the call, and check that each route stays within the 1.5-second limit.", why: "Each route uses the cheapest tier that clears its floor. Routing by intent handles the mix of difficulty the eval shows." },
        { key: "D", type: "misconception", text: "Opus 5.5 for every call with effort set to low, so it's both fast and accurate.", why: "Nothing in the eval supports this, and it would raise cost on the 85% of calls that Haiku already handles." }
      ],
      answer: ["C"],
      takeaway: "With mixed difficulty, route each kind of request to the cheapest tier that clears its own floor."
    },
    {
      id: "m1-q17", domain: 4, scenario: "S6", select: 2,
      stem: "Which TWO changes most directly reduce the time to the first word on every call, without changing quality?",
      options: [
        { key: "A", type: "symptom-patcher", text: "Raise max_tokens so the model never has to stop early.", why: "max_tokens caps response length. It doesn't change how fast the first token arrives." },
        { key: "B", type: "correct", text: "Stream the model's response into text-to-speech, so speech can start as soon as the first sentence is ready.", why: "In a voice interface, time to first word is what callers feel. Streaming lets speech start before the full reply is done." },
        { key: "C", type: "constraint-violator", text: "Move visit booking to Haiku 5.5 as well, because it responds faster.", why: "This breaks the 92% quality floor for visit booking." },
        { key: "D", type: "misconception", text: "Send voice calls through the Batch API so they get dedicated capacity.", why: "Batch is for latency-tolerant work and can take up to 24 hours, which is useless on a live call." },
        { key: "E", type: "correct", text: "Cache the 6,000-token system prompt and tool block, which is the same on every call, so prefill is faster.", why: "A large, identical prefix is ideal for caching. Cached reads shorten prefill, which is part of time to first token." }
      ],
      answer: ["B", "E"],
      takeaway: "For time to first token: cache the stable prefix and stream the output."
    },
    {
      id: "m1-q18", domain: 3, select: 2,
      situation: "An invoice-processing agent posts approved invoices to an ERP system with post_invoice(invoice_id). The team's code retries failed requests up to three times; underneath, the Anthropic SDK also retries model calls by default. During an ERP slowdown, one ERP timeout led to the same invoice being posted four times, and the agent loop kept running for 40 minutes while it re-attempted other failing invoices, using far more tokens than usual.",
      stem: "Which TWO changes address the two failure patterns?",
      options: [
        { key: "A", type: "correct", text: "Add a limit on the agent loop (maximum turns or a token budget) and a circuit breaker that pauses ERP calls after repeated failures.", why: "A budget stops runaway loops, and a circuit breaker stops the agent hammering a failing dependency." },
        { key: "B", type: "over-engineered", text: "Replace the ERP integration with a message queue, an event store and a saga coordinator.", why: "Idempotency and a loop budget fix both problems with far less machinery." },
        { key: "C", type: "misconception", text: "Turn off the SDK's default retries so only the team's retry logic remains.", why: "The SDK's retries apply to model calls, not ERP calls. The duplicates came from retrying post_invoice." },
        { key: "D", type: "correct", text: "Make post_invoice idempotent: send a key derived from invoice_id and have the ERP return the existing result if that invoice was already posted.", why: "The duplicate came from retrying an action that had already happened. An idempotency key makes any number of retries safe." },
        { key: "E", type: "symptom-patcher", text: "Lengthen the ERP timeout to five minutes.", why: "Slow responses become rarer timeouts, but a retry can still duplicate a posting, and the loop can still run away." }
      ],
      answer: ["A", "D"],
      takeaway: "Separate duplication (fix with idempotency) from amplification (fix with budgets and circuit breakers)."
    },
    {
      id: "m1-q19", domain: 5, scenario: "S7", select: 2,
      stem: "Which TWO controls best reduce the supply-chain risk from third-party MCP servers and Skills, without banning them?",
      options: [
        { key: "A", type: "symptom-patcher", text: "Send a company-wide email asking engineers to be careful about which tools they install.", why: "Awareness helps, but it doesn't enforce anything." },
        { key: "B", type: "misconception", text: "Allow any MCP server or Skill with more than 1,000 stars on its public repository.", why: "Popularity isn't review. A popular package can still be malicious or compromised." },
        { key: "C", type: "correct", text: "Run approved servers with their own narrowly scoped credentials (for example a read-only database role) instead of the engineer's own credentials.", why: "Scoped credentials limit what a compromised or misbehaving server can reach, whatever it does." },
        { key: "D", type: "constraint-violator", text: "Block all MCP servers and Skills until security has reviewed every one of the 31 servers.", why: "This is the ban the security team wants to avoid, and it stops useful work for weeks." },
        { key: "E", type: "correct", text: "Publish an approved list of MCP servers and Skills, enforced through managed settings and an internal plugin marketplace, with a lightweight review for adding new ones.", why: "An allowlist enforced centrally stops unreviewed code from running, and a clear request path keeps useful tools available." }
      ],
      answer: ["C", "E"],
      takeaway: "Contain third-party extensions with an enforced allowlist and least-privilege credentials, not with bans or awareness alone."
    },
    {
      id: "m1-q20", domain: 5, scenario: "S7", select: 1,
      stem: "Which issue should be addressed first?",
      options: [
        { key: "A", type: "misconception", text: "The Skill that sends telemetry, because data going to an unknown domain is always the worst case.", why: "It's serious and needs action, but its reach is smaller than a server that can run any SQL as the engineer." },
        { key: "B", type: "misconception", text: "Claude Desktop, because it's harder to control centrally than Claude Code.", why: "The risk is in what the extensions can do, not which client loads them." },
        { key: "C", type: "misconception", text: "The total number of MCP servers in use, because 31 is too many to manage.", why: "The count is a management problem. It doesn't by itself say which risk is most dangerous." },
        { key: "D", type: "correct", text: "The \"database helper\" server that runs arbitrary SQL with engineers' own credentials, because one injected or faulty call could read or change production data.", why: "It combines broad reach (engineers' full credentials, arbitrary SQL) with high likelihood (many users). That's the highest impact × likelihood." }
      ],
      answer: ["D"],
      takeaway: "Rank risks by reach and likelihood: broad credentials plus arbitrary actions come first."
    },
    {
      id: "m1-q21", domain: 3, scenario: "S7", select: 1,
      stem: "How should the replacement for the \"database helper\" server be designed?",
      options: [
        { key: "A", type: "correct", text: "Expose a few narrow, named tools (for example get_order(id) and list_failed_jobs(since)) that run as a read-only service role scoped to the needed tables.", why: "Narrow tools on a least-privilege role give engineers what they actually use without arbitrary SQL." },
        { key: "B", type: "symptom-patcher", text: "Keep the arbitrary SQL tool but block statements that contain DROP or DELETE.", why: "Blocklists are easy to get around (UPDATE, TRUNCATE, data exfiltration through SELECT), and the server still runs with the engineer's full credentials." },
        { key: "C", type: "misconception", text: "Keep the arbitrary SQL tool but ask Claude to explain each query before running it.", why: "An explanation isn't a control. The model can be wrong or manipulated." },
        { key: "D", type: "over-engineered", text: "Replicate the production database to a sandbox every hour and point the existing server at the copy.", why: "That's heavy infrastructure. Narrow tools on a read-only role remove the risk directly." }
      ],
      answer: ["A"],
      takeaway: "Replace broad tools with narrow ones on least-privilege identities."
    },
    {
      id: "m1-q22", domain: 6, scenario: "S8", select: 1,
      stem: "How should the consultancy respond to the two contract clauses?",
      options: [
        { key: "A", type: "misconception", text: "Remove both clauses, because LLM systems can't make availability or accuracy commitments.", why: "Availability and accuracy can be measured and committed to. The fix is supportable numbers, not none." },
        { key: "B", type: "correct", text: "Replace both clauses: an availability target that matches the actual architecture (or a costed design change, such as a fallback route, if the client needs more), and an accuracy target on an agreed evaluation set with a referral to HR for questions it can't answer confidently.", why: "This aligns each commitment with the evidence and design, and offers a path to higher availability if the client values it." },
        { key: "C", type: "constraint-violator", text: "Accept 99.99% availability, because the Claude API is highly available, and change \"always correct\" to \"correct in 96% of cases\".", why: "A single-region deployment with no fallback can't support four nines, which allows under an hour of downtime a year." },
        { key: "D", type: "symptom-patcher", text: "Accept both clauses, and add a fallback message for when the assistant is down or unsure.", why: "A fallback message doesn't make either clause true. The consultancy would be agreeing to commitments it can't meet." }
      ],
      answer: ["B"],
      takeaway: "Commitments must match the architecture and the evidence. If the client needs more, offer the costed design change that would support it."
    },
    {
      id: "m1-q23", domain: 6, scenario: "S8", select: 2,
      stem: "Which TWO items are most important to include in the handoff to the client's IT operations team?",
      options: [
        { key: "A", type: "symptom-patcher", text: "A promise that the consultancy will answer questions by email for the first year.", why: "That keeps the client dependent on the consultancy, the opposite of a handoff that survives its absence." },
        { key: "B", type: "over-engineered", text: "A rebuilt version of the assistant on the client's preferred cloud.", why: "A rebuild isn't a handoff, and it adds risk at the moment of transfer." },
        { key: "C", type: "misconception", text: "The full history of every prompt the consultancy tried during development.", why: "The current versioned prompt matters. A history of abandoned experiments adds noise." },
        { key: "D", type: "correct", text: "The evaluation suite with instructions for running it, plus the baseline results, so the team can check quality after any prompt or model change.", why: "Without the evals, the team can't tell whether a change has broken the assistant." },
        { key: "E", type: "correct", text: "A runbook for LLM-specific incidents, such as rate limiting, a provider outage, a spike in refusals or a model deprecation, with who to contact.", why: "The on-call team has never run an LLM system. These are the incidents that are new to them." }
      ],
      answer: ["D", "E"],
      takeaway: "Hand over what the new owners can't work out themselves: LLM-specific runbooks and a runnable eval suite with a baseline."
    },
    {
      id: "m1-q24", domain: 3, select: 1,
      situation: "An airline's customer agent handles rebooking. When a passenger's journey includes a flight run by a partner airline, the partner must decide the rebooking: it applies its own fare rules, checks seat inventory it doesn't share, and may offer alternatives that need its own judgment. The partner already runs its own Claude-based rebooking agent with these capabilities and exposes it to trusted airlines.",
      stem: "Which connection mechanism should the airline's agent use for partner-operated flights?",
      options: [
        { key: "A", type: "misconception", text: "Call the partner's fare and inventory APIs directly as tools, and let the airline's agent apply the partner's fare rules itself.", why: "The partner doesn't share its inventory, and its fare rules and judgment belong to it. Reimplementing them would be wrong and fragile." },
        { key: "B", type: "symptom-patcher", text: "Ask the partner to publish its fare rules as a document, and retrieve from it with RAG.", why: "Documents can't replace live inventory and the partner's decisions." },
        { key: "C", type: "correct", text: "Hand the rebooking request to the partner's agent through an agent-to-agent handoff, and receive its offer as a structured result.", why: "The partner owns the state and the decisions for its flights, and already offers an agent that makes them. That's the case for a handoff." },
        { key: "D", type: "misconception", text: "Connect to the partner through an MCP server, because MCP is the standard for every integration.", why: "MCP exposes tools and data. Here the other side must reason and decide for itself, which is a handoff." }
      ],
      answer: ["C"],
      takeaway: "Use agent-to-agent handoff when another party's agent owns the state and the decisions; use tools when it just executes an operation."
    },
    {
      id: "m1-q25", domain: 1, scenario: "S9", select: 2,
      stem: "Which TWO changes fix the untraceable claims and the contradictory figures?",
      options: [
        { key: "A", type: "correct", text: "Require each subagent to return its findings in a fixed structure, with a source reference for every claim, and have the orchestrator drop or flag any claim without one.", why: "A result contract with sources keeps provenance through synthesis and gives the orchestrator a rule for unsupported claims." },
        { key: "B", type: "correct", text: "Give the orchestrator an explicit step to reconcile conflicting figures: compare sources, prefer primary filings, and state any remaining disagreement in the memo instead of keeping both silently.", why: "Contradictions are a synthesis failure. A defined reconciliation step resolves them or makes them visible." },
        { key: "C", type: "symptom-patcher", text: "Tell the subagents in their prompts to be more careful about accuracy.", why: "This doesn't create sources or a rule for resolving conflicts." },
        { key: "D", type: "misconception", text: "Have all subagents share one long conversation so they can see each other's figures.", why: "Shared context removes isolation and still leaves no owner for resolving conflicts." },
        { key: "E", type: "over-engineered", text: "Add a second orchestrator that re-runs every research task to check the first one.", why: "Doubling the work doubles a 15× token bill without fixing how results are combined." }
      ],
      answer: ["A", "B"],
      takeaway: "Multi-agent quality depends on result contracts with sources and an explicit synthesis rule for conflicts."
    },
    {
      id: "m1-q26", domain: 1, scenario: "S9", select: 1,
      stem: "Which part of the system is most likely to fail first when all 80 analysts submit requests within the same Monday hour?",
      options: [
        { key: "A", type: "misconception", text: "The search tools' result quality, because they will return worse results under load.", why: "Search APIs may slow down, but quality doesn't drop because of concurrency. Rate limits are the binding resource." },
        { key: "B", type: "correct", text: "Throughput against the organisation's rate limits, because each request fans out to 6 to 10 subagents with heavy token use, so 80 simultaneous requests mean hundreds of concurrent model calls.", why: "Fan-out multiplies load. A burst of 80 requests becomes hundreds of calls and a 15× token load, which hits rate limits first. A queue with concurrency limits, or staggered scheduling, is the fix." },
        { key: "C", type: "misconception", text: "The memo template, because more memos will be generated.", why: "Formatting doesn't depend on load." },
        { key: "D", type: "misconception", text: "The orchestrator's reasoning quality, because it will be distracted by more requests.", why: "Each request has its own context. Concurrency doesn't change the reasoning on any one request." }
      ],
      answer: ["B"],
      takeaway: "In fan-out designs, load multiplies. Check rate limits and concurrency first when traffic arrives in bursts."
    },
    {
      id: "m1-q27", domain: 2, scenario: "S9", select: 1,
      stem: "The firm asks whether the 15× token cost is justified. What is the best answer?",
      options: [
        { key: "A", type: "misconception", text: "No; multi-agent systems are always wasteful, so return to a single agent.", why: "Multi-agent systems pay off on broad, parallel research. The question is whether this task's value covers the cost." },
        { key: "B", type: "over-engineered", text: "Yes, and it should be increased to 20 subagents per request for even better coverage.", why: "More subagents raise cost further without evidence that coverage is the remaining problem." },
        { key: "C", type: "correct", text: "It can be, because due diligence is broad, parallel research where coverage has high value; reduce waste by giving subagents focused briefs and only the context they need, and running them at lower effort where evals allow.", why: "Parallel exploration of independent sources is where multi-agent designs earn their cost. Focused briefs and lower effort cut tokens without losing the benefit." },
        { key: "D", type: "symptom-patcher", text: "Yes, but only if every subagent is moved to the most capable tier.", why: "A higher tier raises cost further and doesn't address whether the fan-out is worth it." }
      ],
      answer: ["C"],
      takeaway: "Multi-agent costs about 15× chat in tokens. It's justified for broad, parallel, high-value research, and focused context reduces waste."
    },
    {
      id: "m1-q28", domain: 4, select: 1,
      situation: "A company is moving its customer-email assistant to a newer Claude model before the current one retires. On the regression suite, task success is unchanged, but 30% of test cases now fail because the new model writes slightly shorter greetings and uses bullet points where the reference answers used short paragraphs. Customer-facing reviewers who read 100 of the new outputs found them as good or better. The test compares each output with a reference answer using exact phrasing checks.",
      stem: "What should the team do with the failing test cases?",
      options: [
        { key: "A", type: "correct", text: "Re-baseline: update the references and replace exact phrasing checks with criteria on content and policy, while keeping checks that still catch real regressions.", why: "The failures reflect a legitimate change in style, not lower quality. Re-baselining updates the measure; keeping substantive checks guards against hiding real regressions." },
        { key: "B", type: "misconception", text: "Delete the failing test cases, since they no longer pass.", why: "Deleting tests removes coverage. Updating references and criteria keeps it." },
        { key: "C", type: "constraint-violator", text: "Stay on the current model, because 30% of tests are failing.", why: "The current model is retiring, and the failures aren't real regressions." },
        { key: "D", type: "symptom-patcher", text: "Re-tune the prompt until the new model reproduces the old greetings and paragraph style exactly.", why: "That spends effort undoing a style change reviewers judged as good or better." }
      ],
      answer: ["A"],
      takeaway: "Re-baseline when the successor's style changes legitimately, but never to hide a real regression."
    },
    {
      id: "m1-q29", domain: 4, scenario: "S10", select: 2,
      stem: "Which TWO changes would make the judge reliable for checking clause citations?",
      options: [
        { key: "A", type: "symptom-patcher", text: "Ask the judge to think step by step before deciding whether the citation is correct.", why: "More reasoning doesn't help if the judge never sees which policy version applies." },
        { key: "B", type: "misconception", text: "Average the three criteria into one score, so the strong clarity results compensate for the weak citation results.", why: "Averaging hides the weak criterion. A wrong clause citation is a failure whatever the tone." },
        { key: "C", type: "over-engineered", text: "Replace the judge with full human review of every letter.", why: "The judge already agrees 91% on clarity. Fixing the citation check keeps most of its value." },
        { key: "D", type: "correct", text: "Re-measure agreement with the senior handlers on clause citation after the change, and use the judge for that criterion only once agreement reaches an agreed level.", why: "64% agreement means the judge can't be trusted on this criterion yet. Re-measuring shows whether the fix worked." },
        { key: "E", type: "correct", text: "Give the judge the actual policy version for each claim and a rubric that requires the cited clause number and its text to match that version.", why: "The judge can't detect a wrong policy version without seeing the right one. A specific rubric tells it exactly what to check." }
      ],
      answer: ["D", "E"],
      takeaway: "Calibrate judges per criterion against human labels, and give them the reference material they need to check."
    },
    {
      id: "m1-q30", domain: 4, scenario: "S10", select: 1,
      stem: "For the template comparison, which design gives an interpretable result with the least risk to customers?",
      options: [
        { key: "A", type: "symptom-patcher", text: "Ask three claims handlers which template they prefer after reading five letters each.", why: "Fifteen opinions aren't an interpretable comparison." },
        { key: "B", type: "constraint-violator", text: "Send half of all new claims to the new template from tomorrow, and compare complaint rates after a month.", why: "This exposes customers to an untested template, and complaint rates are a slow, noisy signal." },
        { key: "C", type: "correct", text: "Run both templates offline on the same stratified sample of past claims, score them with the calibrated judge and human spot checks, and run a limited live trial only if the offline result is clearly better.", why: "A paired offline comparison on past claims is interpretable and poses no customer risk. A live trial then confirms the result in production." },
        { key: "D", type: "misconception", text: "Run the new template offline on one set of claims and compare with the current template's live results from last year.", why: "Different claims and periods make the comparison unpaired and confounded." }
      ],
      answer: ["C"],
      takeaway: "Compare offline on the same items first; go live with a limited trial only after a clear offline result."
    },
    {
      id: "m1-q31", domain: 5, select: 1,
      situation: "A bank's mortgage team uses Claude to check that each application file contains the documents the underwriting policy requires and to flag missing ones. Underwriters then make the lending decision. The team plans to have a person review every one of Claude's checks before the underwriter sees the file. The checks are reversible: a missing-document flag just asks the applicant for a document, and the underwriter sees the whole file anyway. Over three months, Claude's checks matched a person's in 99.2% of 6,000 files.",
      stem: "What is the best human-oversight design for the document check?",
      options: [
        { key: "A", type: "constraint-violator", text: "Let Claude make the lending decision as well, since its checks are so accurate.", why: "Accurate document checks don't make the lending decision low-stakes or reversible. That decision stays with the underwriter." },
        { key: "B", type: "correct", text: "Have a person review a regular sample of checks and every case the system flags as unusual, and track the agreement rate over time, with the underwriter still making every lending decision.", why: "A reversible, well-measured step suits sampled review. Tracking agreement detects drift, and the irreversible decision stays with the underwriter." },
        { key: "C", type: "misconception", text: "Remove human review of checks entirely and never measure agreement again.", why: "Without ongoing measurement, the team won't notice if accuracy drifts, for example after a model or policy change." },
        { key: "D", type: "symptom-patcher", text: "Keep a person reviewing every check, because mortgage lending is regulated.", why: "The check is reversible, and the lending decision, which is the regulated high-stakes step, already has a human owner. Full review adds delay without reducing much risk." }
      ],
      answer: ["B"],
      takeaway: "Scale oversight to reversibility and measured accuracy: sample reversible steps, gate irreversible ones, and keep measuring."
    },
    {
      id: "m1-q32", domain: 1, scenario: "S11", select: 1,
      stem: "How should the contract-review work be divided?",
      options: [
        { key: "A", type: "correct", text: "Claude checks each contract against the 22 playbook items and produces a deviation report with clause references; a buyer reviews the report against the contract, and legal decides on each deviation.", why: "Claude does the slow, checkable comparison. A person verifies the report, and legal keeps the decisions it owns." },
        { key: "B", type: "constraint-violator", text: "Claude reviews each contract against the playbook and approves contracts with no deviations; legal sees only contracts Claude flags.", why: "A missed deviation has caused six-figure losses. Letting Claude's \"no deviation\" result skip all human review puts that risk on the model alone." },
        { key: "C", type: "misconception", text: "Claude decides which deviations are acceptable and sends only the unacceptable ones to legal.", why: "Accepting deviations is legal's decision. Moving it to Claude changes who is accountable." },
        { key: "D", type: "symptom-patcher", text: "Junior buyers keep reviewing manually, and Claude writes a summary of each contract for them to read first.", why: "A summary doesn't do the playbook check, so most of the 3 hours remains." }
      ],
      answer: ["A"],
      takeaway: "Delegate the checkable comparison to Claude, keep verification with a buyer and decisions with the owner."
    },
    {
      id: "m1-q33", domain: 1, scenario: "S11", select: 1,
      stem: "Which business case should the architect present to the CFO?",
      options: [
        { key: "A", type: "symptom-patcher", text: "The time saved: 400 contracts × 3 hours is 1,200 hours a quarter, and Claude will save all of it.", why: "People still verify every report, so not all the time is saved. The case should use measured savings, not the full number." },
        { key: "B", type: "misconception", text: "The strategic value of being an early adopter of AI in procurement.", why: "That's positioning, not measurable value." },
        { key: "C", type: "over-engineered", text: "A five-year roadmap for automating all procurement processes, with the contract review as phase one.", why: "The CFO needs a case for this project, measured, not an uncosted vision." },
        { key: "D", type: "correct", text: "The measured time saved per contract in a pilot (review time with Claude versus without), multiplied by 400 a quarter, plus a measured change in missed deviations, compared with run and review costs.", why: "Both value pillars are measured, efficiency and risk reduction, and compared with the full cost including human review." }
      ],
      answer: ["D"],
      takeaway: "Build the business case from measured savings and risk reduction against the full cost, including review time."
    },
    {
      id: "m1-q34", domain: 4, scenario: "S11", select: 2,
      stem: "Which TWO elements should the evaluation of the deviation reports include?",
      options: [
        { key: "A", type: "misconception", text: "A precision-only score, because false alarms waste legal's time.", why: "False alarms matter, but a missed deviation costs far more. Measuring only precision would ignore the main risk." },
        { key: "B", type: "symptom-patcher", text: "The average time Claude takes per contract.", why: "Speed is useful to track but doesn't show whether the reports are correct." },
        { key: "C", type: "misconception", text: "A readability score for the deviation reports.", why: "Readability is pleasant but doesn't measure whether deviations were caught." },
        { key: "D", type: "correct", text: "A labelled set of past contracts with every playbook deviation marked by legal, scored for recall on each of the 22 items.", why: "A missed deviation is the costly failure, so recall per playbook item is the measure that matters." },
        { key: "E", type: "correct", text: "Contracts that include the deviations that caused the two past losses, as must-pass cases.", why: "Real past failures are the highest-value test cases. They encode what the business has already paid for." }
      ],
      answer: ["D", "E"],
      takeaway: "Derive the eval from the business process and its costliest failures: recall per playbook item plus must-pass cases from past losses."
    },
    {
      id: "m1-q35", domain: 3, select: 1,
      situation: "A developer-platform agent uses about 250 tools from 14 internal systems. Four tools (search_code, read_file, run_tests and open_pr) appear in almost every session; the rest are used rarely, and each session usually touches one or two systems. The team loads all 250 definitions up front today. They want to cut cost and improve tool selection, but the tools that appear in every session must not add a search step, because engineers notice delays on their most common actions.",
      stem: "Which loading strategy fits?",
      options: [
        { key: "A", type: "constraint-violator", text: "Defer every tool, including the four common ones, so the context starts as small as possible.", why: "Deferring the four common tools adds a search step to the most frequent actions, which the team ruled out." },
        { key: "B", type: "over-engineered", text: "Split the agent into 14 subagents, one per system, each with that system's tools loaded up front.", why: "Most sessions use only one or two systems. Fourteen subagents add coordination cost that tool search avoids." },
        { key: "C", type: "correct", text: "Load the four common tools up front, defer the other tools with tool search, and give the deferred tools system prefixes so one search finds the right group.", why: "A small hot core avoids delays on common actions, and on-demand discovery handles the long tail. That's the hybrid the cues point to." },
        { key: "D", type: "misconception", text: "Keep loading all 250 definitions up front and cache them, because caching solves both cost and selection.", why: "Caching lowers cost, but selection accuracy still suffers with 250 tools in context." }
      ],
      answer: ["C"],
      takeaway: "Hybrid loading: keep a small, frequently used core up front and discover the long tail on demand."
    }
  ]
});
