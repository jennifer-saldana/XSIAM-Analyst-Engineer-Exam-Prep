# Palo Alto Networks Certified XSIAM Engineer: Study Repository

Blueprint source of truth: `Engineer/Datasheet/xsiam-engineer-datasheet.pdf` (XSIAM Engineer Datasheet, August 2025).
Documentation snapshot: official Cortex XSIAM documentation (cortex-docs.paloaltonetworks.com), fetched 2026-12-08.
Reference implementation for structure and tone: `Analyst/Domains/`.

> Practice questions here are original items, **not official exam questions**.
> Claims are tagged **[V]** (verified on a fetched documentation page) or **[K]** (product knowledge, confirm in your tenant or the docs). Each domain's Domain-Overview lists what could not be verified.

---

## Domains and weights

| # | Domain | Weight | Start here |
|---|---|---|---|
| 1 | Planning and Installation | 22% | [Domain-Overview](Domain%201%20-%20Planning%20and%20Installation/Domain-Overview.md) |
| 2 | Integration and Automation | 30% | [Domain-Overview](Domain%202%20-%20Integration%20and%20Automation/Domain-Overview.md) |
| 3 | Content Optimization | 24% | [Domain-Overview](Domain%203%20-%20Content%20Optimization/Domain-Overview.md) |
| 4 | Maintenance and Troubleshooting | 24% | [Domain-Overview](Domain%204%20-%20Maintenance%20and%20Troubleshooting/Domain-Overview.md) |

Domain 2 carries the most weight; spend the most time there.

## Per-domain package (same layout in every domain)

| File | Use it to |
|---|---|
| `Domain-Overview.md` | Orient: scope, file map, study plan, terminology (incident/alert in the datasheet vs case/issue in current docs) |
| `Exam-Objectives.md` | Track the datasheet objectives as a checklist |
| `Objective-Mapping.md` | Jump from an objective to guide, task, troubleshooting, lab, questions and docs |
| `Study-Guide.md` (+ `-Part-2`, `-Part-3`) | Learn each objective in depth |
| `Key-Concepts.md` | Glossary and "confused pairs" |
| `Architecture-and-Deployment.md` | Diagrams, data flow, sizing and deployment decisions |
| `Configuration-Tasks.md` | Follow step-by-step procedures with UI paths |
| `Troubleshooting.md` | Work symptom to cause to check to fix |
| `Real-World-Scenarios.md` | See the objectives applied |
| `Exam-Tips.md` | Learn keyword heuristics, elimination tactics and mnemonics |
| `Cheat-Sheet.md` | Review quick tables |
| `Flashcards.md` | Drill recall |
| `Labs-and-Exercises.md` | Practice hands-on in a lab tenant |
| `Knowledge-Check.md` | Run a quick mixed self-test |
| `XQL-Examples.md` | Domains 2, 3, 4 only (Domain 1 has no XQL; see its Domain-Overview) |
| `Documentation-References.md` | Open the official pages |
| `Final_Review_Sheet.md` | Cram the last day (mirrors the Analyst sheet) |
| `Questions/Easy-Questions.md`, `Medium-Questions.md`, `Hard-Questions.md` | Practice by difficulty, organized by objective |

## Recommended learning path (per domain)

1. Domain-Overview, then Exam-Objectives.
2. Study-Guide (all parts) alongside Architecture-and-Deployment and Key-Concepts.
3. Configuration-Tasks and Labs-and-Exercises in a lab tenant.
4. Troubleshooting and Real-World-Scenarios.
5. Flashcards, Knowledge-Check, then Easy, Medium, Hard questions.
6. Exam-Tips, Cheat-Sheet and Final_Review_Sheet the day before.

Suggested order across domains: 1, 2, 3, 4. Domain 4 builds on the components from 1, the data pipeline from 2 and 3, and the playbooks from 2.

## Question banks

| Domain | Easy | Medium | Hard |
|---|---|---|---|
| 1 Planning and Installation | [20](Domain%201%20-%20Planning%20and%20Installation/Questions/Easy-Questions.md) | [15](Domain%201%20-%20Planning%20and%20Installation/Questions/Medium-Questions.md) | [12](Domain%201%20-%20Planning%20and%20Installation/Questions/Hard-Questions.md) |
| 2 Integration and Automation | [21](Domain%202%20-%20Integration%20and%20Automation/Questions/Easy-Questions.md) | [16](Domain%202%20-%20Integration%20and%20Automation/Questions/Medium-Questions.md) | [14](Domain%202%20-%20Integration%20and%20Automation/Questions/Hard-Questions.md) |
| 3 Content Optimization | [20](Domain%203%20-%20Content%20Optimization/Questions/Easy-Questions.md) | [15](Domain%203%20-%20Content%20Optimization/Questions/Medium-Questions.md) | [14](Domain%203%20-%20Content%20Optimization/Questions/Hard-Questions.md) |
| 4 Maintenance and Troubleshooting | [20](Domain%204%20-%20Maintenance%20and%20Troubleshooting/Questions/Easy-Questions.md) | [14](Domain%204%20-%20Maintenance%20and%20Troubleshooting/Questions/Medium-Questions.md) | [13](Domain%204%20-%20Maintenance%20and%20Troubleshooting/Questions/Hard-Questions.md) |

## Cross-domain objective flow

```mermaid
flowchart LR
  D1["D1 Plan and install: agents, Broker VM, engine, RBAC"] --> D2["D2 Onboard data, feeds, content packs, playbooks"]
  D2 --> D3["D3 Parse, model, detect, layouts, dashboards"]
  D3 --> D4["D4 Exceptions, updates, troubleshoot data and components"]
  D4 -. feedback .-> D1
```

## Known documentation caveats (verify in your tenant)

- Datasheet says **incident/alert**; current docs say **case/issue**.
- Current engine pages refer to the "AgentiX server"; older wording says the XSIAM server or tenant.
- Docs disagree internally in a few places (for example, maximum parallel agent upgrades, indicator-rule tie-break, playbook dataset field names). These are flagged where they occur in Domain 4, Domain 3 and Domain 2.
- Supported-OS compatibility tables for agents could not be fetched; those versions are tagged [K] in Domain 1.

The Analyst repository (`Analyst/Domains/`) remains the model for study technique: do the labs, then the Hard questions, then the final review sheet.
