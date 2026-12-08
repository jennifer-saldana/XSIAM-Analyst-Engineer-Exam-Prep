[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Palo Alto Networks Certified XSIAM Engineer: Domain 1, Planning and Installation (22%)

> Written for an engineer who needs to pass the XSIAM Engineer exam and then deploy a real tenant. Blueprint source: *XSIAM Engineer Datasheet, August 2025*. Docs snapshot: fetched 2026-12-08 from `cortex-docs.paloaltonetworks.com`.
> This is the **Read First** file for Domain 1. Domain 1 is the second-heaviest domain after Domain 2 (30%) and carries 22% of the exam.

---

## 1. Scope and weight

Domain 1 covers everything between "we bought XSIAM" and "data and agents are flowing and the right people can log in". It is about **deciding** (sizing, regions, prerequisites), **opening the network** (firewall, proxy, ports), **installing** (agents, Broker VM, engines) and **controlling access** (RBAC, SBAC, SSO).

### Objective list (verbatim from the datasheet)

| # | Objective |
|---|---|
| 1 | Planning and Installation (22%) |
| 1.1 | Evaluate the existing IT infrastructure and security posture to align with XSIAM architecture |
| 1.2 | Evaluate deployment requirements, objectives, and resources |
| 1.2.1 | Hardware |
| 1.2.2 | Software |
| 1.2.3 | Data sources |
| 1.2.4 | Integrations |
| 1.3 | Identify communication requirements for XSIAM components |
| 1.4 | Install and configure Cortex XSIAM components |
| 1.4.1 | Agents |
| 1.4.2 | Broker VM |
| 1.4.3 | Engine |
| 1.5 | Configure user roles, permissions, and access controls |

Full checklist with links: [Exam-Objectives](Exam-Objectives.md). Objective-to-everything table: [Objective-Mapping](Objective-Mapping.md).

---

## 2. Source confidence: what was verified and what was not

Two tags are used everywhere in this folder, the same as in the Analyst guide:

* **[V] Verified.** Read on a documentation page fetched during this build (snapshot 2026-12-08).
* **[K] Product knowledge.** Taken from general knowledge of Cortex XSIAM, Cortex XDR and Cortex XSOAR. Not verified on a page this session. Treat as "very likely right; confirm in a tenant or the docs before relying on it".

**Pages read in full or in substantial part (the basis for [V] claims):**

* *Cortex XSIAM architecture*, *Plan and prepare*, *Plan your agent deployment*, *Cortex XSIAM onboarding checklist*
* *Activate Cortex XSIAM*, *Enable access to required PANW resources*, *Regional egress resources*, *Engine outbound IP addresses*, *Inbound source IP addresses*, *Cortex XSIAM supported regions and data residency*
* *Set up and configure Broker VM*, *Manage Broker VM*, *Broker VM High Availability Cluster*, *Configure High Availability Cluster*, *Activate Local Agent Settings*, *Broker VM TUI administration console*, *Broker VM notifications*, *Troubleshoot Broker VM applet errors*, *Upgrade Broker VM*, *Migrating to a new Broker VM image* (overview and standalone)
* *What is an engine?*, *Engine requirements*, *Install an engine*, *Manage engines*, *Configure engines*, *Configure the engine to use a web proxy*, *Upgrade an engine*, *Troubleshoot engines*, *Use an engine in an integration*, *Install Docker*, *Podman*
* *Install Cortex XDR agents*, *Create an agent installation package*, *Deploy installation packages*, *Configure global agent settings*, *Define endpoint groups*, *Manage endpoint profiles*, *Endpoint data collection* (opening), *Guidelines for keeping Cortex XDR agents and content updated* (opening)
* *Set up users, groups, and roles*, *Assign user roles and groups*, *Manage Cortex XSIAM user groups*, *Authenticate users using SSO*, *Authenticate users through the Customer Support Portal*, *Manage user roles*, *Manage user scope* (opening), *Access Context Switching*, *Manage access to objects* (opening), *Manage API keys*, *Configure security settings*, *Access control and authentication*, *Set up Cloud Identity Engine*
* *Cortex XSIAM license tiers and product licenses*, *Data retention*, *Data storage lifecycle*, *What are Cortex XSIAM data sources and connectors?*

**Not loaded or only partly loaded (so [K] in this folder):**

* The compatibility matrix pages for **supported agent operating systems** returned only a stub intro. Specific OS version lists for the agent are [K]; always read *Where can I install the Cortex XDR agent* before committing a deployment.
* Individual **Broker VM applet** pages (Syslog, WEC, Kafka and so on) were not read; applet behaviour beyond the HA mode table is [K].
* Okta and Entra ID step-by-step SAML pages (named and linked from the user-group page, not read in full).
* Exact **sizing numbers for the tenant itself** (it is SaaS; there is no tenant hardware to size).

> Rule of thumb for this folder: if a number, port, path or default is stated with [V], it came from a page. If something is not tagged, it is a structural statement derived from tagged facts.

---

## 3. Terminology and version notes

| Topic | Datasheet (Aug 2025) | Current docs (snapshot 2026-12-08) | What to do |
|---|---|---|---|
| Investigation objects | **incident** and **alert** | **case** and **issue** [V] | Treat as equal. Expect exam text to say incident/alert. |
| Engine's server | "XSIAM server" / "tenant" | Engine pages say **"AgentiX server"** for the thing the engine connects to [V: Manage engines] | Same component: the tenant's automation back end. Engine endpoint still `.../xsoar/d1ws` [V]. |
| Broker VM image | older images (Ubuntu 20.04 or earlier) | Images downloaded **before 2026-02-22** (Ubuntu 20.04 or earlier) must be **reinstalled with the Debian 13 image** before upgrading to the latest Broker VM version [V: Upgrade Broker VM; Migrating overview] | Know that "upgrade in place" is not possible for old images. |
| Local Agent Settings capacity | n/a | **28,000** agents (agent proxy, broker deployed before 2026-02-22), **50,000** (after), **10,000** for content caching, on 2 vCPU / 8 GB reference hardware [V] | Use for sizing questions. |
| Data source onboarding | "data sources" / Marketplace integrations | **Connectors** experience for tenants onboarded after 2026-07-26; older tenants see both [V: What are data sources and connectors] | Concepts unchanged; UI labels may differ. |
| Agent types | Cortex XDR agent (standard) | **Standard** and **Cloud Optimized** (Linux, agent 9.4+) [V] | Choose at package creation; cannot change later. |
| RBAC | roles and user groups | RBAC **plus SBAC** (scopes: Assets, Cases and Issues, Endpoints, Dataset Rows) [V] | Datasheet says "roles, permissions, access controls": SBAC counts. |

**XQL-Examples note (Domain 1):** Domain 1 has **no `XQL-Examples.md`**. The only query that matters here is the Broker VM monitoring query against the `collection_auditing` dataset, shown in [Troubleshooting](Troubleshooting.md) and [Cheat-Sheet](Cheat-Sheet.md) [V: Troubleshoot Broker VM applet errors]. Heavy XQL belongs to Domains 2 to 4.

---

## 4. File map

| File | What it gives you |
|---|---|
| [Domain-Overview](Domain-Overview.md) | This file |
| [Exam-Objectives](Exam-Objectives.md) | Verbatim objectives as a checklist, each linked to guide, cheat sheet, questions, lab |
| [Objective-Mapping](Objective-Mapping.md) | Objective to guide anchor, config task, troubleshooting entry, lab, question IDs, doc page |
| [Study-Guide](Study-Guide.md) | Hub and reading order; objectives 1.1, 1.2 (1.2.1 to 1.2.4), 1.3 |
| [Study-Guide-Part-2](Study-Guide-Part-2.md) | Objectives 1.4 (1.4.1 to 1.4.3) and 1.5 |
| [Key-Concepts](Key-Concepts.md) | Glossary, relationships, confused pairs |
| [Architecture-and-Deployment](Architecture-and-Deployment.md) | Mermaid diagrams, data flows, deployment decisions, sizing tables |
| [Configuration-Tasks](Configuration-Tasks.md) | Numbered procedures with UI paths, verification, rollback |
| [Troubleshooting](Troubleshooting.md) | Symptom workflows and a decision tree |
| [Real-World-Scenarios](Real-World-Scenarios.md) | Seven narrative scenarios |
| [Exam-Tips](Exam-Tips.md) | Keyword heuristics, elimination tactics, traps, mnemonics |
| [Cheat-Sheet](Cheat-Sheet.md) | One table per objective: ports, sizes, paths, limits |
| [Flashcards](Flashcards.md) | 63 Q/A cards by objective |
| [Knowledge-Check](Knowledge-Check.md) | 10 mixed checks with answers |
| [Labs-and-Exercises](Labs-and-Exercises.md) | Nine safe labs |
| [Documentation-References](Documentation-References.md) | Official URLs grouped by objective |
| [Final_Review_Sheet](Final_Review_Sheet.md) | Top 25 facts, top 10 traps, confused concepts, cram sheet |
| [Easy-Questions](Questions/Easy-Questions.md) | 20 questions |
| [Medium-Questions](Questions/Medium-Questions.md) | 15 questions |
| [Hard-Questions](Questions/Hard-Questions.md) | 12 questions |

---

## 5. One-week study plan (Domain 1 is 22%, so plan about 1.5 days of total effort)

| Day | Focus | Files |
|---|---|---|
| 1 | Big picture and planning: architecture, regions, licenses, readiness (1.1, 1.2) | This file, [Architecture-and-Deployment](Architecture-and-Deployment.md), [Study-Guide](Study-Guide.md) sections 1.1 to 1.2.4 |
| 2 | Network and firewall: FQDNs, App-IDs, ports, allowlists (1.3) | [Study-Guide](Study-Guide.md) section 1.3, [Cheat-Sheet](Cheat-Sheet.md) 1.3 table, Lab 2 |
| 3 | Agents and phased rollout (1.4.1) | [Study-Guide-Part-2](Study-Guide-Part-2.md) 1.4.1, [Configuration-Tasks](Configuration-Tasks.md) 1.4.1, Lab 6 |
| 4 | Broker VM, HA cluster, Local Agent Settings (1.4.2) | [Study-Guide-Part-2](Study-Guide-Part-2.md) 1.4.2, Labs 3 and 4 |
| 5 | Engines (1.4.3) and Troubleshooting | [Study-Guide-Part-2](Study-Guide-Part-2.md) 1.4.3, [Troubleshooting](Troubleshooting.md), Lab 5 |
| 6 | RBAC, SBAC, SSO, API keys (1.5) | [Study-Guide-Part-2](Study-Guide-Part-2.md) 1.5, Labs 7 to 9 |
| 7 | Practice and review | Easy, Medium, Hard banks; [Exam-Tips](Exam-Tips.md); [Final_Review_Sheet](Final_Review_Sheet.md) |

If you only have a lab tenant for a few hours, do Labs 3, 6 and 7. They are worth more than rereading.

---

## 6. Big-picture diagram

```mermaid
flowchart TD
    A[Plan: region, license, storage, data sources, roles] --> B[Activate tenant in Cortex Gateway]
    B --> C[Open network: FQDNs, App-IDs, IP allowlists]
    C --> D[Install components]
    D --> D1[XDR agents: installer, pilot, phased rollout]
    D --> D2[Broker VM: token, register, applets, HA]
    D --> D3[Engine: Shell, DEB, RPM, ZIP, Docker or Podman]
    D1 --> E[Data flows into Cortex Extended Data Lake]
    D2 --> E
    B --> F[Access: CSP or SSO, roles, groups, SBAC, API keys]
    D3 --> G[Integrations and playbooks run on remote network]
    F --> D
    E --> H[Analytics, detection, cases and issues]
```

Reading the diagram: planning decisions (A) drive everything. Activation (B) fixes the **region**, which cannot be changed later [K] and which Strata Logging Service and Cloud Identity Engine must match [V]. The network (C) must be open before any component can register. Access (F) can be configured in parallel with installs, but the checklist recommends starting with a **small number of users** [V].

---

## 7. Prerequisites

* Basic networking: DNS, TLS, proxies, firewalls, App-ID concepts.
* Basic Linux administration (installing packages, systemd, `journalctl`), because engines and the Broker VM console are Linux-based.
* Basic virtualization: importing OVA/VMDK/VHD/QCOW2 images, thin provisioning.
* Concepts from the Analyst track (cases, issues, XQL basics). See the Analyst guide in `Analyst\Domains\`.
* A Customer Support Portal (CSP) account concept: **Super User** and **Cortex User** roles matter in 1.5 [V].

---

## 8. Adjacent domains

* [Domain 2: Integration and Automation](../Domain%202%20-%20Integration%20and%20Automation/Domain-Overview.md): what you run **on** the engine and Broker VM once installed.
* [Domain 3: Content Optimization](../Domain%203%20-%20Content%20Optimization/Domain-Overview.md): tuning what the data sources you onboarded produce.
* [Domain 4: Maintenance and Troubleshooting](../Domain%204%20-%20Maintenance%20and%20Troubleshooting/Domain-Overview.md): operating, upgrading and diagnosing the components installed here.

> The sibling-domain links resolve only after those domain folders are built. They are intentionally relative.

