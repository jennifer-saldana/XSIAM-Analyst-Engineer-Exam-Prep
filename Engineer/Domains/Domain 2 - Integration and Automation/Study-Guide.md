[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Study Guide - Domain 2: Integration and Automation (Part 1 of 3)

**Docs snapshot: fetched 2026-12-08.** Tags: **[V]** verified in a fetched page, **[K]** product knowledge to confirm in the tenant or docs.

## Reading order

| Order | File | Covers |
|---|---|---|
| 1 | **Study-Guide.md** (this file) | Objective 2.1 Onboard data sources |
| 2 | [Study-Guide-Part-2](Study-Guide-Part-2.md) | 2.2 Integrations and feeds, 2.3 Marketplace |
| 3 | [Study-Guide-Part-3](Study-Guide-Part-3.md) | 2.4 Automation workflow (2.4.1 Plan, 2.4.2 Playbook tasks, 2.4.3 Customize, 2.4.4 Debug) |

Companion files: [Key-Concepts](Key-Concepts.md), [Configuration-Tasks](Configuration-Tasks.md), [Troubleshooting](Troubleshooting.md), [XQL-Examples](XQL-Examples.md).

Terminology: the datasheet says incident and alert; current docs say case and issue [V]. See [Domain-Overview](Domain-Overview.md#3-terminology-datasheet-vs-current-docs).

---

## 2.1 Onboard data sources

Datasheet wording: *Onboard data sources (e.g., endpoint, network, cloud, identity)*.

### What it is
Onboarding a data source means choosing an ingestion method, configuring it, and proving that events land in the right dataset with acceptable freshness. XSIAM offers several ingestion methods [V]:

| Method | Typical use | Where configured [V] |
|---|---|---|
| **Connectors** (unified wizard with capabilities and sub-capabilities) | Cloud and SaaS sources, posture, TI, automation | Settings -> Data Sources & Integrations -> + Add New |
| **Standard data collectors** (via the Data Source Onboarder) | Okta, Amazon S3 and similar | Settings -> Data Sources & Integrations -> + Add New |
| **Broker VM applets** | Syslog, Windows Event Collector, NetFlow, Kafka, CSV, database, files and folders, FTP, local agent settings and others | Settings -> Configurations -> Data Broker -> Broker VMs |
| **XDR Collectors** | Log files and Windows event logs from machines (Filebeat, Winlogbeat) | Settings -> Configurations -> XDR Collectors |
| **CSP onboarding** | AWS, Azure, GCP, OCI (plus Alibaba, IBM Cloud) | Settings -> Data Sources & Integrations -> + Add New |
| **HTTP log collector** | Any sender that can POST over HTTPS | Settings -> Data Sources & Integrations -> + Add New -> HTTP |
| **Marketplace content packs** | Vendor integrations, parsing and dashboards | Settings -> Configurations -> Marketplace |
| **Palo Alto Networks integrations** | NGFW, Prisma Access, Cloud NGFW, Strata Cloud Manager | + Add New |

The **XDR agent** is also a source for endpoint telemetry [V: listed under data ingestion methods].

### Why it matters
No data, no detections, no automation. This is 30% of the exam and every other objective depends on it. Questions typically ask you to pick the right collector for a source, spot a limit that breaks a design (UDP 4 KB, 64 KB newline framing, 10 MiB HTTP body), or read a verification signal.

### When it is used
- New tenant build-out and each time a new log source is introduced.
- Replacing deprecated collectors (Strata Logging Service / Cortex Data Lake collectors, Okta standard collector) [V].
- Reducing regional bandwidth with syslog fallback for firewalls [V].
- Scaling out when a Broker VM or collector reaches its throughput ceiling.

### Where it is configured (UI path)
- Connectors, standard collectors, CSP onboarding, Data Source Onboarder, HTTP, NGFW: **Settings -> Data Sources & Integrations -> + Add New** [V].
- Broker VM applets: **Settings -> Configurations -> Data Broker -> Broker VMs -> Brokers or Clusters tab -> APPS -> Add** [V].
- XDR Collectors: **Settings -> Configurations -> XDR Collectors** (Installers, Groups, Policies, Profiles, Configuration, Administration) [V].
- Cloud Identity Engine: **Settings -> Configuration -> Integrations -> Cloud Identity Engine** [V].
- Credentials vault: **Settings -> Configurations -> Integrations -> Credentials** [V].
- Health issues: **Settings -> Health Issues** [V].

### How it interacts with other components
- Parsing and data model rules (Domain 3) turn raw events into datasets and XDM. Standard data sources parse and normalise to XDM and are focused on collection only [V].
- Correlation rules and analytics consume the datasets; ingestion health correlation rules generate health issues [V].
- Broker VM high availability clusters, proxying (Local Agent Settings) and certificate handling link to Domain 1.
- Marketplace packs deliver parsers, modeling and dashboards for the source (Objective 2.3).
- Playbooks can enrich fetched issues, but **ingestion health issues are not dispatched into cases, so they cannot trigger playbooks** [V].

### Procedure (key settings)
Generic onboarding loop:

1. Identify source type and volume (events per second, message size, protocol).
2. Pick the method (decision table below).
3. Configure (collector, instance, certificates, vendor/product values).
4. Verify connectivity (APPS green dot, Last communication, instance status).
5. Verify data (XQL on the dataset, freshness, no zero-event gaps).
6. Add monitoring (health correlation rule on `metrics_view`).

**Method decision table**

| Source | Preferred method | Why |
|---|---|---|
| Endpoint with XDR agent | Agent | Native telemetry |
| Linux/Windows host log files without an agent | XDR Collector (Filebeat) | Lightweight shipper [V] |
| Windows event logs from many servers | Windows Event Collector applet on Broker VM, or Winlogbeat via XDR Collector | WEF/WEC, mutual TLS [V] |
| Network device sending syslog | Syslog Collector applet | Up to 90,000 lps recommended [V] |
| Flow data | NetFlow Collector applet | NetFlow 5, 9, IPFIX [V] |
| Palo Alto Networks firewall (same region, bandwidth fine) | NGFW direct integration | Logs via cloud logging [V] |
| Firewall in another region or bandwidth-constrained | Syslog CEF to Broker VM | Documented fallback [V] |
| App that can POST JSON | HTTP collector | Token auth, up to 80,000 events/s [V] |
| Cloud provider accounts | CSP onboarding (connector wizard) | Posture + logs [V] |
| Identity (Okta, Entra) | Connector or content pack integration | Okta standard collector is deprecated [V] |

### Best practices
- Use connectors first on new tenants (connector-first after 2026-07-26) [V].
- Record vendor/product values deliberately: they drive dataset names `<vendor>_<product>_raw` [V].
- Size Broker VMs to the documented recommendation (4 cores / 8 GB / 512 GB) and plan HA for critical syslog [V: sizing; K: HA design choices].
- Monitor from day one with a "no logs for N" correlation rule [V].
- Keep scope decisions for CSP onboarding in mind: scope cannot be expanded after deployment [V].

### Common mistakes
- Configuring UDP syslog for messages over 4 KB (truncated) [V].
- Expecting non-transparent TCP framing to carry messages over 64 KB (dropped and connection closes) [V].
- Choosing a reserved port for the syslog collector [V].
- Assuming "Connected" for a cloud instance means discovery has finished [V].
- Using Cortex Data Lake / Strata Logging Service collectors on new tenants [V].
- Forgetting that Syslog port/protocol cannot be changed after configuration [V].
- Deleting an XDR Collector installer package: collectors installed from it can no longer register [V].

### Troubleshooting
Short list (full tables in [Troubleshooting](Troubleshooting.md)):
- Received greater than sent in Syslog metrics -> connectivity problem to the tenant [V].
- Instance status order in connectors: Error, Authorization Failure, Warning, Connected [V].
- Collector status changes are in `collection_auditing` [V].
- Health issues are under Settings -> Health Issues, with "Investigate in XQL query" [V].

### Operational considerations
- Broker VM images downloaded **before 2026-02-22** (Ubuntu 20.04 or earlier) must be reinstalled with the Debian 13+ image before upgrade [V].
- Some applets require the **Data Collection add-on** [V].
- Ingestion health metrics need **Cortex - Analytics** enabled; the feature is BETA [V].
- Pending CSP instances are removed after 30 days [V].

### Real-world example
A manufacturer has 40 Linux servers writing JSON logs to files, 12 Cisco switches sending syslog, and an Okta tenant. Design: XDR Collector with a Filebeat profile for the servers, a Syslog Collector applet on an HA Broker VM pair for the switches (TCP, octet framing if messages are large), and the Okta connector. Verification: dataset queries per source plus a one-hour "no logs" correlation rule.

### Exam focus
Match source to method, know limits and defaults, know the UI path, and know the first verification step. Datasheet examples: endpoint, network, cloud, identity.

### Memory aid
**"C-B-X-H-P"**: Connectors, Broker VM, XDR Collectors, HTTP, Palo Alto integrations. Syslog limits: **4 - 64 - 90**: 4 KB UDP, 64 KB newline TCP, 90K lps.

### Related objectives
[2.2](Study-Guide-Part-2.md#22-configure-automation-and-feed-integrations) | [2.3](Study-Guide-Part-2.md#23-implement-and-maintain-marketplace-content-packs) | [Domain 3](../Domain%203%20-%20Content%20Optimization/Domain-Overview.md) | [Domain 4](../Domain%204%20-%20Maintenance%20and%20Troubleshooting/Domain-Overview.md)

---

## 2.1.A Network data sources: Broker VM applets

### Broker VM basics [V]
- Hardware: 4 cores / 8 GB RAM / 512 GB thin-provisioned. Agent-proxy only: 2 cores. Installer or content caching: 8 cores and 1024 GB. Bandwidth above 10 Mbit/s; outbound about 25% of inbound, up to 50% in bad cases.
- Image formats: QCOW2 (Alibaba, KVM, Nutanix AHV 10.3+), VMDK (AWS, GCP), VHD (Azure, Hyper-V 2012+), OVA (ESXi 6.5+).
- Applets are managed per broker or per cluster in the APPS column. A green dot means the applet is connected.

### Syslog Collector [V]

| Setting | Detail |
|---|---|
| Throughput | Up to 90,000 logs per second with the recommended Broker VM |
| Ports | Up to 100 ports per Syslog Collector configuration |
| Protocols | TCP, Secure TCP, UDP. Default 514/UDP |
| Immutable | Port and protocol cannot be changed after configuration |
| UDP | 4 KB read buffer; longer messages truncated |
| TCP newline (non-transparent) framing | 64 KB; larger messages dropped and the connection closes |
| TCP octet framing | No explicit limit (memory); recommended above 64 KB |
| Formats | Auto-Detect (default), CEF, LEEF, CISCO, CORELIGHT (not UDP), RAW |
| Vendor/product | For CEF/LEEF the values in the log override configured ones; if both blank -> "unknown" |
| Secure TCP | Server certificate and key in PEM; optional CA for mutual auth; minimum TLS 1.0 or 1.2 (default 1.2) |
| Reserved ports | 0-1024 except 514; 63000-65000; 4052, 4369, 5671, 5672, 5986, 6379, 8000, 8888, 9100, 15672, 28672 |
| Source Network | Overlapping rules evaluated in row order (drag to reorder) |

Metrics tab: connectivity status, logs received vs sent, resources. Received > sent suggests a connectivity problem to the tenant [V].

### Windows Event Collector (WEC) [V]
- Needs Broker VM 8.0+, Windows Server 2012 R2+ for the sources, and an FQDN registered in DNS (in an HA cluster, the FQDN points to a load balancer).
- Output datasets: `xdr_data` and `microsoft_windows_raw`.
- Defaults: Source `ForwardedEvents`, Min Event Level `Verbose`, Event IDs Group `All`. The default collects Palo Alto Networks predefined Security events; removing the Security collector breaks detection; "Restore to Default" fixes it.
- Authentication is mutual TLS; the WEF client certificate is downloaded as PFX protected by an export password you define.
- Windows side: Subscription Manager URL via GPO; certificate on every WEF server (Local Machine); Windows Remote Management automatic; Network Service in Event Log Readers; audit policies enabled on DCs (WEC controls only querying, not logging).
- Certificate expiry notifications start 30 days before expiry and arrive daily. Renew with the documented renew procedure.

### NetFlow Collector [V]
- NetFlow 5, 9, IPFIX; default UDP 2055.
- Sizing: 4 CPUs up to 50K FPS; 8 CPUs up to 100K FPS. Recommended maximum 50 collectors per applet at about 50K FPS aggregated.
- Default dataset `ip_flow_ip_flow_raw` (pattern `<vendor>_<product>_raw`).
- First matching port rule wins. Without an "Any" rule, flows from non-configured exporters are discarded.

### Other applets
Kafka, Network Scanner, CSV, Database, DSPM Database, DSPM Fileshare, Files and Folders, FTP, Local Agent Settings, Network Mapper, Registry Scanner, Transporter exist in the applet list [V: listed]. Details not fetched -> [K].

**Local Agent Settings** [V]: the Broker VM acts as proxy for agents and XDR Collectors and as a content cache; it is transparent, does not decrypt TLS, and hides the agent IP.

### Common exam trap
Choosing UDP for large multi-line messages, or picking newline framing when the sender uses messages over 64 KB. Answer: TCP with octet framing.

---

## 2.1.B Endpoint-style log sources: XDR Collectors

### Components [V]
| Element | Detail |
|---|---|
| Installer | Settings -> Configurations -> XDR Collectors -> Installers -> Create. Name up to 100 chars; Windows or Linux; downloads: Windows 64-bit installer, Linux RPM, DEB or SH |
| Groups | Dynamic or static; IPv4 only |
| Policy | Name up to 30 chars; no profile -> Default profile; evaluated top to bottom, first match wins |
| Profiles | Windows: Filebeat (v8.15 on 64-bit, v7.17.1 on 32-bit), Winlogbeat, Settings; Linux profiles too. At least one fileset enabled. gzip compressed files unsupported; events over 5 MB unsupported |
| Upgrade | Administration -> select -> Upgrade -> package; delivered at next heartbeat; up to 500 machines; monitor/cancel in Action Center |
| Upgrade scheduler | Configuration: Amount of Parallel Upgrades (max/default 500), Days in Week, Schedule (Any time or Specific time) |
| Machine requirements | Linux: 2.3 GHz dual-core, 4 GB RAM (8 recommended), 10 GB disk. Windows: 2 GB RAM, 200 MB disk (20 GB recommended). TCP 443 to the server |

Datasets: Filebeat -> `<vendor>_<product>_raw` (for example `nginx_nginx_raw`); Winlogbeat -> `microsoft_windows_raw` by default and also `xdr_data` (preset `xdr_event_log`) [V].

Constraints [V]: collectors cannot be moved between managing servers (uninstall and reinstall); deleting an installer package stops registration of collectors installed from it.

### Study cue
XDR Collector = **files and event logs shipped by Filebeat/Winlogbeat**, configured through profiles, applied by policies on groups.

---

## 2.1.C Network data sources: Palo Alto Networks firewalls

- **Direct NGFW/Panorama integration**: Settings -> Data Sources & Integrations -> + Add New -> NGFW [V].
  - Prereqs: Super User on both sides for cross-account; Panorama needs the Cloud Services plugin; log forwarding profiles on rules; cloud logging licences pulled on the firewall.
  - PAN-OS 10.1+ needs a per-firewall certificate; 10.0 and earlier use one global PSK. Cortex does not validate firewall credentials.
  - Validate with **Last communication** and `dataset = panw_ngfw_system_raw | filter log_source_id = "<SN>"`.
  - Datasets: `panw_ngfw_{auth,filedata,globalprotect,hipmatch,system,threat,traffic,url,userid,config,tunnel}_raw`. Stitched data in `xdr_data` or preset `network_story`.
- **Strata Logging Service / Cortex Data Lake collectors**: deprecated for new tenants; use the Cortex Native Data Lake. Migrate with **Migrate Devices**; rollback not supported; automatic migration 2 weeks before the SLS contract ends [V].
- **Syslog CEF fallback**: for firewalls in another region or bandwidth limits; custom CEF format on the firewall (character limit 2048); firewall Syslog HOSTNAME format set to ipv4-address [V].
- Other PAN integrations exist: Prisma Access, Cloud NGFW, Prisma Access Browser, Strata Cloud Manager, Cortex XDR [V: listed].

---

## 2.1.D Cloud data sources: CSP onboarding [V]

- Supported CSPs: AWS, Azure, GCP, OCI, Alibaba Cloud, IBM Cloud. Requires a Premium licence or the Cloud Posture Security / Cloud Runtime Security add-on.
- Wizard (Phase 1): partition, scope, scan mode, deployment method, filters, capabilities, tags, audit logs, template generation.

| Scope | AWS | GCP | Azure | OCI |
|---|---|---|---|---|
| Entire org | Organization | Organization | Tenant / Entra ID-only | Tenancy |
| Group | OU | Folder | Management Group | n/a |
| Single | Account | Project | Subscription | n/a |

- Alibaba and IBM: single account only. OCI: tenancy only. **Scope cannot be expanded after deployment.**
- Scan mode: **Cloud scan** (recommended, no setup) or **Outpost** (runs in customer's own account; one outpost per account; not for Alibaba, IBM, OCI). Manual onboarding exists for AWS, Azure, GCP.
- Asset discovery and CSPM are always enabled; other capabilities optional.
- Filters: both include or both exclude. Exclusions do not remove deployed roles (AWS StackSet still deploys roles; `DeploymentTargetOUs` parameter limits this); audit log collection is unaffected.
- Default tag `managed_by: paloaltonetworks`. Audit logs: Custom or Automated; not for Alibaba or IBM.
- Pending instance removed after 30 days. "Connected" does not mean discovery is complete.
- Troubleshoot: Cloud Instances page statuses Connected, Warning, Error, Disabled.

Other cloud log paths (Amazon S3, Azure Event Hub, GCP Pub/Sub) are named in the ingestion methods overview [V]; step detail pages were not fetched [K].

---

## 2.1.E Identity data sources

| Source | Method | Notes |
|---|---|---|
| Cloud Identity Engine (CIE) | Settings -> Configuration -> Integrations -> Cloud Identity Engine | Optional, but required for Identity Analytics detection rules; same region as tenant; supports on-prem AD and Microsoft Entra; dataset `pan_dss_raw`; wait about 10 minutes after activation; "Risk signal sharing to CIE" checkbox [V] |
| Okta | Connector, content pack (tenants onboarded before 2026-07-26), or standard collector | Standard collector labelled "Okta (Deprecated)". Content pack integrations: Okta IAM, Okta v2, Okta Event Collector [V] |
| Microsoft Entra ID | Connector | Identity Posture and Security Posture capabilities; Tenant ID, Client ID, Client Secret via app registration (Graph API); Business Premium or Entra ID P1 [V] |
| Tenant user login | Customer Support Portal (default) or SAML 2.0 SSO | SSO needs Instance Administrator or Account Admin; login via tenant FQDN; relay state set to FQDN; per-tenant; JIT provisioning; SAML group mapping; least-privilege Default Role [V] |

---

## 2.1.F Verifying ingestion [V]

1. **Connectivity**: Syslog metrics, APPS dot, Last communication (NGFW), instance status (connectors).
2. **Data present**: `dataset = <vendor>_<product>_raw | limit 10`.
3. **Freshness**: `metrics_view` preset; `data_freshness_*` metrics; latency via `timestamp_diff(_insert_time, _time, "SECOND")`.
4. **Gaps**: correlation rule on `metrics_view` with `total_event_count_sum = 0`.
5. **Collector changes**: `dataset = collection_auditing`.

Key facts: `metrics_source`/`metrics_view` aggregate in 5-minute periods; only non-zero rows are in `metrics_source`, `metrics_view` fills zeros at runtime (prefer the preset). Freshness buckets 0, 30, 60, 300, 3600, 86400, 604800 seconds; `data_freshness_max_delay` is a bucket, not an exact delay. The monitoring mechanism is BETA, does not distinguish lag from loss, and issues cannot trigger playbooks. Full queries: [XQL-Examples](XQL-Examples.md).

Continue: [Study-Guide-Part-2](Study-Guide-Part-2.md).
