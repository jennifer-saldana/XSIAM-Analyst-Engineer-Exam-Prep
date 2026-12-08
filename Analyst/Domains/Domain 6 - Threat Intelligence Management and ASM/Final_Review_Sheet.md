# Domain 6 Final Review Sheet: Threat Intelligence Management and ASM (20%)

Tags: **[V]** verified against current Cortex XSIAM docs this session. **[K]** product knowledge, confirm in your tenant.

---

## Top 25 Facts to Memorize

1. **TIM** needs the **XSIAM Premium** license or the **TIM add-on**. **ASM** is in Premium; otherwise needs the **ASM add-on**. [V]
2. Indicators live on the **XSIAM Indicators** page: **Threat Management → Threat Intelligence → Indicators**. [V]
3. Documented import routes: **feed integrations**, **STIX file upload** (button, top right), **manual creation**, **extraction** from text. [V]
4. **Auto-extraction is disabled by default** (enabled on migrated 2.x). Toggle: Settings → Configuration → General → Server Settings → Indicators. [V]
5. **Extraction creates; enrichment adds detail.** `enrichIndicators` does **not** create indicators. [V]
6. Export indicators as **CSV or STIX**. [V]
7. **Expire** = keep but Expired, still searchable. **Delete and exclude** = ignored by the system. [V]
8. Indicator **verdicts**: **Unknown 0, Benign 1, Suspicious 2, Malicious 3**. [V]
9. Verdict comes from the **highest-reliability source**; equal reliability → **worst verdict wins**. [V]
10. Reliability ranking: **Manual A+++ > Reputation script A++ > Third-party enrichment A+ > Feed A–F** (Admiralty matrix; feed reliability set per integration instance). [V]
11. **Tags and multi-select fields keep all values.** [V]
12. A manual verdict survives enrichment; **Unknown + enrich** recalculates (docs somewhat inconsistent, test in lab). [V]
13. **WildFire file verdicts:** Benign, Malware, Grayware, Phishing, Unknown. [K]
14. **Indicator rules** generate **issues** for prevention and detection; they sit in **Threat Management → Detection Rules → Indicator Rules → Add Rule**. [V]
15. **Prevention rule:** file indicators only (SHA256, MD5); agent blocks; Issue Source **XDR Agent**, Action **Prevented (Blocked)**. [V]
16. **Detection rule:** file, **IP**, **domain**; Issue Source **Threat Intelligence**, Action **Detected**. [V]
17. Prevention needs a **Restrictions profile** with **Custom Indicator Prevention Rules = Enabled** (Policy Management → Prevention → Profiles). [V]
18. Rule fixed filters: **Status = Active**, **Preventable/Detectable = True**, prevention **Type = File**. [V]
19. Overlap: **highest severity** rule wins; tie → **earliest created**. [V]
20. **Relationships:** default type **related-to**; auto-created by feeds (**OTX v2, URLhaus**) when **Create relationships** is on; manual, playbook, `CreateIndicatorRelationship`; revocable; viewed in **Quick View → Relationships**. [V]
21. **Asset classes (ASM):** **External Surface** (domains, certificates, services, websites) and **External IP Address Ranges**. [V]
22. **Upload:** types **Domain, IP_Range** only; **≤500** assets; **Pending Review ≤ 5 days**; invalid row **fails whole request**; **Instance Administrator**; certificates/IPv6 cannot be uploaded; single IP = IP_Range. **Removal:** within **24 hours**, CSV **< 2 MB**, also removes subdomains and related alerts/incidents/services; **no price reduction**. [V]
23. **Attack surface threat response center = Emerging Vulnerabilities**: **Posture Management → Vulnerability Management → Emerging Vulnerabilities**; sorted by **Last Policy Update**; shows CVSS/EPSS, threat summary, affected services, remediation guidance; needs ASM add-on and **Attack Surface Rules** permission. [V]
24. **Attack surface rules** are **managed by Cortex**; **most disabled by default**; enable/disable via right-click; **findings within 24 h**; disable does **not** close open issues; severity default Low/Medium/High, **Critical settable not default**, your change **overrides** Cortex updates; issues **inherit** rule severity. Path: **Modules → Attack Surface → Policies → Attack Surface Rules**. [V]
25. **Case grouping** needs **Security or Posture domain AND Medium+ severity** (so a Low ASM issue won't become a case). [V]

---

## Top 10 Exam Traps

1. **Prevention rules for IPs/domains.** Not supported. Files only.
2. **Forgetting the Restrictions profile.** A prevention rule alone blocks nothing.
3. **"Newest verdict wins."** No: reliability, then worst verdict at a tie.
4. **Manual vs feed reliability.** Manual A+++ beats every feed.
5. **Expire ≠ delete ≠ exclude.**
6. **Uploading certificates or IPv6.** Not allowed. Single IP → IP_Range.
7. **One bad CSV row.** Entire request fails; BusinessUnits must match exactly.
8. **Disabling an attack surface rule closes issues.** It doesn't.
9. **Assuming attack surface rules are customer-written or on by default.** Cortex-managed; mostly off.
10. **Mixing verdict vocabularies** (indicator vs WildFire) or **severity vs reliability vs verdict**.

---

## Commonly Confused Concepts

| Pair | Quick distinction |
|---|---|
| Indicator verdict vs WildFire verdict | Unknown/Benign/Suspicious/Malicious vs Benign/Malware/Grayware/Phishing/Unknown [K] |
| Extraction vs enrichment | Create vs add detail |
| Expire vs delete vs exclude | Keep inactive vs remove vs ignore |
| Prevention vs detection indicator rule | Block files vs alert on files/IPs/domains |
| Indicator rule vs IOC rule vs BIOC | TIM-driven artifact rule vs classic artifact rule vs behavior |
| Indicator rule vs attack surface rule | You build, matches threat intel vs Cortex builds, matches your exposure |
| Reliability vs severity vs verdict | Source trust vs issue seriousness vs artifact judgement |
| Relationship vs related issues | Link to other indicators/entities vs issues where it appeared |
| Relationship vs alert grouping | Intel link vs issues combined into a case |
| Asset vs entity vs indicator | Yours vs any actor/object in a detection vs known-bad external item |
| Emerging Vulnerabilities vs attack surface rules | Research/response view vs detection definitions |
| Finding vs issue | Non-actionable state vs actionable item |
| CVSS vs EPSS | Severity vs likelihood of exploitation |
| Upload vs removal | Add seeds (Domain, IP_Range) vs remove (also Certificate) |

---

## Last-Minute Review Notes

* **Two stories:** threat intel (what is bad) and ASM (what you own and what is exposed).
* **Indicator pipeline:** import → verdict (reliability) → rule (severity, filters) → issue or block.
* **"Why wasn't it blocked?"** Check: indicator Active? Verdict matches rule filter? File type? Rule on a Restrictions profile with the setting enabled? Profile assigned by policy?
* **"Why no issues from an ASM rule?"** Is it enabled? Wait up to 24 h. Is a scan match present?
* **"Why no case from an ASM issue?"** Severity must be Medium+ and domain Posture/Security.
* **Menu quick list [V]:**
  * Indicators: Threat Management → Threat Intelligence → Indicators
  * Indicator rules: Threat Management → Detection Rules → Indicator Rules
  * Restrictions profile: Inventory → Endpoints → Policy Management → Prevention → Profiles
  * External assets: Inventory → Assets → All Assets → External Surface
  * IP ranges: Inventory → Assets → Network Configuration → IP Address Ranges → External IP Address Ranges
  * Uploads/removals: Settings → Configurations → Asset Management → Asset Uploads/Removals
  * Emerging Vulnerabilities: Posture Management → Vulnerability Management → Emerging Vulnerabilities
  * Attack surface rules: Modules → Attack Surface → Policies → Attack Surface Rules
* **Naming:** datasheet "alert/incident"; docs "issue/case".
* **Datasheet verb order** for the response center: identify, review, assess, research, remediate. The page reads Identify → Review → Research → Assess → Remediate.

---

## Domain 6 Cheat Sheet (2-3 page cram)

### A. Indicator verdict logic

| Rule | Detail |
|---|---|
| Values | Unknown 0 · Benign 1 · Suspicious 2 · Malicious 3 |
| Winner | Highest reliability source |
| Tie | Worst verdict |
| Reliability order | Manual A+++ → Script A++ → Enrichment A+ → Feed A…F |
| Merged fields | Higher reliability wins; equal → most recent; tags/multi-select keep all |
| Override | Set verdict manually; Unknown + enrich = recalculate |

### B. Indicator rules matrix

| | Prevention | Detection |
|---|---|---|
| Acts | XDR agent | XSIAM tenant search |
| Types | File (SHA256, MD5) | File, IP, Domain |
| Issue Source | XDR Agent | Threat Intelligence |
| Issue Action | Prevented (Blocked) | Detected |
| Extra requirement | Restrictions profile, Custom Indicator Prevention Rules = Enabled | None |
| Fixed filters | Preventable=True, Status=Active, Type=File | Detectable=True, Status=Active |
| Severity | Set in General; sets issue severity | same |
| Overlap | Highest severity; tie → earliest | same |

### C. Indicator management quick table

| Goal | Action |
|---|---|
| Add | Feed, STIX upload, manual, extraction |
| Add detail | Enrich (button, Save & Enrich, `enrichIndicators`) |
| Retire, keep | Expire |
| Remove | Delete |
| Remove and ignore | Delete and exclude (leave "Do not add to exclusion list" unticked) |
| Group | Tags |
| Link | Relationships |
| Export | CSV or STIX |

### D. Relationships

| Item | Detail |
|---|---|
| Default type | related-to |
| Auto | Integration setting "Create relationships" (OTX v2, URLhaus) |
| Manual | Indicator RELATIONSHIPS section / Quick View |
| Other | Playbook; `CreateIndicatorRelationship` |
| View | Issue → indicator → Quick View → Relationships |
| Revoke | Yes |

### E. Asset inventory limits

| Item | Value |
|---|---|
| Upload types | Domain, IP_Range |
| Max per upload | 500 |
| Review time | ≤ 5 days (Pending Review) |
| Removal CSV | < 2 MB; types Domain, IP_Range, Certificate |
| Removal time | Within 24 h |
| Cascade | Subdomains, addresses, related alerts, incidents, services |
| Role | Instance Administrator |
| Not allowed | Certificates, IPv6 upload; re-upload of removed/rejected/previously added |
| Restore | Undo Asset Removal (Removed state) |

### F. ASM at a glance

| Item | Detail |
|---|---|
| License | Premium, or ASM add-on |
| Response center | Emerging Vulnerabilities |
| Page shows | Event list (CVSS, EPSS; sorted by Last Policy Update), threat summary, affected services/software, remediation guidance |
| Access | Attack Surface Rules permission (Detection & Threat Intel) |
| Rules | Cortex-managed; mostly disabled; enable/disable; Low/Medium/High default; Critical settable; issues inherit severity; 24 h to findings; disable doesn't close issues |
| Rule fields | Rule Name, Rule ID, ASM Alert Categories, Description, Estimated Alert Count, Has Remediation Rule, Remediation Guidance, Severity, Status, Modified |
| Case link | Security/Posture + Medium+ only |

### G. Decision tree

```
Need to...
├─ Bring in intel .................. Feed / STIX upload / manual / extraction
├─ Fix a wrong verdict ............. Manual verdict (A+++)
├─ Re-score from sources ........... Unknown, then Enrich
├─ Retire stale intel .............. Expire (or Delete and exclude)
├─ Block a known-bad file .......... Prevention rule + Restrictions profile
├─ Alert on bad IP/domain/file ..... Detection rule
├─ Find related infrastructure ..... Relationships (Quick View)
├─ Add owned domains/IPs ........... Asset Uploads (Domain, IP_Range)
├─ "Are we exposed to CVE X?" ...... Emerging Vulnerabilities
└─ Turn on exposure detections ..... Enable attack surface rules
```

### H. Mnemonics
* **FSM-E:** Feed, STIX, Manual, Extraction.
* **M-S-E-F:** Manual > Script > Enrichment > Feed.
* **U-B-S-M:** 0-1-2-3.
* **PF-DFID:** Prevention = Files; Detection = File, IP, Domain.
* **5-24-500-2:** review days, removal hours, upload max, removal CSV MB.
* **E-S-I:** Enable → Severity inherited → Issues within 24 h.

---

## Documentation sections to search (exact titles)

**Verified to exist [V]:** *Get started with Threat Intel Management*; *Indicator configuration*; *Customize indicator fields and types*; *Indicator management*; *Indicator investigation*; *Indicator verdict*; *Expire an indicator*; *Manage indicator relationships*; *Extract and enrich an indicator*; *Generate issues from indicators using indicator rules for prevention and detection*; *Attack surface management*; *Attack surface assets*; *Emerging Vulnerabilities*; *Attack Surface Management detections*; *Attack surface rules*; *Case grouping*.
Location: **Detect, investigate and respond to threats → Threat management → Threat intel management**, and **→ Attack surface management**.

**Titles seen but not opened [V title only]:** *Create an indicator type*; *Create an indicator field*; *Map custom indicator fields*; *Delete and exclude indicators*; *Externally inferred CVEs*; *Attack Surface Testing*; *Digital Risk Protection*; *Global Lookup*; *ASM enrichment of cloud assets*; *Deploy ASM and Exposure Management enrichment and remediation automation*; *Investigate artifacts and assets*.

**Search yourself [K, not opened]:** WildFire verdicts, hash exceptions, Restrictions profile details, indicator default expiration, STIX/TAXII feed setup, indicator relationship graph/Unit 42 attribution, asset inventory beyond external surface.

---

> **Honest limits:** I could not confirm WildFire verdict categories, hash exceptions, default expiration values, retroactive matching of indicator rules, a relationship graph, or how ASM issues are assigned to the Posture domain. All are tagged [K]. The documentation is also inconsistent about "Unknown" verdict behavior; verify in a lab.
