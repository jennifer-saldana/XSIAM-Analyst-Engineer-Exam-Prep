[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 3 - Content Optimization: Study Guide (hub, 3.1, 3.2, 3.3 overview)

> **Docs snapshot: fetched 2026-12-08.** Tags: **[V]** read in a fetched doc page, **[K]** product knowledge, confirm in tenant/docs. Original study material, not official exam content.

## Reading order and parts

| Order | File | Covers |
|---|---|---|
| 1 | **Study-Guide.md** (this file) | 3.1 parsing rules, 3.2 data model rules, 3.3 detection rules overview |
| 2 | [Study-Guide-Part-2](Study-Guide-Part-2.md) | 3.3.1 correlation, 3.3.2 IOC and BIOC, 3.3.3 indicator rules |
| 3 | [Study-Guide-Part-3](Study-Guide-Part-3.md) | 3.3.4 scoring, 3.3.5 ASM rules, 3.4 case/issue layouts, 3.5 dashboards and reports |

Support files: [Key-Concepts](Key-Concepts.md), [Architecture-and-Deployment](Architecture-and-Deployment.md), [Configuration-Tasks](Configuration-Tasks.md), [Troubleshooting](Troubleshooting.md), [XQL-Examples](XQL-Examples.md), [Cheat-Sheet](Cheat-Sheet.md).

Terminology: the datasheet says "incident" and "alert". Current docs and UI say **case** and **issue**. Section 3.4 therefore covers case layouts and issue layouts.

Jump: [3.1](#s31) | [3.2](#s32) | [3.3 overview](#s33) | [3.3.1](Study-Guide-Part-2.md#s331) | [3.3.2](Study-Guide-Part-2.md#s332) | [3.3.3](Study-Guide-Part-2.md#s333) | [3.3.4](Study-Guide-Part-3.md#s334) | [3.3.5](Study-Guide-Part-3.md#s335) | [3.4](Study-Guide-Part-3.md#s34) | [3.5](Study-Guide-Part-3.md#s35)

---

<a id="s31"></a>
## 3.1 Deploy parsing rules for unique data formats

#### What it is
Parsing rules are XQL-based files that decide how an incoming log becomes a record in a dataset: which vendor/product it belongs to, which dataset it lands in, which fields exist, how `_time` is computed, and which records are dropped. The language is XQLp (a restricted XQL subset). A file is made of sections: **INGEST** (mandatory), **COLLECT**, **CONST**, **RULE**, **EXTEND** (all optional) [V].

#### Why it matters
Unique formats (custom app logs, odd JSON, partial CEF, vendor-specific syslog) arrive as a single `_raw_log` string. Without a parsing rule, you cannot filter, correlate or model them. Good parsing also controls cost (drop noise early) and schema size (2,000-field limit per dataset) [V].

#### When it is used
* New data source with a custom format.
* Default parsing is wrong or incomplete (override a default rule, or extend one with EXTEND).
* Noise reduction before ingestion (COLLECT on the Broker VM, `drop` in INGEST).
* Adding tags to records, or computing `_time` from a non-standard timestamp.

#### Where it is configured (UI path)
Settings > Configurations > Data Management > **Parsing Rules** [V]. Requires **Data Management View/Edit**. The **Simulate** view needs Cortex XSIAM administrator or Instance Administrator permissions [V].

| Editor view | Behaviour [V] |
|---|---|
| User Defined (default) | Your rules, editable |
| Default Rules | Read-only; includes Marketplace-installed rules |
| Both | Combined |
| Simulate | Test against XQL samples (up to 5 per vendor/product) or your own logs; Logs Output shows Dataset, Vendor, Product, Output and Input logs; **Show diff** |

Empty output messages in Simulate: "Output logs is not available" and "No output logs. You can change your parsing rules and try again" [V].

#### How it interacts with other components
* **COLLECT** runs on the Broker VM before the data reaches the tenant. **INGEST** runs in the tenant. Order of sections in the file is irrelevant [V].
* INGEST output is the dataset that **data model rules** (3.2) read. A bad parse means empty XDM.
* Every vendor/product has a **raw dataset** `<vendor>_<product>_raw` that keeps all raw logs, even those dropped by rules [V].
* All parsing and XDM compile/runtime errors land in the system dataset **`parsing_rules_errors`**, plus a "Parsing Rules Error" notification [V].

#### Procedure (key settings)

Section reference [V]:

| Section | Header | Notes |
|---|---|---|
| INGEST | `[INGEST:vendor="", product="", target_dataset="", no_hit=keep\|drop, ingestnull=true\|false]` | vendor, product, target_dataset mandatory. `no_hit` default keep. `ingestnull` default true. Parameter names case-insensitive |
| COLLECT | `[COLLECT:vendor="", product="", target_brokers=(ID1, ID2) or *, no_hit=...]` | Runs on Broker VM before INGEST. No default COLLECT rules |
| CONST | `[CONST]` then `NAME = "text"` or integer | Reference with `$NAME` (no space). Only quoted or integer values. Case-insensitive, unique names |
| RULE | `[rule:name]` | Called with `call name`. One statement. Names unique, case-insensitive |
| EXTEND | `[EXTEND:ruleName content_id = "<pack>"]` | Runs right after the default RULE it extends; each rule extended only once |

Syntax rules [V]:
* Each statement ends with `;`. Comments are C-style (`//`, `/* */`).
* Allowed stages: `alter`, `fields`, `filter`, `join`, `call`. INGEST also allows `iploc`, `arrayexpand`, `drop`.
* `drop` must be the **last** stage of a statement and is **not** the same as `filter not`.
* Functions in all sections: `parse_timestamp`, `parse_epoch`, `regexcapture`. INGEST adds `arrayfilter`, `arraycreate`, `arraymerge`, `object_create`, `parse_cef`, `parse_cisco`, `parse_json`.
* No output stages. A RULE holds a single statement. `join inner` only against a lookup and must start with `dataset=`. `IN` takes literal lists only.
* `config case_sensitive = true|false` is supported **only inside INGEST**.
* Cannot create rules for `panw_ngfw_<text>_raw` datasets or `panw_observability_raw`.
* `_time` is mandatory. If null or invalid, `_insert_time` is used. For CEF/LEEF the parser tries `rt`, `start`, `end`, then `_insert_time`.
* `fields` in INGEST defines the dataset schema; it also lets ingestion resume when the 2,000-field limit is hit.

Workflow: write rule, **Simulate**, save, send test data, check the dataset and `parsing_rules_errors`. Full steps: [Configuration-Tasks](Configuration-Tasks.md#task-1-create-an-ingest-parsing-rule). Snippets: [XQL-Examples](XQL-Examples.md#1-parsing-rules).

#### Best practices
* Group rules with the same vendor, product, dataset and `no_hit` inside **one** INGEST section. Separate sections are evaluated independently, so one log can be ingested twice [V].
* Use `no_hit=drop` only when you are certain; records removed by `drop` count as no-match and are **not** kept even with `no_hit=keep` [V].
* Keep the raw dataset as your safety net; query `<vendor>_<product>_raw` when a parse looks wrong [V].
* Use CONST for repeated literals. Use `[rule:...]` plus `call` for reuse.
* Test in Simulate before enabling. Use `fields` to limit schema growth.
* Avoid `alter`/`fields` in COLLECT for vendors used by Analytics: modified logs are converted to JSON by the Broker (size growth) [V].

#### Common mistakes
| Mistake | Effect |
|---|---|
| Two INGEST sections for the same vendor/product/dataset | Duplicate ingestion [V] |
| Missing `;` | Compile error in `parsing_rules_errors` [V] |
| `regexcapture` in XQL Search | Fails: parsing rules only [V] |
| `drop` not last, or mistaken for `filter not` | Error or wrong result [V] |
| Space after `$` in `$NAME` | Constant not resolved [V] |
| EXTEND on a default rule you already overrode | EXTEND not applied [V] |
| Expecting EXTEND of a rule twice | Allowed only once [V] |
| `no_hit=drop` set casually | Unmatched logs discarded [V] |

#### Troubleshooting
1. Query `parsing_rules_errors` filtered by dataset/vendor/product. Read ERROR_CATEGORY (Compile, Data format, Runtime), ERROR_MESSAGE, RAW_LOG, START_LINE/END_LINE, XQL_TEXT [V].
2. Check the Notification Center for "Parsing Rules Error" [V].
3. Query the raw dataset to confirm logs arrive.
4. Re-run Simulate; use Show diff.
5. Some errors appear only after real logs are collected [V].
See [Troubleshooting](Troubleshooting.md#a-logs-arrive-but-fields-are-empty-or-wrong).

#### Operational considerations
* Changes affect **new** data only; already ingested records are not re-parsed [K].
* COLLECT sizing: Broker VM with at least 8 cores, 8 GB RAM, 512 GB disk; plan max 10K eps per core [V]. Image/OS facts (including Debian 13 images) belong to Domain 1, [K] here.
* The CSV Collector applet is not affected by COLLECT [V].
* Marketplace content updates parsing rules; your override stops you receiving that update for the overridden rule [K for parsing; V for data model].

#### Real-world example
A manufacturing app writes `key=value` pairs wrapped in syslog. The engineer builds an INGEST rule: `regexcapture` splits the line, `parse_timestamp` sets `_time`, `fields` limits to 12 columns, and a CONST holds the product name. In Simulate, "Show diff" confirms `_time` is no longer `_insert_time`. A second rule with `filter` + `drop` removes heartbeat lines.

#### Exam focus
* Mandatory section and mandatory parameters.
* Which stages/functions are legal where (`regexcapture` parse-only, `drop` last, `parse_cef` INGEST).
* `no_hit` behaviour, duplicate ingestion from separate sections.
* Where errors go (`parsing_rules_errors`).
* COLLECT = Broker VM, EXTEND = after default rule.

#### Memory aid
**I C C R E**: INGEST (must), COLLECT, CONST, RULE, EXTEND. "Ingest is the only one you cannot skip."

#### Related objectives
[3.2 data model rules](#s32) | [3.3.1 correlation](Study-Guide-Part-2.md#s331) | [Domain 2 data sources](../Domain%202%20-%20Integration%20and%20Automation/Domain-Overview.md) | [Domain 4 troubleshooting](../Domain%204%20-%20Maintenance%20and%20Troubleshooting/Domain-Overview.md)

---

<a id="s32"></a>
## 3.2 Deploy data modeling rules for data normalization

#### What it is
Data model rules (XQLm) map dataset fields to the **Cortex Data Model (XDM)** schema (`xdm.<group>.<field>`) so one query or detection works across vendors. Each file contains one `[MODEL: dataset=...]` per dataset and optional `[RULE: name]` blocks [V].

#### Why it matters
Normalised data lets correlation rules, Analytics, dashboards and XQL `datamodel dataset=...` queries work without vendor-specific field names. Analytics needs specific mandatory XDM fields to build network and authentication stories [V].

#### When it is used
* A custom or new dataset needs XDM mapping.
* A Marketplace default mapping is incomplete.
* You must feed Analytics (network, authentication stories).
* You want fast dashboards/queries on modeled data (accelerated modeling).

#### Where it is configured (UI path)
Settings > Configurations > Data Management > **Data Model Rules** (views: User Defined Rules, Default Rules read-only, Both) [V]. Acceleration: Settings > Configurations > Data Management > **Dataset Management**, right-click > Enable/Disable Modeling Acceleration; "Acceleration Settings" for the default on new datasets (Disabled by default) [V]. Case sensitivity override: Settings > Configurations > XQL Configuration > Case Sensitivity [V].

#### How it interacts with other components
* Input: dataset produced by parsing rules (3.1).
* Output: XDM fields queryable via `datamodel dataset = <name>`; used by correlation rules, indicator rule field mapping, widgets.
* System fields `_time`, `_insert_time`, `_vendor`, `_product` are auto-mapped [V].
* Invalid rules are auto-disabled and excluded from `datamodel` queries [V].
* **Correlation rules do not use acceleration; they run on-read** [V].
* Accelerated modeled data counts toward **Analytics GB** license consumption [V].

#### Procedure (key settings)

| Item | Detail [V] |
|---|---|
| MODEL header | `[MODEL: dataset=<name>, content_id=<only default rules>]`, one per dataset, mandatory |
| RULE header | `[RULE: name]`, invoked with `call` |
| Stages allowed | `alter`, `filter`, `call` only |
| Not allowed | `XDM_ALIAS` in rules (queries only) |
| Statement end | `;` |
| Field naming | `xdm.<group>.<field>`; temp variables allowed |
| ENUM values | `XDM_CONST.<NAME>` e.g. `XDM_CONST.IP_PROTOCOL_TCP` |
| Case | `config case_sensitive` at start of MODEL; default false |

**Execution modes [V]**

| Mode | How | Notes |
|---|---|---|
| On-read (regular) | Default | Rules applied at query time |
| On-write (accelerated) | Enable per dataset; query needs `config modeling_mode = accelerated` | Forward-looking only; reflects rules active at ingestion; unsupported: snapshot, user, lookup datasets; not Data Lake tier, cold storage, event forwarding; correlation rules unsupported |

For `xdr_data`, only a list of supported XDM fields accelerates (about 65 per the page; the overview says 60). One unsupported field makes the query fall back to regular [V]. Query Center has a hidden **Modeling Mode** column (Accelerated / Partially Accelerated / Regular / N/A) and "Modeling Reasoning" [V].

**Mapping for Analytics [V]**

| Story | Mandatory XDM fields | Key points |
|---|---|---|
| Network | 17 fields: `xdm.event.outcome`, `xdm.event.tags` (must include `XDM_CONST.EVENT_TAG_NETWORK`), `xdm.event.type` (contains "network"), `xdm.network.ip_protocol`, `xdm.network.protocol_layers`, `xdm.source.ipv4/ipv6/port/host.device_id/is_internal_ip/sent_bytes`, matching `xdm.target.*` | Missing mandatory field: event dropped from network story. `is_internal_ip` derived with `incidr()` |
| Authentication | 12 fields: `xdm.auth.service`, `xdm.event.operation`, `xdm.event.original_event_type`, `xdm.event.outcome` (SUCCESS or FAILED only), `xdm.event.tags` (EVENT_TAG_AUTHENTICATION), `xdm.event.type` (contains "authentication"), `xdm.network.ip_protocol`, `xdm.source.ipv4`, `xdm.source.port`, `xdm.source.user.upn`, `xdm.target.ipv4`, `xdm.target.port` | SSO/SaaS scope only (not Kerberos/NTLM/domain logons). Pads: `to_integer(0)` for ports, `""` for target IP, `IP_PROTOCOL_IP`. Identity analytics needs ITDR license. Same source via Marketplace and collector: duplicate stories |

Recommended extras for authentication: `xdm.logon.type`, `xdm.source.user_agent`, `xdm.source.host.device_category` [V].

**Enrichment [V]:** geolocation, user normalisation and DSS are enriched automatically at ingestion, only into NULL values; not for EDR events or cold storage; overriding is not recommended (if you do, override all related fields, fill empties with "unknown" or NULL); data ingested before XSIAM 1.3 not enriched.

AI-generated rules (preview) need Agents & LLM Experience enabled and at least 10 logs in the last 90 days in the dataset [V].

Snippets: [XQL-Examples](XQL-Examples.md#2-data-model-rules). Steps: [Configuration-Tasks](Configuration-Tasks.md#task-2-create-a-data-model-rule).

#### Best practices
* Start from the closest default mapping rather than from nothing; remember editing a default stops Marketplace updates for it [V].
* Map a small, high-value field set first (those required by Analytics and your detections).
* Use `config case_sensitive` consciously; BIOCs stay case-insensitive regardless [V].
* Use temporary variables and `[RULE]` blocks to keep MODEL readable.
* Validate with `datamodel dataset = <x> | fields xdm.*` style queries [K for exact query].
* Enable acceleration only for datasets that dashboards query heavily; remember license effect [V].

#### Common mistakes
| Mistake | Effect |
|---|---|
| Using `XDM_ALIAS` in a rule | Rule invalid [V] |
| Using stages other than alter/filter/call | Compile error [V] |
| Outcome values other than SUCCESS/FAILED for auth story | Event unusable for story [V] |
| Missing one mandatory network field | Event dropped from network story [V] |
| Expecting acceleration of old data | Only data after enablement [V] |
| Expecting correlation rules to benefit from acceleration | They run on-read [V] |
| Overriding enrichment fields partially | Inconsistent geo/user data [V] |
| Configuring the same source via Marketplace and a collector | Duplicate stories [V] |

#### Troubleshooting
* Invalid rule: automatically disabled, warning, Notification Center "Invalid Data Model Rules", error icon in editor [V]. Fix it and it is auto-enabled [V].
* Audit trail: Settings > Management Audit Logs (retained 365 days; types XDM Config, Disabled, Enabled) [V].
* Compile errors in `parsing_rules_errors` (category always Compile for data model rules) [V].
* Notification forwarding can send these to email or syslog [V].
* Accelerated query slow or "Regular": check Modeling Reasoning for unsupported field or pre-enablement time range [V].

#### Operational considerations
* Accelerated queries are described as capped at 20% slower than raw queries [V].
* Disabling acceleration means historical data cannot be queried accelerated [V].
* Audit entries for acceleration go to Management Audit Logs type Datasets [V].
* Referencing an unmapped field returns empty, not an error [V].

#### Real-world example
A custom SSO dataset lacks `xdm.source.user.upn`, so no authentication stories appear. The engineer maps the 12 mandatory fields, pads `xdm.target.port` with `to_integer(0)`, sets outcome only on SUCCESS/FAILED events, and the stories begin to build for new events. Existing events are not re-modeled retroactively in Analytics [K].

#### Exam focus
* MODEL/RULE structure, allowed stages, ENUM syntax.
* On-read vs on-write and what disables acceleration.
* Mandatory Analytics fields and the "drop from story" consequence.
* Auto-disable on invalid rule and where you see it.

#### Memory aid
**"MAP = Model, Alter, Prove"**: MODEL header, alter statements, prove it with a `datamodel` query. Acceleration needs **three yeses**: enabled now, enabled whole timeframe, all fields supported.

#### Related objectives
[3.1 parsing](#s31) | [3.3.1 correlation](Study-Guide-Part-2.md#s331) | [3.5 dashboards](Study-Guide-Part-3.md#s35) | [Analyst XDM](../../../Analyst/Domains/Domain%204%20-%20Data%20Analysis%20with%20XQL/00_Read_First_and_4.1-4.2_XDM.md)

---

<a id="s33"></a>
## 3.3 Manage detection rules to align with provided requirements (overview)

#### What it is
Detection rules turn data into **issues**. Under Threat Management > Detection Rules there are tabs: **BIOC, IOC, Correlations, Indicator Rules, YARA** [V]. Scoring rules (3.3.4) and attack surface rules (3.3.5) live elsewhere but belong to the same objective. "Align with provided requirements" means choosing the right rule type and tuning it to the stated need.

#### Why it matters
Each rule type fits a different requirement. Choosing wrongly costs coverage or noise. Auto-protections (disable at 5,000 hits per 24 hours) and caps (4,000,000 IOCs, 1,200 active scheduled correlations) are testable limits [V].

#### When it is used
| Requirement | Rule type |
|---|---|
| Known bad hash/domain/IP list | IOC (or indicator rules with TIM) |
| Behaviour on endpoint or cloud audit events | BIOC |
| Multi-source, joined, thresholded or scheduled logic | Correlation |
| Threat intel indicators matching events | Indicator rules |
| Prioritise cases and assets | Scoring rules, risk scores |
| Exposed internet assets | ASM rules |
| File content patterns on Windows endpoints | YARA (supplementary, not a listed sub-objective) [V] |

#### Where it is configured (UI path)
* Threat Management > Detection Rules [V]
* Case scoring: Cases & Issues > Case Configuration > Case Scoring [V]
* Risk scores: Inventory > Assets > Risk Scores [V]
* ASM: Modules > Attack Surface > Policies > Attack Surface Rules [V]
* Exceptions: Settings > Exceptions Configuration > IOC/BIOC Suppression Rules [V]

#### How it interacts with other components
Rules create issues; issues group into cases (Medium/High severity for correlation-created issues); scoring and layouts act on cases; playbooks trigger on issues; dashboards show results (see [Architecture-and-Deployment](Architecture-and-Deployment.md)).

#### Procedure (key settings)
**Permissions [V]:** Detection Rules View (read-only) vs View/Edit. Creating or editing BIOC and correlation rules also needs **Query Center View/Edit**. Extra: Prevention Rules, Request WildFire Verdict Change. Indicator rules need View on **Threat Intelligence** and **Rules** (Threat Management).

**Comparison**

| Rule | Dataset scope | Language | Limits [V] |
|---|---|---|---|
| IOC | `xdr_data` (incl. historical) | Value lists | 4,000,000 IOCs, 20,000 per upload file |
| BIOC | `xdr_data`, `cloud_audit_log` | XQL filter/alter, `event_type` required | Backwards scan first 10,000 matches; up to 3 MITRE entries |
| Correlation | Any dataset/datamodel | Full XQL (mode-dependent) | 1,200 active scheduled; schedule min 10 min; time frame up to 7 days |
| Indicator rule | `xdr_data`, `email_data`, `cloud_audit_logs`, `saas_audit_logs` (XTI) | Filter on indicators | Static list 1,000; dynamic 1,000,000 |
| Scoring | Cases | Filter + score | SmartScore up to 48h first calc |
| ASM rule | ASM scan results | Enable/severity | Opt-in; findings within 24h |

#### Best practices
* Test in XQL Search first, use **Test**, set the action to "Save data to a dataset" before generating issues, and create the rule **disabled** then enable [V: Custom detection rules insight].
* Duplicate or export a rule before editing [V: change management insight].
* Prefer correlation/BIOC for behaviour; IOC/indicators for known-bad values.
* With the Threat Intel Management add-on, use indicator rules instead of IOC for file/domain/IP [V].

#### Common mistakes
* Choosing IOC when the requirement is behaviour.
* Using real-time mode with unsupported stages.
* Forgetting Query Center permission when editing BIOC/correlation.
* Not tuning a rule that hits 5,000 per 24h (it is disabled automatically) [V].
* Editing a global BIOC (not possible; Save as New) [V].

#### Troubleshooting
Check rule status, "errors found" banner, `correlations_auditing`, permissions, and whether the target dataset has data. Detailed workflows in [Troubleshooting](Troubleshooting.md).

#### Operational considerations
Plan capacity (1,200 scheduled correlations), expiry of IOCs, exception management, and change control (export JSON before change).

#### Real-world example
Requirement: "alert when a service account logs in from a new country and the same host starts a new process within 30 minutes." This needs two sources and a join, so a scheduled correlation. A single suspicious process pattern would be a BIOC. A list of malicious domains from a feed would be indicator rules.

#### Exam focus
Match requirement wording to rule type; know each type's limits and the dataset restriction for BIOC; know mode differences for correlation.

#### Memory aid
**"B-I-C-I-S-A"**: BIOC behaviour, IOC value, Correlation join, Indicator feed, Score priority, ASM exposure.

#### Related objectives
[3.3.1](Study-Guide-Part-2.md#s331) | [3.3.2](Study-Guide-Part-2.md#s332) | [3.3.3](Study-Guide-Part-2.md#s333) | [3.3.4](Study-Guide-Part-3.md#s334) | [3.3.5](Study-Guide-Part-3.md#s335) | [Analyst Domain 6](../../../Analyst/Domains/Domain%206%20-%20Threat%20Intelligence%20Management%20and%20ASM/00_Read_First_and_6.1-6.2_Indicators_Verdicts.md)

Continue: [Study-Guide-Part-2](Study-Guide-Part-2.md)
