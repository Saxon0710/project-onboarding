# 新项目快速上手 · project-onboarding

一个面向中文开发团队的 Codex Skill。接手陌生仓库时，从一项可以亲手尝试的功能出发，找到系统入口、模块关系、技术选型和对应源码。

## 使用

在目标项目中打开 Codex，输入以下任一请求。

```text
$project-onboarding 用一屏介绍当前仓库，告诉我如何体验最核心的功能，以及第一批该读哪些文件。
```

```text
$project-onboarding 按模块盘点整个项目，生成 ONBOARDING.md 和 FEATURES.md。写出架构、技术栈、每项功能的入口、权限、操作步骤、预期结果和验证状态。
```

```text
$project-onboarding 只看订单模块，从创建订单追到数据落库，标出测试位置和未确认的环节。
```

默认在对话中返回中文分析，使用 Mermaid 或文本绘图。请求交互式架构图时可搭配已安装的 `$archify`。指定模块名时，请换成项目中实际存在的模块。

## 安装

下载本仓库并解压，或使用 Git 克隆。

```sh
git clone https://github.com/Saxon0710/project-onboarding.git
```

把仓库内含有 [SKILL.md](project-onboarding/SKILL.md) 的 **内层** `project-onboarding` 文件夹复制到 Codex 的技能目录。若已有同名目录，先比较差异。默认安装后应能找到以下文件。

- Windows 用户可检查 `%USERPROFILE%\.codex\skills\project-onboarding\SKILL.md`
- macOS 和 Linux 用户可检查 `~/.codex/skills/project-onboarding/SKILL.md`

若设置了 `CODEX_HOME`，请改用该目录下的 `skills` 文件夹。打开新会话，输入 `$project-onboarding` 使用。

## 功能清单示例

示例来自随附的本地图书目录。两个操作共用同一段查找逻辑，导出需要在本次命令中显式开启。

| 功能 | 在示例目录运行 | 预期结果 | 开放条件 |
| --- | --- | --- | --- |
| 按书名查找 | `python catalog.py find dune` | `B01 Dune` | 默认开放 |
| 输出 JSON | `python catalog.py export dune --enable-export` | `{"B01": "Dune"}` | 需传入开关 |

参阅 [功能清单模板](project-onboarding/assets/feature-inventory.md) 和 [验证示例](project-onboarding/references/verification-example.md)。示例附有 [Python 脚本](project-onboarding/references/demo/catalog.py)，仅复现示例时需要 Python。

## 如何看待结果

Skill 默认只读分析，区分已实测、仅源码确认、仅文档提及和待确认。外部服务、权限配置、动态注册及未覆盖模块会影响结论。阅读清单时，先确认适用环境和验证层级，再据此试用功能。
