[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Troubleshooting Workflows

Docs snapshot: fetched 2026-12-08. Format: Symptom, Causes, Checks, Fix, Prevention. Tags: [V] verified, [K] unverified, [K-PDF] CyTool PDF.

## Decision tree

```mermaid
flowchart TD
    S[Symptom] --> Q1{Data missing or late?}
    Q1 -- yes --> Q2{Raw dataset has the logs?}
    Q2 -- no --> Q3{Many sources or one?}
    Q3 -- many --> BV[Check Broker VM, applets, collection_auditing, metrics_view by broker]
    Q3 -- one --> SRC[Check sender, port, collector config, health issue]
    Q2 -- yes --> PR[Check parsing_rules_errors then Data Model Rules]
    Q1 -- no --> Q4{Endpoint problem?}
    Q4 -- yes --> AG[Status, operational status, content, upgrade, exception, logs]
    Q4 -- no --> Q5{Automation or integration?}
    Q5 -- yes --> PB[playbook_runs, playbook_tasks, instance Test, engine logs]
    Q5 -- no --> EX[Check exceptions and exclusions: is something hiding or skipping it?]
```

---

## T1 Exception has no effect or hides the wrong thing
- **Symptom:** a Disable Prevention rule does not stop the block, or analysts no longer see issues.
- **Causes:** agent below 7.9 (9.4 for issue switch); wrong platform; scope not matching the endpoint exception profile; module not selected; AND logic with too many properties; an issue exclusion used instead of a prevention exception; exclusion with backward scan hid history [V].
- **Checks:** rule properties and scope; endpoint policy applied after heartbeat; Management Audit Logs; exclusion match counts.
- **Fix:** correct the rule (narrow properties, right module); use the right mechanism (exclusion = hide, Disable Prevention = skip, exception = SLA pause).
- **Prevention:** description with ticket, review expiry, dual approval for global exceptions [V].

## T2 Endpoints show Outdated content
- **Symptom:** many endpoints Outdated.
- **Causes:** Content Rollout delay; bandwidth cap reached; Content Auto-Update off; endpoints offline; staging misunderstood [V, V-A5].
- **Checks:** profile settings; global bandwidth cap (20 to 10,000 Mbps); wait for six-hour window; `cytool checkin` on a sample [K-PDF].
- **Fix:** adjust delay or cap; re-enable auto-update.
- **Prevention:** phased plan with control group.

## T3 Agent upgrade fails or never starts
- **Symptom:** Last upgrade status stays In Progress or shows Failed.
- **Causes:** endpoint offline (action runs at next heartbeat); auto-upgrade off or in delay/schedule window; first-week single batch; VDI/TS/mobile unsupported; macOS system extensions not approved; bandwidth; disk space [V].
- **Checks:** Last upgrade failure reason; Action Center status; operational status.
- **Fix:** resolve cause; push known-good package; reinstall golden image for VDI.
- **Prevention:** pilot ring, maintenance schedule.

## T4 Collectors silent after upgrade
- **Symptom:** `total_event_count_sum = 0` for several XDR Collectors after a window.
- **Causes:** mass parallel upgrade at default 500; collector did not restart; profile mismatch [V partly, K for specific cause].
- **Checks:** XDR Collectors administration status; Collection health issues; X1 and X4 in [XQL-Examples.md](XQL-Examples.md); parsing_rules_errors.
- **Fix:** restore collectors; set scheduler days, time window and lower parallel count.
- **Prevention:** scheduler restricted to maintenance windows [V].

## T5 Broker VM upgrade or migration problems
- **Symptom:** no upgrade option; sources silent after replacement.
- **Causes:** image older than Feb 22, 2026; snapshot after first boot; old IP not reused or DNS not changed; HA node missing certificates, CA or NTP; load balancer still on old node [V].
- **Checks:** Brokers table version and Apps colours; Notification Center; `collection_auditing`.
- **Fix:** migrate (see CT-9); one node at a time; update load balancer.
- **Prevention:** maintenance window; keep the old broker until validated.

## T6 Source stopped or many sources stopped
- **Symptom:** missing logs.
- **Causes:** sender or port change; collector error; one Broker VM applet red; certificate rotation; quota [V].
- **Checks:** Health issue; X1 and X3; Apps colours; `collection_auditing`.
- **Fix:** repair the failing layer; for many sources fix the shared broker first.
- **Prevention:** correlation rule on `metrics_view` per critical source; built-in monitoring is BETA and does not trigger playbooks [V].

## T7 Logs are late
- **Symptom:** events appear hours late.
- **Causes:** clock drift, buffering, network; upstream or collector issue if many devices [V].
- **Checks:** X5 to X7; `_collection_timestamp` split (not for XDR Collector) [V].
- **Fix:** NTP and buffering on the sender; collector fix.
- **Prevention:** never quote `data_freshness_max_delay` as latency.

## T8 XDM fields are empty
- **Symptom:** `datamodel` queries miss a dataset or show warnings.
- **Causes:** invalid Data Model Rule auto-disabled; pack update changed default rule [V].
- **Checks:** editor error icon; Notification Center; `parsing_rules_errors` Compile; Management Audit Logs.
- **Fix:** correct the rule; it re-enables automatically.
- **Prevention:** forward audit logs; test on samples.

## T9 Event volume drops after a format change
- **Symptom:** target dataset volume falls, raw is unchanged.
- **Causes:** Data format errors; no-match strategy dropping; regex no longer matching; applet format warning [V].
- **Checks:** X9 to X11; applet message (CEF, LEEF, RAW).
- **Fix:** align sender, applet and parser; test on real logs.
- **Prevention:** change control with the log-source owner.

## T10 Agent disconnected or partially protected
- **Symptom:** Disconnected, Connection Lost or Partially protected.
- **Causes:** offline, proxy or firewall block, agent services stopped; module not running; kernel module not loaded [V, V-A5].
- **Checks:** endpoint status; operational status reason; `cytool connectivity_test`, `cytool last_checkin` [K-PDF]; TSF.
- **Fix:** per reason; narrowest temporary exception, re-enable promptly.
- **Prevention:** allow required PANW URLs; supported kernels.

## T11 Integration instance fails
- **Symptom:** Test fails, 401 or 429, no data.
- **Causes:** credentials; rate limits; connectivity; instance on wrong engine [V].
- **Checks:** Test; Run Test & Download Debug Log; Troubleshooting Instances dashboard; `collection_auditing`.
- **Fix:** rotate secret; move instance to an engine for rate limits.
- **Prevention:** monitor Collection health issues.

## T12 Engine disconnected
- **Symptom:** Engines page shows disconnected.
- **Causes:** d1 service down; wrong server address; clock skew; port 443 bind permission; Docker problems [V].
- **Checks:** `systemctl status d1`; `d1.log`; ignore `d2ws`; `no such host`; `bad handshake`; `docker.sock` permission.
- **Fix:** NTP; correct `EngineURLs`/`SERVER_URLS`; docker group; `python.engine.docker`.
- **Prevention:** NTP, engine upgrades with major versions.

## T13 Playbook run fails or is slow
- **Symptom:** failed status, retries, 504 DEADLINE_EXCEEDED.
- **Causes:** instance 401; script error; task timeout; Automation Exclusion Center skip [V].
- **Checks:** X13 to X18; debugger; task On Error tab; Policy tab.
- **Fix:** repair instance; raise timeout only where justified; add error path.
- **Prevention:** error paths, Troubleshooting Playbooks dashboard.
