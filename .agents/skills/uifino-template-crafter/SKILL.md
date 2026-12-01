---
name: uifino-template-crafter
description: >-
  为 UIFino「04 模板（Templates）」单点精雕或三方闭环批量扩充自包含多文件真实工程与单页模板卡槽（project/ 统一语义变量与模块化路由源码 + source.ts 多文件原文包 + sandbox.tsx 同源真机视图 + 真实 16:10 首屏封面与子路由缩略图 + meta.ts 兼容皮肤与护栏配置），经「总控派单 → 开发精雕与10图/编译自检 → 门禁独立审图与代码核验 → 总控裁决放行 → 开发回写三级进度与精准提交」全闭环交付。
  当用户说「精修某套模板」「生产新模板」「按整站工程/单页模板进度表做模板」「跑模板 skill」「门禁验收模板」时激活。
---

# UIFino 模板「真站参考 + 统一变量换肤 + 实拍与独立编译门禁」Skill (`uifino-template-crafter` v2.0)

> **核心定位**：UIFino 的每一套模板，都是面向具体业务场景的**“精装可运行起跑线 + AI 后续扩写的活体母版”**——确保「网页真机沙盒看到的每一页 = 工程源码树看到的每一行 = 用户下载 `.zip` 或通过 `shadcn` 注册表拿回家零报错跑起的真实工程」。
> **与「设计风格」的本质区隔**：风格代表作侧重单屏美学辨识度与控件墙；模板侧重**完整业务信息架构、多路由/多区块状态联动、零黑盒前端工程拆分与跨皮肤落地交付**。
> **任务账本**：[docs/资产扩充/04-模板/\_总览.md](../../../docs/资产扩充/04-模板/_总览.md)（下辖 `整站工程.md` · `单页模板.md`）。

---

## 一、三方闭环协作协议（总控 · 开发-模板 · 门禁-模板）

在多会话协作生产模板时，严格执行以下分工、权限边界与流转顺序（**单会话独立执行时跳过跨会话消息交接，由同一会话依次履行开发与门禁双角色**）：

| 角色 | 职责与权限边界 | 标准交接动作 |
| :--- | :--- | :--- |
| **总控（模板最高指挥官）** | 选定目标模板、业务题材与兼容皮肤家族、维护本 Skill 与平台底座、向「开发-模板」派单；审核「门禁-模板」报告并亲自核验，决定打回修改或放行收尾 | 派单给「开发-模板」（附三方会话 ID、业务设定、参考方向与兼容皮肤清单）→ 接收「门禁-模板」分级验收报告 → 下达修改清单，或下达「放行标进度并精准提交」命令 |
| **开发（`开发-模板`）** | 仅读写目标卡槽 `src/registry/templates/<slug>/`、`public/templates/<slug>/`（放行后再同步注册表与进度账本）；完成 6 阶段精雕、实拍封面与路由缩略图、独立编译自检与 10 图目视自查 | 自检全绿后**严禁提前标「已完成」、严禁自行 `git commit`**，直接调用 `send_message` 把 `<slug>`、业务设定、参考站清单、独立编译结果与 10 图路径转交「门禁-模板」；收到总控修改令则修复重截再送「门禁-模板」；收到总控放行令后同步索引、回写三级进度并**按显式路径精准 commit**，完成后回报总控 |
| **门禁（`门禁-模板`）** | **纯只读独立验收官，严禁修改任何业务源码、脚本或进度账本**；按下方「四、门禁独立验收标准」跑脚本、读源码、逐张打开全部 10 张真机压测截图 + 封面/子页缩略图核验 | 按统一模板出具分级验收报告（`PASS` / `REJECT` + `P0 / P1 / P2` + 工作流/脚本反哺建议），**直接通过 `send_message` 汇报给总控**（不直接向开发下修改令或放行令） |

---

## 二、不可逾越的 8 条质量铁律与反 AI 味死令

1. **禁止单文件糊弄，强制真实多文件工程拆分（`project/`）**：
   - **整站工程（`kind: "starter"`）**：在 `project/` 下必须交付：
     - `project/DESIGN.md`（≥ 35 行）：写清视觉意图、统一 `--tpl-*` 令牌契约、字体排印纪律、布局与响应式规则及正反护栏（供用户本地 AI 后续扩写第 6、第 7 个页面时直接读取）；
     - `project/src/styles/tokens.css`：完整定义明暗双模的统一 `--tpl-*` 语义变量；
     - `project/src/components/shell.tsx`：共享顶部吸顶导航栏与结构化页脚（接收可选 `mode?: "dark" | "light"`、`isZh?: boolean` 与 `onNavigate?: (path: string) => void`：站内沙盒无刷新路由切换，独立部署自动退化为原生 `<a href="...">` 多页跳转）；
     - `project/src/components/*.tsx`：按业务职责拆分的 ≥ 2 个可复用子组件；
     - `project/src/app/**/page.tsx`：`meta.ts` 的 `routePages` 声明几个路由，`project/src/app/` 下必须一一对应真实路由文件！每个 `page.tsx` 同时具名导出视图组件（供 `sandbox.tsx` 同源挂载）与零参数默认导出（确保独立 Next.js 15 工程 `next build` / `tsc --noEmit` 零报错）。
   - **单页模板（`kind: "page"`）**：在 `project/` 下交付 `DESIGN.md`、`src/styles/tokens.css`、≥ 2 个模块化子积木（`src/components/*.tsx`）及组装完毕的页面入口（`src/app/<scene>/page.tsx`），并由打包器自动附带 3 步无痛嵌入现有项目的 `README.md`。
   - **相对路径铁律**：`project/src/` 内部组件互引一律使用干净相对路径（如 `../components/shell`），严禁出现 `@/` 别名。
2. **统一 `--tpl-*` 语义变量契约 + 兼容皮肤家族（`compatibleSkinIds`）**：
   - 所有颜色、背景、边框、文字、圆角与字族**一律绑定 `--tpl-*`**（`--tpl-canvas`、`--tpl-surface`、`--tpl-elevated`、`--tpl-border`、`--tpl-ink`、`--tpl-muted`、`--tpl-accent`、`--tpl-accent-fg`、`--tpl-accent-soft`、`--tpl-ok`、`--tpl-warn`、`--tpl-danger`、`--tpl-radius`、`--tpl-font-display/body/mono`），严禁再自创私有前缀（如 `--obs-*`、`--stp-*`）。
   - `tokens.css` 必须同时响应 `[data-theme="dark"]` / `[data-tpl-mode="dark"]` 与 `[data-theme="light"]` / `[data-tpl-mode="light"]`。
   - `meta.ts` 必须声明至少 3～5 套气质相容的 `compatibleSkinIds`（指向仓内真实图鉴品牌或风格流派），确保详情页一键切换兼容皮肤时视觉自然、对比度达标、导出源码与 `DESIGN.md` 同步生效。
3. **先看真站标杆，严禁从 0 凭空编造审美**：
   - 动工前必须亲自看过至少 **2 个真实顶级参考站画面**（优先查阅仓内 `public/catalog/<brand>/` 已采集真站长图与切片，再按需联网参考标杆产品），在 `meta.ts` 的 `references` 中如实登记。
4. **高格调原创真实业务题材，彻底封杀“AI 模板套话”**：
   - **明令封杀**：`P99 Edge Sync 12.4ms`、`99.99% Multi-Region SLA`、`1.8M Deltas/s`、`超过 12,000+ 工程团队`、`10,000+ happy users`、`lorem ipsum`、`DESIGN.MD VERIFIED`、`01 // 区块名`、`SEC · 03`、`TOL · 01`、`FIG 1.0` 等机械编号与烂大街假云计算文案。
   - 顶栏只放真实网站一级栏目（如「产品 / 定价 / 更新 / 文档」），严禁把局部技术卖点塞进全局顶栏。
   - 如首屏或内容区需要高清主视觉图，使用生图工具为该原创品牌定制无文字高清配图存入 `public/templates/<slug>/`（严禁画面出现乱码文字、塑料感或生硬白底贴片）。
5. **真实可点交互 + 完整响应式与业务边界态**：
   - 整站工程支持页内导航真实路由互跳；页面内至少提供 **3 处有真实状态反馈的交互**（如计费周期切换、按量滑块、搜索/标签过滤、抽屉/标签切换、Passkey/SSO/邮箱表单校验反馈、AI 对话与产物预览切换等），杜绝死按钮。
   - 多列布局优先结合容器查询（`@sm:` / `@md:` / `@lg:` / `@2xl:`）与标准响应式，确保在三栏工作台、1440px 宽屏与 **390px 手机窄屏下零横向溢出、零按钮挤压截断**；数字指标、价格、版本号一律加 `tabular-nums`。
6. **真中英双语纯净度（英文页零汉字泄露）**：
   - 所有路由页面与共享壳层完整响应 `isZh`，中文地道克制、英文自然专业；`/en/templates/<slug>` 英文模式下 DOM 严禁残留任何汉字或错配币种。
7. **废弃手绘简笔画封面，强制真机 16:10 实拍封面与子页缩略图**：
   - 全部通过 `capture-template.mjs <slug>` 从无框纯画布 `/[locale]/template-preview/<slug>` 自动截取：
     - 4 张主封面：`public/templates/<slug>/cover-{dark,light,en-dark,en-light}.jpg`（`1440×900` 16:10）
     - 每条路由 2 张子页缩略图：`public/templates/<slug>/route-<routeKey>-{dark,light}.jpg`（`1440×900` 16:10）
   - 并在 `meta.ts` 中绑定 `covers` 与每条 `routePages` 的 `thumbDark` / `thumbLight`；不再手写简笔画 `thumbnail.tsx`。
8. **零空壳上架 + 独立工程严格编译门禁**：
   - `sync-templates-index.mjs` 仅收录具备完整 `meta.ts + sandbox.tsx + source.ts + project/DESIGN.md` 的成品；
   - `validate-template.mjs <slug>` 会把 `source.ts` 解压进临时独立目录执行严格模式 `tsc --noEmit`，确保用户下载 `.zip` 或通过 `shadcn` 注册表拉取后开箱零类型错误。

---

## 三、开发角色（`开发-模板`）标准 6 阶段作业流

### 阶段 0：领单、定题材与查真站标杆
1. 收到总控派单后，标记进度表为 `进行中`：
   ```bash
   node .agents/skills/uifino-template-crafter/scripts/update-progress.mjs --id <slug> --status 进行中
   ```
2. 查阅本地 `public/catalog/` 或联网查看至少 2 个对应行业的顶级真站（如 Linear / Stripe / Vercel / Claude / Raycast / Attio / Resend / Mintlify），敲定：原创品牌故事、路由与页面骨架、视觉焦点方案（定制主图或高保真交互工作台）、兼容皮肤清单。

### 阶段 1：如有视觉主图，先定制高清无文字视觉素材
- 仅在业务场景需要画面主角时，生成 1～2 张无文字高清图存至 `public/templates/<slug>/`（如 `hero-visual.png`），用 `read_file` 亲眼验收（零乱码、底色自然融接、构图干净）。

### 阶段 2：在 `project/` 下编写真实多文件工程与 `DESIGN.md`
在 `src/registry/templates/<slug>/project/` 下按规范完成：
- `DESIGN.md`（≥ 35 行，记录统一 `--tpl-*` 令牌与防丑禁令）
- `src/styles/tokens.css`（完整深浅双模 `--tpl-*` 变量）
- `src/components/shell.tsx`（整站工程必需）与 ≥ 2 个模块化业务组件
- `src/app/**/page.tsx`（每个路由同时提供具名视图组件与默认导出，纯相对路径互引）

### 阶段 3：打包源码原文 `source.ts`、编写同源 `sandbox.tsx` 与 `meta.ts`
1. 运行打包器生成 `source.ts`：
   ```bash
   node .agents/skills/uifino-template-crafter/scripts/bundle-template.mjs <slug>
   ```
2. 编写 `sandbox.tsx`：直接 `import` `./project/src/styles/tokens.css` 与 `./project/src/app/...` 下的具名视图组件，按 `activePath` / `mode` / `isZh` / `onSelectRoute` 同源渲染。
3. 编写 `meta.ts`：绑定 `SandboxComponent`、`filesSource`、`defaultMode`、`compatibleSkinIds`（≥ 3）、`references`（≥ 2）、`covers`、`detailOverride`（含每条 `routePages` 的 `thumbDark`/`thumbLight` 及 `includedBlocks`）。

### 阶段 4：同步本地索引、自动实拍封面与 10 图、跑全套门禁自检
确保本机 `http://localhost:3000` 运行中（若未运行先确认端口），依次执行：
```bash
node .agents/skills/uifino-template-crafter/scripts/sync-templates-index.mjs
node .agents/skills/uifino-template-crafter/scripts/capture-template.mjs <slug> --base http://localhost:3000
node .agents/skills/uifino-template-crafter/scripts/validate-template.mjs <slug>
pnpm typecheck
pnpm exec eslint src/registry/templates/<slug>
```
开发必须用 `read_file` **亲眼逐张查看** `public/templates/<slug>/cover-*.jpg` 以及 `.tmp/template-review/<slug>/01`~`10` 全部 10 张截图，确认零低级错误（无裁字、无溢出、无暗底融字、无中英混杂、兼容换肤协调）。

### 阶段 5：转交「门禁-模板」独立验收（严禁提前标完成或提交）
自检全绿后，**不标已完成、不跑 `git commit`**，直接调用 `send_message` 发给「门禁-模板」，附带：
- 目标 `<slug>` 与形态（整站/单页）
- 原创品牌设定与参考标杆清单
- 自检结果（`validate-template`含独立编译校验 / `typecheck` / `eslint` / `capture-template` DOM 体检）
- 10 张验收截图与主封面路径

### 阶段 6：收到总控放行令后回写三级进度并精准提交
收到总控明确放行消息后执行：
```bash
node .agents/skills/uifino-template-crafter/scripts/sync-templates-index.mjs
node .agents/skills/uifino-template-crafter/scripts/update-progress.mjs --id <slug> --status 已完成
pnpm typecheck
```
**精准提交纪律（防跨赛道冲突死令）**：
- 工作区常有其他赛道并行未提交改动，**严禁使用 `git add -A`、`git add .` 或 `git commit -a`**！
- 仅按显式路径 `git add` 本模板相关文件（`src/registry/templates/<slug>/`、`public/templates/<slug>/`、`src/registry/templates/index.ts` 与 `docs/资产扩充/04-模板/` 相关文件），跑 `git status -s` 确认暂存区零无关文件后再 commit，并将 commit hash 回报总控。

---

## 四、门禁角色（`门禁-模板`）独立验收标准

门禁会话执行**纯只读独立体检**（严禁修改任何源码、脚本或账本），必须完成 **脚本独立复跑 + 核心源码抽审 + 全部 10 张真机截图与实拍封面亲眼读图**：

- `01-detail-dark-3col.png` / `02-detail-light-3col.png`：默认三栏深/浅工作台首屏、右栏提货区与对比度
- `03-detail-focus.png`：宽屏展开全宽构图与留白节奏
- `04-alt-skin.png`：切换兼容皮肤后的实时换肤效果（色彩协调、对比度达标、无残余旧色死角）
- `05-mobile-390.png`：390px 手机窄屏自适应（零横向溢出、顶栏/卡片/表格/表单不崩坏）
- `06-secondary-route.png`：第二路由或中下半屏页面完整度（拒绝首页精致、内页敷衍）
- `07-source-tree.png`：工程源码树与代码高亮视图（文件划分合理、无多余杂文件）
- `08-breakdown-matrix.png`：页面与积木拆解视图（每张子路由卡片均展示该路由真实 16:10 实拍缩略图，零假灰框）
- `09-en-bilingual.png`：英文界面 `/en/templates/<slug>`（零汉字泄露、文案地道）
- `10-templates-list.png`：`/zh/templates?q=<slug>` 列表页卡片实拍封面与信息排版

### 8 大必检维度

1. **工程脚本、独立编译与 DOM 运行时零报错（硬红线）**
   - 独立复跑 `validate-template.mjs <slug>`（含独立解压 `tsc --noEmit` 编译校验）、`pnpm typecheck`、`pnpm exec eslint src/registry/templates/<slug>` 全绿；
   - `.tmp/template-review/<slug>/audit-report.json` 中零控制台报错、零裂图、零桌面/手机横向溢出、零英文汉字泄露。
2. **多文件工程洁净度与同源一致性（读源码核验）**
   - `sandbox.tsx` 严格同源导入 `./project/`；`project/` 内纯相对路径零 `@/` 别名；所有样式吃 `--tpl-*` 统一语义变量；`DESIGN.md` 详实可用、可指导 AI 扩写新页。
3. **视觉档次、信息密度与真实业务感（看图核验）**
   - 构图、字阶、留白、表面层级是否达到拿回去改字就能上线的商业成品水准？整站内页（`06`）是否与首页同等精致？
4. **反 AI 味双红线**
   - 彻底清零假云计算套话、虚假万级团队数字、`01 //` 机械编号、顶栏塞局部卖点与自夸文案。
5. **深浅双模与兼容皮肤切换质感（看 `01 / 02 / 04`）**
   - Dark 与 Light 两套模式均耐看高对比；切换兼容皮肤后画布、卡片、描边、按钮和焦点色全部顺滑联动无违和死角。
6. **390px 手机端自适应与交互完好度（看 `05` + 读源码）**
   - 窄屏下导航、多列卡片、表格、滑块或表单全部优雅折行，零横向滚动条；代码核验具备 ≥ 3 处真实状态反馈交互。
7. **双语纯度与真实实拍封面/子页缩略图（看 `08 / 09 / 10`）**
   - 4 张 16:10 主封面与全部子页实拍缩略图完整清晰、无裁切错位；英文页零汉字残留。
8. **交付实用性（站在真实用户视角挑刺）**
   - 如果你是拿到这个 `.zip` 或跑完 `shadcn` 安装命令的开发者，能否 30 秒跑起并直接改造？有无硬编码死链、缺失依赖或令人困惑的结构？

### 门禁分级裁决与汇报模板（统一通过 `send_message` 发给总控）

- **审查对象**：`<slug>`（模板中文名 · 整站/单页）
- **脚本与编译校验结果**：`validate-template`（含独立 `tsc` 编译）/ `typecheck` / `eslint` / `10 图 DOM 体检` 状态
- **裁决结论**：`PASS`（无 P0，且无明显观感 P1） 或 `REJECT`（存在任何 P0 或明显影响体验的 P1）
- **P0 阻塞问题（必须打回修复）**：逐条写明现象 + 截图编号/文件行号 + 修改建议
- **P1 质量瑕疵（强烈建议修复）**：逐条定位与建议
- **P2 优化建议（不阻塞放行）**：可选打磨项
- **工作流/门禁脚本反哺建议**（如有）：指出值得沉淀进 Skill 或 `validate-template.mjs` / `capture-template.mjs` 的新规则
