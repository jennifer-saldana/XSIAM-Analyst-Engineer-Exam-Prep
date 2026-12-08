[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# XQL Examples for Domain 3 (parsing, data model, correlation, diagnostics, scoring)

> **Docs snapshot: fetched 2026-12-08.** Each example is tagged. **[V]** means the syntax pattern appears in a fetched documentation page (names and values here are lab placeholders, not customer data). **[K]** means the shape is product knowledge assembled from verified building blocks: test it in XQL Search or Simulate before relying on it. Vendors, datasets and IPs are fictional; IPs use RFC 5737 ranges.

Contents: [1 Parsing rules](#1-parsing-rules) | [2 Data model rules](#2-data-model-rules) | [3 Correlation rules](#3-correlation-rules) | [4 Diagnostics: raw dataset, errors, unmapped fields](#4-diagnostics-raw-dataset-errors-unmapped-fields) | [5 Dashboard widget and SLA queries](#5-dashboard-widget-and-sla-queries) | [6 Scoring and case data](#6-scoring-and-case-data) | [7 BIOC](#7-bioc)

---

## 1. Parsing rules

### 1.1 Minimal INGEST with `parse_cef` [V]
**Purpose:** convert a CEF string into a structured object at ingestion.
**Objective:** 3.1

```sql
[INGEST:vendor="test", product="parse_cef", target_dataset="test_parse_cef_raw", no_hit = keep]
alter raw = "Oct 2 10:06:18 FW01 CEF:0|Palo Alto Networks|PAN-OS|8.1.15-h3|end|TRAFFIC|1|rt=Oct 02 2022 17:06:18 GMT src=203.0.113.10 app=ssl proto=TCP"
| alter parsed = parse_cef(raw)
| fields parsed;
```

**How to read it:** the header names vendor, product and target dataset (all mandatory). `alter` creates a temp string, `parse_cef` returns an object, `fields` limits the stored schema to `parsed`. The closing `;` is required. The doc example simulates the source with `alter raw`; a real rule parses `_raw_log`.

### 1.2 COLLECT on the Broker VM plus INGEST [V]
**Purpose:** drop unwanted events before they leave the Broker VM, then parse the rest.
**Objective:** 3.1

```sql
[COLLECT:vendor="Apache", product="ApacheServer", target_brokers = (bvm1, bvm2, bvm3), no_hit = drop]
alter source_log = json_extract_scalar(_raw_log, "$.source")
| filter source_log = "WebApp-Logs"
| fields source_log, _raw_log;
[INGEST:vendor="Apache", product="ApacheServer", target_dataset = "dvwa_application_log"]
alter log_timestamp = json_extract_scalar(_raw_log, "$.timestamp")
| alter log_msg = json_extract_scalar(_raw_log, "$.msg")
| fields log_msg, log_timestamp, source_log, _raw_log;
```

**How to read it:** COLLECT runs on the listed brokers; with `no_hit=drop` events for this vendor/product that fail the filter are not passed on. Events for other vendor/product pairs pass untouched. Because `alter`/`fields` change the log, the broker converts it to JSON (size can grow). Broker IDs `bvm1..3` are placeholders.

### 1.3 CONST, RULE, `call`, and one INGEST group [V]
**Purpose:** reuse logic and constants inside one INGEST group.
**Objective:** 3.1

```sql
[CONST]
DEVICE_NAME = "ngfw";
[rule:basic_rule]
fields log_type, severity | filter log_type = "eal" and severity = "HIGH";
[ingest:vendor=panw, product=ngfw, target_dataset=panw_ngfw_ds, no_hit=drop]
filter log_type = "traffic" | alter url = json_extract(_raw_log, "$.url");
call basic_rule | drop device_name = $DEVICE_NAME;
```

**How to read it:** the INGEST section holds two statements, which means two parsing rules in one group, each evaluated independently. `$DEVICE_NAME` has no space after `$`. `drop` is the last stage of its statement. A log removed by `drop` is treated as no-match and is not kept even if `no_hit=keep`.

### 1.4 Adding tags [V]
**Objective:** 3.1

```sql
[INGEST:vendor="MSFT", product="Azure AD Audit", target_dataset="msft_ad_audit_tagging", no_hit=drop, ingestnull=false]
tag add "New Event1", "New Event2";
```

Or through a RULE:

```sql
[INGEST:vendor="Check Point", product="Anti Malware", target_dataset="malware_test", no_hit=drop, ingestnull=true]
alter xx = call new_tag_rule;
[RULE:new_tag_rule]
tag add "test1", "test2";
```

**How to read it:** tags make records easy to query. You cannot add tags to `panw_ngfw_<text>_raw` or `panw_observability_raw`.

### 1.5 EXTEND a default Marketplace rule [V structure, body K]
**Objective:** 3.1

```sql
[EXTEND:parse_ngfw_hipmatch content_id = "IronNet"]
alter extra_note = "reviewed";
```

**How to read it:** the EXTEND header must name the rule being extended and its `content_id` from the content pack. It runs right after the default RULE and works only if you have not overridden that default rule. Each rule can be extended once. The body here is a placeholder.

### 1.6 Group-safety anti-pattern (what NOT to do) [V]
**Objective:** 3.1

```sql
[ingest:vendor=panw, product=ngfw, target_dataset=panw_ngfw_ds, no_hit=keep]
filter raw_log not contains "issue";
[ingest:vendor=panw, product=ngfw, target_dataset=panw_ngfw_ds, no_hit=keep]
filter device_type not contains "agent";
```

**How to read it:** a row matching both filters is inserted **twice** because each section is standalone. Fix: one INGEST section with one combined statement.

### 1.7 `_time` from a custom timestamp [K]
**Purpose:** set `_time` from an application timestamp so records sort correctly.
**Objective:** 3.1

```sql
[INGEST:vendor="Acme", product="App", target_dataset="acme_app_raw"]
alter ts = json_extract_scalar(_raw_log, "$.ts")
| alter _time = parse_timestamp("%Y-%m-%dT%H:%M:%S", ts);
```

**How to read it:** `parse_timestamp` is documented as allowed in parsing rules [V]; the exact argument order and format string, and writing to `_time` this way, are [K]. Confirm in Simulate. If `_time` ends up null or invalid, `_insert_time` is used [V].

---

## 2. Data model rules

### 2.1 MODEL with a mapping [V]
**Objective:** 3.2

```sql
[MODEL: dataset=panw_ngfw_traffic]
filter appid = "dns"
| alter dns_helper = json_extract(event, "$.dns")
| alter xdm.network.dns.opcode = to_integer(json_extract_scalar(dns_helper, "$.opcode")),
        xdm.network.dns.is_truncated = to_boolean(json_extract_scalar(dns_helper, "$.is_truncated"));
```

**How to read it:** one MODEL maps one dataset. Only `alter`, `filter`, `call` are allowed. `dns_helper` is a temp variable that does not affect modeling. Targets must be real XDM fields.

### 2.2 RULE reused by MODEL, with an ENUM [V]
**Objective:** 3.2

```sql
[RULE: common_ngfw_modeling]
alter xdm.source.ipv4 = json_extract_scalar(actor, "$.client_ip")
| alter xdm.network.ip_protocol = if(
    proto = 6, XDM_CONST.IP_PROTOCOL_TCP,
    proto = 11, XDM_CONST.IP_PROTOCOL_UDP,
    proto);

[MODEL: dataset=panw_ngfw_traffic]
filter appid = "dns"
| call common_ngfw_modeling;
```

**How to read it:** `call` runs the shared rule. ENUM values use `XDM_CONST.`. Section order does not matter.

### 2.3 Overriding enrichment [V]
**Objective:** 3.2

```sql
[MODEL: dataset=okta_sso_raw]
| alter xdm.source.ip = actor->ip_address,
        xdm.source.location.country = actor->country,
        xdm.source.location.city = actor->geo.city;
```

**How to read it:** doc example of overriding fields that are normally enriched (geolocation). Not recommended. If you do it, override all related location fields and use "unknown" (or NULL to keep system enrichment) for empties.

### 2.4 Authentication mapping skeleton [K assembled from the [V] mandatory field list]
**Objective:** 3.2

```sql
[MODEL: dataset=acme_sso_raw]
alter xdm.auth.service = service_name,
      xdm.event.operation = XDM_CONST.OPERATION_TYPE_LOGIN,
      xdm.event.original_event_type = event_name,
      xdm.event.outcome = if(result = "ok", XDM_CONST.OUTCOME_SUCCESS, result = "fail", XDM_CONST.OUTCOME_FAILED),
      xdm.event.tags = arraycreate(XDM_CONST.EVENT_TAG_AUTHENTICATION),
      xdm.event.type = "authentication",
      xdm.network.ip_protocol = XDM_CONST.IP_PROTOCOL_IP,
      xdm.source.ipv4 = src_ip,
      xdm.source.port = to_integer(0),
      xdm.source.user.upn = user_upn,
      xdm.target.ipv4 = "",
      xdm.target.port = to_integer(0);
```

**How to read it:** covers the 12 mandatory authentication fields [V list]. The constant names `XDM_CONST.OPERATION_TYPE_LOGIN` and `XDM_CONST.OUTCOME_SUCCESS/FAILED`, and the use of `arraycreate` in a MODEL, are [K]: confirm exact enum names in the XDM schema reference. Outcome must be SUCCESS or FAILED only. Pads: `to_integer(0)` for ports, `""` for target IP, `IP_PROTOCOL_IP` [V].

### 2.5 Accelerated query [V flag, rest K]
**Objective:** 3.2

```sql
config modeling_mode = accelerated
| datamodel dataset = panw_ngfw_traffic
| fields xdm.source.ipv4, xdm.target.ipv4;
```

**How to read it:** `config modeling_mode = accelerated` asks for on-write data. It succeeds only when acceleration is enabled for the whole timeframe, the source is supported (XQL Search, PAPI, Dashboards) and all fields are supported. Otherwise the query runs regular. Check the Query Center "Modeling Mode" column. The exact combination of stages shown is [K].

---

## 3. Correlation rules

### 3.1 Threshold rule with field replacement [K shape, replacement rules V]
**Purpose:** flag a source that fails authentication many times.
**Objective:** 3.3.1

```sql
datamodel dataset = acme_sso_raw
| filter xdm.event.outcome = XDM_CONST.OUTCOME_FAILED
| fields xdm.source.user.upn, xdm.source.ipv4
| comp count() as fail_count by xdm.source.user.upn, xdm.source.ipv4
| filter fail_count >= 10
```

Issue name: `Repeated failed logons for $xdm.source.user.upn from $xdm.source.ipv4 ($fail_count)`

**How to read it:** scheduled mode (uses `comp`). `fields` precedes `comp` to reduce columns [V guidance]. Every `$` token refers to a column the query outputs; XDM fields keep their dots. Suppress on `xdm.source.user.upn` to prevent repeats. Not valid in real-time mode.

### 3.2 Real-time friendly rule [K shape, restrictions V]
**Objective:** 3.3.1

```sql
dataset = xdr_data
| filter event_type = PROCESS and action_process_image_name = "certutil.exe"
| alter cmd = action_process_image_command_line
| fields agent_hostname, actor_effective_username, cmd
```

**How to read it:** only `dataset`, `filter`, `alter`, `fields` and a mandatory `filter` are used, all permitted in real-time mode [V]. No `comp`, `join`, `call`, `top`, `transaction`, `time_frame_end`, `parse_epoch`.

### 3.3 Field replacement pitfalls [V rules]
**Objective:** 3.3.1

| Text in rule name | Result |
|---|---|
| `User $user_name failed` | Replaced if the query outputs `user_name` |
| `User "$user_name" failed` | **Not replaced** (inside double quotes) [V] |
| `Host $agent_hostname` but query lacks it | Not replaced [V] |
| `` $`Field Name` `` | Replaced for fields with special characters [V] |
| Value null / empty | Displays NULL / EMPTY [V] |

### 3.4 Ingestion health monitor [V pattern]
**Purpose:** detect sources whose event count drops to zero.
**Objective:** 3.3.1

```sql
preset = metrics_view
| comp sum(total_event_count) as total_event_count_sum by _vendor, _product
| filter total_event_count_sum = 0
```

**How to read it:** the docs example runs hourly with a 1-hour timeframe, suppression on, and issue domain Health. The `by` list here is simplified and is [K]; verify the grouping fields in the preset.

### 3.5 Trimming output to avoid "error while generating the alert" [V functions]
**Objective:** 3.3.1

```sql
dataset = xdr_data
| filter event_type = PROCESS
| alter cmd_short = rtrim(action_process_image_command_line, len(action_process_image_command_line) - 1000)
| fields agent_hostname, cmd_short
```

**How to read it:** the troubleshooting page recommends `arrayrange(array_field, 0, 1000)` for arrays and `rtrim(string_field, len(string_field) - 1000)` for strings, shorter names/descriptions, and static severity [V].

### 3.6 Save-to-dataset validation workflow [V workflow]
**Objective:** 3.3.1

1. Create the rule disabled with action **Save to dataset** (adds `_rule_id`, `_rule_name`, `_insert_time`).
2. Enable it and wait one or two runs.
3. Inspect the saved dataset in XQL Search (the dataset name is whatever you configured).
4. Switch the action to **Generate issue**.

### 3.7 Monitor correlation executions [K query on a V dataset]
**Objective:** 3.3.1

```sql
dataset = correlations_auditing
| filter status = "Error"
| fields rule_name, status, failure_reason, query_start_time, query_end_time
```

**How to read it:** `correlations_auditing` exists with statuses Initiated, Initiated Manually, Completed, Error and fields such as Rule ID, Name, Query start/end time, Failure reason, Retry attempts [V]. The lowercase column names above are [K]: check the schema in your tenant.

---

## 4. Diagnostics: raw dataset, errors, unmapped fields

### 4.1 Parsing errors [K query on V dataset]
**Objective:** 3.1, 3.2

```sql
dataset = parsing_rules_errors
| fields _time, error_category, error_message, rule_type, target_dataset, raw_log
| sort desc _time
| limit 50
```

**How to read it:** all parsing and XDM errors go to `parsing_rules_errors` [V]. Documented fields: ERROR_CATEGORY (Compile, Data format, Runtime), ERROR_MESSAGE, RAW_LOG, RULE_TYPE, TARGET_DATASET, START_LINE/END_LINE, XQL_TEXT, CONTENT_ID, NO_HIT, INGEST_NULL, `_VENDOR`, `_PRODUCT`. The column-name casing in XQL is [K]. Data model rule errors are always Compile category [V].

### 4.2 Raw dataset check [K shape, naming V]
**Objective:** 3.1

```sql
dataset = acme_app_raw
| limit 20
```

**How to read it:** every vendor/product has `<vendor>_<product>_raw` that keeps raw logs, ingested or not [V]. If your target dataset is empty but the raw dataset has rows, the parsing rule drops them or fails.

### 4.3 Compare raw and parsed volume [K]
**Objective:** 3.1

```sql
dataset = acme_app_raw
| comp count() as raw_count
```

Run it, then run the same `comp count()` on the target dataset over the same timeframe. A large gap points to `no_hit=drop`, `drop`/`filter` logic, or errors.

### 4.4 Find unparsed fields (value in the raw log but NULL as a column) [K]
**Objective:** 3.1

```sql
dataset = acme_app_raw
| filter _raw_log contains "user_agent" and user_agent = null
| limit 20
```

**How to read it:** if `_raw_log` contains the token but the column is NULL, the field was not extracted or `fields` excluded it. `fields` in INGEST defines the schema, and the dataset has a 2,000-field limit [V].

### 4.5 Find unmapped XDM fields [K]
**Objective:** 3.2

```sql
datamodel dataset = acme_sso_raw
| filter xdm.source.user.upn = null
| fields _time, xdm.source.ipv4, xdm.event.type
| limit 20
```

**How to read it:** referencing an unmapped field returns empty without failing [V], so empty results here mean the mapping is missing or the rule is invalid/disabled. Cross-check the Data Model Rules editor for the error icon and the Notification Center.

### 4.6 Count mapped versus total [K]
**Objective:** 3.2

```sql
datamodel dataset = acme_sso_raw
| alter has_upn = if(xdm.source.user.upn != null, 1, 0)
| comp count() as total, sum(has_upn) as mapped
```

---

## 5. Dashboard widget and SLA queries

### 5.1 Widget with a parameter [V pattern]
**Objective:** 3.5

```sql
datamodel dataset = issues_example
| filter xdm.issue.severity = $severity
| comp count() as issue_count by xdm.issue.severity
```

**How to read it:** `$severity` is the parameter bound to a global filter. Multi-select filters need `in($domain)` rather than `=` [V]. The dataset name is a placeholder and `xdm.issue.severity` is the documented parameter example. Without the `$` in the widget query, the global filter does nothing.

### 5.2 Multi-select parameter [V]
**Objective:** 3.5

```sql
filter domain in($domain)
```

### 5.3 Graph stage added by the Chart Editor [V pattern]
**Objective:** 3.5

```sql
... | view graph type=single subtype=standard xaxis=xdm.issue.severity yaxis=issue_count
```

### 5.4 SLA breach query [V functions]
**Objective:** 3.4

```sql
dataset = cases
| alter breached = is_sla_breached(resolution_sla), remaining_s = sla_time_remaining(resolution_sla)
| filter breached = true
| fields case_id, status, remaining_s
```

**How to read it:** `is_sla_breached` and `sla_time_remaining` are documented functions; remaining time is in seconds, negative when breached [V]. `case_id` and `status` exist in `cases` [V]. The comparison `breached = true` is [K].

### 5.5 Drilldown variables [V]
Open XQL Search drilldowns can use variables such as `$y_axis.value` and `$row.<col>`. The exact quoting form in a filter is [K]; copy it from the doc or from the drilldown dialog.

---

## 6. Scoring and case data

Case scoring and risk scoring are **configured in the UI** (SmartScore, User Scoring Rules; Inventory > Assets > Risk Scores). No XQL authoring syntax for scoring rules was found in the fetched pages. The rule in the doc example is expressed as filter `Issue Source=XDR BIOC AND Severity=Critical` with Score = 30 and Base Rule = Root [V].

### 6.1 Review cases [K]
**Objective:** 3.3.4

```sql
dataset = cases
| fields case_id, status
| limit 50
```

Only `case_id`, `status`, `resolution_sla` are confirmed column names for `cases` [V]. Any score column name is [K]: check the dataset schema first.

### 6.2 Validate the population a scoring filter would match [K]
**Objective:** 3.3.4

```sql
dataset = issues
| filter severity = "SEV_040_CRITICAL"
| comp count() as critical_issues
```

The column and enumeration value are [K]. Confirm the real names in the tenant.

---

## 7. BIOC

### 7.1 Documented BIOC filter [V]
**Objective:** 3.3.2

```sql
dataset = xdr_data
| filter event_type = PROCESS and event_sub_type = PROCESS_START and action_process_image_name ~= ".*?\.(?:pdf|docx)\.exe"
```

**How to read it:** BIOCs must filter on `event_type`; only `filter`, `alter` and non-aggregate functions; datasets `xdr_data` or `cloud_audit_log`; values evaluate case-insensitively. Use **Test BIOC** before saving.

### 7.2 Why this is invalid as a BIOC [V rules]
**Objective:** 3.3.2

```sql
dataset = xdr_data
| filter event_type = PROCESS
| comp count() as c by agent_hostname
| filter c > 50
```

`comp` is an aggregate and is not allowed in BIOCs. Move this to a scheduled correlation rule.

---

### Verification summary

| Block | Tag |
|---|---|
| 1.1 to 1.4, 1.6 parsing | [V] patterns from the INGEST, COLLECT, CONST, RULE, parse_cef pages |
| 1.5 EXTEND | [V] header structure, [K] body |
| 1.7 `_time` | [K] |
| 2.1 to 2.3 | [V] |
| 2.4, 2.5 | [K] shapes of [V] pieces |
| 3.x correlation | restrictions and replacement rules [V]; query shapes [K] |
| 4.x diagnostics | datasets and field list [V]; query syntax [K] |
| 5.x | parameters, SLA functions, `view graph` [V]; some syntax [K] |
| 6.x scoring | UI only [V]; XQL on cases/issues [K] |
| 7.x BIOC | [V] |
