[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Troubleshooting: Domain 1, Planning and Installation

Symptom-first workflows for installation and access problems. Tags: **[V]** verified on a fetched page (snapshot 2026-12-08); **[K]** product knowledge. Method: confirm the network path first, then identity/registration, then component health, then content. Never "fix" a TLS error by turning verification off; fix the certificate or the proxy trust.

## Master decision tree

```mermaid
flowchart TD
    S[Symptom] --> Q1{Which component?}
    Q1 -->|Agent| A1{Endpoint listed in console?}
    A1 -->|No| A2[Check FQDNs, App-IDs, SSL decryption exclusion, proxy - T1]
    A1 -->|Yes, no data| A3[Check dc- and ch- reachability, profile, content - T1]
    Q1 -->|Broker VM| B1{Shows Connected?}
    B1 -->|No| B2[Token expired, 30-day gap, br- FQDN, DNS, proxy - T2]
    B1 -->|Yes| B3{Applet status?}
    B3 -->|Error or Warning| B4[Applet errors - T4]
    B3 -->|Green but slow| B5[Disk, CPU, bandwidth - T8]
    B1 -->|Cluster| B6[HA failover or gap - T3]
    Q1 -->|Engine| E1{Connected?}
    E1 -->|No| E2[service, d1.log, api- FQDN, wss 443, proxy - T5]
    E1 -->|Yes, integration fails| E3[Run on, Docker or Podman, creds, reachability - T6]
    E1 -->|Upgrade fails| E4[proxy in upgrade.conf, custom path, cron - T7]
    Q1 -->|User| U1{Can reach login page?}
    U1 -->|No| U2[Approved IP Ranges, SSO FQDNs - T10]
    U1 -->|Yes, no data| U3[Group, role, SBAC scope, SAML mapping - T10]
    Q1 -->|Analytics| N1[Endpoint count, 2-week window, data types - T9]
```

---

## T1 Agent does not register or no EDR data

**Symptoms:** installer finishes but endpoint missing; endpoint listed as Disconnected; no events.

| Check | Detail | Tag |
|---|---|---|
| FQDN reachability | `distributions` (registration), `dc-` (data), `ch-` (heartbeat), `cc-` (verdict), `lrc-` (Live Terminal), `api-` | [V] |
| Firewall App-IDs | `cortex-xdr`, `traps-management-service` | [V] |
| SSL decryption | Cortex FQDNs must be on the exclusion list | [V] |
| Time sync | NTP UDP 123 allowed; clock skew breaks TLS | [V/K] |
| Proxy | Agent proxy configured, or Broker VM Local Agent Settings used | [V] |
| Package | Correct platform and **agent type** (cannot change after creation) | [V] |
| Region | Installer must be from the correct tenant | [K] |
| License | Revoked after disconnect (default 30 days); deleted after default 180 | [V] |

**Resolution order:** test FQDN resolution and TCP 443 from the endpoint with TLS verification on; review security product interference; reinstall from a fresh package; check the endpoint's profile and group.

---

## T2 Broker VM offline or will not register

| Check | Detail | Tag |
|---|---|---|
| Token | Valid 24 h only; regenerate | [V] |
| Disconnected for more than 30 days | Re-registration required | [V] |
| Image age | Image downloaded before 2026-02-22 (Ubuntu 20.04 or earlier) must be replaced with Debian 13 image | [V] |
| Network | Outbound to `br-` and `api-` FQDNs, DNS, proxy settings | [V] |
| Internal subnet clash | Default `172.17.0.1/16`; change within /8 to /24 (v14.0.42+) | [V] |
| Certificates | SHA256 only | [V] |
| Console | TUI: Denied URLs check, pcap, log bundle | [V] |

**Tools:** TUI **Denied URLs check** finds blocked destinations; **pcap** and **log bundle** for support. **Persistence hard reset** only on Support's instruction [V]. Migration to a new image: install new broker, import config, move the IP [V].

---

## T3 HA cluster failover or data gap

| Check | Detail | Tag |
|---|---|---|
| Applet HA type | Active/active (Syslog, NetFlow, WEC, Local Agent Settings) need a load balancer; active/passive (Kafka, Network Mapper, CSV, FTP, Files and Folders, DB, Registry Scanner) | [V] |
| Unsupported in HA | Network Scanner, DSPM Fileshare, Transporter (Registry Scanner is listed twice in the docs; confirm) | [V] |
| LB health check | HTTP `/health/` port 8088 returns 200 OK | [V] |
| Failover triggers | CPU > 95% 10 min, memory > 95% 10 min, disk full, tenant connectivity lost | [V] |
| Download Source | Cluster creation requires removing the broker as Download Source first | [V] |
| Rolling upgrade | Default; members upgrade in turn | [V] |
| Notifications | Failover and connectivity notices | [V] |

A data gap during failover on active/passive applets is expected for the switchover period; for active/active check the load balancer is not pinning to a failed node [K].

---

## T4 Broker VM applet in Error or Warning

1. Open the broker's applet list and read the status text [V].
2. Query `collection_auditing` for the applet [V]:

```
dataset = collection_auditing | filter collector_type = "Local Agent Settings" and _broker_device_id = "<id>"
```

3. Replace `collector_type` with the applet name you are investigating [K].
4. Common causes: sender not reaching listening port, port in the reserved list (proxy default 8888), certificate invalid, credentials rejected, disk full [V/K].
5. After the fix, wait for the next status refresh.

---

## T5 Engine not connected

| Step | Command or check | Tag |
|---|---|---|
| Service | `systemctl status d1` | [V] |
| Log | `tail /var/log/demisto/d1.log` | [V] |
| Install log | `/tmp/demisto_install.log` | [V] |
| Endpoint | `wss://api-<TENANT>.xdr.<REGION>.paloaltonetworks.com/xsoar/d1ws`, 443 (configurable) outbound | [V] |
| Proxy | Proxy keys in `d1.conf` (`/usr/local/demisto`) | [V] |
| `EngineURLs` | Confirm the engine URL list | [V] |
| IP restriction | Approved IP Ranges also apply to engines | [V] |
| Noise | Errors mentioning `d2ws` are ignorable | [V] |
| Host | cron present, supported OS, x86_64, CentOS unsupported | [V] |

---

## T6 Engine connected but integrations fail

| Cause | Fix | Tag |
|---|---|---|
| Run on not set | Set the instance's Run on to the engine or group | [V] |
| Python/PowerShell integration | Needs Docker or Podman; native not supported | [V] |
| Group restrictions | No long-running integrations on load-balancing groups; engine in a group is not usable individually | [V] |
| Target unreachable from engine host | Test from the host with TLS verification on | [K] |
| Credentials | Use credential objects; rotate if rejected | [K] |
| Docker pull limit | See Docker pull rate limit page (index-only) | [K] |

---

## T7 Engine upgrade fails

| Suspect | Fix | Tag |
|---|---|---|
| Proxy | Add `https_proxy` to `upgrade.conf` (case-sensitive) | [V] |
| Custom path | If a custom path was used at install, set it for the upgrade too | [V] |
| Cron | Cron job not running is a common cause | [V] |
| Installer type | UI upgrade and UI config editing are Shell-only; DEB/RPM/ZIP need manual upgrade | [V] |
| Script edits | Changes to `upgrade_engine.sh` are reset after each upgrade; use `upgrade.conf` | [V] |
| Logs | `/tmp/demisto_install.log`; `d1_upgrade.sh` output | [V] |

---

## T8 Broker disk, CPU or bandwidth pressure

| Symptom | Cause | Action | Tag |
|---|---|---|---|
| Disk > 90% notification | Caching, logs, large queues | Increase storage (index-only page), reduce cache | [V/K] |
| CPU > 95% 10 min | Undersized broker for agent count or event rate | Move to HA cluster or larger size; split applets | [V] |
| Bandwidth | Needs > 10 Mbit/s; outbound ~25% to 50% of inbound | Add capacity | [V] |
| Slow agent downloads | Caching not set up: signed cert and key, FQDN, Download Source | Configure Local Agent Settings caching (8 cores / 1024 GB) | [V] |
| Capacity exceeded | 28,000 / 50,000 proxy, 10,000 caching | Add brokers | [V] |

---

## T9 Analytics or identity analytics not producing results

| Check | Detail | Tag |
|---|---|---|
| Endpoint count | EDR or network logs from >= 30 endpoints | [V] |
| Time | At least 2 weeks of data (or cloud audit logs 2 weeks) | [V] |
| Data types | Right sources onboarded and parsed | [V/K] |
| Region | Identity (Cloud Identity Engine) in same region | [V] |
| Content | Content updates applied | [K] |

Patience is a legitimate answer: analytics baselines need time.

---

## T10 User cannot log in or sees no data

| Symptom | Likely cause | Fix | Tag |
|---|---|---|---|
| Cannot reach tenant | Approved IP Ranges | Add the user's egress range | [V] |
| CSP login fails | No "Cortex User" role in CSP | Grant in CSP | [V] |
| SSO login fails | SAML attribute or group names differ (case-sensitive) | Correct Group Mapping | [V] |
| Logs in with minimal rights | JIT Default Role applied | Fix mapping or role | [V] |
| Sees nothing after SBAC | Scopes not assigned before enabling | Assign scopes or disable SBAC | [V] |
| 403 on API | Role with Credentials = None | Change key role | [V] |
| Session expires | Session timeout 1 to 24 h | Adjust | [V] |
| Account disabled | Inactive user deactivation (default 30 days) | Reactivate | [V] |
| Gateway group has no SAML mapping | Gateway groups do not support it | Use tenant groups | [V] |
