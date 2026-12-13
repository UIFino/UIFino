---
name: uifino-component-crafter
description: >-
  为 UIFino 组件库写 shadcn 区块（registry:block）：区块只用 shadcn 基础件和语义类，换肤、明暗、密度、圆角全靠变量；
  按「脚手架 → 写 → 登记 → 静态检查 → mac 截图 + impeccable 检测 → 自己看图修 → 类型检查」流水线交付，可多个代理并行批量做。
  当用户说「做组件」「迁移组件」「批量写区块」「跑组件 skill」时使用。
---

# 组件区块精雕（v4）

> **已暂停（2026-12-13 用户拍板）**：组件独立货架下架，不再单独生产新区块，也不再修存量区块。以后组件只从模板里拆出来，拆件规范定下来之前不要用这个 skill 开新活。原因见 [组件库与三栏实时工作台](../../../docs/模块设计/组件库与三栏实时工作台.md) 的关键决策。

一个区块 = 一个文件夹，交给用户的代码就是仓库里的代码。网站预览、复制源码、`npx shadcn add`、MCP 读的都是同一份。

## 1. 目录

```
src/registry/blocks/<分类>/<名字>/
  <名字>.tsx            区块本体。只引用 @/components/ui/*、@/lib/utils、lucide-react、motion 和本文件夹内的文件
  examples/default.tsx  必有。用户照抄的用法，也是网站预览的内容
  examples/loading.tsx  功能模块必须再给 loading / empty / error 三个；官网区块不需要
  examples/content.ts   示例数据和文案，en / zh 各一份
  meta.ts               标题、描述、标签、参考站、默认皮肤（不交付给用户）
```

- 分类见 `src/registry/blocks/categories.ts`；名字全站唯一，kebab-case。
- 每个示例文件：`"use client"` + `export default function Example({ lang = "en" }: { lang?: "en" | "zh" })`，外层自己负责页面布局（居中、留白、背景）。
- 已有基础件：accordion alert avatar badge breadcrumb button button-group card checkbox collapsible command dialog dropdown-menu empty field hover-card input input-group input-otp item kbd label navigation-menu popover progress radio-group scroll-area select separator sheet sidebar skeleton slider spinner switch table tabs textarea toggle toggle-group tooltip。缺了不要自己造，写进回报。

## 2. 写法规矩

- **颜色只用 shadcn 语义类**：`bg-background` `bg-card` `bg-muted` `bg-primary` `text-foreground` `text-muted-foreground` `border-border` `ring-ring` `bg-chart-1..5` 等，配合 `/透明度`。不许写色值、Tailwind 调色板颜色、`white/black`、`dark:`。
- **圆角按角色只用一档**：外层容器 `rounded-xl`、控件 `rounded-md`（基础件自带）、标签或头像 `rounded-full`。嵌套的内层圆角 = 外层圆角 − 内边距，一般用 `rounded-lg` 或 `rounded-md`。不许 `rounded-2xl` 及以上、不许 `rounded-[..]`。
- **字体只用 `font-heading`**：大标题、刊名这类加 `font-heading`，皮肤决定它是衬线还是无衬线；正文不写字体类，代码用 `font-mono`。不许 `font-serif`、`font-sans`、`font-[...]`。
- **尺寸只用刻度**：`p-4` `gap-3` `text-sm` 这类。不许 `p-[18px]` `text-[13px]`，否则密度切换失效。
- **响应式用容器查询**：根节点 `@container`，内部用 `@md:` `@3xl:`。区块会被放进各种宽度的容器，不能只看屏幕宽度。
- **参数是数据，不是文案碎片**：功能模块收 `items` + 回调 + 一个 `labels` 对象；官网区块收 `title / description / actions / items` 这类，顶层参数控制在 6 个以内。
- **状态色**：正常 `chart-2`、警告 `chart-4`、错误 `destructive`，配合透明度做底色。
- **卡片里的基础件**：皮肤里卡片色和背景色不一定相同，基础件自带 `bg-background` 的地方（如 `FieldSeparator` 的文字底）要改成 `bg-card`，写法同 shadcn 官方登录区块：`className="*:data-[slot=field-separator-content]:bg-card"`。
- **不写注释**。名字起清楚。
- 长文本要截断或换行，390px 宽不能横向溢出。

## 3. 去掉 AI 味

| 不要 | 改成 |
| :--- | :--- |
| 假浏览器框（红黄绿三个点、假地址栏） | 直接放产品界面本身：一块带边框的面板，在容器底边或右边裁掉，开口那侧用 `mask-image` 渐隐 |
| "01 / Features"、№、标题旁的小号等宽编号 | 删掉。只有真正的步骤才编号 |
| 等宽 + 大写 + 加字距的小标签、标题上方的小胶囊 | 删掉，或者用普通正文字号 |
| 凑数的统计（10,000+、99.9%）、Acme、John Doe、lorem | 写像真产品的具体内容 |
| 渐变字、发光阴影、背景光晕、网格背景、跑马灯、闪烁的状态点 | 删掉。一个区块只在一处用力 |
| emoji 当图标；混用多套图标 | 只用 lucide-react，一套描边粗细 |
| 每张卡片都 hover 上浮、`transition-all` | 只给真能点的东西做反馈，写明过渡属性 |
| 卡片套卡片 | 用分隔线或留白分组 |

## 4. 参考站：借版式，不照抄

2026-12-02 用同一个首屏做过三路对比（照抄 Linear / 借 Linear 版式自己设计 / 不看参考自由设计），借版式那版最好：构图和照抄一样稳，产品界面讲的是自己的故事；照抄版把别人的界面结构硬套到自己的产品上，还有授权风险；自由设计退回成了模板式的左文右图。所以：

1. 每个官网区块先挑一个做得好的真实页面，`remote.mjs ref <网址> <代号>` 截下来看。
2. **借**：栅格和对齐、标题与正文的字号比例、元素之间的留白节奏、产品界面怎么摆（多宽、从哪儿裁掉）、克制程度。
3. **不借**：对方的产品界面结构、文案、图标组合、品牌元素。产品界面按自己示例产品的真实工作流重新设计。
4. `meta.ts` 的 `reference` 写上参考页和借了什么。

## 5. 流水线

```bash
node scripts/blocks/new.mjs <分类> <名字>        # 脚手架
# …写代码…
node scripts/blocks/lint.mjs <名字>               # 静态检查，0 个 ✗ 才能往下走
# 下面几步由主会话统一跑（本机，同一时间只开一个开发服务器、一个截图进程）
node scripts/blocks/build-registry.mjs           # 登记（生成站点索引和 public/r/blocks/*.json）
node scripts/blocks/serve.mjs 3100               # 开发服务器
node scripts/blocks/shoot.mjs <名字> --base http://127.0.0.1:3100   # 截图 + impeccable 检测
node scripts/blocks/shoot-ref.mjs <网址> <代号>  # 截参考站，存到 .tmp/refs/<代号>/
pnpm typecheck                                   # 全量类型检查
```

- 截图在 `.tmp/blocks/<名字>/`：每个示例的明暗 × 1280/390，加 8 张压力图（换 3 套皮肤、圆角 0/16、密度两档、中文）和两张总览图 `sheet-states.png`、`sheet-stress.png`。`report.json` 里有运行报错、横向溢出和 impeccable 的发现。**每张图都要自己打开看**，对照第 3 节挑毛病。impeccable 第一次用要先 `npm install --prefix .tmp/tools impeccable`。
- 看图 → 修 → 再截，最多三轮。三轮还过不了，把剩下的问题写进回报。
- **独立审查**：由另一个子代理按 [REVIEW.md](REVIEW.md) 挑刺，报告写到 `.tmp/reviews/<名字>.md`。修复子代理按报告处理全部"必须改"和"应该改"，只改自己区块目录里的文件，问题出在共用件或皮肤上的写进回报交主会话。主会话统一登记、类型检查、重拍，再派新的审查子代理复审；复审还没通过的交主会话裁决。
- 子代理只读写文件、跑 `lint.mjs`。开发服务器、截图、登记、类型检查都由主会话排队跑，免得几个子代理同时起浏览器把机器卡死。

## 6. 完成标准

- `lint` 0 个错误，impeccable 0 个发现（有误报就在回报里说明）。
- 明暗两套、桌面和 390 宽的截图自己看过，没有溢出、没有看不见的字、没有错位。
- 登记、全量类型检查通过。
- 独立审查结论为"通过"。
- 不碰别人的区块、不改 `src/components/ui`、不提交 git。
