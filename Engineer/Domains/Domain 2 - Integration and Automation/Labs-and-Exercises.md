[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Labs and Exercises - Domain 2

**Docs snapshot: fetched 2026-12-08.** Ten labs for a non-production (dev or lab) tenant. Safety rules for every lab:
- Use a dev or lab tenant; never test destructive tasks on production data.
- Use placeholders for secrets (`<API_KEY>`, `<HEC_TOKEN>`, `<CLIENT_SECRET>`); store real values in a vault or the Credentials store, never in notes or playbooks.
- Keep TLS verification **on** for every sender and integration. Never use "Trust any certificate (not secure)".
- Bind lab listeners to a specific interface address you own, not to all interfaces.
- If you need a container image for a helper (for example a test syslog sender), use an image from the Red Hat registry (`registry.access.redhat.com`) and run it as a non-root user.
- UI labels may differ slightly in your tenant version; confirm with the docs when in doubt. [V] = documented in fetched pages; [K] = confirm.

---

## Lab 1 - Syslog Collector with TCP octet framing

**Objectives:** 2.1 (network)
**Goal:** Receive syslog over TCP and read the collector metrics.
**Prerequisites:** A registered lab Broker VM; a sender host that can emit syslog (for example the Linux `logger` utility with TCP support) pointed at the broker IP; a port outside the reserved list [V].
**Steps:**
1. Settings -> Configurations -> Data Broker -> Broker VMs -> your broker -> APPS -> Add -> Syslog Collector [V].
2. Choose TCP, a free port, format Auto-Detect, Vendor `lab`, Product `syslog`.
3. Save. Send five short messages and one message larger than 4 KB [K for tooling].
4. Open the Metrics view and compare logs received vs sent [V].
**Expected result:** The APPS dot is green; received and sent counts match; the dataset `lab_syslog_raw` (pattern `<vendor>_<product>_raw` [V]) contains the messages.
**Verify:** `dataset = lab_syslog_raw | limit 10` in XQL Search [V pattern].
**Cleanup:** Remove the applet entry from the broker; stop the sender.
**Reflection:** What would change if the messages were over 64 KB? (Octet framing.) Why could you not edit the port later?

---

## Lab 2 - XDR Collector with a Filebeat profile

**Objectives:** 2.1 (endpoint)
**Goal:** Ship a log file from a lab Linux VM.
**Prerequisites:** Linux VM meeting requirements (dual-core, 4 GB RAM, 10 GB disk, TCP 443 to the tenant) [V]; a text log file with JSON or lines.
**Steps:**
1. Settings -> Configurations -> XDR Collectors -> Installers -> Create (Linux, DEB/RPM/SH) and install [V].
2. Create a Filebeat profile that enables at least one fileset/input pointing to your file path [V].
3. Create a Group (static) containing the VM; create a Policy (name up to 30 characters) with that group and profile [V].
4. Append lines to the log file.
**Expected result:** The collector appears under Administration; events show in `<vendor>_<product>_raw`.
**Verify:** Query the dataset; confirm no gzip files and events under 5 MB [V].
**Cleanup:** Remove the VM from the group; uninstall the collector; delete the policy/profile; delete the installer package only after uninstalling all collectors from it [V].
**Reflection:** Why does policy order matter?

---

## Lab 3 - HTTP log collector

**Objectives:** 2.1 (network/app)
**Goal:** Send JSON to the HTTP collector and interpret response codes.
**Prerequisites:** A tool that can POST over HTTPS with TLS verification enabled (for example `curl` with default verification) [K].
**Steps:**
1. Settings -> Data Sources & Integrations -> + Add New -> HTTP; format JSON, no compression; Save & Generate Token; copy the token into your secret store [V].
2. POST a small JSON record to `https://api-<tenant external URL>/logs/v1/event` with `Authorization: <API_KEY>` [V].
3. Deliberately break one thing at a time: a wrong header token, a wrong path, a malformed body.
**Expected result:** 200 for the valid call; 401 for a wrong token; 404 for a wrong URL; 500 for a wrong format (as documented) [V].
**Verify:** `dataset = <vendor>_<product>_raw | limit 10`.
**Cleanup:** Disable and delete the collector; discard the token.
**Reflection:** Which code tells you the sender is too fast? (429.)

---

## Lab 4 - Ingestion health monitoring and verification

**Objectives:** 2.1 (verification, identity, cloud)
**Goal:** Build a "no logs" rule and practise latency queries.
**Prerequisites:** Cortex - Analytics enabled [V]; at least one source from Labs 1-3.
**Steps:**
1. Run the `preset = metrics_view` zero-event query from [XQL-Examples](XQL-Examples.md) A4 [V].
2. Create a correlation rule with hourly schedule, 1-hour timeframe, issue suppression, Generate issue, Domain Health, severity High, Type Ingestion [V].
3. Stop the sender from Lab 1 for over an hour.
4. Check Settings -> Health Issues; right-click the issue -> "Investigate in XQL query" [V].
5. Run the latency queries A7 and A8 against the lab dataset [V pattern].
6. Optional: if your lab has a CSP test account, run the onboarding wizard with the smallest scope and note the Pending/Connected statuses; remember scope cannot be expanded later [V].
**Expected result:** A health issue appears; you can explain why it cannot trigger a playbook [V].
**Cleanup:** Disable the rule; remove test onboarding instances (pending ones disappear after 30 days anyway [V]).

---

## Lab 5 - Integration instance, credentials, outbound notification and engine

**Objectives:** 2.2 (messaging, SIEM, authentication)
**Goal:** Configure a safe integration instance and an outbound notification.
**Prerequisites:** A lab account for a harmless integration (a test Slack workspace); an Instance Admin for Gateway tasks.
**Steps:**
1. Create a credential at Settings -> Configurations -> Integrations -> Credentials -> New Credential (use a lab token placeholder `<API_KEY>` stored in the vault) [V].
2. Install a lab integration pack (Lab 7 steps), add an instance, switch to credentials, choose Run mode, **Test**, Save & Exit [V].
3. Intentionally enter a wrong token; click "Run Test & Download Debug Log" and read the 401 handling [V].
4. Add the Slack external application using the link provided in Cortex [V].
5. Optional: set up a Splunk test HEC; first create the Gateway egress (FQDN only), then Add Application -> Splunk [V].
6. Optional: on a lab Linux host, install an engine with the Shell installer; confirm `systemctl status docker`; set the instance "Run on" to the engine [V].
**Expected result:** Test passes with the right token; a Slack notification arrives; the engine runs the instance.
**Verify:** Troubleshooting Instances dashboard shows the instance; logs under `/var/log/demisto` on the engine [V].
**Cleanup:** Disable instances; revoke tokens; delete the Slack app and egress entry; delete the engine.

---

## Lab 6 - Threat intelligence feed and delta job

**Objectives:** 2.2 (threat intelligence feeds)
**Goal:** Trigger a playbook from a feed change.
**Prerequisites:** TIM entitlement [V]; a free, public feed pack or a TAXII lab source.
**Steps:**
1. Install the feed pack; Settings -> Data Sources & Integrations -> Add Instance; set URL, fetch interval, source reliability, verdict and expiration method; keep "Trust any certificate (not secure)" unchecked [V].
2. Create a small playbook that posts a note and ends with `closeInvestigation` [V].
3. Investigation & Response -> Automation -> Jobs -> New Job -> Triggered by delta in feed; choose the feed; select the playbook [V].
4. Wait for the first fetch (job should not run); after the next change, observe the run; try "Reset last seen" [V].
**Expected result:** First fetch does not trigger; a later change does; the job completes rather than staying "Running".
**Cleanup:** Disable job, feed instance and playbook.

---

## Lab 7 - Marketplace install, update, revert and remote repository

**Objectives:** 2.3
**Goal:** Practise pack lifecycle on a dev tenant.
**Prerequisites:** Dev tenant (push). For the repository part: an empty private Git repository and a branch [V].
**Steps:**
1. Settings -> Configurations -> Marketplace -> Browse; open a small pack; read Details, Content, Dependencies, Version History [V].
2. Install it (Cart -> Install), then **Refresh content** [V].
3. Duplicate one playbook from the pack and edit the copy; detach another and note the lock/detach behaviour [V].
4. If an older version exists, use Version History -> Revert to this version and read the Cart summary before confirming (note what would be deleted) [V]. Cancel if it affects needed content.
5. Settings -> Configurations -> Remote Repository Content -> User-Defined Content: connect the empty Git branch and push your duplicated playbook [V].
**Expected result:** The pack works after Refresh; the duplicate survives updates; push succeeds from the dev tenant.
**Cleanup:** Delete the test pack (this removes all content including custom [V]), disconnect the repository.

---

## Lab 8 - Plan and build a playbook with automation rule and error handling

**Objectives:** 2.4.1, 2.4.2
**Goal:** Plan, build and trigger a safe playbook.
**Prerequisites:** Permissions: Scripts and Playbooks enabled; Edit Public Playbooks if adopting system playbooks [V].
**Steps:**
1. On paper write the plan: what to automate, manual decisions, time-sensitivity, remediation condition [V].
2. Create a playbook: header task, a standard task running a harmless command, a conditional task, an Ask task and a sub-playbook; leave Triggers empty at first [V].
3. On the standard task set Error Handling to Continue on error path; set retries (2) and interval; add a task using `GetErrorsFromEntry` on the error path [V].
4. Create an automation rule: WHEN issue is created, condition on a lab issue type, action the playbook, priority Medium [V].
5. Generate a test issue (lab alert) and watch the run.
**Expected result:** The rule fires once on creation; the playbook follows the error path when forced to fail.
**Verify:** After the run, query `playbook_runs` (C1/C2 in XQL-Examples).
**Cleanup:** Disable the rule and playbook.

---

## Lab 9 - Customize data: filters, transformers, extend context, lists

**Objectives:** 2.4.3
**Goal:** Shape data without scripts.
**Steps:**
1. Run a command with `raw-response=true` and inspect the raw JSON in context [V].
2. Open the context button on a task input -> Filters and Transformers; add a Get, Filter (use `in` and `ignore-case`) and Transformer; click Test [V].
3. Configure Extend Context on the Advanced tab to store a named key [V].
4. Create a list; reference it as `${lists.<name>}`; restrict access to the roles that need it [V].
5. Set Indicator Extraction to None and then Inline on one task; compare behaviour [V].
**Expected result:** The task input resolves to the intended value; the list changes behaviour without editing the playbook.
**Cleanup:** Delete the test list and revert the playbook via version history [V].

---

## Lab 10 - Debug and monitor

**Objectives:** 2.4.4
**Goal:** Use the debugger and XQL datasets.
**Prerequisites:** The playbook from Lab 8 plus real production-like runs (debug-mode runs are excluded from datasets [V]).
**Steps:**
1. Open the debugger with a New Mock Issue; add a breakpoint before the conditional task; override one input (plain text) and skip one task [V].
2. Run; at the breakpoint choose "Run automation now"; confirm tasks execute for real [V].
3. Switch to Existing Issue; notice breakpoints, skips and overrides apply only to your session [V].
4. After a normal (non-debug) run, execute XQL queries C1, C3, C5 and C6 from [XQL-Examples](XQL-Examples.md) [V].
5. Run `!getInvPlaybookMetaData incidentId=<id> minSize=<n>` in the Case War Room for the run [V].
**Expected result:** You can separate waiting time (`duration`) from active time (`net_duration`) and explain why debug runs are absent from datasets.
**Cleanup:** Stop the debug session (resets context); remove breakpoints and overrides; revert any real changes made by tasks.

Related: [Configuration-Tasks](Configuration-Tasks.md) | [Troubleshooting](Troubleshooting.md) | [Objective-Mapping](Objective-Mapping.md)
