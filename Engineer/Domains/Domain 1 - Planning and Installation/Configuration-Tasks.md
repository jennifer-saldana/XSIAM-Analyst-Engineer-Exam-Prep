[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Configuration Tasks: Domain 1, Planning and Installation

Numbered procedures with prerequisites, steps, verification and rollback. Tags: **[V]** verified on a fetched page (snapshot 2026-12-08); **[K]** product knowledge, confirm in tenant. UI labels change between releases; the exam tests the sequence and the gotchas. Placeholders such as `<API_KEY>`, `<TENANT>` and `<REGION>` are never real values. Never disable TLS verification in production.

| Task | Objective |
|---|---|
| 1 Readiness and planning review | 1.1, 1.2 |
| 2 Firewall allowlist | 1.3 |
| 3 Agent package and pilot | 1.4.1 |
| 4 Broker VM registration and applet | 1.4.2 |
| 5 Broker VM HA cluster | 1.4.2 |
| 6 Install and verify an engine | 1.4.3 |
| 7 Engine load-balancing group and Run on | 1.4.3, 1.2.4 |
| 8 Custom role and user group | 1.5 |
| 9 SAML SSO and group mapping | 1.5 |
| 10 SBAC scopes | 1.5 |
| 11 API keys | 1.5 |

---

## Task 1: Readiness and planning review

**Objectives:** 1.1, 1.2, 1.2.1 to 1.2.4. **Lab:** [Lab 1](Labs-and-Exercises.md#lab-1-readiness-assessment-worksheet).

**Prerequisites:** license order details, an endpoint count by OS, a list of log sources, identity provider name, list of teams who need access.

**Steps**
1. Record the **region** for the tenant and confirm Strata Logging Service and Cloud Identity Engine will be in the same region [V].
2. Fill the six plan-and-prepare rows: storage, region, license and add-ons, agents, data sources, roles [V].
3. Estimate agent bandwidth at 120 Mbps per 100,000 agents (linear) [V].
4. Decide which sources need a **Broker VM** (syslog, NetFlow, WEC, Kafka, files, DB) and which need an **engine** (on-prem integrations) [V/K].
5. Pick the Broker VM image type for your hypervisor and size it (standard 4 cores / 8 GB / 512 GB) [V].
6. Draft the rollout plan: access services, pilot 3 to 10, expand to 100, complete rollout, refine [V].
7. Check the analytics prerequisite: >= 30 endpoints for >= 2 weeks, or cloud audit logs for 2 weeks [V].

**Verification:** every row has an owner, a number and a date. No component is planned without a network path (Task 2).

**Rollback:** none (paper exercise). Revisit before activation because region is not changeable afterwards [K].

---

## Task 2: Firewall allowlist for components

**Objective:** 1.3. **Lab:** [Lab 2](Labs-and-Exercises.md#lab-2-firewall-allowlist-and-connectivity-test-plan).

**Prerequisites:** tenant FQDN `<TENANT>.xdr.<REGION>.paloaltonetworks.com`, the regional egress, engine-outbound and inbound-source IP pages from the docs [V].

**Steps**
1. Build an FQDN list by prefix: `dc-`, `ch-`, `cc-`, `lrc-`, `api-`, `br-`, `distributions` for your tenant [V].
2. On Palo Alto Networks firewalls allow App-IDs `cortex-xdr` and `traps-management-service` [V].
3. Allow outbound NTP UDP 123 for time sync [V].
4. If using SSO, allow `identity.paloaltonetworks.com` and `login.paloaltonetworks.com` [V].
5. Add the Cortex FQDNs to the **SSL decryption exclusion** list (Device > Certificate Management on PAN-OS) [V].
6. If you restrict by IP rather than FQDN, copy the **region-specific** egress IP list from the docs at change time; do not rely on old copies [V].
7. If third parties push data to the tenant, allow the **inbound source IPs** on their side [V].
8. If users are restricted, configure Approved IP Ranges in Security Settings (also applies to engines) [V].

**Verification:** from a test host, resolve each FQDN and open TCP 443 (`Test-NetConnection <FQDN> -Port 443` on Windows; `curl -I https://<FQDN>` with verification on). Expect an HTTP response or TLS handshake, not a block page.

**Rollback:** remove the new rules; revert exclusion list changes in a change window.

---

## Task 3: Create an agent package and run a pilot

**Objective:** 1.4.1. **Lab:** [Lab 6](Labs-and-Exercises.md#lab-6-agent-package-pilot-group-and-global-settings).

**Prerequisites:** Task 2 complete; role permitting installation package creation (for example Deployment Admin or Instance Administrator); 3 to 10 pilot endpoints.

**Steps**
1. Choose the agent type: **Standard** or **Cloud Optimized** (Linux 9.4+). It cannot be changed after the package exists [V].
2. Create the installation package: pick platform and package type (Standalone is typical for hosts; other types for Kubernetes, Helm, CaaS, Tanzu, Amazon ECS EC2, Serverless). Name max 100 characters [V].
3. Set the **uninstall password** policy: default `Password1` must be changed; 15 to 64 characters [V].
4. Create a **static endpoint group** for pilot hosts (max 250 per static group) or a dynamic group [V].
5. In global agent settings, review content bandwidth (20 to 10,000 Mbps), parallel upgrades (max 2,000), license revocation (default 30 days) and agent deletion (default 180 days) [V].
6. Keep **auto-upgrade disabled** until the pilot passes; consider content delay up to 30 days [V].
7. Deploy the installer to pilot hosts with your software distribution tool [K].
8. Assign pilot endpoints to a separate profile, then extend in phases [V].

**Verification:** endpoints appear as Connected in the Endpoints list, data arrives, and no performance complaints after 1 week.

**Rollback:** uninstall using the uninstall password; delete the package and group; revert profile assignment.

---

## Task 4: Register a Broker VM and activate an applet

**Objective:** 1.4.2. **Lab:** [Lab 3](Labs-and-Exercises.md#lab-3-broker-vm-registration-and-applet-check).

**Prerequisites:** hypervisor capacity (4 cores, 8 GB, 512 GB thin), correct image for the platform (OVA, VHD, VMDK, QCOW2), network path to `br-` FQDN and API FQDNs [V].

**Steps**
1. In the tenant download the Broker VM image for your platform. Never reuse an image downloaded before 2026-02-22 [V].
2. Import and boot the VM. Open the console and set the network; the admin password must be min 12 characters with a capital and a special character [V].
3. Generate the **registration token** in the tenant (valid 24 h) and enter it in the VM [V].
4. Confirm the broker shows **Connected** in Settings > Configurations > Data Broker > Broker VMs [V].
5. Open the web console `https://<broker>:4443` (v19+) for management [V].
6. Activate an applet (for example Syslog or Local Agent Settings) via right-click > Configure on the broker [K/V].
7. If the internal subnet clashes with your network, change it from the default `172.17.0.1/16` (range /8 to /24, needs v14.0.42+) [V].
8. For SSH, assign Instance Administrator, use the admin user and a public key [V].
9. If you replace certificates, use **SHA256** certificates only [V].

**Verification:** status Connected; applet status green; incoming events appear in the matching dataset; notifications for disk > 90% and connectivity are enabled [V].

**Rollback:** disable the applet; delete the broker in the tenant; remove the VM. If disconnected > 30 days, re-register [V].

---

## Task 5: Broker VM HA cluster

**Objective:** 1.4.2. **Lab:** [Lab 4](Labs-and-Exercises.md#lab-4-broker-vm-ha-cluster-design-and-failover-test).

**Prerequisites:** existing Broker VM v19+ in **Connected** state; two or more additional brokers of the same size; load balancer for active/active applets; each applet's HA mode known [V].

**Steps**
1. **Remove the broker as Download Source** from any Agent Settings profiles first [V].
2. Create the cluster from the existing broker, then add member brokers [V].
3. For active/active applets (Syslog, NetFlow, WEC, Local Agent Settings) place a load balancer in front; health check HTTP `/health/` on port 8088 expecting 200 OK [V].
4. For active/passive applets (Kafka, Network Mapper, CSV, FTP, Files and Folders, DB) rely on cluster failover [V].
5. Do **not** plan HA for Network Scanner, DSPM Fileshare or Transporter; Registry Scanner appears in both lists in the docs, so confirm in your tenant [V].
6. Re-add the cluster (not an individual broker) as Download Source in the profile if caching [K].
7. Leave **rolling upgrade** as the upgrade mode [V].

**Verification:** stop the active member; failover occurs when CPU or memory > 95% for 10 min, disk full or tenant connectivity lost (simulate disconnect) [V]. Check the failover notification and the `collection_auditing` query in [Troubleshooting](Troubleshooting.md).

**Rollback:** remove members, delete the cluster, return the original broker to standalone [K].

---

## Task 6: Install and verify an engine

**Objective:** 1.4.3. **Lab:** [Lab 5](Labs-and-Exercises.md#lab-5-engine-installation-and-verification).

**Prerequisites:** x86_64 Linux host meeting 16 CPU / 32 GB / 100 GB (production) or 8 / 16 / 100 (dev); supported OS; cron installed; Docker or Podman for Python/PowerShell integrations; outbound 443 to `api-<TENANT>.xdr.<REGION>.paloaltonetworks.com` [V].

**Steps**
1. In the tenant go to Settings > Configurations > Data Broker > Engines > Create New Engine [V].
2. Choose the installer. Prefer **Shell** (supports UI upgrade, config edit, multi-engine, auto Docker/Podman). DEB for Ubuntu, RPM for RHEL, ZIP for Amazon Linux 2 [V].
3. Download the installer and transfer to the host; run with sufficient privileges using the generated script [K].
4. If a proxy is needed, set proxy keys in `d1.conf` (`/usr/local/demisto`) and `https_proxy` in `upgrade.conf` (case-sensitive) [V].
5. Prefer Red Hat (UBI) based container images and rootless Podman where possible [K].
6. Wait for status **Connected** on the Engines page [V].

**Verification:** `systemctl status d1`; `tail /var/log/demisto/d1.log`; messages mentioning `d2ws` are ignorable; installation errors in `/tmp/demisto_install.log` [V].

**Rollback:** remove the engine in the UI (first reassign any instance "Run on" values), then uninstall the service on the host [V/K].

---

## Task 7: Engine load-balancing group and Run on

**Objectives:** 1.4.3, 1.2.4.

**Prerequisites:** two or more connected engines.

**Steps**
1. Create a load-balancing group and add the engines [V].
2. Do **not** attach long-running integrations to the group [V].
3. On the integration instance set **Run on** to the group (or a single engine) [V].
4. Remember an engine in a group cannot be used individually [V].

**Verification:** Test button on the integration succeeds; executions spread across engines [K].

**Rollback:** change Run on back to the tenant or a single engine **before** removing engines; the group is deleted automatically when its last engine is removed [V].

---

## Task 8: Create a custom role and user group

**Objective:** 1.5. **Lab:** [Lab 7](Labs-and-Exercises.md#lab-7-roles-user-groups-and-least-privilege).

**Prerequisites:** Account Admin or Instance Administrator (Access Management permission) [V].

**Steps**
1. Start from a **predefined role** that is closest to the need (Investigator, Responder, Viewer, Scoped Agent Admin and so on) and clone it into a custom role if needed [V].
2. Create a **tenant-level user group** (tenant-level management is recommended; Gateway groups do not support SAML mapping or scoping) [V].
3. Assign one role to the group (a group has one role); nest groups if needed [V].
4. Add users or map an IdP group (Task 9) [V].
5. Avoid assigning roles directly to users [K].

**Verification:** log in as a test user and confirm only the expected menus appear; remember roles combine to the highest access [V].

**Rollback:** remove the user from the group or delete the group; access reverts to remaining groups.

---

## Task 9: SAML SSO and group mapping

**Objective:** 1.5. **Lab:** [Lab 8](Labs-and-Exercises.md#lab-8-saml-sso-and-group-mapping).

**Prerequisites:** Instance Administrator or Account Admin; IdP (Okta or Entra ID) admin access [V]. Only one SSO configuration per tenant [V].

**Steps**
1. In the IdP create the SAML app using the values shown by the tenant's SSO page [V/K].
2. In the tenant SSO setup upload IdP metadata or enter values; keep TLS verification on [V].
3. Set a **Default Role** with least privilege for JIT provisioning [V].
4. Create SAML **Group Mapping** with exact, case-sensitive IdP group names [V].
5. Test with a non-admin user before enforcing for everyone [K].
6. Keep at least one break-glass path (CSP login) while testing [K].

**Verification:** test user lands with the mapped role; unmapped user receives only the Default Role.

**Rollback:** disable SSO, return to CSP authentication. Account for SSO user removal settings (30 to 180 days, default 180) [V].

---

## Task 10: SBAC scopes

**Objective:** 1.5. **Lab:** [Lab 9](Labs-and-Exercises.md#lab-9-sbac-scopes-and-api-key-hygiene).

**Prerequisites:** Task 8; groups defined; decide scope types: Assets, Cases and Issues, Endpoints, Dataset Rows [V].

**Steps**
1. Assign scopes to groups **before** enabling SBAC [V].
2. Ensure at least one admin group keeps full access to all cases, issues and assets [V].
3. Enable SBAC in Settings > Configurations > General > Server Settings (off by default) [V].
4. Consider Access Context Switching for users in multiple groups; request enablement from support first [V].

**Verification:** scoped test user sees only own assets and cases.

**Rollback:** disable SBAC in Server Settings; scopes remain defined.

---

## Task 11: API keys

**Objective:** 1.5.

**Prerequisites:** role with permission to create keys.

**Steps**
1. Choose **Standard** or **Advanced** key type [V].
2. Assign a **least-privilege role** (a role with Credentials = None returns 403) [V].
3. Set an expiration; notifications arrive 1 week and 1 day before expiry [V].
4. Store the key in a secrets manager; reference as `<API_KEY>` in scripts [K].

**Verification:** a read-only call with the key returns 200; an out-of-scope call returns 403.

**Rollback:** delete the key; create a replacement before expiry.
