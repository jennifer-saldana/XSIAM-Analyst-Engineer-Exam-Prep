[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Cheat-Sheet (one table per objective)

Docs snapshot: fetched 2026-12-08. Tags: [V] verified in a fetched page, [V-A5] from Analyst Domain 5, [K] unverified, [K-PDF] from the supplied CyTool PDF.

## 4.1 Exceptions and exclusions

| Need | Use | Path | Key facts |
|---|---|---|---|
| Hide recurring benign issues | **Issue exclusion** | Settings > Exception Configuration > Issue Exclusions | Not saved or shown; agent still prevents; max 100,000 issues; backward scan irreversible; case becomes Resolved - False Positive [V] |
| Accept risk, pause SLA | **Issue exception** | Issue Exception & Exclusion page / Except Issue | Approver first (Server Settings > Exception Management); 7 days to decide; 10 per day; SLA pause up to 1 year; no delete, no re-enable [V] |
| Stop a module blocking a trusted item | **Disable Prevention rule** | Settings > Exception Configuration > Disable Prevention Rules | Agent 7.9+; hash, path, command line, signer, thumbprint combine with AND; issues still generated (9.4+ switch) [V] |
| Short bypass of one process | **Disable Injection and Prevention** | same area | Process name and path; max 48 hours [V] |
| IOC/BIOC false positive | **IOC/BIOC exception** | Settings > Exceptions Configuration > IOC/BIOC Suppression Rules | One attribute per exception [V] |
| Compatibility fix from Support | **Support exception rule** | Exception Configuration | JSON import [V] |
| Old per-profile exceptions | **Legacy exceptions** | Legacy Exceptions > Start Simulation > Activate | Migration to the central page [V] |
| Stop playbook remediation on VIPs | **Automation Exclusion Center** | Settings > Configurations > Automation | Policies fixed; edit lists; override via `override-policy`; default admin only [V] |
| Skip indicator enrichment | **XTI exclusion list** | Settings > Configurations > Threat Intelligence > Exclusion List | Types: Domain, File SHA-256, IP, URL [V] |

Rule: narrowest mechanism that works. Memory: **HIDE** (exclusion), **SKIP** (disable prevention), **PAUSE** (exception), **PROTECT** (automation exclusion).

## 4.2 Software component updates

| Component | Default | Key limits | Path |
|---|---|---|---|
| Agent content | Auto-update on; staging off | Delay up to 30 days; bandwidth 20 to 10,000 Mbps; 6-hour random window | Agent Settings profile > Content Configuration; Agent Configurations > Content Management [V] |
| Agent software | Auto-upgrade **off** | Delay 7 to 45 days; first week one batch; 5,000 per manual action; not for mobile, VDI, TS; cap 2000 vs 500 (docs conflict) | All Endpoints > Endpoint Control > Upgrade Agent Version; Agent Settings > Agent Upgrade [V] |
| Agent upgrade status | | In Progress, Completed Successfully, Failed, No Upgrade | All Endpoints columns [V] |
| XDR Collector | 6-hour window | Scheduler: parallel 500 default and max, days, time | Settings > Configurations > XDR Collectors > Configuration [V] |
| Broker VM | Auto Upgrade on | ~5 min upgrade; applets update independently (cluster = rolling); images before Feb 22, 2026 need Debian 13 reinstall | Settings > Configurations > Data Broker > Broker VMs [V] |
| Engine | Manual | Shell installs only via Upgrade Engine; `upgrade.conf` variables | Data Broker > Engines [V] |
| Marketplace pack | Check every 2 hours | Update, Revert (downgrade) | Marketplace > Installed Content Packs [V] |

Memory: **"AUTO on, STAGE off, DELAY 30, CAP 20-10k, WINDOW 6h"** (content); **"Upgrade is OFF, delay 7-45"** (agent).

## 4.3 Data management troubleshooting

| Layer | Evidence | Key facts |
|---|---|---|
| Health | Settings > Health Issues; `alerts` where `alert_domain = "DOMAIN_HEALTH"` | Types: Ingestion, Collection, Correlation, Automation; needs Cortex - Analytics [V] |
| Ingestion metrics | `metrics_view` (fills zeros) vs `metrics_source` (>0 only) | 5-minute periods; BETA monitoring has no case or playbook trigger [V] |
| Freshness vs latency | raw dataset + `timestamp_diff(_insert_time, _time, ...)` | `data_freshness_max_delay` is a bucket ceiling [V] |
| Collector connectivity | `collection_auditing`; Apps colours | green, orange, red [V] |
| Parsing | `parsing_rules_errors` | Compile, Data format, Runtime; raw dataset `<vendor>_<product>_raw` [V] |
| Normalization | Data Model Rules; same errors dataset | Invalid rule auto-disabled, excluded, re-enabled after fix; on-read vs accelerated [V] |

Memory: **"VIEW fills the zeros, SOURCE hides them"**; **"C-D-R"**.

## 4.4 Component troubleshooting

| Area | First checks | Key facts |
|---|---|---|
| Agents | Endpoint status > operational status > content > upgrade > exception > logs | Protected / Partially protected / Unprotected / Local Resource Impact [V]; TSF password via Action Center [V]; Clear Agent Database debug mode 7.9+ [V]; Cytool [K-PDF] |
| Integrations | Test > settings > Run Test & Download Debug Log | 401 credentials; Troubleshooting Instances dashboard [V] |
| Engines | `systemctl status d1`, `d1.log` | bad handshake = NTP; ignore d2ws; Docker errors = engine not using Docker [V] |
| Playbooks | `playbook_runs` > `playbook_tasks` > `scripts_and_commands_metrics` | Playground and debug runs excluded; On Error: Stop / Continue / Continue on error path(s); AI prompt timeout default 10 s [V] |

## Numbers to memorise

| Number | Meaning |
|---|---|
| 48 h | Max Disable Injection and Prevention rule |
| 7 days | Approver window for issue exceptions |
| 10 per day | Issue exceptions |
| 100,000 | Issues per exclusion or exception filter |
| 1 year | Max SLA pause |
| 7.9 / 9.4 | Agent versions for exception rules / issue switch |
| 30 days | Max content delay; Connection Lost default |
| 7 to 45 days | Agent upgrade delay |
| 20 to 10,000 Mbps | Content bandwidth control |
| 5,000 | Endpoints per manual upgrade action |
| 500 | XDR Collector parallel upgrades |
| 6 hours | Random download window (content and collector) |
| 5 min | Broker VM upgrade; also metrics aggregation period |
| Feb 22, 2026 | Broker VM image cutoff (Debian 13) |
| 10 s | AI prompt task default timeout |
| 365 days | Audit log retention for Data Model Rule and dataset activity |
| 180 days | Agent Deletion default |

See [Final_Review_Sheet.md](Final_Review_Sheet.md) for traps.
