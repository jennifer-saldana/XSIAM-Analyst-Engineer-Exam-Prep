[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Labs and Exercises

Docs snapshot: fetched 2026-12-08. Use a **non-production tenant** or lab endpoints. UI names can vary slightly by release; the doc page names are in [Documentation-References.md](Documentation-References.md).

**Safety rules for every lab**
- Keep TLS certificate verification **on**. Never use trust-any-certificate options (`-k`, `TRUST_ANY_CERTIFICATE`) outside a throw-away lab, and prefer to add the CA to the host.
- Use placeholders such as `<API_KEY>`, `<TENANT_FQDN>`, `<BROKER_IP>`. Do not paste real secrets or customer data into notes.
- Do not bind services to wildcard addresses; use the specific interface address of the lab host.
- Undo temporary exceptions at the end of each lab (cleanup step).

| Lab | Topic | Objectives | Time |
|---|---|---|---|
| 1 | Narrow Disable Prevention rule and injection bypass | 4.1 | 30 min |
| 2 | Issue exclusion vs issue exception with approver | 4.1 | 30 min |
| 3 | Silent-source correlation rule on metrics_view | 4.3 ingestion | 40 min |
| 4 | Parsing and data model error investigation | 4.3 parsing, normalization | 40 min |
| 5 | Content and agent rollout plan (control group, delay, bandwidth, auto-upgrade) | 4.2 content, agent | 45 min |
| 6 | Broker VM and XDR Collector update review (status, applet update, scheduler, migration plan) | 4.2 collector, Broker VM; 4.3 ingestion | 45 min |
| 7 | Playbook failure analysis (datasets, error handling, debugger) | 4.4 playbooks | 45 min |
| 8 | Integration and engine troubleshooting | 4.4 integrations | 40 min |
| 9 | Agent triage and support file | 4.4 agents | 30 min |
| 10 | Capstone: multi-layer outage walk-through | 4.1 to 4.4 | 60 min |

---

## Lab 1: Narrow Disable Prevention rule and injection bypass

**Objective tags:** 4.1 | Study-Guide: [4.1](Study-Guide.md#41-manage-exception-and-exclusion-configurations)

**Goal:** stop one trusted tool being blocked without weakening protection.

**Prerequisites:** Windows lab endpoint with agent 7.9 or later (9.4 for the issue switch); permission to edit Exception Configuration; a harmless test executable or script signed by your lab CA (do not use real malware).

**Steps**
1. Settings > Exception Configuration > Disable Prevention Rules > **+ Add Rule**.
2. Name `lab-d4-build-tool`, description with a ticket number placeholder, platform Windows.
3. Target properties: **Files/Folders** `C:\labtool\*` and **Signer Name** `<YOUR_LAB_SIGNER>` (both must match: AND logic).
4. Modules: select one module only. Scope: an exception profile that contains only your lab endpoint.
5. On agent 9.4+ keep "generate an issue" on. Tick the risk acknowledgement and Create.
6. Add a **Disable Injection and Prevention** rule for one process name and path with a time limit of 1 hour (maximum is 48 hours).
7. Run the lab tool.

**Expected result:** the tool is not blocked by the chosen module; issues still appear if the switch is on; the injection rule expires by itself.

**Verify:** All Endpoints shows the policy applied after the next heartbeat; the Management Audit Logs list the rule creation.

**Cleanup:** disable and delete the Disable Prevention rule; confirm the injection rule has expired or remove it; remove the lab endpoint from the exception profile.

---

## Lab 2: Issue exclusion vs issue exception with approver

**Objective tags:** 4.1

**Goal:** compare hiding an issue with accepting risk.

**Prerequisites:** a test issue type that recurs (for example a lab-generated informational issue); View/Edit on Issue Exclusions; Exception Management Admin and Exception Approver Admin roles (or an admin who has them); an approver email you control.

**Steps**
1. Settings > Configurations > Server Settings > **Exception Management**: add an approver (name, email) > Add New Approver.
2. Create an **issue exception** from Issues > right-click > Manage Issue > Except Issue, with an Exception End Date a few days out and a justification. Do not exceed 10 per day and keep the filter under 100,000 issues.
3. As the approver, approve it. Note the status path Pending Decision > Approved.
4. Separately create an **issue exclusion** from Settings > Exception Configuration > Issue Exclusions > + Add an Issue Exclusion Rule using one filter and **no** backward scan.
5. Generate the same issue again.

**Expected result:** with the exception, new issues are still created and show Excepted = Yes; with the exclusion, new matching issues are not saved or shown.

**Verify:** filter the Issues table by Excepted = YES; check that the exclusion rule list shows the match count.

**Cleanup:** disable the exception rule (it cannot be re-enabled or deleted); disable or delete the exclusion rule (issues already excluded by a backward scan would stay excluded, which is why you skipped the scan). Remove the lab approver if it is not needed.

---

## Lab 3: Silent-source correlation rule on metrics_view

**Objective tags:** 4.3 (ingestion) | XQL: [X1, X2, X3, X8](XQL-Examples.md)

**Goal:** alert when a source stops sending logs and see why built-in health issues are not enough.

**Prerequisites:** one low-volume test source (for example a lab Syslog sender to a Broker VM); Cortex - Analytics enabled; permission to create correlation rules.

**Steps**
1. Run X1 for the last 24 hours and note which sources return `total_event_count_sum = 0`.
2. Detection & Threat Intel > Correlation Rules > add a rule with the X1 query. Schedule hourly, query time frame 1 hour, enable issue suppression, uncheck `total_event_rate_sum`, action Generate issue, Issue Domain **Health**, severity High, Type **Ingestion**, use the preconfigured field mapping.
3. Stop the lab sender for more than an hour.
4. Observe the generated issue; open Settings > Health Issues and right-click > Investigate in XQL query.
5. Restart the sender.

**Expected result:** an Ingestion health issue appears for the stopped source; `metrics_view` shows a frozen `last_seen`.

**Verify:** X3 shows the broker events recovering; the issue stops repeating (suppression).

**Cleanup:** disable the correlation rule.

---

## Lab 4: Parsing and data model error investigation

**Objective tags:** 4.3 (parsing, normalization) | XQL: [X9, X10, X11](XQL-Examples.md)

**Goal:** locate, read and fix a parsing error.

**Prerequisites:** permission for Data Management View/Edit; a lab dataset with a user-defined parsing rule or Data Model Rule that you may break.

**Steps**
1. Edit a lab parsing or Data Model Rule copy: introduce an invalid regex, save.
2. Watch the Notification Center and the rule editor error icon.
3. Run X9, then X10 filtered on your vendor and product.
4. Read `ERROR_CATEGORY`, `ERROR_MESSAGE`, `XQL_TEXT` and `RAW_LOG`.
5. Fix the regex; save.
6. Query Management Audit Logs for the rule (Type XDM Config for Data Model Rules) to see Disabled then Enabled entries.
7. Run X11 to compare raw and target counts.

**Expected result:** Compile error reported, Data Model Rule auto-disabled, then re-enabled after the fix.

**Verify:** no new rows in `parsing_rules_errors` for the rule; counts recover.

**Cleanup:** revert the lab rule to its original text.

---

## Lab 5: Content and agent rollout plan

**Objective tags:** 4.2 (content, agent) | Study-Guide: [4.2.1](Study-Guide.md#421-content-updates), [4.2.2](Study-Guide-Part-2.md#422-xdr-agent-upgrades)

**Goal:** design and configure safe update groups.

**Prerequisites:** three endpoint groups (lab control, pilot, production) with separate Agent Settings profiles.

**Steps**
1. Profile "control": Content Rollout Immediate, Staging Content enabled.
2. Profile "pilot": Delayed 1 day. Profile "production": Delayed 2 days.
3. Settings > Configurations > General > Agent Configurations: review minor content updates and **Content bandwidth management** (20 to 10,000 Mbps). Calculate a value from your link size and agent count; record it only (do not change production).
4. In the control profile enable **Agent Auto-Upgrade** with scope **Only maintenance releases**, Rollout Delayed 7 days, a weekend schedule.
5. Manually upgrade one lab endpoint: All Endpoints > Endpoint Control > Upgrade Agent Version, then follow it in the Action Center.
6. Add the Last upgrade status, status time, failure reason and source columns to All Endpoints.

**Expected result:** status moves In Progress then Completed Successfully; Last upgrade source shows Manual Server Upgrade.

**Verify:** compare the endpoint versions and content status across the three groups; note legitimate Outdated states during the delay.

**Cleanup:** disable auto-upgrade on the lab profile if not needed; restore profile delays.

---

## Lab 6: Broker VM and XDR Collector update review

**Objective tags:** 4.2 (collector, Broker VM); 4.3 (ingestion) | XQL: [X3, X4](XQL-Examples.md)

**Goal:** know where every update control is and plan a migration.

**Prerequisites:** a lab Broker VM (any supported hypervisor) and, optionally, an XDR Collector; do not touch production brokers.

**Steps**
1. Settings > Configurations > Data Broker > Broker VMs: note version colour (orange = past version, green = latest) and Apps colours.
2. Right-click the broker > **Configure** and review Auto Upgrade (default enabled, days and time).
3. If an applet shows New version available, click it, then use **Update**; confirm status Updating then CONNECTED and a Management Audit Logs entry.
4. Run X4 for the applet to see the status history.
5. Check the image date: images downloaded before Feb 22, 2026 need the Debian 13 migration. Write the standalone steps (import configuration, reuse the old IP, shut down the old broker up to 10 minutes) and the HA steps (certificates, trusted CA, NTP, join cluster, load balancer, shut down old node).
6. Open Settings > Configurations > XDR Collectors > Configuration and record the defaults (500 parallel, any time, every day).

**Expected result:** a written migration runbook and a documented update window.

**Verify:** after any change, run X3 and confirm event counts per broker recover.

**Cleanup:** restore Auto Upgrade days or time if altered; remove lab brokers from the tenant.

---

## Lab 7: Playbook failure analysis

**Objective tags:** 4.4 (playbooks) | XQL: [X13 to X18](XQL-Examples.md)

**Goal:** find the failing task and add controlled error handling.

**Prerequisites:** a lab playbook with a script task that can fail on purpose (for example a lookup against a non-existent value), and permission to run it from a real case.

**Steps**
1. Run the playbook in the **debugger** with a mock issue and a breakpoint before the failing task. Note that tasks execute for real.
2. Run it again from a real lab case or automation rule so it is recorded.
3. Run X13, then X15 and X16 for the failing task; run X18.
4. On the task: On Error tab, set retries 2, Retry Interval 30 seconds, Error Handling **Continue on error path(s)**, and add an error path that adds a note.
5. Run again and re-query.

**Expected result:** debug runs are absent from the datasets; the real run shows `retry_count` and the error path outcome.

**Verify:** the playbook now ends with the error path taken instead of stopping.

**Cleanup:** remove the lab playbook edits and the test case.

---

## Lab 8: Integration and engine troubleshooting

**Objective tags:** 4.4 (integrations) | Study-Guide: [4.4.2](Study-Guide-Part-3.md#442-integrations-and-engines)

**Goal:** rehearse the test, debug log and engine checks.

**Prerequisites:** a lab integration instance with a deliberately wrong secret `<API_KEY>`; optionally a lab Linux engine host with NTP.

**Steps**
1. Settings > Data Sources & Integrations: run **Test** on the instance and note the error.
2. Use **Run Test & Download Debug Log**; read which server was called and the response (401 means credentials, token or API settings).
3. Open the **Troubleshooting Instances** dashboard and find the failing commands.
4. Fix the secret and retest.
5. Engine host (lab): `sudo systemctl status d1`, `sudo tail -n 100 /var/log/demisto/d1.log`; look for `bad handshake` (time sync) and ignore `d2ws` messages. If integrations fail with `ImportError`, check `systemctl status docker` and `docker run hello-world`.
6. Review Settings > Configurations > Data Broker > Engines (Status, version) and load-balancing groups.

**Expected result:** the instance Test passes after the credential fix; you can name the checks for each engine symptom.

**Verify:** `collection_auditing` or the instance status icon shows healthy.

**Cleanup:** delete the lab instance and secret; remove the lab engine if created.

---

## Lab 9: Agent triage and support file

**Objective tags:** 4.4 (agents), 4.2 (agent)

**Goal:** practise a status-first triage and collect a support file safely.

**Prerequisites:** a lab endpoint; Action Center access; the uninstall password stored in your vault (placeholder `<UNINSTALL_PASSWORD>`; never use a default value).

**Steps**
1. All Endpoints: read Endpoint Status, operational status (Protected, Partially protected, Unprotected, Local Resource Impact), Content Status and Last upgrade status.
2. Trigger **Retrieve Support File** from the endpoint page; wait for the Action Center entry.
3. Action Center > All Actions > Support File Retrieval > right-click > **Retrieve Support File Password**.
4. On the endpoint, from a command prompt with rights: `cytool checkin` and note the effect on Last check-in (Cytool list is from the supplied study sheet, not a fetched docs page).
5. Compare the narrow options for a "temporary disable": exception rule first, local Cytool disable last.

**Expected result:** a TSF and its password are available; the check-in updates.

**Verify:** the Management Audit Logs list your actions.

**Cleanup:** re-enable anything disabled; delete the TSF from your workstation.

---

## Lab 10: Capstone multi-layer outage walk-through

**Objective tags:** 4.1 to 4.4

**Goal:** apply the troubleshooting method (locate layer, use telemetry, change one thing).

**Steps (paper or tenant)**
1. Scenario: firewall logs drop, an endpoint app is blocked, playbook runs fail, an engine is offline.
2. For each symptom write: layer, first dataset or page, one hypothesis, one verification, fix, prevention (use [Troubleshooting.md](Troubleshooting.md)).
3. Run X1, X3, X9, X13 against the lab tenant and note anything abnormal.
4. Decide which exception mechanism, if any, is appropriate and justify the choice from the table in [Key-Concepts.md](Key-Concepts.md).

**Expected result:** a one-page incident note listing the narrowest actions.

**Verify:** compare with [Real-World-Scenarios.md](Real-World-Scenarios.md).

**Cleanup:** none (paper exercise); remove any lab rules created.
