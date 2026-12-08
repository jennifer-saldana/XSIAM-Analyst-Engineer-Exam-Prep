[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](../Questions/Easy-Questions.md)

# Medium Questions - Domain 2: Integration and Automation

Original practice items, not official exam questions. 16 scenario-based questions. Answers are shown under each question. Docs snapshot: fetched 2026-12-08. Other banks: [Easy](Easy-Questions.md) | [Hard](Hard-Questions.md).

## Objective 2.1 Onboard data sources

### D2-M01 XDR Collector shows no events
**Scenario:** An engineer installs an XDR Collector on a Linux web server and assigns a Filebeat profile through a policy. The collector appears in Administration, but the expected `<vendor>_<product>_raw` dataset stays empty. The application writes compressed `.gz` rotated logs and the profile has no fileset enabled.

A. Restart the tenant and regenerate the installer
B. Enable at least one fileset in the profile and point it at uncompressed log files
C. Move the collector to another managing server
D. Switch the machine to a Syslog Collector applet on the same host

**Correct answer: B**
**Detailed explanation:** Filebeat profiles need at least one fileset enabled, and gzip-compressed files are unsupported. Fixing the profile and the file selection allows data to flow into the `<vendor>_<product>_raw` dataset. [V]
**Why the other options are wrong:**
- A: Regenerating the installer does nothing for a profile that collects nothing.
- C: Collectors cannot be moved between managing servers (uninstall and reinstall), and that is not the problem here.
- D: The Syslog Collector is an applet on a Broker VM, not a host-resident log file shipper.
**Related objective:** 2.1 Onboard data sources (endpoint)
**Documentation reference:** XDR Collector profiles; Apply profiles to collection machine policies

### D2-M02 Syslog received vs sent
**Scenario:** After deploying a Syslog Collector on a Broker VM, the Metrics tab shows "logs received" steadily increasing while "logs sent" stays at zero. The APPS column shows the applet. The team wants the most likely cause and the best first checks.

A. UDP is limited to 4 KB, so enable octet framing
B. The Source Network rows are in the wrong order
C. The XQL dataset name is wrong
D. Connectivity from the Broker VM to the tenant is impaired; check broker status, egress and `collection_auditing`

**Correct answer: D**
**Detailed explanation:** Received greater than sent hints at a connectivity problem between the collector and the tenant. Check the Broker VM status, outbound access, and status changes in `collection_auditing`. [V]
**Why the other options are wrong:**
- A: The UDP 4 KB limit truncates messages; it does not stop logs from being sent. Octet framing is a TCP concept.
- B: Row order affects which rule matches a source, not the sent counter.
- C: The dataset name matters when querying, not for the sent counter on the collector.
**Related objective:** 2.1 Onboard data sources (network, verification)
**Documentation reference:** Activate Syslog Collector; Troubleshoot Broker VM applet errors

### D2-M03 Cloud scope after acquisition
**Scenario:** A company onboarded 12 AWS accounts as single-account instances. After an acquisition, 40 additional accounts exist in the same AWS Organization. The administrator wants to widen the existing instances' scope.

A. Create a new instance with Organization or OU scope for the new accounts, since scope cannot be expanded after deployment
B. Edit the existing instance and switch it to Organization scope
C. Use Outpost scan, which allows scope changes
D. Wait 30 days, after which scope can be changed

**Correct answer: A**
**Detailed explanation:** CSP onboarding scope cannot be expanded after deployment; a new onboarding with the broader scope is required. Cloud scan is the recommended mode. [V]
**Why the other options are wrong:**
- B: In-place expansion is not supported.
- C: Outpost scan is a scan mode, not a scope editing feature; it also has one outpost per account.
- D: 30 days is the lifetime of a pending instance, not a scope-change rule.
**Related objective:** 2.1 Onboard data sources (cloud)
**Documentation reference:** Cloud service provider (CSP) onboarding

### D2-M04 Identity Analytics prerequisites
**Scenario:** A team enables Identity Analytics detection rules but they never fire. The tenant is in one region and the Cloud Identity Engine (CIE) is activated in another. No `pan_dss_raw` data is visible.

A. Install the Okta standard collector
B. Raise the Syslog Collector port count
C. Align the CIE to the same region as the tenant and wait for sync
D. Disable risk signal sharing

**Correct answer: C**
**Detailed explanation:** CIE is required for Identity Analytics detection rules and must be in the same region as the tenant; data lands in `pan_dss_raw` after activation (about 10 minutes). [V]
**Why the other options are wrong:**
- A: The Okta standard collector is labelled deprecated and is unrelated to CIE directory data.
- B: Syslog ports are unrelated.
- D: Risk signal sharing is an optional checkbox for sending signals to CIE; it is not the cause.
**Related objective:** 2.1 Onboard data sources (identity)
**Documentation reference:** Set up Cloud Identity Engine

## Objective 2.2 Configure automation and feed integrations

### D2-M05 Slack notifications not delivered
**Scenario:** An administrator installed the Slack app from the Slack Marketplace listing and then added the Slack external application in Cortex. Notification forwarding fails.

A. Increase the Slack channel size
B. Enable "Trust any certificate (not secure)" on the application
C. Convert the Slack app to a Broker VM applet
D. Remove the app and install Slack through the link provided in Cortex

**Correct answer: D**
**Detailed explanation:** The Slack external application must be installed only through the link in Cortex, not through the Slack Marketplace. [V]
**Why the other options are wrong:**
- A: Channel size is not a factor.
- B: Disabling certificate validation is never an acceptable fix and is not part of the Slack setup.
- C: Slack outbound notifications use an external application, not a Broker VM applet.
**Related objective:** 2.2 (messaging)
**Documentation reference:** Integrate Slack for outbound notifications

### D2-M06 Splunk Verify fails
**Scenario:** An administrator adds a Splunk external application with a valid HEC token and HTTPS HEC URL. Verify fails immediately. No egress entry exists in Cortex Gateway.

A. Add an egress configuration (Flow = Splunk, FQDN only, no scheme/port/path) as an Account Admin or Instance Admin, then retry
B. Replace the HEC token with a syslog port
C. Change the HEC URL to HTTP
D. Create a feed-delta job for Splunk

**Correct answer: A**
**Detailed explanation:** Egress must be configured in Cortex Gateway (Permission Management -> Egress Configurations) before Splunk Verify works. The FQDN is entered without scheme, port or path. [V]
**Why the other options are wrong:**
- B: A syslog port is a different forwarding method.
- C: HEC URL must be HTTPS.
- D: Jobs do not configure forwarding egress.
**Related objective:** 2.2 (SIEM)
**Documentation reference:** Forward notifications to Splunk

### D2-M07 Credentials locked
**Scenario:** An engineer creating an integration instance cannot see "Switch to credentials" and sees "Credentials are locked by admin". Credentials exist in the vault.

A. The integration pack is not installed
B. The user's Credentials permission is None; grant at least View
C. The engine is in a load-balancing group
D. The instance Run mode is On Demand

**Correct answer: B**
**Detailed explanation:** A Credentials permission of None hides "Switch to credentials". Minimum permissions to manage credentials include Integrations View, Data Sources View and External Issue Mapping View. [V]
**Why the other options are wrong:**
- A: A missing pack would prevent adding the integration at all.
- C: LB groups affect where an instance runs, not credential visibility.
- D: Run mode is unrelated to credential selection.
**Related objective:** 2.2 (authentication)
**Documentation reference:** Manage credentials

### D2-M08 Rate-limited feed
**Scenario:** The MITRE ATT&CK feed and a Whois integration fail with rate-limit errors. They run on the tenant. An engine already exists in the corporate network.

A. Run the instances on the engine to change the source of outbound traffic
B. Increase the Feed Fetch Interval to zero
C. Enable "Trust any certificate (not secure)"
D. Run them on a load-balancing group as long-running integrations

**Correct answer: A**
**Detailed explanation:** Whois and MITRE ATT&CK have strict per-IP rate limits; running on an engine changes the egress. [V]
**Why the other options are wrong:**
- B: A zero interval would worsen rate limiting and is not a valid fix.
- C: Certificate trust has nothing to do with rate limits and is never appropriate in production.
- D: Long-running integrations should not run on load-balancing groups, and feeds are not long-running integrations.
**Related objective:** 2.2 (threat intelligence feeds, engines)
**Documentation reference:** Configure threat intelligence feed integrations; What is an engine

## Objective 2.3 Implement and maintain Marketplace content packs

### D2-M09 Revert side effects
**Scenario:** An administrator reverts a content pack to an earlier version. The following day a detached custom playbook that relied on the pack's other scripts is missing.

A. Reverting always keeps detached content
B. The playbook was removed by a 30-day cleanup
C. Revert deletes items absent from the target version, including detached playbooks and scripts using the pack's other scripts
D. Revert reverts all dependencies as well, which deleted it

**Correct answer: C**
**Detailed explanation:** Version rollback deletes items that do not exist in the target version, including detached playbooks and scripts that use the pack's other scripts. Only the pack, not its dependencies, is reverted. [V]
**Why the other options are wrong:**
- A: Contradicts the documented behaviour.
- B: There is no such cleanup.
- D: Dependencies are not reverted.
**Related objective:** 2.3
**Documentation reference:** Manage content packs

### D2-M10 Promotion to production
**Scenario:** A team tests custom playbooks, scripts, dashboards and correlation rules in a dev tenant and wants to promote to production using a private Git repository.

A. Push everything with push/pull; dashboards and correlation rules travel automatically
B. Install the same pack manually on production, which is the push tenant
C. Export from dev and import manually for all content types
D. Push custom playbooks and scripts from the dev (push) tenant, pull on production, and export dashboards and correlation rules separately

**Correct answer: D**
**Detailed explanation:** Push/pull syncs custom content, but dashboards, lists, parsing rules, data model rules and correlation rules are not supported and must be exported separately. Production is a pull tenant. [V]
**Why the other options are wrong:**
- A: Those types are unsupported by push/pull.
- B: Pull tenants cannot download or install system content; the dev tenant is the push tenant.
- C: Manual export from dev to prod is discouraged for content push/pull supports.
**Related objective:** 2.3
**Documentation reference:** Push and pull content; Cortex XSIAM development tenant

## Objective 2.4.1 Plan

### D2-M11 Rule evaluation
**Scenario:** An automation rule for Identity issues is placed below a catch-all rule for all Medium+ issues. Identity issues keep running the generic playbook.

A. Move the Identity rule above the catch-all rule because the first match runs
B. Increase the priority of the Identity playbook to Critical
C. Convert the Identity rule into a job
D. Disable the catch-all playbook

**Correct answer: A**
**Detailed explanation:** Rules are evaluated in order and the first match runs. Order the specific rule first. [V]
**Why the other options are wrong:**
- B: Execution priority affects queue order, not which rule matches.
- C: Jobs are scheduled or feed-delta based, not issue-created triggers.
- D: Disabling the generic playbook would remove coverage for all other issues.
**Related objective:** 2.4.1 Plan
**Documentation reference:** Create an automation rule

### D2-M12 Rules and updates
**Scenario:** A team expects an automation rule to run a response playbook again when an existing issue's severity is raised from Low to High.

A. The rule re-fires on every update
B. The rule runs again only if Quiet Mode is on
C. Rules fire only on initial ingestion, so run the playbook manually or by another mechanism
D. The rule fires after 24 hours

**Correct answer: C**
**Detailed explanation:** Automation rules trigger only on initial ingestion of the issue. Later changes do not trigger them; manual runs or other mechanisms are required. [V]
**Why the other options are wrong:**
- A: Contradicts the documented behaviour.
- B: Quiet Mode controls what is stored, not triggers.
- D: No such timer exists.
**Related objective:** 2.4.1 Plan
**Documentation reference:** Create an automation rule

## Objective 2.4.2 Playbook tasks

### D2-M13 Retry then branch
**Scenario:** A playbook command occasionally fails. The designer wants two retries and then a manual review task if it still fails.

A. Set Error Handling to Continue on error path, set retries on the On Error tab, and connect the error path to a manual task
B. Wrap the task in Quiet Mode
C. Set Error Handling to Stop and place a section header after it
D. Use an Ask task for the retries

**Correct answer: A**
**Detailed explanation:** Standard or Conditional script tasks offer Stop, Continue and Continue on error path; retries are on the On Error tab. The error path can lead to a manual task. [V]
**Why the other options are wrong:**
- B: Quiet Mode does not handle failures.
- C: Stop halts the playbook; a header only organises the plan.
- D: Ask collects an answer; it does not retry commands.
**Related objective:** 2.4.2 Playbook tasks
**Documentation reference:** Configure script error handling in a playbook

## Objective 2.4.3 Customize

### D2-M14 Hard-coded values
**Scenario:** A playbook filters internal subnets using a long hard-coded list inside a task. The list changes monthly and is edited by network staff, who should not edit playbooks.

A. Duplicate the playbook for each change
B. Store the subnets in a list and reference it as `${lists.<name>}`, restricting list permissions appropriately
C. Use Quiet Mode to hide the list
D. Put the subnets in an XDR Collector profile

**Correct answer: B**
**Detailed explanation:** Lists hold data for playbooks and scripts and are accessed as `${lists.<name>}`. Lists default to all users read/edit, so restrict them. [V]
**Why the other options are wrong:**
- A: Duplication creates unmaintained custom copies.
- C: Quiet Mode does not store or hide lists.
- D: XDR Collector profiles configure log collection.
**Related objective:** 2.4.3 Customize
**Documentation reference:** Lists; Best practices for playbooks

## Objective 2.4.4 Debug

### D2-M15 Debug run missing in datasets
**Scenario:** An engineer runs a playbook in the debugger and then queries `playbook_runs` for it. No row appears.

A. The dataset retention is one hour
B. Debugger runs create rows only for Failed status
C. `playbook_runs` only stores sub-playbooks
D. The datasets exclude Playground and debug-mode runs

**Correct answer: D**
**Detailed explanation:** The monitoring datasets exclude Playground and debug-mode runs. Use real runs for metrics. [V]
**Why the other options are wrong:**
- A: No such retention rule is documented.
- B: Not documented.
- C: `playbook_runs` stores runs including sub-playbooks flagged `is_sub_playbook`.
**Related objective:** 2.4.4 Debug
**Documentation reference:** Monitor and troubleshoot playbook automations with XQL datasets

### D2-M16 Debugger side effects
**Scenario:** An engineer debugs a playbook on an existing issue. A task adds items to a list. The engineer assumes the debugger is a simulation.

A. The debugger simulates tasks, so the list is unchanged
B. Tasks execute for real in the debugger, so the list change is real; breakpoints, skips and overrides apply only to the engineer's session
C. List changes are blocked in debug mode
D. Debug runs affect only the Playground

**Correct answer: B**
**Detailed explanation:** Tasks run for real, with the user's permissions; breakpoints, skips and overrides affect only that session. Filters/transformers cannot be used in overrides. [V]
**Why the other options are wrong:**
- A: Debugger tasks are not simulated.
- C: Not blocked.
- D: Existing issue debug is not limited to the Playground.
**Related objective:** 2.4.4 Debug
**Documentation reference:** Test your playbook

Related: [Knowledge-Check](../Knowledge-Check.md) | [Exam-Tips](../Exam-Tips.md)
