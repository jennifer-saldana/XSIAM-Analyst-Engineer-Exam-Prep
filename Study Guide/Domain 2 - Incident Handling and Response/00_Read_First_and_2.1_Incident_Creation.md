# Palo Alto Networks Certified XSIAM Analyst — Study Guide
# DOMAIN 2: Incident Handling and Response (20%)

Blueprint source: *XSIAM Analyst Datasheet, August 2025*. Domain 2 covers 2.1 through 2.7. It is the **second-heaviest domain** (20%). It is the domain where an analyst actually *works* an incident, so expect scenario questions.

---

## 0. READ THIS FIRST

### 0.1 Files in this folder

| File | Content |
|---|---|
| `00_Read_First_and_2.1_...` | Orientation, naming map, lifecycle pipeline, **2.1 Incident creation process** |
| `01_2.7_Alert_Grouping_vs_Data_Stitching.md` | **2.7** Grouping vs stitching (the most "trick-question" objective in this domain) |
| `02_2.2_Review_and_Investigate_Alert_Evidence.md` | **2.2.1** Forensics, **2.2.2** ITDR, **2.2.3** Causality chain, **2.2.4** Timeline |
| `03_2.3_and_2.4_Respond_and_Native_Actions.md` | **2.3** Analyze and respond, **2.4** Native automation response actions |
| `04_2.5_and_2.6_Hunting_and_Context_Data.md` | **2.5** Leads and IOC hunting, **2.6** Incident context data |
| `Knowledge_Checks_Easy_Medium.md` | 10 easy + 10 medium questions |
| `Knowledge_Checks_Hard.md` | 10 hard scenario questions |
| `Final_Review_Sheet.md` | Top 25 facts, top 10 traps, confused concepts, cheat sheet |

**Suggested one-week plan for this domain (it shares the week with other domains, so budget about 1.5 hours a day):** Day 1: Section 0 and 2.1. Day 2: 2.7 and 2.2.3 (causality). Day 3: the rest of 2.2. Day 4: 2.3 to 2.6. Day 5: easy and medium questions. Day 6: hard questions. Day 7: the Final Review Sheet.

### 0.2 Source confidence: what was verified and what was not

Same convention as the Domain 1 guide.

* **[V] Verified.** Read on the current Cortex XSIAM documentation (cortex-docs.paloaltonetworks.com) while writing this guide.
* **[K] Product knowledge.** From my general knowledge of Cortex XSIAM and Cortex XDR. I could not load a documentation page for it. Treat as "very likely right, confirm in your tenant or the docs before the exam."

**Pages I read and can vouch for [V]:**
* *Case grouping*; *Case thresholds*; *What are cases?*; *Case and issue domains*; *Case lifecycle*; *Case scope and impact*
* *What is Causality?*
* *Response actions*; *Forensics* (only a short intro); *Investigate endpoints* (only a short intro); *Investigate artifacts and assets*
* *Research a known threat*
* *Analyze case details*
* The *Investigation and response* section index (14 child pages), and the interface menu (*Use the Cortex XSIAM interface*) from Domain 1

**What I could NOT verify (tagged [K]; check these in a lab or tenant):**
* **Data stitching.** No page I could load defines it. The 2.7 file explains it from product knowledge and says so clearly. This is the highest-risk topic in the domain for accuracy. Read the official wording once before the exam.
* **ITDR (2.2.2).** I could not load a dedicated page.
* **Forensics details.** Only the intro was available: "Use the Cortex XSIAM Forensics add-on to collect, analyze, and document endpoint evidence", and it "Requires the Forensics add-on." Artifact types are [K].
* **Action Center details**, case **statuses and resolve reasons**, the **Context data** (playbook context), the **Executions** and **War room** views.

### 0.3 Names changed (again): incident/alert vs case/issue

The datasheet (August 2025) says **incident** and **alert**. The current docs and UI say **case** and **issue**. They are the same objects.

| Datasheet name | Current docs/UI name | Notes |
|---|---|---|
| Incident | **Case** | Group of related issues, assets and artifacts |
| Alert | **Issue** | One detection |
| Key Assets & Artifacts (tab) | **Associated assets and artifacts** (Overview section) [V] | The docs still use "Key Assets & Artifact" tab wording on one page |
| Incident view | **Cases** page, **Detailed view** (legacy tabular layout) [V] | |
| Alert grouping | **Case grouping** [V] | |

**Exam rule:** do not eliminate an answer because it says "case" where the question says "incident." If a question lists both, treat them as synonyms.

The docs also mention one caution I want you to remember: *"The grouping logic is dynamic and may be updated"* [V]. The exact grouping thresholds and wording in your exam may reflect an older documentation version. Learn the **concepts** and the **verified numbers** below, and expect the exam to test concepts more than every number.

### 0.4 The Domain 2 pipeline (learn this first)

Domain 1 ended at "prioritized incident". Domain 2 starts there.

```
 DETECTION          ISSUE (ALERT)        CASE (INCIDENT)         ANALYSIS                  RESPONSE             RESOLUTION
┌───────────┐     ┌───────────────┐    ┌────────────────┐    ┌───────────────────┐    ┌──────────────────┐  ┌───────────┐
│ rules,    │ ──► │ structured    │──► │ case grouping  │──► │ evidence, causality│──►│ isolate, scripts,│─►│ confirm   │
│ agent,    │     │ issue created │    │ (qualify →     │    │ chain, timeline,   │   │ live terminal,   │  │ all issues│
│ analytics │     │ with domain + │    │ attach or new) │    │ assets/artifacts,  │   │ playbooks        │  │ addressed │
│           │     │ severity      │    │                │    │ hunting, forensics │   │                  │  │           │
└───────────┘     └───────────────┘    └────────────────┘    └───────────────────┘    └──────────────────┘  └───────────┘
   Domain 1                                  2.1, 2.7                2.2, 2.5, 2.6              2.3, 2.4
```

This matches the six lifecycle stages in the docs, which are **Detection → Issue generation → Case grouping → Case analysis → Response → Resolution** [V: *Case lifecycle*]. **Memorize these six words in order.**

### 0.5 Vocabulary map for the whole domain

| Concept | One-line meaning | Objective |
|---|---|---|
| Case (incident) | A defined problem created by connecting related issues into a single story [V] | 2.1 |
| Case grouping | Combining related **issues** into a case [V] | 2.1, 2.7 |
| Data stitching | Combining/relating **raw data** from different sources into one connected picture [K] | 2.7 |
| Causality chain | Built from processes, events, insights and alerts; shows the sequence that led to the alert [V] | 2.2.3 |
| CGO | Causality Group Owner, the process responsible for the activity [V] | 2.2.3 |
| Timeline | Chronological view of events or case lifecycle [V] | 2.2.4 |
| Forensics | Add-on to collect, analyze and document endpoint evidence [V] | 2.2.1 |
| ITDR | Identity Threat Detection and Response, detecting and responding to identity-based threats [K] | 2.2.2 |
| Response actions | Isolate, Live Terminal, Run Scripts, Remediate, Search and Destroy [V] | 2.3, 2.4 |
| Lead | A threat from outside Palo Alto, abnormal reported hosts/users, or well-defined external intel [V] | 2.5 |
| Key assets and artifacts | Hosts/users and IPs/hashes tied to a case [V] | 2.6 |

---

# 2.1 Explain the incident creation process

## 2.1.1 Overview

### What it is
The **incident creation process** is how XSIAM turns individual detections into a **case (incident)** that an analyst can own and work. The docs define a case this way: "A case is a defined problem created by connecting related issues into a single story." [V] A case holds three things [V]:
* **Issues:** problems that exceed defined thresholds or your organization's risk tolerance
* **Assets:** entities affected by the case and their role in it
* **Artifacts:** objects linked to observed behavior, such as filenames, processes, domains and IP addresses

### Why it exists
A busy tenant produces thousands of issues. If each one demanded a human, **alert fatigue** would make the SOC useless. Case grouping is described as a "Precision AI-powered capability that consolidates related issues and artifacts into one unified case to reduce alert fatigue." [V] The attack story (phish → macro → PowerShell → credential theft) is spread across many alerts from many sensors. A case puts them together.

### Why analysts use it
* **One investigation instead of fifty.** Each case "needs its own investigation" [V].
* **Ownership and tracking.** Cases are used to "prioritize investigations, assign ownership, and track resolution" [V].
* **Context preserved across the lifecycle.** [V]

### Real-world importance
The exam loves two questions here: **"Why was no case created?"** and **"Why did this issue land in a new case instead of the existing one?"** Both are answered by the rules below. Know them cold.

## 2.1.2 Technical Deep Dive

### Step 1: An issue is generated
Raw data (events from agents, firewalls, identity, cloud) is converted by detection engines into structured **issues** (Domain 1). Every issue carries a **domain** and a **severity** [V]. The domain is assigned automatically when the issue is created, and the case gets the same domain [V].

### Step 2: The qualification check ("promotion")
A new issue is checked for **case promotion** [V]. It qualifies automatically when:

| Source of issue | Qualifies when | [V] |
|---|---|---|
| Normal detections | **Security** or **Posture** domain with **Medium severity or higher** | Yes |
| Public API issues | **Medium or higher** | Yes |
| Correlation-based issues | **Medium or higher** | Yes |
| Some analytic rules | Some **low-severity** issues from specific analytic rules **can** create cases | Yes |
| Low-severity **correlation** issues | **Not grouped** | Yes |

> **Domain and severity are both required.** An issue in the **Health** domain does not group, and neither does a Low-severity correlation issue. Case grouping "is supported for Security and Posture domains only." [V]

### Step 3: Attach to an existing case, or open a new one
If the issue qualifies, the system "tries to correlate it with an existing case. If no match is found, a new case is created." [V] This is the heart of 2.1.

### Step 4: The three grouping methodologies [V]
How does XSIAM decide an issue "matches" an existing case?

| Methodology | What it does | Plain-English example |
|---|---|---|
| **Artifact association** | Groups issues that share **core artifacts** such as **SHA256, HostName, UserName** | Two issues on two hosts both involve the same SHA256 → same case |
| **Exact match detection** | Groups **similar detections for the same entities** | The same BIOC fires repeatedly on the same host → same case |
| **Related entities** | Groups detections involving **related assets within a "close timeframe"** to highlight possible connections | A workstation and the server it just connected to alert minutes apart → same case |

**Artifact-specific logic** [V]:
* **Username** grouping may have **temporal constraints** (the same name far apart in time may not group).
* **IP address** handling depends on whether the address is **public, private, or DHCP-allocated**. (A private IP like 10.0.0.5 means different machines in different networks, and DHCP addresses are reassigned, so naive IP matching would create false groupings.)
* The docs do not define "close timeframe." **Do not memorize a number for it.**

**Another method from causality** [V]: every causality chain gets a unique **CID**. "Every action on the chain shares it, and alerts on the same CID are one way alerts are grouped." The Causality Analysis Engine "aggregates all alerts related to an event into an incident." This is why endpoint alerts from one attack chain collapse into one case so reliably.

**You can influence grouping for custom correlation rules by mapping specific fields** [V]. The docs have a child page named **Optimize case grouping in correlations**.

### Step 5: Thresholds cap how big a case gets [V: *Case thresholds*]
Even a matching issue does not always join the existing case. Once a case reaches **any one** of these limits it "stops accepting issues," and later related issues go into a **new case**:

| Threshold | Value |
|---|---|
| Age since **case creation** | **30 days** |
| Time since the **last issue was detected** | **14 days** |
| **Number of issues** in the case | **1,000** |

You can see a case's threshold status in the **Issues Grouping Status** field in the cases table [V].

**Auto-resolved cases** [V]: if a case is resolved with status **"Resolved - Auto Resolved,"** a new matching issue **reopens** it only **within six hours** of the timestamp of the last issue grouped into the case. After that window, new issues go into a **new case** for a new investigation.

### Step 6: Manual creation and other rules [V]
* You can **create a case manually** from the **Cases** page and link issues to it.
* **At least one issue must stay linked** to a case. **If you unlink all issues, the case is deleted.**
* A case can be linked to issues from **different domains**, but each case and issue belongs to **exactly one domain** and **the domain cannot be changed later** [V: *Case and issue domains*].
* If you create a case manually, **you choose the domain** [V].

### Step 7: Case attributes that drive what happens next [V: *Case scope and impact*]
* **Severity:** the case's overall severity matches its **most critical linked issue**.
* **Score:** a numerical risk measure for precise ranking (SmartScore or rules, see Domain 1).
* **Domain:** categorizes the case and routes it to the appropriate specialized team.

### The six built-in domains [V: *Case and issue domains*]
This completes the partial list from Domain 1. Custom domains can also be created.

| Domain | Meaning | Examples |
|---|---|---|
| **Security** | Detecting, preventing and blocking threats as they happen | Malware in a file, compromised endpoint, phishing |
| **Posture** | Reducing risk to assets before an attack | Cloud misconfigurations, broad permissions, exposed secrets (subcategories: Configurations, Vulnerability, Identity) |
| **Health** | Platform performance and system health | Ingestion disruptions, collector connectivity errors, correlation rule or forwarding failures |
| **Hunting** | Finding and addressing potential threats early | Traffic monitoring, log analysis, vulnerability assessments |
| **IT** | Operational availability and reliability | Outages, network connectivity, application performance |
| **Initiative** | Tracking long-term security programs | Security program tracking |

### Dependencies on other XSIAM features
* **Domain 1:** severity, domain, field mapping, scoring, starring.
* **Causality engine (2.2.3):** CIDs drive grouping.
* **Cloud Identity Engine / asset inventory:** feed related-entity logic [K].
* **Playbooks (Domain 3):** playbooks can run on cases. RBAC note [V]: an administrator must enable **Playbooks** (Investigation & Response → Automations) permissions first, then **Cases and Issues** (Cases & Issues) as **View** or **View/Edit**.

## 2.1.3 SOC Workflow Examples

### Scenario A: Phishing → macro → PowerShell, auto-grouped
1. **Issue 1:** email security flags a malicious attachment (Security, Medium).
2. **Issue 2:** the agent's behavioral threat protection fires on `winword.exe` spawning `powershell.exe` (Security, High).
3. **Issue 3:** a BIOC fires on an encoded command line (Security, High). Issues 2 and 3 share a **CID** and a **hostname**.
4. Each issue qualifies (Security + Medium or higher). Issue 1 matches by **artifact association** (same user and host). The case is created or joined.
5. The analyst opens **one case**, sees **three issues**, and starts with the **Overview → Evidence** section.
6. **Response:** isolate the host, remove the email, reset the user's password.

### Scenario B: "Why is this a new case?"
1. A case for malware on `SRV-DB-01` was opened **35 days ago** and is still open.
2. A new, related issue appears on the same host.
3. The analyst sees a **new case**, not an addition to the old one.
4. **Explanation:** the old case passed the **30-day threshold**, so it **stopped accepting issues** [V]. The analyst links the two cases in the notes and reviews them together.

### Scenario C: Low-severity correlation issues that never become cases
1. A hunter writes a correlation rule at **Low** severity in the **Security** domain.
2. 200 issues appear in the **Issues** table. **Zero** cases.
3. **Explanation:** "Low-severity correlation issues are not grouped." [V] Fix: raise severity to Medium or higher and map fields.

### Scenario D: Auto-resolved case and a late issue
1. A case is closed as **"Resolved - Auto Resolved."**
2. Four hours later a matching issue arrives, so the **case reopens** (inside six hours).
3. Seven hours after the last issue in another case, a matching issue arrives, so a **new case** opens [V].

### Scenario E: A manual case for a threat hunt
1. During a proactive hunt (Domain **Hunting**), an analyst finds suspicious logons that no rule flagged.
2. They **create a case manually** from the **Cases** page, choose the domain, and **link** the relevant issues. The case now has an owner and a record.

## 2.1.4 Cortex XSIAM Navigation

| Task | Path |
|---|---|
| View all cases | **Cases & Issues → Cases** [V] |
| View all issues | **Cases & Issues → Issues** [V] |
| Create a case manually | **Cases** page → create case, then link issues [V that it is done from the Cases page; button label [K]] |
| See threshold status | **Cases** table → **Issues Grouping Status** column/field [V] |
| See how issues are linked | Open a case → **Overview → Grouping Graph** [V] |
| Case configuration (scoring, starring) | **Cases & Issues → Case Configuration** [V] |
| Legacy-style tabular layout | Open a case → switch to **Detailed view** from the case card [V] |
| RBAC for cases and playbooks | Admin role settings: **Playbooks** under **Investigation & Response → Automations**, then **Cases and Issues** [V] |

**Case detail views (current UI)** [V: *Analyze case details*]:
* **Overview**, with sections: **Grouping Graph**, **Evidence**, **Issue feed**, **Associated assets and artifacts**, **MITRE ATT&CK tactics and techniques**
* **Timeline**
* **Detailed view** (legacy tabular layout)

## 2.1.5 Key Terminology

| Term | Definition | Why it matters | Example |
|---|---|---|---|
| **Case (incident)** | A defined problem created by connecting related issues into a single story [V] | The unit of investigation | One ransomware attack across 5 hosts |
| **Issue (alert)** | One detection from one source [V] | The input to grouping | BIOC match |
| **Case grouping** | Precision AI-powered consolidation of related issues and artifacts into one case [V] | Reduces alert fatigue | 30 issues → 1 case |
| **Promotion / qualification** | The check that decides whether a new issue may join or open a case [V] | Explains "why no case" | Security + Medium+ |
| **Artifact association** | Grouping by shared core artifacts (SHA256, HostName, UserName) [V] | Exam favorite | Same hash on two hosts |
| **Exact match detection** | Grouping of similar detections for the same entities [V] | Repeat detections | Same BIOC on the same host |
| **Related entities** | Grouping of detections on related assets within a close timeframe [V] | Lateral movement | Workstation and server |
| **CID** | Unique ID of a causality chain, shared by every action on it [V] | One way alerts are grouped | Chain ID 8841 |
| **Case threshold** | Limit at which a case stops accepting issues: 30 days, 14 days, 1,000 issues [V] | Why a new case opens | 35-day-old case |
| **Issues Grouping Status** | Cases-table field showing threshold status [V] | Quick check | "Closed to new issues" [wording K] |
| **Domain** | Operational use-case category; fixed per issue and case [V] | Gates grouping | Security |
| **Auto Resolved** | Resolve status that can reopen within six hours [V] | Reopen logic | Resolved - Auto Resolved |
| **Grouping Graph** | Visual map of how issues and artifacts are linked [V] | Explains why issues are together | Shared SHA256 node |

## 2.1.6 Frequently Confused Concepts

**Alert vs incident (issue vs case).** An issue is **one detection**. A case is the **container** that connects issues, assets and artifacts. One case can hold issues from many sources.

**Case severity vs case score.** Severity = the **most critical linked issue** [V]. Score = a **number** for finer ranking [V]. A High-severity case can have a low score.

**Domain vs severity.** Both are required for automatic promotion. Passing one is not enough.

**Automatic vs manual creation.** Automatic uses promotion + grouping. Manual is done from the **Cases** page; you **choose the domain** [V].

**Threshold vs qualification.** *Qualification* asks "may this issue join a case at all?" (domain + severity). *Thresholds* ask "is the matching case still open to new issues?" (30 days / 14 days / 1,000 issues).

**Unlink vs delete.** Unlinking the **last** issue **deletes** the case [V].

**Grouping vs stitching.** See file 01. Grouping combines **issues**. Stitching works on **data** [K].

## 2.1.7 Documentation References

| Concept | Section to find | Product area |
|---|---|---|
| Case concept and creation rules | **What are cases?** [V] | Detect, investigate and respond to threats → Investigation and response → **Overview of cases** |
| Lifecycle (six stages) | **Case lifecycle** [V] | Overview of cases |
| Grouping logic | **Case grouping** [V] | Investigation and response → **Case concepts** |
| Thresholds and reopen window | **Case thresholds** [V] | Overview of cases |
| Domains | **Case and issue domains** [V] | Overview of cases |
| Severity, score, domain | **Case scope and impact** [V] | Overview of cases |
| Grouping graph | **Grouping graph** [V: appears as a suggested page under Analyze and resolve cases → Analyze case details] | Analyze and resolve cases |
| Correlation grouping | **Optimize case grouping in correlations** [V title] | Case concepts → Case grouping |
| Related reading | **Case teams and roles**, **Resolving cases with AI**, **Case initiatives** [V titles only] | Overview of cases |

## 2.1.8 EXAM FOCUS: 2.1

### What the Exam Wants You to Know
* The **six lifecycle stages**, in order.
* **Qualification:** Security or Posture domain **and** Medium or higher severity; Health issues and Low-severity correlation issues are not grouped.
* The **three grouping methodologies** by name, with an example of each.
* A case is **either attached to or created** when an issue qualifies.
* **Thresholds:** 30 days, 14 days, 1,000 issues. **Six-hour** reopen window for auto-resolved cases.
* Cases can be created **manually**; unlinking all issues **deletes** the case.

### Common Traps
1. "All issues create cases." **No.** Domain and severity gate it.
2. "A case accepts issues forever." **No.** Three thresholds.
3. Mixing up the **three** methodologies with the **three** thresholds.
4. "Severity is the average of linked issues." **No.** It equals the **most critical** issue [V].
5. "You can change a case's domain once created." **No.** Fixed [V].
6. "A case cannot contain issues from different domains." **Careful.** It *can* be linked to issues from different domains [V], but automatic grouping only covers Security and Posture.

### Common Misunderstandings
* Thinking grouping needs a single shared artifact. It also uses exact match and related entities.
* Thinking the "close timeframe" for related entities is a specific number. The docs do not give one.

### High-Probability Exam Topics
Qualification rule; the three methods; thresholds; why a case didn't contain a related issue; manual case creation; lifecycle stages.

### Key Facts to Memorize
* Lifecycle: Detection → Issue generation → Case grouping → Case analysis → Response → Resolution.
* Qualify = Security/Posture + Medium+. 
* Methods: Artifact association, Exact match detection, Related entities.
* Thresholds: 30 days / 14 days / 1,000 issues. Auto-resolved reopen: 6 hours.

## 2.1.9 Memory Aids

### Quick Summary
*An issue is born, it is checked, it joins a case or starts one, and the case stops growing at a limit.*

### Important Facts
* Case = issues + assets + artifacts.
* Grouping is only for Security and Posture.
* Last issue unlinked = case deleted.

### Common Exam Clues
* "Why was no case created?" → check domain, severity, correlation-Low rule.
* "Why a new case instead of the old one?" → thresholds (30/14/1,000) or the six-hour reopen window.
* "Shared SHA256 / hostname / username" → artifact association.
* "Same detection repeated on same host" → exact match.
* "Related assets, close in time" → related entities.

### Mnemonics
* **"D-I-G-A-R-R"**: **D**etection, **I**ssue generation, **G**rouping, **A**nalysis, **R**esponse, **R**esolution.
* **"A-E-R"** for the three methods: **A**rtifact association, **E**xact match, **R**elated entities.
* **"30-14-1000"**: "a month, a fortnight, a thousand".
