// Domain 3: Integration (21%).
(window.LESSONS = window.LESSONS || []).push(
  {
    id: "3.1",
    domain: 3,
    title: "Least-Privilege Tool Configuration",
    objective: "Evaluating an agent or subagent tool configuration against least-privilege and minimal-footprint principles, and determining which tool connections to remove, scope down, or replace with a context-efficient access pattern.",
    intro: `Each tool an agent holds is attack surface, context tokens, and one more option to choose wrongly. For every tool, decide whether to <b>keep</b>, <b>remove</b>, <b>scope down</b> or <b>replace</b> it, based on what the use case actually needs.`,
    know: [
      { h: "The four moves", html: `<table><thead><tr><th>Move</th><th>When</th><th>Example</th></tr></thead><tbody>
        <tr><td>Remove</td><td>No step of the use case needs it</td><td>An FAQ bot with send_email</td></tr>
        <tr><td>Scope down</td><td>Needed, but broader than necessary</td><td>Read/write → read-only; all tenants → the caller's tenant; any channel → one channel</td></tr>
        <tr><td>Replace (narrow)</td><td>A generic tool where a specific one suffices</td><td>Raw SQL → <code>get_order(order_id)</code>; arbitrary HTTP → <code>create_ticket(fields)</code></td></tr>
        <tr><td>Replace (context-efficient)</td><td>Large tool catalogs or bulky outputs</td><td>Tool search with deferred loading; tools that return summaries or IDs instead of whole records</td></tr></tbody></table>` },
      { h: "Subagents", html: `<p>Give each subagent only the tools for its subtask. A research subagent gets read-only search; a writer gets no network access. This contains the damage if one is compromised and keeps each context small.</p>` },
      { h: "Why it also improves quality", html: `<p>Fewer, well-described tools → better tool selection and fewer tokens per call. Least privilege is also the main way to limit the damage prompt injection can do.</p>` },
      { h: "Rank the fix by control type", html: `<p>When a tool connection is too broad, the options form a ladder. Prefer the highest rung that keeps the use case working:</p>
<table><thead><tr><th>Control</th><th>Type</th><th>Why it ranks where it does</th></tr></thead><tbody>
<tr><td>Remove the tool, or replace it with a narrower one</td><td>Elimination</td><td>The risky action can't happen at all</td></tr>
<tr><td>Scope it down (read-only, one resource, caller's identity)</td><td>Reduction</td><td>The action exists but its blast radius shrinks</td></tr>
<tr><td>Human confirmation before the call</td><td>Compensating</td><td>Depends on a person reading carefully every time</td></tr>
<tr><td>Audit log of calls</td><td>Detective</td><td>Finds the problem after it happened</td></tr>
<tr><td>"Never do X" in the system prompt</td><td>Instruction only</td><td>Not enforced; injected content can override it</td></tr>
</tbody></table>
<p><b>Fewer, better tools.</b> Anthropic's tool-writing guidance recommends building a few well-chosen tools rather than wrapping every API endpoint. It suggests consolidating steps that are usually chained (for example <code>search_contacts</code> instead of <code>list_contacts</code>) and namespacing related tools so their boundaries are clear when an agent has access to many servers.</p>` }
    ],
    example: { title: "Worked example", html: `<p>A sales-insights agent has: CRM read/write, a data-warehouse admin connection, Slack (any channel) and web browsing. It only produces weekly pipeline summaries for one channel. Make CRM read-only, replace warehouse admin with a <code>pipeline_metrics(quarter)</code> view tool, scope Slack to the #sales-insights channel, and remove browsing.</p>` },
    inExam: `Choose the option that removes or narrows tools while leaving the <b>stated use case</b> intact. Prompt rules telling the model to use tools carefully don't count as scoping.`,
    traps: [
      { t: "'For future use'", d: "Keeping unused tools for hypothetical needs breaks least privilege.", fix: "Keep only the tools the current use case needs; add others when a real need appears." },
      { t: "Prompt-only restriction", d: "'Only query your own rows' while the tool can query anything.", fix: "Scope the tool itself (read-only, caller's identity, specific resources)." },
      { t: "Gating instead of scoping", d: "Human approval on an over-broad tool slows the work and leaves the risk in place.", fix: "Narrow or remove the tool first; human approval is only a compensating control." },
      { t: "Logging instead of removing", d: "An audit log is a detective control: it records the damage, it doesn't prevent it. If the tool isn't needed, remove it.", fix: "Remove unneeded tools; logging is a detective control that only records the damage." }
    ],
    rules: [
      ["The agent holds a tool that no step of its use case needs (e.g. an FAQ bot with send_email, browsing on a summary agent)", "Remove it", "Elimination is the top rung: the risky action can't happen at all. 'Keep it for future use' breaks least privilege."],
      ["A tool is needed but broader than necessary (read/write when only reads are used; all tenants; any Slack channel)", "Scope it down: read-only, the caller's identity, specific resources or one channel", "The action stays available but its blast radius shrinks."],
      ["A generic tool such as raw SQL or arbitrary HTTP is used for one narrow job", "Replace it with narrow, purpose-built tools (e.g. get_order(order_id), create_ticket(fields))", "A narrow tool can only do the intended thing, and it is easier for the model to choose correctly."],
      ["The catalog is large or tools return bulky outputs", "Tool search with deferred loading; tools that return summaries or IDs instead of whole records", "Fewer loaded tokens and better tool selection."],
      ["A read-only agent can reach write or delete tools on a shared MCP server (e.g. close_ticket, delete_ticket)", "Expose only the read tools to it (an allowlist or a read-only server)", "Removing the write tools eliminates the risk. Confirmation, logging or a prompt rule leaves it in place."],
      ["Options for an over-broad tool include: remove it, scope it, add human confirmation, add an audit log, add a 'never do X' prompt rule", "Choose the highest rung that keeps the use case working: remove/replace → scope → confirmation → audit log → prompt rule", "Elimination beats reduction, which beats compensating (confirmation), detective (logs) and instruction-only controls."],
      ["Several subagents share one broad tool set", "Give each subagent only the tools for its subtask (e.g. read-only search for research, no network for the writer)", "This contains the damage if one is compromised and keeps each context small."],
      ["The agent wraps every API endpoint as its own tool", "Fewer, well-chosen tools: consolidate steps usually chained (e.g. search_contacts instead of list_contacts) and namespace related tools", "That is Anthropic's tool-writing guidance; it improves selection and reduces tokens."],
      ["The stated reason for keeping a tool is 'the model is told to use it carefully'", "Doesn't count as scoping; restrict the tool itself", "Injected content can override instructions. Least privilege is the main way to limit what prompt injection can do."]
    ],
    terms: [
      ["Least privilege", "Granting only the minimum access needed for the task."],
      ["Minimal footprint", "Keeping an agent's tools, permissions and context as small as the use case allows."],
      ["Narrow tool", "A purpose-built tool with constrained parameters (e.g. get_invoice(id)) instead of a generic capability."],
      ["Tool namespacing", "Giving related tools a shared prefix (for example by service or resource) so the agent can tell overlapping tools apart."]
    ],
    check: {
      q: "A meeting-notes agent summarizes transcripts into the team's wiki. Tools: wiki write (all spaces), Google Drive read (entire org), email send, calendar read. Which configuration is least-privilege without breaking the use case?",
      options: ["Keep all tools and add a careful-use instruction", "Wiki write scoped to the team space; transcript access scoped to the meeting's folder; remove email; keep calendar read only if it is used to find meetings", "Remove wiki write and have humans paste summaries", "Keep everything but require approval for each call"],
      answer: 1,
      why: "Every remaining tool maps to the use case and is scoped to it. A is prompt-only, C breaks the use case, and D gates over-broad tools instead of fixing them."
    },
    more: [
      {
        q: "A support-triage agent only reads tickets and suggests a category. It's connected to a ticketing MCP server that also exposes close_ticket and delete_ticket. Security proposes three options. Which change best fits least privilege?",
        options: [
          "Keep all tools but log every delete_ticket call for weekly review",
          "Add a system-prompt rule: 'Never close or delete tickets'",
          "Expose only the read tools to this agent (an allowlist or a read-only server), so close and delete aren't available",
          "Require a human to approve every tool call, including reads"
        ],
        answer: 2,
        why: "The agent never needs to write, so removing the write tools eliminates the risk. Logging only detects misuse, a prompt rule isn't enforced, and approving every read stalls the workflow without reducing what the agent could do."
      }
    ],
    exercise: {
      title: "Tool inventory",
      minutes: 15,
      steps: [
        ["List every tool and permission one agent holds.", "You can't scope what you haven't listed.", "A full tool list with scopes."],
        ["Map each tool to the use-case step that needs it.", "Unmapped tools are candidates for removal.", "At least one unmapped tool found."],
        ["Apply remove, scope down or replace to each.", "These are the moves the objective names.", "A smaller, scoped configuration."]
      ]
    },
    sources: [
      ["Tool use overview", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview"],
      ["Define tools", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools"],
      ["Writing effective tools for AI agents (Anthropic)", "https://www.anthropic.com/research/writing-tools-for-agents"],
      ["Managed Agents tools", "https://platform.claude.com/docs/en/managed-agents/tools"],
      ["Configure permissions (Claude Code)", "https://code.claude.com/docs/en/permissions"]
    ]
  },
  {
    id: "3.2",
    domain: 3,
    title: "Authentication and Authorization Posture",
    objective: "Analyzing the authentication and authorization posture of an integration design to identify credential exposure and privilege escalation risks, and specifying the mitigation for each.",
    intro: `Two risks recur in these items. <b>Credential exposure</b>: a secret sits somewhere it can leak, such as model context, logs, the sandbox or a repository. <b>Privilege escalation</b>: the agent can do more than the user it acts for. Name each risk and its specific mitigation.`,
    know: [
      { h: "Credential exposure → mitigations", html: `<table><thead><tr><th>Exposure</th><th>Mitigation</th></tr></thead><tbody>
        <tr><td>Key or token in the system prompt or tool parameters</td><td>Keep secrets out of model context; the tool layer attaches credentials server-side</td></tr>
        <tr><td>Secrets in agent sandbox environment variables</td><td>Inject them at egress (e.g. vault-style credential substitution) or keep credentials host-side in custom tools</td></tr>
        <tr><td>Long-lived static keys</td><td>Short-lived, scoped tokens; rotation; workload identity federation</td></tr>
        <tr><td>Secrets in logs or traces</td><td>Redact them before logging; restrict log access</td></tr></tbody></table>` },
      { h: "Privilege escalation → mitigations", html: `<ul><li><b>Shared service account</b> acting for every user (confused deputy) → per-user delegated auth (OAuth on behalf of the user) so actions carry the user's own permissions.</li><li><b>Admin-scoped tokens</b> for read tasks → the minimum scopes.</li><li><b>Cross-tenant access</b> in multi-tenant SaaS → tenant-bound credentials and data filters enforced server-side.</li><li><b>MCP servers</b>: the MCP authorization spec (2026-07-28) makes a protected remote server an OAuth 2.1 resource server. It discovers its authorization server through Protected Resource Metadata, must accept only tokens issued for itself (audience-bound), and must not pass a client's token through to upstream APIs. It uses its own token for those. Stdio servers take credentials from the environment instead.</li></ul>` },
      { h: "Anthropic platform controls worth knowing", html: `<ul><li><b>Workload Identity Federation</b>: workloads exchange an OIDC token from your identity provider (AWS, Google Cloud, Azure, GitHub Actions, Kubernetes, Okta and others) for a short-lived Claude API token tied to a service account. No static <code>sk-ant-</code> key to store or rotate.</li><li><b>IP allowlisting</b> (beta): the organization accepts covered requests only from listed ranges, so a leaked key is much harder to use.</li><li><b>Workspaces</b>: separate keys, limits and caches per team or environment.</li><li><b>Managed Agents vaults</b>: register each end user's third-party credentials once and reference the vault per session. MCP credentials stay out of the agent definition, and you can tell which user an agent acted for.</li></ul>` },
      { h: "Authentication vs. authorization, hop by hop", html: `<ul>
<li><b>Authentication</b> answers "who is calling?"; <b>authorization</b> answers "what may this caller do?". A design can authenticate perfectly and still over-authorize, for example with one shared service account that can read every customer's records.</li>
<li><b>Each hop needs its own answer.</b> In user → app → agent → MCP server → downstream API, ask at every arrow which identity is presented and whether its permissions match the end user's. If the agent acts with a broader identity than the user has, the user can reach data through the agent that they couldn't reach directly (privilege escalation).</li>
<li><b>No token passthrough.</b> The MCP security best practices call token passthrough an anti-pattern and say MCP servers must not accept tokens that weren't explicitly issued for them. A server that forwards the client's token to a downstream API breaks audience validation and audit trails.</li>
<li><b>After a key leaks:</b> revoke and rotate it first, then remove the cause (for example, move a key out of client-side code and behind your own backend).</li>
<li><b>Attribution:</b> audit logs should record which end user each action was taken for, not only the service account that made the call.</li>
</ul>` },
      { h: "Integration layers (official prep course)", html: `<ul>
<li><b>Identity:</b> the user's role and the data they may see are injected server-side from SSO, never taken from the prompt. Authorization mirrors the permission model the enterprise already has.</li>
<li><b>Data minimization:</b> send only the fields the task needs, and use reference IDs instead of full PII. The API doesn't retain conversation content by default, but your own application logs can, so redact there too.</li>
<li><b>Attribution and isolation:</b> a separate API key per tenant, so usage and cost can be traced to their source and a rate-limit breach can be traced to the tenant that caused it.</li>
</ul>` },
      { h: "Workload authorization grants (December 2026, beta)", html: "<p>Managed Agents vaults hold MCP credentials of type <code>mcp_oauth</code>, <code>static_bearer</code> and, new in December 2026 (beta, by request), <code>wag</code>. With <code>mcp_oauth</code> and <code>static_bearer</code> you supply the token. With a <b>workload authorization grant</b> you store no token or secret: the agent calls an OAuth-protected MCP server <b>as itself</b>, not as a user. You add a <code>wag</code> credential to a vault, receive an issuer URL that identifies your organization, and register that issuer with the MCP server's authorization server. It is part of agent identity and follows the Workload Authorization Grant draft specification.</p><ul><li><b>Fits when</b> the stem says no shared or long-lived secret may be stored, rotated or leaked, and the agent acts under its own identity.</li><li><b>Exam inference, not stated in the docs:</b> if an action must be limited to or attributable to a specific end user, that is delegated authorization, not a workload identity.</li><li><code>environment_variable</code> credentials are a separate category: the sandbox holds an opaque placeholder that is swapped for the real secret at egress, so the agent never sees the value.</li></ul>" }
    ],
    example: { title: "Worked example", html: `<p>An IT-helpdesk agent resets passwords with a domain-admin service account, and any employee can chat with it. Escalation: an employee can get someone else's password reset. Mitigations: act with the requester's identity, require step-up verification for resets, scope the tool to the requester's own account, and keep the admin secret out of context.</p>` },
    inExam: `Ask two questions: can the model see or leak a secret, and can the agent do more than the user could? The right answer fixes both at the tool or identity layer, not in the prompt.`,
    traps: [
      { t: "Encrypting the token in the prompt", d: "It's still in context, and decryption has to happen somewhere.", fix: "Remove the secret from the model's context entirely; let the tool or egress layer attach it." },
      { t: "Rotation alone", d: "This shortens the exposure window but doesn't remove the exposure or the escalation.", fix: "Rotate, and also remove the exposure and narrow the scope." },
      { t: "A security-review agent", d: "Probabilistic, and it adds latency. It doesn't fix the posture.", fix: "Fix the posture deterministically at the tool and identity layer." },
      { t: "Authenticated means authorized", d: "A valid identity says nothing about scope. Check what that identity is allowed to do at each hop.", fix: "Check authorization at every hop: does the presented identity's scope match the end user's?" },
      { t: "Clean API, leaky logs", d: "The course's example: SSNs and PHI showed up in the application's request logs. Fix it with server-side redaction and by retrieving only the needed fields, not by trusting the API's retention setting.", fix: "Redact server-side before logging and retrieve only the fields the task needs." }
    ],
    rules: [
      ["An API key or token sits in the system prompt, tool parameters or anywhere the model can read it", "Keep secrets out of model context: the tool or egress layer attaches credentials server-side", "Anything in context can leak through outputs or injection; encrypting it there doesn't help because it must be decrypted somewhere."],
      ["Secrets are in the agent sandbox's environment variables, readable by its bash tool", "Inject credentials at egress (vault-style substitution) or keep them host-side behind a narrow custom tool", "The agent can do its job without ever seeing the secret."],
      ["Long-lived static API keys", "Short-lived, scoped tokens; rotation; Workload Identity Federation (exchange an OIDC token for a short-lived Claude API token)", "No static sk-ant- key to store, leak or rotate."],
      ["One shared service account acts for every user, so a user can reach data through the agent they couldn't reach directly", "Per-user delegated auth (OAuth on behalf of the user) so actions carry the user's own permissions", "This is the confused-deputy problem: privilege escalation through a broader identity."],
      ["An admin-scoped token is used for a read-only or narrow task (e.g. org-admin PAT to publish release notes)", "The minimum scopes, short-lived (e.g. repo-scoped, contents-write only), behind a narrow tool", "Narrow scope fixes escalation; keeping it out of the agent's environment fixes exposure."],
      ["Multi-tenant SaaS", "Tenant-bound credentials and server-side data filters; a separate API key per tenant for attribution", "Cross-tenant access must be impossible, not just discouraged, and usage or rate-limit breaches trace to the tenant."],
      ["An MCP server forwards the client's token to an upstream API (token passthrough)", "The server accepts only tokens issued for itself (audience-bound) and uses its own token for upstream calls", "The MCP spec calls passthrough an anti-pattern: it breaks audience validation and audit trails."],
      ["An API key shipped inside a mobile or browser app has leaked", "Revoke and rotate the key first, then move the Claude calls behind your own backend", "A leaked key is compromised until revoked; the root cause is a secret on the client."],
      ["Secrets or PII (SSNs, PHI) appear in application request logs", "Redact before logging, restrict log access, and fetch only the fields the task needs", "The API doesn't retain content by default, but your own logs can. Don't rely on the API's retention setting."],
      ["The user's role or data scope is taken from the prompt", "Inject identity and role server-side from SSO; authorization mirrors the enterprise's existing permission model", "Anything in the prompt can be claimed or injected."],
      ["Every user authenticates correctly, but the agent can read all customers' records", "Fix authorization at each hop: check which identity is presented and whether its permissions match the end user's", "Authentication says who is calling; authorization says what they may do. A valid identity says nothing about scope."],
      ["Audit logs show only the service account that made each call", "Record which end user each action was taken for (e.g. Managed Agents vaults per user)", "Attribution is needed to investigate misuse."],
      ["A leaked key must be hard to use from outside the company network", "IP allowlisting (beta) on the organization", "Covered requests are accepted only from listed ranges."]
    ],
    terms: [
      ["Confused deputy", "A privileged component tricked into misusing its authority on behalf of a less-privileged party."],
      ["Delegated authorization", "Acting with a token issued for the specific user (e.g. OAuth), limited to that user's permissions."],
      ["Workload identity federation", "Exchanging a workload's identity token for short-lived API credentials instead of storing static keys."],
      ["Token passthrough", "Forwarding a token issued for one service to another. The MCP spec forbids it: a server must accept only tokens issued for itself."],
      ["Workload authorization grant (WAG)", "A Managed Agents credential type (wag, beta) that lets an agent call an OAuth-protected MCP server under its own identity, with no token or secret for you to store or rotate."],
      ["OAuth 2.1", "The authorization framework MCP's remote (HTTP) transport builds on: a client gets short-lived, scoped access tokens, bound to the intended server (audience), from an authorization server."],
      ["IAM (identity and access management)", "The roles and policies that decide which identity may call which resource, for example AWS IAM, which controls access to Claude Managed Agents on Amazon Bedrock."]
    ],
    check: {
      q: "A Claude agent in CI publishes release notes using a GitHub personal access token with org-admin scope, stored as a plain environment variable the agent's bash tool can read. Which mitigation set fixes both risks?",
      options: ["Rotate the PAT monthly", "Use a short-lived, repo-scoped token with contents-write only, provided to a narrow publish tool outside the agent's shell", "Tell the agent never to print environment variables", "Add a second agent that reviews bash commands"],
      answer: 1,
      why: "Short-lived and narrowly scoped fixes escalation. Keeping it out of the agent-readable environment, behind a narrow tool, fixes exposure. A and C are partial or prompt-only, and D is probabilistic."
    },
    more: [
      {
        q: "A mobile app calls the Claude API directly with an API key compiled into the app. A researcher extracts the key and posts it. What's the right order of response?",
        options: [
          "Obfuscate the key in the next app release",
          "Revoke and rotate the key now, then move Claude calls behind your backend so no key ships to clients",
          "Add a rate limit to the key and keep it in the app",
          "Ask the researcher to delete the post"
        ],
        answer: 1,
        why: "A leaked key is compromised until it's revoked, so rotate first. The root cause is a secret on the client, so move the call behind a backend that holds the key and authenticates users. Obfuscation and rate limits leave the key extractable."
      },
      {
        q: "A Managed Agents deployment must call a partner's OAuth-protected MCP server. Security review forbids storing any long-lived token or secret for it, and the partner should see the agent itself, not a named employee. Which credential setup fits?",
        options: ["A static_bearer credential, rotated monthly","An mcp_oauth credential created from the on-call engineer's token","A wag (workload authorization grant) credential, with the vault's issuer URL registered at the MCP server's authorization server","The token pasted into the system prompt so that rotation is only a prompt edit"],
        answer: 2,
        why: "wag stores no token and lets the agent act as itself. The static token and the engineer's token are stored secrets, and the engineer's token also makes the agent act as a person. A token in the prompt is both a stored secret and exposed to injection."
      }
    ],
    exercise: {
      title: "Auth posture review",
      minutes: 20,
      steps: [
        ["Trace every credential in one integration: where it is stored, who can read it, its scope and lifetime.", "Exposure questions start here.", "A credential table."],
        ["For each agent action, compare the agent's permission with the end user's.", "This reveals escalation paths.", "Any action where the agent can do more than the user, flagged."],
        ["Write one mitigation per risk.", "The objective asks for a mitigation for each risk.", "Every risk has a mitigation at the tool or identity layer."]
      ]
    },
    sources: [
      ["Authentication (Claude API)", "https://platform.claude.com/docs/en/manage-claude/authentication"],
      ["Workload Identity Federation", "https://platform.claude.com/docs/en/manage-claude/workload-identity-federation"],
      ["IP allowlisting", "https://platform.claude.com/docs/en/manage-claude/ip-allowlist"],
      ["Managed Agents vaults", "https://platform.claude.com/docs/en/managed-agents/vaults"],
      ["MCP specification 2026-07-28: Authorization", "https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization"],
      ["MCP security best practices", "https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices"],
      ["MCP: Security best practices (token passthrough)", "https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices"],
      ["Official prep course: Enterprise Integration & Production", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/enterprise-integration-production"],
      ["Managed Agents: workload authorization grants","https://platform.claude.com/docs/en/managed-agents/workload-authorization-grants"],
      ["Claude Platform release notes","https://platform.claude.com/docs/en/release-notes/overview"]
    ]
  },
  {
    id: "3.3",
    domain: 3,
    title: "Relieving the Binding Performance Constraint",
    objective: "Evaluating candidate configuration changes (retrieval depth, model tier, caching, call pattern) for a system whose dominant constraint is accuracy or latency, and selecting the change that relieves the binding constraint at least cost to the other.",
    intro: `Systems usually have one <b>binding</b> performance constraint: accuracy is too low, or latency is too high. Choose the configuration change that relieves it while hurting the other constraint the least.`,
    know: [
      { h: "Lever effects", html: `<table><thead><tr><th>Lever</th><th>Latency</th><th>Accuracy</th><th>Notes</th></tr></thead><tbody>
        <tr><td>Prompt caching</td><td>↓ (faster prefill)</td><td>= (unchanged)</td><td>Often a free win</td></tr>
        <tr><td>Lower retrieval depth (top-k)</td><td>↓</td><td>↓ or = </td><td>Pair with reranking to keep the best chunks</td></tr>
        <tr><td>Add reranking</td><td>↑ slightly</td><td>↑</td><td>Raises precision at a given k</td></tr>
        <tr><td>Smaller tier or lower effort</td><td>↓</td><td>↓ maybe</td><td>Only if evals show the floor still holds</td></tr>
        <tr><td>Larger tier or higher effort</td><td>↑</td><td>↑</td><td>Accuracy-bound systems with latency headroom</td></tr>
        <tr><td>Call pattern: parallelize independent calls</td><td>↓</td><td>=</td><td>Removes serial wait</td></tr>
        <tr><td>Call pattern: stream or async</td><td>Perceived ↓</td><td>=</td><td>Helps the UX when the full answer isn't needed at once</td></tr></tbody></table>` },
      { h: "Procedure", html: `<ol><li>Identify the binding constraint from the stem's numbers.</li><li>List levers that relieve it.</li><li>Choose the one with the smallest cost to the other constraint, preferring levers that cost nothing (caching, parallelizing).</li></ol>` },
      { h: "Latency is a sum of stages", html: `<ul>
<li>End-to-end latency is the sum of every serial step: retrieval, each model call, each tool call and network time. Steps that don't depend on each other can run in parallel; steps that do add up.</li>
<li>Anthropic's latency guide says to get a prompt that works first, then reduce latency, in this order: choose the right model, reduce prompt and output length, then stream responses.</li>
<li><b>Streaming</b> improves <i>perceived</i> responsiveness (users see output sooner, measured as time to first token). It doesn't shorten the total time to the full response.</li>
<li>To protect accuracy cheaply, spend extra effort selectively: for example, verify only high-value or low-confidence answers instead of adding a verification pass to every request.</li>
<li>After any cost or latency change, such as a smaller model tier, re-run your evals to confirm accuracy still meets the floor.</li>
</ul>` },
      { h: "Async tools (Messages API, December 2026)", html: "<p>Normally a slow custom tool blocks the whole conversation: Claude gets no results, not even from quicker tools called at the same time, until it returns. With <b>async tools</b> your application answers the call at once with a <code>tool_result</code> whose <code>status</code> is <code>\"running\"</code>. Claude keeps working (calls other tools, tells the user what is happening, answers the next message) and you send the final result in a later message. When Claude has nothing else to do it calls the <code>wait</code> tool, which your application declares and answers.</p><ul><li>The API keeps no connection open while waiting, measures no timeout and does not track which calls are running. Your application runs the work and keeps that state.</li><li>Use it for tools that take <b>minutes</b> (a test run, a build, a job elsewhere). For a tool that returns in seconds, an ordinary result is simpler, since a later result usually costs another request.</li><li>Streaming only improves perceived latency. Async tools stop one slow tool from blocking other work.</li><li>Tool output is text from outside your control: read the docs' guidance on handling async tool output safely, above all for risky steps such as a deploy or a payment.</li><li>Claude Managed Agents has its own beta version, turned on with <code>async_tools: {\"type\": \"enabled\"}</code> when you create a session.</li></ul>" }
    ],
    example: { title: "Worked example", html: `<p>RAG Q&A: accuracy 91% against a 90% floor (met); p95 6.2 s against a 4 s SLA (binding). The calls run serially: a query-rewrite call, then retrieval, then the answer. Fix: parallelize what's independent, cache the static system prompt and drop query rewriting if evals hold. Don't switch to a smaller tier first, because accuracy has only 1 point of headroom.</p>` },
    inExam: `A distractor will improve the <b>non-binding</b> metric. Another will relieve the binding one by breaking the other's floor.`,
    traps: [
      { t: "Improving the wrong metric", d: "Raising accuracy when latency is the problem.", fix: "Identify the binding constraint from the stem's numbers and relieve that one." },
      { t: "Breaking the other floor", d: "Downgrading the tier for latency when accuracy is already at its floor.", fix: "Relieve the binding constraint with a lever that keeps the other metric above its floor." },
      { t: "Ignoring free levers", d: "Caching and parallelizing usually come before trade-offs.", fix: "Use the free levers (caching, parallelizing) before any trade-off." },
      { t: "Streaming to meet a total-time SLA", d: "Streaming helps time to first token, not total completion time. If the SLA is on the full response, streaming alone doesn't meet it.", fix: "For a total-time SLA, reduce the actual completion time: fewer or faster serial stages, shorter outputs." }
    ],
    rules: [
      ["Latency is the binding constraint and accuracy sits at (or just above) its floor", "Free levers first: prompt caching, parallelizing independent calls, trimming context or output, removing a serial stage. Then re-run evals", "These cut latency without costing accuracy. A smaller tier or lower effort could break the accuracy floor."],
      ["Accuracy is binding and there is latency headroom", "Reranking, deeper retrieval, higher effort or a larger tier", "You can spend latency to buy accuracy."],
      ["Accuracy is low because the right chunk is ranked too low (e.g. at 8–15 when top-5 is used)", "Retrieve more (e.g. top-30) and rerank to a small top-k", "Deeper retrieval finds the chunk; reranking keeps the context small."],
      ["Both latency and accuracy are tight", "Free levers first, then targeted routing (verify only high-value or low-confidence answers)", "Spend extra effort selectively instead of on every request."],
      ["Users say the app 'feels slow' but total time is within the SLA", "Stream the response to cut time to first token", "Streaming improves perceived responsiveness."],
      ["The SLA is on the full response time and an option offers streaming", "Reject streaming as the fix; cut total time (fewer or faster serial stages)", "Streaming doesn't shorten the total time to the full response."],
      ["Several serial calls (e.g. query rewrite → retrieval → answer) exceed the p95 SLA", "Remove, merge or speed up a whole stage, and run independent stages in parallel", "End-to-end latency is the sum of serial steps."],
      ["Anthropic's recommended order for reducing latency", "Get a working prompt first, then: choose the right model → reduce prompt and output length → stream", "That is the order in Anthropic's latency guide."],
      ["A cost or latency change (e.g. smaller tier) was just made", "Re-run evals to confirm accuracy still meets the floor", "A change that relieves one constraint can silently break the other."],
      ["An option improves the metric that isn't binding", "Reject it", "Raising accuracy when latency is the problem fixes nothing the stem asked for."]
    ],
    terms: [
      ["Binding performance constraint", "The metric currently failing its target, which drives the change you make."],
      ["Reranking", "A second-stage scorer that reorders retrieved chunks to put the most relevant first."],
      ["Retrieval depth (top-k)", "How many chunks retrieval returns into the context."],
      ["Async tool", "A custom tool whose first result is a tool_result with status \"running\", so Claude keeps working and the final result arrives in a later message."],
      ["wait tool", "A tool your application declares and answers, which Claude calls when it has nothing else to do until an async tool result arrives."]
    ],
    check: {
      q: "A contract Q&A system meets its 3 s p95 latency easily (1.4 s) but scores 82% accuracy against an 88% target. Retrieval returns top-5 chunks and the right clause is often ranked 8–15. Best change?",
      options: ["Switch to a smaller tier", "Retrieve top-30 and rerank to the best 8", "Enable streaming", "Cache the system prompt"],
      answer: 1,
      why: "Accuracy is binding and there's latency headroom. The failure is the right clause being ranked too low, so deeper retrieval plus reranking fixes it at a modest latency cost. A worsens accuracy, and C and D don't address it."
    },
    more: [
      {
        q: "A pipeline runs three serial calls: query rewrite (0.9 s), retrieval (0.4 s) and answer generation (3.2 s). p95 is 4.8 s against a 3.5 s SLA; accuracy is 3 points above its floor. Which change most directly relieves the binding constraint at least cost to accuracy?",
        options: [
          "Add a verification call after generation",
          "Fold the query rewrite into the generation prompt, or move it to a faster model, then re-run evals",
          "Enable streaming and leave the pipeline unchanged",
          "Double the number of retrieved chunks"
        ],
        answer: 1,
        why: "Latency is binding, and the serial stages add up. Removing or speeding up a whole stage cuts total time, and re-running evals checks the accuracy margin. A verification call or more chunks add latency; streaming helps perceived latency only."
      },
      {
        q: "A coding agent starts a 6-minute test suite through a custom tool. While it runs, the user asks a quick unrelated question, but the agent is stuck until the tests finish. Which change targets the cause?",
        options: ["Move to a smaller model tier","Turn on streaming","Make the tool async: return a tool_result with status \"running\" immediately, and send the final result when the tests finish","Raise the HTTP timeout on the tool call"],
        answer: 2,
        why: "The conversation is blocked by one slow tool. Async tools let Claude keep working and answer the user while it runs. A smaller tier doesn't shorten the test run, streaming only changes how the answer appears, and a longer timeout keeps the blocking."
      }
    ],
    exercise: {
      title: "Lever sweep",
      minutes: 25,
      steps: [
        ["Measure p95 latency and eval accuracy for one system.", "Find the binding constraint.", "Two numbers against their targets."],
        ["Try one free lever (caching or parallelizing) and one trade-off lever.", "Compare costs to the other metric.", "A table of lever → Δlatency, Δaccuracy."],
        ["Choose the lever that relieves the binding constraint with the smallest Δ on the other.", "This is the exam's selection rule.", "A chosen change, with a reason."]
      ]
    },
    sources: [
      ["Reduce latency", "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency"],
      ["Prompt caching", "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"],
      ["Contextual retrieval (Anthropic)", "https://www.anthropic.com/research/contextual-retrieval"],
      ["Fast mode", "https://platform.claude.com/docs/en/build-with-claude/fast-mode"],
      ["Effort", "https://platform.claude.com/docs/en/build-with-claude/effort"],
      ["Async tools (Messages API)","https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools"],
      ["Claude Platform release notes","https://platform.claude.com/docs/en/release-notes/overview"]
    ]
  },
  {
    id: "3.4",
    domain: 3,
    title: "Instrumentation and Monitoring Gaps",
    objective: "Analyzing the instrumentation gap in a scaled agentic architecture where a described failure went undetected, and selecting the monitoring strategy that would have surfaced it.",
    intro: `Agentic systems often fail <b>silently</b>: HTTP 200, no exceptions, wrong or empty results. These items describe a failure nobody noticed for days. Choose the signal and alert that would have caught it on day one.`,
    know: [
      { h: "Monitoring layers", html: `<table><thead><tr><th>Layer</th><th>Signals</th><th>Catches</th></tr></thead><tbody>
        <tr><td>Infrastructure</td><td>Uptime, latency, HTTP errors, rate-limit hits</td><td>Outages and throttling</td></tr>
        <tr><td>Model calls</td><td>stop_reason distribution (refusal, max_tokens), token usage, cache hit rate</td><td>Truncation, refusals, cost anomalies</td></tr>
        <tr><td>Tools and subagents</td><td>Per-tool error rate, empty-result rate, latency, call counts, loop depth</td><td>Silent tool failures, runaway loops</td></tr>
        <tr><td>Semantic quality</td><td>Sampled LLM-graded checks on production, groundedness, citation counts, user feedback</td><td>Quality drift, hallucination, missing content</td></tr></tbody></table>` },
      { h: "Tracing", html: `<p>Correlate every model call, tool call and subagent under one trace ID per task. OpenTelemetry-style spans let you trace a bad output back through the steps that produced it. Since October 2026 the Claude API and SDKs can export OpenTelemetry traces (out of beta since December 16, 2026) of Messages API requests, tool uses and Managed Agents sessions, using the GenAI semantic conventions. MCP 2026-07-28 also defines how trace context (<code>traceparent</code>) travels in request metadata.</p>` },
      { h: "Model-call signals to watch", html: `<ul><li><b><code>stop_reason</code></b>: <code>end_turn</code>, <code>tool_use</code>, <code>max_tokens</code> (truncation) and <code>refusal</code>. A refusal comes back as a normal HTTP 200 whose <code>stop_details.category</code> names the policy area, for example <code>cyber</code>, <code>bio</code> or <code>reasoning_extraction</code>, so a refusal spike is invisible to status-code monitoring.</li><li><b>Cache health</b>: the share of <code>cache_read_input_tokens</code>, plus cache diagnostics to find the field that changed.</li><li><b>Errors by type</b>: 429 (rate limit, or a spend cap with no <code>retry-after</code>), 529 overloaded, 5xx, and a 404 from a retired model.</li></ul>` },
      { h: "Alerting on change", html: `<p>Alert on shifts from baseline (empty results jump from 2% to 40%, average citations fall, refusals spike), not only on absolute errors.</p>` },
      { h: "What a production trace needs", html: `<ul>
<li><b>Why anecdotes fail:</b> Anthropic's multi-agent research post notes that agents are non-deterministic between runs, even with identical prompts. Users reported agents "not finding obvious information", and the team couldn't see why until they added full production tracing.</li>
<li><b>One trace per request</b> should let you replay the decision: prompt or template version, model ID, the context the model received (or a reference to it), each tool call with inputs and results, token counts, cost, latency per step and the final outcome.</li>
<li><b>Two tiers:</b> aggregate metrics on all traffic (rates, tokens, latency percentiles, errors), plus full payloads on a sample, with PII redacted and access controlled.</li>
<li><b>Percentiles, not means:</b> alert on p95/p99 latency, because a mean hides the slow tail users actually feel.</li>
<li><b>Online evals:</b> grade a sample of live traffic continuously (an LLM judge or code checks), so quality drift shows up even when no error is thrown.</li>
</ul>` },
      { h: "Observability layers (official prep course)", html: `<ul>
<li>Log four things per call: the <b>request</b> (model version, input tokens, prompt ID), the <b>response</b> (output tokens, latency, stop reason), the <b>context</b> (user role, session ID, whether a cache was applied) and the <b>outcome</b> (whether the result was accepted or rejected downstream).</li>
<li>Layer it: per-request tracing, aggregate metrics, anomaly alerts (for example, spend above 150% of the 7-day average, or p95 latency over the SLA), and change attribution.</li>
<li><b>Change attribution</b> separates three causes, because each needs a different fix: <b>model drift</b> (behavior on stable inputs has changed), <b>data drift</b> (the input distribution has changed) and <b>model-update effects</b> (a new version behaves differently on existing inputs).</li>
<li>Audit-log coverage differs by surface; check what each one records instead of assuming.</li>
</ul>` },
      { h: "Tracing coverage, December 2026", html: "<p>OpenTelemetry export left beta on December 16, 2026: the telemetry destinations API no longer needs the <code>telemetry-destinations-2026-08-11</code> beta header. Recent additions mean one trace can now follow more of a request:</p><ul><li>Requests and notifications the API sends to <b>your MCP servers</b> (<code>initialize</code>, <code>tools/list</code>, <code>tools/call</code>) get an MCP client span, on the Messages API and in Managed Agents sessions. The <code>traceparent</code> your server receives references that span.</li><li>The <b>advisor tool's</b> calls to its model have an <code>anthropic.model_request</code> span with the advisor's model and token usage. <b>Compactions</b> in Managed Agents sessions carry their model and token usage on their model-request spans.</li><li>Requests inside a <b>Message Batch</b> emit <code>anthropic.messages.create</code> spans. With Full content, these include prompts and replies, so a large batch can send many spans. Send the create request with a <code>traceparent</code> whose sampled flag is off to switch them off.</li><li>The OpenAI-compatible endpoint (<code>/v1/chat/completions</code>) and Claude Models on Google Cloud (Anthropic managed) are covered too.</li><li>Console API keys can only view and test destinations. Adding, changing or deleting one needs the Console, an admin signed in to the <code>ant</code> CLI, or a service account's org:admin token.</li></ul>" }
    ],
    example: { title: "Worked example", html: `<p>A summarizer's outputs got truncated for a week after a prompt change made responses longer: <code>stop_reason: "max_tokens"</code> rose from 0.5% to 30%. Dashboards tracked only latency and errors. The missing signal was stop_reason distribution with an alert on change.</p>` },
    inExam: `If the failure returned 200 OK, status-code monitoring is never the answer. Find the semantic or per-tool signal that would have moved.`,
    traps: [
      { t: "More logging, no alerts", d: "Longer retention helps forensics but doesn't detect anything.", fix: "Add alerts on the right signals; retention alone detects nothing." },
      { t: "5xx alerts for 200-OK failures", d: "They miss empty or wrong successful responses.", fix: "Monitor semantic and per-tool signals (empty-result rate, stop_reason, sampled quality)." },
      { t: "Redundancy instead of detection", d: "A second provider doesn't tell you the first one degraded.", fix: "Detect degradation with signals and alerts first; redundancy is a separate availability decision." },
      { t: "Alerting on mean latency", d: "A mean can stay flat while p99 doubles. Alert on tail percentiles.", fix: "Alert on tail percentiles (p95/p99)." },
      { t: "Logging full payloads for all traffic", d: "Costly and a privacy risk. Keep aggregates on everything and redacted payloads on a sample.", fix: "Aggregates on everything, redacted full payloads on a sample." }
    ],
    rules: [
      ["The failure returned HTTP 200 with empty or wrong content for days", "Per-tool semantic metrics (e.g. empty-result rate) plus sampled quality checks, with alerts on change", "Status-code monitoring can't see a successful response that is wrong."],
      ["Outputs were truncated after a prompt change (e.g. stop_reason: \"max_tokens\" rose from 0.5% to 30%)", "Monitor the stop_reason distribution and alert on shifts", "Truncation returns 200 OK; only the stop_reason shows it."],
      ["Refusals spiked and nobody noticed", "Track stop_reason: \"refusal\" and stop_details.category", "A refusal is a normal HTTP 200, invisible to error monitoring."],
      ["Nobody can tell which step produced a bad output", "One trace ID per task across model, tool and subagent spans (OpenTelemetry-style; the Claude API and SDKs can export OTel traces, beta)", "Tracing lets you follow a bad output back through the steps that produced it."],
      ["A RAG index silently stopped refreshing (e.g. an expired pipeline credential) and answers cited stale data", "An index freshness metric (age of newest document) plus alerts on ingestion job success or failure", "The failure is data staleness; freshness signals detect it directly."],
      ["Answer quality dropped after a change, but errors, mean latency and tokens didn't move", "Online evals grading a sample of live traffic, plus traces showing what each answer retrieved", "Quality regressions throw no error; sampled grading catches drift."],
      ["Alerts are on mean latency", "Alert on p95/p99", "A mean can stay flat while the tail users actually feel doubles."],
      ["The team wants full payloads logged for all traffic", "Aggregate metrics on all traffic plus redacted, access-controlled full payloads on a sample", "Full logging of everything is costly and a privacy risk."],
      ["Alerts fire only on absolute errors", "Alert on change from baseline (empty results 2% → 40%, citations falling, refusals spiking)", "Silent failures show up as shifts, not errors."],
      ["Cost or cache efficiency is degrading", "Track the share of cache_read_input_tokens and use cache diagnostics; alert on spend anomalies (e.g. above 150% of the 7-day average)", "Cache misses and runaway spend return 200 OK."],
      ["Behavior changed and you must know why", "Change attribution: model drift vs data drift vs model-update effects", "Each cause needs a different fix."],
      ["What to log per call", "Request (model version, input tokens, prompt ID), response (output tokens, latency, stop reason), context (user role, session ID, cache applied) and outcome (accepted or rejected downstream)", "The prep course's four things per call; one trace should let you replay the decision."],
      ["An option adds a second provider to 'catch' degradation", "Reject it as a detection fix; add the missing signal", "Redundancy doesn't tell you the first provider degraded."]
    ],
    terms: [
      ["Silent failure", "A failure that produces no error signal (e.g. HTTP 200 with empty data)."],
      ["Semantic monitoring", "Monitoring the meaning or quality of outputs (groundedness, completeness), not only infrastructure health."],
      ["stop_reason", "Why a model response ended (end_turn, tool_use, max_tokens, refusal, etc.). A key health signal."],
      ["OpenTelemetry (OTel)", "An open standard for emitting traces, metrics and logs. The Claude API and SDKs export OTel traces of requests, tool uses and Managed Agents sessions."],
      ["Span", "One timed step inside a trace, such as a model request or a tool call. Spans nest to show how a request was handled."]
    ],
    check: {
      q: "A RAG assistant's vector index stopped refreshing after a pipeline credential expired; answers cited month-old data for three weeks. Uptime, latency and errors were normal. Which monitoring would have surfaced it?",
      options: ["Alert on HTTP 5xx", "An index freshness metric (age of newest document) plus alerts on ingestion job success or failure", "Longer log retention", "Doubling replica count"],
      answer: 1,
      why: "The failure was data staleness from a silent pipeline failure. Freshness and ingestion-success signals detect it directly."
    },
    more: [
      {
        q: "A research agent's answers quietly got worse after a retrieval index change. Error rates, mean latency and token use didn't move, so no alert fired. What monitoring would most likely have caught it?",
        options: [
          "A lower threshold on the mean-latency alert",
          "Continuous online evals that grade a sample of production answers, plus traces showing which documents each answer retrieved",
          "Logging the full payload of every request",
          "Weekly manual review of five random answers"
        ],
        answer: 1,
        why: "A quality regression throws no error and may not change latency or tokens. Sampled online evals detect the drop, and traces showing what was retrieved point to the index. Full payload logging alone has no signal, and five answers a week is too few."
      }
    ],
    exercise: {
      title: "Silent-failure hunt",
      minutes: 20,
      steps: [
        ["List three ways your agent could return 200 OK with a wrong result.", "These are the exam's failure stories.", "Three silent-failure modes."],
        ["Name the metric that would move for each.", "Choose the monitoring per failure mode.", "One metric per failure."],
        ["Define an alert on change from baseline for each.", "Detection needs thresholds.", "Three alert rules."]
      ]
    },
    sources: [
      ["OpenTelemetry tracing", "https://platform.claude.com/docs/en/manage-claude/opentelemetry"],
      ["Managed Agents session observability", "https://platform.claude.com/docs/en/managed-agents/session-observability"],
      ["Handling stop reasons", "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"],
      ["Errors", "https://platform.claude.com/docs/en/api/errors"],
      ["Cache diagnostics", "https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics"],
      ["Monitoring Claude Code usage", "https://code.claude.com/docs/en/monitoring-usage"],
      ["Anthropic Engineering: How we built our multi-agent research system", "https://www.anthropic.com/research/multi-agent-research-system"],
      ["Official prep course: Enterprise Integration & Production", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/enterprise-integration-production"],
      ["Claude Platform release notes","https://platform.claude.com/docs/en/release-notes/overview"]
    ]
  },
  {
    id: "3.5",
    domain: 3,
    title: "Retrieval Architecture Selection",
    objective: "Selecting among retrieval architectures (pre-built RAG pipeline, agentic search with tools, full-corpus context) based on corpus characteristics, query pattern, and latency and cost limits, and, when indexing is chosen, specifying the contextual-retrieval and fallback configuration that maximizes retrieval quality within those limits.",
    intro: `Three architectures, chosen by <b>corpus size and freshness</b>, <b>query pattern</b>, and <b>latency and cost limits</b>. When you index, the exam expects you to know how to raise retrieval quality: chunking, contextual retrieval, hybrid search, reranking, and a fallback.`,
    know: [
      { h: "Choosing the architecture", html: `<table><thead><tr><th>Architecture</th><th>Best when</th><th>Watch out for</th></tr></thead><tbody>
        <tr><td>Full-corpus context (cached)</td><td>The corpus fits comfortably in the window; questions span documents; low operational overhead wanted</td><td>Per-call tokens (mitigated by caching); doesn't scale to large corpora</td></tr>
        <tr><td>Pre-built RAG pipeline</td><td>Large corpus, high query volume, tight latency, mostly single-hop questions</td><td>Chunking misses, stale index, ACLs at retrieval time</td></tr>
        <tr><td>Agentic search (tools: grep, search APIs, SQL)</td><td>Fresh or structured data (code, databases), multi-hop exploration, unpredictable queries</td><td>Multiple round trips, so higher latency and variable cost</td></tr></tbody></table>` },
      { h: "Building a good index", html: `<ul><li><b>Chunking:</b> follow the document's structure (sections, tables), with overlap where context spans boundaries; keep metadata (source, date, tenant, ACL).</li><li><b>Contextual retrieval:</b> prepend a short chunk-specific context ('This chunk is from the 2025 Premium plan, section Fees…') before embedding and BM25 indexing. Anthropic's Contextual Retrieval post reports the top-20 retrieval failure rate cut by 49%, or 67% with reranking.</li><li><b>Hybrid search</b> (embeddings + BM25) for exact terms such as IDs and codes.</li><li><b>Reranking</b> to promote the best chunks into a small top-k.</li><li><b>Filters</b> for tenant, permission and date, applied in retrieval.</li></ul>` },
      { h: "Fallback configuration", html: `<p>When retrieval confidence is low (low scores, no results): broaden the query or fall back to keyword search; ask a clarifying question; or answer 'not found in the sources' instead of guessing.</p>` },
      { h: "The indexing pipeline, stage by stage", html: `<ol>
<li><b>Ingest</b> documents and normalize them.</li>
<li><b>Chunk.</b> Smaller chunks match queries precisely but lose surrounding context; larger chunks keep context but dilute the match and cost more tokens. Contextual retrieval adds a short generated context to each chunk (Anthropic's post says usually 50–100 tokens).</li>
<li><b>Embed</b> with an embeddings provider. Anthropic doesn't offer its own embedding model; its docs use Voyage AI as one example. Pin the embedding model version, because query and document vectors from different versions don't match.</li>
<li><b>Index</b> (vector and, often, BM25). When re-indexing, build the new index alongside the old one and switch atomically, so queries never hit a half-built index.</li>
<li><b>Retrieve and rerank</b> the top candidates.</li>
<li><b>Generate</b> the answer from the retrieved chunks.</li>
</ol>
<p>Measure <b>retrieval recall</b> (did the right chunk appear in the top k?) separately from answer quality, so you know which stage to fix. If the whole knowledge base is under 200,000 tokens, Anthropic's post suggests simply putting it all in the prompt (with prompt caching) instead of building RAG.</p>` }
    ],
    example: { title: "Worked example", html: `<p>A 4M-document claims archive, 2k queries/hour, 2 s latency budget, frequent policy numbers in queries → RAG with hybrid search (BM25 catches policy numbers), contextual chunk headers, reranking to top-8, tenant filters, and a 'not found' fallback.</p>` },
    inExam: `Corpus fits and changes slowly → full context with caching. Huge corpus with tight latency → RAG. Live or structured data, or multi-hop → agentic search. For RAG quality questions, think contextual retrieval + hybrid + rerank + fallback.`,
    traps: [
      { t: "RAG for a tiny corpus", d: "It adds infrastructure and retrieval misses when everything would fit in context.", fix: "If the corpus fits, load it in full as a cached prefix." },
      { t: "Full context for a huge or fast-changing corpus", d: "Cost and staleness.", fix: "For a huge or fast-changing corpus, use RAG or agentic search." },
      { t: "Access control in the prompt", d: "ACLs must filter retrieval, not instruct the model.", fix: "Apply tenant, permission and date filters in retrieval." },
      { t: "Fine-tuning instead of retrieval", d: "Knowledge goes stale, can't be cited, and is costly to update.", fix: "Use retrieval for changing knowledge: it stays fresh and citable." },
      { t: "Changing the embedding model without re-indexing", d: "Vectors from different models aren't comparable. A new embedding model means re-embedding the corpus.", fix: "Re-embed the whole corpus when the embedding model changes, and pin the version." },
      { t: "Judging RAG only by final answers", d: "A bad answer can come from retrieval or from generation. Measure recall at k on its own.", fix: "Measure retrieval recall at k separately from answer quality." }
    ],
    rules: [
      ["Small, stable corpus (under about 200k tokens) and questions span documents", "Put the full corpus in the prompt as a cached prefix", "Anthropic's Contextual Retrieval post suggests skipping RAG below ~200k tokens; caching keeps it cheap."],
      ["Large corpus, high query volume, tight latency, mostly single-hop questions", "Pre-built RAG with contextual retrieval, hybrid search and reranking", "Only RAG scales to millions of documents within a tight budget."],
      ["Live, structured or code data, or multi-hop questions (e.g. a monorepo that changes hourly; follow call chains)", "Agentic search with tools (grep, file read, symbol lookup, SQL, search APIs)", "A nightly index goes stale, and multi-hop questions need exploration. Accept higher latency."],
      ["Queries contain exact identifiers (policy numbers, error codes, SKUs)", "Hybrid search: embeddings plus BM25", "Embeddings miss exact strings; BM25 catches them."],
      ["Chunks lose their meaning out of context (e.g. 'the fee is 2%' with no plan named)", "Contextual retrieval: prepend a short chunk-specific context (usually 50–100 tokens) before embedding and BM25 indexing", "Anthropic reports top-20 retrieval failures cut by 49%, or 67% with reranking."],
      ["Good chunks are retrieved but ranked too low", "Rerank to promote the best chunks into a small top-k", "Raises precision at a given k."],
      ["Retrieval confidence is low (low scores, no results)", "Fallback: broaden or keyword search, ask a clarifying question, or answer 'not found in the sources'", "Guessing from weak context causes hallucinations."],
      ["Users must only see documents they're allowed to see", "Filter by tenant, permission and date in the retrieval step (metadata on each chunk)", "ACLs must filter retrieval, not instruct the model."],
      ["The embedding model is changed", "Re-embed the whole corpus with the new model (and pin the version)", "Vectors from different models or versions aren't comparable."],
      ["A nightly re-index causes 'no relevant documents' for a while", "Build the new index alongside the old one and switch atomically", "Queries never hit a half-built index."],
      ["You can't tell whether bad answers come from retrieval or generation", "Measure retrieval recall at k separately from answer quality", "Each stage needs its own metric so you know which to fix."],
      ["Someone proposes fine-tuning to teach the model the company's documents", "Use retrieval instead", "Fine-tuned knowledge goes stale, can't be cited and is costly to update."],
      ["Choosing chunk size", "Follow document structure (sections, tables) with overlap where context spans boundaries", "Small chunks match precisely but lose context; large chunks keep context but dilute the match and cost more tokens."]
    ],
    terms: [
      ["RAG", "Retrieval-augmented generation: retrieving relevant chunks and putting them in context for the model."],
      ["Contextual retrieval", "Prepending a chunk-specific explanatory context before embedding and BM25 indexing to reduce retrieval failures."],
      ["Hybrid search", "Combining semantic (embedding) and lexical (BM25) retrieval."],
      ["Agentic search", "The model uses search tools iteratively (grep, APIs) to find information itself."],
      ["Retrieval recall@k", "The share of queries where a relevant chunk appears in the top k results."],
      ["BM25", "A keyword-ranking function that scores documents by how often and how rarely the query terms appear. It is the lexical half of hybrid search."]
    ],
    check: {
      q: "A developer assistant answers questions about a 2M-line monorepo that changes hourly; questions often need following call chains across files. Latency tolerance is 30 s. Which retrieval architecture?",
      options: ["Full monorepo in context", "Nightly-built vector RAG over code chunks", "Agentic search with grep, file-read and symbol-lookup tools", "Fine-tune on the codebase weekly"],
      answer: 2,
      why: "The corpus is too big to fit, changes hourly (a nightly index goes stale), and questions are multi-hop. Agentic search over live files fits, and 30 s allows the round trips."
    },
    more: [
      {
        q: "After a nightly re-index, a RAG assistant briefly returns 'no relevant documents' for about 20 minutes each night. What's the fix?",
        options: [
          "Lower the similarity threshold",
          "Build the new index alongside the live one and switch over atomically when it's complete",
          "Increase top-k from 5 to 20",
          "Re-index weekly instead of nightly"
        ],
        answer: 1,
        why: "Queries are hitting an index that's being rebuilt. A blue/green build with an atomic swap removes the gap. The other options don't fix the cause, and indexing less often makes the content stale."
      }
    ],
    exercise: {
      title: "Retrieval design card",
      minutes: 25,
      steps: [
        ["Profile a corpus: size, update rate, structure, query types.", "These four facts drive the choice.", "A corpus profile."],
        ["Choose an architecture and justify it against latency and cost.", "This mirrors the exam's selection.", "A choice, with one rejected alternative and why."],
        ["If you chose RAG: specify chunking, contextual headers, hybrid search, rerank k, filters and fallback.", "The objective asks for this configuration.", "A full retrieval config."]
      ]
    },
    sources: [
      ["Contextual retrieval (Anthropic)", "https://www.anthropic.com/research/contextual-retrieval"],
      ["Citations", "https://platform.claude.com/docs/en/build-with-claude/citations"],
      ["Search results", "https://platform.claude.com/docs/en/build-with-claude/search-results"],
      ["Embeddings", "https://platform.claude.com/docs/en/build-with-claude/embeddings"],
      ["Claude Academy: Building with the Claude API (RAG module)", "https://academy.claude.com/courses/building-with-the-claude-api"]
    ]
  },
  {
    id: "3.6",
    domain: 3,
    title: "Connection Mechanism Selection",
    objective: "Evaluating MCP, direct API/CLI, and agent-to-agent handoff against scenario constraints on latency, security, and statefulness, and selecting the connection mechanism the constraints favor.",
    intro: `There are three ways to connect Claude to a capability. Choose based on <b>latency</b>, <b>security and governance</b>, and <b>statefulness</b>, and on how many consumers will reuse the integration.`,
    know: [
      { h: "The three mechanisms", html: `<table><thead><tr><th>Mechanism</th><th>What it is</th><th>Favored by</th></tr></thead><tbody>
        <tr><td><b>MCP server</b></td><td>The open Model Context Protocol: servers expose tools, resources and prompts to any MCP client (Claude Code, Claude apps, the Agent SDK, Managed Agents, the API's MCP connector). Transports: stdio (local) and Streamable HTTP (remote, with OAuth-based authorization).</td><td>Reuse across many clients or teams, discoverability, central governance (auth, audit, versioning)</td></tr>
        <tr><td><b>Direct API / CLI tool</b></td><td>A custom tool in your agent that calls an API or runs a CLI directly</td><td>A single consumer, the lowest latency, a co-located capability, minimal moving parts</td></tr>
        <tr><td><b>Agent-to-agent handoff</b></td><td>Delegating a goal to another autonomous agent that owns its own reasoning, state and tools</td><td>Another team's agent owns a domain's state and decisions, so you delegate an outcome rather than call a function</td></tr></tbody></table>` },
      { h: "Constraint cues", html: `<ul><li>'<b>&lt;50 ms</b>', 'same container', 'only this agent' → direct.</li><li>'<b>nine teams</b>', 'Claude Code users too', 'central auth and audit' → MCP.</li><li>'<b>owns its own workflow and state</b>', 'separate team's agent', 'long-running negotiation' → agent-to-agent.</li><li>Security: remote MCP servers need authentication, vetting and version pinning, because their responses are untrusted input.</li></ul>` },
      { h: "MCP details that affect the choice (spec 2026-07-28)", html: `<ul><li><b>Primitives:</b> servers offer tools (model-invoked actions), resources (data the application reads) and prompts (user-chosen templates). Clients can offer roots, sampling and elicitation.</li><li><b>Transports:</b> stdio (newline-delimited messages to a subprocess the client launches) and Streamable HTTP (each message is a POST to one endpoint).</li><li><b>Statefulness:</b> the 2026-07-28 revision made the protocol stateless. It removed the <code>initialize</code> handshake and the <code>Mcp-Session-Id</code> header, so each request carries its protocol version and capabilities. A server that needs state across calls hands out explicit handles that the client passes back as tool arguments. That makes remote servers easier to scale, but the state lives in your tools and backends, not in a protocol session.</li><li><b>Where Claude connects:</b> Claude Code, the Agent SDK, Managed Agents (credentials from vaults) and the Messages API's MCP connector (<code>mcp_servers</code>, remote servers only). The MCP connector isn't ZDR-eligible.</li><li><b>Agent-to-agent inside Anthropic's products:</b> Managed Agents can delegate to subagents or run dynamic workflows of many agents, and Claude Code has subagents and agent teams.</li></ul>` },
      { h: "Why MCP, and when it isn't the answer", html: `<ul>
<li><b>M×N to M+N:</b> without a shared protocol, M applications and N tools need up to M×N custom integrations. With MCP, each application implements a client once and each tool a server once.</li>
<li><b>Transports:</b> stdio runs a local server as a subprocess of one client. Streamable HTTP serves remote clients over the network.</li>
<li><b>The Messages API MCP connector</b> (beta) supports only tool calls, and the server must be publicly reachable over HTTP. It can't reach a local stdio server.</li>
<li><b>No agent in the loop:</b> for scheduled or CI jobs, run Claude Code headless (<code>claude -p</code>) or the Agent SDK, which the Claude Code docs describe as the same tools, agent loop and context management that power Claude Code.</li>
<li><b>Agent-to-agent handoff</b> fits only when the other side reasons for itself (it owns its context, tools and judgment). If it just executes a fixed operation, call it as a tool or API.</li>
</ul>` },
      { h: "Images from MCP tools (beta, December 18, 2026)", html: "<p>In the MCP connector, the <code>mcp-client-2026-11-21</code> beta header lets Claude receive the images a tool returns, and the response includes them in the <code>mcp_tool_result</code> block. Without the header, don't assume tool-returned images reach the model.</p>" }
    ],
    example: { title: "Worked example", html: `<p>A travel company: (1) a fare-calculation library used only by the booking agent, latency-critical → direct; (2) the loyalty-points service used by six agents and internal Claude Code users with central audit → remote MCP server; (3) a partner airline's rebooking agent that manages its own inventory and state → agent-to-agent handoff.</p>` },
    inExam: `Count the consumers and check the latency budget. One consumer with a tight budget → direct. Many consumers needing governance → MCP. Another agent owns the domain's state → handoff.`,
    traps: [
      { t: "MCP everywhere", d: "Wrapping a single-use, co-located function in a server adds a hop and a process.", fix: "Use a direct tool for a single-use, co-located function." },
      { t: "Direct integrations everywhere", d: "N teams duplicating auth and audit logic breaks central governance.", fix: "Use a shared, governed MCP server when many teams need the same capability." },
      { t: "Handoff for deterministic functions", d: "A model turn adds latency and nondeterminism to a calculation.", fix: "Call deterministic functions directly as a tool or API." },
      { t: "MCP connector to a local server", d: "The API's MCP connector needs a public HTTP endpoint; it can't reach a stdio server on a laptop or private network.", fix: "Expose the server over Streamable HTTP with auth, or call it from your own MCP client." }
    ],
    rules: [
      ["One consumer, tight latency (e.g. under 50 ms), capability in the same container", "Direct API or CLI tool", "Minimal moving parts; an MCP server would add a hop and a process."],
      ["Many consumers (several teams, Claude Code users, agents) needing central auth, audit and discovery", "A remote MCP server with OAuth-based per-user auth and central audit logging", "MCP turns M×N integrations into M+N, with governance in one place."],
      ["Another team's agent owns the domain's state and decisions (e.g. a partner airline's rebooking agent)", "Agent-to-agent handoff: delegate the outcome", "The other side reasons for itself and owns its context, tools and judgment."],
      ["The other side only runs a fixed, deterministic operation (a calculation)", "Call it as a tool or API, not an agent handoff", "A model turn adds latency and nondeterminism to a calculation."],
      ["A nightly CI or scheduled job needs Claude Code's tools with no human present", "Headless claude -p or the Agent SDK, with an allowlist of tools", "Same tools, loop and context management as Claude Code."],
      ["The Messages API must call tools on an MCP server that runs over stdio on an internal machine", "Expose the server over Streamable HTTP at a reachable URL with authentication, or run your own MCP client and pass the tools to the API", "The API's MCP connector supports only tool calls to remote, publicly reachable HTTP servers."],
      ["Using the API's MCP connector under a ZDR requirement", "It isn't ZDR-eligible; call the tools from your own client instead", "Eligibility is a hard constraint."],
      ["A remote third-party MCP server is being connected", "Authenticate it, vet it, pin its version, and treat its responses as untrusted input", "A remote server's output can carry injected instructions."],
      ["An MCP server needs state across calls under the 2026-07-28 spec", "Hand out explicit handles that the client passes back as tool arguments", "The revision made the protocol stateless (no initialize handshake, no Mcp-Session-Id), so state lives in tools and backends."],
      ["Local server for one developer's client vs a shared server for many", "stdio for a local subprocess of one client; Streamable HTTP for remote clients", "Transport follows who connects."]
    ],
    terms: [
      ["MCP", "Model Context Protocol: an open standard for connecting AI applications to tools, resources and prompts through servers."],
      ["Streamable HTTP", "MCP's remote transport, used for servers accessed over the network."],
      ["Agent-to-agent handoff", "Delegating a goal to another autonomous agent that manages its own reasoning and state."]
    ],
    check: {
      q: "A bank wants its customer-data API usable by Claude Code for 300 engineers, two internal agents and a Managed Agents deployment, with per-user auth and a single audit trail. Mechanism?",
      options: ["A direct API tool coded into each consumer", "A remote MCP server with OAuth-based per-user auth and central audit logging", "An agent-to-agent handoff to a 'customer-data agent'", "Export the data nightly into each consumer's context"],
      answer: 1,
      why: "Many heterogeneous clients needing per-user auth and one audit trail is exactly what a governed, remote MCP server provides."
    },
    more: [
      {
        q: "A team wants the Messages API to call tools from an MCP server that currently runs over stdio on an internal build machine. What has to change?",
        options: [
          "Nothing: the MCP connector can launch stdio servers",
          "Expose the server over Streamable HTTP (or SSE) at a reachable URL, with authentication, or call the tools from your own MCP client instead",
          "Convert the server's tools into prompts",
          "Use the Batch API, which supports local servers"
        ],
        answer: 1,
        why: "The MCP connector supports only tool calls to remote HTTP servers. Either expose the server over HTTP with proper auth, or run your own MCP client next to it and pass the tools to the API yourself."
      }
    ],
    exercise: {
      title: "Connection map",
      minutes: 15,
      steps: [
        ["List the capabilities your agents need.", "Each one is a connection decision.", "A capability list."],
        ["For each: number of consumers, latency budget, who owns its state.", "These are the deciding constraints.", "Three facts per capability."],
        ["Assign direct, MCP or handoff.", "This applies the rules.", "One mechanism per capability, with a reason."]
      ]
    },
    sources: [
      ["What is MCP?", "https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro"],
      ["MCP specification 2026-07-28: key changes", "https://modelcontextprotocol.io/specification/2026-07-28/changelog"],
      ["MCP specification: transports", "https://modelcontextprotocol.io/specification/2026-07-28/basic/transports"],
      ["MCP in Claude Code", "https://code.claude.com/docs/en/mcp"],
      ["MCP connector (Messages API)", "https://platform.claude.com/docs/en/agents-and-tools/mcp-connector"],
      ["Managed Agents MCP connector", "https://platform.claude.com/docs/en/managed-agents/mcp-connector"],
      ["Managed Agents multiagent orchestration", "https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration"],
      ["Claude Academy: Model Context Protocol: Advanced Topics", "https://academy.claude.com/courses/model-context-protocol-advanced-topics"],
      ["MCP: What is the Model Context Protocol?", "https://modelcontextprotocol.io/docs/getting-started/intro"],
      ["Claude Code: Run Claude Code programmatically (headless)", "https://code.claude.com/docs/en/headless"],
      ["Claude Academy: Introduction to Model Context Protocol", "https://academy.claude.com/courses/introduction-to-model-context-protocol"],
      ["Claude Platform release notes","https://platform.claude.com/docs/en/release-notes/overview"]
    ]
  },
  {
    id: "3.7",
    domain: 3,
    title: "Progressive Discovery vs. Monolithic Context Loading",
    objective: "Evaluating progressive discovery against loading everything into context up front for a task with stated context demands and latency tolerance, and selecting the strategy whose context economics fit the workload.",
    intro: `<b>Monolithic loading</b> puts every tool, document and instruction in context at the start. <b>Progressive discovery</b> loads an index or descriptions first and fetches details on demand. Which fits depends on how much context the task really uses, and on how much extra latency it can tolerate.`,
    know: [
      { h: "Comparison", html: `<table><thead><tr><th></th><th>Monolithic</th><th>Progressive</th></tr></thead><tbody>
        <tr><td>Round trips</td><td>Fewest</td><td>Extra discovery steps</td></tr>
        <tr><td>Tokens per call</td><td>High (everything, every time; caching helps)</td><td>Low (only what's needed)</td></tr>
        <tr><td>Selection accuracy</td><td>Drops as catalogs grow</td><td>Stays high with a small working set</td></tr>
        <tr><td>Best for</td><td>Small context, all of it needed, tight latency</td><td>Large catalogs or corpora, sparse use, latency tolerance</td></tr></tbody></table>` },
      { h: "Progressive-discovery mechanisms", html: `<ul><li><b>Tool search</b> (server tool: regex or BM25 variant): send every definition but mark most <code>defer_loading: true</code>. Claude searches the catalog, and the API returns up to 5 matches as <code>tool_reference</code> blocks, which it expands into full definitions inline. Deferred tools stay out of the system-prompt prefix, so the cached prefix survives. At least one tool must stay non-deferred, and a deferred tool can't carry <code>cache_control</code>. Anthropic's docs say tool-selection accuracy degrades past 30–50 loaded tools, and that tool search typically cuts definition tokens by over 85%. Use consistent name prefixes (<code>github_</code>, <code>slack_</code>) so one search finds a group.</li><li><b>Agent Skills</b>: names and descriptions in context, full instructions loaded when relevant.</li><li><b>File and resource navigation</b>: an index file or directory listing first, then reading specific files.</li><li><b>MCP tool search</b> in Claude Code, on by default: MCP tool definitions load on demand.</li><li><b>Programmatic tool calling</b>: Claude writes code that calls your tools inside the code execution container, and only the final result enters context. Useful when a task makes many calls whose intermediate results don't need to be read. It isn't ZDR-eligible.</li></ul>` },
      { h: "Four cues, and the hybrid answer", html: `<ul>
<li><b>Surface vs. slice:</b> how much of the available material does a typical task actually use? A small slice of a large surface favors discovery.</li>
<li><b>Frequency:</b> material every request needs belongs up front (and cached); rarely used material can be discovered.</li>
<li><b>Latency tolerance:</b> each discovery step is another round trip. Tight latency budgets favor preloading what you can predict.</li>
<li><b>Stability:</b> stable content caches well up front; content that changes often is better fetched when needed.</li>
</ul>
<p>Most real systems are <b>hybrid</b>: a small hot core loaded up front and cached, with the long tail found on demand. Anthropic's context-engineering post calls the on-demand part "just in time" context: the agent keeps lightweight references (file paths, stored queries, links) and loads the data only when it needs it. Tool search applies the same idea to tool definitions; the docs note tool-selection accuracy degrades past 30–50 tools, and at least one tool must stay non-deferred.</p>` }
    ],
    example: { title: "Worked example", html: `<p>A 12-tool assistant where every request uses 8–10 tools and the latency budget is tight → monolithic with a cached tool block. A 300-tool enterprise assistant where requests use 2–4 tools and an extra second is acceptable → progressive discovery via tool search.</p>` },
    inExam: `Look at two numbers: the fraction of the loaded context a task actually uses, and the latency tolerance. Sparse use plus tolerance → progressive. Dense use plus a tight budget → monolithic, cached.`,
    traps: [
      { t: "Caching as an accuracy fix", d: "Caching reduces the cost of a huge tool block. It doesn't help the model choose among 300 tools.", fix: "Use tool search to improve selection among large catalogs; caching only cuts cost." },
      { t: "Progressive for tiny contexts", d: "Extra round trips for no gain when everything is needed.", fix: "Load everything up front (cached) when nearly all of it is needed." },
      { t: "Swapping tool lists mid-session", d: "Breaks the cache. Tool search appends instead.", fix: "Use tool search, which appends instead of swapping." },
      { t: "Deferring everything", d: "Discovery adds round trips. Keep the tools and context nearly every request uses loaded up front.", fix: "Keep the frequently used tools loaded up front; defer only the long tail." }
    ],
    rules: [
      ["Large catalog, each task uses a small slice, extra latency is acceptable (e.g. 300 tools, 2–4 used)", "Progressive discovery: tool search (defer_loading: true) or Skills", "Tool-selection accuracy degrades past 30–50 loaded tools; tool search typically cuts definition tokens by over 85%."],
      ["Small context, nearly all of it used on every request, tight latency (e.g. 12 tools, 8–10 used)", "Monolithic loading with a cached tool block", "Discovery would add round trips for no gain."],
      ["Many long instructions or runbooks, each needed only occasionally (e.g. 40 runbooks, 0–2 per task)", "Package them as Skills", "Only names and descriptions load; full runbooks load when relevant."],
      ["A few tools appear in almost every session and the long tail rarely, and users are latency-sensitive", "Hybrid: keep the frequent tools loaded and cached, defer the rest behind tool search", "Avoids search round trips on common paths while keeping the context small."],
      ["Someone proposes caching to fix wrong tool selection among hundreds of tools", "Use tool search instead", "Caching lowers the cost of a huge tool block; it doesn't help the model choose."],
      ["The design swaps tool lists mid-session", "Use tool search, which appends definitions instead of swapping them", "Changing tools breaks the cache."],
      ["The design defers every tool", "Keep at least one tool non-deferred, plus the ones nearly every request uses", "The API requires at least one non-deferred tool, and each discovery step is another round trip."],
      ["A task makes many tool calls whose intermediate results don't need to be read", "Programmatic tool calling: Claude writes code that calls the tools in the code execution container", "Only the final result enters context. Not ZDR-eligible."],
      ["Related tools must be found together by search", "Use consistent name prefixes (github_, slack_)", "One search then finds the whole group."],
      ["The agent needs large data only at certain moments", "Just-in-time context: keep references (file paths, queries, links) and load the data when needed", "Anthropic's context-engineering approach keeps the working set small."]
    ],
    terms: [
      ["Progressive discovery", "Loading lightweight descriptions first and full content only when needed."],
      ["Monolithic context", "Loading all tools, documents and instructions into context up front."],
      ["defer_loading", "A tool-definition flag that keeps a tool out of the initial context until tool search finds it."]
    ],
    check: {
      q: "A coding agent has 40 internal runbooks (each about 3k tokens). Any given task needs 0–2 of them. Latency isn't critical. Best strategy?",
      options: ["Load all 40 runbooks into the system prompt with caching", "Package the runbooks as Skills so only descriptions load and full runbooks load when relevant", "Paste a random subset each time", "Fine-tune the model on the runbooks"],
      answer: 1,
      why: "Use is sparse (0–2 of 40) and latency is tolerant, so progressive discovery via Skills fits. Monolithic loading puts 120k tokens in every call for mostly unused content."
    },
    more: [
      {
        q: "An agent has 120 tools. Logs show 6 tools appear in 90% of sessions and the rest are each used in under 1% of sessions. Users are latency-sensitive. Which loading strategy fits?",
        options: [
          "Load all 120 definitions every time",
          "Defer all 120 tools behind tool search",
          "Keep the 6 frequent tools loaded (and cached), and defer the rest behind tool search",
          "Split into 20 agents with 6 tools each"
        ],
        answer: 2,
        why: "A hybrid fits: the frequent tools are always needed, so preloading avoids search round trips, while deferring the long tail saves context and keeps selection accurate. Deferring everything adds latency to almost every session."
      }
    ],
    exercise: {
      title: "Context usage ratio",
      minutes: 15,
      steps: [
        ["Log which tools and documents each of 50 tasks actually used.", "The usage ratio decides the strategy.", "A used/loaded ratio."],
        ["Note the latency budget.", "Tolerance decides if discovery hops are acceptable.", "A budget in seconds."],
        ["Choose monolithic or progressive and the mechanism.", "This applies the rule.", "A decision with numbers."]
      ]
    },
    sources: [
      ["Tool search tool", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool"],
      ["Agent Skills overview", "https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview"],
      ["MCP in Claude Code (MCP tool search)", "https://code.claude.com/docs/en/mcp"],
      ["Programmatic tool calling", "https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling"],
      ["Effective context engineering for AI agents (Anthropic)", "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents"]
    ]
  },
  {
    id: "3.8",
    domain: 3,
    title: "Production Reliability Controls",
    objective: "Analyzing the failure pattern in error traces or throughput data from a production integration, and specifying the reliability control (rate-limit handling, retry and backoff, idempotency for side-effecting tools, or fallback routing) that addresses it without introducing duplicate effects.",
    intro: `You'll read traces or throughput data and match the <b>failure pattern</b> to a <b>control</b>. The phrase 'without introducing duplicate effects' is the key: retries on side-effecting tools need idempotency.`,
    know: [
      { h: "Pattern → control", html: `<table><thead><tr><th>Pattern in traces</th><th>Control</th></tr></thead><tbody>
        <tr><td>429 rate_limit bursts; tight retry loops make it worse</td><td>Honor <code>retry-after</code>; exponential backoff with jitter; client-side queue or token bucket</td></tr>
        <tr><td>529 overloaded or 5xx from the provider</td><td>Retry with backoff; <b>fallback routing</b> (another region or surface, or a fallback model) for availability</td></tr>
        <tr><td>Duplicated side effects after timeouts</td><td><b>Idempotency key</b> per action so a repeat returns the original result</td></tr>
        <tr><td>Bulk asynchronous work competing with interactive traffic</td><td>Move it to the Batch API (about 50% cheaper, separate from real-time capacity)</td></tr>
        <tr><td>Runaway agent loops</td><td>Max turns, task or session budgets, circuit breakers</td></tr></tbody></table>` },
      { h: "Rules", html: `<ul><li>The SDKs retry by default: 2 retries (3 attempts), on connection errors, timeouts, 408, 409, 429 and 5xx. They honor <code>retry-after</code> and an <code>x-should-retry</code> header, and otherwise back off exponentially from 0.5 to 8 s. Don't stack your own tight loops on top. Errors in a stream aren't retried.</li><li>A 429 caused by a spend cap has no <code>retry-after</code> header and keeps failing until access resumes, so cap retries.</li><li><b>Refusals are not errors.</b> Current models can decline with HTTP 200 and <code>stop_reason: "refusal"</code>. Discard any partial output. Server-side <code>fallbacks: "default"</code> (beta) retries the request on the model Anthropic recommends for that refusal category, or you can build the retry yourself.</li><li>Retries on <b>non-idempotent</b> tools without a key create duplicates. Timeouts never prove an action didn't happen.</li><li>Fallback routing must keep the constraints (residency, quality floor).</li></ul>` },
      { h: "Separate amplification from duplication", html: `<ul>
<li><b>Amplification:</b> many clients retrying at once turn a short spike into a sustained outage. Fix with exponential backoff, jitter, honoring <code>retry-after</code>, and a cap on attempts.</li>
<li><b>Duplication:</b> a retry after a timeout can repeat a side effect that actually succeeded. Fix with an idempotency key that the downstream service checks.</li>
<li><b>Streams:</b> the SDKs don't retry an error that arrives mid-stream, so your code must decide whether it's safe to restart.</li>
<li><b>Fallback routing</b> covers availability (another region, surface or model), but check that the fallback meets the same data-handling and quality requirements.</li>
</ul>` },
      { h: "Refusals as an operational signal (official prep course)", html: `<ul>
<li>A refusal returns <code>stop_reason: "refusal"</code>; newer models add a <code>stop_details</code> category. Handle a missing <code>stop_details</code>, and don't hardcode the category list, because it can change.</li>
<li>After a refusal, reset or rephrase the context rather than resending the same conversation.</li>
<li>Put circuit breakers at service boundaries so a failing dependency degrades the feature instead of cascading.</li>
</ul>` }
    ],
    example: { title: "Worked example", html: `<p>Traces: refunds issued twice, and each duplicate follows a client timeout at 30 s while the payment API completed in 31 s. Control: an idempotency key per refund request (plus backoff for the retry). Raising the timeout only makes the race rarer.</p>` },
    inExam: `Two mechanisms usually appear together: amplification (fix with backoff) and duplication (fix with idempotency). Prompt instructions never fix client-side retries.`,
    traps: [
      { t: "Longer timeouts", d: "Make duplicates rarer, not impossible.", fix: "Add an idempotency key so a repeat is harmless." },
      { t: "Disabling retries", d: "Removes duplicates but drops work during spikes.", fix: "Keep retries (with backoff) and make side-effecting calls idempotent." },
      { t: "Prompt-based dedup", d: "The model never sees retries that happen in the client wrapper.", fix: "Deduplicate in the client or downstream service with idempotency keys; the model never sees client retries." },
      { t: "Fallback that breaks constraints", d: "Routing to a region or surface that breaks residency.", fix: "Route fallbacks only to regions, surfaces or models that keep the same constraints." }
    ],
    rules: [
      ["Bursts of 429 rate_limit errors, made worse by tight retry loops", "Honor retry-after, exponential backoff with jitter, and a client-side queue or token bucket", "Many clients retrying at once (amplification) turn a spike into an outage."],
      ["Duplicate side effects after timeouts (e.g. refunds or shipments created twice)", "An idempotency key per action (e.g. the order ID), checked by the downstream service", "A timeout never proves the action didn't happen; the key makes a repeat return the original result."],
      ["Provider 529 overloaded or 5xx", "Retry with backoff, plus fallback routing (another region, surface or model) that keeps the same constraints", "Fallback covers availability, but must still meet residency and the quality floor."],
      ["Bulk, latency-tolerant work competes with interactive traffic for rate limit", "Move it to the Message Batches API", "About 50% cheaper and separate from real-time capacity. Most batches finish within an hour; unprocessed requests expire at 24 hours."],
      ["An agent loops without end", "Max turns, task or session budgets, circuit breakers", "Hard limits stop runaway cost."],
      ["Your code wraps the SDK in its own tight retry loop", "Remove it and rely on the SDK's retries (2 by default, with backoff), or cap total attempts", "The SDKs already retry connection errors, timeouts, 408, 409, 429 and 5xx."],
      ["A 429 has no retry-after header (spend cap reached)", "Cap retries; it keeps failing until access resumes", "Retrying a spend cap only wastes calls."],
      ["An error arrives mid-stream", "Your code decides whether it's safe to restart", "The SDKs don't retry errors inside a stream."],
      ["The model returns stop_reason: \"refusal\" with HTTP 200", "Discard partial output; reset or rephrase the context (or use the server-side fallback, beta); handle a missing stop_details and don't hardcode categories", "Refusals aren't errors, and resending the same conversation gets the same result."],
      ["Someone proposes a longer timeout to stop duplicates", "Add idempotency keys instead", "A longer timeout makes duplicates rarer, not impossible."],
      ["Someone proposes disabling retries", "Keep retries with backoff and add idempotency", "Disabling retries drops work during spikes."],
      ["A failing dependency could cascade through the system", "Circuit breakers at service boundaries", "The feature degrades instead of everything failing."]
    ],
    terms: [
      ["Idempotency key", "A unique key per intended action so repeated requests return the original result instead of repeating the effect."],
      ["Exponential backoff with jitter", "Retrying with increasing, randomized delays so retries don't synchronize."],
      ["Fallback routing", "Sending traffic to an alternate model, region or surface when the primary is unavailable."],
      ["529 overloaded", "The Claude API status for temporary overload, distinct from 429 rate limiting."]
    ],
    check: {
      q: "Throughput data shows a nightly enrichment job (2M records) saturating the org's rate limit, causing 429s for the interactive chat. Results are needed by the next morning. Best control?",
      options: ["Add tight retries to chat", "Move enrichment to the Message Batches API", "Raise chat timeouts", "Add idempotency keys to chat"],
      answer: 1,
      why: "Latency-tolerant bulk work competing with interactive traffic belongs in Batch: it's cheaper and separate from real-time throughput. Most batches finish within an hour; requests not processed within 24 hours expire. Check that the deadline fits."
    },
    more: [
      {
        q: "During a traffic spike, an order agent's create_shipment tool timed out after 10 s, and the client retried. Traces show the shipping API completed the first call in 12 s, so some orders now have two shipments. 429s from the Claude API in the same window were retried correctly. What control fixes the duplicates?",
        options: [
          "Lower the SDK's retry count to zero",
          "Send an idempotency key (for example, the order ID) with create_shipment, and have the shipping service return the existing shipment on a repeat",
          "Tell the model in the prompt not to create a shipment twice",
          "Increase the Claude API rate limit"
        ],
        answer: 1,
        why: "The duplicate comes from a client retry of a side-effecting call that actually succeeded. An idempotency key makes the retry safe. Turning off retries loses work, the model never sees client retries, and the API rate limit is unrelated."
      }
    ],
    exercise: {
      title: "Trace triage",
      minutes: 20,
      steps: [
        ["Collect a day of integration error traces.", "The exam gives traces; practice reading them.", "Errors grouped by status and tool."],
        ["Classify each group: rate limit, overload, timeout with side effect, or bulk contention.", "The pattern decides the control.", "Each group labelled."],
        ["Specify one control per pattern and check none creates duplicates.", "The 'without duplicate effects' clause.", "A control list, with idempotency on side-effecting tools."]
      ]
    },
    sources: [
      ["Errors (retries, 429, 529)", "https://platform.claude.com/docs/en/api/errors"],
      ["Rate limits", "https://platform.claude.com/docs/en/api/rate-limits"],
      ["Batch processing", "https://platform.claude.com/docs/en/build-with-claude/batch-processing"],
      ["Refusals and fallback", "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"],
      ["Task budgets", "https://platform.claude.com/docs/en/build-with-claude/task-budgets"],
      ["Handle errors (including errors in a stream)", "https://platform.claude.com/docs/en/api/handle-errors"],
      ["Official prep course: Enterprise Integration & Production", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/enterprise-integration-production"],
      ["Official prep course: Responsible AI, Safety & Risk for Architects", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/responsible-ai-safety-risk-for-architects"]
    ]
  }
);
