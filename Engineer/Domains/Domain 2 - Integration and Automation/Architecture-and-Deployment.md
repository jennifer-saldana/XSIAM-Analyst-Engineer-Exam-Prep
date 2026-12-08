[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Architecture and Deployment - Domain 2

**Docs snapshot: fetched 2026-12-08.** Tags: [V] verified, [K] confirm in tenant or docs. Diagram labels are simplified; the behaviour behind each arrow is described in the prose.

## 1. Ingestion architecture overview

```mermaid
flowchart TB
  subgraph Sources["Sources"]
    A1["Endpoints with agent"]
    A2["Servers with log files"]
    A3["Windows servers (WEF)"]
    A4["Network devices (syslog, NetFlow)"]
    A5["Palo Alto firewalls"]
    A6["Cloud accounts"]
    A7["Okta, Entra ID, AD"]
    A8["Apps posting JSON"]
  end
  subgraph Edge["Edge collection"]
    B1["XDR Collector (Filebeat, Winlogbeat)"]
    B2["Broker VM applets: Syslog, WEC, NetFlow"]
    B3["Broker VM Local Agent Settings (proxy)"]
  end
  subgraph Cloud["Tenant"]
    C1["Connectors and standard collectors"]
    C2["HTTP collector endpoint"]
    C3["Datasets and XDM"]
    C4["metrics_view and collection_auditing"]
  end
  A1 --> B3 --> C3
  A1 --> C3
  A2 --> B1 --> C3
  A3 --> B2
  A3 --> B1
  A4 --> B2 --> C3
  A5 --> C1
  A5 --> B2
  A6 --> C1
  A7 --> C1
  A8 --> C2 --> C3
  C1 --> C3
  C3 --> C4
```

Explanation:
- Agents can reach the tenant directly or via a Broker VM running Local Agent Settings (transparent proxy, no TLS decryption, hides the agent IP, content cache) [V].
- Firewalls use the direct NGFW integration when allowed; syslog CEF to a Broker VM is the documented fallback for cross-region or bandwidth limits [V].
- Windows events can use WEC on a Broker VM (WEF) or Winlogbeat through an XDR Collector [V].

## 2. Choosing a collection architecture

```mermaid
flowchart TD
  S["New log source"] --> Q1{"Can an XDR agent be installed?"}
  Q1 -->|"Yes, endpoint telemetry"| AG["Agent"]
  Q1 -->|"No"| Q2{"Cloud or SaaS with API?"}
  Q2 -->|"Yes"| CN["Connector or CSP onboarding"]
  Q2 -->|"No"| Q3{"Protocol"}
  Q3 -->|"Syslog"| SY["Broker VM Syslog Collector"]
  Q3 -->|"Flow data"| NF["Broker VM NetFlow Collector"]
  Q3 -->|"Windows event forwarding"| WE["Broker VM Windows Event Collector"]
  Q3 -->|"Files on host"| XC["XDR Collector with Filebeat"]
  Q3 -->|"HTTPS push"| HT["HTTP collector"]
```

## 3. Broker VM topology

| Option | Description | Tag |
|---|---|---|
| Single Broker VM | Simple; single point of failure for syslog listeners | [V: sizing]; [K: risk statement] |
| Broker VM HA cluster | Cluster with shared applets; WEC FQDN points to a load balancer | [V: WEC statement, HA pages exist] |
| Dedicated proxy Broker VM | Local Agent Settings only: 2 cores | [V] |
| Dedicated content-cache Broker VM | 8 cores, 1024 GB | [V] |

Sizing [V]: 4 cores / 8 GB RAM / 512 GB thin-provisioned for general use; bandwidth above 10 Mbit/s; outbound about 25% of inbound (up to 50% in bad cases).

Image formats [V]: QCOW2 (Alibaba, KVM, Nutanix AHV 10.3+), VMDK (AWS, GCP), VHD (Azure, Hyper-V 2012+), OVA (ESXi 6.5+).

Migration [V]: images downloaded before **2026-02-22** (Ubuntu 20.04 or earlier) must be reinstalled with the Debian 13+ image before upgrade.

## 4. Applet capacity table [V]

| Applet | Capacity / default | Notes |
|---|---|---|
| Syslog | 90,000 lps recommended; up to 100 ports per configuration; default 514/UDP | Port/protocol immutable once set; UDP 4 KB; newline TCP 64 KB |
| NetFlow | 4 CPUs -> 50K FPS; 8 CPUs -> 100K FPS; default UDP 2055 | First matching rule wins; add an "Any" rule or lose unmatched exporters; max 50 collectors per applet |
| WEC | Broker VM 8.0+, Server 2012 R2+ | Mutual TLS, PFX download, cert expiry alert 30 days before |
| Others | Kafka, CSV, Database, Files and Folders, FTP, etc. | Details [K]; some need Data Collection add-on [V] |

## 5. XDR Collector architecture [V]

```mermaid
flowchart LR
  INS["Installer package"] --> M1["Collector machine"]
  M1 -->|"TCP 443 heartbeat"| T["Tenant"]
  G["Group (dynamic or static)"] --> POL["Policy (top-down, first match)"]
  POL --> PRO["Profile: Filebeat, Winlogbeat, Settings"]
  PRO --> M1
  M1 -->|"events"| DS["Dataset <vendor>_<product>_raw or microsoft_windows_raw"]
```

Key behaviours: policy name up to 30 characters; no profile means Default profile; upgrades are delivered at next heartbeat for up to 500 machines; scheduler controls parallelism and time windows.

## 6. Cloud onboarding architecture [V]

```mermaid
flowchart LR
  W["Connector wizard"] --> T["Generated template (Terraform, CloudFormation, ARM, etc. [K])"]
  T --> CSP["Deploy in CSP: roles, audit log setup"]
  CSP --> TEN["Tenant instance: Pending then Connected"]
  TEN --> DISC["Asset discovery and CSPM scans"]
  CSP -->|"Audit logs (Custom or Automated)"| LOGS["Log datasets"]
```

Scope and scan mode are chosen up front; scope cannot be expanded later. Outpost scan runs in the customer account (one per account). Pending instances expire after 30 days [V].

## 7. Integrations and engines

```mermaid
flowchart LR
  subgraph Tenant["Tenant"]
    PB["Playbooks and Quick Actions"]
    IN["Integration instance"]
  end
  subgraph Net["Customer network"]
    E1["Engine 1"]
    E2["Engine 2"]
    LB["Load-balancing group"]
  end
  EXT["Third-party API"]
  PB --> IN
  IN -->|"Run on: engine or group"| LB
  LB --> E1
  LB --> E2
  E1 -->|"outbound TCP 443 initiated by engine"| Tenant
  E1 --> EXT
  IN -->|"no engine"| EXT
```

- Engines always initiate the connection to the tenant (TCP 443) [V].
- A load-balancing group cannot be used by its members separately; long-running integrations should not run on LB groups [V].
- Docker or Podman is used to run Python and PowerShell integrations; DEB/RPM installs need manual Docker or Podman, IPv4 forwarding and Python [V].
- Run rate-limited feeds (Whois, MITRE ATT&CK) on an engine to change the egress source [V].

## 8. Outbound forwarding

```mermaid
flowchart LR
  XS["Tenant"] -->|"Slack external app"| SL["Slack"]
  XS -->|"Syslog external app: TCP, UDP, TCP+SSL"| SR["Syslog receiver"]
  XS -->|"Splunk external app via HEC (HTTPS) after Gateway egress"| SP["Splunk HEC"]
```

- Slack must be installed through the Cortex link, not the Slack Marketplace [V].
- Syslog receiver needs destination, port, facility, protocol and certificate for TCP+SSL; allow-list the per-region log forwarding IPs [V].
- Splunk egress is configured in Cortex Gateway first (FQDN only; Account Admin or Instance Admin) [V].

## 9. Marketplace and promotion architecture

```mermaid
flowchart LR
  MP["Cortex Marketplace"] --> DEV["Dev tenant (push)"]
  DEV -->|"push custom content"| REPO["Remote repository (built-in or private Git)"]
  REPO -->|"pull"| PROD["Production tenant (pull)"]
  REPO -->|"pull"| DEV2["Other dev tenants (pull)"]
  DEV -.->|"export separately"| X["Dashboards, lists, parsing rules, data model rules, correlation rules"]
  X -.-> PROD
```

Only one push tenant per cluster; only the push tenant uses Marketplace and manages system content; do not export manually from dev to production; avoid pushing between different versions [V].

## 10. Automation runtime architecture

```mermaid
flowchart TD
  DET["Correlation rule or integration fetch"] --> ISS["Issue created"]
  ISS --> AR{"Automation rule (first match)"}
  AR -->|"playbook"| PBK["Playbook run"]
  AR -->|"Quick Action"| QA["Single command"]
  JOB["Job (time or feed delta)"] --> PBK
  MAN["Manual run"] --> PBK
  PBK --> TSK["Tasks: commands, scripts, sub-playbooks, manual, AI"]
  TSK --> EXC{"Exclusion Center policy"}
  EXC -->|"allowed"| INT["Integration command"]
  EXC -->|"blocked"| BLK["Blocked, audit"]
  PBK --> DSR["playbook_runs, playbook_tasks, scripts_and_commands_metrics"]
```

- Rules fire only on initial ingestion; execution priority Critical, High, Medium (default), Low; manual runs and jobs bypass the priority queue [V].
- Jobs end with `closeInvestigation` [V].
- Datasets exclude Playground and debug-mode runs [V].

## 11. Sizing and limits quick table

| Item | Limit | Tag |
|---|---|---|
| HTTP collector | 80,000 events/s; 10 MiB body (1 MiB recommended); 5 MB record; 400 req/s (429) | [V] |
| XDR Collector Linux | 2.3 GHz dual-core, 4 GB (8 recommended), 10 GB disk | [V] |
| XDR Collector Windows | 2 GB RAM, 200 MB disk (20 GB recommended) | [V] |
| Engine | TCP 443 outbound; Docker or Podman | [V] |
| Long-running forwarding | 600 requests/min | [V] |
| Lists | 209,715 characters | [V] |
| Remote repository | One push tenant per cluster | [V] |

## 12. Design decisions and trade-offs

| Decision | Option A | Option B | Rule of thumb |
|---|---|---|---|
| Firewall logs | Direct NGFW cloud logging | Syslog CEF to Broker VM | A unless region or bandwidth prevents it [V] |
| Syslog transport | UDP | TCP / Secure TCP | TCP with octet framing for large messages; Secure TCP for sensitive logs [V] |
| Windows events | WEC applet | Winlogbeat via XDR Collector | WEC when WEF is already used; XDR Collector for per-host shipping [K] |
| Identity | Connector | Legacy standard collector | Connector; standard Okta collector is deprecated [V] |
| Rate-limited feed | Run on tenant | Run on engine | Engine [V] |
| Content promotion | Manual export | Remote repository push/pull | Push/pull; manual only for unsupported types [V] |

Related: [Configuration-Tasks](Configuration-Tasks.md) | [Troubleshooting](Troubleshooting.md) | [Domain 1](../Domain%201%20-%20Planning%20and%20Installation/Domain-Overview.md)
