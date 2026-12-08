[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Cheat Sheet - Domain 2: Integration and Automation

**Docs snapshot: fetched 2026-12-08.** All facts [V] unless marked [K]. One screen per objective.

---

## 2.1 Onboard data sources

**Methods and paths**
- Connectors / standard collectors / CSP / HTTP / NGFW: Settings -> Data Sources & Integrations -> + Add New
- Broker VM applets: Settings -> Configurations -> Data Broker -> Broker VMs -> APPS -> Add
- XDR Collectors: Settings -> Configurations -> XDR Collectors
- CIE: Settings -> Configuration -> Integrations -> Cloud Identity Engine (wait about 10 min)
- Health issues: Settings -> Health Issues

| Source | Method | Key facts |
|---|---|---|
| Syslog | Syslog Collector applet | 90K lps; 100 ports; default 514/UDP; UDP 4 KB; newline TCP 64 KB; octet framing for bigger; port/protocol immutable |
| Windows events | WEC applet / Winlogbeat | Broker VM 8.0+; mutual TLS; `microsoft_windows_raw`, `xdr_data`; cert expiry notice 30 days |
| Flows | NetFlow applet | v5, v9, IPFIX; UDP 2055; 4 CPU 50K FPS, 8 CPU 100K FPS; first match wins |
| Log files | XDR Collector Filebeat | `<vendor>_<product>_raw`; no gzip; events under 5 MB |
| App push | HTTP collector | 80K events/s; POST `/logs/v1/event`; 10 MiB body; 5 MB record |
| Firewall | NGFW integration | `panw_ngfw_*_raw`; syslog CEF fallback for region/bandwidth |
| Cloud | CSP onboarding | AWS, Azure, GCP, OCI, Alibaba, IBM; scope fixed; Cloud scan recommended; pending 30 days |
| Identity | CIE, Okta, Entra | `pan_dss_raw`; Okta standard collector deprecated |

**Verify:** `dataset = <vendor>_<product>_raw | limit 10`; `metrics_view` zero-event rule; `collection_auditing`; Syslog Metrics received vs sent.
**Broker VM:** 4 cores/8 GB/512 GB; images before 2026-02-22 need Debian 13+ reinstall.
**HTTP codes:** 200 ok, 401 token, 404 URL, 413 size, 500 format, 429 rate.

---

## 2.2 Configure automation and feed integrations

**Paths**
- Instances: Settings -> Data Sources & Integrations -> Add Instance -> Test -> Save & Exit
- Credentials: Settings -> Configurations -> Integrations -> Credentials
- External apps: Settings -> Configurations -> Integrations -> External Applications
- Jobs: Investigation & Response -> Automation -> Jobs
- Engines: Settings -> Configurations -> Data Broker -> Engines

| Topic | Key facts |
|---|---|
| Run mode | Always (default) / On Demand (`using`) |
| Fetch | Interval default 1 min; re-enable pulls backlog; Reset last run |
| Slack | Install via Cortex link only |
| Syslog receiver | TCP, UDP, TCP+SSL (validates cert); allow-list regional IPs |
| Splunk | HEC HTTPS; Gateway egress first (FQDN only; Account/Instance Admin) |
| Tenant login | Customer Support Portal or SAML 2.0 SSO |
| Feeds | Reliability, verdict, expiry method; highest reliability wins; Trust any cert = never |
| Jobs | Time or feed delta; no trigger on initial fetch; end with `closeInvestigation` |
| Engines | Initiates TCP 443; Docker/Podman; `python.engine.docker` true; LB group caveats |
| Rate limits | Long-running forwarding 600/min; retry 503 yes, 502 duplicates, 400 no |

---

## 2.3 Implement and maintain Marketplace content packs

**Path:** Settings -> Configurations -> Marketplace

| Action | Steps / effect |
|---|---|
| Install | One at a time -> Cart -> Install -> Refresh content; mandatory dependencies auto-added |
| Update | Installed -> Update available -> Version History -> Update -> Refresh |
| Revert | Version History -> Revert -> Downgrade; deletes items absent from target |
| Delete | Removes all content incl. customised; not restorable |
| Support types | XSIAM-supported, Partner (TSANet), Developer, Community |
| Detach / duplicate | Detach loses updates; reattach overwrites; duplicate = custom |
| Remote repo | Dev = push (one per cluster), prod = pull; built-in or private Git; empty branch |
| Not carried | Dashboards, lists, parsing, data model, correlation rules |
| Refresh / upgrades | Marketplace about 2 h; platform about 3 months |

---

## 2.4 Manage automation workflow

- Checklist: **Plan, Build, Customize, Test**
- Paths: Investigation & Response -> Automation -> Playbooks / Automation Rules / Scripts / Jobs; Settings -> Configurations -> Automation -> Automation Exclusion Center
- Datasets: `playbook_runs`, `playbook_tasks`, `scripts_and_commands_metrics`

### 2.4.1 Plan
- Questions: what to automate, manual decisions, time-sensitivity, remediated when?
- Automation rule: WHEN issue created; Medium+ (plus Low Analytics/ABIOC tagged Identity/Cloud); first match; initial ingestion only; priority Critical/High/Medium(default)/Low; jobs and manual bypass queue
- Split playbooks over 30 tasks; adopt then duplicate or detach
- Exclusion Center: protects assets; enable/disable only; `override-policy` audited

### 2.4.2 Playbook tasks
- Types: Standard, Conditional (Built-in, Manual, Ask, Choose script), Data collection, Header, Sub-playbook, AI Prompt
- Errors: Stop / Continue / error Path; retries on On Error tab; `GetErrorsFromEntry`; `task.id.error`
- Loops: None, Built-in, For each input, Choose Loop; max 100
- Quiet Mode: no inputs/outputs, no extraction, no indexing
- AI Prompt timeout 10 s default

### 2.4.3 Customize
- Filters and transformers (Get/Filter/Transformer + Test)
- Extend Context (`raw-response=true` first); Indicator Extraction default None
- Lists: `${lists.<name>}`, 209,715 chars; restrict access
- Docker image change: duplicate OOTB first; default `demisto` registry
- Best practices: `in` filter, `ignore-case`, no parallel Set to same key

### 2.4.4 Debug
- Debugger: mock or existing issue; breakpoints (not manual); overrides (plain text input; no filters/transformers); skip tasks
- Tasks execute for real; permissions of the user; Run/Stop resets context
- Datasets exclude Playground and debug runs; status never "running"
- `duration` includes manual waits; `net_duration` ms excluding waits
- CLI: `!getInvPlaybookMetaData incidentId=<id> minSize=<n>`

Related: [Final_Review_Sheet](Final_Review_Sheet.md) | [Exam-Tips](Exam-Tips.md)
