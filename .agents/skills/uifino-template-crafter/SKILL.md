---
name: uifino-template-crafter
description: >-
  为 UIFino「04 模板（Templates）」单点精雕或三方闭环批量扩充自包含多文件真实工程与单页模板卡槽（1:1 像素级复刻真实标杆网站/商业级模板 + 100% 原创品牌与业务内容替换 + motion/react 生产级动效 + project/ 统一语义变量与模块化路由源码 + source.ts 多文件原文包 + sandbox.tsx 同源真机视图 + 真实 16:10 封面、子页缩略图与逐屏对标实拍），经「总控采集标杆并派单 → 开发逐屏像素级复刻与全屏自检 → 门禁原版vs复刻逐屏并排审图与独立编译核验 → 总控亲自终审放行 → 开发回写三级进度与精准提交」全闭环交付。
  当用户说「精修某套模板」「生产新模板」「按整站工程/单页模板进度表做模板」「跑模板 skill」「门禁验收模板」时激活。
---

# UIFino 模板「1:1 像素级标杆复刻 + 原创内容换血 + 逐屏对标门禁」Skill (`uifino-template-crafter` v3.0)

> **最高死规矩（不可违背的红线）**：
> **严禁凭空编造任何前端模板版面！** 每一套模板（无论整站工程还是单页模板），**100% 必须锁定 1 个公开可访问的真实商业级网站或顶级模板站（如 Aceternity UI 商业模板、Tailwind Plus、Framer 精选或 Linear/Stripe/Vercel/Raycast/Cal.com 等公认标杆官网）做像素级结构、留白、光影、透视道具与动效复刻**，同时把品牌名、Logo、文案、人像/插画素材与示例数据 **100% 替换成原创业务内容**。任何靠 AI 自由发挥拼凑出的“黑灰框套框 / 1px 线框过家家”一律直接判 P0 报废！
> **任务账本**：[docs/资产扩充/04-模板/\_总览.md](../../../docs/资产扩充/04-模板/_总览.md)（下辖 `整站工程.md` · `单页模板.md`）。

---

## 一、三方闭环协作协议（总控 · 开发-模板 · 门禁-模板）

| 角色 | 职责与权限边界 | 标准交接动作 |
| :--- | :--- | :--- |
| **总控（模板最高指挥官）** | 锁定真实标杆原站、用浏览器逐屏抓取高清参考图与实测样式参数、规划原创品牌替换方案与高清配图/人像素材、向「开发-模板」派单；审核「门禁-模板」报告并**亲自把原站每屏与复刻每屏并排核验**，严抓像素质感不达标即打回，确认达到商业级生产水准后才放行 | 派单给「开发-模板」（附原站 URL、逐屏参考图路径、实测样式尺寸蓝图、原创品牌替换表、已备好的高清素材与三方会话 ID）→ 接收「门禁-模板」并排对照报告 → 总控亲自逐图终审 → 下达逐项修改令或放行令 |
| **开发（`开发-模板`）** | 仅读写目标卡槽 `src/registry/templates/<slug>/`、`public/templates/<slug>/`（放行后再同步注册表与进度账本）；**动工前必须先用 `read_file` 亲眼看完所有原站逐屏参考图**，逐区块 1:1 复刻视觉层级、光影、3D 透视遮罩、定制图解道具与 `motion/react` 动效；完成打包、实拍、逐屏自检与独立编译校验 | 自检全绿后**严禁提前标「已完成」、严禁自行 `git commit`**，直接调用 `send_message` 把 `<slug>`、原站标杆 URL、原站参考图路径清单、我方逐屏实拍图（`11-band-*.png`）与 10 图路径、独立编译结果转交「门禁-模板」；收到总控修改令则定向打磨重截再送门禁；收到总控放行令后同步索引、回写三级进度并**按显式路径精准 commit** |
| **门禁（`门禁-模板`）** | **纯只读独立验收官，严禁修改任何业务源码、脚本或进度账本**；必须执行「原版参考图 vs 我方 `11-band-*.png` 逐屏并排审图」+ 10 张工作台截图审核 + 脚本与独立 `tsc` 核验 + 源码深度抽审 | 按统一模板出具分级验收报告（含**逐屏像素还原度打分表**、`PASS` / `REJECT`、`P0 / P1 / P2` 与反哺建议），**直接通过 `send_message` 汇报给总控** |

---

## 二、不可逾越的 8 条 v3.0 生产级铁律

1. **1:1 像素级标杆复刻 + 100% 原创品牌换血（第一死规矩）**：
   - 每一套模板动工前必须先拿到目标标杆原站（`https://...`）从首屏到页脚的**完整逐屏高清截图 + 实测计算样式**（字体、H1/H2/H3/正文精确字号与行高、区块间距、容器最大宽度、圆角、投影值、3D 透视变换矩阵与渐变遮罩）。
   - **版式与质感 1:1 复刻**：原站的画布呼吸感（如 150～240px 区块间距）、主按钮弥散阴影、无硬框浅灰卡片、3D 倾斜消隐产品图、同心轨道图标环、景深模糊头像矩阵、等轴测 3D 审批环、交互式标签切换、吸顶左列定价、透视网格页脚等，**全部原汁原味做出来，严禁任何区块偷工减料缩水成纯文字卡片！**
   - **内容与素材 100% 原创替换**：严禁照搬原站商标、产品名、LOGO 路径、原站文案或盗链原站图片；品牌名、Logo 图形、业务故事、中英文文案、演示数据全部原创替换；人像/摄影配图优先由生图工具生成真实高清无文字素材存入 `public/templates/<slug>/`（严禁使用劣质 emoji 头像或粗糙简笔画冒充摄影图）。
2. **原生高定质感第一，标配 `motion/react` 生产级动效**：
   - 模板可直接使用 `motion/react`（`motion` 包已内置）实现真实商业级动效：滚动入场（`whileInView` 配合 `viewport={{ once: true, amount: 0.15 }}`）、失焦到清晰切换（`filter: blur(...)`）、弹簧卡片展开弹层（`AnimatePresence` / `layoutId`）、持续运转的微交互轨道与实时执行进度流。
   - **绝不为了迎合统一换肤把原生模板压扁成 1px AI 线框**！保留统一 `--tpl-*` 语义变量和 `compatibleSkinIds` 兼容换肤，但阴影层次（`--tpl-shadow-*`）、柔和浅灰卡片（`--tpl-surface` / `--tpl-elevated`）、圆角体量（`rounded-2xl` / `rounded-3xl`）与透视遮罩完全按标杆原站高定规格制作，换肤时只平滑替换色板与字体，不毁坏高级版式结构。
3. **真实多文件工程拆分（`project/`），零 `@/` 别名，零黑盒绑定**：
   - **整站工程（`kind: "starter"`）**：`project/DESIGN.md`（必须显式记录标杆原站 `https://...` 链接、实测尺寸/色彩/光影参数、统一 `--tpl-*` 契约与原创品牌护栏）、`project/src/styles/tokens.css`（完整明暗双模 `--tpl-*`）、`project/src/components/shell.tsx`（含共享吸顶顶栏与完整页脚，兼容站内沙盒 `onNavigate` 与独立多页 `<a href>`）、按区块拆分的 ≥ 4 个模块化可视化与交互组件（`project/src/components/*.tsx`）、以及与 `meta.ts` 中 `routePages` 一一对应的 `project/src/app/**/page.tsx`（均同时具名导出视图组件与零参数默认导出）。
   - **单页模板（`kind: "page"`）**：按同等级像素复刻标准拆分 `DESIGN.md`、`src/styles/tokens.css`、≥ 3 个模块化区块/道具组件与页面入口。
   - `project/src/` 内所有互引必须使用干净相对路径（禁止 `@/`）。
4. **统一 `--tpl-*` 语义变量 + 深浅双模 AA 对比度达标**：
   - 所有色彩/表面/文字/强调色均绑定 `--tpl-*`，支持 `[data-theme="light"]`/`[data-tpl-mode="light"]` 与 `[data-theme="dark"]`/`[data-tpl-mode="dark"]` 两套同等耐看的高对比度色板（如标杆以纯白浅色为主，则 `defaultMode: "light"`，同时把深色模式打磨到同等质感，而非粗糙反色）。
   - 兼容皮肤（`compatibleSkinIds` ≥ 3）必须保证任意皮肤在明暗双模下正文与按钮对比度均达 WCAG AA，无融字死角。
5. **彻底封杀 AI 味与廉价套话**：
   - 明令封杀：`lorem ipsum`、`DESIGN.MD VERIFIED`、`P99 Edge Sync`、`10,000+ happy users`、`01 // 区块名`、`SEC · 03`、`FIG 1.0`、满屏重复发光紫蓝霓虹渐变、无意义状态小绿点、顶栏堆砌局部卖点。
6. **真中英双语纯净度（英文页零汉字泄露）**：
   - 所有路由、共享壳层、卡片图解内嵌微型 UI 与交互弹层完整响应 `isZh`；中文地道克制、英文纯正硅谷产品表达；英文模式 DOM 严禁残留任何汉字或错配币种。
7. **真实 16:10 封面、子页缩略图与全页逐屏对标实拍**：
   - 通过 `capture-template.mjs <slug>` 从无框纯画布自动产出：
     - 4 张 16:10 主封面：`public/templates/<slug>/cover-{dark,light,en-dark,en-light}.jpg`
     - 每条路由 2 张 16:10 子页缩略图：`public/templates/<slug>/route-<key>-{dark,light}.jpg`
     - 10 张工作台体检图（`01`~`10`）
     - **全页逐屏对标实拍**（`11-band-en-01.png` ~ `11-band-en-NN.png`、`11-band-zh-01.png` ~ `NN.png`、`12-fullpage-en.png`、`12-fullpage-zh.png`）
8. **独立解压严格编译零报错 + DOM 运行时零报错**：
   - `validate-template.mjs <slug>` 自动检查标杆 URL、令牌契约、AA 对比度、反 AI 味正则，并将 `source.ts` 解压到独立临时目录跑严格模式 `tsc --noEmit`；`capture-template.mjs` 自动验证零控制台报错、零裂图、零桌面与 390px 手机端横向溢出、零英文汉字泄露。

---

## 三、开发角色（`开发-模板`）标准 6 阶段作业流

### 阶段 0：研读总控标杆蓝图与全部原站逐屏截图
1. 用 `read_file` **逐张打开总控提供的全部原站高清参考图**，对照实测 CSS 参数（字号、间距、阴影、3D 透视角度、遮罩渐变、卡片材质、动效节奏）吃透每一屏的视觉骨架。
2. 标记进度为 `进行中`：`node .agents/skills/uifino-template-crafter/scripts/update-progress.mjs --id <slug> --status 进行中`。

### 阶段 1：就位高清无文字定制配图 / 摄影人像
- 核对总控已备好或由开发补齐的 `public/templates/<slug>/*.png|jpg` 素材，用 `read_file` 亲眼确认无乱码文字、构图高级、尺寸合理。

### 阶段 2：在 `project/` 下像素级拆分并编写生产级多文件工程
- 在 `src/registry/templates/<slug>/project/` 下按区块高内聚拆分组件（避免把所有区块塞进一个超大文件）：
  - `DESIGN.md`（写清标杆原站 URL、逐屏结构与实测参数、统一 `--tpl-*` 契约、原创品牌与护栏）
  - `src/styles/tokens.css`（原生深浅双模 `--tpl-*`、柔和阴影变量、点阵/网格背景与关键帧）
  - `src/components/shell.tsx`（高还原吸顶顶栏 + 完整页脚，兼容站内与独立部署）
  - `src/components/*.tsx`（按首页各高定视觉区块与互动道具拆分：如 3D 透视首屏画板、可展开 3 卡特性组、同心轨道图标与流式卡片、2x2 治理矩阵含审计表/景深头像墙/等轴测审批环/交互护栏切换、吸顶左列定价区、子路由表单/博客等）
  - `src/app/**/page.tsx`（所有声明路由一一落地）

### 阶段 3：打包 `source.ts`、编写同源 `sandbox.tsx` 与 `meta.ts`
```bash
node .agents/skills/uifino-template-crafter/scripts/bundle-template.mjs <slug>
```
在 `meta.ts` 中登记标杆原站 `https://...` 于 `references`、`dependencies`（含 `lucide-react`、`motion` 等）、`compatibleSkinIds`（≥ 3）、真实 `covers` 与每条路由的 `thumbDark`/`thumbLight`。

### 阶段 4：同步索引、运行 v3.0 实拍（含全页逐屏图）与独立编译门禁
```bash
node .agents/skills/uifino-template-crafter/scripts/sync-templates-index.mjs
node .agents/skills/uifino-template-crafter/scripts/capture-template.mjs <slug> --base http://localhost:3000
node .agents/skills/uifino-template-crafter/scripts/validate-template.mjs <slug>
pnpm typecheck
pnpm exec eslint src/registry/templates/<slug>
```
开发必须用 `read_file` 把 **原站逐屏截图** 与 **我方 `.tmp/template-review/<slug>/11-band-en-*.png`、`11-band-zh-*.png`、`01`~`10`** 并排亲眼核对一遍；凡发现留白不够、透视不够、阴影发平、图解道具偷工减料、字体太小或对齐偏移，**先自己打磨到位**再送门禁！

### 阶段 5：转交「门禁-模板」独立像素对标验收
自检全绿后，**严禁标「已完成」、严禁 `git commit`**，直接 `send_message` 给「门禁-模板」，附带：
- `<slug>`、形态、标杆原站 URL、原创品牌名
- 原站参考图目录/路径清单 + 我方 `.tmp/template-review/<slug>/11-band-*.png` 与 `01`~`10` 路径
- `validate-template`（含独立 `tsc`）、`typecheck`、`eslint` 与 `audit-report.json` 结果

### 阶段 6：收到总控终审放行令后回写三级进度并精准提交
```bash
node .agents/skills/uifino-template-crafter/scripts/sync-templates-index.mjs
node .agents/skills/uifino-template-crafter/scripts/update-progress.mjs --id <slug> --status 已完成
pnpm typecheck
```
**跨赛道防冲突死令**：严禁 `git add -A` / `git add .` / `git commit -a`；仅按显式路径暂存本模板文件并核对 `git status -s` 后精准提交，回报 commit hash 给总控。

---

## 四、门禁角色（`门禁-模板`）v3.0 像素对标独立验收标准

门禁会话执行**纯只读、极其严苛的独立体检**，核心新增 **「原版 vs 复刻 逐屏并排审图」**——绝不允许“技术全绿但画面像过家家”的模板蒙混过关！

### 8 大必检维度

1. **原版 vs 复刻 逐屏像素还原度（一票否决 P0 红线）**：
   - 必须把原站每一屏参考图与我方 `11-band-en-01.png` ~ `NN.png`、`11-band-zh-*.png` 逐屏并排打开对比：
     - **版式与留白节奏**：标题字阶、区块留白（大呼吸感）、列宽比例是否逼近原版？
     - **视觉主菜与定制道具**：3D 透视倾斜与边缘消隐遮罩、立体卡片/阴影、同心轨道环、景深模糊头像墙、等轴测图解、表格/终端微 UI 是否全部扎实还原？只要出现“原站是精致图解，我们糊弄成普通文字框”→ **直接 P0 打回**！
     - **光影与材质质感**：主按钮弥散阴影、卡片柔和背景层、细微分割线与无 AI 味（零硬边框堆砌、零机械编号）。
2. **原创品牌换血纯净度**：
   - 零原站商标/LOGO/文案照搬、零盗链外部图床；品牌叙事、产品界面内嵌文本与示例数据自然统一且专业。
3. **工程脚本、独立编译与 DOM 运行时零报错（硬红线）**：
   - 独立复跑 `validate-template.mjs <slug>`、`pnpm typecheck`、`pnpm exec eslint src/registry/templates/<slug>`；核对 `audit-report.json` 零控制台报错、零裂图、零桌面与 390px 横向溢出、零英文汉字泄露。
4. **多文件工程洁净度与同源一致性**：
   - `sandbox.tsx` 同源挂载 `./project/`；零 `@/` 别名；统一 `--tpl-*`；模块化拆分清晰；`DESIGN.md` 详实记录标杆 URL 与测量参数。
5. **深浅双模与兼容皮肤质感（看 `01 / 02 / 04`）**：
   - 原生主模式逼近原版高定水准，另一极模式同样层次清晰、对比度达标；切换兼容皮肤后协调无死角。
6. **子页完整度与真实交互状态（看 `06` + `route-*.jpg` + 读源码）**：
   - 所有子路由（如定价、登录、注册、博客/详情等）与首页同等高定质感；≥ 3 处丝滑状态反馈交互（弹层展开、标签切换、计费周期切换、表单校验等）。
7. **390px 手机端自适应（看 `05`）**：
   - 窄屏导航折叠/优雅折行、多列 bento 与表格不溢出、不截断按钮。
8. **双语纯度与真实实拍封面/缩略图（看 `08 / 09 / 10` + `cover-*.jpg`）**：
   - 4 张主封面 + 全部路由缩略图清晰无裁切；英文页（含图解微 UI）零汉字泄露。

### 门禁汇报模板（发给总控）

- **审查对象**：`<slug>`（模板名 · 复刻标杆 `<原站 URL>`）
- **脚本与编译校验**：`validate-template`（含独立 `tsc`）/ `typecheck` / `eslint` / `DOM 体检`
- **逐屏像素对标打分表**：按「首屏 / 区块 2 / 区块 3 / 区块 4 / 定价 / 页脚 / 子页」逐行列出「原版核心视觉特征 vs 我方实拍表现 + 还原度评分（1-10）+ 具体肉眼瑕疵」
- **裁决结论**：`PASS`（所有区块还原度 ≥ 8.5 且零 P0 / 零明显观感 P1） 或 `REJECT`
- **P0 阻塞问题 / P1 观感瑕疵 / P2 精修建议 / 工作流反哺建议**
