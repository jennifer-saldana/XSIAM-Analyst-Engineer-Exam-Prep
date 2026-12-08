[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](Easy-Questions.md)

# Domain 4 Hard Questions: Maintenance and Troubleshooting

Original practice items, not official exam questions. Docs snapshot: fetched 2026-12-08. Banks: [Easy](Easy-Questions.md) | [Medium](Medium-Questions.md) | **Hard**.

Multi-step troubleshooting scenarios in "BEST / FIRST / MOST appropriate action" style. Hostnames, IDs and log lines are invented examples. Sub-objective labels (4.2.1 and so on) are this repository's breakdown of the datasheet examples, not official numbering. 13 questions.

---

## Objective 4.1 Manage exception and exclusion configurations

### D4-H01
**Detailed scenario:**
- A payments team runs `C:\apps\settle\settle.exe`, signed by "Example Payments Ltd", on 300 Windows servers (agent 9.4).
- After a content update, Behavioral Threat Protection terminates it during month-end. Issue: "Behavioral threat detected", action Prevented.
- The SOC wants to keep seeing the activity, but wants the application to run on those servers only.
- Change control demands the narrowest change and a record of why.
- A colleague proposes an issue exclusion "to make it stop". Another proposes setting the Malware profile to Report for all Windows servers.
- Servers are tagged into an exception profile named `payments-servers`.

What is the BEST action?

- A. Create an issue exclusion for the issue name with the backward scan, so the issues disappear and the application is no longer stopped
- B. Create a Disable Injection and Prevention rule for settle.exe with a 48-hour limit and renew it every month
- C. Create a Disable Prevention rule for Windows with target properties Signer Name plus Files/Folders `C:\apps\settle\*`, module Behavioral Threat Protection only, scope `payments-servers`, with "Generate an Issue" kept on, and a description with the change ticket
- D. Set the Behavioral Threat Protection module to Report in the global Windows prevention profile

**Correct answer:** C

**Explanation:** A Disable Prevention rule skips prevention for matching hash, path, signer or command line for the selected modules only. Several target properties are ANDed, so the rule only matches the signed binary in that folder. Scoping to an exception profile and choosing a single module keeps the change narrow, and with agent 9.4 the rule can still generate issues so the SOC keeps visibility.

**Why the other options are wrong:**
- A. An issue exclusion hides issues and stops them being saved; the agent still prevents the process, so the application keeps being stopped. The backward scan is also irreversible.
- B. The injection rule is meant for short temporary bypasses of one process (maximum 48 hours); monthly renewal is an operational workaround, not a durable exception.
- D. Setting the module to Report in the global profile removes behavioral protection from every Windows endpoint.

**Related objective:** 4.1 | **Documentation reference:** Add a disable prevention rule for endpoints; False positive management

**Exam tip:** "Keep the issue visible but stop the block" = Disable Prevention rule (not exclusion). "Hide the issue" = exclusion.

**Common pitfall:** Choosing the exclusion because the word "false positive" appears. Exclusions change what you see, not what the agent does.

### D4-H02
**Detailed scenario:**
- Vulnerability issue "Unpatched appliance" recurs daily for 40 hosts in a lab that cannot be patched for 120 days.
- The risk owner agreed to accept the risk and wants the SLA clock paused and an audit trail with an approver.
- You create the rule from the Issue Exception & Exclusion page. The status shows "Pending Decision" for 8 days, then "No Decision Made".
- Meanwhile the owner asks you to "just disable and re-enable the rule after fixing the filter" because the filter also matched a production host.
- The exception filter returns 98,000 issues, and 10 exceptions were already created today.
- The Exception Approver list was never populated.

What is the BEST sequence of actions?

- A. Add the approver under Settings > Configurations > Server Settings > Exception Management, create a new rule with a corrected filter and End Date within the allowed window, and ask the approver to decide within 7 days; do not rely on disabling and re-enabling the old rule
- B. Re-enable the existing rule after correcting the filter, because disabled rules can be re-enabled by an administrator
- C. Replace the exception by an issue exclusion rule so no approver is required and new issues disappear
- D. Create a Disable Prevention rule so no further issues are generated

**Correct answer:** A

**Explanation:** Approvers must be configured first. The approver has 7 days, after which the status becomes No Decision Made. Rules cannot be deleted and a disabled rule cannot be re-enabled, so the fix is a new rule with a correct filter (fewer than 100,000 issues, maximum 10 per day). Issue exceptions keep issues being created and pause the SLA, which is the stated requirement.

**Why the other options are wrong:**
- B. Disabled issue exception rules cannot be re-enabled.
- C. An exclusion hides issues and does not pause SLAs or document accepted risk through an approval workflow.
- D. A Disable Prevention rule is an endpoint agent control and is unrelated to vulnerability issue SLAs.

**Related objective:** 4.1 | **Documentation reference:** Create issue exceptions; Configure the issue exception approval workflow; Disable issue exception rules

**Exam tip:** Remember the numbers: 7 days to approve, 10 per day, 100,000 issues, up to one year SLA pause.

**Common pitfall:** Believing "disable" is reversible for issue exception rules.

---

## Objective 4.2 Manage XSIAM software component updates

### D4-H03 (4.2.1 content)
**Detailed scenario:**
- 6,000 endpoints in three regions; two branch sites share a 40 Mbps link.
- Last week a content release caused a crash in a niche application on the lab group only; production was not affected.
- Today, branch endpoints show "Outdated" content and the branch link is saturated each morning.
- The global bandwidth control is set to 20 Mbps. Production Content Rollout = Delayed 2 days; lab = Immediate with Staging Content enabled.
- Content Auto-Update is enabled everywhere. Management wants the lab-first protection kept.
- Several admins want to disable Content Auto-Update "until things calm down".

What is the MOST appropriate action?

- A. Disable Content Auto-Update on branch profiles permanently
- B. Remove the staging group so all endpoints receive content at the same time
- C. Set the delay to 30 days for all endpoints, including the lab
- D. Keep the lab-first model and delayed production rollout, review the content bandwidth management cap against the branch link and agent count (allowed range 20 to 10,000 Mbps), and verify with a sample `cytool checkin` after the delay window instead of treating Outdated as an incident

**Correct answer:** D

**Explanation:** A rollout delay legitimately produces Outdated content for the delay period. When bandwidth is capped lower than demand, downloads over the cap are refused and retried, which leaves endpoints Outdated and can concentrate traffic. Keeping the control group with staging plus a delayed production group preserves the safety net. Adjust the cap deliberately and validate with sampled endpoints.

**Why the other options are wrong:**
- A. Disabling auto-update leaves the agent on its current content and stops fetching, which is a protection gap.
- B. Removing the staging group removes the early warning that just prevented a production outage.
- C. The delay maximum is 30 days, but delaying the lab group defeats its purpose and lengthens exposure for everyone.

**Related objective:** 4.2 (content) | **Documentation reference:** Guidelines for keeping Cortex XDR agents and content updated; About content updates

**Exam tip:** Bandwidth control range 20 to 10,000 Mbps; delay up to 30 days; staging off by default.

**Common pitfall:** Treating Outdated as always a fault.

### D4-H04 (4.2.2 agent)
**Detailed scenario:**
- A retailer enables Agent Auto-Upgrade for the "Stores" profile: scope Latest release, Rollout Immediate, no schedule.
- Within an hour, point-of-sale endpoints start upgrading during opening hours. The helpdesk reports slowdowns.
- A new agent release came out 3 days ago. Only one batch of endpoints upgraded so far.
- A VDI pool and Terminal Server hosts never upgrade, and 40 macOS laptops show Last upgrade status "Failed".
- The failure reason for macOS says that system extensions are not approved.
- Another admin recalls "the maximum parallel upgrades is 500" while the global settings page says 2000.

What is the BEST corrective plan?

- A. Switch scope to the latest release and increase parallel upgrades to the maximum to finish faster
- B. Change Rollout to Delayed (7 to 45 days) with maintenance-release scope for servers and a schedule outside business hours; approve macOS system extensions then retry; reinstall VDI golden images; confirm the real parallel-upgrade cap in the tenant because the two doc pages disagree
- C. Disable Content Auto-Update to reduce traffic
- D. Cancel the upgrade in the Action Center now (all actions can be cancelled at any time)

**Correct answer:** B

**Explanation:** First week of a new release only a single batch is upgraded, then the configured parallel count applies. Delayed rollout, maintenance scope and schedule limit business impact. macOS upgrades need approved system extensions. VDI and Terminal Server auto-upgrade is not supported, so the golden image must be reinstalled with the target version. The docs list different maximums (2000 vs 500), so verify in the tenant.

**Why the other options are wrong:**
- A. More parallelism increases business impact and does not fix macOS or VDI.
- C. Content updates are a separate stream from agent software upgrades.
- D. An Action Center upgrade action can be cancelled only while Pending, and cancelling does not fix the policy.

**Related objective:** 4.2 (agent) | **Documentation reference:** Cortex XDR Agent upgrade and rollout control; Configure global agent settings; Monitor agent upgrade status

**Exam tip:** Auto-upgrade is off by default and not for mobile, VDI or TS.

**Common pitfall:** Memorising one cap for parallel upgrades without noting that the docs conflict.

### D4-H05 (4.2.3 collector)
**Detailed scenario:**
- 220 XDR Collectors on Windows file servers upgraded overnight under default scheduler settings (500 parallel, every day, any time).
- On Monday, the Data Ingestion dashboard shows a drop for the "Files" source. `metrics_view` grouped by `_collector_name` shows `total_event_count_sum = 0` for 19 collectors since Saturday 03:10.
- Health Issues list Collection issues for those collectors.
- The parsing_rules_errors dataset has no new rows for that vendor and product.
- The server team must keep future upgrades out of month-end batch windows.

What is the BEST combined action?

- A. Check the collector status and logs for the 19 affected collectors, restore them, and set the XDR Collector upgrade scheduler (Settings > Configurations > XDR Collectors > Configuration) to specific days and a maintenance time window with a lower number of parallel upgrades
- B. Change the Agent Configurations upgrade schedule since collectors share it
- C. Edit the Data Model Rules because zero events mean mapping problems
- D. Upgrade the Broker VM, because collectors depend on it

**Correct answer:** A

**Explanation:** Zero events with Collection health issues and no parsing errors point to collectors that did not recover, not to parsing or mapping. The collector scheduler has its own parallel count (default and max 500), day and time controls. Verify ingestion after the next window.

**Why the other options are wrong:**
- B. The agent scheduler is a different setting.
- C. Mapping issues do not zero the event count and would show errors in parsing_rules_errors.
- D. Broker VM upgrades are a separate mechanism (Upgrade Broker version) and are not the XDR Collector upgrade scheduler.

**Related objective:** 4.2 (collector) | **Documentation reference:** Configure XDR Collector upgrade scheduler; About Cortex XDR Collector content updates; Overview of data ingestion metrics

**Exam tip:** Collector upgrades and agent upgrades have separate schedulers.

**Common pitfall:** Assuming Broker VM manages XDR Collectors.

### D4-H06 (4.2.4 Broker VM)
**Detailed scenario:**
- Two Broker VM nodes (A, B) form an HA cluster behind a load balancer for Syslog and Windows Event Collector.
- Both were deployed from an image downloaded before February 22, 2026 (Ubuntu 20.04). The Upgrade Broker version action is not offered for the latest version.
- You install a new Debian 13 based node A2, register it, and shut down A immediately. Logs from firewalls drop by half; node A2 shows the Syslog applet red.
- A2 has no NTP servers configured and no SSL server certificate. The load balancer pool still lists A only.
- Notification Center shows "Broker VM connectivity lost" for A.

What should have been done and what is the BEST recovery?

- A. Apply the old node's snapshot to A2
- B. Add NTP, the SSL server certificate and trusted CA to A2, add A2 to the cluster, update the load balancer to send logs to A2, then retire A; repeat for B one node at a time
- C. Run Upgrade Broker version on B so it gets the new image
- D. Shut down B as well to force failover to A2

**Correct answer:** B

**Explanation:** HA node migration is one node at a time: install new broker; add SSL server certificates, trusted CA and NTP; add to the cluster; update the load balancer; then shut down the old node. Active/active applets (Syslog, WEC) need the load balancer pointing to live nodes.

**Why the other options are wrong:**
- A. Snapshots or clones of brokers after first boot are warned against, and they do not bypass image replacement.
- C. Old images cannot be upgraded in place; reinstall on the new image is required.
- D. Shutting down B too leaves no healthy node.

**Related objective:** 4.2 (Broker VM) | **Documentation reference:** Migrating to a new Broker VM image (Broker VM high availability cluster node); Broker VM High Availability Cluster

**Exam tip:** HA migration order: new node, certs/NTP, join cluster, load balancer, then shut down old.

**Common pitfall:** Retiring the old node before the load balancer sends traffic to the new one.

---

## Objective 4.3 Troubleshoot data management issues

### D4-H07 (4.3.1 ingestion)
**Detailed scenario:**
- Eighty firewalls send Syslog through one Broker VM. At 02:05 all of them disappear from dashboards.
- `preset = metrics_view | comp sum(total_event_count) as events by _broker_device_id` shows one broker at 0 and another broker unchanged.
- The Apps column for the failing broker shows Syslog Collector red; the message states a certificate error after a rotation.
- `collection_auditing` filtered on `collector_type` for Syslog Collector shows a status change from CONNECTED to ERROR at 02:04.
- Health Issues list Ingestion and Collection issues, but no case was created and no playbook ran.
- Cortex - Analytics is enabled.

What is the BEST root cause and fix path?

- A. The parsing rules for all 80 firewalls broke; edit each parsing rule
- B. XSIAM license quota exceeded; delete datasets
- C. The single Broker VM's Syslog applet failed after the certificate change; fix the certificate, verify applet is green and `metrics_view` recovers; add a correlation rule on `metrics_view` to alert and trigger automation because built-in health issues do not form cases
- D. Upgrade all agents since logs are missing

**Correct answer:** C

**Explanation:** Many sources silent at once with one broker at zero is a shared collector failure. `collection_auditing` shows the exact time the applet changed state. Built-in ingestion health monitoring does not dispatch issues into cases, so a custom correlation rule is needed to drive playbooks.

**Why the other options are wrong:**
- A. Parsing issues would appear in parsing_rules_errors and would not zero the event counts at the broker.
- B. A quota problem does not fit a single broker at zero and a red applet.
- D. Firewalls do not run agents.

**Related objective:** 4.3 (ingestion) | **Documentation reference:** Verify collector connectivity; Troubleshoot Broker VM applet errors; Monitor data ingestion health (BETA)

**Exam tip:** Group by `_broker_device_id` to find a shared cause.

**Common pitfall:** Debugging 80 sources individually.

### D4-H08 (4.3.1 ingestion)
**Detailed scenario:**
- A SOC lead says Palo Alto firewall logs arrive "up to an hour late". She quotes `data_freshness_max_delay = 3600` from `metrics_view`.
- A raw-dataset query using `timestamp_diff(_insert_time, _time, "SECOND")` by `_device_id` shows 3 of 90 devices with a median lag of 2,400 seconds; the others sit below 20 seconds.
- Those 3 devices are at one branch with a failed NTP server.
- `_collection_timestamp` is populated for this Broker VM path.
- The lead wants a root cause statement for the incident report.

What is the MOST accurate conclusion and next step?

- A. The platform has a one-hour delay; open a case about cloud processing latency
- B. The Broker VM is slow; add CPU
- C. Parsing is slow; remove parsing rules
- D. The delay is localised to three devices (customer-side clock drift or buffering); use the before-collector vs after-collector split with `_collection_timestamp` to confirm and fix NTP at the branch

**Correct answer:** D

**Explanation:** `data_freshness_max_delay` is a bucket ceiling, not an actual delay. One or a few late devices indicate customer-side factors such as clock drift. The collector timestamp query separates delay before the collector from delay after it.

**Why the other options are wrong:**
- A. Using the max bucket as the delay is the documented mistake and the data shows most devices are fine.
- B. Capacity would affect many devices at the same time.
- C. Parsing does not cause per-device lag differences of this kind and removing rules would lose data.

**Related objective:** 4.3 (ingestion) | **Documentation reference:** Understanding data freshness metrics vs. ingestion latency

**Exam tip:** Few devices late = local; many devices late = upstream or collector.

**Common pitfall:** Quoting data_freshness_max_delay as latency.

### D4-H09 (4.3.2 normalization)
**Detailed scenario:**
- A content pack update on Monday refreshed default Data Model Rules. Since then a custom user-defined rule for `acme_app_raw` stopped contributing XDM fields.
- Detection rules that use `datamodel dataset = *` no longer match this source, but the queries do not error; a warning is displayed.
- Notification Center holds a message that a rule was disabled.
- `dataset = parsing_rules_errors | filter RULE_TYPE ...` lists a Compile error with an `ERROR_MESSAGE` about an invalid regular expression in the custom rule text.
- The rule was last edited Friday; Management Audit Logs show the rule as Disabled on Monday.
- A peer suggests deleting the content pack.

What is the BEST action?

- A. Roll back the content pack on the assumption that the pack broke the custom rule
- B. Switch the dataset to on-write acceleration to bypass the rule
- C. Increase the parsing rule group no-match strategy
- D. Correct the regular expression in the user-defined rule, confirm the Enabled entry in Management Audit Logs and re-run the datamodel query

**Correct answer:** D

**Explanation:** Invalid Data Model Rules are automatically disabled and excluded from queries with a warning; Compile errors are logged in parsing_rules_errors. When the rule is fixed it is re-enabled automatically. Audit logs (kept 365 days) confirm both events.

**Why the other options are wrong:**
- A. The error is in the custom rule text, not the pack.
- B. Execution mode does not bypass an invalid rule and accelerated mode can be up to 20% slower on queries.
- C. No-match strategy applies to parsing rule groups, not Data Model Rule compilation.

**Related objective:** 4.3 (normalization) | **Documentation reference:** Troubleshooting data model rules; Troubleshooting parsing rules errors

**Exam tip:** Disabled rule means excluded from the query, not failed query.

**Common pitfall:** Blaming the last pack update without reading the error category.

### D4-H10 (4.3.3 parsing)
**Detailed scenario:**
- A new firewall firmware changes syslog from CEF to a plain key=value TEXT form on port 514.
- The Broker VM Syslog applet is orange; its message says the log does not match the CEF format configured for the port.
- The target dataset shows an 85 percent drop in events, while the raw dataset receives all logs.
- `parsing_rules_errors` shows many Data format errors, with `RAW_LOG` showing key=value text.
- A parsing rule group has a no-match strategy that drops the unmatched logs.
- The team can change either the firewall export format or the parser.

What is the BEST first set of actions?

- A. Increase the applet disk space
- B. Align the sender and Syslog applet format (CEF vs RAW) with the parsing rule type, adjust the parsing rule for the new format, test in the editor on real logs, then confirm that new parsing_rules_errors rows stop and the target dataset volume recovers
- C. Delete the raw dataset to save storage
- D. Disable the no-match strategy and keep the CEF-only rule

**Correct answer:** B

**Explanation:** The applet warning and the Data format errors show a format mismatch. The raw dataset proves collection works. Align the format (sender, applet format and parser), test, and validate using both parsing_rules_errors and event counts.

**Why the other options are wrong:**
- A. The issue is not disk space.
- C. The raw dataset keeps all logs and is the source of truth for the fix.
- D. Keeping a CEF-only parser means logs in the new format continue to be unparsed.

**Related objective:** 4.3 (parsing) | **Documentation reference:** Troubleshooting parsing rules errors; Troubleshoot Broker VM applet errors; Parsing rules raw dataset

**Exam tip:** Raw dataset fine + target dataset low = parsing stage.

**Common pitfall:** Fixing only the parser while the applet still expects CEF.

---

## Objective 4.4 Troubleshoot Cortex XSIAM components

### D4-H11 (4.4.1 agents)
**Detailed scenario:**
- 25 Linux servers show status Connected but operational status "Partially protected" after an OS kernel update on Friday.
- A subset also shows Last upgrade status "Failed" from an auto-upgrade attempt on Saturday.
- Content status shows Up to Date. The ops team asks you to "turn protection off so we can finish patching".
- Local access is possible but the uninstall password is held by security.
- Support requests diagnostic logs.

What is the BEST sequence?

- A. Reinstall the agent on all 25 servers using a new package
- B. Use the endpoint operational status reason to confirm a kernel module or compatibility cause, use the narrowest temporary measure (an exception rule rather than disabling the agent locally), collect a support file with Retrieve Support File and obtain its password via Retrieve Support File Password in the Action Center, and read Last upgrade failure reason before retrying
- C. Delete the endpoints from the console to refresh them
- D. Set the profile to disabled for all Linux servers and clear the agent database on each

**Correct answer:** B

**Explanation:** Partially protected means a module is not running, which for Linux can be the kernel module not loaded or an incompatible kernel. The status reason tells you which. Narrow temporary measures are preferred over disabling protection; the TSF is password protected and the password is retrieved from the Action Center. Failure reasons guide the retry.

**Why the other options are wrong:**
- A. Reinstalling without diagnosis may repeat the failure and loses evidence.
- C. Deleting records does not fix the module state.
- D. Disabling the profile broadly is the widest option and Clear Agent Database is available only in debug mode on 7.9+ agents and is not a diagnosis step.

**Related objective:** 4.4 (agents) | **Documentation reference:** Monitor agent operational status; Retrieve support file password; Cortex XDR Agent temporarily disable protection; Monitor agent upgrade status

**Exam tip:** Check status and operational status first.

**Common pitfall:** Treating Partially protected as a connectivity problem.

### D4-H12 (4.4.2 integrations)
**Detailed scenario:**
- A ticketing integration instance used by a response playbook fails with HTTP 429 from the vendor. Another instance on the same tenant has already been moved to an engine.
- The engine for this instance shows Disconnected. `d1.log` includes `bad handshake` repeatedly and some `d2ws` messages.
- `systemctl status d1` shows the service is active.
- Integration tasks on the engine fail with `ImportError: No module named requests`.
- The engine host clock is 7 minutes ahead.
- `docker run hello-world` fails with permission denied on the socket.

What is the BEST ordered set of fixes?

- A. Ignore d2ws messages, fix NTP on the engine host, add the demisto user to the correct docker group (docker or dockerroot), restart docker then d1, confirm the engine is Connected and Docker is used (`python.engine.docker`), then re-run Test on the instance
- B. Disable certificate verification in the integration and re-test
- C. Increase the 429 rate limit by deleting the instance and recreating it on the tenant
- D. Reinstall the engine on a new host without fixing the clock, Docker group or credentials

**Correct answer:** A

**Explanation:** The bad handshake points to time skew; d2ws errors are not the tenant link. The ImportError family suggests the engine is not running integrations in Docker, and a socket permission error means the demisto user lacks group access. Fix, restart docker and d1, and test again. Running the instance on an engine also changes the outbound source which helps with rate limits.

**Why the other options are wrong:**
- B. Disabling verification does not address handshake, Docker or rate limits and is unsafe.
- C. Moving back to the tenant makes the rate limit problem worse.
- D. Reinstalling elsewhere does not address the clock skew, Docker group or credential problems that were identified.

**Related objective:** 4.4 (integrations) | **Documentation reference:** Troubleshoot engines; Troubleshoot integrations running on engines; Troubleshoot Integrations

**Exam tip:** Service, log, Docker, clock.

**Common pitfall:** Chasing d2ws errors.

### D4-H13 (4.4.3 playbooks)
**Detailed scenario:**
- A phishing response playbook has been failing for two nights. A manual test in the Playground passes.
- An analyst runs XQL on `playbook_runs` and gets no rows when she tests in debug mode.
- `playbook_runs` with failed status for the nightly run shows run_time of 600 seconds. `playbook_tasks` for that run shows a "Block user" task with `retry_count` = 3 and errors.
- An AI prompt task shows `504 DEADLINE_EXCEEDED` in a slow run.
- The Automation Exclusion Center has a policy on user remediation with the CEO account in the list.
- The "Block user" task uses an instance that returns 401 after a secret rotation.

What is the BEST troubleshooting path?

- A. Disable all automation exclusion policies and re-run
- B. Ask support to replace the playbook with a new one
- C. Query real executions (not Playground or debug), identify the failing task in playbook_tasks and the command error in scripts_and_commands_metrics, fix the instance credentials and test the instance, raise the AI task Execution timeout only where justified, add an error path, and check the task's Policy tab to see whether a protected asset was skipped intentionally
- D. Set Error Handling = Continue on every task so the run finishes

**Correct answer:** C

**Explanation:** The datasets contain only real runs, not Playground or debug runs. The failing Block user task (retries, errors, 401) points to the instance credential; 504 DEADLINE_EXCEEDED on an AI task is a timeout setting on that task. Automation Exclusion Center skips are visible in the task's Policy tab and are intended. Using Continue everywhere masks real failures.

**Why the other options are wrong:**
- A. Disabling exclusion policies would expose protected assets to automation.
- B. Replacing the playbook does not fix credentials or timeouts.
- D. Continue hides failures and leaves remediation incomplete.

**Related objective:** 4.4 (playbooks) | **Documentation reference:** Monitor and troubleshoot playbook automations with XQL datasets; Troubleshoot playbook performance; Test your playbook; Configure script error handling in a playbook; Automation Exclusion Center

**Exam tip:** Datasets exclude Playground and debug; debugger tasks still execute for real.

**Common pitfall:** Expecting debugging runs in the datasets.

