[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Knowledge Check: Domain 1, Planning and Installation

Ten mixed checks. Answer first, then use the key at the bottom. Tags: **[V]** verified, **[K]** product knowledge.

Practice banks: [Easy](Questions/Easy-Questions.md) | [Medium](Questions/Medium-Questions.md) | [Hard](Questions/Hard-Questions.md)

---

**1 (1.1).** A customer wants Analytics detections after one week with 10 agents. What do you tell them?
A. Analytics works immediately
B. Analytics needs logs from at least 30 endpoints for at least 2 weeks, or cloud audit logs for 2 weeks
C. Analytics needs a Broker VM
D. Analytics needs an engine

**2 (1.2.1).** Which is the standard Broker VM size?
A. 2 cores / 4 GB / 100 GB
B. 4 cores / 8 GB / 512 GB thin
C. 8 cores / 1024 GB
D. 16 cores / 32 GB / 100 GB

**3 (1.2.2).** A Broker VM image was downloaded in 2025 (Ubuntu 20.04). What is required before using the latest Broker VM version?
A. In-place upgrade
B. Replace with the Debian 13 image, import config, move the IP
C. Nothing
D. Reboot only

**4 (1.2.3/1.2.4).** On-prem ITSM must be reached by a playbook with no inbound firewall rules. Choose the component.
A. Broker VM Syslog applet
B. Engine
C. Agent
D. Cloud Identity Engine

**5 (1.3).** Which FQDN prefix carries EDR data from the agent?
A. `ch-`
B. `cc-`
C. `dc-`
D. `lrc-`

**6 (1.4.1).** The first agent package was created as Standard but Cloud Optimized is needed. What now?
A. Edit the package
B. Change the global setting
C. Create a new package; agent type cannot be changed after creation
D. Use the uninstall password

**7 (1.4.2).** You want to convert a Broker VM into an HA cluster. What first?
A. Reboot
B. Remove it as Download Source from Agent Settings profiles
C. Delete all applets
D. Disable TLS verification

**8 (1.4.3).** Engine upgrade fails behind a proxy. Which change is MOST likely needed?
A. Edit `upgrade_engine.sh`
B. Add `https_proxy` (case-sensitive) to `upgrade.conf`
C. Switch to CentOS
D. Use a different tenant

**9 (1.5).** After enabling SBAC users see nothing. Most likely cause?
A. Scopes were not assigned before enabling SBAC
B. License expired
C. Broker down
D. Engine down

**10 (1.5).** SAML users land with the Default Role instead of the mapped role. Which check is MOST likely to fix it?
A. Gateway group mapping
B. Exact, case-sensitive IdP group names in the tenant-level SAML Group Mapping
C. Increase session timeout
D. Change the broker password

---

## Answers

1. **B** [V] Onboarding checklist step 4.
2. **B** [V] A is wrong; C is caching size; D is engine production size.
3. **B** [V] In-place upgrade not possible for old images.
4. **B** [V] Engine connects outbound and runs integrations on-prem.
5. **C** [V] `ch-` heartbeat, `cc-` verdict, `lrc-` Live Terminal.
6. **C** [V]
7. **B** [V] Required for cluster creation from an existing broker (v19+, Connected).
8. **B** [V] Script edits are reset after upgrade.
9. **A** [V]
10. **B** [V] Gateway groups do not support SAML mapping.
