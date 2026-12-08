# Palo Alto Networks Certified XSIAM Analyst — Study Guide
# DOMAIN 5: Endpoint Security Management (12%)

> **Written for:** a candidate with limited XSIAM experience who has about one week to prepare.
> Blueprint source: *XSIAM Analyst Datasheet, August 2025*. Domain 5 covers 5.1, 5.2, 5.3 and 5.4 (5.4.1–5.4.4).

---

## 0. READ THIS FIRST

### 0.1 File map

| File | Content |
|---|---|
| `00_Read_First_and_5.1-5.3.md` (this file) | Orientation, source confidence, 5.1 profiles/policies, 5.2 agent status, 5.3 monitoring |
| `01_5.4.1-5.4.2_Live_Terminal_and_Isolation.md` | 5.4 overview, Live Terminal, Endpoint isolation |
| `02_5.4.3-5.4.4_Scan_File_Retrieval_Action_Center.md` | Malware scan, file retrieval, Action Center, RBAC, pause protection, response-action vs playbook |
| `Knowledge_Checks_Easy_Medium.md` | 10 easy + 10 medium questions |
| `Knowledge_Checks_Hard.md` | 10 hard questions |
| `Final_Review_Sheet.md` | Top 25 facts, Top 10 traps, confused concepts, cheat sheet |

### 0.2 Source confidence: what was verified and what was not

Tags: **[V]** = checked against the current Cortex XSIAM documentation (cortex-docs.paloaltonetworks.com) while writing this guide. **[K]** = product knowledge that I could not confirm on a documentation page this session. Treat [K] as "very likely right, confirm in your tenant or the docs".

**Verified pages [V]:**
* *Isolate an endpoint*
* *Live Terminal* (section reached through the *Response actions* and *Initiate a Live Terminal session* pages)
* *Scan an endpoint for malware* (under *Investigate endpoints*)
* *Retrieve files from an endpoint* (under *Investigate endpoints*)
* *Pause endpoint protection*
* *Manage endpoints* / All Endpoints page (agent status, last seen, content status)
* *Use the Cortex XSIAM interface* (navigation menu, from the Domain 1 session)

**NOT verified [K]:** I could not open the pages for **endpoint profile types, policy rules, rule ordering, default policy, endpoint groups, Host Insights, Device Control, Host Firewall**, nor the Action Center page itself, nor RBAC role names. Everything about those is [K]. **Click through Inventory → Endpoints → Policy Management in a lab or tenant once before the exam.**

**Two cautions about verified content:**
1. The Live Terminal page I read appears to be an **older documentation revision** (it mentions "Traps 6.1", Windows 7 SP1 and a 90-minute activity requirement). The capabilities and limits are consistent with the current product, but version numbers on that page may be dated. Do not memorise version numbers. Memorise the concepts.
2. The documentation now says **"issue"** for alert and **"case"** for incident. The datasheet says alert/incident. They mean the same thing.

### 0.3 The big picture of Domain 5

Domain 5 is about the **Cortex XDR agent**, the software on endpoints. Think of it as one loop:

```
   CONFIGURE                 VALIDATE                 MONITOR                  RESPOND
┌───────────────┐       ┌───────────────┐       ┌───────────────────┐     ┌───────────────────┐
│ Profiles      │       │ Is the agent  │       │ What is the       │     │ Live Terminal     │
│ Policy rules  │ ───►  │ healthy, and  │ ───►  │ endpoint doing?   │ ──► │ Isolate           │
│ Endpoint groups│      │ did it get the│       │ (events, XQL,     │     │ Malware scan      │
│               │       │ right policy? │       │  dashboards)      │     │ Retrieve files    │
└───────────────┘       └───────────────┘       └───────────────────┘     └───────────────────┘
      5.1                     5.1 + 5.2                  5.3                       5.4
```

* **5.1** is "what should the agent do?" (policy).
* **5.2** is "is the agent alive and current?" (status).
* **5.3** is "what is it seeing?" (telemetry and monitoring).
* **5.4** is "what do I do about a bad endpoint?" (response actions).

### 0.4 Vocabulary you must know first

| Term | Meaning in one line |
|---|---|
| **Endpoint** | A device running (or targeted for) the Cortex XDR agent: workstation, server, VDI. |
| **Agent** | The Cortex XDR agent software on the endpoint: prevention, detection, telemetry, response. |
| **Profile** | A named bundle of settings for one area of agent behavior (for example malware protection). |
| **Policy rule** | A rule that **assigns profiles to a set of endpoints** (by platform and endpoint criteria). |
| **Endpoint group** | A named collection of endpoints used as the target of a policy rule. |
| **Heartbeat** | The agent's regular check-in with the tenant. Most response actions start at the **next heartbeat** [V]. |
| **Action Center** | The tracking page for response actions you launched. |

---

# 5.1 Validate endpoint profiles and policies

## 5.1.1 Overview

### What it is
A **profile** is a named set of settings. A **policy rule** attaches one or more profiles to a group of endpoints. Together they decide **what the agent blocks, what it only reports, which files it trusts, how it behaves on the device, and which extra controls (device control, host firewall) apply** [K].

"**Validate**" in the blueprint means **check that the right policy reached the right endpoint and does what you intend**. It is a verification skill, not only a configuration skill.

### Why it exists
Different endpoints need different protection. A developer laptop needs exceptions for compilers. A domain controller needs the strictest prevention. A VDI image needs special agent settings. Without profile-and-policy separation you would need one setting for everyone.

### Why analysts use it
* An agent alert says *Detected (Reported)* instead of *Prevented (Blocked)*. The analyst must check **which profile** the endpoint has and whether it is in **Report** or **Block** mode (this links straight back to Domain 1.4.2).
* Before blaming "the agent failed", the analyst validates that the endpoint actually **received the intended policy** and is in the **intended group**.
* False-positive handling often means adding an **exception**, which is another profile type.

### Real-world importance
Misassigned policy is one of the most common root causes of "why wasn't that blocked?". The exam asks scenario questions of the form: *"An endpoint did not block malware. What do you check?"*

## 5.1.2 Technical Deep Dive [K unless stated]

### Profile families

| Family | What it controls | Examples of settings |
|---|---|---|
| **Malware (prevention) profile** | Malware detection and what happens to it | Block/Report/Disabled modes per module, quarantine, WildFire verdict handling, behavioral threat protection, ransomware and credential protection, **periodic full scan** [V: the periodic scan is configured as a full scan in the malware security profile] |
| **Exploit profile** | Protection against exploiting software vulnerabilities | Exploit protection modules (for example memory/ROP/DLL hijacking), per-operating-system settings |
| **Restrictions profile** | Where and how executables may run | Execution restrictions, launching from specific folders or network locations, child process restrictions |
| **Agent Settings profile** | Behavior of the agent itself | Upgrade behavior, disk-space limits, uninstall protection, tray icon, **network isolation allow list** [V: needed for VDI Windows and Linux isolation], Live Terminal/script settings |
| **Exceptions profile** | What the agent should **not** act on | Process, file, path, signer and behavioral exceptions, used to resolve false positives |
| **Extension profiles** | Optional controls added by modules | **Device Control**, **Host Firewall**, disk encryption visibility, file integrity monitoring |

**"Response profile" caution:** the datasheet-adjacent phrase "Response/Extension profiles" in the task brief is not a clear Palo Alto term. In the product, response *actions* are not configured as a profile. The agent-side switches that enable or disable Live Terminal, script execution and file retrieval live in **agent settings / endpoint administration** [V: the docs say Live Terminal can be disabled during agent installation or in Endpoint Administration, and file retrieval can be disabled at install or from the All Endpoints page]. Do not memorise "Response profile" as a feature name.

### Policy rules: how profiles reach endpoints

* A **policy rule** specifies a **platform** (Windows, macOS, Linux, Android) and a **target** (endpoint groups or criteria), and **which profile of each type** to apply [K].
* Rules are **ordered**. The agent gets the **first rule it matches, evaluated top to bottom** [K]. That is why rule order matters: a broad rule above a specific one hides the specific one.
* There is a **default policy** that applies when no rule matches [K].
* Policies are split into **Prevention policies** (malware, exploit, restrictions, agent settings, exceptions) and **Extensions policies** (device control, host firewall, and so on) [K]. An endpoint can match a rule in each category.
* Agents receive policy at their next check-in. **An endpoint that is disconnected will not get a new policy until it reconnects.** Always check status (5.2) before diagnosing a policy problem [K].

### Endpoint groups

| Type | How membership is decided | Use |
|---|---|---|
| **Static** | You pick specific endpoints; membership stays until you change it. [K] | Small, fixed sets (for example "Pilot machines"). |
| **Dynamic** | Membership is calculated from **filter criteria** (for example hostname pattern, IP range, operating system, tags, directory attributes). Endpoints join and leave automatically. [K] | Scalable policy targeting (for example "All servers"). |

Group objects live under **Inventory → Endpoints → Groups** [V: menu name from the interface page].

### Validating which policy an endpoint actually received [K]
Use these in order:
1. **Inventory → Endpoints → All Endpoints** → find the endpoint. Check its status and which profiles/policy are shown for it (details panel and optional columns).
2. **Inventory → Endpoints → Policy Management** → open the Prevention (or Extensions) policy rules → confirm **rule order** and the **target group** of the rule you expect to match.
3. Confirm **group membership** (Inventory → Endpoints → Groups).
4. Confirm the endpoint is **Connected** and **content is Up to Date** (5.2) so it can actually receive and apply the policy.
5. Compare the alert's **action** (*Prevented* vs *Detected*) with the profile's **mode** (Block vs Report).

### Dependencies
* **Agent status** (5.2): policy only applies to endpoints that check in.
* **Asset inventory and endpoint groups**: rule targets.
* **Domain 1.4.2**: the agent alert's action depends on profile mode.
* **Domain 6 (threat intelligence/verdicts)**: WildFire verdicts and verdict overrides influence malware decisions.

## 5.1.3 SOC Workflow Examples

### Scenario A: "Why was it only detected, not blocked?"
1. A High agent alert for a malicious macro shows **Detected (Reported)** on `WS-ENG-114`.
2. The analyst opens **Inventory → Endpoints → All Endpoints**, finds `WS-ENG-114`, and checks the assigned prevention policy.
3. The endpoint matched a rule called "Engineering – Report only" that sits **above** the stricter "All Workstations" rule.
4. **Finding:** rule ordering plus Report mode allowed the execution.
5. **Response:** isolate the host (5.4.2), then ask the endpoint team to reorder or change the rule.

### Scenario B: False positive on a build server
1. Behavioral threat protection blocks `msbuild.exe` activity on a CI server every night.
2. The analyst confirms with the owner that the activity is expected.
3. Rather than set the whole profile to Report, the analyst adds a **targeted exception** (process and path) in an **Exceptions** profile assigned to the CI server group.
4. **Result:** coverage is preserved everywhere else.

### Scenario C: New servers not protected as expected
1. A dynamic group "Linux servers" is defined by hostname pattern `lnx-*`.
2. A set of servers named `linux-*` never joined the group, so they received the **default policy**.
3. **Fix:** correct the group criteria and verify membership.

### Scenario D: Policy change not taking effect
1. An analyst changes a profile to Block and sees no change on a laptop.
2. The laptop's status is **Disconnected** (user on leave). It has not checked in, so it cannot receive the change [V for status definitions].
3. **Conclusion:** policy validation must begin with agent status.

## 5.1.4 Cortex XSIAM Navigation

| Task | Path |
|---|---|
| Endpoint list | **Inventory → Endpoints → All Endpoints** [V] |
| Policy rules and profiles | **Inventory → Endpoints → Policy Management** [V menu name; sub-pages [K]] |
| Endpoint groups | **Inventory → Endpoints → Groups** [V] |
| Host firewall | **Inventory → Endpoints → Host Firewall** [V menu name] |
| Device control violations | **Inventory → Endpoints → Device Control Violations** [V menu name] |
| Host Insights | **Inventory → Endpoints → Host Insights** [V menu name] |
| Agent installations | **Inventory → Endpoints → Installations** [V menu name] |
| Cleanup of duplicate endpoints | **Settings → Configurations → General → Agent Configurations → Endpoint Administration Cleanup** [V] |

## 5.1.5 Key Terminology

| Term | Definition | Why it matters | Example |
|---|---|---|---|
| **Profile** | Named set of settings for one control area. | Building block of policy. | "Malware – Servers". |
| **Policy rule** | Assigns profiles to endpoints by platform and target. | Where profiles take effect. | Windows servers rule. |
| **Rule order** | Rules are evaluated in order; first match wins. [K] | Wrong order hides specific rules. | Specific above general. |
| **Default policy** | Applies when no rule matches. [K] | Explains "unexpected" settings. | Out-of-the-box defaults. |
| **Block / Report / Disabled** | Modes of a protection module. [K] | Determines Prevented vs Detected. | Report = detect only. |
| **Exceptions profile** | Allows trusted items to bypass detection. | False-positive fix with minimal coverage loss. | Allow `msbuild.exe` path. |
| **Extension profile** | Profile for optional controls (device control, host firewall). [K] | Separate policy category. | USB block. |
| **Static group** | Hand-picked members. [K] | Predictable. | Pilot hosts. |
| **Dynamic group** | Criteria-based membership. [K] | Scales. | All Windows servers. |

## 5.1.6 Frequently Confused Concepts
* **Profile vs policy rule**: profile = settings; policy rule = the assignment of profiles to endpoints.
* **Prevention policy vs Extensions policy**: core protection vs optional controls such as device control and host firewall [K].
* **Exception vs disabling a module**: exception removes one item from enforcement; disabling a module removes protection broadly.
* **Static vs dynamic group**: manual membership vs criteria-based membership.
* **Policy vs response action**: policy is standing configuration; a response action is a one-off command (isolate, scan, retrieve).
* **Agent setting "Live Terminal disabled" vs RBAC**: the first disables the capability on the agent; RBAC controls who may use it in the console [K].

## 5.1.7 Documentation References

| Concept | Section to search | Product area |
|---|---|---|
| Profiles and policies | **Manage endpoint protection**; **Endpoint protection**; **Endpoint protection modules** [V titles found as real sibling pages; contents not opened] | Protect your endpoints → Endpoint security |
| Exploit and malware modules | **Exploit protection**; **Malware protection** [V titles] | Protect your endpoints → Endpoint security → Endpoint protection |
| Endpoint groups, policy rules, exceptions | Search **"policy rules"**, **"endpoint groups"**, **"exceptions profile"** [K] | Protect your endpoints → Endpoint security |
| Host firewall, device control | Search **"Host firewall"**, **"Device control"** [K] | Protect your endpoints → Endpoint security |

## 5.1.8 EXAM FOCUS: 5.1

### What the Exam Wants You to Know
* The profile families and what each controls.
* That **policy rules assign profiles to endpoints** and that **order matters (first match)**.
* How to diagnose "why was it not blocked": mode, rule order, group membership, agent connected.
* Exceptions are the right tool for false positives.

### Common Traps
1. "Edit the profile" when the actual issue is that the **endpoint matched a different rule**.
2. Choosing "disable the module" instead of a **targeted exception**.
3. Forgetting the endpoint must be **connected** to receive policy.
4. Confusing Prevention policies with Extensions policies.

### Common Misunderstandings
* "Profiles are applied directly to endpoints." They are applied through **policy rules**.
* "A group is a policy." A group is only a **target**.

### High-Probability Exam Topics
Profile types, rule ordering, validating assignment, exception vs disable, what group type fits a scenario.

### Key Facts to Memorize
Profiles = settings; policy rules = assignment; order = first match; exceptions for false positives; check status first.

## 5.1.9 Memory Aids
**Quick summary:** *Profiles say what; rules say who; order says which.*
**Important facts:** Block vs Report decides Prevented vs Detected; status first.
**Common exam clues:** "was only reported", "different behavior on two similar laptops", "false positive on one application".
**Mnemonic: "PRO-GO"** = **PRO**files (what) → **G**roups (who) → **O**rder (which wins).

---

# 5.2 Validate agent operational status

## 5.2.1 Overview

### What it is
Checking that each agent is **installed, running, communicating with the tenant, on a supported version, and up to date on content**. The All Endpoints page shows an **Endpoint Status**, **Last Seen**, **Content Status**, and agent version information [V].

### Why it exists
A detection platform is blind where the agent is down. An endpoint that stopped reporting is a **visibility gap**, and an attacker's tampering often looks like "agent went silent". Operational status is therefore both an IT hygiene metric and a security signal.

### Why analysts use it
* Before investigating or responding: **response actions need a reachable agent** (heartbeat-driven, see 5.4).
* To decide whether missing alerts mean "nothing happened" or "we were not looking".
* To find outdated content (older prevention intelligence) and unsupported agent versions.

### Real-world importance
SOC leaders track agent coverage as a metric. Exam questions test the **definitions of the status values** and what each means for response.

## 5.2.2 Technical Deep Dive

### Endpoint Status values [V]

| Status | Meaning (from the documentation) |
|---|---|
| **Connected** | The agent checked in within **10 minutes** (standard endpoints) or **3 hours** (mobile). |
| **Disconnected** | The agent missed its inactivity window. Window is **10 minutes to 30 days** for standard and mobile endpoints, or **10 to 90 minutes** for VDI and temporary sessions. |
| **Connection Lost** | No check-in for **30 to 180 days** (standard), or **90 minutes to 6 hours** (VDI and temporary sessions). |
| **VDI Pending Log-on** | **Windows only.** A **non-persistent VDI** endpoint is waiting for a user to log on. After logon, the agent **consumes a license** and starts enforcing protection. |
| **Uninstalled** | The agent has been removed from the endpoint. |

**Exam memory trick:** "Disconnected" is a *short* gap, "Connection Lost" is a *long* gap, "Uninstalled" is *removed*. VDI has much shorter windows than standard endpoints.

### Last Seen [V]
The **date and time of the most recent change in an agent's status**. It can be updated by an **hourly status report**, a **manual check-in**, or a **security event**. Status changes can take **up to ten minutes** to appear. Trap: *Last Seen is not simply "last heartbeat"*. It is the last status change/report.

### Content Status [V]

| Value | Meaning |
|---|---|
| **Up to Date** | Latest content version. |
| **Waiting for Update** | New content is being deployed; depends on bandwidth and network. |
| **Outdated** | Older content version. |
| **Offline** | Endpoint is disconnected. |

* Content status is **calculated every 30 minutes**; the tenant checks an endpoint's content version over a **7-day period** [V].
* Related fields: **Content Auto Update**, **Content Release Timestamp**, **Last Content Update Time**, **Content Rollout Delay (days)** [V]. A rollout delay deliberately holds back content, so "Outdated" might be intentional.

### Other behaviors [V]
* Clicking a row opens the **detailed endpoint view**; **right-clicking** opens the **pivot menu** of endpoint actions.
* **Duplicate** endpoint entries (for example re-imaged machines) are cleaned under **Settings → Configurations → General → Agent Configurations → Endpoint Administration Cleanup**. The last endpoint to connect is kept. Deleted endpoint data is retained for **90 days** from the last connection.

### Agent version and installation [K]
* Agent version is shown on the endpoint record. Version affects **feature availability**: for example, isolation and Live Terminal have minimum agent versions per operating system [V; see 5.4]. Pause endpoint protection requires agent **7.7 or later** [V].
* **Installations** page tracks installation packages [V menu name].
* **Cloud Optimized agent type**: does not support malware scans [V].

### Agent protection state vs communication state
An endpoint can be **Connected** but still **paused** (protection paused, telemetry still flowing) [V: Pause endpoint protection leaves the agent connected and EDR telemetry continues, but prevention profiles are disabled]. **Connected does not always mean "protecting".**

## 5.2.3 SOC Workflow Examples

### Scenario A: Missing telemetry during an incident
1. An incident shows a host with only two events, then silence.
2. The analyst opens **All Endpoints** and sees **Disconnected** with a Last Seen two hours ago.
3. **Judgement:** the host might be off the network, shut down, or an attacker disabled networking.
4. **Response:** if the host is believed compromised, a response action (isolate, scan) will only start at the **next heartbeat**. The analyst notes the action as pending and escalates to local IT if it matters immediately.

### Scenario B: Coverage review
1. The SOC lead filters endpoints by **Connection Lost**.
2. 40 laptops last seen over 60 days ago. Most belong to ex-employees.
3. After confirming with IT, they are cleaned up. Remaining devices are investigated as possible stale or tampered agents.

### Scenario C: VDI pool anomalies
1. Analysts see many **VDI Pending Log-on** endpoints.
2. They understand these are **non-persistent VDI** waiting for logon and are **not yet consuming licenses or enforcing protection**. No alarm is needed.

### Scenario D: Content gap
1. A newly disclosed malware family is not blocked on certain hosts.
2. **Content Status** shows **Outdated** for a group with a **Content Rollout Delay**.
3. **Finding:** the delay was set by the endpoint team. The analyst asks for a faster rollout for critical servers.

## 5.2.4 Cortex XSIAM Navigation

| Task | Path |
|---|---|
| Status, last seen, content status, version | **Inventory → Endpoints → All Endpoints** [V] |
| Open endpoint details | Click the row [V] |
| Endpoint actions (pivot menu) | Right-click the row [V] |
| Cleanup duplicates | **Settings → Configurations → General → Agent Configurations → Endpoint Administration Cleanup** [V] |
| Installation packages | **Inventory → Endpoints → Installations** [V menu name] |
| Agent-related audit | **Settings → Management Audit Logs** [K] |

## 5.2.5 Key Terminology

| Term | Definition | Why it matters | Example |
|---|---|---|---|
| **Endpoint Status** | Communication state of the agent. [V] | Drives response options. | Connected. |
| **Connected** | Checked in within 10 min (standard). [V] | Can receive actions promptly. | Active laptop. |
| **Disconnected** | Missed its inactivity window (short gap). [V] | Actions wait for heartbeat. | Laptop asleep. |
| **Connection Lost** | Long gap with no check-in (30–180 days standard). [V] | Possible stale or removed device. | Ex-employee laptop. |
| **VDI Pending Log-on** | Non-persistent VDI waiting for logon. [V] | License/enforcement begins after logon. | Pool desktop. |
| **Uninstalled** | Agent removed. [V] | Coverage gap. | Decommissioned PC. |
| **Last Seen** | Time of most recent status change. [V] | Not exactly "last heartbeat". | Hourly report. |
| **Content Status** | Whether content version is current. [V] | Prevention freshness. | Outdated. |
| **Content Rollout Delay** | Days content is held before rollout. [V] | Explains planned "Outdated". | 3 days. |
| **Heartbeat** | Regular agent check-in. [V: actions start at next heartbeat] | Latency of response actions. | Isolate pending. |

## 5.2.6 Frequently Confused Concepts
* **Disconnected vs Connection Lost**: short missed window vs long absence. Different thresholds for standard vs VDI.
* **Disconnected vs Uninstalled**: still installed but not communicating vs removed.
* **Connected vs protected**: a paused agent is connected but not preventing.
* **Last Seen vs last event**: last status change/report vs any telemetry.
* **Content Outdated vs Offline**: old content on a reachable endpoint vs unreachable.
* **Agent status vs alert status**: unrelated. One is health; one is detection workflow.

## 5.2.7 Documentation References

| Concept | Section | Area |
|---|---|---|
| Status values, last seen, content | **Manage endpoints** (All Endpoints page) [V] | Investigation and response → Investigate endpoints |
| Cleanup | **Endpoint Administration Cleanup** (in the same page) [V] | Settings → Configurations → General → Agent Configurations |
| Pause/resume | **Pause endpoint protection** [V] | Investigation and response → Response actions |

## 5.2.8 EXAM FOCUS: 5.2

### What the Exam Wants You to Know
* The five status values and the difference between them.
* What **VDI Pending Log-on** means.
* That Content Status is separate from Endpoint Status.
* That connection state determines how fast response actions run.

### Common Traps
1. Mixing up **Disconnected** and **Connection Lost** thresholds.
2. Assuming **Connected** means protection is active (paused agents are connected).
3. Treating **Last Seen** as strictly a heartbeat timestamp.
4. Forgetting VDI thresholds are much shorter.

### Common Misunderstandings
* "Outdated content is always a problem." It can be an intentional **rollout delay**.
* "VDI Pending Log-on means the agent crashed." It is a normal waiting state.

### High-Probability Exam Topics
Status definitions, VDI states, content status values, what to check before a response action.

### Key Facts to Memorize
Connected = 10 minutes standard / 3 hours mobile. Content status calculated every 30 minutes. Deleted endpoint data retained 90 days. Status changes can take up to 10 minutes to show.

## 5.2.9 Memory Aids
**Quick summary:** *Connected, Disconnected (short), Connection Lost (long), Uninstalled (gone), VDI Pending (waiting).*
**Mnemonic: "C-D-L-U-V"** = Connected, Disconnected, Lost, Uninstalled, VDI. Order them by **time without contact**: C → D → L.
**Common exam clues:** "non-persistent VDI", "license consumed after logon", "no check-in for months".

---

# 5.3 Monitor endpoint activities

## 5.3.1 Overview

### What it is
Using XSIAM to **watch and query what endpoints are doing**: process creation, file and registry changes, network connections, logons, device events, plus the **health and inventory** data from the agent. Sources include **endpoint telemetry (XDR data), alerts from endpoints, dashboards, Host Insights, device control and host firewall events** [K, menu names V].

### Why it exists
Detection rules only alert on what they know. Monitoring lets analysts **look at normal and abnormal activity directly**, hunt, and validate that controls are working.

### Why analysts use it
* **Hunting** for suspicious activity that has not alerted yet.
* **Validation** after a change (did the new host firewall rule block what we expected?).
* **Scoping** during an incident (which other hosts ran the same process?).

## 5.3.2 Technical Deep Dive [K unless stated]

### Data the agent sends
The agent sends **EDR telemetry**: process, file, registry, network, image load, and logon events, tied together with **causality** (process lineage) information. This is stored in XSIAM datasets (often the **XDR data / endpoint** datasets) and is available through **XQL** and the **Query Builder** (Domain 4). Paused agents **keep sending EDR telemetry** [V: the Pause endpoint protection page says EDR telemetry collection continues].

### Where monitoring happens

| Tool | Use | Path |
|---|---|---|
| **All Endpoints** | Fleet status, versions, content | Inventory → Endpoints → All Endpoints [V] |
| **Host Insights** | Endpoint inventory/vulnerability-style host information [K] | Inventory → Endpoints → Host Insights [V name] |
| **Device Control Violations** | Blocked/detected USB and device events | Inventory → Endpoints → Device Control Violations [V name] |
| **Host Firewall** | Host firewall rule hits and management | Inventory → Endpoints → Host Firewall [V name] |
| **Disk Encryption Visibility** | Encryption state | Inventory → Endpoints → Disk Encryption Visibility [V name] |
| **File Integrity Monitoring** | Changes to monitored files | Inventory → Endpoints → File Integrity Monitoring [V name] |
| **Query Builder / Query Center / Scheduled Queries** | Ad hoc and recurring XQL over endpoint data | Investigation & Response → Search [V] |
| **Dashboards & Reports** | Coverage, trends, executive views | Dashboards & Reports → Dashboard / Reports [V] |
| **Issues/Cases** | Alert-driven monitoring | Cases & Issues [V] |

### What "monitor" looks like in practice
1. **Fleet-level:** dashboard widgets for agent versions, status mix, content status.
2. **Event-level:** XQL against endpoint process/network datasets, for example "all executions of a process name in the last 7 days".
3. **Control-level:** device control and host firewall events to confirm policy intent.
4. **Alert-level:** endpoint alerts and the causality view.

### Relationship to other domains
* **Domain 4 (XQL)**: monitoring queries are written in XQL.
* **Domain 2**: causality chain and timeline come from endpoint telemetry.
* **Domain 6**: indicators and verdicts enrich endpoint files and processes.

## 5.3.3 SOC Workflow Examples

### Scenario A: Hunt for a suspicious tool
1. Threat intel mentions `rclone.exe` for exfiltration.
2. The analyst runs an XQL query on endpoint process events for that process name in the last 30 days.
3. Two hosts show it. The analyst opens the **causality view**, confirms a service account launched it, and opens an incident.

### Scenario B: Validate a new USB policy
1. The endpoint team rolls out a Device Control profile blocking USB storage.
2. The analyst checks **Device Control Violations** for the first week.
3. The page shows blocked events for a finance group. The analyst reports expected blocks and one exception request.

### Scenario C: Agent health dashboard
1. A SOC lead builds a dashboard of status mix and content status.
2. A drop in "Connected" for one site flags a network outage, not an attack. Confirming with IT avoids a false escalation.

### Scenario D: Scheduled hunt
1. The analyst saves an XQL hunt as a **scheduled query** (4.5.3) to run daily and review results.
2. If the hunt becomes high confidence, an engineer converts it into a **correlation rule** (Domain 1.4.1).

## 5.3.4 Cortex XSIAM Navigation

| Task | Path |
|---|---|
| Endpoint list and health | **Inventory → Endpoints → All Endpoints** [V] |
| Host insights | **Inventory → Endpoints → Host Insights** [V name] |
| Device control violations | **Inventory → Endpoints → Device Control Violations** [V name] |
| Host firewall | **Inventory → Endpoints → Host Firewall** [V name] |
| XQL search | **Investigation & Response → Search → Query Builder** or **Query Center** [V] |
| Saved recurring queries | **Investigation & Response → Search → Scheduled Queries** [V] |
| Dashboards | **Dashboards & Reports → Dashboard / Dashboard Manager** [V] |
| Endpoint alerts | **Cases & Issues → Issues** [V] |

## 5.3.5 Key Terminology

| Term | Definition | Why it matters | Example |
|---|---|---|---|
| **EDR telemetry** | Endpoint event data sent by the agent. [V: continues when paused] | Basis for hunting. | Process creation. |
| **Host Insights** | Module/view providing host inventory-style visibility. [K] | Asset and exposure context. | Installed software. |
| **Device Control** | Extension controlling USB and peripheral use. [K] | Prevent data loss/malware. | Block USB storage. |
| **Host firewall** | Agent-managed firewall rules and visibility. [K] | Network control per endpoint. | Block SMB outbound. |
| **Violation** | Event where a policy was breached. [K] | Monitoring signal. | Blocked USB. |
| **Scheduled query** | Saved XQL that runs on a schedule. [V menu name] | Recurring hunts. | Daily rclone check. |

## 5.3.6 Frequently Confused Concepts
* **Monitoring vs alerting**: monitoring is proactive queries and dashboards; alerting is rule-triggered.
* **Telemetry vs alert**: telemetry is raw events; an alert is a detection.
* **Scheduled query vs correlation rule**: stored results vs alert generation (links to Domain 1).
* **Host Insights vs All Endpoints**: host context and posture vs agent health.

## 5.3.7 Documentation References

| Concept | Section | Area |
|---|---|---|
| Endpoint list | **Manage endpoints** [V] | Investigate endpoints |
| XQL | **XQL Language Reference**, **Query Builder** [K] | Investigation and response → Search |
| Host firewall, device control, Host Insights | Search by those exact names [K] | Protect your endpoints |
| Dashboards | **Dashboards and reports** [K] | Dashboards & Reports |

## 5.3.8 EXAM FOCUS: 5.3

### What the Exam Wants You to Know
* Where to look: All Endpoints, Host Insights, Device Control Violations, Host Firewall, XQL, dashboards.
* That endpoint telemetry feeds XQL.
* The difference between monitoring (proactive) and alerting (rule-based).

### Common Traps
1. Using a **response action** when the question is about **monitoring/visibility**.
2. Assuming a paused agent stops sending telemetry (it does not [V]).
3. Mixing device control (USB) with host firewall (network).

### Common Misunderstandings
* "Dashboards only show alerts." They can show agent health and coverage too.

### High-Probability Exam Topics
Which tool answers which monitoring question; XQL for endpoint hunting.

### Key Facts to Memorize
Menu names under Inventory → Endpoints; telemetry continues while paused [V].

## 5.3.9 Memory Aids
**Quick summary:** *Fleet health in All Endpoints, host context in Host Insights, controls in Device Control and Host Firewall, hunting in XQL.*
**Mnemonic: "HDF-X"** = **H**ost Insights, **D**evice control, **F**irewall, **X**QL.
**Common exam clues:** "USB", "which hosts ran this process", "agent coverage dashboard".
