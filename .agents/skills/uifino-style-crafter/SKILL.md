---
name: uifino-style-crafter
description: >-
  为 UIFino「02 设计风格（Styles）」单点精雕或批量扩充大师级专属流派卡槽（showcase.tsx 完整代表作页面 + thumbnail.tsx 封面 + 双色板协议），完成后自动注册并回写 docs/资产扩充/02-设计风格/ 三级进度。
  当用户说「精修某套风格」「生产新设计风格」「按现代克制/质感先锋进度表做风格」「跑风格 skill」时激活。
---

# UIFino 设计风格高定精雕 Skill (`uifino-style-crafter`)

每套设计风格本身就是**该流派最贴合气质的标杆页面代表作**，绝不允许套用千篇一律的通用假后台模板。每个流派必须在自己的独立目录 `src/registry/styles/<slug>/` 内量身打造**完整的代表作页面（`showcase.tsx`）**与**列表缩略封面（`thumbnail.tsx`）**。

> **第一标杆范本**：开工前先完整阅读 [src/registry/styles/hairline-grid/showcase.tsx](../../../src/registry/styles/hairline-grid/showcase.tsx)、[thumbnail.tsx](../../../src/registry/styles/hairline-grid/thumbnail.tsx) 与 [index.ts](../../../src/registry/styles/hairline-grid/index.ts)，以该套细线网格的留白克制、用色纪律、容器查询自适应与架构细节作为最低审美底线。

---

## 防丑六条铁律（红线）

1. **一页只做一种真实产品，绝不缝合大杂烩**：
   - 动工前先查阅进度表备注里的 2～3 个真实标杆网站（优先参考本站 `docs/资产扩充/01-设计图鉴/` 已采集的真实标杆）。
   - 只选 **1 个最契合该流派灵魂的真实产品场景**（例如细线网格做边缘算力官网，人文衬线做深度专栏阅读席，新粗野做撞色潮品商店，金融账本做净值与流水账本），拆成 **3～5 个有呼吸节奏的区块**。
   - **严禁把官网首屏、KPI 卡片、折线图、提交记录、设置开关全揉进一屏**。
2. **90 / 8 / 2 用色纪律 + 主操作色与信号色分离**：
   - 中性画布与表面占 ~90%，文字与结构线占 ~8%，高饱和信号色严控在 **2%～5%**（波普潮流 / 新粗野等强撞色流派可按参考站适度放宽）。
   - 主操作按钮优先绑定 `physics.actionBg` / `physics.actionFg`，微徽章/状态点/指示条绑定 `physics.signalBg` / `physics.signalFg`，行内高亮字绑定 `physics.accentText`。
   - **严禁在亮色模式下把荧光色强行调暗成浑浊的泥巴绿/土黄色并大面积涂满按钮或图表**——克制流派的亮色主按钮保持炭黑配白字，荧光信号色保留高明度配深黑字，对比度依然可达 AAA。
3. **禁止手搓粗糙折线图与粗笨大开关**：
   - 严禁手写生硬的 `<polyline>` 空心圆点假图表或占满色块的丑开关。
   - 视觉锚点优先选用代码最容易做到像素级精致的元素：**大悬殊字号排版、精密等宽终端/命令行、1px 几何架构图与十字准星、精细 2px 横向刻度条、克制的编辑排版网格或真实感卡片矩阵**。
4. **必须使用容器查询（`@container`）自适应**：
   - 外层舞台已开启 `@container` 容器查询，内部多列布局必须使用 `@2xl:` / `@3xl:` / `@4xl:` 等容器断点（禁止仅依赖视口宽度 `lg:` / `xl:`），确保在**默认三栏宽度（约 880px）**与**宽屏预览（1440px）**下都舒展不挤扁，并撑满全高（`flex min-h-full flex-1 flex-col`）绝不露底边黑洞。
5. **严格响应动态物理参数 & 拒绝自嗨元文案**：
   - 全部颜色、圆角、描边粗细必须实时绑定 `physics`（切 `Dark / Light` 与 `0~16px` 圆角立即可见变化）。
   - 双语地道自然（按 `isZh` 切换）；**严禁出现 `Lorem ipsum` 以及「替代模板味」「字阶对比」「设计规范即拷即用」这类介绍设计理论的自吹文案**。
6. **必须真机双模截图看图过审**：
   - 通过代码门禁后，必须用 `capture-style.mjs` 截取真实渲染图（深/浅三栏 + 深/浅宽屏 + 标本墙），用读图工具逐张检查是否发脏、挤扁、失衡或露黑洞；图未过审不得标记完成。

---

## 单卡槽隔离约束

单路会话/苦工只允许读写 `src/registry/styles/<slug>/` 目录；多路并发时严禁苦工手改 `src/registry/styles/index.ts`，统一通过 [sync-styles-index.mjs](./scripts/sync-styles-index.mjs) 自动生成。

---

## 标准 5 步作业流

### 第 0 步：读进度表领任务
读取 `docs/资产扩充/02-设计风格/` 下属 8 份族系账本之一（`现代克制.md` · `质感先锋.md` · `纸媒出版.md` · `暗黑科技.md` · `自然人文.md` · `波普潮流.md` · `高奢商业.md` · `企业工程.md`，未指定时先看 `_总览.md`），挑状态为 `初稿待精修` 或 `待生产` 的目标 `<slug>`，标记为 `进行中`：
```bash
node .agents/skills/uifino-style-crafter/scripts/update-progress.mjs --id <slug> --status 进行中
```

### 第 1 步：编写高定完整代表作 `src/registry/styles/<slug>/showcase.tsx`
- 导出组件 `export function <PascalSlug>Showcase({ physics, isZh }: { readonly physics: ResolvedStylePlaygroundPhysics; readonly isZh: boolean })`；
- 构图饱满、留白考究、节奏清晰（建议 `260 ~ 460` 行），包含 2～3 处克制且真实的交互（如筛选切换、一键复制命令、节点选中联动、探针刷新等），彻底告别豆腐块与大杂烩。

### 第 2 步：编写专属列表缩略封面 `src/registry/styles/<slug>/thumbnail.tsx`
- 导出 `export function <PascalSlug>Thumbnail({ physics, isZh }: { readonly physics: ResolvedStylePlaygroundPhysics; readonly isZh: boolean })`；
- 在 `aspect-[16/10]` 卡片容器内精准提炼该流派最具辨识度的视觉结构与材质语言。

### 第 3 步：装填流派名片 `src/registry/styles/<slug>/index.ts`
- 导出 `export const <camelSlug>Style: UiStyleSpec`，挂载 `Showcase`、`Thumbnail`、`references: [...]`，配齐双语 `goodForZh/En`、`notForZh/En`、`dosZh/En`、`dontsZh/En` 以及深浅双套通过 WCAG 对比度门禁（主字/画布 ≥ 4.5:1、次字/卡片 ≥ 3.0:1、强调前景/强调底 ≥ 4.5:1）的 8 色色板。

### 第 4 步：跑静态门禁 + 真机双模截图过审 + 回写进度
```bash
node .agents/skills/uifino-style-crafter/scripts/validate-style.mjs <slug>
node .agents/skills/uifino-style-crafter/scripts/sync-styles-index.mjs
pnpm typecheck
node .agents/skills/uifino-style-crafter/scripts/capture-style.mjs <slug>
```
用读图工具检查 `.tmp/style-review/<slug>/` 下的 5 张真实截图（深浅三栏、深浅宽屏、标本墙），确认版式呼吸感、亮暗双模质感与细节无瑕疵后，再执行进度回写：
```bash
node .agents/skills/uifino-style-crafter/scripts/update-progress.mjs --id <slug> --status 已完成
```
（多路 `fleet` 并发时，苦工跑完 `validate-style.mjs <slug>` 并交付截图审过即交活，由主控统一执行 `sync-styles-index.mjs` 与 `update-progress.mjs --reconcile`。）
