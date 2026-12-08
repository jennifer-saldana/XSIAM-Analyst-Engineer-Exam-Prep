[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](Easy-Questions.md)

# Domain 3 - Easy Questions

> Original practice items, not official exam questions. Docs snapshot: fetched 2026-12-08. Answers are shown under each question. Banks: **Easy** | [Medium](Medium-Questions.md) | [Hard](Hard-Questions.md)
> Base URL for references: `https://cortex-docs.paloaltonetworks.com/cortex-xsiam/`

Coverage: 3.1 (E01-E03), 3.2 (E04-E06), 3.3.1 (E07-E09), 3.3.2 (E10-E12), 3.3.3 (E13), 3.3.4 (E14-E15), 3.3.5 (E16), 3.4 (E17-E18), 3.5 (E19-E20).

---

## Objective 3.1 Deploy parsing rules for unique data formats

### D3-E01 Mandatory parsing rule section
Which section is the only mandatory section of a parsing rule file?

A. INGEST
B. COLLECT
C. CONST
D. EXTEND

**Correct answer:** A

**Explanation:** INGEST is mandatory; COLLECT, CONST, RULE and EXTEND are optional. INGEST requires vendor, product and target_dataset.

**Related objective:** 3.1
**Documentation reference:** `configure-cortex-xsiam/data-management/parsing-rules/parsing-rules-file-structure-and-syntax.md`

### D3-E02 Where parsing errors are stored
Where do parsing rule compile, data format and runtime errors get recorded?

A. The `correlations_auditing` dataset
B. The `parsing_rules_errors` dataset
C. The `collection_auditing` dataset only
D. The Management Audit Logs only

**Correct answer:** B

**Explanation:** All parsing and XDM errors go to `parsing_rules_errors`, and a "Parsing Rules Error" notification is sent to the Notification Center. Audit logs record configuration changes, not log-level errors.

**Related objective:** 3.1
**Documentation reference:** `configure-cortex-xsiam/data-management/parsing-rules/troubleshooting-parsing-rules-errors.md`

### D3-E03 Where COLLECT runs
A COLLECT section is evaluated at which point in the data path?

A. In the tenant after INGEST
B. Inside the XQL Search engine at query time
C. On the endpoint agent
D. On the Broker VM before the data reaches the tenant INGEST rules

**Correct answer:** D

**Explanation:** COLLECT rules run on the Broker VM to reduce and manipulate data before INGEST. They are not applied to the CSV Collector applet.

**Related objective:** 3.1
**Documentation reference:** `configure-cortex-xsiam/data-management/parsing-rules/parsing-rules-file-structure-and-syntax/collect.md`

---

## Objective 3.2 Deploy data modeling rules for data normalization

### D3-E04 Allowed stages in a data model rule
Which set lists the only stages allowed in a data model rule (XQLm)?

A. `alter`, `filter`, `call`
B. `alter`, `comp`, `join`
C. `filter`, `sort`, `limit`
D. `alter`, `fields`, `dedup`

**Correct answer:** A

**Explanation:** Data model rules allow only `alter`, `filter` and `call`. Other stages cause the rule to be invalid.

**Related objective:** 3.2
**Documentation reference:** `configure-cortex-xsiam/data-management/data-model-rules.md`

### D3-E05 What the MODEL header requires
What does a `[MODEL: dataset=...]` section map?

A. Many datasets to many XDM schemas at once
B. A vendor to a playbook
C. A single dataset to the Cortex Data Model
D. A lookup to a correlation rule

**Correct answer:** C

**Explanation:** Each MODEL section maps one dataset to the data model. You can have several MODEL sections in a file, one per dataset.

**Related objective:** 3.2
**Documentation reference:** `configure-cortex-xsiam/data-management/data-model-rules/data-model-rules-file-structure-and-syntax/model.md`

### D3-E06 Query flag for accelerated modeling
Which stage must an XQL query include to read on-write (accelerated) modeled data?

A. `config modeling_mode = accelerated`
B. `config accelerate = true`
C. `datamodel accelerated`
D. `preset = accelerated`

**Correct answer:** A

**Explanation:** Queries must include `config modeling_mode = accelerated`. Without it they run in the regular on-read mode.

**Related objective:** 3.2
**Documentation reference:** `configure-cortex-xsiam/data-management/data-model-rules/accelerated-cortex-data-modeling.md`

---

## Objective 3.3.1 Correlation

### D3-E07 Minimum schedule interval
What is the shortest schedule interval for a scheduled correlation rule?

A. 1 minute
B. 10 minutes
C. 5 minutes
D. 30 minutes

**Correct answer:** B

**Explanation:** Options are every 10, 20 or 30 minutes, hourly, daily, or custom cron. The minimum is 10 minutes and the default is once an hour.

**Related objective:** 3.3.1
**Documentation reference:** `detect-investigate-and-respond-to-threats/threat-management/detection-rules/whats-a-correlation-rule/correlation-rule-details.md`

### D3-E08 Field replacement syntax
In a correlation rule issue name, which token is replaced by the value of the query field `host_name`?

A. `{host_name}`
B. `$host_name`
C. `%host_name%`
D. `@host_name`

**Correct answer:** B

**Explanation:** Field replacement uses `$fieldName`. Fields with special characters use `` $`Field Name` ``. Text inside double quotes is not replaced.

**Related objective:** 3.3.1
**Documentation reference:** `.../threat-management/detection-rules/whats-a-correlation-rule/field-replacement-syntax-in-correlation-rules.md`

### D3-E09 Dataset to monitor rule executions
Which system dataset records correlation rule run statuses such as Completed and Error?

A. `correlations_auditing`
B. `parsing_rules_errors`
C. `playbook_runs`
D. `host_inventory`

**Correct answer:** A

**Explanation:** `correlations_auditing` stores Initiated, Initiated Manually, Completed and Error statuses with failure reason and retry attempts.

**Related objective:** 3.3.1
**Documentation reference:** `.../threat-management/detection-rules/whats-a-correlation-rule/monitor-correlation-rules.md`

---

## Objective 3.3.2 IOCs and BIOCs

### D3-E10 BIOC mandatory filter
A BIOC rule query must filter on which field?

A. `agent_hostname`
B. `severity`
C. `_vendor`
D. `event_type`

**Correct answer:** D

**Explanation:** BIOC XQL must filter on `event_type` (for example PROCESS, FILE, NETWORK). Only `filter`, `alter` and non-aggregate functions are allowed.

**Related objective:** 3.3.2
**Documentation reference:** `.../threat-management/detection-rules/whats-a-bioc/bioc-rule-details.md`

### D3-E11 IOC capacity
What is the maximum number of IOCs the tenant supports?

A. 20,000
B. 100,000
C. 1,000,000
D. 4,000,000

**Correct answer:** D

**Explanation:** The limit is 4,000,000 IOCs. A single CSV upload is limited to 20,000.

**Related objective:** 3.3.2
**Documentation reference:** `.../threat-management/detection-rules/whats-an-ioc/ioc-rule-details.md`

### D3-E12 Editing a Global BIOC
You need to change a Palo Alto Networks Global BIOC. What is the supported approach?

A. Edit it in place
B. Use Save as New to create a copy you can edit, or add exceptions
C. Delete it and import a replacement
D. Disable the content update service

**Correct answer:** B

**Explanation:** Global BIOCs (blue dot, Source Palo Alto Networks) cannot be edited or deleted. Save as New creates an editable copy; exceptions suppress matches.

**Related objective:** 3.3.2
**Documentation reference:** `.../threat-management/detection-rules/whats-a-bioc/manage-global-bioc-rules.md`

---

## Objective 3.3.3 Indicator rules

### D3-E13 Prevention indicator rule types
Which indicator types can be used in an indicator **prevention** rule?

A. File SHA256 and MD5 only
B. Domains and IPs
C. File, domain and IP
D. URLs only

**Correct answer:** A

**Explanation:** Prevention rules support file SHA256/MD5. Detection rules support file, domain and IP. Prevention also requires a Restrictions profile with "Custom Indicator Prevention Rules" enabled.

**Related objective:** 3.3.3
**Documentation reference:** `.../threat-management/threat-intel-management/indicator-configuration/generate-issues-from-indicators-using-indicator-rules-for-prevention-and-detection.md`

---

## Objective 3.3.4 Scoring rules

### D3-E14 First step for case scoring
Which setting must be enabled first before case scoring rules take effect?

A. ASM Active Response
B. YARA scanning
C. Cortex XSIAM - Analytics
D. Report retention

**Correct answer:** C

**Explanation:** Enable Analytics (Settings > Configurations > Cortex XSIAM - Analytics), then SmartScore, then User Scoring Rules, then add rules.

**Related objective:** 3.3.4
**Documentation reference:** `configure-cortex-xsiam/customize-cases-and-issues/set-up-case-scoring.md`

### D3-E15 First SmartScore calculation
How long can the first SmartScore calculation take after activation?

A. About one minute
B. Up to 1 hour
C. Up to 12 hours
D. Up to 48 hours

**Correct answer:** D

**Explanation:** The doc states first calculation can take up to 48 hours.

**Related objective:** 3.3.4
**Documentation reference:** `configure-cortex-xsiam/customize-cases-and-issues/set-up-case-scoring.md`

---

## Objective 3.3.5 ASM rules

### D3-E16 Default state of attack surface rules
What is the default state of most attack surface rules?

A. Enabled
B. Disabled (opt-in)
C. Enabled in monitoring mode only
D. Enabled only for Critical findings

**Correct answer:** B

**Explanation:** Most rules are disabled by default. New findings appear within 24 hours of enabling.

**Related objective:** 3.3.5
**Documentation reference:** `.../attack-surface-management/attack-surface-management-detections/attack-surface-rules.md`

---

## Objective 3.4 Manage incident and alert layout (case and issue layouts)

### D3-E17 Default layouts
A default (system) case layout is shown as locked. What can you do to customise it?

A. Duplicate it and edit the copy
B. Edit the fields directly
C. Rename the dataset
D. Nothing; layouts cannot be customised

**Correct answer:** A

**Explanation:** Default and content-pack layouts are locked (view only). Duplicate to create a custom layout. For system issue layouts you can also detach, but then you stop receiving content updates.

**Related objective:** 3.4
**Documentation reference:** `configure-cortex-xsiam/customize-cases-and-issues/customize-case-fields-and-layouts/case-layouts.md`

### D3-E18 Minimum SLA goal
What is the minimum goal that can be set in an SLA rule?

A. 1 minute
B. 10 minutes
C. 30 minutes
D. 24 hours

**Correct answer:** C

**Explanation:** The SLA goal must be at least 30 minutes. A rule without criteria matches nothing.

**Related objective:** 3.4
**Documentation reference:** `configure-cortex-xsiam/customize-cases-and-issues/customize-issue-fields-and-layouts/create-slas-for-issue-resolution.md`

---

## Objective 3.5 Create custom dashboards and reporting templates

### D3-E19 Default visibility of new custom dashboards
What is the default access level of a newly created custom dashboard or report template?

A. Public
B. Read-only for all users
C. Shared with all administrators
D. Restricted

**Correct answer:** D

**Explanation:** Custom dashboards and report templates are Restricted by default. The owner can share them as Viewer or Editor roles or make them Public.

**Related objective:** 3.5
**Documentation reference:** `.../monitor-dashboards-and-reports/access-and-visibility-for-dashboards-and-reports/access-and-sharing-cheat-sheet.md`

### D3-E20 Global filter limit
What is the maximum number of global filters on a dashboard or report?

A. 2
B. 4
C. 8
D. Unlimited

**Correct answer:** B

**Explanation:** A maximum of 4 global filters per dashboard or report. Widget queries must use `$` parameters for the filter to apply.

**Related objective:** 3.5
**Documentation reference:** `.../monitor-dashboards-and-reports/advanced-configuration/configure-global-filters.md`
