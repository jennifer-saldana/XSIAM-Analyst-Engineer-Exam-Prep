[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Final Review Sheet: Domain 1, Planning and Installation (22%)

Tags: **[V]** verified (snapshot 2026-12-08), **[K]** product knowledge.

## Top 25 facts

1. XSIAM = SIEM + EDR/XDR + CDR + NDR + SOAR on the Cortex Extended Data Lake. [V]
2. Strata Logging Service and Cloud Identity Engine must be in the tenant's region. [V]
3. Retention defaults: 31 days data, 186 days cases and issues, 365 days audit. [V]
4. Analytics needs >= 30 endpoints for >= 2 weeks (or cloud audit logs 2 weeks). [V]
5. Agent bandwidth: 120 Mbps per 100,000 agents. [V]
6. Rollout: pilot 3 to 10, expand to 100, full rollout, refine. [V]
7. Broker standard 4 cores / 8 GB / 512 GB; caching 8 cores / 1024 GB. [V]
8. Engine production 16 / 32 / 100; dev 8 / 16 / 100; x86_64. [V]
9. Broker images: OVA (ESXi 6.5+), VHD (Azure, Hyper-V), VMDK (AWS, GCP), QCOW2 (Alibaba, KVM, AHV). [V]
10. Images downloaded before 2026-02-22 need the Debian 13 image. [V]
11. FQDN prefixes: `dc-`, `ch-`, `cc-`, `lrc-`, `api-`, `br-`, `distributions`. [V]
12. App-IDs `cortex-xdr`, `traps-management-service`; NTP UDP 123. [V]
13. All component traffic is outbound; add Cortex FQDNs to SSL decryption exclusion. [V]
14. Agent type fixed at creation; uninstall default `Password1` must be changed (15 to 64 chars). [V]
15. Static group max 250; revocation 30 days; deletion 180 days. [V]
16. Broker token valid 24 h; re-register after 30 days disconnected. [V]
17. Broker console `https://<broker>:4443`; password min 12 chars. [V]
18. Local Agent Settings: 28,000 / 50,000 proxy, 10,000 caching. [V]
19. HA active/active: Syslog, NetFlow, WEC, Local Agent Settings; health check `/health/` port 8088. [V]
20. Cluster creation: remove Download Source first; v19+, Connected. [V]
21. Engine: Shell installer supports UI upgrade and config edit; CentOS unsupported. [V]
22. Engine proxy: `d1.conf`; also `https_proxy` in `upgrade.conf`. [V]
23. RBAC = do, SBAC = see; four scopes; assign scopes before enabling SBAC. [V]
24. Gateway groups: no SAML mapping or scoping. SAML names case-sensitive. [V]
25. API keys: role with Credentials = None gives 403; expiry notices at 1 week and 1 day. [V]

## Top 10 traps

1. Enabling SBAC before assigning scopes.
2. Using a Gateway group for SAML mapping.
3. Forgetting `upgrade.conf` proxy for the engine.
4. Planning Network Scanner, DSPM Fileshare or Transporter in HA.
5. Cluster before removing Download Source.
6. Keeping `Password1`.
7. Expecting Analytics results before 30 endpoints / 2 weeks.
8. Treating CIE as user provisioning.
9. Assuming tenant can connect inbound to engine or broker.
10. Choosing Standard agent and hoping to change type later.

## Confused concepts

| A | B | Difference |
|---|---|---|
| RBAC | SBAC | Do vs see |
| Broker VM | Engine | Collect/proxy/cache vs run integrations |
| Proxy | Caching | 28,000/50,000 vs 10,000 with cert and Download Source |
| Active/active | Active/passive | Load balancer vs failover |
| CSP login | SSO | Cortex User role vs SAML |
| CIE | SSO | Group sync vs authentication |
| Token (24 h) | Re-registration (30 days) | Setup vs reconnect |

## Cram sheet

* **FQDN:** dc data, ch heartbeat, cc verdict, lrc Live Terminal, api API/engine, br broker, distributions registration.
* **Numbers:** 3-10-100 pilot; 4-8-512 broker; 16-32-100 engine; 28-50-10 capacities; 31-186-365 retention; 24 h token; 30 days re-register; 8088 health; 4443 console; 123 NTP.
* **Order:** scopes then SBAC; remove Download Source then cluster; pilot then expand; plan region then activate.
* **Never:** disable TLS verification; hard-code secrets; bind to all interfaces.
* Practice: [Easy](Questions/Easy-Questions.md), [Medium](Questions/Medium-Questions.md), [Hard](Questions/Hard-Questions.md), [Knowledge-Check](Knowledge-Check.md), [Flashcards](Flashcards.md).
