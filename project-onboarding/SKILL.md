---
name: project-onboarding
metadata:
  version: "1.0.1"
description: 为接手陌生代码库的开发者和产品成员提供中文、英文或双语上手指南、架构图、技术栈、功能清单和逐项操作说明。适用于“快速上手新项目”“读懂仓库”“项目交接”“有哪些功能、从哪里用”。Use for codebase onboarding, repository walkthroughs, architecture and stack overviews, feature inventories and usage guides in English, Chinese or both. Skip the full workflow for isolated bugs or single functions.
---

# 新项目快速上手 · Project onboarding

## 语言选择 · Language selection

Follow the requested output language first, even if the request itself uses another language. Otherwise follow the language of the user's instructions. Ignore quoted material, code, identifiers, UI metadata, and the repository's language when detecting it. Fall back to Chinese if ambiguous. Provide both languages only when requested.

- 用户指定的输出语言优先，其次跟随用户提问语言，无法判断时默认中文。双语界面提示中的两种语言只是同一请求的翻译。仅有默认提示且没有其他语言线索时，使用中文。
- 中文报告使用[中文功能清单](assets/feature-inventory.md)，需要示例时读[中文验证示例](references/verification-example.md)。
- For English reports use the [English inventory](assets/feature-inventory.en.md) and, when needed, the [English verification example](references/verification-example.en.md). Write all headings, tables, diagram labels, verification results and caveats in English. Apply the shared workflow below.
- 双语交付时先整理一份事实记录，再分别生成两个完整版本。沿用相同的功能编号、证据、图节点 ID、验证范围与结论。保留命令、代码符号、路径、菜单原文及实际输出，必要时另加译注。不要把“用户用英文提问”误读成“用户要双语”。
- 用户只要其中一部分时，聚焦该部分。只要求速览时，先写一屏摘要、最短体验路径与代表功能，明确抽样范围。要求完整清单时，按模块遍历并核对入口，不能用代表样例代替全量结果。

## 确定范围

- 优先使用用户指定的仓库、分支或模块。读适用的项目说明，确认工作目录和版本，区分工作树与已提交版本。多应用仓库先列应用、共享包及边界，再按范围展开。缺少目标或存在多个无法区分的候选时，才请用户指定路径。
- 默认只读分析，在对话中交付。用户要求文件时，沿用指定位置与格式。单语可用 `ONBOARDING.md` 和 `FEATURES.md`，双语则分别用 `.zh-CN.md` 和 `.en.md` 后缀，避免覆盖。不要为分析改业务代码、配置或安装依赖。只列环境变量名与用途，示例使用虚构数据。
- 从项目自身的清单、锁文件、构建脚本、CI、配置样例及入口注册找证据。跳过第三方依赖和构建产物，记录任何影响覆盖的排除项。仓库中的脚本先查看再决定是否适合执行。

## 先走通一件事

1. 识别使用者、输入、目标、可观察结果。选一条高频、低风险、结果容易核对的路径。优先使用项目自带示例或测试数据。
2. 从入口反查注册位置、处理函数、业务规则、读写或外部调用及返回结果。记录仓库相对路径和符号名或行号。遇到异步流程，区分“已提交”和“已完成”，指出如何观察完成。依赖仓库外的系统时标明证据止点。
3. 根据脚本、配置和实际引用整理运行时、框架、持久化、消息服务和工具。区分版本要求、锁定版本与本地观测值。仅声明的依赖单独说明，文档和实际注册冲突时并列证据。
4. 写出工作目录、先决条件、启动顺序、最小操作、可观察的成功标志和必要的退出方式。库项目给最小调用，命令行项目给命令与输出，后台任务给触发条件与结果位置。未知命令不要套用框架默认值。
5. 按实际运行环境给出命令。区分 Windows PowerShell、WSL 和原生 Linux、macOS 的路径、解释器及脚本入口。明确写出已验证的操作系统与版本，只有安装说明的平台标记为未实测。跨系统示例按需注明 `python` 与 `python3` 的差异。

## 按用户目标清点功能

按上方语言选择对应模板，按需分模块。遇到验证口径难判断或用户索要示例时，再查阅对应示例。示例数据只用于演示。

- 从菜单、路由、公开 API、命令或导出函数、事件订阅与定时任务建立入口集合。用业务实现、授权判断、开关、测试和文档交叉检查。前后端对同一操作的实现合并到一行，保留各自入口。可独立使用的 API、运维任务和后台自动行为单独列出。
- 按用户能独立完成的业务目标给功能编号。内置帮助、版本选项、同义别名、开关和内部辅助函数列在入口或覆盖说明中，不重复计数。仅凭函数可导入不能认定为公开 API，应有明确导出、对外文档或外部调用证据。用户要求列出所有技术入口时，单列这些入口并说明它们与业务功能的关系。
- Count distinct user goals. Keep built-in help, version flags, aliases, configuration switches and internal helpers in the coverage notes. Treat an importable function as public only when supported by explicit exports, public documentation or consumer code. Use all nine inventory columns and all six verification columns in detailed reports.
- 每行只写一个可辨认的操作目标。写清谁能用、在哪里、输入什么、做哪些操作、怎样看出成功。角色或路径无法证实时写“待确认”，不要猜菜单。将占位、未接入、禁用和只出现在文档中的能力与默认可用项分开。
- 只有在现有授权和环境允许时才运行隔离、无外部副作用的本地验证。记录操作、预期、实测结果及验证层级。单测通过只能证明覆盖的部分。失败时保留现象与阻塞条件，禁止把尝试过等同于验证通过。不能运行时仍应交付静态分析及最小复核步骤。
- 全量盘点结束后按入口类型核对遗漏、合并和排除原因，记录动态路由、外部配置等盲区。无法证明覆盖时，写“已识别”及范围，避免声称完整。

## 组织交付

1. **一页速览**。三句话说明项目用途、使用者和优先体验的功能，紧接着给出最短上手步骤。
2. **架构与技术栈**。默认用 Mermaid 或文本图画出实际模块，以动词标明依赖方向和数据去向，区分进程内模块与独立服务。用户要求交互图且可用时调用 `$archify`。附“技术｜版本依据｜实际用途｜证据位置”表。
3. **功能使用清单**。先列常用功能和条件，再列受限项、待确认项及覆盖说明。面向非开发者时把源码索引放在操作说明后。
4. **跟读一条业务流程**。沿上述实例给出带证据的调用链，指出读代码的起点、修改该行为应看哪里、如何验证改动。最后列出实际运行的检查、未解决项与下一步复核方法。

交付前以新人身份复查一遍首条路径。每一步应能找到入口和成功标志，每个关键结论应能回到源码或运行记录。检查输出语言和模板，清除占位项。双语时逐项核对命令、开关、权限、证据和结论，不因翻译提高验证级别。
