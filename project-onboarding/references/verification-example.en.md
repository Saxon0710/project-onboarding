# Verification example · Local book catalog

This single-file project lets local users search by part of a title and export matching books as JSON in the terminal. Start with [catalog.py](demo/catalog.py) and search for `dune`. Seeing `B01 Dune` confirms the first search worked.

## Reproduce the checks

Run these commands separately from the skill's `references/demo` directory using Python 3.6 or later. No network connection, additional packages or database are needed. The third command should be rejected.

If only `python3` is available, replace `python` with `python3` at the start of each command.

```shell
python catalog.py find dune
python catalog.py find unknown
python catalog.py export dune
python catalog.py export dune --enable-export
```

## Architecture and stack

![Architecture diagram](demo/diagrams/catalog-architecture.en.svg)

The diagram is generated from [catalog-architecture.en.json](demo/diagrams/catalog-architecture.en.json) by `scripts/render.mjs` with no issues reported.

All steps run in one local process. The script defines the catalog in memory. Export writes to standard output.

| Technology | Version evidence | Purpose | Source |
| --- | --- | --- | --- |
| Python | The f-string syntax requires 3.6 or later. Tested on 3.13.7. | Run commands and match titles | `main` and `search` in `catalog.py` |
| argparse, json | Python standard library | Parse arguments, reject disabled exports and serialize results | `parser.error` and `json.dumps` in `catalog.py` |

## Directory tree

```text
catalog.py   The whole project: argument parsing, matching and output. The book data lives here too.
```

This example has a single file. A real project expands by folder, with a one-line purpose after each one.

## Feature inventory and usage guide

| ID | User goal | Role and prerequisites | Entry point | Steps or example | Expected result | Availability | Verification status | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Find books | Local user with Python | find | `python catalog.py find dune` | Terminal shows ID and title | Enabled by default | CLI tested and passed | `main → search` in `catalog.py` |
| F02 | Export JSON | Local user with Python | export | `python catalog.py export dune --enable-export` | Terminal shows a JSON object | Requires the flag on each invocation | CLI tested and passed | `main → json.dumps` in `catalog.py` |

### Verification log

Tested on Windows with Python 3.13.7.

| Feature ID | Environment and prerequisites | Action or command | Expected result | Observation | Verdict |
| --- | --- | --- | --- | --- | --- |
| F01 | `references/demo` | `python catalog.py find dune` | Case-insensitive match for Dune | `B01 Dune`, exit code 0 | Match passed |
| F01 | `references/demo` | `python catalog.py find unknown` | Empty result message | `No matches`, exit code 0 | Empty result passed |
| F02 | `references/demo` | `python catalog.py export dune` | Export rejected by default | Standard error contains `export disabled`, exit code 2 | Restriction enforced |
| F02 | `references/demo` | `python catalog.py export dune --enable-export` | Matching records as JSON | `{"B01": "Dune"}`, exit code 0 | Enabled export passed |

**Coverage** — The two actions registered in `main` represent two features. The flag changes the export condition. Built-in help and invalid arguments are outside the inventory. The four runs cover only the inputs shown.

## Follow the main flow

![Sequence diagram](demo/diagrams/catalog-main-flow.en.svg)

The diagram is generated from [catalog-main-flow.en.json](demo/diagrams/catalog-main-flow.en.json) by `scripts/render.mjs` with no issues reported.

**Reading order** — Start at the action selection in `main`. Follow `search` to see how it applies `casefold()` to the search term and each title. Then inspect `BOOKS` and the output branches. After changing the matching logic in `search`, retest both features.

**When evidence is limited** — After running just the third command, report that the default rejection was observed and the enabled path was inspected in source only. Confirm enabled export only after running the fourth command and checking its output.
