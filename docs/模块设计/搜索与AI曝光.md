# 搜索与AI曝光

- **模块定位**：让搜索引擎（Google、Bing）和 AI 问答 / AI 编程助手（ChatGPT、Claude、Perplexity、Cursor 等）找得到、读得懂、愿意引用 uifino.com。代码侧负责每页的标题描述、正式网址、中英互指、分享卡片、结构化数据、`sitemap.xml`、`robots.txt`、`llms.txt` 与 Markdown 版本；站外侧维护一份需要人工完成的曝光清单。
- **对应代码**：`src/core/site/`、`src/core/seo/`、`src/registry/seo/`、`src/registry/tools/studios.ts`、`src/lib/seo/`、`src/components/seo/`、`src/app/{sitemap.ts,robots.txt,llms.txt,llms-full.txt,md,og}/`、各频道 `page.tsx` 的 `generateMetadata`、`src/app/[locale]/(canvas)/layout.tsx`、`next.config.ts`（`htmlLimitedBots`）
- **所属里程碑**：[M9](../roadmap.md#里程碑总览)
- **前端设计规范**：[前端设计](../前端设计.md)（分享卡片沿用暗色令牌）
- **当前状态**：进行中（代码已完成并通过远程门禁，等待上线后在 Search Console / Bing 提交与核验）
- **最近更新时间**：2026-12-13

## 1. 职责与边界
- **负责**：
  1. 每个公开页面独立的 `<title>`、描述、`canonical`（正式网址，一律去掉地址栏参数）、`hreflang`（中英互指 + `x-default`）、Open Graph / Twitter 分享卡片。
  2. JSON-LD 结构化数据：首页 `Organization` + `WebSite`；频道页与组件分类页 `BreadcrumbList` + `CollectionPage`（内含 `ItemList`）；详情页 `BreadcrumbList` + 按频道区分的主体类型（图鉴 `TechArticle`、风格 `CreativeWork`、组件 / 模板 / 视频 `SoftwareSourceCode`、工具 `WebApplication`）。
  3. `/sitemap.xml`、`/robots.txt`（含 Cloudflare `Content-Signal`）、`/llms.txt`、`/llms-full.txt`、`/md/{catalog,styles}/{id}.md` Markdown 版本、`/og/{...}.png` 分享卡片图。
  4. 预览画布（`/preview/*`、`/style-preview/*`、`/template-preview/*`、`/video-preview/*`）统一 `noindex`。
  5. 全站对外地址统一收口到 `src/core/site/`（`SITE_ORIGIN`、`MCP_ENDPOINT_URL`），MCP 返回、AI 提示词、shadcn 安装命令与各客户端接入配置都从这里取。
- **不负责**：页面正文内容与视觉（各频道模块负责）；站外账号与投放（见第 8 节清单，由人工完成）。

## 2. 结构与数据流

```
src/registry/*（品牌 / 风格 / 组件 / 模板 / 视频 / 工作室）
        │  getSeoContentIndex()：拍平成 SeoContentIndex（缓存一份）
        ▼
src/registry/seo/      copy.ts：首页与 7 个频道的中英标题、描述、详情页标题模板
        │
        ▼
src/core/seo/（纯函数，零 React / Next 依赖）
  pages.ts     resolveSeoPage(index, locale, segments) → SeoPageDescriptor（标题、描述、图片、面包屑、列表项）
  sitemap.ts   buildSitemapEntries(index)   每页 × 每语言一条，带 hreflang
  llms-txt.ts  buildLlmsTxt / buildLlmsFullTxt
  json-ld.ts   buildPageJsonLd / serializeJsonLd（转义 "<" 防止跳出 script）
  robots.ts    buildRobotsTxt（Content-Signal 三项全开）
  urls.ts / text.ts  网址拼装、hreflang、描述截断（英文 160 字符 / 中文 90 字）
        │
        ▼
src/lib/seo/metadata.ts     SeoPageDescriptor → Next Metadata（canonical / hreflang / OG / Twitter / markdown alternate）
src/components/seo/         PageJsonLd（<script type="application/ld+json">）、SocialCard（next/og 卡片 JSX）
src/app/...                 page.tsx 里 generateMetadata + <PageJsonLd>；独立路由输出 sitemap / robots / llms / md / og
```

- 页面寻址统一用「去掉语言前缀后的路径段」：首页 `[]`、频道 `["catalog"]`、详情 `["catalog","stripe"]`、组件三级 `["components","hero","hero-telemetry-counter"]`。同一套路径段同时驱动元数据、分享卡片地址（`/og/catalog/stripe.png`，首页为 `/og/home.png`）、JSON-LD 与 sitemap。
- 分享卡片图片：模板与视频直接用注册表里 1440×900 的封面（按语言取 `cover-en-*` / `cover-*`）；图鉴品牌封面是 1440×1920 竖图不适合，与其余页面一起走 `/og/` 现场生成的 1200×630 卡片，品牌页色条取该品牌暗色主题的 `accent`。

## 3. 关键决策
- **单一数据源**：SEO 文案和页面清单全部从注册表拍平生成，新增资产自动进入 sitemap、`llms.txt`、元数据与分享卡片，不需要改 SEO 代码。
- **canonical 去参数**：各频道大量用地址栏参数记录界面状态（`?mode=dark&tab=code`），正式网址一律只保留路径，避免被当成重复页。
- **x-default 指向英文页面**（`/en/<路径>`，首页为 `/en`）：它必须是一个直接返回 200 的真实页面。原先指向不带语言前缀的地址，那个地址会 307 跳转，Google 把它当成正式网址，反过来把 `/zh/` 页判为重复（网址检查报「重复网页，Google 选择了与用户不同的规范网页」，21 个抽样中文页只收录 5 个，12 个是这种状态）。同时，没有 `Accept-Language` 请求头的访问（Googlebot 就是这样抓取）由中间件按英文处理，使不带前缀的地址也跳到 `/en/...`，和 x-default 保持一致；带请求头的访客与语言 cookie 的行为不变，产品默认语言仍是中文。另外关闭 `next-intl` 的 `alternateLinks` 响应头，避免它用 `zh` 而页面用 `zh-CN` 两套写法打架。
- **元数据强制写进 `<head>`**：Next 15 默认只对它认识的爬虫把元数据放进 `<head>`，对其余访客（包括 GPTBot、ClaudeBot、PerplexityBot）流式塞到 `<body>` 末尾。`next.config.ts` 设 `htmlLimitedBots: /.*/` 统一写进 `<head>`；元数据是同步计算的，不影响首屏速度。
- **robots 用路由处理器写**：`app/robots.ts` 的元数据 API 写不出 `Content-Signal`，改为 `app/robots.txt/route.ts`。按用户拍板 `search=yes, ai-input=yes, ai-train=yes` 三项全开，并点名放行 16 个主流 AI 爬虫。
- **预览画布用 noindex 而不是 robots 屏蔽**：被 robots 屏蔽的页面爬虫看不到 noindex，反而可能只凭外链收录一个空标题；所以 robots 只挡 `/api/`。
- **Markdown 版本不抢 HTML 排名**：`/md/` 响应带 `Link: <英文页面>; rel="canonical"`，详情页 `<head>` 里用 `<link rel="alternate" type="text/markdown">` 告诉 AI 代理去哪拿。
- **分享卡片只写英文**：`next/og` 自带字体只覆盖拉丁字符，打包中文字体会给 Worker 增加数 MB；卡片 `.png` 后缀让 Cloudflare 按静态图片缓存一周。
- **sitemap 不写 `lastmod`**：资产没有可靠的修改时间，写假日期会让搜索引擎不信任整份文件。
- **频道可以下架**：频道条目加 `unlisted` 后，它的页面照常能打开、元数据照常生成，但带上"别收录"标记，并且不进站点地图、`llms.txt` 和首页的频道清单。旧链接不变 404，搜索引擎会慢慢把这些页从结果里拿掉。2026-12-13 起组件频道处于下架状态，开关跟着 `src/registry/blocks/shelf.ts` 走。

## 4. 当前实现
- 7 个频道首页、首页、全部详情页与组件分类页均已接入 `generateMetadata` 与 `PageJsonLd`；工具频道五个工作室的标题按搜索词写（如「CSS 多层阴影生成器」「OKLCH Color Palette Generator & WCAG Contrast Checker」）。
- sitemap 共 272 个网址（136 个页面 × 中英两版）；`llms.txt` 约 38KB、139 条链接；`llms-full.txt` 约 690KB（全部品牌与风格 DESIGN.md）。
- 修复全站占位域名：原先 MCP 返回、AI 提示词、shadcn 安装命令与 5 个 AI 客户端接入配置都指向不存在的 `uifino.dev` / `mcp.uifino.dev`，现统一改为 `https://uifino.com` 与 `https://uifino.com/api/mcp`。
- 工作室数据从 `features/tools/tools-overview` 抽到 `src/registry/tools/studios.ts`，总览页、`/tools/[studio]` 路由白名单与 SEO 共用。
- `apple-icon.tsx` 与分享卡片共用 `brand-mark` 导出的 `STATIC_DARK_HEX` 静态色值。

## 5. 验证方式
- 单测：`src/core/seo/__tests__/seo.test.ts`（25 例）覆盖下架频道（页面能解析但带别收录标记、不进站点地图和 llms.txt）、网址与 hreflang、描述截断、页面解析（含未知路径返回空）、分享卡片地址往返、sitemap 去重且不含预览页、`llms.txt` 结构、JSON-LD 转义与 robots 内容。
- 远程门禁：`pnpm typecheck && pnpm lint && pnpm test && pnpm build` 在 cicd mac 全绿。
- 实机核对（mac 上 `next start`）：用 GPTBot 标识请求各类页面，确认 `<head>` 内标题、描述、canonical、hreflang、`og:image` 正确；`/md/catalog/stripe.md` 带 canonical 响应头；未知资产的 `/md/`、`/og/` 返回 404；分享卡片图肉眼核对。
- 上线后：`curl https://uifino.com/robots.txt`、`/sitemap.xml`、`/llms.txt`；Google Rich Results Test 抽查详情页结构化数据；Search Console 查看 sitemap 读取与收录情况。

## 6. 待扩展项
- 「复制为 Markdown」和「在 ChatGPT / Claude / Grok Build / v0 中打开」按钮已由 [AI接入](./AI接入.md) 落地在品牌、风格、模板详情页；组件和视频详情页等这两个频道重建完再挂。
- 组件、模板、视频的 Markdown 版本已由 [AI接入](./AI接入.md) 补齐（`/md/components|templates|videos/{id}.md`），另有 `/md/guides/` 三篇指南；`llms.txt` 的条目带上了这些地址。
- 页面已在 2026-12-02 改为构建时生成（见 [多语言与全局导航壳层](./多语言与全局导航壳层.md) 的改动历史）；`/llms.txt`、`/llms-full.txt`、`/md/`、`/r/registry.json` 也改成构建时生成。分享卡片 `/og/` 仍是每次请求现画（单张约 50 ms 计算），可再评估预生成。
- `/.well-known/agent-skills/` 技能发现入口已由 [AI接入](./AI接入.md) 提供；MCP 服务卡片（`/.well-known/ai-catalog.json`）待约定稳定后再接。

## 7. 改动历史
- 2026-12-13：支持下架频道（见关键决策），组件频道下架；首页标题和描述不再提"UI 组件"，`llms.txt` 开头的说明改成只提模板和主题。
- 2026-12-03：工具频道新增生成器和预设页（见 [工具箱](./工具箱.md)）。`studios` 索引改为 `SeoToolEntry`，生成器带 `items`（除第一个外的预设），解析 `/tools/{工具}/{预设}` 三级网址并列入站点地图；预设页标题为「预设名 · 工具搜索标题」，描述由预设名拼工具简介。
- 2026-12-02：`/md/` 路由与 [AI接入](./AI接入.md) 共用：新增组件、模板、视频、指南四个频道并改为构建时生成；`llms.txt` 的「Connect AI agents」一节换成新的工具名，并加上接入指南、技能文件、设计规则的地址；`/llms.txt`、`/llms-full.txt` 改为构建时生成。
- 2026-12-02：创建模块。落地每页元数据与 JSON-LD、sitemap、robots（Content-Signal 全开）、`llms.txt` / `llms-full.txt`、`/md/` Markdown 版本、`/og/` 分享卡片、预览页 noindex；元数据强制写入 `<head>`；修复 `uifino.dev` 占位域名并收口到 `src/core/site/`。

## 8. 站外曝光清单（需人工完成）
| # | 事项 | 做法 | 状态 |
| :--- | :--- | :--- | :--- |
| 1 | Google Search Console | 选「网域」资源，在 Cloudflare DNS 加 TXT 记录验证 `uifino.com`；提交 `https://uifino.com/sitemap.xml` | 未开始 |
| 2 | Bing Webmaster Tools | 从 Search Console 一键导入站点与 sitemap（ChatGPT 搜索、Copilot 依赖 Bing 索引） | 未开始 |
| 3 | Cloudflare：AI 爬虫 | 「AI Crawl Control」与「Bot Fight Mode」确认没有拦截 AI 爬虫；如开了「托管 robots.txt」，其内容信号要和本站一致（三项全开）或关掉 | 未开始 |
| 4 | Cloudflare：Crawler Hints | 打开，有新页面时自动通过 IndexNow 通知 Bing 等 | 未开始 |
| 5 | www 子域 | 补 `www` DNS 记录并 301 跳转到 `https://uifino.com` | 未开始 |
| 6 | 站点验证码（可选） | 若不用 DNS 验证，可在构建环境设 `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` | 未开始 |
| 7 | MCP 目录投放 | 官方 MCP Registry、Smithery、Glama、mcp.so，端点填 `https://uifino.com/api/mcp` | 未开始 |
| 8 | shadcn 社区注册表目录 | 提交 `https://uifino.com/r/registry.json` | 未开始 |
| 9 | GitHub 合集 | awesome-design-systems、awesome-mcp-servers、awesome-shadcn 等提 PR | 未开始 |
| 10 | 发布渠道 | Product Hunt、Hacker News「Show HN」；中文侧掘金、V2EX、少数派 | 未开始 |
| 11 | llms.txt 目录站 | 提交到收录 llms.txt 的目录站 | 未开始 |
| 12 | 百度 | 暂缓：站点在 Cloudflare 海外节点，百度抓取慢，收益有限 | 暂缓 |
- 2026-12-15：修复中文页被 Google 判为重复。x-default 改指英文页面，无 `Accept-Language` 的请求跳英文（`src/middleware.ts`、`src/core/i18n/accept-language.ts`），并补了对应单测。
