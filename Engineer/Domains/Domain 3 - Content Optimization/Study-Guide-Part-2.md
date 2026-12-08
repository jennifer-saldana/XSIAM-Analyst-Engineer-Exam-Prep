[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Study Guide Part 2: 3.3.1 Correlation, 3.3.2 IOC and BIOC, 3.3.3 Indicator rules

> **Docs snapshot: fetched 2026-12-08.** **[V]** = read in fetched page, **[K]** = confirm in tenant/docs. Back to [Study-Guide](Study-Guide.md) | Next: [Study-Guide-Part-3](Study-Guide-Part-3.md)

---

<a id="s331"></a>
## 3.3.1 Correlation rules

#### What it is
A correlation rule runs an XQL query on a schedule (or in real time) and generates **issues** and/or writes data to datasets or lookups from the results. It is the only detection rule type that can join multiple sources, aggregate (`comp`), and use thresholds [V].

#### Why it matters
It is the main custom-detection tool for the Engineer. It is also the main source of operational problems: timeouts, unsupported stages, issue floods, auto-disable, unfilled field replacements.

#### When it is used
* Multi-event or multi-source detection, thresholds, lookups.
* Health monitoring (for example zero-ingestion detection using `metrics_view`, issue domain Health) [V].
* Custom detections on third-party datasets and data models.
* Feeding lookups or datasets for other rules.

#### Where it is configured (UI path)
Threat Management > Detection Rules > **Correlations** > **+ Add Correlation**; or XQL Search > Save as > Correlation Rule [V].

#### How it interacts with other components
* Reads datasets, `datamodel`, or issues (real-time can run on issues, cloud audit logs, third-party datasets, data models) [V].
* Does not use modeling acceleration; runs on-read [V].
* Generated issues feed case grouping (Medium/High severity creates or joins a case; Low does not create or group into cases; grouping needs Security or Posture domain) [V].
* Issue Field Mappings improve grouping; see "Optimize case grouping in correlations" (map SHA256 hashes, IP, IPv6, DNS name, command line, hostname, agent ID). Mapping influences but does not guarantee grouping [V].
* If no mapping is done and default enrichment is off, the issue is dispatched into a new incident [V].
* Monitoring via dataset `correlations_auditing` [V].

#### Procedure (key settings)

| Setting | Detail [V] |
|---|---|
| Mode | **Real Time** or **Scheduled** |
| Real-time stages | `dataset`, `datamodel`, `filter`, `alter`, `fields`, `config case_sensitive`; a `filter` stage is mandatory |
| Real-time not supported | `json_extract_scalar_array`, `parse_epoch`, `time_frame_end`, dataset views, `transaction`; "Execute Rule" unavailable |
| Not supported in correlations at all | `call`, `top`, dataset wildcards, `tag` stage |
| Time function | Prefer `time_frame_end()` over `current_time()` |
| Schedule | Every 10, 20, 30 min; hourly; daily (with timezone); custom cron. Min 10 min. Default once an hour. Query time frame up to 7 days |
| Suppression | Checkbox; duration max 1 day (default 1h); optional fields. With no fields: only one issue during suppression |
| Actions | Generate issue; Save to dataset (adds `_rule_id`, `_rule_name`, `_insert_time`); Add to lookup (KEY/VALUE/UNIQUE; **max lookup 50 MB**); Remove from lookup |
| Issue settings | Name (with `$field`), severity (Informational, Low, Medium, High, Critical, User Defined), category, description, drill-down query + time frame (Generated Issue or XQL Search), MITRE, Issue Field Mappings |
| Limits | Auto-disable at 5,000+ hits in 24h; max **1,200** active scheduled correlations |

**Field replacement syntax [V]**
* `$fieldName`: alphanumeric and underscore; XDM fields may include dots (`$xdm.source.user.username`).
* Special characters: `` $`Field Name` ``.
* Double-quoted text is **not** replaced.
* The XQL must output/define the field or it is not replaced.
* A null or empty value displays the text NULL or EMPTY.

**Manage (right-click) [V]:** View related issues, Open in XQL, Execute Rule (scheduled only), Preview Rule, Save as new, Export (JSON), Disable/Enable, Edit Rule, Delete. Import is JSON, bulk. The page shows "<n> errors found" and Show Errors Only.

**Error messages [V]:** Invalid query, Query timeout, Dependency correlation did not complete, Unknown error, Delayed rule, Dataset does not exist.

Examples: [XQL-Examples](XQL-Examples.md#3-correlation-rules). Steps: [Configuration-Tasks](Configuration-Tasks.md#task-3-create-a-scheduled-correlation-rule).

#### Best practices
* Develop in XQL Search; confirm the result shape before saving as a rule.
* First run with action **Save to dataset**, review rows, then switch on **Generate issue** [V].
* Create disabled, review, enable [V].
* Use suppression keyed on the entity fields so one user or host does not flood.
* Real-time when supported (fast, cheap); scheduled for joins and aggregates.
* Keep time frame short; place `fields` before `comp` to reduce columns [V].
* Use `time_frame_end()` for relative time maths [V].

#### Common mistakes
| Mistake | Result |
|---|---|
| Real-time rule using `comp`, `join`, `call` or `top` | Invalid or unsupported |
| Quoting the field in the name: `"$user"` | Not replaced [V] |
| Field not in query output | Not replaced [V] |
| No suppression on noisy rule | Issue flood; 5,000/24h auto-disable [V] |
| 7-day window on a huge dataset | Timeout or server error [V] |
| Expecting acceleration | Correlation runs on-read [V] |
| Low severity expecting a case | Low severity does not create or group into cases [V] |
| Lookup over 50 MB | Rejected/failed [V: limit] |

#### Troubleshooting
| Symptom | Action [V] |
|---|---|
| "A server error occurred while running the query" / resources exceeded | Simplify the query, shorten the time frame, use real-time if supported, precede `comp` with `fields`, split the rule |
| "A server error occurred while generating the alert" | Trim output with `arrayrange` or `trim`, shorten name/description/drill-down, remove mapped or suppression fields, use static severity |
| Query timeout / Dependency correlation did not complete | Reduce load, check dependency (lookup/dataset) rule schedule |
| Dataset does not exist | Check dataset name/ingestion before enabling |
| Silent rule | Query `correlations_auditing` for status Initiated / Completed / Error, Failure reason, Retry attempts |

Health issues are generated when a rule completes with errors [V]. More: [Troubleshooting](Troubleshooting.md#e-correlation-rule-errors-or-not-firing).

#### Operational considerations
* Schedule collisions: stagger rules on the 10-minute grid [K].
* Stay below 1,200 active scheduled rules [V].
* Export JSON before change; import in bulk to promote between tenants [V].
* Review auto-disabled rules weekly [K].
* Save-to-dataset adds `_rule_id`, `_rule_name`, `_insert_time` columns [V].

#### Real-world example
Requirement: detect an ingestion drop. A hourly rule on `preset = metrics_view` sums `total_event_count` by source and filters sum = 0, suppression on, issue domain Health. The engineer first saves rows to a dataset for a day to confirm no false positives [V pattern from docs; tuning is [K]].

#### Exam focus
* Real-time vs scheduled support table.
* Field replacement rules (quotes, undefined field, backticks).
* Limits: 10-minute minimum, 7-day window, 1,200 rules, 5,000 hits, 50 MB lookup, 1-day suppression max.
* `correlations_auditing` for monitoring.

#### Memory aid
**"RT = Raw Trimmed"**: real-time is trimmed to `dataset/datamodel/filter/alter/fields/config`. **"Quote kills the dollar"**: quoted text is never replaced.

#### Related objectives
[3.2 data model](Study-Guide.md#s32) | [3.3.4 scoring](Study-Guide-Part-3.md#s334) | [3.4 layouts](Study-Guide-Part-3.md#s34) | [Domain 4 health](../Domain%204%20-%20Maintenance%20and%20Troubleshooting/Domain-Overview.md)

---

<a id="s332"></a>
## 3.3.2 IOCs and BIOCs

#### What it is
* **IOC**: a single known-bad indicator value (path, file name, domain, destination IP, MD5, SHA256) matched against endpoint data.
* **BIOC**: a behavioural rule written with an XQL filter on event data (for example a process pattern).
* **Global BIOC** (Palo Alto Networks content) and **Analytics BIOC** (ABIOC) are managed differently [V].

#### Why it matters
They are the fast, light-weight detection types. BIOC is the standard way to detect behaviour on endpoint and cloud audit events; IOC is the standard way to match lists.

#### When it is used
* IOC: small, specific, short-lived lists of bad values (incident-driven).
* BIOC: attacker technique patterns; MITRE-mapped detections; custom prevention (agent 7.2+, Restrictions profile) [V].
* With the TIM add-on, use indicator rules instead of IOC for file/domain/IP [V].

#### Where it is configured (UI path)
Threat Management > Detection Rules > **IOC** > + Add IOC; **BIOC** > + Add BIOC [V]. Exceptions: Settings > Exceptions Configuration > **IOC/BIOC Suppression Rules** > + New Exception [V]. Analytics BIOCs: separate "Analytics BIOC Rules" page [V].

#### How it interacts with other components
* Match against `xdr_data` including historical data (IOC) [V].
* Issues generated carry source XDR IOC / XDR BIOC (this feeds scoring rules filters such as `Issue Source=XDR BIOC`) [V].
* Exceptions suppress matches; advanced exclusions use issue exclusion rules [V].
* Restrictions profiles implement prevention for BIOC (agent 7.2+) [V].

#### Procedure (key settings)

**IOC [V]**
| Item | Detail |
|---|---|
| Max | **4,000,000** IOCs |
| Types | Full path, File name, Domain, Destination IP, MD5, SHA256 |
| Create | + Add IOC: single or upload (CSV up to 20,000 per file; REST CSV/JSON) |
| Fields | severity, reputation, reliability (A-E), expiration (Default / Specific date / No expiration) |
| Default Rule Expiration per type | Never, 7, 30, 90, 180 days |
| Backwards scan | First 10,000 matches |
| Class field | 36 characters max |
| Auto-protection | 5,000+ hits in 24h disables the rule; SHA256 exception created when more than 100 endpoints in 72h |

**BIOC [V]**
| Item | Detail |
|---|---|
| XQL requirement | Must filter on `event_type`; only `filter`, `alter`, and non-aggregate functions |
| Datasets | `xdr_data`, `cloud_audit_log` (needs Pro per GB license). No custom datasets |
| Case | Evaluated case-insensitively |
| Event types | FILE, INJECTION, LOAD_IMAGE, NETWORK, PROCESS, REGISTRY, STORY, EVENT_LOG |
| Create | + Add BIOC; XQL Search or entity builder; **Test BIOC** recommended |
| Defaults | Name `XQL-BIOC-<...>`; up to 3 MITRE techniques/tactics; backwards scan 10,000 matches |
| Import | Only files exported from XSIAM (up to 20,000 per file) |
| Global BIOCs | Blue dot, Source = Palo Alto Networks, Global Rule ID; cannot edit/delete: **Save as New** or add exceptions |
| Partial disable | On agent, server, or both (status Partially Enabled) |
| Exceptions | One attribute only per exception |
| Right-click | View associated issues, Open in query builder, Edit, Export (BIOC only), Save as New, Disable/Remove |

Example BIOC filter (documented pattern): `dataset = xdr_data | filter event_type = PROCESS and event_sub_type = PROCESS_START and action_process_image_name ~= ".*?\.(?:pdf|docx)\.exe"` [V].

Steps: [Configuration-Tasks](Configuration-Tasks.md#task-4-create-and-test-a-bioc-rule).

#### Best practices
* Use **Test BIOC** before saving. Start narrow; add exceptions rather than loosening the rule.
* Set IOC expiration to match the incident's life; avoid "No expiration" lists that grow towards 4,000,000.
* Use reliability and reputation honestly: they drive severity/verdict consumption [K].
* Duplicate a Global BIOC with Save as New for customisation; do not expect to modify the original [V].
* Export BIOCs before bulk edits.

#### Common mistakes
| Mistake | Result |
|---|---|
| BIOC XQL without `event_type` filter | Invalid [V] |
| Aggregation (`comp`) in a BIOC | Not allowed [V] |
| Targeting a custom dataset in BIOC | Not supported; use correlation [V] |
| Exceeding 20,000 per import | Rejected [V] |
| Trying to edit a Global BIOC | Not possible [V] |
| Ignoring auto-protection | Rule disabled at 5,000 hits per 24h [V] |
| Importing a hand-made BIOC file | Only XSIAM exports accepted [V] |

#### Troubleshooting
* Rule not firing: check status (Partially Enabled?), expiration date, agent version for prevention, event type filter.
* Rule disabled by itself: auto-protection triggered; tune or add exception [V].
* Cannot create: missing Query Center View/Edit (BIOC) or Detection Rules View/Edit [V].
* Global BIOC shows "Could not check update": content update check issue [V].

#### Operational considerations
* IOC limit planning; per-file 20,000 batches.
* Backwards scan is capped at the first 10,000 matches, so large historical hits are partial [V].
* Content status indicator "Content up to date" [V].
* Analytics BIOCs: only enable/disable [V].

#### Real-world example
SOC receives a hash list from an incident. Add as IOCs with expiration 30 days, reliability B, severity High. Separately, write a BIOC for double-extension executables (`.pdf.exe`), test it, attach MITRE T1036, enable; two false positives from a finance tool are handled with a single-attribute exception.

#### Exam focus
* BIOC dataset limits and `event_type` rule.
* IOC types and 4,000,000/20,000 numbers.
* Global vs custom vs analytics BIOC management rights.
* Where exceptions live; single attribute.

#### Memory aid
**"BIOC = Behaviour, filter, event_type"**; **"IOC = Indicators are Only Values"**. Numbers: **4M / 20K / 10K / 5K**.

#### Related objectives
[3.3.3 indicator rules](#s333) | [3.3.4 scoring](Study-Guide-Part-3.md#s334) | [3.3.1 correlation](#s331) | [Analyst Domain 6](../../../Analyst/Domains/Domain%206%20-%20Threat%20Intelligence%20Management%20and%20ASM/00_Read_First_and_6.1-6.2_Indicators_Verdicts.md)

---

<a id="s333"></a>
## 3.3.3 Indicator rules

#### What it is
Rules that turn **threat intelligence indicators** (stored in Threat Intelligence > Indicators) into either **prevention** (endpoint) or **detection** (issue generation) outcomes. Two documentation pages exist: the TIM-era "Generate issues from indicators using indicator rules" and the XTI (Extended Threat Intelligence) page [V].

#### Why it matters
Indicator rules scale known-bad intel with filters (verdict, confidence, campaign, MITRE, feed) instead of manually maintaining IOC entries.

#### When it is used
* TIM/XTI licensed tenants wanting feed-driven detection.
* Retrohunting when a new indicator arrives (XTI, 30 days back) [V].
* Prevention of specific file hashes on endpoints.

#### Where it is configured (UI path)
Threat Management > Detection Rules > **Indicator Rules** > Add Rule > Prevention Rule or Detection Rule [V]. Indicators must exist first at Threat Management > Threat Intelligence > Indicators [V]. Prevention profile: Inventory > Endpoints > Policy Management > Prevention > Profiles [V].

#### How it interacts with other components
* Prevention rules need a **Restrictions profile** with "Custom Indicator Prevention Rules" Action Mode Enabled, and the rule added to that profile [V]. Issue source: XDR Agent [V].
* Detection rules produce issues with source Threat Intelligence [V].
* Permissions: View on both Threat Intelligence and Rules (Threat Management) [V].
* Multiple matching rules: highest severity wins; tie-break differs between pages (TIM: first created; XTI: last modified) [V]. Flag as a doc inconsistency.

#### Procedure (key settings)

| Item | Prevention | Detection [V] |
|---|---|---|
| Indicator types | File SHA256/MD5 only | File, Domain, IP |
| Fixed filters | n/a | Detectable = True, Status = Active |
| Other filters | n/a | Value, Verdict, Has Related Issues, Campaign, Mitre ID/Tactic, Tags, Confidence, Aggregated Reliability, Feed, Type |
| Needs | Restrictions profile | Nothing extra |

**XTI indicator rules [V]:** only detection rules; name up to 75 characters without special characters; severity; description; optional **Enable Historical Lookback** (30 days, 200 events per indicator); static list up to 1,000 indicators, dynamic filter up to 1,000,000; tenant total 4,000,000 flagged indicators; datasets scanned `xdr_data`, `email_data`, `cloud_audit_logs`, `saas_audit_logs`; recurring retrohunt 30 days back when a new matching indicator arrives; changes are **not retroactive**, disabling or deleting does not close existing issues; three OOTB detection rules (malicious domain, hash, IP tied to a threat actor or malware family); an event-field to XDM mapping table exists (for example `action_process_image_sha256` maps to `xdm.target.process.executable.sha256`). Right-click: View related issues, Disable/Enable, Edit Rule, Save as new, Delete.

#### Best practices
* Begin with high-confidence, high-reliability filters; widen after review.
* Use static list for small curated sets; dynamic filter for feed-based coverage.
* Turn on historical lookback only when you need it (cost) [K].
* Keep the Restrictions profile assignment documented for prevention rules.

#### Common mistakes
| Mistake | Result |
|---|---|
| Prevention rule on domain/IP | Not supported (file hashes only) [V] |
| Forgetting to add rule to Restrictions profile | No prevention [V] |
| Expecting disable to close issues | Issues stay open [V] |
| Expecting new rule to scan history without lookback | Not retroactive [V] |
| Rule name with special characters or over 75 chars (XTI) | Rejected [V] |
| Using IOC instead when TIM add-on is present | Docs advise indicator rules [V] |

#### Troubleshooting
* No issues: indicator not Detectable/Active; data not in scanned datasets; rule disabled.
* No prevention: profile missing the Custom Indicator Prevention Rules mode.
* Unexpected severity: multiple rules matched; highest wins.
* Permission error: missing Threat Intelligence View.

#### Operational considerations
* 4,000,000 flagged indicators tenant total; static/dynamic caps.
* Feed hygiene (expiration, status) affects what is detectable.
* Existing issues are not retroactively updated.

#### Real-world example
A CTI team subscribes to a feed. A detection rule filters Verdict = Malicious, Confidence high, Type = Domain, with lookback on. When a new domain is added that matches earlier DNS events, retrohunt generates issues for the last 30 days. A separate prevention rule blocks SHA256 hashes of a ransomware family via the Restrictions profile.

#### Exam focus
* Prevention (file hashes + Restrictions profile) vs detection (file/domain/IP).
* XTI limits (1,000 / 1,000,000 / 4,000,000, 30 days, 200 events).
* Not retroactive; disabling does not close issues.

#### Memory aid
**"P = Profile, D = Detect"**: prevention needs a profile; detection needs filters. **"30/200"**: lookback days and events.

#### Related objectives
[3.3.2 IOC/BIOC](#s332) | [3.3.1 correlation](#s331) | [Analyst Domain 6 TIM](../../../Analyst/Domains/Domain%206%20-%20Threat%20Intelligence%20Management%20and%20ASM/00_Read_First_and_6.1-6.2_Indicators_Verdicts.md)

Continue: [Study-Guide-Part-3](Study-Guide-Part-3.md)
