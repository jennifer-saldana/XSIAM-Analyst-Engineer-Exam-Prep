# Palo Alto Networks Certified XSIAM Analyst — Study Guide
# DOMAIN 3: Automation and Playbooks (15%)

> **Written for:** a candidate with limited XSIAM experience who has about one week to prepare.
> Blueprint source: *XSIAM Analyst Datasheet, August 2025*. Domain 3 covers 3.1 (use playbooks for automated incident response), 3.2 (playbook components: 3.2.1 task types, 3.2.2 sub-playbooks, 3.2.3 error handling) and 3.3 (the purpose of the playground).

---

## 0. READ THIS FIRST

### 0.1 How this folder is organised

| File | Content |
|---|---|
| `00_Read_First_and_3.1_...` (this file) | Orientation, source confidence, vocabulary, the automation big picture, **3.1** |
| `01_3.2_Playbook_Components.md` | **3.2.1** task types, **3.2.2** sub-playbooks, **3.2.3** error handling, plus inputs/outputs/context/DT syntax |
| `02_3.3_The_Playground.md` | **3.3** the playground, plus integrations vs scripts vs commands |
| `Knowledge_Checks_Easy_Medium.md` | 10 easy and 10 medium questions with full explanations |
| `Knowledge_Checks_Hard.md` | 10 hard scenario questions |
| `Final_Review_Sheet.md` | Top 25 facts, top 10 traps, confused concepts, cram cheat sheet |

**One-week plan for this domain (it is 15% of the exam, so about 1 day of focus):** read this file and file 01 on the first pass, read file 02, do the Easy/Medium questions, then the Hard questions, then reread the Final Review Sheet. If you have a lab tenant, do the "Click-through checklist" in section 0.6 once. It is worth more than rereading.

### 0.2 Source confidence: what was verified and what was not

Your original instructions said official Palo Alto Networks documentation is the source of truth. This guide uses two tags, as in Domain 1:

* **[V] Verified.** Checked against the current Cortex XSIAM documentation (cortex-docs.paloaltonetworks.com) while writing this guide.
* **[K] Product knowledge.** Taken from my general knowledge of Cortex XSIAM, Cortex XSOAR and the Cortex platform. I could not load the exact documentation page. Treat as "very likely right; confirm in a tenant or the docs before the exam."

**Pages I could verify this session:**
* *Use the Work Plan in an investigation* (task types, task states and icons, skip, failure behavior, ad-hoc tasks)
* *Run an automation on an issue*
* *Create an automation rule*
* *Quick Actions*
* *Automations* (overview), *Playbooks* (overview and RBAC order), *Access to playbooks*
* *Scripts* (overview)
* *Playbook capabilities* (short page; its "Task types and flow control" and "Error handling" headings were empty)
* *Use the Cortex XSIAM interface* (the navigation menu, fetched in the Domain 1 session)

**What I could NOT load:** the detailed pages for playbook task settings, sub-playbook looping, error-handling settings, the playbook debugger, and the **Playground** page itself. Guessed paths returned "Page Not Found". So:

> **Task-level settings (retries, timeouts, "continue on error" wording, loop settings, quiet mode) and everything about the playground's internals are [K].** The *concepts* are stable across Cortex XSOAR/XSIAM, but exact button and field labels vary by version. Open a playbook in your tenant and look at the **Advanced** tab of a task once before the exam.

### 0.3 Naming: incident/alert vs case/issue

The datasheet says *incident* and *alert*. The current docs and UI say **case** and **issue** [V: the Work Plan page says "playbook running on an issue"; automation rules trigger on "Issue is created"]. Treat them as the same. Because the datasheet is the blueprint, expect exam text to say "incident". Older XSOAR-style material says "incident" and "War Room" for the investigation workspace.

### 0.4 The automation big picture

Everything in Domain 3 sits on one pipeline. Learn it once.

```
 ISSUE (alert) created
        │
        ▼
 AUTOMATION RULE  (WHEN issue is created → IF criteria match → THEN run ...)   [V]
        │                     │                         │
        │                     │                         └── a Quick Action (one command)
        │                     └── or an agent (preview) [V]
        ▼
   PLAYBOOK  = series of tasks in a predefined flow [V]
        │
        ├── Standard task ────► runs a command (integration) or script
        ├── Conditional task ─► decision diamond (branches)
        ├── Manual task ──────► waits for an analyst
        ├── Data collection ──► sends a form, waits for answers
        ├── Sub-playbook task ► runs another playbook
        └── Section header ───► organises the layout (no action)
        │
        ▼
  WORK PLAN (visual run of the playbook on the issue)  +  WAR ROOM (record of commands and task output)   [V]
        │
        ▼
  CONTEXT DATA (JSON store of all outputs) feeds the next tasks
```

**Where does the playground fit?** It is *not* in this pipeline. It is a **sandbox outside any real issue** where you test commands, scripts and playbook logic safely (3.3).

### 0.5 Key vocabulary map (quick glossary before you start)

| Term | One-line meaning |
|---|---|
| **Automation** | Umbrella term: rules, playbooks, scripts, jobs, Quick Actions, agents [V] |
| **Playbook** | A series of tasks that run in a predefined flow [V] |
| **Task** | One step in a playbook |
| **Work Plan** | The visual representation of the playbook running on an issue; where you monitor and add ad-hoc tasks [V] |
| **War Room** | The per-issue record of commands, task results and analyst notes; where you also type commands [V: "Quick Actions appear in the War Room"] |
| **Playground** | A sandbox workspace not tied to a real issue, used for testing [V it exists in the nav menu; details K] |
| **Context data** | The JSON store that holds outputs from commands/tasks for the run [K] |
| **Integration** | A connector to an external product that exposes commands (VirusTotal, Slack, ServiceNow...) [K] |
| **Script** | An individual code entity (Python, PowerShell, JavaScript) that does one job; run in a playbook or from the CLI [V] |
| **Command** | A callable action, usually exposed by an integration, run as `!command` [K] |
| **Quick Action** | A preset single command (create ticket, send Slack message, change severity) [V] |
| **Automation rule** | WHEN / IF / THEN rule that attaches a playbook or Quick Action to new issues [V] |
| **Job** | A scheduled/recurring automation run [V named as a building block] |
| **Content pack / Marketplace** | Packaged playbooks, scripts, integrations you install [K; V that the Marketplace offers prebuilt playbooks] |

### 0.6 Click-through checklist for a lab tenant (15 minutes)

1. **Investigation & Response → Automation → Playbooks.** Open a Marketplace playbook and look at the task types in the editor. [V menu path]
2. Click one task and open its **Advanced** settings. Find the error-handling and retry options. [K]
3. **Investigation & Response → Automation → Automation Rules.** Read the WHEN/IF/THEN structure. [V]
4. **Investigation & Response → Automation → Playground.** Run `!Print value="hello"` and `!ip ip=8.8.8.8` if the integration exists. [V menu; K commands]
5. Open any issue → **Work Plan** tab. Hover over task icons to see states. [V]
6. Right-click an issue in the **Issues** table → **Run Automation**. [V]

---

# 3.1 Use playbooks for automated incident response

## 3.1.1 Overview

### What it is
A **playbook** is "a series of tasks that run in a predefined flow" [V: *Playbooks*]. Each task does a unit of work: enrich an IP, check a hash, ask an analyst to approve, disable an account, open a ticket. Playbooks "automate security processes such as handling investigations and managing tickets, and standardize incident response workflows" [V].

"Using playbooks for automated incident response" means you can:
1. **Know how a playbook gets attached** to an issue (automatically by an automation rule, or manually).
2. **Watch it run** in the Work Plan.
3. **Interact with it** when it stops for a person (manual tasks, data collection forms, approvals).
4. **Interpret results** and **fix it** when it stalls or fails.

### Why it exists
* **Speed.** A phishing playbook can enrich, detonate, search mailboxes and quarantine in minutes. A human takes an hour.
* **Consistency.** Every phishing issue follows the same steps, in the same order, with the same checks. Auditors and leadership like that.
* **Scale.** Tier 1 analysts are not buried by repetitive enrichment.
* **Human-in-the-loop.** Playbooks can pause for an analyst decision, so automation is safe for destructive actions (isolate a host, disable a user).

### Why analysts use it
Analysts rarely *build* playbooks in this exam (Analyst level). They **trigger, monitor, complete manual tasks, rerun, and troubleshoot** playbooks. The blueprint's skills list says: "Ability to interact with playbook tasks to progress an investigation."

### Real-world importance
In a mature SOC, a large share of low-complexity issues are closed entirely by playbooks. The analyst's job shifts from "do the enrichment" to "review the playbook's conclusion and handle the exceptions". Exam questions test whether you understand **what the playbook did, where it is stuck, and what you do next.**

## 3.1.2 Technical Deep Dive

### How a playbook gets attached to an issue

There are **three** ways. Know all three.

| Method | How it works | Source |
|---|---|---|
| **1. Automation rule** (automatic) | WHEN "Issue is created" → IF criteria → THEN run a playbook (or Quick Action, or agent) | [V] *Create an automation rule* |
| **2. Manual selection from the Issues table** | Right-click one or more issues → **Run Automation** → choose "Select Automation" (or "Rerun current Automation" / "Select another Automation") → **Run** | [V] *Run an automation on an issue* |
| **3. Manual selection inside the issue** | Open the issue → **Work Plan** tab → select a playbook | [V] *Run an automation on an issue* |

Also available: **ad-hoc tasks** added from the Work Plan (a single Standard task or a Playbook task) [V], **jobs** that run on a schedule [V that jobs exist; K for details], and the **War Room / CLI** for single commands (Quick Actions show here) [V].

### Automation rules in depth [V from *Create an automation rule*]

**Navigation:** **Investigation & Response → Automation → Automation Rules.** Rules migrated from Cortex XDR 3.x appear under **XDR Automation**, which is read-only.

**Structure: three parts**
| Part | Meaning | Detail |
|---|---|---|
| **WHEN** | The trigger | Set to **"Issue is created"** |
| **IF** | The criteria | Added with **Add Condition**, filtered like the Issues table (for example Severity = Critical) |
| **THEN** | The action | A **playbook**, a **Quick Action**, or an **agent** (agents are in preview) |

**Behavior rules (these are exam fodder):**
* Rules target **Medium and higher severity** issues, **plus Low-severity Analytics and Analytics BIOC (ABIOC) issues tagged Identity or Cloud**.
* Rules are **evaluated in order**, and **only the first matching rule runs**.
* Rules trigger **only on initial issue ingestion, not on later updates**.
* Each rule runs **a single playbook or Quick Action** per issue.
* Table order decides precedence. **New rules go to the bottom**; you can reorder. **View Recommendations** lists Cortex-recommended rules.
* Each rule can be **enabled or disabled**; a disabled rule does not run.
* **Playbook execution priority** is set per rule: **Critical, High, Medium (default), Low**. Low-priority playbooks run only when higher-priority queues are empty. **Manual runs and scheduled jobs run immediately regardless of priority.**
* To select a playbook you need at least **Viewer** access. The **Playbook Catalog** shows the full list.
* To **create or edit rules** you need the **"Edit Public Playbooks"** permission under **Playbooks**. Agent rules also need "Interact with agents".
* Quick Actions by default run on **all integration instances** containing the command, or you can pick one instance.

> **Older tenants/materials [K]:** Cortex XSOAR and earlier XSIAM versions used **incident types, classifiers, mappers, layouts and "Playbook Triggers"** to attach a playbook to an incident type. Current docs use **automation rules**. If an answer choice says "playbook trigger" or "incident type attached playbook", it describes the older model. For the exam, prioritise the automation-rule model, but recognise the old vocabulary.

### Access control for playbooks [V]
* RBAC must be enabled **in this order**: **Scripts** (Investigation & Response → Automations) first, then **Playbooks**, then **Cases and Issues** (View or View/Edit) so the user can see playbook results inside a case.
* **Credentials** View permission is also needed to select stored secrets in tasks.
* Object-level access on a playbook: **Owner** (full control incl. permissions), **Editor** (view and change definition/logic), **Viewer** (see structure and *use it in workflows* but not change it).

### Anatomy of a run

1. **Trigger:** the rule (or analyst) starts the playbook on the issue.
2. **Tasks execute** in the designed flow. Automated tasks run commands or scripts. Conditional tasks evaluate data and pick a branch.
3. **Output goes to context data** (K) and to the War Room (V that the War Room records commands/tasks).
4. **Pauses:** a **manual task**, a **data collection task**, a **timer** or a **waiting** state stops the flow until something happens.
5. **Completion or failure.** A playbook **does not continue past a failed task**, so the failure must be resolved first [V].

### Reading the Work Plan [V]

The **Work Plan** is "a visual representation of the playbook running on an issue." You can monitor the workflow and **add ad-hoc tasks** to tailor it to the investigation. The **Follow** checkbox (default on) moves the view as tasks complete.

**Playbook navigation and history**
* Select a **different playbook** on the left: it **removes completed tasks and runs the new playbook**.
* Select the **current playbook again** to **rerun** it; the **Run Again** icon also reruns the plan.
* View **inputs and outputs** for tasks that have run; **export the plan as PNG**; manage tasks, including with the **`/task`** CLI command.

**Task icons and colors [V]**
| Task type | Look |
|---|---|
| **Standard** | Light blue square with an arrow. Manual standard tasks need an analyst; automated ones run a command or script. Automated tasks may show a "lightning bolt" script logo, a "Builtin" logo, or a "Multi Command" logo |
| **Conditional** | Diamond in a purple square: decision point; manual or automated |
| **Data collection / Communication** | **Turquoise speech-bubble**: sends a multi-question form; recipients can respond **even without a Cortex account** |
| **Sub-playbook** | **Blue workflow icon**; open with **Open sub-playbook** |

**Task states [V]**
| State | Look |
|---|---|
| Pending / in queue | Gray, not started |
| Running / in progress | Spinning circle in a gray square |
| Completed | Green square |
| **Waiting** | **Orange square**, pending action (hover for the reason) |
| **Failed** | **Red warning icon** (hover for details; plus a clock icon if the SLA is overdue) |
| Skipped | Faded |
| **Set to skip** | Orange skip icon |
| **Breakpoint** | Orange line at the top of the task |
| **Overridden inputs/outputs** | The word **Input** or **Output** in orange |
| Task containing an error | Red triangle |
| Deprecated script / needs update | Yellow triangle |

**Manual tasks [V]:** analysts can **add comments, assign an owner, set a due date**. A **user icon** means manual input is required. Tasks can be marked complete **manually or by running a script**. **Completion notes** can be added where required.

**Skipping [V]:** a task can be **set to skip** (orange skip icon). **Skipped tasks look faded**, which happens when a task is **set to skip on error** or sits in an **unexecuted branch**.

**Ad-hoc tasks [V]:** in the Work Plan click the **+** at the bottom right of a task to add a task after it. Choose **Standard** (runs one automation) or **Playbook** (runs a playbook), then **Save**.

### Quick Actions vs playbooks [V]
* **Quick Actions** are **preset single commands** (create a ticket in a third-party system, send a Slack message, change issue severity).
* They run **via automation rules** or **manually** (right-click → **Run an Automation**).
* They **appear as War Room entries but do NOT appear in the Work Plan**. Playbooks appear in the Work Plan.
* Quick Actions can pull asset attributes from the **Unified Asset Inventory** into parameters using `${asset.xdm.asset.attributename}`; this needs the Issue to carry an **Asset ID** and certain licenses.

### Dependencies on other XSIAM features
* **Integrations** (instances must be configured and enabled) for tasks that call outside products [K].
* **Scripts** (Investigation & Response → Automation → Scripts; Python, PowerShell, JavaScript) [V].
* **Lists** and **context data** used to store and retrieve information during a process [V from *Automations*].
* **Issue fields and layouts** (what the playbook reads/writes) [K].
* **RBAC** (see above) [V].
* **Alert grouping / case creation** (Domain 2): playbooks run on issues, and case-level views show results [V from RBAC note].

## 3.1.3 SOC Workflow Examples

### Scenario A: Phishing email, mostly automated
1. **Alert generated:** an email security alert (issue) arrives, Severity High.
2. **Automation rule fires** (WHEN issue created; IF severity ≥ Medium and source = email) and starts the **Phishing Investigation** playbook (*K: Marketplace phishing content exists; V that the Marketplace has prebuilt phishing playbooks*).
3. The playbook extracts URLs and hashes, enriches them via integrations, and runs a **conditional task** "any malicious?".
4. **Manual task:** "Approve deletion of the email from all mailboxes."
5. **Analyst workflow:** the analyst opens the issue's **Work Plan**, sees the orange *waiting* square on the manual task, reviews the enrichment (inputs/outputs), adds a comment and completes it.
6. **Finding / response:** the playbook quarantines the email, blocks the URL, and closes the issue with notes.

### Scenario B: Playbook stuck at a failed task
1. Rule starts an enrichment playbook on a Critical issue.
2. The Work Plan shows a **red failed task**: the VirusTotal command failed (API quota).
3. Because **a playbook does not continue past a failed task** [V], the whole flow is stopped.
4. The analyst hovers the red icon, reads the error, checks the integration instance in settings, fixes the key or sets the task to **skip**, and uses **Run Again** [V] (or, for just the one task, retries/handles it as [K]).
5. Lesson: the failure was an integration problem, not a detection problem. Notify the integration owner and add error handling (3.2.3).

### Scenario C: Analyst-driven ad-hoc response
1. An analyst investigating a suspicious login realises the playbook did not include a "reset user password" step.
2. In the Work Plan, click **+** under a task, choose **Standard**, pick the AD/Okta command, **Save** [V].
3. The task runs and its output lands in the War Room and Work Plan.
4. Later the SOC lead updates the playbook so the step is built-in.

### Scenario D: Rule did not fire
1. A Low-severity Security issue appears. The analyst expected the "Malware" playbook to start.
2. Check the rule: automation rules cover **Medium+ severity** (plus Low Analytics/ABIOC tagged Identity or Cloud) [V]. This Low issue is out of scope.
3. Also check ordering: **only the first matching rule runs** [V]. A broader rule above it may have consumed the issue.
4. Fix: adjust criteria or order, or the analyst runs the playbook manually (**Run Automation**).

### Scenario E: Rule applied later but issue updated
1. An issue is created as Low, then enrichment raises it to High.
2. Because **rules trigger only on initial issue ingestion, not on later updates** [V], no automation starts.
3. Analyst runs the playbook manually.

## 3.1.4 Cortex XSIAM Navigation

Menu names follow the **current interface** [V: *Use the Cortex XSIAM interface*].

| Task | Path |
|---|---|
| Playbooks list/editor | **Investigation & Response → Automation → Playbooks** [V menu] |
| Playbook Catalog (selection list when picking a playbook) | Inside the automation-rule or run dialogs [V that it exists] |
| Scripts | **Investigation & Response → Automation → Scripts** [V] |
| Jobs | **Investigation & Response → Automation → Jobs** [V menu] |
| Playground | **Investigation & Response → Automation → Playground** [V menu] |
| Automation rules | **Investigation & Response → Automation → Automation Rules** [V] |
| Legacy migrated rules (read-only) | **XDR Automation** [V] |
| Run an automation manually | **Cases & Issues → Issues** table → right-click issue(s) → **Run Automation** [V] |
| See a playbook running | Open the issue → **Work Plan** tab [V] |
| See command history | Open the issue → **War Room** tab [V] |
| Playbook permissions | **Settings → ... Roles / RBAC → Investigation & Response → Automations → Scripts / Playbooks** [K path; V order] |
| Marketplace (install content packs) | **Marketplace** [K; V that the Marketplace offers prebuilt playbooks] |
| Integrations (instances) | **Settings → Configurations → Data Collection / Integrations** [K] |
| Playbook versioning and promotion | See docs page *Playbook versioning and promotion* [V title] |

## 3.1.5 Key Terminology

| Term | Definition | Why it matters | Example |
|---|---|---|---|
| **Playbook** | Series of tasks in a predefined flow. [V] | The core automation object. | "Phishing Investigation". |
| **Automation rule** | WHEN issue is created / IF criteria / THEN playbook, Quick Action or agent. [V] | The way playbooks start automatically. | Critical issues → ransomware playbook. |
| **Work Plan** | Visual run of the playbook on an issue. [V] | Where you monitor and interact. | Orange waiting task. |
| **War Room** | Per-issue log of commands and task output; where Quick Actions appear. [V] | Evidence and audit trail. | `!ip` result. |
| **Quick Action** | Preset single command; not shown in the Work Plan. [V] | Do not confuse with a playbook. | Change severity. |
| **Playbook Catalog** | List of playbooks you can select in automations. [V] | Needs Viewer access. | Rule dialog. |
| **Ad-hoc task** | A task added to a running Work Plan. [V] | Tailor automation live. | Add "reset password". |
| **Run Again** | Reruns the whole plan. [V] | Recovery after a failure. | After fixing an integration. |
| **Waiting task** | Orange; paused for an action. [V] | Tells you where it is stuck. | Manual approval. |
| **Failed task** | Red; flow does not continue. [V] | Troubleshooting entry point. | API error. |
| **Priority (playbook execution)** | Critical, High, Medium (default), Low. [V] | Queueing. | Low waits for higher queues. |
| **Edit Public Playbooks** | Permission needed to create/edit rules. [V] | Why an analyst cannot save a rule. | Role setting. |
| **Job** | Scheduled/recurring automation. [V named; K detail] | Runs regardless of priority. | Daily report. |
| **Agent (automation)** | AI agent selectable in the THEN of a rule (preview). [V] | Newer; know it exists. | Automation Engineer agent. |

## 3.1.6 Frequently Confused Concepts

**Playbook vs Quick Action vs Script vs Command**
| | Playbook | Quick Action | Script | Command |
|---|---|---|---|---|
| Scope | Multi-task flow | **One** preset command | One code entity | One call, usually from an integration |
| Shown in Work Plan? | **Yes** | **No** (War Room only) | When run by a task | When run by a task |
| Started by | Rule, manual, job | Rule or manual | Task or CLI | Task or CLI (`!cmd`) |

**Automation rule vs playbook:** the rule is the *trigger*; the playbook is the *work*. A rule runs **one** playbook per issue [V].

**Work Plan vs War Room:** Work Plan = the **map** of the playbook run; War Room = the **log** of what was typed and returned. [V for both existing; K for the "map vs log" analogy]

**Manual task vs Data Collection task** (explicit in the datasheet's study list): see file 01.

**Automation rule vs "Playbook trigger" (older):** current = automation rule [V]; "Playbook Triggers"/incident types are older XSOAR-style vocabulary [K].

**Alert vs incident (here):** automation rules key on **issues** being created [V]; the datasheet's "incident" is the same object family.

**Run Again vs Select another playbook:** rerun keeps the same playbook; selecting a different one **removes completed tasks and runs the new playbook** [V].

## 3.1.7 Documentation References

| Concept | Section to find | Product area | Related |
|---|---|---|---|
| Work Plan and task icons | **Use the Work Plan in an investigation** [V] | Detect, investigate and respond to threats → Investigation and response → Investigate issues | **Run an automation on an issue** |
| Starting automations | **Run an automation on an issue** [V] | Same | **Create an automation rule**; **Automation in Cortex XSIAM** |
| Automation rules | **Create an automation rule** [V] | Configure Cortex XSIAM → **Automations** | **Quick Actions** |
| Quick Actions | **Quick Actions** [V] | Configure Cortex XSIAM → Automations | **Create an automation rule** |
| Playbook overview and RBAC | **Playbooks**; **Access to playbooks** [V] | Configure Cortex XSIAM → Automations → Playbooks | **Role permissions by component**; **Credentials permissions** |
| Scripts | **Scripts**; **Access to scripts** [V] | Configure Cortex XSIAM → Automations → Scripts | **Script permissions** |
| Playbook capabilities / versioning | **Playbook capabilities**; **Playbook versioning and promotion** [V titles] | Insights and tips → Automation and integrations | **ITSM and collaboration integrations** |
| Response content | **Cortex Response and Remediation content pack**; **Investigate an issue using Cortex Response and Remediation playbooks** [V titles] | Investigation and response → Analyze and resolve cases → Resolve the case | **Example use cases** |

## 3.1.8 EXAM FOCUS

### What the Exam Wants You to Know
* A playbook is a **series of tasks in a predefined flow**; it is attached **automatically by an automation rule** or **manually**.
* An automation rule has **WHEN / IF / THEN**; **only the first matching rule runs**; it triggers **only at issue creation**.
* The Work Plan shows **status**; **orange = waiting**, **red = failed**; a **failed task stops the playbook**.
* Analysts **interact**: complete manual tasks, answer data collection forms, rerun, add ad-hoc tasks.
* Quick Actions are **single commands** and appear in the **War Room, not the Work Plan**.

### Common Traps
1. "Rules re-run when an issue is updated." **No**, initial ingestion only. [V]
2. "Multiple matching rules all run." **No**, first match only. [V]
3. "Quick Actions show in the Work Plan." **No.** [V]
4. "A playbook keeps going after a failed task." **No**, it stops. [V]
5. "Selecting a different playbook adds to the plan." **No**, it removes completed tasks and runs the new one. [V]
6. "All severities qualify for automation rules." **No**, Medium and higher (plus special Low cases). [V]

### Common Misunderstandings
* Thinking the **playbook** decides when it starts. The **rule** does.
* Believing a manual run needs a rule. It does not.
* Confusing **Viewer** (can use a playbook in a workflow) with **Editor** (can change it). [V]

### High-Probability Exam Topics
How a playbook gets attached; reading task status in the Work Plan; what to do for a waiting vs failed task; automation rule behavior; Quick Action vs playbook.

### Key Facts to Memorize
Rule = **WHEN / IF / THEN**. **First match**. **Creation only**. **Medium+**. Priority default **Medium**. **Orange waiting, red failed**. **Run Again**. **+ for ad-hoc**. Menu: **Investigation & Response → Automation → ...** [V].

## 3.1.9 Memory Aids

### Quick Summary
*A rule starts it, the playbook does it, the Work Plan shows it, the analyst unblocks it.*

### Important Facts
* One rule → one playbook or Quick Action. First match wins.
* A failed task stops the flow; a waiting task needs a person or event.

### Common Exam Clues
* "Automatically start when an issue is created" → **automation rule**.
* "Single preset command, no work plan entry" → **Quick Action**.
* "Visual representation of the run" → **Work Plan**.
* "Add a step during the investigation" → **ad-hoc task**.
* "Orange" → waiting. "Red" → failed.

### Mnemonic
**"W-I-T"** for rules: **W**HEN created, **I**F criteria, **T**HEN action. And **"One, First, Once"**: *one* action per rule, *first* match only, *once* at creation.
