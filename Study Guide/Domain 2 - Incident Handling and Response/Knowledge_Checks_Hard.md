# Domain 2 Knowledge Checks: Hard (10)

Scenario-based, multi-concept questions. **Original practice items, not official exam questions.** Tags: [V] verified this session; [K] product knowledge. Correct-answer positions are varied.

Answer key at a glance: H1 C · H2 A · H3 D · H4 B · H5 D · H6 A · H7 C · H8 B · H9 A · H10 D

---

### H1. A Security-domain ransomware case was created 12 days ago and holds 240 issues. The most recent issue added to it was detected 9 days ago. Today, a new High-severity issue arrives from another host and shares the same SHA256 as issues already in the case. Which is the correct outcome?
A. A new case opens because the case has exceeded 1,000 issues
B. A new case opens because the case is older than 30 days
C. The new issue joins the existing case, because artifact association matches and no threshold has been reached
D. The issue is not grouped, because ransomware is a Health domain item

**Correct answer: C** [V]
**Detailed explanation:** The thresholds are **30 days since case creation**, **14 days since the last issue was detected**, and **1,000 issues**. The case is 12 days old (below 30), the last issue was 9 days ago (below 14), and it holds 240 issues (below 1,000). **No threshold is reached**, and **artifact association** (shared SHA256) matches, so the issue joins the case.
* **A:** 240 is far below 1,000.
* **B:** 12 days is below 30.
* **D:** ransomware is a Security matter, and Health is about platform/system health [V].
**Related objectives:** 2.1, 2.7.
**Additional concepts:** *Issues Grouping Status*, Grouping Graph.

---

### H2. An analyst is investigating a case with a **starred** badge and a high score. In the Overview, the Grouping Graph connects four issues through one SHA256. The analyst wants to determine which process started the chain on `WS-12`, then know when the activity first occurred and document key observations for the formal report. Which sequence of views is most appropriate?
A. Evidence / causality view for the root-cause process; Timeline for the sequence, adding records and marking evidence
B. Issue feed for the root cause; Grouping Graph for the sequence
C. Timeline for the root cause; Causality view for marking evidence
D. Query Center for the root cause; Case Configuration for marking evidence

**Correct answer: A** [V]
**Detailed explanation:** Root cause comes from the **causality chain** (Overview → Evidence; CGO). The sequence and reporting come from the **Timeline**, where you can **add records** and **mark key observations as evidence** [V].
* **B:** Issue feed is a chronological lifecycle view, and the Grouping Graph shows relationships, not time or root cause.
* **C:** reverses the roles: the Timeline doesn't give process lineage, and causality doesn't mark report evidence.
* **D:** Query Center shows query history/results; Case Configuration holds scoring/starring settings.
**Related objectives:** 2.2.3, 2.2.4, 2.6.
**Additional concepts:** Issue feed vs Timeline tab.

---

### H3. A SOC team wants an answer to "which alerts belong to the same attack?" and, separately, "which firewall record corresponds to the process that made this connection?" Which pair of mechanisms answers these two questions, respectively?
A. Data stitching; alert grouping
B. Case scoring; alert grouping
C. Alert grouping; case scoring
D. Alert grouping; data stitching

**Correct answer: D** [V for grouping; K for stitching]
**Detailed explanation:** The first question concerns **issues** → **grouping**, which produces a case. The second concerns linking a **network log to an endpoint process**, which is **stitching** [K]: connecting data records across sources.
* **A:** reversed.
* **B, C:** scoring ranks cases; it doesn't relate records or issues.
**Related objectives:** 2.7, 2.1.
**Additional concepts:** XDM normalization (Domain 4). Note: the stitching half of this question rests on [K]; confirm the official definition.

---

### H4. A Windows host was compromised, and the analyst has already isolated it. The attacker modified registry run keys and dropped files before detection. The same dropped file also exists on two Linux servers and one Mac laptop. Which plan best uses native response actions and respects platform limits?
A. Use Search and Destroy on all three platforms, including Linux
B. On the Windows host use Remediate Changes from Malicious Activity; use Search and Destroy for Windows and the Mac; use Live Terminal or scripts for the Linux servers
C. Use Remediate Changes on every platform since it works from the causality chain
D. Use Isolate on all hosts, which also removes the files

**Correct answer: B** [V]
**Detailed explanation:** **Remediate Changes** is **Windows only**. **Search and Destroy** supports **Windows and Mac** (not Linux). **Linux** supports **Live Terminal (7.0+)** and **Run Scripts (7.1+)**, so manual or scripted removal works there.
* **A:** Search and Destroy isn't listed for Linux.
* **C:** Remediate is Windows only.
* **D:** isolation contains but doesn't delete files.
**Related objectives:** 2.4, 2.3, Domain 5.4.
**Additional concepts:** minimum agent versions; Android not supported.

---

### H5. A SOC lead complains that isolated endpoints are "unreachable" so analysts cannot run follow-up commands. Which statement is correct about isolation, and what follow-up is available?
A. Isolation blocks all traffic including XSIAM; analysts must wait until it is cancelled
B. Isolation applies only to inbound traffic, so analysts use RDP
C. Isolation is only available on Windows and cannot be reversed
D. Isolation blocks all traffic except traffic to Cortex XSIAM, so a Live Terminal session or scripts can still be used through the agent

**Correct answer: D** [V for the XSIAM exception and the existence of Live Terminal and scripts; interplay K]
**Detailed explanation:** The docs state isolation "blocks all network traffic except traffic to Cortex XSIAM." The agent keeps its channel, so Live Terminal and Run Scripts can generally still be used [K].
* **A:** the XSIAM exception is the whole point.
* **B:** isolation is not described as inbound-only, and using RDP would defeat containment.
* **C:** isolation is available on Windows, Mac, Linux and supervised iOS [V]; reversal is possible [K].
**Related objectives:** 2.4, 2.3.
**Additional concepts:** iOS supervised + Network Shield requirement.

---

### H6. A hunter receives a report of an "abnormal host" from a partner organization, then follows this sequence: (1) opens the Causality view on a hit, (2) builds an XQL query, (3) creates a BIOC, (4) opens the Timeline and takes response actions, (5) refines results. Which is the documented order?
A. 2, 5, 1, 4, 3
B. 1, 2, 5, 4, 3
C. 2, 1, 5, 3, 4
D. 5, 2, 1, 4, 3

**Correct answer: A** [V]
**Detailed explanation:** Documented flow: **build XQL query → refine → select an event and open Causality view → Timeline and respond → create BIOC/correlation rule and tune.** That is 2, 5, 1, 4, 3.
* **B:** starts with causality before any query result exists.
* **C:** creates the rule before timeline/response.
* **D:** refines before building a query.
**Related objectives:** 2.5, 2.2.3, 2.2.4, 1.4.3.
**Additional concepts:** lead types; scheduled queries vs correlation rules.

---

### H7. An analyst opens a case. In **Associated assets and artifacts** they see host `SRV-DB-01` (agent installed), user `svc-backup`, one file hash with a WildFire verdict of **Unknown**, and one external IP. The Grouping Graph shows the hash linking three issues. The causality chain shows the hash executing from a temp folder spawned by a remote service. Which conclusion and next step is most appropriate?
A. The hash is safe because WildFire returned Unknown; close the case
B. The hash is malicious because it is in the Grouping Graph; delete the case
C. An Unknown verdict is not proof of safety; the behavior (remote spawn from temp) is suspicious, so check external intelligence, isolate if warranted, and scope other hosts
D. Assets and artifacts are not relevant here; only the timeline matters

**Correct answer: C** [V for verdict display and external intel; reasoning K]
**Detailed explanation:** Verdicts are **one input**. WildFire **Unknown** doesn't mean benign. The **causality chain** shows suspicious behavior; **external threat intelligence** can be consulted [V]; scope via hunting.
* **A:** treating Unknown as safe is a classic mistake.
* **B:** appearing in the Grouping Graph shows association, not maliciousness; also deleting a case is not the response.
* **D:** assets and artifacts are central context.
**Related objectives:** 2.6, 2.2.3, 2.5, 2.3.
**Additional concepts:** Service account (`svc-`) as an ITDR concern.

---

### H8. A correlation rule detects password spray against the VPN at **High** severity in the **Security** domain. It outputs `src_ip` and `username` but with **no field mapping**. The analysts see issues but each one opens a **separate case** and none gets the scoring bonus for "Domain Admins". Which action fixes both symptoms best?
A. Change the domain to Health
B. Map the output fields to standard issue fields (user, IP), so grouping and scoring can use them
C. Raise severity to Critical
D. Set Forensics to automatic collection

**Correct answer: B** [V that field mapping influences grouping; scoring matches users and hosts; combination K]
**Detailed explanation:** Both symptoms trace to **missing entity data** on the issue. Grouping relies on artifacts like UserName; scoring matches on users and groups.
* **A:** Health doesn't group.
* **C:** the rule is already above Medium; severity isn't the failing gate.
* **D:** Forensics is unrelated to correlation field mapping.
**Related objectives:** 2.1, 2.7, Domain 1.2.1, 1.3, 1.4.1.
**Additional concepts:** *Optimize case grouping in correlations*; Cloud Identity Engine for AD group scoring.

---

### H9. An analyst resolved a case as **Resolved - Auto Resolved** at 09:00. The last issue grouped into it was timestamped 08:30. At 13:00 a related issue arrives. What happens, and what if it had arrived at 15:00?
A. At 13:00 the case reopens (within six hours of 08:30); at 15:00 a new case opens
B. At 13:00 a new case opens; at 15:00 the case reopens
C. The case reopens in both situations
D. A new case opens in both situations

**Correct answer: A** [V]
**Detailed explanation:** The window is **six hours from the timestamp of the last issue grouped into the case**: 08:30 + 6h = 14:30. 13:00 is inside; 15:00 is outside, so a **new case** is created.
* **B:** reversed.
* **C, D:** ignore the six-hour boundary.
**Related objectives:** 2.1, 2.3.
**Additional concepts:** measuring from the last issue, not from the resolve time (a subtle trap: from the resolve time of 09:00, the cutoff would be 15:00).

---

### H10. A cloud engineer reports suspicious API activity. The analyst opens the issue and wants to find the CGO and process tree. Meanwhile an Office 365 audit event issue is in the same case. Which statement is correct?
A. Both use the standard endpoint process tree, with the CGO shown at the top
B. Neither has a causality view because they are not endpoint alerts
C. Cloud issues use the SaaS Causality View and O365 issues use the Cloud Causality View
D. Cloud audit issues use the Cloud Causality View and O365 audit issues use the SaaS Causality View; neither shows a CGO

**Correct answer: D** [V]
**Detailed explanation:** The docs: **Cloud Causality View** for cloud alerts and Cloud Audit Logs; **SaaS Causality View** for SaaS alerts such as Office 365 audit logs; **CGOs do not appear** in these views.
* **A:** process-tree/CGO is endpoint-style.
* **B:** these views **do exist**.
* **C:** swaps the two views.
**Related objectives:** 2.2.3, 2.2.2 (identity angle), 2.6.
**Additional concepts:** cloud identity abuse and ITDR; evidence marking in the Timeline.

---

## Hard-set scoring guide
* **9-10:** exam-ready for Domain 2.
* **6-8:** reread 2.1 (thresholds, qualification) and 2.4 (platform limits), then redo the misses.
* **5 or fewer:** redo Easy and Medium first.

> **Quality note.** H3 depends partly on the unverified stitching definition. Confirm the official wording before relying on it.
