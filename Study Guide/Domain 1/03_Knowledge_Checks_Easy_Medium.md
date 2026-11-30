# Domain 1 Knowledge Checks: Easy (10) and Medium (10)

These are **original practice questions**, not official exam items. Fact tags [V]/[K] follow the convention in file 00: [V] was verified against the Cortex docs; [K] is product knowledge to confirm in your tenant.

---

# EASY QUESTIONS (Fundamentals, definitions, basic workflows)

### E1. Which description best defines a BIOC rule?
A. A rule that learns a baseline of normal activity with machine learning
B. A rule that matches a specific file hash, IP address or domain
C. A scheduled XQL query that joins multiple datasets
D. A rule that detects a pattern of behavior regardless of the specific artifact

**Correct answer: D**
**Explanation:** BIOC = *Behavioral* Indicator of Compromise. It detects **how** something is done (for example Office spawning PowerShell) instead of **what** specific artifact is involved.
* **A is wrong:** that is the **Analytics engine**, which you enable but do not write.
* **B is wrong:** that is an **IOC** (artifact-based; categories Hash, IP, Domain Name and so on) [V].
* **C is wrong:** that is a **correlation rule**.
**Review:** *Log format for IOC and BIOC issues* [V]; *Create a BIOC rule*.

---

### E2. Which alert categories belong to IOC alerts?
A. Hash, IP, Path, Domain Name, Filename, Mixed
B. Persistence, Credential Access, Lateral Movement
C. Security, Health, Posture
D. Informational, Low, Medium, High, Critical

**Correct answer: A**
**Explanation:** IOC categories describe the **indicator type** [V].
* **B:** BIOC (behavior) categories [V].
* **C:** these are **domains**, not categories.
* **D:** these are **severity** levels.
**Review:** *Log format for IOC and BIOC issues*.

---

### E3. What does an incident score represent?
A. How severe the single most serious alert in the incident is
B. The number of alerts in the incident
C. How urgent the incident is, to help the analyst prioritise investigations
D. The confidence that the incident is a true positive

**Correct answer: C**
**Explanation:** A score is "a number that shows how urgent a case is, so you can prioritize investigations" [V].
* **A:** that describes severity, which belongs to an *alert*.
* **B:** alert count is a separate attribute.
* **D:** scoring is about urgency/priority, not true-positive confidence.
**Review:** *Case scoring* [V].

---

### E4. Which are the three incident scoring methods?
A. Rule-based, SmartScore, Manual
B. Severity-based, Count-based, Time-based
C. Static, Dynamic, Hybrid
D. Analytics, BIOC, IOC

**Correct answer: A** [V]
* **B, C:** invented.
* **D:** these are alert *sources*, not scoring methods.
**Review:** *Case scoring*, "Types of scoring".

---

### E5. What is the effect of starring an alert through a starring configuration?
A. The alert's severity is raised to Critical
B. The alert and its linked incident are marked with a star and can be filtered
C. The alert is suppressed from the incident queue
D. The alert is automatically escalated to an external ticketing system

**Correct answer: B** [V]
* **A:** starring does not change severity.
* **C:** suppression is the job of exclusions.
* **D:** escalation would need a playbook; starring is a flag.
**Review:** *Case starring*.

---

### E6. Which alert source can **prevent** a threat directly on the endpoint?
A. Correlation rule
B. IOC rule
C. BIOC rule
D. XDR Agent

**Correct answer: D**
**Explanation:** The agent's protection modules can block on the host (in Block mode). The others only detect and alert; any response is manual or playbook-driven [K].
**Review:** *Endpoint security profiles*; *Log format for IOC and BIOC issues* (`alert_action_status`) [V].

---

### E7. A correlation rule is best described as:
A. A list of known-bad hashes
B. A machine-learning baseline
C. A scheduled XQL query over ingested data that generates alerts on matches
D. A policy that controls agent protection modules

**Correct answer: C** [K]
* **A:** IOC. **B:** Analytics. **D:** endpoint profile/policy.
**Review:** *Create a correlation rule*.

---

### E8. In current Cortex XSIAM documentation, what is the newer term for an "incident"?
A. Finding
B. Case
C. Event
D. Indicator

**Correct answer: B** [V]
**Explanation:** The docs describe *Case scoring*, *Case starring* and *Case grouping*. The datasheet still says "incident".
* **A:** findings are non-actionable informational state from scans [V]. **C:** events are logged activities [V]. **D:** an indicator is an artifact.
**Review:** *Case concepts*; *Issues, findings, and events*.

---

### E9. Which alerts qualify to be promoted into (grouped into) an incident?
A. Any alert of any severity in any domain
B. Only Critical alerts
C. Only alerts from the XDR Agent
D. Alerts in the Security or Posture domain with Medium severity or higher

**Correct answer: D** [V from *Case grouping*]
* **A:** domain and severity gate it. **B:** Medium and up qualify. **C:** all sources can group.
**Review:** *Case grouping*.

---

### E10. Which statement about analytics alerts is correct?
A. They require the Analytics Engine to be enabled and rely on a learned baseline
B. They are written by the SOC using XQL
C. They match only known-bad hashes
D. They are generated only by the endpoint agent

**Correct answer: A** [V: docs say it "builds a baseline of normal activity, and raises analytics alerts"; prerequisites include enabling the Analytics Engine]
* **B:** correlation rules. **C:** IOC. **D:** analytics uses data from many sensors.
**Review:** *Cortex XSIAM – Analytics*; *Enable the Analytics Engine and Identity Analytics*.

---

# MEDIUM QUESTIONS (Workflows, investigation, feature selection, navigation)

### M1. The SOC wants any alert involving the "Payment Gateway" business application to be visibly marked and filterable regardless of severity. What should be configured?
A. A scoring rule with a score of 0
B. An alert exclusion for the application
C. A starring configuration matching the business application name
D. A BIOC rule for the application

**Correct answer: C** [V]
**Explanation:** Starring configurations auto-star alerts (and their incidents) based on assets, hosts, or business application names, and support a "starred only" filter.
* **A:** a score of 0 does nothing. A scoring rule would add a *number*, not a flag.
* **B:** exclusions *suppress* alerts. Opposite of the goal.
* **D:** BIOC is detection logic, not prioritisation.
**Review:** *Case starring*; *Create a starring configuration*.

---

### M2. An incident has no matching scoring rule. SmartScore is enabled and the tenant has been collecting data for weeks. What score does the incident receive?
A. No score until an analyst sets one
B. A rule-based score of 0
C. The highest alert severity converted to a number
D. A SmartScore

**Correct answer: D** [V]
**Explanation:** Precedence: rule match → else SmartScore (when enough data) → else manual.
* **A:** only if there is also insufficient data for SmartScore.
* **B, C:** no such behaviour.
**Review:** *Case scoring*.

---

### M3. A scoring rule for the AD group "Domain Admins" never matches, although the user is clearly a member. What is the most likely missing prerequisite?
A. The Cloud Identity Engine is not configured
B. SmartScore is disabled
C. The alert is below High severity
D. The incident is not starred

**Correct answer: A** [V: scoring rules based on AD/Azure groups and OUs require the Cloud Identity Engine]
* **B:** SmartScore is independent of rule matching.
* **C:** severity is not a prerequisite for scoring-rule matching.
* **D:** starring is independent.
**Review:** *Case scoring* caveats; *Cloud Identity Engine*.

---

### M4. You are viewing an incident score of 130 and want to know why. What do you do?
A. Open the audit log
B. Click the score in the incident details pane to see the breakdown
C. Re-run the scoring rule manually
D. Export the XQL query

**Correct answer: B** [V]
* **A, C, D:** not the documented method.
**Review:** *Case scoring*, "how the score is calculated".

---

### M5. A custom correlation rule produces alerts, but none appear in any incident. The rule's severity is Low and its domain is Security. What is the cause?
A. Correlation rules cannot create incidents
B. The domain must be Health
C. Low severity does not qualify for incident promotion; Medium or higher is required
D. The rule must be converted to a BIOC

**Correct answer: C** [V]
**Explanation:** Qualification requires Security/Posture domain **and** Medium+ severity.
* **A:** they can feed incidents through grouping. **B:** Health is *not* groupable. **D:** not required.
**Review:** *Case grouping*; *Optimize case grouping in correlations*.

---

### M6. Which Cortex XSIAM menu path manages starring configurations in the current interface?
A. Investigation & Response → Search → Query Center
B. Inventory → Endpoints → Policy Management
C. Threat Management → Detection Rules → IOC
D. Cases & Issues → Case Configuration → Starred Issues

**Correct answer: D** [V]
* **A:** query tools. **B:** endpoint policy. **C:** IOC rules.
**Review:** *Case starring*; *Use the Cortex XSIAM interface*.

---

### M7. An analyst receives an alert: "Detected (Reported)", source XDR Agent, ransomware behavior. What should the analyst conclude?
A. The agent only reported it, so the analyst should respond (for example isolate) and consider profile mode
B. The threat was blocked and no action is needed
C. The alert is a false positive because it is not Prevented
D. The alert came from a correlation rule

**Correct answer: A**
**Explanation:** *Detected (Reported)* means the agent did not block. `alert_action_status` distinguishes Detected vs Prevented variants [V].
* **B:** that is *Prevented (Blocked)*. **C:** no. **D:** wrong source.
**Review:** *Log format for IOC and BIOC issues*; Endpoint profiles.

---

### M8. A threat report lists 20 SHA256 hashes. What is the fastest way to detect them across endpoints?
A. Write a correlation rule per hash
B. Create a BIOC rule for each hash
C. Create IOC rules (bulk upload) of type Hash
D. Wait for analytics to learn them

**Correct answer: C** [K]
* **A:** possible but slow and unnecessary. **B:** BIOC is behavior. **D:** analytics does not ingest your intel.
**Review:** *Create an IOC rule*; Threat intelligence (Domain 6).

---

### M9. An SOC lead wants to surface critical-asset incidents first in the queue with a number that stacks across multiple factors (asset group + admin user). Which feature?
A. Alert starring
B. Featured fields
C. Incident domains
D. Rule-based scoring with sub-rules

**Correct answer: D** [V]
**Explanation:** Scores add up (aggregate), and sub-rules refine logic. Starring is a single flag, so it cannot stack.
* **A:** a flag, not a stackable number. **B:** display only. **C:** categorisation and grouping gate.
**Review:** *Case scoring*.

---

### M10. An engineer says: "My custom correlation alert for VPN spray has empty host and user fields, so it never groups and no scoring rule fires." What is the fix?
A. Change domain to Health
B. Map the query's output fields to the standard alert fields (host, user, IP)
C. Disable SmartScore
D. Convert it to an IOC

**Correct answer: B** [V that "Custom correlation rules can influence grouping through field mapping"]
* **A:** Health is excluded from grouping. **C:** unrelated. **D:** IOC is for artifacts.
**Review:** *Optimize case grouping in correlations*; featured fields [K].

---

*(M1-M10 above are the ten required medium questions. M11 below is an extra bonus question.)*

### M11 (bonus). Which statement about managed (Palo Alto-provided) Analytics BIOC rules is correct?
A. You can disable them or add exceptions but not edit the logic
B. You can edit the logic like any custom BIOC
C. They cannot be disabled
D. They run only in Report mode

**Correct answer: A** [K]
* **B:** managed content is not editable. **C:** disabling is allowed. **D:** invented.
**Review:** *Manage BIOC rules*; *Analytics BIOC*.

---

## Self-scoring guide
* **Easy:** 9-10 correct = solid fundamentals. ≤ 7 = reread 1.1 and 1.4.
* **Medium:** 8+ correct = ready for hard. ≤ 6 = reread 1.2 and 1.3, then redo.
