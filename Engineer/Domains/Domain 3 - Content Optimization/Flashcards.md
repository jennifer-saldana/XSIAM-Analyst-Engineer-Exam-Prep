[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Flashcards: Domain 3 Content Optimization

> Docs snapshot: fetched 2026-12-08. 50 cards grouped by objective. Cover the answer and recall. Facts are [V] unless tagged [K].

## 3.1 Parsing rules (10 cards)

**Q:** Which parsing rule section is mandatory?
**A:** INGEST. COLLECT, CONST, RULE and EXTEND are optional.

**Q:** Which three INGEST parameters are mandatory?
**A:** `vendor`, `product`, `target_dataset`.

**Q:** Default values of `no_hit` and `ingestnull`?
**A:** `no_hit=keep`, `ingestnull=true`.

**Q:** Where does a COLLECT rule run?
**A:** On the Broker VM, before the data reaches INGEST. The CSV Collector applet is not affected.

**Q:** What happens to a log removed by `drop` when `no_hit=keep`?
**A:** It is still discarded: drop removals count as no-match and are not kept.

**Q:** Why can one log be ingested twice?
**A:** Separate INGEST sections (or overlapping statements) are evaluated independently. Group them in one section.

**Q:** Where do parsing and XDM errors go?
**A:** The `parsing_rules_errors` dataset, plus a "Parsing Rules Error" notification.

**Q:** What are the three error categories?
**A:** Compile, Data format, Runtime.

**Q:** What does an EXTEND section do and what are its limits?
**A:** Runs right after a default RULE to add logic without overriding it. Works once per rule, and not if the default rule was overridden.

**Q:** What is the per-dataset field limit and how can `fields` help?
**A:** 2,000 fields. `fields` in INGEST defines the schema and lets ingestion resume when the limit is reached.

## 3.2 Data model rules (10 cards)

**Q:** Which stages does a data model rule allow?
**A:** `alter`, `filter`, `call`.

**Q:** How many MODEL sections per dataset and what does MODEL map?
**A:** One per dataset (mandatory); it maps that dataset to XDM.

**Q:** Which flag makes a query use accelerated data?
**A:** `config modeling_mode = accelerated`.

**Q:** Is accelerated modeling retroactive?
**A:** No. It is forward-looking from the time acceleration was enabled; the whole timeframe must be covered.

**Q:** Are correlation rules accelerated?
**A:** No. They run on-read.

**Q:** Which dataset types are unsupported for acceleration?
**A:** Snapshot, user and lookup.

**Q:** What happens if a data model rule is invalid?
**A:** It is auto-disabled and excluded from `datamodel` queries; a Notification Center message appears; once fixed it is auto-enabled.

**Q:** How many mandatory XDM fields for network and authentication analytics?
**A:** 17 for network, 12 for authentication.

**Q:** Allowed `xdm.event.outcome` values for authentication stories?
**A:** SUCCESS or FAILED only.

**Q:** How does enrichment treat existing values?
**A:** It enriches NULL values only; overriding is not recommended, and if you do, override all related fields.

## 3.3.1 Correlation (6 cards)

**Q:** Real-time correlation allowed stages?
**A:** `dataset`, `datamodel`, `filter`, `alter`, `fields`, `config case_sensitive`, with a mandatory `filter`.

**Q:** Minimum schedule, maximum timeframe?
**A:** 10 minutes; 7 days.

**Q:** Field replacement syntax and its two failure causes?
**A:** `$field`. It fails inside double quotes or when the field is not in the query output.

**Q:** Which dataset monitors correlation runs?
**A:** `correlations_auditing` (Initiated, Initiated Manually, Completed, Error).

**Q:** Key limits?
**A:** Auto-disable at 5,000+ hits per 24h; 1,200 active scheduled rules; lookup max 50 MB; suppression max 1 day.

**Q:** "Error while running the query" versus "error while generating the alert"?
**A:** Running: simplify, shorten timeframe, `fields` before `comp`. Generating: trim large fields, shorten text, drop mapped/suppression fields, static severity.

## 3.3.2 IOC and BIOC (5 cards)

**Q:** IOC capacity and upload size?
**A:** 4,000,000 IOCs; 20,000 per file.

**Q:** What must every BIOC query filter on?
**A:** `event_type`. Only `filter`, `alter` and non-aggregate functions.

**Q:** Which datasets can BIOCs use?
**A:** `xdr_data` and `cloud_audit_log` (needs Pro per GB). No custom datasets.

**Q:** How do you customise a Global BIOC?
**A:** Save as New (or add exceptions). It cannot be edited or deleted.

**Q:** Auto-protection numbers?
**A:** 5,000+ hits in 24h disables the rule; SHA256 exception when over 100 endpoints in 72h.

## 3.3.3 Indicator rules (4 cards)

**Q:** Prevention rule indicator types and requirement?
**A:** File SHA256/MD5; needs a Restrictions profile with Custom Indicator Prevention Rules enabled.

**Q:** Detection rule indicator types?
**A:** File, Domain, IP (fixed filters Detectable=True, Status=Active).

**Q:** XTI lookback parameters?
**A:** 30 days, 200 events per indicator.

**Q:** Does disabling an indicator rule close issues?
**A:** No. Changes are not retroactive.

## 3.3.4 Scoring (3 cards)

**Q:** Case scoring enable order?
**A:** Analytics, SmartScore, User Scoring Rules, then Add Scoring Rule.

**Q:** First SmartScore calculation time?
**A:** Up to 48 hours.

**Q:** What does risk scoring require?
**A:** Identity Threat Module add-on (Hosts also need Analytics); a risk card appears only after an alert for the entity.

## 3.3.5 ASM rules (3 cards)

**Q:** Default state of most attack surface rules?
**A:** Disabled (opt-in).

**Q:** How long until findings appear and what happens on disable?
**A:** Up to 24h to appear; disable stops new issues but open issues stay.

**Q:** Can you set Critical severity?
**A:** Yes, though no default is Critical; your changes are not overridden.

## 3.4 Case and issue layouts (5 cards)

**Q:** How do you customise a locked default layout?
**A:** Duplicate it (issue layouts can also be detached, losing content updates).

**Q:** How are layout rules evaluated?
**A:** In order until one applies; none applying uses the default layout.

**Q:** What is not exported with layouts?
**A:** Tab visibility permissions and display filters.

**Q:** SLA rule constraints?
**A:** Goal at least 30 minutes; no criteria matches nothing; stop-on-first-match.

**Q:** Which XQL functions test SLA state?
**A:** `is_sla_breached(resolution_sla)` and `sla_time_remaining(resolution_sla)` (seconds, negative = breached).

## 3.5 Dashboards and reports (4 cards)

**Q:** Default access of new dashboards and templates?
**A:** Restricted; share as Viewer or Editor to users, groups or API keys.

**Q:** How do global filters affect a widget?
**A:** Only when the widget XQL uses the `$` parameter; max 4 filters; multi-select uses `in()`.

**Q:** What scope do reports use?
**A:** The user who last saved the template.

**Q:** Why "No Data" after import?
**A:** Dataset names differ in the target tenant; fix them. Imports are Restricted and owned by the importer.
