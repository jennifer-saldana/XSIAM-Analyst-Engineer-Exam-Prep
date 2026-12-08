[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Cheat Sheet: Domain 1, Planning and Installation

Tags: **[V]** verified on a fetched page (docs snapshot 2026-12-08); **[K]** product knowledge, confirm in tenant or docs. One table per objective. Deep explanation: [Study-Guide](Study-Guide.md) and [Study-Guide-Part-2](Study-Guide-Part-2.md).

---

## 1.1 Infrastructure and posture

| Item | Fact | Tag |
|---|---|---|
| Architecture | SIEM + EDR/XDR + CDR + NDR + SOAR on the Cortex Extended Data Lake | [V] |
| Region rule | Strata Logging Service and Cloud Identity Engine must be in the **same region** as the tenant | [V] |
| Plan-and-prepare rows | Storage, region, license/add-ons, agents, data sources, roles | [V] |
| Default retention | 31 days ingested data, 186 days cases and issues, 365 days audit logs | [V] |
| Region choice | Fixed at activation; plan data residency first | [K] |
| Posture inputs | Endpoint inventory, log sources, network egress/proxy/TLS inspection, identity provider, existing SIEM/EDR, staff roles | [K] |
| Onboarding checklist | 1 Activation, 2 Content, 3 Agents, 4 Analytics | [V] |
| Analytics prerequisite | EDR or network logs from >= 30 endpoints for >= 2 weeks, or cloud audit logs for 2 weeks | [V] |
| Naming | Datasheet "incident/alert" = docs "case/issue" | [V] |

---

## 1.2 Requirements overview

| Question | Where answered |
|---|---|
| How much data per day, how long kept? | License, storage, retention rows in Plan and prepare |
| How many agents, which OS, what bandwidth? | [1.4.1](#141-agents), [1.2.2](#122-software) |
| Which logs need a collector? | [1.2.3](#123-data-sources) |
| What needs on-prem execution? | Engine ([1.4.3](#143-engine)) |
| Who needs which access? | [1.5](#15-roles-permissions-and-access-control) |
| Agent bandwidth planning | 120 Mbps per 100,000 agents, linear [V] |
| Agent rollout phases | Access services (1 wk), pilot 3-10 endpoints (1 wk), expansion up to 100 (2 wk), full rollout (2+ wk), refine policy [V] |

---

## 1.2.1 Hardware

| Component | Sizing | Tag |
|---|---|---|
| Broker VM standard | 4 cores, 8 GB RAM, 512 GB thin-provisioned disk | [V] |
| Broker VM proxy-only | 2 cores | [V] |
| Broker VM caching | 8 cores, 1024 GB | [V] |
| Broker bandwidth | > 10 Mbit/s; outbound ~25% of inbound, up to 50% | [V] |
| Local Agent Settings reference | 2 vCPU / 8 GB: 28,000 agents proxy (broker deployed before 2026-02-22), 50,000 (after), 10,000 caching | [V] |
| Engine production | 16 CPU, 32 GB RAM, 100 GB disk | [V] |
| Engine development | 8 CPU, 16 GB RAM, 100 GB disk | [V] |
| Engine architecture | x86_64 only | [V] |
| Tenant hardware | None, SaaS | [V] |

---

## 1.2.2 Software

| Item | Fact | Tag |
|---|---|---|
| Broker VM images | QCOW2: Alibaba, KVM, Nutanix AHV 10.3+. VMDK: AWS, GCP. VHD: Azure, Hyper-V 2012+. OVA: ESXi 6.5+ | [V] |
| Broker image age | Downloaded before 2026-02-22 (Ubuntu 20.04 or earlier) must be replaced with the Debian 13 image | [V] |
| Engine OS | Ubuntu 18.04 to 26.x, RHEL 8.2+/9/10, Oracle Linux, Amazon Linux 2 and 2023, Rocky 9.5/9.6; CentOS unsupported | [V] |
| Engine extras | cron package required; Docker or Podman for Python/PowerShell integrations | [V] |
| Agent types | Standard, Cloud Optimized (Linux, 9.4+); cannot change after creation | [V] |
| Agent package types | Standalone, Kubernetes, Helm, CaaS, Tanzu, Amazon ECS EC2, Serverless | [V] |
| Agent OS version lists | Read "Where can I install the Cortex XDR agent" before deploying | [K] |

---

## 1.2.3 Data sources

| Source type | Collection path | Tag |
|---|---|---|
| Endpoints | Cortex XDR agent (EDR data) | [V] |
| Syslog, NetFlow, WEC, Kafka, CSV, FTP, Files and Folders, DB, Network Mapper | Broker VM applets | [V] |
| Cloud logs | Cloud connectors / API ingestion from the tenant | [K] |
| Identity | Cloud Identity Engine (group sync, not user lifecycle) | [V] |
| UI naming | **Connectors** experience for tenants onboarded after 2026-07-26; older tenants see both | [V] |
| Analytics gate | >= 30 endpoints for 2 weeks or cloud audit logs 2 weeks | [V] |
| Applet HA mode | See [1.4.2](#142-broker-vm) | [V] |

---

## 1.2.4 Integrations

| Item | Fact | Tag |
|---|---|---|
| Where integration runs | On the tenant (cloud) by default; on an **engine** when "Run on" is set | [V] |
| Why an engine | Reach on-prem or restricted systems without inbound firewall rules | [V] |
| Engine connection | Outbound `wss://api-<tenant>.xdr.<region>.paloaltonetworks.com/xsoar/d1ws`, port 443 default | [V] |
| Load-balancing group | Multiple engines as one target; no long-running integrations on groups | [V] |
| Python/PowerShell integrations | Need Docker or Podman on the engine host | [V] |
| Integration credentials | Store in credential objects or parameters; never in code | [K] |
| Detail | Domain 2 covers building and running integrations: [Domain 2](../Domain%202%20-%20Integration%20and%20Automation/Domain-Overview.md) | [K] |

---

## 1.3 Communication requirements

| Prefix / item | Purpose | Tag |
|---|---|---|
| `dc-` | EDR data | [V] |
| `ch-` | Heartbeat | [V] |
| `cc-` | Verdict lookup, latency-based routing | [V] |
| `lrc-` | Live Terminal | [V] |
| `api-` | API and engine connection | [V] |
| `br-` | Broker VM | [V] |
| `distributions` | Agent registration/installer distribution | [V] |
| App-IDs | `cortex-xdr`, `traps-management-service` | [V] |
| NTP | UDP 123 | [V] |
| SSO FQDNs | `identity.paloaltonetworks.com`, `login.paloaltonetworks.com` | [V] |
| Direction | Agent, broker and engine traffic is **outbound** | [V] |
| SSL decryption | Add Cortex FQDNs to the exclusion list (Device > Certificate Management) | [V] |
| IP lists | Regional egress, engine outbound, inbound source pages exist per region | [V] |
| Broker web console | `https://<broker>:4443` (v19+) | [V] |
| HA health check | `/health/` on port 8088, HTTP, returns 200 OK | [V] |
| Proxy applet default port | 8888 (reserved ports list applies) | [V] |
| Approved IP Ranges | Limit user access; apply to engines too | [V] |

---

## 1.4 Components at a glance

| Component | Role | Install effort | Key limit |
|---|---|---|---|
| XDR agent | Endpoint sensor and prevention | Installer package, phased rollout | Agent type fixed at creation |
| Broker VM | On-prem collection, proxy, cache | Image import + token | Token valid 24 h |
| Engine | Run integrations/scripts on-prem | Shell, DEB, RPM, ZIP | One engine host per install |
| Broker HA cluster | Resilience for applets | Convert from existing broker (v19+, Connected) | Some applets unsupported |
| Local Agent Settings | Agent proxy/cache via broker | Applet + profile Download Source | Capacity numbers above |

---

## 1.4.1 Agents

| Setting | Value | Tag |
|---|---|---|
| Package name max | 100 characters | [V] |
| Uninstall password | Default `Password1`: change it; 15 to 64 characters | [V] |
| Content bandwidth | 20 to 10,000 Mbps | [V] |
| Parallel upgrades max | 2,000 | [V] |
| License revocation | Default 30 days (range 2 to 60) | [V] |
| Agent deletion | Default 180 days (range 3 to 360) | [V] |
| Static endpoint group | Max 250 endpoints | [V] |
| Auto-upgrade | Disabled by default | [V] |
| Content delay | Up to 30 days | [V] |
| Pilot size | 3 to 10 endpoints | [V] |
| Bandwidth | 120 Mbps per 100,000 agents | [V] |

Path: **Endpoints > Agent Installations** for packages [K]; global settings under **Settings > Configurations > Agent Configurations** [K].

---

## 1.4.2 Broker VM

| Item | Fact | Tag |
|---|---|---|
| Registration token | Valid 24 h | [V] |
| Re-registration | Required after 30 days disconnected | [V] |
| Password policy | Min 12 characters, capital letter, special character | [V] |
| Internal subnet | Default `172.17.0.1/16`, range /8 to /24, needs v14.0.42+ | [V] |
| SSH access | Instance Administrator role, admin user, public key | [V] |
| Certificates | SHA256 only; MD5 and SHA1 not supported | [V] |
| TUI | Denied URLs check, pcap, log bundle; persistence hard reset only on Support's instruction | [V] |
| Notifications | Disk > 90%, connectivity, failover | [V] |
| Upgrade | Right-click > Upgrade Broker version, about 5 min | [V] |
| Caching | Refresh every 15 min, content kept 7 days, installers up to 30 days; signed cert + key, FQDN, Download Source in profile | [V] |
| HA active/active | Syslog, NetFlow, WEC, Local Agent Settings (need load balancer) | [V] |
| HA active/passive | Kafka, Network Mapper, CSV, FTP, Files and Folders, DB, Registry Scanner | [V] |
| HA unsupported | Network Scanner, DSPM Fileshare, Transporter (Registry Scanner listed on both: confirm in tenant) | [V] |
| Failover triggers | CPU > 95% 10 min, memory > 95% 10 min, disk full, tenant connectivity lost | [V] |
| Upgrade mode | Rolling upgrade is default | [V] |
| Monitoring query | `dataset = collection_auditing \| filter collector_type = "Local Agent Settings" and _broker_device_id = "<id>"` | [V] |

---

## 1.4.3 Engine

| Item | Fact | Tag |
|---|---|---|
| Create | Settings > Configurations > Data Broker > Engines > Create New Engine | [V] |
| Installers | Shell (all Linux, remote upgrade, multi-engine), DEB (Ubuntu), RPM (RHEL), ZIP (Amazon Linux 2) | [V] |
| Config file | `d1.conf` in `/usr/local/demisto` | [V] |
| Logs | `/var/log/demisto` | [V] |
| Proxy | Keys in `d1.conf`; `https_proxy` also in `upgrade.conf` (case-sensitive) | [V] |
| UI upgrade/config edit | Shell installer only | [V] |
| Service check | `systemctl status d1`; `tail /var/log/demisto/d1.log` | [V] |
| Install log | `/tmp/demisto_install.log` | [V] |
| Ignorable error | Messages mentioning `d2ws` | [V] |
| LB group rules | Engine in group not usable individually; group deleted with last engine; reassign "Run on" first; no long-running integrations | [V] |

---

## 1.5 Roles, permissions and access control

| Item | Fact | Tag |
|---|---|---|
| RBAC vs SBAC | RBAC = what you can do; SBAC = what you can see | [V] |
| Scopes | Assets, Cases and Issues, Endpoints, Dataset Rows | [V] |
| SBAC enable | Settings > Configurations > General > Server Settings; off by default | [V] |
| Role combination | Highest access wins | [V] |
| Group limits | One role per group; groups can nest | [V] |
| Gateway vs tenant groups | Gateway groups: no SAML mapping, no scoping; manage at tenant level | [V] |
| Access Management permission | Account Admin and Instance Administrator only | [V] |
| CSP login | Needs "Cortex User" role in CSP; first Super User becomes Account Admin | [V] |
| SSO | One config per tenant; needs Instance Administrator or Account Admin; SAML group names case-sensitive; JIT with least-privilege Default Role | [V] |
| CIE | Group sync only; use Import AD Group | [V] |
| User provisioning API | None public | [V] |
| API keys | Standard vs Advanced; optional expiry with notices 1 week and 1 day before; role with Credentials = None gives 403 | [V] |
| Access Context Switching | Request from support, then enable in Server Settings | [V] |
| Security Settings | Session 1 to 24 h, Approved IP Ranges, inactive user deactivation default 30 days, SSO removal 30 to 180 days (default 180), SameSite Strict recommended | [V] |
| Custom objects | Restricted by default | [V] |
