# Domain 5 Knowledge Checks: Easy (10) and Medium (10)

Original practice questions, **not official exam items**. Tags: **[V]** fact verified against current Cortex docs this session; **[K]** product knowledge to confirm in your tenant. Correct answer positions are deliberately varied.

---

# EASY QUESTIONS

### E1. What is the primary effect of isolating an endpoint?
A. The agent is uninstalled and the device is removed from inventory
B. Network traffic is blocked to stop lateral movement, while the agent keeps communicating with Cortex XSIAM
C. All agent prevention modules are switched to Report mode
D. The device is shut down remotely

**Correct answer: B** [V]
**Explanation:** Isolation contains the device while leaving the tenant channel (and DNS) open so you can keep responding.
* **A:** Isolation never uninstalls the agent.
* **C:** That describes changing a profile mode. Pause protection disables prevention; isolation does not touch profile modes.
* **D:** Isolation does not power off the device.
**Review:** *Isolate an endpoint*.

---

### E2. Which Endpoint Status indicates that the agent has been removed from the endpoint?
A. Connected
B. Disconnected
C. Connection Lost
D. Uninstalled

**Correct answer: D** [V]
* **A:** Connected = checked in recently (10 minutes for standard endpoints).
* **B:** Disconnected = missed its inactivity window (short gap); the agent is still installed.
* **C:** Connection Lost = long absence (30 to 180 days for standard endpoints); the agent is not confirmed removed.
**Review:** *Manage endpoints* (All Endpoints page).

---

### E3. What is the maximum number of endpoints you can include in a single malware scan action?
A. 100
B. 10
C. 20
D. 500

**Correct answer: A** [V]
* **B:** 10 is the endpoint limit for **file retrieval**.
* **C:** 20 is the **file** limit for file retrieval.
* **D:** 500 MB is the total size limit for file retrieval, not an endpoint count.
**Review:** *Scan an endpoint for malware*; *Retrieve files from an endpoint*.

---

### E4. Which set of limits applies to a single file retrieval request?
A. 100 files, 100 MB, 100 endpoints
B. 10 files, 200 MB, 20 endpoints
C. 20 files, 500 MB total, 10 endpoints
D. 50 files, 1 GB total, 50 endpoints

**Correct answer: C** [V]
* **A, D:** Not the documented limits.
* **B:** Mixes in the Live Terminal download limit (200 MB) and swaps the file/endpoint numbers.
**Review:** *Retrieve files from an endpoint*.

---

### E5. Which of the following can NOT be done from a Live Terminal session?
A. Terminate a process tree
B. Download a file from the endpoint
C. Run a Python 3 script
D. Browse a mapped network drive

**Correct answer: D** [V: network drives are not supported]
* **A:** Process manager can terminate, suspend and resume processes or trees.
* **B:** The file manager can download files (limit 200 MB).
* **C:** Python 3 commands and scripts are supported.
**Review:** *Initiate a Live Terminal session*.

---

### E6. An analyst sees an endpoint in the status "VDI Pending Log-on". What does it mean?
A. The agent crashed on a persistent VDI machine
B. A non-persistent VDI endpoint is waiting for a user to log on; after logon the agent consumes a license and starts enforcing protection
C. The VDI image has been uninstalled
D. The endpoint has not received content updates for 7 days

**Correct answer: B** [V]
* **A:** It is a normal waiting state, not a crash, and applies to non-persistent VDI.
* **C:** That would be Uninstalled.
* **D:** Content currency is a separate Content Status field.
**Review:** *Manage endpoints*.

---

### E7. A trusted internal application is repeatedly flagged. What is the most targeted way to stop the false positive without weakening protection for other items?
A. Add the item to an Exceptions profile and assign it through a policy rule
B. Disable the malware protection module for all endpoints
C. Pause endpoint protection on all endpoints
D. Uninstall the agent from affected hosts

**Correct answer: A** [K for the profile/policy mechanics]
* **B:** Disabling a module removes protection broadly.
* **C:** Pause disables all prevention profiles and has no time limit [V].
* **D:** Removes visibility entirely.
**Review:** *Manage endpoint protection*; exceptions profile documentation.

---

### E8. Where do you track whether an isolation request has been applied or is still pending?
A. Dashboards & Reports → Reports
B. Settings → Configurations → Data Sources
C. Investigation & Response → Response → Action Center
D. Threat Management → Detection Rules

**Correct answer: C** [V]
* **A, B, D:** Not where endpoint actions are tracked.
**Review:** *Isolate an endpoint*; Action Center.

---

### E9. What happens when you pause endpoint protection on an endpoint?
A. The agent disconnects from the tenant
B. EDR telemetry stops
C. Protection resumes automatically after 24 hours
D. All prevention profiles are disabled, but the agent stays connected and EDR telemetry continues

**Correct answer: D** [V]
* **A:** The agent stays connected; the server can still push policies and actions.
* **B:** Telemetry continues.
* **C:** There is no time limit; you must resume manually.
**Review:** *Pause endpoint protection*.

---

### E10. When several policy rules could match an endpoint, which rule applies?
A. The most recently created rule
B. The first matching rule, evaluated in order from the top
C. All matching rules are merged
D. The rule with the largest number of profiles

**Correct answer: B** [K]
* **A, C, D:** Not how rule evaluation works; order determines the winner, so specific rules belong above general ones.
**Review:** *Manage endpoint protection* (policy rules).

---

# MEDIUM QUESTIONS

### M1. Two similar laptops raise the same alert. Laptop 1 shows *Prevented (Blocked)*; laptop 2 shows *Detected (Reported)*. What should you check first?
A. Whether Live Terminal is enabled on laptop 2
B. The incident score
C. Which policy rule and profile mode (Block vs Report) each laptop matched
D. Whether the alert is starred

**Correct answer: C** [K; links to Domain 1.4.2]
**Explanation:** Action status follows the profile mode applied through the policy rule. Different matched rules or group membership explain identical alerts with different outcomes.
* **A:** Live Terminal is a response capability, unrelated to prevention mode.
* **B:** Score ranks incidents; it does not change prevention.
* **D:** Starring is a flag and has no effect on enforcement.
**Review:** *Manage endpoint protection*; Domain 1.4.2.

---

### M2. IR has cleared a previously isolated server. Which path cancels isolation?
A. Investigation & Response → Response → Action Center → Isolated Endpoints → right-click the endpoint → Cancel endpoint isolation
B. Settings → Configurations → Agent Configurations → Remove isolation
C. Cases & Issues → Case Configuration → Isolation
D. Threat Management → Detection Rules → Indicator Rules

**Correct answer: A** [V] (also All Endpoints → right-click → Security operations → Cancel endpoint isolation)
* **B, C, D:** Not isolation management locations.
**Review:** *Isolate an endpoint*.

---

### M3. An analyst isolates a laptop that is currently Disconnected. What should they expect?
A. Isolation applies instantly because the tenant pushes it
B. The request fails permanently
C. The laptop is isolated at the server side by the firewall
D. The request stays pending until the agent checks in at its next heartbeat, so the analyst should arrange another containment measure if urgent

**Correct answer: D** [V]
* **A:** The agent must pick up the request.
* **B:** The request waits; it does not fail permanently.
* **C:** Isolation is applied by the agent on the host.
**Review:** *Isolate an endpoint*.

---

### M4. The analyst submits a file retrieval for `%TEMP%\x.sh` on a Linux host and the request errors. Why?
A. The file is larger than 40 MB
B. Mac and Linux cannot use environment variables in paths; a literal path such as `/tmp/x.sh` is required
C. Linux hosts do not support file retrieval
D. Retrieval requires a hash, not a path

**Correct answer: B** [V]
* **A:** 40 MB is the Live Terminal upload limit and unrelated.
* **C:** Retrieval supports Linux and Mac.
* **D:** The request is path-based.
**Review:** *Retrieve files from an endpoint*.

---

### M5. An analyst must terminate a malicious process tree and keep an auditable record of what was done. Which approach fits?
A. Malware scan, then check the Action Center
B. Isolate the endpoint and cancel isolation
C. Live Terminal: use the process manager to terminate the tree and save the session report
D. File retrieval of the process executable

**Correct answer: C** [V]
* **A:** A scan reports malware; it does not terminate processes.
* **B:** Isolation contains but does not kill the process.
* **D:** Retrieval copies files only.
**Review:** *Initiate a Live Terminal session*.

---

### M6. After a phishing wave, the analyst must scan 150 endpoints for malware. What is the correct approach?
A. Create two Malware Scan actions, because each action supports up to 100 endpoints
B. One action; the limit is 500
C. Use file retrieval with 150 endpoints
D. Scans can only be run one endpoint at a time

**Correct answer: A** [V]
* **B:** The limit is 100 endpoints per action; 500 MB is the file-retrieval size limit.
* **C:** Retrieval supports only 10 endpoints and does not scan.
* **D:** Multiple endpoints per action are supported.
**Review:** *Scan an endpoint for malware*.

---

### M7. A Live Terminal option is available for most endpoints but greyed out for one laptop. Which is the most likely cause?
A. The analyst's incident score is too low
B. Live Terminal was removed from the product
C. The laptop's policy is in Report mode
D. The laptop is inactive or does not meet requirements (for example Disconnected or an unsupported version)

**Correct answer: D** [V: option disabled if the endpoint is inactive or does not meet requirements]
* **A:** Score is irrelevant.
* **B:** The feature works for other endpoints.
* **C:** Profile mode does not control terminal availability.
**Review:** *Initiate a Live Terminal session*; *Manage endpoints*.

---

### M8. Forty-five days after a file retrieval, the analyst cannot download the archive. Why?
A. The archive was never created
B. Retrieved files are kept for up to 30 days
C. File retrieval needs a password every day
D. Files are removed when the endpoint reconnects

**Correct answer: B** [V]
* **A:** Nothing in the scenario suggests a failure.
* **C:** Password protection is a server setting, not a daily requirement.
* **D:** Not documented.
**Review:** *Retrieve files from an endpoint*.

---

### M9. A test malware sample runs on an endpoint that shows **Connected**, and nothing is blocked, although telemetry reaches XSIAM. Which cause is consistent with all of that?
A. Endpoint protection was paused on the endpoint
B. The endpoint is Uninstalled
C. The endpoint is Connection Lost
D. The endpoint is in VDI Pending Log-on

**Correct answer: A** [V]
* **B:** An uninstalled agent sends no telemetry.
* **C:** Connection Lost means no check-in for a long period.
* **D:** Waiting for logon means protection is not enforced and no telemetry flows from the user session.
**Review:** *Pause endpoint protection*.

---

### M10. A malware scan action shows **Completed Successfully**. How do you see the malware it found?
A. Dashboards & Reports → Reports
B. Query Center → Scheduled Queries
C. Right-click the action → Additional data, then right-click an endpoint → View related security events
D. Threat Management → Detection Rules → IOC

**Correct answer: C** [V]
* **A, B, D:** Not documented locations for scan results.
**Review:** *Scan an endpoint for malware*.

---

## Self-scoring guide
* **Easy:** 9–10 = solid. ≤ 7 = reread 5.2 and 5.4.
* **Medium:** 8+ = ready for hard. ≤ 6 = reread the limits tables and the decision guide in 5.4.8.
