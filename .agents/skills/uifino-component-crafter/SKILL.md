---
name: uifino-component-crafter
description: >-
  为 UIFino「03 组件库（Components）」按「顶级真站/标杆组件像素级 1:1 复刻 + 原创业务内容自定义」死规矩精雕生产级组件卡槽（component.tsx 纯组件 + usage.tsx 纯净用户示例 + demo.tsx 双语换肤互动舞台 + source.ts 原文包 + meta.ts 护栏与参数表），经「总控锁母本派单 → 开发像素级复刻与 10 图自检 → 门禁拿母本原图并排像素挑刺 → 总控审图裁决放行 → 开发回写三级进度精准提交」三方闭环交付。
  当用户说「精修某个组件」「复刻组件」「按 Aceternity/Linear/Vercel 做组件」「跑组件 skill」「门禁验收组件」时激活。
---

# UIFino 组件库「真站像素级 1:1 复刻 + 原图并排挑刺」Skill (`uifino-component-crafter` v3)

> **铁血死规矩（最高优先级）**：**严禁 AI 凭空现编任何组件布局和视觉！** UIFino 的每一块组件，都必须锁定一个公开的顶级真实网站或商业组件站成品（如 `Aceternity UI` / `Agenforce`、`Linear`、`Vercel`、`Stripe`、`Raycast`、`Magic UI`、`Tailwind Plus` 等），**先抓母本高清原图与实测样式数值，1:1 像素级复刻其构图、留白、双层槽、3D 透视、渐隐遮罩、光影阴影、微图形主角与动效，只把品牌名、文案、图标与人像/配图替换成原创内容**，再接入语义主题变量。
> **任务账本**：[docs/资产扩充/03-组件库/\_总览.md](../../../docs/资产扩充/03-组件库/_总览.md)（下辖 `官网区块.md` · `功能模块.md` · `交互动效.md`）。
> **内容与品控总纲**：[组件内容设计规范.md](../../../docs/资产扩充/03-组件库/组件内容设计规范.md)。

---

## 一、三方闭环协作协议（总控 · 开发 · 门禁）

| 角色 | 职责与权限边界 | 标准交接动作 |
| :--- | :--- | :--- |
| **总控（需求/内容/协作负责人）** | 锁定母本真站/标杆组件 URL 与具体切片（运行 `probe-reference.mjs` 落盘母本原图与 CSS 实测表）、维护 Skill 与门禁脚本、向「开发」派单；审核「门禁」报告并亲自把母本原图与我方成品并排对比后裁决打回或放行 | 派单给「开发」（附三方会话 ID + `.tmp/component-refs/<ref>/` 母本原图与 CSS 实测路径）→ 接收「门禁」并排像素比对报告 → 打回重做或下达放行令 |
| **开发（`开发-组件`）** | 开工前**必须用 `read_file` 亲眼读透母本原图与 `reference-metrics.json`**；仅读写目标卡槽目录（及按需生成的 `public/components/<slug>/` 高清配图）；完成 1:1 像素级复刻、三层源码分家、自动打包与 10 图实拍自检（亲自并排比对母本原图） | 自检全绿且肉眼并排对齐母本后，**严禁提前标「已完成」、严禁自行 `git commit`**，直接 `send_message` 把 `<slug>`、母本原图路径、10 图路径发给「门禁」；收到修改令则返工重截再送「门禁」；收到总控放行令后同步索引、回写进度并**按显式路径精准 commit** |
| **门禁（`门禁-组件`）** | **纯只读独立验收官，严禁修改任何业务源码、图片或账本**；第一道红线是**亲眼把母本原图（`ref-*.png`）与我方 `1440px` 无框全幅实拍图（`00-master-frameless-*.png`）并排像素级挑刺**，随后核查其余 8 张多维压测图、源码洁净度与脚本结果 | 按统一模板出具分级裁决（`PASS` / `REJECT` + `P0 / P1 / P2` + 像素差距逐条定位），**直接通过 `send_message` 汇报给总控** |

---

## 二、不可逾越的 8 条生产级铁律

1. **零母本不开工，1:1 像素级复刻（一票否决红线）**：
   - 无明确真站/顶级组件母本截图（`.tmp/component-refs/<ref>/ref-*.png`）与 CSS 实测表，严禁动笔写代码。
   - 必须完整还原母本的视觉灵魂：**大面积呼吸留白、精确字阶与紧字距、双层嵌套槽（Double-Bezel）、3D 透视斜切层叠、底边/右边平滑渐隐融底遮罩（Linear/Radial Mask）、柔和下沉环境投影、精致视觉图形主角（如立体叠卡、同心圆轨道、45° 斜纹空位配真实摄影头像、微缩产品界面、等距网格、柔和彩色状态微胶囊）与真实微动效**。
   - **绝对禁止把母本里的视觉图形敷衍改成“灰框套文字列表 / 开关表单 / 假进度条”！**
2. **原创业务内容自定义，绝不抄袭原站品牌与文案**：
   - 骨架、光影、透视与微图形 1:1 复刻母本；品牌名、产品文案、数据卡片、头像/配图全部替换为全新高格调原创业务内容（严禁出现母本品牌名如 Agenforce / Aceternity，严禁烂大街假云计算/边缘节点/P99/99.98% SLA 套话，严禁 `01 //` 机械编号与 `DESIGN.MD VERIFIED` 自夸词）。
3. **尊重母本原生明暗气质 + 深浅双模同样封神**：
   - 在 `meta.ts` 中显式配置 `defaultStageMode: "light" | "dark"`（及可选 `defaultSkin`）：母本是高定纯白极简风，首次打开必须默认以纯净浅白画布亮相，绝不用死黑底毁掉第一眼观感；同时深色模式必须专门调校成 Obsidian 级暗色层次（柔和顶光、暗色双层槽、清晰暗底融边遮罩），双模皆为生产级。
4. **三层文件严格分家，零站内脏代码泄露给用户**：
   - `component.tsx`：纯业务组件与 Props 类型，零假数据、零站内工作台内部状态、零强制 `dark?: boolean` 布尔开关（深浅通过语义变量自动切换）。
   - `usage.tsx`：30～120 行干净真实业务调用示例，供 `bundle-source.mjs` 打包为 `<PascalName>Demo.tsx` 直接交付用户，**严禁泄露 `tokens / tokenStyle / viewport / compact / stateView / isZh`**。
   - `demo.tsx`：UIFino 工作台专属舞台，接收 `{ tokens, viewport, compact, stateView, replayKey, isZh }`，注入全部 17 项 `--ui-*` 变量并驱动双语与边界态演示，绝不打包进用户交付码。
5. **全量 17 项动态令牌响应 + 大圆角防畸变**：
   - 颜色、描边、圆角、舞台与卡片内边距、间距、按钮高度、字族、阴影与暗色顶光全部绑定 `--ui-*` 变量（同时为纯白浅色/黑曜石深色提供优雅默认 fallback）。
   - **大圆角 `16px` 防椭圆畸变红线**：`--ui-radius-ctrl` 在 `16px` 档位会变成 `9999px` 胶囊圆角，**只允许用于单行按钮、开关与胶囊标签**；多行卡片、列表框、嵌套面板一律绑定 `--ui-radius-card` 或 `calc(var(--ui-radius-card) - 4px)` 同心圆角并加 `overflow-hidden`。
6. **容器查询自适应 + 真实交互 + 功能模块四态**：
   - 多列布局全部使用 `@container` 容器查询断点（`@sm:` / `@md:` / `@lg:` / `@2xl:`），390px 手机端零横向溢出。
   - 交互全部真实可点，自动轮播/悬停动效兼容 `prefers-reduced-motion`；所有 `blocks`（功能模块）具备贴合自身结构的加载骨架、空状态与报错重试态；数值使用 `tabular-nums`，按钮保留 `focus-visible`。
7. **真中英双语同步，英文模式零汉字泄露**：
   - `demo.tsx` 完整响应 `isZh`，中文版地道克制、英文版纯正零汉字残留、币种与格式一致。
8. **10 图真机实拍（含 1440px 无框全幅母本对照图）+ 自动 DOM 体检**：
   - 每次交付必须跑通 `capture-component.mjs <slug>` 生成 **10 张真机图**（`00-master-frameless-light.png`、`00-master-frameless-dark.png` + 8 张工作台/多皮肤/手机/双语/画廊压测图），且控制台零报错、零断图、零横向溢出、英文零汉字泄露。

---

## 三、开发角色标准作业流

### 阶段 0：领单与亲眼拆解母本（强制先读图！）
1. 登记进度为 `进行中`：
   ```bash
   node .agents/skills/uifino-component-crafter/scripts/update-progress.mjs --id <slug> --status 进行中
   ```
2. 若本地 `.tmp/component-refs/<ref>/` 尚无母本截图，先执行探测脚本抓回 1440px 原图与 CSS 数值：
   ```bash
   node .agents/skills/uifino-component-crafter/scripts/probe-reference.mjs --name <ref> --url <reference-url>
   ```
3. **强制读图与拆解**：用 `read_file` 亲眼查看对应区块的母本原图与 `reference-metrics.json`，逐项拆清：画布底色、留白高度、标题字号字距、主按钮投影、双层槽圆角与边距、3D 旋转/倾斜角、线性/径向渐隐遮罩、图形插画结构与交互动效。

### 阶段 1：准备视觉素材（如需真实人像或定制配图）
- 当母本包含真实摄影头像或产品主图时，使用 `public/components/<slug>/` 存放高清无字图片资源（并在 `component.tsx` 中通过 Props 传入图片地址且提供优雅首字母/纯色兜底，确保外部用户拷代码无本地图片也能稳健渲染）。

### 阶段 2：编写三层核心源码（`component.tsx` · `usage.tsx` · `demo.tsx`）与 `meta.ts`
1. `component.tsx`：1:1 还原母本视觉、透视、双层槽、渐隐遮罩、光影与交互动效，全面接入 `--ui-*` 变量。
2. `usage.tsx`：极简纯净用户示例（零工作台包装代码）。
3. `demo.tsx`：双语互动工作台包装，支持 `isZh`、全部 17 项令牌、`compact` 精简构图（用于二级大画廊清晰展示）与 `stateView`（功能模块）。
4. 运行 `bundle-source.mjs` 生成 `source.ts`，并在 `meta.ts` 中绑定 `DemoComponent`、`filesSource`、`defaultStageMode`、`defaultSkin`、`references`（精确母本 URL 与复刻要点）、双语护栏、`dependencies` 与 4 列 `propsSpec`。

### 阶段 3：开发本地全量自检 + 与母本原图并排自查 → 移交「门禁」
```bash
node .agents/skills/uifino-component-crafter/scripts/bundle-source.mjs <sections|blocks|motion>/<cat>/<slug>
node .agents/skills/uifino-component-crafter/scripts/sync-components-index.mjs
node .agents/skills/uifino-component-crafter/scripts/validate-component.mjs <slug>
pnpm typecheck
pnpm exec eslint src/registry/components/<sections|blocks|motion>/<cat>/<slug>
node .agents/skills/uifino-component-crafter/scripts/capture-component.mjs <slug> --base http://localhost:3000
```
开发必须用 `read_file` 把 **母本原图** 和 **`.tmp/component-review/<slug>/00-master-frameless-*.png` 及 `01~08`** 并排逐张审过——**只要自己看着还像“低配仿制品”，立刻自己返工不准硬交！** 确认达到像素级水准后，**严禁提前标「已完成」、严禁自行 `git commit`**，通过 `send_message` 交接给「门禁-组件」。

### 阶段 4：总控放行后回写进度并按显式路径精准提交
收到总控明确放行令后执行 `sync-components-index.mjs`、`update-progress.mjs --id <slug> --status 已完成`、`pnpm typecheck`，仅按显式路径 `git add` 本组件目录、配图目录、对应 `_category.ts` 及 `03-组件库/` 账本（严禁 `git add -A`），提交后回报总控。

---

## 四、门禁独立验收标准（母本并排像素挑刺为最高红线）

门禁会话执行**纯只读独立验收**，必须同时完成 **脚本核验 + 源码洁净度抽审 + 母本原图 vs 我方 10 图逐张亲眼审图**：

1. **【最高红线】母本原图 vs 我方 `00-master-frameless-light/dark.png` 1:1 像素级并排挑刺**
   - 构图比例与呼吸留白是否与母本同一档次？（缩水拥挤直接 P0 REJECT）
   - 双层嵌套槽、3D 倾斜叠层、底边/右边渐隐融底遮罩、主按钮下沉环境投影是否完整还原？（偷工减料直接 P0 REJECT）
   - 视觉微图形（斜纹底格人像矩阵、同心圆轨道斜卡、立体卡片栈、微缩真界面、柔和彩色微胶囊等）是否精致还原？（被降级成文字列表/灰框直接 P0 REJECT）
   - 整体质感是否真正达到商业生产级（放在 Aceternity UI / Agenforce 旁边不丢人）？
2. **脚本与运行时零报错**：`validate-component.mjs`、`typecheck`、`eslint`、`capture-component.mjs`（10 图零异常、零断图、零横向溢出、英文零汉字泄露）全绿。
3. **三层分家洁净度**：`component.tsx` 无站内依赖与假数据，`usage.tsx` 零工作台包装代码，`source.ts` 与原文 100% 一致，且严禁照抄母本原品牌名。
4. **深浅双模与跨皮肤韧性**（核对 `00-master-frameless-light/dark` + `01` / `02` / `04` / `05`）：母本原生明暗惊艳，反色模式同样精致，暖纸 `16px` 舒展无椭圆畸变、细线 `0px` 紧凑无撞车。
5. **窄屏安全、真实交互与边界态**（核对 `03` / `06` + 互动实测）：390px 手机端零溢出，核心交互真可操作，`blocks` 四态齐备。
6. **双语纯度与大画廊呈现**（核对 `07` / `08`）：英文零汉字，二级画廊缩略视觉有冲击力不寒酸。

### 门禁分级汇报模板（直接 `send_message` 发给总控）
- **审查对象与对应母本**：`<slug>`（对应母本名称、URL 与对照切片路径）
- **脚本与 10 图实机体检结果**：`validate-component` / `typecheck` / `eslint` / `capture-component`（10 图 + DOM 体检）
- **母本并排像素比对总评**：一句话直白判断“放在母本旁边是不是同一档次，差在哪”
- **裁决结论**：`PASS` 或 `REJECT`
- **P0 阻塞项（像素差距/视觉降级/功能缺陷）**：逐条定位截图与代码行号
- **P1 体验瑕疵 / P2 精修建议**
