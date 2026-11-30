# Domain 3 Knowledge Checks: Hard (10)

Scenario-based, multi-concept questions. Original practice items, **not official exam questions**. Tags: [V] verified against current Cortex docs; [K] product knowledge to confirm. Correct-answer letters are deliberately mixed. Where an answer depends on [K] detail, the explanation says so.

---

### H1. The rule that never fires
A SOC creates an automation rule: WHEN issue is created, IF Source = BIOC AND Severity = Low, THEN run "Low-Risk Enrichment". No issues ever run it. Another rule above it (IF Severity ≥ Medium → "General Triage") exists. A Low-severity BIOC issue appears. What best explains the result?

A. Quick Actions override playbooks when both exist
B. BIOC issues cannot trigger automation rules
C. The rule is evaluated first because newer rules go to the top
D. Automation rules target Medium and higher severity (plus only specific Low analytics/ABIOC cases), so a Low custom BIOC issue is out of scope

**Correct answer: D** [V]
**Detailed explanation:** Rules cover Medium+ issues plus Low-severity **Analytics and Analytics BIOC** issues tagged Identity or Cloud. A Low-severity custom BIOC issue is outside scope, so the rule never evaluates. Ordering is a separate issue: new rules go to the **bottom**, and only the first match runs.
* **A:** invented behavior. **B:** BIOC issues can trigger rules when in scope. **C:** new rules are added at the **bottom** [V].
**Related objectives:** 3.1, 1.3 (severity gating), 1.4.3.
**Review:** *Create an automation rule* (scope and ordering); the analyst can still use **Run Automation** manually.

---

### H2. Waiting, not failing
An incident has been "stuck" for two days. In the Work Plan the analyst sees an **orange square with a turquoise speech bubble**. A colleague says "complete the task so it moves on". What is the correct interpretation and action?

A. It is a data collection task waiting for recipients; chase the recipients or follow the timeout/escalation design rather than marking it complete as an analyst task
B. It is a failed integration; click Run Again
C. It is a manual task; the analyst should complete it
D. It is a section header; ignore it

**Correct answer: A** [V for icon/state; K for timeout/escalation design]
**Detailed explanation:** Turquoise speech bubble = **data collection/communication** task; orange = **waiting** [V]. Recipients (who need no Cortex account) must answer. The analyst should chase or rely on configured reminders/timeouts, not treat it like a manual task.
* **B:** failed is red; Run Again would restart everything unnecessarily. **C:** manual tasks show a user icon. **D:** headers do not run and have no waiting state [K].
**Related objectives:** 3.1, 3.2.1, 3.2.3.
**Additional concepts:** hover to read the waiting reason; timeouts on data collection [K].

---

### H3. Choosing between replace and add
During a live investigation the analyst realises the running "Phishing" playbook lacks a "block sender domain" step. The enrichment tasks have already completed and their outputs are valuable. Which approach preserves progress?

A. Select the "Block Indicators" playbook from the left-hand playbook list
B. Delete the issue and recreate it
C. Add an ad-hoc Playbook (or Standard) task with the + button after the relevant task
D. Edit the Phishing playbook definition and expect the running plan to update itself

**Correct answer: C** [V]
**Detailed explanation:** The + at the bottom right of a task adds a **Standard** task or a **Playbook** task and **Save**s it, without discarding completed tasks. Selecting a different playbook from the left **removes completed tasks and runs the new playbook** [V].
* **A:** discards completed tasks. **B:** destroys evidence and history. **D:** editing the definition does not retroactively change a run already in progress (K; at minimum, it is not the documented ad-hoc method).
**Related objectives:** 3.1, 3.2.2, 3.2.3.
**Additional concepts:** Run Again vs ad-hoc vs reselect.

---

### H4. Where is the failure?
A parent playbook "Ransomware Response" shows a **blue workflow icon** that has been running for hours; its status is not red. The analyst needs to find what is blocking it. What is the best next step?

A. Rerun the playbook immediately
B. Open the sub-playbook from the task, then look for the waiting/failed task inside it
C. Delete the sub-playbook
D. Convert the task to a section header

**Correct answer: B** [V]
**Detailed explanation:** The blue workflow icon is a sub-playbook task with an **Open sub-playbook** link. The blocker (an orange waiting approval, or a red failed task) is inside the child. Rerunning loses state and may repeat actions.
* **A:** could re-trigger containment actions unnecessarily (K) and does not diagnose. **C:** destructive and does not fix the issue. **D:** nonsense; headers do not execute.
**Related objectives:** 3.2.2, 3.2.3, 3.1.
**Additional concepts:** shared context between parent and child [K].

---

### H5. Optional versus mandatory steps
A playbook enriches IPs with three tools in sequence: VirusTotal, AbuseIPDB and WHOIS. WHOIS often times out. The block-IP step later depends on the VirusTotal and AbuseIPDB verdicts only. The SOC wants **no stalled issues** and **no skipped mandatory decisions**. What is the best design?

A. Set WHOIS to skip/continue on error and keep VirusTotal and AbuseIPDB as required tasks with a conditional/manual fallback
B. Set all three tasks to skip on error so the playbook never stops
C. Remove WHOIS and VirusTotal to speed things up
D. Convert all three to manual tasks

**Correct answer: A** [V that skip-on-error exists; K for exact settings]
**Detailed explanation:** Optional enrichment (WHOIS) should not block the flow; mandatory verdict sources should fail loudly or route to a human via a conditional/manual fallback. Skipping everything (B) would let the block decision run on missing data silently.
* **B:** hides failures of mandatory inputs. **C:** removes useful data. **D:** destroys automation value.
**Related objectives:** 3.2.3, 3.2.1 (conditional, manual), 3.1.
**Additional concepts:** else/default branches, retries, timeouts [K].

---

### H6. Playground misconception
An analyst wants to verify the syntax of a command that **disables an Active Directory account** before adding it to a playbook. They plan to run it in the playground "because the playground cannot affect anything real". What is the best response?

A. Correct: the playground is fully isolated, so run it against a real privileged account
B. Incorrect: the playground records are separate from live issues, but integration commands still act on the real system, so use a test account or a harmless command
C. Incorrect: commands cannot be run in the playground at all
D. Correct, but only if the Work Plan is open

**Correct answer: B** [K]
**Detailed explanation:** The playground isolates **investigation records and context** from real issues. The command itself still executes against the real integration. Test with a disposable account or a harmless command (`!Print`, a read-only lookup).
* **A:** dangerous. **C:** the playground exists exactly to run commands [V that it exists and that the docs suggest testing in it]. **D:** the playground has no Work Plan dependency.
**Related objectives:** 3.3, 3.2.1 (standard tasks), 3.1.
**Additional concepts:** integration instances, RBAC for scripts/credentials [V].

---

### H7. Permissions mystery
A new analyst role can open issues and see the Work Plan, but cannot select a playbook to run and sees no playbook results on cases. An admin says "Cases and Issues is set to View/Edit". What is the most likely missing or mis-ordered configuration?

A. Scripts and Playbooks permissions under Investigation & Response → Automations must be enabled (Scripts first, then Playbooks) before case-level results appear
B. Scoring rules are not configured
C. SmartScore is disabled
D. The endpoint profile is in Report mode

**Correct answer: A** [V]
**Detailed explanation:** The docs prescribe enabling **Scripts**, then **Playbooks**, then **Cases and Issues** (View or View/Edit) to see playbook results in a case. Viewer access on a specific playbook is needed to **select** it in a run/rule dialog; creating/editing rules needs **Edit Public Playbooks**.
* **B, C:** Domain 1 prioritization features, unrelated. **D:** endpoint policy, unrelated.
**Related objectives:** 3.1, 3.2.
**Additional concepts:** Credentials View for stored secrets [V]; object-level Owner/Editor/Viewer [V].

---

### H8. Quick Action or playbook?
A SOC wants: when an issue is created with Severity = High and source = Email, **immediately change the issue's severity to Critical** and post to Slack, and also run a long phishing investigation with approvals. How should the rule(s) be designed given the platform's limits?

A. One rule can run both a Quick Action and a playbook
B. Use Quick Actions for everything; they appear in the Work Plan
C. Use a single rule with a playbook that performs the severity change, the Slack message and the investigation; a Quick Action alone cannot do a multi-step investigation, and a rule runs only one playbook or Quick Action per issue
D. Create two rules with identical criteria; both will run

**Correct answer: C** [V]
**Detailed explanation:** Each rule runs **a single** playbook or Quick Action per issue, and **only the first matching rule** runs. Multi-step work with approvals belongs in a playbook (which can include the severity change and Slack tasks). Quick Actions are **single preset commands** and appear in the **War Room, not the Work Plan**.
* **A:** one action per rule. **B:** both claims false. **D:** only the first matching rule runs.
**Related objectives:** 3.1, 3.2.1, 1.3 (severity).
**Additional concepts:** rule ordering; priority levels Critical/High/Medium/Low [V].

---

### H9. Debugging with the right tools
A script-based task in a production playbook failed with a type error on some issues but not others. The task has a yellow triangle in the Work Plan. The engineer wants to reproduce the error without touching live issues and without re-running the whole playbook. What combination is most appropriate?

A. Click Run Again on each failing issue until it works
B. Delete the script and recreate it
C. Set every task in the playbook to skip
D. Copy the failing input into the playground, run the script command there, inspect context, then fix and promote; the yellow triangle suggests a deprecated script that needs updating

**Correct answer: D** [V for yellow triangle meaning and Work Plan behavior; K for playground detail]
**Detailed explanation:** The yellow triangle indicates a deprecated script/needs update [V]. The playground is the safe place to reproduce with the same inputs, view outputs/context, then fix and promote. Run Again on production issues repeats the failure and may repeat side effects.
* **A:** wastes time and re-triggers actions. **B:** loses history/versioning. **C:** hides the failure and breaks the logic.
**Related objectives:** 3.3, 3.2.3, 3.2.1.
**Additional concepts:** breakpoints (orange line) and overridden inputs (orange Input/Output) [V].

---

### H10. End-to-end pipeline
A High-severity phishing issue arrives. The automation rule launches "Phishing Triage", which loops a sub-playbook over each URL. One URL lookup fails (red) inside the child. The analyst needs to (1) find it, (2) keep the investigation moving, and (3) preserve audit history. Which sequence is best?

A. Select another playbook from the left so a fresh plan runs
B. Delete the issue and wait for the rule to fire again
C. Open the sub-playbook, hover the failed task to read the error, fix the integration, use Run Again (or skip the optional lookup and add an ad-hoc task for the missing step), and document the action
D. Ignore it because failed tasks never stop playbooks

**Correct answer: C** [V for each element; K for loop behavior detail]
**Detailed explanation:** The blue workflow task has **Open sub-playbook**; hovering a failed (red) icon shows details; a failed task **stops** the flow until resolved; **Run Again**, **set to skip**, and ad-hoc **+** tasks are the documented recovery tools; the War Room preserves the record. Option A discards completed tasks; B destroys history; D is false.
* **A:** removes completed tasks and loses context. **B:** destroys evidence. **D:** contradicts the documented behavior [V].
**Related objectives:** 3.1, 3.2.2, 3.2.3, 3.2.1.
**Additional concepts:** rules do not retrigger on update [V] (so B would not even reliably restart it); loops/continue-on-error [K].

---

## Hard-set scoring guide
* **9-10:** ready for Domain 3.
* **6-8:** reread 3.1 (rule behaviors), the Work Plan icon/state tables, and 3.2.3 recovery options, then redo misses.
* **≤5:** redo the Easy and Medium sets first, then do a 15-minute click-through in a lab tenant.
