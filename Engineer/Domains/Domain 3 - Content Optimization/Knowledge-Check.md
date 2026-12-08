[Domain-Overview](Domain-Overview.md) | [Study-Guide](Study-Guide.md) | [Cheat-Sheet](Cheat-Sheet.md) | [Questions](Questions/Easy-Questions.md)

# Knowledge Check

> Docs snapshot: fetched 2026-12-08. Ten mixed questions. Answers at the bottom. For full banks: [Easy](Questions/Easy-Questions.md) | [Medium](Questions/Medium-Questions.md) | [Hard](Questions/Hard-Questions.md)

**1.** Two INGEST sections with identical vendor, product, dataset and no_hit produce duplicates. Why? (3.1)
A. Broker retry
B. Each section is standalone and evaluated independently
C. `ingestnull=true`
D. Raw dataset copy

**2.** Which stage is NOT allowed in a data model rule? (3.2)
A. `alter`
B. `filter`
C. `call`
D. `comp`

**3.** A query uses `config modeling_mode = accelerated` but runs Regular. Which is a valid cause? (3.2)
A. One unsupported field in the query
B. Dashboards are unsupported
C. The query uses `datamodel`
D. Acceleration is always off for `xdr_data`

**4.** A real-time correlation rule may use which of these? (3.3.1)
A. `time_frame_end`
B. `parse_epoch`
C. `alter` with ordinary functions
D. `transaction`

**5.** A BIOC query must filter on which field? (3.3.2)
A. `event_type`
B. `_vendor`
C. `severity`
D. `agent_id`

**6.** Which indicator type can a prevention indicator rule use? (3.3.3)
A. Domain
B. IP address
C. File SHA256 or MD5
D. URL

**7.** What is the right order to enable case scoring? (3.3.4)
A. User Scoring Rules, SmartScore, Analytics
B. Analytics, SmartScore, User Scoring Rules
C. SmartScore, Analytics, ASM
D. ASM, Analytics, SmartScore

**8.** After disabling an attack surface rule, what happens to its open issues? (3.3.5)
A. They close
B. They are deleted
C. They remain open
D. They become Low severity

**9.** Layout rules: which statement is true? (3.4)
A. All matching rules combine
B. Rules are evaluated in order until one applies
C. The last rule wins
D. Rules are alphabetical

**10.** A global filter has no effect on a widget. Most likely cause? (3.5)
A. Widget is Restricted
B. Widget XQL has no `$` parameter
C. Dashboard has 3 filters
D. Report schedule missing

---

### Answers

| Q | Ans | Why |
|---|---|---|
| 1 | B | Sections evaluate independently; merge into one INGEST ([Study-Guide 3.1](Study-Guide.md#s31)) |
| 2 | D | Only alter, filter, call ([3.2](Study-Guide.md#s32)) |
| 3 | A | One unsupported field forces regular mode |
| 4 | C | Real-time excludes time_frame_end, parse_epoch, transaction ([3.3.1](Study-Guide-Part-2.md#s331)) |
| 5 | A | event_type is mandatory ([3.3.2](Study-Guide-Part-2.md#s332)) |
| 6 | C | Prevention is file hashes only ([3.3.3](Study-Guide-Part-2.md#s333)) |
| 7 | B | Analytics, SmartScore, User Scoring Rules ([3.3.4](Study-Guide-Part-3.md#s334)) |
| 8 | C | Disable stops new issues only ([3.3.5](Study-Guide-Part-3.md#s335)) |
| 9 | B | First match wins ([3.4](Study-Guide-Part-3.md#s34)) |
| 10 | B | Parameters bind filters ([3.5](Study-Guide-Part-3.md#s35)) |
