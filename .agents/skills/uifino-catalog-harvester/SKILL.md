---
name: uifino-catalog-harvester
description: >-
  为 UIFino「01 设计图鉴（Catalog）」单站或批量采集标杆网站并生成 DESIGN.md 实测资产，经「总控派单 → 开发实测采集与校准 → 门禁独立审图与代码核验 → 总控裁决放行 → 开发回写三级进度与精准提交」三方闭环交付。
  当用户说「批量抓图鉴」「按进度表抓网站」「抓开发工具/金融支付图鉴」「跑图鉴 skill」「扩充设计图鉴」「门禁验收图鉴」时激活。
---

# UIFino 设计图鉴「实测采集 + 三方门禁闭环」Skill (`uifino-catalog-harvester`)

本 Skill 以 **[docs/资产扩充/01-设计图鉴/\_总览.md](../../../docs/资产扩充/01-设计图鉴/_总览.md)** 及其下属 16 份行业独立文档（`人工智能.md` · `开发工具.md` · `数据基建.md` · `效率办公.md` · `企业服务.md` · `安全合规.md` · `金融支付.md` · `加密前沿.md` · `设计创意.md` · `内容社区.md` · `媒体出版.md` · `电商零售.md` · `智能硬件.md` · `生活出行.md` · `医疗健康.md` · `教育科研.md`）为任务账本，一行业一文档、互不冲突。

存量百站历史问题清单参见：[\_百站存量体检报告.md](../../../docs/资产扩充/01-设计图鉴/_百站存量体检报告.md)。后续所有新采及重修站点一律按本规范 v2 硬门禁执行。

---

## 一、三方闭环协作协议（总控 · 开发 · 门禁）

在多会话协作生产设计图鉴时，严格执行以下角色职责、权限边界与交接顺序（单会话独立执行时跳过跨会话消息交接，由同一会话依次履行开发与门禁职责）：

| 角色 | 职责与权限边界 | 标准交接动作 |
| :--- | :--- | :--- |
| **总控（设计图鉴管理）** | 选定目标行业与待采集站点（附替补站）、维护本 Skill 与门禁脚本、向「开发」派单；接收「门禁」报告并核验真伪，决定打回修改或放行收尾 | 派单给「开发」（附上三方会话 ID）→ 接收「门禁」验收报告 → 向「开发」下达修改清单，或下达「放行标进度并精准提交」指令 |
| **开发（执行会话）** | 仅读写分配站点的独立目录 `public/catalog/<id>/` 与 `src/registry/catalog/websites/<id>/`；完成无头浏览器实测抓取、逐张亲眼看图排查重影/空洞/弹窗、校准双端坐标与令牌、自跑 v2 门禁脚本；遇人机验证立即停止并切替补站点 | 自检通过后**严禁提前标「已完成」、严禁自行提交 git**，直接用 `send_message` 把 `<id>` 清单、采集页数与截图路径转交「门禁」检查；收到总控修改令则修复后重送「门禁」；收到总控放行令后同步总索引、回写三级进度并**按路径精准 commit**，完成后回报总控 |
| **门禁（独立验收会话）** | **纯只读独立验收，严禁直接修改任何业务代码、图片资产或进度表**；按「四、门禁独立验收标准」跑脚本、查代码、逐站亲眼打开全部桌面/移动长图核验 | 按统一模板出具分级报告（`PASS` / `REJECT` + `P0 / P1 / P2` + 工作流反哺建议），**直接用 `send_message` 汇报给总控**（不直接向开发下修改令或放行令） |

---

## 二、不可逾越的 7 条质量铁律与历史大坑红线

1. **反爬与异常页面即停（安全与画面红线）**
   - 采集或浏览一旦遇到 Cloudflare Turnstile、reCAPTCHA、hCaptcha、「Verify you are human」「Just a moment」拦截页，**立即停止该站点采集**，严禁点击、等待、求解或绕过。
   - **零废片入库**：严禁把 `Application error` 客户端崩溃页、404 页、子页被重定向到 `/login` 或 `/careers` 的挂羊头卖狗肉页、未水合大块纯白/纯黑空洞图、下半截从头重复克隆首屏的重影长图、以及被 Cookie 隐私框 / 登录弹窗 / 国家地区选择框 / 底部固定免责黑条遮挡主体的图片当成正常资产入库。
2. **零脑补实测数值 & `v3 2x Retina` 视网膜高清画质死令（彻底告别 1x 糊图与 4:2:0 色块发毛）**
   - **全站统一 `v3 2x Retina + 4:4:4 无色度模糊` 采集标准**（通过零依赖 CDP 脚本 [harvest-site.mjs](./scripts/harvest-site.mjs) + [stitch-hd.py](./scripts/stitch-hd.py) 自动生成）：
     - **列表封面 `cover.jpg`**：必须以 `1440 × 1920 @2x`（`2880 × 3840` 无损 PNG）满宽截取后按 **精确 `2:1` Lanczos 超采样输出为 `1440 × 1920`（`3:4`，`4:4:4` 质量 `94`）**。严禁 `1080 × 1440` 的 `0.75x` 小数倍插值糊字、严禁 `16:10` 横图导致左右被裁、严禁上下居中留纯色死边、严禁缺图站点进入 `src/registry/catalog/index.ts`。
     - **桌面整页图 `pages/*-desktop.jpg` 与区块切片 `sections/*.jpg`**：必须为 **`2880px` 物理宽（`1440px @2x` 视网膜分辨率，`4:4:4` 质量 `92～93`）**，超长页由 `harvest-site.mjs` 分屏无损瓦片 + `stitch-hd.py` 无缝拼接，彻底免疫 Chromium `16,384px` 折返重影，严禁 `1440px` / `1200px` 标清糊图。
     - **手机整页图 `pages/*-mobile.jpg`**：必须为 **`780px` 物理宽（`390px @2x` 视网膜分辨率，`4:4:4` 质量 `92`）**，严禁 `390px @1x` 标清糊图与 `540px` 桌面横切残图。
   - `defaultTheme`（必须与 `cover.jpg` 首屏真实底色明暗一致）、`measuredColors`（≥ 6 项）、`fonts` 与 `measuredTypography`（≥ 3 项）、`measuredGeometry`（≥ 3 项）、`hoverDiffs`（≥ 2 项），必须源自 [harvest-site.mjs](./scripts/harvest-site.mjs) 产出的 `raw-probe.json` 与真实截图核对，禁止凭空编造。
3. **像素级解剖坐标对齐 & 真移动视口（禁吞留白 · 禁 540px 假裁切 · 禁双端照抄）**
   - 桌面端与移动端每个页面的 `anatomy` 都必须从 `0%` 连续覆盖至 `100%`（段间死区 `≤ 5%`、重叠 `≤ 0.5%`、末尾覆盖 `≥ 95%`）。
   - **严禁把首屏顶部留白吞进 `01 导航栏`**：纯顶栏 `heightPct` 换算回真实像素必须等于 `<header>` 物理高度（桌面 `36px ~ 120px`，移动 `36px ~ 115px`；含顶部跑马灯公告条时放宽至 `155px`），下方留白一律归入 `02 首屏`。
   - **严禁使用 `1x` 标清糊图或 `540px` 桌面横切假移动端图**（`mobileImg` 必须为 `780px @2x`、`desktopImg` 与 `sections/*.jpg` 必须为 `2880px @2x`、`cover.jpg` 必须为 `1440 × 1920` `4:4:4` 高清图），且多区块长页的 `bounds.mobile` 必须按 `*-mobile.jpg` 独立标定，**严禁原样复制粘贴 `bounds.desktop`**。
   - 同一站点的 `sections/*.jpg` 与 `pages/*.jpg` **严禁出现哈希完全重复的克隆切片**。
4. **UI 胶囊与短词防撑爆硬上限（对齐 `304px` 悬浮骨架抽屉）**
   - 详情页悬浮骨架抽屉宽仅 `304px`，右侧胶囊不收缩：**`anatomy[].layoutZh` 硬性限制 `2 ~ 6` 个字**（如 `"单行三段式"`、`"上下叠层"`、`"双栏对比"`、`"4 等列竖线"`），**`layoutEn` 硬性限制 `2 ~ 18` 个字符**（如 `"3-Zone Bar"`、`"2-Col Split"`），超长直接门禁报错。
   - `shortTagsZh`、`goodForZh`、`notForZh` 每组至少 3 项，**每项硬性限制 `2 ~ 6` 个字**（如 `"开发者官网"`、`"软件定价页"`），严禁写长句或连续「XX与XX」。
5. **双模色板极性与 WCAG 可读对比度（v2 脚本硬校验）**
   - `light`（`canvas` 亮度 `> 0.45`）与 `dark`（`canvas` 亮度 `< 0.25`）共 16 个 `#RRGGBB` 令牌必须齐全；
   - 两套色板均须满足：`ink` vs `canvas` `≥ 4.5:1`、`ink` vs `surface` `≥ 4.2:1`、`muted` vs `canvas` `≥ 3.0:1`、**`accentFg` vs `accent` `≥ 3.0:1`（推荐 `≥ 4.5:1`，亮青/亮橙/荧光绿按钮背景必须配深色 `#08090A` 前景字，严禁无脑配白字融底）**。
6. **开源平替字体单一确定白名单（禁 `/` 斜杠多选）**
   - `openFontAlt` 必须严格用 `" + "` 连接 2～3 个白名单开源字体（如 `"Inter + JetBrains Mono"` 或 `"Newsreader + Inter + JetBrains Mono"`，**严禁使用 `/` 斜杠**）；
   - `measuredTypography[].freeAlternative` 必须填写 [font-alternatives.md](./references/font-alternatives.md) 中的**单一确定免费开源字体名**（如 `"JetBrains Mono"`，**严禁写 `"JetBrains Mono / Geist Mono"`**）。
7. **真实品牌矢量标、多页覆盖与 4×4 双语护栏**
   - `logoSvg` 必须是原站真实品牌标志（含真实 `<path>` / `<polygon>` 轮廓，严禁手写空心圆/方框假几何充数）；
   - 除天然单页站点外，若原站顶栏/页脚存在公开可达的 Pricing / Docs / Changelog / Login / Features 子页，优先通过自动发现或 `--pages "/pricing,/docs,/login"` 采齐 2～4 页；
   - `rules`、`rulesZh`、`antiAiRulesEn`、`antiAiRulesZh` 每组必须提供 **至少 4 条** 紧贴该站真实设计特征的量化规则与反 AI 味禁令。

---

## 三、开发会话标准作业流

### 阶段 0：领单登记
读取总控指定的行业文档 `docs/资产扩充/01-设计图鉴/<行业>.md`，确认目标 `<id>` 与网址，标记为 `进行中`：
```bash
node .agents/skills/uifino-catalog-harvester/scripts/update-progress.mjs --id <id> --status 进行中
```

### 阶段 1：运行 v2 无头浏览器实测探测脚本
```bash
node .agents/skills/uifino-catalog-harvester/scripts/harvest-site.mjs --id <id> --url <baseUrl>
```
- 海外站点按需追加 `--proxy http://127.0.0.1:7897`；若自动发现仅抓到首页但原站导航有公开子页，追加 `--pages "/pricing,/docs,/login"` 重跑补齐。
- 若退出码为 `4` 报 `BLOCKED_BY_CHALLENGE`，**立即停止该站**，清理残缺空目录并启用总控指定的替补站点（向总控同步受阻原因）。

### 阶段 2：逐张亲眼读图排查 + 编写 `scraped.ts` 与 `index.ts`
1. **强制全图亲眼点检**：必须用 `read_file` 逐张打开 `public/catalog/<id>/cover.jpg`、全部 `pages/*-desktop.jpg`、全部 `pages/*-mobile.jpg` 与 `sections/*.jpg`：
   - 检查长图中下部是否有重复首屏重影、大块未水合空白、报错文字、Cookie/登录/地区弹窗遮挡；如有异常，排查子页路径或用干净参数重采，绝不带病编写数据。
2. 对照 `raw-probe.json` 与类型定义，在 `src/registry/catalog/websites/<id>/` 下生成 `scraped.ts` 与 `index.ts`：
   - 独立校准桌面端与移动端 `anatomy` 坐标（严守 `layoutZh` 2～6 字、`layoutEn` ≤ 18 字符、短词标签 2～6 字）；
   - 核验深浅双模色板对比度（尤其检查 `accentFg` 与 `accent` 按钮字色对比度）及开源字体白名单格式；
   - **删除临时文件 `public/catalog/<id>/raw-probe.json`**（残留会导致 v2 门禁直接 FAIL）。

### 阶段 3：开发本地跑 v2 硬门禁 + 真机列表实拍自检并转交「门禁」会话
```bash
node .agents/skills/uifino-catalog-harvester/scripts/validate-brand.mjs <id>
node .agents/skills/uifino-catalog-harvester/scripts/sync-catalog-index.mjs
pnpm typecheck
pnpm exec eslint src/registry/catalog/websites/<id>
node .agents/skills/uifino-catalog-harvester/scripts/capture-catalog.mjs <id> --base http://localhost:3000
```
先用 `read_file` 自查 `.tmp/catalog-review/<id>/01-list-card-dark.png` 与 `02-list-card-light.png` 确认 `3:4` 列表卡片满幅无裁字、无顶底黑边白边、无裂图，确认全部零报错后，**严禁提前标「已完成」、严禁自行执行 `git commit`**，直接调用 `send_message` 把本批 `<id>`、所属行业、各站页数及 `.tmp/catalog-review/<id>/` 实拍路径发给「门禁」会话请求独立核验。

### 阶段 4：收到总控放行令后回写三级进度并精准提交
收到总控明确放行消息后执行（`update-progress.mjs` v2 会在标 `已完成` 前自动重跑 `validate-brand.mjs <id>` 并自动同步表格中的 `主色调` 列）：
```bash
node .agents/skills/uifino-catalog-harvester/scripts/sync-catalog-index.mjs
node .agents/skills/uifino-catalog-harvester/scripts/update-progress.mjs --id <id> --status 已完成
pnpm typecheck
```
**精准提交纪律（防跨赛道冲突死令）**：
- 工作区常有其他赛道（风格 / 组件库 / 模板）并行未提交文件，**严禁使用 `git add -A`、`git add .` 或 `git commit -a`**！
- **图床解耦说明（2026-12-26 起）**：网站图鉴图片目录 `public/catalog/<id>/`（不含 `apps/`）已托管在 Cloudflare R2（桶 `uifino-assets`，域名 `https://assets.uifino.com`）并由 `.gitignore` 忽略。无 R2 权限的会话只需把采集图片留在本地 `public/catalog/<id>/` 跑完 `validate-brand.mjs` 与 `pnpm ai:previews`，仅提交轻量代码、AI 缩略图与账本；随后在具备 R2 权限的本机运行 `pnpm catalog:sync-r2 -- --prune-local` 即可一键完成 WebP/MozJPEG 瘦身、TS 路径改写与增量上云。
- 仅按显式路径暂存本批图鉴资产与账本：
  ```bash
  git add src/registry/catalog/websites/<id> src/registry/catalog/index.ts public/ai/previews/brand/<id>.jpg src/registry/ai/previews.generated.ts docs/资产扩充/01-设计图鉴/<行业>.md docs/资产扩充/01-设计图鉴/_总览.md docs/资产扩充/README.md
  ```
  暂存前先跑 `git diff docs/资产扩充/README.md` 确认未混入无关未提交改动，再用 `git status -s` 核对 Staged 列表后 commit，并将 commit hash 通过 `send_message` 回报总控。

---

## 四、门禁独立验收标准（门禁会话必读与逐项核验清单）

门禁会话执行**纯只读独立体检**（严禁修改任何源码、图片或进度表），必须同时完成 **v2 脚本核验 + 源码审查 + 全部截图亲眼读图**：

### 8 大必检维度

1. **v2 门禁脚本与静态检查零报错（硬红线）**
   - 独立运行 `node .agents/skills/uifino-catalog-harvester/scripts/validate-brand.mjs <id>`、`pnpm typecheck`、`pnpm exec eslint src/registry/catalog/websites/<id>` 全部零报错，且无残留 `raw-probe.json`。
2. **全量原图 + 真机 `/zh/catalog` 列表与详情界面实拍核验（重中之重，严禁只看磁盘原图不看真实页面！）**
   - **必须先跑真机界面实拍门禁脚本**（确保本地 `http://localhost:3000` 运行中；若目标站点尚未合入 `index.ts`，门禁验收列表墙或放行后必跑 `--audit-wall`）：
     ```bash
     node .agents/skills/uifino-catalog-harvester/scripts/capture-catalog.mjs <id> --base http://localhost:3000
     node .agents/skills/uifino-catalog-harvester/scripts/capture-catalog.mjs --audit-wall --base http://localhost:3000
     ```
   - 用 `read_file` 亲眼打开 `.tmp/catalog-review/<id>/01-list-card-dark.png`、`02-list-card-light.png`、`03-detail-stage.png` 及列表墙 `.tmp/catalog-review/_wall/wall-*.png`：
     - **严查列表卡片三宗罪**：① 卡片内网页标题或首屏左右两边是否被裁断；② 卡片上下是否有居中贴图留下的纯白/纯黑死边；③ 是否有 404 裂图占位。
   - 同时逐张打开磁盘原图 `cover.jpg`（确认 `1440 × 1920` 满幅无死边、文字边缘刀锋锐利无 `4:2:0` 发毛）、每一页的 `*-desktop.jpg`（`2880px` @2x）与 `*-mobile.jpg`（`780px` @2x）、以及 `sections/*.jpg`（`2880px` @2x）：
     - 重点排查：① **清晰度与锐度**：放大查看小号正文、彩色按钮与 1px 细框线是否清透无发糊、无重压缩色块；② 长图中下部是否出现**顶栏/首屏二次克隆重影**；③ 中下部是否有**未加载大块纯白/纯黑空洞**或底部无页脚硬截断；④ 是否为 **`Application error` / 404 / 登录墙锁死 / 重定向到招聘页或登录页**；⑤ 是否有 **Cookie 框、登录引导框、地区切换弹窗或固定免责横条**遮挡画面；⑥ 移动端是否为真手机 `2x` 竖屏排版。
3. **明暗主调一致性与品牌真标**
   - `defaultTheme` 与 `cover.jpg` 首屏真实主背景明暗一致；
   - `logoSvg` 确为该品牌真实矢量图标（非空心圆/双矩形等敷衍几何占位）；`category` 归类准确。
4. **双端解剖坐标与图文对位**
   - 桌面与移动 `anatomy` 均连续覆盖 `0%~100%`，顶栏高度未吞首屏留白，长页 `bounds.mobile` 独立适配手机折行高度；
   - 抽查区块 `nameZh` / `noteZh` 描述是否与长图对应百分比位置的实际画面严格吻合。
5. **胶囊与短词长度合规**
   - `layoutZh` 严格 `2 ~ 6` 字、`layoutEn` `≤ 18` 字符，`shortTagsZh` / `goodForZh` / `notForZh` 严格 `2 ~ 6` 字精炼短词。
6. **双模对比度与开源字体白名单**
   - 深浅 16 色对比度全部过线（重点看亮色强调按钮 `accentFg` vs `accent` 是否清晰可读）；
   - `openFontAlt`（`+` 连接）与 `freeAlternative`（单字体无 `/`）100% 落在 [font-alternatives.md](./references/font-alternatives.md) 白名单内。
7. **多页采集充分性与护栏质量**
   - 对照首页顶栏/页脚真实导航确认公开核心子页（Pricing / Docs / Changelog / Login）无无故漏采；
   - `rules / rulesZh` 与 `antiAiRulesEn / antiAiRulesZh` 各 ≥ 4 条且紧扣该站真实设计细节，无空泛套话。
8. **总索引与三级进度账本对账（巡检或放行复核必查）**
   - 放行入库后核对 `src/registry/catalog/index.ts` 与三级进度表页数、`主色调` 列及汇总数完全对齐。

### 门禁分级裁决与汇报模板（统一通过 `send_message` 发给总控）

- **审查批次 / 对象**：`<id>` 列表（网站名 + 所属行业）
- **脚本与读图结果**：`validate-brand` / `typecheck` / `eslint` / 全图人工点检状态
- **裁决结论**：逐站明确 `PASS` 或 `REJECT`
- **P0 阻塞问题（必须打回修复）**：`[站点 id] 现象描述 + 截图/文件行号定位 + 具体修改要求`
- **P1 质量瑕疵（强烈建议修复）**：逐条定位与建议
- **P2 优化建议（不阻塞放行）**：可选打磨项
- **工作流与门禁脚本反哺建议**（如有）

---

## 五、存量高清批量升级快车道（并发采集 + 精简门禁提速规范）

对**已在架存量站**执行 2x 视网膜高清升级（换高清图，非从零新建站点）时，执行以下高吞吐提速规范，严禁把批量换图做成单站反复手写定制脚本的慢工：

1. **4 路并发一键采集（`batch-harvest.mjs`）**：
   ```bash
   node .agents/skills/uifino-catalog-harvester/scripts/batch-harvest.mjs --concurrency 4 --sync-bbox --clean-probe <id1> <id2> ... <id12>
   ```
   - 自动为每个 worker 分配隔离调试端口并发抓图，复用首页已加载实例免二次加载；
   - `--from-spec` 模式按 `scraped.ts` 既有 `sections/*.jpg` 文件名原地覆盖切片（杜绝旧版孤儿文件），`--sync-bbox` 自动回写变化后的切片 `bbox`；
   - 遇 Turnstile / CAPTCHA（退出码 `4`）自动跳过并确保原磁盘资产零改动，严禁绕过；
   - **单站精修上限**：严禁为一个站点手写多个临时探针/修图脚本反复打磨。通用脚本批量抓完后，仅对 `validate-brand` 报错、纯白断层或明显破图的个别页面做最多 1 次定向补拍；若官网本身强动态/强拦截导致反复返工，直接如实汇报总控裁决。
2. **近期合规站走“纯换图”快车道**：
   - 已有合格文案、规则、双模色板与解剖描述的站点，仅更新 2x 高清截图与发生变化的尺寸/坐标，不重写整份 `scraped.ts` / `index.ts` 文案。
3. **批量单浏览器真机校验 + 单次全仓检查**：
   - 单批建议 **10～12 站**；使用多站单浏览器模式一次跑完真机实拍与空洞扫描：
     ```bash
     node .agents/skills/uifino-catalog-harvester/scripts/capture-catalog.mjs <id1> <id2> ... --base http://localhost:3000
     ```
   - 整批只跑 **1 次** `pnpm typecheck` 与合并定向 `eslint`。
4. **高清升级批次门禁聚焦高价值检查面**：
   - 分辨率、`4:4:4` 采样、孤儿文件、暗色 `logoSvg`、对比度、纯白空洞均由 `validate-brand.mjs` + `capture-catalog.mjs` 自动拦截；
   - 门禁人工读图优先聚焦 **封面 `cover.jpg`、桌面首页 `home-desktop.jpg`、`01-header / 02-hero` 切片、以及真机 `01-list-card-dark.png` & `03-detail-stage.png`**，子页仅抽查或针对脚本 `[WARN]` 定向核查，严禁对无告警的手机子页逐屏做大量 1:1 裁图消耗时间。
