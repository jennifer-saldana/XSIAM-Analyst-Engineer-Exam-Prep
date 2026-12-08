[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Final Review Sheet: Domain 3 Content Optimization

> Docs snapshot: fetched 2026-12-08. Read this last. Tags [V]/[K] as elsewhere.

## Top 25 facts

1. INGEST is the only mandatory parsing section; vendor, product, target_dataset are mandatory parameters.
2. `no_hit` defaults to keep, `ingestnull` to true.
3. COLLECT runs on the Broker VM before INGEST; no default COLLECT rules; CSV Collector unaffected.
4. Separate INGEST sections with identical keys are standalone: overlapping logs ingest twice.
5. `drop` removals are never kept, even with `no_hit=keep`; `drop` is last in a statement.
6. EXTEND runs after a default RULE, once per rule, not if the default is overridden.
7. Parsing and XDM errors go to `parsing_rules_errors` (Compile / Data format / Runtime).
8. Dataset field limit is 2,000; `fields` defines the schema.
9. Data model rules allow only `alter`, `filter`, `call`; no `XDM_ALIAS`.
10. One MODEL per dataset; invalid rules are auto-disabled and re-enabled once fixed.
11. Accelerated modeling: `config modeling_mode = accelerated`, forward-looking, whole timeframe, supported fields, never correlation.
12. Network analytics: 17 mandatory fields; authentication: 12, outcome SUCCESS/FAILED only.
13. Real-time correlation: dataset, datamodel, filter, alter, fields, config case_sensitive; filter mandatory.
14. Correlation: min 10 min, up to 7 days, 1,200 active scheduled, 5,000 hits/24h auto-disable, lookup 50 MB, suppression max 1 day.
15. Field replacement `$field`: not in double quotes, field must be in output.
16. `correlations_auditing` shows run statuses and failure reasons.
17. BIOC: must filter on `event_type`; `xdr_data` or `cloud_audit_log`; no aggregates; Test BIOC first.
18. IOC: 4,000,000 max, 20,000 per upload, backwards scan 10,000.
19. Global BIOCs cannot be edited; Save as New or exceptions (single attribute).
20. Prevention indicator rules: file SHA256/MD5 plus Restrictions profile; detection: file/domain/IP.
21. XTI lookback 30 days / 200 events; not retroactive; disabling does not close issues.
22. Case scoring chain: Analytics, SmartScore (up to 48h), User Scoring Rules.
23. ASM rules: mostly disabled by default, up to 24h to produce findings, open issues persist after disable, Critical set by you.
24. Layout rules: first match wins; default and pack layouts locked; tab permissions and display filters are not exported; SLA goal at least 30 min.
25. Dashboards and templates are Restricted by default; max 4 global filters; widgets need `$` parameters; reports use the last saver's scope and email attachments up to 20 MB; imports can show No Data.

## Top 10 traps

1. "Same log twice, no errors" is multiple INGEST sections, not Broker replay.
2. `drop` is not `filter not`.
3. Using `comp` in a MODEL, BIOC or real-time correlation.
4. Expecting acceleration to cover older data or correlation rules.
5. Missing one mandatory XDM field and expecting stories.
6. Quoting a `$field` in correlation text.
7. Editing a Global BIOC instead of Save as New.
8. Prevention indicator rule without a Restrictions profile, or for domains.
9. Layout rule order and what import does not carry over.
10. Global filter without `$` parameter; sharing without SBAC awareness.

## Commonly confused

| A | B |
|---|---|
| COLLECT | INGEST |
| EXTEND | override |
| Parsing rule | Data model rule |
| On-read | On-write |
| IOC | Indicator rule |
| BIOC | Correlation rule |
| Case score | Risk score |
| Detach | Duplicate |
| Dashboard | Report |
| Incident/alert (datasheet) | Case/issue (UI) |

## Cram sheet (numbers)

| Number | Meaning |
|---|---|
| 2,000 | fields per dataset |
| 8 cores / 8 GB / 512 GB, 10K eps per core | COLLECT Broker VM guidance |
| 17 / 12 | network / authentication mandatory XDM fields |
| 10 min / 7 days | correlation minimum schedule / maximum timeframe |
| 1,200 | active scheduled correlations |
| 5,000 per 24h | auto-disable threshold |
| 50 MB | lookup maximum |
| 1 day | suppression maximum |
| 4,000,000 / 20,000 / 10,000 | IOC cap / upload / backwards scan |
| 3 | MITRE entries per BIOC |
| 1,000 / 1,000,000 / 4,000,000 | XTI static list / dynamic filter / tenant total |
| 30 days / 200 events | XTI lookback |
| 48h / 24h | SmartScore first calc / ASM findings |
| 50 | case fields per layout section |
| 30 min | SLA goal minimum |
| 4 | global filters |
| 20 MB | email report attachments |
| 30 days | Trash retention |
| 365 days | audit log retention |

## Last-minute checklist

* Can you write INGEST, COLLECT, MODEL from memory?
* Can you list the real-time correlation allow-list?
* Can you name the case scoring enable order?
* Can you explain what is lost on layout export?
* Do you know which questions in [Hard](Questions/Hard-Questions.md) you missed? Re-read the linked [Study-Guide](Study-Guide.md) sections.
