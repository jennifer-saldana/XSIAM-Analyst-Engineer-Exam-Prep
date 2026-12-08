[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Flashcards: Domain 1, Planning and Installation

63 cards grouped by objective. Cover the answer, recall, then check. Tags: **[V]** verified (snapshot 2026-12-08), **[K]** product knowledge.

## 1.1 Infrastructure and posture (6)

**Q:** Which five capabilities does XSIAM combine on the Cortex Extended Data Lake?
**A:** SIEM, EDR/XDR, CDR, NDR and SOAR. [V]

**Q:** Which services must be in the same region as the tenant?
**A:** Strata Logging Service and Cloud Identity Engine. [V]

**Q:** Default retention for ingested data, cases and issues, and audit logs?
**A:** 31 days, 186 days, 365 days. [V]

**Q:** What are the four onboarding checklist steps?
**A:** Activation, Content, Agents, Analytics. [V]

**Q:** What data does the Analytics step need?
**A:** EDR or network logs from at least 30 endpoints for at least 2 weeks, or cloud audit logs for 2 weeks. [V]

**Q:** Datasheet says incident and alert; what do current docs say?
**A:** Case and issue. [V]

## 1.2 Requirements overview (3)

**Q:** Name the six rows of Plan and prepare.
**A:** Storage, region, license and add-ons, agents, data sources, roles. [V]

**Q:** Bandwidth planning figure for agents?
**A:** 120 Mbps per 100,000 agents, linear. [V]

**Q:** What are the agent rollout phases?
**A:** Access services (1 week), pilot 3 to 10 endpoints (1 week), expansion up to 100 (2 weeks), complete rollout (2+ weeks), refine policy. [V]

## 1.2.1 Hardware (5)

**Q:** Standard Broker VM size?
**A:** 4 cores, 8 GB RAM, 512 GB thin-provisioned disk. [V]

**Q:** Broker VM caching size?
**A:** 8 cores and 1024 GB. [V]

**Q:** Broker VM proxy-only cores?
**A:** 2. [V]

**Q:** Engine production size and dev size?
**A:** 16 CPU / 32 GB / 100 GB production; 8 / 16 / 100 dev; x86_64 only. [V]

**Q:** Minimum Broker VM bandwidth?
**A:** More than 10 Mbit/s; outbound is about 25% of inbound, up to 50%. [V]

## 1.2.2 Software (5)

**Q:** Which image format for ESXi?
**A:** OVA (ESXi 6.5+). [V]

**Q:** Which hypervisors use QCOW2, VMDK and VHD?
**A:** QCOW2: Alibaba, KVM, Nutanix AHV 10.3+. VMDK: AWS, GCP. VHD: Azure, Hyper-V 2012+. [V]

**Q:** What must be done with Broker VM images downloaded before 2026-02-22?
**A:** Replace with the Debian 13 image (install new broker, import config, move the IP). [V]

**Q:** Which engine OS is explicitly unsupported?
**A:** CentOS. [V]

**Q:** Which agent types exist and can they be changed?
**A:** Standard and Cloud Optimized (Linux 9.4+); fixed at package creation. [V]

## 1.2.3 Data sources (4)

**Q:** Which broker applets collect network or on-prem sources?
**A:** Syslog, NetFlow, WEC, Kafka, CSV, FTP, Files and Folders, DB, Network Mapper and others. [V]

**Q:** What does Cloud Identity Engine do?
**A:** Group sync only, not user lifecycle. [V]

**Q:** Which tenants see the Connectors experience?
**A:** Those onboarded after 2026-07-26; older tenants see both. [V]

**Q:** Which component collects endpoint EDR data?
**A:** The Cortex XDR agent. [V]

## 1.2.4 Integrations (4)

**Q:** What does "Run on" decide?
**A:** Whether an integration instance runs on the tenant, an engine or an engine group. [V]

**Q:** Why use an engine for an integration?
**A:** To reach on-prem systems without inbound firewall rules. [V]

**Q:** What do Python and PowerShell integrations need on the engine?
**A:** Docker or Podman. [V]

**Q:** Can long-running integrations run on a load-balancing group?
**A:** No. [V]

## 1.3 Communication (8)

**Q:** FQDN prefix for EDR data, heartbeat, verdict, Live Terminal?
**A:** `dc-`, `ch-`, `cc-`, `lrc-`. [V]

**Q:** FQDN prefix for API and engine, Broker VM, registration?
**A:** `api-`, `br-`, `distributions`. [V]

**Q:** Firewall App-IDs for agents?
**A:** `cortex-xdr` and `traps-management-service`. [V]

**Q:** NTP port?
**A:** UDP 123. [V]

**Q:** Direction of agent, broker and engine traffic?
**A:** Outbound only. [V]

**Q:** Engine endpoint?
**A:** `wss://api-<tenant>.xdr.<region>.paloaltonetworks.com/xsoar/d1ws`, 443 default. [V]

**Q:** Which SSO FQDNs to allow?
**A:** `identity.paloaltonetworks.com` and `login.paloaltonetworks.com`. [V]

**Q:** What to do about SSL decryption?
**A:** Add Cortex FQDNs to the exclusion list. [V]

## 1.4.1 Agents (7)

**Q:** Default uninstall password and its length rule?
**A:** `Password1`; change it; 15 to 64 characters. [V]

**Q:** Maximum package name length?
**A:** 100 characters. [V]

**Q:** Maximum endpoints in a static group?
**A:** 250. [V]

**Q:** Defaults for license revocation and agent deletion?
**A:** 30 days (2 to 60) and 180 days (3 to 360). [V]

**Q:** Content bandwidth range and parallel upgrade max?
**A:** 20 to 10,000 Mbps; 2,000. [V]

**Q:** Is agent auto-upgrade on by default?
**A:** No, disabled. Content delay up to 30 days. [V]

**Q:** Package types?
**A:** Standalone, Kubernetes, Helm, CaaS, Tanzu, Amazon ECS EC2, Serverless. [V]

## 1.4.2 Broker VM (10)

**Q:** How long is the registration token valid?
**A:** 24 hours. [V]

**Q:** When must a broker re-register?
**A:** After 30 days disconnected. [V]

**Q:** Broker web console URL?
**A:** `https://<broker>:4443` (v19+). [V]

**Q:** Broker password rules?
**A:** Min 12 characters with a capital letter and a special character. [V]

**Q:** Default internal subnet and range?
**A:** `172.17.0.1/16`; /8 to /24; v14.0.42+. [V]

**Q:** Certificate hash restriction?
**A:** SHA256 only; MD5 and SHA1 unsupported. [V]

**Q:** Local Agent Settings capacities?
**A:** 28,000 proxy (broker before 2026-02-22), 50,000 (after), 10,000 caching. [V]

**Q:** Caching requirements?
**A:** Signed SSL cert and key, FQDN, broker set as Download Source in the Agent Settings profile. [V]

**Q:** HA health check?
**A:** HTTP `/health/` on port 8088, returns 200 OK. [V]

**Q:** HA failover triggers?
**A:** CPU > 95% 10 min, memory > 95% 10 min, disk full, tenant connectivity lost. [V]

## 1.4.3 Engine (5)

**Q:** Where is an engine created?
**A:** Settings > Configurations > Data Broker > Engines > Create New Engine. [V]

**Q:** Which installer supports UI upgrade and config editing?
**A:** Shell. [V]

**Q:** Where are `d1.conf` and logs?
**A:** `/usr/local/demisto` and `/var/log/demisto`. [V]

**Q:** Which proxy setting also goes in `upgrade.conf`?
**A:** `https_proxy`, case-sensitive. [V]

**Q:** What happens when the last engine leaves a load-balancing group?
**A:** The group is deleted; first reassign any "Run on" references. [V]

## 1.5 Roles, permissions, access (3 beyond overlap)

**Q:** RBAC vs SBAC?
**A:** RBAC is what you can do; SBAC is what you can see. [V]

**Q:** Name the four scope types.
**A:** Assets, Cases and Issues, Endpoints, Dataset Rows. [V]

**Q:** What order for enabling SBAC?
**A:** Assign scopes first, keep a full-access group, then enable in Server Settings. [V]

**Q:** Which groups support SAML mapping and scoping?
**A:** Tenant-level groups, not Gateway groups. [V]

**Q:** Which roles hold Access Management permission?
**A:** Account Admin and Instance Administrator. [V]

**Q:** What happens when a role has Credentials = None and an API key uses it?
**A:** HTTP 403. [V]

