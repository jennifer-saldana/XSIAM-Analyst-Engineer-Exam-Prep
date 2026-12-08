[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Study Guide (hub): Maintenance and Troubleshooting (24%)

Docs snapshot: fetched 2026-12-08. Blueprint: XSIAM Engineer datasheet (Aug 2025). Datasheet wording says incident/alert; current docs say case/issue (same thing).

## Reading order

| Order | File | Covers |
|---|---|---|
| 1 | `Study-Guide.md` (this file) | Hub, tag legend, **4.1** exceptions and exclusions, **4.2.1** content updates |
| 2 | [Study-Guide-Part-2.md](Study-Guide-Part-2.md) | **4.2.2** agent upgrades, **4.2.3** XDR Collector updates, **4.2.4** Broker VM and engine updates |
| 3 | [Study-Guide-Part-3.md](Study-Guide-Part-3.md) | **4.3.1** ingestion, **4.3.2** normalization, **4.3.3** parsing, **4.4.1** agents, **4.4.2** integrations, **4.4.3** playbooks |

## Tag legend

| Tag | Meaning |
|---|---|
| **[V]** | Verified in a docs page fetched this session (snapshot 2026-12-08) |
| **[V-A5]** | Verified in the existing Analyst Domain 5 write-up (not re-fetched in this session) |
| **[K]** | Product knowledge, not verified. Confirm in tenant or docs |
| **[K-PDF]** | Taken from the supplied `XSIAM CyTool Commands.pdf` study sheet, not from a docs page I read |

## Sub-objective labels used in this repository

The datasheet has four objectives (4.1 to 4.4). The labels 4.2.1 to 4.4.3 below are **this repository's breakdown** of the examples in the datasheet text (the datasheet lists them as "e.g."). They are not official numbering.

| Label | Topic |
|---|---|
| 4.1 | Manage exception and exclusion configurations |
| 4.2.1 | Content updates (agent content, Marketplace content packs) |
| 4.2.2 | XDR agent upgrades |
| 4.2.3 | XDR Collector updates |
| 4.2.4 | Broker VM updates (plus engine upgrade) |
| 4.3.1 | Data ingestion troubleshooting |
| 4.3.2 | Normalization (Data Model Rules / XDM) troubleshooting |
| 4.3.3 | Parsing (Parsing Rules) troubleshooting |
| 4.4.1 | Agent troubleshooting |
| 4.4.2 | Integration troubleshooting (including engines) |
| 4.4.3 | Playbook troubleshooting |

---

## 4.1 Manage exception and exclusion configurations

### What it is
Controls that stop XSIAM from **acting on**, **showing**, or **enriching** things you have decided are trusted or accepted. There are six different mechanisms, and choosing the wrong one is the classic exam trap.

| Mechanism | UI path | What it changes | Still generates issues? |
|---|---|---|---|
| **Issue exclusion** | Settings > Exception Configuration > Issue Exclusions [V] | Hides matching issues from cases, issue views and search; matching issues are no longer saved [V] | Agent still generates them on the endpoint; XSIAM does not save or show them [V] |
| **Issue exception** (risk acceptance) | Settings > Issue Exception & Exclusion (or Settings > Exception Management > ..., or Settings > Exception Configurations) [V] | Time-bound, approver-gated; pauses the issue SLA timer, up to one year [V] | Yes, new issues are still created, marked Excepted = Yes [V] |
| **IOC/BIOC suppression (exception)** | Settings > Exceptions Configuration > IOC/BIOC Suppression Rules [V] | Excludes indicators from IOC/BIOC rules (one attribute per exception) [V] | The rule does not trigger for matching activity [V] |
| **Disable Prevention rule** | Settings > Exception Configuration > Disable Prevention Rules [V] | Skips prevention actions for chosen modules for matching hash/path/signer/command line [V] | Yes, issues are still generated [V] |
| **Disable Injection and Prevention rule** | Settings > Exception Configuration > Disable Injection and Prevention [V] | Temporary bypass of one process from prevention and injection, **max 48 hours** [V] | Yes (issues from data collection) [V] |
| **Legacy Agent Exceptions / Support Exception rules** | Settings > Exception Configuration > Legacy Agent Exceptions / Support Exception Rules [V] | Allow lists per module/profile; JSON import from Support [V] | Allow-listed items may still generate security events [V] |
| **Automation Exclusion Center** | Settings > Configurations > Automation > Automation Exclusion Center [V] | Stops automated **remediation** commands from touching critical assets [V] | n/a (not a detection control) |
| **XTI exclusion list** | Settings > Configurations > Threat Intelligence > Exclusion List [V] | Indicators not **enriched** by intel sources [V] | n/a |

### Why it matters
False positives and unsupported applications cost analyst time or break business processes. Exceptions that are too broad open real coverage gaps. Rule: **choose the narrowest mechanism that solves the problem** [V: False positive management page].

### When it is used
- A trusted build tool is terminated by a prevention module: Disable Prevention rule (or legacy exception).
- Analysts keep closing the same benign issue: Issue exclusion.
- A vulnerability cannot be patched for 90 days: Issue exception with approver.
- A playbook must never block the CEO account or a core domain: Automation Exclusion Center.
- Support sends a JSON fix file: Support exception rule.

### Where it is configured (UI path)
See table above. Prevention profile exceptions (legacy) live at Inventory > Endpoints > Policy Management > Prevention > Profiles > + Add Profile > type **Exceptions** [V]. Global process exceptions: Inventory > Endpoints > Policy Management > Policy Exceptions [V]. The navigation for issue exceptions depends on RBAC and tenant configuration [V].

### How it interacts with other components
- **Legacy migration (since 1.3).** Exceptions used to be per profile. A central **Agent Exceptions Management** page now holds Legacy Agent Exceptions and Support Exception rules, applied across multiple profiles. To use it you must **migrate**: Settings > Exception Configuration > Legacy Exceptions > **Start Simulation** > review > **Activate** or **Cancel** [V]. If you do not migrate you keep using profiles [V].
- **Exception profiles** (scope target): Disable Prevention and Disable Injection rules scope to **Global (all endpoints)** or to selected **Exception Profiles** [V].
- **Agent versions:** Disable Prevention and Disable Injection and Prevention rules need agents **7.9+**; the "Generate an Issue for Matched Activity" switch needs agent **9.4+** [V].
- **SBAC:** issue exclusions honour Scope-Based Access Control; editing depends on restrictive vs permissive endpoint scoping mode [V].
- **Cases:** if a case only contains excluded issues, status becomes **Resolved - False Positive** and the assignee is emailed [V].

### Procedure (key settings)

**A. Disable Prevention rule** [V]
1. Settings > Exception Configuration > Disable Prevention Rules > **+ Add Rule**.
2. Name, optional description > Next. Choose **Platform**.
3. **Target Properties** (any combination; unspecified = all values; two or more = **all must match**): SHA256 hash, Files/Folders, Command Line, Signer Name, Certificate Thumbprint. Wildcards for command line and path.
4. **Modules** (only these modules stop preventing), **Scope** (Global or Exception Profiles), enable/disable.
5. Agent 9.4+: choose whether matched activity generates an issue and an endpoint pop-up.
6. Tick **I understand the risk** > Create.

**B. Disable Injection and Prevention rule** [V]: **+ Add Injection Rule** > name > platform > **Process Name** and **Path** > **time limit** (cap 48 h) > scope > enable > confirm.

**C. IOC/BIOC exception** [V]: Settings > Exceptions Configuration > IOC/BIOC Suppression Rules > **+ New Exception** > conditions (SHA256, process name/path, signer vendor, user name, CGO path, command line) > scope IOC, BIOC or both (default excludes all matching BIOC rules; optionally pick specific rules) > Save. Export options: Export anyway / only non-specific / all as non-specific.

**D. Issue exclusion** [V]: from a case (case menu > **Create Exclusion**) or Settings > Exception Configuration > Issue Exclusions > **+ Add an Issue Exclusion Rule** > name, reason > filters (right-click values) > review matches > Create. Optional backward scan marks historic matches unavailable. **Irreversible:** historically excluded issues stay excluded even if you disable or delete the rule [V]. Limit: up to **100,000** issues [V].

**E. Issue exception with approval** [V]
1. Add approvers first: Settings > Configurations > Server Settings > **Exception Management** > name + email > Add New Approver (approver need not be an XSIAM user; you cannot approve your own request).
2. Issues page right-click > Manage Issue > **Except Issue**, or Issue Exception & Exclusion page > **+ Add Exception**.
3. Fields: Rule Name, Approver, **Exception End Date**, Justification, Reason Category, optional External Exception ID. Filter must return fewer than **100,000** issues. Max **10 exceptions per day**.
4. Status starts **Pending Decision**; approver has **7 days**; no response = **No Decision Made**. Other statuses: Approved, Rejected, Disabled, Expired, **Self Approved** (approval toggled off).
5. Disable rule: right-click > Disable. **Rules cannot be deleted and a disabled rule cannot be re-enabled.**

**F. Automation Exclusion Center** [V]: Settings > Configurations > Automation > Automation Exclusion Center > right-click policy > Edit > enable/disable, allow **overrides** (`override-policy` parameter, logged in Management Audit Logs), pick lists (and asset groups for IAM User Hard/Soft Remediation) > Save. Policies are on by default but lists are empty. You cannot add/remove policies or edit their command lists. Default access: admin only; permission under Investigation & Response > Automations.

**G. XTI exclusion** [V]: Settings > Configurations > Threat Intelligence > Exclusion List > **New excluded indicator** > value, optional regex or CIDR, reason, indicator types (XTI: Domain, File SHA-256, IP, URL) > Exclude it.

### Best practices
- Prefer a **Disable Prevention rule with narrow target properties and few modules** over turning a module to Report [V-A5 logic, V for rule behaviour].
- Document the business reason in the description; review and expire exceptions. Global Exceptions RBAC page advises approval workflows, regular reviews and dual approval for creation [V].
- Use the **48 h** injection bypass for short troubleshooting windows.
- Pilot the legacy exception migration using **Start Simulation** before activating [V].

### Common mistakes
- Using an **issue exclusion** to "stop blocking": it hides the issue, the agent still prevents [V].
- Using a **Disable Prevention rule** to "stop alerts": issues are still generated [V].
- Specifying several target properties and expecting OR logic: it is AND [V].
- Expecting an issue exception to stop prevention or new issue creation: it does neither [V].
- Assuming a disabled issue-exception rule can be re-enabled: it cannot [V].
- Forgetting an approver exists before creating the first exception when approval is on [V].

### Troubleshooting
| Symptom | Check |
|---|---|
| Legacy exception page missing | Migration not activated (Legacy Exceptions > Start Simulation > Activate) [V] |
| Rule has no effect | Agent < 7.9 (or < 9.4 for the issue switch); wrong platform; scope not matching the endpoint's exception profile; module not selected [V] |
| Cannot see Issue Exception & Exclusion page | Needs View on Issue Exclusions and Exception Management Admin (combined page) [V] |
| Cannot create exception: approvers list empty | Exception Approver Admin must add approvers; also needs General Configuration View [V] |
| Exception created but not effective | Status still Pending Decision or Rejected/No Decision Made; Backward Scan Status Pending/In progress/Failed [V] |
| Playbook blocked a critical user anyway | List empty, policy disabled, or user/IP not in the list in the correct form (username, email, ID) [V] |

### Operational considerations
- Every exception is audited in the management audit log; re-enable protection when troubleshooting ends [V].
- Issue exceptions do not update dashboards or compliance profiles automatically; filter the Issues table for **Excepted = YES** [V].
- Exceptions do not alter Attack Path policies or bypass blocking actions of XDR or AppSec agents [V].
- Global Exceptions RBAC: None / View / View-Edit; View/Edit includes creating exceptions from an issue or case and expiry/scope [V].

### Real-world example
A CI server runs a signed build tool that Behavioral Threat Protection stops each night. The engineer creates a **Disable Prevention rule**: platform Windows, target **Signer Name** plus **Files/Folders** `C:\build\*`, module **Behavioral Threat Protection** only, scope = the "Build servers" exception profile, description with ticket number. Other modules keep blocking. Issues still appear, so the SOC keeps visibility.

### Exam focus
- Match the goal to the mechanism (table above and Cheat-Sheet).
- Know limits: 48 h, 7 days approver window, 10 per day, 100,000 issues, up to 1 year SLA pause.
- Exception = temporary accepted risk; exclusion = permanent suppression [V].

### Memory aid
**"HIDE, SKIP, PAUSE, PROTECT"**: Exclusion **hides**; Disable Prevention **skips** prevention; Issue exception **pauses** the SLA; Automation Exclusion **protects** assets from playbooks.

### Related objectives (links)
[4.4.1 Agents](Study-Guide-Part-3.md#441-agents) (temporarily disable protection) | [4.4.3 Playbooks](Study-Guide-Part-3.md#443-playbooks) (Automation Exclusion Center effects) | [Domain 3 Content Optimization](../Domain%203%20-%20Content%20Optimization/Domain-Overview.md) | [Cheat-Sheet 4.1](Cheat-Sheet.md#41-exceptions-and-exclusions)

---

## 4.2 Manage XSIAM software component updates

Four components update on four different mechanisms. Learn the table first.

| Component | Default | Controls | Where |
|---|---|---|---|
| Agent **content** | Auto-update **on** [V] | Delay up to 30 days, staging content (off by default), minor releases, bandwidth cap | Agent Settings profile + Settings > Configurations > General > Agent Configurations [V] |
| **Agent software** | Auto-upgrade **off** [V] | Scope, delay 7 to 45 days, schedule, parallel upgrades | Agent Settings profile + global Agent Configurations [V] |
| **XDR Collector** | Notified, random time in 6-hour window [V] | Upgrade scheduler (parallel up to 500) | Settings > Configurations > XDR Collectors > Configuration [V] |
| **Broker VM** | Auto upgrade enabled by default [V] | Days/time, manual Upgrade Broker version, per-applet update | Settings > Configurations > Data Broker > Broker VMs [V] |

### 4.2.1 Content updates

#### What it is
Content updates are software packages from Palo Alto Networks delivered to the agent (default policy profiles, compatibility rules, protected processes, local analysis logic, trusted signers, BTP rules, ransomware logic, Python scripts/modules for script execution, Network Packet Inspection rules and more) [V]. The tenant sends content to the agent **in parts**, so the agent fetches only what it needs [V]. Marketplace **content packs** (playbooks, integrations, parsing/data model rules and so on) are a separate update stream and are also covered here [V].

#### Why it matters
Stale content means missed new threats and compatibility problems. Releases are weekly [V]. Over-aggressive rollout risks bandwidth saturation or unvetted changes.

#### When it is used
New-threat response (enable minor content updates), change-controlled environments (delay, staging), constrained WAN sites (bandwidth cap), pack bug fixes (Marketplace update).

#### Where it is configured (UI path)
- Per endpoint: Inventory > Endpoints > Policy Management > Profiles > **Agent Settings** profile > **Content Configuration** [V]
- Global: Settings > Configurations > General > Agent Configurations > **Content Management** (the Guidelines page abbreviates the path as Settings > Configurations > Agent Configurations) [V]
- Marketplace: Settings > Configurations > Marketplace > Browse / Installed Content Packs [V]

#### How it interacts with other components
- **Distribution:** agent is notified, then picks a random time in a **six-hour window** to download [V].
- **Content status** in All Endpoints (Up to Date / Waiting for Update / Outdated / Offline; calculated every 30 minutes) [V-A5]; a rollout delay legitimately shows Outdated [V-A5].
- **Content download source** is set in the agent settings profile; the Broker VM Local Agent Settings applet can cache installers and content [V: parent session + About content updates].
- **Force a check-in:** manual check-in in the agent console (Windows/Mac) or `cytool checkin` [V].

#### Procedure (key settings)
| Setting | Options / default | Notes |
|---|---|---|
| Content Auto-Update | Enabled (default) / Disabled | Disabled: agent keeps current content and stops fetching [V] |
| Staging Content | Disabled (default) / Enabled | Preview of content about **a week before GA**; use on test group [V] |
| Content Rollout | Immediate (default) / Delayed up to **30 days** | A 2-day delay means content released in the last 48 h is not used [V] |
| Enable minor content version updates | Enabled by default (global) | Off = only major releases [V] |
| Enable bandwidth control / Content bandwidth management | **20 to 10,000 Mbps** | Over the cap: download refused, agent retries later [V] |

Version format `XXX-YYYY` (version-build). Major releases round up to the nearest ten (1280, 1290); minor increment by one (1281, 1282) [V].

**Marketplace content pack update** [V]: Marketplace updates every 2 hours; Installed Content Packs tab > Show **Update available** > pack > Version History > **Update** > Install > **Refresh content**. Revert: Version History > Revert to this version > Cart > Downgrade (items missing from the old version, such as detached playbooks, are deleted). Find outdated integrations: Settings > Data Sources & Integrations, filter **Pack Version = Update Available**. Dependent packs update with the pack.

Phased content plan (example): control group immediate; ~10% on day 2; ~60% on day 3; then full [V].

#### Best practices
- Control group on **immediate + staging**, production on a 1 to 3 day delay, critical servers after validation [V].
- Install new agents with the content package built in (7.3+, for example via SCCM) to reduce first-time download load [V].
- Test integration pack updates in dev; third-party product upgrades should also be tested [V].

#### Common mistakes
- Treating **Outdated** as an incident when a delay is configured [V-A5].
- Disabling Content Auto-Update "temporarily" and forgetting to re-enable.
- Reverting/downgrading a content pack and losing customisations or detached items [V].
- Setting the bandwidth cap too low for the agent count, so downloads are repeatedly refused [V].

#### Troubleshooting
| Symptom | Likely cause | Fix |
|---|---|---|
| Many endpoints Outdated | Rollout delay, bandwidth cap reached, Content Auto-Update off | Review profile and global cap; wait for 6-hour window; force `cytool checkin` on a sample [V] |
| New detections missing on a site | Minor updates disabled | Enable minor content updates [V] |
| Pack update broke a playbook | Dependency or customisation change | Revert version, retest in dev [V] |
| Integration still on old pack | Not updated | Filter Pack Version = Update Available [V] |

#### Operational considerations
Content weekly cadence plus minor releases; staging is opt-in; content is not a Broker VM or collector update. Change management should follow the organisation process [V]. Public "Cortex XDR Content Update Releases" index exists in the docs index; its page was not opened this session [K].

#### Real-world example
A bank sets Content Rollout to **Delayed 2 days** for production servers, **Immediate + staging** for a 40-endpoint lab group. A bad build is spotted in the lab, so production never receives it before the fix.

#### Exam focus
Defaults (auto-update on, staging off, delay max 30 days, bandwidth 20 to 10,000 Mbps, six-hour window, minor vs major numbering).

#### Memory aid
**"AUTO on, STAGE off, DELAY 30, CAP 20-10k, WINDOW 6h."**

#### Related objectives (links)
[4.2.2 Agent upgrades](Study-Guide-Part-2.md#422-xdr-agent-upgrades) | [4.2.3 Collector updates](Study-Guide-Part-2.md#423-xdr-collector-updates) | [4.4.1 Agents](Study-Guide-Part-3.md#441-agents) | [Domain 3](../Domain%203%20-%20Content%20Optimization/Domain-Overview.md)

Continue with [Study-Guide-Part-2.md](Study-Guide-Part-2.md).
