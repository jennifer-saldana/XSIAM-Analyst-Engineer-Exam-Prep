[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Exam Objectives checklist

Docs snapshot: fetched 2026-12-08. Datasheet wording is verbatim. The 4.2.x, 4.3.x and 4.4.x labels are this repository's breakdown of the "e.g." items, not official numbering.

Question bank links: [Easy](Questions/Easy-Questions.md) | [Medium](Questions/Medium-Questions.md) | [Hard](Questions/Hard-Questions.md)

- [ ] **4. Maintenance and Troubleshooting (24%)**
  - Hub: [Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md)

## 4.1 Manage exception and exclusion configurations

- [ ] 4.1 Manage exception and exclusion configurations
  - Study: [Study-Guide 4.1](Study-Guide.md#41-manage-exception-and-exclusion-configurations) | Cheat-Sheet: [4.1](Cheat-Sheet.md#41-exceptions-and-exclusions)
  - Questions: Easy D4-E01 to E04 | Medium D4-M01 to M03 | Hard D4-H01, H02
  - Lab: [Lab 1](Labs-and-Exercises.md#lab-1-narrow-disable-prevention-rule-and-injection-bypass), [Lab 2](Labs-and-Exercises.md#lab-2-issue-exclusion-vs-issue-exception-with-approver)
  - [ ] Choose between issue exclusion, issue exception, Disable Prevention, Disable Injection and Prevention, IOC/BIOC exception, legacy and support exceptions
  - [ ] Configure and approve issue exceptions (approvers, 7 days, 10 per day, one year)
  - [ ] Use the Automation Exclusion Center and XTI exclusion list
  - [ ] Understand RBAC for exceptions

## 4.2 Manage XSIAM software component updates (e.g., content, XDR agent, XDR collector, Broker VM)

- [ ] 4.2 Manage XSIAM software component updates (e.g., content, XDR agent, XDR collector, Broker VM)
  - [ ] **4.2.1 Content** (agent content and Marketplace packs)
    - Study: [4.2.1](Study-Guide.md#421-content-updates) | Cheat-Sheet: [4.2](Cheat-Sheet.md#42-software-component-updates)
    - Questions: Easy E05, E06 | Medium M04 | Hard H03 | Lab: [Lab 5](Labs-and-Exercises.md#lab-5-content-and-agent-rollout-plan)
  - [ ] **4.2.2 XDR agent**
    - Study: [4.2.2](Study-Guide-Part-2.md#422-xdr-agent-upgrades)
    - Questions: Easy E07, E08 | Medium M05 | Hard H04 | Lab: [Lab 5](Labs-and-Exercises.md#lab-5-content-and-agent-rollout-plan)
  - [ ] **4.2.3 XDR Collector**
    - Study: [4.2.3](Study-Guide-Part-2.md#423-xdr-collector-updates)
    - Questions: Easy E09 | Medium M06 | Hard H05 | Lab: [Lab 6](Labs-and-Exercises.md#lab-6-broker-vm-and-xdr-collector-update-review)
  - [ ] **4.2.4 Broker VM** (and engine upgrade)
    - Study: [4.2.4](Study-Guide-Part-2.md#424-broker-vm-updates-and-engine-upgrade)
    - Questions: Easy E10, E11 | Medium M07 | Hard H06 | Lab: [Lab 6](Labs-and-Exercises.md#lab-6-broker-vm-and-xdr-collector-update-review)

## 4.3 Troubleshoot data management issues (e.g., data ingestion, normalization, parsing)

- [ ] 4.3 Troubleshoot data management issues (e.g., data ingestion, normalization, parsing)
  - [ ] **4.3.1 Data ingestion**
    - Study: [4.3.1](Study-Guide-Part-3.md#431-data-ingestion) | Cheat-Sheet: [4.3](Cheat-Sheet.md#43-data-management-troubleshooting)
    - Questions: Easy E12, E13 | Medium M08, M09 | Hard H07, H08 | Lab: [Lab 3](Labs-and-Exercises.md#lab-3-silent-source-correlation-rule-on-metrics_view)
  - [ ] **4.3.2 Normalization**
    - Study: [4.3.2](Study-Guide-Part-3.md#432-normalization-data-model-rules--xdm)
    - Questions: Easy E14 | Medium M10 | Hard H09 | Lab: [Lab 4](Labs-and-Exercises.md#lab-4-parsing-and-data-model-error-investigation)
  - [ ] **4.3.3 Parsing**
    - Study: [4.3.3](Study-Guide-Part-3.md#433-parsing)
    - Questions: Easy E15, E16 | Medium M11 | Hard H10 | Lab: [Lab 4](Labs-and-Exercises.md#lab-4-parsing-and-data-model-error-investigation)

## 4.4 Troubleshoot Cortex XSIAM components (e.g., agents, integrations, playbooks)

- [ ] 4.4 Troubleshoot Cortex XSIAM components (e.g., agents, integrations, playbooks)
  - [ ] **4.4.1 Agents**
    - Study: [4.4.1](Study-Guide-Part-3.md#441-agents) | Cheat-Sheet: [4.4](Cheat-Sheet.md#44-component-troubleshooting)
    - Questions: Easy E17 | Medium M12 | Hard H11 | Lab: [Lab 9](Labs-and-Exercises.md#lab-9-agent-triage-and-support-file)
  - [ ] **4.4.2 Integrations** (and engines)
    - Study: [4.4.2](Study-Guide-Part-3.md#442-integrations-and-engines)
    - Questions: Easy E18 | Medium M13 | Hard H12 | Lab: [Lab 8](Labs-and-Exercises.md#lab-8-integration-and-engine-troubleshooting)
  - [ ] **4.4.3 Playbooks**
    - Study: [4.4.3](Study-Guide-Part-3.md#443-playbooks)
    - Questions: Easy E19, E20 | Medium M14 | Hard H13 | Lab: [Lab 7](Labs-and-Exercises.md#lab-7-playbook-failure-analysis)

## Cross-cutting

- [ ] Troubleshooting method: locate the layer, read system telemetry, change one thing ([Study-Guide-Part-3](Study-Guide-Part-3.md#troubleshooting-method-applies-to-all-of-43-and-44))
- [ ] Capstone: [Lab 10](Labs-and-Exercises.md#lab-10-capstone-multi-layer-outage-walk-through)
