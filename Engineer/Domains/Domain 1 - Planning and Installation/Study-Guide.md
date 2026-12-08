[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 1 Study Guide (Hub and Part 1): Planning and Installation

Tags: **[V]** verified on a page fetched for this build (docs snapshot 2026-12-08); **[K]** product knowledge, confirm in a tenant or the docs. Naming: the datasheet says incident/alert, current docs say case/issue. See [Domain-Overview](Domain-Overview.md#3-terminology-and-version-notes).

## Reading order and split

| Order | File | Objectives |
|---|---|---|
| 1 | This file | 1.1, 1.2 (1.2.1 to 1.2.4), 1.3 |
| 2 | [Study-Guide-Part-2](Study-Guide-Part-2.md) | 1.4 (1.4.1 Agents, 1.4.2 Broker VM, 1.4.3 Engine), 1.5 |
| 3 | [Architecture-and-Deployment](Architecture-and-Deployment.md) | Diagrams for everything above |
| 4 | [Cheat-Sheet](Cheat-Sheet.md), then the question banks | Recall and practice |

Quick jump: [1.1](#s11) | [1.2](#s12) | [1.2.1](#s121) | [1.2.2](#s122) | [1.2.3](#s123) | [1.2.4](#s124) | [1.3](#s13) | [1.4 and 1.4.1 to 1.4.3](Study-Guide-Part-2.md#s14) | [1.5](Study-Guide-Part-2.md#s15)

---

<a id="s11"></a>
## 1.1 Evaluate the existing IT infrastructure and security posture to align with XSIAM architecture

**What it is**
* A pre-deployment assessment: inventory what you have (endpoints, servers, network devices, cloud accounts, identity sources, SIEM/EDR already in place) and map each item to an XSIAM capability and ingestion path.
* XSIAM architecture [V]: SIEM, EDR/XDR, CDR (cloud detection and response, including Cloud Posture and Cloud Runtime Security), NDR and SOAR, all on the **Cortex Extended Data Lake (XDL)**, which normalizes data and feeds AI, analytics and automation.

**Why it matters**
* Every later decision (licence, region, agent plan, Broker VM count, engine placement, roles) comes from this gap analysis.
* Wrong assumptions here cost the most to fix: the **region** is chosen at activation, and Strata Logging Service and Cloud Identity Engine must be in the same region as the tenant [V].

**When it is used**
* Before activation; again before each phase (agents, data sources); and when adding add-ons (Advanced Email Security, Exposure Management, ITDR) [V].

**Where it is configured (UI path)**
* It is a planning activity, not a screen. Inputs come from: Cortex Gateway (tenant list, licence, region) [V], **Settings > Cortex XSIAM License** (licence and retention add-ons) [V: Data retention page], and the data-source catalog / Data Sources Onboarding wizard [V].

**How it interacts with other components**

| XDL input family [V] | Source in your estate | Ingestion path |
|---|---|---|
| Endpoint | Workstations, servers | Cortex XDR agent forwards directly to XDL |
| Network and SASE | NGFW, Prisma Access | Strata Logging Service (**same region as tenant**) |
| Cloud, apps, CI/CD | CSPs, VCS, pipelines | Cloud onboarding / connectors |
| Identity | AD, Entra ID, Okta, Google Cloud Identity | Cloud Identity Engine (**same region as tenant**) |
| Vulnerabilities and exposures | Internet-facing assets | ASM |
| Open ecosystem | Third-party, custom logs | HTTP Log Collector or Broker VM applets (Syslog, Database, CSV, Kafka, FTP) |

**Procedure (key assessment checklist)**
1. List endpoint OS mix, counts, VDI/temporary sessions and third-party security products (compatibility check) [V: Plan and prepare].
2. List log sources: start with Palo Alto Networks firewalls and cloud logs for fastest context [V].
3. Identify network zones with no direct internet (agent proxy / Broker VM candidates) [V: Broker VM is a secure proxy for restricted or air-gapped networks].
4. Identify identity sources (for CIE and identity analytics) [V].
5. Estimate **log storage** and retention; confirm licence tier and add-ons [V].
6. Choose the **deployment region** (data residency) [V].
7. Draft roles and user groups for the SOC and the platform team [V: start with default roles].
8. Confirm onboarding order: activation, content, agents, analytics (the four-step checklist) [V].

**Onboarding checklist (the official sequence) [V]**

| Step | Content |
|---|---|
| 1. Activation and initial setup | Activate in Cortex Gateway, confirm licence, enable access to required PANW resources, BYOK if required, initial admin and analyst roles to a limited number of users, CSP or SAML SSO |
| 2. Configure content | Data Sources Onboarding wizard: network security data first, identity/CIE, then cloud audit logs and a threat intelligence feed (for example Unit 42) |
| 3. Deploy the XDR agent | Installation packages, pilot group, phased rollout, default profiles, verify data collection |
| 4. Enable Analytics and Identity Analytics | Needs EDR or network logs from **at least 30 endpoints over a minimum of 2 weeks**, or cloud audit logs over a minimum of 2 weeks; CIE must be set up for Identity Analytics; ITDR optional |

**Best practices**
* Run a proof of concept that simulates production before broad rollout [V].
* Prioritize data that gives immediate security context (firewall, identity) [V].
* Document who owns each component (network, endpoint, platform) before day one [K].

**Common mistakes**
* Choosing a Strata Logging Service or CIE in a different region from the tenant [V says they must match].
* Treating the Broker VM as mandatory for everything; endpoints can talk to the cloud directly, the Broker VM is for devices that cannot, or restricted networks [V].
* Skipping storage planning: default retention for ingested data is **31 days** [V].

**Troubleshooting**
* "Analytics produces nothing": check data volume and time window (30 endpoints, 2 weeks) [V].
* "Identity analytics rules not available": CIE not activated [V: CIE is required for Identity Analytics detection rules].

**Operational considerations**
* Data at rest stays in the selected region. Connection endpoints use global edge acceleration by default; regional-only load balancer endpoints are available on request for strict compliance [V].
* Some PANW IPs are registered in the United States; GeoIP databases may mislabel them [V].

**Real-world example**
* A bank with 20,000 Windows endpoints, 40 NGFWs, Entra ID and an air-gapped branch network: agents pilot first, NGFW logs via Strata Logging Service in the tenant region, Broker VM with Local Agent Settings in the branch, CIE for identity context.

**Exam focus**
* Matching a requirement to the right component: "devices that cannot send directly" = Broker VM; "run scripts on-prem" = engine; "user context" = CIE.
* Region alignment rules; four-step onboarding order; 30 endpoints / 2 weeks for Analytics.

**Memory aid**
* **R-L-S-A-D-R**: Region, Licence, Storage, Agents, Data sources, Roles (the six rows of *Plan and prepare*).

**Related objectives**
* [1.2](#s12), [1.3](#s13), [1.4](Study-Guide-Part-2.md#s14), [1.5](Study-Guide-Part-2.md#s15). Diagrams: [Architecture-and-Deployment](Architecture-and-Deployment.md).

---

<a id="s12"></a>
## 1.2 Evaluate deployment requirements, objectives, and resources

**What it is**
* Turning the assessment into a requirements list across four lenses: hardware (1.2.1), software (1.2.2), data sources (1.2.3), integrations (1.2.4).

**Why it matters**
* Under-specified Broker VMs or engines fail under load; wrong OS or container runtime blocks installation; missing data-source content means no detections.

**When it is used**
* Design phase and change requests (adding agents, adding log volume, adding a site).

**Where it is configured (UI path)**
* Not configured directly. Outputs feed: **Settings > Configurations > Data Broker > Broker VMs** and **Engines**, **Inventory > Endpoints > Agent Installations**, and the data-source onboarding wizard.

**How it interacts with other components**
* Hardware and software requirements differ per component: agent (bandwidth), Broker VM (VM sizing), engine (host sizing, container runtime).

**Procedure (key settings)**
* Complete the four sub-objective worksheets below, then sign off the plan.

**Best practices**
* Plan to the documented minimum, then add headroom for caching or large agent counts [K].
* Keep dev and prod engines separate (dev minimum is smaller) [V].

**Common mistakes**
* Sizing for the proxy-only role then enabling caching (needs 8 cores and 1024 GB) [V].

**Troubleshooting**
* Slow or failing applets and caching often trace to undersized broker CPU/disk. See [Troubleshooting](Troubleshooting.md).

**Operational considerations**
* Re-evaluate after agent growth: bandwidth scales linearly (120 Mbps per 100,000 agents) [V].

**Real-world example**
* Mid-size retailer: one Broker VM per region with 4 cores/8 GB/512 GB for Syslog; a second dedicated 8-core broker with 1024 GB for agent installer caching.

**Exam focus**
* Know the numeric minimums for each component; see per-sub-objective tables.

**Memory aid**
* **H-S-D-I**: Hardware, Software, Data sources, Integrations.

**Related objectives**
* [1.2.1](#s121), [1.2.2](#s122), [1.2.3](#s123), [1.2.4](#s124), [1.4](Study-Guide-Part-2.md#s14).

---

<a id="s121"></a>
## 1.2.1 Hardware

**What it is**
* CPU, RAM, disk and bandwidth needed for the Broker VM, the engine host, and the network paths that agents use.

**Why it matters**
* Hardware limits drive the number of agents per proxy, caching capacity and automation throughput.

**When it is used**
* Sizing the Broker VM, choosing engine hosts, estimating WAN capacity for agent rollout.

**Where it is configured (UI path)**
* Broker VM disk for caching: **Settings > Configurations > Data Broker > Broker VMs** (Increase storage allocated for data caching, in *Manage Broker VM*) [V page exists; steps K].
* Global content bandwidth: **Settings > Configurations > General > Agent Configurations** [V].

**How it interacts with other components**
* Local Agent Settings capacity depends on broker size (below). Engines run containers, so RAM/CPU also limit concurrent integrations [K].

**Procedure (key sizing tables) [V]**

| Component | Minimum | Notes |
|---|---|---|
| Broker VM (standard) | 4 cores, 8 GB RAM, 512 GB disk | Thin provisioning; disk grows only if needed |
| Broker VM, agent proxy only | 2 cores | |
| Broker VM, installer and content caching | 8 cores, disk increased to **1024 GB** | Supports caching for 10,000 agents |
| Broker VM bandwidth | > 10 Mbit/s | Outgoing is about **25%** of incoming applet traffic; up to **50%** if unstable network or poorly compressed data |
| Engine, development | 8 CPU, 16 GB RAM, 100 GB | x86_64 only |
| Engine, production | 16 CPU, 32 GB RAM, 100 GB | x86_64 only; if partitioned, **50 GB for /var** recommended |
| Agent bandwidth | **120 Mbps per 100,000 agents** | Linear: 300,000 agents = 360 Mbps |

| Local Agent Settings capacity (2 vCPU, 8 GB reference) [V] | Agents |
|---|---|
| Agent proxy, broker deployed before 2026-02-22 | up to 28,000 |
| Agent proxy, broker deployed after 2026-02-22 | up to 50,000 |
| Content caching | up to 10,000 |

* Global agent settings: content bandwidth management **20 to 10,000 Mbps**; parallel upgrades max **2,000** agents [V].

**Best practices**
* Deploy the Broker VM thin-provisioned [V].
* Use a unique, reserved internal subnet for the broker's containers (default `172.17.0.1/16` in the page; /8 to /24; requires Broker VM 14.0.42+) so it does not collide with your network [V].

**Common mistakes**
* Giving a caching broker 512 GB (needs 1024 GB) [V].
* Using ARM or non-x86_64 hosts for engines [V: x86_64 only].
* Forgetting that outbound is 25% to 50% of inbound when sizing WAN for a log collector [V].

**Troubleshooting**
* Disk usage over 90% on the broker triggers a Notification Center alert [V: Broker VM notifications]. Failover in an HA cluster is triggered by disk full, CPU over 95% for 10 minutes or memory over 95% for 10 minutes [V].

**Operational considerations**
* CPU/memory/disk usage on the broker table sync every 5 minutes [V].

**Real-world example**
* 150,000 agents: 180 Mbps of agent bandwidth planned; two caching brokers behind a load balancer, 8 cores and 1024 GB each.

**Exam focus**
* Numbers: 4/8/512, 2 cores, 8/1024, 120 Mbps per 100k, 16/32/100 engine prod, 8/16/100 dev, x86_64.

**Memory aid**
* Broker "4-8-512"; caching "8-1024"; engine prod "16-32-100", dev "8-16-100".

**Related objectives**
* [1.2.2](#s122), [1.4.2](Study-Guide-Part-2.md#s142), [1.4.3](Study-Guide-Part-2.md#s143).

---

<a id="s122"></a>
## 1.2.2 Software

**What it is**
* Operating systems, hypervisors, container runtimes and software versions that each component needs.

**Why it matters**
* An unsupported OS or missing Docker/Podman blocks engine installs; the wrong image type will not boot on your hypervisor.

**When it is used**
* Choosing engine hosts, choosing the Broker VM image, checking agent compatibility.

**Where it is configured (UI path)**
* Broker VM image download: **Settings > Configurations > Data Broker > Broker VMs > Add Broker**, then select the image [V].
* Engine installer: **Settings > Configurations > Data Broker > Engines > Create New Engine** [V].
* Agent compatibility: the *Where can I install the Cortex XDR agent* compatibility matrix [V that it is referenced; version lists K].

**How it interacts with other components**
* Shell engine installer installs Docker/Podman automatically; DEB, RPM and ZIP require you to install it [V].

**Procedure (key tables) [V]**

| Broker VM platform | Image type | Constraint |
|---|---|---|
| Alibaba Cloud | QCOW2 | |
| AWS | VMDK | |
| Google Cloud Platform | VMDK | |
| KVM | QCOW2 | |
| Microsoft Azure | VHD (Azure) | |
| Microsoft Hyper-V | VHD | 2012 or later |
| Nutanix | QCOW2 | AHV 10.3 or later |
| VMware ESXi | OVA | 6.5 or later |

| Engine OS family | Supported versions [V] |
|---|---|
| Ubuntu | 18.04, 20.04, 22.04, 24.04, 26.x |
| RHEL | 8.2 and later, 9.x, 10.x |
| Oracle Linux | 7.x, 8.9, 9.3, 9.4, 10.1 |
| Amazon Linux | 2, 2023 |
| Rocky Linux | 9.5, 9.6 |
| CentOS | **Not supported** (8.x EOL 2021-12-31, 7.x EOL 2024-06-30) |

* Engine also needs the **Cron** package [V]; IPv4 forwarding enabled for Docker/Podman on DEB/RPM [V]; Python (3.x) for DEB/RPM engines [V].
* Natively running Python or PowerShell integrations on the engine is **not supported**; they run in containers [V].
* Docker: latest Docker Engine releases supported plus older ones from the past 12 months; Red Hat's Docker distribution needs Mirantis Container Runtime [V]. Podman: rootless on RHEL 8+ via the Shell installer [V].
* Local Agent Settings: agent proxy supported with Traps 5.0.9 and 6.1.2 and later; installer/content caching needs **XDR agent 7.4+ and Broker VM 12.0+** [V]. Broker VM web console from version 19.x on port 4443 [V].
* Agent types: Standard (all capabilities) and Cloud Optimized (low footprint, Linux cloud workloads, agent **9.4+**) [V].

**Best practices**
* Prefer the Shell installer on Linux unless policy forces a package type [V: auto Docker/Podman, remote upgrade, multi-engine].
* Check third-party security product compatibility before agent rollout [V].

**Common mistakes**
* Using CentOS (unsupported) or Amazon Linux 2 with Shell; Amazon Linux 2 uses the **ZIP** installer [V].
* Picking the wrong Broker image type for the hypervisor.

**Troubleshooting**
* Engine installs but integrations fail: confirm `python.engine.docker` and `powershell.engine.docker` keys are `true` in `d1.conf` once Docker/Podman exists [V].

**Operational considerations**
* Broker VM images downloaded before **2026-02-22** (Ubuntu 20.04 or earlier) must be reinstalled with the Debian 13 image before upgrading to the latest version [V].

**Real-world example**
* The team wants an engine on CentOS 7 "because it exists"; the plan is rejected and a Rocky 9.6 or RHEL 9 host is provisioned.

**Exam focus**
* Image type to platform mapping; supported OS list; ZIP for Amazon Linux 2; Docker/Podman requirement; no native Python/PowerShell.

**Memory aid**
* "**Q**ueue **V**ery **V**ery **O**ften **H**ere": QCOW2 (KVM, Alibaba, Nutanix), VMDK (AWS, GCP), VHD (Azure, Hyper-V), OVA (ESXi).

**Related objectives**
* [1.2.1](#s121), [1.4.2](Study-Guide-Part-2.md#s142), [1.4.3](Study-Guide-Part-2.md#s143).

---

<a id="s123"></a>
## 1.2.3 Data sources

**What it is**
* The inventory of log and telemetry sources to ingest, and the **collection method** for each.

**Why it matters**
* Detection quality depends on which data arrives. Method choice decides whether you need a Broker VM, an XDR Collector, a cloud connection or an HTTP collector.

**When it is used**
* Content planning (step 2 of the onboarding checklist) and every time a new source is requested.

**Where it is configured (UI path)**
* The **Data Sources Onboarding wizard** and the data-source catalog; Marketplace for content packs [V]. Broker VM applets: **Settings > Configurations > Data Broker > Broker VMs**, APPS column > Add [V].

**How it interacts with other components**

| Method [V] | Use for |
|---|---|
| Cortex XDR agent | Endpoint telemetry |
| Strata Logging Service | NGFW and Prisma Access (same region) |
| Cloud audit connections | AWS CloudTrail, Azure Activity Logs, Google Cloud Audit Logs |
| Broker VM applets | Syslog, Database, CSV, Kafka, FTP, Files and Folders, Windows Event Collector, NetFlow and others |
| XDR Collectors | Generic log ingestion (Windows/Linux collector packages) |
| HTTP Log Collector | Custom/third-party over HTTP |
| Marketplace content packs | Parsing, data models, collection integrations |

**Procedure (key settings)**
1. Rank sources by security value (priority content: network security, identity; highly recommended: cloud audit logs, threat intel feed) [V].
2. For each source pick the method above; flag those needing a Broker VM.
3. Pick content packs from the catalog or Marketplace [V].
4. For tenants onboarded after 2026-07-26 expect the **Connector** experience; older tenants see both standalone integrations and connectors [V].

**Best practices**
* Start with Palo Alto Networks firewall/cloud logs for immediate context [V].
* Install Cloud Identity Engine (optional but highly recommended) to map IPs to users and assets [V].

**Common mistakes**
* Sending Syslog straight to the tenant (no listener there): use a Broker VM Syslog applet [K].
* Forgetting that Syslog, NetFlow and WEC applets are **active/active** and need a load balancer in HA [V].

**Troubleshooting**
* Applet status colours and `collection_auditing` dataset: see [Troubleshooting](Troubleshooting.md).

**Operational considerations**
* Data in the Cortex data layer is retained **31 days** by default (ingested), extendable with add-ons [V].

**Real-world example**
* Plan: NGFW logs (SLS), Entra ID (CIE), CloudTrail (cloud connection), Cisco ASA (Broker VM Syslog), legacy DB (Broker VM Database Collector).

**Exam focus**
* Map source to method; remember Broker VM applet list; priority order from the checklist.

**Memory aid**
* "**N-I-C-T**": Network, Identity, Cloud audit, Threat intel (checklist order).

**Related objectives**
* [1.2.4](#s124), [1.3](#s13), [1.4.2](Study-Guide-Part-2.md#s142).

---

<a id="s124"></a>
## 1.2.4 Integrations

**What it is**
* Integration instances (from Marketplace content packs) that fetch issues or run commands against other products. Here the planning question is **where they run**: in the tenant, or on an **engine** inside a network the tenant cannot reach.

**Why it matters**
* On-prem targets (Active Directory, internal GitLab) are not reachable from the tenant. Engines solve that, with fixed allowlist IPs [V: Engine outbound IP page].

**When it is used**
* Planning automation reach, firewall rules for integrations, and notification forwarding destinations.

**Where it is configured (UI path)**
* Integration instance setting **Run on** (engine or load-balancing group) [V]; engines at **Settings > Configurations > Data Broker > Engines** [V].
* Execution from the War Room: `using=<instance>` argument [V]. Example from the page: `!url url="www.cnn.com" using=urlscan.io_instance_1`.

**How it interacts with other components**
* Engine proxy use case: reach internal or external services blocked by a firewall/proxy [V]. Load-balancing group: distributes command load [V].
* Allowlisting: engine outbound IPs (no App-ID) for on-prem resources; tenant egress IPs for tenant-to-external traffic; inbound source IPs for Broker VM/Syslog and data collection from SaaS/cloud [V].

**Procedure (key settings)**
1. Classify each integration: SaaS-reachable from tenant vs on-prem.
2. For on-prem: install an engine (1.4.3) and set **Run on** to it.
3. Allow the region's engine outbound IPs at the target firewall [V].
4. Test with a single engine before adding a load-balancing group [V]. Do **not** run long-running integrations on load-balancing groups [V].

**Best practices**
* Separate engines or groups for critical integrations; separate internal from SaaS engines [V: Manage engines]. For unconnected AWS accounts use separate groups to avoid a single point of failure for STS integrations [V].

**Common mistakes**
* Removing the last engine from a group while an instance still uses it (error) [V].
* Assuming an engine in a group can still be selected individually (it cannot) [V].

**Troubleshooting**
* Integration works from playground but not from playbook: check **Run on** and engine connectivity (d1.log) [K for the first part; V for engine logs].

**Operational considerations**
* Configure Docker image access (Docker Hub / Cortex container registry) for the engine [V].

**Real-world example**
* AD integration for user lookups runs on a two-engine load-balancing group in the data center; firewall allows the tenant's regional engine IPs to AD.

**Exam focus**
* Where integrations run; engine vs Broker VM confusion; load-balancing group rules.

**Memory aid**
* "Engine = **E**xecution of automation; Broker = **B**ringing in data."

**Related objectives**
* [1.2.3](#s123), [1.3](#s13), [1.4.3](Study-Guide-Part-2.md#s143); Domain 2 for integration configuration.

---

<a id="s13"></a>
## 1.3 Identify communication requirements for XSIAM components

**What it is**
* The set of FQDNs, IPs, ports, protocols, directions and App-IDs each component needs.

**Why it matters**
* The most common deployment failure is a blocked FQDN or SSL decryption breaking certificate validation.

**When it is used**
* Firewall change requests before activation; troubleshooting registration, heartbeat and upload failures.

**Where it is configured (UI path)**
* On your firewall/proxy, not in the tenant. PAN-OS: App-ID policy and **Device > Certificate Management > SSL Decryption Exclusion** [V]. In the tenant: **Settings > Configurations > General > Security Settings > Approved IP Ranges** can restrict who may log in or call the API [V].

**How it interacts with other components**
* Agents, Broker VM and engines all connect **outbound** to the tenant; nothing in the standard design requires inbound connections from the internet to your endpoints [V for agents: "does not need to be bidirectional"; engine always initiates [V]].

**Procedure (key settings) [V]**

| Purpose | FQDN pattern | App-ID | Port |
|---|---|---|---|
| Egress tenant (data from external services, agent API) | `<tenant>.xdr.<region>.paloaltonetworks.com` | cortex-xdr | 443 |
| Registration (first request: distribution id) | `distributions.traps.paloaltonetworks.com` | traps-management-service | 443 |
| Live Terminal | `lrc-<region>.paloaltonetworks.com` (https and wss) | cortex-xdr | 443 |
| EDR data upload | `dc-<tenant>.traps.paloaltonetworks.com` | traps-management-service | 443 |
| Heartbeat, uploads, action results | `ch-<tenant>.traps.paloaltonetworks.com` | traps-management-service | 443 |
| Verdict requests | `cc-<tenant>.traps.paloaltonetworks.com` | traps-management-service | 443 |
| API access and **engine connection** | `api-<tenant>.xdr.<region>.paloaltonetworks.com` | none | 443 |
| IOC indicators | `xdr-<region>-<project ID>-tim-indicators.storage.googleapis.com` | traps-management-service | 443 |
| Broker VM service | `br-<tenant>.xdr.<region>.paloaltonetworks.com` | none | 443 |
| Content, installers, payloads, EVR | GCP storage buckets listed on the page | cortex-xdr | 443 |
| Broker VM image download | `xdr-ova-installers-prod-us.storage.googleapis.com` | cortex-xdr | 443 |
| NTP (Broker VM default) | `time.google.com`, `pool.ntp.org` | none | UDP 123 |
| SSO login | `identity.paloaltonetworks.com`, `login.paloaltonetworks.com` | none | 443 |

* Federal (US Government) Broker VM: `br-<tenant>.xdr.federal.paloaltonetworks.com` and `distributions-prod-fed.traps.paloaltonetworks.com` [V].
* Engine: `wss://api-<tenant>.xdr.<region>.paloaltonetworks.com/xsoar/d1ws`, **443 configurable**, outbound; Docker registry traffic 443 outbound; integration traffic on integration-specific ports [V]. If **Approved IP Ranges** is set, the engine must connect from an approved IP [V].
* Broker VM: HTTPS 443 to `br-` and `distributions` FQDNs, TLS 1.2 or higher, web console 4443 (version 19.x+), agents to the broker (Local Agent Settings) over HTTPS 443; agent-proxy listener port 8888 or custom, with reserved ranges you cannot use [V].
* Directions: **outbound** from agent/broker/engine to tenant; **inbound allow** from Cortex source IPs to your resources for Broker VM/Syslog infrastructure traffic and for data-collection from SaaS/cloud (App-ID `cortex-xdr`) [V]. **Egress IPs** are what the tenant uses to reach your external services; allowlist them there [V].
* Verdict requests use **latency-based routing**: allow the nearest region's IP too [V].

**Best practices**
* Use PAN-OS App-IDs where possible; use IPs only for rows with no App-ID [V].
* Add required FQDNs to the SSL Decryption Exclusion list if agents fail behind SSL decryption [V]. For the Broker VM, either upload the decrypting CA to the broker (**Trusted CA Certificate**) or exclude Broker Service FQDNs [V]. Proxies in front of the broker must support HTTP/2, gRPC headers and HTTP/2 trailers [V].
* Keep IP allowlists current; they are region specific and change [K].

**Common mistakes**
* Allowing only the tenant FQDN and not `ch-`, `dc-`, `cc-` hosts.
* Expecting inbound connectivity to endpoints.
* Using GeoIP blocking against US-registered PANW IPs [V].
* Breaking engine connectivity with an incorrect proxy or Approved IP Ranges setting.

**Troubleshooting**
* Agent never registers: registration FQDN blocked. Heartbeat works but no EDR: `dc-` blocked. Live Terminal fails: `lrc-` blocked [K inference from purposes in V table].
* Applet reports "inaccessible URL": see Denied URLs list on the Local Agent Settings applet status and the TUI **Denied URLs check** [V].

**Operational considerations**
* Regional-only compliance deployments can request dedicated regional load balancer endpoints so TLS terminates within the region [V].
* Saudi Arabia: new deployments from 2026-11-01 use a new IP address for some rows [V].

**Real-world example**
* After enabling SSL decryption, agents stop sending EDR data. Fix: add the `dc-`, `ch-`, `cc-` and tenant FQDNs to the decryption exclusion list.

**Exam focus**
* Which component initiates; which FQDN does what; engine endpoint path `/xsoar/d1ws`; 4443 broker console; NTP UDP 123; App-IDs `cortex-xdr` and `traps-management-service`.

**Memory aid**
* "**D-C-H-A-B**": **D**c (data), **C**c (check verdict), **C**h (heartbeat), **A**pi (and engine), **B**r (broker).
* Rule: **everything dials out**.

**Related objectives**
* [1.1](#s11), [1.4.1](Study-Guide-Part-2.md#s141), [1.4.2](Study-Guide-Part-2.md#s142), [1.4.3](Study-Guide-Part-2.md#s143), [1.5](Study-Guide-Part-2.md#s15) (SSO FQDNs, approved IPs).

---

Continue with [Study-Guide-Part-2](Study-Guide-Part-2.md) for 1.4 and 1.5.
