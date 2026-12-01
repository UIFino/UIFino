---
name: uifino-component-crafter
description: >-
  为 UIFino「03 组件库（Components）」单点精雕或三方闭环批量扩充自包含成品组件卡槽（component.tsx 纯组件 + usage.tsx 纯净用户示例 + demo.tsx 双语换肤互动舞台 + source.ts 原文包 + meta.ts 护栏与参数表），经「总控派单 → 开发精雕与8图自检 → 门禁独立审图与代码核验 → 总控裁决放行 → 开发回写三级进度与精准提交」全闭环交付。
  当用户说「精修某个组件」「生产新组件」「按官网区块/功能模块/交互动效进度表做组件」「跑组件 skill」「门禁验收组件」时激活。
---

# UIFino 组件库「标杆参考 + 纯净交付 + 三方门禁闭环」Skill (`uifino-component-crafter`)

> **核心定位**：UIFino 的每一块组件，都是**开箱即用、100% 响应全站品牌/风格皮肤与圆角密度、自带真实业务边界态的成品级 React + Tailwind 积木**，绝不向用户交付静态花架子或混杂站内调试代码的脏示例。
> **任务账本**：[docs/资产扩充/03-组件库/\_总览.md](../../../docs/资产扩充/03-组件库/_总览.md)（下辖 `官网区块.md` · `功能模块.md` · `交互动效.md`）。
> **内容与品控总纲**：[组件内容设计规范.md](../../../docs/资产扩充/03-组件库/组件内容设计规范.md)。

---

## 一、三方闭环协作协议（总控 · 开发 · 门禁）

在多会话协作生产组件时，严格执行以下角色职责、权限边界与流转顺序（**单会话独立执行时跳过跨会话消息交接，由同一会话依次履行开发与门禁双角色**）：

| 角色 | 职责与权限边界 | 标准交接动作 |
| :--- | :--- | :--- |
| **总控（组件需求/内容/协作负责人）** | 选定目标组件与题材方向、维护本 Skill 与门禁脚本、向「开发」派单；审核「门禁」报告并核验真伪，决定打回修改或放行收尾 | 派单给「开发」（附三方会话 ID 与参考方向）→ 接收「门禁」验收报告 → 下达修改清单，或下达「放行标进度并精准提交」命令 |
| **开发（`开发-组件`）** | 仅读写目标卡槽 `src/registry/components/<sections\|blocks\|motion>/<cat>/<slug>/`（放行后再同步分类索引与进度账本；如接到底座任务则按总控指定路径修改）；完成 5 阶段精雕、本地脚本自检与 8 图实拍自查 | 自检全绿后**严禁提前标「已完成」、严禁自行 `git commit`**，直接调用 `send_message` 把 `<slug>`、所属分类、参考标杆清单与 8 图路径转交「门禁」；收到总控修改令则修复重截再送「门禁」；收到总控放行令后同步索引、回写三级进度并**按显式路径精准 commit**，完成后回报总控 |
| **门禁（`门禁-组件`）** | **纯只读独立验收官，严禁修改任何业务源码、脚本或进度账本**；按下方「四、门禁独立验收标准」跑脚本、读源码、逐张打开 8 张真机压测截图核验 | 按统一模板出具分级报告（`PASS` / `REJECT` + `P0 / P1 / P2` + 工作流反哺建议），**直接通过 `send_message` 汇报给总控**（不直接向开发下修改令或放行令） |

---

## 二、不可逾越的 7 条质量铁律与反 AI 味红线

1. **三层文件严格分家，零站内脏代码泄露给用户**：
   - `component.tsx`：纯粹可复用的业务组件与 Props 类型定义；严禁写死大段业务假数据，严禁读取 UIFino 站内状态（如 `stateView`、`useLocale`、`viewport`），严禁要求调用方手动传 `dark?: boolean` 布尔开关。
   - `usage.tsx`：30～90 行极简真实业务调用示例，供 `bundle-source.mjs` 打包为 `<PascalName>Demo.tsx` 直接交付给用户；**严禁出现 `tokens`、`tokenStyle`、`viewport`、`compact`、`stateView`、`isZh` 等任何 UIFino 工作台包装代码**。
   - `demo.tsx`：UIFino 站内工作台专属互动舞台，接收 `{ tokens, viewport, compact, stateView, replayKey, isZh }`，内部把全部 17 项 CSS 变量注入容器并渲染 `<PascalName>`，且**不会被打包进用户源码**。
2. **先看真站标杆，严禁凭空堆灰框**：
   - 动工前必须查阅至少 **2 个真实标杆产品或顶级组件实现**（优先看本地 `public/catalog/` 真站切片，结合 Linear / Vercel / Stripe / Raycast / Notion / 21st.dev / Radix 等），在 `meta.ts` 的 `references` 字段明确列出参考来源与吸收点。
3. **题材多元化，明令封杀“假云计算模板套话”**：
   - 严禁继续堆砌「全球 48 边缘节点 / P99 延迟 / 99.98% SLA / fra1 / iad1」等烂大街云计算模板题材。
   - 严禁出现 `01 // 区块名`、`SEC · 03`、`TOL · 01`、`FIG 1.0` 等机械 AI 假编号，严禁出现 `DESIGN.MD VERIFIED`、`lorem ipsum` 或自夸规范文案。
   - 优先选用真实高格调产品题材：研发协作流、设计评审批注、企业财务与账单、知识文档检索、AI 智能体工作台、团队权限与密钥管理等。
4. **全量 17 项动态令牌响应（无暗色孤岛、无密度失灵）**：
   - 颜色、边框、圆角、舞台与卡片内边距、栅格间距、按钮高度、字族、卡片阴影与暗色顶光**一律绑定 `--ui-*` 语义 CSS 变量**（并配优雅 fallback）。
   - 切换 **深/浅双模**、**80+ 品牌皮肤与 10+ 风格流派**、**0 / 4 / 8 / 12 / 16px 五档圆角**、**紧凑 / 标准 / 舒展三档密度** 时，组件必须全部实时响应，且大圆角 `16px` 下所有分格容器加 `overflow-hidden` 防尖角穿模。
5. **容器查询自适应 + 真实交互 + 完整业务边界态**：
   - 多列布局一律使用 Tailwind 容器查询断点（`@sm:` / `@md:` / `@lg:`），严禁依赖浏览器窗口断点导致三栏工作台或 390px 手机画布挤压溢出。
   - 每个组件必须提供真实可点交互；所有 `blocks`（功能模块）必须在 `component.tsx` 与 `demo.tsx` 中实现贴合自身结构的**加载骨架、空状态与报错重试态**。
   - 所有数字指标、价格、时间与快捷键启用 `tabular-nums`，长文本处理 `min-w-0` + `truncate`，交互元素保留键盘可达与 `focus-visible` 焦点环，动效强制兼容 `prefers-reduced-motion`。
6. **真中英双语同步，英文模式零汉字泄露**：
   - `demo.tsx` 必须完整响应 `isZh`，中英文模式下组件标题、占位符、标签、表格列头、状态切换栏、货币单位与提示语全部切换地道对应语言；英文模式下舞台 DOM 内严禁残留任何汉字或人民币符号错配。
7. **实装准入与 8 图真机实拍门禁**：
   - `sync-components-index.mjs` 仅收录具备完整 `component.tsx + demo.tsx + source.ts + meta.ts` 的实装成品；空分类自动隐藏。
   - 代码自检通过后必须跑 `capture-component.mjs <slug>` 输出 **8 张真机压测图 + 自动 DOM 零报错/零溢出/零英文漏汉字体检**，逐张亲眼看图无误后再交门禁验收。

---

## 三、开发角色标准作业流

### 阶段 0：领单与查标杆
1. 读取 `docs/资产扩充/03-组件库/` 对应进度文档，确认 `<slug>` 与所属分类，标记为 `进行中`：
   ```bash
   node .agents/skills/uifino-component-crafter/scripts/update-progress.mjs --id <slug> --status 进行中
   ```
2. 查阅 2 个以上真实参考站或顶级标杆（可先看本地 `public/catalog/` 真站截图），明确该组件的构图骨架、核心微交互、真实业务题材与双语文案方案。

### 阶段 1：编写三层核心源码（`component.tsx` · `usage.tsx` · `demo.tsx`）
在 `src/registry/components/<sections|blocks|motion>/<cat>/<slug>/` 下创建：
1. **`component.tsx`**：导出 `<PascalSlug>` 纯组件与 `<PascalSlug>Props` 接口（全部绑定 `--ui-*` 变量，采用 `@container` 响应式，零假数据、零 `dark` 布尔开关、零站内工作台依赖）。
2. **`usage.tsx`**：导出 `<PascalSlug>Demo` 纯净业务调用示例（30～90 行，直接 `import { <PascalSlug> } from "./component"`，零工作台杂代码，用于打包交付用户）。
3. **`demo.tsx`**：导出 `<PascalSlug>Demo` 站内互动舞台组件，接收 `{ tokens, viewport, compact, stateView, replayKey, isZh }`，完整注入 17 项 `--ui-*` 变量并驱动中英双语与状态切换。

### 阶段 2：一键打包干净源码原文 `source.ts` 与编写 `meta.ts`
1. 运行源码打包器（自动将 `component.tsx` 与 `usage.tsx` 打包为 `source.ts`）：
   ```bash
   node .agents/skills/uifino-component-crafter/scripts/bundle-source.mjs <sections|blocks|motion>/<cat>/<slug>
   ```
2. 编写 `meta.ts`：绑定 `DemoComponent`（自 `./demo`）、`filesSource`（自 `./source`），配齐 `nameZh`、`descEn/descZh`、`references`（参考标杆列表）、`contract/contractZh`（各 ≥ 3 条量化护栏）、`dependencies` 与标准 4 列 `propsSpec`（≥ 3 项）。

### 阶段 3：开发本地自检、8 图真机实拍并转交「门禁」会话
先同步分类索引（本地验证用，提交前待放行），再依次跑完静态门禁、类型检查、Lint 与 8 图实拍（确保本地 `http://localhost:3000` 运行中）：
```bash
node .agents/skills/uifino-component-crafter/scripts/sync-components-index.mjs
node .agents/skills/uifino-component-crafter/scripts/validate-component.mjs <slug>
pnpm typecheck
pnpm exec eslint src/registry/components/<sections|blocks|motion>/<cat>/<slug>
node .agents/skills/uifino-component-crafter/scripts/capture-component.mjs <slug> --base http://localhost:3000
```
开发必须用 `read_file` 亲眼检查 `.tmp/component-review/<slug>/01`~`08` 全部 8 张截图，确认零瑕疵后：**严禁提前标「已完成」、严禁自行 `git commit`**，调用 `send_message` 将 `<slug>`、分类、参考标杆、自检结果与 8 图路径发给「门禁」会话。

### 阶段 4：收到总控放行令后回写进度并精准提交
收到总控明确放行消息后执行：
```bash
node .agents/skills/uifino-component-crafter/scripts/sync-components-index.mjs
node .agents/skills/uifino-component-crafter/scripts/update-progress.mjs --id <slug> --status 已完成
pnpm typecheck
```
**精准提交纪律（防跨赛道冲突死令）**：
- 工作区常有其他赛道（设计图鉴 / 设计风格 / 模板）并行未提交改动，**严禁使用 `git add -A`、`git add .` 或 `git commit -a`**！
- 仅按显式路径暂存本组件相关文件（组件目录、对应 `_category.ts` 及 `docs/资产扩充/03-组件库/` 账本与总览），先跑 `git status -s` 核对暂存清单无无关文件后再 commit，并将 commit hash 回报总控。

---

## 四、门禁独立验收标准（门禁会话必读与逐项核验清单）

门禁会话执行**纯只读独立体检**（严禁修改任何源码、脚本或账本），必须同时完成 **脚本校验 + 源码抽审 + 全部 8 张真机压测截图亲眼读图**（若截图缺失或过期，先运行 `capture-component.mjs <slug> --base http://localhost:3000` 重截）：

- `01-dark-desktop.png`：默认深色 + 三栏工作台（构图、视觉层级、对齐、留白节奏）
- `02-light-desktop.png`：浅色模式（检查白底对比度、描边清晰度、无暗色残块或字色融底）
- `03-mobile-390.png`：390px 手机窄视口（检查容器折行、零横向滚动、按钮不挤压截断）
- `04-skin-editorial-r16.png`：暖色纸媒浅皮肤 + `16px` 最大圆角 + 舒展密度（检查 100% 换肤适配与大圆角分格无尖角穿模）
- `05-skin-sharp-compact.png`：极简细线直角皮肤 + `0px` 圆角 + 紧凑密度（检查直角硬朗皮肤下密度变量真实生效、结构紧凑不撞车）
- `06-state-or-compact.png`：`blocks` 核验加载骨架 / 空态 / 报错重试态贴合自身结构；`sections / motion` 核验紧凑态表现
- `07-en-bilingual.png`：英文界面 `/en/components/<cat>/<slug>`（核验零汉字泄露、英文地道自然、币种单位一致）
- `08-category-gallery.png`：二级分类画廊 `/zh/components/<cat>`（核验 16:10 缩略卡饱满清晰、无裁字变形）

### 8 大必检维度

1. **脚本、构建与运行时零报错（硬红线）**
   - 独立运行 `validate-component.mjs <slug>`、`pnpm typecheck`、`pnpm exec eslint src/registry/components/<group>/<cat>/<slug>` 与 `capture-component.mjs <slug>` 全绿；
   - 8 张实拍过程控制台零报错、零未捕获异常、桌面与手机零横向溢出、英文页零汉字泄露。
2. **三文件分家与用户交付洁净度（读源码核验）**
   - `component.tsx` 无硬编码假数据、无 `dark` 布尔依赖、无 UIFino 工作台痕迹；
   - `usage.tsx`（及 `source.ts` 中的 `<Name>Demo.tsx`）干干净净、拿回去直接能跑，零 `tokens / stateView / viewport / tokenStyle` 污染；
   - `source.ts` 与源码原文 100% 同步。
3. **视觉档次与标杆还原度（看图核验）**
   - 构图、字号阶梯、1px 细边/柔影层次、留白节奏是否达到顶级商业组件库水准，绝非简陋表单或灰块拼贴？
4. **反 AI 味与题材去云计算化**
   - 零 `01 //` 假编号、零 `DESIGN.MD VERIFIED` 自夸词、零廉价蓝紫霓虹渐变、零假云计算/边缘节点撞车题材。
5. **跨皮肤、双模、5 档圆角与 3 档密度全响应（重点看 `01 / 02 / 04 / 05`）**
   - 深色、浅色、暖色纸媒 `16px` 舒展、细线暗色 `0px` 紧凑四种极端组合下全部自然协调、对比度清晰、无尖角穿模、无密度失灵。
6. **响应式折叠与窄屏安全（重点看 `03`）**
   - 390px 手机宽度下自动重排，长文本截断或优雅换行，操作按钮易点不换行崩坏，零横向溢出。
7. **真实交互与业务边界态（读源码 + 看 `06`）**
   - 交互非死按钮，状态反馈清晰；`blocks` 模块加载骨架、空状态与报错重试贴合真实结构且可交互切换；键盘焦点可见，动效遵守减弱动态偏好。
8. **双语纯度与画廊封面表现（重点看 `07 / 08`）**
   - 英文模式零汉字泄露，中文模式无生硬机翻或半中半英残词；二级画廊 16:10 缩略卡构图均衡完整。

### 门禁分级裁决与汇报模板（统一通过 `send_message` 发给总控）

- **审查对象**：`<slug>`（组件中文名 · 大类/细分类）
- **脚本与实机检测结果**：`validate-component` / `typecheck` / `eslint` / `8 图实机采集与 DOM 体检` 状态
- **裁决结论**：`PASS`（无 P0，且无明显观感 P1） 或 `REJECT`（存在任何 P0 或明显影响体验的 P1）
- **P0 阻塞问题（必须打回修复）**：逐条写明现象 + 截图编号/文件行号 + 修改建议
- **P1 质量瑕疵（强烈建议修复）**：逐条定位与建议
- **P2 优化建议（不阻塞放行）**：可选打磨项
- **工作流/门禁脚本反哺建议**（如有）：指出值得沉淀进 Skill 或 `validate-component.mjs` / `capture-component.mjs` 的新检查项
