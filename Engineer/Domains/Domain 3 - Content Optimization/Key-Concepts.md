[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Key Concepts

> Docs snapshot: fetched 2026-12-08. **[V]** fetched, **[K]** confirm.

## Glossary

| Term | Meaning |
|---|---|
| INGEST | Mandatory parsing rule section; defines vendor/product/target dataset and transforms records at ingestion [V] |
| COLLECT | Optional parsing section running on the Broker VM before INGEST [V] |
| CONST | Named constant, referenced `$NAME` [V] |
| RULE (parsing) | Named reusable statement, called with `call` [V] |
| EXTEND | Chains logic after a default RULE from a content pack [V] |
| XQLp | XQL subset for parsing rules [V] |
| XQLm | XQL subset for data model rules (alter, filter, call) [V] |
| Raw dataset | `<vendor>_<product>_raw`, holds all raw logs [V] |
| `_raw_log` | Column holding the original log string [V] |
| `no_hit` | Strategy for logs matching no rule (keep or drop) [V] |
| XDM | Cortex Data Model schema, fields `xdm.<group>.<field>` [V] |
| MODEL | Data model rule section mapping one dataset to XDM [V] |
| Accelerated modeling | On-write XDM mapping, query flag `config modeling_mode = accelerated` [V] |
| Story | Analytics-built network or authentication timeline [V] |
| Correlation rule | XQL rule, scheduled or real-time, generating issues or data [V] |
| Field replacement | `$field` substitution in correlation text [V] |
| Suppression | Limits repeated issues from a correlation rule [V] |
| BIOC | Behavioural rule on `xdr_data` / `cloud_audit_log` [V] |
| ABIOC | Analytics BIOC, enable/disable only [V] |
| Global BIOC | Palo Alto Networks BIOC, not editable [V] |
| IOC | Indicator value matched against endpoint data [V] |
| Indicator rule | Rule turning threat intel indicators into detection or prevention [V] |
| XTI | Extended Threat Intelligence indicator rules page [V] |
| Retrohunt / lookback | Scanning history for new indicators [V] |
| SmartScore | Case scoring engine, first calc up to 48h [V] |
| Risk score | User/host score from cases and alerts [V] |
| ASM rule | Attack surface rule matching scan results [V] |
| Layout | Tabs/sections/fields view of a case or issue [V] |
| Layout rule | Chooses which layout applies, ordered [V] |
| SLA rule | Goal and criteria for resolution timers [V] |
| Widget | Dashboard element, XQL or script driven [V] |
| Global filter | Dashboard-wide parameter, max 4 [V] |
| Command Center | Read-only public dashboard [V] |
| Case / issue | Current terms for datasheet "incident" / "alert" [V] |

## Relationships

| From | To | Relationship |
|---|---|---|
| Parsing rule | Dataset | Defines schema and records |
| Dataset | Data model rule | Source for XDM mapping |
| Data model rule | Correlation, widgets | Provides `xdm.*` fields |
| Correlation / BIOC / IOC / indicator / ASM rule | Issue | Generates |
| Issue | Case | Groups (Medium+ for correlation issues) |
| Case | Scoring rule, layout rule, SLA rule | Gets scored, laid out, timed |
| Dataset / cases / issues | Widget | Data source for dashboards |
| Dashboard | Report template | Save as report |

## Confused pairs

| Pair | Difference |
|---|---|
| COLLECT vs INGEST | COLLECT on Broker VM pre-tenant; INGEST in the tenant |
| `drop` vs `filter not` | drop removals never kept even with `no_hit=keep` |
| Parsing rule vs data model rule | Parsing shapes the dataset; modeling maps to XDM |
| EXTEND vs override | EXTEND adds after default; override replaces and blocks EXTEND |
| On-read vs on-write modeling | Query-time vs ingest-time; correlation always on-read |
| BIOC vs correlation | BIOC filter/alter on endpoint/cloud audit; correlation any dataset, aggregates |
| IOC vs indicator rule | IOC list on tenant; indicator rules filter TIM/XTI indicators |
| Prevention vs detection indicator rules | Prevention hashes only with profile; detection file/domain/IP |
| Case scoring vs risk score | Case rules/SmartScore vs asset score needing Identity Threat Module |
| ASM disable vs close | Disable stops new issues; open issues remain |
| Detach vs duplicate layout | Detach stops content updates; duplicate makes an independent copy |
| Dashboard vs report | Live vs static snapshot |
| Restricted vs Public | Restricted needs a role; Public visible to all with access |
| Datasheet incident/alert vs UI case/issue | Same objects, new names |
