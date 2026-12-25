# 新项目快速上手 · Project Onboarding v1.2.0

简体中文 · [English](README.en.md)

这是一个遵循 Agent Skills 开放标准的技能，可用于 Codex、ChatGPT 桌面应用、ZCode、DeepSeek Harness 和 Claude Code。它默认只读分析仓库，生成中文 Markdown 上手文档。先从一项核心操作入手，再查看系统架构、技术栈、功能清单和关键调用链。

## 快速使用

在目标项目中新建会话，选择一条请求。下面的示例采用 `$技能名` 写法，适用于 Codex 和 ZCode。其他客户端的调用方式见[安装](#安装)一节的表格。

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

## 安装

[下载 main 分支 ZIP](https://github.com/Saxon0710/project-onboarding/archive/refs/heads/main.zip) 并解压，或运行 `git clone https://github.com/Saxon0710/project-onboarding.git`。v1.0.0 的 Release 附件为中文旧版。

把包内包含 [SKILL.md](project-onboarding/SKILL.md) 的 `project-onboarding` 目录放进所用客户端的技能目录。已有同名目录时，先备份本地修改。下表中 `~` 代表用户主目录。

| 客户端 | 技能目录 | 调用方式 |
| --- | --- | --- |
| Codex CLI / IDE | `~/.agents/skills`，或项目里的 `.agents/skills` | 输入 `$project-onboarding`，或用 `/skills` 选择 |
| ChatGPT 桌面应用 | 文档没有说明独立技能读取哪些本地目录 | 输入 `@` 后选择技能 |
| ZCode | `~/.zcode/skills`，新版本同时兼容 `.agents/skills` | 输入 `$project-onboarding`，`/` 菜单里也有技能分组 |
| DeepSeek Harness | `~/.agents/skills`，或优先级更高的 `~/.dsh/skills` | 在请求里直接点名技能，由 Agent 加载 |
| Claude Code | `~/.claude/skills`，或项目里的 `.claude/skills` | 输入 `/project-onboarding` |

**只保留一份目录**　把它放在 `~/.agents/skills`，Codex 和 DeepSeek Harness 能直接读取。ZCode 和 Claude Code 在各自的技能目录里建一个指向它的目录链接即可。DeepSeek Harness 也可以通过配置项 `customSkillDirs` 追加目录。

Windows 上可以用下面的命令建立目录联接。删除链接时对链接路径执行 `rmdir`，这样只移除链接，不动它指向的目录。

```bat
mkdir "%USERPROFILE%\.zcode\skills" 2>nul
mklink /J "%USERPROFILE%\.zcode\skills\project-onboarding" "%USERPROFILE%\.agents\skills\project-onboarding"
mkdir "%USERPROFILE%\.claude\skills" 2>nul
mklink /J "%USERPROFILE%\.claude\skills\project-onboarding" "%USERPROFILE%\.agents\skills\project-onboarding"
```

Codex 不合并同名技能。同一个技能不要同时放进 `~/.codex/skills` 和 `~/.agents/skills`，否则选择器里会出现两个。

上表的目录和调用方式取自各客户端的文档。DeepSeek Harness 已在一台 Windows 机器上确认能自动发现并加载本技能，其余客户端的加载情况尚未实测。

## 历史版本的系统验证范围

| 环境 | 本地检查范围 |
| --- | --- |
| Windows 10 专业版 x64 · Python 3.13.7 | 本机 Codex 技能目录安装、结构检查、中英文报告和命令行示例 |
| Ubuntu 24.04 x86_64 · WSL 2 · Python 3.12.3 | 在 Linux 内临时解压，检查结构、模板、链接及示例命令。未测试 Linux 客户端自动加载 |
| Windows 11、原生 Linux、macOS | 提供安装路径，尚未在这些系统上实测 |

如果系统只有 `python3`，请将示例命令开头的 `python` 换为 `python3`。示例可用性与待分析项目自身的运行环境要求分别核对。

## 如何阅读结果

默认只写入上手文档，优先沿用仓库的文档目录。没有约定时，指南保存为 `docs/ONBOARDING.md`，详细清单可另存为 `docs/FEATURES.md`。如只需要对话回复，请说明“不写文件”。

除非你明确要求，技能不会安装依赖、配置环境、启动项目或执行构建和测试。询问“如何启动”只会得到步骤说明。要求启动项目也不会自动授权安装依赖或修改配置。出图时会运行技能自带的一个脚本，它不需要安装。

架构图和主流程时序图是技能自带的渲染器生成的 SVG 矢量图。它不需要其他技能或软件包，需要 Node 18 以上，没有时退回 Mermaid。文档里另有一棵文字目录树，每个目录后跟一句作用。功能清单分别说明开放条件和验证证据，便于区分源码中的预期行为和实际运行结果。

| 材料 | 中文 | English |
| --- | --- | --- |
| 功能清单 | [中文模板](project-onboarding/assets/feature-inventory.md) | [English template](project-onboarding/assets/feature-inventory.en.md) |
| 图书目录上手报告 | [中文报告](project-onboarding/references/verification-example.md) | [English report](project-onboarding/references/verification-example.en.md) |
| 图表示例 | [架构图](project-onboarding/references/demo/diagrams/catalog-architecture.zh.svg) · [时序图](project-onboarding/references/demo/diagrams/catalog-main-flow.zh.svg) | [Architecture](project-onboarding/references/demo/diagrams/catalog-architecture.en.svg) · [Sequence](project-onboarding/references/demo/diagrams/catalog-main-flow.en.svg) |

两个示例都基于同一份 [catalog.py](project-onboarding/references/demo/catalog.py)。进入它的目录后运行 `python catalog.py find dune`，预期输出为 `B01 Dune`。
