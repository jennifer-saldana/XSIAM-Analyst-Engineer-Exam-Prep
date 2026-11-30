# Domain 1 Final Review Sheet: Alerting and Detection Processes (19%)

Tags: **[V]** verified against current Cortex XSIAM docs. **[K]** product knowledge, confirm in your tenant.

---

## Top 25 Facts to Memorize

1. **Alert = one detection. Incident = a container of related alerts.** The newer docs say *issue* and *case*.
2. **Alert sources to know:** XDR Agent, Analytics, Analytics BIOC, BIOC, IOC, Correlation.
3. **Analytics** builds a **baseline of normal activity** and raises alerts on anomalies. You enable it; you don't write it. [V]
4. Analytics prerequisites: **network parameters, Analytics Engine, Cloud Identity Engine, Identity Analytics**. [V]
5. **Analytics BIOC** = Palo Alto-managed behavior rules. Disable or add exceptions only; no logic edits. [K]
6. **BIOC = behavior. IOC = artifact.**
7. **IOC categories:** Hash, IP, Path, Domain Name, Filename, Mixed. [V]
8. **BIOC categories:** Persistence, Evasion, Tampering, File Type Obfuscation, Privilege Escalation, Credential Access, Lateral Movement, Execution, Collection, Exfiltration, Infiltration, Dropper, File Privilege Manipulation, Reconnaissance, Other. [V]
9. `alert_source` is **BIOC or IOC** in the log format; `alert_category` lists differ by source. [V]
10. Agent alerts record an **action**: *Prevented (Blocked)* vs *Detected (Reported)*. [V]
11. Only the **XDR Agent** blocks on the host (in Block mode, via endpoint profile and policy). BIOC, IOC and correlation only **detect**. [K]
12. **Correlation rule** = scheduled XQL query over any ingested data that generates alerts. [K]
13. Map correlation output fields to standard alert fields or grouping and scoring won't work. [V principle]
14. **Severity scale:** Informational, Low, Medium, High, Critical.
15. **Grouping gate:** domain **Security or Posture AND severity Medium or higher**. [V]
16. **Health-domain alerts do not group into security incidents.** [V]
17. **Three scoring methods:** rule-based, SmartScore, manual. [V]
18. **Precedence:** rule match → SmartScore (if enough data) → manual. [V]
19. SmartScore can take **up to 48 hours** to appear, and gives **no score** with insufficient data. [V]
20. Scoring rules match **hosts, assets (name/class/category/group/provider/business app), IPs, users, AD/Azure groups and OUs**. [V]
21. **AD/Azure group or OU scoring needs the Cloud Identity Engine.** [V]
22. **Sub-rule scores apply only if the parent rule matched.** Alert scores aggregate; **incident score = sum of its alerts' scores.** [V]
23. By default a score applies to the **first** matching alert in the incident. [V]
24. **Starring:** manual or by starring configuration; match → **alert and its incident** get a purple star; filterable. Path: **Cases & Issues → Case Configuration → Starred Issues**. [V]
25. **Featured fields** = key alert fields surfaced for fast triage; they are display and context, not detection or score. [K]

---

## Top 10 Exam Traps

1. **Severity ≠ score.** Severity is per alert; score is per incident.
2. **Starring ≠ scoring ≠ exclusion.** Flag vs number vs suppression.
3. **SmartScore is the fallback**, not the first method. Rules win.
4. **Low severity won't create or join an incident**, even in the Security domain.
5. **Health domain** alerts don't group into security incidents.
6. **Category lists differ:** Hash/IP/Domain Name = IOC; Persistence/Credential Access = BIOC.
7. **Detected ≠ Prevented.** Only Prevented means blocked.
8. **Analytics BIOC is not custom BIOC.** Managed content can't be edited.
9. **Unmapped correlation fields** → no grouping, no scoring, no star.
10. **"Reduce noise" → exclusion/exception. "Surface important" → scoring/starring.** Read the goal before choosing the tool.

---

## Commonly Confused Concepts

| Pair | Quick distinction |
|---|---|
| Alert vs Incident | One detection vs a group of related detections |
| IOC vs BIOC | Artifact vs behavior |
| BIOC vs Analytics BIOC | Yours vs Palo Alto-managed |
| Analytics vs Correlation | Learned baseline (managed) vs explicit scheduled XQL (yours) |
| Correlation rule vs Scheduled query | Creates alerts vs saves/outputs results [K] |
| Scoring vs Starring | Number from rules/ML vs yes/no flag |
| Severity vs Score | Alert property vs incident property |
| Domain vs Category vs Source | Use case vs detection type vs engine |
| Finding vs Alert | Non-actionable scan state vs actionable detection [V] |
| Prioritize vs Tune | Raise/order vs suppress/reduce |
| Grouping vs Stitching | Combining alerts into incidents vs enriching/linking events (Domain 2.7, not tested deeply here) |

---

## Last-Minute Review Notes

* **Pipeline:** data → detection engines → alert → grouping → prioritization → analyst.
* **When asked "why no incident?"** check **domain**, then **severity**, then **field mapping**.
* **When asked "why isn't my scoring rule matching?"** check **entities populated**, **Cloud Identity Engine** (for AD/Azure), and whether a **parent rule** matched (for sub-rules).
* **When asked "which detection?"**: known artifact → IOC; technique → BIOC; multi-source/custom → correlation; unknown/anomalous → analytics; block on host → agent.
* **Menu paths (confirm in your tenant):**
  * Cases / Issues: **Cases & Issues → Cases / Issues** [V]
  * Starring: **Cases & Issues → Case Configuration → Starred Issues** [V]
  * Detection rules: **Threat Management → Detection Rules → IOC / BIOC / Correlations / Indicator Rules** [V]
  * Endpoint policy: **Inventory → Endpoints → Policy Management** [V]
  * Queries: **Investigation & Response → Search → Query Builder / Query Center / Scheduled Queries** [V]
* **Naming:** the exam says *incident/alert*; newer docs say *case/issue*. Treat them as equal.

---

## Domain 1 Cheat Sheet (2-3 page cram)

### A. Alert sources at a glance

| Source | Detects | Authored by | Blocks? | Categories / key trait | Tune with |
|---|---|---|---|---|---|
| **XDR Agent** | Malware, exploits, behavior on host | Palo Alto modules + your policy | **Yes** (Block mode) | Action: Prevented/Detected | Profiles, policy, exceptions |
| **Analytics** | Anomalies vs baseline | Palo Alto | No | Needs Analytics Engine, CIE, baseline | Disable/exception |
| **Analytics BIOC** | Managed behaviors | Palo Alto | No | Not editable | Disable/exception |
| **BIOC** | Behavior patterns | You / managed | No | Persistence, Credential Access, Execution… | Edit own rules; exceptions |
| **IOC** | Known-bad artifact | You / feeds | Not alone | Hash, IP, Path, Domain Name, Filename, Mixed | Expiration, removal |
| **Correlation** | Multi-source XQL patterns | You | No | Schedule, mapping, suppression, drilldown | Query, schedule, suppression |

### B. Prioritization at a glance

| Feature | Type | Acts on | Key rules |
|---|---|---|---|
| **Scoring** | Number | Incident | Rules → SmartScore → Manual; sub-rules need parent; first-match default; CIE for AD/Azure; 48h SmartScore |
| **Starring** | Flag (purple star) | Alert → Incident | Manual or configuration; matches assets, hosts, business apps |
| **Featured fields** | Display/context | Alert | Key entities up front; map custom rule output |
| **Domains** | Category | Alert/Incident | Security/Posture + Medium+ can group; Health cannot |

### C. Decision tree: "Which tool do I use?"

```
Goal?
├─ Detect a known hash/IP/domain ............ IOC
├─ Detect a technique/behavior .............. BIOC
├─ Detect multi-source or custom pattern .... Correlation rule (XQL, scheduled)
├─ Detect unknown anomalies ................. Analytics (enable engine + identity analytics)
├─ Block on the endpoint .................... XDR Agent profile/policy (Block mode)
├─ Rank incidents by business impact ........ Scoring rules
├─ Flag & filter VIP/critical-app activity .. Starring configuration
├─ See key entities instantly ............... Featured fields (+ field mapping)
├─ Keep Health alerts out of SOC queue ...... Domains
└─ Remove known-benign noise ................ Exclusion / exception (not disabling the rule)
```

### D. Troubleshooting checklist

| Symptom | Check in this order |
|---|---|
| Alert exists, no incident | 1) Domain Security/Posture? 2) Severity ≥ Medium? 3) Entity fields mapped? |
| Scoring rule not matching | 1) Fields populated? 2) CIE for AD/Azure groups? 3) Parent rule matched? 4) First-match default? |
| No score at all | No rule match + SmartScore off/insufficient data/48h not elapsed → set manually |
| Analytics alerts missing | Engine enabled? Identity Analytics + CIE? Baseline time? |
| Noisy rule | Prefer exception/suppression/query filter over disabling |
| Agent alert but threat still active | Check *Detected* vs *Prevented*; profile mode (Report vs Block) |

### E. Mnemonics

* **A-A-B-I-C:** Agent, Analytics, BIOC, IOC, Correlation.
* **R-S-M:** Rules, SmartScore, Manual (scoring precedence).
* **SP-M+:** Security/Posture, Medium plus (grouping gate).
* **BIOC = Behavior, Not artifact. IOC = It's Only the Cargo.**
* **Star = flag, Score = number, Exclusion = suppress.**

### F. One-line answers for common prompts

* *What is SmartScore?* Auto ML-based score used when no rule matches and enough data exists. [V]
* *What does clicking the score show?* Rule-by-rule breakdown. [V]
* *What does a starring configuration do?* Auto-stars matching alerts and their incidents. [V]
* *Why a Low-severity alert has no incident?* Needs Medium+. [V]
* *What does a correlation rule need to be useful in incidents?* Medium+ severity, Security/Posture domain, mapped entity fields. [V/K]

---

## Documentation Sections to Search (exact titles)

**Verified to exist this session [V]:**
* *Case scoring*; *Case starring*; *Case grouping* (with child pages *Case thresholds*, *Grouping Graph*, *Optimize case grouping in correlations*); *Issues, findings, and events*
  Location: Detect, investigate and respond to threats → Investigation and response → Case concepts
* *Log format for IOC and BIOC issues*; *Analytics log format*
  Location: Onboard Cortex XSIAM → Post-deployment → Data and log forwarding → Data and log notification formats
* *Cortex XSIAM – Analytics*; *Enable the Analytics Engine and Identity Analytics*
  Location: Onboard Cortex XSIAM → Deployment steps
* *Use the Cortex XSIAM interface* (the navigation menu)

**Referenced by the docs but not opened [V title only]:** *Set up case scoring*; *Create a starring configuration*.

**Search for these in your tenant or the docs [K, not opened]:** *Create a BIOC rule*, *Create an IOC rule*, *Create a correlation rule*, featured fields (Object Setup), alert exclusions, rule exceptions.

---

> **Honest limits of this guide:** the Cortex docs site was reachable, but I could not open the rule-builder pages for BIOC, IOC and correlation rules, the featured-fields page, or the incident-domains page. Everything on those is tagged [K]. Click through each one in a lab or tenant before the exam, especially menu paths and the full list of domain values.
