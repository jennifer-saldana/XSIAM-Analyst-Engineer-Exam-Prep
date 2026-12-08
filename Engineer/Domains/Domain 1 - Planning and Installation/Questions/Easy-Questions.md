[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](Easy-Questions.md)

# Domain 1 Easy Questions (20): Planning and Installation

Original practice items, not official exam questions. Tags: [V] verified on a docs page fetched for this build (snapshot 2026-12-08); [K] product knowledge to confirm. Correct-answer letters are mixed. Banks: [Easy](Easy-Questions.md) | [Medium](Medium-Questions.md) | [Hard](Hard-Questions.md).

Doc base: `https://cortex-docs.paloaltonetworks.com/cortex-xsiam/`

---

## Objective 1.1 Evaluate the existing IT infrastructure and security posture

### D1-E01. Core capabilities
Which set of capabilities does the Cortex XSIAM architecture combine on the Cortex Extended Data Lake (XDL)?

A. SIEM and SOAR only
B. EDR and NDR only
C. SIEM, EDR/XDR, CDR, NDR and SOAR
D. SIEM, firewall management and VPN

**Correct answer: C** [V]
**Explanation:** The architecture page lists SIEM, EDR/XDR, CDR (including Cloud Posture and Cloud Runtime Security), NDR and SOAR as core capabilities, all on XDL. The other options leave out components or add products that are not part of the platform definition.
**Related objective:** 1.1
**Documentation reference:** *Cortex XSIAM architecture*, `learn-about-cortex-xsiam/get-started-cortex-xsiam/cortex-xsiam-architecture.md`

### D1-E02. Region alignment
You plan to stream data from a Strata Logging Service instance into XSIAM. Which statement is correct?

A. The Strata Logging Service instance must be in the same region as the XSIAM tenant
B. Any region works because data is replicated globally
C. It must be in the United States regardless of tenant region
D. Region does not matter if you use a Broker VM

**Correct answer: A** [V]
**Explanation:** Both the architecture page and *Plan and prepare* state that a Strata Logging Service instance must reside in the same region as the tenant. The Cloud Identity Engine has the same rule.
**Related objective:** 1.1
**Documentation reference:** *Plan and prepare*, `onboard-cortex-xsiam/plan-and-prepare.md`

---

## Objective 1.2 Evaluate deployment requirements, objectives, and resources

### D1-E03. Planning actions
Which of the following is one of the actions listed in *Plan and prepare* before you get started?

A. Pre-install the engine on every endpoint
B. Determine the required log storage
C. Disable all default roles
D. Select the Broker VM hypervisor vendor for the tenant

**Correct answer: B** [V]
**Explanation:** The page lists: determine log storage, determine deployment region, review licence and add-ons, plan the agent deployment, consider data sources, consider roles and permissions. Engines are not installed on endpoints, and default roles are the recommended starting point.
**Related objective:** 1.2
**Documentation reference:** *Plan and prepare*, `onboard-cortex-xsiam/plan-and-prepare.md`

---

## Objective 1.2.1 Hardware

### D1-E04. Broker VM minimum
What is the standard minimum hardware for a Broker VM?

A. 2 cores, 4 GB RAM, 100 GB disk
B. 8 cores, 16 GB RAM, 1024 GB disk
C. 4 cores, 8 GB RAM, 512 GB disk
D. 16 cores, 32 GB RAM, 100 GB disk

**Correct answer: C** [V]
**Explanation:** Standard installation is 4 cores, 8 GB RAM, 512 GB disk (thin provisioned). B is the caching profile (8 cores, 1024 GB), D resembles the production engine.
**Related objective:** 1.2.1
**Documentation reference:** *Set up and configure Broker VM*, `configure-cortex-xsiam/data-management/broker-vm/set-up-and-configure-broker-vm.md`

### D1-E05. Production engine sizing
What is the production minimum for an engine host?

A. 16 CPU cores, 32 GB RAM, 100 GB storage, x86_64 only
B. 8 CPU cores, 16 GB RAM, 100 GB storage, ARM or x86_64
C. 4 CPU cores, 8 GB RAM, 512 GB storage, x86_64 only
D. 32 CPU cores, 64 GB RAM, 500 GB storage, x86_64 only

**Correct answer: A** [V]
**Explanation:** Production minimum is 16/32/100 and x86_64 only. Development is 8 cores/16 GB. If the disk is partitioned, 50 GB for `/var` is recommended.
**Related objective:** 1.2.1
**Documentation reference:** *Engine requirements*, `configure-cortex-xsiam/engines/engine-requirements.md`

---

## Objective 1.2.2 Software

### D1-E06. Image for VMware
Which Broker VM image type do you download for VMware ESXi 6.5 or later?

A. VHD
B. QCOW2
C. VMDK
D. OVA

**Correct answer: D** [V]
**Explanation:** ESXi uses OVA. QCOW2 is for KVM, Alibaba and Nutanix; VMDK for AWS and GCP; VHD for Azure and Hyper-V.
**Related objective:** 1.2.2
**Documentation reference:** *Set up and configure Broker VM*, `configure-cortex-xsiam/data-management/broker-vm/set-up-and-configure-broker-vm.md`

### D1-E07. Amazon Linux 2 engine
Which installer type does the documentation specify for an engine on Amazon Linux 2?

A. Shell
B. ZIP
C. DEB
D. RPM

**Correct answer: B** [V]
**Explanation:** ZIP is the type for Amazon Linux 2. Shell is for general Linux, DEB for Ubuntu, RPM for RHEL. Amazon Linux 2 engines also must not use **Upgrade Engine**.
**Related objective:** 1.2.2
**Documentation reference:** *Install an engine*, `configure-cortex-xsiam/engines/install-an-engine.md`

---

## Objective 1.2.3 Data sources

### D1-E08. Priority content
According to the onboarding checklist, which content should you configure first with the Data Sources Onboarding wizard?

A. Weekly scheduled reports
B. Marketplace playbooks only
C. Developer tenant clones
D. Network security data, such as Palo Alto Networks NGFWs, and identity data

**Correct answer: D** [V]
**Explanation:** Priority content is network security data and identity/user data (Cloud Identity Engine). Cloud audit logs and a threat intelligence feed are the "highly recommended" next tier.
**Related objective:** 1.2.3
**Documentation reference:** *Cortex XSIAM onboarding checklist*, `onboard-cortex-xsiam/deployment-steps/cortex-xsiam-onboarding-checklist.md`

---

## Objective 1.2.4 Integrations

### D1-E09. Reaching on-prem targets
An integration must query an internal Active Directory server that the tenant cannot reach. Where should the integration instance run?

A. On an engine, selected in the instance's Run on setting
B. On the tenant, with a public DNS record for the AD server
C. On the endpoint's Cortex XDR agent
D. Inside the Broker VM Syslog applet

**Correct answer: A** [V]
**Explanation:** An engine is a proxy application on a remote machine that runs integrations and returns results to the tenant. The Broker VM collects data; it does not run integration instances.
**Related objective:** 1.2.4
**Documentation reference:** *What is an engine?*, `configure-cortex-xsiam/engines/what-is-an-engine.md`; *Use an engine in an integration*

---

## Objective 1.3 Identify communication requirements

### D1-E10. Direction of agent traffic
How must the firewall allow Cortex XDR agent communication to the tenant?

A. Inbound from the internet to each endpoint
B. Bidirectional on all ports
C. Outbound from the agent to the tenant; it does not need to be bidirectional
D. Only through a site-to-site VPN

**Correct answer: C** [V]
**Explanation:** The required-resources page says to enable access from the agent to the tenant (outbound) and that the traffic does not need to be bidirectional.
**Related objective:** 1.3
**Documentation reference:** *Enable access to required PANW resources*, `onboard-cortex-xsiam/deployment-steps/activate-cortex-xsiam/enable-access-to-required-panw-resources.md`

### D1-E11. Engine endpoint
Which URL pattern does an engine use to connect to the tenant?

A. `https://distributions.traps.paloaltonetworks.com`
B. `wss://api-<tenant>.xdr.<region>.paloaltonetworks.com/xsoar/d1ws`
C. `udp://time.google.com:123`
D. `https://br-<tenant>.xdr.<region>.paloaltonetworks.com:4443`

**Correct answer: B** [V]
**Explanation:** The engine endpoint is the `api-` host with the `/xsoar/d1ws` path over WebSocket Secure, port 443 by default and configurable. A is agent registration, C is NTP, D mixes the broker service FQDN with the broker console port.
**Related objective:** 1.3
**Documentation reference:** *Engine requirements*, `configure-cortex-xsiam/engines/engine-requirements.md`

### D1-E12. App-IDs
Which pair of PAN-OS App-IDs simplifies firewall policy for Cortex XDR agent traffic?

A. ssl and web-browsing
B. paloalto-updates and paloalto-wildfire-cloud
C. dns and ntp
D. cortex-xdr and traps-management-service

**Correct answer: D** [V]
**Explanation:** The page names `cortex-xdr` and `traps-management-service` as example App-IDs. A dash in the App-ID column means you must allow by IP and port.
**Related objective:** 1.3
**Documentation reference:** *Enable access to required PANW resources*

---

## Objective 1.4 Install and configure XSIAM components

### D1-E13. Which component?
Which component is a proxy server application installed on a remote machine so playbooks, scripts and integrations can run there?

A. Engine
B. Broker VM
C. Cortex XDR agent
D. XDR Collector

**Correct answer: A** [V]
**Explanation:** That is the definition of an engine. The Broker VM is a gateway for data collection and agent proxying.
**Related objective:** 1.4
**Documentation reference:** *What is an engine?*

---

## Objective 1.4.1 Agents

### D1-E14. Creating an installer
Where do you create a Cortex XDR agent installation package?

A. Settings > Configurations > Data Broker > Engines
B. Settings > Configurations > Access Management > Roles
C. Inventory > Endpoints > Agent Installations > Create installer
D. Dashboards & Reports > Reports

**Correct answer: C** [V]
**Explanation:** The procedure starts at Inventory > Endpoints > Agent Installations and **Create installer**.
**Related objective:** 1.4.1
**Documentation reference:** *Create an agent installation package*, `onboard-cortex-xsiam/deployment-steps/install-cortex-xdr-agents/create-an-agent-installation-package.md`

### D1-E15. Pilot size
How many endpoints does the documented phased plan recommend for the first pilot?

A. 1,000 to 5,000
B. 3 to 10
C. 50 to 100
D. All endpoints in one site

**Correct answer: B** [V]
**Explanation:** Step 3 of *Plan your agent deployment* is a one-week pilot on 3 to 10 endpoints. After two more weeks of gradual expansion you can have up to 100 endpoints.
**Related objective:** 1.4.1
**Documentation reference:** *Plan your agent deployment*, `onboard-cortex-xsiam/plan-and-prepare/plan-your-agent-deployment.md`

---

## Objective 1.4.2 Broker VM

### D1-E16. Registration token
How long is a Broker VM registration token valid?

A. 1 hour
B. 7 days
C. 30 days
D. 24 hours

**Correct answer: D** [V]
**Explanation:** The token generated with **Add Broker > Generate Token** is valid for 24 hours, and a new one is generated each time you select Generate Token.
**Related objective:** 1.4.2
**Documentation reference:** *Set up and configure Broker VM*

### D1-E17. Broker web console
For Broker VM version 19.x and later, which port serves the Broker VM web console?

A. TCP 4443
B. TCP 443 only
C. TCP 22
D. UDP 123

**Correct answer: A** [V]
**Explanation:** From 19.x the console is at `https://<broker>:4443`. UDP 123 is NTP. Port 22 would be SSH, which is optional and disabled unless needed.
**Related objective:** 1.4.2
**Documentation reference:** *Set up and configure Broker VM*

---

## Objective 1.4.3 Engine

### D1-E18. Upgrading engines
Which engines can be upgraded with **Upgrade Engine** on the Engines page?

A. All engines regardless of installer
B. Only RPM engines
C. Only engines installed with the Shell installer
D. Only ZIP engines

**Correct answer: C** [V]
**Explanation:** The upgrade option applies only to Shell installations. For other install methods remove the engine and install again.
**Related objective:** 1.4.3
**Documentation reference:** *Upgrade an engine*, `configure-cortex-xsiam/engines/upgrade-an-engine.md`; *Manage engines*

---

## Objective 1.5 Configure user roles, permissions, and access controls

### D1-E19. RBAC and SBAC
Which statement best distinguishes RBAC from SBAC?

A. RBAC controls what a role can do; SBAC limits which data is shown within those areas
B. RBAC limits which data is shown; SBAC controls what actions a role can do
C. They are two names for the same feature
D. SBAC replaces RBAC when enabled

**Correct answer: A** [V]
**Explanation:** RBAC defines components and actions; SBAC refines it with scopes (Assets, Cases and Issues, Endpoints, Dataset Rows). SBAC is disabled by default and works in combination with RBAC.
**Related objective:** 1.5
**Documentation reference:** *Manage user scope*, `onboard-cortex-xsiam/post-deployment/manage-user-roles-and-access-management/manage-user-scope.md`

### D1-E20. Invisible CSP user
A new colleague was invited through the Customer Support Portal and accepted, but does not appear in the tenant Users list and cannot log in through CSP. What is missing?

A. A Cortex Gateway license
B. An Instance Administrator role in the tenant
C. An API key
D. The Cortex User role in the Customer Support Portal

**Correct answer: D** [V]
**Explanation:** Users created through the CSP must have the Cortex User role; otherwise they do not appear in user lists and cannot log in through the CSP (SSO-only users do not need it).
**Related objective:** 1.5
**Documentation reference:** *Authenticate users through the Customer Support Portal*, `onboard-cortex-xsiam/deployment-steps/set-up-authentication/authenticate-users-through-the-customer-support-portal.md`
