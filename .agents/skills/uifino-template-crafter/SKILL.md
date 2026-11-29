---
name: uifino-template-crafter
description: >-
  为 UIFino「04 模板（Templates）」单点精雕或批量扩充自包含多文件真实工程与单页模板卡槽（project/ 真实路由与模块化积木源码 + source.ts 多文件原文包 + sandbox.tsx 同源真机视图 + thumbnail.tsx 封面 + meta.ts 配置），自动注册并回写 docs/资产扩充/04-模板/ 三级进度。
  当用户说「精修某套模板」「生产新模板」「按整站工程/单页模板进度表做模板」「跑模板 skill」时激活。
---

# UIFino 模板自包含多文件精雕 Skill (`uifino-template-crafter`)

每套模板必须在独立目录 `src/registry/templates/<slug>/` 内交付**100% 干净可运行的真实多文件源码树（`project/` + `source.ts`）**，并且由 `sandbox.tsx` **同源挂载渲染同一批页面组件**，确保「网页预览沙盒看到的每一页 = 网页代码树看到的每一行 = 用户下载 `.zip` 或跑命令行拿回家的真实工程」。

## 铁律与红线

1. **禁止单文件演示糊弄，强制真实多文件拆分（`project/`）**：
   - **整站工程（`kind: "starter"`）**：在 `project/` 下必须提供：
     - `project/DESIGN.md`：本套模板专属根目录设计规范与防丑禁令（不少于 30 行，供用户本地 AI 后续扩写第 6、第 7 个新业务页面时读取）；
     - `project/src/styles/tokens.css`：完整配齐深浅双主题的 `--tpl-*` CSS 变量；
     - `project/src/components/shell.tsx`：共享顶部吸顶导航栏与建筑感页脚（接收可选 `mode?: "dark" | "light"` 与 `onNavigate?: (path: string) => void`：在站内预览沙盒传 `onNavigate` 实现无刷新点跳，用户下载到本地独立运行时自动退化为原生 `<a href="...">` 多页跳转）；
     - `project/src/components/<section>.tsx`：按职责拆分的独立复用子组件（严禁把整站几百行全堆进一个文件）；
     - `project/src/app/**/page.tsx`：`meta.ts` 的 `routePages` 声明了几个路由（如 `/`、`/pricing`、`/docs`、`/changelog`、`/login`），`project/src/app/` 下就必须一一对应真实路由文件！每个 `page.tsx` 同时具名导出视图组件（如 `export function PricingView({ mode, onNavigate })` 供 `sandbox.tsx` 同源调用）与零参数默认导出（`export default function PricingPage() { return <PricingView />; }` 确保下载为独立 Next.js 15 工程时 `next build` 零报错）。
   - **单页模板（`kind: "page"`）**：在 `project/` 下必须提供 `DESIGN.md`、`src/styles/tokens.css`、至少 2 个职责清晰的模块化子积木（`src/components/*.tsx`）以及组装完毕的页面入口（`src/app/<scene>/page.tsx`）。
   - **相对路径铁律**：`project/src/` 内部组件互引一律使用干净的相对路径（如 `../components/shell` 或 `../../components/shell`），严禁在 `project/` 内使用 `@/` 别名以免与主站路径冲突。
2. **零后端黑盒绑定与真实业务文案**：
   - 纯前端视图工程保持零数据库、零第三方鉴权 SDK 强绑，保证用户下载解压后 `pnpm install && pnpm dev` 30 秒内跑起完整界面；
   - 严禁出现 `lorem ipsum`、`10,000+ happy users` 或 `DESIGN.MD VERIFIED` 等虚假营销口号。
3. **明确关联真实组件积木**：`detailOverride.includedBlocks` 必须映射到 `src/registry/components/` 中真实存在的组件路径，杜绝 404 死链。
4. **单目录隔离防冲突**：单路会话只允许读写 `src/registry/templates/<slug>/` 目录，汇总注册统一走 [sync-templates-index.mjs](./scripts/sync-templates-index.mjs)。

---

## 标准 5 步作业流

### 第 0 步：读进度表领任务
读取 `docs/资产扩充/04-模板/整站工程.md` 或 `单页模板.md`，将目标 `<slug>` 标记为 `进行中`：
```bash
node .agents/skills/uifino-template-crafter/scripts/update-progress.mjs --id <slug> --status 进行中
```

### 第 1 步：在 `project/` 下编写分文件真实源码与 `DESIGN.md`
在 `src/registry/templates/<slug>/project/` 下按上述结构创建 `DESIGN.md`、`src/styles/tokens.css`、`src/components/*` 与 `src/app/**/page.tsx`。

### 第 2 步：运行多文件源码打包器生成 `source.ts`
运行脚本自动扫描 `project/`（若为 `starter` 自动补齐干净可运行的 `package.json`、`tsconfig.json`、`postcss.config.mjs`、`next.config.ts`、`src/app/globals.css`、`src/app/layout.tsx` 与 `README.md`），输出 `src/registry/templates/<slug>/source.ts`：
```bash
node .agents/skills/uifino-template-crafter/scripts/bundle-template.mjs <slug>
```

### 第 3 步：编写同源 `sandbox.tsx`、专属封面 `thumbnail.tsx` 与名片 `meta.ts`
1. `sandbox.tsx`：直接 `import` `./project/src/app/...` 下的具名视图组件，根据 `activePath`、`mode` 与可选 `onSelectRoute` 切换渲染，严禁复制粘贴第二份重复 JSX；
2. `thumbnail.tsx`：导出 `<PascalSlug>Thumbnail({ mode })` 渲染列表页高辨识度封面；
3. `meta.ts`：导入 `./source` 的 `filesSource`，绑定 `SandboxComponent`、`ThumbnailComponent`、`filesSource` 与 `detailOverride`。

### 第 4 步：硬门禁质检、自动汇总索引与三级进度回写
```bash
node .agents/skills/uifino-template-crafter/scripts/validate-template.mjs <slug>
node .agents/skills/uifino-template-crafter/scripts/sync-templates-index.mjs
node .agents/skills/uifino-template-crafter/scripts/update-progress.mjs --id <slug> --status 已完成
pnpm typecheck
```
