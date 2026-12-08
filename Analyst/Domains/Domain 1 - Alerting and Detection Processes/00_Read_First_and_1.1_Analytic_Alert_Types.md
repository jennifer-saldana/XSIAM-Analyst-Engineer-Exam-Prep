# Palo Alto Networks Certified XSIAM Analyst — Study Guide

# DOMAIN 1: Alerting and Detection Processes (19%)

> **Written for:** a candidate with limited XSIAM experience who has about one week to prepare.
> Blueprint source: *XSIAM Analyst Datasheet, August 2025*. Domain 1 covers 1.1, 1.2 (1.2.1–1.2.4), 1.3 and 1.4 (1.4.1–1.4.4).

---

## 0. READ THIS FIRST

### 0.1 How this guide is organised

| File                                   | Content                                                                               |
| -------------------------------------- | ------------------------------------------------------------------------------------- |
| `00_Read_First_and_1.1_...`          | Orientation, vocabulary map, big picture, **1.1 Analytic alert types**          |
| `01_1.2_Alert_Prioritization.md`     | **1.2** Incident scoring, alert starring, featured fields, incident domains     |
| `02_1.3_and_1.4_...md`               | **1.3** Custom prioritization, **1.4** Correlations, XDR Agent, BIOC, IOC |
| `03_Knowledge_Checks_Easy_Medium.md` | 10 easy and 10 medium questions with full explanations                                |
| `04_Knowledge_Checks_Hard.md`        | 10 hard scenario questions                                                            |
| `05_Final_Review_Sheet.md`           | Top 25 facts, top 10 traps, confused concepts, cheat sheet                            |

Suggested one-week plan for this domain: Day 1 read Section 0 and 1.1. Day 2 read 1.2. Day 3 read 1.3 and 1.4. Day 4 do the easy and medium questions. Day 5 do the hard questions and fix your weak spots in the lab or tenant. Day 6 reread the Final Review Sheet. Day 7 re-do only the questions you missed.

### 0.2 Source confidence: what was verified and what was not

Your prompt asked me to treat official Palo Alto Networks documentation as the source of truth. This guide uses two tags.

* **[V] Verified.** Checked against the current Cortex XSIAM documentation (cortex-docs.paloaltonetworks.com) while writing this guide.
* **[K] Product knowledge.** Taken from my general knowledge of Cortex XSIAM and Cortex XDR. I could not load the exact documentation page this session. Treat these as "very likely right, confirm in your tenant or the docs before the exam."

Pages I could verify:

* *Case scoring*, *Case starring*, *Case grouping*, *Issues, findings, and events*
* *Log format for IOC and BIOC issues*
* *Cortex XSIAM – Analytics*
* *Use the Cortex XSIAM interface* (the navigation menu)

Pages I could not load: the rule-builder pages for BIOC, IOC and correlation rules, the featured-fields page, and the incident-domains page. Menu paths for those are tagged [K]. **Do not memorise a menu path blindly. Open your tenant (or the lab) and click through it once.** The exam asks "where would you configure X" questions, and the menus have been renamed between versions.

### 0.3 The most important vocabulary problem: names changed

The current XSIAM documentation and UI have been renaming objects. The exam datasheet (August 2025) still uses the older names. Expect exam questions to use the **datasheet names**, but you may see either in the docs and in your tenant.

| Datasheet / classic name | Newer docs/UI name [V]         | Notes                                                                       |
| ------------------------ | ------------------------------ | --------------------------------------------------------------------------- |
| **Alert**          | **Issue**                | A single detection.                                                         |
| **Incident**       | **Case**                 | A group of related alerts/issues.                                           |
| Alert starring           | Starred issues / case starring | The docs menu is *Case & Issues → Case Configuration → Starred Issues*. |
| Incident scoring         | Case scoring                   | Same three methods (see 1.2.1).                                             |
| Incident domains         | Issue domains                  | Security, Health, and others.                                               |

**Exam rule:** if an answer choice says "case" where the question says "incident" (or "issue" for "alert"), they are the same thing. Do not eliminate an answer because of the synonym.

### 0.4 The big picture: from raw data to a prioritized incident

Everything in Domain 1 fits on one pipeline. Learn this pipeline first. Every sub-objective is one stage of it.

```
 DATA SOURCES                 DETECTION ENGINES                    ALERT            GROUPING            PRIORITIZATION           ANALYST
┌───────────────┐   ingest   ┌────────────────────────────┐     ┌────────┐      ┌─────────────┐     ┌─────────────────────┐   ┌─────────┐
│ XDR agent     │──────────► │ XDR Agent (on-endpoint)    │───► │        │      │ Alert       │     │ Scoring rules/Smart │   │ Work the│
│ NGFW logs     │            │ Analytics engine (ML)      │───► │ ALERT  │ ───► │ grouping →  │ ──► │ Starring            │──►│ highest │
│ Cloud/Identity│            │ BIOC rules (behavior)      │───► │        │      │ INCIDENT    │     │ Featured fields     │   │ priority│
│ 3rd-party logs│            │ IOC rules (known-bad)      │───► │        │      │             │     │ Domains             │   │ first   │
└───────────────┘            │ Correlation rules (XQL)    │───► └────────┘      └─────────────┘     └─────────────────────┘   └─────────┘
                             └────────────────────────────┘
        1.4 (sources)                1.1 + 1.4                                      (Domain 2)            1.2 + 1.3
```

1. **Data arrives** (agent telemetry, firewall logs, identity, cloud).
2. **Detection engines** evaluate it. Each engine type produces a different kind of alert (1.1, 1.4).
3. An **alert** is created, with a source, severity, category, action and domain.
4. Related alerts are **grouped into an incident** (the mechanics are Domain 2, but you must know the domain and severity qualification rules here).
5. **Prioritization** features decide what the analyst sees first: score, star, featured fields, domain (1.2, 1.3).

### 0.5 Alert vs incident: the one-paragraph answer

An **alert** is one detection event produced by one detection source (for example, "BIOC rule X matched on host H"). An **incident** is a container that holds one or more related alerts and the context around them (assets, users, artifacts). Analysts **investigate incidents** and **triage alerts inside incidents**. One incident can contain alerts from many different sources (agent plus BIOC plus correlation), and that mixing is what makes it a useful "attack story".

---

# 1.1 Identify and describe the different types of analytic alerts

## 1.1.1 Overview

### What it is

"Analytic alerts" in the blueprint means the **different kinds of alerts XSIAM raises as a result of analysing data**, distinguished mainly by *which engine created the alert*. The alert records its **source** (the "Alert Source" column and filter), and that source tells you how the alert was generated and what you can do with it.

The families you must be able to name and describe:

| Family                              | Created by                                                                             | Needs you to write a rule?      |
| ----------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------- |
| **XDR Agent alerts**          | Prevention and detection modules on the endpoint agent                                 | No (policy-driven)              |
| **Analytics alerts**          | The Cortex **Analytics engine** (statistical/ML detection on a learned baseline) | No (you only enable the engine) |
| **Analytics BIOC alerts**     | Palo Alto-authored behavioral rules that run on the analytics engine/data model        | No (managed content)            |
| **BIOC alerts**               | **Behavioral** indicator of compromise rules (managed and custom)                | Custom ones, yes                |
| **IOC alerts**                | **Indicator** of compromise rules: known-bad hash, IP, domain, path, filename    | Custom ones, yes                |
| **Correlation alerts**        | **Correlation rules**: scheduled XQL over any ingested data                      | Yes                             |
| **Third-party / NGFW alerts** | Ingested from other products, for example PAN NGFW threat logs, mapped into alerts [K] | No (ingestion/mapping)          |

### Why it exists

No single detection method catches everything:

* Signatures and indicators (IOC) catch **known** threats quickly but miss new ones.
* Behavior rules (BIOC) catch **how** an attacker operates even when the file is new.
* Machine learning (analytics) catches **anomalies** that no human thought to write a rule for.
* Correlation catches **multi-source** patterns (for example, a VPN login plus a cloud API call plus a firewall hit) that no single sensor sees.
* The agent catches and **blocks** things on the host before a person is involved.

XSIAM layers them so the weakness of one is covered by another.

### Why analysts use it

Knowing the alert type tells the analyst:

1. **How much to trust it.** An IOC match on a threat-intel hash is high-confidence. A low-severity analytics anomaly is a lead that needs validation.
2. **What happened already.** An agent alert may show the action was *Prevented*. A BIOC or correlation alert is *Detected* only, so the analyst must respond.
3. **How to tune it.** You edit your own BIOC/IOC/correlation rules, but you can only **disable or add exceptions** to Palo Alto-managed analytics and BIOC content.
4. **Where to pivot.** Agent alerts have a causality chain. Correlation alerts have a drilldown query and field mapping.

### Real-world importance

In SOC reviews, most "noisy" alert volume comes from poorly tuned custom rules and from analysts not understanding which alert families are managed and which are theirs. Exam writers lean heavily on "**which alert source is this, and what can you do about it?**"

## 1.1.2 Technical Deep Dive

### Anatomy of an alert

Every alert, regardless of source, carries a common set of fields. You need the *concepts*, not the exact column order.

| Field                                   | Meaning                                                                                                                                                              | Exam relevance                                                |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| **Alert name**                    | Rule or detector name                                                                                                                                                | Identifies the rule to tune                                   |
| **Alert source**                  | The engine that made it (XDR Agent, Analytics, Analytics BIOC, BIOC, IOC, Correlation, NGFW, and so on) [K]                                                          | The central 1.1/1.4 concept                                   |
| **Severity**                      | Informational, Low, Medium, High, Critical (Unknown possible) [V: log format lists INFO/LOW/MEDIUM/HIGH/UNKNOWN]                                                     | Feeds grouping qualification and prioritization               |
| **Category**                      | BIOC categories such as Persistence, Credential Access, Lateral Movement, Execution, Exfiltration. IOC categories such as Hash, IP, Domain Name, Path, Filename [V]  | Differs by source                                             |
| **Action / status**               | For agent alerts, whether the threat was *Prevented* or only *Detected* (for example, "Detected (Reported)", "Prevented (Blocked)") [V: `alert_action_status`] | Tells you if response is still needed                         |
| **MITRE ATT&CK** tactic/technique | Mapping of behavior to the framework                                                                                                                                 | Reporting, coverage, hunting                                  |
| **Domain**                        | Operational use case (Security, Health, and others)                                                                                                                  | Controls whether the alert can group into an incident (1.2.4) |
| **Host / user / IP / process**    | The entities involved (the "featured fields", see 1.2.3)                                                                                                             | Pivoting, scoring, starring                                   |
| **Starred**                       | Marked as important (1.2.2)                                                                                                                                          | Prioritization                                                |
| **Case/Incident ID**              | The incident it was grouped into [V: `case_id`]                                                                                                                    | Link to investigation                                         |
| **Is whitelisted / excluded**     | Whether an exclusion applies [V: `is_whitelisted`]                                                                                                                 | Tuning                                                        |

### Alert families in depth

**A. XDR Agent alerts (endpoint-generated)**
Generated **on the endpoint** by the Cortex XDR agent's protection modules, for example malware (with WildFire verdicts), exploit protection, behavioral threat protection, ransomware protection, credential-gathering protection, child-process and restriction policies [K]. The alert carries the **action the agent took**. Agent behavior is driven by **endpoint profiles and policies** (Domain 5). The causality chain is richest for these alerts. Detail in 1.4.2.

**B. Analytics alerts (Cortex Analytics engine)**
The analytics engine "analyzes data from a variety of sensors, builds a baseline of normal activity, and raises analytics alerts when it detects anomalies and malicious behavior" [V]. Prerequisites listed in the docs [V]:

1. Configure Cortex XSIAM **network parameters** (so it knows your internal networks).
2. **Enable the Analytics Engine**.
3. Set up the **Cloud Identity Engine** (so users and groups resolve).
4. **Enable Identity Analytics** (user and identity behavior detection, the basis for ITDR in 2.2.2).

Key exam points: analytics needs a **baseline period** (it learns "normal" first, so you will not see these alerts instantly in a brand-new tenant), it depends on sufficient telemetry, and **you do not write these rules**. The docs page does not state the baseline duration [V]. Do not memorise a number.

**C. Analytics BIOC alerts**
Behavioral rules authored and maintained by Palo Alto Networks that run against the XSIAM data (they look like BIOC rules but are **managed content** delivered through content updates) [K]. They appear with an alert source of "XDR Analytics BIOC" (or similar). You can **disable** them or add **exceptions**, but you cannot edit the logic. **Trap:** *Analytics BIOC ≠ custom BIOC.* A custom BIOC is yours. An Analytics BIOC is Palo Alto's.

**D. BIOC alerts**
Raised when a **Behavioral Indicator of Compromise** rule matches events, for example "a Microsoft Office process spawns PowerShell with an encoded command". Categories include Persistence, Evasion, Tampering, Privilege Escalation, Credential Access, Lateral Movement, Execution, Collection, Exfiltration, Infiltration, Dropper, File Privilege Manipulation, Reconnaissance and Other [V]. Detail in 1.4.3.

**E. IOC alerts**
Raised when an **Indicator of Compromise** rule matches a known-bad artifact. IOC categories are Hash, IP, Path, Domain Name, Filename and Mixed [V]. Detail in 1.4.4.

**F. Correlation alerts**
Raised by **correlation rules**, which are scheduled XQL queries run over any dataset in XSIAM (firewall, identity, cloud, SaaS, endpoint). Detail in 1.4.1.

### How the alert source is recorded

The log-format documentation [V] shows `alert_source` takes values such as **BIOC** or **IOC**, and that `alert_category` uses a different list depending on the source (behavior categories for BIOC, indicator-type categories for IOC). The `bioc_indicator` field holds a JSON description of the BIOC rule. In the UI, the same idea appears as the **Alert Source** column/filter.

### Dependencies on other XSIAM features

* **Data ingestion / data sources** (Domain 4): detection is only as good as the data. No firewall logs means no firewall-based correlation.
* **XDM / datasets** (Domain 4): BIOC, IOC and correlation rules query datasets, usually the **XDR data** and **XDM-mapped** data.
* **Endpoint policy** (Domain 5): decides whether the agent prevents or only detects.
* **Threat intelligence / indicators** (Domain 6): indicator rules and feeds drive IOC-style detection.
* **Cloud Identity Engine**: required for user/group-aware analytics and scoring.

## 1.1.3 SOC Workflow Examples

### Scenario A: Suspicious PowerShell on an endpoint (agent plus BIOC)

**Analyst workflow**

1. The agent raises an **XDR Agent** alert for "Behavioral Threat Protection" on `WS-FIN-042`. Action: *Prevented (Blocked)*.
2. The same minutes, a custom **BIOC** ("Encoded PowerShell from Office parent") also raises an alert on the same host. Action: *Detected*.
3. Both alerts are **grouped into one incident** because they share the host and causality chain.
4. The analyst opens the incident, sees two alert sources, and notes that the agent blocked the process but the BIOC shows follow-on activity.
5. **Finding:** the blocked process was the second stage. The first stage (the Office macro) ran before the block.
6. **Response:** isolate the endpoint, collect the Office document, search for the hash enterprise-wide, and add an IOC for the hash.

### Scenario B: Impossible-travel style anomaly (analytics)

1. An **Analytics** alert fires: a user logs in from two distant countries within minutes.
2. The analyst checks the alert's **domain** (Security) and **severity** (Medium), confirms it is in an incident, and sees the **featured field** `username`.
3. The analyst checks VPN logs and the Cloud Identity Engine for group membership. The user is in "Domain Admins", which triggers a **scoring rule** that raises the incident score.
4. **Response:** force password reset, revoke sessions, and open a ticket.

### Scenario C: Multi-source pattern (correlation)

1. A **Correlation rule** joins firewall logs (large outbound transfer to a rare destination) with proxy logs (same user agent seen nowhere else).
2. The alert is created with the mapped **host** and **user** so it can group with endpoint alerts.
3. The analyst follows the **drilldown query** to the raw events and confirms exfiltration.
4. **Response:** block the destination on the firewall (EDL), isolate the host, and escalate.

### Scenario D: Known-bad hash (IOC)

1. A threat-intel feed supplied a SHA256. An **IOC** rule matches a file on `SRV-APP-07`.
2. The alert category is **Hash**. The analyst treats it as high-confidence.
3. **Response:** retrieve the file, run a malware scan, isolate if needed, and scope for other hosts with the same hash.

## 1.1.4 Cortex XSIAM Navigation

Menu names below follow the **current interface** [V: *Use the Cortex XSIAM interface*]. Older tenants may label parts differently.

| Task                                   | Path                                                                                                                              |
| -------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| View incidents (cases)                 | **Cases & Issues → Cases**                                                                                                 |
| View alerts (issues)                   | **Cases & Issues → Issues** (older UI: *Incidents → Alerts Table*)                                                      |
| Filter alerts by source                | Issues table → add filter **Alert Source** [K]                                                                             |
| See an alert's causality and evidence  | Open the alert/issue → **Causality View** (also reachable from the incident)                                               |
| BIOC rules                             | **Threat Management → Detection Rules → BIOC** [V] (older: *Detection & Threat Intel → BIOC*)                          |
| IOC rules                              | **Threat Management → Detection Rules → IOC** [V]                                                                         |
| Correlation rules                      | **Threat Management → Detection Rules → Correlations** [V]                                                                |
| Indicator rules (prevention/detection) | **Threat Management → Detection Rules → Indicator Rules** [V]                                                             |
| Enable Analytics engine                | **Settings → Configurations → ...Analytics** [K], follow *Enable the Analytics Engine and Identity Analytics* [V title] |
| Endpoint prevention policies           | **Inventory → Endpoints → Policy Management** [V]                                                                         |
| Query raw data (XQL)                   | **Investigation & Response → Search → Query Builder / Query Center** [V]                                                  |

## 1.1.5 Key Terminology

| Term                           | Definition                                                                       | Why it matters                                            | Example                                       |
| ------------------------------ | -------------------------------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------- |
| **Alert (Issue)**        | One detection produced by one detection source.                                  | The basic unit of detection.                              | "BIOC: Encoded PowerShell" on a host.         |
| **Alert source**         | The engine/product that generated the alert.                                     | Drives trust, tuning and response options.                | XDR Agent, Analytics, BIOC, IOC, Correlation. |
| **Severity**             | Rating of the alert's seriousness (Informational, Low, Medium, High, Critical).  | Affects grouping qualification and triage order.          | A ransomware prevention = High/Critical.      |
| **Category**             | The classification of the detection. BIOC: behavior types. IOC: indicator types. | Differs by source (tested).                               | BIOC: Credential Access. IOC: Hash.           |
| **Action status**        | What the agent did: prevented or detected.                                       | Decides if response is still needed.                      | "Prevented (Blocked)".                        |
| **Analytics engine**     | Cortex service that baselines behavior and flags anomalies.                      | Source of analytics alerts.                               | Unusual admin logon.                          |
| **Analytics BIOC**       | Palo Alto-managed behavioral detection content.                                  | Cannot be edited; only disabled/excepted.                 | Managed rule for suspicious service creation. |
| **Baseline**             | The learned profile of "normal" for hosts/users.                                 | Analytics needs it before alerting.                       | A server that never initiates RDP.            |
| **MITRE ATT&CK mapping** | Tagging an alert with tactic/technique.                                          | Reporting, hunting, coverage.                             | T1059.001 PowerShell.                         |
| **Domain**               | The operational use case of an alert.                                            | Controls grouping eligibility.                            | Security vs Health.                           |
| **Finding**              | Non-actionable informational state of an asset from scans.                       | Not an alert; only generates issues if logic matches. [V] | An open vulnerability on a server.            |
| **Event**                | A logged activity in the environment.                                            | Raw material for detections. [V]                          | A process-creation log.                       |

## 1.1.6 Frequently Confused Concepts

**Analytics vs correlation rules**

|                    | Analytics                    | Correlation rules                                |
| ------------------ | ---------------------------- | ------------------------------------------------ |
| Authored by        | Palo Alto (ML/behavioral)    | You (XQL)                                        |
| Logic              | Learned baseline and anomaly | Explicit query and schedule                      |
| Needs baseline     | Yes                          | No                                               |
| You can edit logic | No                           | Yes                                              |
| Typical use        | Unknown unknowns             | Your organisation's specific, multi-source rules |

**IOC vs BIOC**: *Indicator vs Behavior.* IOC = **what** (a hash, IP, domain). BIOC = **how** (a pattern of actions). Full treatment in 1.4.

**Analytics BIOC vs BIOC**: managed vs custom. **Alert vs finding**: findings are *non-actionable*, scan-derived state and **are not alerts** [V]. **Event vs alert**: an event is logged activity. An alert is a detection about events.

**Alert vs incident**: see 0.5.

## 1.1.7 Documentation References

| Concept                 | Section to find                                                                                       | Product area                                                                               | Related reading                           |
| ----------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------- |
| Analytics engine        | **Cortex XSIAM – Analytics**; **Enable the Analytics Engine and Identity Analytics** [V] | Onboard Cortex XSIAM → Deployment steps                                                   | Cloud Identity Engine; Identity Analytics |
| Alert/issue definitions | **Issues, findings, and events** [V]                                                            | Detect, investigate and respond to threats → Investigation and response → Case concepts  | Case concepts overview                    |
| IOC/BIOC fields         | **Log format for IOC and BIOC issues** [V]                                                      | Onboard → Post-deployment → Data and log forwarding → Data and log notification formats | **Analytics log format** [V]        |
| Alert table and filters | **Issues** / **Alerts** table pages                                                       | Investigation and response                                                                 | Alert fields reference                    |

## 1.1.8 EXAM FOCUS

### What the Exam Wants You to Know

* Name the alert sources and say which are **managed by Palo Alto** (analytics, Analytics BIOC) and which are **yours** (custom BIOC, IOC, correlation).
* An **XDR Agent** alert can already be *Prevented*. Rule-based alerts are *Detected* and need response.
* Analytics depends on **baselining** and on enabling the **Analytics Engine** and **Identity Analytics**.
* BIOC and IOC use **different category lists**.

### Common Traps

1. "Analytics BIOC rules can be edited." **False**: only disabled/excepted. [K]
2. "Analytics alerts appear immediately after enabling." **False**: a baseline period is required.
3. "A finding is an alert." **False** [V].
4. "A *Detected* agent alert means the threat was blocked." **False**: *Prevented* means blocked.

### Common Misunderstandings

* Thinking alert source = data source. The **alert source** is the *engine that raised it*; the **data source** is where the raw logs came from.
* Assuming every alert becomes an incident (see 1.2.4: domain and severity gate grouping).

### High-Probability Exam Topics

Alert source identification, the managed-vs-custom distinction, what analytics requires, BIOC categories vs IOC categories, agent action status.

### Key Facts to Memorize

* Severity scale: Informational, Low, Medium, High, Critical.
* Analytics prerequisites: network parameters, Analytics Engine, Cloud Identity Engine, Identity Analytics. [V]
* `alert_source` = BIOC/IOC; IOC categories = Hash, IP, Path, Domain Name, Filename, Mixed. [V]

## 1.1.9 Memory Aids

### Quick Summary

Different engines, different alerts. Know who made it, whether it was blocked, and whether you can edit the rule.

### Important Facts

* Analytics = learned baseline, no rule writing.
* Agent = on-endpoint, can prevent.
* BIOC = behavior. IOC = artifact. Correlation = XQL on schedule.

### Common Exam Clues

* "Learns normal behavior" → Analytics.
* "Known malicious hash or domain" → IOC.
* "Sequence of actions / parent-child process" → BIOC.
* "Joins firewall and identity data on a schedule" → Correlation rule.
* "Blocked on the endpoint" → XDR Agent (Prevented).

### Mnemonic

**"A-A-B-I-C"** = **A**gent, **A**nalytics, **B**IOC, **I**OC, **C**orrelation, the five alert families.
