[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Real-World Scenarios: Domain 1, Planning and Installation

Seven narrative scenarios. Names and numbers are fictional. Tags: **[V]** verified, **[K]** product knowledge.

---

## Scenario 1: Phased rollout for a 60,000-endpoint manufacturer

**Context:** Plants in three countries, a corporate proxy with TLS inspection, strict change windows.

**Plan**
* Bandwidth: 60,000 / 100,000 x 120 Mbps = 72 Mbps aggregate at peak [V].
* Week 1: open access services; Week 2: pilot of 3 to 10 hosts; then 2 weeks expansion up to 100; then full rollout of 2+ weeks [V].
* TLS inspection: add Cortex FQDNs to the decryption exclusion list [V].
* Auto-upgrade stays disabled; content delay up to 30 days in production groups [V].

**Outcome:** pilot found the proxy was breaking `dc-` connections; fixed before full rollout.

**Exam angle:** pilot-first, firewall exclusion, bandwidth math. Objectives 1.2, 1.3, 1.4.1.

---

## Scenario 2: Remote plants with poor WAN: Broker VM caching

**Context:** 9,000 agents at remote sites downloading content over a 20 Mbps link.

**Decision:** deploy a Broker VM with Local Agent Settings **caching** (8 cores / 1024 GB) and set it as Download Source in the Agent Settings profile [V]. Caching needs a signed SSL certificate and key, and an FQDN [V]. Capacity for caching is 10,000 agents [V]. Cache refreshes every 15 minutes; content kept 7 days [V].

**Pitfall avoided:** a self-signed cert would fail validation; used a CA-signed one with SHA256 [V].

**Exam angle:** proxy vs caching limits and requirements. Objective 1.4.2.

---

## Scenario 3: Syslog collection that must not drop

**Context:** firewalls send syslog; a single broker outage previously lost data.

**Design:** HA cluster of three brokers; Syslog is **active/active**, so a load balancer with health check `/health/` on port 8088 (HTTP 200 OK) fronts the cluster [V]. Network Scanner stays on a standalone broker because it is not HA-supported [V]. Cluster was created from an existing v19+ Connected broker after removing it as Download Source from profiles [V].

**Exam angle:** applet HA types and cluster prerequisites. Objective 1.4.2.

---

## Scenario 4: Engine behind a corporate proxy

**Context:** SOAR integrations must reach an on-prem ITSM, no inbound firewall rules allowed.

**Design:** Shell-installer engine on RHEL, 16 CPU / 32 GB / 100 GB, Podman for Python integrations [V]. Outbound `wss` on 443 to the `api-` FQDN via proxy; proxy keys in `d1.conf`, `https_proxy` also in `upgrade.conf` [V]. First upgrade failed until the proxy was added to `upgrade.conf` and cron was verified [V].

**Exam angle:** outbound-only architecture, config file locations, upgrade failure suspects. Objectives 1.2.4, 1.3, 1.4.3.

---

## Scenario 5: Regional SOC with SBAC

**Context:** EMEA and APAC analysts must see only their regions; a central team sees all.

**Design:** tenant-level user groups mapped to Entra SAML groups with exact names; Investigator for T1, Scoped Agent Admin for regional IT; scopes assigned **before** enabling SBAC; one full-scope admin group retained [V]. Access Context Switching requested from support for analysts in multiple groups [V].

**Exam angle:** RBAC vs SBAC, group mapping, case sensitivity. Objective 1.5.

---

## Scenario 6: Moving off an old Broker VM image

**Context:** Broker VMs deployed in 2025 on Ubuntu 20.04.

**Decision:** images downloaded before 2026-02-22 must be replaced with the Debian 13 image; in-place upgrade is not possible [V]. Procedure: deploy the new broker, import the configuration, move the IP address [V]. Local Agent Settings capacity improves from 28,000 to 50,000 agents on new deployments [V].

**Exam angle:** migration and capacity change. Objective 1.4.2.

---

## Scenario 7: Why analytics shows nothing in week one

**Context:** a new tenant with 12 agents; the customer expects Analytics detections on day 2.

**Analysis:** analytics requires EDR or network logs from at least 30 endpoints for at least 2 weeks, or cloud audit logs for 2 weeks [V]. Plan expectations: expand the pilot and wait; not a fault.

**Exam angle:** onboarding checklist step 4. Objective 1.1.
