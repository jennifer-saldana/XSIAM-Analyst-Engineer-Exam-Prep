# Palo Alto Networks Certified XSIAM Analyst: Study Guide
# DOMAIN 4: Data Analysis with XQL (14%)

> **Written for:** a candidate with limited XSIAM experience who has about one week to prepare.
> Blueprint source: *XSIAM Analyst Datasheet, August 2025*. Domain 4 covers 4.1, 4.2, 4.3, 4.4 (4.4.1 to 4.4.3) and 4.5 (4.5.1 to 4.5.3).

---

## 0. READ THIS FIRST

### 0.1 How this folder is organised

| File | Content |
|---|---|
| `00_Read_First_and_4.1-4.2_XDM.md` | Orientation, **4.1 Cortex Data Models (XDM)**, **4.2 Using XDMs to analyze events** |
| `01_4.3-4.4_XQL_Queries_Syntax_Schema_Data_Sources.md` | **4.3** Querying datasets, **4.4** Syntax, Schema, Data sources |
| `02_4.5_XQL_Options_Library_Helper_Scheduled.md` | **4.5** Query Library, XQL Helper, Scheduled queries |
| `03_XQL_Stage_Function_Cheat_Sheet_and_Worked_Queries.md` | Stages, functions, operators, **10 worked queries with line-by-line explanation** |
| `Knowledge_Checks_Easy_Medium.md` | 10 easy and 10 medium questions |
| `Knowledge_Checks_Hard.md` | 10 hard multi-concept questions |
| `Final_Review_Sheet.md` | Top 25 facts, top 10 traps, confused concepts, cram sheet |

**One-week plan for this domain (14% of the exam is a lot of questions):** Day 1: read this file (XDM). Day 2: read file 01 and **type every query in the lab or a tenant**. Day 3: file 02 and file 03. Day 4: Easy and Medium questions. Day 5: Hard questions. Day 6: cheat sheet and rewrite five worked queries from memory. Day 7: redo missed questions.

> **The single best study technique for this domain is to run queries.** XQL is a language. Reading about it is not enough. Several exam questions show a short query and ask what it returns.

### 0.2 Source confidence: what was verified and what was not

Two tags are used throughout, same as in Domain 1.

* **[V] Verified.** Checked against the current Cortex XSIAM documentation (cortex-docs.paloaltonetworks.com) while this guide was written.
* **[K] Product knowledge.** From general knowledge of Cortex XSIAM/XQL. I could not load the exact documentation page. Treat it as "very likely right; confirm in your tenant."

**Pages I could load and verify:**
* *XQL Language Structure*, *XQL language features*, *Supported operators*, *Datasets and presets* (under **Reference and developer docs → Cortex XQL → Get started with XQL**)
* *What are datasets?* (under **Configure Cortex XSIAM → Data management → Dataset management**)
* *Data model rules*, *Accelerated Cortex Data Modeling* (under **Data management → Data model rules**)
* *XSIAM Data Model Schema* landing page (sub-pages: Aliases, Consts, Fieldsets, Fields, System Fields)
* *Create XQL query*, *Manage your query library* and *Manage scheduled queries* (under **Detect, investigate and respond to threats → Investigation and response → Build XQL queries**)
* The XQL command reference pages for the **`target`** and **`alter`** stages

**Pages I could NOT load (so everything on them is [K]):**
* **XQL Helper**: no page found at the paths I tried. I can only say what the docs confirm indirectly (see 4.5.2).
* **How to create a scheduled query**, run cadence options and result handling. I could verify only the *management* page.
* The reference pages for most **stages** (`comp`, `join`, `union`, `window`, `iploc`, `arrayexpand`, `bin`, `dedup`, ...) and most **functions**.
* The XDM **Fields** page (naming convention examples). I verified a few real field names from the accelerated-modeling page instead (`xdm.alert.severity`, `xdm.source.ipv4`, `xdm.target.process.name`).

**Rule for exam day:** syntax tagged [K] in this guide is **standard XQL as I know it**. If a stage or function behaves differently in your tenant, **trust your tenant** and the XQL reference.

### 0.3 Names changed here too

| Datasheet / classic name | Newer docs/UI name [V] |
|---|---|
| Incident / Alert | Case / Issue |
| Cortex Data Model (XDM) | **Cortex Data Model (XDM)** (unchanged) |
| Query Builder (UI) | Still **Query Builder**; the "Create XQL query" page also calls the XQL tab **XQL Search** [V] |
| Query Center | **Query Center** (unchanged) [V] |

### 0.4 The big picture: where XQL sits in XSIAM

XQL (**Cortex Query Language**) is the language you use to **ask questions of the data lake**. Almost everything else in XSIAM is built on it:

```
 DATA IN                      STORAGE                         XQL                           WHAT USES XQL
┌──────────────┐ ingest ┌────────────────────┐        ┌──────────────────┐         ┌─────────────────────────────┐
│ XDR agent     │──────►│ DATASETS            │──────► │ dataset = ...     │───────► │ Investigation / hunting     │
│ Firewalls     │       │  xdr_data           │        │ datamodel dataset │         │ Correlation rules (Domain 1)│
│ Cloud / SaaS  │       │  <vendor>_<product>_│        │ preset = ...      │         │ BIOC rules (event queries)  │
│ Identity      │       │   raw               │        │ | stage | stage   │         │ Dashboards and widgets      │
│ 3rd-party via │       │  lookups, user, etc.│        └──────────────────┘         │ Scheduled queries           │
│ Broker VM     │       └────────┬───────────┘                  ▲                  │ Playbook tasks (Domain 3)   │
└──────────────┘                │ Data Model Rules              │                  └─────────────────────────────┘
                                ▼                               │
                      ┌────────────────────┐   datamodel dataset  │
                      │ XDM (normalized)    │──────────────────────┘
                      │ xdm.* fields        │
                      └────────────────────┘
```

Key links to other domains:
* **Domain 1:** correlation rules *are* XQL queries on a schedule; BIOC rules can be saved from a dataset query [V: "BIOC Rule ... must filter on the event_type field"].
* **Domain 2:** every investigation pivot ("show me all events for this host") is an XQL query.
* **Domain 3:** playbook tasks can run XQL; the playground can test it.
* **Domain 6:** lookups and indicators enrich queries.

### 0.5 The five-minute XQL primer (read before anything else)

An XQL query has **one data source** followed by **stages joined by pipes**:

```
dataset = xdr_data
| filter event_type = ENUM.PROCESS and action_process_image_name = "powershell.exe"
| fields agent_hostname, action_process_image_command_line, _time
| sort desc _time
| limit 20
```

Read it as a sentence: *"From the xdr_data dataset, keep only PowerShell process events, show only these three columns, newest first, top 20."*

* The **first line** names the data source (`dataset =`, `datamodel dataset =`, or `preset =`) [V: "A query usually starts by naming a data source: a dataset, preset, or Cortex Data Model (XDM)"].
* If you **omit the dataset**, the query runs against **`xdr_data`** by default [V].
* **Stages** are separated by the **pipe `|`** [V].
* **Comments**: `// single line` and `/* multi line */` [V].
* Each stage receives the output of the previous one, so **order matters** (filtering early is faster than filtering late) [K].

> **Exam tip:** many questions are really "what does this pipeline do?" Read **top to bottom**, one stage at a time, and write down the columns and row count after each stage.

---

# 4.1 Identify and describe Cortex Data Models (XDMs)

## 4.1.1 Overview

### What it is
The **Cortex Data Model (XDM)** is XSIAM's **unified schema**. Cortex XSIAM "maps logs from many sources into one unified data model with a consolidated schema, so you can query data the same way regardless of source or dataset" [V: *Data model rules*].

Without XDM, every vendor names things differently:

| Concept | Palo Alto NGFW log | Check Point log | Cisco ASA log | AWS CloudTrail |
|---|---|---|---|---|
| Source IP | `src` | `src` | `src_ip` | `sourceIPAddress` |
| User | `srcuser` | `user` | `username` | `userIdentity.userName` |

With XDM, all of them can be read as the **same field names** (for example `xdm.source.ipv4`, `xdm.source.user.username`) [fields named from the accelerated-modeling page: `xdm.source.ipv4` [V]; `xdm.source.user.username` [K]].

### Why it exists
1. **Cross-vendor queries.** One query works against every vendor mapped to the model. You write the detection once.
2. **Content portability.** Correlation rules, dashboards and playbooks shipped in Marketplace content packs can be vendor-neutral.
3. **Analyst speed.** An analyst memorises *one* field vocabulary instead of dozens.
4. **Consistent enrichment.** Normalised values (for example action results, event types) can be compared reliably across sources.

### Why analysts use it
* Hunt across **firewall + proxy + endpoint + cloud** in a single query: "show me every connection to this IP from any source".
* Run **detection logic** without knowing which firewall vendor the customer uses.
* Avoid writing a dozen vendor-specific queries.

### Real-world importance
In a mature SOC most hunting queries start with `datamodel`, because the SOC ingests 20-40 sources. Writing raw-dataset queries per vendor does not scale. **Exam writers test the concept ("why XDM?") and the syntax ("which line starts an XDM query?").**

## 4.1.2 Technical Deep Dive

### How XDM works: raw data to normalised data

```
 Raw log arrives
     │
     ▼
 [1] INGESTION: parsing rules (Domain 4 data side) shape the raw log into columns
     │            Result: a RAW DATASET  e.g.  paloalto_ngfw_raw / checkpoint_vpn_1_firewall_raw
     │            Schema is generated automatically from the log format (JSON, CEF, LEEF...) [V]
     ▼
 [2] DATA MODEL RULES: one rule maps ONE dataset to the data model [V]
     │            Rule = XQL transformations applied to each column → normalized rows [V]
     ▼
 [3] XDM: rows that follow the data-model schema (xdm.* fields)
     │
     ▼
 [4] YOU QUERY:   datamodel dataset in (<dataset>)  | filter xdm.source.ipv4 = "10.1.1.5"
```

### Key components

| Component | What it is | Notes |
|---|---|---|
| **Dataset** | A table of ingested records | Raw dataset, `xdr_data`, lookup, and so on |
| **Data Model Rule** | Maps one dataset's columns to XDM fields using XQL | Default rules ship in **Marketplace content packs**; you can write your own in the **Data Model Rules editor** [V] |
| **XDM schema** | The consolidated list of `xdm.*` fields, with datatype and dataclass | Reference: **XSIAM Data Model Schema** [V] |
| **XDM fields** | Normalised field names, dot-separated tree | Examples [V]: `xdm.alert.severity`, `xdm.source.ipv4`, `xdm.target.process.name` |
| **Consts** | Enumerated constant sets `XDM_CONST.*` with source values and their normalised XDM values [V] | Used to compare against normalised values |
| **Aliases** | Named groups of XDM fields you can reference in a filter stage [V] | Convenience across multiple fields |
| **Fieldsets** | Curated collections of XDM fields for a purpose [V] | |
| **System fields** | Reserved fields XSIAM populates automatically, such as `_time` and `_product` [V] | Available in every dataset |

### XDM field naming (what you need to recognise)
The model is a **tree**: container nodes group related fields, leaf nodes are single fields [V]. Names are dot-separated and start with `xdm.`

| Branch | Meaning | Example |
|---|---|---|
| `xdm.source.*` | The **initiator** of the activity (who/where it came from) | `xdm.source.ipv4` [V], `xdm.source.host.hostname` [K], `xdm.source.user.username` [K] |
| `xdm.target.*` | The **receiver** of the activity | `xdm.target.process.name` [V], `xdm.target.ipv4` [K], `xdm.target.port` [K] |
| `xdm.event.*` | Facts about the event itself | `xdm.event.type` [K], `xdm.event.outcome` [K] |
| `xdm.alert.*` | Alert-related attributes | `xdm.alert.severity` [V] |
| `xdm.network.*` | Network-specific attributes | `xdm.network.ip_protocol` [K] |
| `xdm.observer.*` | The device that *reported* the event [K] | `xdm.observer.name` [K] |

> **Why "source" and "target"?** A firewall log's *source IP* and an endpoint network event's *remote IP* both become the same concept. The model replaces "src/dst/remote/local" confusion with **who initiated** (`source`) and **who received** (`target`).

> **Do not memorise individual leaf names.** Learn the branches (`source`, `target`, `event`, `alert`, `network`, `observer`) and how to *find* a field: the **Schema reference** or the **auto-suggest** while typing `xdm.` in the XQL editor [K].

### On-read vs on-write: modeling modes [V]
This is a good exam topic because it is concrete and documented.

| | **Regular (on-read)** | **Accelerated (on-write)** |
|---|---|---|
| When the rule runs | At **query time** | At **ingestion** |
| Storage | No extra copy | A **persistent normalised copy** is stored |
| Default for `datamodel` queries | **Yes** [V: "By default, `datamodel` queries execute in `regular` (on-read) mode."] | No, opt-in |
| How to use | Just query | Enable acceleration on the dataset (per dataset or in bulk from **Dataset Management**) **and** add `config modeling_mode = accelerated` to the query [V] |
| Permissions | **View/Edit** RBAC for **Data Management** [V] | Same |
| Limits | | **Correlation rules are not supported**; acceleration must have been enabled **for the entire requested timeframe**; query must not use unmapped auto-enriched or unsupported `xdr_data` fields [V] |

Syntax detail [V]: `config modeling_mode = <accelerated | regular>` can be placed at the **query root**, where it applies to inner subqueries unless an inner statement overrides it.

### Default rules vs custom rules
* **Default rules** are installed with **Marketplace content packages** (for example the pack for a firewall) [V].
* **Custom rules** are written in the **Data Model Rules editor**, which has auto-complete and mapping suggestions and can map **multiple queryable datasets** [V].

### Parsing rules vs data model rules (a favourite trap)

| | **Parsing rules** | **Data model rules** |
|---|---|---|
| Purpose | Shape raw ingested data into columns/fields at ingestion | Map an **existing dataset** to the **XDM schema** |
| Input | The incoming raw log | **Dataset rows** [V] |
| Output | Fields in the raw dataset | **Normalised `xdm.*` rows** [V] |
| Where | Data management → **Parsing rules** [K] | Data management → **Data model rules** [V] |
| Runs | At ingestion (**on-write**) [K] | On-read (default) or on-write if accelerated [V] |

**Plain-English difference:** *parsing = get the data into the system with sensible columns; modeling = rename those columns to the shared vocabulary.*

### Dependencies
* **Data sources and collectors** (4.4.3): no dataset, no model.
* **Marketplace content packs**: supply default data model rules.
* **Permissions**: View/Edit on Data Management to change rules.
* **Correlation rules**: XDM-based rules are portable across vendors [K], but note on-write acceleration is not supported for correlation rules [V].

## 4.1.3 SOC Workflow Examples

### Scenario A: Hunt a bad IP across every vendor
1. Threat intel shares `203.0.113.50` as a C2 server.
2. The firewall, proxy, DNS and endpoint all log it with different field names.
3. The analyst runs **one** XDM query (see worked query 3 in file 03) filtering `xdm.target.ipv4`.
4. Result: hits from the firewall and the proxy, none from endpoint.
5. **Finding:** two internal hosts contacted the IP. **Response:** isolate both, block on firewall, create an IOC.

### Scenario B: New firewall vendor onboarded
1. The company replaces a firewall vendor. The SOC's existing XDM-based correlation rules **keep working** once the new vendor's content pack installs its default data model rule.
2. A raw-dataset rule would have needed rewriting.
3. **Lesson:** XDM protects detection investment from vendor changes.

### Scenario C: A dataset that "isn't showing up" in an XDM query
1. Analyst runs `datamodel dataset in (acme_app_raw)` and gets nothing, but the raw dataset has data.
2. Cause: **no data model rule maps that dataset** (it is raw only) [K logic from V definition: each rule maps one dataset].
3. Fix: install the content pack or create a rule in **Data Model Rules**. Until then, query the raw dataset directly.

### Scenario D: Slow XDM query on a large timeframe
1. A 30-day XDM hunt on a busy firewall dataset is slow because rules run **on read**.
2. The engineer enables **accelerated modeling** on the dataset for future data and adds `config modeling_mode = accelerated`.
3. **Caveat:** acceleration must cover the **entire** requested timeframe, so the query only accelerates once enough history exists since enabling [V].

## 4.1.4 Cortex XSIAM Navigation

| Task | Path |
|---|---|
| Data Model Rules | **Settings → Configurations → Data Management → Data Model Rules** [K path; page title [V]: *Data model rules*, under Configure Cortex XSIAM → Data management] |
| Enable accelerated modeling | **Dataset Management** (per dataset or bulk) [V] |
| XDM schema reference | **XSIAM Data Model Schema** (docs reference site) [V] with Aliases, Consts, Fieldsets, Fields, System Fields [V] |
| Default rules | Installed by **Marketplace** content packs (**Marketplace** / Cortex Marketplace) [V] |
| Run an XDM query | **Investigation & Response → Search → Query Builder / XQL Search**, with `datamodel dataset in (...)` [V] |
| Inspect datasets | **Settings → Configurations → Data Management → Dataset Management** [K path; [V] that Dataset Management exists] |

## 4.1.5 Key Terminology

| Term | Definition | Why it matters | Example |
|---|---|---|---|
| **XDM (Cortex Data Model)** | Unified, consolidated schema mapping logs from many sources into the same field names. [V] | Cross-vendor queries | `xdm.source.ipv4` |
| **Data model rule** | A rule that maps one dataset to the data model by applying XQL transformations per column. [V] | How data becomes XDM | Firewall dataset to XDM |
| **`datamodel dataset`** | XQL keyword that starts an XDM query. [V from *Create XQL query*] | Required first line | `datamodel dataset in (x_raw)` |
| **`xdm.*` field** | A normalised field in the XDM tree. [V] | The vocabulary | `xdm.target.port` [K] |
| **Const (`XDM_CONST.*`)** | Enumerated normalised constant values. [V] | Compare against standard values | `XDM_CONST.OUTCOME_SUCCESS` [K] |
| **On-read (regular)** | Rule runs at query time; default. [V] | Slower, flexible | Default |
| **On-write (accelerated)** | Rule runs at ingestion, stores normalised copy. [V] | Faster queries | `config modeling_mode = accelerated` |
| **Marketplace content pack** | Installable package that includes default data model rules. [V] | Source of default mappings | A firewall pack |
| **Source / Target** | Initiator vs receiver of an activity. [K] | Naming logic | `xdm.source.*` |
| **System fields** | Reserved auto-populated fields such as `_time`, `_product`. [V] | Always available | `_time` |

## 4.1.6 Frequently Confused Concepts

**XDM vs raw dataset vs `xdr_data`**
| | `xdr_data` | Raw dataset (`<vendor>_<product>_raw`) | XDM query |
|---|---|---|---|
| What | Standard built-in dataset; available in every instance [V]; contains raw EDR events and logs from third-party sources [V] | Created when data is ingested; schema auto-generated from the log [V] | A query over **normalised** fields across datasets |
| Fields | Agent/endpoint-style (`action_process_image_name`, `agent_hostname`) [K] | Vendor-specific | `xdm.*` |
| Starts with | `dataset = xdr_data` (default if omitted) [V] | `dataset = <name>` | `datamodel dataset in (...)` [V] |

**Parsing rules vs data model rules:** see table above.
**On-read vs on-write:** see table above.
**XDM vs "alias fields":** Aliases are **named groups of XDM fields** usable in a filter [V]; they are not a different data model.
**Asset vs entity (from your original list):** an *asset* is an inventoried device/application (Domain 6.6). An *entity* is an object referenced in analysis (user, host, IP). XDM fields describe entities in events; the asset inventory describes the asset itself [K].

## 4.1.7 Documentation References

| Concept | Section to find | Product area | Related reading |
|---|---|---|---|
| What XDM is; on-read vs on-write | **Data model rules** [V] | Configure Cortex XSIAM → Data management | **Accelerated Cortex Data Modeling** [V] |
| Acceleration prerequisites | **Accelerated Cortex Data Modeling** [V] | Data management → Data model rules | **Dataset management** |
| Field tree, consts, aliases | **XSIAM Data Model Schema**: Fields, Consts, Aliases, Fieldsets, System Fields [V] | XSIAM Data Model Schema reference | |
| Content packs | **Cortex Marketplace** [V title seen] | Configure Cortex XSIAM → Marketplace | |
| Datamodel query syntax | **Create XQL query** [V] ("XDM query: `datamodel dataset in (<dataset name>)`") | Investigation and response → Build XQL queries | **XQL Language Structure** |

## 4.1.8 EXAM FOCUS: 4.1

### What the Exam Wants You to Know
* XDM = **one normalised schema** for many sources; **purpose = cross-vendor queries**.
* **Data model rules map one dataset each**; defaults come from **Marketplace content packs**; custom rules are written in the **Data Model Rules editor**.
* **On-read is the default**; accelerated = **on-write**, needs dataset acceleration **and** `config modeling_mode = accelerated`; **correlation rules are not supported** for acceleration.
* Fields start with **`xdm.`** and are organised as a tree (source, target, event, alert...).

### Common Traps
1. "XDM queries start with `dataset =`." **False**: `datamodel dataset in (...)` [V].
2. "Accelerated modeling is on by default." **False.**
3. "A data model rule maps many datasets into one." Per the docs, **each rule maps one dataset**; the *editor* can map multiple queryable datasets [V], so read the question carefully: **a rule = one dataset; the editor = many rules**. (If an answer says "a rule takes dataset rows as input and returns normalised rows", that is correct.)
4. Confusing **parsing rules** (ingest) and **data model rules** (normalise).
5. Assuming XDM replaces raw datasets. Raw data remains; XDM is a **view of it**.

### Common Misunderstandings
* "XDM fields exist for every log automatically." Only datasets with a **mapping rule** appear.
* "`xdr_data` is XDM." `xdr_data` is the standard dataset; it *can* be queried through XDM when mapped, but it is not itself the model.

### High-Probability Exam Topics
Purpose of XDM; XDM query first-line syntax; on-read vs accelerated; where default rules come from; `xdm.source` vs `xdm.target`.

### Key Facts to Memorize
* `datamodel dataset in (<dataset>)` [V]
* Default mode = **regular (on-read)**; `config modeling_mode = accelerated` [V]
* Rule = **dataset rows in, normalised rows out** [V]
* Content packs install default rules [V]
* XDM field tree: `xdm.source`, `xdm.target`, `xdm.event`, `xdm.alert` ...

## 4.1.9 Memory Aids

### Quick Summary
*XDM = a universal translator. Parsing gets the data in; data model rules translate it; `datamodel` queries read the translation.*

### Important Facts
* One rule, one dataset.
* Default = on-read. Accelerated = on-write + the config line.
* Source initiates, target receives.

### Common Exam Clues
* "Query the same way regardless of vendor" → XDM.
* "Different vendors use different field names" → XDM / data model rules.
* "Queries are faster; copy stored at ingestion" → accelerated modeling.
* "Installed with the content pack" → default data model rule.

### Mnemonics
* **"PRM"** = **P**arse (ingest) → **R**ule (data model rule) → **M**odel query (`datamodel`).
* **"Source starts, Target takes."**

---

# 4.2 Use XDMs to analyze security events

## 4.2.1 Overview

### What it is
Using XDM in practice: writing queries that start with `datamodel dataset ...` and filter on `xdm.*` fields to answer **security questions** across multiple sources.

### Why it exists
Detection and hunting questions are about **activity**, not vendors: "who connected to this IP", "who logged on from where", "what processes ran". XDM lets the question stay vendor-neutral.

### Why analysts use it
* **Hunting** across vendors in a single query.
* **Building portable correlation rules** that work as data sources change.
* **Enrichment and reporting** with consistent field names (dashboards built on XDM do not break when a vendor changes).

### Real-world importance
The exam expects you to **read** and **choose** XDM queries for scenarios, and to know when XDM is the wrong tool (for example when the source has no data model rule or you need a vendor-specific field).

## 4.2.2 Technical Deep Dive

### The two query types [V from *Create XQL query*]

| | **XDM query** | **Dataset query** |
|---|---|---|
| First line | `datamodel dataset in (<dataset name>)` [V] | `dataset = <name>` [V] |
| Default if omitted | n/a: you must say it | `xdr_data` [V] |
| Field vocabulary | `xdm.*` (normalised) | Dataset-native fields |
| Scope | Datasets that have a data model rule | Any dataset |
| Best for | Cross-vendor hunts | Vendor-specific/native fields, raw-data debugging |

**Docs recommendation [V]:** target specific datasets with `datamodel dataset in (<dataset name>)` **rather than** `datamodel dataset = *`. The wildcard form scans every mapped dataset and is slow and noisy.

### Typical XDM analysis pattern
```
datamodel dataset in (paloalto_ngfw_raw, zscaler_proxy_raw)      // choose datasets
| filter xdm.target.ipv4 = "203.0.113.50"                         // normalised field
| fields _time, _product, xdm.source.ipv4, xdm.source.user.username, xdm.target.ipv4
| sort desc _time
| limit 100
```
* `_product` and `_time` are **system fields** available everywhere [V names].
* `_product` tells you **which vendor product produced each row** (useful after combining sources) [K].

### Choosing between XDM and dataset queries (decision rule)
* Need **several vendors at once** → XDM.
* Need a **vendor-specific field** the model does not carry → dataset query.
* Need **endpoint process detail** (command line, causality) → `xdr_data` fields (`action_process_*`) [K], or its `xdm.*` equivalents where mapped (for example `xdm.target.process.name` [V]).
* Need **maximum speed on huge ranges** → consider **accelerated modeling** [V], noting its limits.

### Time range
Use the **time picker** at the top right. Presets, recent ranges, relative time and calendar ranges are available; changing the picker sets **`config timeframe`** automatically but it only shows in the query text if you type it [V]. Typing `config timeframe` into the query is supported [V; exact value syntax [K]].

### Dependencies
* Datasets must have **mapping rules**.
* Permissions to the datasets (datasets have access states; new datasets default to **Restricted** [V]).
* Query Center/Query Builder permissions [V].

## 4.2.3 SOC Workflow Examples

### Scenario A: Impossible-travel check across VPN and SaaS
1. Analyst suspects account takeover for `jdoe`.
2. They query **authentication** data from the VPN and the SaaS identity provider with one XDM query on `xdm.source.user.username = "jdoe"`.
3. They add `iploc` to enrich the source IP with geography [K stage].
4. Finding: two countries within 20 minutes.
5. Response: disable the account, revoke tokens, open an incident.

### Scenario B: Lateral movement scoping
1. During an incident, the analyst needs every host that talked to the compromised server on 445.
2. XDM query on `xdm.target.ipv4` and `xdm.target.port = 445` [K] across firewall and endpoint network data.
3. `comp count(...) by xdm.source.host.hostname` shows the top talkers [K].
4. Response: isolate the top suspicious hosts.

### Scenario C: Choosing the wrong tool
1. Analyst needs the **PowerShell command line** of a process. XDM does not expose the exact field they need on that source.
2. They switch to `dataset = xdr_data` and filter `action_process_image_name`. [K]
3. **Lesson:** XDM is not always the answer.

### Scenario D: Building a portable rule
1. A correlation-rule author writes the rule on XDM fields so the same rule protects whichever firewall vendor is onboarded.
2. They keep **modeling_mode** at default (regular), because correlation rules do not support accelerated mode [V].

## 4.2.4 Cortex XSIAM Navigation

| Task | Path |
|---|---|
| Run XDM queries | **Investigation & Response → Search → XQL Search** (the page's wording) or **Query Builder → XQL** [V] |
| See what ran | **Investigation & Response → Search → Query Center** [V] |
| Time picker | Top right of the query editor [V] |
| Save a query | **Save as → Query to Library** [V] |
| Find XDM fields | Type `xdm.` in the editor and use suggestions (keyboard: arrows, Enter or Tab to select, Esc to close) [V for keyboard behaviour] |

## 4.2.5 Key Terminology

| Term | Definition | Why it matters | Example |
|---|---|---|---|
| **XDM query** | Query whose data source is `datamodel dataset ...` [V] | Cross-vendor | `datamodel dataset in (x_raw)` |
| **Dataset query** | Query using `dataset = <name>`; default `xdr_data` [V] | Native fields | `dataset = xdr_data` |
| **`config timeframe`** | Query-level time range statement [V] | Set via picker | |
| **`_product`** | System field showing the product that generated a row [K meaning; name [V]] | Source identification | `"Palo Alto Networks NGFW"` |
| **`_time`** | System field with the event time [V name] | Sorting/time filtering | |
| **Wildcard dataset** | `datamodel dataset = *` | Docs say prefer a specific list [V] | |

## 4.2.6 Frequently Confused Concepts
* **XDM query vs dataset query:** first line and field vocabulary differ.
* **Alert fields vs XDM `xdm.alert.*`:** `xdm.alert.*` describes alert attributes in the model [V name]; this is not the same as the Issues table in the UI.
* **Query Builder vs XQL Search vs Query Center:** see file 01, section 4.3.

## 4.2.7 Documentation References

| Concept | Section | Area |
|---|---|---|
| Two query types | **Create XQL query** [V] | Detect, investigate and respond to threats → Investigation and response → Build XQL queries → How to build XQL queries |
| Accelerated syntax | **Accelerated Cortex Data Modeling** [V] | Configure Cortex XSIAM → Data management → Data model rules |
| Field reference | **XSIAM Data Model Schema → Fields** [V] | Reference docs |

## 4.2.8 EXAM FOCUS: 4.2

### What the Exam Wants You to Know
* Choose **XDM** for multi-vendor questions and **dataset** queries for vendor-specific questions.
* Recognise XDM query syntax and use the **`xdm.`** vocabulary.
* Know that the docs prefer `datamodel dataset in (...)` over `datamodel dataset = *`.

### Common Traps
1. Using `dataset = ...` with `xdm.*` fields (the fields won't exist).
2. Using XDM when the dataset has no mapping rule.
3. Believing acceleration works for correlation rules [V: it does not].

### Common Misunderstandings
* "XDM query results look identical to raw results." XDM returns **normalised** columns and normalised values.

### High-Probability Exam Topics
First-line syntax; wildcard recommendation; source vs target; XDM vs dataset scenario choice; accelerated limits.

### Key Facts to Memorize
`datamodel dataset in (...)`; default `xdr_data` for dataset queries; recommended specific datasets over `*`; correlation rules unsupported for acceleration.

## 4.2.9 Memory Aids
**Quick summary:** *`datamodel` + `xdm.` = vendor-neutral. `dataset` + native fields = vendor-specific.*
**Important facts:** specific dataset list beats wildcard; picker sets timeframe.
**Common exam clues:** "multiple vendors", "same query regardless of firewall", "normalised".
**Mnemonic:** **"DM + XDM"**: *datamodel goes with xdm.*; **"D + native"**: *dataset goes with native fields.*
