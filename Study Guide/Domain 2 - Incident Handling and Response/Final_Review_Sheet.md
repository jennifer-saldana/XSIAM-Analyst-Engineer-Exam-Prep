# Domain 2 Final Review Sheet: Incident Handling and Response (20%)

Tags: **[V]** verified against current Cortex XSIAM docs this session. **[K]** product knowledge, confirm before the exam.
Highest-risk [K] items: **data stitching** wording, **ITDR**, **Forensics artifact types**, **Action Center tracking**, **case statuses**, **playbook context data**.

---

## Top 25 Facts to Memorize

1. **Case = incident; issue = alert.** Same objects, newer names. [V]
2. A case is "a defined problem created by connecting related issues into a single story," holding **issues, assets, artifacts**. [V]
3. **Lifecycle:** Detection → Issue generation → Case grouping → Case analysis → Response → Resolution. [V]
4. **Auto-qualification:** Security or Posture domain **and** Medium severity or higher. [V]
5. **Low-severity correlation issues are not grouped.** Public API issues and correlation issues qualify at Medium or higher. [V]
6. **Three grouping methods:** artifact association (SHA256, HostName, UserName), exact match detection, related entities (close timeframe). [V]
7. The "close timeframe" has **no documented number**. [V]
8. **Thresholds:** 30 days since creation, 14 days since last issue, 1,000 issues. A case at any limit "stops accepting issues." [V]
9. **"Resolved - Auto Resolved"** cases reopen for a matching issue only within **6 hours** of the last grouped issue's timestamp. [V]
10. **Unlinking all issues deletes the case.** Manual cases are created from the Cases page. [V]
11. **Domain is fixed** per issue/case; assigned automatically, or chosen for manual cases. [V]
12. **Six domains:** Security, Posture, Health, Hunting, IT, Initiative (plus custom). [V]
13. **Case severity = most critical linked issue.** Score refines ranking. Domain routes to a team. [V]
14. **Causality chain** is built from processes, events, insights and alerts, and is built continuously, not only on alerts. [V]
15. **CGO** = process responsible for the activity; first process in the chain not part of the normal default flow; XSIAM treats CGO and spawner as "CGO". [V]
16. **Spawners** such as `explorer.exe` and `services.exe` are typically left out. [V]
17. **CID** = unique ID per chain, shared by every action on it; alerts on the same CID are one way alerts are grouped. [V]
18. **RPC and code injection are tracked** so chains are not split. [V]
19. **Cloud Causality View** (cloud alerts, Cloud Audit Logs) and **SaaS Causality View** (e.g. Office 365 audit logs) show **no CGOs**. [V]
20. **Case Overview sections:** Grouping Graph, Evidence, Issue feed, Associated assets and artifacts, MITRE ATT&CK. **Timeline** is a separate tab; **Detailed view** is the legacy layout. [V]
21. **Timeline** shows the case lifecycle; you can **add records** and **mark key observations as evidence**. [V]
22. **Forensics requires the Forensics add-on**; purpose: collect, analyze, document endpoint evidence. [V]
23. **Five response actions:** Live Terminal, Isolate, Run Scripts (Python 3.7), Remediate Changes (Windows only), Search and Destroy (Windows, Mac). No Android support. [V]
24. **Isolate** blocks all traffic **except to Cortex XSIAM**. [V]
25. **Lead** = threat from a non-Palo Alto system, reported abnormal users/hosts, or well-defined external intel. Hunting steps: query → refine → causality → timeline and respond → BIOC/correlation rule. **Assets = hosts and users; artifacts = IPs, hashes, etc.; WildFire verdicts appear for key artifacts.** [V]

---

## Top 10 Exam Traps

1. **"All issues create cases."** No: domain and severity gate it, and thresholds cap it.
2. **Health-domain issues** don't group. **Low-severity correlation issues** don't group either.
3. **Grouping vs stitching.** Grouping builds a **case from issues** [V]; stitching links **data** across sources [K].
4. **CGO is the first non-default process**, not the last, and not `explorer.exe`.
5. **Cloud/SaaS views have no CGO.** Don't look for a process tree in an Office 365 issue.
6. **Platform limits on actions:** Remediate = Windows only; Search and Destroy = no Linux; no Android at all.
7. **Isolate isn't a total blackout**: XSIAM traffic is allowed.
8. **Run Scripts is Python 3.7**, not PowerShell.
9. **Timeline ≠ causality.** Timeline = when. Causality = who started what. Issue feed (Overview section) ≠ Timeline (tab).
10. **Unknown verdict ≠ safe**, and **hunting order matters**: you need query results before opening causality.

---

## Commonly Confused Concepts

| Pair | Quick distinction |
|---|---|
| Alert vs incident (issue vs case) | One detection vs the container of related ones |
| Grouping vs stitching | Issues → case [V] vs data records → connected picture [K] |
| Qualification vs threshold | May this issue join a case? vs Is the case still accepting issues? |
| Asset vs artifact [V] | Hosts and users vs IPs, hashes, files, domains |
| Asset vs entity [K] | Inventoried object vs anything the data is about |
| CGO vs spawner | Same label in XSIAM; spawners like `explorer.exe` hidden [V] |
| Causality vs timeline | Process lineage vs chronology |
| Overview vs Timeline vs Detailed view | Sections vs tab vs legacy layout [V] |
| Isolate vs Search and Destroy vs Remediate | Contain host vs delete known files vs undo changes from a chain [V] |
| Live Terminal vs Run Scripts | Interactive vs scripted (Python 3.7) [V] |
| Forensics vs Live Terminal | Add-on evidence collection vs remote shell [V/K] |
| Scheduled query vs correlation rule | Repeat a search vs create issues [K] |
| Lead vs IOC vs indicator | Starting clue vs known-bad artifact vs managed intel object [K] |
| Manual task vs data collection task (Domain 3) [K] | Analyst performs a step vs playbook asks a user for input |
| Analytics vs correlation rules (Domain 1) | Learned baseline vs explicit XQL |
| Case severity vs score | Most critical issue vs numeric ranking [V] |

---

## Last-Minute Review Notes

* **"Why no case?"** check: domain → severity → correlation-Low → mapped fields.
* **"Why a new case instead of the old one?"** check: 30 days, 14 days, 1,000 issues; or the 6-hour auto-resolved window.
* **"Which view?"** root cause → causality (Evidence); order and reporting → Timeline; why grouped → Grouping Graph; who/what → Associated assets and artifacts.
* **"Which action?"** contain → Isolate; look around → Live Terminal; same file everywhere → Search and Destroy; undo changes → Remediate Changes (Windows); custom → Run Scripts.
* **Hunting order:** Query → Refine → Causality → Timeline/Respond → Rule.
* **Permissions:** Playbooks first, then Cases and Issues. [V]
* **Menu paths (confirm in tenant):** Cases & Issues → Cases / Issues; Investigation & Response → Search → Query Builder / Query Center / Scheduled Queries; → Response → Action Center / Live Terminal / EDL; → Automation → Playbooks / Scripts / Playground; → Forensics (add-on). [V menu names]

---

## Domain 2 Cheat Sheet (2-3 page cram)

### A. Case creation in one picture
```
Issue created (domain + severity assigned)
   │
   ├─ Security/Posture AND Medium+ ?   no ─► stays a standalone issue (Health, Low correlation, etc.)
   │  yes
   ▼
Look for a matching open case: artifact association | exact match | related entities | shared CID
   │
   ├─ match found AND case under thresholds (30d / 14d / 1,000)? ─► join the case
   └─ no match, or case at a threshold ─► new case
Auto-resolved case: reopen only within 6 h of last grouped issue
```

### B. Case lifecycle
**Detection → Issue generation → Case grouping → Case analysis → Response → Resolution** [V]

### C. Where to look in a case [V]
| Need | Go to |
|---|---|
| Why these issues are together | Overview → **Grouping Graph** |
| Root cause, process chain | Overview → **Evidence** → causality view |
| Chronology of the case | Overview → **Issue feed** |
| Who and what is involved | Overview → **Associated assets and artifacts** |
| ATT&CK mapping | Overview → **MITRE ATT&CK** section |
| Full lifecycle, notes, evidence marking | **Timeline** tab |
| Old tabular layout | **Detailed view** |

### D. Causality quick sheet [V]
* Built from **processes, events, insights, alerts**; continuous.
* **CGO** = first non-default process; **spawners** (`explorer.exe`, `services.exe`) hidden.
* **CID** = chain ID; same CID → alerts can group.
* RPC and injection tracked → no split chains.
* **Cloud** and **SaaS** views → **no CGO**.

### E. Native response actions [V]
| Action | Does | Platforms |
|---|---|---|
| Live Terminal | Files, processes, OS/Python commands | Win, Mac, Linux |
| Isolate | Block all but XSIAM traffic | Win, Mac, Linux, supervised iOS |
| Run Scripts | Python 3.7, built-in or custom | Win, Mac, Linux |
| Remediate Changes | Suggested clean-up from causality chain | **Windows only** |
| Search and Destroy | Find and delete known/suspected malicious files | **Win, Mac** |
| Android | **Not supported** | |

### F. Hunting [V]
Lead types: non-Palo system, reported abnormal user/host, external intel with well-defined characteristics. Steps: **Query Builder → refine → Causality view → Timeline + respond → BIOC/correlation rule**.

### G. Grouping vs stitching [V grouping / K stitching]
| | Grouping | Stitching |
|---|---|---|
| Works on | Issues | Data/events |
| Produces | Case | Unified, connected view |
| Clues | "reduce alert fatigue", "case", "threshold" | "link firewall and endpoint data", "single view across sources" |

### H. Troubleshooting checklist
| Symptom | Check |
|---|---|
| Issue has no case | Domain (Security/Posture?) → severity (Medium+?) → correlation Low? → mapped fields |
| Related issue in a new case | Thresholds; auto-resolved window |
| No CGO | Cloud or SaaS view |
| Remediate/S&D unavailable | Platform limits |
| Can't open Cases | Playbooks permission first, then Cases and Issues |
| Forensics missing | Add-on |

### I. Mnemonics
* **D-I-G-A-R-R** (lifecycle). **A-E-R** (grouping methods). **30-14-1000** (thresholds).
* **L-I-R-R-S** (response actions).
* **Q-R-C-T-R** (hunting steps).
* **"Who? Chain. When? Timeline."**
* **"Group the Alerts, Stitch the Data."**

---

## Documentation Sections to Search (exact titles)

**Verified to exist this session [V]:**
* *What are cases?*; *Case lifecycle*; *Case thresholds*; *Case and issue domains*; *Case scope and impact* (Overview of cases)
* *Case grouping*; *What is Causality?* (Case concepts)
* *Analyze case details* (incl. *Detailed View*); *Grouping graph* (Analyze and resolve cases)
* *Response actions*; *Forensics* (intro only); *Investigate endpoints* (intro only); *Investigate issues* (intro only); *Investigate artifacts and assets*; *Research a known threat*
* The *Investigation and response* index: Overview of cases, Case concepts, Analyze and resolve cases, Investigate issues, Review findings, Investigate artifacts and assets, Investigate endpoints, Investigate files, Cortex Assistant, Response actions, Forensics, Notebooks, Build XQL queries, Research a known threat.

**Search for these yourself [K, not opened]:** *data stitching*; *Identity Threat Detection and Response / Identity Security*; Forensics collection details; Action Center tracking; case statuses and resolve reasons; playbook *context data*; *Create a case*.

---

> **Honest limits:** Grouping, causality, thresholds, domains and the five response actions are verified against the docs. **Data stitching, ITDR, Forensics artifacts, Action Center tracking, case statuses and playbook context data are not.** The exam blueprint lists stitching (2.7) and ITDR (2.2.2) by name, so confirm those two in the official documentation before test day.
