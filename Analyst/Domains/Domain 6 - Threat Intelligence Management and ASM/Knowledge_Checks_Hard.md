# Domain 6 Knowledge Checks: Hard (10)

Scenario-based, multi-concept, original practice items (**not official exam questions**). Tags: [V] verified, [K] product knowledge. Correct-answer letters are deliberately varied.

---

### H1. The conflicting feeds

Feed X (reliability B) reports `cdn-update.net` as Malicious. Feed Y (reliability B) reports it Benign. A third-party enrichment integration (A+) reports Suspicious. No manual verdict exists. What is the indicator's verdict, and why?

A. Malicious, because the worst verdict wins among feeds
B. Suspicious, because the third-party enrichment has higher reliability than the feeds
C. Benign, because it is the most recent
D. Unknown, because sources disagree

**Correct answer: B** [V]
**Explanation:** The verdict comes from the **highest-reliability source**. Third-party enrichment (A+) outranks feeds (A through F; B here). The "worst verdict wins" rule only applies **between sources of equal reliability**.

* **A:** correct *only* for the two feeds in isolation; it ignores the higher-reliability enrichment.
* **C:** recency does not decide verdicts.
* **D:** conflicts are resolved, not left Unknown.
  **Related objectives:** 6.2, 6.4.
  **Extra concepts:** Admiralty matrix; per-instance feed reliability.

---

### H2. Rule built, nothing happens

A CTI analyst imports 20 hashes (verdict Malicious) and builds a **Prevention Rule** targeting Tags = `loader-q`. Two days later a user executes one of the files and it runs. In the issue list, no issues exist. The indicators show Status = Active. Which cause is **most likely**?
A. Prevention rules require IP indicators
B. The rule severity was set to Low
C. The indicators lack a MITRE ID
D. The rule was never added to a Restrictions profile with Custom Indicator Prevention Rules Enabled and assigned by policy

**Correct answer: D** [V]
**Explanation:** Prevention is enforced **by the agent through a Restrictions profile**. Without the setting enabled and the profile applied, the rule is inert.

* **A:** prevention supports **files only**.
* **B:** severity affects the issue, not enforcement; and no issue exists because nothing was blocked.
* **C:** MITRE ID is an optional filter.
  **Related objectives:** 6.3, Domain 5.1.
  **Extra concepts:** Policy Management → Prevention → Profiles; policy assignment order.

---

### H3. Choosing the right artifact response

A threat report lists a C2 **domain**, a **hash**, and a **public IP**. The SOC wants the hash **blocked** on endpoints and the domain and IP **alerted** on. Which combination is correct?
A. Prevention rule for all three
B. Detection rule for the hash; prevention rule for domain and IP
C. Prevention rule for the hash (with a Restrictions profile); detection rule(s) for the domain and IP
D. Two prevention rules and one BIOC rule

**Correct answer: C** [V]

* **A, B:** prevention supports files only. **D:** BIOC is behavior and not artifact matching.
  **Related objectives:** 6.3, 1.4.3-1.4.4.
  **Extra concepts:** Issue Source *XDR Agent* vs *Threat Intelligence*.

---

### H4. Manual verdict and refresh

An analyst set `portal.partner.org` to Benign manually after a feed flagged it. Six months later the partner is compromised. The feed now reports Malicious, but rules do not fire. What explains it, and how should the analyst allow recalculation?
A. The manual verdict has the highest reliability (A+++) and persists through enrichment; set it to Unknown and enrich to recalculate
B. Feeds cannot update indicators after the first import; delete and re-import
C. The rule's severity is too low
D. Expired indicators always return as Malicious automatically

**Correct answer: A** [V, with the documented caveat that other documentation text says Unknown set via CLI stops overwriting; test this in a lab]
**Explanation:** Manual = A+++; **enriching without resetting keeps the manual verdict**. Setting to Unknown then enriching recalculates from integrations.

* **B:** false. **C:** severity does not stop matching. **D:** not documented behaviour.
  **Related objectives:** 6.2, 6.4.
  **Extra concepts:** `!setIndicators`; comments for audit trail.

---

### H5. Asset upload planning

An admin must onboard 650 acquired domains and a /24 range of IPs. Which approach is valid under the documented limits?
A. One CSV with all 650 domains and the /24
B. Split the domains into requests of at most 500 assets; specify IP ranges as IP_Range; ensure BusinessUnits match exactly
C. Upload certificates for each domain first
D. Upload IPv6 ranges for the /24

**Correct answer: B** [V]

* **A:** exceeds **500** assets per upload. **C:** certificates cannot be uploaded. **D:** IPv6 ranges cannot be uploaded and a /24 is IPv4.
  **Related objectives:** 6.6.
  **Extra concepts:** Pending Review ≤ 5 days; one bad row fails the whole request.

---

### H6. Removal consequences

An admin removes the paid-level domain `oldbrand.com` through a removal request. Which statements are all correct?
A. Subdomains remain; alerts remain; price drops
B. Within 24 hours the domain, its subdomains, and related alerts, incidents and services are removed; the contract price is not reduced
C. The removal takes 5 days and requires a review
D. Only the root domain is removed; subdomains need separate requests

**Correct answer: B** [V]

* **A, D:** subdomains are removed with a paid-level domain; price is unchanged.
* **C:** the five-day figure applies to **upload** review, not removal.
  **Related objectives:** 6.6.
  **Extra concepts:** *Undo Asset Removal* while in Removed state.

---

### H7. The emerging threat to action

A new unauthenticated RCE affects an internet-facing gateway product. In Emerging Vulnerabilities, the event shows two affected services in your environment, but **no issues** exist for it. Choose the best next steps.
A. Wait; issues will always appear automatically regardless of rules
B. Delete the event
C. Open an incident manually and close it
D. Review the details page (threat summary, affected services), enable the relevant attack surface rule(s), expect findings within 24 hours, and follow remediation guidance

**Correct answer: D** [V]
**Explanation:** Most attack surface rules are **disabled by default**; enabling the related rule produces findings/issues within about 24 hours.

* **A:** false; most rules are off. **B:** not possible/appropriate. **C:** bypasses the process.
  **Related objectives:** 6.7, 6.8.
  **Extra concepts:** CVSS/EPSS; RBAC **Attack Surface Rules** permission.

---

### H8. Case or no case?

An enabled attack surface rule creates two issues. Issue 1 (exposed admin portal) is Medium and Posture domain. Issue 2 (weak TLS on a marketing site) is Low and Posture domain. What happens under case grouping?
A. Both create cases
B. Issue 1 qualifies for case grouping; Issue 2 does not (Low severity)
C. Only Issue 2 creates a case
D. Neither creates a case

**Correct answer: B** [V for the gate; K that ASM issues land in Posture]

* **A, C, D:** misapply the Medium-or-higher requirement.
  **Related objectives:** 6.8, 1.2.4.
  **Extra concepts:** Severity override on attack surface rules can change whether issues qualify; if the SOC wants weak TLS tracked as a case, raise the rule's severity (your change overrides default updates).

---

### H9. Relationships in a hunt

An analyst opens a Malicious domain in Quick View and finds no relationships. The URLhaus feed integration is configured. Another team member says OTX v2 relationships appear automatically for other indicators. What is the best explanation and fix?
A. Relationships can only be created by Cortex support
B. Relationships are generated only after case closure
C. Relationships are created automatically only when **Create relationships** is selected in the integration settings; otherwise add them manually, via playbook, or with CreateIndicatorRelationship
D. Verdict must be Benign before relationships can exist

**Correct answer: C** [V]

* **A, B, D:** not documented.
  **Related objectives:** 6.5, 6.1.
  **Extra concepts:** `related-to` default; revoke; Has Related Issues / Campaign filters.

---

### H10. End-to-end program design

A SOC wants: (1) known ransomware hashes blocked, (2) suspicious domains alerted, (3) a stale feed's IPs no longer causing false positives, (4) an alert when new internet-facing assets appear that no one owns, and (5) rapid answers to "are we exposed?" for big CVEs. Which mapping is correct?

A. (1) prevention rule + Restrictions profile; (2) detection rule on domains; (3) expire or delete+exclude those indicators; (4) review External Surface assets and enabled attack surface rules; (5) Emerging Vulnerabilities
B. (1) detection rule; (2) prevention rule; (3) disable all rules; (4) correlation rule; (5) Query Builder
C. (1) BIOC; (2) IOC; (3) increase severity; (4) starring; (5) scoring rules
D. (1) prevention rule on IPs; (2) delete indicators; (3) enrichment; (4) playbook; (5) Policy Management

**Correct answer: A** [V for each element; K for nothing material]

* **B:** reverses prevention/detection and drops coverage. **C:** wrong tools. **D:** prevention does not support IPs.
  **Related objectives:** 6.1-6.8.
  **Extra concepts:** prioritise vs tune (Domain 1.3).

---

## Scoring guide

* **9-10:** exam-ready for Domain 6.
* **6-8:** reread 6.2 (reliability logic), 6.3 (prevention vs detection) and 6.6 (limits), then redo the misses.
* **≤5:** redo Easy and Medium first.

> **Uncertainty flag:** H4 relies on documentation that is internally inconsistent about "Unknown" behavior. Real exam wording may vary; check in a lab.
