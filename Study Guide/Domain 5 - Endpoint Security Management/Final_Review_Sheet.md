# Domain 5 Final Review Sheet: Endpoint Security Management (12%)

Tags: **[V]** verified against current Cortex XSIAM docs this session. **[K]** product knowledge, confirm in your tenant.

---

## Top 25 Facts to Memorize

1. **Profile = settings; policy rule = assignment of profiles to endpoints; group = target.** [K]
2. Profile families: **Malware, Exploit, Restrictions, Agent Settings, Exceptions**, plus **extension** profiles (Device Control, Host Firewall). [K]
3. **Policy rules are evaluated in order; first match wins; a default policy covers the rest.** [K]
4. **Exceptions profile** = targeted fix for false positives; better than disabling a module. [K]
5. **Static group** = hand-picked; **dynamic group** = criteria-based. [K]
6. **Block vs Report mode** decides **Prevented vs Detected** (link to Domain 1.4.2). [K]
7. Main paths: **Inventory → Endpoints → All Endpoints / Policy Management / Groups / Host Insights / Host Firewall / Device Control Violations**. [V menu names]
8. **Connected** = checked in within **10 minutes** (standard) or **3 hours** (mobile). [V]
9. **Disconnected** = short missed window; **Connection Lost** = long absence (**30–180 days** standard). [V]
10. **VDI** windows are much shorter: Disconnected 10–90 min, Connection Lost 90 min–6 h. [V]
11. **VDI Pending Log-on** (Windows): non-persistent VDI waiting for logon; license consumed and enforcement start **after** logon. [V]
12. **Uninstalled** = agent removed. [V]
13. **Last Seen** = time of the most recent **status change** (hourly report, manual check-in, or security event); status changes can take **up to 10 minutes** to show. [V]
14. **Content Status** values: Up to Date, Waiting for Update, Outdated, Offline; calculated **every 30 minutes**; **Content Rollout Delay** can make "Outdated" intentional. [V]
15. Duplicate endpoints cleaned via **Settings → Configurations → General → Agent Configurations → Endpoint Administration Cleanup**; deleted endpoint data kept **90 days**. [V]
16. **Most response actions start at the next heartbeat**; pending is normal for offline endpoints. [V]
17. **Isolation** blocks the network but keeps **XSIAM, DNS, (DHCP/HTTPS for root)**; **agent upgrades disabled while isolated**; **IP-based file storage blocked**. [V]
18. Isolate/cancel paths: **Action Center → Create Action → Isolate**, **All Endpoints → right-click → Security operations → Isolate/Cancel endpoint isolation**, and **Action Center → Isolated Endpoints**. [V]
19. VDI Windows and Linux isolation need an **allow list in the agent settings profile**. [V]
20. **Live Terminal** = file manager + process manager + command line + Python 3; **download ≤ 200 MB, upload ≤ 40 MB**, **no network drives**, **commands are non-persistent (chain with `&&`)**, **not iOS**. [V]
21. Live Terminal **logs actions and offers a saved session report**; disabling script execution is **irreversible** (reinstall to restore). [V]
22. **Malware scan**: up to **100 endpoints**, starts at next heartbeat, not for **Cloud Optimized** agents, inactive endpoints cannot be scanned; results via **Additional data → View related security events**. [V]
23. Scan types: **System** (on demand), **Periodic** (full scan in malware profile), **Custom** (end user, Windows, 7.1+). A scan **reports**; removal is manual. [V]
24. **File retrieval**: **20 files, 500 MB, 10 endpoints**; path-based; Mac/Linux **no environment variables**; kept **30 days**; **Cancel for pending endpoint** only; disabling is irreversible. [V]
25. **Pause endpoint protection**: disables all prevention, **stays connected, telemetry continues**, **no time limit**, **agent 7.7+**, path **All Endpoints → Endpoint Control → Pause/Resume**; comment goes to **Management Audit log**. [V]

---

## Top 10 Exam Traps

1. **Disconnected vs Connection Lost vs Uninstalled**: short gap, long gap, removed.
2. **100 endpoints (malware scan) vs 10 endpoints (file retrieval)** and **200 MB (terminal download) vs 500 MB (retrieval total)**.
3. **Isolation does not cut the tenant connection**; it also does not uninstall or pause the agent.
4. **Pause ≠ isolation**: pause removes prevention but keeps network; isolation removes network but keeps prevention.
5. **Pause has no timer.** It lasts until resumed.
6. **"Connected" does not guarantee protection** (a paused agent is connected).
7. **Scan reports, it does not remove.** Search and destroy deletes; remediate-changes cleans Windows artifacts.
8. **Retrieval is path-based**, and Mac/Linux cannot use environment variables.
9. **Greyed-out Live Terminal** often means inactive/unsupported endpoint, not missing permissions.
10. **Policy problems start with status and rule order**: an unreachable endpoint cannot receive a new policy, and a broad rule above a specific one wins.

---

## Commonly Confused Concepts

| Pair                                   | Quick distinction                                                          |
| -------------------------------------- | -------------------------------------------------------------------------- |
| Profile vs policy rule                 | Settings vs assignment                                                     |
| Prevention policy vs Extensions policy | Core protection vs optional controls (device control, host firewall) [K]   |
| Exception vs disabling module          | One item vs broad protection removal                                       |
| Static vs dynamic group                | Manual vs criteria-based                                                   |
| Disconnected vs Connection Lost        | Short vs long no-contact window                                            |
| Last Seen vs heartbeat                 | Last status change vs check-in                                             |
| Content Outdated vs Offline            | Old content vs unreachable endpoint                                        |
| Isolation vs pause protection          | Network off vs prevention off                                              |
| Isolation vs firewall block            | On-host via agent vs on network device                                     |
| Live Terminal vs file retrieval        | Interactive (≤ 200 MB) vs tracked action (20 files, 500 MB, 10 endpoints) |
| Scan vs search and destroy             | Report vs delete                                                           |
| System vs periodic vs custom scan      | Console on demand / policy scheduled / end user                            |
| Endpoint action vs playbook            | Single operator action vs automated multi-step workflow that calls actions |
| Disabled capability vs RBAC            | Agent-level for everyone vs role-level per user                            |

---

## Last-Minute Review Notes

* **Think in four verbs:** configure (5.1) → validate health (5.2) → monitor (5.3) → respond (5.4).
* **"Why wasn't it blocked?"** Check: Connected? Content current? Which rule matched? Block or Report? Paused? Exception present?
* **"Why can't I run the action?"** Check: endpoint active, supported OS/agent version, capability not disabled, role permissions, platform limits (Cloud Optimized no scan; iOS no terminal).
* **"Why is the action still pending?"** Heartbeat. Check the endpoint's status.
* **Evidence-first order:** retrieve files/memory → isolate → investigate → remediate → scan → cancel isolation → document.
* **Naming:** the docs now say "issue" and "case"; the exam says "alert" and "incident".
* **Caveat:** profile/policy-rule details, device control, host firewall, Host Insights and RBAC role names are [K]. Click through them once in a tenant.

---

## Domain 5 Cheat Sheet (2–3 page cram)

### A. Profiles and policy [K]

| Item                   | Role                                                             |
| ---------------------- | ---------------------------------------------------------------- |
| Malware profile        | Malware modules, modes, periodic full scan [V for periodic scan] |
| Exploit profile        | Exploit protection modules                                       |
| Restrictions profile   | Where/how executables run                                        |
| Agent Settings profile | Agent behavior, isolation allow list [V]                         |
| Exceptions profile     | Allow trusted items                                              |
| Extension profiles     | Device Control, Host Firewall                                    |
| Policy rule            | Assigns profiles to groups; **first match wins**           |
| Groups                 | Static (manual) / dynamic (criteria)                             |

### B. Agent status [V]

| Status             | Rule of thumb                                            |
| ------------------ | -------------------------------------------------------- |
| Connected          | Checked in ≤ 10 min (3 h mobile)                        |
| Disconnected       | Missed window (10 min–30 days standard; 10–90 min VDI) |
| Connection Lost    | 30–180 days standard; 90 min–6 h VDI                   |
| VDI Pending Log-on | Non-persistent VDI waiting for logon                     |
| Uninstalled        | Agent removed                                            |

Content Status: Up to Date / Waiting for Update / Outdated / Offline (every 30 min).

### C. Response actions at a glance [V]

| Action                     | Key limits and facts                                                                                                                | Starts                     |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| **Live Terminal**    | Files, processes, commands, Python; ≤ 200 MB down, ≤ 40 MB up; no network drives; non-persistent commands; no iOS; session report | Session connects (minutes) |
| **Isolation**        | Keeps XSIAM, DNS (+DHCP/HTTPS root); blocks IP file storage; upgrades disabled; VDI/Linux allow list; cancel via Isolated Endpoints | Next heartbeat             |
| **Malware scan**     | ≤ 100 endpoints; not Cloud Optimized; system/periodic/custom; reports only                                                         | Next heartbeat             |
| **File retrieval**   | 20 files / 500 MB / 10 endpoints; paths; 30-day storage; pending-only cancel                                                        | Next heartbeat             |
| **Pause protection** | Prevention off, telemetry on, no timer, agent 7.7+, audit comment                                                                   | Via action                 |

### D. Paths [V unless noted]

* Endpoints: **Inventory → Endpoints → All Endpoints**; right-click for **Security operations** and **Endpoint Control**.
* Policies: **Inventory → Endpoints → Policy Management** [sub-pages K].
* Actions: **Investigation & Response → Response → Action Center** (New/Create Action; Isolated Endpoints).
* Hunting: **Investigation & Response → Search → Query Builder / Query Center / Scheduled Queries**.
* Cleanup: **Settings → Configurations → General → Agent Configurations → Endpoint Administration Cleanup**.

### E. Decision tree

```
Need to...
├─ stop spread, keep control ............. Isolate
├─ kill process / inspect host live ...... Live Terminal
├─ keep the file as evidence ............. File retrieval (or terminal download ≤ 200 MB)
├─ check for other infected files ........ Malware scan (then remediate manually)
├─ delete known-bad file widely .......... Search and destroy
├─ undo malware changes (Windows) ........ Remediate changes from malicious activity
├─ app blocked by prevention (approved) .. Exception (preferred) or Pause (temporary, resume!)
└─ automate with approval ................ Playbook calling the endpoint action
```

### F. Troubleshooting

| Symptom                             | Check                                                |
| ----------------------------------- | ---------------------------------------------------- |
| Detected but not blocked            | Mode (Report), rule order, group membership, paused? |
| Policy change not applied           | Endpoint status, content, heartbeat                  |
| Action pending                      | Endpoint Disconnected?                               |
| Terminal greyed out                 | Active? Supported OS/version? Disabled? Role?        |
| Scan unavailable                    | Cloud Optimized agent? Inactive endpoint?            |
| Retrieval error on Linux            | Environment variable in path                         |
| Isolated VDI/Linux host breaks apps | Allow list in agent settings profile                 |

### G. Mnemonics

* **PRO-GO:** Profiles, Groups, Order.
* **C-D-L-U-V:** Connected, Disconnected, Lost, Uninstalled, VDI.
* **FPCP:** Files, Processes, Commands, Python (Live Terminal).
* **T-D-D:** Tenant, DNS, DHCP stay up during isolation.
* **SPC:** System, Periodic, Custom scans.
* **20-500-10-30:** retrieval files, MB, endpoints, retention days.

---

## Documentation Sections to Search (exact titles)

**Verified to exist [V]:** *Isolate an endpoint*; *Initiate a Live Terminal session*; *Response actions*; *Scan an endpoint for malware*; *Retrieve files from an endpoint*; *Pause endpoint protection*; *Manage endpoints*; *Use the Cortex XSIAM interface*. Sibling titles seen (not opened): *Run agent scripts on an endpoint*, *Retrieve support logs from an endpoint*, *Remediate changes from malicious activity*, *Search and destroy malicious files*, *Collect a memory image*, *Manage endpoint protection*, *Endpoint protection*, *Endpoint protection modules*, *Malware protection*, *Exploit protection*.

**Not opened [K]:** endpoint profile pages, policy rules, endpoint groups, Host Insights, Device Control, Host Firewall, Action Center overview, RBAC roles.
