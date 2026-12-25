# 验证示例 · 本地图书目录

示例项目只有 [catalog.py](demo/catalog.py) 一个文件。它供本地用户按书名片段查书，也可以将匹配结果以 JSON 输出到终端。第一次使用时先查 `dune`，看到 `B01 Dune` 就走通了检索流程。

## 自己复现

在 Skill 的 `references/demo` 目录执行下列命令。使用 Python 3.6 及以上版本，无需联网、安装依赖或准备数据库。第三条命令预期会被拒绝，四条可单独运行。

如果系统只有 `python3`，请将每条命令开头的 `python` 替换为 `python3`。

```shell
python catalog.py find dune
python catalog.py find unknown
python catalog.py export dune
python catalog.py export dune --enable-export
```

## 架构与技术

![架构图](demo/diagrams/catalog-architecture.zh.svg)

图由 [catalog-architecture.zh.json](demo/diagrams/catalog-architecture.zh.json) 经 `scripts/render.mjs` 生成，检查结果为零问题。

以上节点都属于一次本地命令执行。图书数据直接定义在脚本内，导出只写标准输出。

| 技术 | 版本依据 | 用途 | 源码证据 |
| --- | --- | --- | --- |
| Python | 脚本使用 f-string，语法至少需要 3.6，实测 3.13.7 | 运行命令及匹配标题 | `catalog.py` 中的 `main` 和 `search` |
| argparse、json | Python 标准库 | 解析参数、拒绝未启用的导出、序列化 | `catalog.py` 中的 `parser.error` 和 `json.dumps` |

## 项目目录树

```text
catalog.py   整个项目：参数解析、查找和输出，图书数据也定义在这个文件里
```

示例只有一个文件。真实项目按目录展开，每个目录后跟一句作用。

## 功能与使用清单

| 编号 | 功能目标 | 角色与前提 | 入口 | 操作步骤或调用示例 | 预期结果 | 开放条件 | 验证状态 | 证据 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | 查找图书 | 本地用户，有 Python | find | `python catalog.py find dune` | 终端显示编号和书名 | 默认开放 | 命令行已实测通过 | `catalog.py` 的 `main → search` |
| F02 | 输出 JSON | 本地用户，有 Python | export | `python catalog.py export dune --enable-export` | 终端显示 JSON 对象 | 本次命令需传入开关 | 命令行已实测通过 | `catalog.py` 的 `main → json.dumps` |

### 验证记录

本次在 Windows、Python 3.13.7 下运行。

| 功能编号 | 环境与前置条件 | 操作或命令 | 预期 | 实际观察 | 结论 |
| --- | --- | --- | --- | --- | --- |
| F01 | `references/demo` | `python catalog.py find dune` | 忽略大小写，匹配 Dune | `B01 Dune`，退出码 0 | 命中通过 |
| F01 | `references/demo` | `python catalog.py find unknown` | 无匹配提示 | `No matches`，退出码 0 | 空结果通过 |
| F02 | `references/demo` | `python catalog.py export dune` | 默认拒绝导出 | 标准错误含 `export disabled`，退出码 2 | 限制生效 |
| F02 | `references/demo` | `python catalog.py export dune --enable-export` | 输出匹配项 | `{"B01": "Dune"}`，退出码 0 | 开启后通过 |

**覆盖范围**　`main` 注册了两个业务动作，对应两项功能。开关只改变导出条件，未另计功能。内置帮助和无效参数未计入业务清单。四次实测只覆盖表中输入。

## 跟读主流程

![主流程时序图](demo/diagrams/catalog-main-flow.zh.svg)

图由 [catalog-main-flow.zh.json](demo/diagrams/catalog-main-flow.zh.json) 经 `scripts/render.mjs` 生成，检查结果为零问题。

**读代码的顺序**　先看 `main` 如何选择动作，再看 `search` 如何对关键词和标题分别使用 `casefold()`，最后看 `BOOKS` 与输出分支。若要修改匹配规则，关注两项功能共用的 `search`，改动后同时复测检索与导出。

**证据不足时的写法**　假设只运行了第三条命令，可以写“默认拒绝已实测，开启后的导出仅源码确认”。只有在第四条命令也成功并核对结果后，才可写“开启后通过”。
