[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Study Guide, Part 2: Component updates (4.2.2 to 4.2.4)

Docs snapshot: fetched 2026-12-08. Tags: [V] verified in a fetched page, [K] unverified product knowledge, [K-PDF] from the supplied CyTool/summary PDF only. Previous: [Study-Guide.md](Study-Guide.md). Next: [Study-Guide-Part-3.md](Study-Guide-Part-3.md).

## 4.2.2 XDR agent upgrades

### What it is
Moving installed Cortex XDR agents to a newer software release, driven from the console without third-party distribution tools [V]. Three methods: **manual**, **automatic**, and **mobile** (store/MDM) [V].

### Why it matters
New agent releases bring protection features and OS compatibility. Mass upgrades can saturate links or break unsupported endpoints, so rollout control is part of the job.

### When it is used
Regular release adoption, maintenance-release patching, moving a failed upgrade endpoint to a known-good build, pilot-to-production phasing.

### Where it is configured (UI path)
| Task | Path |
|---|---|
| Manual upgrade | Inventory > Endpoints > All Endpoints > select endpoints > right-click > **Endpoint Control > Upgrade Agent Version** [V] |
| Track / cancel | Investigation & Response > Response > **Action Center** (right-click > Additional data / **Cancel Agent Upgrade**) [V] |
| Auto-upgrade per endpoint | Inventory > Endpoints > Policy Management > Profiles > **Agent Settings** > **Agent Upgrade** (disabled by default) [V] |
| Global parallel upgrades | Settings > Configurations > General > Agent Configurations > **Agent upgrade** [V] |
| Status per endpoint | All Endpoints, add the upgrade status columns [V] |

### How it interacts with other components
- Installation packages: create one per operating system version first; the agent **keeps the original package name** after upgrades [V].
- The package is delivered at the **next heartbeat** [V].
- Linux: upgrade can use the package manager; clear **Upgrade to installation by package manager** to avoid it [V].
- Content and upgrade traffic share the bandwidth planning in global settings [V].
- Device Control: reboot after upgrade so rules take effect; otherwise no reboot is needed for the upgrade to complete (the OS may ask) [V].
- macOS: system extensions must be approved before an upgrade; check Fully Protected state or run `systemextensionsctl list` [V].

### Procedure (key settings)

**Manual** [V]: build packages > All Endpoints > filter > select (mixed OS allowed) > Endpoint Control > Upgrade Agent Version > choose package per platform > Upgrade. Up to **5,000 endpoints per action**. Monitor in Action Center.

**Automatic** [V]:
| Setting | Options | Default |
|---|---|---|
| Automatic Upgrade Scope | Latest release / one release before latest (incl. maintenance) / only maintenance releases / only maintenance releases in a specific version | Latest agent release |
| Upgrade Rollout | Immediate / **Delayed 7 to 45 days** after release | Immediate |
| Scheduling | Hours and days of week | Not restricted |
| Agent Auto-Upgrade itself | Enabled / Disabled | **Disabled** |

**Rollout rate** [V]: during the **first week** of a new release only a **single batch** is upgraded; afterwards the configured **Amount of Parallel Upgrades** applies.

> **Docs inconsistency to know about:** the *Configure global agent settings* page states a maximum of **2000** parallel agent upgrades, the *Guidelines for keeping agents and content updated* page states a maximum of **500**. Both pages were fetched on 2026-12-08. Confirm the cap in your tenant. For exam purposes remember "first week = one batch, then the configured parallel count" and treat the specific maximum as [V-with-conflict].

**Not supported** [V]: auto-upgrade for **Mobile, VDI and Terminal Server (TS)** installations. You cannot upgrade an agent on a **VDI endpoint or golden image**; **reinstall** the target version on the golden image (Citrix App Layering: OS layer only, new version on an OS layer where the agent was not previously installed).

**Monitor** [V] (All Endpoints columns):
| Column | Values |
|---|---|
| Last upgrade status | **In Progress** (there is no Pending state), Completed Successfully, Failed, **No Upgrade** (also for new installs) |
| Last upgrade status time | Timestamp of last status change |
| Last upgrade failure reason | Free-text filter |
| Last upgrade source | Manual Server Upgrade, Auto Upgrade, Local Manual Upgrade |

An Action Center upgrade action can be cancelled **only while Pending** [V]. If an upgrade does not complete, the endpoint **keeps running its installed version**; to move to a known-good release push that package [V].

Phased rollout example for upgrades: control group (diverse, low risk, ~1 week) > 10% > 40% > 80% > 100% [V].

*Critical Environment version* (pin controlled agent version) has a docs page in the index (Harden endpoint security) that was not fetched [K].

### Best practices
- Auto-upgrade is off by default: involve stakeholders before enabling [V].
- Use a **delayed rollout (7 to 45 days)** and a **maintenance-only scope** for servers; schedule outside business hours [V].
- Keep a documented rollback = push the previous package [V].

### Common mistakes
- Waiting for "Pending" in the Last upgrade status column: the first state is **In Progress** [V].
- Trying to auto-upgrade VDI or mobile [V].
- Upgrading macOS agents without approved system extensions [V].
- Expecting a package renamed after upgrade: the original package name stays [V].
- Forgetting the Device Control reboot [V].

### Troubleshooting
| Symptom | Check |
|---|---|
| Upgrade stays In Progress | Endpoint offline or not heartbeating (action starts at next heartbeat); check status and `cytool last_checkin` [V for heartbeat, K-PDF for cytool] |
| Failed | Read **Last upgrade failure reason**; check bandwidth cap, disk space, macOS extensions [V partly] |
| Auto-upgrade not happening | Auto-Upgrade disabled, delay/schedule window not reached, first-week single-batch limit, endpoint is VDI/TS/mobile [V] |
| Need to stop it | Cancel in Action Center while Pending [V] |

### Operational considerations
Uninstalled endpoint: license returns immediately; record deleted after 7 days; data kept for the standard 90 days [V]. Agent resource minimums: Windows 2 GB RAM and 5 GB disk, macOS 512 MB and 5 GB, Linux 4 GB and 10 GB for `/opt/traps` [V].

### Real-world example
A retailer enables auto-upgrade with scope **Only maintenance releases**, rollout **Delayed 14 days**, schedule Sunday 01:00 to 05:00 on the "Stores" profile, and pushes the major release manually to a 200-endpoint pilot first.

### Exam focus
Disabled by default; delay 7 to 45; five-step phased plan; 5,000 per manual action; VDI cannot be upgraded; status values; Action Center cancel.

### Memory aid
**"Upgrade is OFF, delay SEVEN-to-FORTY-FIVE, one batch in WEEK one."**

### Related objectives
[4.2.1](Study-Guide.md#421-content-updates) | [4.4.1 Agents](Study-Guide-Part-3.md#441-agents) | [Domain 1](../Domain%201%20-%20Planning%20and%20Installation/Domain-Overview.md)

---

## 4.2.3 XDR Collector updates

### What it is
XDR Collectors are agent-like collectors installed on Windows/Linux machines that gather logs via XDR Collector profiles [V: manage XDR Collectors page, profile pages in index]. They receive **content updates** and **version upgrades** on a mechanism similar to the agent.

### Why it matters
Collector version drift breaks new profile options and parsing; uncontrolled mass upgrades can disturb log collection on busy servers.

### When it is used
Planned collector version upgrades, quiet-hour scheduling, collector content refresh.

### Where it is configured (UI path)
- Collector list and per-collector actions (alias, **upgrade collector version**, proxy address and port): XDR Collectors Administration page [V].
- Upgrade scheduler: **Settings > Configurations > XDR Collectors > Configuration** [V].

### How it interacts with other components
- Content: when an update exists, XSIAM notifies the collectors; each collector picks a **random time inside a six-hour window** to download [V].
- Machine groups and profiles determine what each collector collects; install packages are created in the console [V titles].
- Data produced is monitored with ingestion metrics (4.3.1). `_collection_timestamp` is **not populated** for XDR Collector paths [V].

### Procedure (key settings) [V]
| Setting | Meaning | Default |
|---|---|---|
| Amount of Parallel Upgrades | Concurrent collector upgrades | **500** (also the maximum) |
| Days in Week | Which days upgrades may run | Every day |
| Schedule | Any time / Specific time (From, To) | Any time |

Click **Save**.

### Best practices
Restrict to a maintenance window; lower the parallel number for fragile hosts [K]; verify ingestion metrics after the window (4.3.1).

### Common mistakes
Confusing **XDR Collector** scheduler (Settings > Configurations > **XDR Collectors** > Configuration) with the **agent** upgrade scheduler (Agent Configurations) [V].

### Troubleshooting
Collector stopped after upgrade: check XDR Collector status in the administration page, health issues of type Collection/Ingestion (4.3.1), and parsing errors for new formats (4.3.3) [V for the pages, K for the specific cause].

### Operational considerations
Collector health issues expose XDR Collector ID, IP and name fields [V].

### Real-world example
A SIEM team limits collector upgrades to Saturday 02:00 to 05:00 with 100 parallel upgrades, then runs a `metrics_view` query for zero-event collectors on Monday.

### Exam focus
Six-hour random window; scheduler path; default 500 parallel; days and time window.

### Memory aid
**"Collectors: Six hours, Five hundred."**

### Related objectives
[4.2.1](Study-Guide.md#421-content-updates) | [4.3.1 Ingestion](Study-Guide-Part-3.md#431-data-ingestion)

---

## 4.2.4 Broker VM updates (and engine upgrade)

### What it is
Broker VM = on-prem VM that collects and forwards data and hosts applets (Syslog, NetFlow, WEC, Local Agent Settings and so on) [V parent session]. Three separate update actions exist: **Broker VM version upgrade**, **independent applet update**, and **image migration** (Debian 13). Engines are a different component with their own upgrade page (same console area).

### Why it matters
Old images cannot be upgraded in place; an unplanned upgrade or migration interrupts Syslog/NetFlow/WEC sources.

### When it is used
New release adoption, applet hot-fix, brokers deployed from images downloaded before **February 22, 2026** (Ubuntu 20.04 or earlier) [V].

### Where it is configured (UI path)
Settings > Configurations > **Data Broker** > **Broker VMs**, Brokers or Clusters tab; right-click broker > Upgrade Broker version / Configure / Generate New Logs [V].

### How it interacts with other components
- **Auto Upgrade**: Broker VM Configure page; enabled by default, any time on all 7 days; can restrict days and time; if disabled, new features need manual upgrade [V].
- **Applets**: if Auto Upgrade is on, applets upgrade automatically; **standalone** = as soon as a version is available; **clusters** = **rolling** upgrade to keep service [V].
- **Notifications** (Notification Center): version available, connectivity lost, disk >90%, reboot required, cluster failover and health, applet activated/deactivated [V].
- **HA cluster**: active/active applets (Syslog, NetFlow, WEC, Local Agent Settings) need a load balancer; active/passive run on the Primary only (Kafka, Network Mapper, CSV, FTP, Files and Folders, DB, Registry Scanner); nodes do not need to talk to each other; heartbeat to the server; unsupported in HA: Cortex Network Scanner, DSPM Fileshare, Registry Scanner, Transporter [V].
- **Local Agent Settings** applet needs access to the same URLs the agents use [V].

### Procedure (key settings)

**A. Upgrade the Broker VM** [V]: Brokers or Clusters tab > right-click > **Upgrade Broker version** (about **5 minutes**). A reboot may be requested afterwards (Notification Center). Table colours: Version orange = past version, green = latest; Apps green/orange/red.

**B. Update an applet independently** [V]: click applet in the APPS column to see its version; orange = WARNING and message "New version available: X.Y.Z"; hover menu > **Update**; status shows **Updating**; returns green (CONNECTED); success is recorded in **Management Audit Logs**.

**C. Migrate to the Debian 13 image** [V]
- Applies to brokers deployed with an image downloaded **before Feb 22, 2026**; reinstall is required before you can upgrade to the latest version.
- First boot does setup that must finish: **do not clone or snapshot while powered on**; shut down gracefully (dashboard Shutdown or TUI Reset).

*Standalone:*
1. Install and configure a new Broker VM from the new image (tenant).
2. **Import Broker VM configuration** from the old broker; keep the option to shut down the old broker (shutdown can take up to **10 minutes** while it offloads the data cache).
3. Keep receiving Syslog/NetFlow/WEC: **Option 1 (recommended)** change the new broker's IP to the old broker's IP (Configure > Network Interfaces); Option 2 repoint devices and the old FQDN DNS record.
4. Optionally remove the old broker from the tenant and the hypervisor.

*HA cluster node (one node at a time):*
1. Install a new broker; add **SSL server certificates**, **trusted CA certificate**, **NTP** servers.
2. **Add the new broker to the cluster.**
3. Update the **load balancer** to send logs to the new node.
4. Shut down the old node; optionally remove it from the load balancer, tenant and hypervisor.

**D. Collect broker logs** [V]: right-click > **Generate New Logs** then **Download Logs** (Download Logs appears only after a previous generation).

**E. Engine upgrade** [V]
- Needed when the Cortex XSIAM **major version** or the **tenant-engine protocol version** changes; the Engines page **Status** column shows engines that need it.
- **Shell-installer engines:** Settings > Configurations > Data Broker > Engines > select > **Upgrade Engine** (engine must be **connected**; takes minutes; new version appears in the Cortex XSIAM Version column).
- **Non-shell** (DEB/RPM/ZIP etc.): remove the engine and do a fresh install.
- `upgrade.conf` variables (shell only), file `/usr/local/demisto/upgrade.conf`: `https_proxy` (case-sensitive, ignores `http_proxy`/`HTTPS_PROXY`), `SERVER_URLS` (use the `api-` tenant address, host only, no `https://`), `TRUST_ANY_CERTIFICATE` (empty `""` = require certificate trust; `-k` = trust any, **do not use in production**; first make sure the host has the CA root, especially behind a proxy), `XSOAR_ENGINE_AUTO_UPGRADE_TMP_DIR` (needed if you used `--target`, unique per engine).
- Connectivity test: create a mock `d1_upgrade.sh` in `/usr/local/demisto`; the cron job removes it within a minute; check `/var/log/demisto/demisto_install.log` for `Validation HTTPS request returned: false` [V]. Wording note: current docs call the server "AgentiX server"; older text says XSIAM server.

### Best practices
- Migrate in a maintenance window; clone **before** first boot, never after power on [V].
- For HA, replace nodes **one at a time**, keep a load-balancer path to a healthy node [V].
- Leave Auto Upgrade on but set a time window; review Notification Center after each upgrade [V].

### Common mistakes
- Trying "Upgrade Broker version" on a Ubuntu 20.04 image: reinstall is required [V].
- Snapshotting a freshly booted broker [V].
- Forgetting certificates/NTP on a new HA node [V].
- Expecting HA clusters to need node-to-node connectivity [V].
- Trying to **Upgrade Engine** on a non-shell install [V].
- Editing `upgrade_engine.sh` variables: they reset after each upgrade, use `upgrade.conf` [V].

### Troubleshooting
| Symptom | Check |
|---|---|
| Upgrade option fails/unavailable | Image older than Feb 22, 2026: migrate [V]; broker disconnected: configuration view only [V] |
| Applet orange after upgrade | New applet version available or minor issue; click applet; use `collection_auditing` [V] |
| Syslog sources silent after migration | New broker IP or DNS not updated [V]; check ingestion metrics (4.3.1) |
| Engine upgrade fails | Cron job not running, proxy variables missing, disk space, custom `--target` path not set for upgrade; read `/tmp/demisto_install.log` [V] |

### Operational considerations
Broker VM Prometheus monitoring is off by default (port 9100 metrics URL) [V]. Internal docker subnet defaults to 172.17.0.1/16 and must be /8 to /24 [V]. A `?` icon marks an expired Broker VM; generate a new token and re-register to restore config [V].

### Real-world example
An HA pair of syslog brokers on Ubuntu 20.04 is replaced node by node: new node A registered and added to the cluster, load balancer pool updated, old node A shut down; repeat for node B. Zero sustained loss because the other node kept listening.

### Exam focus
Debian 13 / Feb 22, 2026 cutoff; Upgrade ~5 min; applet independent update behaviour (standalone immediate, cluster rolling); migration option 1 = reuse IP; HA steps order; engine shell vs non-shell.

### Memory aid
**"Old image? Reinstall. New applet? Update. HA? One node at a time, load balancer last."**

### Related objectives
[4.3.1 Ingestion](Study-Guide-Part-3.md#431-data-ingestion) | [4.4.2 Integrations and engines](Study-Guide-Part-3.md#442-integrations-and-engines) | [Domain 1 Planning and Installation](../Domain%201%20-%20Planning%20and%20Installation/Domain-Overview.md)
