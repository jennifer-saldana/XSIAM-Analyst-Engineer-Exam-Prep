[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Final Review Sheet - Domain 2: Integration and Automation (30%)

**Docs snapshot: fetched 2026-12-08.** Facts are [V] unless marked [K].

## Top 25 facts

1. Ingestion methods: Connectors, standard collectors, Broker VM applets, XDR Collectors, CSP onboarding, HTTP, Marketplace packs, Palo Alto integrations. [V]
2. Tenants onboarded after July 26, 2026 are connector-first; partner and community packs stay standalone. [V]
3. Syslog Collector: 90,000 lps, 100 ports, default 514/UDP, port/protocol immutable. [V]
4. UDP syslog is limited to 4 KB; TCP newline framing to 64 KB (dropped, connection closes); use octet framing above that. [V]
5. Syslog received greater than sent suggests a connectivity problem. [V]
6. WEC needs Broker VM 8.0+, DNS FQDN, mutual TLS; certificate expiry notices start 30 days before. [V]
7. NetFlow: v5, v9, IPFIX; UDP 2055; first rule match wins; no "Any" rule discards unmatched exporters. [V]
8. XDR Collector: installer, group, policy (first match wins), profile (Filebeat, Winlogbeat); no gzip; events under 5 MB. [V]
9. HTTP collector: POST `/logs/v1/event` on the `api-` host, token header, 80,000 events/s, 10 MiB body; 401/404/413/500/429. [V]
10. CSP scope cannot be expanded after deployment; pending instances expire after 30 days; Connected is not discovery complete. [V]
11. NGFW direct integration verification: Last communication and `panw_ngfw_system_raw` by `log_source_id`; syslog CEF is the region/bandwidth fallback. [V]
12. Cloud Identity Engine: same region, `pan_dss_raw`, required for Identity Analytics. [V]
13. Ingestion health: `metrics_view` (5-minute), `collection_auditing`; BETA; issues are not dispatched into cases so cannot trigger playbooks. [V]
14. Broker VM images before 2026-02-22 must be reinstalled with Debian 13+ before upgrade. [V]
15. Instance: Run mode Always (default) or On Demand; fetch interval default 1 min; reset last run before re-enabling. [V]
16. Splunk external app needs Cortex Gateway egress (FQDN only) first; Slack installs only via the Cortex link. [V]
17. Feed settings: reliability, verdict, expiration method; highest reliability determines expiry; never enable "Trust any certificate". [V]
18. Feed-delta job does not run on the initial fetch; playbooks run by jobs must end with `closeInvestigation`. [V]
19. Engines initiate TCP 443; DEB/RPM need manual Docker/Podman; `python.engine.docker` true; LB groups and long-running integrations do not mix. [V]
20. Marketplace: one pack at a time, Refresh content; revert deletes items absent from the target; delete cannot be restored. [V]
21. Four support types: XSIAM, Partner, Developer, Community. [V]
22. Dev tenant = push (one per cluster), others pull; dashboards, lists, parsing, data model, correlation rules not pushed. [V]
23. Automation rules: issue created, first match, initial ingestion only, priority Critical/High/Medium(default)/Low; jobs and manual runs bypass the queue. [V]
24. Task design: Standard, Conditional, Data collection, Ask, Header, Sub-playbook, AI Prompt; error handling Stop/Continue/Continue on error path with retries. [V]
25. Debugger: tasks execute for real; breakpoints not on manual tasks; overrides input plain text; datasets exclude debug and Playground runs; `duration` includes waits. [V]

## Top 10 traps

1. UDP or newline TCP for large syslog messages.
2. Expecting to edit syslog port/protocol or expand CSP scope later.
3. Assuming Connected equals discovery done.
4. Re-enabling an instance without resetting last run.
5. Splunk Verify failing and blaming credentials (egress missing).
6. Expecting a feed-delta job on first fetch or forgetting `closeInvestigation`.
7. Using "Trust any certificate (not secure)" in production.
8. Using revert or delete as backup; assuming push/pull moves dashboards and correlation rules.
9. Expecting multiple automation rules or later updates to fire.
10. Treating debugger as a simulator, or confusing `duration` with `net_duration`.

## Confused concepts

| Pair | Remember |
|---|---|
| Connector vs standalone integration | Connector-first for new tenants; partner/community remain standalone |
| Broker VM Syslog vs XDR Collector | Central listener vs shipper on the machine |
| WEC vs Winlogbeat | WEF subscriptions on Broker VM vs per-host shipper via XDR Collector |
| NGFW direct vs Syslog CEF | Cloud logging path vs local Broker path for region/bandwidth |
| Health issue vs case issue | Health issues do not create cases or trigger playbooks |
| Detach vs duplicate vs delete | Detach no updates; duplicate custom copy; delete removes everything |
| Push vs pull tenant | Dev with Marketplace vs prod receiving content |
| Quick Action vs playbook | One preset command vs multi-step workflow |
| Ask vs Data collection | One question vs many |
| Quiet Mode vs debug | Storage reduction vs interactive testing |
| `playbook_runs` vs `playbook_tasks` | Run-level vs task-level; scripts_and_commands_metrics for commands |

## Cram sheet

- **4-64-90**: UDP 4 KB, newline TCP 64 KB, 90K lps.
- **C-B-X-H-P**: Connectors, Broker VM, XDR Collectors, HTTP, PAN integrations.
- **Verify chain**: status -> dataset rows -> freshness -> zero-event rule -> `collection_auditing`.
- **Integration chain**: Test -> debug log -> credentials -> engine -> fetch interval/last run -> correlation rule.
- **Marketplace**: Install one, Refresh, Update, Revert deletes, Delete is final; dev pushes, prod pulls.
- **P-B-C-T**: Plan, Build, Customize, Test.
- **S-C-P** error handling: Stop, Continue, error Path.
- **B-O-S** debugger: Breakpoint, Override, Skip.
- **R-T-S** datasets: playbook_Runs, playbook_Tasks, Scripts_and_commands_metrics.
- Never: disable TLS verification, bind to all interfaces, paste secrets.

## Last-day checklist

- [ ] Re-read [Cheat-Sheet](Cheat-Sheet.md) and [Exam-Tips](Exam-Tips.md)
- [ ] Redo missed [Hard](Questions/Hard-Questions.md) questions
- [ ] Flashcards: all cards once ([Flashcards](Flashcards.md))
- [ ] Verify [K] items you were unsure about in a tenant

Related: [Key-Concepts](Key-Concepts.md) | [Knowledge-Check](Knowledge-Check.md)
