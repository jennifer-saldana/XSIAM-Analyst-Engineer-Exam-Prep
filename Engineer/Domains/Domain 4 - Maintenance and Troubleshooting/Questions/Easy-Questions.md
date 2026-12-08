[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](Easy-Questions.md)

# Domain 4 Easy Questions: Maintenance and Troubleshooting

Original practice items, not official exam questions. Docs snapshot: fetched 2026-12-08. Banks: **Easy** | [Medium](Medium-Questions.md) | [Hard](Hard-Questions.md).

Sub-objective labels (4.2.1 and so on) are this repository's breakdown of the datasheet examples, not official numbering. 20 questions.

---

## Objective 4.1 Manage exception and exclusion configurations

### D4-E01
**Question:** Which mechanism hides matching issues from cases, issue views and search, and stops XSIAM from saving them?

- A. Disable Prevention rule
- B. Issue exception
- C. Issue exclusion
- D. XTI exclusion list

**Correct answer:** C

**Explanation:** An issue exclusion hides matching issues and they are no longer saved. The agent still generates and prevents on the endpoint. A Disable Prevention rule changes agent behaviour, an issue exception is a time-bound risk acceptance that pauses the SLA, and the XTI exclusion list only stops enrichment.

**Related objective:** 4.1 | **Documentation reference:** Issue exclusions; Add an issue exclusion rule

### D4-E02
**Question:** What is the maximum duration of a Disable Injection and Prevention rule?

- A. 48 hours
- B. 7 days
- C. 30 days
- D. 1 year

**Correct answer:** A

**Explanation:** The rule is a temporary bypass for one process (process name and path) and is capped at 48 hours. The 7-day figure is the approver response window for issue exceptions and one year is the maximum SLA pause for an issue exception.

**Related objective:** 4.1 | **Documentation reference:** Add a disable injection and prevention rule

### D4-E03
**Question:** What is the purpose of the Automation Exclusion Center?

- A. To hide benign issues from analysts
- B. To stop endpoint prevention modules from blocking a process
- C. To exclude indicators from threat intelligence enrichment
- D. To stop automated remediation commands from acting on critical assets such as protected users or hosts

**Correct answer:** D

**Explanation:** The Automation Exclusion Center holds policies (with lists) that make remediation commands skip protected assets. It is not a detection or prevention control. Option A is an issue exclusion, B is a Disable Prevention rule, C is the XTI exclusion list.

**Related objective:** 4.1 | **Documentation reference:** Automation Exclusion Center

### D4-E04
**Question:** What is the minimum agent version for Disable Prevention rules and Disable Injection and Prevention rules?

- A. 7.3
- B. 7.9
- C. 8.4
- D. 9.4

**Correct answer:** B

**Explanation:** Both rule types require agent 7.9 or later. Agent 9.4 is needed only for the "Generate an Issue for Matched Activity" switch on a Disable Prevention rule.

**Related objective:** 4.1 | **Documentation reference:** Add a disable prevention rule for endpoints

---

## Objective 4.2 Manage XSIAM software component updates

### D4-E05 (4.2.1 content)
**Question:** What are the default Content Auto-Update state and the maximum Content Rollout delay?

- A. Disabled by default, delay up to 7 days
- B. Enabled by default, delay up to 30 days
- C. Enabled by default, delay up to 45 days
- D. Disabled by default, delay up to 30 days

**Correct answer:** B

**Explanation:** Content Auto-Update is on by default and a rollout delay can be set up to 30 days. The 7 to 45 day range belongs to agent software auto-upgrade delay, not content.

**Related objective:** 4.2 (content) | **Documentation reference:** Guidelines for keeping Cortex XDR agents and content updated

### D4-E06 (4.2.1 content)
**Question:** What does Staging Content provide?

- A. A delay of up to 30 days before content is applied
- B. A bandwidth cap between 20 and 10,000 Mbps
- C. Automatic installation of minor versions only
- D. A preview of upcoming content about a week before general availability, disabled by default

**Correct answer:** D

**Explanation:** Staging Content lets a test group receive content ahead of GA. It is disabled by default and is meant for a control group.

**Related objective:** 4.2 (content) | **Documentation reference:** About content updates; Guidelines for keeping Cortex XDR agents and content updated

### D4-E07 (4.2.2 agent)
**Question:** What is the default state of Agent Auto-Upgrade?

- A. Disabled
- B. Enabled with the latest release scope and immediate rollout
- C. Enabled for maintenance releases only
- D. Enabled with a 7-day delay

**Correct answer:** A

**Explanation:** Auto-upgrade is disabled by default. When you enable it, the default scope is the latest agent release with immediate rollout and no schedule restriction.

**Related objective:** 4.2 (agent) | **Documentation reference:** Cortex XDR Agent upgrade and rollout control; Guidelines for keeping Cortex XDR agents and content updated

### D4-E08 (4.2.2 agent)
**Question:** Which value does the Last upgrade status column show first when an agent upgrade action starts?

- A. Pending
- B. Started
- C. In Progress
- D. Queued

**Correct answer:** C

**Explanation:** The documented values are In Progress, Completed Successfully, Failed and No Upgrade. There is no Pending value in that column (Pending exists for the Action Center action, where a cancel is possible only while Pending).

**Related objective:** 4.2 (agent) | **Documentation reference:** Monitor agent upgrade status

### D4-E09 (4.2.3 collector)
**Question:** Where is the XDR Collector upgrade scheduler configured?

- A. Settings > Configurations > General > Agent Configurations
- B. Settings > Configurations > XDR Collectors > Configuration
- C. Settings > Configurations > Data Broker > Broker VMs
- D. Inventory > Endpoints > Policy Management

**Correct answer:** B

**Explanation:** The scheduler sets parallel upgrades (default and maximum 500), days of the week and time window. Agent upgrade settings live under Agent Configurations, Broker VM settings under Data Broker.

**Related objective:** 4.2 (collector) | **Documentation reference:** Configure XDR Collector upgrade scheduler

### D4-E10 (4.2.4 Broker VM)
**Question:** A Broker VM was deployed from an image downloaded before February 22, 2026 (Ubuntu 20.04 or earlier). What is required before it can run the latest Broker VM version?

- A. Click Upgrade Broker version and wait about 5 minutes
- B. Update the applets independently
- C. Run Upgrade Engine from the Engines page
- D. Reinstall on the new Debian 13 based image and migrate the configuration

**Correct answer:** D

**Explanation:** Older images cannot be upgraded in place. The migration pages describe importing the old configuration into a new Broker VM (standalone) or adding a new node (HA cluster).

**Related objective:** 4.2 (Broker VM) | **Documentation reference:** Migrating to a new Broker VM image; Upgrade Broker VM

### D4-E11 (4.2.4 Broker VM)
**Question:** With Auto Upgrade on, how do applets in a Broker VM cluster upgrade?

- A. As a rolling upgrade to keep the service available
- B. On all nodes simultaneously
- C. Only when an administrator clicks Update
- D. Only on the Primary node

**Correct answer:** A

**Explanation:** Standalone brokers update applets as soon as a version is available. Clusters use a rolling upgrade so a node stays available.

**Related objective:** 4.2 (Broker VM) | **Documentation reference:** Update Broker VM applets independently

---

## Objective 4.3 Troubleshoot data management issues

### D4-E12 (4.3.1 ingestion)
**Question:** Which preset should you query to detect a source that has stopped sending logs?

- A. metrics_source
- B. collection_auditing
- C. metrics_view
- D. parsing_rules_errors

**Correct answer:** C

**Explanation:** metrics_source stores only values greater than zero, so a silent source has no rows. The metrics_view preset fills in zero entries at runtime and freezes last_seen when a source stops.

**Related objective:** 4.3 (ingestion) | **Documentation reference:** Overview of data ingestion metrics

### D4-E13 (4.3.1 ingestion)
**Question:** Which list gives the four health issue types?

- A. Ingestion, Parsing, Correlation, Playbook
- B. Ingestion, Collection, Correlation, Automation
- C. Collection, Agent, Correlation, Content
- D. Ingestion, Collection, Agent, Playbook

**Correct answer:** B

**Explanation:** Health issues belong to the Health domain and have the types Ingestion, Collection, Correlation and Automation.

**Related objective:** 4.3 (ingestion) | **Documentation reference:** About health issues

### D4-E14 (4.3.2 normalization)
**Question:** What happens when a Data Model Rule is invalid?

- A. The whole datamodel query fails
- B. The rule is deleted
- C. The rule is ignored silently with no notice
- D. The rule is automatically disabled and excluded from the query, with a warning and a Notification Center message

**Correct answer:** D

**Explanation:** The rule is auto-disabled, a warning is shown, Management Audit Logs record the change, and the rule is re-enabled automatically after you fix it.

**Related objective:** 4.3 (normalization) | **Documentation reference:** Troubleshooting data model rules

### D4-E15 (4.3.3 parsing)
**Question:** In which dataset do you look for parsing and data model rule errors?

- A. parsing_rules_errors
- B. xdr_data
- C. metrics_view
- D. collection_auditing

**Correct answer:** A

**Explanation:** Errors are stored separately from your data in parsing_rules_errors. collection_auditing records collector connectivity changes and metrics_view holds ingestion metrics.

**Related objective:** 4.3 (parsing) | **Documentation reference:** Troubleshooting parsing rules errors

### D4-E16 (4.3.3 parsing)
**Question:** A Syslog source switches from CEF to plain TEXT while the parsing rule expects CEF. Which error type is this?

- A. Compilation
- B. Runtime
- C. Data format
- D. Schema

**Correct answer:** C

**Explanation:** The three documented types are Compilation, Data format and Runtime. Data format covers a log arriving in a different format than the rule expects.

**Related objective:** 4.3 (parsing) | **Documentation reference:** Troubleshooting parsing rules errors

---

## Objective 4.4 Troubleshoot Cortex XSIAM components

### D4-E17 (4.4.1 agents)
**Question:** How do you obtain the password for a retrieved agent Tech Support File?

- A. Run cytool protect disable on the endpoint
- B. Action Center > All Actions > Support File Retrieval > right-click > Retrieve Support File Password
- C. Settings > Server Settings > Exception Management
- D. Agent Configurations > Content Management

**Correct answer:** B

**Explanation:** The TSF is password protected; the password is retrieved from the Action Center entry of the support file action.

**Related objective:** 4.4 (agents) | **Documentation reference:** Retrieve support file password

### D4-E18 (4.4.2 integrations)
**Question:** An integration instance Test returns 401. Which action shows which server the request went to?

- A. Restart the agent
- B. Clear the agent database
- C. Click Test again with verbose output off
- D. Run Test & Download Debug Log

**Correct answer:** D

**Explanation:** The debug log shows the target server and response. A 401 indicates invalid credentials, an expired token or wrong API settings.

**Related objective:** 4.4 (integrations) | **Documentation reference:** Troubleshoot Integrations

### D4-E19 (4.4.3 playbooks)
**Question:** What do the playbook_runs and playbook_tasks datasets NOT contain?

- A. Executions in the Playground or debug mode
- B. Scheduled playbook runs
- C. Sub-playbook runs
- D. Runs that ended in a failed status

**Correct answer:** A

**Explanation:** Playground and debug runs are excluded. Rows exist only after a run finishes, so there is no "running" status.

**Related objective:** 4.4 (playbooks) | **Documentation reference:** Monitor and troubleshoot playbook automations with XQL datasets

### D4-E20 (4.4.3 playbooks)
**Question:** Which Error Handling options exist on a script task On Error tab?

- A. Retry, Abort, Ignore
- B. Skip, Fail, Roll back
- C. Stop, Continue, Continue on error path(s)
- D. Pause, Resume, Cancel

**Correct answer:** C

**Explanation:** Number of retries and Retry Interval are set alongside Error Handling = Stop, Continue or Continue on error path(s). The option is only for Standard or Conditional tasks that run a script.

**Related objective:** 4.4 (playbooks) | **Documentation reference:** Configure script error handling in a playbook
