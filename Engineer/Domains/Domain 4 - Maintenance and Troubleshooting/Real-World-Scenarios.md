[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Domain 4 Real-World Scenarios

Docs snapshot: fetched 2026-12-08. Fictional organisations; no real customer data. Each narrative lists context, constraints, decision, outcome and objective tags.

## S1 Month-end settlement tool blocked
- **Context:** a payments application on 300 Windows servers is stopped by Behavioral Threat Protection after a content release.
- **Constraints:** SOC visibility must stay; change control demands the narrowest change; agents are 9.4.
- **Decision:** Disable Prevention rule with Signer Name plus folder, one module, scoped to the payments exception profile, issue generation on, ticket in the description.
- **Outcome:** the app runs; issues still visible; no global profile weakened. Review date set for 90 days.
- **Tags:** 4.1, 4.4 (agents)

## S2 Unpatchable lab appliances
- **Context:** 40 lab hosts cannot be patched for 120 days; SLA breaches fire daily.
- **Constraints:** auditors need an approver and an expiry; issues must still be recorded.
- **Decision:** add approver under Exception Management; create an issue exception with an End Date; correct the filter before creation because rules cannot be re-enabled or deleted.
- **Outcome:** SLA paused, issues still created and marked Excepted. A second rule replaced the first after a filter mistake.
- **Tags:** 4.1

## S3 Branch bandwidth and content rollout
- **Context:** two branches share a 40 Mbps link; Outdated content and saturation each morning.
- **Constraints:** keep lab-first safety; no auto-update disable.
- **Decision:** keep staging on the lab group and 2-day delay in production; review bandwidth cap against agent count; validate by sampling check-ins after the delay.
- **Outcome:** link load smoothed; Outdated explained by delay.
- **Tags:** 4.2 (content, agent)

## S4 Saturday collector upgrade surprise
- **Context:** 220 XDR Collectors upgraded overnight under defaults; 19 stayed silent.
- **Constraints:** month-end file collection must not be affected next time.
- **Decision:** restore the collectors; set the XDR Collector scheduler to specific days and time and a lower parallel count; add a correlation rule on `metrics_view`.
- **Outcome:** later windows complete with zero silent collectors.
- **Tags:** 4.2 (collector), 4.3 (ingestion)

## S5 Eighty firewalls vanish at 02:05
- **Context:** all firewalls via one Broker VM stop; Syslog applet red after a certificate change.
- **Constraints:** no cases or playbooks were created by built-in health issues.
- **Decision:** group `metrics_view` by `_broker_device_id`, read `collection_auditing`, fix the certificate, add a custom correlation rule for automation.
- **Outcome:** ingestion recovers; next outage creates a case-backed issue.
- **Tags:** 4.3 (ingestion), 4.2 (Broker VM)

## S6 Format change and a quiet parser
- **Context:** firewall firmware switches CEF to TEXT; target dataset volume falls 85%.
- **Constraints:** raw logs must remain intact.
- **Decision:** `parsing_rules_errors` shows Data format errors; align the applet format and parser; test on real logs.
- **Outcome:** errors stop and volume recovers within an hour.
- **Tags:** 4.3 (parsing, normalization)

## S7 Nightly playbook failures
- **Context:** a phishing playbook fails; manual Playground tests pass.
- **Constraints:** protected executive accounts must not be blocked by automation.
- **Decision:** query real runs in `playbook_runs`, find the failing task in `playbook_tasks`, confirm instance 401 after a secret rotation, add retries and an error path, check the Policy tab for exclusion skips.
- **Outcome:** next run finishes; exclusions respected.
- **Tags:** 4.4 (playbooks, integrations), 4.1

## S8 HA Broker VM replacement
- **Context:** two syslog brokers on an old image; migration required.
- **Constraints:** no sustained log loss.
- **Decision:** replace one node at a time (certificates, CA, NTP, join cluster, load balancer, retire old).
- **Outcome:** both nodes replaced with the other node carrying the load during each step.
- **Tags:** 4.2 (Broker VM)
