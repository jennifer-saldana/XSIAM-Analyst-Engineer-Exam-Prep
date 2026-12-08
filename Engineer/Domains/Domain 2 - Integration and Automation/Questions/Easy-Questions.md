[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](../Questions/Easy-Questions.md)

# Easy Questions - Domain 2: Integration and Automation

Original practice items, not official exam questions. 21 recall-level questions, grouped by objective. Answers are shown under each question. Docs snapshot: fetched 2026-12-08. Other banks: [Medium](Medium-Questions.md) | [Hard](Hard-Questions.md).

## Objective 2.1 Onboard data sources

### D2-E01 Syslog framing for large messages
**Question:** Network devices send syslog messages larger than 64 KB over TCP. Which Syslog Collector transport and framing choice is recommended?

A. UDP with a larger read buffer
B. TCP with newline (non-transparent) framing
C. TCP with octet framing
D. UDP with CEF format

**Correct answer: C**
**Explanation:** TCP newline framing is limited to 64 KB (larger messages are dropped and the connection closes), UDP is limited to 4 KB, and octet framing has no explicit limit and is the recommended choice above 64 KB. [V]
**Related objective:** 2.1 Onboard data sources (network)
**Documentation reference:** Activate Syslog Collector (Documentation-References, 2.1)

### D2-E02 UDP syslog message size
**Question:** What is the maximum UDP syslog message size the Syslog Collector reads before truncating?

A. 4 KB
B. 16 KB
C. 64 KB
D. 1 MB

**Correct answer: A**
**Explanation:** UDP messages are limited by a 4 KB read buffer; longer messages are truncated. [V]
**Related objective:** 2.1 Onboard data sources (network)
**Documentation reference:** Activate Syslog Collector

### D2-E03 Shipping log files from servers
**Question:** Which data ingestion component ships application log files from Linux servers using a Filebeat profile, without using the Broker VM?

A. Syslog Collector applet
B. NetFlow Collector applet
C. HTTP log collector
D. XDR Collector

**Correct answer: D**
**Explanation:** XDR Collectors use Filebeat and Winlogbeat profiles applied through groups and policies to collect log files and Windows event logs. [V]
**Related objective:** 2.1 Onboard data sources (endpoint)
**Documentation reference:** XDR Collector profiles; Apply profiles to collection machine policies

### D2-E04 CSP onboarding scope
**Question:** After a cloud account scope has been deployed through CSP onboarding, what is true about expanding that scope?

A. It can be edited in place at any time
B. It cannot be expanded after deployment
C. It can be expanded only for AWS
D. It can be expanded only when Outpost scan is used

**Correct answer: B**
**Explanation:** The CSP onboarding documentation states that scope cannot be expanded after deployment; a new instance is needed for additional scope. [V]
**Related objective:** 2.1 Onboard data sources (cloud)
**Documentation reference:** Cloud service provider (CSP) onboarding

### D2-E05 Cloud Identity Engine dataset
**Question:** Which dataset receives Cloud Identity Engine directory data?

A. `pan_dss_raw`
B. `metrics_view`
C. `collection_auditing`
D. `xdr_data`

**Correct answer: A**
**Explanation:** CIE data lands in `pan_dss_raw`. CIE is optional but required for Identity Analytics detection rules and must be in the same region as the tenant. [V]
**Related objective:** 2.1 Onboard data sources (identity)
**Documentation reference:** Set up Cloud Identity Engine

### D2-E06 Preset for ingestion metrics
**Question:** Which XQL preset should you prefer for ingestion metrics because it fills in zero-value periods at query time?

A. `collection_auditing`
B. `metrics_source`
C. `metrics_view`
D. `playbook_runs`

**Correct answer: C**
**Explanation:** `metrics_source` stores only non-zero rows; `metrics_view` fills zeros at runtime, so it is the better base for "no logs" detection. [V]
**Related objective:** 2.1 Onboard data sources (verification)
**Documentation reference:** Monitor data ingestion health

## Objective 2.2 Configure automation and feed integrations

### D2-E07 Slack outbound installation
**Question:** How must Slack be installed for outbound notification forwarding from Cortex XSIAM?

A. From the Slack Marketplace listing
B. Through an XQL query
C. By uploading a certificate to the Broker VM
D. Through the installation link provided in Cortex

**Correct answer: D**
**Explanation:** The Slack external application must be installed only through the link provided in Cortex, not from the Slack Marketplace. [V]
**Related objective:** 2.2 (messaging)
**Documentation reference:** Integrate Slack for outbound notifications

### D2-E08 Splunk external application prerequisite
**Question:** What must be configured before a Splunk external application can pass Verify?

A. A syslog receiver
B. An egress configuration in Cortex Gateway
C. A feed-delta job
D. An XDR Collector group

**Correct answer: B**
**Explanation:** Splunk HEC must be HTTPS and egress must first be configured in Cortex Gateway (Flow = Splunk, FQDN only). Verify fails without egress. [V]
**Related objective:** 2.2 (SIEM)
**Documentation reference:** Forward notifications to Splunk

### D2-E09 Tenant user authentication
**Question:** Which two methods can authenticate users to the Cortex XSIAM tenant?

A. Local passwords stored on the Broker VM or an engine key
B. HTTP collector tokens or XDR Collector policies
C. Customer Support Portal (default) or SAML 2.0 SSO
D. Marketplace credentials or Slack login

**Correct answer: C**
**Explanation:** Tenant authentication uses the Customer Support Portal by default, or SAML 2.0 SSO configured by an Instance Administrator or Account Admin. [V]
**Related objective:** 2.2 (authentication)
**Documentation reference:** Set up authentication / SSO (Documentation-References)

### D2-E10 Indicator expiration methods
**Question:** Which list shows the Indicator Expiration Method options for a feed integration?

A. Indicator Type, Time Interval, Never Expire, When removed from the feed
B. Daily, Weekly, Monthly, Yearly
C. Manual, Automatic, Hybrid
D. Source, Destination, Reliability

**Correct answer: A**
**Explanation:** These four are the documented expiration methods. [V]
**Related objective:** 2.2 (threat intelligence feeds)
**Documentation reference:** Configure threat intelligence feed integrations

### D2-E11 Feed-delta job trigger
**Question:** A job is configured to run when a feed changes. When does it NOT run?

A. When a new indicator is added
B. When an indicator is modified
C. When an indicator is removed
D. On the initial fetch of the feed

**Correct answer: D**
**Explanation:** A feed-delta job runs only on a change (new, modified, removed indicator) and not on the initial fetch. [V]
**Related objective:** 2.2 (threat intelligence feeds)
**Documentation reference:** Create a job triggered by a delta in a feed

### D2-E12 Engine connection direction
**Question:** How does an engine connect to the Cortex XSIAM tenant?

A. The tenant opens an inbound connection to the engine on a random port
B. The engine always initiates the connection to the tenant over TCP 443
C. Through a Broker VM syslog listener
D. Through UDP 2055

**Correct answer: B**
**Explanation:** An engine is a proxy application that always initiates the connection to the tenant (TCP 443). [V]
**Related objective:** 2.2
**Documentation reference:** What is an engine

## Objective 2.3 Implement and maintain Marketplace content packs

### D2-E13 After installing a pack
**Question:** What step should follow installing or updating a content pack?

A. Refresh content
B. Restart the Broker VM
C. Re-generate the HTTP token
D. Delete the cart

**Correct answer: A**
**Explanation:** The documented install and update procedures end with Refresh content. [V]
**Related objective:** 2.3
**Documentation reference:** Manage content packs

### D2-E14 Support types
**Question:** Which of the following is NOT a Marketplace content pack support type?

A. Cortex XSIAM-supported
B. Partner-supported
C. Customer-supported
D. Community-supported

**Correct answer: C**
**Explanation:** The four documented types are Cortex XSIAM-supported, Partner-supported, Developer-supported and Community-supported. [V]
**Related objective:** 2.3
**Documentation reference:** Content pack support types

### D2-E15 Push tenant
**Question:** In a remote repository setup, which tenant can access Marketplace and manage system content?

A. Every pull tenant
B. The production tenant
C. Any tenant with a Git branch
D. The single push (dev) tenant

**Correct answer: D**
**Explanation:** Only the push tenant (one per cluster) can use Marketplace and manage system content; pull tenants cannot download, install, edit or update system content. [V]
**Related objective:** 2.3
**Documentation reference:** Cortex XSIAM development tenant; Push and pull content

## Objective 2.4.1 Plan

### D2-E16 Development checklist
**Question:** What are the four steps of the playbook development checklist?

A. Design, Code, Deploy, Retire
B. Plan, Build, Customize, Test
C. Collect, Parse, Detect, Respond
D. Install, Configure, Verify, Delete

**Correct answer: B**
**Explanation:** The documented checklist is Plan, Build, Customize, Test. [V]
**Related objective:** 2.4.1 Plan
**Documentation reference:** Playbook development checklist

### D2-E17 Multiple matching automation rules
**Question:** Two automation rules match the same new issue. What happens?

A. Only the first matching rule in the ordered list runs
B. Both rules run in parallel
C. The last matching rule runs
D. Neither runs until an analyst chooses

**Correct answer: A**
**Explanation:** Rules are evaluated in order and the first match runs; a rule runs a single playbook or Quick Action per issue. [V]
**Related objective:** 2.4.1 Plan
**Documentation reference:** Create an automation rule

## Objective 2.4.2 Playbook tasks

### D2-E18 Single-question survey task
**Question:** Which conditional task type asks one question and accepts the first response?

A. Data collection
B. Section header
C. Standard
D. Ask

**Correct answer: D**
**Explanation:** Ask is a single-question conditional survey where the first response wins; Data collection is a multi-question survey. [V]
**Related objective:** 2.4.2 Playbook tasks
**Documentation reference:** Create a conditional task / Add objects from the task library

### D2-E19 Script task error options
**Question:** Which error-handling options exist for a Standard or Conditional task that runs a script?

A. Ignore, Abort, Restart
B. Retry, Rollback, Commit
C. Stop, Continue, Continue on error path
D. Warn, Fail, Pass

**Correct answer: C**
**Explanation:** The documented options are Stop, Continue and Continue on error path; retries are configured on the On Error tab. [V]
**Related objective:** 2.4.2 Playbook tasks
**Documentation reference:** Configure script error handling in a playbook

## Objective 2.4.3 Customize

### D2-E20 Before Extend Context
**Question:** What should you do before configuring Extend Context for a command's output?

A. Enable Quiet Mode
B. Run the command with `raw-response=true`
C. Detach the playbook
D. Delete the context data

**Correct answer: B**
**Explanation:** Running with `raw-response=true` first shows the raw structure so you can choose the right keys. [V]
**Related objective:** 2.4.3 Customize
**Documentation reference:** Extend context

## Objective 2.4.4 Debug

### D2-E21 Dataset for failed runs
**Question:** Which dataset do you query to find failed playbook runs?

A. `playbook_runs`
B. `collection_auditing`
C. `metrics_view`
D. `pan_dss_raw`

**Correct answer: A**
**Explanation:** `playbook_runs` records each run with `playbook_status`, `start_date`, `run_time` and related fields. [V]
**Related objective:** 2.4.4 Debug
**Documentation reference:** Monitor and troubleshoot playbook automations with XQL datasets

Related: [Knowledge-Check](../Knowledge-Check.md) | [Flashcards](../Flashcards.md)
