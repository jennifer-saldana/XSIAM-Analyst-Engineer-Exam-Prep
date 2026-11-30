# Domain 3 Knowledge Checks: Easy (10) and Medium (10)

Original practice questions, **not official exam items**. Tags: [V] verified against current Cortex docs this session; [K] product knowledge to confirm in your tenant. Correct-answer letters are deliberately mixed.

---

# EASY QUESTIONS

### E1. What is a playbook in Cortex XSIAM?
A. A saved XQL query that runs on a schedule
B. A rule that suppresses duplicate alerts
C. A dashboard widget that tracks analyst workload
D. A series of tasks that run in a predefined flow

**Correct answer: D** [V]
**Explanation:** The docs define playbooks as "a series of tasks that run in a predefined flow" used to automate investigation and response and standardize workflows.
* **A:** that is a scheduled query (Domain 4).
* **B:** that is an exclusion or suppression.
* **C:** playbooks are not widgets.
**Review:** *Playbooks* (Configure Cortex XSIAM → Automations).

---

### E2. Which part of an automation rule sets the criteria, such as Severity = Critical?
A. IF
B. WHEN
C. THEN
D. WHERE

**Correct answer: A** [V]
**Explanation:** Rules have WHEN (trigger: "Issue is created"), IF (criteria added with Add Condition), THEN (action: playbook, Quick Action or agent).
* **B:** WHEN is the trigger. **C:** THEN is the action. **D:** there is no WHERE section.
**Review:** *Create an automation rule*.

---

### E3. In the Work Plan, what does an **orange square** indicate?
A. The task failed
B. The task completed successfully
C. The task was skipped
D. The task is waiting on an action

**Correct answer: D** [V]
* **A:** failed = red warning icon. **B:** completed = green. **C:** skipped = faded.
**Review:** *Use the Work Plan in an investigation*.

---

### E4. What happens when a playbook task fails and nothing handles the failure?
A. The playbook automatically skips to the next task
B. The playbook restarts from the first task
C. The playbook does not continue past the failed task
D. The issue is closed automatically

**Correct answer: C** [V]
**Explanation:** The Work Plan page states a playbook does not continue past a failed task until the failure is resolved.
* **A:** only if the task is set to skip or continue on error. **B:** no automatic restart. **D:** no.
**Review:** *Use the Work Plan in an investigation*.

---

### E5. Which task type sends a multi-question form that recipients can answer **without a Cortex account**?
A. Standard task
B. Data collection task
C. Conditional task
D. Section header

**Correct answer: B** [V]
* **A:** runs a command/script or is a manual step. **C:** branches the flow. **D:** only organises the canvas and executes nothing [K].
**Review:** *Use the Work Plan in an investigation* (Data collection / Communication tasks).

---

### E6. Which icon represents a **conditional task** in the Work Plan?
A. A turquoise speech bubble
B. A blue workflow icon
C. A light blue square with an arrow
D. A diamond in a purple square

**Correct answer: D** [V]
* **A:** data collection. **B:** sub-playbook. **C:** standard task.
**Review:** *Use the Work Plan in an investigation*.

---

### E7. What is the main benefit of a sub-playbook?
A. It makes a playbook run faster than any other design
B. It bypasses the need for integrations
C. It allows a playbook to ignore failed tasks
D. Reuse: common logic is built once and called from many playbooks

**Correct answer: D** [K; V that sub-playbook tasks exist]
* **A:** speed is not the purpose. **B:** it does not replace integrations. **C:** error handling is separate.
**Review:** *Playbook capabilities*; sub-playbook documentation.

---

### E8. What is the purpose of the playground?
A. To triage live alerts as they arrive
B. To safely test commands, scripts and playbook logic outside of a live issue
C. To configure endpoint profiles
D. To store threat intelligence indicators

**Correct answer: B** [K; V that it exists in the menu and that the docs recommend testing in it]
* **A:** live triage happens in the issue/case. **C:** endpoint policy management is under Inventory → Endpoints. **D:** indicators live in Threat Intelligence.
**Review:** *Playbook capabilities*; search "Playground".

---

### E9. A Quick Action differs from a playbook because it is:
A. A preset single command that appears in the War Room but not the Work Plan
B. Always manual
C. A scheduled job
D. A type of data collection task

**Correct answer: A** [V]
* **B:** Quick Actions run automatically through rules or manually. **C:** jobs are schedules. **D:** unrelated.
**Review:** *Quick Actions*.

---

### E10. Which language options exist for creating scripts in XSIAM?
A. Ruby and Go
B. Python, PowerShell and JavaScript
C. Only Python
D. XQL only

**Correct answer: B** [V]
* **A, C:** wrong sets. **D:** XQL is a query language, not a script language for automations.
**Review:** *Scripts*.

---

# MEDIUM QUESTIONS

### M1. A rule is set to run the "Malware Response" playbook for Critical issues. After creation, an issue arrives as Low, and enrichment raises it to Critical. The playbook does not start. Why?
A. Automation rules trigger only on initial issue ingestion, not on later updates
B. Critical issues are excluded from automation rules
C. Only one rule can exist per tenant
D. The playbook must be manually approved first

**Correct answer: A** [V]
**Explanation:** Rules fire once at creation. Later severity changes do not retrigger. The analyst can run the playbook manually via **Run Automation**.
* **B:** the opposite: Medium and higher are in scope. **C:** many rules can exist. **D:** no approval gate.
**Review:** *Create an automation rule*; *Run an automation on an issue*.

---

### M2. Two rules both match a new High issue: Rule 1 (IF severity ≥ Medium → Playbook A) is above Rule 2 (IF source = Email → Playbook B). What runs?
A. Both playbooks in parallel
B. Playbook B only
C. Neither; the conflict is rejected
D. Playbook A only

**Correct answer: D** [V]
**Explanation:** Rules are evaluated in order and only the first matching rule runs.
* **A:** one rule/one action per issue. **B:** B is lower in the order. **C:** no conflict error.
**Review:** *Create an automation rule* (ordering).

---

### M3. A playbook asks a user in Finance to confirm whether they initiated a wire transfer. The user has no Cortex account. Which task type fits best?
A. Manual standard task
B. Section header
C. Data collection task
D. Timer task

**Correct answer: C** [V]
**Explanation:** Data collection sends a structured form that recipients can answer without an account. A manual task belongs to an analyst working in the Work Plan.
* **A:** requires someone with access to the platform to complete it. **B:** does nothing. **D:** tracks time, not input [K].
**Review:** *Use the Work Plan in an investigation*.

---

### M4. An analyst opens an issue's Work Plan and sees a red icon on a VirusTotal enrichment task, with a clock icon beside it. What does the clock mean?
A. The task will retry in 5 minutes
B. The task's SLA is overdue
C. The task is scheduled to run later
D. The task is in a timer loop

**Correct answer: B** [V]
**Explanation:** The failed icon is paired with a clock icon if the SLA is overdue, so this failure is also late and should be prioritized.
* **A, C, D:** not what the icon denotes.
**Review:** *Use the Work Plan in an investigation* (task states).

---

### M5. A playbook has a "whois" lookup that is nice to have. The author wants the playbook to continue if it fails. What is the correct approach?
A. Add a section header after it
B. Delete the task
C. Convert it to a manual task
D. Configure the task to skip/continue on error

**Correct answer: D** [V for "set to skip on error" concept; K for exact setting label]
* **A:** headers do nothing at runtime. **B:** loses the enrichment when it works. **C:** would halt the flow for a person every time.
**Review:** *Use the Work Plan in an investigation* (skipped tasks); task Advanced settings.

---

### M6. An analyst right-clicks an issue in the Issues table and wants to start a playbook now. Which option do they use?
A. Run Automation
B. Create an automation rule
C. Set to skip
D. Open sub-playbook

**Correct answer: A** [V]
* **B:** rules are configured under Automation Rules, and run automatically. **C:** a task setting. **D:** a link inside the Work Plan.
**Review:** *Run an automation on an issue*.

---

### M7. In the Work Plan an analyst picks a **different playbook** for an issue that already has completed tasks. What happens?
A. The new playbook is appended and the completed tasks stay
B. Nothing; the playbook cannot be changed once started
C. The completed tasks are removed and the new playbook runs
D. The new playbook becomes a sub-playbook of the first

**Correct answer: C** [V]
**Explanation:** Selecting a different playbook removes completed tasks and runs the new one. To **add** work without discarding the run, use an ad-hoc **+** task (Standard or Playbook).
* **A, D:** wrong; that is the ad-hoc approach. **B:** can be changed.
**Review:** *Use the Work Plan in an investigation*.

---

### M8. Which statement about an automation rule's THEN part is correct?
A. It can run any number of playbooks in sequence
B. It runs a single playbook or Quick Action (or an agent, in preview) per issue
C. It can only run Quick Actions
D. It can only run scripts

**Correct answer: B** [V]
* **A:** one per rule. **C:** playbooks are allowed. **D:** scripts are not a THEN option.
**Review:** *Create an automation rule*.

---

### M9. A junior analyst can see the "Phishing Triage" playbook structure and use it in a workflow, but cannot change its logic. Which object-level access do they most likely have?
A. Owner
B. Editor
C. No access
D. Viewer

**Correct answer: D** [V]
* **A:** full control including permissions. **B:** can change the definition. **C:** they can see it.
**Review:** *Access to playbooks*.

---

### M10. A custom role is created for analysts who must run playbooks and view results in cases. In what order must RBAC be enabled?
A. Playbooks, then Scripts, then Cases and Issues
B. Cases and Issues, then Scripts, then Playbooks
C. Scripts, then Playbooks, then Cases and Issues
D. Any order; they are independent

**Correct answer: C** [V]
**Explanation:** The docs state Scripts must be enabled first, then Playbooks, then Cases and Issues (View or View/Edit) to see results in a case. Credentials View is also needed for stored secrets.
* **A, B:** wrong order. **D:** the docs prescribe an order.
**Review:** *Playbooks*; *Scripts*; *Role permissions by component*.

---

## Self-scoring guide
* **Easy:** 9-10 = solid; ≤7 = reread file 00 and the Work Plan tables.
* **Medium:** 8+ = move to Hard; ≤6 = reread the 3.1 automation-rule behaviors and 3.2.1 task types.
