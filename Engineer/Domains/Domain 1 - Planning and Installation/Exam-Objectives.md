[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Exam Objectives Checklist: Domain 1, Planning and Installation (22%)

Objectives are quoted verbatim from the *XSIAM Engineer Datasheet, August 2025*. Tick each box when you can explain it, configure it and answer its questions. Guide anchors point into [Study-Guide](Study-Guide.md) (1.1 to 1.3) and [Study-Guide-Part-2](Study-Guide-Part-2.md) (1.4 and 1.5). Question IDs are in [Easy](Questions/Easy-Questions.md), [Medium](Questions/Medium-Questions.md), [Hard](Questions/Hard-Questions.md). Labs are in [Labs-and-Exercises](Labs-and-Exercises.md).

- [ ] **1. Planning and Installation (22%)**

- [ ] **1.1 Evaluate the existing IT infrastructure and security posture to align with XSIAM architecture**
  * Study: [Study-Guide 1.1](Study-Guide.md#s11)
  * Cheat-Sheet: [1.1 table](Cheat-Sheet.md#11-infrastructure-and-posture)
  * Questions: E01, E02, M01, M02, H01, H02
  * Lab: [Lab 1](Labs-and-Exercises.md#lab-1-readiness-assessment-worksheet)

- [ ] **1.2 Evaluate deployment requirements, objectives, and resources**
  * Study: [Study-Guide 1.2](Study-Guide.md#s12)
  * Cheat-Sheet: [1.2 table](Cheat-Sheet.md#12-requirements-overview)
  * Questions: E03, M03, plus the four sub-objectives below
  * Lab: [Lab 1](Labs-and-Exercises.md#lab-1-readiness-assessment-worksheet)

  - [ ] **1.2.1 Hardware**
    * Study: [Study-Guide 1.2.1](Study-Guide.md#s121) | Cheat-Sheet: [1.2.1](Cheat-Sheet.md#121-hardware) | Questions: E04, E05, M04, H03 | Lab: [Lab 1](Labs-and-Exercises.md#lab-1-readiness-assessment-worksheet)
  - [ ] **1.2.2 Software**
    * Study: [Study-Guide 1.2.2](Study-Guide.md#s122) | Cheat-Sheet: [1.2.2](Cheat-Sheet.md#122-software) | Questions: E06, E07, M05, H04 | Lab: [Lab 1](Labs-and-Exercises.md#lab-1-readiness-assessment-worksheet), [Lab 5](Labs-and-Exercises.md#lab-5-engine-installation-and-verification)
  - [ ] **1.2.3 Data sources**
    * Study: [Study-Guide 1.2.3](Study-Guide.md#s123) | Cheat-Sheet: [1.2.3](Cheat-Sheet.md#123-data-sources) | Questions: E08, M06, H05 | Lab: [Lab 3](Labs-and-Exercises.md#lab-3-broker-vm-registration-and-applet-check)
  - [ ] **1.2.4 Integrations**
    * Study: [Study-Guide 1.2.4](Study-Guide.md#s124) | Cheat-Sheet: [1.2.4](Cheat-Sheet.md#124-integrations) | Questions: E09, M07, H06 | Lab: [Lab 5](Labs-and-Exercises.md#lab-5-engine-installation-and-verification)

- [ ] **1.3 Identify communication requirements for XSIAM components**
  * Study: [Study-Guide 1.3](Study-Guide.md#s13)
  * Cheat-Sheet: [1.3 table](Cheat-Sheet.md#13-communication-requirements)
  * Questions: E10, E11, E12, M08, M09, H07, H08
  * Lab: [Lab 2](Labs-and-Exercises.md#lab-2-firewall-allowlist-and-connectivity-test-plan)

- [ ] **1.4 Install and configure Cortex XSIAM components**
  * Study: [Study-Guide-Part-2 1.4](Study-Guide-Part-2.md#s14)
  * Cheat-Sheet: [1.4 table](Cheat-Sheet.md#14-components-at-a-glance)
  * Questions: E13, H09, H10
  * Lab: [Labs 3 to 6](Labs-and-Exercises.md)

  - [ ] **1.4.1 Agents**
    * Study: [Part-2 1.4.1](Study-Guide-Part-2.md#s141) | Cheat-Sheet: [1.4.1](Cheat-Sheet.md#141-agents) | Questions: E14, E15, M11, H09 | Lab: [Lab 6](Labs-and-Exercises.md#lab-6-agent-package-pilot-group-and-global-settings)
  - [ ] **1.4.2 Broker VM**
    * Study: [Part-2 1.4.2](Study-Guide-Part-2.md#s142) | Cheat-Sheet: [1.4.2](Cheat-Sheet.md#142-broker-vm) | Questions: E16, E17, M06, M10, M12, H05, H10 | Labs: [Lab 3](Labs-and-Exercises.md#lab-3-broker-vm-registration-and-applet-check), [Lab 4](Labs-and-Exercises.md#lab-4-broker-vm-ha-cluster-design-and-failover-test)
  - [ ] **1.4.3 Engine**
    * Study: [Part-2 1.4.3](Study-Guide-Part-2.md#s143) | Cheat-Sheet: [1.4.3](Cheat-Sheet.md#143-engine) | Questions: E18, M07, M13, H04, H06, H11 | Lab: [Lab 5](Labs-and-Exercises.md#lab-5-engine-installation-and-verification)

- [ ] **1.5 Configure user roles, permissions, and access controls**
  * Study: [Part-2 1.5](Study-Guide-Part-2.md#s15)
  * Cheat-Sheet: [1.5 table](Cheat-Sheet.md#15-roles-permissions-and-access-control)
  * Questions: E19, E20, M14, M15, H12
  * Labs: [Lab 7](Labs-and-Exercises.md#lab-7-roles-user-groups-and-least-privilege), [Lab 8](Labs-and-Exercises.md#lab-8-saml-sso-and-group-mapping), [Lab 9](Labs-and-Exercises.md#lab-9-sbac-scopes-and-api-key-hygiene)

---

## Self-assessment guide

| Level | You can... |
|---|---|
| Recognise | Name each component and say what problem it solves |
| Explain | State sizing, ports, FQDNs and defaults from memory ([Cheat-Sheet](Cheat-Sheet.md)) |
| Configure | Follow the UI path and verify ([Configuration-Tasks](Configuration-Tasks.md)) |
| Diagnose | Take a symptom to a cause ([Troubleshooting](Troubleshooting.md)) |
| Decide | Choose the BEST option in a design scenario ([Hard-Questions](Questions/Hard-Questions.md)) |
