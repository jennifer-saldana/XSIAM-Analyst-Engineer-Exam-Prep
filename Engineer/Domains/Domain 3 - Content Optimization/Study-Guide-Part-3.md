[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Study Guide Part 3: 3.3.4 Scoring, 3.3.5 ASM rules, 3.4 Layouts, 3.5 Dashboards and reports

> **Docs snapshot: fetched 2026-12-08.** **[V]** = read in fetched page, **[K]** = confirm in tenant/docs. Back to [Study-Guide](Study-Guide.md) | [Part 2](Study-Guide-Part-2.md)

---

<a id="s334"></a>
## 3.3.4 Scoring rules

#### What it is
Two related scoring mechanisms [V]:
* **Case scoring**: **SmartScore** plus **user scoring rules** that add points to a case based on filters.
* **Risk scores** (assets): users and hosts get a score derived from the cases and alerts they appear in.

#### Why it matters
Scoring drives triage order. A rule such as "critical BIOC issues add 30" lets the SOC prioritise without manual work.

#### When it is used
* Prioritising cases by business logic (issue source, severity, tags).
* Tracking risky users/hosts over time.
* Feeding SmartScore (which factors in the risk score).

#### Where it is configured (UI path)
* Enable Analytics: Settings > Configurations > Cortex XSIAM - Analytics > Enable [V].
* Cases & Issues > **Case Configuration > Case Scoring**: enable **SmartScore**; Scoring Rules > enable **User Scoring Rules** > **Add Scoring Rule** [V].
* Risk scores: Inventory > Assets > **Risk Scores** (Users and Hosts tabs) [V].

#### How it interacts with other components
* SmartScore can take **up to 48 hours** to calculate on first activation [V].
* Rules are ordered with arrows and then saved; sub-rules exist [V].
* **SBAC** applies: restrictive mode needs scope on all tags in the rule, permissive mode needs at least one [V].
* Risk scores: typically 10-100 (higher with custom modifiers); need the **Identity Threat Module** add-on; Hosts and the Risk Management dashboard also need Analytics enabled; a risk card is created only after an alert for that entity; the score is the sum of the scores of the cases and alerts the asset is in; SmartScore factors in the risk score [V].

#### Procedure (key settings)
Documented example: **Score = 30, Base Rule = Root, filter `Issue Source=XDR BIOC AND Severity=Critical`** [V].

Steps: [Configuration-Tasks](Configuration-Tasks.md#task-6-create-a-case-scoring-rule).

| Item | Detail |
|---|---|
| Prerequisite 1 | Analytics enabled |
| Prerequisite 2 | SmartScore enabled |
| Rule fields | Score, Base Rule (Root or parent), filter |
| After editing | Reorder, then Save |
| Visibility | SBAC scope controls who can create/edit tag-based rules |

#### Best practices
* Keep scores relative and few; document the rationale for each rule.
* Use sub-rules to refine a parent filter rather than duplicating.
* Review rule order after each addition.
* Do not expect instant results on first enablement (48h).

#### Common mistakes
| Mistake | Result |
|---|---|
| Adding rules before enabling SmartScore/User Scoring Rules | Rules inactive [V] |
| Expecting immediate scores | Up to 48h [V] |
| Forgetting to save after reordering | Order not applied [V] |
| Lacking tag scope (SBAC) | Cannot create/see tag rules [V] |
| Confusing risk scores with case scores | Different pages and licensing [V] |
| Expecting risk card without any alert | Created only after an alert [V] |

#### Troubleshooting
* No scores: Analytics enabled? SmartScore on? 48h elapsed? [V]
* Rule not applied: filter field mismatch, order, unsaved reorder.
* Missing risk scores: Identity Threat Module absent or no alerts for entity [V].

#### Operational considerations
* Whether a maximum rule count exists is not verified: [K].
* Scores shown in case views and sorting; risk scores in Risk Management dashboard [V for existence].

#### Real-world example
SOC lead wants cases with Critical BIOC issues on domain controllers at the top. Rule: +30 for `Issue Source=XDR BIOC AND Severity=Critical`, sub-rule +15 when the tag `DC` is present. After 48h they sort by score in the case list.

#### Exam focus
* Prerequisites chain: Analytics, SmartScore, User Scoring Rules.
* 48h delay. SBAC tag logic. Risk score range and add-ons.

#### Memory aid
**"A-S-U"**: Analytics, SmartScore, User rules, in that order.

#### Related objectives
[3.3.1 correlation](Study-Guide-Part-2.md#s331) | [3.4 layouts](#s34) | [3.3.5 ASM](#s335)

---

<a id="s335"></a>
## 3.3.5 Attack Surface Management (ASM) rules

#### What it is
**Attack surface rules** match ASM global scan results of your internet-facing assets. Enabled rules generate **findings and issues** [V]. ASM is an add-on module with 800+ rules; the **Active Response** add-on enables remediation rules [V].

#### Why it matters
They decide which exposures become issues and at what severity. Most rules are off by default (opt-in), so coverage is a configuration decision.

#### When it is used
* Initial ASM rollout: choose which rules to enable.
* Tuning severity to organisational risk.
* Adding remediation capability (Active Response).

#### Where it is configured (UI path)
Modules > Attack Surface > Policies > **Attack Surface Rules** [V].

#### How it interacts with other components
* Issues produced flow to the issue/case pipeline like other issues.
* Disabling a rule stops **new** issues; existing open issues stay open [V].
* Palo Alto changes to default severity never override your changes [V].
* Deprecated rules still run during a transition period [V].

#### Procedure (key settings)
* Right-click a rule: **Enable/Disable**, **change Severity** [V].
* Default severities Low/Medium/High; **Critical is never a default** but can be set by you [V].
* New findings appear within **24 hours** of enabling [V].
* Table fields: ASM Alert Categories, Estimated Alert Count, Has Remediation Rule, Remediation Guidance, Rule ID/Name, Severity, Status [V].

Steps: [Configuration-Tasks](Configuration-Tasks.md#task-7-enable-and-tune-attack-surface-rules).

#### Best practices
* Check **Estimated Alert Count** before enabling to avoid floods.
* Enable by category aligned to risk (for example exposed remote admin first).
* Raise severity for crown-jewel assets' exposure types; document changes.
* Review deprecated rules during transitions.

#### Common mistakes
| Mistake | Result |
|---|---|
| Expecting rules enabled by default | Most are disabled [V] |
| Expecting instant findings | Up to 24h [V] |
| Expecting disable to close issues | They stay open [V] |
| Expecting Critical defaults | Never default [V] |
| Expecting remediation without Active Response | Add-on needed [V] |

#### Troubleshooting
No findings: rule disabled, within 24h window, asset not in scanned scope [K], module licence missing [V add-on].

#### Operational considerations
Findings volume vs triage capacity; remediation rules require add-on and governance [K].

#### Real-world example
After ASM onboarding, an engineer enables 40 rules in the "remote access" category, reviews Estimated Alert Count, raises RDP exposure to Critical, and verifies new issues the next day. Old issues from a rule later disabled are closed manually.

#### Exam focus
* Default state (disabled), 24h, severity editing, issues persist after disable, Active Response.

#### Memory aid
**"Opt-in, 24 hours, Critical by you."**

#### Related objectives
[3.3.3 indicator rules](Study-Guide-Part-2.md#s333) | [Analyst Domain 6 ASM](../../../Analyst/Domains/Domain%206%20-%20Threat%20Intelligence%20Management%20and%20ASM/00_Read_First_and_6.1-6.2_Indicators_Verdicts.md)

---

<a id="s34"></a>
## 3.4 Manage incident and alert layout (case and issue layouts)

> The datasheet says incident and alert; the current UI says **case** and **issue**.

#### What it is
Customisation of what analysts see for a case or an issue: **fields**, **layouts** (tabs, sections, fields, buttons), **layout rules** (which layout applies), **display filters**, and **SLA/timer** fields [V].

#### Why it matters
Right information in the right place speeds triage, and layout rules deliver different views per case type or team without manual selection.

#### When it is used
* New case types needing specific fields.
* Different teams (cloud, endpoint, identity) needing different tabs.
* SLA tracking.
* Cleaning up the layout after content-pack updates.

#### Where it is configured (UI path)
Settings > Configurations > Object Setup > **Cases** or **Issues** > **Fields / Layouts / Layout Rules / SLA Rules** [V]. Create layout: ... > Layouts > **New Layout**; rules: Layout Rules > **New Rule** [V]. Timer fields for issues: Settings > Configurations > General > Server Settings > Issues > Timer Field [V].

#### How it interacts with other components
* Fields feed layouts, scoring filters, correlation issue field mapping, starring and playbook triggers; deleting a field or uninstalling a pack can affect all of these [V].
* Layout rules are evaluated **in order until one applies**; content-pack rules come first by default; drag to reorder; if none applies, the default layout is used [V]. SBAC applies [V].
* The Investigate panel shows the applied layout via "Layout Info" and hides empty fields by default [V].
* Permissions: layout None/View/View-Edit; View/Edit needed to edit layouts and rules; recommended extras Cases & Issues View and Fields and Types [V].

#### Procedure (key settings)

**Fields [V]**
* Custom field **name and type cannot be changed after creation**. System fields cannot be edited. Export/Export All as JSON.
* Issue field types: Boolean, Date picker, Grid, HTML, Long text, Markdown, Multi select, Number, Short text, Single select, Timer, URL. Grid/HTML/Markdown show "Data Available" in the Issues table. **Date-picker fields cannot be used in filters or rules.** Grid: "User can add rows"; the Lock checkbox makes a column static.

**Layouts [V]**
* Default and content-pack layouts are **locked**. Detach or duplicate system issue layouts to edit them; a detached layout gets no content updates until re-attached, and re-attaching can overwrite changes.
* Custom layouts: tabs, sections, fields (max **50 case fields per section**), buttons that run scripts (script accepts only mandatory args; use a wrapper script).
* Case system tabs (Overview, Key Assets & Artifacts, Issues & Insights, Timeline, War Room, Executions) cannot be edited, only hidden. Issue layouts: Work Plan and War Room can only be hidden. Issue layouts have an Issue Info tab and a "General Purpose Dynamic Section" (needs the `dynamic-section` script tag).
* Import/Export JSON: **tab visibility permissions and display filters are NOT exported**; Hide tab and Show empty fields are.

**Display settings [V]:** restrict a custom tab to specific users/groups, or add display filters (AND/OR) on a tab or field. System tabs only support Hide tab. Docs examples: Cloud investigation tab when cloud IDs are not empty (OR); risky cloud identity tab (AND).

**SLAs [V]**
* **SLA Rules** tab > Create SLA Rule. Goal at least **30 minutes**. No criteria = matches nothing. Stop-on-first-match; new rules go to the bottom; reordering changes existing issues.
* Built-ins: Resolution SLA, Resolution Timer (starts at New, stops at Resolved). Filters work in whole days.
* Case timer: create a Timer field with a case filter and start/stop/pause conditions. One case SLA per timer field. Editing the filter later removes the timer from cases that no longer qualify.
* Issue timer fields are disabled by default. Timers do not trigger actions on timeout unless an `SLA`-tagged script is attached. CLI: `setIssue`, `startTimer`, `stopTimer`, `pauseTimer`.
* XQL: `dataset = cases | alter breached = is_sla_breached(resolution_sla)`; `sla_time_remaining(resolution_sla)` returns seconds (negative = breached).

Other related topics (not detailed here): sync profiles, case domains, starring configuration, custom statuses, issue exceptions [V as topics].

Steps: [Configuration-Tasks](Configuration-Tasks.md#task-8-create-a-custom-case-layout-and-layout-rule).

#### Best practices
* Duplicate system layouts rather than detaching unless you accept no updates.
* Order layout rules from most specific to most general.
* Use display filters to hide irrelevant tabs rather than building many layouts.
* Name fields carefully: name/type are permanent.
* Export layouts before import/overwrite, then reapply tab permissions and display filters by hand.
* Wrap scripts for buttons.

#### Common mistakes
| Mistake | Result |
|---|---|
| Trying to edit a default layout | Locked [V] |
| Detaching and expecting updates | None until re-attached [V] |
| Generic rule above specific one | Specific rule never reached [V] |
| Relying on export to carry display filters | Not exported [V] |
| Date-picker field in a filter | Not usable [V] |
| SLA rule with no criteria | Matches nothing [V] |
| Goal under 30 minutes | Not allowed [V] |
| Deleting a field in use | Breaks layouts/scoring/correlation/playbook triggers [V] |

#### Troubleshooting
| Symptom | Check |
|---|---|
| Wrong layout shown | Rule order, SBAC scope, rule filter; fallback is default layout [V] |
| Field missing in panel | Empty fields hidden by default; display filters [V] |
| Tab not visible to team | Tab permissions/restrictions; not exported on import [V] |
| Timer not running | Server Settings timer enabled, start condition, one SLA per timer field [V] |
| Button fails | Script has non-mandatory args [V] |

#### Operational considerations
Content-pack updates, detaching impact, import/export hygiene, reordering SLA rules changes existing issues [V].

#### Real-world example
Cloud team needs cloud IDs on top. Engineer duplicates the default issue layout, adds a Cloud tab with display filter "cloud ID is not empty", creates a layout rule `Issue Source = cloud...` [K filter detail] above the generic rule, and verifies via Layout Info in the Investigate panel.

#### Exam focus
* Locked defaults, detach vs duplicate. Rule order. What is not exported.
* Field immutability. SLA goal minimum, stop-on-first-match.
* Case vs issue differences (system tabs).

#### Memory aid
**"Lock, Duplicate, Order, Filter"**: defaults are locked; duplicate; order rules; filter tabs.

#### Related objectives
[3.3.4 scoring](#s334) | [3.3.1 correlation](Study-Guide-Part-2.md#s331) | [3.5 dashboards](#s35) | [Domain 2 playbooks](../Domain%202%20-%20Integration%20and%20Automation/Domain-Overview.md)

---

<a id="s35"></a>
## 3.5 Create custom dashboards and reporting templates

#### What it is
**Dashboards** are live, widget-based views; **reports** are scheduled static snapshots (A4 pages) generated from templates [V].

#### Why it matters
Management and SOC metrics, data-source health, and compliance evidence depend on them. Misconfigured sharing, parameters or scope silently produce empty widgets.

#### When it is used
* SOC KPI boards, ingestion health views, SLA breach counts.
* Scheduled executive PDFs with email/Slack delivery.

#### Where it is configured (UI path)
Dashboards & Reports (Dashboards, **Dashboard Manager**, Reports) [V]. Create: Dashboard Manager > Create dashboard (or Browse templates, or Duplicate). Widget Library: Dashboard Manager > Widget Library > Create widget > XQL widget (or Generate with AI). Reports: Dashboards & Reports > Reports > Create template (or Browse templates, or Save as report template from a dashboard). Tenant sharing toggle: Settings > Configurations > Access Management > Objects. Report retention: Settings > Configurations > General > Server Settings [V].

#### How it interacts with other components
* Widgets run XQL against datasets (widget queries do not appear in Query Center) [V].
* SBAC still controls the data visible; restricted widgets on a shared dashboard are visible to dashboard viewers [V].
* Reports pre-fetch data using the scope of the user who **last saved** the template [V].
* Dashboard types [V]: **Command Center** (public, read-only, dark mode, cannot be duplicated or edited); **System** (public, read-only, duplicable, usable as report templates); **Custom** (Dashboard Manager).
* RBAC: Dashboards & Reports > Dashboards Enabled, Reports Enabled; Command Center View [V].

#### Procedure (key settings)

| Topic | Detail [V] |
|---|---|
| Build | Drag widgets, optional endpoint Groups scope, case starring for case widgets, Static Elements, Auto arrange; Save, add description, **Save as report**. Carousel format no longer supported |
| XQL widget | Visibility Public or Restricted (default Restricted); Preview; Chart Editor (graph type, axis mapping, series, group as Others, default limit, baseline, average); "Add to query" appends a `view graph ...` stage |
| Parameters | `$` in filter, e.g. `filter xdm.issue.severity = $severity`; multi-select `filter domain in($domain)` |
| Global filters | **Max 4** per dashboard or report. Single select, Multi select (needs IN), Free text/number. Dynamic filters use a query with a `fields` stage (first field only) |
| Drilldowns | Filter this dashboard; Link to Dashboard (needs at least Viewer on a Restricted target); Open XQL Search (`$y_axis.value`, `$row.<col>`); Open Custom URL; Report; filtered page. Widget menu > Configure action on click |
| Reports | Timeframe; schedule (one-time or recurring); Email/Slack; Attach CSV for XQL widgets (email attachments total <= 20 MB; Slack gets a ZIP); logos up to 50; failed-report notification rule |
| Sharing | Custom dashboards and report templates are **Restricted** by default; can be Public; roles Viewer or Editor to users, groups or API keys; Owner shares. Widgets not independently shareable |
| Import/export | JSON, admin-only; exports contain no ownership or access list; cannot export dashboards built on custom infrastructure; imported items are Restricted, owned by importer, may show "No Data" until dataset names are fixed |
| Ownership change | Administrators only; removes existing report schedules |
| Trash | Deleted items held 30 days |

Examples: [XQL-Examples](XQL-Examples.md#5-dashboard-widget-and-sla-queries). Steps: [Configuration-Tasks](Configuration-Tasks.md#task-9-build-a-parameterised-dashboard-and-report-template).

#### Best practices
* Build widgets in XQL Search first; save as widget.
* One global filter parameter per underlying widget query; ensure each widget query uses `$param`.
* Restrict by default, share by role (Viewer for most).
* Use report schedule with a test email first (to yourself) [K].
* Keep an exported JSON copy of key dashboards; fix dataset names after import.

#### Common mistakes
| Mistake | Result |
|---|---|
| Global filter added but widget query lacks `$param` | Filter has no effect [V by design of parameters] |
| Multi-select filter with `=` instead of `in()` | Broken filter [V] |
| More than 4 global filters | Not allowed [V] |
| Sharing a dashboard but not widget data scope | "Empty" widgets for viewers due to SBAC [V] |
| Importing to another tenant | "No Data" until datasets fixed [V] |
| Changing report owner and expecting schedules to persist | Schedules removed [V] |
| Linking to a restricted dashboard without Viewer | Drilldown fails [V] |
| Expecting to edit Command Center | Read-only [V] |

#### Troubleshooting
| Symptom | Check |
|---|---|
| Widget shows No Data | Dataset exists, time range, SBAC scope, import dataset names [V] |
| Report empty | Scope of last-saved user, timeframe, schedule [V] |
| Email missing | Attachments > 20 MB, distribution settings, failed-report notification [V] |
| Viewer cannot open | Restricted without role; tenant sharing toggle [V] |
| Deleted dashboard | Trash within 30 days [V] |

#### Operational considerations
Ownership transfers, retention, access reviews, widget performance (XQL cost), dependence on dataset names for portability.

#### Real-world example
A SOC manager wants weekly issue volume by severity with a severity filter. Engineer writes an XQL widget with `filter xdm.issue.severity = $severity`, creates a single-select global filter, saves the dashboard as Restricted, shares Viewer with the SOC group, then saves as report template scheduled Mondays with Email + CSV.

#### Exam focus
* Dashboard types; Restricted by default; roles; 4 global filters; `$` parameters.
* Reports are snapshots; scope of last saver; 20 MB email limit.
* Import/export caveats.

#### Memory aid
**"Restricted by default, Viewer to share, 4 filters, `$` to wire."**

#### Related objectives
[3.3.1 correlation](Study-Guide-Part-2.md#s331) | [3.4 layouts](#s34) | [Domain 4 monitoring](../Domain%204%20-%20Maintenance%20and%20Troubleshooting/Domain-Overview.md)

Back: [Study-Guide](Study-Guide.md)
