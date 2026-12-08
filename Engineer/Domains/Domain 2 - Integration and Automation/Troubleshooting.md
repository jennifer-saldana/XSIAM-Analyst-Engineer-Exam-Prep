[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Troubleshooting - Domain 2

**Docs snapshot: fetched 2026-12-08.** Format: symptom, likely causes, checks (UI, XQL, CLI), fix, prevention. [V] = read in a fetched page; [K] = confirm in your tenant. Queries are collected in [XQL-Examples](XQL-Examples.md).

## Decision tree: where do I start?

```mermaid
flowchart TD
  S["Problem reported"] --> A{"Which area?"}
  A -->|"No or late data"| D1{"Collector connected?"}
  D1 -->|"No"| D2["Check APPS dot, Last communication, instance status, collection_auditing"]
  D1 -->|"Yes"| D3{"Rows in dataset?"}
  D3 -->|"No"| D4["Check vendor/product, format, Source Network order, firewall rules"]
  D3 -->|"Yes but old"| D5["Check data_freshness metrics and _insert_time minus _time"]
  A -->|"Integration or feed"| I1{"Instance Test passes?"}
  I1 -->|"No, 401"| I2["Credentials, token expiry, API settings, debug log"]
  I1 -->|"No, rate limit or network"| I3["Run on engine, check Docker on engine"]
  I1 -->|"Yes"| I4["Check fetch interval, last run, classifier, correlation rule"]
  A -->|"Content pack"| M1["Check Refresh content, dependencies, version history, push/pull role"]
  A -->|"Playbook"| P1{"Did a run start?"}
  P1 -->|"No"| P2["Check rule order, severity, enabled flag, permissions, job owner"]
  P1 -->|"Yes, failed"| P3["playbook_runs failed, then playbook_tasks errors"]
  P1 -->|"Yes, slow"| P4["playbook_tasks duration vs net_duration, scripts_and_commands_metrics"]
```

---

## T-2.1 Data source onboarding

### T-2.1 Syslog and HTTP symptoms

| Symptom | Likely causes | Checks | Fix | Prevention |
|---|---|---|---|---|
| Syslog applet shows no logs; received greater than sent | Connectivity from broker to tenant | APPS dot, Metrics tab (received vs sent), `collection_auditing` [V] | Fix broker egress or proxy; check Broker VM status | Health correlation rule on `metrics_view` [V] |
| Messages cut off | UDP limit 4 KB [V] | Compare message length in raw dataset | Move to TCP; octet framing for large messages [V] | Choose protocol from message size |
| Large TCP messages missing and connections closing | Newline framing limit 64 KB: oversized messages dropped, connection closes [V] | Sender log; collector metrics | Use TCP with octet framing [V] | Document sender framing |
| Vendor/product shows "unknown" | CEF/LEEF log row lacks values and collector blank [V] | Query dataset names | Set Vendor/Product on the collector or fix sender format [V] | Standardise templates |
| Wrong rule applied to a source | Overlapping Source Network rows evaluated in order [V] | Review row order | Drag rows to correct order [V] | Keep specific rules above generic |
| Cannot use chosen port | Reserved port list [V] | Compare against list | Pick another port; port/protocol cannot be edited, so recreate [V] | Plan ports early |
| HTTP 401 | Wrong token, or collector deleted or disabled [V] | Collector state in Data Sources & Integrations | Use the correct token; re-enable | Store tokens in a vault |
| HTTP 404 | Wrong URL [V] | Compare with the documented path `/logs/v1/event` on the `api-` host | Correct URL | Template the URL |
| HTTP 413 | Body over 10 MiB [V] | Batch size | Split batches (1 MiB recommended) [V] | Cap batch size |
| HTTP 500 | Wrong log format [V] | Format selected vs payload | Match format to payload | Validate sample payloads |
| HTTP 429 | 400 requests/s per customer per endpoint [V] | Sender rate | Batch records, back off | Rate-limit the sender |

### T-2.1 No data from collector (endpoint)

| Symptom | Likely causes | Checks | Fix | Prevention |
|---|---|---|---|---|
| XDR Collector registered but no events | No fileset enabled; gzip files; events over 5 MB [V] | Profile settings | Enable at least one fileset; avoid gzip; split events | Profile review |
| Collector cannot register | Installer package deleted [V] | Installers list | Create a new package and reinstall | Do not delete packages in use |
| Wrong profile applied | Policy order: first match wins [V] | Policies list | Reorder policies | Specific policies first |
| Collector needs to move to another server | Not supported [V] | n/a | Uninstall and reinstall | Plan server mapping |
| Windows events missing detections | Security collector removed from WEC [V] | WEC config | Restore to Default [V] | Do not delete defaults |
| WEC no events | DNS FQDN missing, certificate not installed on WEF servers, WinRM not automatic, Network Service not in Event Log Readers, audit policy off [V] | Windows server checks | Fix each prerequisite | Use the setup checklist |
| WEC certificate warning | Expiry within 30 days [V] | Daily notification | Renew certificate per the renewal procedure [V] | Calendar renewal |
| NetFlow missing exporter | First match wins and no "Any" rule [V] | Rule list | Add Any rule or specific exporter | Keep an Any rule if desired |

### T-2.1 Cloud instance errors

| Symptom | Likely causes | Checks | Fix | Prevention |
|---|---|---|---|---|
| Instance stays Pending | Template not applied; 30-day expiry [V] | Cloud Instances page | Apply template within 30 days | Track pending instances |
| Connected but no assets | Discovery not complete [V] | Wait; re-check later | Wait; review capabilities | Set expectations |
| Need more accounts | Scope cannot be expanded after deployment [V] | Wizard scope | Create new instance with broader scope | Choose scope carefully |
| Exclusions did not remove roles | AWS StackSet still deploys roles [V] | `DeploymentTargetOUs` | Limit target OUs | Use parameter at deployment |
| Statuses Warning or Error | Statuses are Connected, Warning, Error, Disabled [V] | Troubleshoot errors on cloud instances page | Resolve per message [K] | Alerts on status |

### T-2.1 Identity symptoms

| Symptom | Likely causes | Checks | Fix | Prevention |
|---|---|---|---|---|
| CIE no data | Region mismatch; not waited 10 minutes [V] | CIE page; `pan_dss_raw` | Align region; wait | Pre-check region |
| Identity Analytics rules not firing | CIE not enabled (required) [V] | CIE status | Enable CIE | Treat as a prerequisite |
| Okta data via deprecated collector | Standard collector deprecated [V] | Data source list | Move to connector or content pack | Plan migration |
| Entra connector fails | Missing app registration values or plan [V] | Tenant ID, Client ID, Client Secret; Entra plan | Correct values, ensure P1 or Business Premium | Document the app |

### T-2.1 Lag vs loss

| Symptom | Likely causes | Checks | Fix | Prevention |
|---|---|---|---|---|
| Alerts "late" | Ingestion delay, clock drift, buffering [V] | `data_freshness_*`, latency query | Fix source time or buffering | Freshness alert [K] |
| Gap in data | Real loss vs lag undistinguished by the monitor [V] | Compare `_time` vs `_insert_time`; sender logs | Resend or fix source | Source-side monitoring |
| No health issue playbook | Health issues are not dispatched into cases [V] | n/a | Use scheduled queries or notifications instead [K] | Design alternative |
| Metrics empty | Cortex - Analytics not enabled [V] | Settings | Enable it | Prerequisite check |

---

## T-2.2 Integrations, feeds, messaging, engines

| Symptom | Likely causes | Checks | Fix | Prevention |
|---|---|---|---|---|
| Instance Test fails 401 | Invalid credentials, expired tokens, incorrect API settings [V] | Test, "Run Test & Download Debug Log", Troubleshooting Instances dashboard | Correct credentials and settings; enable verbose logging | Rotate credentials with a calendar |
| Persistent rate limiting | Shared egress | Debug log | Run the instance on an engine [V] | Plan engine for noisy APIs |
| Re-enabled instance floods issues | "Last run" remembered [V] | Instance config | Reset the "last run" timestamp before re-enabling [V] | Document runbook |
| Fetched events produce no issues | Needs correlation rule, classifier or mapper [V] | Dataset such as `servicenow_v2_generic_alert_raw` (example) | Create or enable the rule | Install the pack's rule |
| Credentials not selectable | Credentials permission None: "Credentials are locked by admin" [V] | Role | Grant at least View | RBAC design |
| Splunk Verify fails | Egress not configured in Cortex Gateway [V] | Gateway Egress Configurations | Add path, Flow = Splunk, FQDN only [V] | Prerequisite checklist |
| Splunk egress rejected | Entered scheme, port or path [V] | Path value | FQDN only | Use template |
| Slack not working | Installed from Slack Marketplace rather than Cortex link [V] | Install source | Reinstall via Cortex link | Document |
| Syslog receiver cert errors | TCP+SSL validates the certificate [V] | Receiver cert | Provide valid cert/CA | Cert lifecycle |
| Syslog receiver unreachable | Receiver does not allow forwarding IPs [V] | Documented regional IP list | Allow-list the IPs | Firewall change |
| Feed delta job never runs | Initial fetch does not trigger; no change [V] | Job history, feed | Reset last seen [V] | Test with a change |
| Job stuck "Running" | Playbook lacks `closeInvestigation` [V] | Playbook | Add it [V] | Template |
| Job failed after user left | Job owner removed [V] | Job owner | Reassign [K] | Service accounts [K] |
| Feed indicators expire unexpectedly | Highest-reliability feed determines expiry; disabling reverts to indicator type [V] | Feed settings | Adjust reliability or method | Document policy |
| Engine "Broken Pipe", "ImportError", "Invalid syntax", "python executable not found" | Docker not used [V] | `systemctl status docker`, `docker run hello-world` | Add `"python.engine.docker": true` to `/usr/local/demisto/d1.conf`, restart `d1` [V] | Standard engine build |
| Engine "Permission denied" on Docker socket | User `demisto` not in docker group [V] | Group membership | Add to group | Build script |
| Local d1.conf edits disappear | Server-managed config overwrites [V] | Config | Set in the tenant | Manage centrally |
| Long-running integration unstable in LB group | Not recommended [V] | Run on | Use a single engine | Design rule |
| 502 retried causes duplicates | 502 can create duplicates [V] | Retry logic | Retry 503 only; 400 means disabled [V] | Retry policy |

---

## T-2.3 Marketplace

| Symptom | Likely causes | Checks | Fix | Prevention |
|---|---|---|---|---|
| Installed pack content not visible | Refresh content not run; Marketplace refresh about 2 hours [V] | Installed packs | Refresh content | Procedure |
| Cannot install on tenant | Pull tenant cannot download or install [V] | Tenant role | Install on push (dev) tenant | Know roles |
| Dependent pack unexpectedly updates | Dependents update with the pack [V] | Dependencies | Plan windows | Test in dev |
| Custom playbook lost after revert | Items absent from target version deleted, including detached [V] | Version history | Restore from repository or export [K] | Back up custom content |
| Customisations overwritten | Reattach overwrites [V] | Playbook state | Re-apply from backup | Duplicate instead |
| Pack deleted, customisations gone | Delete removes all and cannot be restored [V] | n/a | Rebuild from repo | Push to repository first |
| Git branch error on enabling tenant | Branch not empty [V] | Branch | Use an empty branch or overwrite tenant from repo [V] | Branch hygiene |
| Version history lost | Switching repository types [V] | Selection | Select "Existing content on your tenant" [V] | Procedure |
| Dashboards or correlation rules missing in prod | Not supported by push/pull [V] | Content list | Export and import separately [V] | Checklist |
| Behaviour changed mid-run | Update changed an integration command before task ran [V] | Pack version | Update in maintenance windows | Test |

---

## T-2.4 Automation

### T-2.4 Playbook did not run

| Cause | Check | Fix |
|---|---|---|
| Rule evaluated in order; earlier rule matched first [V] | Rules list | Reorder |
| Severity not eligible (Medium+ plus Low Analytics/ABIOC tagged Identity or Cloud) [V] | Issue severity and type | Adjust conditions |
| Rule fires on initial ingestion only [V] | Issue timeline | Run manually or use a job |
| Playbook disabled [V] | Playbook state | Enable |
| Rule owner lacks Viewer access to the playbook [V] | Permissions | Grant access |
| Autonomous playbook cannot be edited [V] | n/a | Treat as read-only |

### T-2.4 Task failures

| Symptom | Checks | Fix |
|---|---|---|
| Task failed | Work Plan, `task.id.error` in context [V] | Use error handling: Stop, Continue, error path; retries [V] |
| AI prompt 504 `DEADLINE_EXCEEDED` | Advanced tab timeout (10 s default) [V] | Raise Execution timeout (seconds) [V] |
| Email data collection errors not retried | Retries do not cover them [V] | Add checks and resend logic [K] |
| Task skipped | `skipped_cause_silent`, `skipped_because_missing_content` [V] | Restore content or dependencies |
| Sub-playbook ran once with whole array | No loop configured [V] | Configure For each input or Built-in loop |
| Loop never ends | Exit when or Max iterations (default 100) [V] | Set conditions |
| Exclusion Center blocked | Policy tab on the task [V] | Review the policy; `override-policy` only with justification and audit [V] |

### T-2.4 Empty values

| Symptom | Checks | Fix |
|---|---|---|
| Input empty | Debugger context; run command with `raw-response=true` [V] | Correct context path; Extend Context |
| Filter returns nothing | Case, operator (`in` vs `equals`) [V] | Use `ignore-case` and `in` |
| Race condition on shared key | Parallel Set tasks [V] | Serialise |
| List value missing | List name/permission (read needs Scripts View) [V] | Fix permission |

### T-2.4 Slow or failed runs

| Symptom | Query / check | Interpretation |
|---|---|---|
| Failed runs | `playbook_runs` with `playbook_status = "failed"` [V] | Then inspect `playbook_tasks` for that `entity_id` [K for join] |
| Slow playbooks | `playbook_runs` average of `run_time` by `playbook_name` [V] | Unit caveat: confirm in tenant [K] |
| Slow tasks | `playbook_tasks` `duration` by `task_name` [V] | `duration` includes manual waits |
| Script/command errors | `scripts_and_commands_metrics` `is_error` [V] | Group by `name`, `brand`, `instance` |
| One case slow | `!getInvPlaybookMetaData incidentId=<id> minSize=<n>` [V] | Large context objects |
| Cannot find test run | Datasets exclude Playground and debug-mode runs [V] | Test in production-like run |

Related: [Configuration-Tasks](Configuration-Tasks.md) | [Study-Guide](Study-Guide.md) | [Domain 4](../Domain%204%20-%20Maintenance%20and%20Troubleshooting/Domain-Overview.md)
