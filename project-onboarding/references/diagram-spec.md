# 图表规格 · Diagram specification

`scripts/render.mjs` 把一份 JSON 规格渲染成独立的 SVG。它只依赖 Node 18 以上的基础功能，不需要安装任何软件包。

```shell
node scripts/render.mjs <规格.json> <输出.svg>
```

它输出一行 JSON 检查结果，发现问题时退出码为 1。可复用的样例在 `demo/diagrams/`。

## 架构图

```json
{
  "diagram": "architecture",
  "title": "订单处理 · 架构图",
  "nodes": [
    { "id": "api", "type": "backend", "label": "API Server", "sublabel": "FastAPI :8000", "layer": 2 }
  ],
  "groups": [
    { "label": "sg-api", "kind": "security", "nodes": ["api"] }
  ],
  "edges": [
    { "from": "users", "to": "api", "label": "HTTPS", "tone": "green" }
  ]
}
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `nodes[].layer` | 是 | 列号，从 0 起，按依赖方向从左到右 |
| `nodes` 的顺序 | 是 | 同一列内自上而下的顺序 |
| `nodes[].type` | 是 | `frontend`、`backend`、`database`、`cloud`、`security`、`messagebus`、`external` |
| `nodes[].label`、`sublabel` | `label` 必填 | 标题和一行补充，`sublabel` 用等宽字体 |
| `groups[].kind` | 是 | `region` 或 `security`，画成虚线框 |
| `edges[].from`、`to` | 是 | 起点和终点 |
| `edges[].label` | 否 | 写在连线上，省略则不写 |
| `edges[].tone` | 否 | `gray`（默认）、`green`、`red`、`purple`、`orange` |
| `edges[].style` | 否 | `dashed` 或省略 |
| `typeNames` | 否 | 图例里各类型的名称，例如 `{ "backend": "后端" }` |

渲染器的排版规则：

- 相邻两列之间的连线走直角。同一列里上下相邻的节点之间走竖直线。跨列或反向的连线走图上方的通道，从目标节点的顶部进入。
- 只有一个节点的列与前一列的邻居垂直对齐，让主路径成为一条直线。
- 同一节点引出的多条线，以及进入同一节点的多条线，在节点一侧均匀分布。

适用规模：约 15 个节点、6 列以内。超出时先抽象，把细节写进文档的表格。

## 时序图

```json
{
  "diagram": "sequence",
  "title": "一次请求的主流程",
  "participants": [
    { "id": "user", "type": "external", "label": "Users", "sublabel": "browser session" }
  ],
  "messages": [
    { "from": "user", "to": "cdn", "label": "find dune", "kind": "sync" }
  ]
}
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `participants` 的顺序 | 是 | 从左到右的排列，按消息里首次出现的先后 |
| `participants[].type` | 是 | 与架构图相同 |
| `messages[].kind` | 是 | `sync`、`return` 或 `async` |

`sync` 是实线加实心箭头，并为接收方打开一条激活条。`return` 是虚线，并关闭激活条。`async` 是实线加空心箭头。每个 `sync` 都要有对应的 `return`，否则检查会报错。

## 检查结果

`issues` 为空表示没有发现下列问题：节点重叠、分组压住无关节点、分组相互重叠、连线穿过方框、同列连线中间隔着别的节点、文字放不下、连线标签压到分组标题、调用没有返回。

检查只排查结构性错误，不判断美观。生成后能用图像查看时看一眼，不能时在文档里写明“未做视觉检查”。

## 写规格时的做法

- 先定列：入口在最左，数据和外部系统在右侧。主路径上的节点放在相邻列的同一行。
- 只画主路径和必要的分支。
- 文字跟随报告语言。命令、代码标识和产品名保持原样。
- 图和规格 JSON 放在文档同级的 `diagrams/` 目录。文件名用 `architecture` 和 `main-flow`，需要区分语言时加 `.zh` 或 `.en`。
