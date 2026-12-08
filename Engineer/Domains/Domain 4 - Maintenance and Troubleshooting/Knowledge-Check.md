[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Knowledge Check

Docs snapshot: fetched 2026-12-08. Ten mixed checks; answers are at the bottom. Question banks: [Easy](Questions/Easy-Questions.md) | [Medium](Questions/Medium-Questions.md) | [Hard](Questions/Hard-Questions.md).

**1. (4.1)** Which control hides an issue but leaves the agent preventing the process?
A. Disable Prevention rule  B. Issue exclusion  C. Disable Injection and Prevention  D. Automation Exclusion Center

**2. (4.1)** What is true of a disabled issue exception rule?
A. It can be re-enabled after review  B. It can be deleted  C. It cannot be re-enabled  D. It is re-enabled by the approver

**3. (4.2 content)** A production profile has Content Rollout = Delayed 2 days. Endpoints show Outdated. First conclusion?
A. Agent fault  B. Expected during the delay  C. Broker VM failure  D. Parsing failure

**4. (4.2 agent)** Which endpoints cannot use auto-upgrade?
A. Linux servers  B. macOS laptops  C. Mobile, VDI and Terminal Server  D. Windows servers

**5. (4.2 collector / Broker VM)** Where do you restrict XDR Collector upgrades to a weekend window?
A. Agent Configurations  B. XDR Collectors > Configuration  C. Broker VM Configure  D. Parsing Rules

**6. (4.3 ingestion)** A source stopped. Which preset shows a zero row for it?
A. metrics_source  B. metrics_view  C. parsing_rules_errors  D. playbook_runs

**7. (4.3 parsing)** Raw dataset receives all logs; target dataset volume is 40 percent lower. First check?
A. parsing_rules_errors  B. Agent upgrade status  C. Engine d1.log  D. XTI exclusion list

**8. (4.3 normalization)** An invalid Data Model Rule is:
A. Deleted  B. Ignored silently  C. Auto-disabled and excluded with a warning  D. Left to fail the query

**9. (4.4 agents / integrations)** Engine d1.log shows `bad handshake`. Fix?
A. Reinstall Docker  B. Fix NTP/time sync  C. Open inbound 443  D. Disable certificate checking

**10. (4.4 playbooks)** A debug-mode playbook run does not appear in `playbook_runs`. Why?
A. Dataset is delayed 24 hours  B. Playground and debug executions are excluded  C. The playbook was disabled  D. The dataset only holds sub-playbooks

---

## Answers

1. **B.** Issue exclusion hides; the agent still prevents. [V]
2. **C.** Rules cannot be deleted and a disabled rule cannot be re-enabled. [V]
3. **B.** A rollout delay legitimately produces Outdated content. [V]
4. **C.** Auto-upgrade is not supported for Mobile, VDI and TS. [V]
5. **B.** Settings > Configurations > XDR Collectors > Configuration. [V]
6. **B.** metrics_view fills zeros; metrics_source stores only values above zero. [V]
7. **A.** Parsing errors (Compile, Data format, Runtime) are in `parsing_rules_errors`. [V]
8. **C.** Auto-disabled, excluded, warning, audit log, re-enabled after a fix. [V]
9. **B.** Time sync on the engine host; d2ws errors are not the tenant link. [V]
10. **B.** The datasets exclude Playground and debug mode. [V]
