[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Objective Mapping - Domain 2: Integration and Automation

**Docs snapshot: fetched 2026-12-08.** Each row links an objective to the study material, the configuration task, the troubleshooting entry, the lab, practice questions (Easy, Medium, Hard IDs) and the primary official documentation page. Labs are defined in [Labs-and-Exercises](Labs-and-Exercises.md); doc URLs are in [Documentation-References](Documentation-References.md). Question IDs use the prefix D2- (for example E01 means D2-E01).

| Objective | Study-Guide anchor | Config task | Troubleshooting entry | Lab | Easy IDs | Medium IDs | Hard IDs | Official doc page |
|---|---|---|---|---|---|---|---|---|
| 2.1 Endpoint (XDR Collector, Windows Event Collector) | [2.1.B](Study-Guide.md#21b-endpoint-style-log-sources-xdr-collectors) | [CT-2 XDR Collector](Configuration-Tasks.md) | [T-2.1 No data from collector](Troubleshooting.md) | Lab 2 | E03 | M01 | H03 | XDR Collectors, profiles, upgrade |
| 2.1 Network (Syslog, NetFlow, NGFW, HTTP) | [2.1.A](Study-Guide.md#21a-network-data-sources-broker-vm-applets), [2.1.C](Study-Guide.md#21c-network-data-sources-palo-alto-networks-firewalls) | [CT-1 Syslog](Configuration-Tasks.md), [CT-3 HTTP](Configuration-Tasks.md) | [T-2.1 Syslog and HTTP symptoms](Troubleshooting.md) | Lab 1, Lab 3 | E01, E02 | M02 | H01 | Syslog Collector, NetFlow, HTTP log collector |
| 2.1 Cloud (CSP onboarding) | [2.1.D](Study-Guide.md#21d-cloud-data-sources-csp-onboarding-v) | [CT-4 CSP onboarding](Configuration-Tasks.md) | [T-2.1 Cloud instance errors](Troubleshooting.md) | Lab 4 | E04 | M03 | H02 | CSP onboarding |
| 2.1 Identity (CIE, Okta, Entra) | [2.1.E](Study-Guide.md#21e-identity-data-sources) | [CT-5 Identity sources](Configuration-Tasks.md) | [T-2.1 Identity symptoms](Troubleshooting.md) | Lab 4 | E05 | M04 | H04 | Cloud Identity Engine, Okta, Entra ID |
| 2.1 Verify ingestion | [2.1.F](Study-Guide.md#21f-verifying-ingestion-v) | [CT-6 Ingestion health rule](Configuration-Tasks.md) | [T-2.1 Lag vs loss](Troubleshooting.md) | Lab 4 | E06 | M02 | H05 | Monitor data ingestion health |
| 2.2 Messaging (Slack, Teams, email) | [2.2](Study-Guide-Part-2.md#22-configure-automation-and-feed-integrations) | [CT-7 Slack and syslog forwarding](Configuration-Tasks.md) | [T-2.2 Integration and messaging](Troubleshooting.md) | Lab 5 | E07 | M05 | H06 | Integrate Slack for outbound notifications |
| 2.2 SIEM (Splunk, syslog receiver) | [2.2](Study-Guide-Part-2.md#22-configure-automation-and-feed-integrations) | [CT-7](Configuration-Tasks.md) | [T-2.2 Splunk verify fails](Troubleshooting.md) | Lab 5 | E08 | M06 | H07 | Forward notifications to Splunk |
| 2.2 Authentication (SSO, credentials, vault) | [2.2](Study-Guide-Part-2.md#22-configure-automation-and-feed-integrations) | [CT-8 Instance and credentials](Configuration-Tasks.md) | [T-2.2 401 errors](Troubleshooting.md) | Lab 5 | E09, E12 | M07 | H08 | Manage credentials, Add an integration instance |
| 2.2 Threat intelligence feeds and jobs | [2.2](Study-Guide-Part-2.md#22-configure-automation-and-feed-integrations) | [CT-9 TI feed and job](Configuration-Tasks.md) | [T-2.2 Feed and job symptoms](Troubleshooting.md) | Lab 6 | E10, E11 | M08 | H09 | Configure threat intelligence feed integrations, Jobs |
| 2.2 Engines | [2.2](Study-Guide-Part-2.md#22-configure-automation-and-feed-integrations) | [CT-10 Engine](Configuration-Tasks.md) | [T-2.2 Engine Docker errors](Troubleshooting.md) | Lab 5 | E12 | M08 | H09 | What is an engine, Install an engine |
| 2.3 Marketplace content packs | [2.3](Study-Guide-Part-2.md#23-implement-and-maintain-marketplace-content-packs) | [CT-11 Install/update/revert](Configuration-Tasks.md), [CT-12 Remote repo](Configuration-Tasks.md) | [T-2.3 Marketplace](Troubleshooting.md) | Lab 7 | E13, E14, E15 | M09, M10 | H10 | Manage content packs, Push and pull content |
| 2.4.1 Plan | [2.4.1](Study-Guide-Part-3.md#241-plan) | [CT-13 Automation rule](Configuration-Tasks.md) | [T-2.4 Playbook did not run](Troubleshooting.md) | Lab 8 | E16, E17 | M11, M12 | H11 | Plan your playbook, Create an automation rule |
| 2.4.2 Playbook tasks | [2.4.2](Study-Guide-Part-3.md#242-playbook-tasks) | [CT-14 Task error handling](Configuration-Tasks.md) | [T-2.4 Task failures](Troubleshooting.md) | Lab 8 | E18, E19 | M13 | H12 | Build your playbook, Script error handling |
| 2.4.3 Customize | [2.4.3](Study-Guide-Part-3.md#243-customize) | [CT-15 Filters, context, lists](Configuration-Tasks.md) | [T-2.4 Empty values](Troubleshooting.md) | Lab 9 | E20 | M14 | H13 | Customize your playbook, Lists |
| 2.4.4 Debug | [2.4.4](Study-Guide-Part-3.md#244-debug) | [CT-16 Debugger](Configuration-Tasks.md) | [T-2.4 Slow or failed runs](Troubleshooting.md) | Lab 10 | E21 | M15, M16 | H14 | Test your playbook, Monitor playbook automations with XQL datasets |

## Question coverage summary

| Bank | Count | 2.1 | 2.2 | 2.3 | 2.4.1 | 2.4.2 | 2.4.3 | 2.4.4 |
|---|---|---|---|---|---|---|---|---|
| Easy | 21 | 6 (E01-E06) | 6 (E07-E12) | 3 (E13-E15) | 2 (E16-E17) | 2 (E18-E19) | 1 (E20) | 1 (E21) |
| Medium | 16 | 4 (M01-M04) | 4 (M05-M08) | 2 (M09-M10) | 2 (M11-M12) | 1 (M13) | 1 (M14) | 2 (M15-M16) |
| Hard | 14 | 5 (H01-H05) | 4 (H06-H09) | 1 (H10) | 1 (H11) | 1 (H12) | 1 (H13) | 1 (H14) |

Banks: [Easy](Questions/Easy-Questions.md) | [Medium](Questions/Medium-Questions.md) | [Hard](Questions/Hard-Questions.md)

## Sub-topic coverage inside 2.1 and 2.2

| Sub-topic | Easy | Medium | Hard |
|---|---|---|---|
| 2.1 endpoint | E03 | M01 | H03 |
| 2.1 network | E01, E02 | M02 | H01 |
| 2.1 cloud | E04 | M03 | H02 |
| 2.1 identity | E05 | M04 | H04 |
| 2.1 ingestion verification | E06 | M02 | H05 |
| 2.2 messaging | E07 | M05 | H06 |
| 2.2 SIEM | E08 | M06 | H07 |
| 2.2 authentication | E09, E12 | M07 | H08 |
| 2.2 threat intelligence feeds | E10, E11 | M08 | H09 |

Related: [Exam-Objectives](Exam-Objectives.md) | [Final_Review_Sheet](Final_Review_Sheet.md)
