# Feature inventory and usage guide

**Project and revision** — <Project, branch or commit, local changes>

**Scope** — <Apps, modules, environment, review date>

**First run** — <Prerequisites> → <Entry point and action> → <Success signal>

## <Business area>

| ID | User goal | Role and prerequisites | Entry point | Steps or example | Expected result | Availability | Verification status | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | <Verb and object> | <Role, data> | <Menu, API or command> | 1. <Input> 2. <Action> | <What appears and where> | <Default or restriction> | <Status and level> | <Relative path and symbol> |

## Restricted, disconnected or unconfirmed features

| ID | Capability | Restriction or discrepancy | Evidence | Smallest check |
| --- | --- | --- | --- | --- |
| R01 | <Name> | <Flag, role or missing implementation> | <Location> | <Observable check> |

## Verification log

| Feature ID | Environment and prerequisites | Action or command | Expected result | Observation | Verdict |
| --- | --- | --- | --- | --- | --- |
| F01 | <Directory, version, sample data> | <Reproducible steps> | <Success signal> | <Output or reason for skipping> | <Level and result> |

- **Availability** can be enabled by default, role restricted, configuration required, disconnected or unknown. Specify the conditions and environment.
- **Verification status** can be tested and passed, tested and failed, source only, documentation only or unconfirmed. Identify the level as unit, API, CLI or end-to-end. If only a refusal was observed, report the evidence for the success path separately.
- **Coverage** should map entry points to feature IDs. List merged and excluded entries, explain gaps, and count entry points separately from features.
- **Before delivery**, replace placeholders and remove empty tables and writing hints. Escape vertical bars in Markdown table cells.
