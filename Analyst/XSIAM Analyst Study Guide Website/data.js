/*
 * Study content for the Palo Alto Networks Certified XSIAM Analyst exam.
 * Domains, weights and objective numbering come from the official XSIAM Analyst Datasheet (August 2025).
 * Notes, flashcards and quiz questions are study aids written from general Cortex XSIAM knowledge.
 * They are NOT official exam items: confirm details in the Palo Alto Networks documentation.
 * Domain 0 = supporting SecOps topics listed under "Skills Required" in the datasheet (not weighted).
 */
window.STUDY_DATA = {
  domains: [
    {
      id: 1,
      title: "Alerting and Detection Processes",
      weight: 19,
      objectives: [
        { id: "1.1", text: "Identify and describe the different types of analytic alerts" },
        { id: "1.2", text: "Explain alert prioritization handling: incident scoring, alert starring, featured fields, incident domains" },
        { id: "1.3", text: "Configure custom prioritizations" },
        { id: "1.4", text: "Identify and describe alert sources and corresponding actions: correlations, XDR agent, BIOC, IOC" }
      ],
      notes: [
        {
          h: "Alert sources (1.4)",
          items: [
            "Correlation rules: XQL-based rules that run on a schedule over ingested data from any source and create alerts on matches.",
            "XDR agent alerts: raised by the endpoint agent's prevention and detection modules (malware, exploit, behavioral threat protection, etc.). The alert records the action taken, e.g. Prevented (Blocked) or Detected.",
            "BIOC (Behavioral Indicator of Compromise): matches behavior, such as a specific process, registry, file or network pattern. Can be mapped to MITRE ATT&CK.",
            "IOC (Indicator of Compromise): matches known-bad artifacts such as file hashes, IPs, domains, URLs and paths.",
            "Analytics and Analytics BIOC: detections produced by Cortex analytics (machine learning and behavioral baselining of normal activity). No rule writing is needed to get them.",
            "Other sources include NGFW/firewall threat logs and identity or cloud data, depending on what you ingest."
          ]
        },
        {
          h: "Prioritization (1.2, 1.3)",
          items: [
            "Alert severity: Informational, Low, Medium, High, Critical.",
            "Incident scoring: a score is calculated for each incident to help rank which to work first. Custom scoring rules let you raise or lower the score based on your own criteria.",
            "Alert starring: starred alerts mark activity you consider high priority (matched by criteria you configure). Incidents containing starred alerts are flagged as starred.",
            "Featured fields: important alert fields (such as hosts, users, IPs, process names) surfaced in the alert and incident views so analysts see the key context quickly. They can also be used to match against your own lists of critical assets.",
            "Incident domains: categorize incidents by the area they affect, for example Security, Health, Hunting, Posture and IT, so teams can filter and route work.",
            "Custom prioritization (1.3) = tailoring the above (scoring rules, starring rules, featured fields, severity changes) to reflect your organization's critical assets and risk."
          ]
        },
        {
          h: "Alert tuning and management",
          items: [
            "Alert exclusions suppress alerts that match defined criteria. Rule exceptions and disabling rules reduce noise from a specific detection.",
            "Prefer targeted exceptions over disabling a whole detection so coverage is not lost.",
            "Review false positives regularly and adjust severity, schedule or logic of rules."
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Incident Handling and Response",
      weight: 20,
      objectives: [
        { id: "2.1", text: "Explain the incident creation process" },
        { id: "2.2", text: "Review and investigate alert evidence: forensics, ITDR, causality chain, timeline" },
        { id: "2.3", text: "Identify, analyze, and respond to security events and incidents" },
        { id: "2.4", text: "Apply the native automation response action" },
        { id: "2.5", text: "Identify, hunt, and investigate leads and IOCs" },
        { id: "2.6", text: "Interpret incident context data" },
        { id: "2.7", text: "Differentiate between alert grouping and data stitching" }
      ],
      notes: [
        {
          h: "Incident creation and grouping (2.1, 2.7)",
          items: [
            "Alerts are grouped into incidents, so analysts work one incident that tells the attack story instead of many separate alerts. (The newer UI may say 'case'; the datasheet says 'incident'.)",
            "Alert grouping = combining related alerts into one incident, based on shared attributes such as the same host, user, causality chain or time window.",
            "Data stitching = enriching and linking data from different sources, for example joining network/firewall logs with endpoint process data so a network event gets the causality and process context.",
            "Memory aid: grouping combines ALERTS into incidents; stitching combines DATA from different sources to add context."
          ]
        },
        {
          h: "Investigating evidence (2.2, 2.5)",
          items: [
            "Causality chain (Causality View): process tree showing how a process was started and what it did. The Causality Group Owner (CGO) is the root process that started the chain.",
            "Timeline: chronological view of events related to the alert, useful for sequencing and scoping.",
            "Forensics: collect artifacts from endpoints (event logs, registry, Prefetch, Shimcache/Amcache and similar) to reconstruct activity that live telemetry may not show.",
            "ITDR (Identity Threat Detection and Response): detects and investigates identity-based threats (suspicious sign-ins, privilege abuse, credential attacks) using identity data such as directory and identity provider logs.",
            "Hunting for IOCs: pivot from artifacts (hashes, IPs, domains, users) into XQL queries to find other affected assets and scope the incident."
          ]
        },
        {
          h: "Response and context (2.3, 2.4, 2.6)",
          items: [
            "Native response actions run from the alert or incident: isolate endpoint, block or allow a hash, terminate process, run a malware scan, retrieve a file, run a script.",
            "Incident context data holds the structured data for the incident (alerts, assets, artifacts, playbook outputs). Playbooks read and write it.",
            "The War Room logs commands, notes and automation output for the incident.",
            "Typical flow: triage severity and score, review alerts and causality chain, scope with XQL, enrich artifacts with threat intel, contain, document, then resolve with a reason (e.g. Threat Handled, False Positive, Known Issue, Duplicate)."
          ]
        }
      ]
    },
    {
      id: 3,
      title: "Automation and Playbooks",
      weight: 15,
      objectives: [
        { id: "3.1", text: "Use playbooks for automated incident response" },
        { id: "3.2", text: "Identify and describe playbook components: task types, sub-playbooks, error handling" },
        { id: "3.3", text: "Explain the purpose of the playground" }
      ],
      notes: [
        {
          h: "Playbooks (3.1)",
          items: [
            "A playbook is a visual workflow of tasks that automates investigation and response.",
            "Playbooks can run automatically when an incident or alert matches the trigger conditions, or be started manually.",
            "Manual tasks let a playbook pause for an analyst to act or approve, so analysts can interact with the playbook to progress an investigation.",
            "The Work Plan shows playbook progress in the incident. Context data stores task outputs and is referenced with ${path.to.value}."
          ]
        },
        {
          h: "Components (3.2)",
          items: [
            "Task types: standard (automation: runs a command or script), conditional (branches on data), manual (needs analyst action), data collection (asks a person for input), section header (organizes the layout), and playbook (a sub-playbook).",
            "Sub-playbooks: reusable playbooks called from a parent playbook as a task. They keep complex logic modular and reduce duplication.",
            "Error handling: configure what a task does when it fails, for example continue on error, stop on error, or retry, so one failed command does not break the whole response.",
            "Integrations connect to external products. An integration instance is one configured connection (URL, credentials). Commands run with ! syntax, e.g. !ip ip=8.8.8.8."
          ]
        },
        {
          h: "Playground (3.3)",
          items: [
            "The playground is a sandbox War Room, not tied to any real incident.",
            "Use it to test commands, scripts and integrations, and to experiment with context data safely before using them in playbooks or live investigations."
          ]
        }
      ]
    },
    {
      id: 4,
      title: "Data Analysis with XQL",
      weight: 14,
      objectives: [
        { id: "4.1", text: "Identify and describe Cortex Data Models (XDMs)" },
        { id: "4.2", text: "Use XDMs to analyze security events" },
        { id: "4.3", text: "Use XQL to query datasets" },
        { id: "4.4", text: "Explain XQL data structure: syntax, schema, data sources" },
        { id: "4.5", text: "Identify and describe XQL options: Query Library, XQL Helper, scheduled queries" }
      ],
      notes: [
        {
          h: "XDM (4.1, 4.2)",
          items: [
            "The Cortex Data Model (XDM) is a normalized schema. Data modeling rules map raw vendor fields to XDM fields so one query can analyze events from many sources.",
            "XDM fields use the xdm. prefix, e.g. xdm.source.ipv4, xdm.target.host.hostname, xdm.event.type.",
            "Query XDM with: datamodel dataset = <dataset> (or datamodel to cover all modeled datasets), instead of dataset = <dataset>."
          ]
        },
        {
          h: "XQL syntax and structure (4.3, 4.4)",
          items: [
            "An XQL query is a pipeline of stages separated by |. Each stage works on the output of the previous one.",
            "Data sources: dataset = <name> (raw/native data, e.g. xdr_data), datamodel dataset = <name> (XDM), preset = <name> (predefined views such as xdr_process), and lookups.",
            "Common stages: filter, fields, alter, comp, sort, limit, dedup, join, union, arrayexpand, bin, top, window.",
            "comp aggregates (count(), count_distinct(), sum(), avg(), min(), max(), values()); use by <field> to group.",
            "Operators: =, !=, contains, in, incidr (IP in CIDR), ~= (regex). Comments: // and /* */.",
            "Schema: each dataset has defined fields and types. Use the schema view / dataset management to see them, and cast with functions such as to_string() and to_integer() when needed.",
            "The time range is chosen in the query UI (time picker), not inside the query."
          ],
          code: `dataset = xdr_data
| filter event_type = ENUM.PROCESS and agent_hostname = "WS-01"
| alter cmd = lowercase(action_process_image_command_line)
| filter cmd contains "powershell"
| fields _time, agent_hostname, actor_process_image_name, cmd
| sort desc _time
| limit 100`
        },
        {
          h: "Aggregation example",
          items: [
            "Top talkers: count connections and unique remote IPs per host, then sort."
          ],
          code: `dataset = xdr_data
| filter event_type = ENUM.NETWORK
| comp count() as connections, count_distinct(action_remote_ip) as unique_ips by agent_hostname
| sort desc connections
| limit 20`
        },
        {
          h: "Data sources and ingestion: Broker VM (4.4.3)",
          items: [
            "The Broker VM is a virtual machine you deploy on-prem (or in your own cloud) to collect data and relay it to XSIAM. It is how most on-prem and third-party logs get in without a Cortex agent.",
            "It runs applets (modules), for example the Syslog Collector (firewalls, proxies, network devices), Windows Event Collector, Netflow collector, Kafka and database collectors, and a Files and Folders collector. It can also act as an Agent Proxy for endpoints that cannot reach the cloud directly.",
            "Ingested third-party data lands in a raw dataset named <Vendor>_<Product>_raw (for example cisco_asa_raw). You query it with dataset = <name>, or with datamodel dataset = <name> once a data modeling rule maps it to XDM.",
            "Other ingestion paths: HTTP collector, cloud collectors and integrations (AWS, Azure, GCP, SaaS, identity), and Marketplace content packs that bundle parsers, rules and dashboards.",
            "Broker VM vs agent: the agent is endpoint software that sends endpoint telemetry (xdr_data). The Broker VM is a collection appliance for other log sources.",
            "Missing data checklist: is the source onboarded, is the Broker VM connected and healthy (Settings > Configurations > Data Broker > Broker VMs), is the dataset name right, is the time range wide enough, is the dataset restricted for your role.",
            "Note: the official datasheet blueprint lists 'data sources' (4.4.3) but does not name Broker VM. It is background knowledge that explains where datasets come from."
          ]
        },
        {
          h: "XQL options (4.5)",
          items: [
            "Query Library: saved and predefined queries you can reuse, organize and share.",
            "XQL Helper: assists with building queries (guidance on stages and functions) so you write correct syntax faster.",
            "Scheduled queries: run a saved query automatically at set intervals, useful for recurring checks and reporting.",
            "Queries are also the basis for custom dashboard widgets and correlation rules."
          ]
        }
      ]
    },
    {
      id: 5,
      title: "Endpoint Security Management",
      weight: 12,
      objectives: [
        { id: "5.1", text: "Validate endpoint profiles and policies" },
        { id: "5.2", text: "Validate agent operational status" },
        { id: "5.3", text: "Monitor endpoint activities" },
        { id: "5.4", text: "Respond to endpoint alerts and incidents: live terminal, endpoint isolation, malware scan, endpoint file retrieval" }
      ],
      notes: [
        {
          h: "Profiles, policies and status (5.1, 5.2)",
          items: [
            "A policy rule links a profile to target endpoints. Rules are evaluated top-down and the first matching rule applies.",
            "Profile types include Prevention (malware, exploit, behavioral threat protection, restrictions), Agent Settings, Exceptions, and Host-based profiles (device control, host firewall, disk encryption).",
            "Validate that an endpoint has the intended profile and policy by checking the endpoint details and the policy rule order.",
            "Connection status values: Connected, Disconnected, Connection Lost, Uninstalled. Also check agent version, OS, last seen and protection status."
          ]
        },
        {
          h: "Monitoring and response (5.3, 5.4)",
          items: [
            "Monitor endpoint activity through endpoint telemetry (xdr_data and presets), alerts, and endpoint details.",
            "Live terminal: remote interactive session to investigate and respond on the host.",
            "Endpoint isolation: blocks network communication except with the Cortex tenant, containing the host while keeping management access.",
            "Malware scan: run an on-demand scan of the endpoint.",
            "Endpoint file retrieval: pull a file from the endpoint to the platform for analysis.",
            "The Action Center tracks the status and history of actions sent to endpoints."
          ]
        }
      ]
    },
    {
      id: 6,
      title: "Threat Intelligence Management and ASM",
      weight: 20,
      objectives: [
        { id: "6.1", text: "Import and manage indicators" },
        { id: "6.2", text: "Validate artifacts, verdicts, reputations, and impact" },
        { id: "6.3", text: "Explain the process of creating prevention and detection indicator rules" },
        { id: "6.4", text: "Explain the process of verdict management" },
        { id: "6.5", text: "Explain indicator relationships" },
        { id: "6.6", text: "Validate and monitor asset inventory" },
        { id: "6.7", text: "Use the attack surface threat response center to identify, review, assess, research, and remediate emerging threats" },
        { id: "6.8", text: "Explain attack surface rules functionality" }
      ],
      notes: [
        {
          h: "Threat Intel Management (6.1 to 6.5)",
          items: [
            "Indicators (IPs, domains, URLs, hashes, emails) are imported from feed integrations, uploaded files, or created manually, and can be extracted from incidents.",
            "Reputation (verdict) scale: 0 Unknown, 1 Good, 2 Suspicious, 3 Bad. Validate artifacts by checking their verdict, source, reliability and where else they appear.",
            "Indicator rules: detection rules create alerts when an indicator is seen in your data; prevention rules push block actions to agents (for example blocking a hash).",
            "Verdict management: review and change the verdict of an artifact (for example override a wrong verdict or add a hash to an allow or block list). Use exclusions for trusted indicators.",
            "Indicator relationships link indicators to each other and to threat actors, malware families and campaigns (e.g. 'related to', 'used by'), helping you pivot and assess impact.",
            "Indicators have expiration so stale intelligence is retired or refreshed."
          ]
        },
        {
          h: "Attack Surface Management (6.6 to 6.8)",
          items: [
            "Asset inventory: a record of assets discovered from ingested data and attack surface scanning (hosts, IPs, domains, cloud resources, etc.). Validate and monitor it to find unmanaged or unexpected assets.",
            "Attack surface threat response center: shows emerging threats (such as newly disclosed vulnerabilities) and lets you identify affected assets, review and assess exposure, research the threat, and remediate.",
            "Attack surface rules: detection logic that evaluates assets for exposures or risky configurations and raises attack surface issues. Rules can be reviewed, enabled or disabled, and their severity understood.",
            "Think of the workflow as: discover assets, find exposures with rules, track emerging threats in the response center, then remediate."
          ]
        }
      ]
    },
    {
      id: 0,
      title: "Supporting SecOps Topics (unweighted)",
      weight: 0,
      objectives: [
        { id: "SO", text: "MITRE ATT&CK framework, incident response plans, investigative lifecycle" },
        { id: "SO", text: "Dashboards and reports: compliance, incident summaries, coverage status, leadership briefings" },
        { id: "SO", text: "Analytical abilities: forensics, threat intelligence analysis, asset management" }
      ],
      notes: [
        {
          h: "MITRE ATT&CK and IR",
          items: [
            "MITRE ATT&CK is a knowledge base of adversary tactics and techniques. Enterprise tactics in order: Reconnaissance, Resource Development, Initial Access, Execution, Persistence, Privilege Escalation, Defense Evasion, Credential Access, Discovery, Lateral Movement, Collection, Command and Control, Exfiltration, Impact.",
            "Tactics = the attacker's goal (the 'why'). Techniques = how the goal is achieved (the 'how').",
            "NIST incident response lifecycle: Preparation; Detection and Analysis; Containment, Eradication and Recovery; Post-Incident Activity (lessons learned).",
            "An incident response plan defines roles, procedures, communication and escalation before an incident occurs."
          ]
        },
        {
          h: "Dashboards and reports",
          items: [
            "Dashboards are built from widgets (many based on XQL queries) and give live operational views.",
            "Reports are generated on demand or on a schedule, commonly as PDF, for compliance evidence, incident summaries, security coverage status and leadership briefings.",
            "Use dashboards for SOC operations and reports for periodic stakeholder summaries."
          ]
        }
      ]
    }
  ],

  flashcards: [
    // Domain 1
    { d: 1, q: "Name the alert sources listed in the blueprint for objective 1.4.", a: "Correlations, XDR agent, XDR BIOC and XDR IOC." },
    { d: 1, q: "BIOC vs IOC: what is the difference?", a: "A BIOC matches suspicious behavior patterns. An IOC matches known-bad artifacts such as hashes, IPs, domains and URLs." },
    { d: 1, q: "What is a correlation rule?", a: "An XQL-based rule that runs on a schedule over data from any ingested source and generates alerts when it matches." },
    { d: 1, q: "What do analytics detections rely on?", a: "Machine learning and behavioral baselining of normal activity. No analyst-written rule is required." },
    { d: 1, q: "What is the purpose of incident scoring?", a: "To rank incidents so analysts can prioritize which to work first. Custom scoring rules can adjust the score." },
    { d: 1, q: "What does alert starring do?", a: "Marks alerts matching configured criteria as high priority; incidents containing starred alerts are flagged as starred." },
    { d: 1, q: "What are featured fields?", a: "Key alert fields (hosts, users, IPs, process names, etc.) highlighted in alert and incident views to give quick context." },
    { d: 1, q: "What are incident domains?", a: "Categories (for example Security, Health, Hunting, Posture, IT) that describe the area an incident affects, used to filter and route work." },
    { d: 1, q: "List the alert severity levels.", a: "Informational, Low, Medium, High, Critical." },
    { d: 1, q: "What is the best way to reduce noise from a rule that fires on a known-benign tool?", a: "Add a targeted exception or alert exclusion rather than disabling the whole detection." },
    // Domain 2
    { d: 2, q: "Alert grouping vs data stitching?", a: "Grouping combines related alerts into one incident. Stitching links data from different sources (e.g. firewall logs with endpoint process data) to add context." },
    { d: 2, q: "What is the Causality Group Owner (CGO)?", a: "The root process that started a causality chain of related events." },
    { d: 2, q: "What does the causality chain show?", a: "A process tree: how a process was started and the actions it and its children performed." },
    { d: 2, q: "What does the timeline show?", a: "Chronological events related to the alert, used for sequencing and scoping." },
    { d: 2, q: "What does ITDR stand for and cover?", a: "Identity Threat Detection and Response: detecting and investigating identity-based threats such as suspicious sign-ins and privilege abuse." },
    { d: 2, q: "Why group alerts into incidents?", a: "To present the full attack story in one place and reduce analyst workload." },
    { d: 2, q: "Give examples of native response actions.", a: "Isolate endpoint, block or allow a hash, terminate process, malware scan, file retrieval, run script." },
    { d: 2, q: "What is incident context data?", a: "The structured data attached to an incident (alerts, assets, artifacts, playbook outputs) that playbooks read and write." },
    { d: 2, q: "What is the War Room?", a: "The incident workspace that records commands, notes and automation output." },
    { d: 2, q: "How would you hunt for an IOC across your environment?", a: "Pivot from the artifact (hash, IP, domain) into XQL queries to find other hosts and users that touched it." },
    // Domain 3
    { d: 3, q: "What is a playbook?", a: "A visual workflow of tasks that automates investigation and response." },
    { d: 3, q: "List the playbook task types.", a: "Standard, conditional, manual, data collection, section header and playbook (sub-playbook)." },
    { d: 3, q: "What is a sub-playbook?", a: "A reusable playbook called as a task from a parent playbook, keeping logic modular." },
    { d: 3, q: "What does a conditional task do?", a: "Branches the playbook based on data or conditions." },
    { d: 3, q: "What is a manual task for?", a: "Pauses the playbook so an analyst can act or approve, then it continues." },
    { d: 3, q: "What is the playground?", a: "A sandbox War Room, not tied to an incident, for testing commands, scripts and integrations safely." },
    { d: 3, q: "Why configure error handling on tasks?", a: "So a failed task can continue, stop or retry in a controlled way instead of breaking the whole response." },
    { d: 3, q: "How do you reference context data in a playbook?", a: "With the ${path.to.value} syntax." },
    { d: 3, q: "What is an integration instance?", a: "One configured connection (URL, credentials, parameters) to an external product." },
    // Domain 4
    { d: 4, q: "What is XDM?", a: "The Cortex Data Model: a normalized schema that data modeling rules map raw vendor data onto so queries span sources." },
    { d: 4, q: "How do you query XDM data?", a: "Start with datamodel dataset = <name> (or datamodel) instead of dataset = <name>." },
    { d: 4, q: "How are XQL stages separated?", a: "With the pipe character (|)." },
    { d: 4, q: "Which XQL stage aggregates data?", a: "comp, optionally with by <field>." },
    { d: 4, q: "Which stage creates or changes a field?", a: "alter." },
    { d: 4, q: "Which operator tests membership in a CIDR range?", a: "incidr." },
    { d: 4, q: "Name three XQL data source types.", a: "dataset (raw data, e.g. xdr_data), datamodel dataset (XDM), preset (predefined views, e.g. xdr_process). Lookups are another." },
    { d: 4, q: "What is a Broker VM?", a: "A virtual machine deployed on-prem or in your own cloud that collects logs and relays them to XSIAM. It runs applets such as the Syslog Collector." },
    { d: 4, q: "Which Broker VM applet ingests firewall and network device logs?", a: "The Syslog Collector." },
    { d: 4, q: "How do the Cortex agent and the Broker VM differ?", a: "The agent is endpoint software sending endpoint telemetry (xdr_data). The Broker VM is a collection appliance for other sources such as syslog." },
    { d: 4, q: "What is the dataset naming convention for ingested third-party data?", a: "<Vendor>_<Product>_raw, for example cisco_asa_raw." },
    { d: 4, q: "Where do you check Broker VM status?", a: "Settings > Configurations > Data Broker > Broker VMs." },
    { d: 4, q: "Name ingestion paths for third-party logs besides the Broker VM.", a: "HTTP collector, cloud collectors and integrations, and Marketplace content packs." },
    { d: 4, q: "What is the Query Library?", a: "A collection of saved and predefined queries you can reuse and share." },
    { d: 4, q: "What is the XQL Helper?", a: "A tool that assists with building XQL queries and syntax." },
    { d: 4, q: "What are scheduled queries?", a: "Saved queries that run automatically at set intervals." },
    { d: 4, q: "How do you filter process events in xdr_data?", a: "filter event_type = ENUM.PROCESS" },
    { d: 4, q: "What does arrayexpand do?", a: "Expands an array field into separate rows, one per element." },
    // Domain 5
    { d: 5, q: "How are endpoint policy rules evaluated?", a: "Top-down; the first rule whose targets match the endpoint applies." },
    { d: 5, q: "What does endpoint isolation do?", a: "Blocks the endpoint's network traffic except communication with the Cortex tenant." },
    { d: 5, q: "What is Live Terminal?", a: "A remote interactive session on an endpoint for live investigation and response." },
    { d: 5, q: "Name the endpoint connection statuses.", a: "Connected, Disconnected, Connection Lost and Uninstalled." },
    { d: 5, q: "What is endpoint file retrieval?", a: "A response action that pulls a file from an endpoint to the platform for analysis." },
    { d: 5, q: "What does an Exceptions profile do?", a: "Lets trusted processes, files or paths avoid prevention, reducing false positives." },
    { d: 5, q: "Where do you track actions sent to endpoints?", a: "The Action Center." },
    { d: 5, q: "Name the endpoint response actions in objective 5.4.", a: "Live terminal, endpoint isolation, malware scan and endpoint file retrieval." },
    // Domain 6
    { d: 6, q: "What are the reputation scores?", a: "0 Unknown, 1 Good, 2 Suspicious, 3 Bad." },
    { d: 6, q: "Where do indicators come from?", a: "Feed integrations, file uploads, manual creation, and extraction from incidents." },
    { d: 6, q: "Detection vs prevention indicator rules?", a: "Detection rules generate alerts when the indicator is seen. Prevention rules push blocking to agents (e.g. block a hash)." },
    { d: 6, q: "What is verdict management?", a: "Reviewing and changing the verdict of an artifact (e.g. overriding a verdict or using allow/block lists)." },
    { d: 6, q: "What are indicator relationships?", a: "Links between indicators and to threat actors, malware and campaigns that help you pivot and assess impact." },
    { d: 6, q: "Why set indicator expiration?", a: "To retire or refresh stale intelligence so detections stay accurate." },
    { d: 6, q: "What is the asset inventory?", a: "A record of assets discovered from ingested data and attack surface scanning; validated and monitored to find unmanaged or unexpected assets." },
    { d: 6, q: "What is the attack surface threat response center for?", a: "Identifying, reviewing, assessing, researching and remediating emerging threats against your assets." },
    { d: 6, q: "What are attack surface rules?", a: "Logic that evaluates assets for exposures or risky configurations and raises attack surface issues." },
    // Domain 0
    { d: 0, q: "Which MITRE ATT&CK tactic comes right after Initial Access?", a: "Execution." },
    { d: 0, q: "Tactic vs technique in MITRE ATT&CK?", a: "A tactic is the attacker's goal (why); a technique is how it is achieved (how)." },
    { d: 0, q: "List the NIST incident response phases.", a: "Preparation; Detection and Analysis; Containment, Eradication and Recovery; Post-Incident Activity." },
    { d: 0, q: "Dashboard vs report?", a: "Dashboards give live operational views from widgets; reports give scheduled or on-demand summaries (often PDF) for stakeholders." },
    { d: 0, q: "What are dashboard widgets often built from?", a: "XQL queries." }
  ],

  // answer = zero-based index of the correct option
  questions: [
    // Domain 1
    { d: 1, q: "Which detection type matches known-bad file hashes, IPs and domains?", options: ["BIOC", "Analytics", "IOC", "Correlation rule"], answer: 2, why: "IOCs match known-bad artifacts; BIOCs match behavior." },
    { d: 1, q: "Which alert source uses scheduled XQL queries over data from any ingested source?", options: ["XDR agent", "Correlation rule", "IOC", "Alert starring"], answer: 1, why: "Correlation rules are XQL-based and run on a schedule." },
    { d: 1, q: "What is the primary purpose of incident scoring?", options: ["Encrypt incident data", "Assign incidents to a playbook", "Help analysts prioritize which incidents to work first", "Delete low-value alerts"], answer: 2, why: "The score ranks incidents for prioritization." },
    { d: 1, q: "A team wants alerts on their crown-jewel servers treated as high priority. What should they configure?", options: ["Alert starring based on matching criteria", "A scheduled query", "A new XDM mapping", "A malware scan"], answer: 0, why: "Starring flags alerts matching your criteria as high priority." },
    { d: 1, q: "Which describes featured fields?", options: ["Fields that hold encryption keys", "Key fields highlighted in alert and incident views for quick context", "Fields excluded from XQL", "Agent configuration fields"], answer: 1, why: "Featured fields surface hosts, users, IPs and similar context." },
    { d: 1, q: "Which detection does not require an analyst to write a rule and baselines normal behavior?", options: ["Analytics", "BIOC", "IOC", "Correlation rule"], answer: 0, why: "Analytics detections come from ML and behavioral baselining." },
    { d: 1, q: "A BIOC fires constantly for a sanctioned admin tool. What is the best tuning step?", options: ["Disable all BIOCs", "Add a targeted exception for the benign activity", "Raise severity to Critical", "Ignore the alerts"], answer: 1, why: "Targeted exceptions cut noise without losing coverage." },
    { d: 1, q: "Which of these is an incident domain?", options: ["Hunting", "Playground", "Sandbox", "Lookup"], answer: 0, why: "Domains such as Security, Health, Hunting, Posture and IT categorize incidents." },
    // Domain 2
    { d: 2, q: "Which statement correctly distinguishes alert grouping from data stitching?", options: ["Grouping merges datasets; stitching merges incidents", "Grouping combines related alerts into incidents; stitching links data from different sources to add context", "They are the same feature", "Stitching deletes duplicate alerts"], answer: 1, why: "Grouping works on alerts; stitching links data from multiple sources." },
    { d: 2, q: "What is the Causality Group Owner (CGO)?", options: ["The incident assignee", "The root process of a causality chain", "The dataset owner", "A playbook author"], answer: 1, why: "The CGO started the chain of related events." },
    { d: 2, q: "Which view best shows how a malicious process was launched and what it spawned?", options: ["Dashboard", "Causality chain", "Query Library", "Asset inventory"], answer: 1, why: "The causality chain is a parent/child process tree." },
    { d: 2, q: "Which capability detects and investigates identity-based threats such as suspicious sign-ins?", options: ["ITDR", "Live terminal", "Malware scan", "Scheduled query"], answer: 0, why: "ITDR = Identity Threat Detection and Response." },
    { d: 2, q: "You need to see events in the order they happened around an alert. Which view?", options: ["Timeline", "Asset inventory", "Playground", "Indicator list"], answer: 0, why: "The timeline orders related events chronologically." },
    { d: 2, q: "Where is structured incident data such as alerts, assets and playbook outputs stored for use by playbooks?", options: ["Incident context data", "Query Library", "Policy rule", "Dashboard"], answer: 0, why: "Context data holds the incident's structured information." },
    { d: 2, q: "Which is a typical first step when starting an incident investigation?", options: ["Resolve it immediately", "Review severity, alerts and the causality chain", "Uninstall the agent", "Build a dashboard"], answer: 1, why: "Triage first, then scope, enrich, contain and document." },
    { d: 2, q: "To find other hosts that connected to a malicious IP found in an incident, you should...", options: ["Run an XQL query pivoting on that IP", "Reboot the endpoint", "Create a new policy rule", "Disable the BIOC"], answer: 0, why: "Hunting for IOCs means pivoting artifacts into queries." },
    // Domain 3
    { d: 3, q: "Which playbook task type pauses for an analyst to perform an action?", options: ["Conditional", "Manual", "Section header", "Standard"], answer: 1, why: "Manual tasks wait for analyst action." },
    { d: 3, q: "What is the main benefit of a sub-playbook?", options: ["Faster agent updates", "Reusable, modular logic called from other playbooks", "Stores indicators", "Replaces XQL"], answer: 1, why: "Sub-playbooks avoid duplication and keep playbooks modular." },
    { d: 3, q: "What is the playground used for?", options: ["Production incident response", "Testing commands and scripts in a sandbox War Room not tied to an incident", "Storing threat intel", "Scheduling reports"], answer: 1, why: "The playground is a safe place to experiment." },
    { d: 3, q: "Which task type branches the workflow based on data?", options: ["Conditional", "Manual", "Data collection", "Section header"], answer: 0, why: "Conditional tasks evaluate data and route the flow." },
    { d: 3, q: "Why configure error handling on a task?", options: ["To control how the playbook behaves when the task fails", "To encrypt task output", "To speed up queries", "To skip approvals"], answer: 0, why: "Error handling sets continue, stop or retry behavior." },
    { d: 3, q: "How is a value in context data referenced in a playbook?", options: ["#path", "${path.to.value}", "<<path>>", "@path"], answer: 1, why: "The ${...} syntax references context data." },
    { d: 3, q: "Which task type is used to ask a person for input during a playbook?", options: ["Data collection", "Standard", "Sub-playbook", "Section header"], answer: 0, why: "Data collection tasks gather input from users." },
    // Domain 4
    { d: 4, q: "Which stage groups and aggregates data in XQL?", options: ["alter", "comp", "fields", "limit"], answer: 1, why: "comp performs aggregations, optionally with by." },
    { d: 4, q: "What character separates stages in an XQL query?", options: [";", ",", "|", "&"], answer: 2, why: "XQL is a pipeline separated by |." },
    { d: 4, q: "How does a query start when analyzing normalized XDM data?", options: ["dataset = xdm", "datamodel dataset = <name>", "select * from xdm", "preset = xdm"], answer: 1, why: "XDM queries begin with datamodel dataset = <name>." },
    { d: 4, q: "What is the main benefit of XDM?", options: ["Smaller storage", "A normalized schema so one query spans many sources", "Faster agent installs", "Automatic playbooks"], answer: 1, why: "Modeling rules map vendor fields into a common schema." },
    { d: 4, q: "Which operator checks whether an IP falls in a subnet?", options: ["contains", "between", "incidr", "~="], answer: 2, why: "incidr tests CIDR membership." },
    { d: 4, q: "Which XQL option lets a saved query run automatically at set intervals?", options: ["Scheduled queries", "Playground", "Featured fields", "Verdict management"], answer: 0, why: "Scheduled queries run on a schedule." },
    { d: 4, q: "Which resource holds saved and predefined queries you can reuse?", options: ["Query Library", "Work Plan", "Action Center", "Asset inventory"], answer: 0, why: "The Query Library stores reusable queries." },
    { d: 4, q: "Which query returns the 10 hosts with the most process events?", options: ["dataset = xdr_data | filter event_type = ENUM.PROCESS | comp count() as c by agent_hostname | sort desc c | limit 10", "dataset = xdr_data | alter c = 10", "dataset = xdr_data | fields agent_hostname | limit 10", "preset = hosts | count"], answer: 0, why: "Filter, aggregate by host, sort descending, then limit." },
    { d: 4, q: "Which stage would you use to create a lowercase copy of a command-line field?", options: ["dedup", "bin", "alter", "union"], answer: 2, why: "alter creates or modifies fields, e.g. alter x = lowercase(field)." },
    { d: 4, q: "Your organization wants syslog from an on-prem firewall in XSIAM. Which component collects it?", options: ["Cortex agent", "Broker VM Syslog Collector", "Playground", "Scheduled query"], answer: 1, why: "The Broker VM's Syslog Collector applet receives syslog and forwards it to XSIAM." },
    { d: 4, q: "Third-party logs ingested through a Broker VM typically land in which kind of dataset?", options: ["xdr_data", "<Vendor>_<Product>_raw", "A lookup", "A preset"], answer: 1, why: "Ingestion creates raw datasets named <Vendor>_<Product>_raw." },
    { d: 4, q: "An analyst finds no events from a syslog source. Which is a sensible first check?", options: ["Rewrite the correlation rule", "Confirm the Broker VM is connected and the source is onboarded", "Delete the dataset", "Raise the incident score"], answer: 1, why: "Missing data is usually an onboarding or collector health problem." },
    { d: 4, q: "What is the main difference between the Cortex agent and a Broker VM?", options: ["The agent runs on endpoints, the Broker VM collects other log sources", "They are the same", "The Broker VM replaces XDM", "The agent only handles syslog"], answer: 0, why: "Agent = endpoint telemetry. Broker VM = collection appliance for other sources." },
    // Domain 5
    { d: 5, q: "Two policy rules match an endpoint. Which applies?", options: ["The last one", "Both, merged", "The first matching rule from the top", "The newest rule"], answer: 2, why: "Policy rules are evaluated top-down; the first match applies." },
    { d: 5, q: "After isolating an endpoint, what communication is still allowed?", options: ["All web traffic", "SMB file shares", "Communication with the Cortex tenant", "None"], answer: 2, why: "Isolation keeps the agent connected to the tenant." },
    { d: 5, q: "Which action gives you a remote interactive session on a host?", options: ["Live terminal", "Query Library", "Verdict management", "Playbook debugger"], answer: 0, why: "Live terminal is the remote shell for investigation." },
    { d: 5, q: "You want a suspicious file from an endpoint for analysis. Which action?", options: ["Endpoint isolation", "Endpoint file retrieval", "Alert exclusion", "Scheduled query"], answer: 1, why: "File retrieval pulls the file to the platform." },
    { d: 5, q: "Which is NOT a standard endpoint connection status?", options: ["Connected", "Connection Lost", "Uninstalled", "Quarantined"], answer: 3, why: "Statuses are Connected, Disconnected, Connection Lost and Uninstalled." },
    { d: 5, q: "Where can you confirm whether a script or scan sent to an endpoint completed?", options: ["Action Center", "Marketplace", "Indicator list", "Dashboard theme"], answer: 0, why: "The Action Center tracks action status." },
    { d: 5, q: "Which profile lets a trusted internal tool avoid being blocked?", options: ["Exceptions profile", "Device control profile", "Disk encryption profile", "Agent installer"], answer: 0, why: "Exceptions profiles allow trusted items to bypass prevention." },
    // Domain 6
    { d: 6, q: "In threat intel management, which reputation score means Bad?", options: ["0", "1", "2", "3"], answer: 3, why: "0 Unknown, 1 Good, 2 Suspicious, 3 Bad." },
    { d: 6, q: "Which rule type pushes a block action for a hash to agents?", options: ["Prevention indicator rule", "Detection indicator rule", "Scheduled query", "Featured field"], answer: 0, why: "Prevention rules block; detection rules alert." },
    { d: 6, q: "What do indicator relationships help you do?", options: ["Link indicators to each other and to actors or malware to pivot and assess impact", "Resize dashboards", "Schedule reports", "Update agents"], answer: 0, why: "Relationships show how indicators connect to wider threats." },
    { d: 6, q: "How are indicators commonly kept current and relevant?", options: ["Setting expiration", "Disabling feeds", "Removing relationships", "Using the playground"], answer: 0, why: "Expiration retires or refreshes stale indicators." },
    { d: 6, q: "Which feature surfaces emerging threats and helps you identify affected assets and remediate?", options: ["Attack surface threat response center", "Timeline", "Query Library", "Live terminal"], answer: 0, why: "The threat response center covers identify, review, assess, research and remediate." },
    { d: 6, q: "What do attack surface rules do?", options: ["Evaluate assets for exposures and raise attack surface issues", "Block hashes on endpoints", "Group alerts into incidents", "Run playbooks"], answer: 0, why: "ASM rules detect exposures or risky configurations on assets." },
    { d: 6, q: "Why validate and monitor the asset inventory?", options: ["To find unmanaged or unexpected assets", "To rename datasets", "To edit XDM", "To score incidents"], answer: 0, why: "Inventory visibility reveals unknown or unmanaged assets." },
    { d: 6, q: "A hash was given a wrong verdict. Which process lets you correct it?", options: ["Verdict management", "Alert starring", "Sub-playbooks", "Scheduled queries"], answer: 0, why: "Verdict management reviews and changes artifact verdicts." },
    // Domain 0
    { d: 0, q: "In MITRE ATT&CK, what is a tactic?", options: ["A specific tool", "The adversary's goal", "A malware family", "A log source"], answer: 1, why: "Tactics are the why; techniques are the how." },
    { d: 0, q: "Which phase of the NIST IR lifecycle includes lessons learned?", options: ["Preparation", "Detection and Analysis", "Containment, Eradication and Recovery", "Post-Incident Activity"], answer: 3, why: "Lessons learned belong to post-incident activity." },
    { d: 0, q: "A leader wants a weekly PDF summary of incidents. What fits best?", options: ["A scheduled report", "Live terminal", "An IOC rule", "A sub-playbook"], answer: 0, why: "Reports are scheduled and delivered, commonly as PDF." },
    { d: 0, q: "Which MITRE ATT&CK tactic is about moving between systems in a network?", options: ["Discovery", "Lateral Movement", "Exfiltration", "Impact"], answer: 1, why: "Lateral Movement covers pivoting between systems." }
  ]
};
