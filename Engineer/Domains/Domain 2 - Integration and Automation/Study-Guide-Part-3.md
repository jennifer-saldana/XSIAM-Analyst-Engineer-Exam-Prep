[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Study Guide - Domain 2: Integration and Automation (Part 3 of 3)

**Docs snapshot: fetched 2026-12-08.** Tags: **[V]** verified in a fetched page, **[K]** product knowledge to confirm. Previous: [Study-Guide-Part-2](Study-Guide-Part-2.md).

---

## 2.4 Manage automation workflow

Datasheet wording: *Manage automation workflow: Plan, Playbook tasks, Customize, Debug*.

### What it is
The end-to-end lifecycle of automation content: decide what to automate, build playbooks from task-library objects, shape data with filters, transformers and context, trigger them with rules or jobs, and test and troubleshoot them. The docs frame this as a four-step **development checklist: Plan, Build, Customize, Test** [V].

### Why it matters
It is the output of the whole domain. Data and integrations only pay off if automation is reliable, bounded and observable.

### When it is used
Building response for new detections, tuning slow playbooks, handing content from dev to production, and investigating failed runs.

### Where it is configured (UI path)
- Playbooks: Investigation & Response -> Automation -> Playbooks (Org Playbooks list vs Playbook Catalog) [V].
- Automation rules: Investigation & Response -> Automation -> Automation Rules [V].
- Scripts: Investigation & Response -> Automation -> Scripts [V].
- Jobs: Investigation & Response -> Automation -> Jobs [V].
- Automation Exclusion Center: Settings -> Configurations -> Automation -> Automation Exclusion Center [V].
- XQL Search for playbook datasets: Investigation & Response -> XQL Search [V].

### How it interacts with other components
Integrations (2.2) supply commands; Marketplace (2.3) supplies playbooks and scripts; datasets (2.1) hold the evidence; correlation rules create issues; automation rules attach playbooks; the Exclusion Center can veto remediation [V].

### Procedure (key settings)
See 2.4.1 to 2.4.4 below. Scope summary:

| Sub-objective | Question it answers |
|---|---|
| 2.4.1 Plan | What should be automated and when is the case remediated? |
| 2.4.2 Playbook tasks | Which task types and settings implement each step? |
| 2.4.3 Customize | How do I shape data, extend context, extract indicators, loop? |
| 2.4.4 Debug | How do I test, step through and monitor? |

### Best practices
Follow the checklist order; keep playbooks modular (sub-playbooks beyond about 30 tasks); monitor with XQL datasets [V].

### Common mistakes
Building before planning; editing adopted system playbooks in place; skipping tests because "it is only enrichment" [K].

### Troubleshooting
Start with the playbook run and task datasets, then the War Room and Work Plan, then integration instance health [V].

### Operational considerations
Automated execution is system-run and not restricted by the user's object-level access; the management audit log records playbook and rule changes [V].

### Real-world example
A phishing playbook: detect, identify, analyse, remediate [V: example flow in the planning page]. The same pattern fits other use cases.

### Exam focus
Which lifecycle step a task belongs to; which tool answers a debug question.

### Memory aid
**P-B-C-T**: Plan, Build, Customize, Test.

### Related objectives
[2.2](Study-Guide-Part-2.md#22-configure-automation-and-feed-integrations) | [2.3](Study-Guide-Part-2.md#23-implement-and-maintain-marketplace-content-packs)

---

## 2.4.1 Plan

### What it is
Defining the automation before building it. The planning page asks you to consider what to automate, where manual decisions are needed, how time-sensitive the work is, and when the case counts as remediated [V]. The phishing example flows through detection, identification, analysis and remediation [V].

### Why it matters
Poorly scoped playbooks become large, brittle and impossible to debug. Planning also decides triggers, permissions, execution priority and where human approvals sit.

### When it is used
Before creating any playbook, automation rule or job; and when deciding whether to adopt a catalog playbook, duplicate it, or build new.

### Where it is configured (UI path)
Planning is mostly off-platform (diagrams, runbooks). In the product you choose between **Org Playbooks** and the **Playbook Catalog** (adopt) [V], and set triggers in playbook settings [V].

### How it interacts with other components
- **Automation rules** choose which playbook runs when an issue is created: Medium+ severity issues plus Low-severity Analytics and ABIOC issues tagged Identity or Cloud; evaluated in order, first match runs; only on initial ingestion; execution priority Critical, High, Medium (default), Low; manual runs and jobs bypass the priority queue [V].
- **Jobs** run time-based or feed-delta playbooks [V].
- **Quick Actions** cover single-command needs [V].
- **Automation Exclusion Center** protects critical assets from automated remediation; plan overrides (`override-policy`) and who may use them [V].
- RBAC: Scripts enabled -> Playbooks enabled -> Cases and Issues View or View/Edit; Edit Public Playbooks for system playbooks; pick only playbooks you can view [V].

### Procedure (key settings)
1. **Define the use case** and success condition (when is it remediated?).
2. **Map the flow**: automated steps, manual decision points, approvals, time limits.
3. **Check content**: Marketplace pack and integrations available? Catalog playbook to adopt?
4. **Decide the trigger**: automation rule, job, manual, sub-playbook only (leave triggers empty) [V].
5. **Decide risk controls**: Exclusion Center policies, manual approval tasks, Quiet Mode usage.
6. **Define data**: inputs, outputs, context keys, lists needed.
7. **Define test data**: mock issue or existing issue [V].

Development checklist [V]: 1 Plan, 2 Build, 3 Customize, 4 Test.

### Best practices
- Break large playbooks (over 30 tasks) into sub-playbooks [V].
- Reuse existing playbooks and sub-playbooks [V: adopt/duplicate].
- Name tasks clearly; plan inputs in PascalCase [V].
- Plan for failure paths (retries, continue on error) [V].
- Choose quiet mode for job-based enrichment where no history is needed [V].

### Common mistakes
- Trying to edit an adopted (locked) system playbook in place: Duplicate or detach instead [V].
- Expecting an automation rule to fire on later updates (only initial ingestion) [V].
- Planning two rules for the same issue and expecting both to run (first match wins; one playbook or Quick Action per issue) [V].
- Assuming jobs and manual runs honour the priority queue (they bypass it) [V].

### Troubleshooting
Playbook never starts: check the rule order, severity eligibility, playbook enabled state (disabled playbooks do not run) and that the playbook is selectable by the rule owner [V].

### Operational considerations
- Playbooks are enabled by default; disabling stops them running [V].
- Version via "Save version for current Playbook" with a commit message; restore from version history [V].
- Concurrent editing: first editor wins, others get View Mode; unlocking needs View/Edit and Unlock [V].
- Autonomous playbooks cannot be edited, duplicated or promoted [V].

### Real-world example
Plan for a credential-theft detection: auto-enrich the user (identity integration), check Okta sessions, ask an analyst to approve disabling the account, then disable via a Quick Action - but Exclusion Center policy protects executive accounts so the playbook falls to a manual task [V pattern; K scenario].

### Exam focus
The four checklist steps; automation rule semantics; adopt vs duplicate vs detach; when to use job, rule, Quick Action.

### Memory aid
**"WHAT-WHEN-WHO-DONE"**: what to automate, when manual, who approves, done condition.

### Related objectives
[2.4.2](#242-playbook-tasks) | [2.2 Jobs](Study-Guide-Part-2.md#22-configure-automation-and-feed-integrations) | [Domain 4](../Domain%204%20-%20Maintenance%20and%20Troubleshooting/Domain-Overview.md)

---

## 2.4.2 Playbook tasks

### What it is
Tasks are the building blocks created from the **Task Library**: AI Prompts, Commands & Scripts, Playbooks (sub-playbooks), Manual Tasks, Header, and Blank Task [V].

| Task type | Purpose [V] |
|---|---|
| **Standard** | Runs a script or command, or is manual |
| **Conditional** | Branches. Variants: Built-in, Manual, Ask, Choose script |
| **Data collection** | Multi-question survey |
| **Ask** (conditional) | Single-question survey; first response wins |
| **Section header** | Organises the Work Plan |
| **Sub-playbook** | Runs another playbook; supports loops |
| **AI Prompt** | Prompt-based task; default timeout 10 s (504 `DEADLINE_EXCEEDED` -> raise "Execution timeout (seconds)" on Advanced tab) |

### Why it matters
Task type and settings determine error behaviour, branching, human interaction, runtime and cost.

### When it is used
Every playbook. Choose by what the step needs: machine action, decision, human input, grouping or reuse.

### Where it is configured (UI path)
Playbook editor -> add task from Task Library -> task pane tabs (Inputs, Outputs, Mapping, Advanced, On Error where available). Playbook settings (Triggers, Inputs/Outputs, Quiet Mode) from the playbook settings panel [V].

### How it interacts with other components
- Commands come from integration instances; scripts from the Scripts library (JavaScript, Python, PowerShell) [V].
- Standard and conditional tasks with scripts use **Inputs, Outputs, Mapping**; "Switch to credentials" is hidden when Credentials permission is None [V].
- Sub-playbook loops use the sub-playbook's context to calculate values [V].
- The Exclusion Center adds a **Policy** tab in the task pane for remediation commands (admins only by default) [V].

### Procedure (key settings)

**Playbook settings** [V]
- **Triggers**: leave empty for sub-playbook-only or manual-only use.
- Inputs and outputs grouped; **Quiet Mode** = no inputs or outputs saved, no indicator extraction, no task indexing (context data remains).
- Modifying system playbooks needs **Edit Public Playbooks**. Adopted system playbooks are locked: Duplicate (custom copy) or Edit Playbook (detach).

**Script error handling** [V] (Standard or Conditional with a script)
- Options: **Stop**, **Continue**, **Continue on error path**.
- **On Error** tab: Number of retries and retry interval.
- Use the `GetErrorsFromEntry` script (Common Scripts); errors appear in context at `task.id.error`.
- Built-in, Manual and Ask conditional tasks have retries but no Error Handling option.
- Retries do not cover Data Collection email delivery errors.

**Sub-playbooks and loops** [V]
- Loop options: None (default), Built-in (Exit when / operator / Max iterations / Sleep), For each input, Choose Loop automation.
- Max loops default 100.
- Without a loop, an array passed to a sub-playbook runs once with the whole array.

**Polling and timeouts**: use polling for long operations [V]; the Advanced tab timeout fields (and polling settings) were not fetched in detail [K].

**Scripts and commands**
- Docker image of a script/integration can be changed on the script's ADVANCED tab or integration settings (duplicate the OOTB integration first). Default registry is the `demisto` registry; private registry pull supported [V].

### Best practices
- Use `ignore-case`, the `in` filter rather than `equals` or `contains`, and "exists" vs "is equal to" appropriately [V].
- Tasks read from context, not directly from the previous task [V].
- Avoid running multiple `Set` or `SetAndHandleEmpty` tasks on the same key concurrently (race conditions) [V].
- Use the latest content versions; the yellow triangle marks deprecated tasks [V].
- Remove unused tasks; use loops only for paired data [V].
- Use `closeInvestigation` in parent playbooks [V].

### Common mistakes
- Using Continue when the downstream task depends on the failed output [K].
- Expecting retries to resend a failed Data Collection email [V].
- Setting a loop on a sub-playbook and forgetting the Max iterations/exit condition [V].
- Using Standard where Conditional is needed, leaving branches unhandled [K].
- Assuming Ask gathers many answers (it is single question, first response wins) [V].

### Troubleshooting
- Task failed: open the task in Work Plan; check `task.id.error` in context [V].
- Slow task: `playbook_tasks` `duration` (includes manual waits) [V].
- AI prompt timeouts: raise execution timeout [V].
- Task skipped unexpectedly: `skipped_cause_silent`, `skipped_because_missing_content` fields [V].

### Operational considerations
- Disabled or missing content leads to skipped tasks (`skipped_because_missing_content`) [V field name].
- Pack updates may change commands under a running playbook [V].
- Autonomous playbooks are system-run and uneditable [V].

### Real-world example
A containment playbook has: header "Enrich", sub-playbook "IP Enrichment" looping over IPs (For each input), conditional "Is internal?", Ask task "Approve isolate?", standard task Quick Action isolate with On Error retries 2 and continue on error path to a manual task.

### Exam focus
Pick task type from description; error handling options; quiet mode effects; loop defaults; Ask vs Data collection.

### Memory aid
**"S-C-D-H-P-A"**: Standard, Conditional, Data collection, Header, Playbook (sub), AI. Error handling: **S-C-P** (Stop, Continue, error Path).

### Related objectives
[2.4.1](#241-plan) | [2.4.3](#243-customize) | [2.4.4](#244-debug) | [2.2 integrations](Study-Guide-Part-2.md#22-configure-automation-and-feed-integrations)

---

## 2.4.3 Customize

### What it is
Adapting playbook inputs, data and behaviour to your environment: filters and transformers, extending context, indicator extraction, issue field updates, lists, loops, scripts and Docker image changes, and keeping custom content separate from system content [V].

### Why it matters
Integrations return raw JSON. Customisation is how you turn it into the exact value a task needs without writing a script for everything.

### When it is used
Whenever task input must be derived (first IP, lower-cased user, only High severity), data must be stored under specific context keys, or content must be tailored to your tenant.

### Where it is configured (UI path)
- Filters and transformers: the curly-brace context button in a field -> Filters and Transformers -> Get / Filter / Transformer; Test [V].
- Extend Context and Extract Indicators: task **Advanced** tab [V].
- Lists: Lists page of the automation area (exact menu path [K]; edit needs Cases & Issues View/Edit; read needs Scripts View) [V].
- Scripts: Investigation & Response -> Automation -> Scripts [V].
- Docker image: script ADVANCED tab or integration settings [V].

### How it interacts with other components
- Context data is per issue/case; Playground is a non-production investigation [V].
- Lists are accessed as `${lists.<name>}`; max 209,715 characters [V].
- Indicator extraction feeds TIM and enrichment [V].
- Custom filters and transformers extend the built-in set [V: page exists].
- Detaching or duplicating a system playbook is a form of customisation with maintenance cost (Objective 2.3) [V].

### Procedure (key settings)

**Filters and transformers** [V]: choose the Get source, add Filter then Transformer steps in order, Test to see the output before saving.

**Extend Context** [V]: Advanced tab; run the command with `raw-response=true` first to see the raw structure, then define the output keys you want to store.

**Extract Indicators** [V]: Advanced tab; Indicator Extraction mode default **None**; modes None, Inline and others. Extract only when needed.

**Update issue fields** with playbook tasks [V: page exists]. **Custom filters and transformers**: created as scripts [V: page exists; K for implementation detail].

**Sub-playbook loops** [V]: Built-in loop (Exit when, operator, Max iterations, Sleep), For each input, Choose Loop automation; default max 100.

**Docker image change** [V]: duplicate the OOTB integration/script, set a different image on the ADVANCED tab; default registry `demisto`; private registry supported; engines connect to image registries for private pulls.

**Detach vs duplicate** [V]: detach keeps the name but loses updates; duplicate creates a custom copy; re-attaching overwrites edits.

### Best practices
- Define output sub-keys; avoid DT (dt expressions) in Get inputs [V].
- Use the context path, not hard-coded values; keep configuration in lists [V].
- Restrict lists (default is all users read/edit) [V].
- Use quiet mode where history is unnecessary [V].
- Prefer filters/transformers to custom scripts when possible [K].
- Keep a customisation register for detached/duplicated content [K].

### Common mistakes
- Extending context without checking the raw response [V].
- Turning on extraction for every task, slowing playbooks [V].
- Storing secrets in lists (default access too broad) [V rationale; K policy].
- Using filters or transformers in debugger overrides: not supported [V].
- Editing in place and losing changes on re-attach [V].

### Troubleshooting
- Empty value: check the context path in the debugger; run the command with raw response [V].
- Filter returns nothing: case sensitivity or `equals` vs `in` [V].
- Race condition: parallel Set tasks to the same key [V].
- Loop never exits: Exit when or Max iterations [V].

### Operational considerations
- Lists are not carried by push/pull; export separately [V].
- Docker images for community-supported packs update automatically; test before production [V].
- Custom content is excluded from pack updates [V].

### Real-world example
A playbook needs the first public IP from an alert. A Get on `alert.ips` with a Filter (`in` operator on RFC1918 negation) and a Transformer "first" yields the value; Extend Context stores `Enrichment.IP`; the list `${lists.ProtectedSubnets}` holds the subnets so the logic is changed without editing the playbook.

### Exam focus
Where each customisation lives (Advanced tab vs context button vs lists); list limit; extraction default; detach/duplicate effects.

### Memory aid
**"G-F-T"**: Get, Filter, Transform - then Test. **"R-E-X"**: Raw first, Extend, eXtract only if needed.

### Related objectives
[2.3](Study-Guide-Part-2.md#23-implement-and-maintain-marketplace-content-packs) | [2.4.2](#242-playbook-tasks) | [2.4.4](#244-debug)

---

## 2.4.4 Debug

### What it is
Testing and troubleshooting playbooks using the **playbook debugger**, performance tooling and XQL datasets.

### Why it matters
Automation runs unattended; failures and slowness must be visible. The datasheet lists Debug explicitly.

### When it is used
During build (before enabling), after content updates, and when runs fail, loop, or run slowly.

### Where it is configured (UI path)
- Debugger: playbook editor -> test/debug [V].
- Datasets: Investigation & Response -> XQL Search (`playbook_runs`, `playbook_tasks`, `scripts_and_commands_metrics`) [V].
- CLI: `!getInvPlaybookMetaData incidentId=<id> minSize=<n>` from the Case War Room [V].
- Dashboard: "Troubleshooting Playbooks" [V].

### How it interacts with other components
- The debugger uses real integrations: tasks execute for real, including list changes [V].
- It runs with the user's permissions; breakpoints, skips and overrides apply only to your session [V].
- Datasets exclude Playground and debug-mode runs [V].
- The Playground is a non-production investigation [V].

### Procedure (key settings)

**Debugger** [V]
1. Pick test data: **New Mock Issue** (default, empty) or **Existing Issue** (last 50, plus issues you own, joined or participated in; original data unchanged).
2. Set **breakpoints** (conditional or unconditional). They do not apply to manual tasks; parallel tasks already running continue.
3. Set **overrides**: inputs (plain text only) and outputs (value, array or JSON). Filters/transformers cannot be used in overrides.
4. **Skip** tasks (override output if needed; for a conditional task choose the branch).
5. Run. At a breakpoint: "Run automation now" or "Complete Manually"; sub-playbook: "Run playbook now"; conditional: choose a branch (default `else`).
6. Run or Stop resets the context.
- `parentIncidentFields` is not supported. Identical sub-playbooks share debugger settings; settings inside a loop apply every iteration.

**Performance troubleshooting** [V]: `playbook_tasks`, `playbook_runs`, `scripts_and_commands_metrics`; `!getInvPlaybookMetaData`; Troubleshooting Playbooks dashboard.

**Key dataset fields** [V]
- `playbook_runs`: `playbook_name`, `playbook_id`, `playbook_status` (never "running"), `start_date`, `finish_time`, `run_time`, `net_duration` (ms, excluding waits), `is_sub_playbook`, `parent_playbooks`, `quiet_mode`, `entity_id`, `incident_id`.
- `playbook_tasks`: `task_name`, `task_status`, `retry_count`, `continue_on_error`, `duration` (includes manual waits), `script_name`, `script_id`, `is_command`, `is_loop`, `loop_iterations`, `conditional_path`, `errors`, `skipped_cause_silent`, `skipped_because_missing_content`.
- `scripts_and_commands_metrics`: `name`, `brand`, `instance`, `is_error`, `duration`, `num_api_calls`, `api_response_type`, `errors`, `trigger_by_type`.
- Docs example queries (failed runs, slowest playbooks, slowest tasks, most-used scripts) are reproduced in [XQL-Examples](XQL-Examples.md). The docs label a computed average `avg_ms` while the field table says `run_time` and `duration` are in seconds; treat units as **[K]** and confirm on your tenant.

**Integration-side debugging** [V]: Troubleshooting Instances dashboard, Test, Run Test & Download Debug Log, verbose/debug logging; 401 = credentials/tokens/API settings.

### Best practices
- Debug on a mock or copied issue; remember tasks are live [V].
- Add breakpoints before destructive tasks [K].
- Use dataset queries to find the slowest tasks and most-failing scripts, then fix those first [V].
- Set up `playbook_runs` failure monitoring (dashboard or scheduled query) [K for scheduling].
- Test integrations in dev when upgrading the vendor product [V].

### Common mistakes
- Treating debugger tasks as simulated (list changes are real) [V].
- Expecting breakpoints on manual tasks [V].
- Using filters/transformers in overrides [V].
- Searching `playbook_runs` for status "running" [V].
- Expecting Playground or debug runs to appear in datasets [V].
- Mixing up `duration` (includes manual waits) and `net_duration` (excludes waits, ms) [V].

### Troubleshooting

| Symptom | First check |
|---|---|
| Playbook did not run | Rule order, severity, enabled flag, trigger fields [V] |
| Run failed | `playbook_runs` failed filter, then `playbook_tasks` `errors` [V] |
| Playbook slow | Slowest tasks query; manual waits inflate `duration` [V] |
| Job stuck "Running" | Missing `closeInvestigation` [V] |
| AI prompt 504 | Raise execution timeout [V] |
| Engine task fails with import errors | Docker not used on the engine [V] |

### Operational considerations
Datasets exclude debug runs, so production health cannot be inferred from test runs [V]. The management audit log records playbook and rule changes [V].

### Real-world example
A phishing playbook "sometimes takes hours". The `playbook_tasks` slowest-task query shows an Ask task with 6-hour `duration` (manual wait), not a script problem. `net_duration` on `playbook_runs` stays small. Conclusion: no performance fault; change the SLA/timer design instead.

### Exam focus
Debugger capabilities and limits; which dataset answers which question; first diagnostic step; units caveat.

### Memory aid
**"B-O-S"**: Breakpoint, Override, Skip. **"R-T-S"**: Runs, Tasks, Scripts-and-commands datasets.

### Related objectives
[2.4.2](#242-playbook-tasks) | [2.4.3](#243-customize) | [XQL-Examples](XQL-Examples.md) | [Domain 4](../Domain%204%20-%20Maintenance%20and%20Troubleshooting/Domain-Overview.md)

---

Return to [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)
