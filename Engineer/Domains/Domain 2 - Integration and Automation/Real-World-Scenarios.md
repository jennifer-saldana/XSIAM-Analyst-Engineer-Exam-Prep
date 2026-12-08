[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Real-World Scenarios - Domain 2

**Docs snapshot: fetched 2026-12-08.** Narratives are fictional composites for study. No real customers, IPs or secrets. [V] = facts read in fetched pages; [K] = to confirm in tenant.

---

## Scenario 1 - Syslog from a mixed switch estate

**Objectives:** 2.1 (network), 2.1 verification

**Context:** A retailer has 300 branch switches and routers sending syslog. Some devices produce long multi-line messages (over 64 KB when stack traces are included). Branch links are lossy. The team plans a single Broker VM in head office.

**Constraints:** Budget allows two Broker VMs. Security wants encryption for management-plane logs. Message formats vary (CEF from some, RAW from others).

**Decision:** Deploy two Broker VMs as an HA cluster [V: cluster exists; K: exact design]. Create a Syslog Collector with Secure TCP for management logs (server certificate and key in PEM, TLS 1.2 minimum) and a plain TCP rule using **octet framing** for large-message devices, because newline framing drops messages over 64 KB and closes the connection [V]. Avoid UDP for devices with large messages (4 KB limit) [V]. Keep Auto-Detect as the default format and use specific Source Network rows ordered from specific to generic [V]. Pick ports outside the reserved list; port and protocol cannot be changed later, so the plan was documented first [V].

**Outcome:** Logs flow; the Metrics tab shows received equals sent. A health correlation rule on `metrics_view` flags any source with zero events in an hour [V]. Lesson: protocol and framing decisions are made at design time.

---

## Scenario 2 - Firewalls in a remote region

**Objectives:** 2.1 (network)

**Context:** A global company has 80 Palo Alto Networks firewalls. Twenty are in a region whose cloud logging region differs from the tenant and where bandwidth is expensive.

**Constraints:** Same detections required everywhere; limited WAN bandwidth.

**Decision:** Use the direct NGFW integration for the majority (log forwarding profiles on rules, cloud logging licences, per-firewall certificates for PAN-OS 10.1+) [V]. For the remote 20, use the documented Syslog CEF fallback to a local Broker VM, configuring a custom CEF format (within 2048 characters) and the Syslog HOSTNAME format as ipv4-address [V]. Verify the direct firewalls with the Last communication timestamp and `panw_ngfw_system_raw` filtered by `log_source_id` [V]. Migrate any Strata Logging Service or Cortex Data Lake collector use to the Cortex Native Data Lake using Migrate Devices, knowing rollback is not supported [V].

**Outcome:** Mixed topology; the team keeps a table of which firewalls use which method. Lesson: the syslog fallback is a different data path and field coverage may differ [K].

---

## Scenario 3 - Cloud onboarding with a changing scope

**Objectives:** 2.1 (cloud)

**Context:** A SaaS firm onboards 12 AWS accounts as single accounts. A year later they acquire a company with 40 more accounts under the same organization.

**Constraints:** Scope cannot be expanded after deployment [V]; pending instances expire after 30 days [V].

**Decision:** Create a new instance with Organization scope for the new estate (or OU scope where acquired accounts live), choose Cloud scan (no setup) rather than Outpost, apply include filters for production OUs, and set `DeploymentTargetOUs` knowing exclusions do not remove roles deployed by the StackSet [V]. Remove duplicate single-account instances after confirming coverage [K].

**Outcome:** Discovery completes after the instance shows Connected (Connected does not mean discovery is finished) [V]. Lesson: choose scope for the future estate, not the current one.

---

## Scenario 4 - Threat intelligence with rate limits and notification

**Objectives:** 2.2 (TI feeds, messaging), 2.4.2

**Context:** The SOC wants MITRE ATT&CK and a commercial feed. When the commercial feed adds indicators, analysts must get a Slack message.

**Constraints:** MITRE and Whois have strict per-IP rate limits [V]; Slack must be installed through the Cortex link [V]; jobs need `closeInvestigation` [V].

**Decision:** Install packs; run MITRE (and Whois) instances on an engine so egress differs [V]. Set the commercial feed's source reliability higher so its expiry method governs overlaps (highest reliability decides) [V]. Create a **feed-delta job** on the commercial feed that runs a short notification playbook (Slack task) ending in `closeInvestigation`, in quiet mode [V]. Do not enable "Trust any certificate (not secure)" even though one vendor's certificate chain was awkward; fix the trust chain at the proxy or engine level instead [K].

**Outcome:** First run did not fire (initial fetch does not trigger delta jobs) [V]; after the next change the job ran. Lesson: test feed-delta jobs with a change and use Reset last seen when needed.

---

## Scenario 5 - Splunk forwarding blocked

**Objectives:** 2.2 (SIEM), 2.2 authentication

**Context:** The team adds a Splunk external application. Verify fails.

**Constraints:** Splunk HEC URL must be HTTPS; egress must be configured in Cortex Gateway first, by Account Admin or Instance Admin, using FQDN only [V].

**Decision:** The Instance Admin adds an Egress Configuration under Permission Management with Flow = Splunk and the HEC FQDN (no scheme, port or path) [V]; then Test and Connect with `<HEC_TOKEN>` from the vault [V]. For the syslog receiver in the SIEM team's DMZ they allow-list the per-region forwarding IPs [V] and use TCP+SSL so the certificate is validated [V].

**Outcome:** Verified. Lesson: the failure was a prerequisite, not a credential problem.

---

## Scenario 6 - Pack update breaks a customised playbook

**Objectives:** 2.3, 2.4.3, 2.4.4

**Context:** A pack update lands on the production tenant. The next morning a customised ServiceNow playbook behaves differently; one detached playbook is gone after an attempted revert.

**Constraints:** A running playbook continues on its original version, but a changed integration command is used if the update lands before the task runs [V]. Revert deletes items absent from the target version, including detached playbooks and scripts using the pack's other scripts [V].

**Decision:** Production is a pull tenant; the team rebuilds the customisation in the dev (push) tenant, tests with the debugger on an existing issue (mind that tasks run for real) [V], and pushes custom content via the private Git repository (empty branch) [V]. Dashboards and correlation rules are exported separately [V]. Duplicate (custom) copies replace detached ones so the change is explicit and tracked [V].

**Outcome:** Updates are applied in dev first; regression tested; then production. Lesson: do not rely on revert as backup.

---

## Scenario 7 - "The playbook is slow"

**Objectives:** 2.4.4, 2.4.2

**Context:** Analysts complain a phishing playbook takes hours.

**Constraints:** Datasets exclude Playground and debug runs [V]; `duration` includes manual waits, `net_duration` excludes them [V].

**Decision:** Query `playbook_runs` for the slowest playbooks and `playbook_tasks` for the slowest tasks [V]. The slowest tasks are Ask and manual approvals, not scripts. Compare average run time with `net_duration` to separate waiting from execution [K]. Use `scripts_and_commands_metrics` to confirm no integration commands are failing or retrying [V]. Add SLA reminders for manual tasks instead of rewriting scripts. Confirm units in the tenant because the docs example label differs from the field description [K].

**Outcome:** No performance defect found; the process, not the platform, caused the delay.

---

## Scenario 8 - Automation rule and Exclusion Center

**Objectives:** 2.4.1, 2.4.2

**Context:** A containment playbook disables accounts. Executives and service accounts must never be touched automatically.

**Constraints:** Rules are first-match, only on initial ingestion, and run one playbook or Quick Action per issue [V]. The Exclusion Center protects assets from automated remediation across playbook tasks, Quick Actions, agent actions and the CLI; policies can be enabled or disabled but not added or removed; overrides use `override-policy` and are audited [V].

**Decision:** Keep the Exclusion Center policy enabled; maintain protected users in a restricted list (lists default to all users read/edit, so restrict them) [V]. The playbook branches to a manual approval task when the Policy tab reports a block [K]. Overrides are limited to admins and reviewed in Management Audit Logs [V].

**Outcome:** Automation continues for normal users and escalates for protected ones.

Related: [Exam-Tips](Exam-Tips.md) | [Study-Guide](Study-Guide.md) | [Questions](Questions/Hard-Questions.md)
