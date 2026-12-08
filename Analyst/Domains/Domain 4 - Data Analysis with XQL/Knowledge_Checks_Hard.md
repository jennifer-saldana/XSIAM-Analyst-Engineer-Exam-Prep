# Domain 4 Knowledge Checks: Hard (10)

Scenario-based, multi-concept, original practice items (not official). Tags: **[V]** verified against current Cortex docs; **[K]** product knowledge to confirm in your tenant. Answer positions are varied. Where an item depends on [K] behaviour I say so.

---

### H1. Why the aggregate returns nothing useful
```
dataset = xdr_data
| filter event_type = ENUM.PROCESS
| comp count() as n by agent_hostname
| fields agent_hostname, action_process_image_name, n
```
The analyst expected a count per host and process name but the process-name column is empty/missing. What happened?

A. `fields` cannot follow `comp`
B. `comp` collapsed the rows to only the group-by field and the aggregate, so `action_process_image_name` no longer exists
C. The `event_type` filter removed the column
D. `xdr_data` has no process field

**Correct answer: B** [K]
**Explanation:** After `comp`, only `agent_hostname` and `n` remain. To keep the process name, group by both: `comp count() as n by agent_hostname, action_process_image_name`.
* **A:** `fields` can follow `comp`; it just can't select what no longer exists.
* **C:** `filter` removes rows, not columns.
* **D:** the field exists in the schema [K].
**Related objectives:** 4.3, 4.4.1.
**Review:** column behaviour per stage (file 03 table).

---

### H2. XDM, vendor and acceleration together
A SOC runs 30-day hunts over a busy firewall dataset using `datamodel dataset in (fw_raw)`. They enable accelerated modeling on `fw_raw` today and expect the hunt to speed up immediately, then also plan to reuse the same logic as a **correlation rule**. Which conclusions are correct?

A. The first run will be accelerated for 30 days and correlation rules support acceleration
B. Acceleration only helps queries on `xdr_data`
C. The hunt will only be accelerated when acceleration covers the entire requested timeframe and the query includes `config modeling_mode = accelerated`; correlation rules are not supported for acceleration
D. Accelerated mode is on by default; no config line is needed

**Correct answer: C** [V]
* **A:** acceleration needs to span the whole timeframe; correlation rules unsupported.
* **B:** works for mapped datasets; `xdr_data` has a restricted field list for acceleration but the statement is overbroad.
* **D:** default is on-read.
**Related objectives:** 4.1, 4.2, 1.4.1.
**Review:** *Accelerated Cortex Data Modeling*.

---

### H3. Choose the right tool: alert vs report
A threat hunter wants (1) a weekly list of newly created local administrators for a report, and (2) an **alert** the moment a service account logs on interactively. Which pairing is correct?

A. Both as scheduled queries
B. Both as Query Library entries
C. (1) correlation rule, (2) scheduled query
D. (1) scheduled query, (2) correlation rule

**Correct answer: D** [V Save-as paths; behaviour K]
**Explanation:** Scheduled queries run recurring XQL but don't create alerts. Correlation rules are scheduled XQL that generate alerts.
* **A:** (2) would never alert. **B:** library entries do nothing on their own. **C:** reversed.
**Related objectives:** 4.5.3, 1.4.1.
**Review:** scheduled vs correlation comparison table (file 02).

---

### H4. A saved lookup that keeps vanishing
A nightly scheduled query ends with `| target type=lookup vip_users`. The next morning the lookup contains only last night's rows, not accumulated history. The analyst wanted history preserved. What is the fix?

A. Add `append=true`: `target type=lookup append=true vip_users`
B. Move `target` to the first stage
C. Convert it to a correlation rule
D. Change `type=lookup` to `type=snapshot`

**Correct answer: A** [V]
* **B:** `target` must be last. **C:** irrelevant. **D:** valid types are `dataset` or `lookup`.
**Related objectives:** 4.3, 4.5.3, 4.4.3.
**Review:** *target* stage; lookup size limits (50 MB / 30 MB upload).

---

### H5. Operator selection
Find outbound connections from endpoints to any address in `192.168.0.0/16` **or** `10.0.0.0/8`, **excluding** ports 80 and 443. Which filter is correct?

A. `filter action_remote_ip ~= "192.168.0.0/16" and action_remote_port not in (80,443)`
B. `filter action_remote_ip contains "192.168" and action_remote_port != 80,443`
C. `filter action_remote_ip incidr "192.168.0.0/16, 10.0.0.0/8" and action_remote_port not in (80,443)`
D. `filter action_remote_ip in ("192.168.0.0/16","10.0.0.0/8")`

**Correct answer: C** [V: incidr accepts multiple comma-separated CIDRs combined with OR; `not in (...)`]
* **A:** `~=` is regex, and a CIDR string isn't a regex pattern for IPs.
* **B:** `contains` is substring (would match odd addresses) and `!= 80,443` is invalid syntax.
* **D:** `in` does literal matching, not CIDR.
**Related objectives:** 4.3, 4.4.1.
**Review:** *Supported operators*.

---

### H6. Why did the wildcard XDM query hurt?
An engineer uses `datamodel dataset = *` for a daily hunt. It is slow and returns noise from unrelated sources. What does the documentation recommend?

A. Switch to `dataset = xdr_data` always
B. Add `limit 10`
C. Use a preset instead
D. Target specific datasets with `datamodel dataset in (<dataset name>)`

**Correct answer: D** [V]
* **A:** loses cross-vendor normalisation. **B:** limits output, not scan scope. **C:** presets are different curated views.
**Related objectives:** 4.2, 4.3.
**Review:** *Create XQL query*.

---

### H7. Stitching vs grouping reasoning (cross-domain)
A hunter queries `preset = network_story` and sees one row per stitched network story. A colleague says "the preset grouped these alerts into an incident." What is wrong with this statement?

A. Nothing; presets perform alert grouping
B. `network_story` only works in Domain 6
C. Grouping and presets are both identical to correlation rules
D. Presets such as `network_story` **stitch events and logs into a common schema** (data stitching); alert grouping is a different process that combines alerts into incidents

**Correct answer: D** [V for preset description; grouping definition from Domain 1/2]
* **A:** confuses the two processes. **B:** wrong domain. **C:** correlation rules are scheduled XQL detections.
**Related objectives:** 4.4.3, 2.7.
**Review:** *Datasets and presets*; *Case grouping*.

---

### H8. Debugging an empty result
```
dataset = xdr_data
| filter action_process_image_name = "PowerShell.exe"
| limit 20
```
Time picker is correct, data exists, and the process shows as `powershell.exe` in other results. What is the most likely cause?

A. `limit` must come first
B. `xdr_data` can't store process names
C. The comparison is case-sensitive; normalise with `lowercase()` or use case-insensitive config
D. The query needs a `target` stage

**Correct answer: C** [K; docs example uses `lowercase()` [V] and do not state case rules [V]]
**Flag:** the case-sensitivity default is [K]; confirm in your tenant. The doc's own `lowercase()` example is consistent with it.
* **A:** order doesn't cause this. **B:** untrue. **D:** `target` saves results; it doesn't enable matching.
**Related objectives:** 4.3, 4.4.1.
**Review:** *Supported operators* (lowercase example); `config case_sensitive` [K].

---

### H9. Library governance
A junior analyst saves a query named "Suspicious PowerShell" but it errors. A senior analyst wants to adapt a Palo Alto Networks system query and also remove an old query a departed colleague owned. Which statements are correct?

A. The name must be unique across private and shared lists; system queries can't be deleted (use Save as new); only owners can delete, though an admin can change the owner first
B. System queries can be deleted by anyone with the Editor role
C. Names only need to be unique per user
D. Any user with View access can delete a shared query

**Correct answer: A** [V]
* **B:** PANW system queries cannot be deleted. **C:** unique across all lists. **D:** only owners delete/unshare.
**Related objectives:** 4.5.1.
**Review:** *Manage your query library*.

---

### H10. Pipeline reasoning end to end
```
datamodel dataset in (okta_raw, vpn_raw)
| filter xdm.source.user.username = "jdoe"
| alter ip = xdm.source.ipv4
| comp count() as logons by ip, _product
| sort desc logons
| target type=dataset jdoe_logons
```
Which statement is **correct**?

A. It runs on `xdr_data` by default because there is no `dataset =` line
B. `target` is in the wrong place; it must come first
C. It can only return one row
D. It queries two normalised sources for one user, counts logons per source IP and product, ranks them, and saves the result as a dataset that can later be queried with `dataset = jdoe_logons`

**Correct answer: D** [V for target, datamodel pattern; `xdm.source.user.username` [K]]
* **A:** the first line is a `datamodel` source, not a default. **B:** `target` must be **last**, as it is. **C:** `comp ... by` returns one row per group.
**Flag:** `xdm.source.user.username` and the dataset names are illustrative [K].
**Related objectives:** 4.1, 4.2, 4.3, 4.4.3.
**Review:** *target* stage; XDM schema Fields.

---

## Hard-set scoring guide
* **9-10:** ready for Domain 4.
* **6-8:** reread the stage behaviour table and the XDM vs dataset section.
* **≤5:** redo Easy/Medium, then re-run worked queries in a lab.
