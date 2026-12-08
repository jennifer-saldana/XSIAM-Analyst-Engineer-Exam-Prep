[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Architecture and Deployment: Domain 1, Planning and Installation

Diagrams, data flows, decisions and sizing tables. Tags: **[V]** verified on a fetched page (snapshot 2026-12-08); **[K]** product knowledge. Objectives covered: 1.1, 1.2, 1.3, 1.4, 1.5.

---

## 1. Platform architecture (1.1)

```mermaid
flowchart LR
    subgraph Sources
      EP[Endpoints with XDR agent]
      NW[Network, firewalls, syslog, NetFlow]
      CL[Cloud logs and audit]
      ID[Identity via Cloud Identity Engine]
    end
    subgraph Tenant
      EDL[Cortex Extended Data Lake]
      SIEM[SIEM and analytics]
      XDR[EDR XDR CDR NDR]
      SOAR[SOAR automation]
    end
    EP --> EDL
    NW --> EDL
    CL --> EDL
    ID --> EDL
    EDL --> SIEM
    EDL --> XDR
    SIEM --> SOAR
    XDR --> SOAR
```

Facts [V]: XSIAM combines SIEM, EDR/XDR, CDR, NDR and SOAR on the Cortex Extended Data Lake. Strata Logging Service and Cloud Identity Engine must be in the **same region** as the tenant. The tenant is SaaS: you do not size tenant hardware.

---

## 2. Component placement (1.2, 1.4)

```mermaid
flowchart TD
    subgraph Cloud
      T[XSIAM tenant]
    end
    subgraph Customer network
      AG[XDR agents]
      BV[Broker VM or HA cluster]
      EN[Engine host]
      SYS[Syslog, NetFlow, WEC senders]
      INT[On-prem systems and APIs]
    end
    AG -->|443 outbound| T
    AG -->|via Local Agent Settings proxy| BV
    SYS --> BV
    BV -->|443 outbound| T
    EN -->|wss 443 outbound to api- FQDN| T
    EN --> INT
```

Key rule [V]: every component initiates **outbound** connections. Nothing in the tenant connects inward to your hosts. This is why engines exist: they run integrations inside your network.

---

## 3. Choosing the right component

| Need | Component | Why | Tag |
|---|---|---|---|
| Endpoint telemetry and prevention | XDR agent | Sensor on host | [V] |
| Receive syslog, NetFlow, WEC, Kafka, files, DB | Broker VM applet | Collector inside network | [V] |
| Proxy agents or cache installers/content | Broker VM Local Agent Settings | Proxy up to 28,000/50,000 agents; cache up to 10,000 | [V] |
| Run integrations or scripts on-prem | Engine | Outbound `wss` connection, Docker/Podman for Python/PowerShell | [V] |
| Scale or resilience for collectors | Broker VM HA cluster | Active/active or active/passive by applet | [V] |
| Identity group sync | Cloud Identity Engine | Group sync only, not user lifecycle | [V] |

---

## 4. Agent communication flow (1.3, 1.4.1)

```mermaid
sequenceDiagram
    participant A as Agent
    participant D as distributions
    participant H as ch- heartbeat
    participant C as cc- verdict
    participant E as dc- data
    A->>D: Register and fetch content
    A->>H: Heartbeat
    A->>C: Verdict lookup
    A->>E: Send EDR data
```

| FQDN prefix | Purpose | Tag |
|---|---|---|
| `distributions` | Registration and distribution | [V] |
| `ch-` | Heartbeat | [V] |
| `cc-` | Verdict, latency-based routing | [V] |
| `dc-` | EDR data | [V] |
| `lrc-` | Live Terminal | [V] |
| `api-` | API and engine | [V] |
| `br-` | Broker VM | [V] |

Pair with firewall App-IDs `cortex-xdr` and `traps-management-service`, NTP UDP 123, and SSL decryption exclusion [V].

---

## 5. Broker VM lifecycle (1.4.2)

```mermaid
flowchart LR
    I[Download image for platform] --> B[Boot and set password and network]
    B --> R[Enter token valid 24 h]
    R --> C[Connected in tenant]
    C --> AP[Activate applets]
    AP --> M[Monitor notifications and collection_auditing]
    M --> U[Upgrade via right-click]
    C --> H[Optional HA cluster]
```

| Platform | Image format | Tag |
|---|---|---|
| ESXi 6.5+ | OVA | [V] |
| Azure, Hyper-V 2012+ | VHD | [V] |
| AWS, GCP | VMDK | [V] |
| Alibaba, KVM, Nutanix AHV 10.3+ | QCOW2 | [V] |

---

## 6. Broker VM HA cluster (1.4.2)

```mermaid
flowchart TD
    LB[Load balancer health check port 8088 path /health/] --> N1[Broker node 1]
    LB --> N2[Broker node 2]
    LB --> N3[Broker node 3]
    N1 --> T[Tenant]
    N2 --> T
    N3 --> T
```

| HA mode | Applets | Tag |
|---|---|---|
| Active/active | Syslog, NetFlow, WEC, Local Agent Settings (need load balancer) | [V] |
| Active/passive | Kafka, Network Mapper, CSV, FTP, Files and Folders, DB, Registry Scanner | [V] |
| Not supported | Network Scanner, DSPM Fileshare, Transporter; Registry Scanner is also listed here in the docs, confirm in tenant | [V] |

Failover triggers: CPU > 95% for 10 min, memory > 95% for 10 min, disk full, lost tenant connectivity [V]. Create cluster from an existing Connected v19+ broker after removing it as a Download Source [V].

---

## 7. Engine deployment (1.4.3)

```mermaid
flowchart TD
    S[Create New Engine in tenant] --> I{Installer}
    I -->|Shell| SH[All Linux, remote upgrade, multi-engine]
    I -->|DEB| DB[Ubuntu]
    I -->|RPM| RP[RHEL]
    I -->|ZIP| ZP[Amazon Linux 2]
    SH --> CN[Connect to tenant wss 443]
    DB --> CN
    RP --> CN
    ZP --> CN
    CN --> LB{More than one engine?}
    LB -->|Yes| G[Load-balancing group]
    LB -->|No| SGL[Single engine Run on]
```

| Item | Value | Tag |
|---|---|---|
| Production size | 16 CPU / 32 GB / 100 GB | [V] |
| Dev size | 8 CPU / 16 GB / 100 GB | [V] |
| Config path | `/usr/local/demisto/d1.conf` | [V] |
| Logs | `/var/log/demisto` | [V] |

---

## 8. Access control model (1.5)

```mermaid
flowchart LR
    U[User] --> G[User group]
    IDP[IdP SAML group] -->|exact name mapping| G
    G --> R[Role: what you can do]
    G --> S[Scope: what you can see]
    R --> A[Effective access]
    S --> A
```

| Layer | Controls | Tag |
|---|---|---|
| RBAC | Actions and menus | [V] |
| SBAC | Visibility: Assets, Cases and Issues, Endpoints, Dataset Rows | [V] |
| Authentication | CSP, or SSO with SAML; one SSO config per tenant | [V] |
| Network | Approved IP Ranges | [V] |
| Programmatic | API keys, Standard or Advanced | [V] |

Roles combine to highest access, which is why multi-group users accumulate rights [V].

---

## 9. Sizing and planning quick table

| Question | Number | Tag |
|---|---|---|
| Agent bandwidth | 120 Mbps per 100,000 agents | [V] |
| Pilot | 3 to 10 endpoints | [V] |
| Expansion step | Up to 100 endpoints | [V] |
| Broker standard | 4 cores / 8 GB / 512 GB | [V] |
| Broker caching | 8 cores / 1024 GB | [V] |
| Retention defaults | 31 days data, 186 days cases and issues, 365 days audit | [V] |

---

## 10. Deployment sequence (end to end)

1. Plan and prepare (region, license, storage, roles) [V].
2. Activate the tenant and open the network [V].
3. Set up users and roles with a small initial user set [V].
4. Install a pilot of agents, then expand [V].
5. Deploy Broker VM(s) for network and on-prem sources [V].
6. Deploy engines for on-prem integrations [V].
7. Wait for analytics prerequisites, then validate detection [V].
