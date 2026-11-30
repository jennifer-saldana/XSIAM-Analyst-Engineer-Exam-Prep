# Domain 6 Knowledge Checks: Easy (10) and Medium (10)

Original practice questions, **not official exam items**. Tags: [V] verified against current Cortex docs this session; [K] product knowledge to confirm. Correct-answer letters are deliberately mixed.

---

# EASY QUESTIONS

### E1. Which are the four indicator verdict values in Threat Intel Management?
A. Good, Bad, Suspicious, Unknown
B. Benign, Malware, Grayware, Phishing
C. Informational, Low, Medium, High
D. Unknown, Benign, Suspicious, Malicious

**Correct answer: D** [V]
* **A:** "Good/Bad" is older XSOAR wording, not the current verdict values.
* **B:** WildFire *file* verdict categories (plus Unknown) [K].
* **C:** severity scale.
**Review:** *Indicator verdict*.

---

### E2. Which indicator types can a **prevention** indicator rule use?
A. IP addresses and domains
B. File indicators only (SHA256 and MD5)
C. URLs and email addresses
D. Any indicator type

**Correct answer: B** [V]
* **A:** IPs and domains are **detection only**. **C, D:** unsupported for prevention.
**Review:** *Generate issues from indicators using indicator rules for prevention and detection*.

---

### E3. What does the Issue Action show when a prevention indicator rule blocks a file?
A. Detected
B. Reported
C. Prevented (Blocked)
D. Quarantined (Pending)

**Correct answer: C** [V]. Issue Source is *XDR Agent*.
* **A:** that is the detection-rule action (Source *Threat Intelligence*). **B, D:** not the documented values for this rule.
**Review:** same page.

---

### E4. Which source has the **highest** reliability when XSIAM calculates an indicator's verdict?
A. A feed rated A
B. Third-party enrichment
C. A reputation script
D. A manual verdict set by an analyst

**Correct answer: D** [V]. Manual = A+++, reputation script A++, third-party enrichment A+, feed A to F.
* **A, B, C:** all lower than manual.
**Review:** *Indicator verdict*.

---

### E5. Two sources of **equal** reliability return Malicious and Benign. What verdict results?
A. Malicious, because the worst verdict wins at equal reliability
B. Suspicious, an average of the two
C. The most recent one
D. Benign, because the safer verdict wins

**Correct answer: A** [V]
* **D:** the opposite. **B:** XSIAM does not average. **C:** recency applies to ordinary fields at equal reliability, **not** verdicts.
**Review:** *Indicator verdict*.

---

### E6. What is the attack surface threat response center called in the XSIAM interface?
A. Exposure Dashboard
B. Emerging Vulnerabilities
C. Threat Intelligence Hub
D. Attack Surface Testing

**Correct answer: B** [V]. Path: **Posture Management → Vulnerability Management → Emerging Vulnerabilities**.
* **A, C:** not documented names. **D:** a different ASM detection feature.
**Review:** *Emerging Vulnerabilities*.

---

### E7. What is the default state of most attack surface rules?
A. Enabled
B. Disabled
C. Enabled at Critical severity
D. Deprecated

**Correct answer: B** [V]. Rules made available to a select set of customers are enabled by default.
* **A:** opposite. **C:** Critical is never a default. **D:** deprecated rules are no longer recommended, not the default.
**Review:** *Attack surface rules*.

---

### E8. What can an analyst do from the XSIAM Indicators page to bring in a STIX file?
A. Use the upload button at the top right
B. Paste it in the War Room only
C. Email it to the tenant
D. STIX files cannot be imported

**Correct answer: A** [V]
* **B:** the War Room is for commands/extraction, not the documented STIX upload. **C, D:** false.
**Review:** *Indicator management*.

---

### E9. What is the difference between expiring and deleting an indicator?
A. They are identical
B. Expiring deletes it and prevents recreation
C. Expiring keeps the indicator, marks it Expired, and keeps it searchable
D. Deleting only works from the CLI

**Correct answer: C** [V]
* **B:** that describes *delete and exclude*. **A, D:** false.
**Review:** *Expire an indicator*; *Delete and exclude indicators*.

---

### E10. Which two features does the ASM licensing statement involve? (Choose the correct statement.)
A. ASM is free with every XSIAM license
B. ASM requires a separate product with no XSIAM link
C. ASM is only available in the cloud-only tier
D. ASM is included in Cortex XSIAM Premium; other licenses need the ASM add-on

**Correct answer: D** [V]
* **A, B, C:** contradict the documented licensing.
**Review:** *Attack surface management*.

---

# MEDIUM QUESTIONS

### M1. A feed with reliability D marks `updates.vendor.com` Malicious, and a detection rule fires for every user. The analyst knows the domain is a legitimate vendor. What is the **fastest** fix that keeps the rule intact?
A. Delete the detection rule
B. Disable the entire feed integration
C. Set the indicator verdict to Benign manually
D. Raise the rule severity

**Correct answer: C** [V]. Manual verdicts are A+++ and override a D-rated feed. The rule's **Verdict** target filter then excludes it.
* **A:** loses coverage for everything. **B:** loses all feed data. **D:** raises noise.
**Review:** *Indicator verdict*; indicator rules.

---

### M2. An administrator created a **prevention** rule for 12 SHA256 hashes. Endpoints are not blocking them. What should be checked first?
A. That the rule is added to a Restrictions profile with Custom Indicator Prevention Rules set to Enabled
B. That the hashes are converted to IP indicators
C. That the rule's severity is Critical
D. That the Emerging Vulnerabilities page is populated

**Correct answer: A** [V]
* **B:** prevention does not support IPs. **C:** severity affects the issue, not enforcement. **D:** unrelated.
**Review:** *Generate issues from indicators…*; Policy Management → Prevention → Profiles.

---

### M3. A hash matches two indicator rules: one High severity created last month and one Medium created last year. Which applies?
A. The Medium rule, because it is older
B. Both apply separately
C. The High rule
D. Neither; XSIAM rejects the conflict

**Correct answer: C** [V]. Highest severity wins; only on a tie does the earliest-created rule win.
**Review:** same page.

---

### M4. A CSV upload of 40 assets fails entirely. Thirty-nine rows are valid; one has a BusinessUnits value with a capitalization mismatch. Why?
A. Uploads accept only 10 assets at a time
B. An invalid CSV or asset fails the whole request, and BusinessUnits must match exactly
C. The Instance Administrator role cannot upload
D. Uploads work only for certificates

**Correct answer: B** [V]
* **A:** the limit is 500. **C:** Instance Administrator is the required role. **D:** certificates **cannot** be uploaded.
**Review:** *Attack surface assets*.

---

### M5. How should a single IPv4 address be submitted in an asset upload?
A. As AssetType Domain
B. As AssetType Certificate
C. It cannot be uploaded
D. As AssetType IP_Range

**Correct answer: D** [V]
* **A, B:** wrong type. **C:** single IPs are allowed as an IP_Range.
**Review:** *Attack surface assets*.

---

### M6. An analyst disables an attack surface rule. What happens to its existing open issues?
A. They are closed automatically
B. They are deleted within 24 hours
C. They are converted to findings
D. They remain open until their status is changed

**Correct answer: D** [V]. Disabling only stops *new* issues.
**Review:** *Attack surface rules*.

---

### M7. The CISO asks if the company is affected by a new internet-wide VPN exploit. Which is the best first stop?
A. Settings → Configurations → Asset Management
B. Query Builder with an XQL search for the CVE
C. Posture Management → Vulnerability Management → Emerging Vulnerabilities
D. Threat Management → Detection Rules → BIOC

**Correct answer: C** [V]
* **A:** asset upload page. **B:** would search your logs, not your external exposure. **D:** behavior rules.
**Review:** *Emerging Vulnerabilities*.

---

### M8. In the Emerging Vulnerabilities details page, where would an analyst find which of the organization's internet-facing services are impacted?
A. The Threat summary only
B. The Affected services section
C. The RBAC page
D. Global Lookup only

**Correct answer: B** [V]. It lists impacted services plus affected software.
* **A:** summary is research text. **C:** unrelated. **D:** a separate search feature.
**Review:** *Emerging Vulnerabilities*.

---

### M9. What are the two statements true about severity of attack surface rules?
A. Critical is the default for exposed databases; severity cannot be changed
B. Critical is the default for all rules; changes are overwritten by Cortex
C. Default severity is Low, Medium or High; Critical can be set by you, and your change overrides future default updates
D. Severity is inherited from the asset, not the rule

**Correct answer: C** [V]
* **A, B:** Critical is never a default and severity is changeable. **D:** issues inherit the **rule's** severity.
**Review:** *Attack surface rules*.

---

### M10. Which ASM issue would **not** be promoted into a case, given the case grouping gate?
A. A Posture-domain issue with Medium severity
B. A Posture-domain issue with High severity
C. A Security-domain issue with Medium severity
D. A Posture-domain issue with Low severity

**Correct answer: D** [V for the gate: Security/Posture domain AND Medium or higher]
* **A, B, C:** all qualify. (That ASM issues are Posture-domain is [K].)
**Review:** *Case grouping*; *Attack surface rules*.

---

## Self-scoring guide
* **Easy:** 9-10 solid. ≤ 7: reread 6.1-6.3.
* **Medium:** 8+ ready for hard. ≤ 6: reread 6.3-6.8 and redo.
