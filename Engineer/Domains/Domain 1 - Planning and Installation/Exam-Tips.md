[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Exam Tips: Domain 1, Planning and Installation

Tags: **[V]** verified, **[K]** product knowledge. Domain 1 is 22% of the exam.

## 1. Keyword heuristics

| Keyword in question | Think | Tag |
|---|---|---|
| "Run integration on-prem", "no inbound rules" | Engine, outbound `wss` 443 | [V] |
| "Syslog", "NetFlow", "WEC" collector | Broker VM applet | [V] |
| "Remote sites, slow WAN, agent downloads" | Local Agent Settings caching | [V] |
| "Cluster", "no data loss" | HA; check applet type | [V] |
| "What users can see" | SBAC | [V] |
| "What users can do" | RBAC role | [V] |
| "Region visibility" | Scopes | [V] |
| "Group name mismatch" | Case-sensitive SAML mapping | [V] |
| "Analytics not working yet" | 30 endpoints, 2 weeks | [V] |
| "Cannot change after creation" | Agent type | [V] |
| "Upgrade from UI" | Shell engine installer | [V] |
| "Old Broker VM image" | Replace with Debian 13 image | [V] |
| "Per 100,000 agents" | 120 Mbps | [V] |

## 2. Elimination tactics

1. Reject any answer that has the tenant connecting **inbound** to your hosts.
2. Reject answers that disable TLS verification or certificate validation.
3. Reject direct per-user role assignment when groups are available.
4. Reject "big bang" agent rollouts; pilot first.
5. If two answers are plausible, prefer the one respecting least privilege and documented defaults.
6. Watch for Gateway-group answers that need SAML mapping or scoping: they fail.

## 3. Traps

| Trap | Reality | Tag |
|---|---|---|
| Enabling SBAC first | Assign scopes first | [V] |
| Assuming a token lasts forever | 24 h | [V] |
| Assuming cluster creation is free | Remove Download Source first | [V] |
| Network Scanner in HA | Not supported | [V] |
| CentOS engine | Unsupported | [V] |
| Python integration without Docker/Podman | Not supported natively | [V] |
| Editing `upgrade_engine.sh` | Reset after upgrade; use `upgrade.conf` | [V] |
| Leaving `Password1` | Default uninstall password; change it | [V] |
| CIE as user provisioning | Group sync only | [V] |
| Region mismatch for SLS/CIE | Must match tenant | [V] |
| Setting only `d1.conf` proxy | `https_proxy` also needed in `upgrade.conf` | [V] |

## 4. Mnemonics

* **dc-ch-cc-lrc-api-br + distributions**: the seven FQDN prefixes. Data, Heartbeat, Verdict, Live terminal, API, Broker, registration.
* **Scopes first, SBAC second**: assign scopes before enabling SBAC.
* **3-10-100**: pilot 3 to 10, expand to 100.
* **28-50-10**: Local Agent Settings capacities in thousands (proxy old/new, caching).
* **31-186-365**: retention days.
* **4-8-512**: standard Broker VM cores, GB RAM, GB disk.
* **16-32-100**: engine production size.

## 5. Time management

Most questions here are scenario multiple choice. Spend longer on 1.4 and 1.5 scenarios; 1.3 questions are usually fast recall.

## 6. Last-day checklist

* Recite the FQDN prefix table.
* Recite broker and engine sizing.
* Recite HA applet modes.
* Recite SBAC enable order.
* Skim [Final_Review_Sheet](Final_Review_Sheet.md).

