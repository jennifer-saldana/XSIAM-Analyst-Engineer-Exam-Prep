[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Objective Mapping

> Docs snapshot: fetched 2026-12-08. Doc page paths are relative to `https://cortex-docs.paloaltonetworks.com/cortex-xsiam/`. Full list: [Documentation-References](Documentation-References.md).

| Objective | Study-Guide anchor | Config task | Troubleshooting entry | Lab | Easy | Medium | Hard | Official doc page |
|---|---|---|---|---|---|---|---|---|
| 3.1 Parsing rules | [3.1](Study-Guide.md#s31) | [Task 1](Configuration-Tasks.md#task-1-create-an-ingest-parsing-rule) | [A](Troubleshooting.md#a-logs-arrive-but-fields-are-empty-or-wrong), [B](Troubleshooting.md#b-duplicate-or-missing-records-after-a-parsing-rule) | [Lab 1](Labs-and-Exercises.md#lab1) | E01-E03 | M01-M02 | H01-H03 | `configure-cortex-xsiam/data-management/parsing-rules.md` |
| 3.2 Data model rules | [3.2](Study-Guide.md#s32) | [Task 2](Configuration-Tasks.md#task-2-create-a-data-model-rule) | [C](Troubleshooting.md#c-xdm-fields-are-empty-or-a-data-model-rule-is-disabled), [D](Troubleshooting.md#d-network-or-authentication-stories-are-missing) | [Lab 2](Labs-and-Exercises.md#lab2) | E04-E06 | M03-M04 | H04-H06 | `configure-cortex-xsiam/data-management/data-model-rules.md` |
| 3.3 Detection rules (overview) | [3.3](Study-Guide.md#s33) | Tasks 3 to 7, 10 | [E](Troubleshooting.md#e-correlation-rule-errors-or-not-firing) to [I](Troubleshooting.md#i-asm-rule-produces-no-findings) | Labs 3 to 5 | see 3.3.x | see 3.3.x | see 3.3.x | `detect-investigate-and-respond-to-threats/threat-management/detection-rules.md` |
| 3.3.1 Correlation | [3.3.1](Study-Guide-Part-2.md#s331) | [Task 3](Configuration-Tasks.md#task-3-create-a-scheduled-correlation-rule) | [E](Troubleshooting.md#e-correlation-rule-errors-or-not-firing) | [Lab 3](Labs-and-Exercises.md#lab3) | E07-E09 | M05-M06 | H07-H08 | `.../detection-rules/whats-a-correlation-rule.md` |
| 3.3.2 IOC and BIOC | [3.3.2](Study-Guide-Part-2.md#s332) | [Task 4](Configuration-Tasks.md#task-4-create-and-test-a-bioc-rule), [Task 10](Configuration-Tasks.md#task-10-add-iocs-with-expiration) | [F](Troubleshooting.md#f-iocbioc-rule-not-firing-or-disabled) | [Lab 4](Labs-and-Exercises.md#lab4) | E10-E12 | M07-M08 | H09 | `.../detection-rules/whats-an-ioc.md`, `whats-a-bioc.md` |
| 3.3.3 Indicator rules | [3.3.3](Study-Guide-Part-2.md#s333) | [Task 5](Configuration-Tasks.md#task-5-create-an-indicator-detection-rule) | [G](Troubleshooting.md#g-indicator-rule-produces-nothing) | [Lab 4](Labs-and-Exercises.md#lab4) | E13 | M09 | H10 | `.../extended-threat-intelligence/xti-indicator-rules.md` |
| 3.3.4 Scoring rules | [3.3.4](Study-Guide-Part-3.md#s334) | [Task 6](Configuration-Tasks.md#task-6-create-a-case-scoring-rule) | [H](Troubleshooting.md#h-case-scores-do-not-appear) | [Lab 5](Labs-and-Exercises.md#lab5) | E14-E15 | M10 | H11 | `configure-cortex-xsiam/customize-cases-and-issues/set-up-case-scoring.md` |
| 3.3.5 ASM rules | [3.3.5](Study-Guide-Part-3.md#s335) | [Task 7](Configuration-Tasks.md#task-7-enable-and-tune-attack-surface-rules) | [I](Troubleshooting.md#i-asm-rule-produces-no-findings) | [Lab 5](Labs-and-Exercises.md#lab5) | E16 | M11 | H12 | `.../attack-surface-management-detections/attack-surface-rules.md` |
| 3.4 Case/issue layouts | [3.4](Study-Guide-Part-3.md#s34) | [Task 8](Configuration-Tasks.md#task-8-create-a-custom-case-layout-and-layout-rule) | [J](Troubleshooting.md#j-wrong-layout-or-missing-tab-or-field) | [Lab 6](Labs-and-Exercises.md#lab6) | E17-E18 | M12-M13 | H13 | `configure-cortex-xsiam/customize-cases-and-issues.md` |
| 3.5 Dashboards and reports | [3.5](Study-Guide-Part-3.md#s35) | [Task 9](Configuration-Tasks.md#task-9-build-a-parameterised-dashboard-and-report-template) | [K](Troubleshooting.md#k-dashboard-widget-empty-or-filter-has-no-effect), [L](Troubleshooting.md#l-report-empty-or-not-delivered) | [Lab 7](Labs-and-Exercises.md#lab7), [Lab 8](Labs-and-Exercises.md#lab8) | E19-E20 | M14-M15 | H14 | `.../monitor-dashboards-and-reports/` |

## Question ID quick list

| Bank | IDs | Count |
|---|---|---|
| [Easy](Questions/Easy-Questions.md) | D3-E01 to D3-E20 | 20 |
| [Medium](Questions/Medium-Questions.md) | D3-M01 to D3-M15 | 15 |
| [Hard](Questions/Hard-Questions.md) | D3-H01 to D3-H14 | 14 |

Datasheet wording "incident and alert layout" = current UI "case and issue layouts" (Settings > Configurations > Object Setup).
