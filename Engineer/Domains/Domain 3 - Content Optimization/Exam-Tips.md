[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Exam Tips

> Docs snapshot: fetched 2026-12-08. Heuristics only; always verify against the documentation.

## Keyword heuristics

| If the question says | Think |
|---|---|
| "Unique format", "custom log", "extract field at ingestion" | Parsing rule INGEST (3.1) |
| "Reduce data before it leaves the site", "Broker VM filter" | COLLECT |
| "Add logic to a Marketplace parser without losing updates" | EXTEND |
| "Same log twice, no errors" | Multiple INGEST sections |
| "Logs missing, `drop`" | drop is never kept even with `no_hit=keep` |
| "Normalise", "xdm." | Data model rule (3.2) |
| "Faster dashboards on XDM" | Accelerated modeling, `config modeling_mode = accelerated` |
| "Network or authentication stories missing" | Mandatory XDM fields |
| "Multiple sources, thresholds, joins, lookups" | Scheduled correlation |
| "Immediate, simple filter" | Real-time correlation |
| "Behaviour on endpoint, cloud audit events" | BIOC |
| "Known bad value list from an incident" | IOC |
| "Feed, verdict, confidence, campaign filters" | Indicator rules |
| "Prevent a file hash" | Prevention indicator rule plus Restrictions profile |
| "Prioritise cases" | Case scoring rules |
| "Exposed internet services" | ASM rules |
| "Which layout does a case use" | Layout rules, first match |
| "Weekly PDF" | Report template |
| "Filter does nothing" | Missing `$` parameter |

## Elimination tactics

1. Remove options that use a stage the rule type does not allow (comp in BIOC or MODEL, call in correlation).
2. Remove options naming the wrong location (COLLECT in the tenant, errors in audit logs).
3. Prefer the least privileged and least disruptive fix: Save as New over editing a global rule, an exception over loosening a rule, duplicate over detach.
4. Check numbers: 10 min, 7 days, 1,200, 5,000, 4,000,000, 20,000, 50 MB, 20 MB, 4 filters, 48h, 24h, 30 min, 2,000.
5. For "FIRST" questions pick the diagnostic step (Simulate, `parsing_rules_errors`, Layout Info, `correlations_auditing`) before the change.

## Traps per objective

| Obj | Trap |
|---|---|
| 3.1 | Believing rules stop at first match; `drop` equals `filter not`; EXTEND on overridden rule; `regexcapture` in XQL Search; space after `$` |
| 3.2 | `XDM_ALIAS` in rules; acceleration retroactive; acceleration for correlation; partial mapping of Analytics fields; outcomes other than SUCCESS/FAILED |
| 3.3.1 | Real-time with comp/join; quoted `$field`; field not in output; Low severity expects a case; 7-day windows on big data |
| 3.3.2 | BIOC on custom dataset; aggregation in BIOC; editing Global BIOC; handmade BIOC import |
| 3.3.3 | Prevention for domains; no Restrictions profile; expecting retroactivity; disable closes issues |
| 3.3.4 | Skipping SmartScore or User Scoring Rules; expecting instant scores; risk vs case score |
| 3.3.5 | Assuming enabled by default; expecting disable to close issues; Critical default |
| 3.4 | Editing locked layouts; rule order; import losing permissions and display filters; SLA under 30 min or without criteria |
| 3.5 | Public vs Restricted; filter without `$`; more than 4 filters; "No Data" after import; owner change removes schedules |

## Time management

* About 24% of questions: spend at most 90 seconds on recall questions, up to 3 minutes on scenarios.
* Mark and skip long debugging items, return with remaining time.
* For scenario questions underline the symptom words (no error, empty, twice, disabled, only some users).

## Mnemonics

* **I C C R E**: INGEST, COLLECT, CONST, RULE, EXTEND.
* **A-S-U**: Analytics, SmartScore, User scoring rules.
* **4M / 4 / 20K / 50 MB**: IOC cap, global filters, upload size, lookup size (pair with 5,000 hits, 1,200 rules).
* **Quote kills the dollar**: quoted correlation text is not replaced.
* **Lock, Duplicate, Order, Filter**: layouts.
* **Opt-in, 24 hours, Critical by you**: ASM rules.
* **Restricted by default, Viewer to share**: dashboards.
