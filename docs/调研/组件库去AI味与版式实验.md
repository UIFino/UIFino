# 组件库去 AI 味与版式实验

- **用途**：组件库 v4 换底座的依据。对应模块：[组件库与三栏实时工作台](../模块设计/组件库与三栏实时工作台.md)
- **日期**：2026-12-02
- **状态**：已定稿

## 一、友商怎么搭组件库（前一轮调研结论）

| 做法 | 谁在做 | 我们 v3 的情况 |
| :--- | :--- | :--- |
| 基础件 → 区块 → 模板三层，区块引用基础件 | shadcn、shadcnblocks（3503 区块）、coss（56 基础件拼 531 个界面） | 10 个组件只依赖 react 和图标库，按钮自己画了 39 次 |
| 一套行业标准颜色变量，组件只写语义类 | shadcn、coss、HeroUI；21st.dev 写进上传规则 | 自定义 17 个 `--ui-*`，作者手工绑定 |
| 视觉风格放样式层，组件代码一份 | shadcn create 8 种风格、Radix Themes 两个乘数控间距和圆角 | 每个组件自己接密度变量，3 个没接上 |
| 示例就是交付代码，预览用 iframe | Magic UI、Aceternity、21st.dev、shadcn blocks | 另有站内专用 `demo.tsx` 和打包脚本 |

出处：[shadcn registry-item](https://ui.shadcn.com/docs/registry/registry-item-json) · [shadcn theming](https://ui.shadcn.com/docs/theming) · [coss](https://coss.com/ui/particles) · [21st 上传规则](https://help.21st.dev/publishing/quick-start.md) · [Radix spacing](https://www.radix-ui.com/themes/docs/theme/spacing)

## 二、顶级产品站怎么展示产品界面（没有一家用假浏览器框）

| 站点 | 产品图是什么 | 怎么框 |
| :--- | :--- | :--- |
| Resend | 真实后台截图 | `rounded-2xl` + 一侧 `mask-image` 渐隐 |
| Clerk | 真实组件截图 | 百分比圆角 + 阴影变量 |
| Stripe | 用 HTML 重建的界面，文字可选中 | 面板浮在装饰背景上 |
| Attio | HTML 重建的对话、日志、表格 | — |
| Raycast | 分层的界面碎片，列表跑出面板边 | 裁切 + 背景 |
| Supabase | 明暗两套截图 | `object-cover` 贴底裁切 |
| Vercel | 真实截图 + 混合模式的主视觉 | `rounded-sm/md` 为主 |

8 家首页源码里都没有 `browser-frame` / `window-controls` 这类假窗口标记。替代做法：直接放界面或真实截图、在容器边裁掉、开口一侧渐隐、放在有样式的背景上、1px 边框配双层阴影。

## 三、去 AI 味规则来源

- impeccable（约 12 万星）自带 59 条可自动检测的规则，已接进截图步骤：标题上方小胶囊、小编号标签、渐变字、发光阴影、背景光晕、卡片套卡片、跑马灯、闪烁状态点、对比度、行长等。[impeccable](https://github.com/pbakaus/impeccable)
- Anthropic frontend-design：编号只用于真正的步骤；每段都淡入上滑、每张卡片都悬停是 AI 默认；只在一处用力。[原文](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)
- Vercel 界面指南：子圆角 ≤ 父圆角且同心；不用 `transition: all`；边框配至少两层阴影。[原文](https://github.com/vercel-labs/web-interface-guidelines)
- 我们自己补的（impeccable 没有）：交付代码不写注释、圆角只用 `--radius` 推出来的几档、不画假浏览器框、不用等宽大写小标签、不写死颜色和 `dark:`。全部写进 `scripts/blocks/lint.mjs`。

## 四、照抄 / 借版式 / 自由设计 实验

**做法**：同一个需求（虚构部署平台 Halcyon 的首屏，要带产品界面）、同一个皮肤（linear 暗色）、三个 sonnet 子代理各做一版，都走同一条流水线，静态检查和 impeccable 全部 0 问题。

| 路 | 做法 | 结果 |
| :--- | :--- | :--- |
| A 照抄 | 按 linear.app 首页截图逐项量尺寸复刻，只换文案 | 构图稳、好看；但部署内容被硬塞进工单系统的界面结构，讲不清自己的产品；照抄别人作品再分发有授权风险 |
| B 借版式 | 借骨架、比例、留白节奏和克制程度，产品界面自己设计 | **最好**。构图和 A 一样稳，部署详情面板（流水线、构建日志、预览地址、回滚）一眼看懂产品 |
| C 自由设计 | 不看参考，只读设计技能包 | 退回左文右图模板，边距不匀、下方大片空白，手机上面板被裁 |

**结论**：照抄好看的原因是构图和节奏，这两样借过来就够了；产品界面和内容必须按自己的产品重新设计。B 已转正为区块 `hero-product-panel`，A、C 不进注册表。规范写进 [SKILL.md](../../.agents/skills/uifino-component-crafter/SKILL.md) 第 4 节。
