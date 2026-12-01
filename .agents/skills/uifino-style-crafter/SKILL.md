---
name: uifino-style-crafter
description: >-
  为 UIFino「02 设计风格（Styles）」单点精雕或三方闭环批量扩充大师级专属流派卡槽（真站参考融合完整代表作 showcase.tsx + 同品牌一页式全量组件墙语境包 specimen-data.ts + 浓缩封面 thumbnail.tsx + 双模色板名片 index.ts + 定制高清主视觉图），经「总控派单 → 开发精雕 → 门禁独立审图与代码核验 → 总控裁决放行 → 回写进度与精准提交」全闭环交付。
  当用户说「精修某套风格」「生产新设计风格」「按现代克制/质感先锋进度表做风格」「跑风格 skill」「门禁验收风格」时激活。
---

# UIFino 设计风格「真站参考融合 + 三方门禁闭环」Skill (`uifino-style-crafter`)

> **核心定位**：UIFino 里的每一套「风格」，都是一份**特点极其明显、风格辨识度拉满的独立标杆模板**，绝不是「换个颜色的通用皮肤」。
> **核心方法**：发挥 AI 最擅长的「找顶级真实网页 → 亲眼看图拆解强特征并融合 → 编一个全新高格调原创品牌故事 + 定制高清主视觉图 → 1:1 高精复刻落地 → 独立门禁拿成品与原站并排魔鬼审图」，绝不从 0 凭空编造审美。
> **官方标杆范本**：开工前先完整查阅两套已过审的跨流派标杆：
> - 现代克制系标杆：[src/registry/styles/hairline-grid/](../../../src/registry/styles/hairline-grid/)（瑞士「VERNIER 维尼尔光学」激光干涉测绘系统）
> - 质感先锋系标杆：[src/registry/styles/neo-brutalism/](../../../src/registry/styles/neo-brutalism/)（独立硬件潮品店「KLAXON! 克拉克森造物局」）

---

## 一、三方闭环协作协议（总控 · 开发 · 门禁）

在多会话协作生产风格时，严格执行以下分工与流转（**单会话独立开发时跳过交接，由自己依次扮演开发与门禁双角色**）：

| 角色 | 职责与权限边界 | 交接动作 |
| :--- | :--- | :--- |
| **总控** | 选定目标流派、维护本 Skill 规范、向「开发」派单；接收「门禁」反馈并核验真伪，决定打回修改还是放行收尾 | 派单给「开发」→ 收「门禁」报告 → 派修改清单或下达「放行标进度并提交」命令给「开发」 |
| **开发（执行者）** | 仅读写目标卡槽 `src/registry/styles/<slug>/`、`public/styles/<slug>/`（放行后再同步注册表与进度账本）；完成 6 阶段精雕、自跑脚本与 10 图自检 | 自检通过后**严禁提前标「已完成」或提交 git**，直接发消息把 `<slug>`、参考站清单与 10 图路径转交「门禁」；收到总控修改清单则修复重截再送「门禁」；收到总控放行命令后执行同步、标进度并**按路径精准 commit**（绝不误提交工作区其他无关文件），完成后回报总控 |
| **门禁（独立验收官）** | **纯只读验收，严禁直接修改任何业务代码**；按下方「四、门禁独立验收标准」逐项核查代码、脚本与 10 张真机实景截图 | 按统一模板出具分级验收报告（`P0 / P1 / P2` + 明确结论 `PASS` 或 `REJECT`），**直接汇报给总控**（不直接向开发下修改令，由总控裁决分发） |

---

## 二、不可逾越的 7 条防丑与反 AI 味死令

1. **严禁从 0 凭空编造页面**：动工前必须亲自看过至少 **3 张真实顶级参考站高清画面**（优先查本地 `public/catalog/<brand>/` 已采真站，再联网实看 1～2 个前沿标杆如 `tailwindcss.com`、`gumroad.com`、`posthog.com`、Awwwards / Godly 精选站），明确写出融合谁的构图、谁的材质光影、谁的交互节奏。
2. **严禁出现无业务意义的 AI 机械编号小字**：严禁在标题或模块上方堆砌 `01 // 某某区块`、`02 // 现场监测网`、`TOL · 01`、`SEC · 03`、`FIG 1.0 // ...`、`AXIS · X01 // ...`、`CAD // 1PX` 这类毫无信息量的假编号眉题。能直接写标题就绝不在头上再顶一行机械前缀。
3. **严禁把产品局部卖点或技术特性塞进顶部全局导航栏**：顶栏菜单只能放符合真实网站心智的一级栏目（产品官网用「产品 / 案例 / 文档 / 支持」，商店用「商店 / 配件 / 下载 / 支持」，出版/媒体用「专栏 / 专题 / 归档 / 订阅」），严禁把「干涉解算」「现场基线」「巨型旋钮」「透明监听」这类局部特性词放进顶栏。
4. **严禁烂大街 AI 假云计算题材与「CSS 画小方块凑数」**：明令封杀「边缘算力 / 99.99% SLA / P99 延迟 / 云节点部署」这类全网写烂的廉价模板题材；严禁拿十来个空白小方格子、几条干灰进度条或粗糙折线图硬充视觉主角——视觉主角必须靠**定制高清无文字主视觉图**（存 `public/styles/<slug>/`）或**高保真多层景深交互工作台**撑起场面。
5. **主操作色与信号高亮色分离 + 双模高级感**：主按钮优先绑定 `physics.actionBg / actionFg`，小面积信号点缀绑定 `physics.signalBg / signalFg`，行内高亮字绑定 `physics.accentText`；**严禁在亮色模式下把荧光色压暗成浑浊泥巴绿/土黄色涂满按钮或图表**。同时双模均须满足 WCAG 对比度红线（主字/画布 ≥ 4.5:1、次字/卡片 ≥ 3.0:1、强调前景/强调底 ≥ 4.5:1）。
6. **三件套代码 + 真实成品 16:10 实拍封面（废弃手绘简笔画缩略图）**：每套风格在 `src/registry/styles/<slug>/` 下交付 **`showcase.tsx` + `specimen-data.ts` + `index.ts`** 三件套，再通过 `capture-cover.mjs <slug>` 直接从无框纯画布 `/zh|en/style-preview/<slug>` 截取深/浅 × 中/英 4 张 `1440×900`（16:10）高清真实成品封面写入 `public/styles/<slug>/cover-*.jpg` 并绑定至 `index.ts` 的 `covers` 字段，彻底杜绝廉价手绘缩略图。组件标本墙已由全站统一的业界标准「单列全宽一页式 7 大区 30+ 零件引擎」承载，每套风格只需提供同品牌故事的 `specimen-data.ts` 即可 100% 贴合自身语境零串戏。
7. **容器查询自适应 + 圆角裁切 + 非纯色图边缘融合 + 真机 10 图魔鬼审图**：
   - 外层舞台已启用 `@container` 容器查询与固定高度内部滚动，多列布局必须使用 `@md:` / `@2xl:` / `@3xl:` / `@4xl:` 容器断点，根节点使用 `shrink-0` 防止向下滚动时画布截断露黑底；
   - 凡动态绑定圆角的分格容器必须加 `overflow-hidden`，杜绝切到 `8px/16px` 圆角时内部子格尖角穿模；
   - 彩色底摄影图放进色块卡片时，必须精准取色对齐背景底色并叠加轻微径向边缘羽化遮罩（或合理裁切铺满），严禁出现竖直拼接框线；
   - 中文大标题讲究克制字重与清晰层次，严禁笨重加粗系统黑体感与孤字换行；英文界面与组件墙单位（`sliderUnit` 须用 `{ zh, en }` 双语对象）严禁泄露汉字；
   - 每套风格应在 `index.ts` 中显式配置匹配的 `relatedBrandIds`（指向仓内已采集的真站图鉴），杜绝右侧栏关联真站串戏；
   - 通过代码校验后**必须跑真机 10 图（覆盖代表作上下半屏、深浅三栏/宽屏、组件墙上下半屏含滚屏、英文+16px 圆角压测与列表缩略图）并逐张看图过审**，不满意立刻返工重修。

---

## 三、开发角色标准作业流

### 阶段 0：读进度表领任务
读取 `docs/资产扩充/02-设计风格/` 对应族系账本，确认目标 `<slug>`，标记为 `进行中`：
```bash
node .agents/skills/uifino-style-crafter/scripts/update-progress.mjs --id <slug> --status 进行中
```

### 阶段 1：真站检索与实景看图（严禁凭记忆空想）
1. **优先查本地已采真站**：查阅 `public/catalog/<brand>/`（含 `cover.jpg`、`pages/home-desktop.jpg`、`sections/*.jpg` 与 `raw-probe.json`），挑 1～2 个最契合目标流派的顶级真站。
2. **联网补前沿标杆**：联网搜索补充 1～2 个把该风格特征做到极致的真实网站，用浏览器访问并截回真实画面。
3. **强制看图门禁**：必须用读图工具亲自看过至少 **3 张真实参考站高清画面**，再进入融合设计。

### 阶段 2：写 6 维融合蓝图 + 原创高格调品牌故事
动手写代码前先明确 6 件事：
1. **构图骨架与节奏**：全页 4～6 个反差鲜明的大区块，标出分别从哪几个参考站吸取了哪些版式结构；
2. **风格放大器**：列出该风格 3 个 0.5 秒一眼认出的不可替代视觉母题；
3. **视觉主角方案**：明确首屏主视觉、中段交互展品与辅助图分别是什么；
4. **材质、光影与双模色彩**：明确表面材质配方（光晕、渐隐描边、硬偏移阴影、纸纹颗粒等）与深浅双模色值；
5. **字体性格与排印纪律**：大标题与正文跨度 ≥ 3.5 倍、严守反 AI 假编号与顶栏一级栏目两条死令；
6. **全新原创品牌故事**：构思气质绝配、真实可信的原创品牌与产品（如精密光学仪器、独立机械硬件潮品、建筑出版季刊、声学实验室、数字策展空间等），绝不抄袭参考站文案，绝不用烂大街云计算题材。

### 阶段 3：定制专属高清无文字主视觉图
1. 使用生图工具（内置 `image-generator` 或 `imagegen` skill）为该原创品牌生成 **1～3 张高清无文字定制视觉图**，存放在 `public/styles/<slug>/`（如 `hero-dark.png`、`hero-light.png`、`card-*.png`）。
2. **生图红线**：画面内**严禁任何文字、字母或伪 UI 乱码**；边缘底色与布光必须能与深/浅网页画布自然融合（拒绝生硬贴一张孤岛方图）；每张出图后**必须用读图工具亲眼验收**，有变形、塑料感或乱码字立刻重画。

### 阶段 4：三件套同品牌宇宙编码落地（不再手写 `thumbnail.tsx`）
在 `src/registry/styles/<slug>/` 下完成 3 个核心文件（复杂数据或 SVG 结构图可拆分为同目录 `data.ts` / `schematics.tsx`）：
1. **`showcase.tsx`**：导出 `export function <PascalSlug>Showcase({ physics, isZh }: { readonly physics: ResolvedStylePlaygroundPhysics; readonly isZh: boolean })`——完整饱满的高定代表作页面（建议 `280 ~ 520` 行），包含 2～3 处高拟真交互、容器查询自适应、中英双语切换、根节点 `shrink-0` 防滚屏截断、动态圆角分格容器加 `overflow-hidden` 防穿模、彩色底产品图做精确底色对齐与边缘羽化、严守顶栏一级栏目与零假编号。
2. **`specimen-data.ts`**：导出 `export const <camelSlug>SpecimenUniverse: StyleSpecimenUniverse`——为全站一页式 7 大区 30+ 零件组件墙提供 100% 同品牌宇宙的中英双语业务语境数据（含按钮、校验输入、多行文本域专用 `textareaPlaceholder`、下拉选项、双语对象 `sliderUnit: { zh, en }`、单选、页签、命令菜单、四色告警、可删筛选标签、跨语言首字母 `avatars`、数据表格 4 行、弹窗、月历、折叠问答及产品缩略图路径；凡含中文单位或币种的 `kpis[].value`、`tableRows[].metric`、`heroCardValue`、`sliderUnit` 均须使用 `{ zh, en }` 双语对象，英文区币种一致且零汉字泄露）。
3. **`index.ts`**：导出 `export const <camelSlug>Style: UiStyleSpec`，挂载 `Showcase`、`specimenUniverse`、`references: [...]`、契合气质的 `relatedBrandIds: [...]`（指向 `src/registry/catalog/` 已有真站 id）以及真实成品封面配置：
   ```ts
   covers: {
     dark: "/styles/<slug>/cover-dark.jpg",
     light: "/styles/<slug>/cover-light.jpg",
     enDark: "/styles/<slug>/cover-en-dark.jpg",
     enLight: "/styles/<slug>/cover-en-light.jpg"
   }
   ```
   配齐双语 `goodForZh/En`、`notForZh/En`、`dosZh/En`、`dontsZh/En` 与通过对比度核验的深浅 8 色色板（注意 `borderSpec` 与 `shadowSpec` 保持简洁单行，避免右侧栏截断）。

### 阶段 5：自动实拍 16:10 真实成品封面、开发自检与交接门禁
先同步注册表并自动截取 4 张 1440×900（16:10）真实成品封面，再执行静态自检与 10 图实机验收截取（确保本地 `http://localhost:3000` 运行中）：
```bash
node .agents/skills/uifino-style-crafter/scripts/sync-styles-index.mjs
node .agents/skills/uifino-style-crafter/scripts/capture-cover.mjs <slug> --base http://localhost:3000
node .agents/skills/uifino-style-crafter/scripts/validate-style.mjs <slug>
pnpm typecheck
pnpm exec eslint src/registry/styles/<slug>
node .agents/skills/uifino-style-crafter/scripts/capture-style.mjs <slug> --base http://localhost:3000
```
开发自己先过一遍 `public/styles/<slug>/cover-*.jpg` 与 `.tmp/style-review/<slug>/` 下的 10 张截图确认无低级错误，然后**暂不标已完成、暂不提交 git**，直接发消息交接给「门禁」会话验收。

### 阶段 6：总控放行后回写进度并精准提交
收到总控明确放行命令后执行：
```bash
node .agents/skills/uifino-style-crafter/scripts/sync-styles-index.mjs
node .agents/skills/uifino-style-crafter/scripts/update-progress.mjs --id <slug> --status 已完成
```
仅按路径 `git add` 本套风格文件（`src/registry/styles/<slug>/`、`public/styles/<slug>/`、`src/registry/styles/index.ts` 以及 `docs/资产扩充/02-设计风格/` 下对应账本与总览，严禁 `git add -A` 误带入其他无关改动），完成精准提交后汇报总控。

---

## 四、门禁独立验收标准（门禁会话必读与逐项核验清单）

门禁会话执行**纯只读独立体检**（严禁修改业务源码），必须同时跑命令检查、读核心源码、并逐张打开全部 **10 张真机截图**（`.tmp/style-review/<slug>/01`~`10`，若截图缺失或过期需先执行 `capture-style.mjs <slug> --base http://localhost:3000` 重截）：

- `01-dark-3col.png` / `02-light-3col.png`：默认三栏深/浅代表作首屏与右侧栏体检
- `03-dark-focus.png` / `04-light-focus.png`：全宽展开深/浅代表作构图节奏
- `05-showcase-lower.png`：代表作向下滚动后中下半屏（卡片图文、表格、底栏）
- `06-specimen-light-top.png`：浅色一页式组件墙上半屏（色板、排版、按钮、表单、导航）
- `07-specimen-light-bottom.png`：浅色一页式组件墙下半屏滚屏（告警、徽章、卡片、表格、弹窗、月历、折叠）
- `08-specimen-dark-bottom.png`：深色一页式组件墙滚动至最底端（完整检查第 7 区四色告警、进度条、深色骨架屏与底栏连贯度）
- `09-en-radius16.png`：英文界面 + `r=16` 圆角动态切换压测（检查汉字泄露与圆角子格穿模）
- `10-styles-list.png`：`/zh/styles?q=<slug>` 列表页首格精准锁定目标缩略图卡片核验

### 8 大必检维度

1. **工程与门禁脚本零报错（硬红线）**
   - 独立运行 `validate-style.mjs <slug>`（已全目录扫描 `*.ts/*.tsx`，含 `data.ts` 与英文汉字泄露检查）、`pnpm typecheck`、`pnpm exec eslint src/registry/styles/<slug>` 全部通过；
   - 页面和语境包引用的每张 `public/styles/<slug>/*` 图片真实存在、加载完整、无裂图。
2. **风格辨识度与非换皮感（0.5 秒一眼认出）**
   - 遮住流派名称，能否在 0.5 秒内认出这是一套特点极其鲜明的标杆模板？
   - 构图骨架、材质光影、字体节奏是否与其他风格拉开明显代差，而非换了颜色的同构页面？
3. **原创题材与定制主视觉图质感**
   - 品牌与产品故事是否高格调原创（零抄袭参考站、零烂大街假云计算/边缘算力题材）？
   - 定制主图是否高清、画面内零文字乱码、无塑料廉价感、彩色底摄影图与卡片底色精准融接无竖直拼接框线？
4. **反 AI 味双红线审查（读源码 + 看图双核验）**
   - **零假编号**：整套目录（含 `data.ts` / `schematics.tsx` / `thumbnail.tsx`）与画面是否彻底消除 `01 //`、`02 //`、`TOL · 01`、`MAT · 01`、`SEC · 03`、`FIG 1.0`、`AXIS · X01` 等无业务意义的机械编号小字？
   - **顶栏纯净**：顶部全局导航栏菜单是否全部为符合真实网站心智的一级栏目（严禁出现局部功能/技术特性词）？
   - **零元文案**：是否无自我吹捧设计规范的说教文案与占位废话？
5. **深浅双模质感与对比度**
   - Dark 与 Light 两套模式是否同样精致耐看？亮色模式有无把高亮色压暗成浑浊泥巴绿/土黄大面积铺底的问题？
   - 主按钮与信号点缀色是否层次分明？右侧栏三组 WCAG 对比度绿灯全部通过？右侧栏「关联真站图鉴」是否契合该风格且缩略图清晰加载？
6. **一页式全量组件墙与滚动完好度（重点看 `06 / 07 / 08` 三图）**
   - `specimen-data.ts` 所有文案、滑块单位、表格、告警、弹窗、月历、缩略图是否 100% 沿用本品牌宇宙零串戏？
   - 三栏窄宽下 7 大区块是否零溢出、零文字撞车、零色块字融底、零竖向折行挤压？深色模式下骨架屏与进度条是否清晰可见？
   - 浅色与深色滚屏图（`07` / `08`）滚动到底后画布底色是否全程连贯，绝不露异色黑底？
7. **三栏 / 宽屏 / 中下半屏 / 动态圆角压测（重点看 `01~05` 与 `09`）**
   - 默认三栏、宽屏预览与下半屏（`05`）均舒展平衡、无挤压、无截断、无底部死黑空洞？
   - `09-en-radius16.png` 下切到 `16px` 圆角时所有分格边框是否完整裁切无尖角穿模？英文界面是否零汉字泄露且币种一致？
   - 中文大标题字重克制、无单字孤行？右侧栏「边框规则 / 阴影质感」说明无末尾截断？
8. **真实交互、双语完整性与 16:10 真机实拍成品封面（含 `10-styles-list.png`）**
   - 代表作至少包含 2～3 处有真实视觉反馈的交互（代码核查非死按钮）；中英文切换覆盖所有可见文案无遗漏；
   - `public/styles/<slug>/cover-{dark,light,en-dark,en-light}.jpg` 4 张 16:10 真实成品实拍封面均已生成且完整加载，`10-styles-list.png` 中呈现的即代表作真实首屏画面（无裁切错位、无外层站壳杂物、无字体回退或空图）。

### 门禁分级裁决与汇报模板（统一发给总控）

门禁会话核验完毕后，按以下格式直接汇报给总控：
- **审查对象**：`<slug>`（流派中文名）
- **脚本结果**：`validate-style` / `typecheck` / `eslint` / `10 图实机截图` 状态
- **结论**：`PASS`（无 P0，P1 可忽略或仅极轻微） 或 `REJECT`（存在任何 P0 或明显影响观感的 P1）
- **P0 阻塞项（必须修复）**：逐条写明现象 + 所在截图/文件行号 + 修改建议
- **P1 体验瑕疵（强烈建议修）**：逐条写明现象 + 定位 + 修改建议
- **P2 可选优化（不阻塞放行）**：精益求精建议
- **工作流/门禁脚本反哺建议**（如有）：指出哪些反复出现的坑值得沉淀进 Skill 或 `validate-style.mjs`
