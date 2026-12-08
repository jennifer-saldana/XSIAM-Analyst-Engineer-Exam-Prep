[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Study Guide, Part 3: Troubleshooting (4.3 and 4.4)

Docs snapshot: fetched 2026-12-08. Tags: [V] verified in a fetched page, [V-A5] verified in the Analyst Domain 5 write-up, [K] unverified, [K-PDF] from the supplied CyTool PDF only. Previous: [Study-Guide-Part-2.md](Study-Guide-Part-2.md).

## Troubleshooting method (applies to all of 4.3 and 4.4)

1. **Locate the layer:** source or agent > collector (Broker VM applet, XDR Collector, integration) > ingestion > parsing > normalization (XDM) > detection/automation.
2. **Start with system telemetry**, not guesses: Health Issues, `collection_auditing`, `metrics_view`, `parsing_rules_errors`, `correlations_auditing`, `playbook_runs`/`playbook_tasks` [V].
3. **Change one thing at a time** and verify with the same query.

| Layer | Primary evidence | Dataset / page |
|---|---|---|
| Collector connectivity | Status change audit | `collection_auditing` [V] |
| Ingestion volume | 5-minute metrics | `metrics_source` / `metrics_view` [V] |
| Parsing | Errors with raw log | `parsing_rules_errors` [V] |
| XDM mapping | Compile errors, disabled rules | `parsing_rules_errors`, Notification Center, Management Audit Logs [V] |
| Correlation | Execution audit | `correlations_auditing` [V] |
| Health summary | Health issues | Settings > Health Issues; `dataset = alerts | filter alert_domain = "DOMAIN_HEALTH"` [V] |
| Playbooks | Run and task records | `playbook_runs`, `playbook_tasks`, `scripts_and_commands_metrics` [V] |

---

## 4.3.1 Data ingestion

### What it is
Finding and fixing interruptions, drops or delays in log flow from sources (firewalls, syslog, cloud, API, XDR Collector, Broker VM) into datasets.

### Why it matters
Detections and investigations only see ingested data. Silent sources are the most expensive failure because nothing alerts unless monitoring exists.

### When it is used
A Health Issue of type Ingestion or Collection, a missing-data complaint, license quota questions, or after any broker/collector change.

### Where it is configured (UI path)
| Task | Path |
|---|---|
| Health issues | Settings > **Health Issues**, or Cases & Issues > Issues > **Health Domain** table view [V] |
| Prerequisite | Enable **Cortex - Analytics** (Configurations > Cortex - Analytics) so ingestion monitoring can create health issues [V] |
| Collector status | Settings > Data Sources & Integrations (Instances Status column; hover error icon) [V] |
| Broker VM applet status | Settings > Configurations > Data Broker > Broker VMs, **Apps** column [V] |
| Ingestion dashboard | Dashboards & Reports > Dashboard > **Data Ingestion** (system dashboard) [V] |
| Datasets | Settings > Configurations > Data Management > Dataset Management [V] |

### How it interacts with other components
- **Health issue types:** Ingestion (interruption or deviation from baseline), Collection (connectivity errors of collectors/integrations), Correlation (rule finished with error), Automation (misconfiguration thresholds, aggregated daily) [V]. Health issues belong to the **Health domain** (`Issue Domain = Health`) and are deduplicated [V]. Page shows issues triggered after **July 2024**; older ones under **Legacy Health Issues** [V].
- **Built-in ingestion monitoring is BETA** [V]: it does **not distinguish lag from data loss**; auto-generated health issues are **not dispatched, so not grouped into cases**; because playbooks need a case context, they **cannot trigger playbooks automatically**. To automate, create a **correlation rule** on `metrics_view` [V].
- Data Ingestion dashboard excludes **Cortex XDR agent data** (an agent-only tenant shows Ingestion Rate 0, not a failure); data before **July 2023** is not shown but is queryable from `metrics_center` [V]. Non-billable: Enhanced Application Logs and Cortex Audit logs [V].

### Procedure (key settings)

**Metrics** [V]: calculated in **5-minute** periods in `metrics_source`; only values **> 0** stored. The preset `metrics_view` **fills in zero entries at runtime** and freezes `last_seen` when a source stops. **Use `metrics_view` to detect silence.**

| Field | Meaning |
|---|---|
| `total_size_bytes`, `total_size_rate` | Bytes and bytes/s in the period |
| `total_event_count`, `total_event_rate` | Logs and logs/s |
| `data_freshness_max_delay` | Bucket ceiling (0, 30, 60, 300, 3600, 86400, 604800 s); **not an exact delay** |
| `data_freshness_median`, `data_freshness_ninetieth_percentile` | Estimated p50/p90 delay in seconds |
| `last_seen` | Last real log time |
| `_vendor`, `_product`, `_device_id`, `_log_type`, `_collector_type/name/id/ip`, `_reporting_device_*`, `_final_reporting_device_*`, `_broker_device_*` | Source attributes |

**Freshness vs latency** [V]: freshness = `_insert_time - _time` end to end, including device clock drift, buffering, network and upstream services. It is **not** Cortex-only processing latency. To measure latency, query the **raw dataset** with `timestamp_diff(_insert_time, _time, "SECOND")`; one or few devices late = customer-side (clock, buffering, network), many devices at once = shared upstream or collector. `_collection_timestamp` splits before/after-collector delay but is populated only for supported collection mechanisms (**not XDR Collector**).

**Investigate an ingestion health issue** [V]:
1. Settings > Health Issues; filter Type = Ingestion.
2. Right-click > **Investigate in XQL query** (prefilled metrics query).
3. Right-click > **Pivot to views > View collector details** (opens the collector settings page).
4. Collection issues: query `collection_auditing` for status history.
5. Correlation issues: right-click > **Investigate Correlation Auditing**.

**Custom ingestion alerts** [V] (correlation rules on `metrics_view`): examples in docs: *no logs from a data source in 1 hour* (hourly schedule, 1-hour timeframe, filter `total_event_count_sum = 0`, issue suppression on, action Generate issue, Issue Domain **Health**, Severity High, Type **Ingestion**, preconfigured field mapping) and *no logs from a firewall for 20 minutes* (joins `ngfw_device_Id_keepalive`, Type **Collection**).

**Broker VM applet monitoring** [V]: Apps icon colours green (connected), orange (warning/minor, such as processing errors or new version), red (application or connectivity error); left-click for the message; every status change is in `collection_auditing`; the troubleshooting table lists root causes and fixes per applet.

Examples from the applet table [V]:
| Applet | Message theme | Meaning / action |
|---|---|---|
| Local Agent Settings | Inaccessible URL | Broker must reach the same URLs as agents; fix firewall/proxy |
| Local Agent Settings | Disk > 90% / no space for caching | Increase caching storage |
| Syslog Collector | Log does not match CEF/LEEF | Wrong format on port; use RAW or correct sender |
| Syslog Collector | Log size exceeded 65 KB | Oversized or missing EOL delimiters merging logs |
| Syslog Collector | Connection rejected: source IP restriction | Add source to allowed list |
| NetFlow Collector | Unsupported protocol version | Sender uses unsupported NetFlow version |
| Database Collector | Long running query / could not connect / cannot run query | Optimise query, check credentials and connectivity |
| Files and Folders | Folder exceeds 30 MB in Replace mode | Reduce or change storage method |
| FTP Collector | Login failed, SSL certificate error, SSH key load failure | Check credentials, CA, key |
| Kafka Collector | No topics / consumer creation failed | Check servers and topics |

### Best practices
- Build at least one **custom correlation rule per critical source** with an agreed silence threshold.
- Alert on **Broker VM Connectivity** and disk notifications; configure notification forwarding for Health domain [V].
- Triage "many sources silent at once" first at the Broker VM or upstream (one root cause).

### Common mistakes
- Querying `metrics_source` to find silent sources (zero rows are absent): use `metrics_view` [V].
- Quoting `data_freshness_max_delay` as the actual delay [V].
- Expecting ingestion health issues to open cases or run playbooks [V].
- Treating Data Ingestion dashboard 0 as outage on an agent-only tenant [V].

### Troubleshooting
| Symptom | Likely causes | Checks | Fix |
|---|---|---|---|
| One source stopped | Sender down, port/IP change, collector error | Health issue; `collection_auditing`; applet colour | Fix source/collector |
| Many sources stopped | Broker VM offline or upstream | Broker status/notifications; `_broker_device_id` grouping in `metrics_view` | Restore broker; HA failover |
| Volume drop, not zero | Source filtering, format change, parsing drops | Compare `total_event_count` against baseline; `parsing_rules_errors` | Fix at source/parser |
| Logs delayed | Clock drift, buffering, upstream | Latency queries A to D in docs | Fix NTP/buffering |
| No health issues at all | Cortex - Analytics not enabled | Configurations > Cortex - Analytics | Enable |

### Operational considerations
Fair-usage and license tracking: the Data Ingestion dashboard shows daily consumption and top sources [V].

### Real-world example
Fifty firewalls stop appearing in the dashboard together. `metrics_view` grouped by `_broker_device_id` shows one broker with zero events; the Broker VM page shows the Syslog applet red after a certificate change. Restoring the certificate recovers all sources.

### Exam focus
`metrics_view` vs `metrics_source`; 5-minute aggregation; BETA limits; freshness vs latency; Health domain; prerequisites.

### Memory aid
**"VIEW fills the zeros, SOURCE hides them."**

### Related objectives
[4.2.4 Broker VM](Study-Guide-Part-2.md#424-broker-vm-updates-and-engine-upgrade) | [4.3.3 Parsing](#433-parsing) | [4.4.3 Playbooks](#443-playbooks)

---

## 4.3.2 Normalization (Data Model Rules / XDM)

### What it is
**Data Model Rules** map dataset rows to the XDM schema using XQL. One rule maps **one dataset to the data model**; default rules arrive with Marketplace content packs; user-defined rules are edited in the User Defined Rules editor [V].

### Why it matters
Cross-source detections and `datamodel` queries only work if mapping is correct and enabled.

### When it is used
A dataset is not visible in `datamodel` queries, XDM fields are null, a pack update changed mapping, or a rule was auto-disabled.

### Where it is configured (UI path)
Settings > Configurations > Data Management > **Data Model Rules** (requires View/Edit **Data Management** RBAC); acceleration at Dataset Management [V].

### How it interacts with other components
- **Execution modes:** on-read (default; computed at query time) vs on-write / **accelerated** (computed at ingestion into a persistent copy, opt-in per dataset, up to ~20% slower than raw schema queries) [V].
- Invalid rule: **automatically disabled and excluded from the query**, warning shown, Notification Center message, error icon in the editor, Management Audit Log entries (Type/Sub-type XDM Config, Disabled, Enabled). Fixed rule is **re-enabled automatically** [V].
- All compilation errors (syntax, missing argument, invalid regex) go to `parsing_rules_errors` with `ERROR_CATEGORY = Compile` [V].
- Default rules are updated by pack update or background XQL content change [V]. Audit logs kept **365 days** [V].

### Procedure (key settings)
1. Open the rule in the editor; read the error icon text.
2. Query `parsing_rules_errors` filtered by `RULE_TYPE`, `TARGET_DATASET`, `ERROR_MESSAGE`, `XQL_TEXT` [V].
3. Fix the user-defined rule (default rules: update the pack).
4. Check Management Audit Logs for Enabled entry.
5. Re-run the `datamodel` query.

### Best practices
Forward Data Model Rule audit logs to email/syslog via notification forwarding [V]; test on sample data; accelerate only datasets queried heavily.

### Common mistakes
Expecting an invalid rule to fail the whole query (it is excluded with a warning) [V]; editing a default rule instead of overriding; forgetting dependency on the parsed field names.

### Troubleshooting
| Symptom | Check | Fix |
|---|---|---|
| XDM fields empty for a dataset | Rule disabled? | Fix compile error, rule re-enables |
| Warning on datamodel query | Invalid rule excluded | See Notification Center |
| After pack update mapping changed | Default rules updated | Review pack version history |

### Operational considerations
Cortex XDM schema reference lives in separate docs ("XSIAM Data Model Schema") [V title]; error rows of Data Model Rules are `Compile` only [V].

### Real-world example
A custom rule uses `regextract` with an unbalanced bracket; the rule disables automatically, Notification Center warns, `parsing_rules_errors` shows `RULE_TYPE` and `XQL_TEXT`; after the fix the rule shows Enabled in audit logs.

### Exam focus
Auto-disable behaviour; same dataset as parsing errors; on-read vs on-write.

### Memory aid
**"Bad rule: DISABLED, LOGGED, EXCLUDED, then self-heals."**

### Related objectives
[4.3.3](#433-parsing) | [Domain 3 Content Optimization](../Domain%203%20-%20Content%20Optimization/Domain-Overview.md)

---

## 4.3.3 Parsing

### What it is
**Parsing Rules** process raw logs with XQL before storage: remove unused data, add tags, route to datasets. They are bound to **vendor and product**, can be grouped with a **no-match strategy** (drop the log or keep a default format), and can be tested on actual logs in the editor [V]. File sections: INGEST (mandatory), COLLECT, CONST, RULE, EXTEND (optional) [V / K-PDF for optional/mandatory table].

### Why it matters
A broken parser silently drops or mangles data. Errors are separated from your data so you can fix them quickly.

### When it is used
New log source onboarding, format change at the sender, a collector warning about unexpected format, field extraction gaps.

### Where it is configured (UI path)
Settings > Configurations > Data Management > **Parsing Rules** (View/Edit **Data Management** RBAC, same as Dataset Management, Data Model Rules, Event Forwarding) [V].

### How it interacts with other components
- **Raw dataset** per vendor/product named `<vendor>_<product>_raw` (for example `panw_ngfw_raw`); keeps all raw logs, whether ingested or dropped for other datasets; override with an INGEST section [V].
- Parsing errors are written to `parsing_rules_errors` and a **Parsing Rules Error** notification is sent per new error [V]. Some errors appear only after matching logs arrive [V].
- Error types [V]: **Compilation** (invalid regex, bad parameters), **Data format** (CEF/LEEF/JSON expected, TEXT/CSV received), **Runtime** (string added to number). In the dataset, `ERROR_CATEGORY` shows Compile, Data format, Runtime.
- Broker Syslog applet raises its own format warnings before data reaches parsing (4.3.1) [V].

### Procedure (key settings)
1. Query the dataset: `dataset = parsing_rules_errors` and filter on `_VENDOR`, `_PRODUCT`, `ERROR_CATEGORY` [V field names; verify case in tenant].
2. Read `ERROR_MESSAGE`, `RAW_LOG`, `XQL_TEXT`, `START_LINE`, `END_LINE`, `NO_HIT`, `TARGET_DATASET`.
3. Reproduce with the editor's **test on real logs**.
4. Fix the rule or the sender format; save.
5. Re-query the dataset for new errors and ingest metrics to confirm recovery.

### Best practices
Keep one change per rule revision; keep `INGEST_NULL` default knowledge in mind (null fields are ingested by default) [V]; use the raw dataset to check what originally arrived.

### Common mistakes
Searching the target dataset for errors (use `parsing_rules_errors`); changing format on the sender without updating the parser; assuming no-match always keeps logs.

### Troubleshooting
| Symptom | Check | Fix |
|---|---|---|
| Fields missing after change | `parsing_rules_errors`, `ERROR_CATEGORY` | Update rule |
| Many Data format errors | Sender switched CEF/LEEF/JSON | Align sender or parser type |
| Logs missing in dataset but present in raw | Parsing drops or no-match strategy | Review rule group no-match |
| Notification Center spam | Repeating compile error | Fix regex |

### Operational considerations
`parsing_rules_errors` also holds XDM errors [V]; audit retention for dataset activity is 365 days [V].

### Real-world example
A firewall upgrade changes log delimiter; `parsing_rules_errors` shows Data format errors with `RAW_LOG` samples; the engineer updates the INGEST parse type and confirms zero new errors in 30 minutes.

### Exam focus
Dataset name `parsing_rules_errors`, three error types, raw dataset naming, no-match policy.

### Memory aid
**"C-D-R: Compile, Data format, Runtime."**

### Related objectives
[4.3.1](#431-data-ingestion) | [4.3.2](#432-normalization-data-model-rules--xdm) | [Domain 3](../Domain%203%20-%20Content%20Optimization/Domain-Overview.md)

---

## 4.4.1 Agents

### What it is
Troubleshooting the Cortex XDR agent: communication, protection state, content, upgrade, performance, uninstall.

### Why it matters
A silent or partially protected agent is a visibility and prevention gap.

### When it is used
Disconnected/Connection Lost endpoints, Partially protected state, failed upgrade, application conflict, high resource use.

### Where it is configured (UI path)
Inventory > Endpoints > All Endpoints (status columns, pivot menu); Investigation & Response > Response > Action Center; Settings > Configurations > General > Agent Configurations [V].

### How it interacts with other components
- **Endpoint status** (connected within 10 minutes standard, 3 hours mobile; Disconnected; Connection Lost; VDI Pending Log-on; Uninstalled) and **Content Status** (Up to Date / Waiting for Update / Outdated / Offline, calculated every 30 min) [V-A5].
- **Operational status** [V]: **Protected**; **Partially protected** (for example XDR data collection, BTP, malware or exploit protection not running; Linux kernel module not loaded or kernel not compatible; macOS operating system adaptive mode); **Unprotected** (BTP and malware not running, or exploit and malware not running, or content unavailable); **Local Resource Impact** (CPU/memory; sub-statuses Low or No local available memory).
- **License lifecycle** [V]: Connection Lost (Days) default 30 (range 2 to 60) returns the license; Agent Deletion (Days) default 180 (range 3 to 360, must exceed Connection Lost); standard endpoints only.
- Heartbeat: actions run at next heartbeat [V].

### Procedure (key settings)

**Triage order:** status (connected?) > operational status > content status > last upgrade status > policy/exception > local logs.

**Console actions** [V]: **Retrieve Support File** (Action Center or endpoint page) produces a password-protected Tech Support File (TSF) in an outer archive with a metadata file (`_CRYPTO-INFO`) holding the encrypted token; get the password via Action Center > All Actions > Support File Retrieval > right-click **Retrieve Support File Password**. **Restart Agent** (Endpoint Control, hidden by default, Alt+right-click). **Clear Agent Database** (agent 7.9+, only in debugging mode via Alt/Option + right-click; action type **Agent Database Cleanup**; cancel only while pending).

**Local tools: Cytool** [K-PDF] (not verified in a docs page; the docs say local commands require the uninstall password for protected operations [V]):
| Command | Purpose |
|---|---|
| `cytool info query` | Version, content version, protection status |
| `cytool runtime query` / `start` / `stop` | Component state; start/stop (Linux `cytool runtime start all`) |
| `cytool checkin` | Immediate check-in (also forces content fetch [V]) |
| `cytool last_checkin` | Time of last check-in |
| `cytool protect disable` / `enable` / `policy` | Tamper protection control; **policy** returns to the assigned policy |
| `cytool event_collection query` | Event collection state |
| `cytool connectivity_test` | HTTP reachability test to known Cortex URLs |
| `cytool proxy query` | Cloud-defined proxies in use |
| `cytool token query` | Token for the Retrieve Token dialog |
| `cytool endpoint_tags add "t1[,t2]"` | Add dynamic tags (case-sensitive) |
| `cytool log collect` | Collect logs into a password-protected TSF [V name in docs] |
| `cytool enum` | Processes where EPMs are injected |
| `cytool scan query` | Whether a scan is active |

**Temporarily disable protection (narrowest first)** [V]: Disable Injection and Prevention rule (one process, max 48 h) > Disable Prevention rule (modules for matching items, issues still generated) > profile modules set to Report/Disabled for a group > local Cytool stop (needs uninstall password). Re-enable promptly; changes are audited. Change the default uninstall password **during onboarding** (the default is documented as a known weak value; never reuse it) [V].

**Upgrade failures:** see 4.2.2. **Uninstall:** Action Center > + New Action > **Agent Uninstall**; status becomes Uninstalled, license returned immediately, record deleted after 7 days, data visible for 90 days [V]. Mobile uninstall leaves the app on the device [V].

**Reboot** [V]: upgrade does not require one except Device Control; Linux Kernel Mode with Secure Boot needs MOK enrolment and a reboot; SELinux mode change needs an **agent** restart not endpoint reboot; macOS needs approved system extensions for **Fully Protected**.

**Performance** [V]: minimum Windows 2 GB RAM / 5 GB disk (20 GB recommended); macOS 512 MB / 5 GB; Linux 4 GB (8 GB recommended) / 10 GB at `/opt/traps`. Scans and content downloads raise load; avoid broad preemptive server-role exceptions; schedule scans outside business hours; disable scheduled scans on VDI built from a scanned golden image.

### Best practices
Check status before policy; use the narrowest temporary exception; capture a TSF before escalating; keep Cytool credentials in a vault.

### Common mistakes
- Diagnosing policy on a Disconnected endpoint [V-A5].
- Using `cytool protect disable` when an exception rule would do [V].
- Thinking Clear Agent Database is available in the normal menu: debug-mode only [V].
- Treating Partially protected as an upgrade problem when a module is simply not running [V].

### Troubleshooting
| Symptom | Likely cause | Checks | Fix | Prevention |
|---|---|---|---|---|
| Disconnected | Offline, proxy/firewall block, agent stopped | `cytool connectivity_test`, `cytool proxy query`, `cytool last_checkin` [K-PDF] | Fix network or restart components | Allow required PANW URLs [V parent] |
| Partially protected | Module not running, kernel module issue | Operational status reason in console [V] | Per reason | Supported kernels, extensions approved |
| Outdated content | Delay or bandwidth cap or no auto-update | Profile + global cap [V] | `cytool checkin` | Review rollout plan |
| Failed upgrade | See failure reason | All Endpoints columns [V] | Push known-good package | Phased rollout |
| High CPU | Scan, additional AV | Resource usage page [V] | Reschedule scans, short coexistence | Baseline |
| Application broken by agent | Prevention module | Issue details | Narrow exception [V] | Lab test |

### Operational considerations
Management audit log records exception and policy changes; retention 365 days for administrative logs [V partly].

### Real-world example
After a content release, a finance app is terminated. The engineer reads the issue, builds a Disable Prevention rule limited to the vendor signer and one module, scoped to the finance exception profile; no endpoints are set to Report.

### Exam focus
Operational status definitions, TSF retrieval password flow, debug-mode only Clear Agent Database, narrowest exception, Cytool role.

### Memory aid
**"Status, Content, Upgrade, Exception, Logs."**

### Related objectives
[4.1](Study-Guide.md#41-manage-exception-and-exclusion-configurations) | [4.2.2](Study-Guide-Part-2.md#422-xdr-agent-upgrades) | [Domain 1](../Domain%201%20-%20Planning%20and%20Installation/Domain-Overview.md)

---

## 4.4.2 Integrations and engines

### What it is
Fixing integration instances (API/credential/connectivity problems) and the engines that run them for network-restricted or rate-limited targets.

### Why it matters
Integrations feed playbooks and collection. Failures show as Collection health issues or failed task commands.

### When it is used
Instance **Test** fails, a 401/429/timeout error, instance not fetching issues, integration running on an engine fails with import or Docker errors, engine disconnected.

### Where it is configured (UI path)
Settings > Data Sources & Integrations (instances) [V]; Settings > Configurations > Data Broker > **Engines** [V]; **Troubleshooting Instances** dashboard shows command execution errors [V].

### How it interacts with other components
- Engines connect **outbound** to the tenant (websocket `d1ws`); Docker/Podman is required for Python integrations; `d1.conf` is managed from the tenant (local edits may be overwritten) [V parent session + Manage engines page].
- Moving an instance to an engine changes the **source of outbound traffic**, a fix for API rate limits [V].

### Procedure (key settings)

**Integration instance** [V]: 1) **Test** button; 2) verify URL, username, secrets; 3) **Run Test & Download Debug Log** to see which server the request went to (401 = invalid credentials, expired token or wrong API settings); 4) enable verbose/debug logging on the instance; 5) if still failing, support. Collector status: Data Sources & Integrations icon; hover error; `collection_auditing`.

**Engine not connected** [V]:
1. Settings > Configurations > Data Broker > Engines: is it connected?
2. `sudo systemctl status d1` (multi-engine: `d1_<engine_name>`).
3. `sudo tail -f /var/log/demisto/d1.log`. Ignore `d2ws` errors (not the tenant link, which uses `d1ws`). `no such host` or `lookup localhost` = wrong server address: fix `EngineURLs` in `/usr/local/demisto/d1.conf` and `SERVER_URLS` in `upgrade.conf`.
4. **bad handshake**: fix **time sync (NTP)** on the engine.
5. `listen tcp :443: bind: permission denied`: use a higher port in `d1.conf` (for example 8443) or grant low-port bind capability.
6. Connectivity: `sudo curl -kvv <endpoint>` is used in the docs for diagnosis from the engine host (this is a diagnostic probe, not a production configuration; prefer a trusted CA on the host); also test from inside the container image the docs name; `python.pass.extra.keys --network=host` option exists.
7. Support bundle: set `"LogLevel": "debug"` in `d1.conf`, restart `d1`, collect `journalctl`, tar `/var/log/demisto`, `d1.conf`, `/tmp/demisto_install.log`.

**Integrations on engines** [V]: errors `Broken Pipe`, `ImportError: No module named...`, `Invalid syntax`, `exec: "python": executable file not found` indicate the engine is **not using Docker**: confirm `systemctl status docker`, `docker run hello-world`, set `"python.engine.docker": true` in `d1.conf` and remove conflicting no-docker settings, restart `d1`. **Permission denied** on `docker.sock`: determine `docker` vs `dockerroot` group (`ls -la /var/run/docker.sock`), add the `demisto` user to the right group, restart docker then `d1`.

**Load balancing groups** [V]: each engine belongs to one group; removing the last engine from a group deletes the group; reassign instances' **Run on** first or you get an error.

### Best practices
Use separate load-balancing groups per critical integration; keep engine host time on NTP; use TLS verification ON (the docs mention a trust-any-certificate option, **do not use in production**).

### Common mistakes
Reading `d2ws` errors as the cause; editing `upgrade_engine.sh` variables instead of `upgrade.conf`; deleting the last engine of a group while instances still use it [V].

### Troubleshooting
| Symptom | Likely cause | Fix |
|---|---|---|
| 401 on Test | Credentials/token | Rotate secret, retest |
| API rate limit on tenant | Shared egress | Run instance on an engine [V] |
| Engine offline | Service down, wrong URL, clock | See procedure |
| Import errors on engine | Docker not used | Enable docker setting |

### Operational considerations
Engine logs path `/var/log/demisto` (per-engine subfolder for multiple engines); upgrade engines when the major version or protocol changes (4.2.4) [V].

### Real-world example
A ServiceNow instance returns 429 on the tenant. Moving it to a dedicated engine group changes the outbound IP; the rate limit clears and the instance Test passes.

### Exam focus
Instance test flow, engine log and service checks, Docker-required errors, d1ws vs d2ws.

### Memory aid
**"Test, Settings, Debug log; Service, Log, Docker, Clock."**

### Related objectives
[4.2.4](Study-Guide-Part-2.md#424-broker-vm-updates-and-engine-upgrade) | [4.4.3](#443-playbooks) | [Domain 2 Integration and Automation](../Domain%202%20-%20Integration%20and%20Automation/Domain-Overview.md)

---

## 4.4.3 Playbooks

### What it is
Troubleshooting playbook runs and task failures with the debugger, error handling settings and the playbook XQL datasets.

### Why it matters
Failed or slow automation leaves cases unremediated or consumes resources; Automation health issues flag likely misconfigurations.

### When it is used
Playbook ends **Failed**, task stuck or retried, slow run, quota/timeout errors, a remediation was unexpectedly blocked.

### Where it is configured (UI path)
Debugger: edit the playbook > **Debugger Panel** [V]. Datasets: Investigation & Response > **XQL Search** [V]. Dashboard: **Troubleshooting Playbooks** [V]. Playbook metadata: Case War Room CLI `!getInvPlaybookMetaData incidentId=<id> minSize=<n>` [V].

### How it interacts with other components
- **Datasets** [V]: `playbook_runs` (per run), `playbook_tasks` (per task), `scripts_and_commands_metrics` (every command/script execution including playbooks, rules, jobs and Playground). **Datasets exclude executions in the Playground or debug mode.** Status cannot be "running" because rows exist only after finish.
- **Automation Exclusion Center** can make a remediation command skip a protected asset; a **Policy** tab appears in the task details [V].
- Health domain **Automation issues** flag misconfiguration thresholds [V].

### Procedure (key settings)

**Error handling for script tasks** [V]: Task Details > **On Error** tab: Number of retries, Retry Interval (seconds), Error Handling = **Stop** / **Continue** / **Continue on error path(s)** (adds a standard path and an error path). Available only on Standard or Conditional tasks running a **script**; Built-in, Manual and Ask Conditional tasks have retries/interval only. Errors land in context at `task.id.error`; the `GetErrorsFromEntry` script (Common Scripts) returns the message.

**Debugger** [V]: test data = New Mock Issue (default empty) or Existing Issue (last 50 plus issues you own/joined/participated in; original untouched; `parentIncidentFields` unsupported). **Breakpoints** pause before a task (not for manual tasks); override **inputs** (plain text) or **outputs** (value, array or JSON); no filters/transformers in overrides; overrides and breakpoints are session-only. **Tasks still execute for real** (adding to a list adds to the real list); runs with the user's permissions and appear in the audit trail. Run starts, Stop resets context (existing issue: original data; mock: cleared). Sub-playbook breakpoints work; identical sub-playbook copies share settings.

**Performance** [V]: AI prompt task default timeout **10 seconds**; `504 DEADLINE_EXCEEDED` means raise **Execution timeout (seconds)** in the task Advanced tab (docs example 120 s or more).

**Key fields** [V]: `playbook_runs`: `playbook_name`, `playbook_status`, `entity_id`, `start_date`, `finish_time`, `run_time` (seconds), `net_duration` (milliseconds, excludes waiting), `is_sub_playbook`, `parent_playbooks`, `quiet_mode`, `playbook_priority`. `playbook_tasks`: `task_name`, `task_status`, `retry_count`, `continue_on_error`, `duration`, `script_name`, `errors`, `parent_playbook` tracing via `investigation_id`/`parent_playbook_id` per docs text, `loop_iterations`. Deprecated: `error`/`errors` fields: use the standardized error reporting [V]. `scripts_and_commands_metrics`: `name`, `instance`, `is_error`, `trigger_by_type`, `trigger_by_name`, `duration`, `brand`, `num_api_calls`.

> Field-name caution: the docs text mentions `execution_time_secs` and `parent_playbook_id`/`investigation_id` in prose but the field tables list `duration`, `parent_playbooks`, `entity_id`. Check the Schema tab in your tenant before using prose-only names. Also: the doc's own example filters `playbook_status = "failed"` while the field table says "Finished, Failed": status value case may matter, confirm in tenant.

### Best practices
Use retries for transient errors and an error path for cleanup/notify; identify chronically failing scripts via `scripts_and_commands_metrics`; test in debugger with a mock issue before production; keep sensitive remediation behind Automation Exclusion Center lists.

### Common mistakes
Expecting debug/Playground runs in the datasets [V]; assuming debugger tasks are dry-run [V]; setting Continue on a task whose failure should stop remediation; forgetting the case context requirement when automating health issues [V].

### Troubleshooting
| Symptom | Checks | Fix |
|---|---|---|
| Run Failed | `playbook_runs` > failing task in `playbook_tasks` | Fix script/instance; add error path |
| Task retries repeatedly | `retry_count`, `errors` | Instance health (4.4.2), timeouts |
| Slow playbook | Top slow tasks by `duration`; Troubleshooting Playbooks dashboard | Optimise heavy task, raise timeouts only where justified |
| Remediation skipped | Policy tab, War Room entry | Review Automation Exclusion Center list |
| No data in datasets | Run was in Playground/debug | Run a real execution |

### Operational considerations
Playbook priority is set on the automation rule and higher priority runs first [V]. Quiet mode is recorded per run/task [V].

### Real-world example
A phishing playbook fails nightly: `playbook_tasks` grouped by `task_name` shows a user-lookup task failing with 401 after a secret rotation; the instance Test confirms; after updating the credential the next run is Finished.

### Exam focus
Dataset names, what the datasets exclude, error handling options, breakpoint behaviour, AI prompt timeout default.

### Memory aid
**"RUNS then TASKS then SCRIPTS: three datasets, never Playground."**

### Related objectives
[4.4.2](#442-integrations-and-engines) | [4.1 Automation Exclusion Center](Study-Guide.md#41-manage-exception-and-exclusion-configurations) | [Domain 2](../Domain%202%20-%20Integration%20and%20Automation/Domain-Overview.md)
