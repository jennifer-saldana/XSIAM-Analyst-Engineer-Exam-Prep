[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Key Concepts

Docs snapshot: fetched 2026-12-08. Tags: [V] verified, [K] unverified.

## Glossary

| Term | Meaning |
|---|---|
| Issue exclusion | Rule that hides matching issues and stops them being saved; irreversible backward scan option [V] |
| Issue exception | Time-bound, approver-gated risk acceptance; pauses SLA; new issues still created [V] |
| Disable Prevention rule | Agent rule that skips selected prevention modules for matching hash, path, signer, command line [V] |
| Disable Injection and Prevention rule | Max 48 hours bypass for one process [V] |
| Exception profile | Scope target for exception rules (alternative: Global) [V] |
| Support exception rule | JSON-imported compatibility exception from Support [V] |
| Legacy exceptions | Per-profile exceptions, migrated via simulation to the central page [V] |
| Automation Exclusion Center | Policies that stop automated remediation on protected assets [V] |
| XTI exclusion list | Indicators that are not enriched by threat intel sources [V] |
| Content update | Software package delivered to agents (policy, analysis logic, scripts) [V] |
| Staging Content | Early content preview about a week before GA [V] |
| Content Rollout | Immediate or delayed up to 30 days [V] |
| Agent auto-upgrade | Policy-driven agent software upgrade, off by default [V] |
| XDR Collector | Agent-like log collector for Windows and Linux [V] |
| Broker VM | On-premises VM hosting collection applets, caching and proxy [V] |
| Applet | Broker VM function (Syslog, NetFlow, WEC, Local Agent Settings and so on) [V] |
| Engine | Proxy app that runs integrations in restricted networks [V] |
| Health issue | System-generated issue in the Health domain of type Ingestion, Collection, Correlation or Automation [V] |
| metrics_source / metrics_view | Stored 5-minute metrics (only >0) / preset that fills zeros [V] |
| Raw dataset | `<vendor>_<product>_raw`, keeps all raw logs [V] |
| parsing_rules_errors | Dataset holding parsing and XDM errors [V] |
| Data Model Rule | XQL mapping of a dataset to XDM [V] |
| Operational status | Protected, Partially protected, Unprotected, Local Resource Impact [V] |
| TSF | Tech Support File, password protected [V] |
| Cytool | Local CLI on the endpoint [K-PDF] |
| playbook_runs / playbook_tasks / scripts_and_commands_metrics | Automation datasets, exclude Playground and debug [V] |

## Concept relationships

| Concept A | Relationship | Concept B |
|---|---|---|
| Disable Prevention rule | changes agent behaviour, issues still generated | Issue exclusion hides issues, agent still prevents |
| Issue exception | pauses SLA, keeps creating issues | Issue exclusion stops saving issues |
| Content update | independent stream from | Agent software upgrade |
| XDR Collector scheduler | separate from | Agent upgrade scheduler and Broker VM Auto Upgrade |
| metrics_view | fills zeros | metrics_source hides zero periods |
| Raw dataset | holds everything | Target dataset holds parsed data |
| Parsing Rule | feeds | Data Model Rule (XDM) |
| Health issues | do not become cases | Correlation rule issues can drive playbooks |
| Engine | runs integrations for | Playbook tasks |
| Debugger | runs real tasks | Playground, which is not in the datasets |

## Confused pairs

| Pair | Difference |
|---|---|
| Exclusion vs exception (issues) | Exclusion hides; exception pauses SLA with approval [V] |
| Disable Prevention vs Disable Injection and Prevention | Modules for many items vs one process, max 48 hours [V] |
| IOC/BIOC exception vs Disable Prevention | Stops rules triggering vs stops prevention module action [V] |
| Content update vs agent upgrade | Content: delay up to 30 days; agent: delay 7 to 45 days [V] |
| Content Status Outdated vs Failed upgrade | Outdated can be by design; Failed is an action result [V-A5, V] |
| Broker VM upgrade vs applet update vs migration | Version, per-applet, image replacement [V] |
| Broker VM vs Engine upgrade | Different pages; engine upgrade for shell installs only [V] |
| Freshness vs latency | End-to-end bucketed vs exact per event [V] |
| Compile vs Data format vs Runtime | Rule invalid / wrong data type / failure applying [V] |
| d1ws vs d2ws | d1ws is the tenant link; ignore d2ws errors for connectivity [V] |
| Partially protected vs Disconnected | Module state vs communication state [V, V-A5] |
| incident/alert vs case/issue | Older vs current wording |
