# AI 接入友商调研

- **状态**：已定稿（事实归档，只记查到的事实和出处；设计结论写进后续的模块设计文档）
- **最近更新**：2026-12-02
- **调研方式**：12 路侦察分头联网核对官方文档、官方仓库和更新日志；主会话再抽查 4 组关键结论的原始网页（见第 3 节）
- **上游文档**：[需求设计 ⑦「接入到 AI」四环](../需求设计.md) · 此前的简版结论见 [标杆参考站最小个体拆解 §10](./标杆参考站最小个体拆解.md)
- **下游文档**：[参数实验室与MCP沙盒](../模块设计/参数实验室与MCP沙盒.md)（现行的接入实现） · [搜索与AI曝光](../模块设计/搜索与AI曝光.md)（M9，负责让搜索引擎和 AI 爬虫找得到、读得懂）

> 这个领域变化很快，下面的版本号、额度、价格都是 2026 年 12 月初的快照，引用前先看出处的日期。

## 1. 结论速览：每条通道同行怎么做、我们现在在哪

| 通道 | 同行的通行做法 | 代表 | 我们的现状 |
| :--- | :--- | :--- | :--- |
| 远程 MCP 接口（让 AI 工具直接连网站的通用协议） | 贴一个地址就能连；先搜摘要、再按编号取正文；免登录的按来源地址限流 | Context7、HeroUI 公共版、Figma、Refero | 有接口，地址已在 M9 统一；一次返回整包；没有限流和用量统计；协议停在 2025-03 版 |
| shadcn 注册表（一行命令装组件的标准格式） | 组件库的事实标准：公开目录文件一放，官方命令行和官方 MCP 都能搜到、装到；可以申请进官方目录拿到短名字 | Magic UI、Aceternity UI、React Bits、tweakcn | 有目录和条目接口；没教用户配短名字；没申请收录 |
| 一条命令接好 | 一条命令选客户端，把接口配置和规则一起写进项目 | Context7、21st.dev、Magic UI、shadcn | 只有仓库里的脚本；页面和接口返回里写的安装命令还不存在 |
| 技能包 / 插件（装进 AI 工具里的常驻规矩） | 技能包已经是开放标准；公开仓库或自家域名都能当安装入口；插件可以把技能和接口配置打成一个包 | shadcn、HeroUI、Figma、Stripe、Refero | 只有三段可复制的文字，装不了也更新不了 |
| 页面上的 AI 按钮 | 「复制提示词」是标配；再加「在某某里打开」和「一键加到编辑器」 | HeroUI、React Bits、Aceternity UI、Context7 | 有复制施工指令；没有打开和一键安装 |
| 给 AI 看的网页版本 | 一份索引文件（`llms.txt`）加逐页 Markdown 版本；四家组件库全都有索引文件 | shadcn、Stripe、Vercel、Magic UI、HeroUI | M9 已补上索引文件、全文合集、品牌与风格的 Markdown 版本、`robots.txt` 和站点地图；组件、模板、视频还没有 Markdown 版本 |
| 设计说明书格式（`DESIGN.md`） | Google 出了参考规范和校验命令行（仍是早期版）；没有工具会自动读它，要在项目规则文件里指过去 | Google Stitch、getdesign.md、Refero Styles | 自有格式，章节相近；安装时没有写指向 |
| 看得见的参考（截图） | 截图按需给：搜索只回缩略图，要看再取大图 | Refero、Mobbin、regards.design、Figma | 截图只在网页上，AI 通道拿不到 |
| 聊天里的可视卡片（MCP Apps，在对话框里直接显示带按钮的小界面） | 少数先行者在做 | 21st.dev | 没有 |
| 收录渠道 | 官方 MCP 目录、各客户端自己的目录、shadcn 目录、技能排行榜 | — | 已列进 M9 的站外清单，还没开始 |

## 2. 对设计影响最大的 10 条事实

1. **MCP 现行规范是 `2026-07-28` 版**：取消了握手和会话，每次请求自带版本号，必须实现「服务自述」方法，并要求三个固定请求头；列表类结果要带缓存时长。老客户端仍会先发旧握手，想兼容就得两种都接。出处：[版本页](https://modelcontextprotocol.io/specification/versioning) · [变更记录](https://modelcontextprotocol.io/specification/2026-07-28/changelog) · [传输](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http)
2. **Cloudflare Workers 免费档每次请求只有 10 毫秒计算时间**，付费档默认 30 秒；包体上限两档都是 64 MiB（未压缩）。出处：[Workers limits](https://developers.cloudflare.com/workers/platform/limits/)
3. **Cloudflare 有现成的无状态 MCP 处理器**：每次请求新建一个服务实例，不需要额外的有状态组件；旧的有状态写法已标为弃用。出处：[handler-api](https://developers.cloudflare.com/agents/model-context-protocol/apis/handler-api/)
4. **shadcn 官方 MCP 开箱支持任何公开注册表**：只要注册表根下有目录文件，作者不用自己再搭一个 MCP。进官方目录要求开源、公开、扁平结构、目录里不带文件正文。出处：[registry/mcp](https://ui.shadcn.com/docs/registry/mcp) · [registry-index](https://ui.shadcn.com/docs/registry/registry-index)
5. **没有主流工具会自动读根目录的 `DESIGN.md`**：Claude Code、Cursor、Codex、v0、Lovable、Figma Make 都要在各自的规则入口里显式指过去。出处见 4.2 第 5 条。
6. **只给 `DESIGN.md`、不给零件，效果差一截**：Atlassian 的登录页实验里，只给说明书比走它的 MCP 多耗约 92% 上下文，也更容易重造组件（单团队实验）。出处：[Atlassian 实验](https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice)
7. **索引文件（`llms.txt`）很少被 AI 爬虫主动读**：Ahrefs 统计 137,210 个域，97% 已发布的索引文件零请求；但同行人人都有，成本很低，用户把它指给 AI 时确实有用。出处：[Ahrefs](https://ahrefs.com/blog/llmstxt-study/)
8. **技能包可以拿自家域名当安装入口**：在域名下放一份发现清单，Vercel 的技能命令行就能直接从网址安装（清单约定仍是草案）。出处：[草案](https://github.com/cloudflare/agent-skills-discovery-rfc) · [命令行实现](https://github.com/vercel-labs/skills/blob/v1.9.1/src/providers/wellknown.ts)
9. **两个客户端改名了**：Cursor 在 2026-11-30 改名 Grok Build，Windsurf 在 2026-06-02 改名 Devin Desktop；旧的配置目录都还兼容。出处：[Grok Build 公告](https://grok.com/news/cursor-is-now-grok-build) · [Devin Desktop 说明](https://docs.devin.ai/desktop/devin-desktop-faq)
10. **21st.dev 的教训**：接口必须登录，免费账号每天只能复制或安装 2 次，社区抱怨集中在这里。免登录、不限次是我们现成的差异点。出处见 4.7 第 3、6 条。

## 3. 主会话抽查记录

侦察的回报是别的模型写的，下面 4 组结论会直接影响设计，主会话另外读了原始网页核对。

| 抽查的结论 | 读的原始网页 | 结果 |
| :--- | :--- | :--- |
| MCP 现行版本和主要变化 | modelcontextprotocol.io 的版本页、`2026-07-28` 变更记录、传输页 | 与回报一致；补充：只回单个 JSON 应答的服务合规，旧客户端的 GET 应回 405，「订阅」类方法才必须用流式 |
| Workers 包体与计算时间上限、无状态 MCP 处理器、限流绑定、Markdown for Agents 的套餐 | developers.cloudflare.com 四个页面 | 与回报一致；Markdown for Agents 只对 Pro 及以上开放，免费档没有 |
| Cursor 与 Windsurf 改名 | grok.com 公告、docs.grok.com 技能页、devin.ai 公告与说明 | 与回报一致；旧目录名（`.cursor/`、`.windsurf/`）仍在读取 |
| shadcn MCP 对第三方注册表的要求、官方目录收录条件、Open in v0 的限制 | ui.shadcn.com 四个页面 | 与回报一致 |

没有抽查的内容以各节的出处链接为准；各节末尾的 GAPS 是侦察自己标的没查清的地方。

## 4. 分路原始回报

每节是一路侦察交回的原文，只去掉了运行信息。FINDINGS 是结论，EVIDENCE 是出处，GAPS 是没查清的。

### 4.1 shadcn 的注册表、命令行与官方 MCP

**FINDINGS**

截至 2026 年 12 月，以 [npm `latest`](https://registry.npmjs.org/shadcn/latest) 和 [GitHub 发布](https://github.com/shadcn-ui/ui/releases/tag/shadcn%404.23.1) 的 `shadcn@4.23.1`（2026-11-25）为基线。**公开 registry 就能接入官方 CLI 和本地 MCP，不必另部署一个 shadcn MCP 服务。** [官方接入文档](https://ui.shadcn.com/docs/registry/mcp)

1. **Schema。** `registry.json` 负责发现，条目 JSON 负责安装。搜索看 `name`、`title`、`description` 和类型；`docs` 是安装提示，不是搜索字段。文件落点、依赖和样式都有独立字段。[证据 1](#evidence)
2. **命名空间。** `components.json` 的 `registries` 把 `@name/item` 映射到 URL；可带 `headers`、`params` 和环境变量。官方目录可帮 CLI 解析已收录的命名空间，不是直链安装或自配 MCP 的前置条件。[证据 2](#evidence)
3. **MCP。** Claude Code、Cursor、Codex、VS Code 都启动本地 `stdio` 进程。锁定版有 7 个工具，可跨库搜索、看示例、生成安装命令，但不直接执行安装，也未注册 MCP prompts/resources。[证据 3](#evidence)
4. **CLI 与预设。** `build` 发布目录和条目，`search`/`list` 找条目，`view` 看 JSON，`add` 落盘。`create` 是 `init` 别名；预设码可分享，框架模板与 monorepo 由 CLI 脚手架处理。[证据 4](#evidence)
5. **AI 文档。** 官方同时提供 `llms.txt`、逐页 Markdown、`Copy Page`、聊天跳转和可装的 skill。文档页的 `Open in v0` 发提示词，组件页同名按钮传条目 JSON；两者不是同一个入口。[证据 5](#evidence)
6. **兼容边界。** 安装 URL 可带参数，但 MCP 发现靠目录响应。进程内缓存按完整 URL 和请求头区分，MCP 查询显式绕过该缓存。多文件可安装；Tailwind v4、跨库同名依赖和 monorepo 有公开落盘报告。[证据 6](#evidence)
7. **tweakcn。** 编辑器可复制 CSS，也可复制 CLI 命令；实际主题 JSON 用 `registry:style`，不是 `registry:theme`。内建预设命令带 `.json`，已保存主题命令不带后缀。[证据 7](#evidence)

**最值得抄的 3 点：** ① 同一套公开目录和条目 JSON 供 CLI、MCP 消费；② 像 tweakcn 一样给每个配置结果提供可直接安装的 URL 和 CSS 备选；③ 用 `llms.txt`、逐页 `.md`、`SKILL.md` 分别做导航、阅读和执行指引。[1、3、5、7](#evidence)
**它的 2 个坑：** ① 能安装不等于能发现，得单独验证 `registry.json`；② 能解析不等于能正确落盘，尤其要检查 Tailwind v4 的 `{style}`、跨库同名项和 monorepo 依赖归属。[3、6](#evidence)

**EVIDENCE**

1. **Schema。** [目录 schema](https://ui.shadcn.com/schema/registry.json) 定义 `name`、`homepage`、`include`、`items`、`pagination`；发布端须把 `include` 展开，[消费端会拒绝未展开的目录](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/registry/src/registry/api.ts)。[条目 schema](https://ui.shadcn.com/schema/registry-item.json) 的类型为 `registry:lib`、`registry:block`、`registry:component`、`registry:ui`、`registry:hook`、`registry:theme`、`registry:page`、`registry:file`、`registry:style`、`registry:base`、`registry:font`、`registry:item`。
   [字段文档](https://ui.shadcn.com/docs/registry/registry-item-json)：`files[].path/type/target/content` 描述源文件、类型、目标和内容；`registry:page`、`registry:file` 的文件须给 `target`，`~/` 指项目根，`@components/`、`@ui/`、`@lib/`、`@hooks/` 按项目别名解析。`dependencies`/`devDependencies` 是 npm 依赖，`registryDependencies` 支持内建名、命名空间、GitHub 地址和完整 URL；`cssVars`、`css`、`envVars` 分别写变量、CSS 规则、环境文件。`categories` 用于分类，`meta` 是自定义元数据；[静态搜索源码](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/registry/src/registry/search.ts) 只对 `name`、`title`、`description` 做模糊匹配，另按 `type` 过滤。
2. **命名空间与目录。** [配置](https://ui.shadcn.com/docs/registry/namespace) 如 `"@acme": "https://acme.com/r/{name}.json"`；对象格式支持 `url`、`headers`、`params`，`${VAR_NAME}` 可用于三者。[鉴权](https://ui.shadcn.com/docs/registry/authentication) 支持 Bearer、API key、查询参数；[加载器](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/registry/src/env-loader.ts) 依次读 `.env.local`、`.env.development.local`、`.env.development`、`.env`，不覆盖已有值。GitHub `owner/repo/item` 不必入目录；私库另走 `gh` 或 `GH_TOKEN` / `GITHUB_TOKEN`。[2026-06 公库](https://ui.shadcn.com/docs/changelog/2026-06-github-registries) · [2026-08 私库](https://ui.shadcn.com/docs/changelog/2026-08-private-github-registries)
   [官方目录](https://ui.shadcn.com/docs/directory) · [JSON 索引](https://ui.shadcn.com/r/registries.json) · [提交指南](https://ui.shadcn.com/docs/registry/registry-index)：须公开开源、schema 合规、目录扁平、索引内 `files` 不带 `content`；改 `apps/v4/registry/directory.json`，跑 `pnpm validate:registries` 后提 PR，合并即发布。命名空间文档说不会自动添加；但 [4.23.1 CLI 源码](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/shadcn/src/utils/registries.ts) 会从官方索引解析缺失命名空间，并在允许写入时持久化。
3. **MCP 安装。** [官方 Quick Start](https://ui.shadcn.com/docs/mcp) 的命令是 `npx shadcn@latest mcp init --client claude`、`npx shadcn@latest mcp init --client cursor`、`npx shadcn@latest mcp init --client codex`、`npx shadcn@latest mcp init --client vscode`。前者写 `.mcp.json` 后重启；Cursor 写 `.cursor/mcp.json` 后启用；VS Code 写 `.vscode/mcp.json` 后点 `Start`。Codex 分支不写配置，需在 `~/.codex/config.toml` 手动加：
   ```toml
   [mcp_servers.shadcn]
   command = "npx"
   args = ["shadcn@latest", "mcp"]
   ```
   [启动源码](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/shadcn/src/commands/mcp.ts) 也支持 `--client opencode`，写 `opencode.json`；`mcp init` 会加开发依赖，运行入口用 `serveStdio`，未见官方 HTTP/SSE 入口。条目目录须可通过同一命名空间请求到，例如 `/r/registry.json`。[作者文档](https://ui.shadcn.com/docs/registry/mcp)
   逐个工具见 [注册源码](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/shadcn/src/mcp/index.ts) 和[输出格式](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/shadcn/src/mcp/utils.ts)：
   - `get_project_registries`：列项目配置的注册表。
   - `list_items_in_registries`：跨库列条目，支持类型和分页。
   - `search_items_in_registries`：跨库按查询词找条目，返回可用的 `add` 命令。
   - `view_items_in_registries`：描述声称返回文件内容，实际只返回条目摘要、文件数和 npm 依赖；完整 JSON 用 [CLI `view`](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/shadcn/src/commands/view.ts)。
   - `get_item_examples_from_registries`：搜索示例并返回匹配条目的文件源码。
   - `get_add_command_for_items`：只生成命令。`get_audit_checklist`：只返回检查清单。
   列表和搜索可显式传多个 `registries`；省略时查项目已配的非内建库，并报告跳过的失败库。[共享搜索](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/registry/src/registry/search.ts)；工具描述提到 `init_project`，但[注册源码](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/shadcn/src/mcp/index.ts) 没有这个工具。
4. **发布与脚手架。** [CLI 文档](https://ui.shadcn.com/docs/cli.md) 与 [build 源码](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/shadcn/src/commands/build.ts)：`npx shadcn@latest build [registry] --output <path>` 默认读 `./registry.json`，产出 `./public/r/registry.json` 和各条目 JSON。`add`、`view` 可用条目 URL；[4.23.1 `search`/`list` 源码](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/shadcn/src/commands/search.ts) 支持命名空间、GitHub 源、目录 URL，以及 `--query`、`--type`、`--limit`、`--offset`、`--json`；目录参数可省略，文档帮助仍写成必填且漏列 `--type`、`--json`。
   [2025-12 `create`](https://ui.shadcn.com/docs/changelog/2025-12-shadcn-create) 生成 `init --preset <code> --template <template>`；[分享 URL](https://ui.shadcn.com/create?preset=a2r6bw) 使用版本前缀加 Base62，[编码源码](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/registry/src/preset/preset.ts) 中 `a` 是 v1，`b` 增加 `chartColor`、`fontHeading`。另有 [`/init` 显式查询参数](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/shadcn/src/preset/presets.ts)：`base`、`style`、`baseColor`、`theme`、`iconLibrary`、`font`、`rtl`、`menuAccent`、`menuColor`、`radius`，以及按条件附加的参数。
   [模板](https://ui.shadcn.com/docs/installation.md) 为 `next`、`vite`、`start`、`react-router`、`astro`；`laravel` 也是 CLI 选项，但[须先建 Laravel 应用](https://ui.shadcn.com/docs/installation/laravel.md)。[Monorepo](https://ui.shadcn.com/docs/monorepo) 用 `npx shadcn@latest init --monorepo`，从 `apps/web` 添加，CLI 按类型把文件分流到应用或 `packages/ui`。
5. **文档和规则。** 实际地址：[llms.txt](https://ui.shadcn.com/llms.txt)、[Button Markdown](https://ui.shadcn.com/docs/components/base/button.md)、[SKILL.md](https://raw.githubusercontent.com/shadcn-ui/ui/shadcn@4.23.1/skills/shadcn/SKILL.md)、[样式规则](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/skills/shadcn/rules/styling.md)。[按钮源码](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/apps/v4/components/docs-copy-page.tsx)：`Copy Page` 复制页面文本，`View as Markdown` 打开 `.md`，聊天跳转用 `https://v0.dev?q=…`、`https://chatgpt.com?q=…`、`https://claude.ai/new?q=…` 传含文档 URL 的提示词。[组件 Open in v0](https://ui.shadcn.com/docs/registry/open-in-v0) 用 `https://v0.dev/chat/api/open?url=[URL]`，不支持 `cssVars`、`css`、`envVars`、命名空间或高级鉴权。[Skill 安装页](https://ui.shadcn.com/docs/skills) 用 `pnpm dlx skills add shadcn/ui`，[Markdown 版](https://ui.shadcn.com/docs/skills.md) 用 `npx skills add shadcn/ui`；skill 通过 `shadcn info --json` 获取项目上下文。
6. **参数、缓存、落盘。** [URL 测试](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/registry/src/registry/builder.test.ts) 覆盖已有 query 与 `params` 合并。[动态搜索](https://ui.shadcn.com/docs/registry/dynamic-search.md) 自 `4.16.1` 转发 `q`、`type`、`limit`、`offset`；目录返回 `pagination` 才采用服务端结果，否则本地筛选。[API 文档](https://ui.shadcn.com/docs/registry/api-reference) 写按 URL 缓存至进程结束；[实现](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/registry/src/registry/fetcher.ts) 的键还含请求头哈希。[文件写入源码](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/registry/src/updaters/update-files.ts) 会对既有文件询问或跳过，CLI 可用 `add --dry-run` 预览。
   [#10496](https://github.com/shadcn-ui/ui/issues/10496)（2026-04，`4.5.0`）报告 Tailwind v4 把第三方 `{style}` 改成 `new-york-v4`，[4.23.1 仍有该分支](https://github.com/shadcn-ui/ui/blob/shadcn%404.23.1/packages/registry/src/get-config.ts)；[#8669](https://github.com/shadcn-ui/ui/issues/8669)（2025-10）报告 `cssVars` 写入额外基础样式；[#8092](https://github.com/shadcn-ui/ui/issues/8092) 的 `registry:lib` 子目录请求于 2026-05 关闭。[#12213](https://github.com/shadcn-ui/ui/issues/12213)（2026-10，`4.21.4`，评论复现于 `4.23.0`）报告应用文件的 npm 依赖只装到 `packages/ui`；[#12598](https://github.com/shadcn-ui/ui/issues/12598)（2026-11）报告跨库同名依赖排序覆盖变量或同目标文件。[多文件 `dashboard-01`](https://ui.shadcn.com/r/styles/base-nova/dashboard-01.json) 是向既有项目装页面、数据和组件的实例，不等同于新建整项目。
7. **tweakcn。** [公开目录](https://tweakcn.com/r/registry.json) · [实际主题响应](https://tweakcn.com/r/themes/modern-minimal.json) · [编辑器源码](https://github.com/jnsahaj/tweakcn/blob/main/components/editor/code-panel.tsx)：`npx shadcn@latest add https://tweakcn.com/r/themes/modern-minimal.json`；保存主题则生成 `https://tweakcn.com/r/themes/<id>`。[生成器](https://github.com/jnsahaj/tweakcn/blob/main/utils/registry/themes.ts) 输出 `registry:style`、`cssVars` 和 `css`，不靠组件文件交付。

**GAPS**

未查到通用 HTTP registry 的整项目文件数、总大小上限或 CDN 缓存时效承诺；[GitHub registry 的 5 MiB/源文件限制](https://ui.shadcn.com/docs/registry/github#limits) 不能外推。未查到四个客户端会仅凭站点 URL 或 `llms.txt` 自动配置 registry 的官方承诺。本次只联网读取公开资料和响应，未运行 CLI、启动 MCP、验证客户端按钮或复测 issue。

### 4.2 DESIGN.md 规范与分发生态（Google Stitch、getdesign.md、awesome-design-md）

**FINDINGS**

1. **规范。** Google Labs 的 Stitch 于 2026-03-18 介绍 `DESIGN.md`，04-21 开源草案。它是可对齐的参考规范，仍为 `alpha`，未查到跨厂商正式标准。最新 CLI `@google/design.md` 为 `0.4.0`（07-27）；该版用可选 YAML 文件头，`main` 另支持正文 YAML 块，并新增两节。两版章节和命令见 EVIDENCE。[发布公告](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/) · [开源公告](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/) · [发行版](https://github.com/google-labs-code/design.md/releases/tag/0.4.0) · [当前规范](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
2. **getdesign.md。** 站点地图两类路由去重为 **584 个 slug**，含按需定制页，不等于现成可下载数；`getdesign@0.6.26` 随包有 **86** 份。Stripe 页有 `Preview`、`Download DESIGN.md`；原命令 `npx getdesign@latest add stripe`。文件是公开网站的独立分析，非品牌官方；npm 包和公开仓库为 MIT。未查到人工/自动分工、官方 MCP、已发布 skill 或公开取件 API。[站点地图](https://getdesign.md/sitemap.xml) · [定制页](https://getdesign.md/design-md/aave) · [模板清单](https://unpkg.com/getdesign@0.6.26/templates/manifest.json) · [Stripe](https://getdesign.md/stripe/design-md) · [npm](https://registry.npmjs.org/getdesign/latest) · [skill 提案](https://github.com/VoltAgent/awesome-design-md/issues/90)
3. **VoltAgent。** **84 个品牌目录、约 13 万 stars**（12-02 API 快照 130,287）。README 列 `DESIGN.md`、`preview.html`、`preview-dark.html`；Stripe 实际只有 `DESIGN.md`、`README.md`。getdesign.md 自称仓库的网页前端，但两边收录不等量。[目录](https://api.github.com/repos/VoltAgent/awesome-design-md/contents/design-md) · [stars](https://api.github.com/repos/VoltAgent/awesome-design-md) · [README](https://github.com/VoltAgent/awesome-design-md#whats-inside-each-designmd) · [Stripe 目录](https://github.com/VoltAgent/awesome-design-md/tree/main/design-md/stripe) · [About](https://getdesign.md/about)
4. **Stitch。** 项目导出 ZIP 带 `DESIGN.md`；导入可走 `upload_design_md` → `create_design_system_from_design_md`。远程 MCP 用 API key 或 OAuth；Google Labs 仓库列 **16 个 skills**。安装及逐项清单见 EVIDENCE。[导出说明](https://www.md-design.io/learn/google-stitch-design-md#how-do-you-edit-export-and-import-a-designmd-in-stitch) · [导入 skill](https://github.com/google-labs-code/stitch-skills/tree/main/plugins/stitch-design/skills/manage-design-system) · [安装说明](https://github.com/google-labs-code/stitch-skills)
5. **自动读取。** 未查到这六款有根目录 `DESIGN.md` 专用自动加载。Claude Code：`CLAUDE.md` 写 `@DESIGN.md`；Cursor：`.cursor/rules` 或 `AGENTS.md` 指向它；Codex：`AGENTS.md` 指向它，也可配置 `project_doc_fallback_filenames`；v0：上传并启用 `Instructions`；Lovable：`Instructions` 或 `AGENTS.md`；Figma Make：上传 Markdown 到 `Guidelines`。[Claude](https://code.claude.com/docs/en/memory#import-additional-files) · [Cursor](https://cursor.com/blog/agent-best-practices) · [Codex](https://developers.openai.com/codex/guides/agents-md) · [v0 上传](https://v0.app/docs/screenshots) · [v0 Instructions](https://v0.app/docs/instructions) · [Lovable Instructions](https://docs.lovable.dev/features/knowledge) · [Lovable 文件规则](https://docs.lovable.dev/features/memory#rules-in-your-project-files) · [Figma](https://help.figma.com/hc/en-us/articles/33665861260823-Add-guidelines-to-Figma-Make)
6. **相邻规范。** `AGENTS.md` 管项目指令；DTCG `2025.10`（2025-10-28）用 JSON 的 `$value`、`$type` 交换令牌，是社区组规范，不是 W3C 正式标准。`DESIGN.md` + `tokens.json` 有官方导出和实际案例，未查到普及率。[AGENTS.md](https://agents.md/) · [DTCG](https://www.designtokens.org/tr/2025.10/format/) · [导出](https://github.com/google-labs-code/design.md#export) · [双文件案例](https://github.com/conorluddy/tokextract)
7. **局限。** 文档能描述组件，不能交付组件实现、页面状态或交互。Atlassian 登录页实验中，只给 `DESIGN.md` 比其 MCP 多耗约 92% token，也更容易重造组件；这是单团队实验。读到规则不等于执行规则。[Atlassian 实验](https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice) · [Claude 官方说明](https://code.claude.com/docs/en/memory#write-effective-instructions)

**最值得抄的 3 点**
- 按 `0.4.0` 输出 YAML 令牌和 Markdown 理由，同源生成 CSS，发布前跑 `lint`。[CLI](https://github.com/google-labs-code/design.md/tree/0.4.0)
- 同页提供可视预览、原文下载和复制命令。[Stripe 示例](https://getdesign.md/stripe/design-md)
- 按工具给显式接入指令，不承诺放在根目录就生效。[Claude](https://code.claude.com/docs/en/memory#import-additional-files) · [Codex](https://developers.openai.com/codex/guides/agents-md)

**这条路的 2 个坑**
- 把 `main` 新语法当成已发布 CLI 的兼容能力。[两版规范：发行版](https://github.com/google-labs-code/design.md/blob/0.4.0/docs/spec.md) · [main](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- 把设计说明当作组件库或约束检查；生产项目仍需指向真实组件并校验产物。[Atlassian 实验](https://www.atlassian.com/blog/how-we-build/atlassians-design-md-is-here-what-we-learned-testing-portable-design-context-in-practice)

**EVIDENCE**

- **1｜章节与令牌。** `0.4.0` 按 `##` 排序，可省略：`Overview` → `Colors` → `Typography` → `Layout` → `Elevation & Depth` → `Shapes` → `Components` → `Do's and Don'ts`。`main` 在 `Shapes` 后加 `Motion & Micro-interaction`、`Voice & Content Strategy`。文件头由 `---` 包围；字段如 `colors`、`typography`、`rounded`、`spacing`、`components`，引用如 `{colors.primary}`。[0.4.0](https://github.com/google-labs-code/design.md/blob/0.4.0/docs/spec.md#section-order) · [main](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)
- **1｜CLI 原文。** `npx @google/design.md lint DESIGN.md` 校验结构、引用与对比度；`npx @google/design.md diff DESIGN.md DESIGN-v2.md` 比较令牌和正文；`npx @google/design.md export --format json-tailwind DESIGN.md > tailwind.theme.json` 输出 Tailwind v3 配置；`npx @google/design.md export --format css-tailwind DESIGN.md > theme.css` 输出 Tailwind v4 `@theme`；`npx @google/design.md export --format dtcg DESIGN.md > tokens.json` 输出 DTCG JSON。[CLI README](https://github.com/google-labs-code/design.md#cli)
- **2｜网站章节与分发。** Stripe 随包原文：`Overview`、`Colors`、`Typography`、`Layout`、`Elevation & Depth`、`Shapes`、`Components`、`Do's and Don'ts`、`Responsive Behavior`、`Iteration Guide`。README 通用命令：`npx getdesign list`、`npx getdesign add <slug>`、`npm install -g getdesign`。安装读取本地模板；源码中的 `https://getdesign.md/api/cli/downloads` 是遥测，不是取件 API。MIT 不授予品牌标识权。[Stripe 原文](https://unpkg.com/getdesign@0.6.26/templates/stripe.md) · [CLI README](https://unpkg.com/getdesign@0.6.26/README.md) · [CLI 源码](https://unpkg.com/getdesign@0.6.26/src/cli.mjs) · [仓库授权声明](https://github.com/VoltAgent/awesome-design-md#license)
- **4｜安装。** 在 Stitch 的 `Settings → API Keys` 取 key，远程地址 `https://stitch.googleapis.com/mcp`，请求头 `X-Goog-Api-Key`。Claude Code 原命令：`claude mcp add --transport http stitch https://stitch.googleapis.com/mcp --header "X-Goog-Api-Key: YOUR_STITCH_API_KEY" --scope user`。Skills：`npx skills add google-labs-code/stitch-skills` 或 `npx plugins add google-labs-code/stitch-skills`。另有本地 MCP：`npm install -g @google/stitch`、`stitch mcp install`，服务命令 `stitch mcp start`；与远程不是同一套工具。[远程与 skills](https://github.com/google-labs-code/stitch-skills#prerequisites) · [本地 CLI 0.13.0](https://unpkg.com/@google/stitch@0.13.0/README.md)
- **4｜远程 MCP：官方参考列 14 项，11-27 第三方实测列 18 项。** 项目：`create_project` 建项目；`get_project` 取项目；`list_projects` 列项目。屏幕：`list_screens` 列屏幕；`get_screen` 取屏幕及导出链接。生成：`generate_screen_from_text` 按提示生成；`edit_screens` 编辑屏幕；`generate_variants` 生成变体。设计系统：`create_design_system` 新建；`update_design_system` 更新；`list_design_systems` 列出；`apply_design_system` 应用到屏幕；`upload_design_md` 上传文档；`create_design_system_from_design_md` 从上传文档建系统。实测另有 `update_project` 更新项目、`delete_project` 删除项目、`update_screen` 更新屏幕、`download_file` 下载 HTML 或截图。[官方参考入口](https://stitch.google.com/docs/mcp/reference/) · [11-27 实测](https://drydock.si/guides/stitch-mcp-server#all-18-stitch-mcp-tools)
- **4｜本地 MCP 7 项。** `stitch_find` 搜资源；`stitch_get` 取资源；`stitch_create` 建资源；`stitch_edit` 改资源；`stitch_delete` 删资源；`stitch_generate` 生成内容；`stitch_url` 生成画布链接。[本地实测](https://drydock.si/guides/stitch-mcp-server)
- **4｜Skills 16 项。** `stitch-design`：`stitch::code-to-design` 把前端迁入 Stitch；`stitch::generate-design` 生成、编辑屏幕或做变体；`stitch::manage-design-system` 上传文档、应用主题；`stitch::extract-design-md` 从源码提取规范；`stitch::extract-static-html` 提取独立 HTML；`stitch::upload-to-stitch` 上传本地素材。[仓库清单](https://github.com/google-labs-code/stitch-skills#design-stitch-design)
- **4｜Skills 续。** `stitch-build`：`stitch::react-components` 转 React 组件；`stitch::react-native` 转 React Native；`remotion` 做演示视频；`shadcn-ui` 指导组件集成；`react-vite-dashboard` 转 React + Vite 仪表板。`stitch-utilities`：`design-md` 从 Stitch 项目写规范；`enhance-prompt` 优化提示词；`site-md` 生成 `SITE.md`；`stitch-loop` 生成并验证多页站点；`taste-design` 生成带严格视觉约束的规范。11-02 转述的产品文档为 13 项；以仓库当前 16 项为准。仓库也声明它不是 Google 正式支持的产品。[Build](https://github.com/google-labs-code/stitch-skills#build-stitch-build) · [Utilities](https://github.com/google-labs-code/stitch-skills#utilities-stitch-utilities) · [11-02 文档转述](https://www.md-design.io/learn/google-stitch-design-md)
- **5｜Claude Code 口径冲突。** 9 月二手资料称会自动发现 `DESIGN.md`；官方只列项目指令入口和 `@path/to/import`，并注明 v2.1.277 起在特定条件下可回退读 `AGENTS.md`。因此不把「自动发现」写进接入说明。[二手说法](https://velofy.co/design-engineering/getdesign-md/) · [Claude 官方](https://code.claude.com/docs/en/memory#agents-md)

**GAPS**

- 未查到 getdesign.md 全站可立即下载的精确数量、逐条生产方式，或私有定制文件的通用授权条款；584 是路由去重数，不是可下载文件数。[站点地图](https://getdesign.md/sitemap.xml) · [About](https://getdesign.md/about)
- 未登录验证 Stitch 当前网页的导入按钮路径，也未重新实调 MCP；远程 18 项是 11-27 第三方快照。未对六款工具做运行时自动加载测试，也未查到双文件用法的采用率。[MCP 实测](https://drydock.si/guides/stitch-mcp-server) · [双文件案例](https://github.com/conorluddy/tokextract)

### 4.3 Context7

**FINDINGS**

截至 **2026-12-02**；本地 MCP 最新查到 **v4.9.2（12-01）**。[发布记录](https://github.com/upstash/context7/releases/tag/@upstash%2Fcontext7-mcp@4.9.2)

1. **接入。** 远程 HTTP：`https://mcp.context7.com/mcp`；OAuth：`https://mcp.context7.com/mcp/oauth`；本地 stdio：`npx -y @upstash/context7-mcp`。官方安装页有 **46 个折叠项**，剔除运行环境、安装中介和通用打包说明后，按 **40 个客户端**计。四个指定客户端的按钮、深链和命令见下表。[安装清单](https://context7.com/docs/resources/all-clients.md)
2. **工具与体积。** 匿名 `tools/list` 实测两个：`resolve-library-id` 用 `libraryName`＋`query` 找库；`query-docs` 用 `libraryId`＋`query` 取文档和示例。已知 ID 可跳过第一步。`language` 可选，只影响排序；`version` 可选，省略查最新，缺版本时回退。用 `query` 限定单一主题；没有 `tokens`、`topic` 或分页参数。每个工具每题最多调用 3 次是提示语，不是响应上限。[工具契约](https://context7.com/docs/resources/all-clients#mcp-tools) [v2 移除旧参数](https://github.com/upstash/context7/releases/tag/@upstash%2Fcontext7-mcp@2.0.0)。实验工具 `submit-docs-feedback` 默认关闭；`get-upgrade-guide` 和源码搜索目前暂停。[实验工具](https://context7.com/docs/howto/experimental-tools)
3. **账号与额度。** 手配 `/mcp`、CLI 查文档和 REST 查询可免登录；安装向导默认走 OAuth。API Key 提高额度并应用账号策略。匿名按 IP 限流，实测两个 REST 路由均报额度 **200**、重置于 **2027-01-01 UTC**，不是官方通用承诺。Free **1,000 次/月**，用完后每天补 **20 次**；Pro **$10/席/月**，含 **2,000 次/席/月**，超额 **$5/千次**。Enterprise 定制价，文档列 **2,000 次/席/月**，价目页列 **Custom**。REST 限流回 `429`、`rate_limit_exceeded`、`Retry-After` 和 `RateLimit-*`；MCP 转述错误文本。[CLI](https://context7.com/docs/clients/cli#when-is-authentication-required) [按 IP](https://context7.com/guides/build-a-nextjs-ai-sdk-agent-that-reads-the-docs-for-your-installed-versions) [方案文档](https://context7.com/docs/plans-pricing) [价目页](https://context7.com/plans) [错误契约](https://context7.com/docs/api-guide#rate-limits) [MCP 源码](https://github.com/upstash/context7/blob/%40upstash/context7-mcp%404.9.2/packages/mcp/src/lib/api.ts#L60)
4. **内容。** 登录后可提交公开仓库、网站、`llms.txt` 或 OpenAPI。认领时在仓库根目录或网站基址下放 `context7.json`，校验 `url`、`public_key`；还能设置扫描范围和旧版本。展示 `Trust Score`（0–10）、`Benchmark Score`（0–100）、版本、片段数、更新时间及认证徽章；MCP 把信誉显示为 `Source Reputation` 等级。[提交](https://context7.com/docs/api-guide#api-methods) [认领](https://context7.com/docs/howto/claiming-libraries) [指标](https://context7.com/docs/api-reference/search/search-for-libraries) [认证](https://context7.com/docs/howto/verification)
5. **MCP 外。** CLI 有 `ctx7 library`、`ctx7 docs`、`ctx7 search`，可配 `find-docs` skill。REST 有两步 Context API 和一步 Search API；另有可控 `tokens` 的网页读取接口。规则原文见下。[CLI](https://context7.com/docs/clients/cli) [HTTP API](https://context7.com/docs/api-guide) [规则](https://github.com/upstash/context7#add-a-rule)
6. **网站引导。** 首页并列 `Copy prompt`、`Install`、`Get API Key`；文档从快速安装分流到客户端、API 和排障。`Try Live` 通往在线聊天；公开库页可按主题预览，Next.js 页的 `Tokens` 默认 **10,000**，不是 MCP 默认值。[首页](https://context7.com/) [安装](https://context7.com/docs/installation) [在线聊天](https://context7.com/chat) [库页](https://context7.com/vercel/next.js)
7. **社区反馈。** 11-24 有用户报告 `tools/list` 工具定义约耗 1,304 tokens；12-01 有用户报告本地函数被标成 HTTP POST。9 月 Claude Code 插件空 `Authorization` 头引发的 `401`，维护者已标修复。[#3926](https://github.com/upstash/context7/issues/3926) [#3992](https://github.com/upstash/context7/issues/3992) [#3167](https://github.com/upstash/context7/issues/3167)

**最值得抄的 3 点**
- 把免登录 URL 和登录安装向导并列，不让用户误以为必须注册。[安装页](https://context7.com/docs/installation)
- 首屏给可复制提示语，常用客户端给深链，其余给配置。[首页](https://context7.com/) [客户端清单](https://context7.com/docs/resources/all-clients.md)
- 做公开资产预览，取回前就能看主题、版本和体积。[库页](https://context7.com/vercel/next.js)

**它的 2 个坑**
- MCP 调用者不能设返回 token 硬上限；工具描述本身也占上下文。[工具契约](https://context7.com/docs/resources/all-clients#mcp-tools) [#3926](https://github.com/upstash/context7/issues/3926)
- 索引不是实时源；缺指定版本会回退，生成的内容也可能出错。[刷新机制](https://context7.com/docs/library-updates) [版本规则](https://context7.com/docs/api-reference/context/get-documentation-context) [#3992](https://github.com/upstash/context7/issues/3992)

**EVIDENCE**

| 客户端 | 官方写法 |
|---|---|
| Claude Code | `npx ctx7 setup --claude`；`/plugin install context7@claude-plugins-official`；[Add to Claude](https://claude.ai/directory/37153cd7-b17c-470e-8b46-007e2859e0f3)。[安装文档](https://context7.com/docs/installation#install-for-your-agent) |
| Cursor | `npx ctx7 setup --cursor`；[Add to Cursor](https://cursor.com/marketplace/upstash/context7) 走登录；深链可直接装[匿名远程](https://cursor.com/en/install-mcp?name=context7&config=eyJ1cmwiOiJodHRwczovL21jcC5jb250ZXh0Ny5jb20vbWNwIn0%3D)或[本地 stdio](https://cursor.com/en/install-mcp?name=context7&config=eyJjb21tYW5kIjoibnB4IC15IEB1cHN0YXNoL2NvbnRleHQ3LW1jcCJ9)。[客户端清单](https://context7.com/docs/resources/all-clients.md) |
| VS Code | [扩展](https://marketplace.visualstudio.com/items?itemName=Upstash.context7-mcp)自动注册远程服务；[Stable 深链](https://insiders.vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%7B%22name%22%3A%22context7%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22%40upstash%2Fcontext7-mcp%40latest%22%5D%7D)和 [Insiders 深链](https://insiders.vscode.dev/redirect?url=vscode-insiders%3Amcp%2Finstall%3F%7B%22name%22%3A%22context7%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22%40upstash%2Fcontext7-mcp%40latest%22%5D%7D)装本地包。[客户端清单](https://context7.com/docs/resources/all-clients.md) |
| Codex | `npx ctx7 setup --codex`；或依次运行 `codex plugin marketplace add upstash/context7`、`codex plugin add context7@context7-marketplace`。手配 OAuth：`codex mcp add context7 --url https://mcp.context7.com/mcp/oauth`。[官方指南，11-03](https://context7.com/guides/codex-mcp-setup) |

- **计数口径：** 46 项中排除 `Using Bun or Deno`、`Using Docker`、`Windows`、`Desktop Extension`、`Smithery`、`Docker MCP Toolkit`。同页也有 [Kiro 深链](https://kiro.dev/launch/mcp/add?name=context7&config=%7B%22url%22%3A%22https%3A%2F%2Fmcp.context7.com%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)；README 只概称 `30+ clients`。[安装清单](https://context7.com/docs/resources/all-clients.md) [README](https://github.com/upstash/context7#more-documentation)
- **HTTP 体积：** `GET /api/v2/libs/search` → `GET /api/v2/context`；`GET /api/v3/search` 一次查最多 4 个库，10 月指南写基础结果最多 8 条，当前契约另列 `context=broad` 可多返回约 3,500 tokens，部分问题会自动扩展，默认 `type=txt`。`GET /api/v3/fetch` 的 `tokens` 范围 100–10,000；有 `query` 默认 1,000，无 `query` 默认 5,000，并用 `offset`／`nextOffset` 续读。[API 清单](https://context7.com/docs/api-guide#api-methods) [10 月指南](https://context7.com/guides/vercel-ai-sdk-documentation-search) [当前 Search 契约](https://context7.com/docs/api-reference/search/search-documentation-in-one-request) [Fetch 参数](https://context7.com/docs/search-api#read-a-page-you-already-have)
- **匿名实测：** [Context 请求](https://context7.com/api/v2/context?libraryId=%2Fvercel%2Fnext.js&query=middleware&type=json)和 [Search 请求](https://context7.com/api/v3/search?query=How+do+I+configure+Next.js+middleware%3F&library=next.js&type=json)均为 `200 OK`、`Context7-Quota-Tier: anonymous`。官方 [API Guide](https://context7.com/docs/api-guide) 开头写每次带 Key，同页限流章节却明确列出无 Key 模式。客户端文档另区分分钟限流和月额度。[额度错误说明](https://context7.com/docs/resources/all-clients.md)
- **首页复制原文：** `Read https://context7.com/get-started.md and set up Context7`。[安装文档](https://context7.com/docs/installation#ask-your-agent)
- **规则原文：** [README](https://github.com/upstash/context7#add-a-rule)

```text
Always use Context7 when I need library/API documentation, code generation, setup or configuration steps without me having to explicitly ask.
```

**GAPS**

- 未查到官方承诺的匿名额度、各档分钟限流数字，或 `query-docs` 的服务端默认 token／片段上限。未主动打满额度；`429` 依据文档和源码。
- 已确认 `Try Live` 页面可免登录打开；未验证提交聊天问题时是否要求登录。未实际安装客户端。

### 4.4 MCP 最新规范、客户端支持与收录渠道

**FINDINGS**

截至 2026 年 12 月**
1. **逐版变化。** [`2025-03-26`](https://modelcontextprotocol.io/specification/2025-03-26/changelog) 引入 Streamable HTTP、OAuth 2.1、批处理、工具注解；[`2025-06-18`](https://modelcontextprotocol.io/specification/2025-06-18/changelog) 删除批处理，加入结构化输出、资源链接、elicitation、OAuth 资源服务器发现及 HTTP 版本头；[`2025-11-25`](https://modelcontextprotocol.io/specification/2025-11-25/changelog) 加入 OIDC Discovery、图标、OAuth Client ID Metadata Documents、实验 Tasks；[现行 `2026-07-28`](https://modelcontextprotocol.io/specification/versioning) 移除握手和协议会话，加入 MRTR、缓存字段和路由头，Tasks 移为扩展，授权规则收紧。[新版变更](https://modelcontextprotocol.io/specification/2026-07-28/changelog)
2. **远程服务。** 保留单次 JSON 应答：新版单一 POST 即可，无须 GET/SSE。必做 `server/discover`；每请求校验 `_meta["io.modelcontextprotocol/protocolVersion"]`、`MCP-Protocol-Version`、`Mcp-Method`，指定方法还需 `Mcp-Name`。头不符或版本不支持返 400，未知方法返 404 / `-32601`，非法 `Origin` 返 403。发现和列表结果带 `ttlMs`、`cacheScope`。授权可选，传输仍建议认证。兼容旧端要保留 `initialize`，不必分配 `MCP-Session-Id`；旧 Streamable HTTP 的 GET 可返 405，更早的 HTTP+SSE 是另一套传输。[传输](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) · [兼容](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning) · [旧传输](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) · [授权](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)
3. **客户端矩阵。** `?`＝未查到；通用资源不含 Apps 专用 UI，功能支持不等于支持新版协议。

| 客户端 | Tools | Resources | Prompts | `structuredContent` | MCP Apps |
|---|---|---|---|---|---|
| [Claude Code](https://code.claude.com/docs/en/mcp) | 是 | `@`，非 `-p` | 是 | [实测：成功时进模型](https://prata0x.com/ai-ops/claude-code-mcp-tool-result-shapes/) | ? |
| [Claude 桌面／网页](https://claude.com/docs/connectors/building/mcp-apps/getting-started) | 是 | ? | ? | ? | 是，部分功能受限 |
| [ChatGPT](https://developers.openai.com/plugins/build/mcp-server) | 是 | ? | ? | 模型可读 | [是](https://developers.openai.com/plugins/build/chatgpt-ui) |
| [Cursor／Grok Build](https://cursor.com/docs/mcp) | 是 | 是 | 是 | ? | 是 |
| [VS Code Copilot](https://code.visualstudio.com/api/extension-guides/ai/mcp) | 是 | 通用浏览限旧 Local | Copilot 会话无旧选择器 | [已修复 Apps UI 透传](https://github.com/microsoft/vscode/issues/340165)；模型侧 ? | 实验 |
| [Codex CLI](https://developers.openai.com/codex/mcp) | 是 | [可列、可读](https://github.com/openai/codex/tree/main/codex-rs/core/src/tools/handlers/mcp_resource) | ? | [维护者确认会消费](https://github.com/openai/codex/issues/9251) | ? |
| [Windsurf／Devin](https://docs.devin.ai/desktop/devin-desktop-faq) | 是 | ? | [Devin CLI 有](https://docs.devin.ai/cli/extensibility/mcp/overview#prompts-as-slash-commands) | ? | ? |
| [Gemini CLI](https://geminicli.com/docs/tools/mcp-server/) | 是 | 是 | 是 | [常规路径读 `content`](https://github.com/google-gemini/gemini-cli/blob/main/packages/core/src/tools/mcp-tool.ts) | ? |

4. **分发。** [官方 Registry](https://raw.githubusercontent.com/modelcontextprotocol/registry/main/docs/modelcontextprotocol-io/quickstart.mdx) 只存元数据：`server.json` 填 `remotes`，可省 `packages`；`mcp-publisher init` → 命名空间认证 → `mcp-publisher publish`。[GitHub](https://github.com/github/github-mcp-server/discussions/1257) 可再申请人工收录；[Glama](https://glama.ai/mcp/faq) 每小时同步，也收纯 HTTPS 端点。[Claude](https://claude.com/docs/connectors/building/submission) 收匿名公共数据，要求 HTTPS、工具标题和适用注解。[OpenAI Plugins](https://developers.openai.com/plugins/deploy/submission) 需 ZIP、身份及域验证、扫描和审核；匿名工具声明 [`noauth`](https://developers.openai.com/plugins/build/auth)。[Cursor Marketplace](https://cursor.com/marketplace/publish) 与社区 [cursor.directory](https://cursor.directory) 分开。[Smithery](https://smithery.ai/future) 10 月 31 日关闭代理和托管身份，保留精选直连目录。
5. **域名发现。** [SEP-2127](https://modelcontextprotocol.io/seps/2127-mcp-server-cards) 10 月 6 日[合并](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2127)，状态 `Final`；[扩展总览](https://modelcontextprotocol.io/extensions) 仍标 `Beta`，[仓库](https://github.com/modelcontextprotocol/ext-server-card) 标 `Experimental`。可选的 `/.well-known/ai-catalog.json` 用 `application/mcp-server-card+json` 条目的 `url` 或 `data`，取代旧提案的 `/.well-known/mcp.json`；不替代核心 `server/discover`。[发现规范](https://raw.githubusercontent.com/modelcontextprotocol/ext-server-card/main/docs/discovery.md)
6. **工具与按需加载。** 先保留 6 个：按任务命名，描述写清何时用、输入和上限；先搜摘要和 ID，再按版本取章节或源码片段。列表用 `cursor`／`nextCursor`，正文另设分页。用 `outputSchema`、紧凑 `structuredContent` 和等价文本回退；执行失败用 `isError`。优先用客户端 Tool Search；代码执行是可选优化，不必为此暴露通用执行器。[工具](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) · [分页](https://modelcontextprotocol.io/specification/2026-07-28/server/utilities/pagination) · [Anthropic](https://www.anthropic.com/engineering/code-execution-with-mcp) · [OpenAI 审核](https://developers.openai.com/plugins/plugin-guidelines#6.2)
7. **防护。** 把文档、源码和注释当不可信数据，不当指令；只读注解不代替权限。按 IP、全局并发和工具成本限额，限制请求、耗时和响应大小，超限用 `429`／`Retry-After`。服务端只接收目录 ID，不代取任意 URL；必须出网时固定允许目标、禁自动跳转、校验实际连接的 IPv4/IPv6 并限制出口。MCP 的 OAuth 发现 SSRF 是另一条风险面。[提示注入](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) · [限流](https://www.rfc-editor.org/rfc/rfc6585#section-4) · [SSRF](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html) · [MCP 安全](https://modelcontextprotocol.io/specification/2026-07-28/basic/security_best_practices)

**EVIDENCE**

安装与投稿入口**
- [Claude](https://claude.com/docs/connectors/building/directory-vs-custom)：投稿 `https://claude.ai/directory/manage`；目录 `https://claude.ai/directory/connectors/SLUG`；直装 `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=NAME&connectorUrl=ENCODED_URL`。端点免登录不等于客户端免登录。
- [Cursor](https://cursor.com/docs/context/mcp/install-links)：`cursor://anysphere.cursor-deeplink/mcp/install?name=$NAME&config=$BASE64_ENCODED_CONFIG`，配置 JSON → Base64 → URL 编码。
- [VS Code](https://code.visualstudio.com/api/extension-guides/ai/mcp#create-an-mcp-installation-or-lookup-url)：`vscode:mcp/install?{json-configuration}` 或 `vscode-insiders:mcp/install?{json-configuration}`，JSON 做 URL 编码；`vscode:mcp/by-name/<registry-server-name>` 查活动图库，`vscode:mcp/<https-server-url-without-scheme>` 指图库元数据，不是 `/mcp` 端点。
- OpenAI：[`https://platform.openai.com/plugins`](https://developers.openai.com/plugins/deploy/submission) 投稿；[`https://chatgpt.com/plugins`](https://developers.openai.com/plugins/deploy/connect-chatgpt) 可直接添加自定义端点。Glama：[Add Server → Hosted endpoint](https://glama.ai/mcp/faq#faq-submit-mcp-connector)。

**GAPS**

未实测各客户端的 `2026-07-28` 握手与回退；矩阵 `?` 不代表不支持。未查到 Server Card 的主流客户端自动发现覆盖率、Smithery 新投稿入口、Cursor 社区目录完整条件，或 OpenAI／Glama／Smithery 通用的端点预填深链。Windsurf 更名由[官方 FAQ](https://docs.devin.ai/desktop/devin-desktop-faq)确认，Cascade 移除日期未从官方变更记录核实。

**对一个公开只读服务，最该补的 5 件事**
1. 同一 HTTPS 端点支持新版请求与旧 `initialize`，先不做 SSE。
2. 给 6 个工具补标题、只读注解、输出 schema 和等价文本回退。
3. 改成「搜摘要 → 按 ID 和版本取片段」，限制单次返回量。
4. 校验 `Origin`，加限流与执行预算，不开放任意 URL 代取。
5. 先发官方 Registry 和直装链接，再投平台目录；Server Card 和 Apps 后置。

### 4.5 技能包与规则包的分发方式

**FINDINGS**

截至 2026 年 12 月，建议先用公开仓库分发 `SKILL.md`；需要把规则或 MCP 一起装时，再发客户端插件。网站发布新版不等于用户本机自动更新。[Vercel CLI](https://github.com/vercel-labs/skills/blob/v1.9.1/docs/commands.md) · [Claude 插件发布](https://code.claude.com/docs/en/plugins/publish)

**1. 开放规范与读取目录**
Anthropic 于 2025 年 12 月开放 Agent Skills，2026-10-22 捐给 AAIF。技能目录必须有 `SKILL.md`，YAML 必填 `name`（≤64 字符）、`description`（≤1024）；可选 `license`、`compatibility`、`metadata`、实验性 `allowed-tools`，可附 `scripts/`、`references/`、`assets/`。[公告](https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation) · [规范](https://agentskills.io/specification)

| 客户端 | 项目级 | 用户级／其他 |
|---|---|---|
| Claude Code | `.claude/skills/` | `~/.claude/skills/`；受管目录、`--add-dir` 内同路径、`<plugin>/skills/`。[文档](https://code.claude.com/docs/en/skills) |
| Codex | 从 CWD 到仓库根逐层查 `.agents/skills` | `$HOME/.agents/skills`、`/etc/codex/skills`、内置。[文档](https://developers.openai.com/codex/skills) |
| Cursor / Grok Build 桌面 | `.agents/skills/`、`.cursor/skills/` | `~/.agents/skills/`、`~/.cursor/skills/`。[文档](https://cursor.com/docs/skills) · [2026-11-30 更名](https://grok.com/news/cursor-is-now-grok-build) |
| Grok Build Terminal UI | `./.grok/skills/`、插件、`[skills] paths` | `~/.grok/skills/`、`~/.agents/skills/`。[文档](https://cursor.com/docs/skills#where-each-surface-looks-for-skills) |
| GitHub Copilot CLI | `.github/skills`、`.claude/skills`、`.agents/skills` | `~/.copilot/skills`、`~/.agents/skills`；[CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/create-skills) 与 [VS Code](https://code.visualstudio.com/docs/agents/reference/agent-skills-reference) 分开看。 |
| Gemini CLI | `.gemini/skills/`、`.agents/skills/` | `~/.gemini/skills/`、`~/.agents/skills/`；同层后者优先。[文档](https://geminicli.com/docs/cli/skills/) |
| Windsurf → Devin Desktop / CLI | `.devin/skills/`、`.windsurf/skills/`、`.agents/skills/`、`.kiro/skills/` | `~/.config/devin/skills/`、`~/.codeium/<channel>/skills/`、`~/.agents/skills/`、`~/.kiro/skills/`。[目录](https://docs.devin.ai/cli/extensibility/skills/overview) · [更名](https://devin.ai/blog/windsurf-is-now-devin-desktop) |

**2. Vercel 与网站发现**
`skills` v1.9.1：仓库放 `skills/<name>/SKILL.md`，用 `npx skills add vercel-labs/agent-skills`；默认项目，`-g` 全局，`-a` 选客户端，`npx skills find [query]` 搜索。[版本](https://github.com/vercel-labs/skills/releases/tag/v1.9.1) · [目录](https://github.com/vercel-labs/skills/blob/v1.9.1/docs/creating-skills.md) · [命令](https://github.com/vercel-labs/skills/blob/v1.9.1/docs/commands.md)
skills.sh 按 CLI 匿名安装量自动收录、排名；Packs 发布者需登录，安装者不用。`DISABLE_TELEMETRY` 或 `DO_NOT_TRACK` 可关闭遥测。[FAQ](https://skills.sh/docs/faq) · [源码](https://github.com/vercel-labs/skills/blob/v1.9.1/src/telemetry.ts)
自托管可用 `npx skills add https://example.com`。发现草案 v0.2.0（2026-03-12）的 `/.well-known/agent-skills/index.json` 含 `$schema`、`skills`；条目含 `name`、`description`、`type`（`skill-md`／`archive`）、`url`、SHA-256 `digest`。CLI 也兼容旧 `/.well-known/skills/index.json` 与 `files`。[草案](https://github.com/cloudflare/agent-skills-discovery-rfc) · [实现](https://github.com/vercel-labs/skills/blob/v1.9.1/src/providers/wellknown.ts)

**3. Claude Code 市场**
`.claude-plugin/marketplace.json` 必填 `name`、`owner`、`plugins`；条目必填 `name`、`source`。插件用 `.claude-plugin/plugin.json`，可装 `skills/`、`commands/`、`agents/`、`hooks/hooks.json`、`.mcp.json`。[市场](https://code.claude.com/docs/en/plugins/marketplace-reference) · [组件](https://code.claude.com/docs/en/plugins/components)
自建市场可一行装：`claude plugin install deploy-helper --marketplace your-org/plugins`（≥v2.1.292）。`claude.ai/directory/manage` 是 Anthropic 目录投稿入口，不接收 `claude-plugins-official` 投稿；后者官方指向合作联系人。[安装](https://code.claude.com/docs/en/discover-plugins) · [发布](https://code.claude.com/docs/en/plugins/publish)

**4. 规则与其他安装方式**
- **Cursor**：桌面读 `.cursor/rules/*.mdc`（`description`、`globs`、`alwaysApply`），Terminal UI 不读 `.mdc`；两端都读 `AGENTS.md`。`https://cursor.com/link/rule` 用 `name`、`text`，用户确认后添加；批量用插件市场。[规则](https://cursor.com/docs/rules) · [深链](https://cursor.com/docs/reference/deeplinks) · [市场](https://cursor.com/marketplace)
- **Codex**：`AGENTS.md` 从全局、仓库根合并到 CWD，同层优先 `AGENTS.override.md`，默认 32 KiB；`$skill-installer linear` 装技能，`codex plugin marketplace add owner/repo` 加市场，不是安装插件。[规则](https://developers.openai.com/codex/guides/agents-md) · [技能](https://developers.openai.com/codex/skills) · [插件](https://developers.openai.com/plugins/build/plugins)
- **Devin / Gemini**：Devin 首选 `.devin/rules/*.md`，兼容 `.windsurf/rules/*.md`，可用 `devin plugins install acme/review-tools`。Gemini 用 `GEMINI.md` 和 `gemini extensions install https://github.com/gemini-cli-extensions/workspace`。[Devin 规则](https://docs.devin.ai/cli/extensibility/rules) · [Devin 安装](https://docs.devin.ai/cli/extensibility/plugins) · [Gemini 规则](https://geminicli.com/docs/cli/gemini-md/) · [Gemini 安装](https://geminicli.com/docs/extensions/)
- **Copilot / VS Code**：Copilot CLI 用 `/plugin install SOURCE`；VS Code 的 Copilot harness 读 `.github/copilot-instructions.md`、`AGENTS.md`、带 `applyTo` 的 `.instructions.md`。`.prompt.md` 只在旧 Local harness 运行，计划 2027 年 2 月移除。[CLI](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference) · [规则](https://code.visualstudio.com/docs/agents/reference/custom-instructions-reference) · [Prompt](https://code.visualstudio.com/docs/agent-customization/prompt-files)

**5. 真包案例**
**Figma**：`/add-plugin figma` 同装设计转代码技能、规则和 MCP。[官方仓库](https://github.com/figma/mcp-server-guide/tree/main#cursor)
**Stripe**：Claude 插件 v0.15.7 同包提供 `stripe-best-practices` 和 `https://mcp.stripe.com`。[清单](https://github.com/stripe/ai/blob/main/providers/claude/plugin/.claude-plugin/plugin.json) · [技能](https://github.com/stripe/ai/tree/main/providers/claude/plugin/skills) · [MCP](https://github.com/stripe/ai/blob/main/providers/claude/plugin/.mcp.json)
**Notion**：Codex 插件 v0.1.7 的清单同时指向 `./skills/`、`./.mcp.json`、`./.app.json`。[清单](https://github.com/openai/plugins/blob/main/plugins/notion/.codex-plugin/plugin.json) · [MCP](https://github.com/openai/plugins/blob/main/plugins/notion/.mcp.json)

**6. 更新与锁**
Vercel 手动 `npx skills check`、`npx skills update -p`／`npx skills update -g`。项目锁 `skills-lock.json` v2 记 `computedHash`，Git 来源另记 `commit`；用 `npx skills experimental_install --frozen-lockfile` 恢复校验。全局锁是 `$XDG_STATE_HOME/skills/.skill-lock.json`，否则 `~/.agents/.skill-lock.json`。[命令](https://github.com/vercel-labs/skills/blob/v1.9.1/docs/commands.md) · [项目锁](https://github.com/vercel-labs/skills/tree/v1.9.1#lock-file-content-hash) · [全局锁](https://github.com/vercel-labs/skills/blob/v1.9.1/src/skill-lock.ts)
Claude 官方市场默认自动更新，第三方默认关；开启后，交互会话首条消息后随机等至多十分钟拉取，`/reload-plugins` 或重启生效。手动用 `claude plugin update <plugin>@<marketplace>`。Gemini 扩展可选 `--auto-update`；Codex 检测本地技能变更不等于拉远端。[Claude 默认值](https://code.claude.com/docs/en/discover-plugins#keep-plugins-updated) · [时机](https://code.claude.com/docs/en/plugins/loading#when-auto-update-runs) · [Gemini](https://geminicli.com/docs/extensions/reference/) · [Codex](https://developers.openai.com/codex/skills)

**7. 写作与预算**
先读名称和描述（约 100 tokens／技能），触发才读正文，附件按需。正文建议低于 500 行、5,000 tokens；描述先写用途与触发边界，用真实改写和易误触反例测试，并明确何时读附件。[渐进加载](https://agentskills.io/specification#progressive-disclosure) · [写作](https://agentskills.io/skill-creation/best-practices) · [触发测试](https://agentskills.io/skill-creation/optimizing-descriptions)

**一个网站想分发自己的技能包，最省事的 3 条路**
1. **先上公开 GitHub 仓库**：网站贴 `npx skills add <owner/repo>`；用户按需更新，团队提交项目锁。[CLI](https://github.com/vercel-labs/skills/blob/v1.9.1/docs/commands.md)
2. **想让自家域名当安装入口**：发 `/.well-known/agent-skills/index.json`，用同一发布流程生成归档和摘要；仍由 CLI 更新。[草案](https://github.com/cloudflare/agent-skills-discovery-rfc) · [CLI 实现](https://github.com/vercel-labs/skills/blob/v1.9.1/src/providers/wellknown.ts)
3. **要把规则或 MCP 一起装**：复用同一份技能源，按客户端加插件清单。先做目标用户最多的客户端；别承诺第三方市场默认自动更新。[Claude 发布](https://code.claude.com/docs/en/plugins/publish) · [Cursor 规则随插件分发](https://cursor.com/docs/rules) · [Codex 打包](https://developers.openai.com/plugins/build/plugins)

**EVIDENCE**

目录以各客户端原生文档为准；Vercel 的发现和锁文件行为以 [v1.9.1 源码及文档](https://github.com/vercel-labs/skills/tree/v1.9.1)为准；三个案例分别对照了发布者仓库的安装说明或清单与 MCP 配置，出处均附在对应条目后。

**GAPS**

未查到 [Agent Skills 主规范](https://agentskills.io/specification)的正式版本号、[网站发现草案](https://github.com/cloudflare/agent-skills-discovery-rfc)被上述客户端普遍原生采用的证据，或 [skills.sh](https://skills.sh/docs/faq) 排行榜的服务端去重算法。仅做联网核证，未实装或测试更新。

### 4.6 llms.txt、Markdown 页面、AI 按钮与爬虫声明

**FINDINGS**

截至 2026-12-03。先做可抓取页面、站点地图和 Markdown；把 `llms.txt` 当导航，不当排名工具。

1. **`llms.txt`**：仍是[提案 v2.1](https://llmstxt.org/)，可放根目录或子路径。Markdown 仅 H1 必填，可加摘要和 H2 链接分组。`llms-full.txt` 是[全文合并惯例](https://mintlify.com/docs/ai/llmstxt)，非必需。五站实抓见 EVIDENCE。[Context7](https://context7.com/guides/llms-txt-documentation-platforms) 明示提交索引后会读取链接；[2026 年 2–3 月测试](https://arxiv.org/html/2604.02544v2)只给页面 URL，15 个工具均未主动请求索引。[Google Search 12-01](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)明说不用；[Lighthouse](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt)检查的是代理浏览。
2. **Markdown**：[Stripe](https://docs.stripe.com/payments/checkout.md) 有 `.md` 实页；[Vercel](https://vercel.com/docs/agent-resources/markdown-access)、[Neon](https://neon.com/blog/agents-grew-up-so-did-our-docs)也支持 `Accept: text/markdown`。[Cloudflare](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/)：`Agent Readiness > Markdown for Agents > Serve Markdown to AI agents`，可按路径启用；11-09 [GA](https://developers.cloudflare.com/changelog/post/2026-11-09-markdown-for-agents-observability/)，Free 不支持。Cloudflare 博客、开发文档已启用；[Sydney Business Web 10-28](https://sydneybusinessweb.com.au/ai-agent-readiness/cloudflare-markdown-for-agents/)实测 `200`、`Content-Type: text/markdown`、`Vary: … accept`。
3. **按钮**：

| 按钮 | 原样写法 | 限制／出处 |
|---|---|---|
| 复制 | `navigator.clipboard.writeText(text)` | 需安全上下文；[Clipboard](https://web.dev/articles/async-clipboard)、[Vercel Copy page](https://vercel.com/docs/agent-resources) |
| ChatGPT | `https://chatgpt.com/?q=${encodedPrompt}` | URL 编码；[RSuite 01-13 实例](https://github.com/rsuite/rsuite/commit/404051c76ec28b2a1306842b785a6f2c0b8ccfce)，非官方承诺 |
| Claude | `https://claude.ai/new?q=${encodedPrompt}`；`claude://claude.ai/new?q=...` | 网页见同一实例；[桌面端 06-30](https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link)约 14,000 字符，预填不发送 |
| Cursor | `https://cursor.com/link/prompt?text=...`；`cursor://anysphere.cursor-deeplink/mcp/install?name=$NAME&config=$BASE64_ENCODED_CONFIG` | [提示词链接](https://cursor.com/docs/integrations/deeplinks)整条最多 10,000 字符、不自动执行；[MCP](https://cursor.com/docs/context/mcp/install-links)配置 Base64 后 URL 编码 |
| VS Code MCP | `vscode:mcp/install?{json-configuration}`；`vscode-insiders:mcp/install?{json-configuration}` | [JSON URL 编码](https://code.visualstudio.com/api/extension-guides/ai/mcp)；[微软 HTTPS 实例](https://github.com/microsoft/Build26-DEM333-how-foundry-integrates-with-open-source-frameworks-and-tools/commit/30a47d591fd3158fcc05b7d9d515bc03bc72adee)：`https://vscode.dev/redirect/mcp/install?name=...&config=...` |
| v0 | `https://v0.dev/chat/api/open?url=[URL]` | [公开 registry item JSON](https://ui.shadcn.com/docs/registry/open-in-v0)；不支持 `cssVars`、`css`、`envVars`、命名空间及高级鉴权；[生成器](https://v0.dev/chat/button)的 Prompt 显示 `0/500` |

4. **爬虫与权限**：训练／搜索／用户触发分别是 [OpenAI](https://developers.openai.com/api/docs/bots) `GPTBot`／`OAI-SearchBot`／`ChatGPT-User`，[Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) `ClaudeBot`／`Claude-SearchBot`／`Claude-User`；[Perplexity](https://docs.perplexity.ai/guides/bots)后两类是 `PerplexityBot`／`Perplexity-User`。[`Google-Extended`](https://developers.google.com/crawling/docs/google-extended)是令牌，不是独立爬虫。`Content-Signal` 的 `search`、`ai-input`、`ai-train` 表达用途偏好；[托管示例](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/)为 `Content-signal: search=yes, ai-train=no, use=reference`，不是边缘拦截。[2025 旧默认](https://blog.cloudflare.com/agentic-internet-bot-report/)拦训练；[2026 现行文档](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/)新域三类均 `Allow`；[09-15 广告站推荐预设](https://blog.cloudflare.com/accountable-mixed-use-ai-crawlers/)另有训练 `Disallow`、广告页拦代理。[Pay Per Crawl](https://developers.cloudflare.com/ai-crawl-control/)仍为私测，[按 zone 定价](https://developers.cloudflare.com/ai-crawl-control/features/pay-per-crawl/what-is-pay-per-crawl/)，付费意图换 `200`，否则返回 `402` 报价。
5. **发现成熟度**：[MCP](https://blog.modelcontextprotocol.io/posts/2026-07-28/)已有正式协议；[Server Card](https://modelcontextprotocol.io/seps/2127-mcp-server-cards)是可选扩展，可由 `/.well-known/ai-catalog.json` 发现。[A2A 1.0](https://a2a-protocol.org/latest/specification/)定义 `/.well-known/agent-card.json`。Skills 的 `/.well-known/agent-skills/index.json` [仍是开放 PR](https://github.com/agentskills/agentskills/pull/254)，[Supabase 已部署](https://supabase.com/.well-known/agent-skills/index.json)。[NLWeb](https://github.com/NLWeb-ai/NLWeb)有 `ask` 和 MCP 参考实现；[`AGENTS.md`](https://agents.md/)是仓库指引，不是网站发现协议。
6. **效果**：[Ahrefs 5 月](https://ahrefs.com/blog/llmstxt-study/)覆盖 137,210 域，97% 已发布索引零请求；有请求也不等于被引用。[SISTRIX 10-22](https://www.sistrix.com/blog/citation-worthiness-study/)未见引用优势；[10 站小试验](https://attrifast.com/blog/should-i-publish-llms-txt-honest-test)仅 Perplexity 报告显著提升（+10.2 个百分点），但同时上了三项改动。MCP 官方 7 月报近 5 亿次月度 SDK 下载，不是站点接入数。

**EVIDENCE**

实抓五份索引：[shadcn](https://ui.shadcn.com/llms.txt)按组件归类；[Vercel](https://vercel.com/docs/llms.txt)含入门和代理资源；[Stripe](https://docs.stripe.com/llms.txt)列 `.md` 文档；[Supabase](https://supabase.com/llms.txt)分文档、定价、产品及 API；[Cloudflare](https://developers.cloudflare.com/llms.txt)指向各产品子索引。其余出处随条列出。

**GAPS**

未查到五站索引被主流助手自动用于回答的证据、ChatGPT／Claude 网页链接的官方行为与上限、v0 接口硬上限，或同类资产站的可归因流量增量。未核验本站 Cloudflare 实际配置。

**一个部署在 Cloudflare 上的内容站，投入最小、最该先做的 5 件事**
1. 发 [`sitemap.xml`](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) 和 [`robots.txt`](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots)，列正式资产页。
2. 核对第 4 题的边缘策略：保留搜索与用户代理访问，单独决定训练许可。
3. 给资产页供 `.md`，包含源码、依赖、许可；Free 先用静态输出。
4. 用同一资产清单生成精简 `llms.txt`；暂缓整站全文包。
5. 保留复制兜底，先试 Cursor 和 v0；分别记录点击、抓取和引荐，不把三者混算。

### 4.7 21st.dev

**FINDINGS**

（2026 年 12 月，公开资料核对）**

1. **接入方式。** [Use 21st in your agent](https://21st.dev/mcp) 提供编辑器配置、Cursor 一键安装、Claude Desktop／Lovable OAuth、`Copy as prompt`；还有独立 CLI、shadcn 注册表、组件页 `Copy prompt`、[REST API](https://21st.dev/openapi.json)、[Agent Skills](https://help.21st.dev/cli/setup#install-the-skills) 和[免登录 Markdown](https://21st.dev/llms.txt)。Agents SDK 是部署代理的产品，不是组件库 SDK。[官方发布](https://www.ycombinator.com/launches/PiD-21st-infrastructure-for-ai-agents)
2. **MCP。** 7/24 起 Magic MCP 改名，`v0.2.0` 起本地包只做 stdio 转发，后端是远程 Streamable HTTP，另有同样需认证的只读端点。`search` 查现成组件、主题、模板；`get_component` 取源码和 demo，由客户端落盘。支持 MCP Apps 的客户端可看缩略图、悬停视频，并点 `Get code`、`Copy install`、`Open`；纯文本客户端仍拿结构化结果。`generate` 则由 21st 云端生成，先回项目链接，再用 `get_take` 取代码或提示词。[迁移公告](https://github.com/21st-dev/magic-mcp/issues/76) · [认证](https://21st.dev/auth.md) · [卡片](https://21st.dev/blog/introducing-mcp-apps) · [生成](https://help.21st.dev/ai/mcp)
3. **账号与额度。** 公开浏览免登录；MCP 须有账号凭证，但 OAuth／CLI 登录不用手建 Key。免费账号跨网页、MCP、CLI 共用每天 2 次复制或安装，市场提示词也计入；付费不限。年付／季付折合月价：Builder **$6/$8**，Builder + AI **$15/30/60** 或 **$20/40/80**，对应每月 500/1,000/2,000 credits；Team **$7.50/$10 每席**，Team + AI **$18.75/$25 每席起**。余额用完可等重置或花 $5 加 100；没开 AI 则不列生成工具，旧调用可能返回 `ai_subscription_required`。[定价](https://21st.dev/pricing) · [额度](https://help.21st.dev/ai/pricing) · [认证](https://21st.dev/auth.md) · [README](https://github.com/21st-dev/magic-mcp#ai-access)
4. **组件详情页。** 未登录抽查 [Accordion](https://21st.dev/@shadcn/components/accordion) 和 [Pricing Plan Card](https://21st.dev/@cnippet-dev/components/v-card-18)：有 `Copy prompt`、`Code`、`Usage.tsx`；公开代码是 demo。7/31 日志称可选 Claude Code、Codex、Cursor、Replit、Lovable、Bolt.new、v0，选完即复制并记住偏好，不等于 `Open in Cursor` 或 `Open in v0`。8/21 日志明确注册表提示词含描述、安装命令、源码；8/18 加入组件图。[7/31 日志](https://21st.dev/changelog#2026-07-31) · [8/21 日志](https://21st.dev/changelog#2026-08-21) · [8/18 日志](https://21st.dev/changelog#2026-08-18)
5. **2026 新动向。** 4 月 Agents SDK 部署包；5/26 个人／团队私有组件库；7/3 聊天内 MCP 卡片；7/4 21st AI 多模型并行出稿、对话迭代；7/6 统一 CLI；9/7 Design Bug Bot 审查 PR 的设计问题。[SDK](https://registry.npmjs.org/@21st-sdk/cli) · [团队库](https://21st.dev/blog/component-libraries) · [卡片](https://21st.dev/blog/introducing-mcp-apps) · [AI](https://21st.dev/blog/introducing-21st-ai) · [CLI](https://21st.dev/blog/introducing-agents-cli) · [审查](https://21st.dev/blog/introducing-design-bug-bot)
6. **社区反馈。** Reddit 6/27 抱怨每天仅两次；GitHub 9/16 报 Claude Code 插件装了却不加载 MCP，修复 PR 仍开；10/22 有多人复现组件搜索失败，维护者 10/24 称已修；11/29 有旧代理命令行参数暴露 Key 的报告。[Reddit](https://www.reddit.com/r/vibecoding/comments/1ugo285/so_21st_dev_is_no_longer_free/) · [#82](https://github.com/21st-dev/magic-mcp/issues/82) · [PR #83](https://github.com/21st-dev/magic-mcp/pull/83) · [#86](https://github.com/21st-dev/magic-mcp/issues/86) · [#92](https://github.com/21st-dev/magic-mcp/issues/92)

**最值得抄的 3 点**
- 搜索与取源码分开，先复用再生成。[MCP 文档](https://help.21st.dev/ai/mcp)
- 复制时给安装命令、源码和图，照顾没装 MCP 的人。[更新日志](https://21st.dev/changelog#2026-08-21)
- 同一端点提供结构化结果和可选卡片，不让客户端兼容性阻断使用。[MCP Apps](https://21st.dev/blog/introducing-mcp-apps)

**它的 2 个坑**
- 搜索免费不等于资产可取：登录和共享额度卡在复制、安装这一步。[定价](https://21st.dev/pricing)
- 旧配置仍能启动，不代表旧 Key 仍有效；迁移时旧 Key 全部重置。[迁移公告](https://github.com/21st-dev/magic-mcp/issues/76)

**EVIDENCE**

命令原文、工具名与口径差异**

| 项目 | 原文或出处 |
|---|---|
| MCP / CLI / Skills | `npx @21st-dev/cli@latest init --client <cursor\|claude\|codex\|vscode\|devin>`；`npm i -g @21st-dev/cli`；`21st login`；`21st skills install`。[MCP](https://21st.dev/mcp.md) · [CLI](https://help.21st.dev/cli) · [Skills](https://help.21st.dev/cli/setup) |
| 端点 | [https://21st.dev/api/mcp](https://21st.dev/api/mcp)；[https://21st.dev/api/mcp/readonly](https://21st.dev/api/mcp/readonly)；REST 基址 `https://21st.dev/api/v1`，只收 `Authorization: Bearer`，不收 `x-api-key`。[认证](https://21st.dev/auth.md) |
| 组件安装 | `npx shadcn@latest add "https://21st.dev/r/shadcn/accordion?api_key=$API_KEY_21ST"`；`21st add <user>/<slug>`。第三方注册表 `21st add @<registry>` 从发布者取件，文档明确说免登录。[Accordion Markdown](https://21st.dev/@shadcn/components/accordion.md) · [CLI 文档](https://help.21st.dev/cli/find) |
| 安装文档冲突 | [5/26 团队库公告](https://21st.dev/blog/component-libraries)说公开项不用 Key，[通用组件指南](https://help.21st.dev/community/components#install-via-cli)也给无 Key 命令；但上面的单品页明确要求 Key，[11/19 实测](https://redwankhan.com/blog/21st-dev-guide/)匿名安装同一 Accordion 收到 `Authentication required`。不能把第三方注册表的免登录承诺套到 21st 托管项。 |
| 插件 / SDK | `claude plugin marketplace add 21st-dev/magic-mcp` → `/plugin install 21st`；`codex plugin marketplace add 21st-dev/magic-mcp` → `/plugins` 选 `21st`；`grok plugin marketplace add 21st-dev/magic-mcp && grok plugin install 21st --trust`。[README](https://github.com/21st-dev/magic-mcp#install-as-a-plugin) SDK：`npm install @21st-sdk/agent zod`；`npx @21st-sdk/cli deploy`。[agent v0.0.16](https://registry.npmjs.org/@21st-sdk/agent) · [CLI v0.0.28](https://registry.npmjs.org/@21st-sdk/cli) |
| MCP：检索与账户 | `search_picker` 可视化选结果；`get_inspiration` 按项目上下文重排；`search_logo` 返回 SVG URL；`get_theme` 取 CSS；`get_usage` 查档位、权限、额度和重置时间。[工具文档](https://help.21st.dev/ai/mcp) · [核心工具](https://21st.dev/mcp.md) |
| MCP：生成与交接 | `get_generation` 列草稿；`iterate_generation` 改稿；`get_generation_job` 查改稿任务；`get_take` 取指定版本（Sketch 给 HTML 和集成说明，Code 给源码快照及依赖）；`get_notes` 读批注；`update_note` 回报状态；`get_changes` 读版本差异；`edit_take` 做确定性编辑；`record_take_outcome` 记录采用、改用或放弃；`send_feedback` 转交用户反馈。[工具文档](https://help.21st.dev/ai/mcp) |
| MCP：管理 | `list_bookmarks` 列收藏、`bookmark` 改收藏、`create_bookmark_list` 建清单、`add_to_list` 加入清单；`list_teams`、`list_team_libraries`、`list_team_components` 分别列团队、库、组件；`edit_component`／`delete_component`、`edit_theme`／`delete_theme`、`edit_template`／`delete_template` 分别改删自有条目；`get_profile` 读资料、`edit_profile` 改资料、`upload_profile_media` 上传资料媒体。[工具文档](https://help.21st.dev/ai/mcp) |
| 认证版本差异 | [MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=dev.21st%2Fmcp) 的 `1.0.0`（7/3）说匿名可 `initialize`／`tools/list`；最新条目 `1.0.1`（9/9）说发现和调用均须认证，与[现行认证文档](https://21st.dev/auth.md)一致。 |
| 提示词原文 | [10/28 社区转载样本](https://www.simpleai.community/p/21st-dev-component-prompt/)：“You are given a task to integrate an existing React component in the codebase.” 可分四块：技术栈与目录、组件源码占位、`Implementation Guidelines`、`Steps to integrate`。另一个入口是 **21st AI 草稿**的 `Copy prompt`：官方说明分两步，先检查项目栈和设计 token，再按现有组件重建，附草稿参考和安装命令；官方称该草稿入口免费不限量。[21st AI 发布文](https://21st.dev/blog/introducing-21st-ai) |

**GAPS**

- 未登录，未查到当前各编辑器选项的完整剪贴板原文，也未验证 `Install`、`Open in Cursor`、`Open in v0` 是否在登录后出现。上表引用的是社区样本，不能当成当前官网输出。
- 未用账号调用 `tools/list`；上表是公开文档确认的工具，不是完整运行时清单。未查到第三次组件提取、生成额度耗尽时的确切 UI 文案或 MCP 错误体。
- 未查到可交叉核验的近期 X 抱怨，也无跨平台频次统计，不能断言哪类抱怨最多。所查[官方更新日志](https://21st.dev/changelog)最新列到 10/9，未查到 12 月发布记录。

### 4.8 四家免费组件库（Magic UI、Aceternity UI、React Bits、HeroUI）

**FINDINGS**

**口径：2026 年 12 月；只核对公开文档、发布包和源码，未实际安装或登录。**

| 问题 | Magic UI | Aceternity UI | React Bits | HeroUI（原 NextUI） |
|---|---|---|---|---|
| **1. MCP** | [官方](https://magicui.design/docs/mcp) `@magicuidesign/mcp` [2.1.1](https://registry.npmjs.org/@magicuidesign%2fmcp/latest)，本地 stdio：`npx -y @magicuidesign/mcp@latest`。`npx @magicuidesign/cli@latest install <client>`：`cursor`、`windsurf`、`claude`、`cline`、`roo-cline`、`antigravity`。也支持 shadcn MCP。 | [官方指南（2026-11）](https://ui.aceternity.com/blog/ui-libraries-for-claude-code)用本地 shadcn MCP：`npx shadcn@latest mcp init --client claude`，也列 Cursor、VS Code。未查到自家 MCP。 | [免费版](https://reactbits.dev/get-started/mcp)用本地 shadcn MCP：Claude Code、Cursor、VS Code 用下文命令；Codex、Antigravity 手填，启动 `npx shadcn@latest mcp`。[Pro](https://pro.reactbits.dev/docs/mcp) 用 `npx react-bits-pro init`，CLI [0.1.0](https://registry.npmjs.org/react-bits-pro/latest)，远程 HTTP `https://mcp.reactbits.dev/mcp`；支持上述前三款加 Codex、Windsurf、OpenCode。 | [官方 React v3](https://www.heroui.com/docs/react/getting-started/mcp-server) `@heroui/react-mcp` [1.2.0](https://registry.npmjs.org/@heroui%2freact-mcp/latest)，本地 stdio，Node `>=22.22.0`：`claude mcp add heroui-react -- npx -y @heroui/react-mcp@latest`。另有 Cursor、VS Code、Windsurf、Zed、Codex、OpenCode 配置。[迁移专用](https://www.heroui.com/en/docs/react/migration/mcp-server.mdx) `https://migration-mcp.heroui.com` 为 Streamable HTTP。 |
| **2. 安装** | [Marquee](https://raw.githubusercontent.com/magicuidesign/magicui/main/apps/www/content/docs/components/marquee.mdx)：`npx shadcn@latest add @magicui/marquee`；`https://magicui.design/r/{name}.json`。 | [CLI](https://ui.aceternity.com/docs/cli)：`npx shadcn@latest add @aceternity/3d-card`；`https://ui.aceternity.com/registry/{name}.json`。 | [安装](https://reactbits.dev/get-started/installation)支持手动、shadcn、jsrepo；`https://reactbits.dev/r/{name}.json`。`npx shadcn@latest add @react-bits/SplitText-TS-TW`；`npx jsrepo@latest add https://reactbits.dev/r/SplitText-TS-TW`（[命令源码](https://github.com/DavidHDev/react-bits/blob/main/src/utils/cli.js)）。 | [自家 CLI](https://www.heroui.com/en/docs/react/getting-started/cli.mdx)：`npm install heroui-cli@latest -g` 后 `heroui install`，装 `@heroui/react`、`@heroui/styles`；未查到官方 shadcn 注册表。 |
| **3. 文档、规则、skills** | [索引](https://magicui.design/llms.txt)、[全文](https://magicui.design/llms-full.txt)、仓库 MDX、[仓库规则](https://github.com/magicuidesign/magicui/blob/main/AGENTS.md)、[`magic-ui` skill](https://github.com/magicuidesign/magicui/blob/main/skills/magic-ui/SKILL.md)。 | [索引](https://ui.aceternity.com/llms.txt)、[全文](https://ui.aceternity.com/llms-full.txt)；[指南](https://ui.aceternity.com/blog/ui-libraries-for-claude-code)给 `CLAUDE.md` 示例。 | [索引](https://reactbits.dev/llms.txt)；[文档可复制 Markdown](https://github.com/DavidHDev/react-bits/blob/main/src/docs/CopyPageButton.jsx)。[付费 Agent Kit](https://pro.reactbits.dev/docs/agent-kit)含 skills、prompts、recipes。 | [索引](https://www.heroui.com/llms.txt)、[页面 MDX](https://www.heroui.com/en/docs/react/components/button.mdx)、[npm 包内同版本 Markdown](https://www.heroui.com/docs/react/getting-started/llms-txt)；[CLI](https://www.heroui.com/en/docs/react/getting-started/cli.mdx)出 `AGENTS.md`、`DESIGN.md`；[skills](https://www.heroui.com/docs/react/getting-started/agent-skills)：`npx skills add heroui-inc/heroui`。 |
| **4. 组件页 AI 按钮** | [Marquee](https://magicui.design/docs/components/marquee)：`Open in v0`，传 demo 注册表 JSON。 | [3D Card](https://ui.aceternity.com/components/3d-card-effect)：`Copy implementation guide`；[指南](https://ui.aceternity.com/blog/ui-libraries-for-claude-code)确认 `Copy prompt` 可选 Claude Code，含命令、依赖和源码。 | [`Copy for AI`](https://github.com/DavidHDev/react-bits/blob/main/src/components/common/TabsLayout.jsx)：[复制提示词、当前配置代码、源码、安装命令；打开 ChatGPT、Claude、v0](https://github.com/DavidHDev/react-bits/blob/main/src/hooks/useAIExportActions.js)。 | [Button](https://www.heroui.com/docs/react/components/button)：`Copy prompt`；菜单可复制或查看 Markdown、打开 ChatGPT 或 Claude、添加到 Cursor 或 VS Code。 |
| **5. 免费与 Pro** | [免费入口](https://magicui.design/docs/mcp)免登录；[Pro 一次性购买](https://pro.magicui.design)，[注册表](https://pro.magicui.design/docs/installation)用 `MAGICUI_PRO_REGISTRY_TOKEN`：`npx shadcn@latest add @magicui-pro/header-1`。 | 免费免登录；[All-Access](https://ui.aceternity.com/installation)登录取 `ACETERNITY_PRO_TOKEN`，同一注册表鉴权；模板单独下载。 | [免费免登录](https://reactbits.dev/llms.txt)；[Pro MCP 和注册表](https://pro.reactbits.dev/docs/installation)用 `REACTBITS_LICENSE_KEY`；Starter 含组件，Pro/Ultimate 解锁区块、应用 UI 和完整 Agent Kit。 | [公共 MCP](https://www.heroui.com/llms.txt)只读免账号；[Pro](https://heroui.pro/docs/react/getting-started/installation.mdx)用 `npx heroui-pro@latest login`（GitHub）及 `npx heroui-pro@latest install`；[Pro MCP](https://heroui.pro/docs/react/getting-started/mcp-server.mdx)远程 HTTP `https://mcp.heroui.pro/mcp`，需令牌，不返回 Pro 实现源码。 |

**6. 共性与独有：** 四家都有免登录入口和 `llms.txt`；前三家都复用 shadcn 注册表。差异在交给 AI 的内容：Magic UI 把 demo 交给 v0；Aceternity 的实现指南可脱离 MCP 使用；React Bits 导出当前预览配置；HeroUI 提供随包版本走的离线文档和独立迁移 MCP。出处见表。

**7. 公开问题：** Magic UI [#7](https://github.com/magicuidesign/mcp/issues/7) 报告旧 SDK 导致 `ERR_MODULE_NOT_FOUND`（2026-02，已关闭）；Aceternity [官方排障](https://ui.aceternity.com/installation#troubleshooting)列 Pro `401` 和 React 19 peer 依赖；React Bits [#431](https://github.com/DavidHDev/react-bits/issues/431) 是旧端点 `404/500`（2025-08，已关闭），[现行 Pro FAQ](https://pro.reactbits.dev/docs/mcp)列授权和安装 `401`；HeroUI [#88](https://github.com/heroui-inc/heroui-mcp/issues/88) 报告 Pro 列得出却取不到文档（2026-08），[#106](https://github.com/heroui-inc/heroui-mcp/issues/106) 报告启动依赖的数据域名未写入 README（2026-10），均已关闭。单条报告不代表普遍故障。

**行业标配清单（我们必须有的）：** 保留免登录远程 MCP 和 shadcn 注册表；补齐客户端配置、可复制安装命令、`llms.txt`、逐页 Markdown 和组件页 `Copy prompt`。MCP 至少能发现组件、读源码和示例、返回安装命令；把连接失败和缺依赖写进排障。依据见表及下列工具清单。

**EVIDENCE**

- [Magic UI 工具源码](https://raw.githubusercontent.com/magicuidesign/mcp/main/src/tools/register-generic-tools.ts)：`listRegistryItems` 列条目；`getRegistryItem` 取安装说明、源码和示例。
- [shadcn 4.23.1 源码](https://raw.githubusercontent.com/shadcn-ui/ui/shadcn%404.23.1/packages/shadcn/src/mcp/index.ts)：`get_project_registries` 读已配置源；`list_items_in_registries` 列条目；`search_items_in_registries` 模糊搜索；`view_items_in_registries` 看详情及文件；`get_item_examples_from_registries` 找示例；`get_add_command_for_items` 返回命令，不执行安装；`get_audit_checklist` 返回验收清单。[客户端原命令](https://github.com/DavidHDev/react-bits/blob/main/src/docs/McpServer.jsx)：`npx shadcn@latest mcp init --client claude`、`npx shadcn@latest mcp init --client cursor`、`npx shadcn@latest mcp init --client vscode`。
- [React Bits Pro](https://pro.reactbits.dev/docs/mcp)公开说明可推荐、预览、查 props、规划页面和协助安装，未列工具标识符。[安装包源码](https://unpkg.com/react-bits-pro@0.1.0/src/constants.mjs)确认端点。
- [HeroUI 免费工具](https://www.heroui.com/docs/react/getting-started/mcp-server)：`list_components` 列组件；`get_component_docs` 查文档；`get_component_source_code` 取 TSX；`get_component_source_styles` 取 CSS；`get_theme_variables` 查主题变量；`get_docs` 查指南。[迁移工具](https://www.heroui.com/en/docs/react/migration/mcp-server.mdx)：`get_migration_workflow` 取流程；`list_component_migration_guides` 列指南；`get_component_migration_guides` 取组件指南；`get_styling_migration_guide`、`get_hooks_migration_guide` 分别查样式、Hooks 迁移。
- [HeroUI Pro 工具与配置](https://heroui.pro/docs/react/getting-started/mcp-server.mdx)：保留免费版的列表、文档、OSS 源码和主题工具，CSS 改用 `get_css`；`get_chat_export_manifest`、`get_chat_export_files` 取聊天产物清单和文件，`get_design_system_manifest`、`get_design_system_export` 取设计系统清单和导出。支持 Cursor、Claude Code、VS Code、Windsurf、Zed、Codex；原命令：`claude mcp add --transport http heroui-pro https://mcp.heroui.pro/mcp --header "x-heroui-personal-token: HEROUI_PERSONAL_TOKEN"`。

**GAPS**

未查到 Magic UI、Aceternity、React Bits 的独立逐页 Markdown 公网端点；未查到 Magic UI Pro 独立 MCP、Aceternity 完整 AI 菜单或官方 skill、React Bits 免费版官方规则或 skill、React Bits Pro 完整工具名。近六个月的公开反馈不足以判断各家故障频率。

### 4.9 设计参考库的 MCP（Refero、Mobbin 及同类）

**FINDINGS**

1. **Refero MCP**：远程地址 `https://api.refero.design/mcp`；Claude Code 命令 `claude mcp add --transport http refero https://api.refero.design/mcp`。可用 OAuth 或 `Authorization: Bearer <token>`。MCP 要 Pro、Team 或 Lifetime；每位授权用户每月最多 8,000 次调用，不结转。官方工具共 10 个：`refero_search_site`（找网站）、`refero_search_app`（找 iOS 应用）、`refero_search_styles` / `refero_get_style`（找／取设计风格）、`refero_search_screens` / `refero_get_screen` / `refero_get_similar_screens` / `refero_get_screen_image`（搜／取屏幕资料、相似屏幕及截图）、`refero_search_flows` / `refero_get_flow`（搜／取完整流程）。数据可用 Markdown 或 JSON；截图工具返回原始图片内容，默认缩略图，也可请求 `full`；流程资料包含步骤、目标、动作及系统响应。[官方接入与额度](https://doc.refero.design/mcp/getting-started) [官方工具表](https://doc.refero.design/mcp/tools)

2. **Refero Styles**：DESIGN.md 大致包括颜色、字体、间距、圆角、层级、布局和组件规则，以及图标、无障碍和使用说明；既给 token 值，也解释各值的用途。样式可在网站单独查看／导出；MCP 用 `refero_search_styles` 和 `refero_get_style` 搜索及读取对应风格资料。官方说明样式源自网站捕获，不等于品牌官方规范，也不代表产品内每个页面。[官方规范说明](https://styles.refero.design/design-md/design-md-specification) [官方示例](https://styles.refero.design/ai-agents/design-md-examples) [MCP 工具表](https://doc.refero.design/mcp/tools)

3. **Mobbin**：有官方 MCP，也有 REST API。MCP 地址 `https://api.mobbin.com/mcp`，Streamable HTTP、OAuth，无需 API key；需 Pro、Team 或 Enterprise。工具有 `search_screens`、`search_flows`、`search_sections`、`list_collections`、`get_collection_contents`、`create_collection`、`save_content`、`add_comment`。返回图片预览、`image_url`、产品名、流程资料及 Mobbin 页面链接；高分辨率链接 30 天过期。官方 REST API 仅 Team／Enterprise 可用。额度方面，`search_screens` 的 Deep Search 每次成功调用消耗 5 credits，MCP Deep Search 每人每天最多 500 次；AI credits beta 自 2026-10-12 开始，beta 期间超额仍可用；另有每用户每 60 秒 60 次的速率限制。[官方介绍](https://docs.mobbin.com/mcp/introduction) [官方工具与图片说明](https://docs.mobbin.com/mcp/features) [额度说明](https://docs.mobbin.com/ai-credits) [REST API](https://docs.mobbin.com/api/quickstart)

4. **其他同类**：`regards.design` 有官方 MCP，支持按视觉、文字或图片搜网页区块，`view_section` 返回拼接截图，可调图像边长 256–4,096 px；免费档每天 10 次 Instant、5 次 Deep 搜索。[工具与图片](https://docs.regards.design/tools) [接入与额度](https://www.regards.design/agents)；ScreensDesign 有官方托管 MCP，Pro 方案，OAuth 或 scoped API key；可查屏幕、完整流程、收入信号和 App Store 评论，但公开页未列工具名。[官方页](https://screensdesign.com/mcp/)；Pixlpin 有官方 App Screens MCP，免费档每天 2 次请求，每次最多展示 10 个屏幕；Pro 每天 100 次。官方页未列工具名。[官方页](https://pixlpin.com/mcp)；Lazyweb 官方 skill 仓库记载 `lazyweb_search_screens`、`lazyweb_search_flows` 等工具，图片以优化后的 URL 返回，签名 URL 有效期 365 天；工具可用性依账户方案和 rollout 而变。[官方仓库](https://github.com/aboul3ata/lazyweb-skill)；InspoAI 官方页面也宣传 MCP，但本次未查到公开工具清单。[官方页](https://www.inspoai.io/mcp)；Godly 找到的是社区维护的本地 MCP，非官方：提供 `search_inspiration`、`get_inspiration`、`view_image` 等，图片以 MCP 图像内容返回，默认宽 1,024 px，并切成图块。[社区仓库](https://github.com/noahchalifour/godly-mcp-server)

5. **图片交付方式**：至少有三种已核实做法：Refero 按需调用截图工具，直接返回图片内容，先缩略图、需要时取全图；Mobbin 搜索时附低清预览，高分辨率另给会过期的 `image_url`；regards.design 搜索给缩略图，需要看图时再调用 `view_section`，还可控制尺寸和裁切。regards.design 说明不在初始搜索塞入全部截图/页面字段，可减少结果 token 量。[Refero](https://doc.refero.design/mcp/tools) [Mobbin](https://docs.mobbin.com/mcp/features) [regards.design](https://docs.regards.design/tools)

6. **官方工作流**：Refero Skill 原文要求 “Research before design work”，并主张视觉工作先查 Styles，再查具体 Screens／Flows；先综合并锁定设计方向，再实现，完成后对照参考检查。它还写明不要照搬单个参考、不要把不同参考平均化、不要改变 token 的语义。[官方 Skill](https://github.com/referodesign/refero_skill/blob/master/skills/refero-design/SKILL.md)

7. **口碑与坑**：一篇 2026 年 Mobbin MCP 初期实测认为它适合实现前找模式，不是代码生成器；该文称参考内容需在 Mobbin 预览，但与当前官方文档所述“内嵌低清图＋高分辨率链接”不同，应以当前文档为准。[初期实测](https://delv.tools/blog/mobbin-mcp-first-look-design-reference-claude) 最值得抄的 3 点：分层搜索（风格／屏幕／流程）；搜元数据后按需取图；明确缩略图、尺寸与过期策略。这类产品的 2 个坑：额度和付费门槛会限制调用；截图只是证据，不自动等于完整规范，且需要模型具备视觉理解能力。[Refero 官方示例](https://styles.refero.design/ai-agents/design-md-examples) [Mobbin 图片说明](https://docs.mobbin.com/mcp/features)

**EVIDENCE**

上述优先引用产品官方文档；可确认的资料日期包括 Mobbin MCP 于 2026-05 发布、AI credits beta 于 2026-10-12 开始，DESIGN.md 示例页标注其文档不是官方品牌指南。[Mobbin 发布公告](https://www.businesswire.com/news/home/20260511053592/en/Mobbin-Launches-MCP-Server-Giving-AI-Tools-621500-Real-App-Screens-to-Reference) [Mobbin credits](https://docs.mobbin.com/ai-credits)

**GAPS**

本次在 Page Flows、Land-book、Lapa Ninja、Design Systems Surf 的官网／公开文档检索中未找到官方 MCP 或 AI 接口说明；这不证明其不存在。ScreensDesign、Pixlpin、InspoAI 的公开资料未核实到完整工具名及精确图片传输格式；缺少足以代表整体用户口碑的独立评测样本。

### 4.10 Figma 官方 MCP

**FINDINGS**

1. **形态与额度（截至 2026-12）**：远程端 `https://mcp.figma.com/mcp`，官方推荐；在客户端添加 HTTP MCP 后，以 Figma 账号 OAuth 登录。桌面端由 Figma 桌面应用启用，地址 `http://127.0.0.1:3845/mcp`，适用于需要本地应用/当前选区的场景；要求 Professional、Education、Organization、Government 或 Enterprise 的 Dev/Full seat。远程端功能更广。读取类工具额度：View/Collab 各计划每月 20 次；Professional Full/Dev 每日 200、每分钟 10 次；Organization 200/15；Enterprise 600/20；Education 同 Professional。Starter 的 Full/Dev 为不支持。部分写入工具免计额度；写入非草稿文件要求远程端、Full seat 和编辑权限。官方文档对 Government 是否支持远程端说法冲突，见 GAPS。[连接与安装](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/) · [桌面端](https://developers.figma.com/docs/figma-mcp-server/local-server-installation/) · [额度](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/)

2. **工具清单**（用途压缩列示；完整名称照录）：

| 类别 | 工具名：用途 |
|---|---|
| 读取 | `download_assets`：导出/原图；`export_video`：动画 MP4；`get_code_connect_map`：组件映射；`get_code_connect_suggestions`：映射建议；`get_comments`：评论；`get_context_for_code_connect`：映射模板元数据；`get_design_context`：节点设计上下文/代码；`get_figjam`：FigJam XML；`get_generative_plugin`：插件源码；`get_libraries`：库列表；`get_metadata`：轻量结构；`get_motion_context`：动画数据；`get_screenshot`：截图；`get_shader`：shader 源码；`get_variable_defs`：变量/样式；`list_file_shaders`：文件 shader；`list_generative_plugins`：插件列表；`list_shaders`：shader 列表；`search_design_system`：搜组件/变量/样式；`whoami`：身份/套餐/seat。 |
| 写入 | `add_code_connect_map`：建立映射；`create_generative_plugin`：建插件；`create_new_file`：建空文件；`create_shader`：建 shader；`generate_diagram`：生成 FigJam 图；`generate_figma_design`：网页转设计层；`generate_image`：生成图片；`generate_vector_illustration`：生成矢量图；`html_to_figma`：HTML 转设计层；`send_code_to_figma`：项目导入 Make/代码层；`send_code_connect_mappings`：确认映射建议；`update_generative_plugin`：更新插件；`update_shader`：更新 shader；`upload_assets`：上传图片/SVG；`use_figma`：读写/编辑 Figma 内容。 |
| Weave | `weave_list_tools`：列工作流；`weave_get_tool_inputs`：查输入；`weave_upload_asset`：上传输入资产；`weave_run_tool`：运行工作流；`weave_get_tool_run_output`：取运行结果；`weave_cancel_tool_run`：取消运行；`weave_find_model`：查模型；`weave_run_model`：运行模型；`weave_get_model_run_output`：取模型结果。 |
| MCP prompt | `create_design_system_rules`：生成项目规则文件。 |

`get_code_connect_suggestions`、`get_context_for_code_connect`、`send_code_connect_mappings` 是 Figma/skill 工作流调用的辅助工具。工具完整表及远程标记见[官方工具文档](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/)。

3. `create_design_system_rules` 生成适配代码库、设计系统和技术栈的规则文件。官方建议保存到 `rules/` 或 `instructions/`；规则主题包括 token、组件库、框架/库、资源管理、图标、样式、项目结构。示例路径有 `CLAUDE.md`、`.cursor/rules/`；官方页面未明确推荐 `AGENTS.md`。[规则与示例](https://developers.figma.com/docs/figma-mcp-server/add-custom-rules/)

4. **控制返回体积**：大设计先用 `get_metadata` 看轻量 XML，再对目标节点取 `get_design_context`；官方工作流也建议响应过大时这样缩小范围。`get_screenshot` 每次一个节点、PNG，可返回 URL 或用 `enableBase64Response` 内联；截图更耗 token。`download_assets` 每次最多 20 个节点，返回临时 URL；原图最多 20 张，超出会标 `rawImagesTruncated`。`get_design_context` 默认 React + Tailwind，可在提示词中要求其他框架；远程端的 `clientFrameworks` 用于选 Code Connect 标签，不是通用输出格式参数。官方没有记录可选输出序列化格式。[工具文档](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/) · [大选区建议](https://developers.figma.com/docs/figma-mcp-server/avoid-large-frames/)

5. **提示词/工作流与客户端安装**：复制具体 frame/layer 的 **Copy link to selection** 链接；提示目标框架、复用组件、代码路径及布局要求。先取设计上下文；过大则 metadata 后按节点重取；再截图、下载所需资产、按项目规范实现并对照设计验证。官方推荐 skills，如 `figma-use`、`figma-code-connect`、`figma-code-workflows`、`figma-spec`。Claude Code 插件命令 `claude plugin install figma@claude-plugins-official`；Cursor Chat 用 `/add-plugin figma`；VS Code 可用 `vscode:mcp/by-name/com.figma.mcp/mcp`，或在 `mcp.json` 配远程地址；Codex App 从 Plugins 安装 Figma。没有插件的客户端可从官方 skills 仓库手动安装。[客户端安装](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/) · [Skills](https://help.figma.com/hc/en-us/articles/39166810751895-Figma-skills-for-MCP)

6. **2026 新能力**：Figma 官方 Config India 2026 发布信息称 MCP 提速、减少 token，支持代码层、Specs 读写创建、视觉资产和 Weave 工作流；点名新工具 `html_to_figma`、`generate_image`。当前工具还支持 `use_figma` 写入 Design/FigJam/Slides/Specs、`send_code_to_figma` 导入 Make/代码层；Make 可按项目列出资源文件供 agent 选择，FigJam 可读写图表，设计系统可搜库并做 Code Connect 映射。Config India 官方发布于 2026 年 10 月。[官方发布](https://www.figma.com/blog/build-by-design/) · [Make 资源](https://help.figma.com/hc/en-us/articles/42495172049303-Make-resources-and-MCP)

7. **开发者抱怨**：近期讨论集中在远程 OAuth/客户端白名单限制、额度偏紧；另有用户报告 MCP 已返回数据但 Cursor agent 未使用，以及 Code Connect 输出不稳定。Figma 官方也记录了选区过大、请求变慢和 token 超限问题。社区发帖是个例，不能据此推断普遍故障。[HN 讨论](https://news.ycombinator.com/item?id=49922729) · [Cursor 讨论，2026-01-26](https://forum.cursor.com/t/figma-mcp-tool-fetches-data-successfully-but-cursor-ai-fails-to-retrieve-recognize-it/149888) · [Figma 论坛反馈](https://forum.figma.com/report-a-problem-6/dev-mode-mcp-get-design-context-returns-code-connect-output-sometimes-raw-react-tailwind-other-times-is-this-expected-57542)

**对一个只读的设计资产服务，最值得抄的 3 点**
- 先给轻量结构，再按节点取细节，限制大响应。
- 把设计上下文、变量、截图、资产和代码映射拆成独立工具。
- 用 rules/skills 固化“取上下文→截图→取资产→实现→验证”的工作流。

**EVIDENCE**

上述每条 FINDINGS 均附对应官方文档或社区原帖链接；官方实时文档多数未显示发布日期，Config India 日期为 2026 年 10 月。

**GAPS**

Government 远程端存在官方文档冲突：开发者文档称仅支持桌面端，Help Center 指向专用远程地址 `https://mcp.figma-gov.com/mcp`。官方资料未明确推荐 `AGENTS.md`，也未给 `get_design_context` 定义通用输出格式参数。

### 4.11 五个前端设计类技能包的内容组织

**FINDINGS**

| 项目 | 安装方式 | 规模与流行度（约，截至 2026-12-06） |
|---|---|---|
| UI UX Pro Max | `npm i -g ui-ux-pro-max-cli && uipro init --ai codex`；也支持 Claude 插件市场。 | 194 条行业推理规则、141 条 UX 指南、80 种 UI 风格、22 个技术栈；约 15.7 万 stars。[README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill#installation) |
| Impeccable | `npx impeccable install`，然后在 agent 中运行 `/impeccable init`。 | 24 个命令、62 条确定性检测规则；生成项目上下文 `PRODUCT.md`、`DESIGN.md`；约 12 万 stars。[README](https://github.com/pbakaus/impeccable) |
| Anthropic `frontend-design` | Claude Code：`/plugin marketplace add anthropics/skills`，再安装 `example-skills` 插件。 | 单项设计 skill，主体为 `SKILL.md`；约 20.3 万 stars 是整个 skills 仓库数据，不是单项 skill。[仓库说明](https://github.com/anthropics/skills) |
| Vercel Web Interface Guidelines | `npx skills add https://github.com/vercel-labs/agent-skills --skill web-design-guidelines` | 官方指南是持续更新的分类规则清单；skill 另附固定上游 commit 的规则快照。约 1.3 千 stars。[指南](https://github.com/vercel-labs/web-interface-guidelines) · [skill](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md) |
| Remotion | `npx remotion skills add`；或 `npx skills add remotion-dev/skills` | README 列出 14 个 skills，含总入口、制作、渲染、字幕、地图、文档等；skills 仓库约 500 stars 是 2026-01 issue 的历史数。[README](https://github.com/remotion-dev/skills) |

**规则原文**
1. Impeccable：“Inter for everything. Purple-to-blue gradients. Cards nested in cards...” [README](https://github.com/pbakaus/impeccable)
2. Anthropic：“The subject's industry, subject matter, materials, and vernacular are where distinctive visual choices come from.”
3. Anthropic：“fade-and-slide-up entrances on each section and hover transitions on every card are the generic default and read as AI-generated.”
4. Anthropic：“Spend your boldness in one place.”
5. UI UX Pro Max：“AI purple/pink gradients”列为示例反模式；其行业规则会按产品类型区别推荐。[README](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
6. UI UX Pro Max：“No emojis as icons (use SVG: Heroicons/Lucide)”
7. Vercel：“Never `transition: all`.”
8. Vercel：“Respect zoom. Never disable browser zoom.” [规则原文](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md)

**5、6**
共同结构是入口/触发条件、分层规则、按需加载资料、执行或检查步骤。有效的组织方式包括：用具体 brief 和产品领域约束审美（Anthropic、UI UX Pro Max）；拆成有明确用途的命令或专题（Impeccable、Remotion）；用可判定规则做审查（Vercel、Impeccable）。需要谨慎的是“反模板”清单也可能被模型套成新模板；Vercel 指南明确是非穷尽清单，且标明品牌偏好并非通用规则。[Anthropic SKILL](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) · [Vercel README](https://github.com/vercel-labs/web-interface-guidelines)

按项目定制有明确做法：UI UX Pro Max 按产品类型、技术栈检索；Impeccable `init` 读取项目并写入产品和设计上下文；Anthropic skill 要求结合 brief 与用户偏好；Vercel 建议项目加入 `AGENTS.md`。Remotion 文档展示的是领域技能与文档检索入口，没查到专用项目设计规则文件。

**写好规则包的 5 条经验**
1. 规则针对具体触发时机，避免宽泛描述。
2. 用可执行、可检查的约束替代“更漂亮”等抽象形容词。
3. 将必须遵守项与风格偏好分开，明确允许的例外。
4. 按任务分层加载资料，保持入口简短。
5. 提供项目上下文入口，并验证规则是否能被模型实际执行。

**EVIDENCE**

- UI UX Pro Max： [README、安装、规则与数据规模](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- Impeccable： [README、检测与项目上下文](https://github.com/pbakaus/impeccable) · [GitHub 仓库元数据](https://api.github.com/repos/pbakaus/impeccable)
- Anthropic： [仓库安装说明](https://github.com/anthropics/skills) · [frontend-design 原文](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Vercel： [指南](https://github.com/vercel-labs/web-interface-guidelines/blob/main/README.md) · [skill 快照说明](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md)
- Remotion： [skills README](https://github.com/remotion-dev/skills) · [Agent Skills 文档](https://www.remotion.dev/docs/agents/skills) · [llms.txt 文档索引](https://www.remotion.dev/llms.txt) · [2026-01 stars 历史讨论](https://github.com/remotion-dev/remotion/issues/6353)

**GAPS**

- GitHub stars 会变化，且 Anthropic 数值属于整个仓库；Remotion 数值是 2026-01 的历史记录，不能视作同日精确横比。
- 没查到 Remotion 官方独立的 AI system prompt；`llms.txt` 是文档索引，不是 prompt。
- 未核实五个项目完整文件总数。

### 4.12 在 Next.js 加 Cloudflare Workers 上实现公开 MCP

**FINDINGS**

1. 截至 2026-12-01，`@modelcontextprotocol/sdk` 最新为 `1.32.2`；无状态写法是在每个请求中创建 `McpServer` 与 `WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined })`，`server.connect(transport)` 后调用 `transport.handleRequest(request)`。该 Web-standard transport 文档明确列出 Cloudflare Workers 支持。官方新一代服务端包已拆为 `@modelcontextprotocol/server`，最新 `2.4.0`；旧 Node transport 曾有覆盖全局 `Response` 的问题，SDK PR 已修复，选 Web-standard transport 可避开 Node transport 路径。[SDK 版本与 transport 类型](https://www.npmjs.com/package/@modelcontextprotocol/sdk) [transport 声明](https://unpkg.com/@modelcontextprotocol/sdk@1.32.2/dist/esm/server/webStandardStreamableHttp.d.ts) [v2 迁移](https://developers.cloudflare.com/agents/model-context-protocol/guides/migrate-to-mcp-sdk-v2/) [Response 修复](https://github.com/modelcontextprotocol/typescript-sdk/pull/1410)

2. Vercel 的包仍叫 `mcp-handler`，仓库现为 `vercel-labs/mcp-handler`；当前 `2.5.0` 使用 `@modelcontextprotocol/server` v2，要求 Node.js 20+，提供 Web-standard handler，可挂 Next.js Route Handler。OpenNext 文档称其使用 Cloudflare Workers 提供的 Node.js API，但 `mcp-handler` 没有明确声明或示例证明 OpenNext/Workers 兼容，不能视为官方验证。1.x 曾有 SDK 导入影响 Next.js 全局 `Response` 的报告；这是旧版历史问题，不足以说明 2.x 仍受影响。[仓库说明](https://github.com/vercel-labs/mcp-handler) [版本](https://www.npmjs.com/package/mcp-handler) [OpenNext runtime](https://opennext.js.org/cloudflare) [历史问题](https://github.com/vercel/mcp-handler/pull/141)

3. Cloudflare `agents` 当前为 `0.34.1`。`createMcpHandler` 面向无状态请求：传入 `McpServer` 工厂，每个请求创建新 server；无需 MCP session 或 Durable Object。`McpAgent` 是有状态、由 Durable Object 支撑的旧 API，现已弃用且功能冻结。Cloudflare 有免鉴权公开模板。单 Worker 可少一套部署、直接复用 Next 路由，但共享 Worker 包体、CPU 与发布故障面；独立 Worker 可隔离这些限制并独立配置，代价是多一套部署与路由运维。[handler](https://developers.cloudflare.com/agents/model-context-protocol/apis/handler-api/) [McpAgent](https://developers.cloudflare.com/agents/model-context-protocol/apis/agent-api/) [公开模板](https://github.com/cloudflare/ai/tree/main/demos/remote-mcp-authless) [版本](https://www.npmjs.com/package/agents)

4. Workers 当前上限为 Free/Paid 均 `64 MiB` 未压缩；Cloudflare 2026-09-04 已移除旧的压缩包体限制。Workers Free CPU 为每请求 `10 ms`；Paid 默认 `30 seconds`，可设至 `5 min`。HTTP 请求无硬性 wall-time 上限，客户端连接期间可流式响应。注意 OpenNext 文档仍写旧的 Free `3 MiB`、Paid `10 MiB` 压缩上限，与 Cloudflare 当前文档冲突，应以新版限制页及变更公告为准。OpenNext 曾有大量 SSG 页面导致 manifest 内联、未压缩包体过大及 Wrangler 字符串限制的报告；该案例是 Next 16/超大页面集，不等同于普通小型构建。[Workers limits](https://developers.cloudflare.com/workers/platform/limits/) [2026-09 变更](https://developers.cloudflare.com/changelog/post/2026-09-04-increased-worker-size-limit/) [OpenNext 旧说明](https://opennext.js.org/cloudflare) [大 manifest 报告](https://github.com/opennextjs/opennextjs-cloudflare/issues/1174)

5. WAF Rate Limiting Rules：Free 有 1 条规则，计数维度为 IP，规则表达式可匹配 Path；按请求头计数仅在 Enterprise Advanced Rate Limiting 等高阶方案可用。规则有跨数据中心延迟，非精确硬限流。Workers Rate Limiting binding 可用任意字符串作 `key`，应用可组合 IP、路径或请求头；周期只能 `10` 或 `60` 秒，按 Cloudflare location 计数且近似，严格全局限额需 Durable Object。Binding 文档未列单独免费调用额度；Worker 本身 Free 限额为 100,000 请求/天，Paid 每月含 10 million 请求。[WAF rules](https://developers.cloudflare.com/waf/rate-limiting-rules/) [binding](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) [Workers 配额](https://developers.cloudflare.com/workers/platform/pricing/)

6. 用量统计可在每个工具回调写 Workers Analytics Engine `writeDataPoint()`，按工具名、客户端标签记录；Free 每日含 100,000 个数据点和 10,000 次查询，Paid 每月含 10 million 个数据点和 1 million 次查询，数据保留三个月。Workers Logs Free 每日 200,000 条、保留 3 天；Paid 每月含 20 million 条、保留 7 天，可采样。MCP `initialize.params.clientInfo` 是请求体字段；Cloudflare handler 上下文提供 `requestInfo?: Request`，但未提供独立 `clientInfo` 属性。`User-Agent` 可从每次请求头读取；仅在初始化中取得的 `clientInfo` 不应假定能关联后续独立工具请求。[AE 写入](https://developers.cloudflare.com/analytics/analytics-engine/get-started/) [AE 价格与保留](https://developers.cloudflare.com/analytics/analytics-engine/pricing/) [Logs 配额](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) [MCP schema](https://modelcontextprotocol.io/specification/2025-11-25/schema#initialize) [handler context](https://developers.cloudflare.com/agents/model-context-protocol/apis/handler-api/)

7. Workers Cache API 的 `cache.put()` 只接受 GET，不能直接缓存 MCP POST 应答；KV 可做应用层结果缓存，但应按工具和参数缓存语义结果，而不是原样复用含 JSON-RPC id 的应答。注册表等独立 GET JSON 可按更新频率设置 `Cache-Control: public, max-age=...`。大量静态文件可用 Workers Static Assets；按 key 查找的数据可放 KV，较大对象可放 R2，再由 Worker 按需读取。[Cache API](https://developers.cloudflare.com/workers/runtime-apis/cache/) [Static Assets](https://developers.cloudflare.com/workers/static-assets/) [OpenNext bindings](https://opennext.js.org/cloudflare/bindings)

8. 子域仅挂 `/mcp` 可用 Workers route，例如 `pattern = "mcp.example.com/mcp*"`、`zone_name = "example.com"`；路由需匹配的代理 DNS，Worker 内再校验精确 pathname。`custom_domain = true` 只绑定 hostname，会把该子域所有路径送到 Worker，不支持仅指定路径。[Routes 配置](https://developers.cloudflare.com/workers/configuration/routing/routes/) [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

**推荐方案：**稳妥路线是单独部署轻量 Cloudflare Worker，使用 `agents` 的 `createMcpHandler` 和免鉴权模板；把 MCP 与 OpenNext 构建、CPU 和发布周期隔离。数据按需经 KV/R2 或静态资源读取，并用 WAF 规则加 Worker rate limit binding 控滥用、用 Analytics Engine 记工具调用。主要风险是 binding 限流仅按 location 近似计数，以及 `mcp-handler` 在 OpenNext/Workers 上缺少官方兼容验证。

**EVIDENCE**

1–2. [SDK transport 声明](https://unpkg.com/@modelcontextprotocol/sdk@1.32.2/dist/esm/server/webStandardStreamableHttp.d.ts)、[Vercel handler](https://github.com/vercel-labs/mcp-handler)
3. [Cloudflare MCP handler 与 agent 文档](https://developers.cloudflare.com/agents/model-context-protocol/)
4. [Workers limits](https://developers.cloudflare.com/workers/platform/limits/)、[OpenNext issue #1174](https://github.com/opennextjs/opennextjs-cloudflare/issues/1174)
5. [WAF Rate Limiting](https://developers.cloudflare.com/waf/rate-limiting-rules/)、[Workers Rate Limiting API](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)
6. [Analytics Engine](https://developers.cloudflare.com/analytics/analytics-engine/)、[Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/)
7–8. [Cache API](https://developers.cloudflare.com/workers/runtime-apis/cache/)、[Routes](https://developers.cloudflare.com/workers/configuration/routing/routes/)

**GAPS**

未查到 `mcp-handler@2.5.0` 在 OpenNext + Cloudflare Workers 上的官方实测兼容声明；未查到 Workers rate-limit binding 单独的免费调用额度或收费条款；未查到 Cloudflare 针对 MCP 的专属限流/防滥用建议。
