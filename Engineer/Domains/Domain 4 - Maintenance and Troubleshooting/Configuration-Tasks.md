[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Configuration Tasks

Docs snapshot: fetched 2026-12-08. Each task lists prerequisites, steps, verification and rollback. UI names can differ slightly between releases. Placeholders: `<TENANT_FQDN>`, `<BROKER_DEVICE_ID>`, `<API_KEY>`. Keep TLS verification on.

## 4.1 Exceptions and exclusions

### CT-1 Create a narrow Disable Prevention rule [V]
- **Prerequisites:** agent 7.9+ (9.4+ for the issue switch); permission to edit Exception Configuration; exception profile created for the target group.
- **Steps:** Settings > Exception Configuration > Disable Prevention Rules > + Add Rule > name, description > platform > target properties (SHA256, Files/Folders, Command Line, Signer Name, Certificate Thumbprint; several = AND) > modules > scope (Global or Exception Profiles) > issue/pop-up options > risk acknowledgement > Create.
- **Verify:** endpoint picks up policy at next heartbeat; the item runs; the issue is still generated when the switch is on; Management Audit Logs entry exists.
- **Rollback:** disable or delete the rule; remove the endpoint from the exception profile.

### CT-2 Create a Disable Injection and Prevention rule [V]
- **Prerequisites:** agent 7.9+.
- **Steps:** Exception Configuration > Disable Injection and Prevention > + Add Injection Rule > name > platform > Process Name and Path > time limit (max 48 hours) > scope > enable > confirm.
- **Verify:** process runs; the rule expires at the limit.
- **Rollback:** disable the rule early.

### CT-3 Issue exclusion and issue exception [V]
- **Exclusion prerequisites:** View/Edit on Issue Exclusions. **Steps:** Settings > Exception Configuration > Issue Exclusions > + Add an Issue Exclusion Rule (or Create Exclusion from a case) > name, reason > filters > review matches > optional backward scan > Create. Limit 100,000 issues.
- **Exception prerequisites:** approver added at Settings > Configurations > Server Settings > Exception Management (name and email). **Steps:** Issues > right-click > Manage Issue > Except Issue (or Issue Exception & Exclusion > + Add Exception) > rule name, approver, End Date, justification, reason category > create. Status Pending Decision; 7 days; 10 per day.
- **Verify:** exclusion match count; exception status Approved and Excepted = YES in the Issues table.
- **Rollback:** exclusion: disable or delete the rule, but backward-scan exclusions are **irreversible**. Exception: disable (a disabled rule cannot be re-enabled and rules cannot be deleted); create a new rule if needed.

### CT-4 Automation Exclusion Center, XTI exclusion, IOC/BIOC exception, legacy migration [V]
- **Automation Exclusion Center:** Settings > Configurations > Automation > Automation Exclusion Center > right-click policy > Edit > enable, allow overrides (optional), select lists and asset groups > Save. Verify in a playbook task Policy tab. Rollback: disable policy or remove list items.
- **XTI exclusion:** Settings > Configurations > Threat Intelligence > Exclusion List > New excluded indicator > value (optional regex or CIDR), reason, indicator types > Exclude it.
- **IOC/BIOC exception:** Settings > Exceptions Configuration > IOC/BIOC Suppression Rules > + New Exception > one attribute > scope IOC, BIOC or both > Save.
- **Legacy migration:** Exception Configuration > Legacy Exceptions > Start Simulation > review > Activate or Cancel. Rollback: Cancel before activating.

## 4.2 Component updates

### CT-5 Content update controls [V]
- **Prerequisites:** profiles for control, pilot and production groups.
- **Steps:** Inventory > Endpoints > Policy Management > Profiles > Agent Settings > Content Configuration: Content Auto-Update, Staging Content, Content Rollout (Immediate or Delayed up to 30 days). Global: Settings > Configurations > General > Agent Configurations > Content Management: minor content updates, bandwidth management (20 to 10,000 Mbps).
- **Marketplace pack update:** Settings > Configurations > Marketplace > Installed Content Packs > Update available > Version History > Update > Install > Refresh content.
- **Verify:** Content Status of sample endpoints after the delay; `cytool checkin` on a sample (Cytool: [K-PDF]).
- **Rollback:** restore previous rollout values; pack: Version History > Revert to this version.

### CT-6 Agent upgrade (manual and automatic) [V]
- **Prerequisites:** installation package per OS version; macOS system extensions approved.
- **Manual:** All Endpoints > select > right-click > Endpoint Control > Upgrade Agent Version > package per platform > Upgrade (max 5,000). Track in Action Center; cancel only while Pending.
- **Automatic:** Agent Settings profile > Agent Upgrade: enable, scope, rollout Delayed 7 to 45 days, schedule. Global parallel upgrades in Agent Configurations (docs conflict: 2000 vs 500).
- **Verify:** Last upgrade status columns; version column.
- **Rollback:** push the previous package to affected endpoints; disable auto-upgrade.

### CT-7 XDR Collector upgrade scheduler [V]
- **Steps:** Settings > Configurations > XDR Collectors > Configuration > Amount of Parallel Upgrades (default and max 500), Days in Week, Schedule (Any time or Specific time) > Save.
- **Verify:** after the window, X1 in [XQL-Examples.md](XQL-Examples.md) shows no zero-event collectors.
- **Rollback:** restore the previous schedule values.

### CT-8 Upgrade the Broker VM and update applets [V]
- **Steps:** Settings > Configurations > Data Broker > Broker VMs > right-click > Upgrade Broker version (about 5 minutes); Configure > Auto Upgrade days and time. Applets: click applet in Apps column > Update.
- **Verify:** Version green; Apps green; Management Audit Logs entry; Notification Center for reboot.
- **Rollback:** not documented in the pages fetched. Plan a maintenance window and keep configuration exports [K].

### CT-9 Migrate to the Debian 13 image [V]
- **Standalone:** install new broker from the new image (do not snapshot or clone after first boot) > Import Broker VM configuration > shut down old broker (up to 10 minutes) > reuse old IP (recommended) or repoint devices and DNS.
- **HA node:** new broker with SSL server certificates, trusted CA, NTP > add to cluster > update load balancer > shut down old node. One node at a time.
- **Verify:** applets green; `metrics_view` events per `_broker_device_id` recover.
- **Rollback:** keep the old broker powered off but intact until the new one is proven.
- **Engine upgrade:** Data Broker > Engines > select connected shell-installed engine > Upgrade Engine; non-shell: remove and reinstall [V].

## 4.3 Data management troubleshooting

### CT-10 Ingestion monitoring [V]
- **Prerequisites:** Cortex - Analytics enabled.
- **Steps:** Settings > Health Issues (filter Type); right-click > Investigate in XQL query; Pivot to views > View collector details; correlation rule on `metrics_view` for silent sources (hourly, 1 hour, Issue Domain Health, Type Ingestion).
- **Verify:** test with a stopped lab sender.
- **Rollback:** disable the correlation rule.

### CT-11 Data Model Rule error fix [V]
- **Prerequisites:** View/Edit on Data Management.
- **Steps:** Settings > Configurations > Data Management > Data Model Rules > open rule > read error > fix > save; confirm Enabled in Management Audit Logs.
- **Rollback:** previous rule text (keep a copy before editing).

### CT-12 Parsing error fix [V]
- **Steps:** XQL `dataset = parsing_rules_errors` > read ERROR_CATEGORY, RAW_LOG, XQL_TEXT > Settings > Configurations > Data Management > Parsing Rules > fix and test on real logs > save.
- **Verify:** no new errors; target dataset volume recovers.
- **Rollback:** previous rule version.

## 4.4 Component troubleshooting

### CT-13 Agent diagnostics [V]
- **Steps:** All Endpoints status columns > Retrieve Support File (endpoint page or Action Center) > Action Center > All Actions > Support File Retrieval > Retrieve Support File Password > extract. Restart Agent (hidden, Alt+right-click). Clear Agent Database (7.9+, debug mode).
- **Temporary disable order:** Disable Injection and Prevention (one process, max 48 h) > Disable Prevention rule > profile module to Report for a small group > local Cytool [K-PDF].
- **Rollback:** re-enable promptly; changes are audited.

### CT-14 Integration and engine checks [V]
- **Steps:** Data Sources & Integrations > Test > Run Test & Download Debug Log > Troubleshooting Instances dashboard. Engine: Data Broker > Engines status; `systemctl status d1`; `/var/log/demisto/d1.log`.
- **Rollback:** restore previous instance settings; keep a copy of `d1.conf`.

### CT-15 Playbook diagnostics [V]
- **Steps:** XQL on `playbook_runs`, `playbook_tasks`, `scripts_and_commands_metrics`; debugger with mock issue; task On Error tab (retries, interval, Stop, Continue, Continue on error path(s)).
- **Rollback:** restore the previous playbook version.
