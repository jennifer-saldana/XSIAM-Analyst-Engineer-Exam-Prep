[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# XQL Examples - Domain 2: Integration and Automation

**Docs snapshot: fetched 2026-12-08.** Each query has a purpose, the query, how to read it and an objective tag. **[V]** = the query or its datasets and fields appear in a fetched page (possibly adapted with a placeholder). **[K]** = built by me from verified field names but the exact query was not in the docs; test it in XQL Search first. Replace placeholders such as `<dataset>` and `<SN>` yourself. Run queries in Investigation & Response -> XQL Search [V].

Conventions: a dataset named `<vendor>_<product>_raw` follows the collector's Vendor and Product values [V].

---

## Part A - Ingestion verification (Objective 2.1)

### A1. Confirm a collector's data is arriving (generic) [K]
**Purpose:** first check after onboarding any source.
```
dataset = <vendor>_<product>_raw
| limit 10
```
**How to read:** rows mean the dataset exists and has data in the chosen time range. No rows: widen the time range, then check vendor/product spelling and collector status. Dataset naming pattern is [V].
**Objective:** 2.1

### A2. Palo Alto Networks firewall onboarding check [V]
**Purpose:** confirm a specific firewall is sending system logs through the NGFW integration.
```
dataset = panw_ngfw_system_raw
| filter log_source_id = "<SN>"
| limit 20
```
**How to read:** `<SN>` is the firewall serial number. Rows prove logs reach the tenant; also compare with the **Last communication** timestamp on the data source. Dataset and field are from the NGFW onboarding page.
**Objective:** 2.1 (network)

### A3. Event counts per firewall dataset over time [K]
**Purpose:** compare volume across NGFW log types.
```
dataset = panw_ngfw_traffic_raw
| comp count() as events by log_source_id
| sort desc events
```
**How to read:** each row is a firewall; a missing firewall or a very low count points to forwarding or licensing issues. The dataset name is [V]; the aggregation is a standard XQL pattern [K].
**Objective:** 2.1 (network)

### A4. Ingestion health: sources with zero events in the period [V]
**Purpose:** the documented building block for a "no logs from a data source" correlation rule.
```
preset = metrics_view
| comp sum(total_event_count) as total_event_count_sum by _collector_id, _collector_ip, _collector_name, _collector_type, _final_reporting_device_ip, _final_reporting_device_name, _broker_device_id, _vendor, _product
| filter total_event_count_sum = 0
```
**How to read:** each row is a source that sent nothing in the query window (the documented rule uses a 1-hour timeframe and hourly schedule). `metrics_view` fills zero rows at runtime, which is why the preset is preferred over `metrics_source`. Requires Cortex - Analytics; monitoring is BETA and cannot distinguish lag from loss.
**Objective:** 2.1 (verification)

### A5. Event volume and size by vendor and product [K]
**Purpose:** capacity and cost view per source.
```
preset = metrics_view
| comp sum(total_event_count) as events, sum(total_size_bytes) as bytes by _vendor, _product
| sort desc bytes
```
**How to read:** `total_event_count` and `total_size_bytes` are documented metrics aggregated in 5-minute periods [V]; the query shape is [K].
**Objective:** 2.1

### A6. Data freshness signals [K]
**Purpose:** spot sources that are late rather than silent.
```
preset = metrics_view
| filter data_freshness_ninetieth_percentile > 300
| fields _vendor, _product, _collector_name, data_freshness_median, data_freshness_ninetieth_percentile, last_seen
```
**How to read:** freshness values come in buckets (0, 30, 60, 300, 3600, 86400, 604800 seconds) and are estimates, not exact delays [V]. The threshold of 300 is arbitrary [K]. `last_seen` shows when the last real log was collected [V].
**Objective:** 2.1

### A7. Real ingestion latency on a raw dataset [V pattern]
**Purpose:** measure `_insert_time - _time` for a specific dataset, as the docs recommend instead of freshness metrics.
```
dataset = <vendor>_<product>_raw
| alter lag_sec = timestamp_diff(_insert_time, _time, "SECOND")
| filter lag_sec >= 0
| comp median(lag_sec) as p50_sec, approx_quantiles(lag_sec, 100) as q, count() as events by _device_id
```
**How to read:** high medians suggest source clock drift, buffering or network transit. Set the time picker (start with 24 hours). `_collection_timestamp` is populated only for supported collectors and is not populated for the XDR Collector, so do not rely on it there [V].
**Objective:** 2.1

### A8. Late events above a threshold [V pattern]
**Purpose:** count events delayed more than 30 minutes per device.
```
dataset = <vendor>_<product>_raw
| alter lag_min = timestamp_diff(_insert_time, _time, "MINUTE")
| filter lag_min > 30
| comp count() as late_events, min(_time) as first_late, max(_time) as last_late by _device_id
```
**How to read:** devices with many late events need source-side checks (time sync, buffering).
**Objective:** 2.1

### A9. Syslog reality check by format [K]
**Purpose:** find sources where vendor/product became "unknown".
```
dataset = unknown_unknown_raw
| limit 20
```
**How to read:** CEF/LEEF logs without vendor/product and a blank collector configuration become "unknown" [V behaviour]. The resulting dataset name follows the documented pattern but confirm the exact name in your tenant [K].
**Objective:** 2.1 (network)

### A10. Cloud identity directory data [K]
**Purpose:** confirm Cloud Identity Engine data is landing.
```
dataset = pan_dss_raw
| limit 10
```
**How to read:** rows confirm CIE sync after the activation wait of about 10 minutes. Dataset name is [V]; the query is [K].
**Objective:** 2.1 (identity)

### A11. Windows events from Winlogbeat or WEC [K]
**Purpose:** check Windows event collection.
```
dataset = microsoft_windows_raw
| comp count() as events by _collector_name
| sort desc events
```
**How to read:** `microsoft_windows_raw` is the documented dataset for Winlogbeat and WEC normalised logs [V]; `_collector_name` is a documented metric field; using it on this dataset is [K].
**Objective:** 2.1 (endpoint)

---

## Part B - Integration and collector health (Objectives 2.1 and 2.2)

### B1. Collector status changes [V]
**Purpose:** see when a Broker VM applet or instance changed state.
```
dataset = collection_auditing
| filter collector_type = "Local Agent Settings" and _broker_device_id = "<BROKER_ID>"
```
**How to read:** fields include `collector_type`, `instance`, `classification`, `description`, `_broker_device_id`, `_broker_device_name`, `_broker_ip_address`, `_time`. Status colours in the UI: green connected, orange warning, red error.
**Objective:** 2.1, 2.2

### B2. Warnings and errors in collection auditing [K]
**Purpose:** triage view of unhealthy collectors.
```
dataset = collection_auditing
| filter classification = "Warning"
| fields _time, collector_type, instance, description, _broker_device_name
| sort desc _time
| limit 50
```
**How to read:** `classification = "Warning"` appears in the docs example together with a collector_type filter; the full query is [K]. Add `"Error"` via `in (...)` if your tenant uses it.
**Objective:** 2.1, 2.2

### B3. Collector-type specific audit (example from docs) [V]
```
dataset = collection_auditing
| filter collector_type = "STRATA_IOT"
```
**How to read:** replace the collector type with the one you are checking (for example the Database collector for query overlap or long-running warnings).
**Objective:** 2.1

### B4. Fetch-based integration raw data (example from docs) [V]
**Purpose:** verify an integration is fetching events that a correlation rule turns into issues.
```
dataset = servicenow_v2_generic_alert_raw
| limit 10
```
**How to read:** this dataset is the one the documented ServiceNow v2 correlation rule queries. Rows present but no issues created: check the correlation rule is enabled. Other integrations use their own `<vendor>_<product>_raw` dataset.
**Objective:** 2.2

### B5. Scripts and commands behind integrations: error rate [K]
**Purpose:** which integration brand and instance fail most.
```
dataset = scripts_and_commands_metrics
| filter is_error = true
| comp count() as failures by brand, instance, name
| sort desc failures
| limit 20
```
**How to read:** fields `brand`, `instance`, `name`, `is_error` are documented [V]; whether `is_error` accepts the boolean literal `true` should be tested [K].
**Objective:** 2.2, 2.4.4

### B6. API call volume per integration [K]
**Purpose:** find chatty integrations that risk rate limits (relevant to engines).
```
dataset = scripts_and_commands_metrics
| comp sum(num_api_calls) as api_calls by brand, instance
| sort desc api_calls
| limit 20
```
**How to read:** `num_api_calls` is documented [V]. Heavy callers are candidates to run on an engine.
**Objective:** 2.2

---

## Part C - Playbook execution monitoring (Objective 2.4.4)

Datasets exclude Playground and debug-mode runs [V]. `playbook_status` and `task_status` can never be "running" because the data exists only after finish [V].

### C1. Failed playbook runs [V]
```
dataset = playbook_runs
| filter playbook_status = "failed"
| fields entity_id, playbook_name, playbook_id, start_date, _time, run_time
| sort desc start_date
```
**How to read:** each row is a failed run; use `entity_id` to find the issue. If the tenant stores the status in another casing, check with a `comp count() by playbook_status` first [K].
**Objective:** 2.4.4

### C2. Status distribution of runs [K]
```
dataset = playbook_runs
| comp count() as runs by playbook_name, playbook_status
| sort desc runs
```
**How to read:** compare failed vs finished per playbook. Fields are [V]; the aggregation is [K].
**Objective:** 2.4.4

### C3. Slowest playbooks [V]
```
dataset = playbook_runs
| filter run_time > 0
| comp avg(run_time) as avg_run_time, count() as runs by playbook_name
| sort desc avg_run_time
| limit 10
```
**How to read:** the doc example labels the average `avg_ms`, while the field table describes `run_time` as seconds and `net_duration` as milliseconds excluding waiting time. Treat the unit as **[K]** and confirm on your tenant before quoting numbers.
**Objective:** 2.4.4

### C4. Compare total time with active execution [K]
```
dataset = playbook_runs
| filter net_duration > 0
| comp avg(run_time) as avg_run_time, avg(net_duration) as avg_net_ms by playbook_name
| sort desc avg_net_ms
```
**How to read:** a large gap between run time and active execution suggests waiting (manual tasks, Ask tasks, sleeps) rather than slow scripts. Fields [V]; the comparison is [K]; mind the unit difference.
**Objective:** 2.4.4

### C5. Slowest tasks [V]
```
dataset = playbook_tasks
| filter duration > 0
| comp avg(duration) as avg_duration, count() as runs by task_name
| sort desc avg_duration
| limit 10
```
**How to read:** `duration` includes manual waiting time [V], so manual tasks will top the list. Exclude them with an additional `filter automated = true` if your tenant exposes the field as boolean [K].
**Objective:** 2.4.4

### C6. Most-used scripts [V]
```
dataset = playbook_tasks
| filter script_name != null
| comp count() as uses by script_name, script_id
| sort desc uses
| limit 20
```
**How to read:** shows which scripts matter most; prioritise tuning and testing there.
**Objective:** 2.4.3, 2.4.4

### C7. Tasks that needed retries or continued on error [K]
```
dataset = playbook_tasks
| filter retry_count > 0 or continue_on_error = true
| comp count() as occurrences, max(retry_count) as max_retries by task_name, playbook_name
| sort desc occurrences
```
**How to read:** fields `retry_count`, `continue_on_error`, `task_name` are [V]. `playbook_name` may not exist on `playbook_tasks`: if the query errors, remove it or join through `entity_id` [K].
**Objective:** 2.4.2, 2.4.4

### C8. Skipped tasks caused by missing content [K]
```
dataset = playbook_tasks
| filter skipped_because_missing_content = true
| comp count() as skipped by task_name
| sort desc skipped
```
**How to read:** field is [V]; a spike after a content pack update or deletion points to missing integrations or scripts (Objective 2.3).
**Objective:** 2.3, 2.4.4

### C9. Loop-heavy tasks [K]
```
dataset = playbook_tasks
| filter is_loop = true
| comp max(loop_iterations) as max_iterations, avg(loop_iterations) as avg_iterations by task_name
| sort desc max_iterations
```
**How to read:** `is_loop` and `loop_iterations` are [V]. Values near the default maximum of 100 suggest an exit condition that never triggers.
**Objective:** 2.4.2, 2.4.4

### C10. Sub-playbook runs and their parents [K]
```
dataset = playbook_runs
| filter is_sub_playbook = true
| comp count() as runs by playbook_name, parent_playbooks
| sort desc runs
```
**How to read:** `is_sub_playbook` and `parent_playbooks` are [V] (parent is empty for main playbooks).
**Objective:** 2.4.1, 2.4.4

### C11. Quiet-mode runs [K]
```
dataset = playbook_runs
| filter quiet_mode = true
| comp count() as runs by playbook_name
```
**How to read:** confirms job-based enrichment playbooks really run in quiet mode (no stored inputs/outputs).
**Objective:** 2.4.3

### C12. Automation rule priority effect [K]
```
dataset = playbook_runs
| comp count() as runs, avg(run_time) as avg_run_time by playbook_priority
```
**How to read:** `playbook_priority` is set on the automation rule (higher priorities run first) [V]; the aggregation is [K].
**Objective:** 2.4.1

---

## Part D - Putting it together

| Question | Start with |
|---|---|
| Did a new source arrive? | A1, A2 |
| Is a source silent? | A4 |
| Is a source late? | A6, A7, A8 |
| Did a collector change state? | B1, B2 |
| Is an integration noisy or failing? | B5, B6 |
| Which playbooks fail? | C1, C2 |
| Which playbooks are slow, and is it waiting? | C3, C4, C5 |
| Did a content update break tasks? | C8 |

Limitations: the ingestion health feature is BETA and its issues cannot trigger playbooks [V]; consider a scheduled query or external notification path instead [K].

Related: [Troubleshooting](Troubleshooting.md) | [Study-Guide-Part-3](Study-Guide-Part-3.md#244-debug) | [Domain 3](../Domain%203%20-%20Content%20Optimization/Domain-Overview.md)
