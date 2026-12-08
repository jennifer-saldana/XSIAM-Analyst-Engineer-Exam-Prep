# XQL Stage and Function Cheat Sheet + 10 Worked Queries

> **Read this before using it.** Syntax tags: **[V]** appeared verbatim in the current docs I loaded this session. **[K]** is standard XQL from my product knowledge; field names especially (`action_process_image_name`, `agent_hostname`, `event_type`, ...) come from the `xdr_data` schema as I know it and **must be confirmed in your tenant's schema** before you rely on them. Where I was unsure of exact syntax I kept the example simple.
>
> **How to use this file:** type each worked query into **Investigation & Response → Search → XQL Search / Query Builder** [V path] in your lab. Change one thing at a time and watch the result.

---

## Part A: Stage cheat sheet

### A.1 Data-source line

| Syntax | Meaning | Tag |
|---|---|---|
| `dataset = xdr_data` | Query the standard dataset (**default** if omitted) | [V] |
| `dataset = <vendor>_<product>_raw` | A raw dataset from ingestion | [V naming] |
| `datamodel dataset in (a_raw, b_raw)` | XDM query over specific datasets (**recommended form**) | [V] |
| `datamodel dataset = *` | XDM across all mapped datasets (docs say prefer the `in (...)` form) | [V] |
| `preset = network_story` | Built-in stitched view | [V] |
| `config timeframe = ...` | Query-level time range (the time picker sets it automatically) | [V exists; value syntax K] |
| `config modeling_mode = accelerated` | Use accelerated (on-write) XDM data | [V] |
| `config case_sensitive = false` | Case-insensitive string comparison for the query | [K] |

### A.2 Stages

| Stage | Purpose | Skeleton | Tag |
|---|---|---|---|
| `filter` | Keep rows matching a condition | `filter <field> = "x" and <field2> in ("a","b")` | [K]; operators [V] |
| `fields` | Keep/reorder **columns** | `fields a, b, c` | [K] |
| `alter` | Create or modify a field | `alter new = <value or function>` (comma-separate several) | **[V]** |
| `comp` | Aggregate | `comp count() as n by agent_hostname` | [K] |
| `sort` | Order rows | `sort desc _time` | [K] |
| `limit` | Cap rows | `limit 100` | [K] |
| `dedup` | Remove duplicate rows by field(s) | `dedup agent_hostname` | [K] |
| `join` | Combine two queries on a key | `join type=inner (dataset = x \| fields a, b) as t t.a = field` | [K]: syntax is easy to get wrong |
| `union` | Append another query's rows | `union (dataset = other \| fields a)` | [K] |
| `iploc` | Add geo columns for an IP field | `iploc source_ip` | [K] |
| `arrayexpand` | One row per array element | `arrayexpand some_array` | [K] |
| `bin` | Bucket values (often time) | `bin _time span = 1h` | [K] |
| `window` | Window aggregation over ordered rows | | [K]: know the purpose only |
| `tag` | Add tags to results | `tag add "t1", "t2"` | **[V]** |
| `target` | Save results; **last stage** | `target type=dataset|lookup [append=true|false] <name>` | **[V]** |

### A.3 Operators [V from *Supported operators*]

| Operator | Notes |
|---|---|
| `=`, `!=`, `<`, `<=`, `>`, `>=` | Comparison |
| `and`, `or`, `not` | Boolean |
| `in (...)`, `not in (...)` | List membership; **`*` wildcards for strings**; `action_local_port in (5900,5999)` |
| `contains`, `not contains` | Substring (also arrays): `lowercase(actor_process_image_name) contains "psexec"` |
| `~=` | **Regex** |
| `incidr`, `not incidr` | IPv4 in CIDR; several CIDRs are OR-ed |
| `incidr6`, `not incidr6` | IPv6 |
| `intersects`, `does not intersect` | Any/none of listed values present |

### A.4 Functions

**Documented categories [V from the `alter` page]:** String `concat`, `lowercase`, `split`; JSON `json_extract_scalar`, `json_extract_array`; Conditional/null `if`, `coalesce`; Time `format_timestamp`; Math `add`, `multiply`, `divide`; Array `arraycreate`, `arraymap`, `arrayrange`.

**Common others [K]:** `to_string`, `to_integer`, `to_timestamp`, `parse_timestamp`, `extract_time`, `regextract`, `arraystring`, `len`, `uppercase`, `replace`, `json_extract`, `count`, `count_distinct`, `sum`, `avg`, `min`, `max`, `values`, `list`.

| Need | Typical function [K unless noted] |
|---|---|
| Normalise case | `lowercase(x)` [V] |
| Combine text | `concat(a, " ", b)` [V name] |
| Default for nulls | `coalesce(a, b, "unknown")` [V name] |
| If/else column | `if(cond, "yes", "no")` [V name] |
| Parse JSON text | `json_extract_scalar(json_field, "$.key")` [V name; path syntax K] |
| Epoch to text | `format_timestamp(...)` [V name] |
| Text to number | `to_integer(x)` |
| Pull a pattern | `regextract(field, "regex")` |
| Length | `len(x)` |
| Array to text | `arraystring(arr, ",")` |

> **Aggregate functions** (count, count_distinct, sum, avg, ...) are used inside `comp`, not `alter` [K].

### A.5 Reading order cheat

| Stage | Rows | Columns |
|---|---|---|
| `filter` | decreases | same |
| `fields` | same | decreases/reorders |
| `alter` | same | **adds** (appended at end [V]) |
| `comp` | **collapses** to groups | becomes aggregate + group-by columns |
| `dedup` | decreases | same |
| `sort` | same | same |
| `limit` | decreases | same |
| `join` | changes (matches) | increases |
| `union` | increases | aligned |
| `target` | same (and saves) | same |

---

## Part B: Ten worked queries (line by line)

> Each one: **Goal → Query → Line-by-line → What the result looks like → Variations/exam notes.** Field names are `xdr_data` style [K]; always confirm in the schema.

### Query 1: Newest PowerShell process events
**Goal:** list the 20 most recent PowerShell launches.
```
dataset = xdr_data
| filter event_type = ENUM.PROCESS and action_process_image_name = "powershell.exe"
| fields agent_hostname, actor_effective_username, action_process_image_command_line, _time
| sort desc _time
| limit 20
```
* **Line 1:** source = `xdr_data` (this line could be omitted: `xdr_data` is the default [V]).
* **Line 2:** `filter` keeps **only process events** *and* image name exactly `powershell.exe`. Exact match, so `PowerShell.exe` would not match unless you normalise case [K].
* **Line 3:** `fields` limits **columns** to four. Without it you would see dozens.
* **Line 4:** newest first by the system field `_time` [V name].
* **Line 5:** top 20 rows.
**Note:** `filter` removes rows; `fields` removes columns.

### Query 2: Count by host (top talkers of process launches)
**Goal:** which hosts launched the most PowerShell processes today?
```
dataset = xdr_data
| filter event_type = ENUM.PROCESS and lowercase(action_process_image_name) = "powershell.exe"
| comp count() as launches by agent_hostname
| sort desc launches
| limit 10
```
* `lowercase(...)` normalises case so `PowerShell.exe` matches too [V function name].
* `comp count() as launches by agent_hostname` **collapses** all rows to **one row per host** with a count [K syntax].
* The result has only **two columns**: `agent_hostname` and `launches`. A later `fields` referencing `action_process_image_name` would find nothing, because `comp` dropped it.
* `sort desc launches` ranks; `limit 10` keeps the top 10.

### Query 3: One XDM query across vendors (find a bad IP everywhere)
**Goal:** every connection to `203.0.113.50`, regardless of vendor.
```
datamodel dataset in (paloalto_ngfw_raw, zscaler_proxy_raw)
| filter xdm.target.ipv4 = "203.0.113.50"
| fields _time, _product, xdm.source.ipv4, xdm.source.user.username, xdm.target.ipv4
| sort desc _time
| limit 100
```
* **Line 1:** XDM source with **specific datasets** (the docs' recommended form over `*` [V]). Dataset names are illustrative [K].
* **Line 2:** the same filter works for both vendors because both are mapped to `xdm.target.ipv4` [K field name; `xdm.source.ipv4` [V]].
* **Line 3:** `_product` shows which product produced each row [K meaning].
* **Exam note:** using `dataset =` here would *break* the `xdm.*` fields. XDM needs `datamodel`.

### Query 4: Regex and CIDR filtering
**Goal:** double-extension executables (`invoice.pdf.exe`) talking to internal 10.x ranges.
```
dataset = xdr_data
| filter action_process_image_name ~= ".*?\.(?:pdf|docx)\.exe"
    and action_remote_ip incidr "10.0.0.0/8"
| fields agent_hostname, action_process_image_name, action_remote_ip, _time
```
* `~=` is **regex match** [V; pattern adapted from the docs' own example].
* `incidr` tests an IPv4 address against a CIDR block [V].
* `and` requires both.
* Multi-line formatting is fine; newlines don't matter, **pipes** separate stages (Shift+Enter makes a new line in the editor [V]).

### Query 5: Use `alter` to create a calculated field
**Goal:** add a `risk_label` column.
```
dataset = xdr_data
| filter event_type = ENUM.PROCESS
| alter proc = lowercase(action_process_image_name)
| alter risk_label = if(proc in ("psexec.exe", "mimikatz.exe"), "high", "normal")
| filter risk_label = "high"
| fields agent_hostname, proc, risk_label, _time
```
* `alter proc = lowercase(...)` creates a new field [V: alter syntax; the page's own example is `alter lower_case_log = lowercase(raw_log_data)`].
* Second `alter` uses `if(condition, then, else)` [V function name; usage K] and `in (...)` [V].
* `alter` **appends** new columns at the end; `fields` in the last line reorders them [V].
* You can combine assignments in one `alter`, comma-separated [V], but a field created in the same `alter` may not be usable in that same stage [K], which is why two stages are used here.

### Query 6: Count distinct, and why order matters
**Goal:** how many distinct hosts ran a suspicious hash?
```
dataset = xdr_data
| filter action_process_image_sha256 = "<sha256-here>"
| comp count_distinct(agent_hostname) as hosts
```
* `count_distinct` counts unique values [K]. Result: **one row, one column**.
* **Why filter first:** filtering before `comp` shrinks the data the aggregation touches [K]. The reverse order would first aggregate everything, then filter on a column that no longer exists.

### Query 7: Remove duplicates, then rank
**Goal:** the unique list of users that logged on, then the count per host.
```
dataset = xdr_data
| filter event_type = ENUM.STORY and event_sub_type = ENUM.LOGIN   // illustrative [K]
| dedup agent_hostname, actor_effective_username
| comp count() as distinct_user_logons by agent_hostname
| sort desc distinct_user_logons
```
* `dedup` keeps **one row per host+user combination** [K].
* `comp ... by` then counts those unique pairs per host.
* The `//` is a comment [V] explaining the filter is illustrative.
* **Trap:** `dedup` keeps the raw columns of the first row; `comp` replaces columns with aggregates.

### Query 8: Join two sources (and the docs' hint)
**Goal:** add user department from an HR lookup to endpoint process events.
```
dataset = xdr_data
| filter event_type = ENUM.PROCESS
| alter user = lowercase(actor_effective_username)
| join type = left (dataset = hr_users_lookup | alter user = lowercase(username) | fields user, department) as hr hr.user = user
| fields agent_hostname, user, hr.department
```
* **Right side** is a subquery (parentheses) aliased `as hr`.
* The **join condition** `hr.user = user` links on the lowercase key (normalising first avoids silent non-matches) [K].
* **Syntax caution [K]:** `join` syntax has several forms; confirm in the **XQL Command Reference → join** page. The docs also state that **`in` + `filter` can sometimes be better than `join`** [V]. For a list of IDs, prefer: `filter user in (<values>)`.

### Query 9: Time buckets: events per hour
**Goal:** trend of failed logons per hour.
```
dataset = xdr_data
| filter event_type = ENUM.STORY and action_evtlog_event_id = 4625    // illustrative [K]
| bin _time span = 1h
| comp count() as failures by _time
| sort asc _time
```
* `bin _time span = 1h` rounds times into **one-hour buckets** [K syntax].
* `comp count() by _time` counts per bucket.
* `sort asc _time` gives a left-to-right trend (useful for charting; **Graph query results** is a real docs page [V title]).

### Query 10: Save results as a lookup (the `target` rules)
**Goal:** keep a reference list of service accounts.
```
dataset = xdr_data
| filter actor_effective_username ~= "^svc_.*"
| fields actor_effective_username
| dedup actor_effective_username
| target type=lookup service_accounts
```
* `~=` regex for names starting with `svc_` [V operator].
* `dedup` ensures a unique list [K].
* `target type=lookup service_accounts`: **must be the last stage**; `append=false` is the default (overwrites); lookup size limit **50 MB** (30 MB through Dataset Management upload) [V].
* To add rather than overwrite: `target type=lookup append=true service_accounts` [V syntax pattern].
* After this, query it with `dataset = service_accounts` [V: datasets saved with `target` are queried with the standard `dataset =` syntax].

---

## Part C: Seven most common exam patterns about syntax

1. **"Which line starts an XDM query?"** → `datamodel dataset in (...)`.
2. **"What does `~=` do?"** → regex match.
3. **"Which stage reduces columns?"** → `fields`. **Reduces rows?** → `filter`/`limit`/`dedup`.
4. **"Which stage must be last?"** → `target`.
5. **"What dataset is used if none is named?"** → `xdr_data`.
6. **"Which operator tests membership in a network range?"** → `incidr`.
7. **"Which stage adds a calculated column?"** → `alter` (new column at the end).

## Part D: Debugging checklist (what to try when a query returns nothing)

| Check | Why |
|---|---|
| **Time picker** | Wrong time range is the #1 cause |
| **Dataset name** | Data may be in a `*_raw` dataset, not `xdr_data` |
| **Case** | `Powershell.exe` ≠ `powershell.exe` unless normalised or case-insensitive [K] |
| **Field type** | Number stored as string, so compare with a quoted string or convert first [K] |
| **Stage order** | A column dropped by `comp`/`fields` can't be used later |
| **XDM mapping** | `xdm.*` only exists for datasets with a data model rule [V logic] |
| **Dataset access** | Datasets can be Restricted [V] |
| **Forensics** | Excluded unless targeted [V] |
