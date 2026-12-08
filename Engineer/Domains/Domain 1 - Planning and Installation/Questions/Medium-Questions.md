[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](Easy-Questions.md)

# Domain 1 Medium Questions (15): Planning and Installation

Original practice items, not official exam questions. Tags: [V] verified on a docs page fetched for this build (snapshot 2026-12-08); [K] product knowledge to confirm. Correct-answer letters are mixed. Banks: [Easy](Easy-Questions.md) | [Medium](Medium-Questions.md) | [Hard](Hard-Questions.md).

---

## Objective 1.1 Evaluate the existing IT infrastructure and security posture

### D1-M01. Sequencing the onboarding
**Scenario:** A new customer has just activated their tenant. They have a pilot group of agents ready and want to turn on the Analytics engine on day one. They have 12 pilot endpoints and no cloud audit logs.
What is the best guidance?

A. Enable Analytics now; 12 endpoints is enough
B. Enable Analytics after the pilot grows so EDR or network logs from at least 30 endpoints exist over at least 2 weeks
C. Skip Analytics; it is only available with ITDR
D. Enable Identity Analytics first because it does not need any data

**Correct answer: B** [V]
**Detailed explanation:** The onboarding checklist step 4 says the Analytics engine needs EDR or network logs from at least 30 endpoints over a minimum of 2 weeks, or cloud audit logs over a minimum of 2 weeks. Identity Analytics additionally needs the Cloud Identity Engine.
**Why the other options are wrong:**
* **A:** 12 endpoints is below the 30-endpoint baseline.
* **C:** ITDR is an optional add-on that extends analytics to directory infrastructure; Analytics is part of the platform.
* **D:** Identity Analytics requires CIE and identity data.
**Related objective:** 1.1
**Documentation reference:** *Cortex XSIAM onboarding checklist*

### D1-M02. Where does the security data enter?
**Scenario:** An architect maps the estate: Windows laptops, Palo Alto Networks NGFWs, Entra ID, and a legacy Cisco ASA that only sends Syslog. Which mapping matches XSIAM architecture?

A. Laptops: Broker VM; NGFW: agent; Entra ID: Syslog applet; ASA: CIE
B. Laptops: agent; NGFW: Strata Logging Service; Entra ID: Cloud Identity Engine; ASA: Broker VM Syslog applet
C. Laptops: engine; NGFW: engine; Entra ID: engine; ASA: engine
D. Laptops: HTTP Log Collector; NGFW: Broker VM; Entra ID: agent; ASA: Strata Logging Service

**Correct answer: B** [V]
**Detailed explanation:** XDR agents send endpoint data directly to XDL; NGFW and Prisma Access logs use Strata Logging Service (same region as the tenant); Entra ID and AD context comes through CIE; third-party devices use the Broker VM applets such as Syslog (or an HTTP Log Collector).
**Why the other options are wrong:**
* **A:** Reverses the roles of agents, firewalls and identity.
* **C:** Engines run automation; they do not ingest telemetry.
* **D:** Scrambles the methods; the ASA cannot use Strata Logging Service.
**Related objective:** 1.1
**Documentation reference:** *Cortex XSIAM architecture*

---

## Objective 1.2 Evaluate deployment requirements, objectives, and resources

### D1-M03. Capacity plan for agent bandwidth
**Scenario:** A company plans 250,000 agents over 18 months. The network team asks for the planned bandwidth to support agent communication.

A. 300 Mbps
B. 120 Mbps
C. 250 Mbps
D. 500 Mbps

**Correct answer: A** [V]
**Detailed explanation:** The rule is 120 Mbps per 100,000 agents, scaling linearly: 250,000 / 100,000 = 2.5, times 120 = 300 Mbps.
**Why the other options are wrong:**
* **B:** Covers only 100,000 agents.
* **C:** Uses 1 Mbps per 1,000 agents, not the documented value.
* **D:** Overestimates; no documented basis.
**Related objective:** 1.2 / 1.4.1
**Documentation reference:** *Plan your agent deployment*

---

## Objective 1.2.1 Hardware

### D1-M04. Sizing a caching broker
**Scenario:** A remote site with about 9,000 agents needs agent installer and content caching in addition to agent proxy. The VM was provisioned with 4 cores and the default 512 GB disk.

A. It meets requirements; caching only needs 2 cores
B. Increase the cores to 16 and leave disk at 512 GB
C. Use at least 8 cores and increase the data disk to 1024 GB
D. Add a second NIC; hardware is not the issue

**Correct answer: C** [V]
**Detailed explanation:** Caching requires a minimum 8-core processor and 1024 GB for data storage, supporting caching for up to 10,000 agents. Agent proxy alone can run on 2 cores.
**Why the other options are wrong:**
* **A:** 2 cores is the proxy-only figure.
* **B:** Disk must also be increased.
* **D:** A NIC does not change the capacity requirements.
**Related objective:** 1.2.1
**Documentation reference:** *Activate Local Agent Settings*; *Set up and configure Broker VM*

---

## Objective 1.2.2 Software

### D1-M05. Choosing an engine host OS
**Scenario:** A team proposes three engine hosts: CentOS 7.9, Rocky Linux 9.6, and Ubuntu 22.04 on ARM64. Which choice meets documented requirements?

A. CentOS 7.9
B. All three
C. Ubuntu 22.04 on ARM64
D. Rocky Linux 9.6 on x86_64

**Correct answer: D** [V]
**Detailed explanation:** Rocky 9.5 and 9.6 are supported, and the engine supports x86_64 only. CentOS 7.x reached end of life and is not supported; ARM is excluded by the x86_64 requirement.
**Why the other options are wrong:**
* **A:** CentOS 7 EOL 2024-06-30, unsupported.
* **B:** Includes two invalid options.
* **C:** Ubuntu 22.04 is a supported version but ARM64 is not a supported architecture.
**Related objective:** 1.2.2
**Documentation reference:** *Engine requirements*

---

## Objective 1.2.3 Data sources

### D1-M06. HA design for log collection
**Scenario:** A site collects Syslog from 200 devices and pulls from a Kafka cluster. Management wants no single point of failure. Which design is correct?

A. Two-node Broker VM cluster; Syslog active/active behind a load balancer; Kafka active/passive on the Primary
B. Two standalone brokers each running Syslog and Kafka, devices split manually
C. Two-node cluster with Kafka behind a load balancer for balancing
D. One broker with double disk and a snapshot schedule

**Correct answer: A** [V]
**Detailed explanation:** Listeners (Syslog) are active/active and need a load balancer; pullers (Kafka) are active/passive and run only on the Primary. A cluster of at least two nodes is needed for a healthy HA state. Nodes need not communicate with each other; the tenant coordinates them.
**Why the other options are wrong:**
* **B:** Not an HA cluster; manual split, no automatic failover.
* **C:** Kafka is active/passive, so a load balancer does not distribute it.
* **D:** Snapshots on a running broker are explicitly discouraged for new images and give no failover.
**Related objective:** 1.2.3 / 1.4.2
**Documentation reference:** *Broker VM High Availability Cluster*

---

## Objective 1.2.4 Integrations

### D1-M07. Load-balancing group planning
**Scenario:** An admin created a load-balancing group with two engines and wants to keep one engine available individually for a long-running integration. What happens?

A. The engine is available in both places
B. An engine in a load-balancing group cannot be used separately, and long-running integrations should not run on groups
C. Only the first engine in the group is hidden
D. Engines must be in a group before they connect

**Correct answer: B** [V]
**Detailed explanation:** Once an engine is in a group it does not appear in the engine list when configuring an instance; only the group can be selected. Docs also say long-running integrations should not run on load-balancing groups. Place the long-running integration on a separate, ungrouped engine.
**Why the other options are wrong:**
* **A:** Each engine belongs to at most one group and is not selectable separately.
* **C:** All members are hidden individually.
* **D:** Grouping is optional and done after connection.
**Related objective:** 1.2.4 / 1.4.3
**Documentation reference:** *Install an engine*; *Use an engine in an integration*; *Manage engines*

---

## Objective 1.3 Identify communication requirements

### D1-M08. SSL decryption breaks EDR uploads
**Scenario:** After the network team enables SSL decryption on the perimeter NGFW, agents still show as connected but EDR data stops arriving. Which action does the documentation recommend?

A. Add the required Cortex FQDNs to the SSL Decryption Exclusion list
B. Disable certificate verification on all agents
C. Open inbound TCP 443 from the internet to every endpoint
D. Move the tenant to another region

**Correct answer: A** [V]
**Detailed explanation:** If you use SSL decryption and have difficulty connecting the agent to the server, add the FQDNs to the SSL Decryption Exclusion list (Device > Certificate Management > SSL Decryption Exclusion).
**Why the other options are wrong:**
* **B:** Never disable certificate validation; not documented and unsafe.
* **C:** Traffic is outbound from the agent only.
* **D:** Region is unrelated and cannot be moved this way.
**Related objective:** 1.3
**Documentation reference:** *Enable access to required PANW resources*

### D1-M09. Allowlisting the right IP family
**Scenario:** An on-prem GitLab server must accept connections only from the XSIAM automation that calls it through an engine-based playbook. The GitLab firewall needs an allowlist. Which list applies?

A. Engine outbound IP addresses for the tenant region
B. Regional egress IPs of the agent heartbeat FQDN
C. NTP servers
D. Broker VM image bucket ranges

**Correct answer: A** [V]
**Detailed explanation:** The *Engine outbound IP addresses* page describes IPs that automation playbooks and scripts use to access on-premises resources such as Active Directory or internal GitLab (App-ID none). Match them to the tenant region.
**Why the other options are wrong:**
* **B:** Heartbeat FQDNs are for agent-to-tenant traffic, not tenant-to-GitLab.
* **C:** NTP is for the broker clock.
* **D:** Image bucket is for broker image downloads.
**Related objective:** 1.3 / 1.2.4
**Documentation reference:** *Cortex XSIAM engine outbound IP addresses*

---

## Objective 1.4 Install and configure XSIAM components

### D1-M10. Replacing an old broker image
**Scenario:** A Broker VM was deployed from an image downloaded in 2025 (Ubuntu 20.04). Admins click **Upgrade Broker version** and expect the latest version. The company has Syslog and NetFlow sources with fixed destination IPs.

A. The upgrade will succeed after a reboot
B. Install a new broker from the Debian 13 image, import the old broker's configuration, then give the new broker the old IP address
C. Delete the Syslog applet and recreate it on the same VM
D. Clone the old VM while powered on to keep state

**Correct answer: B** [V]
**Detailed explanation:** Images downloaded before 2026-02-22 (Ubuntu 20.04 or earlier) must be reinstalled with the new image (Debian 13). The standalone procedure: install new broker, import configuration (with shutdown of the old broker), and update sources, ideally by reusing the old IP.
**Why the other options are wrong:**
* **A:** In-place upgrade is not possible for these images.
* **C:** Does not change the underlying OS.
* **D:** Cloning or snapshotting a powered-on broker can cause unrecoverable malfunctions during initial setup; not the documented method.
**Related objective:** 1.4.2
**Documentation reference:** *Upgrade Broker VM*; *Standalone Broker VM* (migration)

---

## Objective 1.4.1 Agents

### D1-M11. Package decisions
**Scenario:** An admin created a Linux Standalone installation package as **Standard** and now wants a **Cloud Optimized** agent for the same package.

A. Edit the package and switch the agent type
B. Switch the global agent setting
C. Change the profile in the Agent Settings
D. Create a new package selecting Cloud Optimized (agent 9.4 or later)

**Correct answer: D** [V]
**Detailed explanation:** The agent type cannot be changed after the package is created. Cloud Optimized is shown for Linux and requires agent 9.4 or later.
**Why the other options are wrong:**
* **A:** Type is fixed once created.
* **B:** No global toggle for agent type.
* **C:** Profiles control behaviour, not installed agent type.
**Related objective:** 1.4.1
**Documentation reference:** *Create an agent installation package*

---

## Objective 1.4.2 Broker VM

### D1-M12. Enabling caching
**Scenario:** An admin sets the Local Agent Settings **Caching** to Enabled and the setting is refused. The broker has 8 cores and 1024 GB.

A. Upload a signed SSL server certificate and key, and set the broker FQDN (also in local DNS)
B. Switch the broker to SOCKS5 proxy
C. Enable SSH
D. Reduce the disk

**Correct answer: A** [V]
**Detailed explanation:** Caching can be enabled only after uploading a signed SSL server certificate and key and setting the FQDN. The agent then needs the broker as a download source in its Agent Settings profile.
**Why the other options are wrong:**
* **B:** Proxy type is unrelated to caching.
* **C:** SSH is for administration.
* **D:** More, not less, disk is needed.
**Related objective:** 1.4.2 / 1.4.1
**Documentation reference:** *Activate Local Agent Settings*

---

## Objective 1.4.3 Engine

### D1-M13. Proxy for the upgrade
**Scenario:** A Shell-installed engine behind a corporate proxy runs fine after `d1.conf` proxy keys were added. The first upgrade from the Engines page fails.

A. Reinstall with the DEB package
B. Set `https_proxy` in `upgrade.conf` (even for an `http://` proxy address)
C. Replace `d1.cert.pem`
D. Change `LogLevel` to debug

**Correct answer: B** [V]
**Detailed explanation:** The upgrade reads `upgrade.conf` (`/usr/local/demisto/upgrade.conf`, or per-engine folder). The variable name `https_proxy` is case sensitive; other proxy variables are ignored. Without it the upgrade can fail behind a proxy.
**Why the other options are wrong:**
* **A:** DEB engines cannot be upgraded from the UI at all.
* **C:** Certificates are unrelated.
* **D:** Debug logging helps diagnosis but does not fix the failure.
**Related objective:** 1.4.3
**Documentation reference:** *Upgrade an engine*; *Configure the engine to use a web proxy*

---

## Objective 1.5 Configure user roles, permissions, and access controls

### D1-M14. Role selection for deployment staff
**Scenario:** The IT operations team must roll out agents, manage endpoint groups and configure Broker VMs, but must not triage cases or manage detection rules.

A. Investigator
B. Privileged Security Admin
C. Deployment Admin
D. Viewer

**Correct answer: C** [V]
**Detailed explanation:** Deployment Admin is the focused infrastructure role: endpoints, installations and Broker VM configuration, excluding security operations capabilities. Privileged Security Admin is far broader; Investigator and Viewer cannot deploy.
**Why the other options are wrong:**
* **A:** Triage role, no deployment.
* **B:** Excessive privilege.
* **D:** Read-only.
**Related objective:** 1.5
**Documentation reference:** *Set up users, groups, and roles*

### D1-M15. SAML mapping not working
**Scenario:** SSO login succeeds, but analysts receive only the minimal Default Role. The IdP group is `SOC-Tier2`; the tenant group's SAML Group Mapping field contains `soc-tier2`.

A. Create the group in Cortex Gateway so it is shared
B. Increase the session timeout
C. Assign the Cortex User role in the CSP
D. Correct the mapping so the group name matches the IdP exactly, including case

**Correct answer: D** [V]
**Detailed explanation:** SAML group strings are case sensitive; a mismatch means users do not inherit the group role. Only tenant-created groups support SAML mapping. SSO users do not need the CSP Cortex User role.
**Why the other options are wrong:**
* **A:** Gateway groups do not support SAML group mapping.
* **B:** Session length is unrelated.
* **C:** SSO users do not need it.
**Related objective:** 1.5
**Documentation reference:** *Manage Cortex XSIAM user groups*; *Authenticate users using SSO*
