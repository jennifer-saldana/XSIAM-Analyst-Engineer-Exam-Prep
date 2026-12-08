[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Labs and Exercises: Domain 1, Planning and Installation

Nine safe labs. Rules for every lab: use a **lab or trial tenant**, not production; never disable TLS verification; use placeholders (`<TENANT>`, `<REGION>`, `<API_KEY>`) and keep real secrets in a password manager; do not use real customer data; prefer Red Hat (UBI) registry images and non-root/rootless containers; bind services to a specific interface address, never to all interfaces. Tags: **[V]** verified, **[K]** product knowledge.

| Lab | Objective | Time | Needs |
|---|---|---|---|
| 1 Readiness worksheet | 1.1, 1.2 | 45 min | Spreadsheet |
| 2 Firewall allowlist test | 1.3 | 45 min | Test host |
| 3 Broker VM registration | 1.4.2 | 90 min | Hypervisor |
| 4 HA cluster | 1.4.2 | 120 min | 3 broker VMs |
| 5 Engine install | 1.4.3 | 90 min | Linux VM |
| 6 Agent package and pilot | 1.4.1 | 90 min | 3 test endpoints |
| 7 Roles and groups | 1.5 | 60 min | Tenant admin |
| 8 SAML SSO | 1.5 | 90 min | IdP test tenant |
| 9 SBAC and API keys | 1.5 | 60 min | Tenant admin |

---

## Lab 1: Readiness assessment worksheet

**Objective:** 1.1, 1.2.1 to 1.2.4. **Config task:** [Task 1](Configuration-Tasks.md#task-1-readiness-and-planning-review).

**Goal:** produce a one-page plan for an imaginary 12,000-endpoint company.

**Steps**
1. Create a table with the six rows: storage, region, license and add-ons, agents, data sources, roles [V].
2. Compute agent bandwidth: 12,000 / 100,000 x 120 Mbps = 14.4 Mbps [V].
3. List five log sources; for each mark Agent, Broker VM applet, cloud connector or engine [V/K].
4. Choose Broker VM size and image for ESXi (OVA) and justify [V].
5. Write a four-phase rollout with dates [V].

**Verification:** a peer can read the sheet and say which firewall rules and which hardware to request.

**Cleanup:** none. **Safety:** no real company data.

**Expected outcome:** plan referencing the same-region rule for Strata Logging Service and Cloud Identity Engine [V].

---

## Lab 2: Firewall allowlist and connectivity test plan

**Objective:** 1.3. **Config task:** [Task 2](Configuration-Tasks.md#task-2-firewall-allowlist-for-components).

**Steps**
1. Write an FQDN table for your lab tenant using the prefixes `distributions`, `dc-`, `ch-`, `cc-`, `lrc-`, `api-`, `br-` [V].
2. From a Windows test host run `Test-NetConnection <FQDN> -Port 443` for each; on Linux `curl -sI https://<FQDN>` (verification on).
3. Record result, resolved IP region and whether SSL decryption is in the path.
4. Add an NTP check on UDP 123 [V].
5. Write the PAN-OS rule set in words: App-IDs `cortex-xdr`, `traps-management-service`, plus decryption exclusion [V].

**Verification:** all FQDNs reach TCP 443 and show a valid certificate chain. Any failure has a ticket-ready note.

**Cleanup:** none. **Safety:** do not paste raw IP lists into public places.

---

## Lab 3: Broker VM registration and applet check

**Objective:** 1.4.2. **Config task:** [Task 4](Configuration-Tasks.md#task-4-register-a-broker-vm-and-activate-an-applet).

**Steps**
1. Download the image for your hypervisor (OVA, VHD, VMDK or QCOW2) [V].
2. Create the VM with 4 cores / 8 GB / thin 512 GB disk [V].
3. Set the admin password: at least 12 characters, a capital, a special character [V].
4. Generate the token and register within 24 h [V].
5. Confirm Connected and open `https://<broker>:4443` [V].
6. Activate Syslog applet, bound to the broker's specific interface address and a chosen port, not a wildcard [K].
7. From a test sender send a harmless test message and look for it in the tenant.
8. Run the TUI Denied URLs check [V].
9. Read the applet status and run the `collection_auditing` query from [Troubleshooting](Troubleshooting.md).

**Verification:** broker Connected, applet green, test message visible.

**Cleanup:** disable applet, delete broker in tenant, remove VM. **Safety:** isolated lab VLAN.

---

## Lab 4: Broker VM HA cluster design and failover test

**Objective:** 1.4.2. **Config task:** [Task 5](Configuration-Tasks.md#task-5-broker-vm-ha-cluster).

**Steps**
1. Prerequisite: Lab 3 broker is v19+ and Connected [V].
2. Remove it as Download Source from any Agent Settings profile [V].
3. Draw a table of your applets: active/active, active/passive, unsupported [V].
4. Create the cluster, add two members.
5. Place a simple load balancer with health check HTTP `/health/` port 8088 expecting 200 OK [V].
6. Simulate failure (stop network on the active node) and observe notifications and tenant status [V].
7. Review rolling upgrade as the default [V].

**Verification:** traffic continues through remaining members; failover notice generated.

**Cleanup:** delete cluster and members. **Safety:** lab only.

**Question to answer:** why can Network Scanner not be placed in HA? [V]

---

## Lab 5: Engine installation and verification

**Objective:** 1.4.3. **Config task:** [Task 6](Configuration-Tasks.md#task-6-install-and-verify-an-engine).

**Steps**
1. Prepare a supported x86_64 Linux VM (dev size 8 CPU / 16 GB / 100 GB) with cron installed [V].
2. Create the engine in Settings > Configurations > Data Broker > Engines > Create New Engine; choose **Shell** [V].
3. Install as a non-root service user where the installer allows, or follow the generated instructions [K].
4. Prefer rootless Podman with Red Hat images [K].
5. Confirm Connected.
6. Run `systemctl status d1` and `tail /var/log/demisto/d1.log` [V].
7. Create a second engine and place both into a load-balancing group (see [Task 7](Configuration-Tasks.md#task-7-engine-load-balancing-group-and-run-on)) [V].
8. Set an integration instance Run on = group and test.

**Verification:** engines Connected; test passes; log shows no errors other than `d2ws` noise [V].

**Cleanup:** reassign Run on, remove engines, uninstall host service [V].

---

## Lab 6: Agent package, pilot group and global settings

**Objective:** 1.4.1. **Config task:** [Task 3](Configuration-Tasks.md#task-3-create-an-agent-package-and-run-a-pilot).

**Steps**
1. Create a Standard agent package for your test OS; note agent type cannot change later [V].
2. Set a strong uninstall password (15 to 64 characters), not `Password1` [V].
3. Create a static endpoint group for the 3 pilot hosts [V].
4. Review global settings: content bandwidth, parallel upgrades, license revocation, agent deletion; keep auto-upgrade off [V].
5. Install on pilot hosts, verify Connected and data.
6. Write the expansion criteria for moving to up to 100 endpoints [V].

**Verification:** three endpoints show Connected; events visible; criteria documented.

**Cleanup:** uninstall with the password; delete group and package. **Safety:** only on lab machines you own.

---

## Lab 7: Roles, user groups and least privilege

**Objective:** 1.5. **Config task:** [Task 8](Configuration-Tasks.md#task-8-create-a-custom-role-and-user-group).

**Steps**
1. Create two tenant-level groups: `LAB-Analysts` (Investigator) and `LAB-Viewers` (Viewer) [V].
2. Add test users; log in as each and compare menus.
3. Add one user to both groups; observe that rights combine to the highest [V].
4. Try to create a group in Cortex Gateway and note what it cannot do (SAML mapping, scoping) [V].

**Verification:** documented menu differences; combined user has the higher access.

**Cleanup:** delete groups and test users.

---

## Lab 8: SAML SSO and group mapping

**Objective:** 1.5. **Config task:** [Task 9](Configuration-Tasks.md#task-9-saml-sso-and-group-mapping).

**Steps**
1. Use a **test IdP tenant** (Okta developer or Entra test) [K].
2. Configure SAML on the tenant with Instance Administrator or Account Admin; only one SSO config per tenant [V].
3. Set Default Role to the least-privileged role [V].
4. Create IdP groups with distinct case, for example `Lab-SOC` and `lab-soc`; map exactly one and test both [V].
5. Test with a non-admin account; keep CSP login as fallback [K].

**Verification:** mapped user receives the mapped role; the wrongly-cased group does not.

**Cleanup:** disable SSO, delete test IdP app.

---

## Lab 9: SBAC scopes and API key hygiene

**Objective:** 1.5. **Config task:** [Task 10](Configuration-Tasks.md#task-10-sbac-scopes) and [Task 11](Configuration-Tasks.md#task-11-api-keys).

**Steps**
1. Create two asset groups and a scoped user group for each [V].
2. Assign scopes to groups **before** enabling SBAC; keep one full-scope admin group [V].
3. Enable SBAC in Settings > Configurations > General > Server Settings [V].
4. Verify scoped user sees only their data.
5. Create a Standard API key with a read-only role and an expiry; note the notifications at 1 week and 1 day [V].
6. Call a permitted endpoint (verify TLS, key as `<API_KEY>` from an environment variable) and an out-of-scope one; confirm 403 behaviour [V].
7. Delete the key.

**Verification:** scoped visibility works; key limited by role.

**Cleanup:** disable SBAC if lab tenant is shared; delete key.
