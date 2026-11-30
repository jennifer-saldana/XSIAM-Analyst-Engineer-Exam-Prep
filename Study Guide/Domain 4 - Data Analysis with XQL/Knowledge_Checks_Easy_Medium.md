# Domain 4 Knowledge Checks: Easy (10) and Medium (10)

Original practice questions, not official exam items. Tags: **[V]** verified against current Cortex docs this session; **[K]** product knowledge to confirm in your tenant. Correct answers are deliberately spread across A to D.

---

# EASY QUESTIONS

### E1. What is the primary purpose of the Cortex Data Model (XDM)?
A. To store a second copy of every log for backup
B. To encrypt data in the data lake
C. To compress raw logs
D. To map logs from many sources into one consolidated schema so they can be queried the same way

**Correct answer: D** [V]
**Explanation:** XDM normalises field names across vendors so one query works across sources.
* **A:** Only *accelerated* modeling stores a normalised copy, and that is a performance feature, not the purpose.
* **B, C:** Not functions of XDM.
**Review:** *Data model rules*.

---

### E2. A query contains no dataset line. Which dataset does it run against?
A. `xdr_data`
B. `endpoints`
C. `network_story`
D. The most recently created dataset

**Correct answer: A** [V: "If you omit it, the query runs against xdr_data"]
* **B:** not the default. **C:** a preset, not the default. **D:** no such rule.
**Review:** *XQL Language Structure*; *Create XQL query*.

---

### E3. Which character separates stages in an XQL query?
A. Semicolon `;`
B. Pipe `|`
C. Comma `,`
D. Ampersand `&`

**Correct answer: B** [V]
* **A, C, D:** Not stage separators (commas separate fields/arguments inside a stage).
**Review:** *XQL Language Structure*.

---

### E4. Which first line starts an XDM query?
A. `preset = xdm`
B. `dataset = xdm`
C. `datamodel dataset in (<dataset name>)`
D. `model = xdm_all`

**Correct answer: C** [V from *Create XQL query*]
* **A:** `preset` selects a built-in curated view, not XDM. **B, D:** not valid forms.
**Review:** *Create XQL query*.

---

### E5. What does the `~=` operator do?
A. Matches approximately equal numbers
B. Matches values that do not equal
C. Joins two datasets
D. Matches a regular expression

**Correct answer: D** [V]
* **A:** no approximate-number operator. **B:** `!=` is not-equal. **C:** `join` is a stage.
**Review:** *Supported operators*.

---

### E6. What happens to a saved Query Library query when you share nothing?
A. It is private to you by default
B. It is visible to all tenant users
C. It runs on a schedule automatically
D. It is deleted after 30 days

**Correct answer: A** [V: "Private by default"]
* **B:** only if **Share with others** is turned on. **C:** library ≠ schedule. **D:** not documented.
**Review:** *Manage your query library*.

---

### E7. Which stage must be the last stage in a query?
A. `sort`
B. `target`
C. `limit`
D. `fields`

**Correct answer: B** [V]
* **A, C, D:** can appear in many positions.
**Review:** *target* stage page.

---

### E8. Which preset provides stitched network events with de-duplication?
A. `host_inventory`
B. `device_control`
C. `network_story`
D. `metrics_view`

**Correct answer: C** [V]
* **A:** host inventory/vulnerability data. **B:** USB events. **D:** ingestion health metrics.
**Review:** *Datasets and presets*.

---

### E9. Which dataset type is created when you save query results with the `target` stage?
A. Snapshot
B. Forensics
C. Correlation
D. User (or lookup)

**Correct answer: D** [V]
* **A:** snapshot = last successful import (for example Workday). **B:** forensics = collected by agent settings. **C:** correlation = saved data from a correlation rule.
**Review:** *What are datasets?*

---

### E10. Which statement about scheduled queries is correct?
A. They generate alerts with severity and MITRE mapping
B. They require no permissions
C. They run an XQL query at a set date/time or on a recurrence
D. They can only be created by Palo Alto Networks

**Correct answer: C** [V]
* **A:** that describes **correlation rules**. **B:** the Schedule button needs View/Edit on Scheduled Queries [V]. **D:** untrue.
**Review:** *Create XQL query*; *Manage scheduled queries*.

---

# MEDIUM QUESTIONS

### M1. Read this query. What does it return?
```
dataset = xdr_data
| filter event_type = ENUM.PROCESS
| comp count() as n by agent_hostname
| sort desc n
| limit 5
```
A. The 5 most recent process events
B. The 5 hosts with the most process events, with two columns: hostname and count
C. All process events, sorted by hostname
D. 5 columns of process data

**Correct answer: B** [K stage behaviour]
**Explanation:** `filter` keeps process events, `comp ... by` collapses to one row per host with a count, `sort` ranks, `limit` keeps top 5.
* **A:** no `sort desc _time`. **C:** rows were aggregated. **D:** `comp` produces only the group-by and aggregate columns.
**Review:** XQL stages; worked query 2.

---

### M2. An analyst wants one query that finds a bad IP across firewall and proxy data from two different vendors. What is the best approach?
A. A `dataset =` query per vendor with vendor-specific field names, then manual comparison
B. A scheduled query
C. A correlation rule
D. An XDM query using `datamodel dataset in (...)` and an `xdm.*` field

**Correct answer: D** [V]
* **A:** works but doesn't scale; XDM exists to avoid it. **B:** scheduling adds repetition, not normalisation. **C:** creates alerts; the question is an ad hoc hunt.
**Review:** *Data model rules*; *Create XQL query*.

---

### M3. After enabling accelerated modeling on a dataset yesterday, an analyst runs a 30-day XDM query with `config modeling_mode = accelerated` and it does not use acceleration. Why?
A. Accelerated mode needs a Broker VM
B. Acceleration must have been enabled for the entire requested timeframe
C. XDM queries can never be accelerated
D. The query must use `dataset =`

**Correct answer: B** [V]
* **A:** unrelated. **C:** they can. **D:** XDM uses `datamodel`.
**Review:** *Accelerated Cortex Data Modeling*.

---

### M4. Where do you go to see the results of past scheduled-query runs?
A. Right-click the row in Scheduled Queries and choose **Show executed queries**, which opens Query Center
B. Query Library → Show → Palo Alto Networks queries
C. Dataset Management → Lookups
D. Settings → Audit Log only

**Correct answer: A** [V]
* **B:** shows PANW system queries. **C:** lookups are datasets. **D:** not the documented route.
**Review:** *Manage scheduled queries*.

---

### M5. Which Save-as option requires the query to filter on `event_type`?
A. Query to Library
B. Widget to Library
C. Correlation Rule
D. BIOC Rule

**Correct answer: D** [V]
* **A, B:** no such requirement. **C:** correlation rules need compatibility but the `event_type` requirement is specific to BIOC.
**Review:** *Create XQL query*.

---

### M6. Why does this query return no `xdm.*` columns?
```
dataset = paloalto_ngfw_raw
| fields xdm.source.ipv4, xdm.target.ipv4
```
A. `fields` cannot select XDM fields
B. The `limit` stage is missing
C. A `dataset =` query uses the dataset's native fields; XDM fields need a `datamodel dataset` query
D. Raw datasets cannot be queried

**Correct answer: C** [V/K]
* **A:** `fields` can. **B:** limit doesn't affect columns. **D:** raw datasets are queryable.
**Review:** *Create XQL query*; XDM section.

---

### M7. A SOC lead wants a nightly refresh of a VIP user lookup from HR data. What combination achieves this?
A. A correlation rule with a high severity
B. A scheduled query whose last stage is `target type=lookup <name>`
C. A Query Library entry shared publicly
D. A BIOC rule on the HR dataset

**Correct answer: B** [V stage and schedule; combination K]
* **A:** alerts, not data refresh. **C:** shared ≠ run. **D:** BIOC detects behaviour.
**Review:** *target* stage; *Manage scheduled queries*.

---

### M8. A user cannot see the **Schedule** button. What is the most likely cause?
A. They lack View/Edit permission for Scheduled Queries
B. The query has no `limit`
C. The query is not in the library
D. The dataset is raw

**Correct answer: A** [V]
* **B, C, D:** not documented prerequisites.
**Review:** *Create XQL query*; *Scheduled Queries permissions*.

---

### M9. Which statement about data model rules is correct?
A. They run only at ingestion
B. Each rule maps one dataset to the data model, taking dataset rows in and returning normalised rows
C. They are written in Python
D. They are only editable by Palo Alto Networks

**Correct answer: B** [V]
* **A:** default is on-read; on-write only if accelerated. **C:** XQL transformations. **D:** you can write custom rules in the Data Model Rules editor.
**Review:** *Data model rules*.

---

### M10. Which list contains only Query Library save-time fields documented as metadata/parameters?
A. Query Name, Query Description, Labels, Share with others
B. Dataset, Stage, Operator, Limit
C. Time range, Severity, Domain, Score
D. Owner, Cadence, Retention, Target

**Correct answer: A** [V]
* **B, C, D:** not the library's save-time fields.
**Review:** *Manage your query library*.

---

## Self-scoring guide
* **Easy:** 9-10 solid; ≤7 reread 4.1 and 4.3.
* **Medium:** 8+ ready for hard; ≤6 rerun the worked queries in a lab, then redo.
