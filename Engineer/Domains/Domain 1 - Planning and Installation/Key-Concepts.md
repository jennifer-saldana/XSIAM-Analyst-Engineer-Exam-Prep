[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Key Concepts: Domain 1, Planning and Installation

Glossary, relationships and confused pairs. Tags: **[V]** verified (snapshot 2026-12-08), **[K]** product knowledge.

## 1. Glossary

| Term | Meaning | Objective | Tag |
|---|---|---|---|
| Tenant | Your SaaS XSIAM instance; no tenant hardware to size | 1.1 | [V] |
| Cortex Extended Data Lake | Common data store behind SIEM, EDR/XDR, CDR, NDR, SOAR | 1.1 | [V] |
| Cortex Gateway | Portal for activating and managing tenants and gateway-level groups | 1.5 | [V] |
| Strata Logging Service | Log store for firewall/network data; must be in the tenant's region | 1.1 | [V] |
| Cloud Identity Engine (CIE) | Directory sync for groups; not user lifecycle | 1.5 | [V] |
| Data source / connector | Defined way to ingest data; "Connectors" UI for tenants onboarded after 2026-07-26 | 1.2.3 | [V] |
| XDR agent | Endpoint sensor; Standard or Cloud Optimized | 1.4.1 | [V] |
| Installation package | Generated installer; agent type fixed at creation | 1.4.1 | [V] |
| Endpoint group | Static (max 250) or dynamic set of endpoints | 1.4.1 | [V] |
| Agent profile | Settings applied to endpoints | 1.4.1 | [V] |
| Global agent settings | Tenant-wide agent limits (bandwidth, upgrades, retention of records) | 1.4.1 | [V] |
| Broker VM | On-prem virtual appliance for collection, proxy and caching | 1.4.2 | [V] |
| Applet | Function activated on a broker (Syslog, WEC, Kafka, Local Agent Settings...) | 1.4.2 | [V] |
| Local Agent Settings | Applet giving agent proxy and content caching | 1.4.2 | [V] |
| Download Source | Agent profile setting pointing agents at a caching broker | 1.4.2 | [V] |
| HA cluster | Group of brokers; active/active or active/passive per applet | 1.4.2 | [V] |
| TUI | Text user interface on the broker console | 1.4.2 | [V] |
| Engine | Linux service running integrations and scripts in your network | 1.4.3 | [V] |
| Load-balancing group | Several engines used as one target | 1.4.3 | [V] |
| Run on | Integration instance setting choosing tenant, engine or group | 1.2.4 | [V] |
| `d1.conf` | Engine configuration file in `/usr/local/demisto` | 1.4.3 | [V] |
| RBAC | Role-based access control: what you can do | 1.5 | [V] |
| SBAC | Scope-based access control: what you can see | 1.5 | [V] |
| Scope | Restriction on Assets, Cases and Issues, Endpoints, Dataset Rows | 1.5 | [V] |
| JIT provisioning | User created at first SSO login with a Default Role | 1.5 | [V] |
| Access Context Switching | Let a multi-group user act under one group's access; enabled via support | 1.5 | [V] |
| Approved IP Ranges | Restrict where users (and engines) can connect from | 1.3, 1.5 | [V] |

## 2. Relationship summary

* Plan (1.1, 1.2) decides which of the three installable components (1.4) you need.
* Network (1.3) must be open for every component; all are **outbound** initiated [V].
* Access (1.5) is independent of installation but governs who can do 1.4 tasks.

## 3. Confused pairs

| Pair | Difference |
|---|---|
| RBAC vs SBAC | Actions vs visibility |
| Gateway group vs tenant group | Gateway: no SAML mapping or scoping; tenant: supports both [V] |
| Broker VM vs Engine | Collector/proxy/cache appliance vs integration and script runner |
| Local Agent Settings proxy vs caching | Proxy relays agent traffic (28,000/50,000); caching stores content (10,000) and needs signed cert, FQDN, Download Source [V] |
| Active/active vs active/passive | Needs load balancer vs failover only [V] |
| Standard vs Cloud Optimized agent | Fixed at creation [V] |
| Shell vs DEB/RPM/ZIP engine installer | Shell supports UI upgrade and config edit [V] |
| CSP login vs SSO | CSP needs Cortex User role; SSO needs SAML config (one per tenant) [V] |
| CIE vs SSO | CIE syncs groups; SSO authenticates users [V] |
| Standard vs Advanced API key | Different security model; both accept expiry [V] |
| Incident/alert vs case/issue | Datasheet vs current docs naming [V] |
| Token validity vs disconnect window | Token 24 h; re-register after 30 days disconnect [V] |
| License revocation vs agent deletion | Defaults 30 days vs 180 days [V] |
| Data retention vs audit retention | 31 days ingested, 186 cases/issues, 365 audit [V] |

## 4. One-line mnemonics

* **Outbound only**: tenant never dials in.
* **Role = do, Scope = see.**
* **Shell wins** for manageability.
* **Remove Download Source before cluster.**
* **Scopes before SBAC.**
