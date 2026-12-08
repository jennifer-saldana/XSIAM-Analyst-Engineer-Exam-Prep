[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Architecture and Deployment

Docs snapshot: fetched 2026-12-08. Tags: [V] verified, [K] unverified. Diagrams are my own summaries of the documented behaviour.

## Where each update and troubleshooting control lives

```mermaid
flowchart TB
    T[XSIAM tenant]
    T -->|content notify, 6h random window| A[XDR agents]
    T -->|upgrade packages at heartbeat| A
    T -->|content notify, 6h window, scheduler| C[XDR Collectors]
    T -->|Upgrade Broker version, Auto Upgrade| B[Broker VM]
    B -->|applet update independent| AP[Applets: Syslog, NetFlow, WEC, Local Agent Settings]
    E[Engine] -->|outbound d1ws| T
    E --> I[Integrations in Docker]
    FW[Firewalls and syslog senders] --> AP --> T
    A --> T
    C --> T
    T --> H[Health issues, metrics_view, collection_auditing, parsing_rules_errors]
```

## Sequence: staged content and rollout with exceptions

```mermaid
sequenceDiagram
    participant PAN as Palo Alto Networks
    participant T as Tenant
    participant L as Lab group (immediate, staging)
    participant P as Production (delay 2 days)
    PAN->>T: New content release
    T->>L: Notify, random time in 6h window
    L-->>T: Validate, no problems
    T->>P: After delay, notify
    P-->>T: Content Status Up to Date
    Note over P: Exception needed? Use narrow Disable Prevention rule
```

## Sequence: HA Broker VM node replacement

```mermaid
sequenceDiagram
    participant Op as Engineer
    participant New as New Debian 13 node
    participant Cl as Cluster
    participant LB as Load balancer
    participant Old as Old node
    Op->>New: Install, SSL certs, trusted CA, NTP
    Op->>Cl: Add new node to cluster
    Op->>LB: Add new node to pool
    Op->>Old: Shut down
    Op->>LB: Remove old node (optional)
```

## Sequence: ingestion troubleshooting

```mermaid
sequenceDiagram
    participant Eng as Engineer
    participant HI as Health Issues
    participant MV as metrics_view
    participant CA as collection_auditing
    participant PE as parsing_rules_errors
    Eng->>HI: Filter type Ingestion or Collection
    Eng->>MV: Silent sources, group by broker
    Eng->>CA: Status history of the applet
    Eng->>PE: If raw has logs but target is low
```

## Sizing and limits tables

| Item | Value | Tag |
|---|---|---|
| Broker VM minimum | 4 cores, 8 GB RAM, 512 GB thin provisioned | [V parent session] |
| Broker VM agent proxy only | 2 cores | [V parent session] |
| Broker VM installer and content caching | 8 cores, 1024 GB | [V parent session] |
| Broker VM bandwidth | above 10 Mbit/s; outbound about 25% of inbound, up to 50% | [V parent session] |
| Broker VM internal docker subnet | default 172.17.0.1/16, /8 to /24 | [V] |
| Broker VM upgrade time | about 5 minutes | [V] |
| Engine production | 16 CPU, 32 GB RAM, 100 GB | [V parent session] |
| Engine dev | 8 CPU, 16 GB | [V parent session] |
| Agent resource minimum | Windows 2 GB RAM, 5 GB disk; macOS 512 MB, 5 GB; Linux 4 GB, 10 GB `/opt/traps` | [V] |
| Agent upgrade manual action | 5,000 endpoints | [V] |
| XDR Collector parallel upgrades | 500 default and max | [V] |
| Content bandwidth control | 20 to 10,000 Mbps | [V] |
| Agent bandwidth planning example | 120 Mbps per 100,000 agents (linear) | [V parent session] |
| Metrics aggregation | 5 minutes | [V] |

## Deployment notes

- **HA Broker VM:** active/active applets (Syslog, NetFlow, WEC, Local Agent Settings) need a load balancer; active/passive applets (Kafka, Network Mapper, CSV, FTP, Files and Folders, DB, Registry Scanner) run only on the Primary [V].
- **Migration:** images before Feb 22, 2026 need reinstall on Debian 13; clone before first boot only [V].
- **Engines:** Linux x86_64, outbound connection to the tenant, Docker or Podman required for Python integrations; load-balancing groups [V parent session].
- **Wording:** newer docs call the tenant side of the engine link "AgentiX server"; older text says XSIAM server [V].
