[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](Easy-Questions.md)

# Domain 4 Medium Questions: Maintenance and Troubleshooting

Original practice items, not official exam questions. Docs snapshot: fetched 2026-12-08. Banks: [Easy](Easy-Questions.md) | **Medium** | [Hard](Hard-Questions.md).

Sub-objective labels (4.2.1 and so on) are this repository's breakdown of the datasheet examples, not official numbering. 14 questions.

---

## Objective 4.1 Manage exception and exclusion configurations

### D4-M01
**Scenario:** A signed build tool on Windows build servers is terminated every night by Behavioral Threat Protection. The SOC still wants to see the issues. Agents are version 8.4. Which approach is the BEST fit?

- A. Create an issue exclusion for the build tool so the issues are hidden
- B. Create a Disable Prevention rule scoped to a build-server exception profile, with the signer and folder as target properties and only Behavioral Threat Protection selected
- C. Set all prevention modules in the build-server profile to Report
- D. Create a Disable Injection and Prevention rule with a 30-day limit

**Correct answer:** B

**Detailed explanation:** A Disable Prevention rule skips prevention only for matching items and only for the chosen modules, while issues are still generated (agent 7.9+ is satisfied). Multiple target properties are combined with AND, so a signer plus a folder is narrow.

**Why the other options are wrong:**
- A. An issue exclusion hides issues but the agent still blocks the tool.
- C. Setting every module to Report removes protection for the whole group, which is broader than needed.
- D. The injection rule is capped at 48 hours and is for one process by name and path, not a permanent fix.

**Related objective:** 4.1 | **Documentation reference:** Add a disable prevention rule for endpoints; False positive management

### D4-M02
**Scenario:** A critical vulnerability cannot be patched for 90 days. Management accepts the risk. You need the issue SLA timer paused, the new issues still created, and an approver to sign off. Which is correct?

- A. Create an issue exclusion rule with a 90-day backward scan
- B. Create an issue exception with an approver and an Exception End Date, after adding the approver under Server Settings > Exception Management
- C. Create an IOC/BIOC exception with the CVE as attribute
- D. Add the host to the Automation Exclusion Center

**Correct answer:** B

**Detailed explanation:** Issue exceptions are time-bound risk acceptances with an approval workflow and pause the SLA timer (up to one year). New issues are still created and marked Excepted = Yes. The approver must exist first, status starts as Pending Decision, and the approver has 7 days.

**Why the other options are wrong:**
- A. An exclusion hides and stops saving matching issues and the backward scan is irreversible.
- C. IOC/BIOC exceptions stop rules from triggering, they do not pause SLAs.
- D. The Automation Exclusion Center only stops automated remediation commands.

**Related objective:** 4.1 | **Documentation reference:** Create issue exceptions; Configure the issue exception approval workflow

### D4-M03
**Scenario:** An engineer created an issue exception rule with the wrong filter and now wants to fix it by disabling the rule, then re-enabling it later with a corrected scope. What is the outcome?

- A. The rule can be re-enabled after 24 hours
- B. The rule can be deleted and recreated, but not disabled
- C. A disabled issue exception rule cannot be re-enabled, and rules cannot be deleted, so a new rule must be created
- D. Re-enabling requires the approver to click Approve again

**Correct answer:** C

**Detailed explanation:** The docs state that issue exception rules cannot be deleted and a disabled rule cannot be re-enabled. Create a new rule with the right filter (maximum 10 exceptions per day, and the filter must match fewer than 100,000 issues).

**Why the other options are wrong:**
- A. No time-based re-enable exists.
- B. Disable is the supported action; deletion is not.
- D. Approval does not restore a disabled rule.

**Related objective:** 4.1 | **Documentation reference:** Disable issue exception rules; Create issue exceptions

---

## Objective 4.2 Manage XSIAM software component updates

### D4-M04 (4.2.1 content)
**Scenario:** After a content release, new detections work in the lab group but production servers still run older content, shown as Outdated. The production profile has Content Rollout = Delayed 2 days. Which is the correct interpretation?

- A. Content Auto-Update is broken and must be re-enabled
- B. Staging Content is blocking production
- C. The bandwidth cap is set below 20 Mbps
- D. The delay is working as designed, content released in the last 48 hours is not used

**Correct answer:** D

**Detailed explanation:** A rollout delay means content from the delay window is not applied, so endpoints can legitimately show Outdated. Troubleshoot only after the delay has passed. Control groups use immediate plus staging; production uses a delay.

**Why the other options are wrong:**
- A. The setting shows delayed rollout, not disabled auto-update.
- C. The documented bandwidth range is 20 to 10,000 Mbps and a cap makes downloads retry, it does not create a deliberate lag.
- B. Staging only previews content for groups that opt in.

**Related objective:** 4.2 (content) | **Documentation reference:** About content updates; Guidelines for keeping Cortex XDR agents and content updated

### D4-M05 (4.2.2 agent)
**Scenario:** You enable auto-upgrade for the Stores profile with Delayed 14 days, schedule Sunday 01:00 to 05:00. The VDI pool built from a golden image and a set of mobile devices never upgrade. What is the explanation and the correct action for VDI?

- A. VDI and mobile are not supported by auto-upgrade, and VDI requires reinstalling the target version on the golden image
- B. The 14-day delay exceeds the maximum
- C. The schedule must be 24x7 for VDI
- D. Raise the parallel upgrades value to 2000

**Correct answer:** A

**Detailed explanation:** Auto-upgrade is not supported for Mobile, VDI and Terminal Server installations. VDI cannot be upgraded in place; install the target version on the golden image.

**Why the other options are wrong:**
- B. The delay range is 7 to 45 days, so 14 is valid.
- C. Scheduling does not change VDI support.
- D. Parallel upgrades only raises concurrency and does not alter supported installation types.

**Related objective:** 4.2 (agent) | **Documentation reference:** Cortex XDR Agent upgrade and rollout control

### D4-M06 (4.2.3 collector)
**Scenario:** A team wants XDR Collector upgrades only on Saturday between 02:00 and 05:00, at most 100 at a time. Which settings meet this?

- A. Agent Configurations > Agent upgrade > Parallel Upgrades = 100
- B. Broker VM > Configure > Auto Upgrade: Saturday 02:00 to 05:00
- C. Settings > Configurations > XDR Collectors > Configuration: Amount of Parallel Upgrades = 100, Days in Week = Saturday, Schedule = Specific time 02:00 to 05:00
- D. Create an Agent Settings profile with a content delay of 100

**Correct answer:** C

**Detailed explanation:** The collector upgrade scheduler has its own page with parallel upgrades (default and max 500), days and time. Collectors also pick a random time inside a six-hour window for content downloads.

**Why the other options are wrong:**
- A. That is the agent scheduler.
- B. That controls the Broker VM only.
- D. Content delay applies to agent content, not collector upgrades.

**Related objective:** 4.2 (collector) | **Documentation reference:** Configure XDR Collector upgrade scheduler

### D4-M07 (4.2.4 Broker VM)
**Scenario:** A single standalone Broker VM on an older image collects Syslog from 30 firewalls. You deploy a new Debian 13 based Broker VM and import the old configuration. What is the recommended way to keep receiving logs without touching every firewall?

- A. Clone the old VM while it is running and boot the clone
- B. Delete the old Broker VM from the tenant before importing its configuration
- C. Leave both brokers running with the same IP
- D. Change the new Broker VM IP address to the old Broker VM IP after the old one is shut down

**Correct answer:** D

**Detailed explanation:** Option 1 (recommended) in the standalone migration is to reuse the old IP on the new broker (Configure > Network Interfaces). The alternative is repointing devices and the old FQDN DNS record. Shutdown of the old broker can take up to 10 minutes while it offloads its data cache.

**Why the other options are wrong:**
- A. Cloning or snapshotting a powered-on broker after first boot is warned against.
- C. Two machines cannot share an IP.
- B. The old broker is the source of the configuration import and is removed only at the end, optionally.

**Related objective:** 4.2 (Broker VM) | **Documentation reference:** Migrating to a new Broker VM image (standalone Broker VM)

---

## Objective 4.3 Troubleshoot data management issues

### D4-M08 (4.3.1 ingestion)
**Scenario:** A team wants an automatic alert and a playbook run when a critical source sends no logs for one hour. They notice built-in ingestion health issues never open cases. What is the correct design?

- A. Wait for the built-in ingestion health issues, they trigger playbooks
- B. Enable Content Auto-Update
- C. Create a correlation rule on metrics_source filtering zero counts
- D. Create a correlation rule on preset metrics_view that filters total_event_count_sum = 0, hourly schedule, one hour time frame, Issue Domain Health, Type Ingestion

**Correct answer:** D

**Detailed explanation:** Built-in monitoring (BETA) does not group issues into cases, so playbooks cannot trigger from them. A correlation rule on metrics_view (which fills zeros) can generate an issue, and issue suppression avoids repeats.

**Why the other options are wrong:**
- A. Auto-generated health issues are not dispatched, so no case context exists.
- C. metrics_source stores only values greater than zero, so silence returns no rows.
- B. Unrelated to ingestion monitoring.

**Related objective:** 4.3 (ingestion) | **Documentation reference:** Creating correlation rules to monitor data ingestion health; Monitor data ingestion health (BETA)

### D4-M09 (4.3.1 ingestion)
**Scenario:** A manager reports that firewall logs are "delayed" and cites the metrics_view value data_freshness_max_delay = 3600. How should you validate the actual delay?

- A. Accept 3600 seconds as the exact delay
- B. Query parsing_rules_errors for latency
- C. Query the raw dataset and compute timestamp_diff(_insert_time, _time, "SECOND") per device or bucket
- D. Restart the Broker VM

**Correct answer:** C

**Detailed explanation:** data_freshness_max_delay is a bucket ceiling, not an exact delay. Accurate latency comes from raw datasets. If one or a few devices are late the cause is likely local (clock drift, buffering, network), many devices at once points to an upstream or collector issue.

**Why the other options are wrong:**
- A. The field shows only that at least one log fell in that bucket.
- B. That dataset holds parsing and modelling errors.
- D. A restart without evidence risks more data loss.

**Related objective:** 4.3 (ingestion) | **Documentation reference:** Understanding data freshness metrics vs. ingestion latency

### D4-M10 (4.3.2 normalization)
**Scenario:** A user-defined Data Model Rule for a custom dataset contains an invalid regular expression. Analysts report empty XDM fields for that dataset, but datamodel queries still run. What explains this and what is the first corrective action?

- A. The dataset was deleted; recreate it
- B. The query timed out; narrow the time range
- C. The rule was auto-disabled and excluded from the query; read the error, fix the regex, and the rule re-enables automatically
- D. The rule was moved to on-write mode; switch back to on-read

**Correct answer:** C

**Detailed explanation:** Invalid rules are auto-disabled, excluded from the query with a warning, noted in the Notification Center and audit logs. Compile errors are in parsing_rules_errors. After the fix, the rule is re-enabled automatically.

**Why the other options are wrong:**
- A. No dataset deletion is described.
- B. A timeout would error rather than yield empty fields.
- D. Execution mode does not change when a rule is invalid.

**Related objective:** 4.3 (normalization) | **Documentation reference:** Troubleshooting data model rules

### D4-M11 (4.3.3 parsing)
**Scenario:** After a firewall firmware update the number of events in the target dataset falls by 40 percent. The raw dataset still receives all logs. Which first step is the BEST?

- A. Query parsing_rules_errors for the vendor and product and check ERROR_CATEGORY and RAW_LOG
- B. Increase the Broker VM disk
- C. Delay content rollout by 30 days
- D. Reinstall the agent

**Correct answer:** A

**Detailed explanation:** Raw has the full data, so collection works. The difference happens in parsing. parsing_rules_errors shows Compile, Data format or Runtime errors with samples (RAW_LOG, ERROR_MESSAGE, XQL_TEXT).

**Why the other options are wrong:**
- B. Disk is unrelated when raw ingests everything.
- C. Content rollout does not affect parsing rules for syslog sources.
- D. Firewalls do not run the Cortex XDR agent.

**Related objective:** 4.3 (parsing) | **Documentation reference:** Troubleshooting parsing rules errors; Parsing rules raw dataset

---

## Objective 4.4 Troubleshoot Cortex XSIAM components

### D4-M12 (4.4.1 agents)
**Scenario:** An endpoint shows Partially protected in All Endpoints. The Linux server runs a newer kernel. What should you check?

- A. Reset the uninstall password
- B. Issue exclusion rules
- C. The XDR Collector scheduler
- D. The operational status reason, for example the Linux kernel module not loaded or the kernel not being compatible

**Correct answer:** D

**Detailed explanation:** Partially protected is raised when a module is not running, such as data collection, BTP, malware or exploit protection, or on Linux when the kernel module is not loaded or the kernel is not compatible. The console explains the reason.

**Why the other options are wrong:**
- A. The password is unrelated to protection state.
- C. Collectors are a different component.
- B. Exclusions hide issues and do not change module state.

**Related objective:** 4.4 (agents) | **Documentation reference:** Monitor agent operational status

### D4-M13 (4.4.2 integrations)
**Scenario:** An engine host shows the engine as disconnected. d1.log contains "bad handshake" and some "d2ws" errors. What is the correct reading?

- A. d2ws errors are the cause; reinstall Docker
- B. Fix time synchronisation (NTP) on the engine host; d2ws errors are not the tenant connection
- C. Open inbound port 443 from the tenant to the engine
- D. Use trust-any-certificate on all engines in production

**Correct answer:** B

**Detailed explanation:** The engine connects outbound to the tenant over d1ws. A bad handshake points to clock skew. d2ws errors are to be ignored for this issue.

**Why the other options are wrong:**
- A. d2ws is not the tenant link and Docker is not the failing component.
- C. Engines connect outbound, no inbound connection from the tenant is required.
- D. Trust-any-certificate is a diagnostic or last-resort option and must not be used in production.

**Related objective:** 4.4 (integrations and engines) | **Documentation reference:** Troubleshoot engines

### D4-M14 (4.4.3 playbooks)
**Scenario:** A playbook run is marked failed. You need to find the failing task and the slowest tasks. Which approach uses the documented datasets?

- A. Query playbook_runs for the failed run, then playbook_tasks for its tasks (task_status, errors, duration), and scripts_and_commands_metrics for command errors
- B. Query xdr_data for the playbook name
- C. Query metrics_view for the playbook
- D. Run the playbook in the Playground and read the dataset

**Correct answer:** A

**Detailed explanation:** playbook_runs covers each run, playbook_tasks each task, and scripts_and_commands_metrics each command or script execution. Playground and debug runs are not stored, so reproducing there will not show rows.

**Why the other options are wrong:**
- B. xdr_data holds endpoint telemetry.
- C. metrics_view holds ingestion metrics.
- D. The datasets exclude Playground and debug executions.

**Related objective:** 4.4 (playbooks) | **Documentation reference:** Monitor and troubleshoot playbook automations with XQL datasets
