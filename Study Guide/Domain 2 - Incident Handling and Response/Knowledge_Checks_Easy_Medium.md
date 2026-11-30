# Domain 2 Knowledge Checks: Easy (10) and Medium (10)

Original practice questions, **not official exam items**. Tags: [V] verified against current Cortex docs this session; [K] product knowledge to confirm. Correct-answer positions are varied across A-D on purpose.

Answer key at a glance: E1 C · E2 A · E3 D · E4 B · E5 C · E6 A · E7 D · E8 B · E9 C · E10 A · M1 D · M2 B · M3 A · M4 C · M5 D · M6 B · M7 C · M8 A · M9 D · M10 B

---

# EASY QUESTIONS

### E1. Which statement best describes a case (incident) in current Cortex XSIAM documentation?
A. A single detection produced by one rule
B. A non-actionable list of vulnerabilities on an asset
C. A defined problem created by connecting related issues into a single story
D. A saved XQL query that runs on a schedule

**Correct answer: C** [V]
**Explanation:** A case is "a defined problem created by connecting related issues into a single story," and holds issues, assets and artifacts.
* **A:** that is an **issue (alert)**.
* **B:** that describes **findings**, which are non-actionable scan state [V].
* **D:** that is a scheduled query.
**Review:** *What are cases?*; *Issues, findings, and events*.

---

### E2. Which two conditions must an issue meet to qualify automatically for case grouping?
A. Security or Posture domain, and Medium severity or higher
B. Any domain, and High severity only
C. Health domain, and Medium severity or higher
D. Security domain only, any severity

**Correct answer: A** [V]
* **B:** domain matters, and Medium (not just High) qualifies.
* **C:** Health is not groupable.
* **D:** severity also matters; Posture also qualifies.
**Review:** *Case grouping*; *What are cases?*.

---

### E3. What is the Causality Group Owner (CGO)?
A. The analyst assigned to the case
B. The last process to run before an alert fires
C. The user account that triggered the alert
D. The process the engine identifies as responsible for the activity behind an alert, the first process in the chain that is not part of the normal default flow

**Correct answer: D** [V]
* **A:** that is a case owner/assignee.
* **B:** the CGO is the **first** non-default process, not the last.
* **C:** the CGO is a **process**, not an account.
**Review:** *What is Causality?*.

---

### E4. Which process is typically **left out** of a causality chain so that the chain starts from its children?
A. `powershell.exe`
B. `explorer.exe`
C. `winword.exe`
D. `rundll32.exe`

**Correct answer: B** [V: `explorer.exe` and `services.exe` are named spawners that are typically left out]
* **A, C, D:** these are ordinary processes that **do** appear and can be CGOs or children.
**Review:** *What is Causality?*.

---

### E5. What does the **Isolate an Endpoint** response action do?
A. Deletes all files on the host
B. Shuts the host down
C. Blocks all network traffic except traffic to Cortex XSIAM
D. Disables the user account that is signed in

**Correct answer: C** [V]
* **A:** that is not isolation. Search and Destroy deletes only malicious files.
* **B:** isolation does not power off the host.
* **D:** account actions are done through identity tools or playbooks, not endpoint isolation [K].
**Review:** *Response actions*.

---

### E6. What is required before an analyst can use the Forensics capability?
A. The Forensics add-on
B. A Python 3.7 script on the endpoint
C. A scheduled query
D. The Cloud Identity Engine

**Correct answer: A** [V: "Requires the Forensics add-on"]
* **B:** Python 3.7 is for Run Scripts, not Forensics.
* **C:** scheduled queries are unrelated.
* **D:** the Cloud Identity Engine supports identity features and scoring, not Forensics.
**Review:** *Forensics*.

---

### E7. A threat report from a third-party vendor with well-defined characteristics is an example of what?
A. A finding
B. A case initiative
C. An analytics baseline
D. A lead

**Correct answer: D** [V: a lead includes external threat intelligence with well-defined characteristics]
* **A:** findings are scan-derived asset states [V].
* **B:** initiatives track long-term security programs [V].
* **C:** baselines belong to the analytics engine.
**Review:** *Research a known threat*.

---

### E8. In a case, which of the following is an **artifact** rather than an asset?
A. A user account
B. A file hash
C. A host with the agent installed
D. An Active Directory group

**Correct answer: B** [V: artifacts are observables such as IP addresses and file hashes; assets are hosts and users]
* **A, C:** users and hosts are assets.
* **D:** groups relate to identity data, not a case artifact in the verified examples [K].
**Review:** *Investigate artifacts and assets*.

---

### E9. Which of the following is a **correct** order of the case lifecycle stages?
A. Detection → Case grouping → Issue generation → Response → Case analysis → Resolution
B. Issue generation → Detection → Case grouping → Case analysis → Resolution → Response
C. Detection → Issue generation → Case grouping → Case analysis → Response → Resolution
D. Case analysis → Detection → Issue generation → Case grouping → Resolution → Response

**Correct answer: C** [V: *Case lifecycle*]
* **A, B, D:** each swaps stages. Grouping cannot precede issue generation, and Response comes before Resolution.
**Review:** *Case lifecycle*.

---

### E10. Which tool is used to build an XQL query when hunting from a lead, according to the documentation?
A. Query Builder
B. Action Center
C. Grouping Graph
D. Live Terminal

**Correct answer: A** [V: *Research a known threat*, step 1]
* **B:** Action Center tracks/launches endpoint actions.
* **C:** Grouping Graph shows issue/artifact links in a case.
* **D:** Live Terminal is a remote shell on an endpoint.
**Review:** *Research a known threat*; *Build XQL queries*.

---

# MEDIUM QUESTIONS

### M1. A custom correlation rule produces 150 issues a week at **Low** severity in the **Security** domain. The SOC sees the issues in the Issues table but never sees a case. What explains this?
A. The domain must be Hunting for correlation rules
B. Correlation rules cannot ever feed cases
C. The rule is missing a MITRE mapping
D. Low-severity correlation issues are not grouped; Medium or higher is required

**Correct answer: D** [V: "Low-severity correlation issues are not grouped"]
* **A:** Hunting is not a requirement and does not auto-group [V].
* **B:** correlation issues at Medium or higher **do** feed cases [V].
* **C:** MITRE mapping is descriptive and does not affect grouping.
**Review:** *What are cases?*; *Optimize case grouping in correlations*.

---

### M2. A case has been open for 34 days and is still under investigation. A new, clearly related issue appears on the same host, but the analyst finds it in a **new case**. What explains this?
A. The new issue was in the Health domain
B. The first case passed the 30-day threshold, so it stopped accepting issues
C. Cases can never accept issues after the first investigation step
D. The auto-resolved reopen window of six hours expired

**Correct answer: B** [V: thresholds are 30 days since creation, 14 days since last issue, 1,000 issues]
* **A:** Health issues would not be grouped at all, so no new case would form either.
* **C:** cases accept issues until a threshold is hit.
* **D:** the six-hour window applies only to cases resolved as **Resolved - Auto Resolved**; the scenario says the case is still under investigation.
**Review:** *Case thresholds*.

---

### M3. Two issues on different hosts both involve the same SHA256. Which grouping methodology most directly explains why they were placed in one case?
A. Artifact association
B. Exact match detection
C. Related entities
D. Case initiatives

**Correct answer: A** [V: artifact association groups issues that share core artifacts such as SHA256, HostName, UserName]
* **B:** exact match groups **similar detections for the same entities**, not different hosts sharing a hash.
* **C:** related entities concerns related assets within a close timeframe.
* **D:** initiatives track long-term programs [V], not grouping.
**Review:** *Case grouping*.

---

### M4. An analyst wants to follow the process tree from a suspicious hunt result back to the process that started the activity. Which view should they use?
A. Grouping Graph
B. Issue feed
C. Causality view
D. Query Center

**Correct answer: C** [V: *Research a known threat* step 3]
* **A:** shows links between issues and artifacts, not process lineage.
* **B:** a chronological case lifecycle view.
* **D:** shows query results and history.
**Review:** *What is Causality?*; *Research a known threat*.

---

### M5. A cloud audit log issue is opened by an analyst. They look for the CGO but cannot find one. What is the most accurate explanation?
A. The issue was prevented by the agent
B. The Forensics add-on is not installed
C. The causality chain is corrupted
D. Cloud issues use the Cloud Causality View, in which CGOs do not appear

**Correct answer: D** [V]
* **A:** an agent action is unrelated to cloud audit logs.
* **B:** Forensics does not affect causality views.
* **C:** nothing indicates corruption; this is expected behavior.
**Review:** *What is Causality?*.

---

### M6. A Windows endpoint ran malware that modified registry run keys before it was blocked. The analyst wants XSIAM to investigate the causality chain and suggest clean-up of affected processes, files and registry keys. Which action fits?
A. Search and Destroy Malicious Files
B. Remediate Changes from Malicious Activity
C. Isolate an Endpoint
D. Initiate a Live Terminal Session

**Correct answer: B** [V]
* **A:** searches for and deletes known or suspected malicious **files**; it doesn't work from the chain to suggest registry clean-up.
* **C:** contains the host but doesn't undo changes.
* **D:** a manual remote session; possible, but the question describes a guided, chain-based suggestion.
**Review:** *Response actions*.

---

### M7. The same malicious hash is found on a Linux server. The analyst tries **Search and Destroy Malicious Files** but it is unavailable. What should they do?
A. Reinstall the agent with a newer policy
B. Escalate to the Forensics add-on team to unlock it
C. Use a Live Terminal session or a script on the Linux host
D. Use Remediate Changes from Malicious Activity

**Correct answer: C** [V: Search and Destroy lists Windows and Mac only; Live Terminal supports Linux 7.0+ and Run Scripts Linux 7.1+]
* **A:** version or policy won't add Linux support for this action.
* **B:** Forensics is unrelated.
* **D:** Remediate Changes is **Windows only** [V].
**Review:** *Response actions*.

---

### M8. An analyst opens a case and wants to understand **why** four separate issues are in the same case, especially which artifacts they share. Where do they look?
A. Overview → Grouping Graph
B. The Timeline tab
C. Settings → Case Configuration → Scoring
D. Investigation & Response → Search → Scheduled Queries

**Correct answer: A** [V: the Grouping Graph is a visual map of how issues and artifacts are linked, including shared artifacts]
* **B:** the Timeline shows case lifecycle and records, not shared-artifact relationships.
* **C:** scoring rules affect ranking, not grouping explanation.
* **D:** scheduled queries repeat searches.
**Review:** *Analyze case details*; *Case grouping*.

---

### M9. A user cannot open the Cases page even though their role has **Cases and Issues** set to View. An administrator wants to check the likely prerequisite. What should they check?
A. That the user has installed the Cortex XDR agent
B. That the Forensics add-on is installed
C. That SmartScore is enabled
D. That **Playbooks** (under Investigation & Response → Automations) is set to View or View/Edit first

**Correct answer: D** [V: an administrator must enable Playbooks first, then Cases and Issues]
* **A:** the agent is endpoint-side, not related to UI permissions.
* **B:** Forensics is a separate add-on.
* **C:** SmartScore affects scoring.
**Review:** *Overview of cases* (access prerequisite); *Investigate issues*.

---

### M10. A hunter has found a suspicious `regsvr32.exe` behavior in several hosts and wants it to **generate issues automatically in the future**. According to the documented hunting workflow, what should they do?
A. Save the query as a scheduled query, which automatically creates issues
B. Identify the characteristics and create a BIOC or correlation rule, then test and tune it
C. Add the hostnames as IOCs of type Hash
D. Create a manual case in the Hunting domain

**Correct answer: B** [V: *Research a known threat*, step 5]
* **A:** a scheduled query repeats a search and stores results; it does not generate issues by itself [K].
* **C:** the artifacts are **behavior**, not file hashes; hostnames are not hash IOCs.
* **D:** a manual case documents but does not detect future events.
**Review:** *Research a known threat*; *Create a BIOC rule*; *Create a correlation rule*.

---

## Self-scoring guide
* **Easy:** 9-10 = solid. 7 or fewer: reread 2.1 and 2.2.3.
* **Medium:** 8+ = ready for hard. 6 or fewer: reread 2.4 and 2.5, then redo.
