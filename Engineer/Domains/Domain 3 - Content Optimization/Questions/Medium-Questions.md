[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](Easy-Questions.md)

# Domain 3 - Medium Questions

> Original practice items, not official exam questions. Docs snapshot: fetched 2026-12-08. Answers are shown under each question. Banks: [Easy](Easy-Questions.md) | **Medium** | [Hard](Hard-Questions.md)
> Documentation paths are relative to `https://cortex-docs.paloaltonetworks.com/cortex-xsiam/`.

Coverage: 3.1 (M01-M02), 3.2 (M03-M04), 3.3.1 (M05-M06), 3.3.2 (M07-M08), 3.3.3 (M09), 3.3.4 (M10), 3.3.5 (M11), 3.4 (M12-M13), 3.5 (M14-M15).

---

## Objective 3.1 Deploy parsing rules for unique data formats

### D3-M01 Duplicate ingestion
**Scenario:** An engineer adds two `[INGEST:vendor=acme, product=app, target_dataset=acme_app_raw, no_hit=keep]` sections, each with a different `filter`. After deployment, many logs appear twice in the dataset.

What is the BEST explanation and fix?

A. The Broker VM replays logs; restart the Broker VM
B. `ingestnull` defaults to true and duplicates null rows; set it to false
C. Each INGEST section is evaluated as a standalone rule, so a log passing both filters is inserted twice; merge the rules into a single INGEST section with mutually exclusive filters
D. The raw dataset copies every log; disable the raw dataset

**Correct answer:** C

**Detailed explanation:** Rules with the same vendor, product, dataset and no_hit are evaluated independently, unlike firewall-style first-match rules. A log that satisfies both filters is ingested twice. The doc advises grouping them in one INGEST section and filtering carefully.

**Why the other options are wrong:**
* A: nothing in the symptom points to the Broker replaying; the cause is rule structure.
* B: `ingestnull` controls null-valued fields, not row duplication.
* D: the raw dataset is a separate store of all raw logs and does not cause duplicates in the target dataset.

**Related objective:** 3.1
**Documentation reference:** `configure-cortex-xsiam/data-management/parsing-rules/parsing-rules-file-structure-and-syntax/ingest.md`

### D3-M02 Choosing between parse functions
**Scenario:** A new application sends JSON in `_raw_log`. The team wants a field `user` extracted at ingestion so it can be used in later queries without repeated extraction.

Which approach is correct?

A. Write an INGEST parsing rule that extracts the value with `json_extract_scalar(_raw_log, "$.user")` into a column and keep it in `fields`
B. Use `regexcapture` in an XQL Search query
C. Create a BIOC on `xdr_data`
D. Configure a correlation rule with action Save to dataset

**Correct answer:** A

**Detailed explanation:** Parsing rules shape the dataset at ingestion. JSON can be handled with `parse_json`, `json_extract_scalar` and arrow notation. Putting the extracted column in the INGEST `fields` stage makes it a stored, queryable column.

**Why the other options are wrong:**
* B: `regexcapture` works only in parsing rules, not XQL Search, and a query-time extract is repeated on every query.
* C: BIOCs apply to `xdr_data` / `cloud_audit_log` event data and do not alter custom dataset schemas.
* D: Save to dataset writes correlation results, not parsed source logs.

**Related objective:** 3.1
**Documentation reference:** `insights-and-tips-cortex-xsiam/data-and-platform-administration/parsing-and-xql.md`

---

## Objective 3.2 Deploy data modeling rules for data normalization

### D3-M03 Why accelerated queries show as Regular
**Scenario:** A dashboard widget uses `config modeling_mode = accelerated` against a custom dataset. Acceleration was enabled on the dataset three days ago, and the widget timeframe is 7 days. The Query Center "Modeling Mode" column shows Regular.

What is the MOST likely reason?

A. Accelerated queries cannot run from dashboards
B. The dataset must be a lookup dataset
C. Accelerated modeling only works for correlation rules
D. Acceleration must be enabled for the whole queried timeframe; data before enablement is not accelerated

**Correct answer:** D

**Detailed explanation:** Accelerated modeling is forward-looking. A query is accelerated only if acceleration was enabled for the whole timeframe, the source is supported (XQL Search, PAPI, Dashboards) and all fields are supported. The "Modeling Reasoning" column explains why.

**Why the other options are wrong:**
* A: Dashboards are a supported source.
* C: correlation rules are explicitly not supported and run on-read.
* B: snapshot, user and lookup datasets are unsupported.

**Related objective:** 3.2
**Documentation reference:** `configure-cortex-xsiam/data-management/data-model-rules/accelerated-cortex-data-modeling.md`

### D3-M04 Authentication story requirement
**Scenario:** A custom SSO dataset is modeled, but no authentication stories are created. The mapping sets `xdm.event.outcome` to values such as `"PARTIAL"` for MFA challenge steps and `"SUCCESS"` or `"FAILED"` for final results.

What should the engineer do FIRST?

A. Enable modeling acceleration
B. Restrict `xdm.event.outcome` to SUCCESS or FAILED and ensure the 12 mandatory authentication fields are mapped
C. Add a COLLECT rule
D. Convert the mapping to a correlation rule

**Correct answer:** B

**Detailed explanation:** Authentication stories need 12 mandatory XDM fields, and outcome must be SUCCESS or FAILED only. Events missing a mandatory field or carrying other outcomes are not used for the story.

**Why the other options are wrong:**
* A: acceleration affects query speed, not story creation.
* C: COLLECT runs on the Broker VM and does not map XDM.
* D: correlation rules do not create authentication stories.

**Related objective:** 3.2
**Documentation reference:** `configure-cortex-xsiam/data-management/data-model-rules/how-to-map-authentication-story-events.md`

---

## Objective 3.3.1 Correlation

### D3-M05 Real-time rule rejected
**Scenario:** An engineer pastes a query that uses `comp count() by user | filter count > 5` into a rule and selects **Real Time**. The editor reports unsupported content.

What is the BEST resolution?

A. Switch to Scheduled mode, because real-time supports only dataset, datamodel, filter, alter, fields and config case_sensitive
B. Add a `call` stage
C. Wrap the query in a dataset view
D. Raise the timeframe to 7 days

**Correct answer:** A

**Detailed explanation:** Real-time rules cannot aggregate. Aggregation, join and similar stages require scheduled mode.

**Why the other options are wrong:**
* B: `call` is not supported in correlation rules.
* C: dataset views are not supported in real-time.
* D: timeframe is not relevant to the unsupported stage.

**Related objective:** 3.3.1
**Documentation reference:** `.../threat-management/detection-rules/whats-a-correlation-rule/create-a-correlation-rule.md`

### D3-M06 Placeholder not replaced
**Scenario:** A correlation issue name is configured as `Failed logons for "$user_name"`. Issues show the literal text `$user_name`.

What is the cause?

A. Issue names do not support replacement
B. Text in double quotes is not replaced
C. The severity is Low
D. Suppression is enabled

**Correct answer:** B

**Detailed explanation:** Double-quoted text is not subject to field replacement. The field must also be defined in the XQL output. Special-character names use backticks.

**Why the other options are wrong:**
* A: names support `$field` replacement.
* C: severity affects case creation, not replacement.
* D: suppression limits duplicate issues only.

**Related objective:** 3.3.1
**Documentation reference:** `.../whats-a-correlation-rule/field-replacement-syntax-in-correlation-rules.md`

---

## Objective 3.3.2 IOCs and BIOCs

### D3-M07 BIOC dataset choice
**Scenario:** A team wants a BIOC on a custom third-party dataset `acme_app_raw`.

Which is the correct response?

A. Create the BIOC with `dataset = acme_app_raw`
B. Raise the Query Center permission
C. Add the dataset to the Restrictions profile
D. BIOCs support only `xdr_data` and `cloud_audit_log`; use a correlation rule on the custom dataset

**Correct answer:** D

**Detailed explanation:** BIOCs cannot use custom datasets. Correlation rules support any dataset or data model.

**Why the other options are wrong:**
* A: not supported for BIOCs.
* C: Restrictions profiles control endpoint prevention, not dataset support.
* B: permissions do not change dataset restrictions.

**Related objective:** 3.3.2
**Documentation reference:** `.../detection-rules/whats-a-bioc/bioc-rule-details.md`

### D3-M08 IOC rule disabled itself
**Scenario:** A custom IOC-based rule was producing results, then is found disabled with no manual change. It had many hits in the previous day.

What is the MOST likely cause?

A. Auto-protection disables IOC/BIOC rules reaching 5,000+ hits within 24 hours
B. License expiry
C. The IOC expired exactly at midnight
D. Agent version mismatch

**Correct answer:** A

**Detailed explanation:** Auto-protection disables rules with 5,000 or more hits in 24 hours. A rule exception on PROCESS SHA256 is created when a rule hits more than 100 endpoints in 72 hours.

**Why the other options are wrong:**
* B: nothing indicates licensing.
* C: expiry affects that IOC only and would not match "many hits".
* D: agent mismatch would reduce hits, not cause a rule disable.

**Related objective:** 3.3.2
**Documentation reference:** `.../detection-rules/whats-an-ioc/ioc-rule-details.md`

---

## Objective 3.3.3 Indicator rules

### D3-M09 Indicator prevention not working
**Scenario:** A prevention indicator rule for ransomware file hashes was created but endpoints still run the files.

What is the MOST likely missing step?

A. Enable Historical Lookback
B. Add the rule to a Restrictions profile with "Custom Indicator Prevention Rules" Action Mode enabled
C. Convert the hashes to domains
D. Create a correlation rule

**Correct answer:** B

**Detailed explanation:** Prevention rules take effect only when the Restrictions profile enables Custom Indicator Prevention Rules and includes the rule.

**Why the other options are wrong:**
* A: lookback applies to detection (XTI) scanning history.
* C: prevention supports file hashes only, not domains.
* D: correlation rules detect, they do not provide endpoint prevention here.

**Related objective:** 3.3.3
**Documentation reference:** `.../threat-intel-management/indicator-configuration/generate-issues-from-indicators-using-indicator-rules-for-prevention-and-detection.md`

---

## Objective 3.3.4 Scoring rules

### D3-M10 Scoring rules do nothing
**Scenario:** An engineer adds scoring rules on day one; two hours later no cases show added scores. Analytics is enabled, SmartScore was just enabled.

What is the BEST explanation?

A. Scoring rules require a restart of the tenant
B. Rules were not exported
C. Scores are only applied to Low severity cases
D. The first SmartScore calculation can take up to 48 hours; User Scoring Rules must also be enabled before rules apply

**Correct answer:** D

**Detailed explanation:** After enabling SmartScore, the first calculation can take up to 48 hours. User Scoring Rules must be enabled, and after reordering rules must be saved.

**Why the other options are wrong:**
* A: no restart is documented.
* C: scoring is not limited to Low severity.
* B: export is unrelated.

**Related objective:** 3.3.4
**Documentation reference:** `configure-cortex-xsiam/customize-cases-and-issues/set-up-case-scoring.md`

---

## Objective 3.3.5 ASM rules

### D3-M11 Disabling an ASM rule
**Scenario:** An engineer disables an attack surface rule that produced 200 open issues and expects them to close.

What happens?

A. New issues stop, existing open issues remain open
B. All open issues close automatically
C. The rule is deleted
D. Issues convert to Informational

**Correct answer:** A

**Detailed explanation:** Disabling stops new issues; existing open ones are not closed automatically.

**Why the other options are wrong:**
* B: not automatic.
* C: disabling is not deleting.
* D: severity does not change.

**Related objective:** 3.3.5
**Documentation reference:** `.../attack-surface-management/attack-surface-management-detections/attack-surface-rules.md`

---

## Objective 3.4 Manage incident and alert layout

### D3-M12 Layout rule order
**Scenario:** A generic layout rule "all cases" sits above a specific rule "cloud cases". Cloud cases keep showing the generic layout.

What is the fix?

A. Delete the cloud layout
B. Drag the specific rule above the generic rule, because rules are evaluated in order until one applies
C. Rename the layout
D. Switch to a detached layout

**Correct answer:** B

**Detailed explanation:** The first rule that applies wins. Order from most specific to most general.

**Why the other options are wrong:**
* A: unnecessary.
* C: naming does not alter evaluation.
* D: detaching applies to system issue layouts and updates, not rule order.

**Related objective:** 3.4
**Documentation reference:** `configure-cortex-xsiam/customize-cases-and-issues/customize-case-fields-and-layouts/create-rules-for-case-layouts.md`

### D3-M13 Layout import behaviour
**Scenario:** A custom layout is exported from a dev tenant and imported into production. Production users see tabs that were hidden to certain groups in dev.

What is the cause?

A. Import always grants all users access
B. JSON import is unsupported
C. The layout is locked
D. Tab visibility permissions and display filters are not exported or imported; reapply them

**Correct answer:** D

**Detailed explanation:** Hide tab and Show empty fields settings are exported; tab permissions and display filters are not.

**Why the other options are wrong:**
* A: not how it works.
* C: custom layouts are not locked.
* B: JSON import is supported.

**Related objective:** 3.4
**Documentation reference:** `configure-cortex-xsiam/customize-cases-and-issues/customize-case-fields-and-layouts/case-layouts.md`

---

## Objective 3.5 Create custom dashboards and reporting templates

### D3-M14 Global filter has no effect
**Scenario:** A dashboard has a single-select global filter for severity, but changing it does not alter a widget. The widget query is `datamodel dataset = x | comp count() by xdm.issue.severity`.

What is the fix?

A. Increase the filter limit
B. Add a `$` parameter to the widget query, for example `filter xdm.issue.severity = $severity`, and bind it to the filter
C. Make the dashboard Public
D. Save as report

**Correct answer:** B

**Detailed explanation:** Global filters apply only to widgets whose XQL references the parameter with `$`.

**Why the other options are wrong:**
* A: the limit is 4 and not the cause.
* C: sharing does not wire parameters.
* D: reports use the same widgets.

**Related objective:** 3.5
**Documentation reference:** `.../monitor-dashboards-and-reports/advanced-configuration/add-parameters-to-a-custom-xql-widget.md`

### D3-M15 Imported dashboard shows No Data
**Scenario:** A dashboard is exported from tenant A and imported to tenant B. Widgets show "No Data".

What is the MOST likely reason?

A. Import always removes data
B. The dashboard is Restricted
C. Dataset names in the widget queries do not exist or differ in tenant B
D. Reports are scheduled

**Correct answer:** C

**Detailed explanation:** Imported dashboards may show No Data until dataset names are corrected. They are imported as Restricted and owned by the importer.

**Why the other options are wrong:**
* A: incorrect.
* B: Restricted affects access, not data.
* D: unrelated.

**Related objective:** 3.5
**Documentation reference:** `.../monitor-dashboards-and-reports/manage-dashboards-and-reports/import-and-export-dashboards-and-report-templates.md`
