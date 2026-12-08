[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Documentation References

> **Docs snapshot: fetched 2026-12-08.** Every page below was fetched during this build. Base: `https://cortex-docs.paloaltonetworks.com/cortex-xsiam/`. Paths are shown relative to that base unless they start with `https://`. Summaries in this repository are in our own words; read the pages for authoritative detail.

## 3.1 Parsing rules
* `configure-cortex-xsiam/data-management/parsing-rules.md`
* `configure-cortex-xsiam/data-management/parsing-rules/parsing-rules-editor-views.md`
* `configure-cortex-xsiam/data-management/parsing-rules/parsing-rules-file-structure-and-syntax.md`
* `.../parsing-rules-file-structure-and-syntax/ingest.md`, `collect.md`, `const.md`, `rule.md`, `extend.md`
* `.../parsing-rules-file-structure-and-syntax/ingest/fields.md`, `parse_json.md`, `parse_cef.md`, `parse_cisco.md`
* `configure-cortex-xsiam/data-management/parsing-rules/create-parsing-rules.md`
* `configure-cortex-xsiam/data-management/parsing-rules/troubleshooting-parsing-rules-errors.md`
* `configure-cortex-xsiam/data-management/parsing-rules/parsing-rules-raw-dataset.md`
* `insights-and-tips-cortex-xsiam/data-and-platform-administration/parsing-and-xql.md`
* XQL: `https://cortex-docs.paloaltonetworks.com/xql-command-reference-guide/readme/functions/regexcapture.md`

## 3.2 Data model rules
* `configure-cortex-xsiam/data-management/data-model-rules.md`
* `.../data-model-rules/accelerated-cortex-data-modeling.md`
* `.../data-model-rules/data-model-rules-editor-views.md`
* `.../data-model-rules/data-model-rules-file-structure-and-syntax.md` (plus `model.md`, `rule.md`, `field-structure.md`)
* `.../data-model-rules/create-data-model-rules.md`
* `.../data-model-rules/troubleshooting-data-model-rules.md`
* `.../data-model-rules/using-data-enrichment.md`
* `.../data-model-rules/data-model-rules-notifications.md`
* `.../data-model-rules/monitor-data-model-rules-activity.md`
* `.../data-model-rules/how-to-map-network-events-for-analytics.md`
* `.../data-model-rules/how-to-map-authentication-story-events.md`
* `.../data-model-rules/generate-data-model-rules-with-ai-preview.md`

## 3.3 Detection rules (under `detect-investigate-and-respond-to-threats/threat-management/`)
* `detection-rules.md`, `detection-rules/what-are-detection-rules.md`
* **3.3.1 Correlation:** `detection-rules/whats-a-correlation-rule.md`, `.../correlation-rule-details.md`, `.../create-a-correlation-rule.md`, `.../field-replacement-syntax-in-correlation-rules.md`, `.../manage-correlation-rules.md`, `.../monitor-correlation-rules.md`, `.../troubleshoot-server-errors-in-scheduled-correlation-rules.md`
* **Related health pages:** `configure-cortex-xsiam/cortex-xsiam-data-sources/administration-and-troubleshooting/about-health-issues/monitor-correlation-rules.md`; `.../overview-of-data-ingestion-metrics/creating-correlation-rules-to-monitor-data-ingestion-health.md`
* **Case grouping:** `configure-cortex-xsiam/customize-cases-and-issues/optimize-case-grouping-in-correlations.md`
* **3.3.2 IOC and BIOC:** `detection-rules/whats-an-ioc.md`, `.../ioc-rule-details.md`, `.../create-an-ioc-rule.md`, `detection-rules/whats-a-bioc.md`, `.../bioc-rule-details.md`, `.../create-a-bioc-rule.md`, `.../manage-global-bioc-rules.md`, `detection-rules/manage-ioc-and-bioc-rules.md`
* **Analytics BIOCs:** `analytics/analytics-issues-and-analytics-biocs.md`
* **Exceptions:** the IOC/BIOC rule exception page under protect-your-endpoints (`add-an-ioc-or-bioc-rule-exception.md`)
* **3.3.3 Indicator rules:** `threat-intel-management/indicator-configuration/generate-issues-from-indicators-using-indicator-rules-for-prevention-and-detection.md`; `extended-threat-intelligence/xti-indicator-rules.md`
* **YARA (supplementary):** `yara-rules.md`
* **Permissions:** `reference-and-developer-docs/role-based-access-control/threat-management-permissions/detection-rules-permissions.md`
* **Insights:** `insights-and-tips-cortex-xsiam/detection-engineering-and-threat-intelligence/custom-detection-rules.md`, `detection-rule-change-management.md`
* **3.3.4 Scoring:** `configure-cortex-xsiam/customize-cases-and-issues/set-up-case-scoring.md`; `detect-investigate-and-respond-to-threats/asset-management/manage-asset-scores.md`
* **3.3.5 ASM:** `attack-surface-management/attack-surface-management-detections/attack-surface-rules.md`; `attack-surface-management/get-started-with-attack-surface-management.md`

## 3.4 Case and issue layouts
* `configure-cortex-xsiam/customize-cases-and-issues.md`
* Cases: `.../customize-case-fields-and-layouts.md`, `case-layouts.md`, `case-layouts/create-custom-layouts.md`, `create-rules-for-case-layouts.md`, `restrict-and-filter-layout-tabs-and-fields.md`, `case-fields.md`, `case-fields/create-custom-case-fields.md`
* Issues: `customize-issue-fields-and-layouts.md`, `issue-layouts.md`, `issue-layouts/create-custom-issue-layouts.md`, `create-rules-for-issue-layouts.md`, `add-a-custom-widget-to-an-issue-layout.md`, `issue-fields.md`, `issue-fields/create-custom-issue-fields.md`, `issue-field-types.md`, `create-a-grid-field-for-an-issue.md`, `issue-timer-fields.md`
* SLAs: `create-slas-for-issue-resolution.md`, `create-slas-for-issue-resolution/create-case-timers-and-slas.md`
* Permissions: `reference-and-developer-docs/role-based-access-control/configuration-permissions/object-setup-permissions/layout-permissions.md`
* XQL functions: `https://cortex-docs.paloaltonetworks.com/xql-command-reference-guide/readme/functions/is_sla_breached.md`, `.../sla_time_remaining.md`, `.../time_frame_end.md`
* System datasets: `reference-and-developer-docs/cortex-agentix-xql/get-started-with-xql/datasets-and-presets/system-datasets.md`

## 3.5 Dashboards and reports (under `detect-investigate-and-respond-to-threats/monitor-dashboards-and-reports/`)
* `overview-of-dashboards-and-reports/dashboard-types.md`, `widget-library.md`, `report-basics.md`, `dashboard-interface-basics.md`
* `create-dashboards/create-a-dashboard.md`; `create-reports.md`; `create-reports/create-a-report-template-from-scratch.md`
* `advanced-configuration/create-custom-widgets.md`, `create-xql-widgets.md`, `add-parameters-to-a-custom-xql-widget.md`, `configure-global-filters.md`, `configure-drilldowns.md`
* `manage-dashboards-and-reports/dashboard-manager.md`, `reports.md`, `import-and-export-dashboards-and-report-templates.md`, `change-ownership-to-dashboards-and-report-templates.md`, `deleted-content.md`
* `access-and-visibility-for-dashboards-and-reports/access-and-sharing-cheat-sheet.md`, `access-to-widgets.md`, `visibility-settings.md`
* `onboard-cortex-xsiam/post-deployment/manage-user-roles-and-access-management/manage-access-to-objects/manage-access-to-custom-dashboards.md`
* `reference-and-developer-docs/role-based-access-control/dashboards-and-reports-permissions.md`

## Documentation caveats
* The indicator rules tie-break differs between the TIM page (first created) and the XTI page (last modified).
* The accelerated modeling page lists about 65 supported `xdr_data` XDM fields; the overview page says 60.
* Some pages still say "Cortex XDR agent" and "alert"; the UI uses issue/case terms.
* The "Cortex AgentiX" naming appears in some reference paths (for example `cortex-agentix-xql`); Domain 3 pages mostly say Cortex XSIAM.
