[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Final Review Sheet

Docs snapshot: fetched 2026-12-08. Read this the day before the exam.

## Top 25 facts

1. Issue exclusion hides issues and stops saving them; the agent still prevents. [V]
2. Exclusion backward scan is irreversible; limit 100,000 issues. [V]
3. Issue exception = risk acceptance: approver, 7 days to decide, 10 per day, SLA pause up to 1 year, no delete, no re-enable. [V]
4. Disable Prevention rule: agent 7.9+, AND across target properties, issues still generated (9.4+ switch). [V]
5. Disable Injection and Prevention: one process, max 48 hours. [V]
6. Automation Exclusion Center protects assets from automated remediation; policies fixed, lists editable. [V]
7. Content: auto-update on, staging off, delay up to 30 days, bandwidth 20 to 10,000 Mbps, six-hour random window. [V]
8. Agent auto-upgrade: off by default, delay 7 to 45 days, first week one batch, no mobile, VDI, TS. [V]
9. Manual upgrade: up to 5,000 endpoints per action; Last upgrade status has no Pending value. [V]
10. Docs conflict on the maximum parallel agent upgrades (2000 vs 500). Confirm in tenant. [V]
11. XDR Collector scheduler: Settings > Configurations > XDR Collectors > Configuration; 500 default and max. [V]
12. Broker VM upgrade takes about 5 minutes; images before Feb 22, 2026 need a Debian 13 reinstall. [V]
13. Standalone migration: import configuration, reuse old IP (recommended); old broker shutdown up to 10 minutes. [V]
14. HA migration: one node at a time, certificates, CA, NTP, join cluster, load balancer, shut down old. [V]
15. Applets update independently; clusters use rolling upgrades. [V]
16. Engine upgrade only for Shell installs; others reinstall. [V]
17. Health issue types: Ingestion, Collection, Correlation, Automation; needs Cortex - Analytics. [V]
18. metrics_view fills zeros; metrics_source stores only values above zero; period 5 minutes. [V]
19. Built-in ingestion health (BETA) forms no cases and triggers no playbooks; use a correlation rule. [V]
20. `data_freshness_max_delay` is a bucket ceiling; measure latency with raw datasets and `timestamp_diff`. [V]
21. `parsing_rules_errors`: Compile, Data format, Runtime. Raw dataset `<vendor>_<product>_raw`. [V]
22. Invalid Data Model Rule: auto-disabled, excluded, warning, audit log, auto re-enabled on fix. [V]
23. Operational status: Protected, Partially protected, Unprotected, Local Resource Impact; TSF password via Action Center. [V]
24. Engine: `bad handshake` = NTP; ignore `d2ws`; Docker errors = engine not using Docker. [V]
25. Playbook datasets: `playbook_runs`, `playbook_tasks`, `scripts_and_commands_metrics`; Playground and debug runs excluded; debugger executes real tasks. [V]

## Top 10 traps

1. Using an exclusion to stop a block.
2. Expecting OR logic in Disable Prevention target properties.
3. Re-enabling a disabled issue exception.
4. Treating Outdated as a fault during a rollout delay.
5. Waiting for "Pending" in the upgrade status column.
6. Upgrading a pre-Feb-22-2026 Broker VM in place.
7. Using `metrics_source` to find silence.
8. Quoting `data_freshness_max_delay` as latency.
9. Expecting debug runs in `playbook_runs`.
10. Chasing `d2ws` errors or using trust-any-certificate in production.

## Confused concepts

| A | B |
|---|---|
| Issue exclusion | Issue exception |
| Disable Prevention rule | IOC/BIOC exception |
| Content delay (30 days) | Agent upgrade delay (7 to 45 days) |
| Agent scheduler | Collector scheduler or Broker VM Auto Upgrade |
| Freshness | Latency |
| Compile errors | Data format or Runtime errors |
| Partially protected | Disconnected |
| Broker VM upgrade | Engine upgrade |

## Cram sheet

| Topic | Remember |
|---|---|
| Exceptions | HIDE, SKIP, PAUSE, PROTECT |
| Content | AUTO on, STAGE off, DELAY 30, CAP 20-10k, WINDOW 6h |
| Agent upgrade | OFF, 7-45, week-one batch, 5,000 |
| Collector | six hours, five hundred |
| Broker VM | old image reinstall, applet update, HA one node at a time |
| Ingestion | VIEW fills zeros; group by broker |
| Parsing | C-D-R; raw vs target |
| Agents | Status, Content, Upgrade, Exception, Logs |
| Engines | Service, Log, Docker, Clock |
| Playbooks | RUNS, TASKS, SCRIPTS; never Playground |

Low-confidence items: Cytool commands [K-PDF], agent endpoint inventory XQL [K], playbook field-name prose vs tables, `playbook_status` value casing.

