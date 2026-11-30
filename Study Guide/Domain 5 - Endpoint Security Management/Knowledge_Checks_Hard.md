# Domain 5 Knowledge Checks: Hard (10)

Original multi-concept scenario questions, **not official exam items**. Tags: **[V]** verified against current Cortex docs this session; **[K]** product knowledge to confirm. Where an answer depends on [K] material, that is flagged. Answer positions are varied.

---

### H1. An isolated build server stops downloading from an IP-based file share and also fails to apply a pending agent update. Which single statement explains both?
A. The server's policy rule is in the wrong order
B. The server's content status is Offline
C. File retrieval is blocking the share
D. Isolation blocks IP-based file storage traffic and disables agent upgrades while the endpoint is isolated

**Correct answer: D** [V]
**Explanation:** Both are documented side effects of isolation. Canceling isolation restores both.
* **A:** Rule order affects profiles, not these symptoms.
* **B:** Offline content status refers to a disconnected endpoint; the server is still communicating with the tenant.
* **C:** File retrieval does not block network traffic.
**Related objectives:** 5.4.2, 5.2. **Extra review:** Platform requirements and allow lists.

---

### H2. Two Windows laptops, both **Connected** and **Up to Date**, receive the same alert. One blocks, one only detects. Both appear to be in the "Laptops" dynamic group. What is the best next step?
A. Resume endpoint protection on both
B. Verify which policy rule each endpoint actually matched, including rule order and the dynamic group's criteria, and compare the profile modes
C. Reinstall the agent on the laptop that detected only
D. Cancel isolation on the laptop that detected only

**Correct answer: B** [K for policy mechanics; V for status definitions]
**Explanation:** Status and content are healthy, so the difference most likely lies in policy assignment. First-match ordering or a dynamic-group criterion mismatch can put similar devices under different rules.
* **A:** Pausing is possible on one laptop, but resuming protection on both without first finding out what differs treats a guess as a diagnosis. Verify the matched rule and paused state first.
* **C:** Premature and destructive; diagnose first.
* **D:** Nothing says either laptop is isolated.
**Related objectives:** 5.1, 5.2, 1.4.2. **Extra review:** static vs dynamic groups.

---

### H3. Ransomware precursor activity is seen on a file server that is Connected. The analyst wants to contain it, collect the dropper, and kill the process. Which plan best uses the product's behavior?
A. Isolate first, then retrieve the dropper and use Live Terminal to terminate the process, because the tenant channel stays open during isolation
B. Pause endpoint protection, then retrieve the dropper
C. Run a malware scan and wait for it to finish before doing anything else
D. Cancel isolation, then use Live Terminal

**Correct answer: A** [V for isolation connectivity; K that retrieval and terminal continue to work while isolated]
**Explanation:** Isolation keeps communication with XSIAM, so response continues while lateral movement stops.
* **B:** Pausing disables prevention, increasing risk.
* **C:** A scan reports; it does not contain, and it starts only at the next heartbeat.
* **D:** Canceling isolation removes containment.
**Related objectives:** 5.4.1, 5.4.2, 5.4.4. **Extra review:** order-of-operations in 5.4.8.

---

### H4. A SOC must (1) scan five Cloud Optimized-agent workloads and (2) pull one log file from 12 Windows servers. Which statement is correct?
A. Both tasks work in single actions
B. The scan works; the retrieval fails because 12 exceeds 20 files
C. The scan is not available for the Cloud Optimized agent type, and the retrieval needs at least two requests because each supports up to 10 endpoints
D. The retrieval is impossible because it is path-based

**Correct answer: C** [V]
* **A:** Scan is unavailable for Cloud Optimized agents; retrieval has a 10-endpoint cap.
* **B:** The cap in play is **10 endpoints**, not 20 files; and the scan does not work.
* **D:** Path-based retrieval is exactly how the action works.
**Related objectives:** 5.4.3, 5.4.4. **Extra review:** limits table.

---

### H5. After the analyst isolates a Windows VDI desktop, users cannot reach a required licensing server. What is the correct fix?
A. Reinstall the agent on the VDI image
B. Configure the **network isolation allow list** in the agent settings profile for the VDI endpoints
C. Resume endpoint protection
D. Move the endpoint to the Connection Lost state

**Correct answer: B** [V: VDI requires an allow list in the agent settings profile]
* **A:** Not required.
* **C:** Pause/resume is unrelated to network isolation.
* **D:** Status is calculated by the platform, not set by analysts.
**Related objectives:** 5.1 (agent settings profile), 5.4.2. **Extra review:** Linux allow-list requirements.

---

### H6. A server's protection was paused two days ago for troubleshooting and never resumed. A malicious binary executes and is not blocked, yet a BIOC alert still appears. Which statement explains this?
A. Pause expired after 24 hours, so the BIOC fired normally
B. BIOC rules do not rely on agent telemetry
C. The server was isolated and the alert came from the firewall
D. Protection stays paused until resumed, so nothing was blocked, but EDR telemetry continued, so detection rules still produced an alert

**Correct answer: D** [V for pause behavior; K that BIOC evaluates over telemetry]
* **A:** There is no automatic expiry.
* **B:** BIOC detection depends on the telemetry the agent continues to send.
* **C:** Nothing indicates isolation.
**Related objectives:** 5.4 (pause), 1.4.3. **Extra review:** audit comment in the Management Audit log.

---

### H7. A dashboard shows many endpoints as **Connected** but content status **Outdated**. A manager asks whether this is an incident. What is the best first check?
A. Look for a configured **Content Rollout Delay**, which can intentionally hold content back
B. Isolate the endpoints
C. Run a malware scan on all of them
D. Convert them to static groups

**Correct answer: A** [V]
* **B, C:** Not warranted by an intentional delay.
* **D:** Group type does not affect content.
**Related objectives:** 5.2. **Extra review:** content status values and 30-minute calculation.

---

### H8. In Live Terminal, an analyst runs `cd C:\Temp` and then, as a separate command, `dir`, but the listing shows the original directory. What is the explanation and the fix?
A. Live Terminal does not support Windows
B. The session expired; reconnect
C. Each command is independent and non-persistent, so chain them, for example `cd C:\Temp && dir`
D. Python mode is required for directory listings

**Correct answer: C** [V]
* **A:** Windows is supported.
* **B:** Nothing indicates expiry.
* **D:** OS commands work in the command line.
**Related objectives:** 5.4.1. **Extra review:** Shift + Enter, GUI commands unsupported.

---

### H9. An engineer disabled file retrieval on a server group at agent installation. During an incident, the SOC needs a file from one of these servers. Which statement is correct?
A. Re-enable it from the Action Center
B. It re-enables automatically after 30 days
C. A role change will restore it
D. Disabling is irreversible without reinstalling the agent, so the SOC must use another route or arrange reinstallation

**Correct answer: D** [V]
* **A:** Not available there.
* **B:** 30 days is the retention of retrieved files.
* **C:** RBAC does not override an agent-level disable.
**Related objectives:** 5.4.4, 5.1. **Extra review:** same irreversibility for script execution.

---

### H10. A SOC lead wants every Critical ransomware alert to trigger isolation only after a manager approves it, with the decision recorded. Which design fits best?
A. Teach analysts to right-click endpoints
B. A playbook that requests approval and then invokes the isolate action, with the resulting action tracked in the Action Center
C. A scheduled query that isolates hosts
D. An exception profile for the server group

**Correct answer: B** [K; confirm in your tenant. Playbook approval tasks are Domain 3]
* **A:** Manual and unaudited for the approval step.
* **C:** Scheduled queries produce results; they do not take actions.
* **D:** Exceptions suppress detections; they do not contain.
**Related objectives:** 5.4.2, 3.1, 2.4. **Extra review:** endpoint action vs playbook contrast.

---

## Hard-set scoring guide
* **9–10:** exam-ready for Domain 5.
* **6–8:** reread the limits tables, 5.2 status definitions and 5.4.8.
* **≤5:** redo the Easy and Medium sets first.
