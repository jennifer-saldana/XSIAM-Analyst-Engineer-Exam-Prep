[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Cheat Sheet: Domain 3 Content Optimization

> Docs snapshot: fetched 2026-12-08. All rows [V] unless tagged [K].

<a id="cs31"></a>
## 3.1 Parsing rules

| Item | Fact |
|---|---|
| Path | Settings > Configurations > Data Management > Parsing Rules |
| Views | User Defined (default), Default Rules (read-only), Both, Simulate |
| Sections | INGEST (mandatory), COLLECT, CONST, RULE, EXTEND (optional); order irrelevant |
| INGEST mandatory params | vendor, product, target_dataset |
| `no_hit` | default keep; drop discards unmatched; keep retains in `_raw_log`, other columns NULL |
| `ingestnull` | default true |
| Stages | `alter`, `fields`, `filter`, `join`, `call`; INGEST also `iploc`, `arrayexpand`, `drop` |
| `drop` | last in statement; not `filter not`; removed logs not kept even with `no_hit=keep` |
| `regexcapture` | parsing rules only |
| COLLECT | runs on Broker VM before INGEST; not for CSV Collector applet; no defaults |
| CONST | `$NAME`, no space; quoted string or integer |
| EXTEND | after default RULE; once per rule; not if overridden |
| Raw dataset | `<vendor>_<product>_raw` keeps every raw log |
| Field limit | 2,000 per dataset |
| `_time` | mandatory; falls back to `_insert_time` |
| Errors | `parsing_rules_errors`; Compile / Data format / Runtime |
| Duplicates | separate INGEST sections with same keys = double ingestion |
| Blocked datasets | `panw_ngfw_<text>_raw`, `panw_observability_raw` |

<a id="cs32"></a>
## 3.2 Data model rules

| Item | Fact |
|---|---|
| Path | Settings > Configurations > Data Management > Data Model Rules |
| Sections | `[MODEL: dataset=]` (one per dataset), `[RULE: name]` |
| Stages | `alter`, `filter`, `call` only; no `XDM_ALIAS` |
| ENUM | `XDM_CONST.<NAME>` |
| Auto-mapped | `_time`, `_insert_time`, `_vendor`, `_product` |
| Modes | on-read (default), on-write accelerated |
| Accelerated query | `config modeling_mode = accelerated` |
| Acceleration rules | forward-looking, whole timeframe, supported source and fields; correlation not supported |
| Unsupported datasets | snapshot, user, lookup |
| License | accelerated data counts to Analytics GB |
| Network analytics | 17 mandatory XDM fields |
| Authentication analytics | 12 mandatory fields; outcome SUCCESS or FAILED |
| Invalid rule | auto-disabled, notification, fixed rule auto-enabled |
| Audit | Management Audit Logs, 365 days |
| Enrichment | geo, user, DSS; NULL values only; not EDR, not cold storage |

<a id="cs33"></a>
## 3.3 Detection rules overview

| Tab / area | Use |
|---|---|
| IOC | known-bad value lists |
| BIOC | behaviour on `xdr_data` / `cloud_audit_log` |
| Correlations | multi-source, scheduled or real-time |
| Indicator Rules | TIM/XTI indicators to detection or prevention |
| YARA | Windows file scanning (supplementary) |
| Scoring | case SmartScore rules, risk scores |
| ASM | attack surface rules |

Auto-protection: 5,000+ hits in 24h disables a rule. Permissions: Detection Rules View/Edit plus Query Center View/Edit for BIOC and correlation.

<a id="cs331"></a>
## 3.3.1 Correlation

| Item | Fact |
|---|---|
| Path | Threat Management > Detection Rules > Correlations |
| Modes | Real Time, Scheduled |
| Real-time stages | `dataset`, `datamodel`, `filter`, `alter`, `fields`, `config case_sensitive`; filter mandatory |
| Not real-time | `json_extract_scalar_array`, `parse_epoch`, `time_frame_end`, dataset views, `transaction` |
| Not in correlations | `call`, `top`, dataset wildcards, `tag` |
| Schedule | 10/20/30 min, hourly (default), daily, cron; min 10 min |
| Timeframe | up to 7 days |
| Suppression | max 1 day, default 1h |
| Actions | Generate issue, Save to dataset, Add to lookup (max 50 MB), Remove from lookup |
| Limits | 5,000 hits/24h auto-disable; 1,200 active scheduled |
| Field replacement | `$field`, `` $`Field Name` ``; not inside double quotes; field must be in query |
| Case rules | Medium/High creates case; Low does not |
| Monitor | `correlations_auditing` |
| Server errors | running query: simplify; generating alert: trim outputs |

<a id="cs332"></a>
## 3.3.2 IOC and BIOC

| Item | Fact |
|---|---|
| IOC max | 4,000,000; types: path, file name, domain, destination IP, MD5, SHA256 |
| IOC upload | CSV up to 20,000 |
| IOC expiration | Default / date / none; defaults Never, 7, 30, 90, 180 days |
| Backwards scan | first 10,000 matches |
| BIOC XQL | filter on `event_type`; `filter`, `alter`, non-aggregate functions |
| BIOC datasets | `xdr_data`, `cloud_audit_log` (Pro per GB) |
| BIOC MITRE | up to 3 |
| Global BIOC | not editable; Save as New or exceptions |
| Analytics BIOC | enable/disable only |
| Exceptions | Settings > Exceptions Configuration > IOC/BIOC Suppression Rules; one attribute |
| Import BIOC | only XSIAM exports, up to 20,000 |

<a id="cs333"></a>
## 3.3.3 Indicator rules

| Item | Fact |
|---|---|
| Path | Threat Management > Detection Rules > Indicator Rules > Add Rule |
| Prevention | File SHA256/MD5; needs Restrictions profile "Custom Indicator Prevention Rules" enabled |
| Detection | File, Domain, IP; fixed filters Detectable=True, Status=Active |
| XTI | detection only; name up to 75 chars; static list 1,000; dynamic 1,000,000; 4,000,000 total |
| Lookback | 30 days, 200 events per indicator |
| Datasets | `xdr_data`, `email_data`, `cloud_audit_logs`, `saas_audit_logs` |
| Not retroactive | disabling does not close issues |
| Tie-break | TIM page: first created; XTI page: last modified (inconsistent docs) |

<a id="cs334"></a>
## 3.3.4 Scoring

| Item | Fact |
|---|---|
| Chain | Analytics > SmartScore > User Scoring Rules > Add Scoring Rule |
| First calc | up to 48 hours |
| Example | Score 30, Base Rule Root, `Issue Source=XDR BIOC AND Severity=Critical` |
| Order | reorder with arrows then Save |
| SBAC | restrictive: all tags; permissive: at least one |
| Risk scores | Inventory > Assets > Risk Scores; 10-100 typical; Identity Threat Module add-on |

<a id="cs335"></a>
## 3.3.5 ASM rules

| Item | Fact |
|---|---|
| Path | Modules > Attack Surface > Policies > Attack Surface Rules |
| Default | most disabled (opt-in) |
| Latency | up to 24h after enabling |
| Severity | Low/Medium/High defaults; Critical set by you; your changes persist |
| Disable | new issues stop; open issues stay |
| Add-on | Active Response enables remediation rules |

<a id="cs34"></a>
## 3.4 Case and issue layouts

| Item | Fact |
|---|---|
| Path | Settings > Configurations > Object Setup > Cases or Issues |
| Tabs | Fields, Layouts, Layout Rules, SLA Rules |
| Defaults | locked; duplicate (or detach for issue layouts) |
| Detached | no content updates until re-attached |
| Layout rules | ordered, first match wins, none = default layout |
| Fields | name and type immutable; date-picker not usable in filters |
| Section cap | 50 case fields per section |
| Not exported | tab visibility permissions, display filters |
| SLA | goal >= 30 min; stop-on-first-match; no criteria = no match |
| SLA XQL | `is_sla_breached`, `sla_time_remaining` |
| Issue timers | enable in Server Settings > Issues > Timer Field |

<a id="cs35"></a>
## 3.5 Dashboards and reports

| Item | Fact |
|---|---|
| Menu | Dashboards & Reports: Dashboards, Dashboard Manager, Reports |
| Types | Command Center (read-only), System, Custom |
| Default access | Restricted; roles Viewer/Editor; Public optional |
| Global filters | max 4; multi-select needs `in()`; `$param` in widget XQL |
| Reports | static snapshots; scope of last saver; email attach <= 20 MB |
| Ownership change | admin only; removes schedules |
| Import/export | JSON, admin; no ownership/access exported; "No Data" until datasets fixed |
| Trash | 30 days |
| Widget visibility | Public or Restricted (default Restricted) |
