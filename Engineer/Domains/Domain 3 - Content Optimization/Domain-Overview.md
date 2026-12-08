[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Palo Alto Networks XSIAM Engineer: Domain 3 - Content Optimization (24%)

> **Docs snapshot: fetched 2026-12-08** from cortex-docs.paloaltonetworks.com (Cortex XSIAM section). Objective source: *XSIAM Engineer Datasheet, August 2025*. Original practice material, not official exam content.

---

## 1. Scope and weight

Domain 3 is **24%** of the Engineer exam (D1 22%, D2 30%, D3 24%, D4 24%). It is the "make the platform understand and act on my data" domain: shape incoming logs (parsing), normalise them (data model), detect with them (rules), prioritise what comes out (scoring, layouts), and report on it (dashboards).

### Objectives (verbatim from the datasheet)

| # | Objective |
|---|---|
| 3 | Content Optimization (24%) |
| 3.1 | Deploy parsing rules for unique data formats |
| 3.2 | Deploy data modeling rules for data normalization |
| 3.3 | Manage detection rules to align with provided requirements |
| 3.3.1 | Correlation |
| 3.3.2 | Indicators of compromise (IOCs) and behavioral indicators of compromise (BIOCs) |
| 3.3.3 | Indicator rules |
| 3.3.4 | Scoring rules |
| 3.3.5 | Attack Surface Management (ASM) rules |
| 3.4 | Manage incident and alert layout |
| 3.5 | Create custom dashboards and reporting templates |

### Terminology note: incident/alert vs case/issue

The **datasheet (Aug 2025) says "incident" and "alert"**. The **current docs and UI say "case" and "issue"** [V: layout, scoring, SLA and correlation pages all use case/issue; the Layout permissions page still glosses "issue" as "alert data" and "case" as incidents]. Treat 3.4 "incident and alert layout" as **case layouts and issue layouts** (Settings > Configurations > Object Setup > Cases / Issues). Some legacy strings survive in the docs ("# OF ALERTS", "Alert Name", "Alert Description" in correlation editor text, "incident enrichment"). On the exam expect datasheet wording; in the tenant expect case/issue wording.

### Source-confidence tags

* **[V]** = read in a documentation page fetched during this build (snapshot above).
* **[K]** = product knowledge, not verified in the fetched pages. Confirm in tenant/docs.
* Never treat [K] as exam-grade without checking.

### Version-specific facts worth noting [V]

* Engine/AgentiX naming: current docs use "Cortex AgentiX" for some engine pages; Domain 3 docs mostly say "Cortex XSIAM" and "Cortex XSIAM agent". Datasheet-era UI says "XSIAM server/tenant" and "Cortex XDR agent". Both appear inside the same pages (for example the indicator-rules page says "Cortex XDR agent").
* Modeling acceleration (XDM on-write) is a current feature; **correlation rules do not use it** [V].
* "XDM_ALIAS cannot be used in rules" [V]; "regexcapture only works in parsing rules" [V].
* Broker VM image migration (Debian 13) is a Domain 1/4 topic, not verified for Domain 3 pages. COLLECT rules do run on the Broker VM, so see Domain 1 for the image facts.

---

## 2. File map

| File | Purpose |
|---|---|
| [Domain-Overview](Domain-Overview.md) | This page |
| [Exam-Objectives](Exam-Objectives.md) | Verbatim objective checklist with links |
| [Objective-Mapping](Objective-Mapping.md) | Objective to guide, config, troubleshooting, lab, question IDs, docs |
| [Study-Guide](Study-Guide.md) | Hub plus 3.1, 3.2, 3.3 overview |
| [Study-Guide-Part-2](Study-Guide-Part-2.md) | 3.3.1 Correlation, 3.3.2 IOC/BIOC, 3.3.3 Indicator rules |
| [Study-Guide-Part-3](Study-Guide-Part-3.md) | 3.3.4 Scoring, 3.3.5 ASM, 3.4 Layouts, 3.5 Dashboards/Reports |
| [Key-Concepts](Key-Concepts.md) | Glossary, relationships, confused pairs |
| [Architecture-and-Deployment](Architecture-and-Deployment.md) | Data flow diagrams, limits, decision tables |
| [Configuration-Tasks](Configuration-Tasks.md) | Numbered procedures with UI paths, verify, rollback |
| [Troubleshooting](Troubleshooting.md) | Symptom workflows and decision tree |
| [Real-World-Scenarios](Real-World-Scenarios.md) | Seven narrative scenarios |
| [Exam-Tips](Exam-Tips.md) | Heuristics, traps, mnemonics |
| [Cheat-Sheet](Cheat-Sheet.md) | One table per objective |
| [Flashcards](Flashcards.md) | 50 cards |
| [Knowledge-Check](Knowledge-Check.md) | 10 mixed checks |
| [Labs-and-Exercises](Labs-and-Exercises.md) | Eight safe labs |
| [Documentation-References](Documentation-References.md) | Fetched doc URLs per objective |
| [XQL-Examples](XQL-Examples.md) | Parsing, MODEL, correlation, diagnostic XQL |
| [Final_Review_Sheet](Final_Review_Sheet.md) | Top 25 facts, top 10 traps, cram sheet |
| [Easy](Questions/Easy-Questions.md), [Medium](Questions/Medium-Questions.md), [Hard](Questions/Hard-Questions.md) | Question banks |

---

## 3. One-week study plan (about 24% of the exam, give it roughly a quarter of your week)

| Day | Work | Output |
|---|---|---|
| 1 | Read [Study-Guide](Study-Guide.md) sections 3.1 and 3.2. Run lab 1 and lab 2 in [Labs-and-Exercises](Labs-and-Exercises.md). | Write one INGEST, one COLLECT and one MODEL from memory |
| 2 | [Study-Guide-Part-2](Study-Guide-Part-2.md): 3.3.1 to 3.3.3. Labs 3 and 4. | Create a correlation rule with field replacement, "Save to dataset" first |
| 3 | [Study-Guide-Part-3](Study-Guide-Part-3.md): 3.3.4, 3.3.5, 3.4. Labs 5 and 6. | Case scoring rule, layout, layout rule |
| 4 | 3.5 dashboards/reports. Labs 7 and 8. [XQL-Examples](XQL-Examples.md). | One parameterised XQL widget plus global filter |
| 5 | [Easy](Questions/Easy-Questions.md) and [Medium](Questions/Medium-Questions.md) banks. Note misses. | Gap list |
| 6 | [Hard](Questions/Hard-Questions.md) bank. [Troubleshooting](Troubleshooting.md) decision tree. | Debug scenarios from memory |
| 7 | [Final_Review_Sheet](Final_Review_Sheet.md), [Flashcards](Flashcards.md), [Exam-Tips](Exam-Tips.md). | Cram sheet |

---

## 4. Big picture

```mermaid
flowchart LR
  A[Raw logs from Broker VM, collectors, APIs] --> B[COLLECT rule on Broker VM optional]
  B --> C[INGEST parsing rule]
  C --> D[Dataset vendor_product_raw or target dataset]
  D --> E[Data Model Rule MODEL]
  E --> F[XDM fields xdm.*]
  D --> G[Detection rules]
  F --> G
  G --> H[Issues]
  H --> I[Case grouping and scoring]
  I --> J[Layouts and layout rules]
  D --> K[Dashboards and report templates]
  H --> K
```

| Stage | Domain 3 objective |
|---|---|
| COLLECT / INGEST | 3.1 |
| MODEL / XDM | 3.2 |
| Correlation, IOC, BIOC, indicator, ASM rules | 3.3.1, 3.3.2, 3.3.3, 3.3.5 |
| Scoring | 3.3.4 |
| Case/issue layouts | 3.4 |
| Dashboards and reports | 3.5 |

---

## 5. Prerequisites

* Working XQL: `filter`, `alter`, `fields`, `comp`, `dataset =`, `datamodel dataset =`. See the Analyst XQL domain and [XQL-Examples](XQL-Examples.md).
* Data is already flowing (Domain 2): data sources, Broker VM, collectors.
* RBAC knowledge: **Data Management View/Edit** for parsing and data model rules [V]; **Rules** (Detection Rules) View/Edit and **Query Center** View/Edit for BIOC and correlation authoring [V]; **Layout** permissions for layouts [V].
* Familiarity with the XDM schema (`xdm.<group>.<field>`).

## 6. Adjacent domains

* [Domain 1 - Planning and Installation](../Domain%201%20-%20Planning%20and%20Installation/Domain-Overview.md): Broker VM (hosts COLLECT rules), sizing, licensing.
* [Domain 2 - Integration and Automation](../Domain%202%20-%20Integration%20and%20Automation/Domain-Overview.md): data sources, collectors, playbooks triggered by issues.
* [Domain 4 - Maintenance and Troubleshooting](../Domain%204%20-%20Maintenance%20and%20Troubleshooting/Domain-Overview.md): health issues, ingestion monitoring, audit logs.
* Analyst references: [Analyst Domain 4 XDM](../../../Analyst/Domains/Domain%204%20-%20Data%20Analysis%20with%20XQL/00_Read_First_and_4.1-4.2_XDM.md), [Analyst XQL cheat sheet](../../../Analyst/Domains/Domain%204%20-%20Data%20Analysis%20with%20XQL/03_XQL_Stage_Function_Cheat_Sheet_and_Worked_Queries.md), [Analyst Domain 6 indicators and ASM](../../../Analyst/Domains/Domain%206%20-%20Threat%20Intelligence%20Management%20and%20ASM/00_Read_First_and_6.1-6.2_Indicators_Verdicts.md).

> Note: links to sibling Engineer domains resolve only once those domain folders are built.
