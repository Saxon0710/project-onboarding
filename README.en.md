# Project Onboarding v1.0.2

[简体中文](README.md) · English

This Codex skill reads the repository and writes a Markdown onboarding guide in Chinese by default. Follow a core workflow through the architecture, technology stack, feature inventory and call paths.

## Quick start

Open a new Codex conversation in the target repository and try one of these prompts.

```text
$project-onboarding Give me a one-screen tour in English. Include the files to read first, optional startup steps and expected results.
```

```text
$project-onboarding Write a handover guide in Chinese. Include the architecture, stack, entry points, roles, steps, expected results and verification status for each feature.
```

```text
$project-onboarding Save an onboarding guide and full inventory as Markdown in both English and Chinese. Use matching feature IDs and source references.
```

Request English or bilingual output explicitly. The guide preserves original menu labels, commands, APIs, code identifiers and observed output. Bilingual files can use names such as `ONBOARDING.zh-CN.md` and `ONBOARDING.en.md`.

## Install the bilingual skill

[Download the main branch ZIP](https://github.com/Saxon0710/project-onboarding/archive/refs/heads/main.zip) and extract it, or run `git clone https://github.com/Saxon0710/project-onboarding.git`. The v1.0.0 release asset contains the earlier Chinese edition.

Copy the `project-onboarding` folder containing [SKILL.md](project-onboarding/SKILL.md) into your Codex skills directory. Back up any existing local edits first. Check the resulting path.

| System | Default location |
| --- | --- |
| Windows | `%USERPROFILE%\.codex\skills\project-onboarding\SKILL.md` |
| macOS and Linux | `~/.codex/skills/project-onboarding/SKILL.md` |

If you set `CODEX_HOME`, use its `skills` subdirectory. Start a new conversation to invoke the skill. A native Linux client inside WSL uses the Linux home directory.

## Platform checks from earlier versions

| Environment | Local checks |
| --- | --- |
| Windows 10 Pro x64 · Python 3.13.7 | Installed in the Codex skills directory. Checked structure, bilingual reports and CLI examples. |
| Ubuntu 24.04 x86_64 · WSL 2 · Python 3.12.3 | Extracted the package in Linux and checked structure, templates, links and CLI examples. Client discovery is untested. |
| Windows 11, native Linux, macOS | Installation paths provided. Untested on these systems. |

If only `python3` is installed, replace `python` with `python3` in the demo commands. Check the target project's own runtime requirements separately.

## Read the results

By default, the skill writes only the onboarding documents. It follows the repository’s documentation conventions or uses `docs/ONBOARDING.md` with an optional detailed inventory in `docs/FEATURES.md`. Ask for a chat-only reply to skip file creation.

The skill installs dependencies, configures the environment, starts services, builds the project or runs tests only when you explicitly request the corresponding action. Asking how to start the project gets you instructions. Asking to start it does not authorize installing dependencies or changing configuration.

The guide uses Mermaid or text diagrams. The inventory separates availability from evidence and distinguishes expected behavior in the source from observed results.

| Resource | 中文 | English |
| --- | --- | --- |
| Feature inventory | [中文模板](project-onboarding/assets/feature-inventory.md) | [English template](project-onboarding/assets/feature-inventory.en.md) |
| Catalog onboarding report | [中文报告](project-onboarding/references/verification-example.md) | [English report](project-onboarding/references/verification-example.en.md) |

Both examples use the same [catalog.py](project-onboarding/references/demo/catalog.py). From its directory, run `python catalog.py find dune` and look for `B01 Dune`.
