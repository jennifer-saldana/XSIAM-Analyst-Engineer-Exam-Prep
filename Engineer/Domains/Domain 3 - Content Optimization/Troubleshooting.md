[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Troubleshooting

> **Docs snapshot: fetched 2026-12-08.** Format: Symptom, Causes, Checks, Fix, Prevention. **[V]** = from fetched docs, **[K]** = confirm in tenant.

Index: [A Parsing](#a-logs-arrive-but-fields-are-empty-or-wrong) | [B Duplicates](#b-duplicate-or-missing-records-after-a-parsing-rule) | [C Data model](#c-xdm-fields-are-empty-or-a-data-model-rule-is-disabled) | [D Analytics stories](#d-network-or-authentication-stories-are-missing) | [E Correlation](#e-correlation-rule-errors-or-not-firing) | [F IOC/BIOC](#f-iocbioc-rule-not-firing-or-disabled) | [G Indicator rules](#g-indicator-rule-produces-nothing) | [H Scoring](#h-case-scores-do-not-appear) | [I ASM](#i-asm-rule-produces-no-findings) | [J Layouts](#j-wrong-layout-or-missing-tab-or-field) | [K Dashboards](#k-dashboard-widget-empty-or-filter-has-no-effect) | [L Reports](#l-report-empty-or-not-delivered) | [Decision tree](#decision-tree)

---

## A. Logs arrive but fields are empty or wrong
**Objective:** 3.1

| | |
|---|---|
| **Causes** | INGEST compile or runtime error; `fields` excluded the column; regex/JSON path wrong; `_time` fell back to `_insert_time`; wrong vendor/product so the rule never matches; no_hit behaviour |
| **Checks** | 1. `dataset = parsing_rules_errors` for your vendor/product (ERROR_CATEGORY Compile / Data format / Runtime, ERROR_MESSAGE, RAW_LOG, START_LINE/END_LINE, XQL_TEXT) [V]. 2. Notification Center "Parsing Rules Error" [V]. 3. Query `<vendor>_<product>_raw` to confirm logs are there [V]. 4. Parsing Rules > Simulate with a sample; Show diff [V] |
| **Fix** | Correct syntax (`;` at statement ends, `drop` last, no `$ NAME` space). Replace the unsupported function (`regexcapture` only in parsing rules). Add the needed column to `fields`. Fix timestamp parsing. Some errors appear only after real logs arrive [V] |
| **Prevention** | Always Simulate before saving; keep raw dataset; small commits; comments in the file |

## B. Duplicate or missing records after a parsing rule
**Objective:** 3.1

| | |
|---|---|
| **Causes** | Duplicates: multiple INGEST sections with the same vendor/product/dataset/no_hit, each standalone, or multiple statements in one group with overlapping filters [V]. Missing: `no_hit=drop` and no statement matched; `drop` stage removed rows (treated as no-match, not kept even with `no_hit=keep`) [V]; COLLECT `no_hit=drop` on the Broker [V] |
| **Checks** | Compare counts: `comp count()` on the raw dataset and on the target dataset over the same timeframe [K]. Review every INGEST header for identical parameter sets |
| **Fix** | Merge into one INGEST section with mutually exclusive filters; reconsider `no_hit`; replace `drop` with filters that keep wanted rows |
| **Prevention** | One INGEST group per vendor/product/dataset; document the intended outcome per statement |

## C. XDM fields are empty or a data model rule is disabled
**Objective:** 3.2

| | |
|---|---|
| **Causes** | Invalid rule auto-disabled and excluded from `datamodel` queries [V]; wrong dataset in MODEL; unsupported stage (`XDM_ALIAS` or other); field not in the schema; referencing an unmapped field returns empty without error [V] |
| **Checks** | Editor error icon; Notification Center "Invalid Data Model Rules" [V]; Settings > Management Audit Logs (types XDM Config / Disabled / Enabled; 365-day retention) [V]; `parsing_rules_errors` (category Compile for data model rules) [V] |
| **Fix** | Correct the rule; once valid it is auto-enabled [V]. Confirm the source dataset has the fields you map |
| **Prevention** | Edit in small steps; forward the "Invalid Data Model Rules" notification to email or syslog [V] |

## D. Network or authentication stories are missing
**Objective:** 3.2

| | |
|---|---|
| **Causes** | A mandatory XDM field is unmapped (network 17 fields; authentication 12 fields) so the event is dropped from the story [V]; `xdm.event.tags` or `xdm.event.type` missing the required value; outcome not SUCCESS/FAILED; authentication source is Kerberos/NTLM/domain logon (out of scope) [V]; ITDR licence missing for identity analytics [V]; same source configured via Marketplace and a collector causing duplicates [V] |
| **Checks** | `datamodel` query for the dataset showing which mandatory fields are null [K]; compare against the lists in [Study-Guide](Study-Guide.md#s32) |
| **Fix** | Map every mandatory field with the pad values (`to_integer(0)` ports, `""` target IP, `IP_PROTOCOL_IP`); set outcome only to SUCCESS or FAILED [V] |
| **Prevention** | Use the mandatory list as a mapping checklist; do not configure the same source twice |

## E. Correlation rule errors or not firing
**Objective:** 3.3.1

| Symptom | Causes | Checks | Fix |
|---|---|---|---|
| Rule shows in "<n> errors found" | Invalid query, Query timeout, Dependency correlation did not complete, Unknown error, Delayed rule, Dataset does not exist [V] | Show Errors Only; `correlations_auditing` (Initiated, Initiated Manually, Completed, Error; Failure reason; Retry attempts) [V] | Fix per message: simplify query, shorten timeframe, check dependency schedules, verify the dataset name |
| "A server error occurred while running the query" / resources exceeded | Heavy query, long window | Run it in XQL Search | Simplify, reduce time frame, use real-time if supported, precede `comp` with `fields`, split the rule [V] |
| "A server error occurred while generating the alert" | Large output fields, long name/description/drill-down, mapped or suppression fields too big | Check output sizes | Trim with `arrayrange` or `trim`/`rtrim`, shorten text, remove mapped or suppression fields, use static severity [V] |
| Real-time rule rejected | Unsupported stage or function (`comp`, `join`, `call`, `top`, `transaction`, `time_frame_end`, `parse_epoch`, `json_extract_scalar_array`, dataset views) or no `filter` stage [V] | Compare to the real-time list | Convert to Scheduled or remove the stage |
| Issue name shows literal `$field` | Field not in query output, or token inside double quotes, or special-character name without backticks [V] | Read the query output columns | Output the field; move the token outside quotes; use `` $`Field Name` `` |
| Rule disabled by itself | 5,000+ hits in 24h auto-protection [V] | Rule status | Tighten the filter, add suppression, then re-enable |
| No issues, rule Completed | Query returns 0 rows; low severity so no case grouping; suppression active (no fields = one issue per suppression window) [V] | Execute Rule / Preview Rule [V]; XQL Search; suppression settings | Adjust logic or suppression fields |
| Issue created but no case | Low severity does not create or group into cases; grouping needs Security or Posture domain and Medium+ severity [V] | Severity/domain | Raise severity or mapping |
| Cannot add rule | 1,200 active scheduled rule cap [V]; missing Query Center View/Edit [V] | Count of active rules; role | Disable unused rules; fix permission |
| Acceleration expected | Correlation rules run on-read [V] | n/a | Design for on-read cost |

**Prevention:** save-to-dataset first, create disabled, stagger schedules [V/K].

## F. IOC/BIOC rule not firing or disabled
**Objective:** 3.3.2

| | |
|---|---|
| **Causes** | BIOC XQL lacks `event_type` filter or uses unsupported stage/aggregate [V]; wrong dataset (only `xdr_data`, `cloud_audit_log` with Pro per GB licence) [V]; status Partially Enabled (agent/server disabled) [V]; IOC expired [V]; auto-protection: 5,000+ hits in 24h disables the rule; SHA256 exception if more than 100 endpoints over 72h [V]; exception rule suppressing matches [V]; global BIOC cannot be edited [V] |
| **Checks** | Rule status column; Test BIOC; exception list at Settings > Exceptions Configuration > IOC/BIOC Suppression Rules [V]; IOC expiration; backwards-scan cap (first 10,000 matches) [V] |
| **Fix** | Correct the XQL; Save as New for a global rule; recreate expired IOC; tune and re-enable; add a single-attribute exception rather than loosening [V] |
| **Prevention** | Test BIOC before saving; set realistic IOC expiration; export before edits |

## G. Indicator rule produces nothing
**Objective:** 3.3.3

| | |
|---|---|
| **Causes** | Indicator not Detectable/Active [V]; filters too narrow; dataset not scanned (XTI scans `xdr_data`, `email_data`, `cloud_audit_logs`, `saas_audit_logs`) [V]; rule created after matching events and no lookback [V]; prevention rule not in a Restrictions profile with "Custom Indicator Prevention Rules" enabled [V]; prevention attempted for non-file type [V]; permissions missing for Threat Intelligence View [V] |
| **Checks** | Indicator table filters; rule status; profile settings |
| **Fix** | Enable Historical Lookback (30 days, 200 events per indicator) if needed; fix profile; widen filters |
| **Prevention** | Document which rules are prevention vs detection |

## H. Case scores do not appear
**Objective:** 3.3.4

| | |
|---|---|
| **Causes** | Analytics not enabled; SmartScore not enabled; User Scoring Rules not enabled; first calculation takes up to 48h [V]; reorder not saved [V]; SBAC scope missing for the tags in the rule (restrictive: all tags; permissive: at least one) [V]; risk scores need the Identity Threat Module and an alert for the entity [V] |
| **Checks** | Settings > Configurations > Cortex XSIAM - Analytics; Case Scoring page; rule filter spelling |
| **Fix** | Enable in the right order (Analytics, SmartScore, User Scoring Rules); save; wait |
| **Prevention** | Document rule order and rationale |

## I. ASM rule produces no findings
**Objective:** 3.3.5

| | |
|---|---|
| **Causes** | Rule disabled (most are by default) [V]; within 24h of enabling [V]; module/add-on not licensed [V]; asset not in scan scope [K] |
| **Checks** | Modules > Attack Surface > Policies > Attack Surface Rules: Status, Estimated Alert Count |
| **Fix** | Enable; wait 24h; check licences |
| **Prevention** | Plan enablement by category |

## J. Wrong layout or missing tab or field
**Objective:** 3.4

| | |
|---|---|
| **Causes** | Layout rule order (first match wins) [V]; no rule matches so default layout applies [V]; SBAC [V]; detached layout not updating [V]; display filter hides the tab/field; empty fields hidden by default in the Investigate panel [V]; tab restricted to specific users/groups [V]; import dropped tab permissions and display filters [V]; timer not running because Timer Field server setting is off (issues) [V] |
| **Checks** | Investigate panel > Layout Info [V]; Layout Rules order; layout Display settings; Server Settings > Issues > Timer Field |
| **Fix** | Reorder (specific above generic); duplicate rather than detach; reapply permissions after import; fix filter logic AND/OR |
| **Prevention** | Export layout JSON; remember what is not exported |

## K. Dashboard widget empty or filter has no effect
**Objective:** 3.5

| | |
|---|---|
| **Causes** | Widget query lacks `$param` so the global filter does nothing; multi-select filter written with `=` instead of `in()` [V]; more than 4 global filters [V]; dataset names differ after import ("No Data") [V]; SBAC restricts the viewer's data [V]; Link to Dashboard target is Restricted and viewer is below Viewer [V]; widget XQL error |
| **Checks** | Run the widget query in XQL Search with the same scope; check filter bindings; verify dataset exists |
| **Fix** | Add `$param`; use `in()`; rename datasets; adjust roles |
| **Prevention** | Test as a Viewer; keep a JSON export |

## L. Report empty or not delivered
**Objective:** 3.5

| | |
|---|---|
| **Causes** | Data pre-fetched with the scope of the user who last saved the template [V]; owner changed so schedules were removed [V]; email attachments over 20 MB total [V]; failed distribution (use the failed-report notification rule) [V]; timeframe wrong |
| **Checks** | Last saver's scope; schedule list; notification rule |
| **Fix** | Re-save with the right user; recreate the schedule; reduce CSV attachments (Slack gets a ZIP) |
| **Prevention** | Use a service-style owner account; document report owners |

---

## Decision tree

```mermaid
flowchart TD
  S[Symptom] --> Q1{Data in raw dataset}
  Q1 -- No --> D2[Domain 2 and 4: collection and health]
  Q1 -- Yes --> Q2{Rows in target dataset with columns}
  Q2 -- No --> P1[Check parsing_rules_errors, Simulate, no_hit, drop, duplicate INGEST]
  Q2 -- Yes --> Q3{XDM fields populated}
  Q3 -- No --> M1[Check data model rule status, error icon, notifications, mandatory fields]
  Q3 -- Yes --> Q4{Rule creates issues}
  Q4 -- No --> R1[Check rule type limits, mode, errors, correlations_auditing, auto-disable, suppression]
  Q4 -- Yes --> Q5{Case scored and laid out}
  Q5 -- No --> L1[Check SmartScore and 48h, layout rule order, SBAC]
  Q5 -- Yes --> Q6{Dashboard or report correct}
  Q6 -- No --> B1[Check parameters, filters, sharing, scope of last saver]
  Q6 -- Yes --> OK[Done]
```
