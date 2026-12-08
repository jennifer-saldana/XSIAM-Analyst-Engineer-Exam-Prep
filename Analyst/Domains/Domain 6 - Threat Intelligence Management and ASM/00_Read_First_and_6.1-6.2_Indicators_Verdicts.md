# Palo Alto Networks Certified XSIAM Analyst: Study Guide
# DOMAIN 6: Threat Intelligence Management and ASM (20%)

> **Written for:** a candidate with limited XSIAM experience preparing for the exam in about one week. Domain 6 is tied with Domain 2 as the **heaviest domain (20%)**, so give it real study time.
> Blueprint source: *XSIAM Analyst Datasheet, August 2025*, objectives 6.1 to 6.8.

---

## 0. READ THIS FIRST

### 0.1 File map

| File | Content |
|---|---|
| `00_Read_First_and_6.1-6.2...` | Orientation, source confidence, **6.1** import/manage indicators, **6.2** artifacts, verdicts, reputations, impact |
| `01_6.3-6.5_Indicator_Rules_Verdict_Mgmt_Relationships.md` | **6.3** indicator rules, **6.4** verdict management, **6.5** indicator relationships |
| `02_6.6-6.8_Asset_Inventory_and_ASM.md` | **6.6** asset inventory, **6.7** attack surface threat response center, **6.8** attack surface rules |
| `Knowledge_Checks_Easy_Medium.md` | 10 easy + 10 medium questions |
| `Knowledge_Checks_Hard.md` | 10 hard scenario questions |
| `Final_Review_Sheet.md` | Top 25 facts, top 10 traps, confused concepts, cram sheet |

### 0.2 Source confidence: what was verified and what was not

Tags used throughout:
* **[V] Verified.** Checked against the current Cortex XSIAM documentation (cortex-docs.paloaltonetworks.com) while writing this guide.
* **[K] Product knowledge.** From my general knowledge of Cortex XSIAM, Cortex XDR and Cortex XSOAR. I could **not** load the page this session. Treat it as "probably right, confirm in your tenant or the docs."

**Pages verified this session [V]:**
* *Threat Intel Management* (section index) and *Get started with Threat Intel Management*
* *Indicator configuration*, *Customize indicator fields and types*
* *Indicator management*, *Indicator investigation*
* *Indicator verdict*, *Expire an indicator*, *Manage indicator relationships*, *Extract and enrich an indicator*
* *Generate issues from indicators using indicator rules for prevention and detection*
* *Attack surface management* (section index), *Attack surface assets*, *Emerging Vulnerabilities*, *Attack Surface Management detections*, *Attack surface rules*
* *Case grouping* (Posture domain statement)

**Not verified [K]:** WildFire verdict categories, hash exceptions and file-verdict override in the endpoint area, indicator default expiration values, the exact list of indicator types and fields, indicator relationship graph visuals and Unit 42 attribution details, asset inventory pages other than the external-surface page, and the exact way ASM issues become cases.

> **Important wording note.** The same word means different things in different places. The **indicator verdict** in Threat Intel Management uses **Unknown, Benign, Suspicious, Malicious** [V]. The **WildFire verdict** on a *file* uses **Benign, Malware, Grayware, Phishing, Unknown** [K]. Your prompt used "Good/Bad" for reputation. That is Cortex XSOAR's older wording. Exam answers are more likely to use Benign/Suspicious/Malicious. If you see Good/Bad, read it as Benign/Malicious.

### 0.3 Names changed here too

The datasheet says "alert" and "incident". The current docs say **issue** and **case** [V]. Indicator rules now "generate issues" [V]. The same applies to Domain 6: treat issue = alert.

### 0.4 The big picture of Domain 6

Domain 6 is really **two stories** joined by one idea: *know what is bad, and know what you own.*

```
 STORY 1: THREAT INTELLIGENCE (6.1 to 6.5)                         STORY 2: ATTACK SURFACE (6.6 to 6.8)
 ───────────────────────────────────────                          ───────────────────────────────────
  Sources                Indicator store          Use it           What you own          Find risk           Act
 ┌────────────┐        ┌────────────────┐     ┌──────────────┐   ┌──────────────┐   ┌──────────────┐  ┌──────────┐
 │ Feeds      │ ─────► │ XSIAM          │ ──► │ Indicator    │   │ Asset        │   │ Attack       │  │ Issues   │
 │ STIX upload│        │ Indicators     │     │ rules:       │   │ inventory    │ ─►│ surface      │─►│ (posture)│
 │ Manual     │        │ (verdict,      │     │ Prevention   │   │ (external    │   │ rules +      │  │ Emerging │
 │ Enrichment │        │ reliability,   │     │ Detection    │   │ surface,     │   │ Emerging     │  │ Vulner-  │
 │ Unit 42    │        │ expiration,    │     │ → issues     │   │ IP ranges)   │   │ Vulnerabili- │  │ abilities│
 └────────────┘        │ relationships) │     └──────────────┘   └──────────────┘   │ ties (ASRC)  │  │ response │
                       └────────────────┘                                            └──────────────┘  └──────────┘
```

**Story 1** answers: *"Is this thing known to be bad, how sure are we, and what do we do when we see it?"*
**Story 2** answers: *"What of ours is exposed to the internet, which new global threats affect us, and what should we fix first?"*

### 0.5 Licensing facts worth knowing [V]
* **Threat Intel Management (TIM)** requires a *Cortex XSIAM Premium license* or another XSIAM license with the *TIM add-on*.
* **Attack Surface Management (ASM)** is included in *Cortex XSIAM Premium*. Other XSIAM licenses need the *ASM add-on*. **Emerging Vulnerabilities** also requires the ASM add-on.
A question that says "the Emerging Vulnerabilities page is missing from the menu" is probably testing licensing.

---

# 6.1 Import and manage indicators

## 6.1.1 Overview

### What it is
An **indicator** is a single piece of threat intelligence stored in XSIAM: a file hash, IP address, domain, URL, email address, and so on, together with metadata about it: **verdict**, **source**, **reliability**, **expiration**, **tags**, **relationships**, and **comments**. The indicators live in one central table, the **XSIAM Indicators** page [V].

**Importing** means getting indicators into that table. **Managing** means keeping them accurate over time: editing, enriching, expiring, deleting, excluding, tagging and exporting them.

### Why it exists
Threat intel is only useful if it is **central, scored and current**. Without TIM, an analyst copies a hash from a PDF into a spreadsheet. With TIM, the hash arrives from a feed, is scored, is matched against your data by rules, and expires when it stops being useful.

### Why analysts use it
* **Operationalise intelligence:** feed, report, or incident finding → detection and prevention in minutes.
* **Triage faster:** open an issue, click an indicator, and see its verdict, reliability, related indicators and related issues in one pane.
* **Reduce false positives:** expire stale indicators and exclude known-good ones.

### Real-world importance
A SOC that imports ten feeds without managing them drowns in false positives: old IPs now belong to a cloud provider, and a CDN domain was once abused. Managing indicators (expiration, exclusion, reliability) is what separates a useful TIM program from a noisy one. TIM "utilizes Unit 42 Intel" [V] to enhance investigations.

## 6.1.2 Technical Deep Dive

### How indicators get in (import methods)

| Method | How | Verified? |
|---|---|---|
| **Feed integrations** | A configured feed integration pulls indicators on a schedule into the indicators table. | [V] "Indicators are added to the indicators table from feed integrations." |
| **STIX file upload** | Click the **upload button (top right)** of the XSIAM Indicators page and upload a STIX file. | [V] |
| **Manual creation** | Create a single indicator in the system; after choosing the type you can add custom field data. | [V] |
| **Extraction from issues / War Room** | Extraction finds indicators in text (War Room entries, issue context) and creates them. Automatic extraction and enrichment is **disabled by default** (enabled on migrated 2.x systems). | [V] |
| **CSV upload** | Bulk upload of values in a file. | [K] (the verified page mentions STIX upload; CSV is commonly supported) |
| **Playbooks / commands** | `!setIndicator` / `!setIndicators`, `!extractIndicators`, `CreateIndicatorRelationship` | [V] (commands named on pages) |
| **API** | Programmatic indicator creation through the public API | [K] |
| **TAXII feeds** | Feed integrations that pull STIX content from TAXII servers | [K] |

> **Exam tip:** the verified, documented import answers are **feed integrations**, **STIX file upload**, and **manual creation**. If an answer choice lists those, they are safe.

### Extraction vs enrichment [V]

| | **Extraction** | **Enrichment** |
|---|---|---|
| What it does | **Finds** indicators in text and **creates** them | **Adds detail** to an indicator that already exists |
| Example | Pull IPs and hashes out of a War Room note | Add WHOIS data to a domain |
| Tools | `!extractIndicators`; automatic extraction setting | Reputation commands (`!ip`, `!domain`), **Enrich indicator** button, `enrichIndicators` |
| Default | Automatic extraction **disabled** by default | Needs a configured, enabled reputation integration (such as VirusTotal, IPinfo) |
| Privacy tip | Use `auto-extract=none` when returning internal/private data you do not want sent to third-party services | |

Where is the toggle? **Settings → Configuration → General → Server Settings → Indicators** section (requires the TIM add-on) [V].
Detail that trips people up: `enrichIndicators` **does not create new indicators** and large batches can degrade performance [V].

### Indicator types and fields

* XSIAM ships with **out-of-the-box indicator types and fields**, and you can **edit them or create new ones**. Customising a type covers the **relevant fields**, the **scripts to run**, and the **reputation command** for the type [V].
* **Custom fields** add detail to classify threats. After creating a field you **map it to context data**, **add it to an indicator type**, and **display it in an indicator layout** [V].
* Typical built-in types: **File (SHA256, SHA1, MD5), IP, Domain, URL, Email, CVE, Account, Registry key**, and others [K]. For rules, the supported ones are narrower (see 6.3).

**Typical indicator fields** [K unless noted]: value, type, **verdict** [V], source/feed [V], **reliability** [V], **expiration** [V], tags [V], comments [V], first/last seen, related issues [V], relationships [V]. **TLP** is commonly carried as a tag or field from feeds [K].

### Managing indicators

| Action | What it does | Verified? |
|---|---|---|
| **Edit / bulk edit** | Change one or many indicators | [V] |
| **Save & Enrich** | Save, then update from enrichment sources and calculate verdict (useful when Verdict was left blank) | [V] |
| **Expire** | Mark Expired but keep it (still searchable) | [V] |
| **Delete** | Remove it | [V] |
| **Delete and exclude** | Remove and put on an **exclusion list**, so it is **ignored** and not recreated or used in automated flows. Tick *Do not add to exclusion list* to only delete. | [V] |
| **Tags** | Add or remove tags to classify threats, such as marking malware indicators tied to ransomware | [V] |
| **Comments / Community notes** | Analyst notes on the indicator | [V] |
| **Export** | Selected indicators to **CSV or STIX** | [V] |

### Architecture and dependencies
* **Indicators store** → read by **indicator rules** (6.3) → generate **issues**.
* **Enrichment integrations** (VirusTotal, IPinfo, AlienVault OTX v2, URLhaus and similar) feed verdicts and relationships [V].
* **Playbooks** (Domain 3) call reputation commands and set indicators automatically.
* **Issues and cases** (Domain 2) show indicators in the context data and Quick View.

## 6.1.3 SOC Workflow Examples

### Example A: Vendor advisory with a STIX bundle
1. The CTI analyst receives a STIX file from an ISAC.
2. They open **Threat Management → Threat Intelligence → Indicators** and use the **upload button** to import it.
3. They filter the table by source and **tag** the batch (for example `ransomware-x`).
4. They verify the **verdict** values and set manually-reviewed items to Malicious.
5. They create a detection indicator rule (6.3) that targets the tag.
6. Result: any endpoint or network telemetry match generates an issue with source *Threat Intelligence*.

### Example B: Indicator discovered in an investigation
1. During a case, the analyst finds a C2 domain in the process command line.
2. They add it as an indicator manually, set the verdict to **Malicious** (a manual verdict has the highest reliability, see 6.2), add a comment citing the case, and link a relationship to the malware sample.
3. Other hosts that contact the domain will now alert if a detection rule covers it.

### Example C: Stale indicator causing noise
1. A detection rule fires for an IP indicator on a vendor's cloud address that was malicious months ago.
2. The analyst opens the indicator, sees the feed's reliability is only C, and the IP is now a shared hosting range.
3. They **expire** the indicator (keeps history) and open a ticket to the feed owner. For a permanent false positive they would **delete and exclude** it.

### Example D: Privacy-safe extraction
1. An analyst pastes an internal host log into a War Room.
2. Auto-extraction is configured. To avoid sending internal hostnames to VirusTotal, they run the command with `auto-extract=none`.

## 6.1.4 Cortex XSIAM Navigation

| Task | Path |
|---|---|
| Indicators list | **Threat Management → Threat Intelligence → Indicators** (page title **XSIAM Indicators**) [V] |
| Upload STIX | Indicators page → **upload button (top right)** [V] |
| Create/edit/export indicators | Indicators page toolbar and right-click/row actions [V that features exist; exact toolbar layout [K]] |
| Indicator detail | Click an indicator → **Summary** tab and **Additional Details** tab [V]; or click an indicator inside an issue → **Quick View** [V] |
| Feed integrations | **Settings → Configurations → Data Collection → Automation & Feed Integrations** [K] |
| Indicator types and fields | **Settings → Configurations → Object Setup → Indicators** (types, fields) [K] |
| Auto-extraction toggle | **Settings → Configuration → General → Server Settings → Indicators** [V] |
| Indicator rules | **Threat Management → Detection Rules → Indicator Rules** [V] |
| Documentation | **Detect, investigate and respond to threats → Threat management → Threat intel management** [V] |

## 6.1.5 Key Terminology

| Term | Definition | Why it matters | Example |
|---|---|---|---|
| **Indicator** | A stored threat-intel artifact plus metadata. | The unit of TIM. | SHA256 of a loader. |
| **TIM (Threat Intel Management)** | The XSIAM module that stores, scores and operationalises indicators. Needs Premium or add-on. | Licensing question. | |
| **XSIAM Indicators page** | The central indicators table. | Where analysts work. | |
| **Feed integration** | Integration that pulls indicators on a schedule. | Main import method. | URLhaus, AlienVault OTX v2. |
| **STIX** | Standard format for sharing threat intel. Uploadable and exportable. | Import/export format. | A STIX bundle from an ISAC. |
| **Extraction** | Creating indicators from text. | Off by default. | Pull IPs from a note. |
| **Enrichment** | Adding third-party detail to an existing indicator. | Source of verdicts and relationships. | WHOIS for a domain. |
| **Exclusion list** | Indicators the system ignores. | Permanent FP fix. | Corporate domain. |
| **Expired** | Status that filters an indicator out but keeps it. | Reversible hygiene. | Old IP. |
| **Tag** | Free label used to classify indicators. | Rule scoping. | `apt-x`. |

## 6.1.6 Frequently Confused Concepts

* **Expire vs Delete vs Exclude.** *Expire* = keep, mark inactive, still searchable. *Delete* = remove. *Delete and exclude* = remove **and** tell the system to ignore it, so it is not recreated or used in automated flows. [V]
  > The checkbox is labeled **"Do not add to exclusion list"**. **Ticked** = delete only. **Unticked** = delete **and** exclude. (That the unticked state is the default is my reading of the page, so [K].) Read exam wording carefully.
* **Extraction vs enrichment.** Create vs add detail.
* **IOC rule (Domain 1) vs indicator (TIM).** Domain 1's *IOC rules* are the classic rule objects. The current docs route artifact-based detection through *Indicator Rules* that use indicators in the TIM database [V]. Know both names.
* **Feed vs integration vs indicator.** A feed integration is the connector. The feed is the data stream. The indicator is one record.
* **Manual import vs auto-extraction.** Auto-extraction is **disabled by default** [V].

## 6.1.7 Documentation References

| Concept | Section to find | Area | Related |
|---|---|---|---|
| TIM overview | **Get started with Threat Intel Management** [V] | Detect, investigate and respond to threats → Threat management → Threat intel management | **Indicator configuration** |
| Import/manage | **Indicator management** [V] | Same | **Indicator investigation** |
| Extract/enrich | **Extract and enrich an indicator** [V] | Indicator investigation | |
| Types and fields | **Customize indicator fields and types**; **Create an indicator type**; **Create an indicator field**; **Map custom indicator fields** [V titles] | Indicator configuration | |
| Exclusion | **Delete and exclude indicators** [V title] | Indicator investigation | |

## 6.1.8 EXAM FOCUS: 6.1

**What the Exam Wants You to Know**
* Import paths: feed integrations, STIX upload, manual creation, extraction.
* Management actions: edit, bulk edit, enrich, expire, delete, exclude, tag, export (CSV/STIX).
* Extraction is off by default; enrichment needs a reputation integration.
* TIM licensing.

**Common Traps**
1. Calling expiration the same as deletion.
2. Assuming extraction is on by default.
3. Thinking `enrichIndicators` creates new indicators.
4. Thinking exclusion is the same as expiration.

**Common Misunderstandings**
* "Importing an indicator automatically blocks it." No. An **indicator rule** (6.3) is required to generate issues or block.
* "All indicator types can drive prevention." No. Prevention is **file hashes only** [V].

**High-Probability Exam Topics:** import methods, expire vs exclude, verdict field behavior (6.2), what makes an indicator actionable (rules).

**Key Facts to Memorize:** upload button on Indicators page for STIX; export = CSV or STIX; auto-extraction off by default; exclusion list = ignored by the system.

## 6.1.9 Memory Aids

**Quick summary:** *Get it in (feed, STIX, manual), keep it clean (expire, exclude, tag).*
**Important facts:** indicators do nothing until a rule uses them.
**Common exam clues:** "central table of threat intel", "STIX", "stale IP", "ignored by automated flows".
**Mnemonic: "FSM-E"** = **F**eed, **S**TIX, **M**anual, **E**xtraction, the four documented import routes.

---

# 6.2 Validate artifacts, verdicts, reputations, and impact

## 6.2.1 Overview

### What it is
Four related ideas the blueprint groups together:

| Term | Meaning |
|---|---|
| **Artifact** | A piece of evidence from an investigation: file hash, IP, domain, URL, user, host, process. Anything you might look up. |
| **Verdict** | A judgement of how malicious something is. |
| **Reputation** | The accumulated trust score of an artifact based on sources. In XSIAM TIM, the verdict value *is* the reputation result. |
| **Impact** | What the artifact's verdict causes: issues created, prevention blocked, scoring changes, and which assets and cases are affected. |

"Validate" means: **check that the verdict is right, understand where it came from, and understand what it will trigger.**

### Why it exists
A wrong verdict has real cost. A false Malicious blocks business software. A false Benign lets malware run. Analysts need to **see the evidence behind a verdict** and **override it when they know better**.

### Why analysts use it
Before blocking, escalating or closing, an analyst asks: *Who says this is bad? How reliable are they? Is there a conflict between sources? What happens if I change it?*

## 6.2.2 Technical Deep Dive

### A. Indicator verdict (TIM) [V]

**Four verdict values**

| Value | Numeric |
|---|---|
| **Unknown** | 0 |
| **Benign** | 1 |
| **Suspicious** | 2 |
| **Malicious** | 3 |

**How the verdict is calculated** [V]
1. The verdict comes from **the source with the highest reliability**.
2. **Reliability** is scored using the **Admiralty matrix**.
3. If sources of **equal** reliability disagree, **the worst verdict wins**.

**Source reliability ranking** [V]

| Source | Reliability |
|---|---|
| **Manual** (analyst set it) | **A+++** (highest) |
| **Reputation script** | **A++** |
| **Third-party enrichment** | **A+** |
| **Feed** | **A through F** (A = Completely reliable, F = Reliability cannot be judged). Set **per integration instance**. |

**Priority rules** [V]
* **Higher reliability wins** for the verdict and for merged indicator fields.
* For **equal reliability**: the **most recent value** wins for ordinary fields, but the **worse verdict wins** for the verdict.
* **Tags and multi-select fields keep all values** (they are merged, not overridden).

**Worked examples** [V]
* VirusTotal (reliability C) says Malicious, AlienVault (D-) says Benign → **Malicious** (higher reliability wins; here VirusTotal's is higher).
* Two **B**-rated feeds disagree: Malicious and Benign → **Malicious** (equal reliability, worst wins).

**Manual override** [V]
* In the UI you can set the verdict when **creating or editing** an indicator.
* To make the system **recalculate** from integrations: set the verdict to **Unknown**, then **enrich** the indicator. **Enriching without resetting keeps the manual verdict.**
* CLI: `!setIndicator` / `!setIndicators` can set the verdict. The docs also say that setting it to **Unknown** stops the system from overwriting it.

> **Documentation inconsistency to know about:** the verified page says both that setting Unknown then enriching **recalculates** the verdict, and that setting Unknown through the CLI **stops the system overwriting it**. Do not memorise a single interpretation of "Unknown + enrich". For the exam, remember the safe statements: *a manual verdict has the highest reliability (A+++) and survives enrichment.* Test the behavior in a lab.

### B. File verdicts from WildFire and Cortex analysis [K]
Files executed on endpoints are evaluated by the agent and by cloud services. The categories are:

| WildFire verdict | Meaning |
|---|---|
| **Benign** | Safe, no malicious behavior |
| **Malware** | Malicious |
| **Grayware** | Not malicious but annoying or risky (adware, spyware-like) |
| **Phishing** | Phishing-related (typically links/documents) |
| **Unknown** | No verdict yet; may be submitted for analysis |

Newer WildFire versions can also report command-and-control related verdicts [K]. The agent's local analysis and the cloud verdict combine to decide whether to **block**, **allow**, or **report** according to the **endpoint profile** (Domain 5). An **Unknown** file may be blocked or held depending on the *Malware* profile setting [K].

### C. Reputation vs verdict [K/V]
* In TIM, **verdict** is the stored result (V).
* **Reputation** is the general idea (and the older XSOAR word). The `!ip`, `!domain` and similar **reputation commands** run enrichment and return a verdict [V: reputation commands require a configured, enabled reputation integration].
* A **reputation command** is configured per indicator type [V].

### D. Impact of a verdict [V/K]
| If the verdict is... | Impact |
|---|---|
| **Malicious** and rules target it | **Issues** generated (detection) or **blocked** (prevention, files only) [V] |
| **Benign** | May be filtered out from rule targets (rules can target by Verdict) [V: *Verdict* is a target filter] |
| **Unknown** | Not actionable by rules that require a verdict |
| **Changed manually** | Highest reliability, becomes the effective verdict |
| **Expired** | Removed from rule matching (rules have a fixed filter *Status = Active*) [V] |

### E. Validating an artifact: analyst checklist
1. Open the artifact in the issue (**Quick View**) [V].
2. Read **verdict**, **source**, **reliability**, **expiration status**.
3. Check **relationships** (6.5) and **related issues** [V].
4. Compare with **enrichment sources** (VirusTotal, IPinfo, WHOIS) [V].
5. Decide: keep, **override**, **expire**, **exclude**, or **create a rule**.

## 6.2.3 SOC Workflow Examples

### Example A: Conflicting feed verdicts
1. An issue shows a domain with verdict Suspicious from Feed 1 (reliability B) and Malicious from Feed 2 (reliability B).
2. Equal reliability, so the **worst wins** → Malicious.
3. The analyst checks WHOIS enrichment, sees the domain registered yesterday, and confirms. They add a **comment** and leave the verdict.

### Example B: Overriding a false Malicious
1. A free-tier feed (reliability D) marks a corporate SaaS domain Malicious. A detection rule fires on every user.
2. The analyst **sets the verdict to Benign manually**. Manual = **A+++**, so it overrides the feed.
3. Because the feed will keep re-asserting, they also lower that feed integration's reliability or **delete and exclude** the indicator [V].

### Example C: Unknown file hash
1. The endpoint reports an executable with WildFire verdict **Unknown** [K].
2. The analyst checks it in enrichment, finds a match on VirusTotal, and creates a **Malicious** file indicator.
3. A **prevention indicator rule** (6.3) now blocks the SHA256 on endpoints whose Restrictions profile has custom indicator prevention enabled [V].

### Example D: Impact analysis before changing a verdict
1. Before marking a widely used hash Malicious, the analyst opens **related issues** to see which assets have it.
2. 400 endpoints would be blocked. They coordinate with IT first.

## 6.2.4 Cortex XSIAM Navigation

| Task | Path |
|---|---|
| View/set verdict on an indicator | **Threat Management → Threat Intelligence → Indicators** → open the indicator → **Summary** tab [V] |
| Enrich | **Enrich indicator** button in the layout, **Save & Enrich**, or `enrichIndicators` [V] |
| Quick View from an issue | Click an indicator inside an issue → **Quick View** → **Relationships** tab [V] |
| Run CLI commands (`!setIndicators`, `!expireIndicators`) | From the **Case or Issue War Room** [V] |
| Endpoint file verdicts/hash exceptions | **Inventory → Endpoints → Policy Management** area [V for the Policy Management path; hash exception page names [K]] |
| Investigate artifacts and assets | Documentation section **Investigate artifacts and assets** [V title] |

## 6.2.5 Key Terminology

| Term | Definition | Why it matters | Example |
|---|---|---|---|
| **Verdict** | Judgement of maliciousness. TIM values: Unknown, Benign, Suspicious, Malicious [V]. | Drives rules. | Malicious. |
| **Reputation** | Overall trust assessment of an artifact; stored as the verdict. | Often used interchangeably. | |
| **Admiralty matrix** | Grading system for source reliability, A (completely reliable) to F (cannot be judged). [V] | Decides which source wins. | Feed rated B. |
| **Aggregated reliability / reliability** | Reliability value of the winning source. The Indicator rules filter is named *Aggregated Reliability* [V]. | Rule scoping. | A+++ manual. |
| **Reputation script / command** | Script that looks up reputation for an indicator type. | A++ source. | `!domain`. |
| **WildFire verdict** | Cloud file verdict: Benign, Malware, Grayware, Phishing, Unknown [K]. | Endpoint decisions. | Malware. |
| **Manual verdict** | Analyst-set verdict. Highest reliability (A+++). [V] | Override tool. | Benign. |
| **Impact** | The consequence of a verdict: issues, blocks, scores. | "Validate impact" in the blueprint. | |

## 6.2.6 Frequently Confused Concepts

* **Indicator verdict vs WildFire verdict.** Different scale, different object. Indicator: Unknown/Benign/Suspicious/Malicious [V]. WildFire: Benign/Malware/Grayware/Phishing/Unknown [K].
* **Verdict vs severity.** The verdict is about the *artifact*. Severity is a property of the *rule/issue* (set in the rule's General section) [V].
* **Reliability vs severity vs confidence.** Reliability = how trustworthy the *source* is. Severity = how serious the *issue* is. The docs page does not define a separate "confidence" [V], though the rule target filters list both *Confidence* and *Aggregated Reliability* [V]. Treat them as distinct filters.
* **Reputation vs verdict.** Old XSOAR term vs current stored field.
* **Highest reliability vs worst verdict.** Reliability decides **across** sources. Worst verdict only breaks **ties** at equal reliability [V].

## 6.2.7 Documentation References

| Concept | Section | Area | Related |
|---|---|---|---|
| Verdict calculation | **Indicator verdict** [V] | Threat intel management → Indicator investigation | **Indicator investigation** |
| Enrichment | **Extract and enrich an indicator** [V] | Indicator investigation | |
| Expire | **Expire an indicator** [V] | Indicator investigation | |
| File verdicts | Search **WildFire**, **hash exceptions**, **Malware profile** [K] | Endpoint security | Policy Management |
| Artifacts | **Investigate artifacts and assets** [V title] | Investigation and response | |

## 6.2.8 EXAM FOCUS: 6.2

**What the Exam Wants You to Know**
* The four indicator verdict values and their numbers.
* Highest reliability wins; ties → worst verdict; manual is A+++.
* Reliability ranking: Manual > Reputation script > Third-party enrichment > Feed (A to F).
* WildFire verdict categories.
* A verdict has **impact** only through rules/policy.

**Common Traps**
1. "The newest verdict wins." No: reliability wins; recency only applies to ordinary fields at equal reliability.
2. "The best verdict wins at a tie." No: **worst** wins.
3. Mixing the WildFire list with the indicator list.
4. "Feed A+ is higher than manual." No. Feeds are **A through F**; third-party enrichment is A+; manual is A+++.

**Common Misunderstandings**
* "Enriching always overwrites a manual verdict." No, it keeps it unless you reset it.
* "Tags override like other fields." No: tags and multi-select fields **keep all values**.

**High-Probability Exam Topics:** conflict-resolution scenarios; "which source wins"; manual override; WildFire categories.

**Key Facts to Memorize:** Unknown 0, Benign 1, Suspicious 2, Malicious 3. Manual A+++, script A++, enrichment A+, feed A–F. Equal reliability → worst verdict.

## 6.2.9 Memory Aids

**Quick summary:** *Most reliable source wins; at a tie the worst verdict wins; manual beats all.*
**Important facts:** feed reliability is per integration instance.
**Common exam clues:** "two feeds disagree", "analyst believes the feed is wrong", "Admiralty".
**Mnemonic: "M-S-E-F"** = **M**anual > **S**cript > **E**nrichment > **F**eed (reliability order). Verdict scale **"U-B-S-M"** = 0-1-2-3.
