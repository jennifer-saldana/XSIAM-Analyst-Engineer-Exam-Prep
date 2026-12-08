[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](Easy-Questions.md)

# Domain 1 Hard Questions (12): Planning and Installation

Original practice items, not official exam questions. Multi-step scenarios in the style of "BEST / FIRST / MOST appropriate action". Tags: [V] verified on a docs page fetched for this build (snapshot 2026-12-08); [K] product knowledge to confirm. All IPs, hostnames and names are fictional or documentation placeholders. Banks: [Easy](Easy-Questions.md) | [Medium](Medium-Questions.md) | [Hard](Hard-Questions.md).

---

## Objective 1.1 Evaluate the existing IT infrastructure and security posture

### D1-H01. Region mismatch discovered late
**Detailed scenario:**
* A European insurer activated its tenant in the **EU** region.
* The network team had already deployed a Strata Logging Service instance in the **US** for its Prisma Access estate.
* The Cloud Identity Engine instance was created for the US directory sync as well.
* In planning workshops the SOC lead expects firewall, Prisma Access and Active Directory context to appear in XSIAM.
* Legal requires that data at rest stays in the EU.
* The onboarding wizard shows no NGFW data source after the SLS link attempt, and Identity Analytics rules are unavailable.
What is the BEST next step?

A. Open a firewall rule from the EU tenant to the US SLS instance and keep the CIE in the US
B. Move the tenant to the US so everything matches
C. Install a Broker VM and forward the SLS logs through its Syslog applet
D. Create Strata Logging Service and Cloud Identity Engine instances in the same region as the tenant and re-point the data and directory sync to them

**Correct answer: D** [V]
**Explanation:** The documentation states that SLS streaming requires the instance to be in the same region as the tenant, and that the tenant and CIE must be deployed in the same region. Fix the dependent services, not the network. Data residency requirements also rule out choice D.
**Why the other options are wrong:**
* **A:** No firewall rule overcomes the region requirement.
* **C:** Broker VM Syslog is not the ingestion path for SLS; it also would add a hop and not fix CIE.
* **B:** Violates residency and tenant regions are chosen at activation; relocation is not an option here.
**Related objective:** 1.1, 1.3
**Documentation reference:** *Cortex XSIAM architecture*; *Plan and prepare*; *Set up Cloud Identity Engine*
**Exam tip:** "Same region" appears for both SLS and CIE; memorise both.
**Common pitfall:** Treating region as a network problem instead of a design constraint.

### D1-H02. Do we need a Broker VM at all?
**Detailed scenario:**
* A manufacturer has: 6,000 Windows laptops with internet access; 900 plant-floor servers with **no** internet path (only an internal proxy that does not support HTTP/2 or gRPC); two Palo Alto Networks NGFWs; a legacy SCADA historian that emits Syslog; and AWS CloudTrail.
* The security architect writes a plan: "No Broker VM; agents everywhere; Syslog straight to the tenant FQDN."
* A reviewer flags it.
Which assessment is MOST accurate?

A. Laptops and cloud audit logs are direct; the plant servers and the Syslog historian need a Broker VM (agent proxy and Syslog applet), and any proxy in front of the broker must support HTTP/2 and gRPC
B. The plan is fine; the tenant has a Syslog listener
C. Every source needs a Broker VM including laptops
D. Replace the Broker VM with an engine on each plant server

**Correct answer: A** [V]
**Explanation:** The architecture page describes the Broker VM as the gateway for devices that cannot send directly and as a secure proxy for restricted or air-gapped networks. Endpoint agents with internet access and cloud audit logs connect directly. The setup page requires proxies in the broker path to support HTTP/2, gRPC headers and trailers.
**Why the other options are wrong:**
* **B:** Syslog needs a Syslog Collector applet on a Broker VM; there is no direct Syslog path to the tenant [K for "no tenant listener"; V that applet exists].
* **C:** Over-engineered; direct paths are supported.
* **D:** Engines run integrations, not telemetry proxying for agents.
**Related objective:** 1.1, 1.2.3, 1.4.2
**Documentation reference:** *Cortex XSIAM architecture*; *Set up and configure Broker VM*
**Exam tip:** The deciding words are "no internet path" and "Syslog".
**Common pitfall:** Forgetting the intermediate proxy's HTTP/2 and gRPC requirements.

---

## Objective 1.2.1 Hardware

### D1-H03. Capacity under mixed roles
**Detailed scenario:**
* One branch Broker VM was built to the default: 4 cores, 8 GB, 512 GB thin disk.
* It runs Syslog Collector, Local Agent Settings (proxy **and** caching, enabled last week) and the Database Collector.
* Branch has 9,500 agents behind it.
* Symptoms: Disk usage graph at 93%, a Notification Center alert about disk, applet status flips orange, installer downloads fall back to the internet, upload link saturates at 50% of inbound data volume.
Which action BEST fixes the root cause?

A. Reboot the broker nightly
B. Disable the Syslog collector because it uses bandwidth
C. Increase cores to at least 8 and data storage to 1024 GB, per the caching requirement, and review WAN capacity for the 25% to 50% outbound ratio
D. Add a second NIC and move agents to it

**Correct answer: C** [V]
**Explanation:** Caching requires an 8-core minimum and 1024 GB data storage for up to 10,000 agents. A disk notification fires above 90%. Outbound is typically about 25% of incoming applet data and up to 50% in poor conditions, so the 50% observation indicates instability or poorly compressed data, and WAN capacity should be reviewed.
**Why the other options are wrong:**
* **A:** Does not resize resources.
* **B:** Removes a data source, not a fix.
* **D:** NICs are not the bottleneck.
**Related objective:** 1.2.1, 1.4.2
**Documentation reference:** *Set up and configure Broker VM*; *Activate Local Agent Settings*; *Broker VM notifications*
**Exam tip:** Match requirement to role: proxy-only 2 cores, caching 8 cores/1024 GB.
**Common pitfall:** Enabling caching on a broker sized for proxy only.

---

## Objective 1.2.2 Software

### D1-H04. Engine host fails after install
**Detailed scenario:**
* An admin installs an engine on a hardened RHEL 9 host using the **RPM** package, then starts `d1`.
* The Engines page shows it connected, but every Python integration run on it fails.
* `d1.conf` contains `"python.engine.docker": false` and `"powershell.engine.docker": false`.
* Docker/Podman was not present at install time. Policy forbids installing unapproved runtimes except Podman from the OS repository.
Which sequence is BEST?

A. Run Python integrations natively on the host; they are supported
B. Reinstall with the ZIP installer
C. Install Podman, ensure IPv4 forwarding is enabled and Python 3.x is present, then set both keys to `true` and restart the engine
D. Edit `d1.conf` to `true` without installing anything

**Correct answer: C** [V]
**Explanation:** For DEB/RPM engines Docker or Podman must be installed first. If it was not available at install time, the keys are `false` and must be set to `true` after installing. Natively running Python or PowerShell is not supported. Python (3.x) and IPv4 forwarding are prerequisites for DEB/RPM.
**Why the other options are wrong:**
* **A:** Native execution is not supported.
* **B:** ZIP is for Amazon Linux 2.
* **D:** The keys alone do not provide a runtime.
**Related objective:** 1.2.2, 1.4.3
**Documentation reference:** *Install an engine*; *Engine requirements*
**Exam tip:** "Connected but integrations fail" points to container runtime, not network.
**Common pitfall:** Treating "Connected" as "ready to run integrations".

---

## Objective 1.2.3 Data sources

### D1-H05. Active/active versus active/passive mix
**Detailed scenario:**
* A two-node Broker VM cluster `plant-a` runs: Syslog Collector (firewalls), Windows Event Collector, Local Agent Settings (proxy), Kafka Collector, Registry Scanner.
* The load balancer was configured with the Load Balancer FQDN `lb.plant.example` and health check on port 8088 over HTTP.
* The Primary node loses tenant connectivity for 12 minutes.
* After failover, Kafka data resumes, Syslog resumes, but the Registry Scanner shows no data and the security team asks why.
Which explanation is MOST accurate?

A. The load balancer must also front the Kafka collector
B. Health check on 8088 is wrong; it should use UDP
C. Registry Scanner is among applets not supported in HA clusters, so it does not move with the cluster
D. Active/active applets never fail over

**Correct answer: C** [V]
**Explanation:** The HA page notes that Cortex Network Scanner, DSPM Fileshare, Registry Scanner and Transporter are not supported when configuring Broker VMs in HA clusters. Kafka (active/passive) moves to the new Primary; Syslog and WEC (active/active) continue on remaining nodes via the load balancer. The default health check is HTTP on port 8088 returning 200 OK. (The same page also lists Registry Scanner among active/passive applets; confirm in your tenant.)
**Why the other options are wrong:**
* **A:** Kafka is active/passive and not load balanced.
* **B:** Health check is HTTP/HTTPS, default port 8088.
* **D:** Active/active applets run on all nodes; failure redistributes traffic.
**Related objective:** 1.2.3, 1.4.2
**Documentation reference:** *Broker VM High Availability Cluster*; *Configure High Availability Cluster*
**Exam tip:** Memorise the unsupported list: Network Scanner, DSPM Fileshare, Registry Scanner, Transporter.
**Common pitfall:** Assuming every applet is HA-capable.

---

## Objective 1.2.4 Integrations

### D1-H06. Playbook command fails only on-prem
**Detailed scenario:**
* A playbook task runs `!ad-get-user` for an on-prem directory integration instance configured with **Run on: no engine**.
* In testing the command times out; the same instance works when an engineer sets **Run on** to a newly installed engine **EG-1** in the data center.
* After adding EG-1 and a second engine EG-2 to a load-balancing group `dc-group`, the instance is switched to the group.
* Later EG-2 is deleted, then an admin removes EG-1 from the group "to clean up". The tenant shows an error.
What caused the error and what is the correct handling?

A. Groups cannot contain a single engine; add a third engine
B. The tenant requires an engine restart after every group change
C. The Docker daemon stopped on EG-1
D. Integration instances still pointed to the group; before removing the last engine, reassign Run on to a different engine or to no engine

**Correct answer: D** [V]
**Explanation:** A group is deleted when its last engine is removed; before doing that, check whether any integration instance uses it and assign **Run on** to another engine or none, otherwise an error appears. The original timeout was because the tenant cannot reach on-prem AD, so an engine is required.
**Why the other options are wrong:**
* **A:** Groups can have one engine; the issue is the dependent instance.
* **C:** No evidence of Docker failure.
* **B:** No such requirement.
**Related objective:** 1.2.4, 1.4.3
**Documentation reference:** *Manage engines*; *Use an engine in an integration*
**Exam tip:** Dependencies: instance depends on group depends on engines.
**Common pitfall:** Cleaning up groups without checking instances.

---

## Objective 1.3 Identify communication requirements

### D1-H07. Registration works, telemetry does not
**Detailed scenario:**
* The security team deploys 500 pilot agents. All agents register and show as connected in **Endpoints**.
* A week later, only metadata appears; no process or file events reach the data lake. Live Terminal also fails.
* The firewall team confirms they allowed `<tenant>.xdr.us.paloaltonetworks.com` and `distributions.traps.paloaltonetworks.com` on 443.
* A packet capture shows blocked connections to hostnames beginning `dc-`, `lrc-` and `cc-`.
Which fix is BEST?

A. Allow the remaining required FQDNs (`dc-<tenant>.traps...`, `lrc-<region>...` including wss, `cc-<tenant>.traps...`) using the App-IDs `traps-management-service` and `cortex-xdr` or their IPs
B. Allow only `dc-` since EDR data is the issue
C. Open inbound 443 to endpoints
D. Move the agents behind a Broker VM engine

**Correct answer: A** [V]
**Explanation:** `dc-` carries EDR data, `lrc-` is Live Terminal (https and wss), `cc-` handles verdict requests, `ch-` heartbeat/uploads. Allow the full set; use App-IDs where available. Verdict requests use latency-based routing, so allow the nearest regional IP as well.
**Why the other options are wrong:**
* **B:** Leaves Live Terminal and verdicts broken.
* **C:** Traffic is outbound only.
* **D:** Engines are not agent proxies; a Broker VM with Local Agent Settings could proxy, but the issue is a missing allowlist.
**Related objective:** 1.3, 1.4.1
**Documentation reference:** *Enable access to required PANW resources*; *Cortex XSIAM regional egress resources*
**Exam tip:** Map each FQDN prefix to purpose: dc EDR, ch heartbeat, cc verdict, lrc live terminal, api API and engine, br broker.
**Common pitfall:** Allowing only the tenant FQDN.

### D1-H08. Engine cannot connect after an access hardening change
**Detailed scenario:**
* Security enabled **Approved IP Ranges** under Allowed Sessions in Security Settings to restrict console and API access to the corporate egress.
* After the change, a data center engine shows Disconnected. `d1.log` reports repeated connection attempts to `wss://api-corp.xdr.eu.paloaltonetworks.com/xsoar/d1ws` failing.
* DNS resolves; port 443 is open from the engine host through a proxy.
* The engine host's egress NAT address is not in the approved list.
What is the BEST fix?

A. Disable TLS verification on the engine so the handshake passes
B. Add the engine host's egress address to Approved IP Ranges (or route it through an approved egress)
C. Change `EngineURLs` to the UI hostname without the `api-` prefix
D. Reinstall using the ZIP installer

**Correct answer: B** [V]
**Explanation:** The engine requirements page says that if Approved IP Ranges are configured, the engine must communicate through one of the approved IPs. The endpoint is the `api-` host with `/xsoar/d1ws`.
**Why the other options are wrong:**
* **A:** Disabling certificate validation is unsafe and does not address an IP restriction.
* **C:** The engine uses the `api-` address.
* **D:** Installer type is irrelevant.
**Related objective:** 1.3, 1.4.3, 1.5
**Documentation reference:** *Engine requirements*; *Configure security settings*
**Exam tip:** Security Settings can break components, not only people.
**Common pitfall:** Debugging firewalls when the tenant is rejecting the source IP.

---

## Objective 1.4 Install and configure XSIAM components

### D1-H09. Sequencing a greenfield rollout
**Detailed scenario:**
* A new tenant is active. The team wants to deploy agents to 8,000 endpoints in three days to meet an audit date.
* No pilot, firewall tickets are pending, policy rules for in-house software are not defined, and the default uninstall password is unchanged.
* A senior engineer proposes following the documented multi-step rollout.
Which plan is MOST consistent with the documentation?

A. Complete firewall access and certificate prerequisites, pilot on 3 to 10 endpoints for about a week, expand gradually to about 100 over two weeks, then broad rollout, and refine protected-process policy in later steps; change the default uninstall password
B. Deploy everywhere at once; refine policy afterward
C. Skip the pilot because the default profiles are tested
D. Deploy only to servers first and never to laptops

**Correct answer: A** [V]
**Explanation:** The plan has 8 steps: bandwidth, access services (1 week), pilot 3 to 10 (1 week), expand (2 weeks, up to 100), complete (2+ weeks), then define, refine and finalize policy and protected processes. The global settings page instructs changing the default uninstall password.
**Why the other options are wrong:**
* **B:** Violates the phased approach, risks business-application impact.
* **C:** POC and pilot reveal environment-specific behaviours.
* **D:** Not a documented approach.
**Related objective:** 1.4.1, 1.1
**Documentation reference:** *Plan your agent deployment*; *Configure global agent settings*
**Exam tip:** If an audit deadline conflicts with the pilot, the correct answer still keeps a pilot; negotiate scope.
**Common pitfall:** Treating policy refinement as step 1 rather than later steps.

### D1-H10. HA conversion with caching
**Detailed scenario:**
* Standalone Broker VM `bvm-east` (version 24.x, Connected) serves 8,000 agents through Local Agent Settings with caching.
* The agent settings profile **Edge-Profile** lists `bvm-east` specifically as Download Source.
* The team adds a second broker and right-clicks `bvm-east` > **Create a Cluster from this Broker**, but wants zero agent disruption and must keep caching working.
What is the correct approach?

A. Convert immediately; profiles update automatically
B. Remove the specific broker from the profile's Download Source, create the cluster (supply the Load Balancer FQDN and upload SHA256 certificates on each node), add the second node, then select the cluster as Download Source
C. Delete `bvm-east` and rebuild; clusters cannot inherit applets
D. Disable caching permanently for clusters

**Correct answer: B** [V]
**Explanation:** The prerequisite is to remove the specific broker from the profile before creating the cluster, then select the cluster afterwards. When WEC or Local Agent Settings are present, the Load Balancer FQDN is mandatory, and for caching each broker needs a SHA256 certificate and the cluster FQDN points to a load balancer. Creating a cluster from an existing broker inherits the applets and requires the broker to be 19.0+ and Connected.
**Why the other options are wrong:**
* **A:** Profiles do not auto-update and conversion would be blocked or inconsistent.
* **C:** Clusters can be built from an existing broker and inherit applets.
* **D:** Caching in clusters is supported via load balancer.
**Related objective:** 1.4.2, 1.4.1
**Documentation reference:** *Configure High Availability Cluster*; *Activate Local Agent Settings*
**Exam tip:** Download Source is the hidden dependency.
**Common pitfall:** Forgetting the profile reference before conversion.

---

## Objective 1.4.3 Engine

### D1-H11. Upgrade failure triage
**Detailed scenario:**
* An engine installed with the Shell installer using `--target /opt/d1tmp` shows **Upgrade required** after a tenant major version change.
* Admin clicks **Upgrade Engine**; it fails. The engine is connected. A corporate proxy is required (`https_proxy` was set in `d1.conf`).
* `/usr/local/demisto/upgrade.conf` has no proxy entries and no custom path. `/tmp/demisto_install.log` shows download errors.
Which actions together are MOST appropriate?

A. Set `TRUST_ANY_CERTIFICATE` to `-k` to bypass errors
B. Delete the engine and use the RPM installer
C. Set `https_proxy` in `upgrade.conf`, make sure the custom target path used at install is also configured for the upgrade, confirm the cron job is running, then retry
D. Edit `upgrade_engine.sh` directly because it is the source of truth

**Correct answer: C** [V]
**Explanation:** If a custom path was set at install, a custom path must also be set for the upgrade or it fails. Proxy details must be in `upgrade.conf` (`https_proxy`, case sensitive). A common upgrade error is the cron job not running. Changes made directly to `upgrade_engine.sh` are reset after each upgrade.
**Why the other options are wrong:**
* **B:** RPM engines cannot be upgraded from the UI; this is a downgrade in manageability.
* **A:** Trusting any certificate disables validation; do not use in production.
* **D:** Edits are reset after each upgrade; use `upgrade.conf`.
**Related objective:** 1.4.3
**Documentation reference:** *Upgrade an engine*; *Troubleshoot engines*
**Exam tip:** Three upgrade failure suspects: proxy, custom path, cron.
**Common pitfall:** Editing the script instead of `upgrade.conf`.

---

## Objective 1.5 Configure user roles, permissions, and access controls

### D1-H12. Designing RBAC and SBAC for an MSSP-style team
**Detailed scenario:**
* A global company has two regions (EMEA, APAC). Tier-1 analysts in each region must triage cases only for **their** region's assets. IT admins in each region must manage only their region's endpoints. A small central team needs everything.
* Identity is in Entra ID with SAML SSO. Group names in Entra: `SOC-EMEA-T1`, `IT-EMEA`, `SOC-Central`.
* SBAC is currently disabled. Several analysts belong to two groups.
* Requirements: least privilege, no per-user role assignment, no accumulated admin rights on daily work.
Which design is BEST?

A. Enable SBAC first, then discover which scopes people lost, and use Viewer for everyone
B. Assign Privileged Security Admin directly to every analyst and rely on SBAC
C. Create user groups in Cortex Gateway only so they are shared by every tenant, and map SAML there
D. Create tenant user groups with roles (Investigator for T1, Scoped Agent Admin for regional IT, Instance Administrator for central admin only when required); set SAML Group Mapping with exact Entra names; assign asset-group and endpoint scopes per group; assign scopes before enabling SBAC in Server Settings; keep a central full-scope group; consider Access Context Switching for multi-group users

**Correct answer: D** [V]
**Explanation:** Tenant-level groups support scoping and SAML mapping; Gateway groups do not. SAML names must match case exactly. Scopes should be assigned before enabling SBAC, and designated users need full access to all cases, issues and assets. Scoped Agent Admin exists for SBAC endpoint-scoped management. Roles combine to the highest access, so multi-group users accumulate rights; Access Context Switching (must be enabled via support) isolates one group's context but is not available to direct Account/Instance Admins or users in one group only.
**Why the other options are wrong:**
* **B:** Over-privileged and direct assignment contradicts group-based management.
* **C:** Gateway-created groups do not support SAML group mapping or scoping.
* **A:** Enabling SBAC before assigning scopes causes access loss.
**Related objective:** 1.5
**Documentation reference:** *Manage Cortex XSIAM user groups*; *Manage user scope*; *Access Context Switching*; *Set up users, groups, and roles*
**Exam tip:** "Region/business-unit visibility" = SBAC; "what actions" = RBAC.
**Common pitfall:** Believing SBAC alone can replace role design.


