# 新项目快速上手 · Project Onboarding v1.0.2

简体中文 · [English](README.en.md)

这个 Codex Skill 默认只读分析仓库，生成中文 Markdown 上手文档。先从一项核心操作入手，再查看系统架构、技术栈、功能清单和关键调用链。

## 快速使用

在目标项目中新开 Codex 会话，选择一条请求。

```text
$project-onboarding 帮我用一屏读懂当前项目，列出第一次运行的步骤、成功标志和最先要读的文件。
```

```text
$project-onboarding 请用英文写项目交接指南。列出系统架构、技术栈、每项功能的入口、角色、操作步骤、预期结果和验证状态。
```

```text
$project-onboarding 请生成中英双语的上手指南和完整功能清单，保存为 Markdown。两个版本使用相同的功能编号和源码位置。
```

默认输出中文。需要英文或双语时请明确指定。菜单原文、命令、API、代码标识和实际输出保持原样。双语文件可使用 `ONBOARDING.zh-CN.md` 和 `ONBOARDING.en.md` 等文件名。

## 安装双语版

[下载 main 分支 ZIP](https://github.com/Saxon0710/project-onboarding/archive/refs/heads/main.zip) 并解压，或运行 `git clone https://github.com/Saxon0710/project-onboarding.git`。v1.0.0 的 Release 附件为中文旧版。

把包内包含 [SKILL.md](project-onboarding/SKILL.md) 的 `project-onboarding` 目录复制到 Codex 的技能目录。已有同名目录时，先备份本地修改。安装后检查路径。

| 系统 | 默认文件位置 |
| --- | --- |
| Windows | `%USERPROFILE%\.codex\skills\project-onboarding\SKILL.md` |
| macOS、Linux | `~/.codex/skills/project-onboarding/SKILL.md` |

若配置了 `CODEX_HOME`，使用其下的 `skills` 目录。重新打开会话后调用。WSL 内运行的原生 Linux 客户端使用 Linux 用户目录。

## 历史版本的系统验证范围

| 环境 | 本地检查范围 |
| --- | --- |
| Windows 10 专业版 x64 · Python 3.13.7 | 本机 Codex 技能目录安装、结构检查、中英文报告和命令行示例 |
| Ubuntu 24.04 x86_64 · WSL 2 · Python 3.12.3 | 在 Linux 内临时解压，检查结构、模板、链接及示例命令。未测试 Linux 客户端自动加载 |
| Windows 11、原生 Linux、macOS | 提供安装路径，尚未在这些系统上实测 |

如果系统只有 `python3`，请将示例命令开头的 `python` 换为 `python3`。示例可用性与待分析项目自身的运行环境要求分别核对。

## 如何阅读结果

默认只写入上手文档，优先沿用仓库的文档目录。没有约定时，指南保存为 `docs/ONBOARDING.md`，详细清单可另存为 `docs/FEATURES.md`。如只需要对话回复，请说明“不写文件”。

除非你明确要求，技能不会安装依赖、配置环境、启动项目或执行构建和测试。询问“如何启动”只会得到步骤说明。要求启动项目也不会自动授权安装依赖或修改配置。

指南用 Mermaid 或文本图解释系统。功能清单分别说明开放条件和验证证据，便于区分源码中的预期行为和实际运行结果。

| 材料 | 中文 | English |
| --- | --- | --- |
| 功能清单 | [中文模板](project-onboarding/assets/feature-inventory.md) | [English template](project-onboarding/assets/feature-inventory.en.md) |
| 图书目录上手报告 | [中文报告](project-onboarding/references/verification-example.md) | [English report](project-onboarding/references/verification-example.en.md) |

两个示例都基于同一份 [catalog.py](project-onboarding/references/demo/catalog.py)。进入它的目录后运行 `python catalog.py find dune`，预期输出为 `B01 Dune`。
