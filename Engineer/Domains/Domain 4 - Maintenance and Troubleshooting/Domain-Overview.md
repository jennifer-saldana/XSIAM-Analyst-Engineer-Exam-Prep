[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Overview: Maintenance and Troubleshooting (24%)

**Docs snapshot: fetched 2026-12-08.** Blueprint: Cortex XSIAM Engineer datasheet (Aug 2025). At 24% this is a heavily weighted domain, so plan substantial practice time here.

## Scope and weight

| Datasheet objective | Weight |
|---|---|
| **4. Maintenance and Troubleshooting** | **24%** |
| 4.1 Manage exception and exclusion configurations | part of 24% |
| 4.2 Manage XSIAM software component updates (e.g., content, XDR agent, XDR collector, Broker VM) | part of 24% |
| 4.3 Troubleshoot data management issues (e.g., data ingestion, normalization, parsing) | part of 24% |
| 4.4 Troubleshoot Cortex XSIAM components (e.g., agents, integrations, playbooks) | part of 24% |

The datasheet does not publish a per-sub-objective weighting.

**Repository labels:** 4.2.1 content, 4.2.2 agent, 4.2.3 collector, 4.2.4 Broker VM, 4.3.1 ingestion, 4.3.2 normalization, 4.3.3 parsing, 4.4.1 agents, 4.4.2 integrations (and engines), 4.4.3 playbooks. These come from the "e.g." lists and are **not official numbering**.

## Source confidence

| Tag | Meaning |
|---|---|
| [V] | Verified in a docs page fetched for this domain on 2026-12-08 |
| [V-A5] | From the Analyst Domain 5 write-up (agent statuses), not re-fetched |
| [K] | Product knowledge, not verified |
| [K-PDF] | From the supplied `XSIAM CyTool Commands.pdf` study sheet only |

Heavily [K] or conflicting areas: Cytool command details, the max parallel agent upgrades (docs say 2000 on one page and 500 on another), Content Update Releases page (not opened), "Critical Environment version" page (not fetched), playbook dataset field-name inconsistencies, and endpoint-inventory XQL (not verified).

## Terminology

| Datasheet / older wording | Current docs wording |
|---|---|
| Incident | **Case** |
| Alert | **Issue** |
| XSIAM server | Some pages say **AgentiX server** (same tenant-side server) |
| Ubuntu-based Broker VM image | **Debian 13** image; images downloaded before Feb 22, 2026 must be migrated [V] |

The exam may use either wording. Treat incident = case and alert = issue.

## File map

| File | Purpose |
|---|---|
| [Exam-Objectives.md](Exam-Objectives.md) | Checklist with links |
| [Objective-Mapping.md](Objective-Mapping.md) | Objective to guide, task, troubleshooting, lab, questions, docs |
| [Study-Guide.md](Study-Guide.md), [Part 2](Study-Guide-Part-2.md), [Part 3](Study-Guide-Part-3.md) | Full study text |
| [Key-Concepts.md](Key-Concepts.md) | Glossary, relationships, confused pairs |
| [Architecture-and-Deployment.md](Architecture-and-Deployment.md) | Diagrams and sizing |
| [Configuration-Tasks.md](Configuration-Tasks.md) | Procedures with verification and rollback |
| [Troubleshooting.md](Troubleshooting.md) | Symptom workflows and decision tree |
| [XQL-Examples.md](XQL-Examples.md) | Verified and tagged queries |
| [Real-World-Scenarios.md](Real-World-Scenarios.md) | Narratives |
| [Exam-Tips.md](Exam-Tips.md) | Heuristics and traps |
| [Cheat-Sheet.md](Cheat-Sheet.md) | One table per objective |
| [Flashcards.md](Flashcards.md) | 40+ cards |
| [Knowledge-Check.md](Knowledge-Check.md) | 10 mixed checks |
| [Labs-and-Exercises.md](Labs-and-Exercises.md) | 10 labs |
| [Documentation-References.md](Documentation-References.md) | Official URLs |
| [Final_Review_Sheet.md](Final_Review_Sheet.md) | Cram sheet |
| Questions: [Easy](Questions/Easy-Questions.md), [Medium](Questions/Medium-Questions.md), [Hard](Questions/Hard-Questions.md) | 20 / 14 / 13 questions |

## Big picture

```mermaid
flowchart LR
    subgraph SRC[Sources]
      EP[Endpoints with XDR agent]
      FW[Firewalls and syslog senders]
      CL[Cloud and API sources]
      XC[XDR Collectors]
    end
    BVM[Broker VM applets]
    subgraph XS[XSIAM tenant]
      ING[Ingestion and datasets]
      PAR[Parsing Rules]
      XDM[Data Model Rules]
      DET[Detection, correlation, issues and cases]
      AUT[Playbooks and integrations]
    end
    ENG[Engines]
    FW --> BVM --> ING
    CL --> ING
    XC --> ING
    EP --> ING
    ING --> PAR --> XDM --> DET --> AUT
    AUT --- ENG
    EXC[4.1 Exceptions and exclusions] -.shapes.-> DET
    EXC -.shapes.-> EP
    UPD[4.2 Updates: content, agent, collector, Broker VM] -.keeps current.-> EP
    UPD -.-> XC
    UPD -.-> BVM
    TS[4.3 and 4.4 Troubleshooting telemetry] -.reads.-> ING
```

## One-week study plan

| Day | Focus | Files | Practice |
|---|---|---|---|
| 1 | 4.1 exceptions and exclusions | Study-Guide 4.1, Cheat-Sheet 4.1 | Lab 1, Lab 2, Easy 4.1 |
| 2 | 4.2 content and agent updates | Study-Guide 4.2.1, Part 2 4.2.2 | Lab 5, Easy and Medium 4.2 |
| 3 | 4.2 collector, Broker VM, engine upgrade | Part 2 4.2.3 to 4.2.4, Architecture | Lab 6 |
| 4 | 4.3 ingestion, parsing, normalization | Part 3 4.3, XQL-Examples X1 to X12 | Lab 3, Lab 4 |
| 5 | 4.4 agents, integrations, playbooks | Part 3 4.4 | Labs 7, 8, 9 |
| 6 | Hard questions and scenarios | Hard bank, Real-World-Scenarios, Troubleshooting | Lab 10 |
| 7 | Review | Final_Review_Sheet, Flashcards, Knowledge-Check | Re-do missed questions |

## Prerequisites and adjacent domains

- Know basic XQL, the tenant navigation, and the agent and Broker VM architecture from [Domain 1 Planning and Installation](../Domain%201%20-%20Planning%20and%20Installation/Domain-Overview.md).
- Parsing and data model rule authoring is in [Domain 3 Content Optimization](../Domain%203%20-%20Content%20Optimization/Domain-Overview.md); this domain covers diagnosing them.
- Integrations, playbooks and engines are built in [Domain 2 Integration and Automation](../Domain%202%20-%20Integration%20and%20Automation/Domain-Overview.md); this domain covers diagnosing them.
- The Analyst track Domain 5 (Endpoint Security Management) overlaps for agent status definitions.

## Security note

Examples use placeholders (`<API_KEY>`, `<BROKER_DEVICE_ID>`). TLS verification stays on; options such as trust-any-certificate are mentioned only as "do not use in production".

