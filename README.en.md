# Project Onboarding v1.0.1

[简体中文](README.md) · English

Explore an unfamiliar repository with one Codex skill. Start with a working example, then follow the architecture, stack, feature inventory and call paths. Ask for English, Chinese or both.

## Quick start

Open a new Codex conversation in the target repository and try one of these prompts.

```text
$project-onboarding Give me a one-screen tour of this project. Include the first run, the success signal and the files I should read first.
```

```text
$project-onboarding Write a handover guide in Chinese. Include the architecture, stack, entry points, roles, steps, expected results and verification status for each feature.
```

```text
$project-onboarding Save an onboarding guide and full inventory as Markdown in both English and Chinese. Use matching feature IDs and source references.
```

An explicit language request takes priority. Otherwise the skill follows the language of your request and falls back to Chinese when ambiguous. Original menu labels, commands, APIs, code identifiers and observed output stay intact. Bilingual files can use names such as `ONBOARDING.zh-CN.md` and `ONBOARDING.en.md`.

## Install the bilingual skill

[Download the main branch ZIP](https://github.com/Saxon0710/project-onboarding/archive/refs/heads/main.zip) and extract it, or run `git clone https://github.com/Saxon0710/project-onboarding.git`. The v1.0.0 release asset contains the earlier Chinese edition.

Copy the `project-onboarding` folder containing [SKILL.md](project-onboarding/SKILL.md) into your Codex skills directory. Back up any existing local edits first. Check the resulting path.

| System | Default location |
| --- | --- |
| Windows | `%USERPROFILE%\.codex\skills\project-onboarding\SKILL.md` |
| macOS and Linux | `~/.codex/skills/project-onboarding/SKILL.md` |

If you set `CODEX_HOME`, use its `skills` subdirectory. Start a new conversation to invoke the skill. A native Linux client inside WSL uses the Linux home directory.

## Platform checks

| Environment | Local checks |
| --- | --- |
| Windows 10 Pro x64 · Python 3.13.7 | Installed in the Codex skills directory. Checked structure, bilingual reports and CLI examples. |
| Ubuntu 24.04 x86_64 · WSL 2 · Python 3.12.3 | Extracted the package in Linux and checked structure, templates, links and CLI examples. Client discovery is untested. |
| Windows 11, native Linux, macOS | Installation paths provided. Untested on these systems. |

If only `python3` is installed, replace `python` with `python3` in the demo commands. Check the target project's own runtime requirements separately.

## Read the results

By default, the skill analyzes the repository without changing it and responds in the conversation. Diagrams use Mermaid or plain text. For interactive diagrams, request `$archify` if installed. The inventory separates availability from evidence, so readers can see which operations depend on flags, roles or external services. Only the bundled demo requires Python.

| Resource | 中文 | English |
| --- | --- | --- |
| Feature inventory | [中文模板](project-onboarding/assets/feature-inventory.md) | [English template](project-onboarding/assets/feature-inventory.en.md) |
| Catalog onboarding report | [中文报告](project-onboarding/references/verification-example.md) | [English report](project-onboarding/references/verification-example.en.md) |

Both examples use the same [catalog.py](project-onboarding/references/demo/catalog.py). From its directory, run `python catalog.py find dune` and look for `B01 Dune`.
