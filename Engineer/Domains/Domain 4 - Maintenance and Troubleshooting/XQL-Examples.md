[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 XQL Examples: ingestion, parsing, agents and playbooks

Docs snapshot: fetched 2026-12-08. Run these in **Investigation & Response > XQL Search** . Hostnames, IDs and names in examples are placeholders.

## How to read the tags

| Tag | Meaning |
|---|---|
| **[V]** | The dataset or preset and every field used appear in a docs page fetched for this repository (snapshot above). The query itself may be adapted from a documented example |
| **[V-pattern]** | Dataset and fields are documented, but the exact query is my own composition of documented parts. Confirm the result in a tenant |
| **[K]** | Product knowledge, not verified in a fetched page. Confirm in the Schema tab before relying on it |

**General rules**
- Set the time picker first. Most queries here assume the last 24 hours.
- `metrics_view` is a **preset** (`preset = metrics_view`), not a dataset [V].
- Field names in `parsing_rules_errors` are documented in upper case (`ERROR_CATEGORY`, `RAW_LOG`, ...) [V]. If a filter returns nothing, check the case in the dataset Schema tab.
- Playbook field-name inconsistencies in the docs are listed in section 4.4.3 of [Study-Guide-Part-3.md](Study-Guide-Part-3.md#443-playbooks).

---

## 4.3.1 Data ingestion

### X1. Sources that sent no logs in the window (silent source finder) [V]

**Purpose:** detect a source that stopped, using the preset that fills in zero values.

```
preset = metrics_view
| comp sum(total_event_count) as total_event_count_sum by _collector_id, _collector_ip, _collector_name, _collector_type, _final_reporting_device_ip, _final_reporting_device_name, _broker_device_id, _vendor, _product
| filter total_event_count_sum = 0
```

**How to read it:** each row is a source with zero logs in the picked time frame. Group the output by `_broker_device_id`: if many rows share one broker, suspect that Broker VM (4.2.4 or 4.3.1), not each source. This is the documented example for a correlation rule (hourly schedule, 1 hour time frame, Issue Domain Health, Type Ingestion).

**Objective tag:** 4.3 (ingestion), 4.2 (Broker VM)

### X2. Volume per vendor and product (drop detection) [V-pattern]

**Purpose:** compare today with a baseline to find a drop that is not zero.

```
preset = metrics_view
| bin _time span = 1h
| comp sum(total_event_count) as events, sum(total_size_bytes) as bytes by _time, _vendor, _product
| sort asc _time
```

**How to read it:** chart events per hour per `_vendor`/`_product`. A step down (not a flat zero) points to source-side filtering, a format change, or parsing drops: next check X5. Fields `total_event_count`, `total_size_bytes`, `_vendor`, `_product` are documented metrics_view fields; the `bin` stage is standard XQL and is also used in the documented latency queries.

**Objective tag:** 4.3 (ingestion)

### X3. Which broker carries the traffic [V-pattern]

**Purpose:** find a shared failure point.

```
preset = metrics_view
| filter _broker_device_id != null
| comp sum(total_event_count) as events, max(last_seen) as last_seen by _broker_device_id
| sort asc events
```

**How to read it:** a broker at zero or with an old `last_seen` explains many silent sources at once. Pair with the Brokers tab Apps column and X4.

**Objective tag:** 4.3 (ingestion), 4.2 (Broker VM)

### X4. Collector or applet status history [V]

**Purpose:** see when a collector or Broker VM applet changed state and why.

```
dataset = collection_auditing
| filter collector_type = "Local Agent Settings" and _broker_device_id = "<BROKER_DEVICE_ID>"
```

Another documented form:

```
dataset = collection_auditing
| filter collector_type = "STRATA_IOT" and instance = "instance1"
```

**How to read it:** rows show connectivity changes, escalation or recovery, and the error/warning/information messages tied to status changes. Replace the `collector_type` value with the applet or integration type you are checking.

**Objective tag:** 4.3 (ingestion), 4.4 (integrations)

### X5. Ingestion latency by device (raw dataset) [V pattern from docs]

**Purpose:** measure real latency, not the freshness bucket.

```
dataset = <vendor>_<product>_raw
| alter lag_sec = timestamp_diff(_insert_time, _time, "SECOND")
| filter lag_sec >= 0
| bin _time span = 1h
| comp median(lag_sec) as p50_sec, approx_quantiles(lag_sec, 100) as q, count() as events by _time, _device_id
| alter p90_sec = arrayindex(q, 90)
| fields _time, _device_id, events, p50_sec, p90_sec
```

**How to read it:** `<vendor>_<product>_raw` is a placeholder for your raw dataset (for example the docs mention `panw_ngfw_traffic_raw`). Chart p50 and p90 over time: trend matters, not a single spike. One device high = local (clock, buffering, network); many at once = shared upstream or collector.

**Objective tag:** 4.3 (ingestion)

### X6. Who was late (more than 30 minutes) [V from docs]

```
dataset = <vendor>_<product>_raw
| alter lag_min = timestamp_diff(_insert_time, _time, "MINUTE")
| filter lag_min > 30
| comp count() as late_events, min(_time) as first_late, max(_time) as last_late by _device_id
| sort desc late_events
```

**How to read it:** the list of devices with delayed logs. Few rows = customer-side factors; many rows at the same time = upstream.

**Objective tag:** 4.3 (ingestion)

### X7. Freshness from metrics_view (typical, not maximum) [V]

```
preset = metrics_view
| filter _product = "<PRODUCT>"
| comp median(data_freshness_median) as typical_p50_sec, median(data_freshness_ninetieth_percentile) as typical_p90_sec by _device_id, _vendor, _product
```

**How to read it:** typical delay. Do **not** use `max(...)` and never quote `data_freshness_max_delay` as an actual delay (it is a bucket ceiling) [V].

**Objective tag:** 4.3 (ingestion)

### X8. Health issues (Health domain) [V]

```
dataset = alerts
| filter alert_domain = "DOMAIN_HEALTH"
```

**How to read it:** lists health issues (Ingestion, Collection, Correlation, Automation types). Add your own filter on the type or time. The Health Issues page shows the same data.

**Objective tag:** 4.3 (ingestion), 4.4 (all)

---

## 4.3.2 and 4.3.3 Normalization and parsing

### X9. Latest parsing and data model errors by category [V-pattern]

**Purpose:** triage parsing and XDM errors.

```
dataset = parsing_rules_errors
| comp count() as errors by _VENDOR, _PRODUCT, ERROR_CATEGORY, TARGET_DATASET
| sort desc errors
```

**How to read it:** `ERROR_CATEGORY` is Compile, Data format or Runtime. Many Data format errors for one vendor/product after a change = sender format changed. Compile = invalid regex or arguments in a rule. Field names are documented in upper case [V]; the `comp` stage is standard XQL.

**Objective tag:** 4.3 (parsing), 4.3 (normalization)

### X10. Errors with the offending raw log and rule text [V-pattern]

```
dataset = parsing_rules_errors
| filter _VENDOR = "<VENDOR>" and _PRODUCT = "<PRODUCT>"
| fields _time, ERROR_CATEGORY, ERROR_MESSAGE, RULE_TYPE, TARGET_DATASET, START_LINE, END_LINE, XQL_TEXT, RAW_LOG
| sort desc _time
| limit 50
```

**How to read it:** `RAW_LOG` is the raw log for parsing errors or the parsed log for Data Model Rule errors; `XQL_TEXT` is the section of the rule that failed; `NO_HIT` shows the no-match strategy of the group (add it to `fields` if needed) [V field list]. `_time` is documented as `_TIME` in the field table; both forms work in XQL if the system field is `_time`, confirm in your tenant [K for casing].

**Objective tag:** 4.3 (parsing), 4.3 (normalization)

### X11. Raw vs parsed volume check [V-pattern]

**Purpose:** confirm the loss is in parsing, not collection (raw has everything).

```
dataset = <vendor>_<product>_raw
| comp count() as raw_events
```

```
dataset = <target_dataset_name>
| comp count() as parsed_events
```

**How to read it:** run both for the same time range. Raw high and target low = parsing or no-match drop. Both low = collection or source. The raw dataset naming convention `<vendor>_<product>_raw` and its role (keeps all raw logs) are documented [V].

**Objective tag:** 4.3 (parsing), 4.3 (ingestion)

### X12. Correlation rule execution problems [V name, fields K]

```
dataset = correlations_auditing
| limit 100
```

**How to read it:** the dataset audits correlation rule executions; the Correlation health issue right-click action **Investigate Correlation Auditing** opens a prefilled query. The fields are documented with spaces in the docs and I did not verify exact filter syntax, so start with the right-click action and use the Schema tab to build filters. **[K for filters]**

**Objective tag:** 4.3 (ingestion), 4.4

---

## 4.4 Agents, integrations and playbooks

### X13. Failed playbook runs [V]

```
dataset = playbook_runs
| filter playbook_status = "failed"
| fields entity_id, playbook_name, playbook_id, start_date, _time, run_time
| sort desc start_date
```

**How to read it:** each row is a finished run. Docs example uses `"failed"`; the field table lists the value as "Finished, Failed", so confirm the exact value and case in your tenant [K for casing]. Playground and debug runs are not stored [V].

**Objective tag:** 4.4 (playbooks)

### X14. Slowest playbooks [V]

```
dataset = playbook_runs
| filter run_time > 0
| comp avg(run_time) as avg_run_time, count() as runs by playbook_name
| sort desc avg_run_time
| limit 10
```

**How to read it:** `run_time` is documented in seconds in the field table while the docs example names the alias `avg_ms`. Treat the unit as unverified and compare relative values only [K for unit]. `net_duration` is in milliseconds and excludes waiting time [V].

**Objective tag:** 4.4 (playbooks)

### X15. Slowest tasks [V]

```
dataset = playbook_tasks
| filter duration > 0
| comp avg(duration) as avg_duration, count() as runs by task_name
| sort desc avg_duration
| limit 10
```

**How to read it:** `duration` includes waiting time for manual tasks [V], so manual or ask tasks naturally top the list. Exclude them or check `retry_count` and `errors`.

**Objective tag:** 4.4 (playbooks)

### X16. Failing tasks with retries [V-pattern]

```
dataset = playbook_tasks
| filter retry_count > 0
| fields task_name, task_status, retry_count, continue_on_error, script_name, errors, duration
| sort desc retry_count
| limit 50
```

**How to read it:** repeated retries often mean an instance problem (401, 429, timeout). Move to the integration checks (4.4.2). The `error`/`errors` fields are documented as deprecated in favour of standardized error reporting: check the Schema tab for the current error field [V].

**Objective tag:** 4.4 (playbooks), 4.4 (integrations)

### X17. Most used scripts [V]

```
dataset = playbook_tasks
| filter script_name != null
| comp count() as uses by script_name, script_id
| sort desc uses
| limit 20
```

**Objective tag:** 4.4 (playbooks)

### X18. Commands and scripts that error, by integration instance [V-pattern]

```
dataset = scripts_and_commands_metrics
| filter is_error = true
| comp count() as errors by name, instance, brand
| sort desc errors
| limit 20
```

**How to read it:** includes executions from playbooks, rules, jobs and the Playground. Use `trigger_by_type` / `trigger_by_name` to separate them (fields documented [V]). The boolean literal syntax for `is_error` is unverified [K].

**Objective tag:** 4.4 (integrations), 4.4 (playbooks)

---

## Agent status and update queries

The documentation fetched for this domain does **not** document an endpoint inventory dataset with agent status columns, and I will not invent one. Use the console for agent state (Inventory > Endpoints > All Endpoints, columns Last upgrade status, Content Status, Endpoint Status [V, V-A5]) and use the following documented sources:

| Need | Where | Tag |
|---|---|---|
| Agent or collector health problems | X8 (Health domain) | [V] |
| Collector connectivity for XDR Collectors | X4 (`collection_auditing`) | [V] |
| Agent upgrade action status | Action Center (right-click > Additional data) | [V] |
| Agent fleet counts by version/status | Agent Management and IT Metrics system dashboards (names appear in the system dashboards page) | [V title only] |
| Endpoint inventory in XQL | `endpoints` dataset / Cytool state | [K] not verified here |

---

## Lab pairing

[Labs-and-Exercises.md](Labs-and-Exercises.md) Labs 3, 4 and 6 use X1 to X12; Lab 7 uses X13 to X18.

