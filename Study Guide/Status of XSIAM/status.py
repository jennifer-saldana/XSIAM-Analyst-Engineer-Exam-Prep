from docx import Document
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT

doc = Document()
sec = doc.sections[0]
sec.top_margin = Inches(0.65)
sec.bottom_margin = Inches(0.65)
sec.left_margin = Inches(0.75)
sec.right_margin = Inches(0.75)

styles = doc.styles
styles['Normal'].font.name = 'Arial'
styles['Normal'].font.size = Pt(9.5)
for s in ['Title', 'Heading 1', 'Heading 2']:
    styles[s].font.name = 'Arial'

title = doc.add_heading('Cortex XSIAM Analyst Exam Guide', 0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
p = doc.add_paragraph('Status Types and What They Mean')
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.runs[0].bold = True
p.runs[0].font.size = Pt(14)
p = doc.add_paragraph('A practical reference for interpreting endpoint, incident, alert, action, indicator, and data-collection statuses.')
p.alignment = WD_ALIGN_PARAGRAPH.CENTER

doc.add_heading('How to use this guide', level=1)
doc.add_paragraph(
    'In Cortex XSIAM, “status” is not one universal field. The meaning depends on the object you are viewing: '
    'an endpoint, an incident/alert, a response action, an indicator, or a data-collection component. '
    'On the exam, first identify the object, then interpret its status in that object’s workflow. '
    'Exact labels can vary by product version, license, and page.'
)

def add_table(headers, rows, widths=None):
    table = doc.add_table(rows=1, cols=len(headers))
    table.style = 'Light Shading Accent 1'
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i,h in enumerate(headers):
        table.rows[0].cells[i].text = h
        for r in table.rows[0].cells[i].paragraphs[0].runs:
            r.bold = True
    for row in rows:
        cells = table.add_row().cells
        for i, val in enumerate(row):
            cells[i].text = val
            cells[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
    return table

doc.add_heading('1. Endpoint and agent statuses', level=1)
doc.add_paragraph(
    'An endpoint is the device/host record; the Cortex agent is the software on that endpoint. '
    'Do not assume endpoint inventory presence automatically means the agent is currently communicating or healthy.'
)
add_table(
    ['Status / concept', 'Meaning in plain language', 'Analyst response / exam cue'],
    [
        ('Connected / online (where shown)', 'The agent or endpoint is communicating with the management service.', 'Useful for live response. Still verify last-seen time and action permissions.'),
        ('Disconnected / offline (where shown)', 'The console is not currently receiving communication from the agent/endpoint.', 'Live actions may remain pending or fail until communication returns. Check last-seen, network, service, and device state.'),
        ('Last seen / last activity', 'The most recent time the platform observed communication or activity.', 'A stale timestamp can explain missing telemetry or pending response actions.'),
        ('Agent operational / health status', 'A health or operational view of the agent, distinct from whether the endpoint exists in inventory.', 'Investigate agent version, service health, connectivity, and policy/profile assignment.'),
        ('Isolated', 'Network isolation has been applied to the endpoint as a containment action.', 'This is a containment state, not a verdict that the host is clean or fully remediated. Confirm business impact and approved exceptions.'),
        ('Unisolated / isolation removed', 'The endpoint is no longer under that isolation control.', 'Do not equate unisolated with remediated; verify the threat is contained and recovery is authorized.'),
        ('Agent upgrade status', 'Tracks the progress/result of an agent upgrade workflow.', 'Separate upgrade state from general agent connectivity or protection state.')
    ]
)
doc.add_paragraph('Exam cue: “Endpoint” answers which device; “agent status/health” answers whether the endpoint agent is operating/communicating; “isolated” answers whether network containment is applied.')

doc.add_heading('2. Incident and alert statuses', level=1)
doc.add_paragraph(
    'An alert is a detection that needs triage. An incident groups related alerts and represents the broader investigation/workflow. '
    'The status is a workflow marker—not, by itself, proof that an event is malicious or benign.'
)
add_table(
    ['Status concept', 'Meaning', 'What to remember'],
    [
        ('New / Open', 'Work is awaiting triage or remains active, depending on tenant configuration.', 'Review evidence, scope, severity, and ownership.'),
        ('In progress / Under investigation', 'An analyst or workflow is actively investigating or handling the item.', 'Document findings and next steps; status does not prove containment.'),
        ('Resolved', 'The investigation/work item has been marked resolved according to the configured workflow.', 'Check resolution reason and evidence. “Resolved” does not necessarily mean “false positive.”'),
        ('Closed', 'The item is no longer active in the workflow.', 'Closed is a workflow state, not a threat verdict. Reopening behavior depends on configuration.'),
        ('Resolution reason', 'Explains why an incident/alert was resolved or closed.', 'Use the reason plus investigation evidence to distinguish true positive, false positive, benign activity, duplicate, or other configured outcomes.')
    ]
)
doc.add_paragraph(
    'Important: XSIAM allows custom incident statuses and resolution reasons. Learn the workflow concepts and confirm the exact labels used in your training tenant.'
)

doc.add_heading('3. Response Action Center statuses', level=1)
doc.add_paragraph(
    'The Action Center tracks endpoint investigation, response, and maintenance actions. A single action may have an overall status and individual endpoint results.'
)
add_table(
    ['Status', 'Meaning', 'Exam interpretation'],
    [
        ('Pending', 'The endpoint agent has not yet pulled the request from the server.', 'The action has been requested but may not have started on the endpoint.'),
        ('In Progress', 'The agent has received the request and action execution has begun.', 'Execution is underway; it is not a completed result.'),
        ('Completed Successfully', 'The action ran successfully on the endpoint.', 'Confirm the action’s actual outcome; success means the action executed, not necessarily that the whole incident is resolved.'),
        ('Failed', 'The action could not execute successfully or encountered exceptions.', 'Review per-endpoint details, error output, connectivity, permissions, and prerequisites.'),
        ('Canceled', 'The request was canceled before the agent pulled it.', 'The endpoint did not execute that canceled request.'),
        ('Aborted', 'An action already in progress was stopped.', 'An interrupted action may have only partially completed.'),
        ('Pending Abort', 'An abort request is waiting to be applied while the action is executing.', 'Not yet the final aborted state.'),
        ('Expired', 'A pending action expired before the endpoint received it.', 'Retry only after checking connectivity and whether the action is still appropriate.'),
        ('Timeout', 'The configured execution time limit was reached.', 'Review task duration, endpoint health, and timeout settings.')
    ]
)
doc.add_paragraph(
    'These labels are documented for agent-script execution and illustrate common Action Center progress concepts; not every action type necessarily exposes every label.'
)

doc.add_heading('4. Indicator verdicts vs. reliability', level=1)
doc.add_paragraph(
    'A verdict describes the assessment of an indicator (for example, a file hash, domain, or IP address). Reliability/confidence describes how trustworthy the verdict source or assessment is. '
    'Do not confuse either with incident status or alert severity.'
)
add_table(
    ['Concept', 'What it answers', 'Study reminder'],
    [
        ('Verdict: Malicious', 'Is this indicator assessed as malicious?', 'Use supporting evidence and source context; a verdict can affect rules that filter on verdict.'),
        ('Verdict: Benign', 'Is this indicator assessed as benign?', 'A manual verdict may override a lower-priority feed result depending on platform logic/configuration.'),
        ('Verdict: Unknown / Unspecified', 'Is there no conclusive assessment currently applied?', 'Enrichment or investigation may be needed; exact behavior depends on how the verdict was set and the enrichment workflow.'),
        ('Reliability / source reliability', 'How trustworthy is the verdict or source?', 'Higher reliability is not the same thing as higher severity.'),
        ('Severity', 'How serious/urgent is a detection or finding?', 'Severity is a prioritization signal; verdict is an indicator assessment.')
    ]
)

doc.add_heading('5. Data collection and integration health', level=1)
add_table(
    ['Status / signal', 'Meaning', 'What to check'],
    [
        ('Connected / healthy', 'A connector or collection component is communicating and appears operational.', 'Confirm data is actually arriving and timestamps are current.'),
        ('Warning', 'The component has a non-fatal issue, such as processing errors.', 'Review warning details, backlog, parsing, permissions, and recent status changes.'),
        ('Error / disconnected', 'The component reports an application or connectivity issue.', 'Check credentials, network path, service state, configuration, and error messages.'),
        ('No recent data', 'Data is absent or stale; this may be a collection issue rather than a detection issue.', 'Check source activity, integration health, collection configuration, time range, and dataset selection.')
    ]
)
doc.add_paragraph(
    'Example: Palo Alto documentation describes Broker VM applet statuses as Connected (green), Warning (orange), and Error (red) for supported applets. '
    'These colors/labels are component-specific, not universal across every XSIAM page.'
)

doc.add_heading('6. Severity, status, verdict, and action result are different', level=1)
add_table(
    ['Field', 'Question it answers', 'Example'],
    [
        ('Status', 'Where is this object in its workflow or operational lifecycle?', 'Incident is In Progress; endpoint is Disconnected.'),
        ('Severity', 'How serious or urgent is this detection/finding?', 'A Critical alert needs urgent triage.'),
        ('Verdict', 'How is this indicator classified?', 'A domain is assessed as Malicious.'),
        ('Reliability', 'How trustworthy is the indicator assessment/source?', 'A high-reliability verdict source is trusted more than a weak feed, subject to platform rules.'),
        ('Action result', 'What happened when a response task was run?', 'A script Completed Successfully on 18 endpoints and Failed on 2.')
    ]
)

doc.add_heading('7. Mini practice questions', level=1)
questions = [
    ('A host appears in inventory but has not checked in recently. What should you inspect?', 'Last-seen/agent operational status and connectivity; inventory presence alone does not prove current communication.'),
    ('An incident is marked Closed. Does that prove the alert was benign?', 'No. Closed is a workflow state. Review evidence and the resolution reason.'),
    ('An isolation action says Completed Successfully. Is the host clean?', 'Not necessarily. It indicates the action executed successfully; continue investigation and remediation.'),
    ('A script is Pending in the Action Center. Has it run?', 'Not yet necessarily. Pending means the agent has not pulled the request.'),
    ('A domain has a Malicious verdict and a low-severity alert. Are those contradictory?', 'No. Verdict classifies the indicator; severity prioritizes the detection.'),
    ('A collection applet shows Warning. Is all data collection definitely stopped?', 'Not necessarily. Warning indicates a reported issue; inspect details and confirm whether data is arriving.')
]
for i,(q,a) in enumerate(questions,1):
    p = doc.add_paragraph()
    r = p.add_run(f'{i}. {q}')
    r.bold = True
    doc.add_paragraph(f'Answer: {a}')

doc.add_heading('8. Fast exam memory cues', level=1)
for item in [
    'Endpoint = the device/host record.',
    'Agent health/connectivity = whether the endpoint agent is operating and communicating.',
    'Isolated = network containment applied; not the same as cleaned or remediated.',
    'Incident/alert status = workflow progress.',
    'Severity = priority/impact; verdict = indicator classification; reliability = trust in the assessment/source.',
    'Action Center status = progress/result of a response or maintenance task.',
    'Connected/Warning/Error are often component-specific; read the object and status description rather than assuming one universal meaning.'
]:
    doc.add_paragraph(item, style='List Bullet')

doc.add_heading('Official documentation references', level=1)
refs = [
    ('Cortex XSIAM documentation home / administrator guide', 'https://docs-cortex.paloaltonetworks.com/r/Cortex-XSIAM/Cortex-XSIAM-Documentation'),
    ('Overview of the Action Center', 'https://docs-cortex.paloaltonetworks.com/r/Cortex-XSIAM/Cortex-XSIAM-3.x-Documentation/Overview-of-the-Action-Center'),
    ('Run agent scripts on an endpoint — execution statuses', 'https://docs-cortex.paloaltonetworks.com/r/Cortex-XSIAM/Cortex-XSIAM-3.x-Documentation/Run-agent-scripts-on-an-endpoint'),
    ('Troubleshoot Broker VM applet errors — Connected/Warning/Error', 'https://docs-cortex.paloaltonetworks.com/r/Cortex-XSIAM/Cortex-XSIAM-3.x-Documentation/Troubleshoot-Broker-VM-applet-errors'),
    ('Create an incident — incident workflow reference', 'https://docs-cortex.paloaltonetworks.com/r/Cortex-XSIAM/Cortex-XSIAM-Documentation/Create-an-incident')
]
for label, url in refs:
    p = doc.add_paragraph(style='List Bullet')
    p.add_run(label + ': ').bold = True
    p.add_run(url)

doc.add_paragraph(
    'Study note: This is an exam-oriented summary, not a guarantee that every status label appears in every tenant. '
    'Cortex XSIAM features and exact UI labels can vary by version, license, configuration, and object type.'
)

path = '/mnt/data/Cortex_XSIAM_Statuses_Exam_Guide.docx'
doc.save(path)
print(path)
