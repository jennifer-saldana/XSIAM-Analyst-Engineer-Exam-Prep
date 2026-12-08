[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Configuration Tasks - Domain 2

**Docs snapshot: fetched 2026-12-08.** Each task lists prerequisites, numbered steps with UI paths, a verification step and a rollback. [V] = read in a fetched page; [K] = confirm in your tenant. Placeholders such as `<API_KEY>` stand for secrets that must never be written into documents or playbooks. UI labels can vary slightly between tenant versions.

---

## CT-1 Configure a Syslog Collector applet (Objective 2.1 network)

**Prerequisites:** a registered Broker VM (Domain 1); the Data Collection add-on where required [V]; the sender's protocol, message size and vendor/product known; a port not in the reserved list [V].

1. Settings -> Configurations -> Data Broker -> Broker VMs [V].
2. Open the **Brokers** or **Clusters** tab, find the broker, open **APPS** -> **Add** -> **Syslog Collector** [V].
3. Choose the protocol: UDP only for messages under 4 KB; TCP with newline framing for messages up to 64 KB; **TCP with octet framing** above that; Secure TCP when logs must be encrypted [V].
4. Choose a port (default 514/UDP). Avoid reserved ports (0-1024 except 514, 63000-65000, 4052, 4369, 5671, 5672, 5986, 6379, 8000, 8888, 9100, 15672, 28672). **Port and protocol cannot be changed later**; plan before saving [V].
5. Select the format: Auto-Detect (default), CEF, LEEF, CISCO, CORELIGHT (not UDP) or RAW. Set Vendor and Product (CEF/LEEF values in the log override them; blank on both gives "unknown") [V].
6. For Secure TCP upload a server certificate and private key (PEM), optional CA for mutual authentication, and keep the minimum TLS at 1.2 (default) [V].
7. If you use several Source Network rows, drag them into the intended order; overlap is evaluated in row order [V].
8. Save and allow the sender to reach the broker IP and port (firewall rules are a Domain 1 task) [K].

**Verify:** APPS shows a green dot; the Metrics tab shows logs received and sent increasing with received not greater than sent [V]; `dataset = <vendor>_<product>_raw | limit 10` returns rows [V pattern].

**Rollback:** remove or disable the applet entry; because port/protocol are immutable, create a new collector entry for a change rather than editing [V implication].

---

## CT-2 Deploy an XDR Collector with a Filebeat profile (Objective 2.1 endpoint)

**Prerequisites:** target machine meets requirements (Linux 2.3 GHz dual-core, 4 GB RAM, 10 GB disk; Windows 2 GB RAM, 200 MB disk) and can reach the tenant on TCP 443 [V].

1. Settings -> Configurations -> XDR Collectors -> **Installers** -> Create. Name up to 100 characters; platform Windows or Linux [V].
2. Download the package (Windows 64-bit installer; Linux RPM, DEB or SH) and install it on the target [V].
3. **Profiles**: add a Filebeat profile (v8.15 on 64-bit Windows, v7.17.1 on 32-bit); enable at least one fileset; avoid gzip files and events over 5 MB [V].
4. **Groups** -> + Add Group (dynamic or static; IPv4 only) [V].
5. **Policies** -> + Add Policy; name up to 30 characters; bind group and profile. Order policies top to bottom because the first match wins; no profile means the Default profile [V].
6. Optional upgrade settings under **Configuration**: Amount of Parallel Upgrades (max and default 500), Days in Week, Schedule [V].

**Verify:** Settings -> Configurations -> XDR Collectors -> Administration lists the collector; query `<vendor>_<product>_raw` (for example `nginx_nginx_raw`) [V]; Winlogbeat data in `microsoft_windows_raw` [V].

**Rollback:** remove the machine from the policy group (or uninstall the collector); do not delete the installer package while collectors still need to register [V].

---

## CT-3 Configure an HTTP log collector (Objective 2.1 network/app)

**Prerequisites:** sender can POST over HTTPS with headers; payload format known [V].

1. Settings -> Data Sources & Integrations -> + Add New -> **HTTP** [V].
2. Name it; choose format (Raw, JSON, CEF, LEEF) and compression (gzip or uncompressed). For Raw set the multiline parsing regex if needed [V].
3. **Save & Generate Token**; store the key in your secret store. Do not paste it into scripts or documents [V].
4. Configure the sender: `POST https://api-<tenant external URL>/logs/v1/event` with header `Authorization: <API_KEY>` [V]. Keep TLS verification enabled on the sender.
5. Keep bodies at 1 MiB (10 MiB maximum) and each record under 5 MB; stay under 400 requests per second per endpoint [V].

**Verify:** HTTP 200 from the endpoint and rows in `<vendor>_<product>_raw`. Codes: 401 wrong token or collector deleted/disabled; 404 wrong URL; 413 payload too large; 500 wrong log format; 429 rate limit [V].

**Rollback:** disable the collector; the sender then receives 401 [V]. Regenerate the token if exposure is suspected [K].

---

## CT-4 Onboard a cloud account (Objective 2.1 cloud)

**Prerequisites:** Premium licence or Cloud Posture / Runtime Security add-on; permissions in the CSP to deploy the generated template [V].

1. Settings -> Data Sources & Integrations -> + Add New -> choose the CSP (AWS, Azure, GCP, OCI, Alibaba, IBM) [V].
2. Select partition and **scope** (organization, group, or single). Scope cannot be expanded later [V].
3. Choose scan mode: **Cloud scan** (recommended) or **Outpost** (customer account, one per account; not for Alibaba, IBM, OCI) [V].
4. Select deployment method (template based or manual for AWS, Azure, GCP) [V].
5. Set filters: both include or both exclude. Exclusions do not remove roles deployed by an AWS StackSet; use `DeploymentTargetOUs` to limit [V].
6. Choose capabilities (asset discovery and CSPM always on), tags (default `managed_by: paloaltonetworks`) and audit logs (Custom or Automated; not Alibaba/IBM) [V].
7. Generate the template and apply it in the CSP before the 30-day pending expiry [V].

**Verify:** instance status on the Cloud Instances page moves from pending to Connected; remember Connected does not mean discovery is complete [V]. Check audit log datasets for data [K].

**Rollback:** disable the instance (Disabled status exists) and remove the deployed stack or roles in the CSP [V status; K procedure].

---

## CT-5 Onboard identity sources (Objective 2.1 identity)

**Cloud Identity Engine** [V]
1. Settings -> Configuration -> Integrations -> Cloud Identity Engine. Ensure CIE is in the same region as the tenant.
2. Activate and wait about 10 minutes. Directory data lands in `pan_dss_raw`.
3. Optionally enable "Risk signal sharing to CIE".

**Okta / Entra ID** [V]
1. Prefer the connector: Settings -> Data Sources & Integrations -> + Add New -> Okta or Microsoft Entra ID.
2. For Entra, register an app (Graph API) and provide Tenant ID, Client ID and Client Secret using `<CLIENT_SECRET>` from your vault. Account plans: Business Premium or Entra ID P1.
3. Avoid the deprecated Okta standard collector on new work.

**Verify:** CIE status and `pan_dss_raw` rows; Okta/Entra instance status Connected and log datasets populated [K for dataset names beyond `pan_dss_raw`].

**Rollback:** disable the instance or connector; remove the app registration or API token at the vendor.

---

## CT-6 Create an ingestion health correlation rule (Objective 2.1 verify)

**Prerequisites:** Cortex - Analytics enabled; feature is BETA [V].

1. Settings -> Detection & Threat Intel -> Correlation Rules (path [K]) -> Add.
2. Query (documented pattern): `preset = metrics_view | comp sum(total_event_count) as total_event_count_sum by _collector_id, _collector_ip, _collector_name, _collector_type, _final_reporting_device_ip, _final_reporting_device_name, _broker_device_id, _vendor, _product | filter total_event_count_sum = 0` [V].
3. Schedule hourly with a 1-hour timeframe; enable issue suppression; action Generate issue; Domain Health; severity High; type Ingestion; use the preconfigured field mapping [V].

**Verify:** run the query manually; confirm issues appear under Settings -> Health Issues [V].

**Rollback:** disable the rule. Remember that these health issues are not dispatched into cases and cannot trigger playbooks [V].

---

## CT-7 Forward notifications to Slack, a syslog receiver and Splunk (Objective 2.2)

**Slack** [V]
1. Settings -> Configurations -> Integrations -> External Applications -> Add Application -> Slack.
2. Install using the link provided in Cortex (not from the Slack Marketplace); authorise.
3. Configure notification forwarding.

**Syslog receiver** [V]
1. Add Application -> Syslog; enter name, destination (IP or FQDN), port, facility, protocol (TCP, UDP, TCP+SSL).
2. For TCP+SSL upload the receiver certificate (validated). Allow-list the documented per-region forwarding IPs on the receiver firewall.

**Splunk** [V]
1. In Cortex Gateway: Permission Management -> Egress Configurations -> add a Path with Flow = Splunk and the HEC FQDN only (no scheme, port or path). Requires Account Admin or Instance Admin.
2. Settings -> Configurations -> Integrations -> External Applications -> Add Application -> Splunk; HEC URL must be HTTPS; enter `<HEC_TOKEN>`; Test; Connect.

**Verify:** use the application's Test action; check the receiving side for a test event [K]. Verify fails if egress is missing [V].

**Rollback:** remove the application and the egress path; revoke the Slack authorisation or HEC token at the destination.

---

## CT-8 Create an integration instance and credentials (Objective 2.2 authentication)

**Prerequisites:** the integration pack is installed (CT-11) [V].

1. Settings -> Configurations -> Integrations -> Credentials -> New Credential: name, username, workgroup, password or certificate. Required permissions: Integrations View, Data Sources View, External Issue Mapping View [V]. Alternatively use an external vault; secrets are then not stored in Cortex [V].
2. Settings -> Data Sources & Integrations -> search -> Add Instance. Select credentials with "Switch to credentials" (hidden if Credentials permission is None) [V].
3. Set Run mode: Always (default) or On Demand [V]. Set the fetch interval (1 minute default) if fetching [V]. Choose an engine under "Run on" if needed [V].
4. **Test**, then Save & Exit [V].

**Verify:** the Test succeeded; for a fetching instance, new issues or events appear; use the Troubleshooting Instances dashboard if not [V]. On 401 recheck credentials, token expiry, API settings [V].

**Rollback:** disable the instance. When re-enabling later, use **Reset the "last run" timestamp** to avoid a backlog [V].

---

## CT-9 Configure a TI feed and a feed-delta job (Objective 2.2 feeds)

**Prerequisites:** TIM entitlement (Premium or add-on) [V]; feed pack installed.

1. Settings -> Data Sources & Integrations -> Add Instance (feed). Set Fetches indicators, URL, Feed Fetch Interval, Indicator verdict, Source reliability, and the Indicator Expiration Method (Indicator Type, Time Interval, Never Expire, When removed from the feed) [V].
2. Leave "Trust any certificate (not secure)" **off**; use system proxy settings if required [V].
3. For rate-limited feeds (Whois, MITRE ATT&CK) set the instance to run on an engine [V].
4. Investigation & Response -> Automation -> Jobs -> New Job -> **Triggered by delta in feed**; choose Any feed or Specific feeds; select a playbook that ends with the `closeInvestigation` built-in command [V].

**Verify:** indicators appear in the indicator store [K]; the delta job runs only after a change following the initial fetch [V]. Use "Reset last seen" on the feed instance to reprocess [V].

**Rollback:** disable the job and the feed instance. If the job owner is removed the job fails [V].

---

## CT-10 Install an engine and run an integration on it (Objective 2.2)

**Prerequisites:** a Linux host with outbound TCP 443 to the tenant; for DEB/RPM, Docker or Podman, IPv4 forwarding and Python installed manually [V].

1. Settings -> Configurations -> Data Broker -> Engines -> create an engine and choose the installer type (Shell, DEB, RPM, ZIP, Configuration) [V]. Multiple engines on one machine only with the Shell installer [V].
2. Install; ensure `"python.engine.docker": true` and `"powershell.engine.docker": true` in `/usr/local/demisto/d1.conf` when needed, then restart `d1` [V].
3. Optionally create a load-balancing group (test with a single engine first; avoid long-running integrations on groups) [V].
4. In the integration instance set "Run on" to the engine or group; from the CLI use `using` [V].

**Verify:** engine shows connected; run the instance Test; logs in `/var/log/demisto` [V]. Docker problems: `systemctl status docker`, `docker run hello-world`, docker group membership for `demisto` [V].

**Rollback:** switch the instance back to no engine; delete the engine; for groups remember the group disappears when the last engine leaves [V].

---

## CT-11 Install, update, revert and delete a content pack (Objective 2.3)

1. Settings -> Configurations -> Marketplace -> Browse; review Details, Content, Dependencies and Version History [V].
2. **Install** (one pack at a time) -> Cart -> Install -> **Refresh content** [V]. Mandatory dependencies are added automatically [V].
3. **Update**: Installed Content Packs -> Update available -> Version History -> Update -> Install -> Refresh content [V].
4. **Revert**: Version History -> Revert to this version -> Cart -> Downgrade (items absent from the target version are deleted, including detached playbooks and scripts using the pack's other scripts) [V].
5. **Delete**: Installed Content Packs; removes all content including detached and customised content; cannot be restored [V].

**Verify:** the pack shows the expected version; integrations appear in Data Sources & Integrations (use the Pack Version filter for "Update Available") [V].

**Rollback:** one-click revert from Version History (see side effects above) [V]. Test in dev first [V].

---

## CT-12 Promote custom content with a remote repository (Objective 2.3)

**Prerequisites:** a dev (push) tenant; Scripts and Playbooks enabled with Edit Public; Cases and Issues View/Edit; for Git, an **empty branch** [V].

1. Settings -> Configurations -> Remote Repository Content -> User-Defined Content; choose built-in or private Git (GitHub, GitLab, Bitbucket, on-prem) [V].
2. Push from the dev tenant (all custom content syncs; exclude individual items but not packs) [V].
3. On the production (pull) tenant, pull the content [V].
4. Export unsupported items separately: dashboards, lists, parsing rules, data model rules, correlation rules (Settings -> Configurations -> General -> Server Settings -> Custom Content) [V].

**Verify:** the content and version appear on the pull tenant; check the version match before pushing [V].

**Rollback:** restore a previous repository version [K]; when switching repositories choose "Existing content on your tenant" to retain version history [V].

---

## CT-13 Create an automation rule (Objective 2.4.1)

**Prerequisites:** Scripts and Playbooks enabled with Edit Public Playbooks; at least Viewer access to the playbook [V].

1. Investigation & Response -> Automation -> Automation Rules -> add rule. WHEN: Issue is created [V].
2. Add conditions; choose the action: run a playbook or a Quick Action [V]. Set execution priority (Critical, High, Medium default, Low) [V].
3. Order rules; the first match runs and only on initial ingestion [V].

**Verify:** trigger a test issue; confirm the run in `playbook_runs` (production runs only) [V].

**Rollback:** disable the rule; disabled playbooks will not run [V].

---

## CT-14 Configure task error handling (Objective 2.4.2)

1. In the playbook, open a Standard or Conditional task that uses a script [V].
2. Error Handling: Stop, Continue, or Continue on error path [V].
3. On Error tab: set Number of retries and retry interval [V].
4. Add a task using `GetErrorsFromEntry` (Common Scripts) on the error path; errors are in `task.id.error` in context [V].
5. For AI Prompt tasks raise "Execution timeout (seconds)" on the Advanced tab if a 504 `DEADLINE_EXCEEDED` occurs [V].

**Verify:** run in the debugger with an output override simulating an error [V]. **Rollback:** restore the previous playbook version via version history [V].

---

## CT-15 Filters, Extend Context and lists (Objective 2.4.3)

1. In a task input, open the curly-brace context button -> Filters and Transformers; build Get, Filter, Transformer; click Test [V].
2. Advanced tab -> run the command with `raw-response=true` first, then Extend Context with the keys you need [V].
3. Advanced tab -> Indicator Extraction: leave None unless needed [V].
4. Create a list and reference it as `${lists.<name>}`; keep under 209,715 characters; restrict access (default all users read/edit) [V].

**Verify:** debugger context shows the expected key. **Rollback:** version history restore [V].

---

## CT-16 Test a playbook with the debugger (Objective 2.4.4)

1. Open the playbook -> test/debug. Choose New Mock Issue or Existing Issue (last 50 plus owned/joined) [V].
2. Add breakpoints (conditional or unconditional); not on manual tasks [V].
3. Add input overrides (plain text) and output overrides; skip tasks as needed (choose branch for conditional skips) [V].
4. Run; at a breakpoint choose "Run automation now" or "Complete Manually"; sub-playbook "Run playbook now"; conditional picks a branch (default `else`) [V].
5. Remember tasks execute for real (for example list changes) [V].

**Verify:** compare context at each breakpoint with expectations. **Cleanup:** Stop resets context [V]; reverse any real changes.

Related: [Troubleshooting](Troubleshooting.md) | [Labs-and-Exercises](Labs-and-Exercises.md) | [Study-Guide](Study-Guide.md)
