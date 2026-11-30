# Domain 3 Final Review Sheet: Automation and Playbooks (15%)

Tags: **[V]** verified against current Cortex XSIAM docs. **[K]** product knowledge; confirm in your tenant.

---

## Top 25 Facts to Memorize

1. A **playbook** is "a series of tasks that run in a predefined flow." [V]
2. **Automation** is the umbrella: rules, playbooks, scripts, jobs, Quick Actions, agents. [V]
3. An **automation rule** has **WHEN** (Issue is created), **IF** (criteria), **THEN** (playbook, Quick Action, or agent in preview). [V]
4. Rules run **only on initial issue ingestion, not on later updates**. [V]
5. Rules are evaluated **in order**; **only the first matching rule runs**. New rules go to the **bottom**. [V]
6. Each rule runs **one** playbook or Quick Action per issue. [V]
7. Rules cover **Medium+ severity**, plus **Low Analytics/ABIOC issues tagged Identity or Cloud**. [V]
8. Playbook **execution priority**: Critical, High, **Medium (default)**, Low. Manual runs and scheduled jobs ignore priority. [V]
9. Creating/editing rules needs **Edit Public Playbooks**; selecting a playbook needs at least **Viewer**. [V]
10. Manual run: right-click issue(s) in the **Issues** table → **Run Automation**; or pick a playbook in the issue's **Work Plan** tab. [V]
11. The **Work Plan** is the visual representation of the playbook running on an issue; you can add **ad-hoc** tasks. [V]
12. Selecting a **different playbook** removes completed tasks and runs the new one; **+** adds a **Standard** or **Playbook** task. [V]
13. **Run Again** (or reselecting the current playbook) reruns the plan. [V]
14. **Orange = waiting; red = failed; green = completed; gray = pending; faded = skipped; orange skip icon = set to skip.** [V]
15. **A playbook does not continue past a failed task** until it is resolved. [V]
16. A **clock icon** beside a failed task = SLA overdue. [V]
17. Task icons: **standard = light blue square with arrow; conditional = diamond in purple square; data collection = turquoise speech bubble; sub-playbook = blue workflow icon**. [V]
18. A **standard task** is automated (command/script) **or** manual. A **conditional task** can be manual or automated. [V]
19. **Data collection** sends a **multi-question form**; recipients answer **without a Cortex account**. [V]
20. **Manual task** = an analyst completes it (user icon); can add comments, owner, due date; completion notes. [V]
21. **Quick Actions** = preset single commands; they appear in the **War Room, not the Work Plan**. [V]
22. **Scripts**: Python, PowerShell, JavaScript; run in a playbook or from the CLI; menu **Investigation & Response → Automation → Scripts**. [V]
23. **RBAC order**: enable **Scripts → Playbooks → Cases and Issues**; **Credentials** View for stored secrets. [V]
24. Object-level playbook access: **Owner / Editor / Viewer** (Viewer can use it in workflows, not change it). [V]
25. The **playground** is a sandbox, **not tied to a live issue**, for testing commands, scripts and playbook logic; integration commands there can **still act on real systems**. [K; V that it exists in the menu]

---

## Top 10 Exam Traps

1. **Rules retrigger on update.** No: creation only. [V]
2. **All matching rules run.** No: first match only. [V]
3. **Quick Actions appear in the Work Plan.** No: War Room only. [V]
4. **Manual task = Data collection task.** No: analyst vs structured form to anyone, no account needed. [V]
5. **Failed tasks are ignored.** No: the playbook stops unless skip/continue-on-error. [V]
6. **Orange means failed.** No: orange = waiting; red = failed. [V]
7. **Selecting another playbook adds to the plan.** No: it removes completed tasks. Use **+** to add. [V]
8. **Sub-playbook = section header.** No: one executes, one labels. [K]
9. **Playground is for live investigation.** No: sandbox; and "safe" ≠ "no real side effects". [K]
10. **Scripts live under Integrations.** No: **Automation → Scripts**; integrations expose commands. [V/K]

---

## Commonly Confused Concepts

| Pair | Quick distinction |
|---|---|
| Playbook vs Quick Action | Multi-task flow in the Work Plan vs one preset command in the War Room [V] |
| Automation rule vs playbook | Trigger and criteria vs the work [V] |
| Work Plan vs War Room | Visual playbook run vs log of commands/results [V] |
| Manual task vs Data collection task | Analyst step vs form to anyone without an account [V] |
| Standard vs Conditional | Do something vs decide a branch [V] |
| Skipped vs failed vs waiting | Faded (continues) vs red (stops) vs orange (paused) [V] |
| Run Again vs ad-hoc task | Rerun the plan vs add a step [V] |
| Sub-playbook vs different playbook | Called by a parent vs replaces the plan [V] |
| Script vs command vs integration | Code entity vs one callable action vs connector to a product [V/K] |
| Playground vs War Room | No live issue vs one issue's record [K/V] |
| Retry vs timeout vs continue on error | Re-attempt vs max wait vs proceed after failing [K] |
| Alert/incident vs issue/case | Same objects, older vs newer names [V] |
| Alert grouping vs data stitching | Domain 2 topic (combine alerts into cases vs enrich/link event data) |

---

## Last-Minute Review Notes

* **Starting a playbook:** rule (automatic, at creation) · right-click **Run Automation** · Work Plan selection · ad-hoc **+** task · job (scheduled). [V]
* **Reading the Work Plan:** hover icons for reasons; **Follow** checkbox tracks progress; export as PNG; `/task` manages tasks. [V]
* **"Why didn't my rule fire?"** Check severity scope → rule order (first match) → creation-only → rule enabled → criteria. [V]
* **"Why is it stuck?"** Orange = waiting (manual / data collection / timer); red = failed (hover, fix, Run Again/skip). [V]
* **Where are things?** All under **Investigation & Response → Automation → Playbooks / Scripts / Jobs / Playground / Automation Rules**. [V]
* **Naming:** exam says incident/alert; docs say case/issue. Same.
* **Honest limits:** retries, timeouts, loops, quiet mode, DT syntax, context details and playground behavior are [K]. Click through a tenant once.

---

## Domain 3 Cheat Sheet (2-3 page cram)

### A. Automation building blocks

| Block | What it is | Shown in Work Plan? | Verified |
|---|---|---|---|
| **Automation rule** | WHEN created / IF criteria / THEN one action | n/a | V |
| **Playbook** | Tasks in a predefined flow | **Yes** | V |
| **Quick Action** | One preset command | **No** (War Room) | V |
| **Script** | Code entity (Python/PowerShell/JS) | via a task | V |
| **Command** | Callable action, usually from an integration (`!cmd`) | via a task | K |
| **Integration** | Connector to a product; exposes commands | n/a | K |
| **Job** | Scheduled automation run | Yes if it runs a playbook | V (named), K (detail) |
| **Playground** | Sandbox, no live issue | n/a | K |

### B. Task types

| Task | Icon [V] | Pauses? | Use |
|---|---|---|---|
| Standard | Light blue square + arrow (lightning/Builtin/Multi Command variants) | Manual: yes | Run a command/script or a manual step |
| Conditional | Diamond in purple square | Manual: yes | Branch on data or analyst choice |
| Manual | User icon | Yes | Approvals, human steps |
| Data collection (Communication) | Turquoise speech bubble | Yes (recipients) | Ask users/managers questions; no account needed |
| Sub-playbook | Blue workflow icon (**Open sub-playbook**) | Depends on child | Reuse logic |
| Section header [K] | n/a | No | Organise canvas |
| Timer [K] | n/a | n/a | Track SLA time |

### C. Task states

| Look | Meaning |
|---|---|
| Gray | Pending/in queue |
| Spinning circle in gray | Running |
| Green square | Completed |
| **Orange square** | **Waiting** (hover for reason) |
| **Red warning icon** | **Failed** (+ clock = SLA overdue) |
| Faded | Skipped (set to skip on error, or unexecuted branch) |
| Orange skip icon | Set to skip |
| Orange line on top | Breakpoint |
| Orange "Input"/"Output" | Overridden inputs/outputs |
| Red triangle | Task containing an error |
| Yellow triangle | Deprecated script / needs update |

### D. Automation rule cheat sheet [V]

| Item | Fact |
|---|---|
| Path | Investigation & Response → Automation → Automation Rules |
| Legacy | Migrated XDR 3.x rules under **XDR Automation**, read-only |
| Parts | WHEN (Issue is created) · IF (Add Condition) · THEN (playbook / Quick Action / agent preview) |
| Scope | Medium+ and Low Analytics/ABIOC tagged Identity or Cloud |
| Evaluation | In order; first match only; creation only |
| Limit | One playbook or Quick Action per rule |
| Priority | Critical/High/**Medium default**/Low; manual and jobs immediate |
| Permissions | Edit Public Playbooks (create/edit); Viewer (select) |
| Recommendations | **View Recommendations** lists Cortex-recommended rules |

### E. Troubleshooting decision tree

```
Playbook did not start?
├─ Severity in scope (Medium+)? ........... no → run manually via Run Automation
├─ A higher rule matched first? ........... yes → reorder/adjust criteria
├─ Issue created before rule or updated later? → rules fire at creation only
└─ Rule enabled? Playbook Viewer access? .. check

Playbook started but stuck?
├─ Orange (waiting) → hover: manual task? data collection? → complete or chase recipients
├─ Red (failed) → hover; blue icon? Open sub-playbook; fix integration/permissions; Run Again or skip if optional
├─ Yellow triangle → deprecated script → update/test in playground
└─ Faded → skipped: by design (skip on error / unexecuted branch)

Need an extra step during investigation?
└─ Work Plan → + → Standard or Playbook → Save (do NOT reselect a playbook; that removes completed tasks)
```

### F. Scripts, commands, integrations, playground [mixed V/K]

* Scripts: **Python, PowerShell, JavaScript**, run in playbooks or the CLI, accept arguments, can be password-protected, can access cases/investigations APIs. [V]
* Commands are exposed by **enabled integration instances**; disabled instance ⇒ command fails. [K]
* `!` = run a command/script, `/` = platform command (`/task` is [V]). [K]
* Playground: sandbox for testing commands/scripts/context; **not tied to a live issue**; real integration actions still hit real systems. [K]

### G. Mnemonics

* **W-I-T:** WHEN, IF, THEN.
* **One, First, Once:** one action per rule, first match only, once at creation.
* **RED stops, ORANGE waits, FADED skips.**
* **H-F-R:** Hover, Fix, Rerun.
* **S-C-M-D-P-H:** Standard, Conditional, Manual, Data collection, Playbook (sub), section Header.
* **R-P-C:** RBAC order = Scripts, Playbooks, Cases and Issues ("S-P-C").
* **PLAY-ground:** play with commands, not cases.

### H. One-line answers for common prompts

* *How do playbooks start automatically?* Automation rule on issue creation. [V]
* *How do analysts start one manually?* Right-click → Run Automation, or choose in the Work Plan. [V]
* *Who can answer a data collection form?* Anyone you send it to, no Cortex account needed. [V]
* *How do I add a step mid-investigation?* + in the Work Plan. [V]
* *What does a failed task do?* Stops the playbook until resolved. [V]
* *What is the playground for?* Safe testing of commands, scripts, context, outside live issues. [K]

---

## Documentation Sections to Search (exact titles)

**Verified to exist this session [V]:**
* *Use the Work Plan in an investigation*; *Run an automation on an issue* (Detect, investigate and respond to threats → Investigation and response → Investigate issues)
* *Create an automation rule*; *Quick Actions*; *Automations*; *Playbooks*; *Access to playbooks*; *Scripts*; *Access to scripts*; *Accelerate script development using the Automation Engineer agent* (Configure Cortex XSIAM → Automations)
* *Playbook capabilities*; *Playbook versioning and promotion*; *ITSM and collaboration integrations* (Insights and tips → Automation and integrations)
* *Cortex Response and Remediation content pack*; *Investigate an issue using Cortex Response and Remediation playbooks*; *Example use cases*
* *Set the indicator extraction mode for a playbook task*; *Reputation commands*; *Reputation scripts*
* *Role permissions by component*; *Credentials permissions*; *Script permissions* (Reference and developer docs → Role-based access control)
* *Use the Cortex XSIAM interface* (menu: Investigation & Response → Automation → Playbooks, Scripts, Jobs, Playground, Automation Rules)

**Search for these in your tenant or docs [K, page not opened]:** task settings (Advanced tab: retries, timeouts, continue on error), sub-playbook loops and quiet mode, playbook inputs/outputs, context data and DT, playbook debugger/breakpoints, **Playground**, War Room, integrations configuration, Marketplace.

> **Honest limits of this guide:** the Cortex docs site was reachable, but the dedicated pages for task settings, sub-playbook looping, error-handling settings, the debugger and the Playground did not load (guessed paths returned "Page Not Found"; the *Playbook capabilities* page had empty headings under "Task types and flow control" and "Error handling"). Those details are tagged [K]. 3.3 (playground) is the least-verified objective, so give it a hands-on pass.
