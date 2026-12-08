[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 2 - Integration and Automation (30%)

**Docs snapshot: fetched 2026-12-08** from the Cortex XSIAM documentation site (`cortex-docs.paloaltonetworks.com/cortex-xsiam/...`). Product behaviour changes quickly; confirm anything tagged [K] in your own tenant.

## 1. Scope and weight

Domain 2 is the largest operational domain of the XSIAM Engineer exam (30%). It covers getting data in (data sources and collectors), wiring XSIAM to other tools (messaging, SIEM, authentication, threat-intelligence feeds), managing Marketplace content packs, and managing the automation workflow end to end (plan, playbook tasks, customize, debug).

### Objectives (verbatim from the datasheet)

| ID | Objective |
|---|---|
| 2 | Integration and Automation (30%) |
| 2.1 | Onboard data sources (e.g., endpoint, network, cloud, identity) |
| 2.2 | Configure automation and feed integrations (e.g., messaging, SIEM, authentication, threat intelligence feeds) |
| 2.3 | Implement and maintain Marketplace content packs |
| 2.4 | Manage automation workflow |
| 2.4.1 | Plan |
| 2.4.2 | Playbook tasks |
| 2.4.3 | Customize |
| 2.4.4 | Debug |

## 2. Source-confidence note

- **[V]** = the statement was read in a documentation page fetched for this repository on 2026-12-08.
- **[K]** = product knowledge that was not confirmed in a fetched page. Verify in the tenant or docs before relying on it.
- Quotes are short; everything else is paraphrased. No field name, limit or menu path is intentionally invented. If a UI label differs in your tenant, trust the tenant and the current docs.
- Original practice items in `Questions/` are not official exam questions.

## 3. Terminology: datasheet vs current docs

| Datasheet / older wording | Current documentation wording | Note |
|---|---|---|
| Incident | **Case** | [V] Current docs use case. |
| Alert | **Issue** | [V] Current docs use issue; "Fetch Issues", "Issue Fetch Interval". |
| Engine (older XSOAR wording) | Engine pages mention an **"AgentiX server"** | [V] Treat "AgentiX server" as the platform-side server that engines connect to. |
| Integration instance | Instance under a **connector** or standalone integration | [V] Tenants onboarded after July 26, 2026 are connector-first. |
| Strata Logging Service / Cortex Data Lake collector | Deprecated for new tenants; Cortex Native Data Lake | [V] |
| Okta Standard Collector | Labelled "Okta (Deprecated)" | [V] |

On the exam, expect the datasheet words (incident, alert). In the tenant, expect case and issue. Both refer to the same objects.

## 4. Version and migration notes

- **Broker VM image migration** [V]: Broker VMs deployed from an image downloaded **before 2026-02-22** (Ubuntu 20.04 or earlier) must be reinstalled with the new image (Debian 13 or later) before upgrading. Plan this before any Broker VM upgrade window.
- **Connector-first tenants** [V]: tenants onboarded after **July 26, 2026** primarily use Connectors. Palo Alto Networks-managed standalone Marketplace integrations that were consolidated into connectors are hidden. Partner and community packs stay standalone. Existing tenants see both models.
- **Data ingestion health monitoring** is marked **BETA** in the docs [V].
- **Preview features** (AI prompts, Agentic playbook builder, Agentic Response, Automation Engineer agent) are mentioned in the docs as preview or not enabled by default [V]; the exam datasheet does not list them. Treat as out of core scope.

## 5. Big picture

```mermaid
flowchart LR
  subgraph SRC["Sources"]
    EP["Endpoint: agents, XDR Collectors"]
    NW["Network: firewalls, NetFlow, Syslog"]
    CL["Cloud: AWS, Azure, GCP, OCI"]
    ID["Identity: Okta, Entra ID, CIE"]
  end
  subgraph COL["Collection layer"]
    BVM["Broker VM applets"]
    CON["Connectors and standard collectors"]
    HTTP["HTTP collector"]
  end
  subgraph XS["XSIAM tenant"]
    DS["Datasets and XDM"]
    FEEDS["TI feeds and TIM"]
    PB["Playbooks, rules, jobs"]
    MP["Marketplace content packs"]
  end
  subgraph OUT["Outbound and automation targets"]
    MSG["Slack, Teams, email"]
    SIEM["Splunk, syslog receivers"]
    ENG["Engines"]
  end
  EP --> DS
  NW --> BVM --> DS
  CL --> CON --> DS
  ID --> CON
  HTTP --> DS
  MP --> CON
  MP --> PB
  FEEDS --> PB
  DS --> PB
  PB --> MSG
  PB --> ENG
  DS --> SIEM
```

## 6. File map

| File | Purpose |
|---|---|
| [Exam-Objectives](Exam-Objectives.md) | Checklist of the verbatim objectives with links |
| [Objective-Mapping](Objective-Mapping.md) | Objective to guide, task, troubleshooting, lab, questions and docs |
| [Study-Guide](Study-Guide.md) | Reading order hub, Objective 2.1 |
| [Study-Guide-Part-2](Study-Guide-Part-2.md) | Objectives 2.2 and 2.3 |
| [Study-Guide-Part-3](Study-Guide-Part-3.md) | Objective 2.4 (2.4.1 to 2.4.4) |
| [Key-Concepts](Key-Concepts.md) | Glossary and definitions |
| [Architecture-and-Deployment](Architecture-and-Deployment.md) | Diagrams, sizing, topology choices |
| [Configuration-Tasks](Configuration-Tasks.md) | Numbered procedures with verification and rollback |
| [Troubleshooting](Troubleshooting.md) | Symptom to fix tables and decision tree |
| [Real-World-Scenarios](Real-World-Scenarios.md) | Narratives with decisions and outcomes |
| [Exam-Tips](Exam-Tips.md) | Keyword heuristics, traps, time management |
| [Cheat-Sheet](Cheat-Sheet.md) | One screen per objective |
| [Flashcards](Flashcards.md) | 40+ Q/A cards |
| [Knowledge-Check](Knowledge-Check.md) | 10 mixed items with answers |
| [Labs-and-Exercises](Labs-and-Exercises.md) | Safe hands-on labs |
| [XQL-Examples](XQL-Examples.md) | Ingestion, playbook and integration health queries |
| [Documentation-References](Documentation-References.md) | Official pages used |
| [Final_Review_Sheet](Final_Review_Sheet.md) | Top facts, traps, cram sheet |
| [Easy-Questions](Questions/Easy-Questions.md) | Recall questions |
| [Medium-Questions](Questions/Medium-Questions.md) | Scenario questions |
| [Hard-Questions](Questions/Hard-Questions.md) | Multi-factor scenarios |

## 7. One-week study plan

| Day | Focus | Files |
|---|---|---|
| 1 | Data sources: connectors, Broker VM, XDR Collectors (2.1) | Study-Guide, Cheat-Sheet 2.1, Lab 1-2 |
| 2 | Cloud, firewall, identity onboarding; ingestion verification (2.1) | Study-Guide, XQL-Examples, Lab 3-4 |
| 3 | Integrations, credentials, engines, messaging and SIEM forwarding (2.2) | Study-Guide-Part-2, Lab 5 |
| 4 | TI feeds, jobs, then Marketplace and remote repository (2.2, 2.3) | Study-Guide-Part-2, Lab 6-7 |
| 5 | Plan and build playbooks, task types, error handling (2.4.1, 2.4.2) | Study-Guide-Part-3, Lab 8 |
| 6 | Customize and debug; XQL playbook monitoring (2.4.3, 2.4.4) | Study-Guide-Part-3, Lab 9-10, XQL-Examples |
| 7 | Questions (Easy, Medium, Hard), flashcards, final review | Questions, Flashcards, Final_Review_Sheet |

## 8. Prerequisites

- Domain 1 knowledge: tenant architecture, regions, licensing, Broker VM basics, RBAC, Cortex Gateway. See [Domain 1](../Domain%201%20-%20Planning%20and%20Installation/Domain-Overview.md).
- Basic XQL (`dataset =`, `filter`, `comp`, `fields`, `sort`, `limit`).
- Comfort with JSON, regular expressions (for syslog and multiline parsing), REST APIs, and basic Linux networking.
- Analyst-level automation background helps: playbooks, War Room, context. The sibling Analyst repository has an Automation and Playbooks domain.

## 9. Adjacent domains

| Domain | Link | Relationship |
|---|---|---|
| Domain 1 - Planning and Installation | [Domain 1](../Domain%201%20-%20Planning%20and%20Installation/Domain-Overview.md) | Broker VM sizing, engine and network prerequisites, licensing, RBAC |
| Domain 3 - Content Optimization | [Domain 3](../Domain%203%20-%20Content%20Optimization/Domain-Overview.md) | Parsing rules, data model rules, correlation rules built on ingested data |
| Domain 4 - Maintenance and Troubleshooting | [Domain 4](../Domain%204%20-%20Maintenance%20and%20Troubleshooting/Domain-Overview.md) | Health monitoring, upgrades, support workflow |

## 10. How the objectives connect

1. **2.1** puts data in datasets. Without healthy ingestion nothing downstream works.
2. **2.2** connects XSIAM to the outside: fetch issues, enrich, notify, forward, and consume threat intelligence.
3. **2.3** is how most integrations, playbooks and scripts arrive and stay current.
4. **2.4** turns all of it into automated response, and gives you the tools to plan, extend and debug it.

Next: [Study-Guide](Study-Guide.md).
