// Domain 4: Evaluation, Testing & Optimization (17%).
(window.LESSONS = window.LESSONS || []).push(
  {
    id: "4.1",
    domain: 4,
    title: "Evaluation Coverage Gaps",
    objective: "Analyzing an existing evaluation suite after a failure reached production to determine which metric dimension (accuracy, groundedness, latency, cost, safety, security) or grading target was missing, and specifying the metric that would have detected the failure pre-release.",
    intro: `Something broke in production even though the eval suite passed. Work out <b>which dimension</b> or <b>grading target</b> the suite didn't measure, then name the metric that would have caught the failure.`,
    know: [
      { h: "Six dimensions", html: `<table><thead><tr><th>Dimension</th><th>Catches</th><th>Example metric</th></tr></thead><tbody>
        <tr><td>Accuracy</td><td>Wrong answers against a reference</td><td>Exact match, F1, rubric score</td></tr>
        <tr><td>Groundedness</td><td>Claims not supported by provided or retrieved sources</td><td>Share of claims supported by cited spans</td></tr>
        <tr><td>Latency</td><td>SLA breaches</td><td>p50/p95/p99 end-to-end</td></tr>
        <tr><td>Cost</td><td>Budget overruns, token blow-ups</td><td>Tokens and $ per completed task</td></tr>
        <tr><td>Safety</td><td>Harmful or policy-violating output</td><td>Policy-violation rate on red-team sets</td></tr>
        <tr><td>Security</td><td>Injection, data leakage, unauthorized actions</td><td>Injection success rate; cross-tenant leakage tests</td></tr></tbody></table>` },
      { h: "Grading targets", html: `<ul><li><b>Final output:</b> is the answer right?</li><li><b>Trajectory:</b> did the agent call the right tools, with the right parameters, in a safe order?</li><li><b>Intermediate artifacts:</b> was the right context retrieved? Was the plan sound?</li></ul><p>An agent can reach the right answer through an unsafe path, such as an unnecessary write call. Only trajectory grading catches that.</p>` },
      { h: "Evals across the lifecycle", html: `<p>Anthropic Academy's <i>Introduction to evals</i> course runs evals at three points after launch:</p>
<ul>
<li><b>Smoke eval in CI:</b> a small, fast set that blocks a merge when it fails.</li>
<li><b>Full suite through the Batch API</b> when no one is waiting on the result (about half the cost).</li>
<li><b>Drift sampling:</b> grade a nightly sample of live traffic to catch changes no pre-release test saw.</li>
</ul>
<p>A coverage gap can be a missing <i>dimension</i> (no safety metric) or a missing <i>moment</i> (no check on live traffic).</p>` }
    ],
    example: { title: "Worked example", html: `<p>An agent passed 98% on answer accuracy but in production it deleted draft records while 'cleaning up'. The missing grading target was <b>trajectory</b> (tool calls and side effects), together with the security dimension: unauthorized actions.</p>` },
    inExam: `Read what failed. Unsupported but plausible → groundedness. Unsafe action with a correct answer → trajectory. Leak or injection → security. Slow or expensive → latency or cost.`,
    traps: [
      { t: "More of the same", d: "Expanding a test set drawn from the same distribution keeps the same blind spot.", fix: "Add the missing dimension or slice (new field, edge cases, a different metric), not more of the same." },
      { t: "Accuracy vs. groundedness", d: "Matching a stale reference answer is not being supported by current sources.", fix: "Check groundedness: is each claim supported by the current sources?" },
      { t: "Output-only grading of agents", d: "Misses unsafe or wasteful trajectories.", fix: "Grade the trajectory: tools called, parameters, order and side effects." }
    ],
    rules: [
      ["A confident, plausible answer isn't supported by the provided or retrieved sources, yet the eval passed", "Add a groundedness metric (share of claims supported by cited spans)", "Accuracy against a reference doesn't check support by sources; matching a stale reference isn't the same as being grounded."],
      ["The agent got the right answer by an unsafe or wasteful tool path (e.g. booked a fare when the user only asked for prices, deleted drafts while 'cleaning up')", "Add trajectory grading: assert which tools may be called, with which parameters, in what order", "Final-output grading can't see side effects. Only trajectory grading catches them."],
      ["A data leak or prompt injection reached production", "Add security tests: injection success rate and cross-tenant leakage tests", "Security is its own dimension; accuracy tests never probe it."],
      ["Harmful or policy-violating output reached users", "Add a safety metric: policy-violation rate on red-team sets", "Safety is a separate dimension from accuracy."],
      ["The system breached its SLA or budget though accuracy passed", "Add latency (p50/p95/p99) and cost (tokens and $ per completed task) metrics", "An eval that measures only accuracy can't catch slow or expensive behavior."],
      ["Production errors are on a field the eval never graded, or a case type it never included (e.g. near-duplicate customer names)", "Grade that field and add those edge cases", "More cases from the same distribution keep the same blind spot."],
      ["The answer was wrong because the wrong context was retrieved, or the plan was poor", "Grade intermediate artifacts (retrieved context, plan), not only the final output", "Grading the intermediate step shows which stage to fix."],
      ["The suite only runs before release, and behavior changed in production", "Add drift sampling: grade a nightly sample of live traffic", "A coverage gap can be a missing moment, not only a missing dimension."],
      ["The team wants fast feedback on every merge and full coverage without high cost", "A small smoke eval in CI that blocks the merge, plus the full suite through the Batch API", "The Academy's lifecycle: smoke in CI, full suite in Batch at about half cost, drift sampling after launch."],
      ["An option says 'add more test cases like the current ones'", "Reject it unless the new cases cover the missing dimension or slice", "Expanding the same distribution repeats the blind spot."]
    ],
    terms: [
      ["Groundedness", "The degree to which output claims are supported by the provided or retrieved context."],
      ["Trajectory evaluation", "Grading an agent's sequence of tool calls and actions, not just its final output."],
      ["Grading target", "What an evaluation scores: the final output, the trajectory, or intermediate artifacts such as retrieved context."]
    ],
    check: {
      q: "A travel agent bot passed evals for answer correctness, but in production it booked non-refundable fares when users asked only for prices. Which evaluation was missing?",
      options: ["A larger set of price questions", "Trajectory grading of tool calls, asserting no booking tool calls on information-only requests", "Latency percentiles", "A toxicity classifier"],
      answer: 1,
      why: "The answer was right but the action path was wrong. Only trajectory grading (which tools were called, and when) detects unwanted side effects."
    },
    more: [
      {
        q: "An invoice-extraction service passed its release eval (98% field accuracy). In production, finance found that 4% of invoices were silently assigned to the wrong customer account when two customers had similar names. The eval compared extracted totals and dates with a reference. What was missing?",
        options: [
          "A latency metric",
          "An accuracy check on the customer-account field, with test cases that include near-duplicate customer names",
          "A larger sample of the same cases",
          "A safety red-team set"
        ],
        answer: 1,
        why: "The failure was on a field the eval never graded, and on a case type (similar names) the dataset didn't include. Adding the field and the edge cases would have caught it. More of the same cases repeats the blind spot."
      }
    ],
    exercise: {
      title: "Coverage matrix",
      minutes: 20,
      steps: [
        ["List your eval metrics.", "Find the gaps.", "Metrics mapped to the six dimensions."],
        ["Mark each grading target covered: output, trajectory, intermediate.", "Agents need trajectory coverage.", "A 6 × 3 coverage grid."],
        ["Add one metric to the largest gap.", "This is the objective's 'specify the metric'.", "A new metric with a pass threshold."]
      ]
    },
    sources: [
      ["Define and run evaluations: develop tests", "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"],
      ["Demystifying evals for AI agents (Anthropic)", "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"],
      ["Reduce hallucinations", "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"],
      ["Citations", "https://platform.claude.com/docs/en/build-with-claude/citations"],
      ["Claude Academy: Introduction to evals", "https://academy.claude.com/courses/introduction-to-evals"]
    ]
  },
  {
    id: "4.2",
    domain: 4,
    title: "Deriving Evaluations from Business Processes",
    objective: "Determining which portion of a business process constitutes a valid evaluation for a decision it must support (model change, prompt change, release gate), deriving the success criterion from the business outcome, and selecting the test-methodology mix that covers the deployed distribution.",
    intro: `A good eval is shaped by the <b>decision</b> it supports (model change, prompt change or release gate) and by the <b>business outcome</b> the system exists for. It also has to resemble the traffic the system actually receives.`,
    know: [
      { h: "From business outcome to success criterion", html: `<table><thead><tr><th>Business outcome</th><th>Success criterion</th></tr></thead><tbody>
        <tr><td>Fewer escalations in support</td><td>Ticket resolved without escalation or reopen within 7 days</td></tr>
        <tr><td>Accurate claims payout</td><td>Extracted amounts match adjudicated amounts</td></tr>
        <tr><td>Faster contract review</td><td>Lawyer accepts flagged clauses with no missed critical clauses</td></tr></tbody></table><p>A criterion like 'sounds helpful' or 'BLEU score' doesn't track the outcome.</p>` },
      { h: "Matching the eval to the decision", html: `<ul><li><b>Prompt change:</b> a regression set focused on the behavior changed, plus a general set.</li><li><b>Model change:</b> a broad set covering the deployed distribution, plus format and contract tests for downstream consumers.</li><li><b>Release gate:</b> pass thresholds on critical slices (high-stakes categories), not only an overall average.</li></ul>` },
      { h: "Methodology mix", html: `<ul><li><b>Code-graded:</b> exact match, schema validity, numeric tolerance. Cheap and deterministic.</li><li><b>LLM-graded:</b> rubric-based judging of open-ended quality. Calibrate against humans.</li><li><b>Human-graded:</b> gold labels, ambiguous or high-stakes cases.</li><li><b>Sampling:</b> stratify by the production mix (categories, languages, lengths) and include edge cases and adversarial cases.</li></ul>` },
      { h: "What the docs say makes a good eval", html: `<p>Anthropic's guide to defining success and building evaluations gives three design principles:</p>
<ul>
<li><b>Be task-specific:</b> mirror the real task distribution, including edge cases (irrelevant or missing input, very long input, harmful input, ambiguous cases where even humans disagree).</li>
<li><b>Automate when possible:</b> structure questions so they can be graded automatically.</li>
<li><b>Prioritize volume over quality:</b> more questions with slightly lower-signal automated grading beat a few hand-graded ones.</li>
</ul>
<p>Grader trade-offs from the same page: code-based grading is fastest and most reliable but lacks nuance; human grading is most flexible but slow and expensive; LLM-based grading is fast and flexible, but test its reliability before you scale it.</p>
<p><b>Start small, fix the prompt first.</b> The Academy evals course builds a minimum viable eval from real inputs with expected answers, grades exact fields with code and free text with an LLM judge and a rubric, and fixes the prompt from its failed cases before upgrading the model.</p>` }
    ],
    example: { title: "Worked example", html: `<p>An insurer gates releases on 'agent-rated helpfulness'. Production complaints concern wrong payout amounts on multi-vehicle claims, which make up 12% of traffic and 0% of the eval set. Fix: derive the criterion 'amount matches the adjudicated payout', sample multi-vehicle claims in proportion, code-grade amounts, and LLM-grade the explanations.</p>` },
    inExam: `Pick the criterion tied to the stated business outcome, and the test set that mirrors production, including its critical slices.`,
    traps: [
      { t: "Proxy metrics", d: "Generic similarity or 'helpfulness' scores that don't track the business outcome.", fix: "Tie the criterion to the business outcome (e.g. resolved without reopen, amount matches adjudication)." },
      { t: "Happy-path datasets", d: "Synthetic, clean inputs that miss the deployed distribution.", fix: "Sample real, stratified traffic including edge and adversarial cases." },
      { t: "Average-only gates", d: "A good average can hide a failing critical slice.", fix: "Set thresholds for each critical slice as well as the overall score." },
      { t: "Upgrading the model before reading failures", d: "Failed cases often point to a prompt fix that costs nothing. Try that before paying for a bigger model.", fix: "Read the failed cases and fix the prompt before upgrading the model." }
    ],
    rules: [
      ["The eval must decide a release gate", "Pass thresholds per critical slice (high-stakes categories) plus the overall score", "A good average can hide a failing critical slice."],
      ["The eval must decide a model swap", "A broad, distribution-matched set plus format and contract tests for each downstream consumer", "Model changes affect everything; downstream systems must not break."],
      ["The eval must decide a prompt change", "A regression set focused on the changed behavior, plus a general set", "Targets the change without losing broad coverage."],
      ["The field is objectively right or wrong (amounts, dates, schema validity)", "Code-graded checks (exact match, numeric tolerance)", "Cheapest, fastest and deterministic."],
      ["Open-ended quality (tone, explanation quality)", "An LLM judge with a rubric, calibrated against human labels", "LLM grading is fast and flexible, but must be tested for reliability before you scale it."],
      ["Ambiguous or high-stakes cases, or gold labels needed", "Human grading", "Most flexible, but slow and expensive, so use it where it matters and to calibrate judges."],
      ["The criterion is 'helpfulness' or a similarity score (BLEU), and complaints are about a business outcome (wrong payouts)", "Derive the criterion from the business outcome (e.g. 'amount matches the adjudicated payout')", "Proxy metrics don't track the outcome the system exists for."],
      ["A slice that's 12% of traffic is 0% of the eval set", "Sample the test set in proportion to production (stratified), with edge and adversarial cases", "The eval must resemble the deployed distribution."],
      ["Choice: 40 hand-graded examples, or 800 real cases auto-graded in code plus a calibrated LLM judge", "The 800 auto-graded cases; keep the human labels to calibrate the judge", "Anthropic's guidance: be task-specific, automate, and prefer volume over a few hand-graded items."],
      ["Failed cases in a new eval, and someone proposes a bigger model", "Read the failures and fix the prompt first", "Failures often point to a free prompt fix; the Academy course fixes the prompt before upgrading."],
      ["Building the first eval for a feature", "A minimum viable eval: real inputs with expected answers, exact fields graded by code, free text by an LLM judge with a rubric", "Start small and automated, then grow."],
      ["Which edge cases to include", "Irrelevant or missing input, very long input, harmful input, and ambiguous cases where even humans disagree", "These are the edge cases Anthropic's eval guide lists."]
    ],
    terms: [
      ["Deployed distribution", "The real mix of inputs the system receives in production."],
      ["Release gate", "A pre-deployment evaluation with pass thresholds that must be met before shipping."],
      ["Stratified sampling", "Building eval sets with category proportions matching production, with critical slices oversampled."]
    ],
    check: {
      q: "A team is about to swap the model behind a document-extraction service consumed by three downstream systems. What should the evaluation include?",
      options: ["Only a sample of 50 easy documents", "A distribution-matched document set graded field by field in code, plus schema and contract tests for each downstream consumer, with per-document-type thresholds", "LLM-judged 'overall quality' on synthetic documents", "A one-week A/B in production with no offline eval"],
      answer: 1,
      why: "A model change needs broad coverage of real inputs, objective field grading, and contract tests so downstream systems don't break, gated per slice."
    },
    more: [
      {
        q: "A claims team wants an eval to decide whether a new prompt can replace the current one. They have 40 human-graded examples and could instead auto-grade 800 real claims on payout amount (exact match within $1) and use a calibrated LLM judge for the explanation. Which plan fits Anthropic's eval guidance?",
        options: [
          "Use only the 40 human-graded examples, because human grading is the highest quality",
          "Use the 800 auto-graded claims, sampled from the real claim mix with edge cases, and keep the human-graded set to calibrate the judge",
          "Grade both prompts on general writing quality",
          "Skip the eval and A/B test in production"
        ],
        answer: 1,
        why: "The docs favor volume with automated grading, task-specific data and code grading where possible. The human labels are still useful for checking that the LLM judge agrees with people."
      }
    ],
    exercise: {
      title: "Outcome-driven eval spec",
      minutes: 25,
      steps: [
        ["Name the business outcome and the decision the eval supports.", "Both shape the eval.", "One outcome and one decision type."],
        ["Write the success criterion and pass threshold per slice.", "Thresholds turn evals into gates.", "Slices with thresholds."],
        ["Choose the code, LLM and human grading mix and the sampling plan.", "This covers the deployed distribution.", "A sampling table matching production proportions."]
      ]
    },
    sources: [
      ["Define and run evaluations: develop tests", "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"],
      ["Demystifying evals for AI agents (Anthropic)", "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"],
      ["Claude Academy: Building with the Claude API (prompt evaluation module)", "https://academy.claude.com/courses/building-with-the-claude-api"],
      ["Claude Academy: Introduction to evals", "https://academy.claude.com/courses/introduction-to-evals"]
    ]
  },
  {
    id: "4.3",
    domain: 4,
    title: "LLM-as-Judge Design and Bias",
    objective: "Evaluating the design of an LLM-as-judge or rubric-based evaluation whose results are inconsistent with human review, and selecting the correction that addresses the responsible bias (position, verbosity, self-preference, judge drift).",
    intro: `An LLM judge is cheap and scales, but it has known biases. When the judge disagrees with human reviewers, read the evidence, <b>name the bias</b>, and apply its specific correction.`,
    know: [
      { h: "Bias → evidence → correction", html: `<table><thead><tr><th>Bias</th><th>Evidence</th><th>Correction</th></tr></thead><tbody>
        <tr><td>Position</td><td>Win rate changes when A/B order is swapped</td><td>Evaluate both orders and average; randomize position</td></tr>
        <tr><td>Verbosity</td><td>Longer outputs win more than humans agree</td><td>A rubric with explicit criteria that doesn't reward length; length-controlled comparison</td></tr>
        <tr><td>Self-preference</td><td>The judge favors outputs from its own model family</td><td>Use a different judge model, or calibrate on human-labeled pairs</td></tr>
        <tr><td>Judge drift</td><td>Scores shift over time with no system change (judge model updated or prompt edited)</td><td>Pin the judge model version and prompt; re-check against a fixed gold set</td></tr></tbody></table>` },
      { h: "Good judge design", html: `<ul><li>Specific, decomposed rubrics (one criterion per score) rather than 'rate quality 1–10'.</li><li>Require a short justification before the score; give reference answers where possible.</li><li>Measure agreement with human labels (e.g. percent agreement or Cohen's kappa) before trusting the judge, and re-measure periodically.</li></ul>` },
      { h: "Judge prompts, per the docs", html: `<ul>
<li><b>Detailed, clear rubrics:</b> state exactly what earns each grade; one use case may need several rubrics.</li>
<li><b>Empirical output:</b> have the judge return only "correct"/"incorrect" or a 1–5 score, so results can be aggregated at scale.</li>
<li><b>Let it reason:</b> the docs recommend a grader with thinking turned on, so it reasons before scoring, which helps on complex judgments.</li>
</ul>` }
    ],
    example: { title: "Worked example", html: `<p>A judge's scores on an unchanged system rose 6 points after the judge was quietly moved to a newer model. That's judge drift. Pin the judge version, and re-baseline against the human-labeled gold set before comparing systems again.</p>` },
    inExam: `Read the numbers in the stem: order-dependence means position bias, length correlation means verbosity bias, own-family preference means self-preference, and a change over time with no system change means drift.`,
    traps: [
      { t: "More effort for the judge", d: "Doesn't remove systematic bias.", fix: "Apply the correction for the specific bias (both orders, length-neutral rubric, different judge, pinned version)." },
      { t: "Same model judging itself", d: "Invites self-preference.", fix: "Use a judge from a different model family, or calibrate on human-labeled pairs." },
      { t: "Dropping human review", d: "Removes the calibration target.", fix: "Keep human labels as the calibration target and re-check agreement periodically." }
    ],
    rules: [
      ["The judge's preference changes when the A/B order is swapped (e.g. A wins 71%, then 44% after swapping)", "Position bias: evaluate both orders and average (or count a win only when both orders agree), and randomize order", "Evaluating both orders cancels the position effect."],
      ["Longer outputs win more often than humans agree, with order already randomized", "Verbosity bias: a rubric with explicit criteria that doesn't reward length, or a length-controlled comparison", "The rubric must score what humans value, not length."],
      ["The judge favors outputs from its own model family", "Self-preference: use a different judge model, or calibrate on human-labeled pairs", "A model judging its own family invites bias."],
      ["Scores shift over time with no change to the system (judge model updated or prompt edited)", "Judge drift: pin the judge model version and prompt; re-check against a fixed gold set", "You can't compare systems if the ruler moves."],
      ["The judge is asked to 'rate quality 1–10'", "Specific, decomposed rubrics: one criterion per score, with what earns each grade", "Vague rubrics give inconsistent scores."],
      ["Judge results must be aggregated at scale", "Have the judge return only correct/incorrect or a 1–5 score", "Empirical outputs aggregate cleanly."],
      ["Complex judgments", "Let the judge reason first: thinking on, a short justification before the score, reference answers where possible", "The docs recommend a grader that reasons before scoring."],
      ["Before trusting a new judge", "Measure agreement with human labels (percent agreement or Cohen's kappa), and re-measure periodically", "Human labels are the calibration target."],
      ["Someone proposes higher effort or a bigger judge model to remove a bias", "Apply the bias-specific correction instead", "More effort doesn't remove a systematic bias."],
      ["Someone proposes dropping human review once the judge is in place", "Keep a human-labeled set", "Without it you can't detect bias or drift."]
    ],
    terms: [
      ["LLM-as-judge", "Using a model with a rubric to grade outputs at scale."],
      ["Position bias", "A judge's preference for an output based on its order in the prompt."],
      ["Verbosity bias", "A judge's preference for longer outputs regardless of quality."],
      ["Judge drift", "Change in judge behavior over time from model updates or prompt edits."]
    ],
    check: {
      q: "A rubric judge rates customer-email drafts. Humans prefer concise drafts, but the judge consistently scores longer drafts higher; order is randomized. Correction?",
      options: ["Swap orders and average", "Revise the rubric to score specific criteria (accuracy, tone, actionability) and explicitly not reward length; validate on human labels", "Use the same model as the drafter", "Raise judge effort to max"],
      answer: 1,
      why: "Order is already randomized, so this is verbosity bias. Fix the rubric and validate against humans."
    },
    more: [
      {
        q: "A pairwise LLM judge prefers response A 71% of the time. When the team swaps the order in which A and B appear, the judge prefers A only 44% of the time. Which correction addresses the bias?",
        options: [
          "Switch to a larger judge model",
          "Score each pair in both orders and count a win only when both orders agree (or average them), and randomize order",
          "Ask the judge to be fair",
          "Replace the judge with a length-based heuristic"
        ],
        answer: 1,
        why: "The preference flips with order, which is position bias. Evaluating both orders cancels it out. A bigger model or an instruction may reduce it but doesn't remove it."
      }
    ],
    exercise: {
      title: "Judge calibration",
      minutes: 30,
      steps: [
        ["Label 50 output pairs yourself (or with SMEs).", "You need a gold set.", "50 human preferences."],
        ["Run the judge in both orders; compute agreement and the order-flip rate.", "This detects position bias.", "An agreement % and a flip %."],
        ["Correlate judge preference with length.", "This detects verbosity bias.", "A correlation, and a rubric fix if it's high."]
      ]
    },
    sources: [
      ["Define and run evaluations: develop tests", "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"],
      ["Demystifying evals for AI agents (Anthropic)", "https://www.anthropic.com/research/demystifying-evals-for-ai-agents"]
    ]
  },
  {
    id: "4.4",
    domain: 4,
    title: "Experimental Design for Configuration Comparison",
    objective: "Applying an experimental design that, within a stated sample and cost budget, yields an interpretable comparison of two candidate prompt or model configurations, including the number of trials per case needed to separate the configuration effect from run-to-run variance.",
    intro: `Comparing configuration A against B is an experiment. Model outputs vary from run to run, so a single run per case can make noise look like an improvement. Design within the <b>budget</b> so the effect can be <b>separated from variance</b>.`,
    know: [
      { h: "Design principles", html: `<ul><li><b>Paired:</b> run both configs on the same cases and compare per case. This cancels out how hard each case is.</li><li><b>Repeated trials:</b> several runs per case per config estimate within-case variance, and you compare means.</li><li><b>One variable at a time:</b> don't change the prompt and the model together.</li><li><b>Stratify</b> the sample to the deployed distribution.</li><li>Report the difference with a <b>confidence interval</b> (or a paired significance test), not just two point scores.</li></ul>` },
      { h: "Budget arithmetic", html: `<p><b>calls = cases × configs × trials</b>. With a fixed budget, trade cases for trials. More trials matter more when run-to-run variance is high; more cases matter more when cases differ a lot.</p>` },
      { h: "A/B testing in production", html: `<p>Online A/B tests should <b>randomize concurrently</b> (users or requests split at the same time), track a pre-defined business metric, and run until there's enough power. Comparing this week's B against last week's A is confounded.</p>` },
      { h: "Statistics from Anthropic's eval paper", html: `<p>Anthropic's research post <i>A statistical approach to model evaluations</i> makes five recommendations:</p>
<ol>
<li><b>Report a standard error.</b> Use the Central Limit Theorem to report the standard error of the mean (SEM) with each score, not a bare number.</li>
<li><b>Cluster standard errors</b> when questions aren't independent (for example, several questions about the same passage). Treating them as independent underestimates the error.</li>
<li><b>Reduce variance within questions:</b> resample several answers per question and use the per-question average.</li>
<li><b>Analyze paired differences:</b> when both models answer the same questions, compare them question by question.</li>
<li><b>Use power analysis</b> to decide how many questions you need to detect the difference you care about. Small evals can only detect large differences.</li>
</ol>` },
      { h: "A/B and shadow tests (official prep course)", html: `<ul>
<li>An A/B test needs a specific hypothesis, consistent assignment per user, one primary metric chosen in advance, and a sample size worked out from the smallest effect worth detecting. LLM outputs vary, so expect to need more samples than for deterministic systems.</li>
<li>Statistically significant isn't the same as worth shipping: check that the effect is large enough to matter, and watch for interaction effects and seasonal shifts in traffic.</li>
<li><b>Shadow testing</b> runs the candidate on live inputs without showing users its output. It's safer and often the only option in regulated settings, but you lose the downstream signal (what users did next).</li>
<li>The course's worked case: detecting a 5-point lift from a 70% baseline at 80% power and 5% significance needs roughly 1,500 sessions per group.</li>
</ul>` }
    ],
    example: { title: "Worked example", html: `<p>Budget: 900 calls; pilot variance is high (same case flips 20% of the time). Design: 150 stratified cases × 2 configs × 3 trials = 900. Compare per-case mean pass rates in a paired analysis and report a 95% CI on the difference.</p>` },
    inExam: `Check the arithmetic against the budget first, then check that the design has repeated trials and pairing. Before/after comparisons across different time periods are confounded.`,
    traps: [
      { t: "One run each", d: "Can't separate noise from effect.", fix: "Run several trials per case and compare paired per-case means." },
      { t: "Over budget", d: "A statistically ideal design that breaks the stated budget is wrong.", fix: "Fit the design to the budget: cases × configs × trials ≤ budget." },
      { t: "Sequential production comparison", d: "Different weeks, different traffic.", fix: "Run both arms at the same time with a randomized split." },
      { t: "Treating related questions as independent", d: "Questions that share a passage or document are correlated; cluster the standard errors or the confidence interval is too narrow.", fix: "Cluster the standard errors for questions that share a source." },
      { t: "A win on 50 sessions per arm", d: "The course shows a 'winner' at that size that was noise. Size the test before you read the result.", fix: "Work out the sample size from the smallest effect worth detecting before reading results." }
    ],
    rules: [
      ["High run-to-run variance (the same case flips outcome between runs)", "Several trials per case per config, compare per-case means in a paired analysis", "One run each can't separate noise from effect."],
      ["A fixed call budget", "Check cases × configs × trials ≤ budget before anything else", "A statistically ideal design that breaks the budget is wrong."],
      ["Run-to-run variance is high vs cases differ a lot", "High variance → more trials per case; cases differ a lot → more cases", "That's the trade-off within a fixed budget."],
      ["Comparing a prompt change and a model change", "Change one variable at a time", "Changing both together means you can't tell which caused the effect."],
      ["Both configs can run on the same questions", "Paired comparison per case", "Pairing cancels out how hard each case is."],
      ["Reporting the result", "The difference with a confidence interval (or a paired significance test) and the standard error of the mean, not two bare scores", "Anthropic's eval-statistics post recommends reporting standard errors."],
      ["Several questions share one passage or document", "Cluster the standard errors", "Correlated questions treated as independent give a confidence interval that's too narrow."],
      ["How many questions or sessions are needed", "Power analysis from the smallest effect worth detecting", "Small evals can only detect large differences (e.g. a 5-point lift from 70% at 80% power and 5% significance needs about 1,500 sessions per group)."],
      ["An online A/B test in production", "A concurrent randomized split, consistent assignment per user, one primary metric chosen in advance, run until powered", "Comparing this week's B against last week's A is confounded by different traffic."],
      ["A regulated setting where users can't see an unproven candidate", "Shadow testing: run the candidate on live inputs without showing its output", "Safer, but you lose the downstream signal of what users did next."],
      ["A 'winner' appears after 50 sessions per arm", "Don't ship on it; size the test first", "The prep course shows such a win was noise."],
      ["The result is statistically significant", "Also check the effect is big enough to matter, and watch for interaction effects and seasonality", "Significant isn't the same as worth shipping."]
    ],
    terms: [
      ["Run-to-run variance", "Differences in output and score when the same input and config run multiple times."],
      ["Paired comparison", "Comparing two configs on the same cases so case difficulty cancels out."],
      ["Confidence interval", "A range likely to contain the true effect size, showing whether a difference is meaningful."],
      ["Standard error of the mean (SEM)", "How much an eval score would vary if you drew a different sample of questions; report it with the score."],
      ["Statistical power", "The chance that a test detects a real difference of a given size; more questions means more power."]
    ],
    check: {
      q: "Budget: 2,000 calls. Comparing prompt A against prompt B; pilot shows about 25% of cases change outcome between runs. Which design?",
      options: ["1,000 cases × 2 configs × 1 trial", "250 cases × 2 configs × 4 trials, paired, with a CI on the difference", "500 cases × 2 configs × 4 trials", "Run B in production next week and compare with A from this week"],
      answer: 1,
      why: "B fits the budget (2,000 calls), has repeated trials to handle high variance, and is paired. A has no variance estimate, C costs 4,000, and D is confounded."
    },
    more: [
      {
        q: "Prompt B scores 84.0% and prompt A 82.5% on the same 200 questions, one run each. Answers vary noticeably between runs. With budget for 2,000 calls, what gives an interpretable comparison?",
        options: [
          "Ship B: it scored higher",
          "Run each prompt 5 times on the same 200 questions, average per question, and compare paired per-question differences with a confidence interval",
          "Run B on 1,800 new questions and compare with A's old score",
          "Use 1,000 calls to test a third prompt"
        ],
        answer: 1,
        why: "200 × 2 prompts × 5 trials = 2,000 calls. Resampling reduces within-question variance, and the paired comparison on the same questions isolates the prompt effect. A one-run 1.5-point gap may be noise."
      }
    ],
    exercise: {
      title: "Variance pilot",
      minutes: 25,
      steps: [
        ["Run 30 cases × 5 trials on one config.", "Measure variance before designing.", "A per-case flip rate."],
        ["Given a budget, choose cases × trials.", "Budget arithmetic is tested.", "A design that fits the budget."],
        ["Compute the paired difference and its CI after running both configs.", "This makes the comparison interpretable.", "A difference ± CI."]
      ]
    },
    sources: [
      ["A statistical approach to model evaluations (Anthropic)", "https://www.anthropic.com/research/statistical-approach-to-model-evals"],
      ["Define and run evaluations: develop tests", "https://platform.claude.com/docs/en/test-and-evaluate/develop-tests"],
      ["Batch processing (cheaper offline eval runs)", "https://platform.claude.com/docs/en/build-with-claude/batch-processing"],
      ["Official prep course: Enterprise Integration & Production", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/enterprise-integration-production"]
    ]
  },
  {
    id: "4.5",
    domain: 4,
    title: "Root-Cause Isolation from Logs and Traces",
    objective: "Isolating the root cause of a failing Claude system from its logs or traces among prompt failure, retrieval failure, hallucination, tool or subagent error, and model mismatch, and specifying the corrective action.",
    intro: `You get a trace or log and five possible causes. Start from <b>what the model actually saw</b> and <b>what it did with it</b>; the evidence points to one category, and each category has its own fix.`,
    know: [
      { h: "Diagnostic table", html: `<table><thead><tr><th>Cause</th><th>Evidence in the trace</th><th>Corrective action</th></tr></thead><tbody>
        <tr><td>Retrieval failure</td><td>The needed fact is absent from the retrieved context</td><td>Fix retrieval: chunking, contextual retrieval, hybrid search, rerank, filters, freshness</td></tr>
        <tr><td>Hallucination</td><td>The fact was present, but the answer contradicts it or adds unsupported claims</td><td>Require citations or quotes, add a groundedness check, tell the model to say 'not found'</td></tr>
        <tr><td>Prompt failure</td><td>An instruction is ambiguous or missing, and the model consistently does the 'wrong' thing</td><td>Revise the prompt (scope, format, edge cases)</td></tr>
        <tr><td>Tool or subagent error</td><td>Error payloads, wrong parameters, empty results, timeouts</td><td>Fix the tool contract or description, add validation, error handling and retries</td></tr>
        <tr><td>Model mismatch</td><td>Right context and instructions, but reasoning beyond the tier or effort level (inconsistent on complex cases)</td><td>Raise effort or tier for that route, or decompose the task</td></tr></tbody></table>` },
      { h: "Method", html: `<ol><li>Was the necessary information in context? If not, it's retrieval or a tool.</li><li>If it was, was the instruction clear? If not, it's the prompt.</li><li>If both, is the answer faithful? If not, it's hallucination. If it's faithful but the reasoning is wrong on hard cases, it's model mismatch.</li></ol>` },
      { h: "Failure taxonomy (official prep course)", html: `<ul>
<li><b>Prompt failure:</b> the instruction is ambiguous or underspecified. Fix the prompt, not the model.</li>
<li><b>Hallucination:</b> the output contains ungrounded content. Fix it with grounding (retrieval, tool use, verification); stronger instructions alone won't fix it.</li>
<li><b>Model mismatch:</b> the tier is wrong for the task, or the model was swapped without re-running the evals. Fix it with eval-gated model selection.</li>
<li><b>Orchestrator-workers failure:</b> tell a recoverable subagent failure (retry it or flag it) from an unrecoverable orchestrator failure. Diagnosing either needs a trace that spans both.</li>
</ul>
<p>Classify outputs as acceptable, needs revision, or needs override (the Discernment competency from AI Fluency), and map technical metrics to a business KPI when you build, not after launch.</p>` }
    ],
    example: { title: "Worked example", html: `<p>Trace: the agent called <code>get_balance(account="12-345")</code>, got <code>{"error":"invalid format, expected 12345"}</code>, then answered 'balance unavailable'. The root cause is a tool error caused by a parameter-format mismatch. Fix the tool description and schema (show the format, validate and normalize it) rather than the model.</p>` },
    inExam: `If the correct fact is in the retrieved chunk, it isn't retrieval. If the tool returned an error, look there before blaming the prompt or model.`,
    traps: [
      { t: "Raising top-k for hallucination", d: "The right chunk was already there.", fix: "For hallucination, require quotes or citations and check groundedness." },
      { t: "Upgrading the model for a tool error", d: "A larger model still sends malformed parameters if the contract is unclear.", fix: "Fix the tool's description, schema and validation." },
      { t: "Prompt tweaks for retrieval misses", d: "The model can't use facts it never saw.", fix: "Fix retrieval so the fact reaches the context." }
    ],
    rules: [
      ["The needed fact never reached the model's context (e.g. Q3 report not retrieved)", "Retrieval or tool fix (chunking, contextual retrieval, hybrid search, rerank, filters, freshness)", "The model can't use facts it never saw; prompt tweaks won't help."],
      ["The fact was in context but the answer contradicts it or adds unsupported claims (chunk says 30 days, answer says 60)", "Hallucination: require quotes or citations, add a groundedness check, allow 'not found'", "More chunks won't help when the right one is already there."],
      ["The tool returned an error, wrong parameters, empty results or a timeout", "Fix the tool contract and description, add validation, normalization, error handling and retries", "A bigger model still sends malformed parameters if the contract is unclear."],
      ["An instruction is ambiguous or missing, and the model consistently does the 'wrong' thing", "Revise the prompt (scope, format, edge cases)", "Consistent misbehavior is a specification problem, not a model problem."],
      ["Right context and clear instructions, but reasoning fails on the hard cases", "Model mismatch: raise effort or tier for that route, or decompose the task", "The task exceeds the current tier or effort level."],
      ["The fact was missing and the model estimated an answer anyway", "Fix retrieval and add a 'not found' fallback to the prompt", "Two causes: the retrieval miss, and a missing fallback policy."],
      ["A model was swapped without re-running evals and quality fell", "Model mismatch: eval-gated model selection", "The prep course's taxonomy treats an un-evaluated swap as model mismatch."],
      ["A multi-agent run failed", "Tell a recoverable subagent failure (retry or flag it) from an unrecoverable orchestrator failure, using a trace that spans both", "Each needs a different response."],
      ["The order to check a trace in", "Was the information in context? → Was the instruction clear? → Is the answer faithful? → Is the reasoning right on hard cases?", "Each 'no' points to one category: retrieval/tool, prompt, hallucination, model mismatch."],
      ["Reviewing outputs for action", "Classify them as acceptable, needs revision, or needs override", "The Discernment competency from AI Fluency, cited in the prep course."]
    ],
    terms: [
      ["Hallucination", "Model output not supported by, or contradicting, the information available to it."],
      ["Retrieval failure", "The needed information was not retrieved into the context."],
      ["Model mismatch", "The task's reasoning demands exceed the selected model tier or effort."]
    ],
    check: {
      q: "Trace: the user asks for Q3 revenue. Retrieved chunks contain Q1 and Q2 reports only; the model answers with an estimate 'based on trends'. Root cause and fix?",
      options: ["Hallucination: add a groundedness check only", "Retrieval failure (Q3 report not retrieved), plus a prompt gap (should say 'not found'): fix retrieval coverage or filters and instruct a 'not found' fallback", "Model mismatch: upgrade the tier", "Tool error: retry the call"],
      answer: 1,
      why: "The necessary fact never reached the context, so the primary cause is retrieval. Estimating instead of saying 'not found' shows a missing fallback policy too."
    },
    more: [
      {
        q: "A support bot told a customer the refund window is 60 days. The trace shows the retrieved policy chunk says '30 days', the system prompt says 'answer only from the provided policy', and the model is the intended one. What's the root cause and fix?",
        options: [
          "Retrieval failure: increase top-k",
          "Hallucination: the right fact was in context but the answer contradicts it; require quoting the policy text and add a groundedness check",
          "Model mismatch: upgrade the model tier",
          "Prompt failure: rewrite the system prompt from scratch"
        ],
        answer: 1,
        why: "The fact was retrieved and the instruction was clear, but the answer contradicts the context, which is a faithfulness failure. Requiring quotes or citations and checking groundedness addresses it. More chunks wouldn't help."
      }
    ],
    exercise: {
      title: "Five-way triage",
      minutes: 20,
      steps: [
        ["Collect 10 failed traces.", "Practice diagnosing from evidence.", "10 traces with inputs, context, tool calls and outputs."],
        ["Apply the three-question method to each.", "This is the systematic isolation the objective asks for.", "Each trace labelled with one cause."],
        ["Write the corrective action per cause.", "The objective asks for the corrective action.", "A fix list grouped by cause."]
      ]
    },
    sources: [
      ["Handle tool calls", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls"],
      ["Troubleshooting tool use", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/troubleshooting-tool-use"],
      ["Reduce hallucinations", "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"],
      ["Citations", "https://platform.claude.com/docs/en/build-with-claude/citations"],
      ["OpenTelemetry tracing", "https://platform.claude.com/docs/en/manage-claude/opentelemetry"],
      ["Official prep course: Enterprise Integration & Production", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/enterprise-integration-production"]
    ]
  },
  {
    id: "4.6",
    domain: 4,
    title: "Cost and Latency Optimization",
    objective: "Analyzing cost and latency telemetry, including cache hit rates, to determine where spend or latency is concentrated, and specifying the optimization that reduces it without violating the stated quality floor.",
    intro: `Read the telemetry, find where the spend or latency <b>concentrates</b>, and apply the lever that cuts it <b>without dropping below the quality floor</b>. Free wins come before trade-offs.`,
    know: [
      { h: "Lever order", html: `<ol><li><b>Free wins:</b> fix cache invalidators (a low hit rate on a stable prefix), trim unused context, defer tools, cap runaway loops, cap output length where possible.</li><li><b>Batch:</b> move latency-tolerant work to the Batch API (about 50% cheaper).</li><li><b>Effort tuning:</b> lower effort on routes where quality holds.</li><li><b>Model routing:</b> a smaller tier for easy traffic, if evals hold.</li><li><b>Fast mode</b> when latency matters more than cost: up to 2.5× output tokens per second at premium pricing (for example $8/$40 per MTok on Opus 5.5, double its standard price). It's available on Fable 5.2 and Opus 5.5 (Opus 5 in research preview), not with the Batch API, and switching speed invalidates the system and message cache.</li></ol><p class="small">Batch facts: 50% off input and output, up to 100,000 requests or 256 MB per batch, most batches finish within an hour, results are guaranteed within 24 hours (unfinished requests expire unbilled) and stay downloadable for 29 days. Batch isn't ZDR-eligible.</p>` },
      { h: "Reading the telemetry", html: `<ul><li>A low <code>cache_read_input_tokens</code> share against a large stable prefix → an invalidator (timestamp, tool-set churn, unsorted JSON, a changed effort or thinking setting). <b>Cache diagnostics</b> (pass the previous response's ID) names where two requests diverged.</li><li>Output tokens dominate → verbosity, too much effort, or a missing length policy.</li><li>One job or route dominates spend → optimize that one first.</li><li>Latency concentrated in tool calls → parallelize, cache tool results, or speed up the tool.</li></ul>` },
      { h: "The quality floor", html: `<p>Every optimization must re-run the evals. 'Cheaper but below the floor' is a constraint violation. Measure cost per <b>completed</b> task.</p>` }
    ],
    example: { title: "Worked example", html: `<p>Telemetry: 70% of spend is input tokens; cache reads are 3% of input; the 15k system prompt is identical except for a per-request ID in the first line. Moving the ID after the breakpoint cuts input cost substantially, with zero quality impact. Do that before any model downgrade.</p>` },
    inExam: `Find the biggest bucket and the cheapest lever that keeps quality. A tier downgrade that evals show breaks the floor is a trap; so is Batch for interactive traffic.`,
    traps: [
      { t: "Optimizing the small bucket", d: "Tuning something that is 5% of spend.", fix: "Find the biggest spend or latency bucket and optimize that first." },
      { t: "Batch for interactive use", d: "Breaks real-time latency needs.", fix: "Keep interactive traffic on the real-time API; Batch only for work that can wait." },
      { t: "Fast mode to save money", d: "It costs more, not less.", fix: "Use fast mode only when latency matters more than cost; it costs more." },
      { t: "Downgrading below the floor", d: "Violates the stated quality constraint.", fix: "Re-run evals after every optimization and stay above the floor." }
    ],
    rules: [
      ["Low cache hit rate on a large prefix that should be stable (e.g. a per-request ID or timezone at the top)", "Remove the invalidator (move it after the breakpoint) and fix breakpoint placement", "A free win: zero quality impact, so do it before any model downgrade."],
      ["Latency-tolerant bulk work drives spend", "Batch API (50% off input and output)", "Most batches finish within an hour; results guaranteed within 24 hours. Not for interactive traffic, and not ZDR-eligible."],
      ["Output tokens dominate spend", "Lower effort, add a length policy, use structured outputs", "Output costs come from verbosity, excess effort or a missing length policy."],
      ["Easy traffic runs on a large tier", "Route it to a smaller tier if evals hold", "Every optimization must stay above the quality floor."],
      ["One job or route dominates spend", "Optimize that one first", "Tuning something that's 5% of spend barely moves the total."],
      ["Latency concentrates in tool calls", "Parallelize them, cache tool results, or speed up the tool", "Model-side levers won't help a tool bottleneck."],
      ["Unused context, many idle tool definitions, or runaway loops", "Trim context, defer tools with tool search, cap loops and output length", "Free wins that come before any trade-off."],
      ["Latency matters more than cost and the budget allows", "Fast mode on Fable 5.2 or Opus 5.5 (up to 2.5× output speed)", "It costs more (e.g. $8/$40 per MTok on Opus 5.5, double standard), isn't available with Batch, and switching speed invalidates the cache."],
      ["An option proposes fast mode to save money", "Reject it", "Fast mode is premium-priced."],
      ["A cheaper configuration falls below the quality floor in evals", "Reject it", "'Cheaper but below the floor' is a constraint violation. Measure cost per completed task."],
      ["Order of levers", "Free wins → Batch → effort tuning → model routing (→ fast mode only for latency)", "Free wins come before trade-offs."],
      ["You need to find where two requests' cache prefixes diverged", "Cache diagnostics: pass the previous response's ID", "It names where the requests diverged."]
    ],
    terms: [
      ["Cache hit rate", "The share of input tokens served from the prompt cache (cache_read_input_tokens)."],
      ["Quality floor", "The minimum eval score an optimization must keep."],
      ["Fast mode", "A premium-priced option on supported models that increases output speed."]
    ],
    check: {
      q: "Telemetry: an agent's per-task cost tripled after a change; output tokens are flat; input tokens tripled; cache hit rate fell from 80% to 5%. The change added the user's timezone to the start of the system prompt. Fix?",
      options: ["Downgrade the model", "Move the timezone after the cached prefix", "Enable fast mode", "Move to Batch"],
      answer: 1,
      why: "A new volatile field at the start of the prefix broke caching. Moving it restores the hit rate at no quality cost."
    },
    more: [
      {
        q: "Telemetry for a chatbot: an 18k-token system prompt and tool block is identical on every request, but cache_read_input_tokens is near zero and cache writes happen on every call. The system prompt starts with the current timestamp. What's the first fix?",
        options: [
          "Switch to a smaller model",
          "Move the timestamp out of the cached prefix (after the cache breakpoint, or into the user turn) so the prefix stays identical",
          "Move the chatbot to the Batch API",
          "Use the 1-hour cache TTL"
        ],
        answer: 1,
        why: "A value that changes on every request at the start of the prefix invalidates the cache every time. Making the prefix stable is free and restores 0.1× (or lower) cache-read pricing. A longer TTL doesn't help if the prefix never matches."
      }
    ],
    exercise: {
      title: "Spend breakdown",
      minutes: 20,
      steps: [
        ["Break spend down by route or job, and by input, cached-read and output tokens.", "Find where it concentrates.", "The top bucket identified."],
        ["Check that bucket's cache hit rate and latency tolerance.", "This picks the lever.", "A candidate lever."],
        ["Apply it and re-run the evals.", "Keep the quality floor.", "A cost drop with the eval score held."]
      ]
    },
    sources: [
      ["Pricing", "https://platform.claude.com/docs/en/about-claude/pricing"],
      ["Prompt caching", "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"],
      ["Cache diagnostics", "https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics"],
      ["Batch processing", "https://platform.claude.com/docs/en/build-with-claude/batch-processing"],
      ["Fast mode", "https://platform.claude.com/docs/en/build-with-claude/fast-mode"],
      ["Usage and Cost Analytics API", "https://platform.claude.com/docs/en/manage-claude/usage-cost-analytics-api"]
    ]
  },
  {
    id: "4.7",
    domain: 4,
    title: "Model Version Migration",
    objective: "Evaluating migration readiness from a model deprecation timeline and regression results for a candidate version, and selecting the response (pin, re-tune prompts, re-baseline evaluations, or defer) that manages behavioral drift within the timeline.",
    intro: `Models are deprecated and later retired. Given a <b>deprecation timeline</b> and <b>regression results</b> on the successor, choose how to respond: pin, re-tune, re-baseline, defer, or a combination, so behavioral drift is handled before the retirement date.`,
    know: [
      { h: "The responses", html: `<table><thead><tr><th>Response</th><th>Use when</th><th>Limit</th></tr></thead><tbody>
        <tr><td>Pin</td><td>Keep a stable, known version in production while you prepare</td><td>Only until the retirement date</td></tr>
        <tr><td>Re-tune prompts</td><td>Regressions trace to prompt sensitivity or new defaults on the successor</td><td>Needs eval evidence</td></tr>
        <tr><td>Re-baseline evals</td><td>The successor changes style or format legitimately, so update references, judges and thresholds</td><td>Don't re-baseline away real regressions</td></tr>
        <tr><td>Defer</td><td>The timeline is long and the successor regresses critical slices</td><td>Can't defer past retirement</td></tr></tbody></table>` },
      { h: "Migration checklist", html: `<ul><li>Run the full regression suite on the candidate, per slice, plus downstream contract tests.</li><li>Check API behavior changes in the model's migration guide. For example, Opus 5.5 rejects sampling parameters, prefill, manual thinking budgets, disabling thinking, and forced <code>tool_choice</code>. Its default effort is medium where Opus 5 used high, so re-run an effort sweep.</li><li>Use structured outputs to lock formats that drift.</li><li>Roll out in stages (canary), monitor, and keep the pinned version available to roll back until retirement.</li></ul>` },
      { h: "Lifecycle facts (Model deprecations page)", html: `<ul><li>States: <b>Active</b> → <b>Legacy</b> (no more updates) → <b>Deprecated</b> (still works; a replacement and retirement date are named) → <b>Retired</b> (requests fail; the Messages API returns a 404 <code>not_found_error</code>).</li><li>Every Claude model ID is a pinned snapshot, including the dateless IDs used from the 4.6 generation on, so pinning means keeping the same model ID.</li><li>Published dates apply to Anthropic-operated platforms (the Claude API, Claude Platform on AWS, Google Cloud (Anthropic managed), and Foundry). Bedrock and Google-managed Vertex AI set their own dates, so check the platform you actually run on.</li><li>Recent examples: Sonnet 4.5 was retired on the Claude API on November 30, 2026, and Opus 4.5 is deprecated with retirement scheduled for January 22, 2027. Current models list "not sooner than" dates in late 2027.</li><li>To find stragglers, export usage by API key and model from the Console's Usage page.</li></ul>` },
      { h: "Notice and who tells you", html: `<ul>
<li>For publicly released models, Anthropic gives at least 60 days' notice before retirement and announces it on the Model deprecations page.</li>
<li>Anthropic also emails customers with active deployments on the Claude API. On a cloud platform, check which retirement dates apply to you rather than waiting for an email.</li>
<li>The docs recommend testing replacement models on your own tasks well before the retirement date.</li>
</ul>` }
    ],
    example: { title: "Worked example", html: `<p>Retirement in 120 days. The successor gains 4 points overall but regresses 8% on a 'refund eligibility' slice because it asks more clarifying questions. Response: stay pinned; re-tune the prompt to state when to ask versus decide; re-run the slice; canary; switch before retirement.</p>` },
    inExam: `The best answer usually combines pin + re-tune + re-baseline within the timeline, gated by regression results. 'Pin forever' and 'switch now because the average went up' are distractors.`,
    traps: [
      { t: "Pin indefinitely", d: "Retirement ends it.", fix: "Pin only while you prepare; migrate before the retirement date." },
      { t: "Average-only go-decision", d: "Hides slice regressions that break downstream systems.", fix: "Check each slice and the downstream contract tests, not just the average." },
      { t: "Re-baselining real regressions", d: "Updating references to accept worse behavior.", fix: "Fix the regression (re-tune) and keep the bar; re-baseline only legitimate changes." }
    ],
    rules: [
      ["The successor regresses one slice and time remains before retirement", "Pin the current version, re-tune the prompt, re-test the slice, roll out in stages, switch before retirement", "Pinning only lasts until retirement, so fix the regression in the time you have."],
      ["The successor changes style or format legitimately and breaks judges or references", "Re-baseline the evals (references, rubrics, thresholds)", "Legitimate change shouldn't fail the suite. Never re-baseline away a real regression."],
      ["Format drift breaks a downstream consumer (e.g. JSON key order)", "Structured outputs to lock the format, fix the fragile consumer, verify with contract tests", "Lock the format and make the consumer robust."],
      ["Retirement is very close (e.g. 30 days)", "Migrate now with fixes; you can't pin or defer past retirement", "After retirement, requests fail (404 not_found_error on the Messages API)."],
      ["The successor's overall average went up, but a slice regressed", "Don't switch on the average; fix the slice first", "An average can hide a slice regression that breaks downstream systems."],
      ["Migrating to Opus 5.5 from Opus 5", "Check the migration guide: remove sampling parameters, prefill, manual thinking budgets, disabling thinking and forced tool_choice; re-run an effort sweep (default medium vs high)", "These return errors or change behavior on the successor."],
      ["Rolling out the successor", "Canary in stages, monitor, keep the pinned version available to roll back until retirement", "Limits the blast radius of an unseen regression."],
      ["Deployed on Bedrock or Google-managed Vertex AI", "Check that platform's own retirement dates", "Published dates apply to Anthropic-operated platforms; Bedrock and Vertex AI set their own."],
      ["You need to find every service still calling a deprecated model", "Export usage by API key and model from the Console's Usage page", "That finds the stragglers before retirement."],
      ["How much notice to expect", "At least 60 days for publicly released models; email for active Claude API deployments", "On cloud platforms, check the dates yourself rather than waiting for an email."],
      ["The meaning of each lifecycle state", "Active → Legacy (no more updates) → Deprecated (works, replacement and retirement date named) → Retired (requests fail)", "Every model ID is a pinned snapshot, so pinning means keeping the same ID."]
    ],
    terms: [
      ["Deprecation", "Announcement that a model will be retired; it remains available until the retirement date."],
      ["Retirement", "The date after which a model is no longer served; requests to it fail."],
      ["Legacy (model state)", "A model that will receive no further updates and may be deprecated later."],
      ["Behavioral drift", "Changes in outputs or behavior between model versions for the same inputs."],
      ["Canary release", "Routing a small share of traffic to the new version first to watch for regressions."]
    ],
    check: {
      q: "A model retires in 30 days. The successor passes all slices except that its JSON key order changed, which one legacy parser depends on. Best response?",
      options: ["Pin the current model and revisit later", "Migrate with a structured-output schema and fix the parser to be order-insensitive, verified by contract tests, before retirement", "Defer the migration 90 days", "Re-baseline evals to accept the new order and ship"],
      answer: 1,
      why: "The timeline is short, so pinning or deferring is impossible past 30 days. The drift is format-level: lock the format and fix the fragile consumer, verified by tests. D ships without fixing the consumer."
    },
    more: [
      {
        q: "Your production model is deprecated with retirement in 70 days. On the successor, the regression suite passes overall, but one high-stakes slice (contract dates) drops from 97% to 89%. Failures trace to a date format the prompt never specified. What's the best response?",
        options: [
          "Defer the migration until after the retirement date",
          "Stay pinned for now, fix the prompt (specify the date format or use structured outputs), re-run the slice, then roll out in stages before retirement",
          "Re-baseline the slice to 89%",
          "Migrate immediately and fix issues as customers report them"
        ],
        answer: 1,
        why: "Requests to a retired model fail, so deferring past retirement isn't possible. The regression has a clear prompt-level cause, so re-tune and verify while pinned, then roll out with time to spare. Re-baselining would hide a real regression."
      }
    ],
    exercise: {
      title: "Migration plan",
      minutes: 20,
      steps: [
        ["Note your model's deprecation and retirement dates.", "The timeline bounds the options.", "Dates recorded."],
        ["Run regression evals per slice on the successor, plus API-change checks.", "Readiness comes from the evidence.", "A slice-level diff."],
        ["Choose pin, re-tune, re-baseline or defer, with dates.", "This is the response selection.", "A plan that completes before retirement."]
      ]
    },
    sources: [
      ["Model deprecations", "https://platform.claude.com/docs/en/about-claude/model-deprecations"],
      ["Migration guides", "https://platform.claude.com/docs/en/about-claude/models/migration-guide"],
      ["Migrating to Claude Opus 5.5", "https://platform.claude.com/docs/en/models/opus-5-5/migration-guide"],
      ["Model IDs and versioning", "https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions"]
    ]
  }
);
