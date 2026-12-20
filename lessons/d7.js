// Domain 7: Developer Productivity & Operational Enablement (8%).
(window.LESSONS = window.LESSONS || []).push(
  {
    id: "7.1",
    domain: 7,
    title: "Packaging and Distributing Claude Code Workflows",
    objective: "Evaluating how to package and distribute a Claude Code workflow proven on one team across an organization, including plugin contents (skills, hooks, subagents, commands, MCP configuration), marketplace, and managed settings, and deciding which controls are enforced centrally versus left to teams so the workflow stays safe when it runs unattended.",
    intro: `A workflow that works for one team has to reach forty. <b>Package</b> it (plugin), <b>distribute</b> it (marketplace), and <b>enforce</b> what must hold everywhere (managed settings). Leave convenience to the teams.`,
    know: [
      { h: "The building blocks (Claude Code docs)", html: `<table><thead><tr><th>Piece</th><th>What it is</th></tr></thead><tbody>
        <tr><td>Plugin</td><td>A directory with a manifest (<code>.claude-plugin/plugin.json</code>) bundling skills, agents (subagents), hooks, MCP servers and other components, installed as one unit</td></tr>
        <tr><td>Marketplace</td><td>A catalog (<code>.claude-plugin/marketplace.json</code>) listing plugins and where to fetch them; tiers are official, community and third-party (including your organization's own)</td></tr>
        <tr><td>Managed settings</td><td>Organization-controlled settings at the top of the precedence order, so no user, project, local or <code>--settings</code> value overrides them (apart from a few documented exceptions). Delivered as a <code>managed-settings.json</code> file on each machine, through MDM, or as server-managed settings from the Claude admin console</td></tr>
        <tr><td>Install scopes</td><td>User (all your projects), project (committed <code>.claude/settings.json</code>), local (you, in this repo)</td></tr></tbody></table>` },
      { h: "Managed-settings keys to recognize", html: `<ul><li><code>extraKnownMarketplaces</code> + <code>enabledPlugins</code> (<code>"name@marketplace": true</code>): register a marketplace on every machine and force-enable a plugin. Setting a plugin to <code>false</code> blocks it at every scope.</li><li><code>strictKnownMarketplaces</code> / <code>blockedMarketplaces</code>: allowlist or block marketplaces.</li><li><code>allowedMcpServers</code> / <code>deniedMcpServers</code> / <code>allowManagedMcpServersOnly</code>: control which MCP servers can run.</li><li><code>permissions.deny</code> plus <code>allowManagedPermissionRulesOnly</code>: org deny rules that users and projects can't loosen. <code>permissions.disableBypassPermissionsMode</code> and <code>disableAutoMode</code> turn those modes off.</li><li><code>allowManagedHooksOnly</code>: only managed hooks run.</li></ul><p class="small">Check what applies on a machine with <code>/status</code>: the "Setting sources" line shows the managed source.</p>` },
      { h: "Central vs. team", html: `<table><thead><tr><th>Enforce centrally (managed)</th><th>Leave to teams</th></tr></thead><tbody>
        <tr><td>Deny rules for dangerous commands or paths; allowed MCP servers and marketplaces; disabling bypass mode; mandatory safety hooks; force-installed baseline plugin</td><td>Extra skills and slash commands; project CLAUDE.md content; optional plugins from approved marketplaces</td></tr></tbody></table>` },
      { h: "Unattended runs", html: `<p>For CI or scheduled runs, safety must not depend on a person watching: enforce deny rules and hooks centrally, pre-decide permissions (allow or deny lists), and scope credentials to the job.</p>` },
      { h: "Footprint", html: `<p>An enabled plugin is part of every session: its skill and agent descriptions use context on every turn, and its MCP servers and hooks run. Distribute lean plugins and disable unused ones.</p>` },
      { h: "Marketplace tiers and plugin blocking (Claude Code docs)", html: `<ul>
<li>A marketplace's <b>name</b> places it in a tier. The official names (such as <code>claude-plugins-official</code>) and community names are only accepted for marketplaces sourced from <code>github.com/anthropics/</code> repositories, so a third-party catalog can't pose as Anthropic's.</li>
<li>Claude Code adds Anthropic's official marketplace the first time you start an interactive session unless a managed policy blocks it. It doesn't add the community marketplace on its own.</li>
<li>In managed <code>enabledPlugins</code>, <code>true</code> force-enables a plugin and <code>false</code> blocks it at every scope and hides it. Force-enabling doesn't install a plugin whose marketplace isn't registered or allowed.</li>
</ul>` },
      { h: "Team setup includes spend controls (Claude Code docs)", html: `<p>The <i>Team Enablement &amp; Operational Productivity</i> prep course lists "the shared configuration, the rollout pattern, the Skills distribution strategy, and the spend controls that belong in team setup". Where the spend controls live depends on how the team pays:</p>
<ul>
<li><b>Claude for Teams and Enterprise:</b> the seat allowance is the default ceiling. To let members go past it, turn on usage credits and set spend limits at the organization, group or member level in the claude.ai admin console.</li>
<li><b>Claude Console (API):</b> set workspace spend limits. Claude Code creates its own "Claude Code" workspace, and you can give that workspace a lower rate limit to protect other production work.</li>
<li><b>Bedrock, Google Cloud and Foundry:</b> spend controls live in the cloud provider's billing console. Anthropic's analytics don't cover this usage, so attribute it per user with OpenTelemetry or a gateway.</li>
</ul>` },
      { h: "Four ways to distribute a Skill (official prep course)", html: `<ul>
<li><b>Org-provisioned</b> (Organization settings › Skills): reaches everyone; users can switch it off but not remove it; no version pinning or rollback.</li>
<li><b>Plugin</b> assigned to groups or the organization: version-controlled updates and rollback. Use it when a shared asset needs targeting or a way back.</li>
<li><b>Claude Code project Skill</b> in <code>.claude/skills/</code>: versions with the repository.</li>
<li><b>API Skill</b>: called by your own products, with explicit version pinning.</li>
</ul>
<p>Server-managed settings are a separate channel for configuration, not Skills. Roll out with a champion per team, then batches, from a shared baseline (CLAUDE.md, tools and MCP servers, permission posture). Set the spend posture up front: model defaults, allowlists, effort guidance, and spend, rate and per-user caps.</p>` },
      { h: "Plugins API and plugin redirects (December 2026)", html: "<p>The <b>Plugins API</b> left beta on December 14, 2026 and no longer needs the <code>ce-plugins-2026-09-01</code> header (a valid <code>anthropic-version</code> header is required instead). Claude Enterprise organizations can use it to inventory their plugins, publish new versions from their own pipelines, and control who can use each plugin. Git-synced updates to organization-owned plugins can wait for their content scan while members keep the version they have.</p><p>The Claude Code changelog (2.1.352) adds a <code>pluginRedirects</code> managed setting that moves users from a plugin to a vetted copy in a marketplace the organization manages, keeping its enabled state and non-secret options. It appears in the changelog but not yet on the settings reference page, so treat it as a recognition item.</p>" }
    ],
    example: { title: "Worked example", html: `<p>Security requires that no team's Claude Code can write to <code>/infra/prod</code> or use unapproved MCP servers. Teams want their own skills. Package the baseline as a plugin in an internal marketplace; managed settings force-install it, allowlist only the internal and official marketplaces and approved MCP servers, and add deny rules for <code>/infra/prod</code>. Teams add project-scope skills.</p>` },
    inExam: `'Must hold even if a team edits local settings' → managed settings. 'Distribute and update one workflow to many teams' → plugin + marketplace. CLAUDE.md is advisory, not enforcement.`,
    traps: [
      { t: "Copying .claude/ into every repository", d: "Teams can edit or delete it; nothing is enforced.", fix: "Enforce with managed settings and distribute with a plugin through a marketplace." },
      { t: "CLAUDE.md as enforcement", d: "It's context, not a control.", fix: "Use managed settings or hooks for anything that must hold." },
      { t: "Forking Claude Code", d: "Heavy maintenance when plugins and managed settings exist.", fix: "Use plugins and managed settings instead of a fork." },
      { t: "A shared skill with no way back", d: "The course's case: an edit broke a release-notes skill for every team, and there was no rollback. Ship shared assets in a versioned plugin with an owner.", fix: "Ship shared assets in a versioned plugin with an owner and a rollback path." }
    ],
    rules: [
      ["A control must hold org-wide, even if a team edits its local settings", "Managed settings: deny rules, marketplace and MCP allowlists, disabling bypass mode, managed-only hooks", "Managed settings sit at the top of the precedence order, so no user, project or local value overrides them."],
      ["A proven workflow must reach many teams and be updated centrally", "Package it as a plugin, distributed through an internal marketplace", "One versioned unit (skills, agents, hooks, MCP servers) with updates and rollback."],
      ["Team-specific convenience (extra skills, slash commands)", "Project-scope skills and commands", "Leave convenience to teams; enforce only what must hold everywhere."],
      ["Every developer must get a baseline plugin (e.g. a security or audit hook)", "In managed settings: register the marketplace (extraKnownMarketplaces) and force-enable the plugin (enabledPlugins \"name@marketplace\": true)", "Force-enabling only works if the plugin's marketplace is registered or allowed."],
      ["Stop developers adding unvetted marketplaces", "strictKnownMarketplaces (allowlist) or blockedMarketplaces in managed settings", "Users can't override managed settings."],
      ["Block a specific plugin everywhere", "Set it to false in managed enabledPlugins", "false blocks it at every scope and hides it."],
      ["Only approved MCP servers may run", "allowedMcpServers / deniedMcpServers / allowManagedMcpServersOnly", "Central control over which servers can run."],
      ["Org deny rules that users and projects can't loosen", "permissions.deny plus allowManagedPermissionRulesOnly", "Users can't add allow rules that undo them."],
      ["Only org-approved hooks may run", "allowManagedHooksOnly", "Stops projects or users adding hooks."],
      ["Check which managed settings apply on a machine", "/status (the 'Setting sources' line)", "Shows the managed source."],
      ["Someone proposes copying .claude/ into every repo, or using CLAUDE.md, for enforcement", "Use managed settings (and a plugin) instead", "Copied folders drift and can be edited; CLAUDE.md is context, not a control."],
      ["A shared skill update broke every team and there was no rollback", "Ship shared assets in a versioned plugin with an owner", "Plugins give version-controlled updates and rollback."],
      ["Choosing how to distribute a Skill", "Org-provisioned (reaches everyone, no pinning or rollback); plugin assigned to groups (versioned, rollback); project Skill in .claude/skills/ (versions with the repo); API Skill (explicit version pinning)", "Pick by reach, targeting and the need for a way back."],
      ["Unattended (CI, scheduled) Claude Code runs", "Enforce deny rules and hooks centrally, pre-decide permissions with allow and deny lists, scope credentials to the job", "Safety can't depend on a person watching."],
      ["Spend controls for Claude for Teams or Enterprise", "Seat allowance is the default ceiling; usage credits with spend limits at org, group or member level in the claude.ai admin console", "Spend controls live where the team pays."],
      ["Spend controls on the Claude Console (API)", "Workspace spend limits; give the auto-created 'Claude Code' workspace a lower rate limit", "Protects other production work."],
      ["Spend controls on Bedrock, Google Cloud or Foundry", "The cloud provider's billing console, with per-user attribution via OpenTelemetry or a gateway", "Anthropic's analytics don't cover that usage."],
      ["Plugins slow every session or fill context", "Distribute lean plugins and disable unused ones", "An enabled plugin's skill and agent descriptions use context on every turn, and its MCP servers and hooks run."],
      ["Rolling Claude Code out to many teams", "A champion per team, then batches, from a shared baseline (CLAUDE.md, tools and MCP servers, permission posture) with spend posture set up front", "The prep course's rollout pattern."]
    ],
    terms: [
      ["Plugin", "A packaged unit of Claude Code components (skills, agents, hooks, MCP servers, commands) installed together."],
      ["Plugin marketplace", "A catalog file listing plugins and their sources, added once and installed from by name."],
      ["Managed settings", "Administrator-controlled Claude Code settings with the highest precedence, used for organization policy."]
    ],
    check: {
      q: "An enterprise wants every developer's Claude Code to use only plugins from its internal marketplace and Anthropic's official one, with a mandatory audit hook. What should it do?",
      options: ["Email developers the instructions", "Use managed settings to allowlist those marketplaces and force-install a baseline plugin containing the audit hook", "Add the rule to each repository's CLAUDE.md", "Ask teams to install the hook voluntarily"],
      answer: 1,
      why: "Organization-wide, non-overridable controls belong in managed settings; the hook ships in a force-installed plugin."
    },
    more: [
      {
        q: "A platform team wants every developer to get the company's security-hook plugin, wants to stop developers adding unvetted marketplaces, and wants teams free to add their own skills. Which setup fits?",
        options: [
          "Commit a .claude/ folder with the hooks into every repository and ask teams not to remove it",
          "In managed settings, register the company marketplace (extraKnownMarketplaces), force-enable the plugin in enabledPlugins, and allowlist marketplaces with strictKnownMarketplaces; leave project skills to teams",
          "Describe the hooks in each repository's CLAUDE.md",
          "Fork Claude Code with the hooks built in"
        ],
        answer: 1,
        why: "Managed settings sit at the top of the precedence order, so the baseline plugin and the marketplace allowlist can't be overridden by user or project settings. Copied folders drift and can be edited, and CLAUDE.md is advisory."
      }
    ],
    exercise: {
      title: "Package a workflow",
      minutes: 30,
      steps: [
        ["Create a plugin folder with a manifest, one skill and one hook.", "Learn the structure.", "A plugin that loads with --plugin-dir."],
        ["Add it to a marketplace.json in a repository.", "Distribution is tested.", "It installs by name@marketplace."],
        ["Draft a managed-settings policy for what must be central.", "Separate central from team controls.", "A deny-rule and allowlist draft."]
      ]
    },
    sources: [
      ["Plugins overview", "https://code.claude.com/docs/en/plugins/overview"],
      ["Create and distribute a plugin marketplace", "https://code.claude.com/docs/en/plugins/create-marketplace"],
      ["Plugins for your organization", "https://code.claude.com/docs/en/plugins/org"],
      ["Deploy managed settings", "https://code.claude.com/docs/en/managed-settings"],
      ["Managed MCP configuration", "https://code.claude.com/docs/en/managed-mcp"],
      ["Settings (Claude Code)", "https://code.claude.com/docs/en/settings"],
      ["Skills (Claude Code)", "https://code.claude.com/docs/en/skills"],
      ["Plugin security and trust", "https://code.claude.com/docs/en/plugins/security"],
      ["Manage costs effectively (Claude Code)", "https://code.claude.com/docs/en/costs"],
      ["Official prep course: Team Enablement & Operational Productivity", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/developer-productivity-enablement"],
      ["Claude Platform release notes","https://platform.claude.com/docs/en/release-notes/overview"],
      ["Claude Code changelog","https://code.claude.com/docs/en/changelog"]
    ]
  },
  {
    id: "7.2",
    domain: 7,
    title: "Agent SDK and Claude Code Configuration",
    objective: "Configuring the Claude Agent SDK or Claude Code (permission modes such as default, acceptEdits, plan, auto, dontAsk, and bypassPermissions; hooks; subagent definitions; headless or CI operation) to support a team workflow within stated safety and automation guardrails.",
    intro: `This lesson is about configuration: choosing the <b>permission mode</b>, <b>hooks</b>, <b>subagents</b> and <b>headless setup</b> that let a team automate safely. Read the guardrail in the stem ('no unapproved commands', 'no prompts in CI', 'read-only review') and match it.`,
    know: [
      { h: "Permission modes (Claude Code docs)", html: `<table><thead><tr><th>Mode</th><th>What runs without asking</th><th>Best for</th></tr></thead><tbody>
        <tr><td><code>default</code> (shown as "Manual"; <code>manual</code> is accepted as an alias)</td><td>Reads in working directories and actions that need no approval; everything else prompts</td><td>Sensitive work, unfamiliar code</td></tr>
        <tr><td><code>acceptEdits</code></td><td>Reads, file edits, common filesystem commands</td><td>Iterating on code you're watching</td></tr>
        <tr><td><code>plan</code></td><td>Reads (plus classifier-approved commands where auto mode is available); edits are blocked until you approve the plan</td><td>Exploring and planning before changes</td></tr>
        <tr><td><code>auto</code></td><td>Everything, with a background classifier that reviews each action and blocks risky ones; falls back to prompting after 3 blocks in a row or 20 in total</td><td>Long tasks with fewer prompts</td></tr>
        <tr><td><code>dontAsk</code></td><td>Reads plus pre-approved tools; <b>anything that would prompt is denied</b></td><td>Unattended runs with an explicit allowlist</td></tr>
        <tr><td><code>bypassPermissions</code></td><td>Everything (deny rules still apply)</td><td><b>Isolated containers or VMs only</b>; no protection against prompt injection; admins can disable it</td></tr></tbody></table>
        <ul class="small"><li><b>Starting mode:</b> from Claude Code v2.1.283, interactive terminal and VS Code sessions start in <code>auto</code> by default. <code>claude -p</code> and the Agent SDK start in <code>default</code>. Organizations can turn auto mode off.</li><li><b>Deny rules block in every mode</b>, including <code>bypassPermissions</code>. A <code>defaultMode</code> of <code>auto</code> or <code>bypassPermissions</code> in a repository's <code>.claude/settings.json</code> is ignored, so a cloned repo can't switch off your prompts.</li><li>A few things are never auto-approved in any mode, such as explicit <code>ask</code> rules and recognized critical-path <code>rm</code> commands.</li></ul>` },
      { h: "Hooks", html: `<p>Handlers that run at lifecycle events such as <code>PreToolUse</code> (can block or allow a tool call), <code>PermissionRequest</code>, <code>PostToolUse</code> and <code>PostToolUseFailure</code> (e.g. run a formatter or tests after edits), <code>UserPromptSubmit</code>, <code>SessionStart</code>/<code>SessionEnd</code>, <code>SubagentStart</code>/<code>SubagentStop</code>, <code>PreCompact</code> and <code>Stop</code>. A handler's type is <code>command</code>, <code>http</code>, <code>mcp_tool</code>, <code>prompt</code> or <code>agent</code>. Hooks are <b>deterministic</b>; CLAUDE.md is advisory. Managed settings can restrict hooks to managed ones (<code>allowManagedHooksOnly</code>).</p>` },
      { h: "Subagents", html: `<p>Markdown definitions with frontmatter under <code>.claude/agents/</code> (project) or <code>~/.claude/agents/</code> (user), or shipped in a plugin. <code>name</code> and <code>description</code> (when to delegate) are required. Optional fields include <code>tools</code>/<code>disallowedTools</code>, <code>model</code>, <code>permissionMode</code>, <code>maxTurns</code>, <code>effort</code>, <code>skills</code>, <code>mcpServers</code>, <code>hooks</code>, <code>memory</code> and <code>isolation: worktree</code>. Each runs in its own context with restricted tools: a read-only reviewer, a test-runner, a researcher.</p>` },
      { h: "Headless / CI and the Agent SDK", html: `<ul><li><code>claude -p "…"</code> runs non-interactively; combine it with <code>--permission-mode</code>, <code>--allowedTools</code>/<code>--disallowedTools</code>, structured output (<code>--output-format json</code>, plus <code>--json-schema</code> to enforce a schema), and a spend cap (<code>--max-budget-usd</code>). Anthropic's documented CI setup is <code>--permission-mode dontAsk --allowedTools "Bash(npm test)" "Read"</code>.</li><li>The Agent SDK gives you the same harness in code, with the same permission, hook and subagent concepts.</li><li>In CI: pre-decide everything (dontAsk + allowlist), scope tokens, and never run bypass mode on a networked runner that holds secrets.</li></ul>` },
      { h: "What modes can't override (Claude Code docs)", html: `<ul>
<li><b>Deny rules block in every mode</b>, including <code>bypassPermissions</code>. Allow rules have no effect in <code>bypassPermissions</code>.</li>
<li>Some actions are never auto-approved in any mode: tools matched by an explicit ask rule, tools that need user interaction, and recognized critical-path <code>rm</code>/<code>rmdir</code> removals.</li>
<li><b>Auto mode's fallback thresholds</b> (3 blocks in a row, 20 in total) aren't configurable; after a fallback, Claude Code prompts again.</li>
<li>Cloud sessions ignore <code>defaultMode: "bypassPermissions"</code> or <code>"dontAsk"</code> from settings files, so a checked-in repository setting can't start a cloud session in bypass mode.</li>
<li><b>Sandboxing:</b> the Bash sandbox is an OS-enforced limit on the files and network domains that shell commands can reach. It covers shell commands only; Claude's file tools, MCP servers and hooks run outside it. It runs on macOS, Linux and WSL2, not native Windows.</li>
</ul>` },
      { h: "Recent Claude Code changes (v2.1.349 to 2.1.353, December 2026)", html: "<ul><li><b>Auto mode</b> is now shown the block rules from your settings (<code>permissions.deny</code>, <code>autoMode.soft_deny</code>, <code>autoMode.hard_deny</code>) on every provider, so it runs into them less often.</li><li><b>Skills from MCP servers</b> are generally available: a server can provide skills alongside its tools (claude.ai connectors, servers you add, and servers from plugins).</li><li><code>disableAllHooks</code>, <code>disableSkillShellExecution</code> and <code>\"skipWebFetchPreflight\": false</code> in <b>user</b> settings now win over a project's <code>.claude/settings.json</code>, but not over <code>settings.local.json</code>.</li><li><code>mcp_tool</code> hooks can block the action they guard when their server's connection or session is lost. Set <code>\"onFailure\": \"continue\"</code> on the hook to let the action go ahead.</li><li>The default limit on subagents running at once rose from 20 to 64 (32 with 4 GB of memory or less). Set <code>CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS</code> to change it.</li></ul>" }
    ],
    example: { title: "Worked example", html: `<p>Goal: nightly dependency-update PRs. Configuration: headless with <code>dontAsk</code>; allow rules for the package manager, tests and file edits; deny rules for network commands other than the registry, and for <code>git push --force</code>; a PostToolUse hook runs tests after edits; a read-only reviewer subagent summarizes risk; a token scoped to creating PRs only.</p>` },
    inExam: `'No interactive prompts' plus 'only pre-approved commands' → <b>dontAsk</b> with allow rules. 'Explore without changing anything' → <b>plan</b>. 'Must always happen' → a <b>hook</b>. bypassPermissions only in an isolated sandbox.`,
    traps: [
      { t: "bypassPermissions in CI with secrets", d: "No protection against injection; meant only for isolated environments.", fix: "Use bypassPermissions only in an isolated, throwaway sandbox; in CI, use dontAsk with allow and deny lists." },
      { t: "auto = pre-approved", d: "In auto mode a classifier decides at runtime. That's different from security pre-approving each command.", fix: "Pre-approve with explicit allow rules; auto mode is a runtime classifier." },
      { t: "default in headless", d: "There's no human to answer prompts.", fix: "Use dontAsk with an allowlist for headless runs." },
      { t: "CLAUDE.md for must-happen rules", d: "Use hooks for deterministic behavior.", fix: "Use hooks for rules that must always run." },
      { t: "Sandbox = everything is contained", d: "The sandbox only wraps shell commands. File tools, MCP servers and hooks run outside it, so you still need permission rules for those.", fix: "Add permission rules for file tools, MCP servers and hooks, which run outside the sandbox." }
    ],
    rules: [
      ["Unattended run (CI, nightly), no prompts, only approved commands", "--permission-mode dontAsk with --allowedTools (allow rules) plus deny rules", "dontAsk denies anything that would prompt, so the run never waits for a human. Anthropic's documented CI setup: --permission-mode dontAsk --allowedTools \"Bash(npm test)\" \"Read\"."],
      ["Analyze or plan without modifying any files", "plan mode, or a subagent with read-only tools", "Plan mode blocks edits until you approve the plan."],
      ["A check must run after every edit (formatter, tests)", "A PostToolUse hook", "Hooks are deterministic; CLAUDE.md is advisory."],
      ["A dangerous action must be blocked (e.g. git push --force, a deploy command, writes to /infra/prod)", "A deny rule, or a PreToolUse hook that blocks the call", "Deny rules apply in every mode, including bypassPermissions."],
      ["A fully isolated, throwaway container or VM", "bypassPermissions is acceptable", "It has no protection against prompt injection, so only where nothing of value can be reached."],
      ["A CI runner holds secrets (deploy token) and someone proposes bypassPermissions", "Reject it; use dontAsk with allow and deny lists and a job-scoped token", "Bypass on a networked runner with secrets is the trap the docs warn about."],
      ["Headless run left in default mode", "Switch to dontAsk with an allowlist", "There's no human to answer prompts."],
      ["Long interactive task, fewer prompts wanted", "auto mode", "A classifier reviews each action at run time and blocks risky ones; it falls back to prompting after 3 blocks in a row or 20 in total."],
      ["Security assumes auto mode means commands were pre-approved", "Use explicit allow and deny rules for pre-approval", "In auto mode a classifier decides at run time."],
      ["Iterating on code you're watching", "acceptEdits", "Reads, file edits and common filesystem commands run without asking."],
      ["Structured output and a spend cap in print mode", "--output-format json with --json-schema, and --max-budget-usd", "Enforces the schema and caps spend in claude -p."],
      ["A specialized helper with its own context and restricted tools (read-only reviewer, test runner)", "A subagent defined in .claude/agents/ (name and description required; tools, model, permissionMode, maxTurns, etc. optional)", "Each runs in its own context with only the tools it needs."],
      ["The team assumes the Bash sandbox contains everything", "Add permission rules for file tools, MCP servers and hooks", "The sandbox covers shell commands only; the others run outside it."],
      ["A cloned repository's .claude/settings.json sets defaultMode to auto or bypassPermissions", "It is ignored", "A repo can't switch off your prompts; cloud sessions also ignore bypassPermissions or dontAsk from settings files."],
      ["The same harness is needed inside your own code", "The Agent SDK", "Same permission, hook and subagent concepts as Claude Code."],
      ["A rule must always be followed by Claude Code", "A hook or permission rule, not a CLAUDE.md line", "CLAUDE.md is advisory context."]
    ],
    terms: [
      ["Permission mode", "Claude Code's setting for which actions run without asking: default, acceptEdits, plan, auto, dontAsk, bypassPermissions."],
      ["Hook", "A command Claude Code runs at a lifecycle event, enabling deterministic checks and automation."],
      ["Headless mode", "Running Claude Code non-interactively (claude -p) for scripts and CI."],
      ["Claude Agent SDK", "Claude Code's agent harness as a library for building your own agents."],
      ["CI (continuous integration)", "Automated builds and tests that run on every code change. Claude Code runs headless (claude -p) or through the Agent SDK in CI."],
      ["SDK (software development kit)", "A library that wraps an API for one language, such as the Anthropic client SDKs or the Claude Agent SDK."]
    ],
    check: {
      q: "A team wants Claude Code to analyze a legacy repository and produce a migration plan; under no circumstances may it modify files during this phase. Configuration?",
      options: ["acceptEdits", "plan mode", "bypassPermissions in a container", "auto mode"],
      answer: 1,
      why: "Plan mode is for analysis and planning without modifications. The others allow edits."
    },
    more: [
      {
        q: "A nightly CI job runs claude -p to triage failing tests on a runner that holds a deploy token. The team wants no prompts, no deploys and no spending surprises. Which configuration fits the docs?",
        options: [
          "--permission-mode bypassPermissions so nothing blocks the run",
          "--permission-mode dontAsk with --allowedTools limited to reading and the test command, a deny rule for the deploy command, a --max-budget-usd cap, and a token scoped to the job",
          "--permission-mode auto so the classifier decides",
          "Default mode, and an instruction in CLAUDE.md not to deploy"
        ],
        answer: 1,
        why: "dontAsk denies anything not pre-approved, so the run never waits on a prompt. Deny rules hold in every mode, and the budget flag caps spend in print mode. Bypass mode on a runner with secrets is the trap the docs warn against, and CLAUDE.md isn't enforced."
      }
    ],
    exercise: {
      title: "CI agent config",
      minutes: 30,
      steps: [
        ["Write a settings file with allow and deny rules for a lint-fix task.", "Permission rules are tested.", "Explicit allow and deny lists."],
        ["Add a PostToolUse hook that runs the linter.", "Deterministic checks.", "The hook fires after edits."],
        ["Run claude -p in dontAsk mode with JSON output.", "Headless operation.", "No prompts; disallowed actions denied."]
      ]
    },
    sources: [
      ["Permission modes", "https://code.claude.com/docs/en/permission-modes"],
      ["Configure permissions", "https://code.claude.com/docs/en/permissions"],
      ["Hooks reference", "https://code.claude.com/docs/en/hooks"],
      ["Hooks guide", "https://code.claude.com/docs/en/hooks-guide"],
      ["Subagents", "https://code.claude.com/docs/en/sub-agents"],
      ["Run Claude Code programmatically (headless)", "https://code.claude.com/docs/en/headless"],
      ["Agent SDK overview", "https://code.claude.com/docs/en/agent-sdk/overview"],
      ["Claude Code GitHub Actions", "https://code.claude.com/docs/en/github-actions"],
      ["Claude Academy: Claude Code in Action", "https://academy.claude.com/courses/claude-code-in-action"],
      ["Configure the sandboxed Bash tool", "https://code.claude.com/docs/en/sandboxing"],
      ["CLI reference", "https://code.claude.com/docs/en/cli-reference"],
      ["Claude Code changelog","https://code.claude.com/docs/en/changelog"]
    ]
  },
  {
    id: "7.3",
    domain: 7,
    title: "Accountability for AI-Generated Code",
    objective: "Analyzing the review and accountability process of a team adopting AI-assisted development, and identifying the control that preserves human ownership of AI-generated code.",
    intro: `AI tools multiply code output; review capacity and ownership don't scale automatically. Identify the control that keeps a <b>named human accountable</b> for every change that merges.`,
    know: [
      { h: "Controls that preserve ownership", html: `<ul><li><b>Named author accountability:</b> the developer who prompted the change owns it as if they had written it.</li><li><b>Required human approval</b> via branch protection and CODEOWNERS, especially for sensitive paths (authentication, payments, infrastructure).</li><li><b>Reviewable PR size:</b> split large AI-generated changes so review is real.</li><li><b>Automated gates</b> (tests, static analysis, security scans) in CI to support, not replace, review.</li><li><b>Transparency:</b> mark AI involvement (e.g. co-author trailers). This helps auditing but isn't accountability by itself.</li></ul>` },
      { h: "What doesn't preserve ownership", html: `<ul><li>AI reviewers approving AI-written code with no human approval.</li><li>Rubber-stamp reviews of huge PRs.</li><li>Attribution alone.</li><li>Banning the tools: this loses the productivity and pushes use underground.</li></ul>` },
      { h: "What Claude's own review tools do and don't do (Claude Code docs)", html: `<ul>
<li><b>Code Review</b> (Team and Enterprise) runs several agents on a pull request, verifies the findings against the code, and posts inline comments ranked by severity plus a check run. By itself it doesn't approve or block the pull request, and the docs warn that a review with no findings doesn't mean the code is error-free or secure.</li>
<li>Its instructions (<code>REVIEW.md</code>) are read from the base or default branch, never from the pull request's own changes, so a PR can't rewrite its own review rules. It isn't available with ZDR or the HIPAA configuration.</li>
<li>The <b>GitHub Action</b> only starts for users with write access on issue and PR events, and rejects bot actors unless they're listed in <code>allowed_bots</code>. The docs say to store keys as GitHub Secrets, grant the workflow only the permissions it needs, and review Claude's changes before merging.</li>
</ul>` },
      { h: "Verification checklist and support (official prep course)", html: `<ul>
<li>AI-generated code passes a team checklist covering correctness, security, maintainability and human understanding. Automate what you can with tests and evals.</li>
<li>Adoption fails in two common ways: lumpy adoption (a few heavy users) and stalling at basic chat.</li>
<li>For support, map symptom to cause to check. Quality drops with no code change: model, prompt or retrieval drift. Latency: context growth, a slow tool or cache misses. Intermittent tool failures: auth, rate limits or unhandled errors. Rising cost: model tier creep or a caching regression. Capture these in runbooks with escalation paths.</li>
</ul>` }
    ],
    example: { title: "Worked example", html: `<p>A fintech's AI-assisted PRs grew 3× and an injection flaw shipped in payments code. Controls: CODEOWNERS requires a payments engineer's approval; PRs over 400 lines must be split; SAST is mandatory in CI; the author must explain the change in the PR description. AI review bots stay as an extra signal only.</p>` },
    inExam: `Choose the control that puts a <b>specific, qualified human</b> in the approval path, not one that adds AI review, labels, or bans.`,
    traps: [
      { t: "AI approving AI", d: "Doesn't create human ownership.", fix: "Require a named, qualified human approval; AI review is one input." },
      { t: "Attribution as accountability", d: "Visibility, not responsibility.", fix: "Make attribution an audit aid and keep a required human approver." },
      { t: "Banning AI", d: "Breaks the productivity constraint.", fix: "Keep the tools and add ownership controls (CODEOWNERS, branch protection, PR size limits)." },
      { t: "Merging code nobody can explain", d: "Human understanding is a checklist item; passing tests isn't enough.", fix: "Require the author to explain the change; merge only code a human understands." }
    ],
    rules: [
      ["Ownership is unclear after an AI-assisted incident, or sensitive changes merge without expert review", "Named author accountability plus required qualified approval (CODEOWNERS and branch protection on sensitive paths)", "It puts a specific, qualified human in the approval path while keeping the productivity gains."],
      ["Reviews have become rubber stamps on huge AI-generated PRs", "Enforce a reviewable PR size (split large changes); automated gates support review", "Review is only real when the change is reviewable."],
      ["Proposal: 'AI review found no issues' is enough to merge", "Keep a required human approval; treat the AI review as one input", "The docs say Code Review doesn't approve or block on its own, and no findings doesn't mean the code is error-free or secure."],
      ["Proposal: mark AI involvement (co-author trailers) as the accountability control", "Keep it for auditing, but require named-human approval", "Attribution is visibility, not responsibility."],
      ["Proposal: ban AI coding tools after an incident", "Reject it; add ownership controls instead", "Banning breaks the productivity constraint and pushes use underground."],
      ["Code passes tests but nobody can explain it", "Don't merge; human understanding is a checklist item", "The team checklist covers correctness, security, maintainability and human understanding."],
      ["Supporting checks in CI", "Tests, static analysis (SAST) and security scans as mandatory gates", "They support review; they don't replace it."],
      ["A PR tries to change the review rules it is reviewed against", "Not possible: Code Review reads REVIEW.md from the base or default branch", "A PR can't rewrite its own review rules."],
      ["Code Review under ZDR or the HIPAA configuration", "Not available", "Check eligibility before relying on it."],
      ["Securing the Claude GitHub Action", "Store keys as GitHub Secrets, grant the workflow only the permissions it needs, review Claude's changes before merging", "The Action only starts for users with write access, and rejects bots unless listed in allowed_bots."],
      ["Quality drops with no code change", "Look for model, prompt or retrieval drift", "The prep course's symptom-to-cause map."],
      ["Latency rises", "Check context growth, a slow tool or cache misses", "The same symptom-to-cause map."],
      ["Intermittent tool failures", "Check auth, rate limits or unhandled errors", "The same symptom-to-cause map."],
      ["Cost rises", "Check model-tier creep or a caching regression", "The same symptom-to-cause map."],
      ["Adoption is lumpy (a few heavy users) or stalls at basic chat", "Target enablement at those failure modes; capture fixes in runbooks with escalation paths", "These are the two common adoption failures the prep course names."]
    ],
    terms: [
      ["CODEOWNERS", "A repository file assigning required reviewers to paths."],
      ["Branch protection", "Repository rules requiring reviews or checks before merging."],
      ["Human ownership", "A named person accountable for the correctness and consequences of merged code."]
    ],
    check: {
      q: "After adopting Claude Code, a team's infra changes are merged by whoever is online, often without infra expertise. Which control best preserves ownership?",
      options: ["An AI bot must approve infra PRs", "CODEOWNERS for infra paths with branch protection requiring an infra owner's approval", "Add 'AI-generated' labels", "Ban Claude Code for infra"],
      answer: 1,
      why: "It puts a qualified, named human in the required approval path for the sensitive area while keeping the productivity gains."
    },
    more: [
      {
        q: "A team enables Code Review and proposes making 'Claude Code Review found no issues' enough to merge, with no human approval, to speed up delivery. What should the architect say?",
        options: [
          "Approve it: the review verifies its findings, so no findings means the code is safe",
          "Keep a required human approval (branch protection and CODEOWNERS for sensitive paths) and treat the AI review as one input; the docs say no findings doesn't mean the code is error-free",
          "Turn off Code Review because it can miss bugs",
          "Require the PR author to add a co-author trailer instead"
        ],
        answer: 1,
        why: "The docs state the review doesn't approve or block on its own and may miss issues. Accountability stays with a named human approver. Banning the tool loses its value, and attribution isn't approval."
      }
    ],
    exercise: {
      title: "Ownership controls",
      minutes: 15,
      steps: [
        ["List your repository's sensitive paths.", "Ownership matters most there.", "A path list."],
        ["Write CODEOWNERS entries and branch-protection rules for them.", "Required qualified approval.", "Rules ready to apply."],
        ["Set a PR size guideline and CI gates.", "Make review meaningful.", "A policy note."]
      ]
    },
    sources: [
      ["Claude Code security", "https://code.claude.com/docs/en/security"],
      ["Code Review (Claude Code)", "https://code.claude.com/docs/en/code-review"],
      ["Claude Code GitHub Actions", "https://code.claude.com/docs/en/github-actions"],
      ["Settings (Claude Code)", "https://code.claude.com/docs/en/settings"],
      ["Official prep course: Team Enablement & Operational Productivity", "https://anthropic-partners.skilljar.com/path/claude-certified-architect-professional/developer-productivity-enablement"]
    ]
  }
);
