[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Knowledge Check - Domain 2

Ten mixed-difficulty items. Answers and short explanations are at the bottom. For more practice use [Easy](Questions/Easy-Questions.md), [Medium](Questions/Medium-Questions.md) and [Hard](Questions/Hard-Questions.md). Original practice items, not official exam questions.

**1 (2.1, easy).** Which syslog transport and framing is recommended for messages larger than 64 KB?
A. UDP  B. TCP with newline framing  C. TCP with octet framing  D. UDP with CEF

**2 (2.1, easy).** A CSP instance shows Connected but no assets appear yet. What is the best explanation?
A. The integration is broken  B. Connected does not mean discovery is complete  C. Scope was wrong and must be expanded  D. Cloud scan was not enabled

**3 (2.1, medium).** Which dataset records collector and instance status changes?
A. `metrics_view`  B. `collection_auditing`  C. `playbook_runs`  D. `pan_dss_raw`

**4 (2.2, easy).** What must be configured first for a Splunk external application?
A. A syslog receiver  B. A Cortex Gateway egress configuration (FQDN only)  C. A TAXII feed  D. A load-balancing group

**5 (2.2, medium).** A feed-delta job did not run after the feed was first configured. Why?
A. Delta jobs never run  B. The initial fetch does not trigger the job  C. The job lacks a cron schedule  D. The feed is community-supported

**6 (2.3, medium).** Which content cannot be moved with push/pull between tenants?
A. Playbooks  B. Scripts  C. Correlation rules and dashboards  D. Custom integrations

**7 (2.4.1, medium).** An issue matches two automation rules. What happens?
A. Both run  B. The first match runs  C. The last match runs  D. Neither runs

**8 (2.4.2, medium).** A script task should retry twice and then follow a failure branch. Which settings?
A. Error Handling = Stop and retries on the Advanced tab  B. Error Handling = Continue on error path with retries on the On Error tab  C. Quiet Mode  D. Loop with Max iterations 2

**9 (2.4.3, hard).** Before configuring Extend Context for a command's output, what is the recommended first step?
A. Enable Quiet Mode  B. Run the command with `raw-response=true`  C. Detach the playbook  D. Create a list

**10 (2.4.4, hard).** `playbook_tasks.duration` shows 6 hours for an Ask task while `net_duration` of the run is small. What is the most likely reading?
A. A script is slow  B. Manual waiting time is included in `duration`  C. The integration is rate limited  D. The debugger is slowing the run

---

## Answers

1. **C.** Octet framing has no explicit limit; newline framing is limited to 64 KB and UDP to 4 KB. [Study-Guide 2.1.A](Study-Guide.md#21a-network-data-sources-broker-vm-applets)
2. **B.** Connected does not mean discovery has completed. [Study-Guide 2.1.D](Study-Guide.md#21d-cloud-data-sources-csp-onboarding-v)
3. **B.** `collection_auditing` logs status changes. [XQL-Examples B1](XQL-Examples.md)
4. **B.** Egress must be configured in Cortex Gateway first; Verify fails without it. [Study-Guide-Part-2](Study-Guide-Part-2.md#22-configure-automation-and-feed-integrations)
5. **B.** A feed-delta job runs on change, not on the initial fetch; use Reset last seen to reprocess. [Study-Guide-Part-2](Study-Guide-Part-2.md#22-configure-automation-and-feed-integrations)
6. **C.** Dashboards, lists, parsing, data model and correlation rules are exported separately. [Study-Guide-Part-2](Study-Guide-Part-2.md#23-implement-and-maintain-marketplace-content-packs)
7. **B.** Rules are evaluated in order and the first match runs. [Study-Guide-Part-3](Study-Guide-Part-3.md#241-plan)
8. **B.** Error handling options are Stop, Continue, Continue on error path; retries are on the On Error tab. [Study-Guide-Part-3](Study-Guide-Part-3.md#242-playbook-tasks)
9. **B.** Run with `raw-response=true` first to see the raw structure. [Study-Guide-Part-3](Study-Guide-Part-3.md#243-customize)
10. **B.** `duration` includes manual waits; `net_duration` does not. [Study-Guide-Part-3](Study-Guide-Part-3.md#244-debug)

Related: [Flashcards](Flashcards.md) | [Final_Review_Sheet](Final_Review_Sheet.md)
