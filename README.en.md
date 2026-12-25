# Project Onboarding v1.2.0

[简体中文](README.md) · English

This skill follows the open Agent Skills standard and works with Codex, the ChatGPT desktop app, ZCode, DeepSeek Harness and Claude Code. It reads the repository and writes a Markdown onboarding guide in Chinese by default. Follow a core workflow through the architecture, technology stack, feature inventory and call paths.

## Quick start

Start a new conversation in the target repository and try one of these prompts. The examples use `$skill-name`, which is the syntax for Codex and ZCode. The [install](#install) table gives the syntax for the other clients.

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

## Install

[Download the main branch ZIP](https://github.com/Saxon0710/project-onboarding/archive/refs/heads/main.zip) and extract it, or run `git clone https://github.com/Saxon0710/project-onboarding.git`. The v1.0.0 release asset contains the earlier Chinese edition.

Put the `project-onboarding` folder containing [SKILL.md](project-onboarding/SKILL.md) into the skills directory of your client. Back up any existing local edits first. In the table, `~` is your home directory.

| Client | Skills directory | How to invoke |
| --- | --- | --- |
| Codex CLI / IDE | `~/.agents/skills`, or `.agents/skills` inside the project | Type `$project-onboarding`, or pick it from `/skills` |
| ChatGPT desktop app | The documentation does not say which local folders hold standalone skills | Type `@` and pick the skill |
| ZCode | `~/.zcode/skills`. Newer versions also read `.agents/skills` | Type `$project-onboarding`. The `/` menu also lists skills |
| DeepSeek Harness | `~/.agents/skills`, or `~/.dsh/skills`, which takes precedence | Name the skill in your request and the agent loads it |
| Claude Code | `~/.claude/skills`, or `.claude/skills` inside the project | Type `/project-onboarding` |

**Keep one copy** — Place it in `~/.agents/skills`, which Codex and DeepSeek Harness read directly. ZCode and Claude Code only need a directory link to it inside their own skills directory. DeepSeek Harness can also add folders through its `customSkillDirs` setting.

On Windows, these commands create directory junctions. To remove a link later, run `rmdir` on the link path. That removes only the link and leaves the target alone.

```bat
mkdir "%USERPROFILE%\.zcode\skills" 2>nul
mklink /J "%USERPROFILE%\.zcode\skills\project-onboarding" "%USERPROFILE%\.agents\skills\project-onboarding"
mkdir "%USERPROFILE%\.claude\skills" 2>nul
mklink /J "%USERPROFILE%\.claude\skills\project-onboarding" "%USERPROFILE%\.agents\skills\project-onboarding"
```

Codex does not merge skills that share a name. Keep the same skill out of both `~/.codex/skills` and `~/.agents/skills`, or it appears twice in the picker.

The directories and invocation syntax above come from each client's documentation. On one Windows machine, DeepSeek Harness was confirmed to discover and load this skill automatically. Loading is untested in the other clients.

## Platform checks from earlier versions

| Environment | Local checks |
| --- | --- |
| Windows 10 Pro x64 · Python 3.13.7 | Installed in the Codex skills directory. Checked structure, bilingual reports and CLI examples. |
| Ubuntu 24.04 x86_64 · WSL 2 · Python 3.12.3 | Extracted the package in Linux and checked structure, templates, links and CLI examples. Client discovery is untested. |
| Windows 11, native Linux, macOS | Installation paths provided. Untested on these systems. |

If only `python3` is installed, replace `python` with `python3` in the demo commands. Check the target project's own runtime requirements separately.

## Read the results

By default, the skill writes only the onboarding documents. It follows the repository’s documentation conventions or uses `docs/ONBOARDING.md` with an optional detailed inventory in `docs/FEATURES.md`. Ask for a chat-only reply to skip file creation.

The skill installs dependencies, configures the environment, starts services, builds the project or runs tests only when you explicitly request the corresponding action. Asking how to start the project gets you instructions. Asking to start it does not authorize installing dependencies or changing configuration. Diagram generation runs one script bundled with the skill, and nothing is installed.

The architecture diagram and the main-flow sequence diagram are SVG files from the skill's own renderer. It needs Node 18 or later and no other skill or package, and falls back to Mermaid when Node is missing. The guide also contains a text directory tree with a one-line purpose after each folder. The inventory separates availability from evidence and distinguishes expected behavior in the source from observed results.

| Resource | 中文 | English |
| --- | --- | --- |
| Feature inventory | [中文模板](project-onboarding/assets/feature-inventory.md) | [English template](project-onboarding/assets/feature-inventory.en.md) |
| Catalog onboarding report | [中文报告](project-onboarding/references/verification-example.md) | [English report](project-onboarding/references/verification-example.en.md) |
| Example diagrams | [架构图](project-onboarding/references/demo/diagrams/catalog-architecture.zh.svg) · [时序图](project-onboarding/references/demo/diagrams/catalog-main-flow.zh.svg) | [Architecture](project-onboarding/references/demo/diagrams/catalog-architecture.en.svg) · [Sequence](project-onboarding/references/demo/diagrams/catalog-main-flow.en.svg) |

Both examples use the same [catalog.py](project-onboarding/references/demo/catalog.py). From its directory, run `python catalog.py find dune` and look for `B01 Dune`.
