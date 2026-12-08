[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Key Concepts - Domain 2: Integration and Automation

**Docs snapshot: fetched 2026-12-08.** Tags: [V] verified in a fetched page, [K] product knowledge to confirm.

## 1. Data ingestion glossary (Objective 2.1)

| Term | Meaning | Tag |
|---|---|---|
| **Data source** | Any producer of events or assets that XSIAM ingests | [V] |
| **Connector** | Unified wizard with capabilities and sub-capabilities (log collection, posture, automation, TI and others). Connector-first for tenants onboarded after 2026-07-26 | [V] |
| **Standard data collector** | Collection-only source configured through the Data Source Onboarder (Connect, Collect, Recommended Content); parses and normalises to XDM | [V] |
| **Data Source Onboarder** | Guided flow used by standard data sources; XDR data sources do not use it | [V] |
| **Broker VM** | Virtual appliance hosting collector applets and acting as agent proxy / content cache | [V] |
| **Applet** | A collection function on a Broker VM (Syslog, WEC, NetFlow, Kafka, CSV, Database, Files and Folders, FTP, Local Agent Settings and others) | [V] |
| **XDR Collector** | Lightweight shipper using Filebeat and Winlogbeat for logs from machines; managed by installers, groups, policies, profiles | [V] |
| **HTTP collector** | HTTPS endpoint with token authentication for any sender; formats Raw, JSON, CEF, LEEF | [V] |
| **CSP onboarding** | Connector-based onboarding of AWS, Azure, GCP, OCI, Alibaba, IBM Cloud | [V] |
| **Cloud Identity Engine (CIE)** | Directory sync service (on-prem AD, Entra); dataset `pan_dss_raw`; needed for Identity Analytics | [V] |
| **Dataset** | Storage unit for events; collector datasets follow `<vendor>_<product>_raw` | [V] |
| **XDM** | Normalised data model produced by parsing and data model rules (Domain 3) | [V] |
| **Syslog framing** | How a TCP syslog message is delimited: newline (non-transparent, 64 KB limit) or octet counting (no explicit limit) | [V] |
| **Source Network rows** | Syslog collector rules matched in row order | [V] |
| **Ingestion metrics** | `metrics_source` / `metrics_view` presets, 5-minute aggregates, freshness and counts | [V] |
| **Data freshness** | Delay between `_time` and `_insert_time`, bucketed | [V] |
| **Health issue** | Ingestion or Collection issue under Settings -> Health Issues; not dispatched into cases | [V] |
| **`collection_auditing`** | Dataset recording collector and instance status changes | [V] |

## 2. Integration and feed glossary (Objective 2.2)

| Term | Meaning | Tag |
|---|---|---|
| **Integration** | Content that talks to an external product | [V] |
| **Instance** | Configured copy of an integration (parameters, credentials, engine, run mode) | [V] |
| **Run mode** | Always (default) or On Demand (use `using`) | [V] |
| **Fetch issues** | Instance pulls events and can create issues via classifier/mapper, sometimes plus a correlation rule | [V] |
| **Classifier and mapper** | Content that routes fetched data to an issue type and maps fields | [V] |
| **Credentials vault** | Settings -> Configurations -> Integrations -> Credentials; external vaults supported | [V] |
| **External application** | Outbound forwarding target (Slack, Syslog receiver, Splunk) | [V] |
| **Cortex Gateway egress** | Permission Management -> Egress Configurations; prerequisite for Splunk HEC | [V] |
| **Feed integration** | Instance that fetches indicators from a threat-intelligence source | [V] |
| **TIM** | Threat Intelligence Management; Premium licence or add-on | [V] |
| **Source reliability / verdict** | Parameters that drive indicator scoring and expiry | [V] |
| **Indicator expiration method** | Indicator Type, Time Interval, Never Expire, When removed from the feed | [V] |
| **Job** | Time-triggered or feed-delta-triggered playbook run | [V] |
| **`closeInvestigation`** | Built-in command that ends a job-triggered playbook run | [V] |
| **Engine** | Proxy application on a remote machine initiating TCP 443 to the tenant; supports load-balancing groups | [V] |
| **AgentiX server** | Wording used on engine pages for the server side an engine connects to | [V] |
| **Long-running integration** | Integration that listens or runs continuously; custom ones only on engines | [V] |

## 3. Marketplace glossary (Objective 2.3)

| Term | Meaning | Tag |
|---|---|---|
| **Content pack** | Bundle of integrations, playbooks, scripts, rules, layouts and more | [V] |
| **Support type** | Cortex XSIAM-supported, Partner-supported, Developer-supported, Community-supported | [V] |
| **Dependency** | Mandatory (auto-added) or optional (selectable) pack | [V] |
| **Refresh content** | Step after install or update to apply content | [V] |
| **Detached content** | Edited system content that no longer receives updates | [V] |
| **Duplicate** | Custom copy that is not updated | [V] |
| **Revert / Downgrade** | Version History -> Revert to this version; deletes items absent from target version | [V] |
| **Push tenant** | Dev tenant that can use Marketplace and manage system content; one per cluster | [V] |
| **Pull tenant** | Production or other tenant that receives content from the repository | [V] |
| **Remote repository** | Built-in or private Git (GitHub, GitLab, Bitbucket, on-prem) | [V] |
| **Contribution** | Pull request to the public content repository reviewed by the XSIAM content team | [V] |

## 4. Automation glossary (Objective 2.4)

| Term | Meaning | Tag |
|---|---|---|
| **Playbook** | Visual workflow of tasks | [V] |
| **Org Playbooks vs Playbook Catalog** | Your tenant list vs adoptable content | [V] |
| **Task Library** | AI Prompts, Commands & Scripts, Playbooks, Manual Tasks, Header, Blank Task | [V] |
| **Standard / Conditional / Data collection / Ask / Header / Sub-playbook / AI Prompt** | Task types | [V] |
| **Quiet Mode** | No inputs/outputs saved, no extraction, no task indexing; context remains | [V] |
| **Automation rule** | WHEN issue is created, run a playbook or Quick Action; first match wins | [V] |
| **Quick Action** | Preset single command | [V] |
| **Automation Exclusion Center** | Policies that protect assets from automated remediation | [V] |
| **`override-policy`** | Parameter to override an exclusion policy; audited | [V] |
| **Context data** | Per case/issue key-value store used by tasks | [V] |
| **List** | Data container, `${lists.<name>}`, max 209,715 characters | [V] |
| **Filter / transformer** | Data shaping on context values | [V] |
| **Extend Context** | Store selected command output keys | [V] |
| **Indicator Extraction** | Task setting; default None | [V] |
| **Debugger** | Breakpoints, overrides, skips on mock or existing issue | [V] |
| **`playbook_runs`, `playbook_tasks`, `scripts_and_commands_metrics`** | XQL datasets for automation monitoring | [V] |
| **Playground** | Non-production investigation space | [V] |

## 5. Numbers worth memorising

| Fact | Value | Tag |
|---|---|---|
| Syslog throughput (recommended Broker VM) | 90,000 lps | [V] |
| Syslog ports per configuration | 100 | [V] |
| Syslog UDP message limit | 4 KB | [V] |
| Syslog TCP newline framing limit | 64 KB | [V] |
| NetFlow default port | UDP 2055 | [V] |
| NetFlow sizing | 4 CPUs to 50K FPS, 8 CPUs to 100K FPS | [V] |
| HTTP collector throughput | 80,000 events/s | [V] |
| HTTP body / record | 10 MiB / 5 MB | [V] |
| HTTP rate limit | 400 requests/s per customer per endpoint (429) | [V] |
| XDR Collector upgrade parallelism | max and default 500 | [V] |
| XDR Collector policy name | 30 characters | [V] |
| XDR Collector installer name | 100 characters | [V] |
| Event size limit (XDR Collector) | 5 MB | [V] |
| Pending CSP instance | removed after 30 days | [V] |
| Marketplace refresh | about every 2 hours | [V] |
| Platform upgrade cadence | about every 3 months | [V] |
| Long-running forwarding rate limit | 600 requests/min | [V] |
| Issue Fetch Interval default | 1 minute | [V] |
| Playbook loop max default | 100 | [V] |
| Large playbook guideline | over 30 tasks -> split | [V] |
| AI prompt task timeout | 10 s default | [V] |
| Debugger existing-issue list | last 50 plus owned/joined | [V] |
| List max size | 209,715 characters | [V] |
| Syslog external app custom CEF limit (firewall) | 2048 characters | [V] |

## 6. Contrasts that exam questions rely on

| A | B | Distinction |
|---|---|---|
| Connector | Standalone integration | Connector-first for tenants onboarded after 2026-07-26; partner/community stay standalone |
| Syslog applet | HTTP collector | Broker VM + network protocols vs HTTPS + token |
| XDR Collector | Broker VM Syslog | Machine-installed shipper vs central listener |
| Detach | Duplicate | Same object loses updates vs new custom copy |
| Revert | Delete | Revert rolls back the pack version; delete removes everything including customised content |
| Push tenant | Pull tenant | Dev with Marketplace vs production receiving content |
| Time-triggered job | Feed-delta job | Schedule vs change in indicators (not on first fetch) |
| `duration` | `net_duration` | Includes manual waits vs excludes waits |
| Health issue | Case/issue | Health issues are not dispatched into cases, so cannot trigger playbooks |
| Quick Action | Playbook | Single preset command vs multi-step workflow |
| Quiet Mode | Normal | No stored inputs/outputs or extraction vs full recording |
| Automation rule | Job | Issue-created, first match, initial ingestion only vs scheduled or feed-delta |

Related: [Study-Guide](Study-Guide.md) | [Flashcards](Flashcards.md) | [Final_Review_Sheet](Final_Review_Sheet.md)
