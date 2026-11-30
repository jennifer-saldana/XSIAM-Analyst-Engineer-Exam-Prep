# Domain 1 Knowledge Checks: Hard (10)

Scenario-based, multi-concept questions. These are **original practice items**, not official exam questions. Tags: [V] verified against current Cortex docs, [K] product knowledge to confirm in your tenant.

---

### H1. Why did this alert not create an incident?
A custom correlation rule detects possible data staging. It produces alerts with severity **Medium**, but the rule's domain is set to **Health** by mistake. The query outputs `src_host` and `username`, both mapped to the standard fields. Analysts report that no incident ever appears, although the alerts are visible in the Issues table. What explains this, and what is the fix?

A. Mapping is wrong; remap to the IOC fields
B. Medium severity is too low; raise to Critical
C. Correlation rules can never join incidents; convert to a BIOC
D. Health-domain alerts do not qualify for incident grouping; change the domain to Security

**Correct answer: D** [V]
**Detailed explanation:** Grouping qualification needs **Security or Posture domain** and **Medium or higher** severity. Severity and mapping are fine here; the **domain** is the failing gate. Alerts outside those domains stay standalone.
* **A:** The fields are already mapped correctly, and "IOC fields" is not a mapping target concept.
* **B:** Medium already qualifies. Raising severity would not fix a domain failure.
* **C:** Correlation alerts do group; the case-grouping docs even describe optimising grouping for correlations.
**Related objectives:** 1.2.4, 1.3, 1.4.1.
**Review:** Domains vs severity as a two-condition gate; `Optimize case grouping in correlations`.

---

### H2. Reading a score breakdown
An incident shows a score of 90. Clicking it reveals: rule "PCI servers" +40 (matched by 3 alerts), rule "Domain Admins" +30 (1 alert), sub-rule "Weekend activity" +20 under the parent "Domain Admins". The SOC manager expected 40×3 + 30 + 20 = 170. Which statement best explains the actual total?

A. Sub-rules are ignored when the parent matched
B. The default behavior applies a rule's score only to the first matching alert, so PCI counts once: 40 + 30 + 20 = 90
C. SmartScore replaced the rule-based score
D. The score is capped at the highest single rule

**Correct answer: B** [V]
**Detailed explanation:** By default a score is applied to the **first** alert in the incident that matches a rule/sub-rule. Aggregation happens across *different* rules; the incident score is the combined total of alert scores. 40 + 30 + 20 = 90.
* **A:** Sub-rules add their score **when the parent matched**; they are not ignored.
* **C:** Rule match takes precedence over SmartScore, so SmartScore would not replace it.
* **D:** There is no "highest single rule" cap in the documented behavior.
**Related objectives:** 1.2.1, 1.3.
**Review:** *Case scoring*: sub-rules, aggregation, first-match default.

---

### H3. Choosing the correct detection mechanism
Threat intel says an attacker group uses `rundll32.exe` loading a DLL from `%APPDATA%` and then creating a scheduled task, using a **new DLL hash on every intrusion** and **rotating C2 domains**. The SOC wants durable detection. Which is the best primary approach?

A. IOC rules for each hash and domain
B. Starring configuration for the DLL path
C. A BIOC rule describing the rundll32/APPDATA/scheduled-task behavior, mapped to the MITRE technique
D. A scoring rule for `rundll32.exe`

**Correct answer: C**
**Detailed explanation:** Artifacts change per intrusion (hash, domains) so IOCs go stale immediately. The **technique** is stable, which is the BIOC use case. Mapping to MITRE also supports coverage reporting.
* **A:** Useful as a supplement for known hashes, but not durable.
* **B:** Starring flags; it does not detect.
* **D:** Scoring ranks incidents that already exist; it does not generate detections.
**Related objectives:** 1.4.3, 1.4.4, 1.3.
**Review:** IOC vs BIOC table; BIOC categories (Execution, Persistence).

---

### H4. Analytics did not alert
A new XSIAM tenant went live yesterday. An analyst expects an analytics alert for a user who logged on from an unusual country, but none exists. The Analytics Engine is enabled. Which is the **most likely** explanation?

A. The analytics engine needs time to build a baseline of normal behavior, and may also need Identity Analytics and the Cloud Identity Engine for user-based detections
B. Analytics alerts require writing a correlation rule first
C. Analytics only detects hash matches
D. The user is not starred

**Correct answer: A** [V that analytics "builds a baseline of normal activity" and lists the Cloud Identity Engine and Identity Analytics as prerequisites; the baseline duration is not documented, so do not assume a number]
* **B:** Analytics is not authored by you.
* **C:** That is IOC behavior.
* **D:** Starring has no effect on detection.
**Related objectives:** 1.1, 1.4.
**Review:** *Cortex XSIAM – Analytics*; *Enable the Analytics Engine and Identity Analytics*.

---

### H5. Prevented versus detected: the response decision
Two alerts arrive for one host in the same incident:
1. XDR Agent: "Behavioral Threat Protection", *Prevented (Blocked)*, High.
2. BIOC: "Scheduled task created by script", *Detected*, Medium, 40 seconds **after** the blocked event.
What is the correct reading?

A. Both were blocked, so close the incident
B. The BIOC alert is a duplicate of the agent alert
C. The incident should be excluded
D. The agent blocked one process, but the BIOC alert shows follow-on activity that was only detected, so persistence may exist and response is required

**Correct answer: D**
**Detailed explanation:** BIOC alerts are detect-only. A scheduled task after a blocked process implies another stage succeeded. The analyst must review the causality chain, remove persistence, and consider isolation.
* **A:** The BIOC never blocks [K].
* **B:** Different sources and different behaviors; not duplicates.
* **C:** Exclusions suppress; they are not an investigation outcome.
**Related objectives:** 1.4.2, 1.4.3, 1.1.
**Review:** `alert_action_status` [V]; response actions (Domain 5.4).

---

### H6. Prioritization policy design
A SOC wants: (a) incidents touching executives always visible via a single filter, (b) incidents touching domain controllers to rank above all others numerically, (c) a nightly scanner to stop inflating scores. Which combination meets all three?

A. (a) starring configuration on the executives asset group; (b) scoring rule on the domain controller group; (c) a more specific sub-rule or exclusion for the scanner
B. (a) scoring rule; (b) starring configuration; (c) disable the scoring rules
C. (a) featured fields; (b) incident domains; (c) SmartScore
D. (a) BIOC rule; (b) IOC rule; (c) correlation rule

**Correct answer: A** [V for starring/scoring behaviors]
**Detailed explanation:** (a) wants a **flag + filter** → starring. (b) wants a **numerical ranking** → scoring. (c) is noise caused by a broad rule → refine with sub-rule or exclusion rather than removing coverage.
* **B:** Reverses the tools and disables all scoring.
* **C:** Featured fields and domains do not rank; SmartScore is the fallback and does not fix a rule.
* **D:** Detection mechanisms, not prioritization.
**Related objectives:** 1.2.1, 1.2.2, 1.3.
**Review:** Prioritise vs tune distinction.

---

### H7. The missing identity data
A scoring rule targets the Azure AD group "Finance-Admins" (+50). Incidents with finance admin users are still scored by SmartScore and show no +50 entry in the breakdown. The correlation and agent data both include the usernames. What should you check first?

A. Whether SmartScore is turned off
B. Whether the alert is starred
C. Whether the Cloud Identity Engine is configured so group membership can be resolved
D. Whether the alert is in the Health domain

**Correct answer: C** [V: AD/Azure group and OU scoring rules require the Cloud Identity Engine]
**Detailed explanation:** Usernames alone do not tell XSIAM group membership. Without CIE, the group rule cannot match; no rule matched, so SmartScore became the fallback, which fits the symptom precisely.
* **A:** Turning SmartScore off would not make the rule match.
* **B:** Starring is independent of scoring.
* **D:** Health alerts would not be grouped at all, and the symptom says incidents exist.
**Related objectives:** 1.2.1, 1.3.
**Review:** Scoring precedence; Cloud Identity Engine setup.

---

### H8. Triage under pressure: source identification
An analyst has an alert with category **Domain Name**, an `alert_source` of IOC, and severity High. Another alert on the same host has category **Credential Access**, source BIOC, severity Medium. Which statements are correct? (Choose the best single answer.)

A. Both categories belong to the same list and are interchangeable
B. The second alert cannot group because BIOC is not a valid source
C. The first alert must be Prevented because IOC alerts always block
D. The first is an artifact-based match against a known-bad indicator; the second is a behavior-based match, and the two category lists are different

**Correct answer: D** [V]
* **A:** The two lists differ (BIOC behavior categories vs IOC indicator-type categories).
* **B:** BIOC alerts group normally when they meet domain and severity criteria.
* **C:** IOC alerts are detections; blocking needs prevention rules/policy [K].
**Related objectives:** 1.1, 1.4.3, 1.4.4.
**Review:** *Log format for IOC and BIOC issues*.

---

### H9. Noise versus coverage
A managed Analytics BIOC fires several times a week on a legitimate admin script from a jump host group. A junior analyst proposes disabling the rule. The SOC lead objects. What is the best approach, and why?

A. Edit the managed rule's logic to remove the script
B. Add a targeted exception for the script and host group, keeping the rule active elsewhere
C. Delete the managed rule
D. Star the jump host group so the alerts appear as high priority

**Correct answer: B** [K]
**Detailed explanation:** Managed content cannot be edited, only disabled or excepted. A scoped exception removes the specific false positive while preserving coverage on every other host.
* **A:** Managed logic is not editable.
* **C:** Managed rules are not deleted; and removing them reduces coverage.
* **D:** Starring raises visibility, the opposite of what is wanted.
**Related objectives:** 1.1, 1.3.
**Review:** Tuning vs prioritising; *Manage BIOC rules*.

---

### H10. End-to-end pipeline reasoning
A SOC engineer builds a correlation rule joining VPN logs and cloud audit logs. The rule fires correctly on test data and is set to Security domain, severity High. In production, alerts are created, but they appear as isolated incidents, one per alert, and none gets the +40 "Privileged users" score even though users are known privileged accounts. Which single change is most likely to fix **both** problems?

A. Map the rule's output columns (user, source IP, host) to the standard alert fields so grouping and scoring rules can match
B. Increase the schedule frequency
C. Change severity to Informational
D. Move the rule to the Health domain

**Correct answer: A** [V for the principle that correlation field mapping influences grouping; scoring matches on users/hosts/IPs; exact UI label [K]]
**Detailed explanation:** Both symptoms share one root cause: the alerts do not carry standardised entity fields. Grouping uses artifact association and related entities; scoring matches users, hosts and IPs. Mapping supplies those entities for both.
* **B:** Frequency does not add missing entity data.
* **C:** Informational is below the Medium threshold and would stop incidents altogether.
* **D:** Health is not groupable.
**Related objectives:** 1.2.3, 1.2.4, 1.3, 1.4.1 (and 2.7 grouping).
**Review:** *Optimize case grouping in correlations*; *Case scoring*.

---

## Hard-set scoring guide
* **9-10:** exam-ready for Domain 1.
* **6-8:** reread 1.2.4 (gating) and 1.3.2 (policy design), then redo the misses.
* **≤5:** redo the Easy and Medium sets first, then retry.
