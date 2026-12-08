[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Flashcards - Domain 2: Integration and Automation

**Docs snapshot: fetched 2026-12-08.** 60 cards grouped by objective. Cover the answer, recall, then check. Facts are [V] unless marked [K]. Original study material, not exam questions.

## Objective 2.1 - Onboard data sources

**Q:** What is the UDP syslog message limit in the Syslog Collector applet?
**A:** 4 KB (read buffer); longer messages are truncated. [V]

**Q:** What happens to TCP syslog messages over 64 KB with newline (non-transparent) framing?
**A:** They are dropped and the connection closes. Use octet framing for larger messages. [V]

**Q:** What throughput does the Syslog Collector support on the recommended Broker VM?
**A:** Up to 90,000 logs per second. [V]

**Q:** How many ports can one Syslog Collector configuration use?
**A:** Up to 100. [V]

**Q:** Can you change the port or protocol of a configured Syslog Collector?
**A:** No. Port/Protocol cannot be changed once configured. [V]

**Q:** Name the Syslog formats available.
**A:** Auto-Detect (default), CEF, LEEF, CISCO, CORELIGHT (not UDP), RAW. [V]

**Q:** What dataset name pattern do most collectors use?
**A:** `<vendor>_<product>_raw`. [V]

**Q:** In which order are overlapping Syslog Source Network rows evaluated?
**A:** Row order; drag to reorder. [V]

**Q:** Where do you add a Broker VM applet?
**A:** Settings -> Configurations -> Data Broker -> Broker VMs -> Brokers/Clusters tab -> APPS -> Add. [V]

**Q:** What does a green dot in the APPS column mean?
**A:** The applet is connected. [V]

**Q:** Which Broker VM version does the Windows Event Collector require?
**A:** 8.0 or later (sources Windows Server 2012 R2+), plus an FQDN registered in DNS. [V]

**Q:** Which authentication does WEC use?
**A:** Mutual TLS with a WEF client certificate delivered as a PFX protected by an export password. [V]

**Q:** When do WEC certificate expiry notifications start?
**A:** 30 days before expiry, daily. [V]

**Q:** Default NetFlow Collector port and supported versions?
**A:** UDP 2055; NetFlow 5, 9 and IPFIX. [V]

**Q:** Why might NetFlow records from a new exporter be discarded?
**A:** First matching rule wins and without an "Any" rule non-configured exporters are discarded. [V]

**Q:** What are the Broker VM general hardware recommendations?
**A:** 4 cores, 8 GB RAM, 512 GB thin-provisioned. [V]

**Q:** What must be done to Broker VMs built from images downloaded before 2026-02-22?
**A:** Reinstall with the new image (Debian 13 or later) before upgrading. [V]

**Q:** What does the Local Agent Settings applet do?
**A:** Makes the Broker VM a transparent proxy and content cache for agents and XDR Collectors; no TLS decryption; hides agent IP. [V]

**Q:** What shippers do XDR Collector profiles use on Windows?
**A:** Filebeat (v8.15 64-bit, v7.17.1 32-bit) and Winlogbeat, plus Settings profiles. [V]

**Q:** In XDR Collector policies, what happens with several matching policies?
**A:** Evaluated top to bottom; the first match wins. No profile means the Default profile. [V]

**Q:** What happens if an XDR Collector installer package is deleted?
**A:** Collectors installed from it can no longer register. [V]

**Q:** HTTP collector endpoint and header?
**A:** POST `https://api-<tenant external URL>/logs/v1/event` with `Authorization: <API_KEY>`. [V]

**Q:** HTTP collector response 413 means?
**A:** Payload too large (10 MiB limit). 401 token/collector issue; 404 URL; 500 format; 429 rate limit (400 req/s). [V]

**Q:** Which CSP scopes exist for AWS?
**A:** Organization, OU, single account. [V]

**Q:** Can CSP onboarding scope be expanded after deployment?
**A:** No. [V]

**Q:** What does Connected mean on a cloud instance?
**A:** Connection is established; it does not mean discovery is complete. [V]

**Q:** After how many days is a pending CSP instance removed?
**A:** 30 days. [V]

**Q:** What is the Cloud Identity Engine dataset and when is it required?
**A:** `pan_dss_raw`; required for Identity Analytics detection rules. [V]

**Q:** Which preset provides ingestion metrics and in what interval?
**A:** `metrics_view` (backed by `metrics_source`), 5-minute aggregates. [V]

**Q:** Can ingestion health issues trigger playbooks?
**A:** No; they are not dispatched into cases. [V]

## Objective 2.2 - Integrations and feeds

**Q:** What are the integration Run modes?
**A:** Always (default) and On Demand (use `using`). [V]

**Q:** Default Issue Fetch Interval?
**A:** 1 minute. [V]

**Q:** How do you avoid a backlog when re-enabling a fetch instance?
**A:** Reset the "last run" timestamp. [V]

**Q:** What does a persistent 401 on an instance usually indicate?
**A:** Invalid credentials, expired tokens or incorrect API settings. [V]

**Q:** How do you fix persistent rate limits on an integration?
**A:** Run the instance on an engine to change the egress source. [V]

**Q:** How must Slack be installed for outbound notifications?
**A:** Through the link in Cortex, not the Slack Marketplace. [V]

**Q:** What must precede a Splunk external application?
**A:** An egress configuration in Cortex Gateway (Flow = Splunk, FQDN only). [V]

**Q:** Which protocols does the Syslog receiver external app support?
**A:** TCP, UDP, TCP+SSL (certificate validated). [V]

**Q:** Which indicator expiration methods exist?
**A:** Indicator Type, Time Interval, Never Expire, When removed from the feed. [V]

**Q:** Which feed determines indicator expiry when several apply?
**A:** The one with the highest reliability. [V]

**Q:** When does a feed-delta job run?
**A:** When an indicator is new, modified or removed; not on the initial fetch. [V]

**Q:** What must a job-triggered playbook end with?
**A:** The `closeInvestigation` built-in command. [V]

**Q:** Which direction does an engine connection go?
**A:** Engine initiates to the tenant over TCP 443. [V]

**Q:** Engine errors "ImportError" or "python executable not found" mean?
**A:** Docker is not used; set `"python.engine.docker": true` in d1.conf and restart `d1`. [V]

## Objective 2.3 - Marketplace

**Q:** Name the four content pack support types.
**A:** Cortex XSIAM-supported, Partner-supported, Developer-supported, Community-supported. [V]

**Q:** What must follow installing or updating a pack?
**A:** Refresh content. [V]

**Q:** How many packs can be installed at once?
**A:** One at a time. [V]

**Q:** What does reverting a pack to an older version delete?
**A:** Items absent from the target version, including detached playbooks and scripts using the pack's other scripts. [V]

**Q:** Which tenant can access Marketplace in a remote repository setup?
**A:** Only the push (dev) tenant. [V]

**Q:** Which content types are not supported by push/pull?
**A:** Dashboards, lists, parsing rules, data model rules, correlation rules. [V]

## Objective 2.4 - Automation workflow

**Q:** Four steps of the development checklist?
**A:** Plan, Build, Customize, Test. [V]

**Q:** Automation rule WHEN and evaluation behaviour?
**A:** Issue is created; rules evaluated in order, first match runs, initial ingestion only. [V]

**Q:** What does Quiet Mode disable?
**A:** Saving inputs/outputs, indicator extraction and task indexing (context data remains). [V]

**Q:** Error handling options for a script task?
**A:** Stop, Continue, Continue on error path; retries on the On Error tab. [V]

**Q:** Where do task errors appear in context?
**A:** `task.id.error`; use `GetErrorsFromEntry`. [V]

**Q:** Ask vs Data collection?
**A:** Ask is a single-question survey (first response wins); Data collection is multi-question. [V]

**Q:** Extend Context best practice first step?
**A:** Run the command with `raw-response=true`. [V]

**Q:** Which dataset for failed playbook runs?
**A:** `playbook_runs`. [V]

**Q:** Why can `playbook_tasks.duration` look huge?
**A:** It includes manual waiting time. [V]

**Q:** Do debugger tasks run for real?
**A:** Yes (for example list changes are real); breakpoints, skips and overrides apply only to your session. [V]

Related: [Knowledge-Check](Knowledge-Check.md) | [Final_Review_Sheet](Final_Review_Sheet.md)
