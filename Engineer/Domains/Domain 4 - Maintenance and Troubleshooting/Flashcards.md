[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Flashcards

Docs snapshot: fetched 2026-12-08. 59 cards. Tags: [V] verified, [K-PDF] from the CyTool study sheet.

## 4.1 Exceptions and exclusions

**Q:** What does an issue exclusion do? 
**A:** Hides matching issues from cases, issue views and search, and they are no longer saved. The agent still generates and prevents on the endpoint. [V]

**Q:** Is a backward scan on an issue exclusion reversible? 
**A:** No. Historically excluded issues stay excluded even if you disable or delete the rule. [V]

**Q:** Maximum number of issues an exclusion or exception filter can match? 
**A:** 100,000. [V]

**Q:** What happens to a case that only contains excluded issues? 
**A:** Its status becomes Resolved - False Positive and the assignee is emailed. [V]

**Q:** What does an issue exception do? 
**A:** Time-bound, approver-gated risk acceptance that pauses the issue SLA (up to one year); new issues are still created and marked Excepted. [V]

**Q:** How long does an approver have, and what happens afterwards? 
**A:** 7 days; then the status is No Decision Made. [V]

**Q:** Maximum issue exceptions created per day? 
**A:** 10. [V]

**Q:** Where do you add exception approvers? 
**A:** Settings > Configurations > Server Settings > Exception Management. [V]

**Q:** Can a disabled issue exception rule be re-enabled or deleted? 
**A:** Neither. Create a new rule. [V]

**Q:** What logic combines multiple target properties of a Disable Prevention rule? 
**A:** AND; all must match. [V]

**Q:** Minimum agent for Disable Prevention and Disable Injection and Prevention rules? 
**A:** 7.9; the issue-generation switch needs 9.4. [V]

**Q:** Maximum time of a Disable Injection and Prevention rule? 
**A:** 48 hours. [V]

**Q:** How do you migrate legacy exceptions to the central page? 
**A:** Exception Configuration > Legacy Exceptions > Start Simulation > review > Activate (or Cancel). [V]

**Q:** What does the Automation Exclusion Center protect against? 
**A:** Automated remediation commands acting on critical assets in its lists; policies are fixed, lists are editable, overrides use `override-policy`. [V]

**Q:** What does the XTI exclusion list do? 
**A:** Stops listed indicators being enriched by threat intelligence sources (Domain, File SHA-256, IP, URL). [V]

**Q:** Memory aid for the exception mechanisms? 
**A:** HIDE (exclusion), SKIP (Disable Prevention), PAUSE (exception), PROTECT (Automation Exclusion).

## 4.2 Software component updates

**Q:** Defaults for Content Auto-Update and Staging Content? 
**A:** Auto-update on; staging off. [V]

**Q:** Maximum content rollout delay? 
**A:** 30 days. [V]

**Q:** Content bandwidth control range? 
**A:** 20 to 10,000 Mbps. [V]

**Q:** How are content downloads spread? 
**A:** Agents pick a random time inside a six-hour window after notification. [V]

**Q:** Content version numbering? 
**A:** `XXX-YYYY`; major releases round to tens (1280, 1290), minor increment by one. [V]

**Q:** Default and delay range for agent auto-upgrade? 
**A:** Disabled by default; delay 7 to 45 days. [V]

**Q:** Rollout rate for a new agent release in week one? 
**A:** A single batch; afterwards the configured parallel upgrades. [V]

**Q:** Maximum endpoints per manual upgrade action? 
**A:** 5,000. [V]

**Q:** Which installation types are not supported by auto-upgrade? 
**A:** Mobile, VDI and Terminal Server. [V]

**Q:** Values of the Last upgrade status column? 
**A:** In Progress, Completed Successfully, Failed, No Upgrade (no Pending). [V]

**Q:** When can an Action Center agent upgrade be cancelled? 
**A:** Only while Pending. [V]

**Q:** Where is the XDR Collector upgrade scheduler? 
**A:** Settings > Configurations > XDR Collectors > Configuration; parallel upgrades default and max 500, days, time. [V]

**Q:** How long does a Broker VM upgrade take? 
**A:** About 5 minutes. [V]

**Q:** Which Broker VM images need reinstalling on Debian 13? 
**A:** Images downloaded before February 22, 2026 (Ubuntu 20.04 or earlier). [V]

**Q:** How do cluster applets update with Auto Upgrade? 
**A:** Rolling upgrade; standalone updates as soon as a version is available. [V]

**Q:** Recommended standalone migration network option? 
**A:** Give the new broker the old broker's IP. [V]

**Q:** HA node replacement order? 
**A:** New node with certificates, CA and NTP; add to cluster; update load balancer; shut down old node. [V]

**Q:** Which engines can use Upgrade Engine? 
**A:** Shell-installed, connected engines; others are removed and reinstalled. [V]

## 4.3 Data management troubleshooting

**Q:** Health issue types? 
**A:** Ingestion, Collection, Correlation, Automation. [V]

**Q:** Prerequisite for ingestion health issues? 
**A:** Cortex - Analytics enabled. [V]

**Q:** metrics_view vs metrics_source? 
**A:** View fills zero entries and freezes `last_seen`; source stores only values above zero. [V]

**Q:** Aggregation period of ingestion metrics? 
**A:** 5 minutes. [V]

**Q:** Can built-in ingestion health issues trigger playbooks? 
**A:** No (BETA): they are not grouped into cases. Use a correlation rule. [V]

**Q:** Is `data_freshness_max_delay` the actual delay? 
**A:** No; it is a bucket ceiling. Use a raw dataset and `timestamp_diff(_insert_time, _time, ...)`. [V]

**Q:** One or few devices late vs many devices late? 
**A:** Customer-side (clock, buffering, network) vs shared upstream or collector. [V]

**Q:** Dataset for collector connectivity history? 
**A:** `collection_auditing`. [V]

**Q:** Dataset for parsing and XDM errors, and its categories? 
**A:** `parsing_rules_errors`; Compile, Data format, Runtime. [V]

**Q:** Raw dataset naming? 
**A:** `<vendor>_<product>_raw`, keeps all raw logs. [V]

**Q:** What happens to an invalid Data Model Rule? 
**A:** Auto-disabled, excluded from the query with a warning, audit logged, re-enabled automatically after a fix. [V]

**Q:** How long are Data Model Rule audit logs kept? 
**A:** 365 days. [V]

**Q:** Broker applet icon colours? 
**A:** Green connected, orange warning or minor, red error. [V]

## 4.4 Component troubleshooting

**Q:** Operational statuses of an agent? 
**A:** Protected, Partially protected, Unprotected, Local Resource Impact. [V]

**Q:** How do you get the TSF password? 
**A:** Action Center > All Actions > Support File Retrieval > Retrieve Support File Password. [V]

**Q:** When is Clear Agent Database available? 
**A:** Agent 7.9+, debugging mode only (Alt/Option + right-click). [V]

**Q:** Which Cytool command forces an immediate check-in? 
**A:** `cytool checkin`. [K-PDF; docs confirm it]

**Q:** Integration Test fails with 401. Next step? 
**A:** Run Test & Download Debug Log; check credentials, token, API settings. [V]

**Q:** `bad handshake` in d1.log means? 
**A:** Time sync problem on the engine host; ignore `d2ws` errors for tenant connectivity. [V]

**Q:** `ImportError: No module named` on an engine means? 
**A:** The engine is not running integrations in Docker; check Docker and `python.engine.docker`. [V]

**Q:** Datasets for playbook troubleshooting? 
**A:** `playbook_runs`, `playbook_tasks`, `scripts_and_commands_metrics`; Playground and debug runs are excluded. [V]

**Q:** Error Handling options on a script task? 
**A:** Stop, Continue, Continue on error path(s), with retries and a retry interval. [V]

**Q:** Do debugger runs execute tasks for real? 
**A:** Yes; overrides and breakpoints are session-only. [V]

**Q:** Default timeout of an AI prompt task? 
**A:** 10 seconds; 504 DEADLINE_EXCEEDED means raise Execution timeout. [V]

**Q:** Connection Lost and Agent Deletion defaults? 
**A:** 30 days and 180 days. [V]

