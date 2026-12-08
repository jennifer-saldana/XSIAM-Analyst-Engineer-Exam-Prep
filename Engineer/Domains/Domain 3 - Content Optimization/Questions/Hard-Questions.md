[Domain-Overview](../Domain-Overview.md) | [Study-Guide](../Study-Guide.md) | [Cheat-Sheet](../Cheat-Sheet.md) | [Questions](Easy-Questions.md)

# Domain 3 - Hard Questions

> Original practice items, not official exam questions. Docs snapshot: fetched 2026-12-08. Answers are shown under each question. Banks: [Easy](Easy-Questions.md) | [Medium](Medium-Questions.md) | **Hard**
> Documentation paths are relative to `https://cortex-docs.paloaltonetworks.com/cortex-xsiam/`. Hostnames, users and IPs are fictional (RFC 5737 ranges).

Coverage: 3.1 (H01-H03, parsing debugging), 3.2 (H04-H06, data model debugging), 3.3.1 (H07-H08, correlation debugging), 3.3.2 (H09), 3.3.3 (H10), 3.3.4 (H11), 3.3.5 (H12), 3.4 (H13), 3.5 (H14).

---

## Objective 3.1 Deploy parsing rules for unique data formats

### D3-H01 Parsing rule debugging: duplicate rows after "cleanup"
**Detailed scenario:**
A web application logs to the Broker VM syslog collector. The engineer wants to remove health-check noise and tag admin logins, so after a review they split the work into two sections:

```
[INGEST:vendor="Acme", product="Web", target_dataset="acme_web_raw", no_hit=keep]
filter _raw_log not contains "GET /health";
[INGEST:vendor="Acme", product="Web", target_dataset="acme_web_raw", no_hit=keep]
filter _raw_log not contains "GET /ping";
```

Next day an analyst reports that normal log lines, for example `203.0.113.25 - POST /login 200`, exist twice in `acme_web_raw` with identical `_raw_log`, and the daily ingestion volume doubled. `parsing_rules_errors` shows no new entries. Simulate shows one output row per input log when the whole file is tested.

What is the BEST action?

A. Open a support case: Simulate shows one row, so the duplication must come from the Broker VM retry logic
B. Merge both filters into a single INGEST section (one statement with `not contains` for both strings), because separate sections with the same vendor, product, dataset and no_hit are evaluated independently
C. Change `no_hit` to `drop` in both sections so only one section keeps the log
D. Add `ingestnull=false` to both headers so the second section skips already ingested logs

**Correct answer:** B

**Explanation:** Rules sharing vendor, product, dataset and no_hit form a group, but each section is standalone. A log that passes both filters is inserted once per section, hence twice. The doc advises one INGEST section for such rules. No errors are logged because the syntax is valid.

**Why the other options are wrong:**
* A: nothing points to the Broker; duplication is a rule-design effect, and Simulate may not reflect the standalone-section behaviour of your whole file.
* C: `no_hit=drop` only discards logs that no rule matched; here both rules match, so duplicates remain and unmatched logs would be lost.
* D: `ingestnull` controls whether null-valued fields are ingested and has no deduplication effect.

**Related objective:** 3.1
**Documentation reference:** `configure-cortex-xsiam/data-management/parsing-rules/parsing-rules-file-structure-and-syntax/ingest.md`
**Exam tip:** "Same log twice, no errors" in parsing rules points to multiple INGEST sections or overlapping statements.
**Common pitfall:** Thinking parsing rules stop at the first match like a firewall policy. They are evaluated independently.

### D3-H02 Parsing rule debugging: logs vanish after enabling `drop`
**Detailed scenario:**
A new INGEST rule for `vendor="Acme", product="App"` was deployed Friday. Before the change the target dataset received about 40,000 events per hour. After the change it receives about 6,000. The INGEST header is `no_hit=keep`. The author believed the `drop` stage was just a stricter way to write `filter not`. The statement is:

```
drop _raw_log not contains "severity=high" and _raw_log not contains "severity=critical";
```

The SOC lead says "no_hit=keep means nothing is lost, and the raw dataset acme_app_raw still has all 40,000". The target dataset shows 6,000. `parsing_rules_errors` is empty.

What is the MOST appropriate explanation and next step?

A. Rows are lost because the Broker VM compresses the stream; increase Broker disk
B. `no_hit=keep` retains unmatched logs in the dataset but only in the raw dataset; the target dataset never retains them, so change the target dataset name
C. Logs removed by a `drop` stage count as ingested with a no-match policy and are not kept even with `no_hit=keep`; replace `drop` with a `filter` (or rewrite the condition) so the wanted logs are retained as intended
D. Rows that fail the filter are kept in `_raw_log` with other columns NULL, so the volume gap is a display issue; refresh the dashboard

**Correct answer:** C

**Explanation:** The statement drops every log that is not high or critical severity, about 34,000 per hour. Records removed by a `drop` stage are treated as ingested with a no-match policy and are not kept even if `no_hit=keep`. Fix the logic (use `filter` where you want no_hit handling, or drop only what you truly want gone). The raw dataset still holds all logs, which is the safety net for reprocessing.

**Why the other options are wrong:**
* A: no Broker evidence; the drop is logical, not infrastructural.
* B: `no_hit=keep` retains no-match logs in the target dataset (in `_raw_log` with other columns NULL); the claim that it only applies to raw datasets is wrong.
* D: this describes `no_hit=keep` for logs that match no rule; logs removed by `drop` are explicitly not kept, so the gap is real.

**Related objective:** 3.1
**Documentation reference:** `configure-cortex-xsiam/data-management/parsing-rules/parsing-rules-file-structure-and-syntax/ingest.md`
**Exam tip:** `drop` is not `filter not`: drop removals are never kept, even with `no_hit=keep`.
**Common pitfall:** Believing `no_hit=keep` protects against every loss.

### D3-H03 Parsing rule debugging: EXTEND is ignored
**Detailed scenario:**
A Marketplace content pack installs the default parsing rule `[RULE:parse_ngfw_hipmatch content_id="IronNet"]`. An engineer earlier created a user-defined rule with the same name to patch a bug:

```
[RULE:parse_ngfw_hipmatch content_id="IronNet"]
alter hip_status = json_extract_scalar(_raw_log, "$.hip");
```

Today the engineer adds `[EXTEND:parse_ngfw_hipmatch content_id="IronNet"] alter hip_site = "HQ";` to enrich the same data, but `hip_site` never appears. A second engineer also created a second EXTEND for the same rule to add `hip_region`.

What is the BEST explanation?

A. EXTEND is only valid for a default rule that has not been overridden, and each rule can be extended only once, so remove the override or fold the changes into the override and keep a single EXTEND per rule
B. EXTEND requires `target_brokers` in the header
C. EXTEND sections must be placed after the INGEST section in the file or they are skipped
D. The rule name is case-sensitive, so `parse_ngfw_hipmatch` must be written in upper case

**Correct answer:** A

**Explanation:** EXTEND chains logic after a default RULE supplied by a content pack, without overriding it. It is not available when you have overridden that rule, and a rule can be extended only once. The header must also include the full header of the extended rule.

**Why the other options are wrong:**
* B: `target_brokers` is a COLLECT parameter.
* C: section order is irrelevant in parsing rule files.
* D: rule names are case-insensitive.

**Related objective:** 3.1
**Documentation reference:** `configure-cortex-xsiam/data-management/parsing-rules/parsing-rules-file-structure-and-syntax/extend.md`
**Exam tip:** EXTEND = extend the default; override = replace it. You cannot do both.
**Common pitfall:** Adding multiple EXTEND sections for one rule.

---

## Objective 3.2 Deploy data modeling rules for data normalization

### D3-H04 Data model rule debugging: XDM fields suddenly empty
**Detailed scenario:**
A dashboard widget built on `datamodel dataset = acme_sso_raw | comp count() by xdm.source.user.upn` went blank at 09:00. The previous evening an engineer edited the data model rule to add:

```
[MODEL: dataset=acme_sso_raw]
alter xdm.source.user.upn = user_upn,
      xdm.source.ipv4 = src_ip
| comp count() as c by xdm.source.ipv4;
```

The editor shows a red error icon on the rule. A notification titled "Invalid Data Model Rules" is in the Notification Center. The raw dataset still contains the logs and `xdm.*` queries return empty columns but no query error.

What is the BEST first action?

A. Re-ingest the logs so the rule re-evaluates
B. Increase the dataset retention
C. Remove the unsupported `comp` stage (data model rules allow only `alter`, `filter`, `call`); once the rule is valid it is re-enabled automatically
D. Enable modeling acceleration to bypass the rule error

**Correct answer:** C

**Explanation:** An invalid data model rule is automatically disabled and excluded from `datamodel` queries with a warning and a Notification Center message. `comp` is not an allowed stage. Fixing the rule re-enables it automatically. Compile errors appear in `parsing_rules_errors` (category Compile). Referencing unmapped fields returns empty values without failing, which explains the silent blank widget.

**Why the other options are wrong:**
* A: the data is fine; the rule is the problem and re-ingestion is unnecessary.
* B: retention is unrelated.
* D: accelerated modeling reflects rules active at ingestion time and does not bypass an invalid rule.

**Related objective:** 3.2
**Documentation reference:** `configure-cortex-xsiam/data-management/data-model-rules/troubleshooting-data-model-rules.md`
**Exam tip:** "Empty xdm fields and no error" plus a red icon means auto-disabled rule.
**Common pitfall:** Using aggregation inside the model.

### D3-H05 Data model rule debugging: network story never builds
**Detailed scenario:**
A custom firewall dataset is modeled. Queries with `datamodel` return source and target IPs, ports and bytes correctly. Yet no network stories appear for these events. The mapping includes:

```
xdm.source.ipv4 = src, xdm.source.port = to_integer(sport),
xdm.target.ipv4 = dst, xdm.target.port = to_integer(dport),
xdm.network.ip_protocol = XDM_CONST.IP_PROTOCOL_TCP,
xdm.event.type = "NETWORK_TRAFFIC", xdm.event.outcome = XDM_CONST.OUTCOME_SUCCESS
```

Missing: `xdm.event.tags`, `xdm.network.protocol_layers`, `xdm.source.is_internal_ip`, `xdm.source.sent_bytes`, the host device ID fields and the matching target fields. `xdm.event.type` contains "network" only in lower case within a longer string.

What is the MOST likely cause and fix?

A. Analytics builds network stories only from fields in the 17 mandatory set; unmapped mandatory fields cause the event to be dropped from the story, so map all of them (including `xdm.event.tags` with `XDM_CONST.EVENT_TAG_NETWORK`)
B. The dataset must be moved to the Data Lake tier
C. Network stories require accelerated modeling to be enabled
D. A COLLECT rule on the Broker VM must add the 5-tuple

**Correct answer:** A

**Explanation:** Network analytics requires 17 mandatory XDM fields. If any is missing, that event is dropped from the network story. The 5-tuple alone is not enough. `is_internal_ip` is derived using `incidr()`.

**Why the other options are wrong:**
* B: the Data Lake tier is not modeled for acceleration and is not a story requirement.
* C: acceleration speeds queries; it does not create stories.
* D: COLLECT does not map XDM fields.

**Related objective:** 3.2
**Documentation reference:** `configure-cortex-xsiam/data-management/data-model-rules/how-to-map-network-events-for-analytics.md`
**Exam tip:** Count the mandatory fields; one missing field voids the event.
**Common pitfall:** Assuming the 5-tuple alone is enough.

### D3-H06 Data model rule debugging: accelerated widget is slow and shows Regular
**Detailed scenario:**
A dashboard has a widget with `config modeling_mode = accelerated | datamodel dataset = xdr_data | fields xdm.source.ipv4, xdm.event.operation, xdm.source.process.command_line`. Modeling acceleration was enabled on `xdr_data` ten days ago and the widget timeframe is 24 hours. Query Center shows Modeling Mode = Regular and Modeling Reasoning mentions unsupported fields. Another widget on a lookup dataset also fails to accelerate.

What is the BEST explanation?

A. The tenant must be restarted to apply acceleration
B. Accelerated queries can only be run from the XQL Search page
C. Accelerated modeling applies only to Dataset type Event and ignores `xdr_data`
D. One unsupported XDM field makes the whole query fall back to regular mode, and snapshot, user and lookup datasets are not supported for acceleration

**Correct answer:** D

**Explanation:** `xdr_data` accelerates only a supported subset of XDM fields. If any referenced field is unsupported, the query runs in regular mode. Lookup, snapshot and user datasets are unsupported. Enablement time (10 days) covers the 24-hour window, so that is not the issue.

**Why the other options are wrong:**
* A: no restart is needed.
* B: supported sources include XQL Search, PAPI and Dashboards.
* C: `xdr_data` is supported with a list of supported XDM fields.

**Related objective:** 3.2
**Documentation reference:** `configure-cortex-xsiam/data-management/data-model-rules/accelerated-cortex-data-modeling.md`
**Exam tip:** Read the Modeling Reasoning column first.
**Common pitfall:** Assuming mixed supported and unsupported fields give partial acceleration for the same query. Partially Accelerated is a separate status for specific cases.

---

## Objective 3.3.1 Correlation

### D3-H07 Correlation rule debugging: real-time rule refuses to save
**Detailed scenario:**
An engineer wants "detect certutil downloading a file" as a real-time rule for speed. The query:

```
dataset = xdr_data
| filter event_type = PROCESS and action_process_image_name = "certutil.exe"
| alter cmd = action_process_image_command_line
| filter cmd contains "urlcache"
| alter window_end = time_frame_end()
| fields agent_hostname, cmd, window_end
```

The editor flags the query and the rule cannot be saved in Real Time mode. In Scheduled mode (hourly) it saves and works, but analysts complain about the delay.

What is the BEST modification?

A. Replace `fields` with `top` to reduce columns
B. Remove `time_frame_end()` (unsupported in real-time) and keep only the permitted stages, since real-time supports `dataset`, `datamodel`, `filter`, `alter`, `fields`, `config case_sensitive` with a mandatory `filter`
C. Add a `call` stage with a shared rule
D. Switch the dataset to a view and add `transaction`

**Correct answer:** B

**Explanation:** `time_frame_end` is not supported in real-time rules. The rest of the query uses allowed stages. Removing it makes the rule real-time eligible. `call`, `top`, `transaction` and dataset views are unsupported or disallowed.

**Why the other options are wrong:**
* A: `top` is not supported in correlations.
* C: `call` is not supported in correlation rules.
* D: dataset views and `transaction` are not supported in real-time.

**Related objective:** 3.3.1
**Documentation reference:** `.../threat-management/detection-rules/whats-a-correlation-rule/create-a-correlation-rule.md`
**Exam tip:** Memorise the real-time allow-list and the three unsupported functions.
**Common pitfall:** Expecting `Execute Rule` to work on real-time rules (it is unavailable).

### D3-H08 Correlation rule debugging: issue generation fails with a server error
**Detailed scenario:**
A scheduled rule runs every 30 minutes over 24 hours of `xdr_data`. It succeeds in preview, but in production `correlations_auditing` shows Error with Failure reason "A server error occurred while generating the alert". The issue name is `Suspicious cmd $cmd on $agent_hostname`, the description includes `$cmd`, the drill-down uses a long query, `cmd` can reach 200,000 characters, and suppression is keyed on `cmd` with severity mapped from a field. The query itself completes within a few seconds.

What is the BEST fix to try FIRST?

A. Change the schedule to every minute
B. Raise the query timeframe to 7 days so more data is available
C. Trim the large field (for example `rtrim(cmd, len(cmd) - 1000)`), shorten name/description/drill-down, remove mapped or suppression fields that carry large values, and use static severity
D. Convert the rule to real-time

**Correct answer:** C

**Explanation:** The error is on alert generation, not query execution, which points to oversized output fields. The doc recommends trimming with `arrayrange`/`trim`, shortening the name, description and drill-down, removing mapped or suppression fields that are large, and using static severity.

**Why the other options are wrong:**
* A: a one-minute schedule is not allowed (minimum 10 minutes) and does not address size.
* B: a longer window increases output and risk.
* D: converting to real-time does not reduce field size and may not be supported by the query.

**Related objective:** 3.3.1
**Documentation reference:** `.../threat-management/detection-rules/whats-a-correlation-rule/troubleshoot-server-errors-in-scheduled-correlation-rules.md`
**Exam tip:** "While running the query" = simplify the query; "while generating the alert" = shrink outputs.
**Common pitfall:** Using a huge field as a suppression key.

---

## Objective 3.3.2 IOCs and BIOCs

### D3-H09 Detection rule management: noisy BIOC disabled itself
**Detailed scenario:**
A custom BIOC written as a process rule on `xdr_data` has been enabled for a month. During a software rollout it triggered thousands of times, and the next morning its status shows Disabled although nobody changed it. The security team wants coverage back without losing the detection logic or exposing the environment to an unfiltered rule. The same release also created a rule exception on a PROCESS SHA256 for another BIOC.

What is the BEST approach?

A. Tune the BIOC (narrow the filter) or add a single-attribute exception for the known-good rollout, then re-enable it; the rule was disabled by auto-protection (5,000+ hits in 24 hours)
B. Delete the BIOC and import an equivalent file written by hand
C. Request a licence change so the rule can exceed the hit limit
D. Convert the BIOC to an aggregate query using `comp`

**Correct answer:** A

**Explanation:** Auto-protection disables rules with 5,000+ hits in 24 hours and creates a PROCESS SHA256 exception when a rule hits more than 100 endpoints in 72 hours. The correct approach is to tune or add exceptions, then re-enable. Exceptions are single-attribute; use issue exclusion rules for advanced exclusions.

**Why the other options are wrong:**
* B: BIOC import accepts only files exported from XSIAM, not handmade ones.
* C: the limit is a platform protection, not a licence tier.
* D: BIOCs cannot use aggregate functions.

**Related objective:** 3.3.2
**Documentation reference:** `.../threat-management/detection-rules/whats-a-bioc/bioc-rule-details.md`
**Exam tip:** Exceptions: Settings > Exceptions Configuration > IOC/BIOC Suppression Rules.
**Common pitfall:** Loosening the rule instead of excepting the benign pattern.

---

## Objective 3.3.3 Indicator rules

### D3-H10 Indicator rules: expected issues do not appear
**Detailed scenario:**
A CTI analyst created an XTI detection indicator rule on a feed of malicious domains. A matching DNS event occurred two days before the rule was created. They also created a prevention rule for a domain indicator and assigned it to a Restrictions profile. After a week: no issue for the old event, and the endpoint still reaches the domain. Another analyst disabled the rule the next morning expecting all earlier issues to close, but they remain open.

Which statement is correct?

A. Disabling a rule closes related issues after 24 hours
B. Prevention indicator rules support domains if the profile is set to Block
C. Indicator rules are retroactive for 90 days by default
D. Changes are not retroactive: use Enable Historical Lookback (30 days, up to 200 events per indicator) for earlier events, prevention supports only file SHA256/MD5, and disabling or deleting a rule does not close existing issues

**Correct answer:** D

**Explanation:** XTI indicator rules are not retroactive unless historical lookback is enabled (30 days, 200 events per indicator). Prevention rules cover file SHA256/MD5 only. Disabling or deleting does not close issues.

**Why the other options are wrong:**
* A: issues remain open.
* B: domains are only for detection rules.
* C: no 90-day default.

**Related objective:** 3.3.3
**Documentation reference:** `.../threat-management/extended-threat-intelligence/xti-indicator-rules.md`
**Exam tip:** Prevention = hashes only; detection = file, domain, IP.
**Common pitfall:** Expecting rule changes to rewrite history.

---

## Objective 3.3.4 Scoring rules

### D3-H11 Scoring rules: rules look correct but no scores
**Detailed scenario:**
A SOC wants critical BIOC cases first. The engineer adds a user scoring rule: Score 30, Base Rule Root, filter `Issue Source=XDR BIOC AND Severity=Critical`. The Cortex XSIAM - Analytics setting is enabled, SmartScore was enabled this morning, and the Scoring Rules page was never opened. After several hours, no cases show the added score. A colleague with a restrictive tag scope cannot see the rule that uses three tags.

Which combination is the BEST explanation?

A. Rules apply only after a tenant upgrade
B. User Scoring Rules must be enabled before rules apply, the first SmartScore calculation can take up to 48 hours, and SBAC scope on rule tags affects who can create or see tag-based rules (restrictive needs all tags)
C. Scoring uses `comp` queries that must be scheduled
D. Only case domains Health can be scored

**Correct answer:** B

**Explanation:** The chain is Analytics, then SmartScore, then User Scoring Rules; first calculation may take up to 48 hours. Rules are saved after reordering. SBAC: restrictive mode needs scope for all tags in the rule; permissive needs at least one.

**Why the other options are wrong:**
* A: no upgrade requirement.
* C: scoring rules are UI filter rules, not scheduled XQL.
* D: Health domain is not a scoring restriction.

**Related objective:** 3.3.4
**Documentation reference:** `configure-cortex-xsiam/customize-cases-and-issues/set-up-case-scoring.md`
**Exam tip:** Prerequisite chain plus 48h.
**Common pitfall:** Confusing risk scores (Identity Threat Module add-on) with case scoring.

---

## Objective 3.3.5 ASM rules

### D3-H12 ASM rules: tuning after onboarding
**Detailed scenario:**
After ASM onboarding the engineer enables a broad set of attack surface rules at 17:00. At 18:00 no new findings are visible. A rule for exposed remote admin access is set to Medium by Palo Alto Networks; the CISO wants it Critical, and also asks whether the next content update could overwrite that. The engineer disables a noisy rule and expects its 200 open issues to disappear. Remediation actions are not offered on any rule.

Which is the BEST statement?

A. Findings appear immediately; Critical cannot be set manually
B. Disabling a rule deletes its issues; Active Response is included with ASM
C. New findings can take up to 24 hours after enabling, you can set severity to Critical yourself and your changes are not overridden by default-severity updates, disabling leaves open issues open, and remediation rules need the Active Response add-on
D. Rules can only be enabled in groups of 10

**Correct answer:** C

**Explanation:** Per the docs: findings within 24h, Critical settable but never a default, user severity changes persist, disabling keeps open issues open, Active Response add-on needed for remediation rules.

**Why the other options are wrong:**
* A: findings are not immediate and Critical can be set.
* B: disabling does not delete issues; Active Response is a separate add-on.
* D: no such restriction is documented.

**Related objective:** 3.3.5
**Documentation reference:** `.../attack-surface-management/attack-surface-management-detections/attack-surface-rules.md`
**Exam tip:** Opt-in, 24h, open issues persist.
**Common pitfall:** Expecting disable to clean up.

---

## Objective 3.4 Manage incident and alert layout (case and issue layouts)

### D3-H13 Layouts: wrong layout and lost visibility rules after migration
**Detailed scenario:**
Team A built a "Cloud" layout in a dev tenant with a custom tab shown only to the cloud-security group and a display filter "cloud IDs not empty". They exported it as JSON and imported it into production. In production, every user sees the tab and the tab appears for non-cloud cases. Meanwhile, the layout rules list shows a content-pack rule at the top that matches all cases, and cloud cases continue to use the default layout. A third engineer edited the system issue layout by detaching it, and now complains that new fields from content updates are missing.

What is the BEST combined diagnosis?

A. Tab visibility permissions and display filters are not exported, so reapply them; layout rules are evaluated in order until one applies (content-pack rules come first by default), so move the Cloud rule above it; a detached layout receives no content updates until re-attached and re-attaching can overwrite changes
B. JSON import is unsupported, so recreate everything manually
C. Layouts cannot be restricted to groups
D. Detached layouts update automatically, and rule order does not matter

**Correct answer:** A

**Explanation:** Export includes Hide tab and Show empty fields, not tab permissions or display filters. Layout rule order matters. Detached system issue layouts stop receiving updates.

**Why the other options are wrong:**
* B: JSON import/export is supported.
* C: custom tabs can be restricted to users or groups.
* D: both statements are false.

**Related objective:** 3.4
**Documentation reference:** `configure-cortex-xsiam/customize-cases-and-issues/customize-case-fields-and-layouts/restrict-and-filter-layout-tabs-and-fields.md`
**Exam tip:** What is NOT exported is a classic question.
**Common pitfall:** Detaching when duplicating would do.

---

## Objective 3.5 Create custom dashboards and reporting templates

### D3-H14 Dashboards: partial data for viewers and a failing scheduled report
**Detailed scenario:**
An engineer builds a Restricted dashboard with five XQL widgets, shares it as Viewer with the SOC group, and saves it as a weekly report emailed Monday with CSV attachments. Problems: SOC viewers see fewer rows than the owner; a severity global filter does nothing on two widgets whose queries have no parameter; the report emails fail some weeks when CSVs are large; after ownership transfer the schedule stopped; and a "Link to Dashboard" drilldown to a Restricted dashboard fails for some viewers.

What is the BEST combined diagnosis?

A. Dashboards cannot be shared with groups
B. Reports ignore global filters and CSV attachments are unlimited
C. Viewers cannot use drilldowns at all
D. SBAC limits data per viewer; widgets need `$` parameters for global filters; total email attachments are limited to 20 MB (Slack receives a ZIP); changing owner removes schedules; and Link to Dashboard needs at least Viewer access on a Restricted target

**Correct answer:** D

**Explanation:** Each symptom matches a documented behaviour: SBAC still applies to viewers, global filters bind through `$` parameters, email attachments total at most 20 MB, ownership change removes report schedules, and Link to Dashboard needs Viewer on a Restricted target.

**Why the other options are wrong:**
* A: sharing with users, groups and API keys is supported.
* B: global filters apply to reports and attachments are limited to 20 MB total by email.
* C: drilldowns work for viewers with proper access.

**Related objective:** 3.5
**Documentation reference:** `.../monitor-dashboards-and-reports/access-and-visibility-for-dashboards-and-reports/access-and-sharing-cheat-sheet.md`
**Exam tip:** Match each symptom to one documented limitation.
**Common pitfall:** Treating "shared" as "same data visible".
