[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](../Questions/Easy-Questions.md)

# Hard Questions - Domain 2: Integration and Automation

Original practice items, not official exam questions. 14 multi-factor scenarios using BEST / FIRST / MOST appropriate phrasing. Answers, explanations and traps are shown under each question. Docs snapshot: fetched 2026-12-08. Other banks: [Easy](Easy-Questions.md) | [Medium](Medium-Questions.md).

## Objective 2.1 Onboard data sources

### D2-H01 Syslog design for mixed large and sensitive logs
**Detailed scenario:**
A retailer is onboarding 300 branch network devices to a Broker VM pair. Observations from the pilot on a single Broker VM:
- Devices in group A send plain syslog over UDP 514 and occasionally include stack dumps; the raw dataset shows rows ending abruptly near 4,096 bytes.
- Devices in group B send TCP syslog with newline delimiters; the sender log shows "connection reset by peer" whenever a diagnostic message exceeds roughly 70 KB, and those messages are missing.
- Group C carries management-plane logs that security requires to be encrypted in transit, with server authentication by the collector.
- The pilot Syslog Collector was created on port 5514/UDP and the team now wants to "just edit it to TCP".
- Aggregate volume is about 20,000 logs per second.
Which design is the BEST fit for all three groups?

A. Keep UDP for all groups, raise the sender MTU, and edit the pilot collector to TCP later if needed
B. Create new Syslog Collector entries: TCP with octet framing for groups A and B, Secure TCP (PEM server certificate and key, TLS 1.2) for group C, using ports outside the reserved list; do not try to edit the immutable port/protocol of the pilot entry
C. Edit the pilot entry to TCP with newline framing and increase the Broker VM memory
D. Move all three groups to the HTTP log collector because it supports up to 80,000 events per second

**Correct answer: B**
**Explanation:** UDP truncates at 4 KB; newline-delimited TCP drops messages larger than 64 KB and closes the connection; octet framing has no explicit limit. Secure TCP provides encryption with a server certificate and key. Port and protocol cannot be changed after the collector is configured, so new entries are needed. 20,000 lps is well within the 90,000 lps recommended capacity. [V]
**Why the other options are wrong:**
- A: MTU is irrelevant to the 4 KB read buffer; the pilot entry's protocol cannot be edited.
- C: Newline framing would continue to drop messages above 64 KB; memory does not change that limit, and editing is not possible.
- D: HTTP collector requires senders to POST over HTTPS with a token; network devices send syslog and would need a translator, which is not required.
**Related objective:** 2.1 Onboard data sources (network)
**Documentation reference:** Activate Syslog Collector
**Exam tip:** Convert each symptom into a documented limit (4 KB, 64 KB, immutable port/protocol) before reading the options.
**Common pitfall:** Treating the protocol as editable; the exam expects "create a new collector entry".

### D2-H02 CSP onboarding with exclusions
**Detailed scenario:**
A security engineer onboards an AWS Organization using the CSP wizard with Cloud scan. Management wants to exclude a sandbox OU from monitoring.
- The wizard was set to Organization scope with an exclude filter for the sandbox OU.
- After deployment, the AWS team notices StackSet instances still created IAM roles in the sandbox accounts.
- A second request arrives: add 25 accounts from a newly acquired organization into the same instance.
- Audit log collection is still configured as Automated for the organization.
- The instance status shows Connected, yet the asset inventory for several accounts is empty after two hours.
What is the BEST explanation and action?

A. The exclude filter should have removed all roles; delete the instance and expect the roles to be removed automatically
B. Convert the instance to Outpost scan so that scope can be edited
C. Wait 30 days, after which the scope can be expanded and the exclusion enforced
D. Exclusions do not remove roles already deployed by the StackSet and do not affect audit log collection; limit deployment with the `DeploymentTargetOUs` parameter, onboard the new organization through a new instance because scope cannot be expanded, and allow time for discovery since Connected does not mean discovery is complete

**Correct answer: D**
**Explanation:** The documentation states that exclusions do not remove deployed roles (the AWS StackSet still deploys roles and `DeploymentTargetOUs` limits this) and that audit log collection is unaffected. Scope cannot be expanded after deployment, and Connected status does not mean discovery is complete. [V]
**Why the other options are wrong:**
- A: Roles are not removed by exclusions, and deleting the instance does not automatically clean up roles deployed in the CSP [K for cleanup details].
- B: Outpost scan is a scan mode, with one outpost per account; it does not provide scope editing.
- C: Thirty days is the pending instance lifetime, not a scope expansion mechanism.
**Related objective:** 2.1 Onboard data sources (cloud)
**Documentation reference:** Cloud service provider (CSP) onboarding
**Exam tip:** Match each observation to a documented caveat; here there are three (exclusions, scope, Connected).
**Common pitfall:** Assuming "exclude" is a security boundary for role deployment and audit logs.

### D2-H03 Windows event collection and detection gaps
**Detailed scenario:**
A Windows administrator onboards domain controllers through the Windows Event Collector on a Broker VM cluster.
- The WEC applet was created and the Subscription Manager URL pushed through a GPO.
- Events from DCs arrive in `microsoft_windows_raw`, but identity-related detections never fire.
- During cleanup, an engineer removed the default Palo Alto Networks predefined Security event collector from the applet configuration.
- A separate server group reports no events; the WEF client certificate was installed only on the first WEF server and Windows Remote Management is set to manual.
- The Broker VM cluster uses a single DNS name registered for a load balancer.
- The WEF certificate will expire in 21 days and nobody has seen a notice.
Which action set is the MOST appropriate?

A. Use Restore to Default to bring back the predefined Security collector, install the certificate on every WEF server (Local Machine), set Windows Remote Management to automatic, add Network Service to Event Log Readers, and plan certificate renewal because expiry notifications began 30 days before expiry
B. Replace WEC with the Syslog Collector on UDP and disable Security logging
C. Create a second Broker VM cluster and move DNS to an IP address
D. Switch the minimum TLS version to 1.0 to widen compatibility

**Correct answer: A**
**Explanation:** Removing the Security collector breaks detection, and Restore to Default restores it. The certificate must be installed on every WEF server, WinRM set to automatic, Network Service added to Event Log Readers, and audit policies enabled on DCs. Expiry notifications begin 30 days before expiry and arrive daily, so a notice should already exist and renewal should follow the documented procedure. The FQDN pointing to a load balancer is the documented HA pattern. [V]
**Why the other options are wrong:**
- B: Disabling Security logging removes the data that detections need; UDP syslog is unrelated to WEF.
- C: The FQDN to a load balancer is the documented approach; an IP address would not satisfy the DNS FQDN requirement.
- D: Lowering minimum TLS reduces security and does not solve the missing collector or certificate placement.
**Related objective:** 2.1 Onboard data sources (endpoint)
**Documentation reference:** Activate Windows Event Collector; Renew WEC certificates
**Exam tip:** Look for the answer that fixes every listed symptom, not just the loudest one.
**Common pitfall:** Forgetting that WEC controls querying only; audit policies must still be enabled on the DCs.

### D2-H04 Identity source choice on a new tenant
**Detailed scenario:**
A tenant was onboarded in September 2026. The identity team wants Okta log collection and Microsoft Entra ID posture data.
- The documentation page for Okta mentions a standard data collector labelled "Okta (Deprecated)", a content pack route for tenants onboarded before 2026-07-26, and a connector.
- Marketplace search hides several Palo Alto Networks-managed standalone integrations that were consolidated into connectors.
- Entra ID requires Tenant ID, Client ID and Client Secret from an app registration using Graph API.
- An engineer proposes installing the Okta v2 content pack because a colleague's older tenant used it.
- The security team forbids storing the Entra client secret in a ticket.
Which approach is BEST?

A. Install the deprecated Okta standard collector because it is the fastest to configure
B. Use the Okta Event Collector content pack, because content packs are always supported on every tenant
C. Use the Okta and Microsoft Entra ID connectors in the unified wizard, supplying the Entra values from a vault entry (for example `<CLIENT_SECRET>` kept in the Credentials store or an external vault)
D. Use the HTTP log collector for Okta and the Syslog Collector for Entra ID

**Correct answer: C**
**Explanation:** Tenants onboarded after July 26, 2026 are connector-first and consolidated standalone integrations are hidden. The Okta standard collector is deprecated, and the content pack route is described for tenants onboarded before that date. Entra connector needs Tenant ID, Client ID and Client Secret and supports Identity Posture and Security Posture capabilities. Credentials can be stored in the vault or an external vault. [V]
**Why the other options are wrong:**
- A: The standard collector is labelled deprecated.
- B: The content pack route is the older tenant path; the packs may be hidden on connector-first tenants.
- D: HTTP and Syslog collectors do not provide the Entra posture capability and add unnecessary custom plumbing.
**Related objective:** 2.1 Onboard data sources (identity)
**Documentation reference:** Okta; Microsoft Entra ID; Connectors
**Exam tip:** Check the onboarding date and the word "deprecated" before choosing a method.
**Common pitfall:** Choosing what worked on an older tenant.

### D2-H05 Silent source and playbook automation
**Detailed scenario:**
The SOC wants any data source that goes silent to be remediated automatically.
- A correlation rule built from `preset = metrics_view` with `total_event_count_sum = 0` runs hourly and generates Ingestion health issues with Domain Health, severity High.
- The built-in monitoring is marked BETA and requires Cortex - Analytics.
- An automation rule is created for severity High issues to run a "restart collector" playbook; it never fires.
- One firewall shows gaps in `panw_ngfw_traffic_raw`, yet `data_freshness_median` looks normal, and the sender confirms it was offline for 40 minutes then flushed a buffer.
- A second source shows `_insert_time - _time` of 25 minutes for every event, with no gaps in counts.
What is the BEST interpretation and plan?

A. Change the automation rule priority to Critical so that health issues run first
B. Add `closeInvestigation` to the playbook so health issues are accepted
C. Disable the BETA monitoring and rely on `data_freshness_max_delay` as an exact delay value
D. Health issues are not dispatched into cases, so they cannot trigger playbooks; alert through another path (for example a scheduled query or notification), and use latency queries on the raw dataset (`timestamp_diff(_insert_time, _time, "SECOND")`) to separate lag from loss

**Correct answer: D**
**Explanation:** Health issues generated by this monitoring are not dispatched into cases and cannot trigger playbooks. The monitoring does not distinguish lag from loss; latency should be measured on the raw dataset with `_insert_time - _time`. Freshness metrics are bucketed estimates, not exact delays, and `data_freshness_max_delay` is a bucket. [V]
**Why the other options are wrong:**
- A: Priority affects queue order for rules that run; it does not make health issues eligible.
- B: `closeInvestigation` ends job-run playbooks; it does not alter issue dispatch.
- C: `data_freshness_max_delay` is the highest bucket, not an exact delay, and disabling the monitoring removes the signal.
**Related objective:** 2.1 Onboard data sources (verification)
**Documentation reference:** Monitor data ingestion health; Understanding data freshness metrics vs ingestion latency
**Exam tip:** "Automate remediation of health issues" is a known impossibility in the docs; find the alternative.
**Common pitfall:** Treating freshness buckets as exact numbers.

## Objective 2.2 Configure automation and feed integrations

### D2-H06 Messaging channels on a connector-first tenant
**Detailed scenario:**
A new connector-first tenant must send case notifications to Slack and enable analysts to use Microsoft Teams in playbooks.
- The administrator found Slack in the Slack Marketplace and installed the app there.
- The connectors page lists Microsoft Teams among Marketplace integrations that stay outside connectors, along with others such as Zoom and TAXII Feed.
- A previous attempt to forward notifications to Slack failed after authorisation.
- Security forbids disabling certificate validation for any integration.
- A Splunk team also wants the same notifications and has not set up Cortex Gateway egress.
Which plan is MOST appropriate?

A. Keep the Slack Marketplace app and enable "Trust any certificate (not secure)" for Slack and Teams
B. Install Teams through a connector and Slack through an XDR Collector
C. Add the Slack external application using the installation link from Cortex and configure notification forwarding; install Microsoft Teams from Marketplace as a standalone integration; leave Splunk until egress is configured in Cortex Gateway
D. Use a feed-delta job for both Slack and Teams notifications

**Correct answer: C**
**Explanation:** Slack outbound must be installed only through the Cortex link. Microsoft Teams remains a standalone Marketplace integration. Splunk requires Cortex Gateway egress first. [V]
**Why the other options are wrong:**
- A: Slack must not be installed from the Slack Marketplace, and disabling certificate validation is forbidden.
- B: Teams is not covered by connectors; XDR Collectors are for logs.
- D: Jobs trigger playbooks; they do not install integrations.
**Related objective:** 2.2 (messaging)
**Documentation reference:** Integrate Slack for outbound notifications; Connectors
**Exam tip:** "Stays outside connectors" in the docs is a recurring clue.
**Common pitfall:** Applying the connector-first rule to Teams.


### D2-H07 Forwarding to a SIEM
**Detailed scenario:**
The SIEM team asks for two forwarding paths from the tenant.
- Path 1: a Splunk HEC endpoint at `https://hec.example.com:8088/services/collector`.
- Path 2: a syslog receiver in a DMZ that validates certificates and sits behind a strict firewall.
- An administrator entered the full HEC URL (scheme, port and path) as the Flow egress path in Cortex Gateway; Verify on the Splunk application fails.
- The Syslog external application was created with protocol UDP; the receiver cannot see the packets and the security team requires certificate validation.
- The DMZ firewall allows only the documented regional forwarding IPs.
- The administrator who created the egress entry holds a Standard analyst role, not Account Admin or Instance Admin.
Which corrective set is BEST?

A. Re-enter the full URL, switch the syslog application to UDP with a larger buffer, and ask the analyst to retry
B. Have an Account Admin or Instance Admin configure the egress with Flow = Splunk and the FQDN only (no scheme, port or path), keep HEC over HTTPS with `<HEC_TOKEN>`, and use TCP+SSL for the syslog receiver while allowing the documented regional forwarding IPs
C. Use plain TCP for the syslog receiver and open the DMZ firewall to any source
D. Skip egress and change the HEC URL to HTTP to avoid certificate issues

**Correct answer: B**
**Explanation:** Splunk egress must be configured in Cortex Gateway by an Account Admin or Instance Admin with Flow = Splunk and the FQDN only. The HEC URL must be HTTPS. The Syslog receiver supports TCP, UDP and TCP+SSL, and TCP+SSL validates the certificate. The receiver side must allow the documented per-region forwarding IPs. [V]
**Why the other options are wrong:**
- A: The egress path must be an FQDN only, UDP does not validate certificates, and only the two admin roles can configure egress.
- C: Plain TCP does not meet the validation requirement and opening the firewall to any source violates the stated constraint.
- D: HEC must be HTTPS and Verify fails without egress.
**Related objective:** 2.2 (SIEM)
**Documentation reference:** Forward notifications to Splunk; Integrate a Syslog receiver
**Exam tip:** Convert each constraint (role, FQDN format, certificate validation, firewall) into a one-line requirement and check each option against all of them.
**Common pitfall:** Solving only the first symptom and ignoring the role requirement.

### D2-H08 Instance 401 and rate limiting
**Detailed scenario:**
A ticketing integration instance is configured with a service account and runs on the tenant.
- Test fails with HTTP 401 after a password rotation at the vendor.
- The credential object in the Credentials store still holds the old password.
- After the password is updated and the instance saved, the engineer disables the instance for a week for maintenance. Re-enabling it causes thousands of old tickets to appear as new issues.
- Another instance of the same vendor logs persistent 429 rate limiting from the shared egress IP.
- An engineer proposes enabling "Trust any certificate (not secure)" to "make the errors go away".
- A DEB-installed engine exists on a Linux host; integration logs on it show "ImportError" and "python executable not found".
What set of actions is MOST appropriate?

A. Enable "Trust any certificate (not secure)" and increase the fetch interval to zero
B. Recreate the credential as a certificate and run all instances on a load-balancing group as long-running integrations
C. Delete the instance and the engine, then reinstall both without changing anything
D. Update the stored credential, test with Run Test & Download Debug Log, use Reset the "last run" timestamp before re-enabling the instance, run the rate-limited instance on the engine, and on the engine ensure Docker or Podman is working with `"python.engine.docker": true` in `/usr/local/demisto/d1.conf` then restart `d1`

**Correct answer: D**
**Explanation:** A 401 points to invalid credentials, expired tokens or incorrect API settings; the Test and debug log confirm. Disabling and re-enabling an instance causes it to remember the last run and pull the backlog unless the "last run" timestamp is reset. Persistent rate limits are addressed by running on an engine to change the egress source. Engine errors such as "ImportError" and "python executable not found" mean Docker is not being used; setting `python.engine.docker` to true and restarting `d1` is the documented fix. [V]
**Why the other options are wrong:**
- A: Certificate trust is unrelated to 401 or 429 and is never appropriate in production; a zero interval would worsen rate limiting.
- B: Long-running integrations should not run on load-balancing groups, and changing the credential type does not address the listed symptoms.
- C: Recreating everything unchanged repeats the same failures.
**Related objective:** 2.2 (authentication, integrations, engines)
**Documentation reference:** Troubleshoot integrations; Fetch issues from an integration instance; Troubleshoot engines
**Exam tip:** Map each log excerpt to its documented cause: 401, backlog, 429, ImportError.
**Common pitfall:** Fixing credentials but forgetting last-run behaviour on re-enable.

### D2-H09 Feed expiry, delta job and engine
**Detailed scenario:**
The SOC runs two feeds that both supply the same IP indicators.
- Feed X: source reliability A, expiry method Time Interval (7 days).
- Feed Y: source reliability C, expiry method Never Expire.
- Analysts observe that overlapping indicators expire after 7 days. One analyst wants to disable Feed X for a week and expects Y's Never Expire to apply immediately.
- A feed-delta job on Feed X was created and its notification playbook shows "Running" for hours in the job list.
- The job did not run at all right after the feed was first configured.
- The MITRE ATT&CK feed instance fails with per-IP rate limits and is on the tenant.
Which analysis is BEST?

A. Reliability is irrelevant; Never Expire always wins and the job is broken beyond repair
B. Feed Y governs because its expiry is longer; the job needs a cron schedule; MITRE must be disabled
C. The highest-reliability feed determines expiry, so Feed X governs; if Feed X is disabled, expiry reverts to the indicator type policy, not necessarily Y's setting; the job stayed Running because the playbook lacks `closeInvestigation`; the first fetch does not trigger a delta job; run the MITRE instance on an engine
D. Expiry follows the most recently created feed; the job runs every hour regardless of change; MITRE needs "Trust any certificate (not secure)"

**Correct answer: C**
**Explanation:** The feed with the highest reliability determines expiry; if a feed is disabled, expiry reverts to the indicator type. Playbooks run by jobs must end with `closeInvestigation` or the job stays Running. A feed-delta job runs only when an indicator changes and not on the initial fetch. Whois and MITRE ATT&CK have strict per-IP rate limits and should run on an engine. [V]
**Why the other options are wrong:**
- A: Reliability decides precedence; the job is fixable.
- B: Length of expiry does not decide precedence, and feed-delta jobs do not use cron.
- D: Creation date is not the criterion, delta jobs are change-driven, and certificate trust is not a rate-limit fix.
**Related objective:** 2.2 (threat intelligence feeds)
**Documentation reference:** Configure threat intelligence feed integrations; Create a job triggered by a delta in a feed
**Exam tip:** Four clues, four documented rules; verify each option against all four.
**Common pitfall:** Assuming "disable the feed" simply hands precedence to the next feed.

## Objective 2.3 Implement and maintain Marketplace content packs

### D2-H10 Promoting a customised pack to production
**Detailed scenario:**
A bank customises the ServiceNow content pack on a dev tenant and must promote it.
- The dev tenant is the push tenant; production is a pull tenant using a private Git repository.
- On enabling production the team receives an error because the Git branch already contains files.
- The customisation includes a detached playbook, two scripts, a dashboard and a correlation rule.
- Another engineer wants to install the newest pack version directly on production to "pick up the fix".
- An earlier attempt to switch the repository type from built-in to private removed version history.
- Last week a revert on dev removed a detached playbook that used the pack's other scripts.
Which plan is the BEST?

A. Use an empty branch (or overwrite the tenant from the repository), push the custom playbooks and scripts from dev, pull on production, export the dashboard and correlation rule separately, do not install or update packs on the pull tenant, select "Existing content on your tenant" when switching repository types, and avoid relying on revert as a backup of detached content
B. Install the pack on production directly, push the dashboard and correlation rule through the repository, and revert on dev again to restore the playbook
C. Delete the pack on dev to rebuild it cleanly because deletion is reversible, then force-push over the branch
D. Convert production into a second push tenant so both can use Marketplace

**Correct answer: A**
**Explanation:** A non-empty branch causes an error when enabling a tenant; use an empty branch or overwrite the tenant from the repository. Pull tenants cannot download, install, edit or update system content; only one push tenant exists per cluster. Dashboards and correlation rules are not supported by push/pull. Switching repository types can remove version history unless "Existing content on your tenant" is selected. Revert deletes items absent from the target version, including detached playbooks. [V]
**Why the other options are wrong:**
- B: Production is a pull tenant and cannot install packs; dashboards and correlation rules are unsupported by push/pull; revert would not restore a detached playbook.
- C: Deleting a pack removes all content including customised content and cannot be restored.
- D: Only one push tenant per cluster is allowed.
**Related objective:** 2.3
**Documentation reference:** Push and pull content; Remote repository troubleshooting; Manage content packs
**Exam tip:** Collect each documented rule from the scenario before looking at the options.
**Common pitfall:** Treating production as able to use Marketplace.

## Objective 2.4.1 Plan

### D2-H11 Automation rule design and exclusion
**Detailed scenario:**
A SOC lead wants a containment playbook (disable user, isolate host) to run for identity issues automatically, excluding executives.
- Rule R1 (catch-all for Medium and above) is above R2 (identity-specific); identity issues run R1's generic playbook.
- Some identity issues are created at Low severity by analytics rules and tagged Identity.
- A teammate expects R2 to re-run when an issue is escalated from Medium to High after creation.
- The containment playbook is run by a scheduled job for stale issues as well; a manual run is started during a major incident.
- Executive accounts must never be disabled automatically, even by a playbook task, a Quick Action or the CLI.
- The playbook author lacks Viewer access to the containment playbook.
Which approach is MOST appropriate?

A. Raise R1's execution priority to Critical so that R2 is never evaluated
B. Place R2 above R1 and ensure the rule owner has at least Viewer access to the playbook; rely on Low-severity Analytics issues tagged Identity or Cloud being eligible; use the Automation Exclusion Center (policies can be enabled or disabled, with audited `override-policy` use) and a restricted list of protected users; remember rules fire only on initial ingestion and that jobs and manual runs bypass the priority queue
C. Add new exclusion policies for executives and edit the affected commands in the Exclusion Center
D. Rely on the rule re-firing on escalation and use Quiet Mode to protect executives

**Correct answer: B**
**Explanation:** Rules are evaluated in order and the first match runs, and only on initial ingestion. Rules apply to Medium and above plus Low-severity Analytics and ABIOC issues tagged Identity or Cloud. Pick only playbooks for which the owner has at least Viewer access. The Exclusion Center protects assets across playbook tasks, Quick Actions, agent actions and the CLI; policies can be enabled or disabled but not added or removed, and overrides use `override-policy` and are audited. Lists default to all users read/edit, so restrict them. Manual runs and jobs bypass the priority queue. [V]
**Why the other options are wrong:**
- A: Priority controls queue order, not rule matching.
- C: Policies cannot be added or removed and affected commands cannot be edited.
- D: Rules do not re-fire on escalation, and Quiet Mode controls storage, not protection.
**Related objective:** 2.4.1 Plan
**Documentation reference:** Create an automation rule; Automation Exclusion Center
**Exam tip:** Break the scenario into trigger, ordering, permissions, protection and bypass paths.
**Common pitfall:** Believing priority overrides rule order.

## Objective 2.4.2 Playbook tasks

### D2-H12 Task design with loops and error handling
**Detailed scenario:**
A phishing playbook enriches URLs from an email.
- The sub-playbook "URL Enrichment" is called once with an array of 40 URLs and runs once with the whole array, producing a merged blob.
- A command task intermittently returns 502 from an integration; an engineer wants two retries and then a manual review.
- A Data collection task sends a survey email; the mail server returned a delivery error and the retry settings did not resend it.
- A built-in loop on another sub-playbook ran 100 iterations and stopped.
- The playbook has 62 tasks and is hard to follow.
Which design change set is the BEST?

A. Enable Quiet Mode so arrays are processed individually
B. Replace the sub-playbook with an Ask task
C. Increase the loop maximum to 10,000 and keep the single large playbook
D. Configure a For each input loop on the sub-playbook call, use Continue on error path with retries on the On Error tab leading to a manual task, add logic to detect and handle data collection email failures because retries do not cover them, set a proper Exit when condition (the default maximum is 100), and split the playbook into sub-playbooks because it exceeds about 30 tasks

**Correct answer: D**
**Explanation:** Without a loop, an array passed to a sub-playbook runs once with the whole array. Script tasks support Stop, Continue and Continue on error path with retries on the On Error tab. Retries do not cover Data collection email delivery errors. The default maximum number of loops is 100 and an exit condition should be defined. Large playbooks (over 30 tasks) should be split into sub-playbooks. [V]
**Why the other options are wrong:**
- A: Quiet Mode affects storage and indexing, not iteration.
- B: Ask asks one question and does not enrich URLs.
- C: Raising the maximum hides a missing exit condition and ignores the guidance to split large playbooks.
**Related objective:** 2.4.2 Playbook tasks
**Documentation reference:** Add sub-playbooks; Configure a sub-playbook loop; Configure script error handling in a playbook; Best practices for playbooks
**Exam tip:** Count the documented behaviours in the stem; the best answer usually addresses each.
**Common pitfall:** Expecting retries to resend survey emails.

## Objective 2.4.3 Customize

### D2-H13 Customisation without breaking maintainability
**Detailed scenario:**
An engineer must adapt an adopted system playbook that the tenant locked.
- The playbook needs the first public IP from an alert, and the list of internal subnets changes monthly.
- The raw command response is large and the engineer proposes writing a script to flatten it.
- The task Advanced tab shows Indicator Extraction mode None, and extraction is requested for every task "just in case".
- Two parallel tasks both run `Set` on the same context key, and sometimes the value is missing.
- The engineer also wants to use a transformer inside the debugger input override.
Which approach is MOST appropriate?

A. Edit the locked playbook in place, hard-code the subnets, and extract indicators in every task
B. Always write a Python script, and put the subnet list in the playbook description
C. Duplicate the playbook (or detach consciously and track it), use Filters and Transformers (Get, Filter with `in`/`ignore-case`, Transformer) with Test, run the command with `raw-response=true` before Extend Context, store subnets in a restricted list read as `${lists.<name>}`, enable extraction only where needed, avoid parallel Set tasks on the same key, and use plain-text input overrides in the debugger
D. Delete the pack and rebuild the playbook from scratch with Quiet Mode

**Correct answer: C**
**Explanation:** Adopted system playbooks are locked; duplicate (custom copy) or edit/detach, noting a detached playbook gets no updates and re-attaching overwrites edits. Filters and transformers shape data without scripts; run with `raw-response=true` before Extend Context. Lists are accessed as `${lists.<name>}` and default to all users read/edit, so restrict them. Extract indicators only when needed. Avoid running multiple `Set` tasks on the same key concurrently. Filters and transformers cannot be used in debugger overrides. [V]
**Why the other options are wrong:**
- A: Locked content cannot be edited in place; hard-coding and blanket extraction are poor practice.
- B: Scripts are not needed for simple shaping and a description is not a data store.
- D: Deleting a pack removes all content and cannot be restored.
**Related objective:** 2.4.3 Customize
**Documentation reference:** Customize your playbook; Filter and transform data; Extend context; Lists; Best practices for playbooks
**Exam tip:** Prefer built-in shaping tools over scripts, and lists over hard-coding.
**Common pitfall:** Using transformers inside debugger overrides.

## Objective 2.4.4 Debug

### D2-H14 Slow playbook and missing data
**Detailed scenario:**
Analysts report that a containment playbook "takes hours". An engineer investigates.
- A `playbook_runs` query for the playbook shows `net_duration` in the low thousands (milliseconds) while the run started and finished hours apart.
- A `playbook_tasks` query sorted by `duration` shows an Ask task at the top with a multi-hour value.
- The engineer's earlier debugger test runs do not appear in either dataset.
- A teammate searches `playbook_runs` for `playbook_status = "running"` to find in-flight runs and finds nothing.
- An example documentation query labels its average `avg_ms` while the field table describes `run_time` in seconds.
- The engineer considers rewriting scripts to be faster.
What is the BEST conclusion and next step?

A. The delay is manual waiting time: `duration` includes manual waits while `net_duration` excludes them; debug and Playground runs and in-flight runs are not in the datasets by design; confirm the time unit on your tenant before quoting numbers; address the manual step (reminders, SLAs) instead of rewriting scripts
B. The scripts are slow; rewrite them and enable Quiet Mode to speed them up
C. The datasets are broken because debug runs are missing and "running" never appears
D. Switch to `scripts_and_commands_metrics` because `playbook_tasks` cannot show task time

**Correct answer: A**
**Explanation:** `duration` in `playbook_tasks` includes manual waiting time, while `net_duration` excludes waiting. The datasets exclude Playground and debug-mode runs, and statuses cannot be "running" because the data is written after the run finishes. The docs example label `avg_ms` conflicts with the field description in seconds, so confirm the unit in your tenant. [V; unit caveat K]
**Why the other options are wrong:**
- B: The data shows waiting time, not slow scripts, and Quiet Mode does not speed execution.
- C: Absence of debug runs and "running" status is documented behaviour.
- D: `playbook_tasks` shows task `duration`; `scripts_and_commands_metrics` covers commands and scripts, not manual waits.
**Related objective:** 2.4.4 Debug
**Documentation reference:** Monitor and troubleshoot playbook automations with XQL datasets; Troubleshoot playbook performance
**Exam tip:** Whenever a time field is large, ask whether it includes human waiting.
**Common pitfall:** Optimising code when the delay is a manual task.

Related: [Exam-Tips](../Exam-Tips.md) | [Knowledge-Check](../Knowledge-Check.md)
