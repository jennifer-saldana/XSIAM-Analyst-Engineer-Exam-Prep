[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Architecture and Deployment

> Docs snapshot: fetched 2026-12-08. Diagrams are simplified. **[V]** fetched, **[K]** confirm. Broker VM image facts (including Debian 13) belong to [Domain 1](../Domain%201%20-%20Planning%20and%20Installation/Domain-Overview.md) and are not verified for this domain.

## 1. End-to-end content pipeline

```mermaid
flowchart LR
  SRC[Log source] --> BV[Broker VM applet]
  BV --> COL[COLLECT rule]
  COL --> ING[INGEST rule in tenant]
  ING --> DS[Target dataset]
  ING --> RAW[Raw dataset vendor_product_raw]
  DS --> DMR[Data model rule MODEL]
  DMR --> XDM[XDM fields]
  DS --> DET[Detection rules]
  XDM --> DET
  DET --> ISS[Issues]
  ISS --> CASE[Cases]
  CASE --> SC[Scoring rules]
  CASE --> LAY[Layout rules]
  DS --> DASH[Dashboards and reports]
  CASE --> DASH
  ING --> ERR[parsing_rules_errors]
  DMR --> ERR
```

Notes [V]: COLLECT runs only on Broker VMs (not the CSV Collector applet). The raw dataset keeps every raw log. Parsing and data model compile errors share one dataset.

## 2. Parsing rule file structure

```mermaid
flowchart TD
  F[Parsing rule file] --> I[INGEST mandatory]
  F --> C[COLLECT optional]
  F --> K[CONST optional]
  F --> R[RULE optional]
  F --> E[EXTEND optional]
  I -- call --> R
  I -- uses --> K
  E -- runs after --> DR[Default RULE from content pack]
```

## 3. Data model execution modes

```mermaid
flowchart LR
  L[Log ingested] --> Q{Acceleration enabled for dataset}
  Q -- No --> OR[On-read: XDM computed at query time]
  Q -- Yes --> OW[On-write: XDM stored at ingestion]
  OR --> CR[Correlation rules always on-read]
  OW --> QM[Queries with config modeling_mode = accelerated]
  QM --> FB{All fields supported and whole timeframe covered}
  FB -- No --> REG[Falls back to regular]
  FB -- Yes --> ACC[Accelerated result]
```

## 4. Detection rule decision

```mermaid
flowchart TD
  R[Requirement] --> A{Known bad value list}
  A -- Yes, TIM licensed --> IR[Indicator rule]
  A -- Yes, small list --> IOC[IOC]
  A -- No --> B{Endpoint or cloud audit behaviour, no aggregation}
  B -- Yes --> BIOC[BIOC]
  B -- No --> C{Needs join, aggregate, other dataset, lookup}
  C -- Yes --> COR[Scheduled correlation]
  C -- No, simple filter on supported dataset --> RT[Real-time correlation]
  R --> D{Prioritise cases}
  D --> SCO[Case scoring rules]
  R --> E{Internet exposure}
  E --> ASM[Attack surface rules]
```

## 5. Sizing and limits table

| Area | Limit | Source |
|---|---|---|
| Dataset fields | 2,000 | [V] |
| COLLECT Broker VM | 8 cores, 8 GB RAM, 512 GB disk; plan max 10K eps per core | [V] |
| IOCs | 4,000,000; 20,000 per upload; backwards scan 10,000 | [V] |
| BIOC import | 20,000 per file | [V] |
| Auto-protection | 5,000+ hits in 24h | [V] |
| Correlation schedule | min 10 min; timeframe up to 7 days | [V] |
| Active scheduled correlations | 1,200 | [V] |
| Suppression | max 1 day | [V] |
| Lookup | 50 MB | [V] |
| XTI indicators | static 1,000; dynamic 1,000,000; total 4,000,000 | [V] |
| Lookback | 30 days, 200 events per indicator | [V] |
| Case fields per layout section | 50 | [V] |
| SLA goal | at least 30 min | [V] |
| Global filters | 4 per dashboard/report | [V] |
| Email report attachments | 20 MB total | [V] |
| Logos | up to 50 | [V] |
| Trash | 30 days | [V] |
| YARA | 10,000 rules per tenant, 500 KB per upload | [V] |

## 6. Deployment order (recommended)

| Step | Action | Objective |
|---|---|---|
| 1 | Confirm data arrives and vendor/product names | 3.1 |
| 2 | Parsing rule (COLLECT if needed), Simulate | 3.1 |
| 3 | Data model rule; map Analytics mandatory fields | 3.2 |
| 4 | Detection rules in test mode (save to dataset) | 3.3 |
| 5 | Enable scoring and ASM rules as licensed | 3.3.4, 3.3.5 |
| 6 | Layouts, layout rules, SLAs | 3.4 |
| 7 | Dashboards, global filters, report templates, sharing | 3.5 |
| 8 | Monitor: `parsing_rules_errors`, `correlations_auditing`, notifications | 3.1 to 3.3 |

## 7. Access architecture for dashboards

```mermaid
flowchart LR
  OWN[Owner] -- shares Viewer or Editor --> USR[Users, groups, API keys]
  USR --> DASH[Dashboard Restricted by default]
  DASH --> W[Widgets]
  W --> DATA[Datasets]
  SBAC[SBAC scope per viewer] --> DATA
```
