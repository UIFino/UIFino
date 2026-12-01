---
name: uifino-video-crafter
description: >-
  为 UIFino「05 代码视频（Videos）」单点精雕或三方闭环批量扩充自包含纯代码 60fps 宣发视频卡槽（project/ 100% 开源 MIT 确定性帧驱动分镜工程 + source.ts 多文件原文包 + composition.tsx 同源 60fps 实时合成入口 + 真实 16:10 高光封面与分镜实拍帧图 + meta.ts 兼容皮肤、文案快填槽位与护栏配置），经「总控派单 → 开发精雕与12图/双模独立编译自检 → 门禁独立审图与代码核验 → 总控裁决放行 → 开发回写三级进度与精准提交」全闭环交付。
  当用户说「精修某套视频」「生产新视频模板」「按新品发布/更新日志/终端实战/交互特写/节奏字效/数据战报进度表做视频」「跑视频 skill」「门禁验收视频」时激活。
---

# UIFino 代码视频「确定性帧驱动 + 双模同构 + 三方门禁闭环」Skill (`uifino-video-crafter` v1.0)

> **核心定位**：UIFino 的每一套代码视频，都是面向真实产品宣发场景的 **“60fps 活体母版 + 零版权商业授权限制的可运行视频工程”**——确保「网页实时播放器拖拽看到的每一帧 = 源码树展示的每一行 = 本地一键渲染导出的高清 MP4 每一帧 = 一键切出的 Remotion 工程每一帧」。
> **任务账本**：[docs/资产扩充/05-视频模板/\_总览.md](../../../docs/资产扩充/05-视频模板/_总览.md)（下辖 `新品发布.md` · `更新日志.md` · `终端实战.md` · `交互特写.md` · `节奏字效.md` · `数据战报.md`）。
> **模块设计**：[docs/模块设计/代码视频工坊.md](../../../docs/模块设计/代码视频工坊.md)。

---

## 一、三方闭环协作协议（总控 `设计-视频` · 开发 `开发-视频` · 门禁 `门禁-视频`）

在多会话协作生产视频平台底座与批量视频卡槽时，严格遵守以下角色分工、权限边界与流转顺序（**单会话独立执行时跳过跨会话消息交接，由同一会话依次履行开发与门禁双角色**）：

| 角色 | 职责与权限边界 | 标准交接动作 |
| :--- | :--- | :--- |
| **总控（`设计-视频`，最高指挥官）** | 统筹需求/架构/排期、维护本 Skill 与质量红线、规划原创品牌题材与兼容皮肤家族、向「开发-视频」派单；审核「门禁-视频」分级报告并**亲自打开关键截图与脚本结果核验**，拥有唯一打回修改令与放行提交令裁决权 | 派单给「开发-视频」（附三方会话 ID、任务范围/目标 `<slug>`、原创品牌与分镜蓝图、兼容皮肤清单）→ 接收「门禁-视频」分级验收报告 → 复核后下达修改令，或下达「放行标进度并精准提交」命令 |
| **开发（`开发-视频`）** | 承接底座建设与目标视频卡槽 `src/registry/videos/<slug>/`、`public/videos/<slug>/` 开发；完成 6 阶段精雕、实拍 4 封面 + 分镜关键帧图 + 12 图压测自检、双模独立编译自检与单测 | 自检全绿后**严禁提前标「已完成」、严禁自行 `git commit`**，直接调用 `send_message` 把交付摘要、目标 `<slug>`、原创题材、参考案例、脚本编译结果与 12 图路径转交「门禁-视频」；收到总控修改令立即返工重截再送「门禁-视频」；收到总控放行令后同步索引、回写三级进度表并**按显式路径精准 commit**，完成后回报总控 |
| **门禁（`门禁-视频`）** | **纯只读独立验收官，严禁修改任何业务源码、脚本、测试或进度账本**；按下方「四、门禁独立验收标准」独立复跑校验脚本与编译检查、抽审核心源码、逐张打开全部 12 张真机压测截图 + 封面/分镜实拍帧图核验 | 按统一分级模板出具报告（`PASS` / `REJECT` + `P0 / P1 / P2` + 规则/脚本反哺建议），**直接通过 `send_message` 汇报给总控**（严禁直接向开发下修改令或放行令） |

---

## 二、不可逾越的 9 条代码视频质量铁律与反土味/反 AI 味死令

1. **纯确定性帧驱动铁律（Deterministic Frame-Driven）**：
   - 每个分镜组件只根据 `(frame, fps, width, height, aspect, slots, isZh)` 用纯数学函数（`spring` / `interpolate` / `clamp` / `easing`）计算位移、缩放、透明度、打字字数与图表进度；
   - **严禁使用依赖系统时钟的 `CSS transition`、`@keyframes`、`setInterval`、`Math.random()` 或 `Date.now()` 驱动画面**——保证任意拖动停帧、无框实拍取景、网页 60fps 播放与本地逐帧导出 MP4 像素 100% 一致。
2. **三画幅原生布局重排铁律（非暴力裁切）**：
   - 每套视频必须真实响应 `16:9`（1920×1080 基准）、`9:16`（1080×1920 竖屏社媒重排：横向并排改纵向堆叠、字号与安全边距同步调整）与 `1:1`（1080×1080 方屏紧凑均衡构图）；
   - 四周始终保留 ≥ 6% 安全留白区，三画幅下均做到**零文字截断、零元素重叠穿帮、零内容跑出画框**。
3. **零版权双模同构多文件工程（`project/`）**：
   - `project/` 下必须交付完整纯净、纯相对路径（严禁 `@/` 别名）、零收费私有库依赖的 MIT 开源工程源码：
     - `project/DESIGN.md`（≥ 35 行）：视觉基调、分镜脚本与节奏、统一 `--vid-*` 令牌、安全留白与 AI 改片护栏；
     - `project/src/styles/tokens.css`：完整响应深/浅双模的统一 `--vid-*` 语义变量；
     - `project/src/video/motion.ts`：零依赖确定性弹簧与插值数学工具；
     - `project/src/video/config.ts`：帧率（默认 60）、总帧数、分镜段落清单、默认 4～6 个双语文案快填槽位；
     - `project/src/video/scenes/*.tsx`：按分镜拆分的 ≥ 3 个独立场景组件；
     - `project/src/video/composition.tsx`：分镜总控合成组件；
   - 由平台交付引擎自动附带 `package.json`、`scripts/render-mp4.mjs`（无头浏览器逐帧 + `ffmpeg` 一键导 60fps MP4）、`scripts/synth-sfx.mjs`（零版权纯代码交互音效合成器）及一键切换生成的 `Remotion` 兼容工程文件（`src/Root.tsx`、`remotion.config.ts`）。
4. **统一 `--vid-*` 语义变量 + 兼容皮肤家族 + 对比度红线**：
   - 所有背景、卡片、描边、主次文字、焦点色、圆角与字族一律绑定 `--vid-*` 变量，完整适配深/浅双模；
   - `meta.ts` 声明至少 **4 套**气质相容的 `compatibleSkinIds`（指向仓内真实图鉴品牌或风格流派）；任何皮肤下正文/画布与按钮字/强调底对比度均须 ≥ 4.5:1。
5. **镜头节奏与防土味护栏（Anti-Video-Slop）**：
   - 任意核心信息分镜停留时长 **≥ 1.6 秒**（≥ 96 帧 @ 60fps），禁止闪瞎眼走马灯；
   - 整条短片统一弹簧物理阻尼性格，严禁旋转飞入、彩虹发光霓虹字、廉价五彩光斑、生硬 PPT 翻页大杂烩；
   - 严控单屏文字密度（主标题 ≤ 10 个中文字或 6 个英文词，副标语 ≤ 24 字），保证社媒竖屏小窗一秒读清；
   - 所有指标数字、版本号、时间戳强制启用 `tabular-nums` 等宽对齐，跳动不左右抖动。
6. **高格调原创真实业务题材 + 4～6 个结构化文案快填槽位**：
   - 明令封杀假云计算/P99 延迟/99.99% SLA/10,000+ 团队/`01 //` 机械编号/`DESIGN.MD VERIFIED` 等 AI 模板套话；
   - 每套视频在 `meta.ts` 与 `project/src/video/config.ts` 声明 **4～6 个清晰语义的 `textSlots`**（双语标签 + 双语默认值），网页右侧修改槽位必须实时刷新画布并同步写入源码、压缩包和 AI 导演指令。
7. **真中英双语纯净度（英文模式零汉字泄露）**：
   - 所有分镜画面文字、分镜时间轴段落名、文案快填标签与默认值、护栏清单均完整响应 `isZh`；`/en/videos/<slug>` 英文模式下 DOM 严禁残留任何汉字或币种错配。
8. **废弃手绘简笔画缩略图，强制无框定格实拍封面与分镜关键帧**：
   - 通过 `capture-video.mjs <slug>` 从无框纯画布 `/[locale]/video-preview/<slug>?frame=...` 自动定格实拍：
     - 4 张高光主封面：`public/videos/<slug>/cover-{dark,light,en-dark,en-light}.jpg`（`1440×900` 16:10，定格在 `meta.ts` 的 `posterFrame`）；
     - 每个分镜 2 张实拍关键帧：`public/videos/<slug>/scene-<sceneId>-{dark,light}.jpg`（`1280×720` 16:9，定格在各分镜 `previewFrame`）。
9. **零空壳上架 + 双模独立严格编译 + 12 图真机多画幅多帧门禁**：
   - `sync-videos-index.mjs` 仅收录完整成品卡槽；
   - `validate-video.mjs <slug>` 静态检查全部契约与对比度，并将原生 MIT 工程与 Remotion 兼容工程分别解压至临时独立目录执行严格模式 `tsc --noEmit` 零报错；
   - `capture-video.mjs <slug>` 输出 **12 张真机压测图 + `audit-report.json`**（零控制台报错、零裂图、零溢出、零英文漏汉字、首中尾帧像素差异 > 0 验证真动态画面）。

---

## 三、开发角色（`开发-视频`）单套视频标准 6 阶段作业流

### 阶段 0：领单、定脚本与看标杆
1. 收到总控派单后，标记进度表为 `进行中`：
   ```bash
   node .agents/skills/uifino-video-crafter/scripts/update-progress.mjs --id <slug> --status 进行中
   ```
2. 对照总控给出的原创品牌题材与至少 2 个真实参考风格（优先查阅本地 `public/catalog/` 真站视觉与 Screen Studio / Linear / Vercel / Stripe 宣发镜头语言），敲定 3～5 个分镜起止帧、主视觉高光帧 `posterFrame`、4～6 个文案槽位与 4+ 兼容皮肤。

### 阶段 1：编写 `project/` 纯代码确定性帧驱动工程
在 `src/registry/videos/<slug>/project/` 下按规范完成：
- `DESIGN.md`（≥ 35 行）
- `src/styles/tokens.css`（双模 `--vid-*`）
- `src/video/motion.ts`（确定性物理弹簧与插值工具）
- `src/video/config.ts`（时长、帧率、分镜段落、双语文案槽位与音效触发点）
- `src/video/scenes/*.tsx`（≥ 3 个分镜纯组件，原生适配 `16:9 / 9:16 / 1:1`）
- `src/video/composition.tsx`（总控分镜合成组件）

### 阶段 2：打包源码 `source.ts`、编写同源 `composition.tsx` 与 `meta.ts`
1. 运行打包器生成 `source.ts`：
   ```bash
   node .agents/skills/uifino-video-crafter/scripts/bundle-video.mjs <slug>
   ```
2. 编写卡槽根目录 `composition.tsx`（同源挂载 `./project/src/video/composition` 与 `./project/src/styles/tokens.css`）。
3. 编写 `meta.ts`：绑定 `CompositionComponent`、`filesSource`、品类、时长、帧率、`posterFrame`、各分镜 `previewFrame` 与缩略图路径、4 封面路径、4～6 个 `textSlots`、`compatibleSkinIds`（≥ 4）、`references`（≥ 2）及双语护栏。

### 阶段 3：同步索引、实拍封面/分镜帧/12 图压测并跑全套门禁自检
确保本机 `http://localhost:3000` 运行中，依次执行：
```bash
node .agents/skills/uifino-video-crafter/scripts/sync-videos-index.mjs
node .agents/skills/uifino-video-crafter/scripts/capture-video.mjs <slug> --base http://localhost:3000
node .agents/skills/uifino-video-crafter/scripts/validate-video.mjs <slug>
pnpm typecheck
pnpm exec eslint src/registry/videos/<slug>
```
开发必须用 `read_file` **亲眼逐张查看** 4 张主封面以及 `.tmp/video-review/<slug>/01`~`12` 全部 12 张压测截图，确认构图克制高级、三画幅零裁切溢出、换肤改字联动正常、中英文纯净无杂字。

### 阶段 4：转交「门禁-视频」独立验收（严禁提前标完成或提交）
自检全绿后，**严禁标「已完成」、严禁跑 `git commit`**，直接调用 `send_message` 发给「门禁-视频」，附带：
- 目标 `<slug>` 与品类/原创题材
- 参考标杆清单与分镜结构摘要
- 自检结果（`validate-video` 双模独立编译 / `typecheck` / `eslint` / `capture-video` DOM 与帧差异体检）
- 4 张封面与 12 张验收截图路径

### 阶段 5：收到总控放行令后回写三级进度并精准提交
收到总控明确放行消息后执行：
```bash
node .agents/skills/uifino-video-crafter/scripts/sync-videos-index.mjs
node .agents/skills/uifino-video-crafter/scripts/update-progress.mjs --id <slug> --status 已完成
pnpm typecheck
```
**精准提交纪律（防跨赛道冲突死令）**：
- 工作区常有其他赛道（设计图鉴 / 设计风格 / 组件库 / 模板）并行未提交改动，**严禁使用 `git add -A`、`git add .` 或 `git commit -a`**！
- 仅按显式路径 `git add` 本次视频赛道相关文件，先跑 `git status -s` 核对暂存区零无关文件后再 commit，并将 commit hash 回报总控。

---

## 四、门禁角色（`门禁-视频`）独立验收标准

门禁会话执行**纯只读独立体检**（严禁修改任何源码、脚本或账本），必须完成 **脚本独立复跑 + 核心源码抽审 + 全部 12 张真机压测截图与实拍封面亲眼读图**：

- `01-detail-dark-16x9.png` / `02-detail-light-16x9.png`：默认深/浅三栏工作台首屏、16:9 高光帧画面、底部可视化分镜时间轴与右栏提货区
- `03-aspect-9x16.png`：9:16 竖屏重排实时画面（核验竖屏原生排版重排与四周安全留白，绝非暴力裁切）
- `04-aspect-1x1.png`：1:1 方屏重排实时画面（核验紧凑均衡构图与无遮挡）
- `05-scene-mid.png`：中段核心分镜画面（核验中段内容饱满度、交互/代码/数据视觉张力）
- `06-scene-outro.png`：结尾落版分镜画面（核验品牌号召与网址清晰度）
- `07-alt-skin-slots.png`：切换兼容皮肤 + 修改文案快填槽位后的实时联动（验证无旧色残块、对比度达标、新文案实时生效）
- `08-mobile-390.png`：390px 手机窄屏工作台自适应（零横向溢出、控件不挤压崩坏）
- `09-source-native-remotion.png`：源码工程树与代码高亮视图（验证原生 MIT / Remotion 格式切换与文件组织洁净）
- `10-breakdown-scenes.png`：分镜拆解视图（验证全部关键分镜实拍帧图齐全清晰，零假灰框）
- `11-en-bilingual.png`：英文界面 `/en/videos/<slug>`（验证页面与画布内零汉字泄露、文案地道）
- `12-videos-list.png`：`/zh/videos?q=<slug>` 列表页卡片实拍封面与元信息排版

### 8 大必检维度

1. **脚本、双模独立编译与运行时零报错（硬红线）**：`validate-video.mjs <slug>`（含原生 MIT 与 Remotion 双模独立 `tsc --noEmit`）、`pnpm typecheck`、`pnpm exec eslint` 全绿；`audit-report.json` 中零控制台报错、零裂图、零桌面/手机横向溢出、零英文汉字泄露、帧间像素差异验证为真动态画面。
2. **确定性帧驱动与工程洁净度（读源码核验）**：分镜组件无 `CSS transition`/`@keyframes`/`setInterval`/`Math.random()`；`project/` 内纯相对路径零 `@/` 别名；全部样式绑定 `--vid-*`；`DESIGN.md` 详实可用。
3. **视觉档次与电影级节奏克制（看图核验）**：字阶反差、1px 细线质感、信息密度与高光瞬间是否达到发 Product Hunt / X / 小红书能直接引爆的水准？是否单屏文字过载或像廉价 PPT？
4. **反 AI 味与反土味红线**：零假云计算套话、零虚假万级团队数字、零 `01 //` 假编号、零彩虹霓虹光斑、每镜停留 ≥ 1.6 秒。
5. **三画幅原生重排（重点看 `01 / 03 / 04`）**：横屏、竖屏、方屏三版构图都自然舒展、安全留白充足、无文字裁切与重叠。
6. **深浅双模、跨皮肤换肤与文案快填联动（重点看 `01 / 02 / 07`）**：深浅与换肤均高对比可读；修改文案槽位实时同步画布且版式不炸裂。
7. **双语纯度与实拍封面/分镜矩阵（重点看 `10 / 11 / 12`）**：4 张 16:10 封面与全部分镜实拍图完整清晰；英文模式零汉字泄露。
8. **真实交付可用性（站在开发者视角挑刺）**：下载 `.zip` 或跑 `shadcn` 命令后能否开箱预览并按说明导出 60fps MP4？Remotion 格式切过去是否结构完整？有无缺失依赖或误导说明？

### 门禁分级裁决与汇报模板（统一通过 `send_message` 发给总控）

- **审查对象**：`<slug>`（视频中文名 · 品类，或「平台底座 + `<slug>`」）
- **脚本与编译校验结果**：`validate-video`（含 MIT + Remotion 独立 `tsc`）/ `typecheck` / `eslint` / `test` / `12 图 DOM 与帧差异体检` 状态
- **裁决结论**：`PASS`（无 P0，且无明显观感 P1） 或 `REJECT`（存在任何 P0 或明显影响体验的 P1）
- **P0 阻塞问题（必须打回修复）**：逐条写明现象 + 截图编号/文件行号 + 修改建议
- **P1 质量瑕疵（强烈建议修复）**：逐条定位与建议
- **P2 优化建议（不阻塞放行）**：可选打磨项
- **工作流/门禁脚本反哺建议**（如有）：指出值得沉淀进 Skill 或 `validate-video.mjs` / `capture-video.mjs` 的新规则
