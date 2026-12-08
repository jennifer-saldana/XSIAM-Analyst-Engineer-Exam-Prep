[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Real-World Scenarios

> Docs snapshot: fetched 2026-12-08. Fictional organisations; IPs use RFC 5737 ranges. Facts tagged [V] come from the fetched docs, decisions and outcomes are illustrative.

## Scenario 1: Custom app logs with noisy heartbeats
**Tags:** 3.1
* **Context:** A logistics firm sends JSON application logs through a Broker VM syslog applet. 70% are heartbeat lines.
* **Constraints:** Cannot lose security-relevant events; Broker VM meets the 8 core / 8 GB / 512 GB minimum [V].
* **Decision:** COLLECT rule on the broker filters out heartbeat lines using `json_extract_scalar` with `no_hit=keep` so unknown formats still flow. One INGEST section extracts user, action, timestamp; `fields` limits the schema. Tested in Simulate with Show diff.
* **Outcome:** Volume down sharply; `_time` now from the app timestamp; `parsing_rules_errors` clean. The team remembers COLLECT-modified logs become JSON on the Broker [V].

## Scenario 2: Duplicate events after a rule review
**Tags:** 3.1
* **Context:** Two engineers each added an INGEST section for the same vendor, product and dataset.
* **Constraints:** Licence ingestion rose 2x overnight.
* **Decision:** Merge into one INGEST section with exclusive filters; confirm with counts of the raw dataset vs target dataset [V behaviour].
* **Outcome:** Volume normalised. Review checklist now includes "one INGEST per vendor/product/dataset/no_hit".

## Scenario 3: SSO events never form authentication stories
**Tags:** 3.2
* **Context:** A custom SSO log source feeds Analytics but no stories appear.
* **Constraints:** Identity analytics requires ITDR licence [V]; only SSO/SaaS scope [V].
* **Decision:** Map all 12 mandatory fields, pad ports with `to_integer(0)`, target IP `""`, protocol `IP_PROTOCOL_IP`, outcome restricted to SUCCESS or FAILED [V]. Do not run the same source through a collector and Marketplace [V].
* **Outcome:** Stories begin for new events.

## Scenario 4: Correlation rule floods the SOC then auto-disables
**Tags:** 3.3.1
* **Context:** A failed-login threshold rule creates thousands of issues and is disabled at 5,000 hits per 24h [V].
* **Constraints:** Must keep detection; analysts overwhelmed.
* **Decision:** Raise threshold, suppress per `xdm.source.user.upn` for 1 hour (maximum 1 day) [V], run first with Save to dataset, then Generate issue. Trim large fields to avoid "error while generating the alert" [V].
* **Outcome:** Manageable volume and stable status in `correlations_auditing`.

## Scenario 5: Threat intel feed and ransomware hashes
**Tags:** 3.3.2, 3.3.3
* **Context:** Incident response supplies 12,000 hashes; CTI also subscribes to a feed.
* **Constraints:** TIM/XTI available; need endpoint prevention for the hashes.
* **Decision:** IOCs with 30-day expiration for the IR hashes (below the 20,000 per upload cap) [V]; indicator detection rule with lookback for the feed; prevention rule for SHA256 added to a Restrictions profile with Custom Indicator Prevention Rules enabled [V]. A BIOC for double extensions tested with Test BIOC.
* **Outcome:** Hash blocking active, retrohunt issues generated; benign matches handled with single-attribute exceptions [V].

## Scenario 6: Case prioritisation and cloud team layout
**Tags:** 3.3.4, 3.4
* **Context:** SOC wants Critical BIOC cases first; cloud team needs cloud IDs front and centre.
* **Constraints:** First SmartScore run takes up to 48 hours [V]; imports lose tab permissions and display filters [V].
* **Decision:** Enable Analytics, SmartScore, User Scoring Rules; add rule Score 30 for `Issue Source=XDR BIOC AND Severity=Critical`. Duplicate the default layout, add a Cloud tab with a display filter, place the layout rule above the content-pack rule.
* **Outcome:** Prioritised queue; cloud cases open with the right tab; layout verified via Layout Info.

## Scenario 7: Executive dashboard and weekly report
**Tags:** 3.5
* **Context:** The CISO wants weekly issue volume by severity.
* **Constraints:** Dashboards Restricted by default; viewers still limited by SBAC [V]; max 4 global filters; email attachments up to 20 MB [V].
* **Decision:** XQL widgets with `$severity` parameter and a single-select global filter; share Viewer with the SOC leadership group; save as report template scheduled Monday with a CSV attachment under the limit; owner is a stable account (ownership change removes schedules) [V].
* **Outcome:** Reliable weekly report; JSON export kept as backup (exports exclude ownership and access) [V].
