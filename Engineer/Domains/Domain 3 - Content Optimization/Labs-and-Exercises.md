[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Labs and Exercises

> Docs snapshot: fetched 2026-12-08. Run labs only in a lab or dev tenant, never production. Use placeholders (`<API_KEY>`, `<BROKER_ID>`, `<TENANT_FQDN>`) and keep TLS verification on for every API call. Do not bind any listener to a wildcard address; use a specific interface. Test data uses RFC 5737 addresses (203.0.113.x). UI paths are [V]; test logs are invented.

| Lab | Topic | Objective |
|---|---|---|
| [1](#lab1) | INGEST parsing rule with Simulate | 3.1 |
| [2](#lab2) | MODEL with authentication fields | 3.2 |
| [3](#lab3) | Correlation rule with field replacement | 3.3.1 |
| [4](#lab4) | BIOC, IOC and indicator rule | 3.3.2, 3.3.3 |
| [5](#lab5) | Case scoring and ASM rules | 3.3.4, 3.3.5 |
| [6](#lab6) | Layout and layout rule | 3.4 |
| [7](#lab7) | Parameterised dashboard and report | 3.5 |
| [8](#lab8) | Break and fix: parsing errors | 3.1 |

<a id="lab1"></a>
## Lab 1: INGEST parsing rule with Simulate
**Goal:** parse a JSON log, set `_time`, drop noise.
**Prerequisites:** Data Management View/Edit; Simulate needs administrator or Instance Administrator [V].
**Steps**
1. Settings > Configurations > Data Management > Parsing Rules, view User Defined.
2. Create `[INGEST:vendor="Lab", product="App", target_dataset="lab_app_raw", no_hit=keep]` with `alter` using `json_extract_scalar(_raw_log, "$.user")` and `fields` for the columns you need. End with `;`.
3. Open Simulate, paste three sample logs including one heartbeat and one with source IP 203.0.113.10.
4. Use Show diff.

**Expected result:** extracted columns appear; output rows match your intent.
**Verify:** after sending a test log, `dataset = lab_app_raw | limit 10` and `dataset = parsing_rules_errors` has no new rows for Lab/App [V datasets].
**Cleanup:** remove the section; raw logs remain in the raw dataset.
**Tags:** 3.1

<a id="lab2"></a>
## Lab 2: MODEL with authentication fields
**Goal:** map a custom SSO dataset to the 12 mandatory authentication XDM fields.
**Prerequisites:** a dataset with sample login events; Data Management View/Edit.
**Steps**
1. Settings > Configurations > Data Management > Data Model Rules.
2. Create a `[MODEL: dataset=lab_sso_raw]` with `alter` statements for the 12 fields (see [Study-Guide 3.2](Study-Guide.md#s32) and [XQL-Examples 2.4](XQL-Examples.md#2-data-model-rules)); outcome only SUCCESS or FAILED; pads `to_integer(0)`, `""`, `IP_PROTOCOL_IP`.
3. Save; confirm no error icon.

**Expected result:** `datamodel dataset = lab_sso_raw | fields xdm.source.user.upn` returns values [K query].
**Verify:** Notification Center has no "Invalid Data Model Rules"; Management Audit Logs show XDM Config.
**Cleanup:** disable or delete the MODEL.
**Tags:** 3.2

<a id="lab3"></a>
## Lab 3: Correlation rule with field replacement
**Goal:** build a scheduled threshold rule and validate with Save to dataset.
**Prerequisites:** Detection Rules View/Edit and Query Center View/Edit [V].
**Steps**
1. In XQL Search write a `comp count()` threshold query; confirm rows.
2. Save as > Correlation Rule (or Threat Management > Detection Rules > Correlations > + Add Correlation).
3. Scheduled, hourly, 1-hour timeframe; suppression on a key field; action **Save to dataset**; create disabled.
4. Enable, run **Execute Rule**, inspect the dataset (`_rule_id`, `_rule_name`, `_insert_time`).
5. Switch to **Generate issue**; set name `Threshold for $<field>`; test that the token is replaced; test the quoted form to see it NOT replaced.

**Expected result:** an issue with substituted values.
**Verify:** `dataset = correlations_auditing` shows Completed [V].
**Cleanup:** disable and delete the rule; export JSON first if you want to keep it.
**Tags:** 3.3.1

<a id="lab4"></a>
## Lab 4: BIOC, IOC and indicator rule
**Goal:** create one of each safely.
**Steps**
1. BIOC: Threat Management > Detection Rules > BIOC > + Add BIOC; XQL `dataset = xdr_data | filter event_type = PROCESS and action_process_image_name = "lab_tool.exe"`; click **Test BIOC**; leave disabled.
2. IOC: + Add IOC, a documentation-only value such as domain `lab.example.invalid`, severity Low, expiration Specific date (tomorrow).
3. Indicator rule: Indicator Rules > Add Rule > Detection Rule; filters Type = Domain, Verdict = Malicious; create disabled [V].
4. Observe the right-click actions of each (BIOC: Save as New, Export; Indicator rule: Disable/Enable, Save as new).

**Expected result:** rules listed with correct status.
**Verify:** try adding `comp` to the BIOC and observe the rejection [V rule].
**Cleanup:** delete all three.
**Tags:** 3.3.2, 3.3.3

<a id="lab5"></a>
## Lab 5: Case scoring and ASM rules
**Goal:** configure a scoring rule and review ASM rule tuning.
**Prerequisites:** Analytics available; ASM add-on for the ASM part.
**Steps**
1. Settings > Configurations > Cortex XSIAM - Analytics > Enable [V].
2. Cases & Issues > Case Configuration > Case Scoring: enable SmartScore, then User Scoring Rules; Add Scoring Rule with Score 30, Base Rule Root, filter `Issue Source=XDR BIOC AND Severity=Critical` [V]. Reorder and Save.
3. ASM: Modules > Attack Surface > Policies > Attack Surface Rules; sort by Estimated Alert Count; right-click one low-volume rule > Enable; change its severity.

**Expected result:** rule listed; remember first SmartScore calculation up to 48h and ASM findings up to 24h.
**Verify:** revisit after the waiting period.
**Cleanup:** disable the scoring rule and the ASM rule (open issues remain; close manually).
**Tags:** 3.3.4, 3.3.5

<a id="lab6"></a>
## Lab 6: Layout and layout rule
**Goal:** create a custom case layout and route cases to it.
**Prerequisites:** Layout View/Edit.
**Steps**
1. Settings > Configurations > Object Setup > Cases > Fields: create a custom short-text field (name and type are permanent).
2. Layouts > New Layout: add a tab with a section and your field; add a display filter on the tab.
3. Layout Rules > New Rule with specific criteria; drag it above generic rules.
4. Open a matching case and use **Layout Info**.

**Expected result:** matching cases show the new layout.
**Verify:** reorder the rule below a generic one and observe the change.
**Cleanup:** delete the rule, layout and field (check dependencies first).
**Tags:** 3.4

<a id="lab7"></a>
## Lab 7: Parameterised dashboard and report
**Goal:** build a widget with a `$` parameter, a global filter and a report template.
**Steps**
1. Dashboards & Reports > Dashboard Manager > Widget Library > Create widget > XQL widget with `filter <field> = $severity`; set visibility Restricted; Preview.
2. Create dashboard; add the widget; add a single-select global filter bound to the parameter.
3. Save; Save as report; set schedule one-time to yourself, Email only, no CSV.
4. Share Viewer to a test group; open as that user.

**Expected result:** filter changes the widget; viewer sees only data allowed by SBAC.
**Verify:** remove the `$` from the query and confirm the filter stops working.
**Cleanup:** delete dashboard and template (30-day Trash).
**Tags:** 3.5

<a id="lab8"></a>
## Lab 8: Break and fix parsing errors
**Goal:** generate and read parsing errors, and observe duplicate ingestion.
**Steps**
1. Create an INGEST with a deliberate missing `;` or a bad function name; Simulate.
2. Send a test log; then query `dataset = parsing_rules_errors | limit 20` [V dataset]; read ERROR_CATEGORY, ERROR_MESSAGE, START_LINE.
3. Fix and re-test.
4. Create two INGEST sections with overlapping filters and compare counts to see duplicates; merge them.

**Expected result:** errors appear then stop; duplicates disappear after merging.
**Verify:** counts raw vs target match your expectation.
**Cleanup:** remove the test sections.
**Tags:** 3.1
