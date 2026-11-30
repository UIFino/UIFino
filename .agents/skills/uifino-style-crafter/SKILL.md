---
name: uifino-style-crafter
description: >-
  为 UIFino「02 设计风格（Styles）」单点精雕或批量扩充大师级专属流派卡槽（真站参考融合完整代表作 showcase.tsx + 同品牌一页式全量组件墙语境包 specimen-data.ts + 浓缩封面 thumbnail.tsx + 双模色板名片 index.ts + 定制高清主视觉图），经静态防丑门禁与真机 7 图（含滚屏）并排审图通过后，自动注册并回写 docs/资产扩充/02-设计风格/ 三级进度。
  当用户说「精修某套风格」「生产新设计风格」「按现代克制/质感先锋进度表做风格」「跑风格 skill」时激活。
---

# UIFino 设计风格「真站参考融合」精雕 Skill (`uifino-style-crafter`)

> **核心定位**：UIFino 里的每一套「风格」，都是一份**特点极其明显、风格辨识度拉满的独立标杆模板**，绝不是「换个颜色的通用皮肤」。
> **核心方法**：发挥 AI 最擅长的「找顶级真实网页 → 亲眼看图拆解强特征并融合 → 编一个全新高格调原创品牌故事 + 定制高清主视觉图 → 1:1 高精复刻落地 → 拿成品与原站并排魔鬼审图」，绝不从 0 凭空编造审美。
> **官方标杆范本**：开工前先完整查阅两套已过审的跨流派标杆：
> - 现代克制系标杆：[src/registry/styles/hairline-grid/](../../../src/registry/styles/hairline-grid/)（瑞士「VERNIER 维尼尔光学」激光干涉测绘系统）
> - 质感先锋系标杆：[src/registry/styles/neo-brutalism/](../../../src/registry/styles/neo-brutalism/)（独立硬件潮品店「KLAXON! 克拉克森造物局」）

---

## 不可逾越的 7 条防丑与反 AI 味死令

1. **严禁从 0 凭空编造页面**：动工前必须亲自看过至少 **3 张真实顶级参考站高清画面**（优先查本地 `public/catalog/<brand>/` 已采真站，再联网实看 1～2 个前沿标杆如 `tailwindcss.com`、`gumroad.com`、`posthog.com`、Awwwards / Godly 精选站），明确写出融合谁的构图、谁的材质光影、谁的交互节奏。
2. **严禁出现无业务意义的 AI 机械编号小字**：严禁在标题或模块上方堆砌 `01 // 某某区块`、`02 // 现场监测网`、`TOL · 01`、`SEC · 03`、`FIG 1.0 // ...`、`AXIS · X01 // ...`、`CAD // 1PX` 这类毫无信息量的假编号眉题。能直接写标题就绝不在头上再顶一行机械前缀。
3. **严禁把产品局部卖点或技术特性塞进顶部全局导航栏**：顶栏菜单只能放符合真实网站心智的一级栏目（产品官网用「产品 / 案例 / 文档 / 支持」，商店用「商店 / 配件 / 下载 / 支持」，出版/媒体用「专栏 / 专题 / 归档 / 订阅」），严禁把「干涉解算」「现场基线」「巨型旋钮」「透明监听」这类局部特性词放进顶栏。
4. **严禁烂大街 AI 假云计算题材与「CSS 画小方块凑数」**：明令封杀「边缘算力 / 99.99% SLA / P99 延迟 / 云节点部署」这类全网写烂的廉价模板题材；严禁拿十来个空白小方格子、几条干灰进度条或粗糙折线图硬充视觉主角——视觉主角必须靠**定制高清无文字主视觉图**（存 `public/styles/<slug>/`）或**高保真多层景深交互工作台**撑起场面。
5. **主操作色与信号高亮色分离 + 双模高级感**：主按钮优先绑定 `physics.actionBg / actionFg`，小面积信号点缀绑定 `physics.signalBg / signalFg`，行内高亮字绑定 `physics.accentText`；**严禁在亮色模式下把荧光色压暗成浑浊泥巴绿/土黄色涂满按钮或图表**。同时双模均须满足 WCAG 对比度红线（主字/画布 ≥ 4.5:1、次字/卡片 ≥ 3.0:1、强调前景/强调底 ≥ 4.5:1）。
6. **四件套同品牌宇宙闭环 + 一页式全量组件墙语境包**：每套风格在 `src/registry/styles/<slug>/` 下交付 **`showcase.tsx` + `specimen-data.ts` + `thumbnail.tsx` + `index.ts`** 四件套。组件标本墙已由全站统一的业界标准「单列全宽一页式 7 大区 30+ 零件引擎」承载（自动按流派物理法则变换材质，绝不在窄舞台里拆分左右两列挤爆），每套风格只需提供同品牌故事的 `specimen-data.ts` 即可 100% 贴合自身语境零串戏（仅极特殊流派如纯字符终端可额外挂载 `Specimen` 独立覆写）。
7. **容器查询自适应 + 完整铺满高度 + 真机 7 图魔鬼审图**：外层舞台已启用 `@container` 容器查询与固定高度内部滚动，多列布局必须使用 `@md:` / `@2xl:` / `@3xl:` / `@4xl:` 容器断点，根节点使用 `shrink-0` 防止向下滚动时画布截断露黑底；中文大标题讲究克制字重与清晰层次，严禁笨重加粗系统黑体感与孤字换行；通过代码校验后**必须跑真机 7 图（含滚屏 950px 核验）并逐张看图对比参考站过审**，不满意立刻返工重修。

---

## 单卡槽隔离约束

单路会话/苦工只允许读写 `src/registry/styles/<slug>/` 与 `public/styles/<slug>/`；多路并发时严禁苦工手改 `src/registry/styles/index.ts`，统一通过 [sync-styles-index.mjs](./scripts/sync-styles-index.mjs) 自动生成。

---

## 标准 6 阶段作业流

### 阶段 0：读进度表领任务
读取 `docs/资产扩充/02-设计风格/` 下属 8 份族系账本之一（`现代克制.md` · `质感先锋.md` · `纸媒出版.md` · `暗黑科技.md` · `自然人文.md` · `波普潮流.md` · `高奢商业.md` · `企业工程.md`，未指定时先看 `_总览.md`），挑状态为 `初稿待精修` 或 `待生产` 的目标 `<slug>`，标记为 `进行中`：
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

### 阶段 4：四件套同品牌宇宙编码落地
在 `src/registry/styles/<slug>/` 下完成 4 个文件：
1. **`showcase.tsx`**：导出 `export function <PascalSlug>Showcase({ physics, isZh }: { readonly physics: ResolvedStylePlaygroundPhysics; readonly isZh: boolean })`——完整饱满的高定代表作页面（建议 `280 ~ 520` 行），包含 2～3 处高拟真交互、容器查询自适应、中英双语切换、严守顶栏一级栏目与零假编号。
2. **`specimen-data.ts`**：导出 `export const <camelSlug>SpecimenUniverse: StyleSpecimenUniverse`——为全站一页式 7 大区 30+ 零件组件墙提供 100% 同品牌宇宙的中文/英文业务语境数据（含按钮、校验输入、下拉选项、滑块、单选、页签、命令菜单、四色告警、可删筛选标签、数据表格 4 行、弹窗、月历、折叠问答及产品缩略图路径）。
3. **`thumbnail.tsx`**：导出 `export function <PascalSlug>Thumbnail({ physics, isZh }: { readonly physics: ResolvedStylePlaygroundPhysics; readonly isZh: boolean })`——在 `aspect-[16/10]` 容器内浓缩呈现该流派最具冲击力的视觉特征与定制主图质感。
4. **`index.ts`**：导出 `export const <camelSlug>Style: UiStyleSpec`，挂载 `Showcase`、`specimenUniverse`、`Thumbnail`、`references: [...]`，配齐双语 `goodForZh/En`、`notForZh/En`、`dosZh/En`、`dontsZh/En` 与通过对比度核验的深浅 8 色色板（注意 `borderSpec` 与 `shadowSpec` 保持简洁单行，避免右侧栏截断）。

### 阶段 5：静态防丑门禁 + 真机 7 图（含滚屏）并排魔鬼审图
```bash
node .agents/skills/uifino-style-crafter/scripts/validate-style.mjs <slug>
node .agents/skills/uifino-style-crafter/scripts/sync-styles-index.mjs
pnpm typecheck
npx eslint src/registry/styles/<slug>
node .agents/skills/uifino-style-crafter/scripts/capture-style.mjs <slug> --base http://localhost:3000
```
用读图工具逐张打开 `.tmp/style-review/<slug>/` 下的 **7 张真实截图**（`01-dark-3col.png`、`02-light-3col.png`、`03-dark-focus.png`、`04-light-focus.png`、`05-specimen-light.png`、`06-specimen-dark.png`、`07-specimen-light-scrolled.png`），**与阶段 1 的参考站原图并排比对自检**：
- [ ] **0.5 秒强辨识度**：遮住流派名，能一眼看出这是一套极具个性的标杆模板吗？
- [ ] **去廉价感与主图融接**：主视觉图是否高清高级、边缘与深浅画布自然融接？有没有拿小方框/灰进度条充数？
- [ ] **反 AI 味双红线**：整页（含代表作与组件墙）是不是彻底零假编号小字？顶栏是不是纯粹真实一级栏目？
- [ ] **三栏窄屏与滚屏完好**：三栏默认宽度下有没有文字撞车、截断或孤字换行？浅色组件墙向下滚动 950px 后底色是否全程连贯不露黑底？
- [ ] **深浅双模均在线**：Dark 与 Light 两版是否都精致耐看，绝无浑浊暗绿或发脏色块？

只要发现任何一项瑕疵，**必须立即返工精修并重新跑截图复审**，直到 7 张图全部过眼满意。

### 阶段 6：自动注册与三级进度回写
确认 7 张真机截图全部过审后，执行进度回写：
```bash
node .agents/skills/uifino-style-crafter/scripts/sync-styles-index.mjs
node .agents/skills/uifino-style-crafter/scripts/update-progress.mjs --id <slug> --status 已完成
```
（多路 `fleet` 并发时，苦工跑完 `validate-style.mjs <slug>` 并完成 7 图视觉审图过关即交活，由主控统一执行 `sync-styles-index.mjs` 与 `update-progress.mjs --reconcile`。）
