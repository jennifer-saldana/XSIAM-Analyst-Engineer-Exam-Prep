"""Build a short, datasheet-aligned XSIAM Analyst study guide (.docx)."""
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = r'c:\Users\JenniferSaldana\.claude\XSIAM Analyst\Study Guide\XSIAM_Analyst_Datasheet_Study_Guide.docx'

doc = Document()
sec = doc.sections[0]
sec.top_margin = sec.bottom_margin = Inches(0.6)
sec.left_margin = sec.right_margin = Inches(0.7)

st = doc.styles
st['Normal'].font.name = 'Arial'
st['Normal'].font.size = Pt(9)
for s, size in (('Title', 22), ('Heading 1', 13), ('Heading 2', 10.5)):
    st[s].font.name = 'Arial'
    st[s].font.size = Pt(size)
    st[s].font.color.rgb = RGBColor(0x1F, 0x3A, 0x5F)
st['Heading 1'].paragraph_format.space_before = Pt(10)
st['Heading 1'].paragraph_format.space_after = Pt(3)
st['Normal'].paragraph_format.space_after = Pt(3)


def shade(cell, hex_):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), hex_)
    tcPr.append(shd)


def para(text, bold_lead=None, style=None, size=None):
    p = doc.add_paragraph(style=style)
    p.paragraph_format.space_after = Pt(2)
    if bold_lead:
        r = p.add_run(bold_lead)
        r.bold = True
    r = p.add_run(text)
    if size:
        for run in p.runs:
            run.font.size = Pt(size)
    return p


def table(headers, rows, widths):
    t = doc.add_table(rows=1, cols=len(headers))
    t.style = 'Table Grid'
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    for i, h in enumerate(headers):
        c = t.rows[0].cells[i]
        c.text = ''
        r = c.paragraphs[0].add_run(h)
        r.bold = True
        r.font.size = Pt(8.5)
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        shade(c, '1F3A5F')
    for row in rows:
        cells = t.add_row().cells
        for i, val in enumerate(row):
            cells[i].text = ''
            p = cells[i].paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            r = p.add_run(val)
            r.font.size = Pt(8.5)
            if i == 0:
                r.bold = True
                shade(cells[i], 'EAF0F8')
    for row in t.rows:
        for i, w in enumerate(widths):
            row.cells[i].width = Inches(w)
    doc.add_paragraph().paragraph_format.space_after = Pt(0)
    return t


def domain(title, rows, traps):
    doc.add_heading(title, level=1)
    table(['Objective', 'Know this'], rows, [1.9, 5.2])
    para(traps, bold_lead='Exam traps: ')


# ---------------------------------------------------------------- title
t = doc.add_heading('Cortex XSIAM Analyst: Study Guide', 0)
t.alignment = WD_ALIGN_PARAGRAPH.CENTER
p = doc.add_paragraph('Organized by the August 2025 exam datasheet blueprint')
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.runs[0].italic = True

doc.add_heading('Exam weighting', level=1)
table(['Domain', 'Weight', 'Study priority'], [
    ('1. Alerting and Detection Processes', '19%', 'High'),
    ('2. Incident Handling and Response', '20%', 'Highest'),
    ('3. Automation and Playbooks', '15%', 'Medium'),
    ('4. Data Analysis with XQL', '14%', 'Medium (hands-on)'),
    ('5. Endpoint Security Management', '12%', 'Lower, but many numbers to memorize'),
    ('6. Threat Intelligence Management and ASM', '20%', 'Highest'),
], [3.6, 0.9, 2.6])
para('The exam says alert and incident. Newer docs say issue and case. They are the same objects.', bold_lead='Naming: ')

# ---------------------------------------------------------------- D1
domain('Domain 1: Alerting and Detection (19%)', [
    ('1.1 Analytic alert types',
     'Analytics = learned baseline of normal behavior, alerts on anomalies. Managed by Palo Alto; you enable it. '
     'Needs Analytics Engine, Identity Analytics, Cloud Identity Engine, and time to build a baseline. '
     'Analytics BIOC = Palo Alto-managed behavior rules (disable or add exceptions only, no logic edits). Alerts map to MITRE ATT&CK.'),
    ('1.2.1 Incident scoring',
     'Three methods: rule-based, then SmartScore (ML, up to 48 h, needs enough data), then manual. '
     'Sub-rules apply only if the parent rule matched. Incident score = sum of alert scores. Severity is per alert; score is per incident. '
     'AD/Azure group or OU matching needs the Cloud Identity Engine.'),
    ('1.2.2 Alert starring', 'Flag, not a score. Manual or by starring configuration. A match stars the alert and its incident (purple star), and is filterable.'),
    ('1.2.3 Featured fields', 'Key alert fields shown up front for fast triage. Display only, no effect on detection or score.'),
    ('1.2.4 Incident domains',
     'Security, Posture, Health, Hunting, IT, Initiative (plus custom). Fixed per issue. '
     'Only Security or Posture with Medium+ severity group into incidents. Health never groups.'),
    ('1.3 Custom prioritization', 'Scoring rules (hosts, assets, IPs, users, AD/Azure groups, OUs) raise or lower incident score. Starring rules flag VIP/critical assets. Exclusions/exceptions reduce noise.'),
    ('1.4.1 Correlations', 'Scheduled XQL over any ingested data that generates alerts. Map output fields to standard alert fields or grouping and scoring break.'),
    ('1.4.2 XDR Agent', 'Alerts from agent modules (BTP, malware, exploit). The only source that blocks on the host (Block mode). Action = Prevented (Blocked) or Detected (Reported).'),
    ('1.4.3 BIOC', 'Behavior: process, registry, file, network patterns. Categories include Persistence, Credential Access, Lateral Movement, Execution. Detects only; "Save as BIOC" from XQL needs an event_type filter.'),
    ('1.4.4 IOC', 'Known-bad artifact: Hash, IP, Path, Domain Name, Filename, Mixed. Detects; does not block alone.'),
], 'Severity is not score. Detected is not Prevented. Low severity will not join an incident. BIOC is behavior, IOC is an artifact. '
   'Noise means exclusion or exception; surfacing means scoring or starring.')

# ---------------------------------------------------------------- D2
domain('Domain 2: Incident Handling and Response (20%)', [
    ('2.1 Incident creation',
     'Lifecycle: detection, issue, grouping, analysis, response, resolution. Auto-qualify: Security/Posture and Medium+. '
     'Grouping methods: artifact association (SHA256, host, user), exact match, related entities. '
     'Thresholds: 30 days since creation, 14 days since last issue, 1,000 issues. Auto-Resolved cases reopen only within 6 h. Unlinking all issues deletes the case.'),
    ('2.2.1 Forensics', 'Add-on that collects, analyzes and documents endpoint evidence. Not the same as Live Terminal.'),
    ('2.2.2 ITDR', 'Identity Threat Detection and Response: spots anomalous or compromised identities from authentication and access activity.'),
    ('2.2.3 Causality chain', 'Process lineage. CGO = first non-default process responsible; spawners like explorer.exe are hidden. CID = chain ID, and alerts sharing a CID group. Cloud and SaaS views show no CGO.'),
    ('2.2.4 Timeline', 'When things happened. Shows the lifecycle, lets you add records and mark key observations as evidence. Causality = who started what.'),
    ('2.3 Respond to incidents', 'Evidence first, then contain: retrieve files, isolate, investigate, remediate, scan, un-isolate, document. Ransomware spreading: isolate first.'),
    ('2.4 Native response actions',
     'Live Terminal (Win/Mac/Linux). Isolate (blocks all but XSIAM). Run Scripts (Python 3.7). '
     'Remediate Changes (Windows only). Search and Destroy (Windows, Mac; no Linux). Android not supported.'),
    ('2.5 Hunting leads and IOCs', 'Lead = non-Palo threat, reported abnormal user/host, or well-defined external intel. Order: query, refine, causality, timeline and respond, then BIOC/correlation rule.'),
    ('2.6 Incident context data', 'Assets = hosts and users. Artifacts = IPs, hashes, files, domains. WildFire verdicts appear for key artifacts. Unknown does not mean safe.'),
    ('2.7 Grouping vs stitching', 'Grouping combines alerts into incidents. Stitching links data/events across sources into one connected view.'),
], 'Not every issue makes a case. Isolate is not a total blackout. Timeline is not causality. Remediate and Search-and-Destroy have platform limits. Run Scripts is Python, not PowerShell.')

# ---------------------------------------------------------------- D3
domain('Domain 3: Automation and Playbooks (15%)', [
    ('3.1 Playbooks for response',
     'A playbook is tasks in a predefined flow. Automation rule = WHEN issue created, IF criteria, THEN one playbook/Quick Action. '
     'Fires at creation only, first match only, evaluated in order. Manual: right-click, Run Automation, or Work Plan. '
     'Priority: Critical, High, Medium (default), Low. Quick Actions show in the War Room, not the Work Plan.'),
    ('3.2.1 Task types',
     'Standard (command/script or manual), Conditional (branch), Manual (analyst approves/acts, pauses), '
     'Data collection (form to anyone, no account needed), Sub-playbook, Section header (labels only, runs nothing), Timer.'),
    ('3.2.2 Sub-playbooks', 'Reusable child playbook. Data passes via the sub-playbook\'s inputs and outputs. Choosing a different playbook in the Work Plan replaces the plan; use + to add.'),
    ('3.2.3 Error handling',
     'A failed task stops the playbook until fixed. Options: retry, timeout, continue on error / skip. '
     'Colors: red = failed, orange = waiting, green = done, gray = pending, faded = skipped. Hover, fix, Run Again.'),
    ('3.3 Playground', 'Sandbox not tied to a live issue, for testing commands, scripts and context data. Integration commands can still hit real systems.'),
], 'Rules do not retrigger on update. Orange is waiting, red is failed. Manual task is not data collection. Section header is not sub-playbook.')

# ---------------------------------------------------------------- D4
domain('Domain 4: Data Analysis with XQL (14%)', [
    ('4.1 XDMs', 'Common schema that maps many sources into one set of fields. A data model rule maps one dataset. Default rules come from Marketplace packs. Regular (on-read) is default; accelerated (on-write) needs acceleration enabled and a config setting, and does not support correlation rules.'),
    ('4.2 Use XDMs', 'Start with datamodel dataset in (name) and use xdm.* fields (e.g. xdm.source.ipv4 = source IP). One query works across vendors.'),
    ('4.3 Query datasets', 'Start with dataset = name (defaults to xdr_data). preset = name for curated views (network_story). Stages joined by pipe. Time picker sets the timeframe.'),
    ('4.4.1 Syntax', 'filter = rows. fields = columns. alter = add columns. comp = aggregate (other columns vanish). sort, limit, dedup, join (widen), union (stack). target must be last. ~= is regex; incidr for CIDR; contains is substring.'),
    ('4.4.2 Schema', 'Raw datasets are auto-generated, named Vendor_Product_raw. Dataset types: System, Raw, Snapshot, Lookup, Correlation, User, Forensics (only if targeted).'),
    ('4.4.3 Data sources', 'xdr_data (endpoint default), raw datasets (vendor), XDM (cross-vendor), presets (curated), lookups (reference, 50 MB max).'),
    ('4.5.1 Query Library', 'Saved queries. Private by default, unique names, owners delete/unshare. Not the same as Query Center (run history).'),
    ('4.5.2 XQL Helper', 'Assists with writing XQL. Always validate dataset, fields and time range.'),
    ('4.5.3 Scheduled queries', 'Run on a cadence, managed under Search, Scheduled Queries. No alerts. Need alerts? Use a correlation rule.'),
], 'xdm.* fields in a dataset= query. Assuming accelerated is default. fields filtering rows. Scheduled query when an alert is needed. Case sensitivity: normalize with lowercase().')

# ---------------------------------------------------------------- D5
domain('Domain 5: Endpoint Security Management (12%)', [
    ('5.1 Profiles and policies',
     'Profile = settings (Malware, Exploit, Restrictions, Agent Settings, Exceptions; extensions: Device Control, Host Firewall). '
     'Policy rule assigns profiles to groups; first match wins. Static group = manual, dynamic = criteria. Prefer an Exception over disabling a module. Block vs Report decides Prevented vs Detected.'),
    ('5.2 Agent operational status',
     'Connected: checked in within 10 min (3 h mobile). Disconnected: missed window. Connection Lost: 30-180 days (VDI 90 min-6 h). '
     'VDI Pending Log-on, Uninstalled. Content Status: Up to Date, Waiting for Update, Outdated, Offline (every 30 min).'),
    ('5.3 Monitor endpoint activity', 'Endpoint inventory, Host Insights, Device Control violations, XQL hunting. Actions start at next heartbeat; pending is normal for offline hosts.'),
    ('5.4.1 Live Terminal', 'Files, processes, command line, Python. Download max 200 MB, upload max 40 MB. No network drives, no iOS. Commands non-persistent (chain with &&). Session report saved.'),
    ('5.4.2 Isolation', 'Blocks network except XSIAM and DNS. Agent upgrades disabled while isolated. Cancel via Isolated Endpoints. VDI/Linux need an allow list in the agent settings profile.'),
    ('5.4.3 Malware scan', 'Up to 100 endpoints. Types: System (on demand), Periodic, Custom. Not for Cloud Optimized agents. Reports only; removal is manual.'),
    ('5.4.4 File retrieval', '20 files, 500 MB, 10 endpoints. Path-based, no environment variables on Mac/Linux. Kept 30 days. Cancel only while pending.'),
], 'Disconnected vs Connection Lost vs Uninstalled. 100 (scan) vs 10 (retrieval). Pause protection keeps network, isolation keeps prevention. Scan reports, it does not delete. Connected does not guarantee protection.')

# ---------------------------------------------------------------- D6
domain('Domain 6: Threat Intel and ASM (20%)', [
    ('6.1 Import and manage indicators', 'Import via feed integration, STIX upload, manual, or extraction (extraction creates; enrichment adds detail). Export CSV or STIX. Expire = keep inactive. Delete and exclude = ignored.'),
    ('6.2 Validate artifacts and verdicts', 'Verdicts: Unknown 0, Benign 1, Suspicious 2, Malicious 3. Highest-reliability source wins; tie goes to the worst verdict. Review source reliability and related indicators before setting a verdict.'),
    ('6.3 Indicator rules',
     'Prevention: file hashes only (SHA256, MD5), needs a Restrictions profile with Custom Indicator Prevention Rules enabled; Source XDR Agent, Prevented. '
     'Detection: file, IP, domain; Source Threat Intelligence, Detected. Overlap: highest severity, then earliest created.'),
    ('6.4 Verdict management', 'Reliability order: Manual A+++ > Reputation script A++ > Enrichment A+ > Feed A-F. A manual verdict overrides feeds. Setting Unknown then enriching recalculates.'),
    ('6.5 Relationships', 'Default type related-to. Auto-created by feeds (OTX v2, URLhaus) when enabled, or manual/playbook. View in Quick View, Relationships. Revocable.'),
    ('6.6 Asset inventory', 'External Surface and External IP Ranges. Upload Domain and IP_Range only, max 500, review up to 5 days, one bad row fails the batch, no certificates/IPv6. Removal within 24 h, CSV under 2 MB, cascades to subdomains.'),
    ('6.7 Attack surface threat response center', 'Emerging Vulnerabilities (Posture Management, Vulnerability Management). Shows CVSS (severity) and EPSS (exploit likelihood), threat summary, affected services, remediation guidance. Flow: identify, review, assess, research, remediate.'),
    ('6.8 Attack surface rules', 'Cortex-managed, mostly disabled by default; enable by right-click. Findings within 24 h. Disabling does not close open issues. Issues inherit rule severity. Low severity will not become a case.'),
], 'Prevention rules for IPs/domains (not supported). Prevention rule without Restrictions profile (blocks nothing). Newest verdict wins (no, reliability does). Expire vs delete vs exclude. Disabling an ASM rule closing issues.')

# ---------------------------------------------------------------- decision cheat sheet
doc.add_heading('Quick picker: which tool?', level=1)
table(['If the question says...', 'Answer'], [
    ('Known hash/IP/domain', 'IOC (or indicator rule)'),
    ('Technique or behavior on an endpoint', 'BIOC'),
    ('Multi-source pattern, scheduled, must alert', 'Correlation rule'),
    ('Unknown anomaly vs baseline', 'Analytics'),
    ('Block on the host', 'XDR Agent profile in Block mode'),
    ('Rank incidents / flag VIP assets', 'Scoring / Starring'),
    ('Remove known-benign noise', 'Exclusion or exception (not disable)'),
    ('Contain a host now', 'Isolate'),
    ('Start a playbook automatically', 'Automation rule (on creation)'),
    ('Test a command without a live issue', 'Playground'),
    ('Run a query on a cadence, no alert', 'Scheduled query'),
    ('Cross-vendor query', 'datamodel dataset in (...) with xdm.*'),
    ('Block a known-bad file by hash', 'Prevention indicator rule + Restrictions profile'),
    ('Are we exposed to CVE X?', 'Emerging Vulnerabilities'),
], [3.4, 3.7])

doc.add_heading('Numbers to memorize', level=1)
table(['Topic', 'Numbers'], [
    ('Incident grouping gate', 'Security/Posture + Medium+ severity'),
    ('Case thresholds', '30 days / 14 days / 1,000 issues; auto-resolved reopen 6 h'),
    ('SmartScore delay', 'Up to 48 h'),
    ('Agent Connected', '10 min (3 h mobile); Connection Lost 30-180 days'),
    ('Live Terminal', '200 MB down / 40 MB up'),
    ('Malware scan / file retrieval', '100 endpoints / 20 files, 500 MB, 10 endpoints, 30 days'),
    ('Verdicts', '0 Unknown, 1 Benign, 2 Suspicious, 3 Malicious'),
    ('Asset upload / removal', '500 assets, 5 days review / 24 h, 2 MB CSV'),
    ('ASM rules', '24 h to findings'),
    ('Lookup datasets', '50 MB'),
], [2.4, 4.7])

para('Source: Palo Alto Networks XSIAM Analyst datasheet (August 2025) and your Domain 1-6 final review sheets. '
     'Confirm exact menu paths and labels in your tenant.', size=8)

doc.save(OUT)
print(OUT)
