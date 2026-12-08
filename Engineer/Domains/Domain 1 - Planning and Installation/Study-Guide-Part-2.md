[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 1 Study Guide, Part 2: Install and configure components (1.4) and access control (1.5)

Part 1 (1.1 to 1.3) is in [Study-Guide](Study-Guide.md). Tags: **[V]** verified on a page fetched for this build (docs snapshot 2026-12-08); **[K]** product knowledge, confirm in a tenant or the docs.

Quick jump: [1.4](#s14) | [1.4.1](#s141) | [1.4.2](#s142) | [1.4.3](#s143) | [1.5](#s15)

---

<a id="s14"></a>
## 1.4 Install and configure Cortex XSIAM components

**What it is**
* Installing the three on-premises/endpoint-side components that connect your estate to the tenant: **agents** (endpoints), **Broker VM** (data and agent proxy gateway), **engine** (automation proxy).

**Why it matters**
* Without them there is no endpoint telemetry, no collection from devices that cannot reach the cloud, and no automation inside private networks.

**When it is used**
* Onboarding steps 3 (agents) and 2 (content that needs a broker); later for new sites.

**Where it is configured (UI path)**
* Agents: **Inventory > Endpoints > Agent Installations** [V]. Broker VM: **Settings > Configurations > Data Broker > Broker VMs** [V]. Engine: **Settings > Configurations > Data Broker > Engines** [V]. Global agent settings: **Settings > Configurations > General > Agent Configurations** [V].

**How it interacts with other components**

| Component | Talks to | Initiates | Gives you |
|---|---|---|---|
| Agent | Tenant (`ch-`, `dc-`, `cc-`), optionally Broker VM proxy | Outbound | Endpoint telemetry and prevention |
| Broker VM | Tenant (`br-`, `distributions`) | Outbound | Syslog/NetFlow/WEC/DB/etc. collection, agent proxy and caching |
| Engine | Tenant (`api-.../xsoar/d1ws`) | Outbound | Run integrations, scripts, playbook commands on a remote network |

**Procedure (key settings)**
* See sub-sections. Order of operations: open the network (1.3), then install; for agents behind a Broker VM proxy, set up the Broker VM first.

**Best practices**
* Install in the order the checklist implies: content and network first, then pilot agents [V].
* Give each component a unique, meaningful name [V for engines/packages].

**Common mistakes**
* Mixing up "Broker VM" and "engine" roles (data in vs automation out).

**Troubleshooting**
* [Troubleshooting](Troubleshooting.md) has a symptom flow for each component.

**Operational considerations**
* Upgrades differ: agents (auto-upgrade, disabled by default), broker (Upgrade Broker version; HA rolling), engine (Shell only) [V].

**Real-world example**
* New factory: Broker VM at the plant collects Syslog and proxies agents; engine in the plant DMZ runs a local integration.

**Exam focus**
* Direction of connection, UI path for each, which supports HA/load balancing.

**Memory aid**
* "**A**gents **B**roker **E**ngine": Endpoint, Gateway for data, Executor.

**Related objectives**
* [1.3](Study-Guide.md#s13), [1.2](Study-Guide.md#s12), [1.5](#s15).

---

<a id="s141"></a>
## 1.4.1 Agents

**What it is**
* The Cortex XDR agent: monitors endpoint activity and collects endpoint data XSIAM uses to generate issues [V]. Delivered through **installation packages** you create in the tenant.

**Why it matters**
* Endpoint telemetry feeds EDR/XDR detections and BIOCs. Included with Cortex XSIAM **Premium and Enterprise** licences and with other licences that have the Enterprise Runtime Security (XDR) add-on [V]. Premium or Cloud Runtime Security also protects workloads (VMs, containers, Kubernetes, serverless) [V].

**When it is used**
* Onboarding step 3; whenever endpoints are added or upgraded.

**Where it is configured (UI path)**

| Task | Path [V] |
|---|---|
| Create installer | **Inventory > Endpoints > Agent Installations > Create installer** |
| Define endpoint groups | **Inventory > Endpoints > Groups > + Add Group** |
| Global agent settings | **Settings > Configurations > General > Agent Configurations** |
| Profiles | **Endpoints > Policy Management > Prevention > Profiles** (path from the HA page: "Endpoints  Policy Management  Prevention  Profiles") |
| Download Source for caching | Agent Settings profile > **Download Source > Broker Selection** |

**How it interacts with other components**
* Installation package, then endpoint groups, then profiles mapped to policies, then policies mapped to endpoints [V: "mapping them to policies and then mapping the policies to endpoints"].
* A Broker VM Local Agent Settings applet can proxy and cache for agents [V].
* If you delete an installation package, **new** agents from it cannot register; existing agents may re-register with their Agent ID [V].

**Procedure (key settings)**

1. **Plan the rollout** [V: Plan your agent deployment]

| Step | Duration | Plan |
|---|---|---|
| 1 | as needed | **120 Mbps per 100,000 agents**, linear (300,000 = 360 Mbps) |
| 2 | 1 week | Firewall access, certificates, Windows CRL access, peer-to-peer content updates, third-party security compatibility |
| 3 | 1 week | Pilot: **3 to 10** endpoints; check collection, policy, user experience |
| 4 | 2 weeks | Expand to groups with similar attributes; **up to 100** endpoints by the end |
| 5 | 2+ weeks | Broad distribution until all endpoints are protected |
| 6 | up to 1 week | Define corporate policy and protected processes |
| 7 | up to 1 week | Refine on a few endpoints that use the apps often |
| 8 | minutes | Finalize and deploy protection rules globally |

2. **Create the package** [V]
   * **Package Type**: Standalone (fresh install and upgrade of registered endpoints; Standard or Cloud Optimized), Kubernetes (Linux), Helm (Linux), CaaS (container-embedded Dockerfile), Tanzu Application Service Tile (Linux), Amazon ECS EC2 (JSON task definition; service type **Daemon**; agent 9.1+), Serverless (AWS Lambda; python or node.js; embedded or AWS Layers).
   * Parameters: Platform; Linux may offer **Agent Type** Standard (default) or **Cloud Optimized** (agent 9.4+); Windows and macOS always Standard. **Agent type cannot be changed after creation.**
   * Metadata: unique name (letters, numbers, hyphens, underscores, commas, spaces; up to 100 characters), optional description and endpoint tags.
   * When **Status** is **Completed**, right-click the package and **Download**.
   * Kubernetes installer settings cannot be changed after creation; use the default `cortex-xdr` namespace; Node Selector restricts nodes [V].
3. **Deploy** [V]
   * Windows: choose architecture; **MSI only**, or a **distribution package** (MSI plus latest content ZIP) that reduces network load for initial rollout or major upgrades. Use software distribution such as GPO.
   * macOS: ZIP with pkg; JAMF or manual. Linux: rpm, deb or shell installer. Kubernetes: YAML (do not edit). Android: tenant-specific download link.
4. **Global agent settings** [V]
   * Uninstall password: default is `Password1` and **must be changed**; 15 to 64 characters with strength rules; per-profile override available.
   * Content bandwidth management 20 to 10,000 Mbps; minor content updates enabled by default.
   * Parallel upgrades: max 2,000; during the first week of an auto-upgrade rollout only a single batch is upgraded.
   * License revocation: **Connection Lost** default 30 days (range 2 to 60); **Agent Deletion** default 180 days (range 3 to 360, must exceed Connection Lost). Standard endpoints only, not VDI/temporary sessions.
   * Advanced Analysis of exploit-module alerts; WildFire analysis score for Benign verdicts.
5. **Endpoint groups** [V]: dynamic (filters such as tag, hostname, domain, IP/subnet, install type VDI/temporary/standard, agent version, endpoint type, OS; AND/OR; `*` wildcard) or static (select up to **250** endpoints; file upload of IP/hostname/alias must match registered agents). CIE enables AD-based criteria; disconnecting CIE can break AD-based groups.
6. **Profiles** [V]: default profiles (Exploit, Malware, Restrictions, Agent Settings, Exceptions) protect immediately; adjust after data flows.
7. **Verify data collection** [V]: events, logs and alerts reach the data lake; EDR data (process, file, registry, network) needed for BIOCs. Windows event logs and performance metrics are covered on the Endpoint data collection page.
8. **Upgrades and content** [V]: Agent Auto-Upgrade **disabled by default**; Upgrade Rollout options; content can be delayed up to **30 days**; staging content previews a week before GA.

**Best practices**
* Pilot with a small, diverse, low-risk group [V]. Review third-party security compatibility [V].
* Include the content ZIP in the distribution package for large rollouts [V].
* Change the default uninstall password on day one [V].
* Use Broker VM caching to cut WAN load in remote sites [V].

**Common mistakes**
* Leaving `Password1`.
* Deleting an installation package and expecting new agents to register [V].
* Picking Cloud Optimized for Windows (not offered) [V].
* Creating a static group from a file with names that are not registered [V].

**Troubleshooting**
* Agent not registering: check package exists/Completed, `distributions` FQDN, `ch-` FQDN, SSL decryption exclusions [V/K mix].
* Agents behind a firewall dropping challenge ACK RST via Broker VM proxy show intermittent disconnects [V: Local Agent Settings page].
* Content/upgrade bandwidth refused: global bandwidth cap reached; agents retry later [V].

**Operational considerations**
* Licence returned after Connection Lost days; agent record deleted after Agent Deletion days [V].
* Windows CRL access and peer-to-peer content updates are part of step 2 of rollout [V].
* Supported agent OS lists live in the compatibility matrix [K for details].

**Real-world example**
* 12,000 laptops: pilot 10 IT users, two weeks to 100 endpoints, then GPO with distribution package at 800 per night within the parallel-upgrade and bandwidth caps.

**Exam focus**
* Pilot size 3 to 10; 120 Mbps per 100k; up to 100 endpoints by week 4 of plan; package types; agent type fixed; default password; group limits; MSI vs distribution package.

**Memory aid**
* "**3-10, 100, then everyone**": pilot, expand, complete. "**120 per 100k**."

**Related objectives**
* [1.2.1](Study-Guide.md#s121), [1.3](Study-Guide.md#s13), [1.4.2](#s142) (proxy and cache), [1.5](#s15) (role to deploy agents).

---

<a id="s142"></a>
## 1.4.2 Broker VM

**What it is**
* A secure on-premises gateway (VM image from Palo Alto Networks) that collects data from devices that cannot send to the cloud and provides a secure proxy for agents and collectors in restricted or air-gapped networks. Specialized **applets** do the collection [V].

**Why it matters**
* It is the supported way to ingest Syslog, NetFlow, Windows Event logs, DB/CSV/Kafka/FTP and to serve restricted networks.

**When it is used**
* Any non-cloud-native log source; sites without direct internet; agent installer/content caching.

**Where it is configured (UI path)**
* **Settings > Configurations > Data Broker > Broker VMs** (tabs **Brokers** and **Clusters**) [V]. Download the image: **Add Broker**, select image [V].

**How it interacts with other components**
* Outbound TLS (1.2 or higher) to `br-<tenant>.xdr.<region>.paloaltonetworks.com` and `distributions.traps...` [V]. Agents use it via Local Agent Settings (HTTPS 443; proxy port default 8888 or custom) [V]. Another broker can use a broker as its HTTP proxy [V].

**Procedure (key settings)**

*Initial setup [V]*
1. **Settings > Configurations > Data Broker > Broker VMs > Add Broker > Generate Token**; copy it. **Valid 24 hours**; a new token is generated every time.
2. Deploy the image on your hypervisor/cloud (image table in [1.2.2](Study-Guide.md#s122)); do **not** clone or snapshot while powered on during first boot; shut down gracefully (dashboard Shutdown or TUI Reset) [V].
3. Open `https://<broker FQDN or IP>:4443` (version 19.x and later; 18.x and earlier use the plain address). No DHCP: set a static IP via the serial console menu.
4. Log in with the **default password shown in the doc** and set your own unique password: at least 12 characters with letters and numbers, at least one capital and one special character. (Default password is documented; do not reuse it anywhere.)
5. Configure settings (all [V]):
   * Network interfaces: DHCP (default) or Static. With several NICs only **one default gateway**; the others get the all-zero "undefined" gateway value the page specifies (a gateway placeholder, not a listener bind address). One interface designated Admin; different subnets recommended.
   * Internal network (Broker VM 14.0.42+): subnet in `prefix/mask` form within /8 to /24, cannot end with zero; default 172.17.0.1/16.
   * Proxy: HTTP, SOCKS4 or SOCKS5; must support HTTP/2, gRPC headers, HTTP/2 trailers; avoid special characters in proxy credentials.
   * NTP servers (Broker VM 8.0+). SSH (8.0+): disabled unless needed, public-key only, username `admin`, requires Instance Administrator.
   * SSL server certificate: SHA256-based; MD5/SHA1 not supported; key unencrypted; tenant validates match, not the CA.
   * **Trusted CA certificate** for SSL decryption devices (for example `cert_ssl-decrypt.crt`); if impossible, exclude Broker Service FQDNs from decryption.
   * Advanced: Only use recommended cipher suites (required for Spain ENS; set before registration), Enforce TLS 1.3, Allow legacy SSL renegotiation, Accept certificates without AKID (all unchecked by default).
6. **Register**: enter the token; up to 30 seconds; broker appears in Broker VMs table.
7. A broker disconnected for more than **30 days** must re-register; an expired broker shows a marker; generate a new token and re-register, previous configuration is reinstated [V].

*Applets and Local Agent Settings [V]*
* Activate applets from the **APPS** column > **Add** (or right-click > **Add App**).
* Local Agent Settings: **Proxy** (Enabled, port, listening interface default All; ports 0-1024, 63000-65000, 4369, 5671, 5672, 5986, 6379, 8000, 9100, 15672, 25672, 4443, 8989 and Syslog applet ports are not allowed) and **Caching** (installer and content; broker retrieves latest every **15 minutes**; content kept **7 days**, installers up to **30 days** from last request; requires signed SSL certificate and key plus an **FQDN** in the broker's Device Name and local DNS; add the broker as **download source** in the Agent Settings profile).

*HA cluster [V]*
* At least **two** Broker VMs for HA; configuration synchronized; **heartbeat** between each node and the tenant; nodes need **not** talk to each other. One **Primary**, others standby. Unlimited clusters and nodes.
* **Active/active** (listeners; need an external **load balancer**): Syslog Collector, NetFlow Collector, Windows Event Collector, Local Agent Settings.
* **Active/passive** (pull data; run only on Primary): Kafka, Network Mapper, CSV, FTP, Files and Folders, DB Collector, Registry Scanner.
* **Not supported in HA clusters**: Cortex Network Scanner, DSPM Fileshare, Registry Scanner, Transporter (the page lists Registry Scanner in both lists; treat it as unsupported per the Note and confirm in the docs).
* Create via **Add Cluster**, or right-click a standalone broker > **Create a Cluster from this Broker** (broker version 19.0+ and Connected; not already in a cluster). Before converting, remove the broker as a specific Download Source in Agent Settings profiles, then re-add the cluster afterwards.
* Load Balancer FQDN mandatory when WEC or Local Agent Settings applets exist. Health check: `http[s]://<broker>:<port>/health/`; **200 OK** = ready; default **port 8088, HTTP**; HTTP/1.1 or higher required.
* Failover triggers: lost connectivity to the tenant; applet failure; internal component failure (MariaDB, Redis, RabbitMQ, Docker engine); disk full; CPU over 95% for 10 minutes; memory over 95% for 10 minutes. Failover raises a notification and a Management Audit Log entry. Manual switchover supported.
* Rolling auto-upgrade is default: standbys one by one, switch Primary, then upgrade the old Primary. Configurable days and schedule.

*Operations [V]*
* Upgrade: right-click > **Upgrade Broker version** (about 5 minutes; may need reboot). Images downloaded before **2026-02-22** (Ubuntu 20.04 or earlier) must be **replaced** with the Debian 13 image first: install a new broker, **Import Broker VM Configuration** (option to shut down old broker, default; up to 10 minutes), then move the IP address (recommended) or repoint Syslog/NetFlow/WEC sources and DNS.
* Notifications: connectivity lost, disk usage over 90%, cluster failover and health events, applet activation, new version [V].
* **TUI** (admin console, local serial or SSH): networking, diagnostics (health, network check, **Denied URLs check**, upload bandwidth test, pcap), support (log bundle, secure support session), boot options; **Persistence layer hard reset only when Support says so** [V].
* Status colours: Device Name green/red/black; Version green/orange; Apps green/orange/red. **Configuration status**: up to date, in progress, submitted, failed [V].
* Applet troubleshooting: `dataset = collection_auditing | filter collector_type = "Local Agent Settings" and _broker_device_id = "<id>"` [V].

**Best practices**
* Use clusters for Syslog/NetFlow/WEC sources, with a load balancer and health check.
* Dedicate a larger broker (8 cores, 1024 GB) for caching.
* Keep SSH off by default; use TUI for local fixes [V].
* Reserve the internal subnet so it does not clash [V].

**Common mistakes**
* Token older than 24 hours.
* Caching enabled before FQDN and certificate exist (not allowed) [V].
* Expecting active/passive applets to load balance.
* Using SHA1 certificates [V].
* Cloning or snapshotting a freshly booted broker [V].
* Putting a broker explicitly in an Agent Settings profile and then trying to cluster it without removing it first [V].

**Troubleshooting**
* Red applet: click it for the summary; query `collection_auditing`; check Denied URLs; see [Troubleshooting](Troubleshooting.md).
* Broker offline: TUI network/proxy/DNS fixes; NTP mismatch breaks registration (NTP used for registration and encryption) [V].

**Operational considerations**
* Disk usage and CPU/memory data refresh every 5 minutes [V].
* SSL decryption in front of the broker: upload CA or exclude FQDNs; proxies must support HTTP/2 and gRPC [V].

**Real-world example**
* Plant site: two-node cluster with load balancer FQDN `broker-lb.corp.example`, Syslog and WEC active/active, Kafka active/passive, rolling upgrades Sundays.

**Exam focus**
* Image types; 4/8/512; token 24 hours; port 4443; 25% to 50% outbound; HA modes by applet; load balancer need; Debian 13 migration; caching requirements.

**Memory aid**
* "**Listeners balance, pullers wait**": listeners = active/active, pullers = active/passive.

**Related objectives**
* [1.2.1](Study-Guide.md#s121), [1.2.2](Study-Guide.md#s122), [1.2.3](Study-Guide.md#s123), [1.3](Study-Guide.md#s13), [1.4.1](#s141).

---

<a id="s143"></a>
## 1.4.3 Engine

**What it is**
* A proxy server application installed on a remote machine that lets the tenant run playbooks, scripts, commands and integrations on that machine and return results [V]. The engine **always initiates** the connection to the tenant (TCP 443 by default, configurable) [V]. Current docs call the back end the "AgentiX server" in places [V].

**Why it matters**
* It reaches internal or firewalled services; load-balancing groups spread command load [V].

**When it is used**
* On-prem integrations (AD, internal tools), internet-blocked networks needing a proxy for an integration (example: Rasterize), heavy playbook workloads [V].

**Where it is configured (UI path)**
* **Settings > Configurations > Data Broker > Engines > Create New Engine** [V]. Edit Configuration (JSON) for Shell installs; Load-Balancing Group button; Download configuration; Delete [V].

**How it interacts with other components**
* Integration instance **Run on** = engine or load-balancing group; `using=` in the War Room [V]. An engine in a group cannot be used individually [V]. Each engine belongs to one group; the group is deleted when its last engine is removed [V].

**Procedure (key settings) [V]**
1. **Create**: Engine Name, installer type, optional "multiple engines on the same machine" (Shell only; cannot share a multi-engine install with a single-engine install), optional JSON config, **OK**.
2. **Installers**

| Type | For | Notes |
|---|---|---|
| Shell | All Linux incl. Ubuntu, SUSE | Auto-installs Docker/Podman and images; remote upgrade; multi-engine; `purge` flag to uninstall |
| DEB | Ubuntu | Install Docker/Podman yourself; `sudo dpkg --install d1_xxx_amd64.deb`; `sudo systemctl start d1` |
| RPM | RHEL | `sudo rpm -Uvh d1-<version>.x86_64.rpm`; `sudo systemctl start d1` |
| ZIP | Amazon Linux 2 | Unzip to `/usr/local/demisto`, `setcap`, own by `demisto`, `d1.service`, `systemctl start d1` |
| Configuration | `d1.conf` download | Installed with the other types |

3. **Shell install**: copy the `.sh` file, `chmod +x`, run with `sudo`; `-- -tools=false` for no tools. If permission errors on `/tmp`, use `--target <dir>` or `--keep`; a custom path must be reused for upgrades or the upgrade fails.
4. **Verify**: Engines page shows **Connected**; on host `sudo systemctl status d1` and `sudo tail -f /var/log/demisto/d1.log`.
5. **Proxy**: add `http_proxy`, `https_proxy`, `no_proxy` to `d1.conf`; also configure Docker for the proxy; **and** set `https_proxy` in `upgrade.conf` (key name is case sensitive; use `https_proxy` even for an `http://` address) [V]. Example values use `proxy.host.local`.
6. **Configuration**: `d1.conf` in `/usr/local/demisto` (multi-engine: `/usr/local/demisto/<engine>`); properties include `LogLevel`, `log.rolling.maxfilesize` (20 MB), `log.rolling.backups` (3), `log.rolling.maxage` (0), `BindAddress`, `EngineURLs`, `LogFile`. Editing in the UI (Shell only) persists across upgrades; local edits to the file can be overwritten by server sync [V].
7. **Upgrade**: required after a major version or tenant-engine protocol change; Status column shows it. **Shell only** from the Engines page (engine must be connected). Others: remove and reinstall. Review `upgrade.conf` variables (`https_proxy`, `SERVER_URLS` with `api-` prefix and no scheme, `TRUST_ANY_CERTIFICATE`). Leave certificate trust enforced (empty value) [V].
8. **Custom certificates**: replace `d1.key.pem` and `d1.cert.pem`; owner `demisto`; modes 600 and 644 [V].
9. **Logs**: `/var/log/demisto` (multi: `/var/log/demisto/<engine>`); download from the Engines page; `d1.log`. Errors mentioning `d2ws` are unrelated to the tenant connection, which uses `d1ws` [V].
10. **Requirements**: [1.2.1](Study-Guide.md#s121) and [1.2.2](Study-Guide.md#s122); Cron package required; Docker/Podman needed; native Python/PowerShell unsupported [V].

**Best practices**
* Use Shell installer unless a package type is mandated.
* Test an integration on one engine before putting it in a load-balancing group; no long-running integrations on groups [V].
* Separate groups for critical tasks and for internal vs SaaS [V].
* Keep configuration in the tenant UI (Shell) so it survives upgrades [V].
* Set `LogLevel` to `debug` only while troubleshooting [V].

**Common mistakes**
* Forgetting `upgrade.conf` proxy so the upgrade fails [V].
* Upgrading a DEB/RPM engine from the UI (not supported) [V].
* Removing last engine from a group still referenced by an instance [V].
* Wrong `EngineURLs` leading to "no such host" [V].
* Assuming ARM hosts work [V].

**Troubleshooting**
* Not connected: `systemctl status d1`; tail `d1.log`; fix `EngineURLs`; verify `wss://api-<tenant>.xdr.<region>.paloaltonetworks.com/xsoar/d1ws` reachability; if **Approved IP Ranges** are enforced, connect from an approved IP [V].
* Upgrade fails: cron job not running, `d1_upgrade.sh`, `archived_d1_upgrade.sh`, `/tmp/demisto_install.log`, disk space [V].

**Operational considerations**
* Engine outbound IPs (for traffic from tenant-run scripts to on-prem resources) are listed per region; App-ID: none [V].
* Docker pull rate limits and hardening guides exist (names listed in references) [V names only].

**Real-world example**
* DEB engine on Ubuntu 22.04 behind a proxy: Docker installed first, `d1.conf` proxy keys added, `systemctl start d1`, connected; later upgrade means remove and reinstall, so the team switches to Shell for the next site.

**Exam focus**
* Installer to OS mapping; Shell-only upgrade/edit/multi-engine; engine initiates; `d1.conf`/`upgrade.conf`; load-balancing group rules; requirements.

**Memory aid**
* "**S**hell does **S**everything": Shell = auto Docker, upgrade, multi-engine, UI config.

**Related objectives**
* [1.2.1](Study-Guide.md#s121), [1.2.2](Study-Guide.md#s122), [1.2.4](Study-Guide.md#s124), [1.3](Study-Guide.md#s13).

---

<a id="s15"></a>
## 1.5 Configure user roles, permissions, and access controls

**What it is**
* **RBAC** defines what a role may do (components, actions, XQL dataset access); **SBAC** limits which data (scopes: **Assets, Cases and Issues, Endpoints, Dataset Rows**) [V]. Plus authentication (CSP or SAML SSO), user groups, API keys, per-object access and session/network restrictions.

**Why it matters**
* Least privilege, separation of duties (SOC tiers, IT deployment staff, auditors, MSSP analysts).

**When it is used**
* Onboarding step 1 (limited initial users) and every new team or integration.

**Where it is configured (UI path) [V]**

| Task | Path |
|---|---|
| Users | **Settings > Configurations > Access Management > Users** (right-click > **Edit User Permissions**) |
| Roles | **Settings > Configurations > Access Management > Roles > New Role** |
| User groups | **Settings > Configurations > Access Management > User Groups > New Group** |
| SSO | **Settings > Configurations > Access Management > Authentication Settings > Login Options** |
| SBAC enable | **Settings > Configurations > General > Server Settings > Enable Scope Based Access Control** |
| Access Context Switching enable | **Settings > Configurations > General > Server Settings** (feature must be requested from support) |
| Security settings | **Settings > Configurations > General > Security Settings** |
| API keys | **Settings > Configurations > Integrations > API Keys > New Key** |
| Cloud Identity Engine | **Settings > Configuration > Integrations > Cloud Identity Engine** |

**How it interacts with other components**
* **Cortex Gateway** is the central portal for roles, groups and users across tenants; tenant-level management is **recommended** because only tenant groups support scoping and SAML group mapping; Gateway-created groups are shared across tenants and do not support SAML mapping [V].
* **CSP authentication**: users need the CSP **Cortex User** role to appear and log in via CSP; first Super User into the Gateway becomes **Account Admin** [V]. **SSO** users do not need Cortex User; access comes from SAML group mapping and a **Default Role** [V].
* Multiple roles combine to the **highest** access (RBAC and SBAC) [V]. A group has **one** role; users may be in many groups; groups can be nested [V].

**Procedure (key settings)**

*Predefined roles [V]*

| Family | Roles |
|---|---|
| Administrative | Account Admin (super user, Gateway), **Instance Administrator** (all components in a tenant), **Deployment Admin** (endpoints, installations, Broker VMs; no SecOps), **IT Admin**, **Privileged IT Admin**, **Scoped Agent Admin** (SBAC endpoint scope only) |
| Security and investigation | **Investigator**, **Privileged Investigator**, **Responder**, **Privileged Responder**, **Investigation Admin**, **Security Admin**, **Privileged Security Admin**, **Viewer** |
| Specialized (cloud/AppSec) | Developer, AppSec Admin, DevSecOps and others |

* Predefined roles cannot be edited; **copy** to customize. Click a role name for a read-only list of permissions [V].
* Only Account Admin and Instance Administrator hold **Access Management** by default. Reserved above Privileged Security Admin: user/role management and application hub management [V].
* Non-administrators with Access Management cannot create or edit groups that include Instance Administrator [V].

*Assign roles [V]*
1. **Users** > right-click > **Edit User Permissions** (multi-select works) > **Role** tab > pick role; optional **User Groups**; **Show Accumulated Permissions** to review.
2. Prefer **user groups with a role** and add users to groups, rather than direct roles per user.
3. **No-Role** users have no access; users with neither role nor group are revoked in the Gateway.

*Scope (SBAC) [V]*
* Disabled by default. **Assign scopes before enabling**; keep designated users with full access to all cases, issues, assets and findings. Scope tab: Assets (No assets / All assets / Select asset groups), Cases and Issues (None / All / Select domains), Endpoints, Dataset Rows. Checkbox **Allow access to cases and issues that are not referencing known assets or endpoints**. Scoping applies to users, groups and API keys.
* Overhead: opening Cases, Issues, Findings and Assets tables can be slower; keep row filters to a single field with simple comparison operators. Scheduled reports run in the scope of the user who created or last updated the template. Dataset rows can still leak indirectly through dataset views and correlation rules.

*XQL dataset access [V]*: configurable only in tenant **Access Management > Roles** (disabled in Gateway). Default: all datasets. Enable dataset access management to choose per-role system datasets; user-managed datasets use Dataset Management and per-object sharing.

*Group provisioning strategies [V]*
* **A, local groups**: manual membership; user must exist via CSP (with Cortex User) or first SSO login.
* **B, SAML group mapping**: IdP groups map to tenant group shells via the **SAML Group Mapping** field; names are **case sensitive**; takes effect per login session and does not alter the persistent list. Okta group attribute statement and Entra ID group claims must be configured.
* **C, Cloud Identity Engine sync**: SCIM from IdP to CIE; XSIAM imports CIE groups with **Import AD Group**; sync is periodic (a delay of a few hours is possible). CIE is for **group management only**, not user provisioning or authentication.

*SSO (SAML 2.0) [V]*
* Requires Instance Administrator or Account Admin. Users log in using the tenant **FQDN**; IdP relay state should be the tenant FQDN. One SSO configuration **per tenant**. Toggle in **Authentication Settings > Login Options**; additional SSO connections need an email **Domain** (first SSO has predefined domain and cannot be deleted, only deactivated).
* **JIT provisioning**; optional **Default Role** (least privilege, read-only). IdP-disabled users are blocked at next login; inactive account purge via **Deactivate Inactive User** (default period 30 days when enabled) and SSO removal setting; no public API to provision/deprovision users.

*API keys [V]*
* **Standard** or **Advanced** (nonce plus timestamp, anti-replay; not cURL friendly). Role chosen at creation; non-admins limited to roles they hold; optional expiration with Notification Center warnings one week and one day before; a role with **Credentials = None** (for example the predefined CLI Role) gets 403 on credential operations. Admins see all keys, others only their own. Non-admin keys inherit the creator's scope.

*Per-object access [V]*: custom dashboards, report templates, playbooks and scripts, saved XQL queries, user-managed datasets have owner/editor/viewer; new custom objects are **Restricted** to the creator by default; system objects are Public and read-only.

*Access Context Switching [V]*: session-level switch between user groups to avoid permission accumulation; not available by default (contact support); admin enables in Server Settings; not for users in zero or one group, direct Account/Instance Admins, or groups that are all admin; every switch is audited.

*Security settings [V]*: session expiration 1 to 24 hours (dashboard expiration option), Approved Domains, **Approved IP Ranges** (login and optionally API), Deactivate Inactive User, SSO user removal (30 to 180 days; default 180), SameSite cookie Strict (recommended) or Lax, allowed report email domains.

*Cloud Identity Engine [V]*: optional, **same region** as the tenant, required for Identity Analytics detection rules; supports on-prem AD and Microsoft Entra; wait about 10 minutes after activation, then add it in the tenant; query with the `pan_dss_raw` dataset.

**Best practices**
* Groups with roles over direct user roles [V]. Start with default roles and a small initial user set [V].
* Least privilege: copy and trim predefined roles; keep Instance Administrator rare [V].
* SSO with MFA enforced at the IdP; least-privilege Default Role [V].
* Set API key expirations; use minimal roles.
* Enable SBAC only after assigning scopes [V].

**Common mistakes**
* User created in CSP without Cortex User role: invisible in tenant, cannot log in [V].
* SAML group name case mismatch [V].
* Enabling SBAC with no scopes assigned: users lose visibility [V says assign first].
* Expecting SAML mapping on Gateway-created groups [V].
* Assuming disabling a user in CIE disables them in XSIAM [V].
* Giving every analyst Privileged Security Admin.

**Troubleshooting**
* Cannot see data: check accumulated permissions, SBAC scope and domain, and "not referencing known assets" checkbox [V].
* SSO user gets no permissions: group mapping or Default Role missing [V].
* API key 403 on credentials: role Credentials permission is None [V].
* Cannot edit Instance Administrator group: only admins may [V].

**Operational considerations**
* Audit: context switches and failovers appear in Management Audit Logs [V].
* Session and IP restrictions interact with engines: approved IP ranges apply to engine connections [V].
* Retention for audit logs is 365 days [V: Data retention].

**Real-world example**
* MSSP: customer-specific user groups, each with the Scoped Agent Admin or Investigator role and an asset-group scope; SAML group mapping per customer IdP group; shared Gateway admins hold Account Admin.

**Exam focus**
* RBAC vs SBAC; scoping areas; highest combined access; Gateway vs tenant groups; CSP Cortex User vs SSO; SAML case sensitivity; role purpose (Deployment Admin vs IT Admin vs Privileged IT Admin); API key types and 403 behaviour.

**Memory aid**
* "**RBAC = what you can do; SBAC = what you can see.**"
* Ladder: Viewer < Investigator < Responder < Investigation/Security Admin < Privileged Security Admin < Instance Administrator < Account Admin.

**Related objectives**
* [1.1](Study-Guide.md#s11) (plan roles), [1.3](Study-Guide.md#s13) (SSO FQDNs), [1.4.1](#s141) (Deployment Admin), [1.4.2](#s142) (SSH needs Instance Administrator).
