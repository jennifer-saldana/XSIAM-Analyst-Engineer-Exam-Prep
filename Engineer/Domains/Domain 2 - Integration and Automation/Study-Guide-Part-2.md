[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Study Guide - Domain 2: Integration and Automation (Part 2 of 3)

**Docs snapshot: fetched 2026-12-08.** Tags: **[V]** verified in a fetched page, **[K]** product knowledge to confirm. Previous: [Study-Guide](Study-Guide.md). Next: [Study-Guide-Part-3](Study-Guide-Part-3.md).

---

## 2.2 Configure automation and feed integrations

Datasheet wording: *Configure automation and feed integrations (e.g., messaging, SIEM, authentication, threat intelligence feeds)*.

### What it is
An **integration** connects XSIAM to an external product through an **instance** (a configured copy with URL, credentials and options). Instances can fetch issues, collect logs, enrich indicators, run commands for playbooks, or ingest threat-intelligence indicators (feeds). Outbound **external applications** (Slack, Syslog receiver, Splunk) forward notifications and data from XSIAM [V].

Connector capabilities listed in the docs [V]: Automation and Remediation, Fetch Issues, Log Collection, Threat Intelligence and Enrichment, Fetch Assets and Vulnerabilities, Fetch Secrets, Security Posture, Data Security, Identity Posture, Agent Security Scanning.

### Why it matters
Playbooks are only as capable as the integrations behind them. Feeds drive indicator-based detection and enrichment. Mistakes here show up as silent failures (no fetch, expired credentials, rate limits) and are a common exam scenario.

### When it is used
- Ticketing, messaging and paging (ServiceNow, Jira, Slack, Teams, email) [V: ITSM and collaboration page].
- SIEM co-existence: forwarding to Splunk or a syslog receiver; ingesting incidents from Splunk or QRadar [V: tutorials exist; details K].
- Authentication and identity management use cases (for example credential retrieval from a vault such as CyberArk) [V: use-cases page].
- Threat-intelligence feeds (MITRE ATT&CK, Unit 42, AlienVault, AWS) [V].

### Where it is configured (UI path)

| Task | Path [V] |
|---|---|
| Add integration instance | Settings -> Data Sources & Integrations -> search -> Add Instance -> parameters -> Test -> Save & Exit |
| Credentials vault | Settings -> Configurations -> Integrations -> Credentials -> New Credential |
| External applications (Slack, Syslog, Splunk) | Settings -> Configurations -> Integrations -> External Applications -> Add Application |
| Splunk egress | Cortex Gateway -> Permission Management -> Egress Configurations |
| TI feeds | Settings -> Data Sources & Integrations -> Add Instance, or install the pack from Marketplace |
| Threat Intelligence integrations (XTI) | Settings -> Configurations -> Threat Intelligence -> Data Sources & Integrations |
| Jobs | Investigation & Response -> Automation -> Jobs -> New Job |
| Engines | Settings -> Configurations -> Data Broker -> Engines |

### How it interacts with other components
- Fetched events can need a **correlation rule** to become issues (example: ServiceNow v2 rule over `servicenow_v2_generic_alert_raw`) [V].
- Classifiers, mappers and issue types shape fetched data [V: pages exist].
- Playbooks call integration commands; Quick Actions run a preset command [V].
- Engines proxy integrations that must run inside a network or avoid shared egress IPs [V].
- Feeds populate the TIM indicator store; jobs can trigger playbooks on feed delta [V].
- The **Automation Exclusion Center** can block remediation commands from integrations against protected assets (Objective 2.4) [V].

### Procedure (key settings)

**A. Add an integration instance** [V]
1. Settings -> Data Sources & Integrations; search the integration.
2. Add Instance; fill parameters (URL, credentials, proxy, certificate handling).
3. Choose **Run mode**: *Always* (default) or *On Demand* (invoked with `using`).
4. Optionally restrict command access with integration permissions.
5. **Test**, then Save & Exit.

**B. Fetch issues** [V]
- Issue Fetch Interval default 1 minute (called Feed Fetch Interval in some integrations).
- Disable and re-enable: the instance remembers "last run" and pulls the backlog. Use **Reset the "last run" timestamp** to avoid backlog.
- You may need a correlation rule to turn fetched events into issues.

**C. Credentials** [V]
- New Credential: name, username, workgroup, password, certificate. Minimum permissions: Integrations View, Data Sources View, External Issue Mapping View.
- If Credentials permission is None, "Switch to credentials" is hidden ("Credentials are locked by admin").
- External vaults are supported; credentials are not stored in Cortex.

**D. Messaging and outbound** [V]
- **Slack**: Add Application -> Slack. Install only via the link in Cortex (not from the Slack Marketplace). Then configure notification forwarding.
- **Syslog receiver**: name, destination (IP or FQDN), port, facility, protocol (TCP, UDP, TCP+SSL; TCP+SSL validates the certificate), certificate. A per-region log forwarding IP list exists (documented example US 35.232.87.9 and 35.224.66.220) so firewall allow lists can be set.
- **Splunk**: HEC URL must be HTTPS. First configure egress in Cortex Gateway (Permission Management -> Egress Configurations -> Path; Flow = Splunk; FQDN only, no scheme/port/path); only Account Admin or Instance Admin. Verify fails without egress. Then enter token, Test, Connect.
- **Microsoft Teams** stays a standalone Marketplace integration (not covered by connectors) [V]. **Email**: built-in default mail sender; Microsoft Exchange Online is an optional alternative [V].
- Connector alternatives exist: "Slack Automation and Collection", "Slack Enterprise", "Splunk Automation and Collection", "Splunk" [V: listed].

**E. Threat-intelligence feeds** [V]
Parameters: Fetches indicators, URL, Feed Fetch Interval, Indicator verdict, Source reliability, **Indicator Expiration Method** (Indicator Type, Time Interval, Never Expire, When removed from the feed), Bypass exclusion list, "Trust any certificate (not secure)", Use system proxy settings, Do not use in CLI by default.
- The highest-reliability feed determines expiry; if a feed is disabled, expiry reverts to the indicator type.
- Whois and MITRE ATT&CK have strict per-IP rate limits: run them on an engine.
- XTI integrations: feed expiration policy not supported (defaults to the indicator-type system policy); enrichment integrations apply only Source Reliability.
- TIM requires a Premium licence or the TIM add-on; can import from feeds and WildFire, push SHA256/MD5 indicators to the agent, export via a feed (EDL), and create indicator rules.

**F. Jobs** [V]
- Types: time-triggered (recurring interval or cron, or one-time; queue handling: do not trigger, cancel previous and trigger new, or run concurrently) and **triggered by delta in a feed** (Any feed or Specific feeds).
- A delta job runs only if an indicator is new, modified or removed, and **not on the initial fetch**. Use "Reset last seen" on the feed instance to reprocess.
- Playbooks run by jobs must end with the **`closeInvestigation`** built-in command or the job stays "Running".
- Only View/Edit roles can create jobs; if the owner is removed the job fails.

**G. Engines** [V]
- Proxy application on a remote machine; always initiates the connection to the tenant over TCP 443. Use for proxying and load balancing.
- Install types: Shell, DEB, RPM, ZIP, Configuration. DEB/RPM need manual Docker or Podman, IPv4 forwarding and Python; `python.engine.docker` and `powershell.engine.docker` must be true in `d1.conf`. Native Python/PowerShell not supported.
- Multiple engines on a machine only with the Shell installer; a multi-engine install cannot be shared with a single-engine install.
- Load-balancing groups: an engine in a group cannot be used separately; one group per engine; group deleted when last engine leaves; do not run long-running integrations on LB groups; test with a single engine first.
- Upgrade Engine applies to Shell installs only; Amazon Linux 2 uses ZIP type and reinstall.
- Logs: `/var/log/demisto` (multi-engine: `/var/log/demisto/<name>`).
- Use in an integration: select engine or LB group under "Run on"; CLI uses `using`.
- Long-running integrations forwarding: rate limit 600 requests per minute; retry 503 (safe) and 502 (can create duplicates); 400 = disabled or not configured, do not retry; custom long-running integrations supported only on engines.

**H. Tenant authentication** [V]: Customer Support Portal (default) or SAML 2.0 SSO; see 2.1.E.

### Best practices
- Test every instance before saving; keep Run mode *Always* only for instances playbooks need constantly [V: modes; K: policy].
- Use vault credentials or an external vault instead of pasting secrets into playbooks [V].
- Run rate-limited feeds and integrations on an engine to change egress [V].
- Set feed expiration deliberately; understand reliability precedence [V].
- Use Quick Actions for single commands and playbooks for multi-step logic [V].
- Prefer connectors on new tenants; fall back to standalone integrations for partner/community content [V].

### Common mistakes
- Using "Trust any certificate (not secure)" in production: **never** do this; it is a labelled exam trap [V].
- Entering a full URL with scheme or port in the Splunk egress configuration (FQDN only) [V].
- Installing Slack from the Slack Marketplace instead of the Cortex link [V].
- Expecting a feed-delta job to run on first fetch [V].
- Forgetting `closeInvestigation` in a job-triggered playbook [V].
- Running long-running integrations on a load-balancing group [V].
- Re-enabling an instance and flooding the tenant with a backlog because "last run" was not reset [V].
- Retrying 502 blindly (duplicates) [V].

### Troubleshooting
- Use the **Troubleshooting Instances** dashboard, Test, and **Run Test & Download Debug Log**. A 401 usually means invalid credentials, expired tokens or incorrect API settings. Enable verbose/debug logging [V].
- Persistent rate limits: run the instance on an engine [V].
- Engine "Broken Pipe", "ImportError", "Invalid syntax" or "python executable not found" mean Docker is not being used: check `systemctl status docker`, `docker run hello-world`, add `"python.engine.docker": true` to `/usr/local/demisto/d1.conf`, restart `d1`. "Permission denied" on the Docker socket: add user `demisto` to the docker group [V].
- Splunk Verify fails: egress not configured [V].
- Connector instance table sorted Error, Authorization Failure, Warning, Connected [V].

### Operational considerations
- Editing `d1.conf` locally can be overwritten by server-managed config [V].
- Rotating credentials: update the vault entry, re-test instances [K].
- Removing a job owner breaks the job [V].
- Document which instances run on which engine [K].

### Real-world example
A SOC needs MITRE ATT&CK and a commercial feed, plus Slack alerts when the feed delta contains new indicators. Install the feed packs, configure instances (reliability A for the commercial feed, expiration by Time Interval), run the MITRE feed on an engine because of rate limits, create a **feed-delta job** that runs a notification playbook ending in `closeInvestigation`, and connect Slack via the Cortex-provided link.

### Exam focus
Know defaults (1-minute fetch, Run mode Always), the job `closeInvestigation` rule, feed-delta not on first fetch, Splunk egress prerequisite, engine Docker fixes, and "Trust any certificate" as a wrong answer.

### Memory aid
**"FETCH-IT"**: Fetch interval, Expiration, Trust (never), Credentials vault, Hold last-run reset, Interval/jobs, Test first.

### Related objectives
[2.1](Study-Guide.md#21-onboard-data-sources) | [2.3](#23-implement-and-maintain-marketplace-content-packs) | [2.4.2](Study-Guide-Part-3.md#242-playbook-tasks)

---

## 2.3 Implement and maintain Marketplace content packs

### What it is
The **Cortex Marketplace** distributes content packs: bundles of integrations, playbooks, scripts, classifiers, correlation rules, dashboards, data model rules, parsing rules, layouts, indicator types and fields, issue types and fields, reports and actions [V]. Packs are free [V]. Pre-installed packs include Common Scripts, Widgets, Playbooks, Types, Reports, Dashboards and VirusTotal; recommended packs include Phishing, Cortex XDR, Jira, ServiceNow, PAN-OS, and Teams or Slack [V].

### Why it matters
Marketplace is the standard delivery path for integrations and playbooks and the way you keep them patched. Version handling, dependencies, detached content and support types are frequent exam subjects.

### When it is used
- Installing a vendor integration before configuring an instance.
- Updating packs, reverting a bad update, or removing unused packs.
- Promoting custom content between a dev tenant and production.
- Contributing content back to the public repository.

### Where it is configured (UI path)
**Settings -> Configurations -> Marketplace** (also reachable from the PAN DEV site). Installed packs under Installed Content Packs. Remote repository: **Settings -> Configurations -> Remote Repository Content -> User-Defined Content**. Custom Content export: **Settings -> Configurations -> General -> Server Settings -> Custom Content** [V]. Roles can be restricted from managing content packs [V].

### How it interacts with other components
- Installing a pack makes its integrations appear in Data Sources & Integrations; playbooks appear in the Playbook Catalog [V: K for the exact catalog behaviour].
- Dependencies are installed automatically when mandatory; optional ones selectable; already-installed optional packs treated as required [V].
- A running playbook continues on its original version, but a changed integration command is used if the update lands before the task runs [V].
- Detached content does not receive updates; reattaching overwrites edits; Duplicate creates custom content with no updates [V].

### Procedure (key settings)

**Support types** [V]

| Type | Who supports | Note |
|---|---|---|
| Cortex XSIAM-supported | Palo Alto Networks publisher, under the EUSA | |
| Partner-supported | Technology partner via TSANet | |
| Developer-supported | Voluntary | |
| Community-supported | No support | Docker images updated automatically; test before production |

**Install** [V]: Settings -> Configurations -> Marketplace -> Browse -> select pack -> review Details, Content, Dependencies, Version History -> Install -> Cart -> Install -> **Refresh content**. Install one pack at a time. The Marketplace refreshes about every 2 hours.

**Update** [V]: Installed Content Packs -> *Update available* -> Version History -> Update -> Install -> Refresh content. Dependent packs update with it. The Pack Version filter in Data Sources & Integrations shows "Update Available".

**Revert** [V]: Version History -> Revert to this version -> Cart -> Downgrade. Items absent from the target version are deleted, including detached playbooks and scripts that use the pack's other scripts. Only the pack, not its dependencies, is reverted. Rollback is one click.

**Delete** [V]: Installed Content Packs removes all content including detached and customised content; cannot be restored.

**Platform upgrades** [V]: the platform upgrades automatically about every 3 months. Core packs that may auto-upgrade include Aggregated Scripts, Atlassian Jira, AWS, Azure, Base, Common Playbooks, Common Scripts, Common Types, Core, Core Issue Fields, Cortex Lock, Cortex Response And Remediation, Cortex REST API, Filters And Transformers, Generic Export Indicators Service, GCP, HelloWorld, Image OCR, Microsoft Teams, MITRE ATT&CK Feed V2, Prisma Cloud, Rasterize, ServiceNow, Slack, Threat Intelligence Management, Unit 42 Threat Intelligence, VirusTotal, Whois, WildFire.

**Contributions** [V]: submit a GitHub pull request to the public content repository; the XSIAM content team reviews code, documentation and naming; the contributor completes a form.

**Remote repository and dev tenant** [V]

| Topic | Fact |
|---|---|
| Roles | Dev tenant = **push** tenant (one push tenant per cluster); production and other dev tenants **pull** |
| Marketplace access | Only the push tenant can access Marketplace and manage system content; pull tenants cannot download, install, edit or update system content |
| Dev sizing | Fewer resources, no production data: not for performance tests |
| Repository types | Built-in (default) or private Git (GitHub, GitLab, Bitbucket, on-prem) |
| Push requirements | Scripts and Playbooks enabled with Edit Public; Cases and Issues View/Edit |
| Scope | A push syncs all custom content; exclude individual items but not packs |
| Not supported by push/pull | Dashboards, lists, parsing rules, data model rules, correlation rules - export separately |
| Cautions | Do not export manually from dev to prod; avoid pushing between different versions; non-empty Git branch causes an error when enabling a tenant (use empty branch or overwrite from repo); switching built-in <-> private can remove version history (select "Existing content on your tenant" to retain) |

### Best practices
- Read Dependencies and Version History before updating; test in dev first, especially when the vendor product is upgraded [V].
- Treat community-supported packs as untested until validated [V].
- Do not edit packs in place: duplicate or detach consciously and track the divergence [V].
- Refresh content after install or update [V].
- Use the push/pull remote repository for custom playbooks and scripts, and export unsupported content types separately [V].

### Common mistakes
- Forgetting **Refresh content** after install [V].
- Installing several packs at once (install one at a time) [V].
- Reverting a pack and losing detached playbooks and scripts [V].
- Deleting a pack and expecting to restore customised content [V].
- Assuming dashboards or correlation rules travel with push/pull [V].
- Trying to install from Marketplace on a pull tenant [V].
- Re-attaching a detached playbook and overwriting customisations [V].

### Troubleshooting
- Pack not visible: wait for the roughly 2-hour Marketplace refresh or refresh content [V].
- Integration missing after install: confirm Refresh content and role permissions [K].
- Tenant enable error with Git: branch not empty [V].
- Version history gone after switching repositories: choose "Existing content on your tenant" next time [V].
- Playbook behaves differently after pack update: integration command changed before task ran [V].

### Operational considerations
- Platform upgrades roughly every 3 months can auto-upgrade core packs; schedule regression checks [V].
- Marketplace updates can be applied while the system is in use [V].
- Audit custom content with the management audit log [V: logs record playbook and rule changes].
- Keep a list of detached playbooks per pack [K].

### Real-world example
A bank installs the ServiceNow pack in dev, customises the incident-sync playbook, and pushes to production via a private GitLab repository. Correlation rules and dashboards are exported separately because push/pull does not carry them. Two months later an update lands; they test on dev, update, Refresh content, and keep the detached custom playbook out of the update path.

### Exam focus
Support types, install steps, revert side effects, detached vs duplicated, push vs pull tenant rules, what push/pull cannot carry.

### Memory aid
**"I-R-U-D-R"**: Install one at a time, Refresh content, Update, Downgrade deletes, Reattach overwrites. Dev = **push**, prod = **pull**.

### Related objectives
[2.2](#22-configure-automation-and-feed-integrations) | [2.4.3 Customize](Study-Guide-Part-3.md#243-customize) | [Domain 3](../Domain%203%20-%20Content%20Optimization/Domain-Overview.md)

Continue: [Study-Guide-Part-3](Study-Guide-Part-3.md).
