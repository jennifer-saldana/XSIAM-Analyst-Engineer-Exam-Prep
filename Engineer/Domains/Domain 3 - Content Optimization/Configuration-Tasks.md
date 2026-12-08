[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Configuration Tasks

> **Docs snapshot: fetched 2026-12-08.** Procedures are summarised from the fetched docs ([V]) with exact UI paths. Menu labels can change between releases: confirm in your tenant. Where a step is not documented it is marked [K]. Use placeholders only (`<API_KEY>`, `<BROKER_ID>`); keep TLS verification on for every API call or integration; never bind services to a wildcard address; bind only to a specific interface.

Task index: [1 INGEST](#task-1-create-an-ingest-parsing-rule) | [2 MODEL](#task-2-create-a-data-model-rule) | [3 Correlation](#task-3-create-a-scheduled-correlation-rule) | [4 BIOC](#task-4-create-and-test-a-bioc-rule) | [5 Indicator rule](#task-5-create-an-indicator-detection-rule) | [6 Case scoring](#task-6-create-a-case-scoring-rule) | [7 ASM rules](#task-7-enable-and-tune-attack-surface-rules) | [8 Layout and rule](#task-8-create-a-custom-case-layout-and-layout-rule) | [9 Dashboard and report](#task-9-build-a-parameterised-dashboard-and-report-template) | [10 IOC](#task-10-add-iocs-with-expiration)

---

## Task 1: Create an INGEST parsing rule
**Objective:** 3.1 | **UI path:** Settings > Configurations > Data Management > Parsing Rules [V]

**Prerequisites**
* Data Management View/Edit permission; Simulate needs administrator or Instance Administrator [V].
* A sample of the raw log and the vendor/product/target dataset values.
* Data already arriving, or sample logs to paste in Simulate.

**Steps**
1. Open Parsing Rules. Keep the **User Defined** view (default) [V].
2. Write the INGEST header with vendor, product, target_dataset (all mandatory). Decide `no_hit` (default keep) and `ingestnull` (default true) [V].
3. Add stages (`alter`, `filter`, `fields`, `drop` last). End every statement with `;` [V].
4. If a Broker VM reduction is needed, add a COLLECT section with `target_brokers` (`<BROKER_ID>` list or `*`) [V].
5. Switch to **Simulate**. Pick XQL Samples (up to 5 per vendor/product) or paste logs. Read Logs Output; use **Show diff** [V].
6. Save. Send fresh logs.

**Verify**
* `dataset = <target_dataset> | limit 20` shows the new columns [K query].
* `dataset = parsing_rules_errors` has no new rows for your vendor/product [V dataset].
* Notification Center has no "Parsing Rules Error" [V].
* `_time` is not equal to `_insert_time` for events with a source timestamp [K].

**Rollback**
* Remove or comment out the section (C-style `//` or `/* */`) and save [V comment syntax].
* Raw logs remain in `<vendor>_<product>_raw`, so no raw data is lost [V]. Data already parsed by the bad rule stays as-is [K].

---

## Task 2: Create a data model rule
**Objective:** 3.2 | **UI path:** Settings > Configurations > Data Management > Data Model Rules [V]

**Prerequisites**
* Data Management View/Edit.
* The dataset exists and has data (the AI-assisted generator needs 10+ logs in the last 90 days) [V].
* The XDM field list for the mapping you need (see network and authentication mandatory lists in [Study-Guide](Study-Guide.md#s32)).

**Steps**
1. Open Data Model Rules (User Defined Rules view) [V].
2. Add `[MODEL: dataset=<name>]` and `alter xdm.<group>.<field> = <source>` statements; use only `alter`, `filter`, `call` [V].
3. Optional shared `[RULE: name]` blocks invoked with `call` [V].
4. Add `config case_sensitive` at the start of the MODEL only if you need case-sensitive matching [V].
5. Save. Watch for the error icon [V].
6. (Optional) Enable modeling acceleration: Settings > Configurations > Data Management > Dataset Management, right-click the dataset > Enable Modeling Acceleration [V]. Data is accelerated only from that moment on.

**Verify**
* `datamodel dataset = <name> | fields xdm.* | limit 10` style query returns populated mapped fields [K exact query].
* No "Invalid Data Model Rules" notification [V].
* Management Audit Logs show XDM Config / Enabled entries [V].
* If accelerated: Query Center "Modeling Mode" column says Accelerated for a query with `config modeling_mode = accelerated` [V].

**Rollback**
* Disable the rule or remove the MODEL. Editing a default mapping stops Marketplace updates for it; to restore, remove your override [V behaviour; restore steps K].
* Disable acceleration from Dataset Management; historical accelerated data then cannot be queried accelerated [V].

---

## Task 3: Create a scheduled correlation rule
**Objective:** 3.3.1 | **UI path:** Threat Management > Detection Rules > Correlations > + Add Correlation, or XQL Search > Save as > Correlation Rule [V]

**Prerequisites**
* Detection Rules View/Edit and Query Center View/Edit [V].
* A tested XQL query (use XQL Search first) [V].

**Steps**
1. Paste the query. If it uses `comp`, `join` or other aggregation, choose **Scheduled**; real-time only supports `dataset`, `datamodel`, `filter`, `alter`, `fields`, `config case_sensitive` with a mandatory filter [V].
2. Set schedule: every 10/20/30 min, hourly (default), daily, or custom cron; timeframe up to 7 days [V].
3. Enable suppression (max 1 day) with the entity fields you want to de-duplicate on [V].
4. Action: first choose **Save to dataset**, not Generate issue [V best practice].
5. Fill issue settings later: name with `$field`, severity, category, description, drill-down query, MITRE, Issue Field Mappings (preconfigured recommended) [V].
6. Create it **disabled**; review; enable [V].

**Verify**
* Use **Preview Rule** / Execute Rule (scheduled only) [V].
* `dataset = correlations_auditing` shows Completed (not Error) [V dataset].
* Review the saved dataset rows (adds `_rule_id`, `_rule_name`, `_insert_time`) [V].
* Switch the action to Generate issue, confirm an issue appears with fields replaced.

**Rollback**
* Disable the rule (right-click > Disable) or delete it; export JSON first for a backup [V].

---

## Task 4: Create and test a BIOC rule
**Objective:** 3.3.2 | **UI path:** Threat Management > Detection Rules > BIOC > + Add BIOC [V]

**Prerequisites:** Detection Rules View/Edit, Query Center View/Edit [V].

**Steps**
1. Choose the XQL Search (or entity builder) method.
2. Query must filter on `event_type`; dataset `xdr_data` or `cloud_audit_log`; only `filter`/`alter` [V].
3. Click **Test BIOC** and review matches [V].
4. Set name (default `XQL-BIOC-...`), severity, MITRE (max 3), action, and for custom prevention a Restrictions profile (agent 7.2+) [V].
5. Save, then check the status.

**Verify:** View associated issues (right-click) after the telemetry occurs; Global Rule ID absent (custom rule) [V].

**Rollback:** Disable (full or agent/server partial) or Remove; Export (BIOC only) before editing [V]. Add an exception at Settings > Exceptions Configuration > IOC/BIOC Suppression Rules instead of loosening the logic [V].

---

## Task 5: Create an indicator detection rule
**Objective:** 3.3.3 | **UI path:** Threat Management > Detection Rules > Indicator Rules > Add Rule [V]

**Prerequisites:** View on Threat Intelligence and Rules; indicators exist at Threat Management > Threat Intelligence > Indicators [V].

**Steps (detection)**
1. Add Rule > Detection Rule. Fixed filters: Detectable = True, Status = Active [V].
2. Add filters (Verdict, Confidence, Type, Feed, MITRE...) [V].
3. Name (XTI: up to 75 chars, no special characters), severity, description; optionally Enable Historical Lookback (30 days, 200 events per indicator) [V].
4. Save.

**Steps (prevention)**
1. Add Rule > Prevention Rule (file SHA256/MD5 only) [V].
2. Inventory > Endpoints > Policy Management > Prevention > Profiles: edit a Restrictions profile, set "Custom Indicator Prevention Rules" Action Mode to Enabled, add the rule [V].

**Verify:** right-click > View related issues; indicator matches show source Threat Intelligence (detection) or XDR Agent (prevention) [V].

**Rollback:** Disable. Existing issues stay open [V]; close them manually.

---

## Task 6: Create a case scoring rule
**Objective:** 3.3.4 | **UI path:** Settings > Configurations > Cortex XSIAM - Analytics > Enable; Cases & Issues > Case Configuration > Case Scoring [V]

**Steps**
1. Enable Analytics [V].
2. Case Scoring > enable **SmartScore** (up to 48 hours for first calculation) [V].
3. Scoring Rules > enable **User Scoring Rules** > Add Scoring Rule [V].
4. Example: Score = 30, Base Rule = Root, filter `Issue Source=XDR BIOC AND Severity=Critical` [V].
5. Reorder with the arrows, then **Save** [V].

**Verify:** after calculation, cases matching the filter show the added score [K display detail]; check the SBAC scope if the rule is invisible [V].

**Rollback:** disable or delete the rule and save; scores recompute [K timing].

---

## Task 7: Enable and tune attack surface rules
**Objective:** 3.3.5 | **UI path:** Modules > Attack Surface > Policies > Attack Surface Rules [V]

**Prerequisites:** ASM add-on; Active Response add-on if you need remediation rules [V].

**Steps**
1. Filter the table; review Estimated Alert Count, Has Remediation Rule, Severity, Status [V].
2. Right-click > Enable on the rules you want (most are disabled by default) [V].
3. Right-click > change Severity if required (Critical can be set but is never a default) [V].
4. Wait up to 24 hours for new findings [V].

**Verify:** issues from the rule appear; Status = Enabled.

**Rollback:** Disable. New issues stop; open issues stay open and need manual closure [V].

---

## Task 8: Create a custom case layout and layout rule
**Objective:** 3.4 | **UI path:** Settings > Configurations > Object Setup > Cases (or Issues) > Fields / Layouts / Layout Rules / SLA Rules [V]

**Prerequisites:** Layout View/Edit; Cases & Issues View and Fields and Types recommended [V].

**Steps**
1. Fields: create any custom field (name and type are permanent) [V].
2. Layouts > New Layout (or duplicate a default; default/pack layouts are locked) [V].
3. Add tabs, sections, fields (max 50 case fields per section), buttons (scripts with mandatory args only) [V].
4. Optional display settings: restrict a custom tab to users/groups or add display filters [V].
5. Layout Rules > New Rule: define criteria, assign the layout, drag to the right order (evaluated top-down until one matches; none = default layout) [V].
6. SLA (optional): SLA Rules > Create SLA Rule, goal at least 30 minutes, add criteria [V].

**Verify:** open a matching case or issue, Investigate panel > **Layout Info** shows the layout [V].

**Rollback:** delete/disable the layout rule so the default layout applies; export the layout JSON first (tab permissions and display filters are not exported) [V]. For a detached issue layout, re-attach, noting it can overwrite changes [V].

---

## Task 9: Build a parameterised dashboard and report template
**Objective:** 3.5 | **UI path:** Dashboards & Reports > Dashboard Manager [V]

**Prerequisites:** Dashboards & Reports > Dashboards and Reports Enabled [V].

**Steps**
1. Dashboard Manager > Widget Library > Create widget > XQL widget. Write the query with `filter <field> = $param` [V].
2. Set visibility (default Restricted); Preview; set the Chart Editor [V].
3. Dashboard Manager > Create dashboard: drag widgets, optional Groups scope [V].
4. Configure up to 4 global filters; bind them to the `$` parameters; multi-select requires `in()` [V].
5. Optional drilldown: widget menu > Configure action on click [V].
6. Save, add a description, **Save as report** (or Reports > Create template). Set timeframe, schedule, Email/Slack, attach CSV if needed [V].
7. Share: owner assigns Viewer/Editor to users, groups or API keys; confirm the tenant toggle at Settings > Configurations > Access Management > Objects [V].

**Verify:** test the filter, open as a Viewer, send a test report [K test method].

**Rollback:** export JSON before changes; deleted items stay in Trash 30 days [V].

---

## Task 10: Add IOCs with expiration
**Objective:** 3.3.2 | **UI path:** Threat Management > Detection Rules > IOC > + Add IOC [V]

**Steps**
1. Single IOC: type, value, severity, reputation, reliability (A-E), expiration (Default / Specific date / No expiration) [V].
2. Bulk: CSV upload (up to 20,000 per file) [V].
3. Optional: set Default Rule Expiration per type (Never, 7, 30, 90, 180 days) [V].

**Verify:** the IOC list shows entries; backwards scan covers the first 10,000 matches [V].

**Rollback:** delete the IOC or let it expire; add an exception for noisy matches [V].
