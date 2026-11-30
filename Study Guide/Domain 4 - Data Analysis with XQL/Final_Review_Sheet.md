# Domain 4 Final Review Sheet: Data Analysis with XQL (14%)

Tags: **[V]** verified against current Cortex docs; **[K]** product knowledge, confirm in your tenant. **Weakest-verified areas: XQL Helper, scheduled-query cadence/results, and most stage/function syntax. Run them in your tenant.**

---

## Top 25 Facts to Memorize

1. **XDM** maps many sources into one consolidated schema so you query them the same way. [V]
2. **A data model rule maps one dataset**: dataset rows in, normalised rows out. [V]
3. Default rules come from **Marketplace content packages**; custom rules use the **Data Model Rules editor**. [V]
4. **Default `datamodel` mode = regular (on-read).** [V]
5. **Accelerated = on-write**: needs acceleration enabled **and** `config modeling_mode = accelerated`. [V]
6. Acceleration must cover the **entire requested timeframe**; **correlation rules aren't supported**. [V]
7. XDM query first line: **`datamodel dataset in (<dataset name>)`**; docs prefer it over `datamodel dataset = *`. [V]
8. Dataset query first line: **`dataset = <name>`**; if omitted → **`xdr_data`**. [V]
9. **`preset = <name>`** selects built-in curated views such as `network_story`, `authentication_story`. [V]
10. `*_v2` story presets are faster but **skip de-duplication**. [V]
11. Stages are separated by **`|`**; comments are **`//`** and **`/* */`**. [V]
12. Operators: `=`, `!=`, `in`, `contains`, **`~=` (regex)**, **`incidr`**, `incidr6`, `intersects`. [V]
13. Wildcards are documented for **`in`** only; use `lowercase()` to normalise case. [V]
14. `alter` creates/modifies fields; **new columns append at the end**; `fields` reorders. [V]
15. **`target` must be the last stage**; `type=dataset|lookup`; `append` default **false**. [V]
16. Lookup size limit **50 MB** (30 MB via Dataset Management upload). [V]
17. Dataset types: **System, Raw, Snapshot, Lookup, Correlation, User** (+ Forensics). [V]
18. Raw datasets: **`<Vendor>_<Product>_raw`**, schema **auto-generated** from JSON/CEF/LEEF. [V]
19. **Forensics datasets are not included** unless explicitly targeted. [V]
20. **Time picker** (top right) sets **`config timeframe`**; it shows in the query only if typed. [V]
21. Navigation: **Investigation & Response → Search → Query Builder / XQL Search / Query Center / Scheduled Queries**. [V]
22. **Save as:** Correlation Rule, **BIOC Rule (must filter on `event_type`)**, Query to Library, Widget to Library. [V]
23. **Query Library:** private by default; **name unique across private and shared**; PANW OOTB queries **can't be deleted**; **only owners delete/unshare**. [V]
24. **Scheduled queries:** run by date/time/recurrence; managed in **Scheduled Queries**; right-click → **Edit** / **Show executed queries** (opens **Query Center**); needs **View/Edit on Scheduled Queries**. [V]
25. **Scheduled query ≠ correlation rule**: only correlation rules create **alerts**. [K/V Save-as]

---

## Top 10 Exam Traps

1. Writing XDM fields (`xdm.*`) in a **`dataset =`** query.
2. Assuming **accelerated** modeling is default or works for **correlation rules**.
3. **`fields` filters rows.** It selects **columns**; `filter` selects rows.
4. After **`comp`**, other columns **disappear**.
5. `target` anywhere except **last**.
6. **`~=`** is regex, not "approximately equal"; `contains` is substring, `in` is list.
7. **Case**: `PowerShell.exe` vs `powershell.exe`; normalise with `lowercase()`. [K]
8. **Query Library ≠ Query Center ≠ Scheduled Queries** (saved vs history vs automated).
9. **Scheduled query when an alert is needed** (use a correlation rule).
10. Treating **stories/presets** as **alert grouping** (it's data stitching).

---

## Commonly Confused Concepts

| Pair | Quick distinction |
|---|---|
| XDM query vs dataset query | `datamodel dataset in (...)` + `xdm.*` vs `dataset =` + native fields |
| Parsing rules vs data model rules | Shape raw data at ingestion vs map a dataset to XDM |
| On-read vs on-write | Regular (default) vs accelerated (stored normalised copy) |
| `xdr_data` vs raw dataset | Standard built-in vs `<Vendor>_<Product>_raw` |
| Lookup vs snapshot | Key-value reference vs last-successful import |
| Query Library vs Query Center | Saved on purpose vs history of runs |
| Scheduled query vs correlation rule | Runs XQL later vs runs XQL later **and alerts** |
| Query Library vs Widget library | Queries vs dashboard widgets |
| `filter` vs `fields` | Rows vs columns |
| `alter` vs `comp` | Add/change a column vs collapse into groups |
| `join` vs `union` | Widen by key vs stack rows |
| `target` vs Schedule | Where results go vs when it runs |
| Preset stitching vs alert grouping | Common schema from events vs alerts into incidents |
| Asset vs entity | Inventoried object vs object referenced in analysis |

---

## Last-Minute Review Notes

* **Read queries top to bottom;** track rows and columns after each stage.
* **Empty result?** Check time picker → dataset name → case → field type → stage order → XDM mapping → access.
* **Which line starts what:** `dataset =`, `datamodel dataset in (...)`, `preset =`.
* **Library facts:** private default, unique names, labels searchable, Viewer/Editor, Restricted/Public, owners delete.
* **Scheduled facts:** `Search → Scheduled Queries`; right-click → Edit / Show executed queries.
* **XQL Helper:** assistance in writing XQL; always validate dataset, fields and time range. [K; low verification]

---

## Domain 4 Cheat Sheet (2-3 page cram)

### A. Query skeleton
```
dataset = xdr_data                                 // or datamodel dataset in (...), or preset = ...
| filter <conditions>                             // rows
| alter <new> = <expr>                            // add columns (appended)
| comp <agg>() as <name> by <field>               // aggregate
| fields <cols>                                    // columns
| sort desc <field>
| limit N
| target type=lookup|dataset [append=true] <name> // LAST only
```

### B. Stage purposes
| Stage | Rows | Columns |
|---|---|---|
| filter | ↓ | = |
| fields | = | ↓/reorder |
| alter | = | ↑ (end) |
| comp | collapse | group-by + aggregates |
| dedup | ↓ | = |
| sort / limit | order / ↓ | = |
| join / union | match / ↑ | ↑ / aligned |
| target | saves | = |

### C. Operators
`= != < <= > >=` | `and or not` | `in / not in` (wildcards) | `contains` | **`~=` regex** | **`incidr` / `incidr6`** | `intersects`

### D. Data sources
| Need | Use |
|---|---|
| Endpoint + default | `xdr_data` |
| Vendor logs | `<Vendor>_<Product>_raw` |
| Cross-vendor | `datamodel dataset in (...)` |
| Curated stitched view | `preset = network_story / authentication_story` |
| Reference table | Lookup |
| Last-import tables | Snapshot |
| Forensics | Explicit target only |

### E. Options map
| Option | Does | Needs/limits |
|---|---|---|
| Query Library | Save/share/reuse queries | Unique names; private default |
| XQL Helper | Assists writing XQL | Validate output [K] |
| Scheduled queries | Run queries on a cadence | View/Edit on Scheduled Queries; no alerts |
| Correlation rule | Scheduled XQL → alerts | Medium+ severity to group (Domain 1) |

### F. Modeling
* Rule maps one dataset. Default on-read. Accelerated = enable on dataset + `config modeling_mode = accelerated`; whole timeframe; no correlation rules.

### G. Decision tree
```
Need to ask a one-off question? ......... XQL Search / Query Builder
Need to reuse/share it? ................. Save as → Query to Library
Need it on a cadence (no alert)? ........ Schedule → Scheduled Queries
Need alerts from it? .................... Save as → Correlation Rule
Behavior on endpoint event_type? ........ Save as → BIOC Rule
Need to persist the results? ............ target type=dataset|lookup (last)
Need multi-vendor? ...................... datamodel dataset in (...)
Need vendor-specific field? ............. dataset = <name>_raw
```

### H. Mnemonics
* **PRM:** Parse → Rule → Model.
* **F-F-A-C-S-L:** Filter, Fields, Alter, Comp, Sort, Limit.
* **SRS-LCUF:** System, Raw, Snapshot, Lookup, Correlation, User, Forensics.
* **Schedule = When, Target = Where.**
* **HELP, KEEP, REPEAT:** Helper, Library, Scheduled.

---

## Documentation Sections to Search (exact titles)

**Verified to exist [V]:**
* **XQL Language Structure**, **XQL language features**, **Supported operators**, **Datasets and presets**, **JSON functions**, **Understanding string manipulation in XQL**, **How to filter for empty values in the results table**, **About examples**: Reference and developer docs → Cortex XQL → Get started with XQL
* **What are datasets?**, **Dataset management**, **Lookup datasets**: Configure Cortex XSIAM → Data management
* **Data model rules**, **Accelerated Cortex Data Modeling**: Data management → Data model rules
* **XSIAM Data Model Schema** (Aliases, Consts, Fieldsets, Fields, System Fields)
* **Create XQL query**, **Manage your query library**, **Manage scheduled queries**, **Review XQL query results**, **Graph query results**, **XQL macros**: Detect, investigate and respond to threats → Investigation and response → Build XQL queries
* **XQL Command Reference Guide → Stages: `target`, `alter`**

**Search for these in your tenant/docs [K, not opened]:** **XQL Helper**, how to create a scheduled query (cadence and results), stage pages for `comp`, `join`, `union`, `iploc`, `arrayexpand`, `bin`, `window`, `dedup`; the XDM **Fields** page for naming conventions.

---

> **Honest limits:** I could not verify XQL Helper, scheduled-query cadence/result handling, or most stage and function syntax. Field names in worked queries follow the `xdr_data` schema as I know it. Run each query once in your tenant and trust the tenant over this guide where they differ.
