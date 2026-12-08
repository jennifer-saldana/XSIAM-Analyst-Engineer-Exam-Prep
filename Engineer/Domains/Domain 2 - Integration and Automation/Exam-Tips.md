[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Exam Tips - Domain 2: Integration and Automation (30%)

**Docs snapshot: fetched 2026-12-08.** Tags: [V] verified in a fetched page, [K] to confirm. These are study heuristics for original practice, not statements about the real exam content.

## 1. Keyword heuristics

| If the question says... | Think... | Tag |
|---|---|---|
| "large messages", "over 64 KB", syslog | TCP with **octet framing** | [V] |
| "UDP", "truncated" | 4 KB UDP limit | [V] |
| "change port after creation" | Not possible; recreate | [V] |
| "agentless logs from files", "Filebeat" | XDR Collector | [V] |
| "WEF", "Windows Event Forwarding" | Windows Event Collector applet | [V] |
| "flows", "IPFIX" | NetFlow Collector, UDP 2055 default | [V] |
| "application can POST JSON" | HTTP collector, token in `Authorization` header | [V] |
| "firewall in another region", "bandwidth" | Syslog CEF fallback | [V] |
| "new tenant, SaaS or cloud source" | Connector first | [V] |
| "expand scope after deployment" | Not possible; new instance | [V] |
| "Connected but no assets" | Discovery not complete | [V] |
| "identity analytics rules" | Cloud Identity Engine required | [V] |
| "HEC", "Splunk Verify fails" | Cortex Gateway egress, FQDN only | [V] |
| "Slack installed from Slack Marketplace" | Wrong; use the link in Cortex | [V] |
| "rate limited feed", "Whois", "MITRE" | Run on an engine | [V] |
| "job stays Running" | Missing `closeInvestigation` | [V] |
| "feed delta job did not run first time" | Initial fetch does not trigger | [V] |
| "Trust any certificate" | Never in production | [V] |
| "Broken Pipe", "ImportError" on engine | Docker not used; set `python.engine.docker` | [V] |
| "install a pack" | One at a time, then Refresh content | [V] |
| "revert pack" | Items absent from target deleted | [V] |
| "delete pack" | Removes customised and detached content; no restore | [V] |
| "dev to production" | Push (dev) / pull (prod); no dashboards/rules via push/pull | [V] |
| "who supports this pack" | Four support types | [V] |
| "first matching rule" | Automation rules, NetFlow port rules, XDR policies | [V] |
| "triggered when issue is created" | Automation rule; initial ingestion only | [V] |
| "single preset command" | Quick Action | [V] |
| "protect executives from automation" | Automation Exclusion Center | [V] |
| "no stored inputs or outputs" | Quiet Mode | [V] |
| "pause here and inspect" | Debugger breakpoint | [V] |
| "which dataset for failed playbook runs" | `playbook_runs` | [V] |
| "slowest task" | `playbook_tasks` `duration` | [V] |
| "integration command errors" | `scripts_and_commands_metrics` | [V] |

## 2. Elimination tactics

1. **Remove anything that disables security**: TLS verification off, "Trust any certificate", all-interface bindings, secrets in clear text.
2. **Remove options that contradict a documented limit**: UDP for 100 KB messages; newline framing above 64 KB; HTTP bodies over 10 MiB.
3. **Remove options that skip a prerequisite**: Splunk without egress; Identity Analytics without CIE; delta job expecting an initial trigger.
4. **Prefer the less invasive fix**: reorder rules before deleting them; reset last run before recreating an instance.
5. **Match the layer**: ingestion problem -> collector/dataset tools; integration problem -> instance Test and debug log; playbook problem -> debugger and `playbook_*` datasets.
6. **Beware of "always" and "never"** unless the docs say so (for example "Port/Protocol cannot be changed").
7. **Choose the tenant role correctly**: Marketplace actions happen on the push (dev) tenant.

## 3. Traps per objective

### 2.1
- Choosing UDP for large messages.
- Thinking Connected means discovery is complete (cloud).
- Forgetting the default profile applies when a policy has no profile.
- Assuming health issues create cases and trigger playbooks (they do not) [V].
- Forgetting Broker VM images before 2026-02-22 need reinstalling on Debian 13+ before upgrade [V].
- Using the deprecated Okta standard collector or SLS/CDL collectors for new work [V].

### 2.2
- Re-enabling an instance without resetting last run (backlog).
- Credentials locked (permission None).
- Long-running integration on a load-balancing group.
- Retrying 502 (duplicates); 400 means disabled or not configured.
- Believing a feed's expiry follows the lowest reliability (it follows the highest) [V].
- Assuming XTI feeds support the feed expiration policy (not supported) [V].

### 2.3
- Installing multiple packs at once; skipping Refresh content.
- Using revert as a backup.
- Reattaching a detached playbook and losing edits.
- Pushing dashboards and correlation rules through push/pull.
- Pushing to a non-empty Git branch.
- Expecting community packs to be supported.

### 2.4.1 Plan
- Expecting automation rules to fire on updates.
- Expecting multiple rules to run for one issue.
- Forgetting manual runs and jobs bypass the priority queue.
- Editing a locked adopted playbook.

### 2.4.2 Playbook tasks
- Mixing up Ask (single question) and Data collection (multi-question).
- Expecting retries to resend data-collection emails.
- Using a sub-playbook without a loop on an array and expecting per-item runs.
- Conditional built-in/manual/ask tasks do not have the script Error Handling option.

### 2.4.3 Customize
- Not running `raw-response=true` before Extend Context.
- Extracting indicators everywhere (slows playbooks).
- Lists open to all users by default.
- Filters/transformers cannot be used in debugger overrides.

### 2.4.4 Debug
- Believing debugger tasks are simulated.
- Expecting breakpoints on manual tasks.
- Searching datasets for debug runs or "running" status.
- Mixing `duration` with `net_duration`.

## 4. Time management

| Item | Suggestion |
|---|---|
| Easy recall | 30 to 45 seconds; do not over-think |
| Scenario | Read the final sentence (BEST, FIRST, MOST) first, then the scenario |
| Hard multi-factor | Eliminate two options by limits, then compare the last two against the stem's constraint |
| Review | Flag questions where two options differ by one qualifier |
| Last 10 minutes | Revisit flagged items; do not change answers without a concrete documented reason |

## 5. Mnemonics

- **Syslog 4-64-90**: 4 KB UDP, 64 KB newline TCP, 90K lps.
- **C-B-X-H-P**: Connectors, Broker VM, XDR Collectors, HTTP, Palo Alto integrations.
- **I-R-U-D-R** (Marketplace): Install one at a time, Refresh, Update, Downgrade deletes, Reattach overwrites.
- **P-B-C-T**: Plan, Build, Customize, Test.
- **B-O-S**: Breakpoint, Override, Skip.
- **R-T-S**: playbook_Runs, playbook_Tasks, Scripts_and_commands_metrics.
- **S-C-P**: Stop, Continue, error Path.
- **Dev = push, Prod = pull.**

## 6. BEST / FIRST / MOST phrasing

- **FIRST**: the diagnostic step that gives the most information with least change (Test, debug log, collection_auditing, Metrics tab).
- **BEST**: satisfies every constraint in the stem (security, scale, support).
- **MOST appropriate**: the documented default or recommended approach (Cloud scan, connector, Cortex-link Slack install).

Related: [Cheat-Sheet](Cheat-Sheet.md) | [Final_Review_Sheet](Final_Review_Sheet.md) | [Questions](Questions/Hard-Questions.md)
