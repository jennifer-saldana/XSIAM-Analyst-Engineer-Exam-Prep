[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Objective Mapping: Domain 1

One row per objective. Doc base: `https://cortex-docs.paloaltonetworks.com/cortex-xsiam/`. Question prefixes: E = [Easy](Questions/Easy-Questions.md), M = [Medium](Questions/Medium-Questions.md), H = [Hard](Questions/Hard-Questions.md).

| Objective | Study-Guide anchor | Config task ([Configuration-Tasks](Configuration-Tasks.md)) | Troubleshooting ([Troubleshooting](Troubleshooting.md)) | Lab | Easy | Medium | Hard | Official doc page |
|---|---|---|---|---|---|---|---|---|
| 1.1 Evaluate infrastructure and posture | [1.1](Study-Guide.md#s11) | [Task 1: Readiness review](Configuration-Tasks.md#task-1-readiness-and-planning-review) | [T9 Analytics shows nothing](Troubleshooting.md#t9-analytics-or-identity-analytics-not-producing-results) | [Lab 1](Labs-and-Exercises.md#lab-1-readiness-assessment-worksheet) | E01, E02 | M01, M02 | H01, H02 | Cortex XSIAM architecture; Plan and prepare; Onboarding checklist |
| 1.2 Evaluate requirements | [1.2](Study-Guide.md#s12) | [Task 1](Configuration-Tasks.md#task-1-readiness-and-planning-review) | [T8 Undersized broker](Troubleshooting.md#t8-broker-disk-cpu-or-bandwidth-pressure) | [Lab 1](Labs-and-Exercises.md#lab-1-readiness-assessment-worksheet) | E03 | M03 | (via sub-objectives) | Plan and prepare; Plan your agent deployment |
| 1.2.1 Hardware | [1.2.1](Study-Guide.md#s121) | [Task 1](Configuration-Tasks.md#task-1-readiness-and-planning-review) | [T8](Troubleshooting.md#t8-broker-disk-cpu-or-bandwidth-pressure) | [Lab 1](Labs-and-Exercises.md#lab-1-readiness-assessment-worksheet) | E04, E05 | M04 | H03 | Set up and configure Broker VM; Engine requirements |
| 1.2.2 Software | [1.2.2](Study-Guide.md#s122) | [Task 1](Configuration-Tasks.md#task-1-readiness-and-planning-review) | [T6 Integrations fail on engine](Troubleshooting.md#t6-engine-connected-but-integrations-fail) | [Lab 1](Labs-and-Exercises.md#lab-1-readiness-assessment-worksheet), [Lab 5](Labs-and-Exercises.md#lab-5-engine-installation-and-verification) | E06, E07 | M05 | H04 | Engine requirements; Install an engine; Broker VM image installations |
| 1.2.3 Data sources | [1.2.3](Study-Guide.md#s123) | [Task 4: Broker VM and applets](Configuration-Tasks.md#task-4-register-a-broker-vm-and-activate-an-applet) | [T4 Applet red or orange](Troubleshooting.md#t4-broker-vm-applet-in-error-or-warning) | [Lab 3](Labs-and-Exercises.md#lab-3-broker-vm-registration-and-applet-check) | E08 | M06 | H05 | What are Cortex XSIAM data sources; Broker VM data collector applets |
| 1.2.4 Integrations | [1.2.4](Study-Guide.md#s124) | [Task 7: Engine group and Run on](Configuration-Tasks.md#task-7-engine-load-balancing-group-and-run-on) | [T6](Troubleshooting.md#t6-engine-connected-but-integrations-fail) | [Lab 5](Labs-and-Exercises.md#lab-5-engine-installation-and-verification) | E09 | M07 | H06 | Use an engine in an integration; Manage engines |
| 1.3 Communication requirements | [1.3](Study-Guide.md#s13) | [Task 2: Firewall allowlist](Configuration-Tasks.md#task-2-firewall-allowlist-for-components) | [T1 Agent not registering](Troubleshooting.md#t1-agent-does-not-register-or-no-edr-data) | [Lab 2](Labs-and-Exercises.md#lab-2-firewall-allowlist-and-connectivity-test-plan) | E10, E11, E12 | M08, M09 | H07, H08 | Enable access to required PANW resources; Regional egress; Engine outbound IPs; Inbound source IPs |
| 1.4 Install components | [1.4](Study-Guide-Part-2.md#s14) | Tasks 3 to 7 | T1 to T7 | [Labs 3 to 6](Labs-and-Exercises.md) | E13 | (M10 to M13) | H09, H10 | Install Cortex XDR agents; Set up and configure Broker VM; Install an engine |
| 1.4.1 Agents | [1.4.1](Study-Guide-Part-2.md#s141) | [Task 3: Agent package and pilot](Configuration-Tasks.md#task-3-create-an-agent-package-and-run-a-pilot) | [T1](Troubleshooting.md#t1-agent-does-not-register-or-no-edr-data) | [Lab 6](Labs-and-Exercises.md#lab-6-agent-package-pilot-group-and-global-settings) | E14, E15 | M11 | H09 | Create an agent installation package; Deploy installation packages; Configure global agent settings; Define endpoint groups |
| 1.4.2 Broker VM | [1.4.2](Study-Guide-Part-2.md#s142) | [Tasks 4, 5](Configuration-Tasks.md#task-4-register-a-broker-vm-and-activate-an-applet) | [T2 Broker offline](Troubleshooting.md#t2-broker-vm-offline-or-will-not-register), [T3 HA](Troubleshooting.md#t3-ha-cluster-failover-or-data-gap), [T4](Troubleshooting.md#t4-broker-vm-applet-in-error-or-warning) | [Lab 3](Labs-and-Exercises.md#lab-3-broker-vm-registration-and-applet-check), [Lab 4](Labs-and-Exercises.md#lab-4-broker-vm-ha-cluster-design-and-failover-test) | E16, E17 | M10, M12 | H05, H10 | Set up and configure Broker VM; HA cluster; Activate Local Agent Settings; Upgrade Broker VM; TUI |
| 1.4.3 Engine | [1.4.3](Study-Guide-Part-2.md#s143) | [Tasks 6, 7](Configuration-Tasks.md#task-6-install-and-verify-an-engine) | [T5 Engine disconnected](Troubleshooting.md#t5-engine-not-connected), [T6](Troubleshooting.md#t6-engine-connected-but-integrations-fail), [T7 Upgrade fails](Troubleshooting.md#t7-engine-upgrade-fails) | [Lab 5](Labs-and-Exercises.md#lab-5-engine-installation-and-verification) | E18 | M07, M13 | H04, H06, H11 | Engine requirements; Install an engine; Manage engines; Upgrade an engine; Troubleshoot engines |
| 1.5 Roles, permissions, access | [1.5](Study-Guide-Part-2.md#s15) | [Tasks 8 to 11](Configuration-Tasks.md#task-8-create-a-custom-role-and-user-group) | [T10 User cannot log in or see data](Troubleshooting.md#t10-user-cannot-log-in-or-sees-no-data) | [Labs 7 to 9](Labs-and-Exercises.md#lab-7-roles-user-groups-and-least-privilege) | E19, E20 | M14, M15 | H12 | Set up users, groups, and roles; Assign user roles and groups; Manage user groups; Authenticate users using SSO; Manage user scope; Manage API keys |

## Coverage check

| Objective | Easy | Medium | Hard |
|---|---|---|---|
| 1.1 | E01, E02 | M01, M02 | H01, H02 |
| 1.2 | E03 | M03 | H03 to H06 (sub-objectives) |
| 1.2.1 | E04, E05 | M04 | H03 |
| 1.2.2 | E06, E07 | M05 | H04 |
| 1.2.3 | E08 | M06 | H05 |
| 1.2.4 | E09 | M07 | H06 |
| 1.3 | E10 to E12 | M08, M09 | H07, H08 |
| 1.4 | E13 | M10 to M13 | H09, H10, H11 |
| 1.4.1 | E14, E15 | M11 | H09 |
| 1.4.2 | E16, E17 | M10, M12 | H10 |
| 1.4.3 | E18 | M13 | H11 |
| 1.5 | E19, E20 | M14, M15 | H12 |

Note: Hard bank question headings are grouped under the parent objective where a scenario spans sub-objectives (for example H09 and H10 sit under 1.4 with 1.4.1 and 1.4.2 tagged in their "Related objective" line).
