[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Exam Tips

Docs snapshot: fetched 2026-12-08.

## Keyword heuristics

| Phrase in the question | Likely answer |
|---|---|
| "hide", "stop showing", "recurring false positive issue" | Issue exclusion |
| "accept the risk", "approver", "pause SLA" | Issue exception |
| "stop blocking a trusted app, keep issues" | Disable Prevention rule |
| "temporary, one process, troubleshooting" | Disable Injection and Prevention (max 48 h) |
| "do not remediate the CEO or domain controller" | Automation Exclusion Center |
| "not enriched by intel" | XTI exclusion list |
| "no logs for one hour", "alert and automate" | Correlation rule on `metrics_view` |
| "which dataset shows parsing errors" | `parsing_rules_errors` |
| "silent source, zero rows" | `metrics_view`, not `metrics_source` |
| "exact delay" | raw dataset with `timestamp_diff` |
| "old Broker VM image, Ubuntu 20.04" | Reinstall on Debian 13 and migrate |
| "HA cluster replacement" | One node at a time, load balancer |
| "agent not fully protected" | Operational status reason |
| "debug runs not in dataset" | Playground and debug excluded |

## Elimination tactics

1. Remove options that act on the wrong layer (for example an agent setting for a Broker VM problem).
2. Remove the broadest option when the question says narrowest, least privilege or BEST.
3. Remove options that "disable" or "turn off" protection when an exception rule would do.
4. For numbers, match the unit and the component (7 to 45 days = agent upgrade delay; 30 days = content delay).
5. When two answers seem right, prefer the one that preserves visibility (issues still generated).

## Traps per objective

| Objective | Trap |
|---|---|
| 4.1 | Using exclusion to stop blocking; expecting OR logic in target properties; re-enabling a disabled issue exception |
| 4.2 | Confusing the schedulers (agent, collector, Broker VM); expecting Pending in Last upgrade status; trying to upgrade VDI; in-place upgrade of an old Broker VM image; remembering one parallel-upgrade cap when docs conflict |
| 4.3 | `metrics_source` for silence; `data_freshness_max_delay` as delay; expecting health issues to run playbooks; searching the target dataset for parse errors |
| 4.4 | Diagnosing policy before connectivity; chasing `d2ws`; assuming debug runs are logged; Continue on error everywhere |

## Time management

- Easy items: under 45 seconds. Medium: about 90 seconds. Hard multi-step items: up to 3 minutes; identify the layer first.
- Flag and skip questions where two numbers conflict; return after the others.

## Mnemonics

- **HIDE, SKIP, PAUSE, PROTECT** for exception mechanisms.
- **AUTO on, STAGE off, DELAY 30, CAP 20-10k, WINDOW 6h** for content.
- **Upgrade is OFF, delay 7-45, one batch in week one** for agents.
- **C-D-R** for parsing errors.
- **VIEW fills the zeros** for metrics.
- **Service, Log, Docker, Clock** for engines.
- **RUNS, TASKS, SCRIPTS** for playbook datasets.

## Source confidence reminder

Cytool details are from a study sheet, not a docs page. The agent upgrade parallel cap differs between two docs pages. Treat both as lower confidence.
