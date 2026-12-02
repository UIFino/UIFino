# 视频画面去 AI 味

- 状态：已定稿
- 最近更新：2026-12-02
- 用途：给 AI 写的 HTML/CSS 宣传片画面（HyperFrames：HTML + GSAP 渲染成 MP4）定一套可执行的视觉规矩和可自动跑的 lint 检查，让成片不再一眼看出是 AI 做的。
- 适用范围：`src/registry/videos/*` 下所有视频合成。规则供写片的 agent 读，lint 供提交前自动拦截。

产品负责人的四条原话投诉，本文放在最前面：

1. 「圆角不一」
2. 「喜欢写注释」（画面上出现 `// REAL PRODUCT STAGE` 之类的说明字）
3. 「喜欢标小数字 + 描述」（`01 — Feature`、小号等宽数字、时间码加说明）
4. 「一说到网页产品，就弄一个很假的浏览器的边框，非常非常假」

---

## 0. 证据来源

| 来源 | 取到了什么 |
|---|---|
| 本机 `impeccable` skill，`reference/craft-floor.md` | 「Refuse」清单：eyebrow（小标签）直接禁，没有例外；章节编号 01/02/03 除非顺序本身有信息；渐变文字；玻璃模糊当装饰；彩色粗边；硬偏移阴影；等宽字体当「技术感」戏服；emoji 或 unicode 符号当图标；卡片套卡片；英雄指标模板（大数字 + 小标签）；装饰性迷你折线图、进度环；网格线和斜纹背景要有真实画布才允许；`feTurbulence` 噪点被列为业余。圆角基线：卡片 12–16px，药丸只给小控件。阴影只声明一次，边框或阴影二选一。 |
| 本机 `frontend-design` skill | 反对 Inter / Roboto / Arial、紫色渐变配白底、可预测布局；要求选定一个明确方向并精准执行；「Spend your boldness in one place」。注意它同时鼓励渐变网格、噪点、颗粒叠层，这几样放进视频恰好变成新的 AI 特征，本文在第 2 节对它们设了上限。 |
| 本机 `ui-ux-pro-max` skill | 通用清单：不用 emoji 当图标，图标统一一套，边框要看得见，对比度 4.5:1。偏网页，对视频帮助有限。 |
| `docs/调研/AI接入友商调研.md` | 提醒「反模板清单也可能被模型套成新模板」，Vercel 指南明确非穷尽、品牌偏好不是通用规则。第 5 节专门应对。 |
| [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/main/command.md) | 已读。里面没有圆角、阴影、配色规则，面向网页交互。能借用的只有排版细节：`text-wrap: balance`、`tabular-nums`、弯引号、`⌘&nbsp;K` 用不换行空格、数字用 `Intl` 格式化。 |
| 社区 AI slop 清单：[Impeccable 反模式](https://www.mintlify.com/pbakaus/impeccable/concepts/anti-patterns)（抓取时返回 410，仅见搜索摘要）、[pixelslop 模式目录](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)、[uxdesign.cc 去 slop 文](https://uxdesign.cc/how-to-de-slopify-your-designs-4c40c57c1dc9)（抓取 403，仅见摘要） | pixelslop 给出可编程的判定口径：圆角 8–20px 加阴影的块超过 4 个就算；卡片嵌套；同尺寸卡片 3 个以上；英雄指标；小于 120x60 的装饰折线图；非代码内容用等宽字体超过 2 处；深色底加两处以上彩色发光阴影。该目录没有覆盖假浏览器边框和假头像，这两项由本文自己补。一个有意思的说法：slop 就是「没有作者的设计」。 |
| 画面制作工具 [Screen Studio 背景设置](https://screen.studio/guide/background) | 已读。可设 padding、圆角、inset、阴影；padding 设 0 就没有背景，画面铺满。这是「全出血」的现成参数。 |
| [Arc 发布视频解读](https://offmenu.substack.com/p/three-reasons-arcs-launch-video-went) | 已读。重点在叙事（先讲问题再讲产品，用真实场景和人的反应），没有讲 UI 怎么上屏。 |

资料局限：本次联网搜索没有找到任何一篇逐帧拆解 Linear、Vercel、Raycast、Stripe、Apple 发布视频的文字。第 3 节对这些片子的做法描述，来自对成片的观察，每条标了「已核实页面」或「需看片确认」。写进规范前，请有人把标注「需看片确认」的片子各看一遍。

---

## 1. 特征清单（Tell List）

每条格式：长什么样 / 为什么像 AI / 改成什么。「现片」栏指向 `aperture-cinema-launch` 里的真实位置，路径前缀 `src/registry/videos/aperture-cinema-launch/project/src/video/`。

### 1.1 产品负责人点名的四条

#### T1 圆角不一

- 长什么样：同一帧里 6px、12px、16px、999px 并存；截图外框 16，聚光框 12，徽标 6，药丸 999，彼此没关系。外框和内层圆角一样大，角上出现「肚子」。
- 为什么像 AI：AI 每写一个元素就现编一个圆角数，没有「全片一套尺子」的概念。人做设计会先定一把圆角尺，嵌套时内圆角等于外圆角减去间距。
- 改成：全片只用一套圆角尺（第 2.1 节）；嵌套按公式算；圆角只在真有圆形元素时才用 999。
- 现片：
  - `cinema-layers.tsx:185` 外框默认 16
  - `cinema-layers.tsx:345` 聚光框 12
  - `scenes/beat-02-03-world.tsx:331` 提示条 12，`:362` 快捷键徽标 6
  - `scenes/beat-01-opening.tsx:97`、`beat-02-03-world.tsx:228`、`beat-04-whip-morph.tsx:155`、`beat-05-outro.tsx:113` 药丸 999
  - 全片共 4 个不同圆角值：999 / 16 / 12 / 6，且 16 与 12 没有倍数或差值关系。

#### T2 画面上的「注释」

- 长什么样：角落小胶囊写着 `REAL PRODUCT 2.5D STAGE`、`DETERMINISTIC CODE CINEMA · ZERO LICENSE LOCK`；说明镜头手法的字、阶段名、技术名词。
- 为什么像 AI：agent 把「给自己看的施工说明」当成了画面文案。观众不需要知道这是第几层舞台、用了什么渲染。
- 改成：画面上只放观众需要读的话：产品自己的界面文字、一句主张、结尾的网址。施工说明写在代码注释里，不进画面。
- 现片：
  - `scenes/beat-02-03-world.tsx:252` `REAL PRODUCT 2.5D STAGE`（外加 `:228-250` 整个胶囊）
  - `scenes/beat-04-whip-morph.tsx:243-250` `DETERMINISTIC CODE CINEMA · ZERO LICENSE LOCK`
  - `scenes/beat-05-outro.tsx:131-139` `NATIVE MIT · HYPERFRAMES · REMOTION`

#### T3 小数字 + 描述（eyebrow 标签）

- 长什么样：标题上方一行小号、大写、加宽字距的等宽字，常带编号或圆点：`01 — FEATURE`、`● BRAND`、`00:12 / 载入`、`STEP 2`。
- 为什么像 AI：这是 AI 默认的「高级感补丁」。它没有信息量，只是在模仿杂志和开发者工具的皮肤。Impeccable 把它列为没有例外的禁令。
- 改成：删掉。标题自己撑得住。如果顺序真的重要（比如「三步」），把「3」做成画面里的大动作或进度，不做小标签。
- 现片：
  - `scenes/beat-01-opening.tsx:94-121` 带圆点的大写等宽品牌标签
  - `scenes/beat-04-whip-morph.tsx:155-180` 同款
  - `scenes/beat-05-outro.tsx:131-139` 大写字距小字
  - `scenes/beat-04-whip-morph.tsx:222-240` 3px 细进度条加下面的小字，同属这一类装饰。

#### T4 假浏览器边框

- 长什么样：顶部一条栏，左边三个小圆点（红黄绿或灰色），中间一个药丸形地址栏写着网址。
- 为什么像 AI：AI 一遇到「网页产品」就套模板，把「这是个网站」翻译成「画一个浏览器」。真实的发布片几乎不这样做。圆点和地址栏是画的，不是真的，反而暴露「这是 mock」。
- 改成：见第 3 节。核心做法是满屏裁切真实界面，或把单个组件从页面里「拎」出来。
- 现片：
  - `cinema-layers.tsx:259-303` 整条假栏；`:273-286` 三个 9px 圆点；`:287-300` 药丸地址栏；`:186` 默认网址 `aperture.studio`；`:187` `showChrome = true` 默认打开。
  - `scenes/beat-02-03-world.tsx:283`、`scenes/beat-04-whip-morph.tsx:132` 把 `siteUrl` 传进 `chromeTitle`，等于每次都强制画出地址栏。

### 1.2 其他常见特征

| 编号 | 特征 | 长什么样 | 为什么像 AI | 改成什么 | 现片位置 |
|---|---|---|---|---|---|
| T5 | 渐变文字 | 标题用 `background-clip:text` 填紫蓝渐变 | 最广泛认可的 slop 标志，Impeccable 禁用 | 强调靠字重、字号、单一实色 | 本片未发现 |
| T6 | 到处是玻璃 | `backdrop-filter: blur`、半透明白底、一圈 1px 亮边，面板层层叠 | 2021-22 年流行后变成 AI 拐杖 | 全片最多 1 处有明确用途的模糊（比如聚焦时虚化背景），不给面板用 | `cinema-layers.tsx:242-257` 顶部高光线、`:356-379` 斜扫高光，`scenes/beat-02-03-world.tsx:150` 注释写明「glass specular sheen」 |
| T7 | 紫蓝渐变和霓虹 | 深底加紫到蓝渐变光斑，强调色发光 | AI 的默认「科技感」调色 | 颜色从产品自己的品牌来；背景用实色或极低对比的单色明暗 | `cinema-layers.tsx:50-60` 两团随时间游走的彩色光晕背景 |
| T8 | 彩色发光阴影 | `box-shadow: 0 0 80px 强调色` | 零偏移的彩色光晕是装饰，不是深度 | 阴影只用偏移加柔化的中性色，且一个元素只一套 | `cinema-layers.tsx:221` 80px 强调色辉光，`:347` 聚光框 36px 辉光，`scenes/beat-05-outro.tsx:120` 按钮 54px 彩色阴影 |
| T9 | 所有阴影一样软 | 每个元素都是同一条 `0 20px 60px rgba(0,0,0,.4)` | 没有「光从哪来」的统一逻辑 | 全片定 1 个光源方向，阴影按层级分 2 档（近、远） | `cinema-layers.tsx:214-227` 四层叠加阴影；`beat-02-03-world.tsx:333` 又一条独立阴影 |
| T10 | emoji 或符号当图标 | 🚀 ✨ ⚡ ✦ ● → | 偷懒的图标替代 | 用一套统一线宽的 SVG，或干脆不用图标 | `scenes/beat-05-outro.tsx:126` 箭头字符；`beat-02-03-world.tsx:343` 绿点 |
| T11 | 药丸和徽章泛滥 | 每段文字都装进一个胶囊，里头再带一个小圆点 | 用容器代替排版层级 | 文字直接放在画面上，层级靠字号字重 | 四个场景各有 1 到 2 个：`beat-01:94`、`beat-02-03:228`、`beat-04:155`、`beat-05:113` |
| T12 | 卡片里套卡片 | 圆角块里再放圆角块，再放徽章 | 容器堆叠冒充结构 | 用间距和细线分组，容器最多一层 | 提示条（`beat-02-03:325-371`）在外框里再嵌条目和徽标；外框本身又在舞台里 |
| T13 | 全部居中 | 每一帧都是居中大标题加居中小字 | 居中最安全，不需要决策 | 每支片至少 2 种构图：左对齐、偏心、贴边裁切、大留白 | 四个场景文字几乎都居中（`beat-01`、`beat-05` 的 `justifyContent:center`） |
| T14 | 假指标 | 99.9% 正常运行、10x 更快、1M+ 用户、5 星 | 数字没有出处，是模型编的 | 只用有出处的数据；没有就不放数字 | 本片未发现，但 `beat-05` 的三个技术名词排在一行是同类「撑场面」 |
| T15 | 假头像和假人名 | 一排圆形头像、John Doe、Sarah Chen、Acme Corp | 占位内容没换掉 | 用真实客户（有授权）或删掉这一块 | 本片未发现 |
| T16 | 到处是大写字距等宽小字 | 全片 6 处以上 `uppercase` 加 `letter-spacing` 加等宽字 | 用「字体皮肤」代替设计 | 等宽只给代码、快捷键、真实数据 | `beat-01:114-118`、`beat-04:173-177`、`beat-05:133-136`、`beat-04:243-245`、`beat-02-03:246-249` |
| T17 | 装饰网格线、斜纹、噪点 | 背景铺 1px 网格、点阵、颗粒 | 没有真实「画布」，只是填空 | 背景用实色；颗粒如果要，全片一层，不透明度不超过 0.04 | `cinema-layers.tsx:62-88` `feTurbulence` 颗粒，`:90-100` 暗角 |
| T18 | 所有动画一个味 | 每个元素同一条缓动，同样的上浮淡入，同样 0.4s | frontend-design 自己也说淡入上滑是通用默认 | 一支片一个主动作，其余静止；缓动不超过 2 种 | 多处 `translate3d(0, n px, 0)` 加透明度淡入，见各场景 |
| T19 | 小字过小 | 画面上 10 到 14px 的字 | 网页思维，视频里没人读得清 | 1080p 下正文不小于 28px（竖屏不小于 32px） | `beat-02-03:362-368` 徽标 10.5px，`:246-249` 13-14px，`beat-05:133-136` 13.5px |
| T20 | 英雄指标模板 | 大数字加小标签加辅助统计 | 占位式「数据感」 | 只放真数据，且一帧一个 | 本片未发现 |

---

## 2. 规则与数值

下面所有数值针对 1920x1080 画布；其他尺寸按画面短边相对 1080 等比缩放。写片的 agent 必须遵守；例外要在片子的 `BRIEF.md` 里写明理由。

### 2.1 圆角（一把尺）

全片只允许下表四档加「圆形」。

| 档位 | 值 | 用在哪里 |
|---|---|---|
| r0 | 0 | 全出血画面、整屏裁切的截图、分隔线 |
| r1 | 8px | 快捷键徽标、小标记、输入框里的小控件、标签 |
| r2 | 16px | 提示条、按钮、卡片、聚光框 |
| r3 | 24px | 被「拎出来」的产品窗口、设备屏幕、最大的外框 |
| 圆形 | 50% | 只用在宽高相等的元素：小圆点、头像、鼠标点击涟漪 |

约束：

1. 一支片出现的非圆形圆角值最多 3 档，且全部来自上表。
2. 嵌套时内圆角等于外圆角减去两者间距（外框 24、内边距 8，则内层 16）。内层圆角不得大于外层。
3. 药丸形（圆角大于等于半高，且宽大于 1.5 倍高）默认禁用。唯一例外：片子的主按钮（CTA），全片最多 1 个。
4. 产品界面截图自带的圆角属于产品，不受本表约束，但要做 `overflow:hidden` 裁成与外框一致的圆角，截图边缘不得露出直角。

### 2.2 字体与字号

- 字体族：最多 2 个（一个标题字体，一个正文字体）。等宽字体只有在画面里确实出现代码、命令行、快捷键时才算第 3 个，且只能用在那些内容上。
- 字号阶梯：全片最多 4 档。1080p 推荐：`120 / 64 / 36 / 28`。不要用 12/14/16/18/24/30/36/48/60/72 这套默认阶梯，这正是网页类 AI 的指纹。
- 字重：最多 3 档（常规、中粗、粗）。
- 最小字号：1080p 下 28px，竖屏 32px。产品界面截图里的字不受限。
- 字距：大写加字距 `letter-spacing >= 0.04em` 的文字，全片最多 2 处；标题字距不低于 `-0.04em`（Impeccable 的下限），推荐 `-0.02em`。
- 标题用 `text-wrap: balance`；快捷键用 `⌘&nbsp;K`，中间不拆行。
- 中文片：中文字体与西文字体各取一个，算作同一档字体族，不另外加。

### 2.3 颜色

- 中性色：一条色阶，最多 5 个值（背景、一级文字、二级文字、分隔线、浅底）。
- 强调色：全片 1 个，使用面积不超过画面 10%。可以有 1 个语义色（成功、警告），只出现在产品界面里。
- 画面里（不含产品截图）饱和度大于 0.2 的色相，按 30 度一桶，最多 2 桶；3 桶警告，4 桶失败。
- 禁止：紫到蓝渐变、渐变文字、彩色辉光阴影、霓虹边。
- 渐变：全片最多 1 处，且是同一色相的明暗过渡（用来做光，不用来做装饰）。
- 阴影：一个光源方向；两档（近：`0 8px 24px`，远：`0 32px 80px`，都用 8 到 24% 黑色或深色中性）；单个元素最多 2 层。

### 2.4 标签什么时候才允许出现

默认不允许任何「标签」。只有以下四种情况可以有文字，其他一律删：

| 允许 | 条件 |
|---|---|
| 产品界面自带的文字 | 来自真实截图或忠实复刻，不改写、不翻译成别的词 |
| 一句主张（标题） | 一帧一句，见 2.5 |
| 指向性提示 | 紧贴它说明的那个元素，有引线或明确落点；4 个词以内，以动词开头（「按 ⌘K 搜索」）；全片最多 3 个 |
| 结尾卡 | 品牌名、网址、一个行动，仅此而已 |

禁止：编号标题（01 / 02、STEP 2、`01 — Feature`）、时间码、阶段名、技术栈名单、版本或许可证说明、`//` 或 `/* */` 样子的文字、出现在画面上的镜头手法说明。
例外：如果「第几个」本身是内容（比如「三步完成」并且每一步都在演示），编号要做成大号的画面主体，不能做成小标签。

### 2.5 每帧字数

- 每个镜头的画面文字（不含产品界面）：英文不超过 12 个词，中文不超过 24 个字。
- 一帧只讲一件事：最多 1 个标题，最多 1 个辅助句，最多 1 个指向性提示。
- 整支片的画面文字（不含产品界面）：英文不超过 60 个词，中文不超过 120 个字（30 到 45 秒片），按时长线性放宽。
- 一句话要在画面上停留至少「字数乘 0.25 秒」（中文按字，英文按词乘 0.4 秒），否则观众读不完。

### 2.6 产品界面怎么画

按优先级：

1. 真实截图或真实录屏。首选，且要用当前线上版本。
2. 用真实页面源码在 HTML 里渲染（同样的字体、颜色、间距）。适合需要做动画的场景。
3. 忠实复刻某个组件：数据、文案必须来自真实产品。
4. 禁止：编造的仪表盘、编造的数据、占位头像、`Lorem ipsum`、`John Doe`。

边界：

- 产品窗口不画浏览器或系统窗口的外壳（没有红黄绿点，没有地址栏，没有标签页）。
- 设备外壳只在「设备本身是主题」时才出现，而且要用真实设备的比例和圆角。
- 网页产品的展示方式见第 3 节。
- 截图的裁边要有意识：整屏、半屏、单组件三选一，不要留着页面左右两边的空白。

### 2.7 动作与节奏

- 全片一个主动作，其余尽量静止。
- 缓动最多 2 种（一条减速曲线，一条弹性或匀速曲线）。
- 同一个入场（上浮加淡入）全片最多重复 2 次。
- 镜头里的运动要有目的：推近是为了看清细节，虚化是为了引导视线。

---

## 3. 不画假浏览器，怎么展示网页产品

下表 6 种做法。「已核实页面」表示本次已打开并读到该页面内容；「需看片确认」表示做法来自对该成片的观察，页面是官方入口，请看一遍片子后再引用。

| # | 做法 | 怎么做（HTML/CSS 里的落地） | 参考例子 |
|---|---|---|---|
| 1 | 全出血裁切加推近 | 截图铺满整个画布，不留边；用 GSAP 对一个容器做 `scale` 和 `translate`，镜头从全页推到某个局部。设置里等价于 Screen Studio 的 padding 设 0（[背景设置文档](https://screen.studio/guide/background)，已核实页面） | 产品发布片里最常见的画法。Linear 的发布与更新片、Vercel 的 Ship 大会片都以满屏界面加局部放大为主：[Linear 更新记录](https://linear.app/changelog)、[Vercel Ship](https://vercel.com/ship)（需看片确认；Vercel Ship 页面本身用 YouTube 缩略图展示主题演讲，Opening Keynote 视频 ID `mocT5tlLKG0`，已核实页面） |
| 2 | 把单个组件从页面里「拎出来」 | 只截取一个组件（命令面板、一张卡片、一个菜单），背景换成纯色，组件放大并带一档近阴影。组件外框用 r3（24px）圆角。不画任何窗口外壳 | Raycast 的主页和发布片把命令窗口单独悬浮在纯色壁纸上：[Raycast](https://www.raycast.com/)（需看片确认） |
| 3 | 真实录屏加光标平滑和自动聚焦 | 录真实操作；光标走平滑曲线；点击处才放大，其余时间保持全景。填充背景可选，圆角和阴影可选，外壳不画。Screen Studio 的 padding、圆角、inset、阴影选项就是这套做法的标准参数 | [Screen Studio 背景设置](https://screen.studio/guide/background)（已核实页面）；[Screen Studio 帮助](https://www.screen.studio/help) |
| 4 | 景深与聚焦（虚化加压暗） | 在同一张满屏截图上，把非重点区域用 `filter: blur(6px)` 加压暗到 50% 亮度，重点区域保持清晰并推近。聚光框的圆角使用 r2。不要加彩色辉光 | Apple 的空间计算产品介绍用景深和层级表现界面悬浮，没有任何窗口外壳：[Vision Pro 发布新闻稿](https://www.apple.com/newsroom/2023/06/introducing-apple-vision-pro/)（页面存在，画面做法需看片确认） |
| 5 | 放进真实情境，而不是放进浏览器 | 先拍或画使用的场景和人的反应，再切到界面。界面只在被需要的几秒出现。发布片靠叙事和情绪，UI 不是主角 | Arc 的发布片用餐厅场景、CEO 出镜和真实用例：[解读文章](https://offmenu.substack.com/p/three-reasons-arcs-launch-video-went)（已核实页面）；[原帖视频](https://twitter.com/joshm/status/1753129075487478157)（需看片确认） |
| 6 | 网址当文字用，只在结尾出现 | 不要地址栏。品牌名和网址作为结尾卡的一行字，用标题字体，居于一个有意义的位置（左下、中心偏下） | 大多数发布片的结尾卡都是纯字，不是地址栏截图（需看片确认） |

补充规则：

- 做法 1、2、4 可以组合：先全页，再推近，再把组件拎出来。
- 如果必须让观众知道「这是个网页」，用做法 6 在结尾点明，不在整支片里挂一个假外壳。
- 如果产品本身是浏览器（如 Arc），浏览器界面就是产品，按 2.6 的优先级用真实截图，不另画一层外壳。

---

## 4. Lint 启发式

放在 `scripts/lint-video-frames.mjs`（待实现）。输入一支片的合成产物，输出 `{file, rule, severity, detail}` 列表；有任何 `fail` 就退出码 1。

### 4.1 两层检查

| 层 | 做法 | 用途 |
|---|---|---|
| 静态层 | 读取合成的 HTML、CSS，以及 TSX 里的内联 `style`，用 `postcss`、`parse5`（或 `cheerio`）解析，再加源码正则 | 拦字符串和类名类问题，快 |
| 运行层 | 用 Playwright 加载合成，按时间点（每 0.5 秒一次，或每个场景的起点中点终点）拿 DOM 的 computed style 和 bounding box | 拦几何类问题（三个小圆点排成一排、最终圆角值、字号、可见文字），TSX 的内联样式也能一并覆盖 |

静态层的 TSX 内联样式可能由变量拼出，不可靠，因此圆角、字号、字数、颜色三桶以运行层为准；静态层负责类名、props、字符串。

### 4.2 豁免规则

- 产品界面区域：加 `data-product-ui` 属性的元素及其所有后代，跳过 F1、F2、F3、F7、F8 等文字与圆角规则（它们属于产品，不属于片子）。
- 其他豁免：元素加 `data-lint-ignore="规则编号:原因"`，原因必填，lint 把所有豁免打印到报告末尾供人审。
- 结尾卡：`data-endcard` 区域允许一个药丸 CTA 和一行网址。

### 4.3 硬失败（Fail）

```js
// 公共：遍历可见元素（opacity>0.05 且 display!=none 且 bbox 在画布内），排除 [data-product-ui] 内部
const els = visibleElements(page).filter(e => !e.closest('[data-product-ui]'))

// F1 圆角
const SCALE = new Set([0, 8, 16, 24])
const radii = new Map()                       // 值 -> 元素列表
for (const e of els) {
  const cs = getComputedStyle(e)
  const corners = [cs.borderTopLeftRadius, cs.borderTopRightRadius,
                   cs.borderBottomRightRadius, cs.borderBottomLeftRadius].map(px)
  const r = Math.max(...corners)
  if (r === 0) continue
  const isCircle = Math.abs(e.w - e.h) <= 2 && r >= Math.min(e.w, e.h) / 2 - 1
  if (isCircle) continue
  const isPill = r >= e.h / 2 - 1 && e.w > e.h * 1.5
  if (isPill && !e.closest('[data-endcard]')) fail('F1', '药丸形', e)
  const v = isPill ? 999 : Math.round(r / (scaleFactor)) // scaleFactor = 画布高 / 1080
  radii.set(v, [...(radii.get(v) ?? []), e])
  if (!SCALE.has(v)) fail('F1', `圆角 ${v}px 不在尺子 {8,16,24} 内`, e)
}
if ([...radii.keys()].filter(v => v !== 999).length > 3) fail('F1', '非圆形圆角档位超过 3')
for (const e of els) {                          // 嵌套：子圆角不能大于父圆角
  const p = nearestAncestorWithRadius(e)
  if (p && radiusOf(e) > radiusOf(p) && !isCircle(e)) fail('F1', '内圆角大于外圆角', e)
}

// F2 画面注释
const ANNOT = [
  /^\s*(\/\/|\/\*|<!--|#\s|>>|--\s)/,                  // 以注释符号开头
  /\/\/\s*[A-Z][A-Z0-9 _-]{3,}/,                       // "// REAL PRODUCT STAGE"
  /\b(STAGE|LAYER|BEAT|SCENE|FRAME|DEBUG|TODO|FIXME|PLACEHOLDER|MOCKUP?|WIP)\b/, // 工程词（仅大写匹配）
  /\bF\d{2,4}\b/,                                      // 帧号 F518
  /\b(2\.5D|3D|HUD|DETERMINISTIC|HYPERFRAMES|REMOTION|MIT|SPEC)\b/,  // 技术栈与许可证说明（仅大写匹配）
  /(舞台|图层|镜头\s*\d|节拍|占位|调试|施工|示意)/        // 中文工程词
]
for (const t of visibleTextNodes(els)) if (ANNOT.some(re => re.test(t.text))) fail('F2', t.text, t.el)

// F3 编号 eyebrow 与时间码
const NUMBERED = [
  /^\s*0?\d{1,2}\s*[—–\-·.:|\/]\s*\S+/,                // "01 — Feature" "2 / 5 登录"
  /^\s*0\d\s*$/,                                       // 单独的 "01"
  /^\s*\d{1,2}\s*\/\s*\d{1,2}\s*$/,                    // "03 / 07"
  /^\s*(step|phase|chapter|part|feature|scene|第)\s*0?\d+/i,
  /\b\d{1,2}:\d{2}([:.]\d{1,3})?\b/,                    // 时间码 00:12 或 00:12:03
  /\bTC\s*\d/i
]
for (const t of visibleTextNodes(els)) {
  if (t.text.length <= 40 && NUMBERED.some(re => re.test(t.text))) fail('F3', t.text, t.el)
}

// F4 假浏览器外壳（四道独立判断，任一命中即失败）
// 4a 名字
const CHROME_NAME = /(chrome|traffic|titlebar|title-bar|window-?(controls?|bar|frame)|url-?bar|address-?bar|omnibox|browser-?(frame|bar|chrome|mock|window)|tab-?strip|mac-?dots?|fake-?(browser|window))/i
for (const e of els) if (CHROME_NAME.test(e.className + ' ' + e.id + ' ' + e.getAttribute('data-name'))) fail('F4a', e)
// 4b 源码 props（静态层）：showChrome|chromeTitle|ChromeBar|BrowserFrame|<Browser|<Window
// 4c 几何：同一父元素下 >=3 个等大小(6~16px)的圆形子元素，水平排成一行（y 差<=2，间距<=16），且位于父容器顶部 64px 内
for (const p of els) {
  const dots = p.children.filter(c => isCircle(c) && c.w >= 6 && c.w <= 16)
  const sameSize = dots.length >= 3 && new Set(dots.map(d => d.w)).size === 1
  const oneRow = sameSize && Math.max(...dots.map(d => d.y)) - Math.min(...dots.map(d => d.y)) <= 2
  if (oneRow) fail('F4c', '三个小圆点排成一行', p)
}
// 4d 颜色与网址：红黄绿三色圆点；药丸里放网址且在顶部 64px
const TRAFFIC = ['#ff5f57', '#febc2e', '#28c840', '#ff605c', '#ffbd44', '#00ca4e']
const URLISH = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i
for (const e of els) {
  if (isCircle(e) && TRAFFIC.includes(hex(e.backgroundColor))) fail('F4d', '红黄绿圆点', e)
  if (URLISH.test(e.ownText) && e.bbox.top < 64 + e.parentFrame.top && isPill(e.parent)) fail('F4d', '地址栏', e)
}

// F5 渐变文字
for (const e of els) {
  const cs = getComputedStyle(e)
  const clip = cs.backgroundClip + ' ' + cs.webkitBackgroundClip
  if (/text/.test(clip) && /gradient/.test(cs.backgroundImage)) fail('F5', e)
  if (cs.webkitTextFillColor === 'rgba(0, 0, 0, 0)' && /gradient/.test(cs.backgroundImage)) fail('F5', e)
}

// F6 emoji
const EMOJI = /\p{Extended_Pictographic}|️/u
const KEEP = new Set(['⌘', '⌥', '⇧', '⌃', '↵', '→', '←', '↑', '↓', '⌫', '⎋'])   // 快捷键与箭头豁免
for (const t of visibleTextNodes(els))
  for (const ch of t.text) if (EMOJI.test(ch) && !KEEP.has(ch)) fail('F6', ch, t.el)

// F7 字号过小（按画布高度换算回 1080 基准）
for (const t of visibleTextNodes(els)) {
  const s = t.fontSizePx / scaleFactor
  const min = isVertical ? 32 : 28
  if (s < min - 4) fail('F7', `${s}px`, t.el)
  else if (s < min) warn('W7', `${s}px`, t.el)
}

// F8 字数预算（按场景）
for (const scene of scenes) {
  const words = countWords(scene.visibleText(els))      // 英文按空白拆词，中文按字
  if (words.en > 16 || words.zh > 32) fail('F8', scene.id)
  else if (words.en > 12 || words.zh > 24) warn('W8', scene.id)
}

// F9 字体族数量
const families = new Set(visibleTextNodes(els).filter(t => !isCodeLike(t)).map(t => primaryFamily(t.el)))
if (families.size > 3) fail('F9', [...families])        // 3 个警告，4 个失败
else if (families.size === 3) warn('W9', [...families])

// F10 占位内容
const PLACEHOLDER = /(lorem ipsum|john doe|jane (doe|smith)|acme( corp)?|sarah chen|alex johnson|example\.com|your (company|name) here)/i
const FAKE_AVATAR_URL = /(pravatar|randomuser|ui-avatars|dicebear|picsum|placehold|unsplash\.com\/photos)/i
```

### 4.4 警告（Warn）

警告不挡提交，但报告里列出，由人确认。同一类警告连续出现在两支片里，提升为硬失败候选，回头修改规则。

| 编号 | 检查 | 判定 |
|---|---|---|
| W1 | 大写加字距标签 | 满足 `text-transform:uppercase` 或文本全大写，且 `letter-spacing >= 0.04em`：1 到 2 处警告，3 处及以上失败（F11） |
| W2 | 等宽字体用于非代码文字 | 字体族含 mono，且文字不是快捷键、代码、数据；超过 2 处警告 |
| W3 | 药丸与徽章过多 | 单场景里「圆角大于等于半高、文字不超过 3 个词」的元素超过 2 个 |
| W4 | 卡片嵌套 | 元素有圆角加（边框或阴影或底色），后代里又有一个这样的元素；嵌套 1 层警告，2 层以上失败 |
| W5 | 彩色发光阴影 | `box-shadow` 偏移为 0、blur 大于等于 24px、颜色饱和度大于 0.3；或同一元素阴影超过 2 层 |
| W6 | 阴影千篇一律 | 同一条 `box-shadow` 字符串用在 4 个以上元素上 |
| W7 | 颗粒与暗角 | 出现 `feTurbulence` 且不透明度大于 0.04；或暗角中心透明度大于 0.35 |
| W8 | 毛玻璃 | `backdrop-filter` 带 blur 的元素超过 1 个 |
| W9 | 紫蓝渐变 | 任意 `linear-gradient` 或 `radial-gradient` 色标的色相落在 230 到 290 度，且饱和度大于 0.35 |
| W10 | 装饰网格与斜纹 | `repeating-linear-gradient`，或 `background-size` 小于 80px 的线性渐变重复背景 |
| W11 | 彩色粗边 | 单边 `border-left` 或 `border-right` 大于 1px 且是强调色 |
| W12 | 硬偏移阴影 | `box-shadow` blur 为 0 且偏移不为 0 |
| W13 | 全部居中 | 场景里所有文字块都水平居中（块中心距画布中线小于 3%）；超过 80% 的场景如此，则整片警告 |
| W14 | 假指标 | 文本匹配 `/\b(99(\.9+)?%\|10x\|100x\|\d+(,\d{3})*\+\s*(users\|teams\|customers))/i`；与 `claims.json`（片子提供的有出处数据）不一致则警告，无 `claims.json` 时直接失败 |
| W15 | 头像堆 | 3 个以上相邻圆形图片（宽 24 到 64px）重叠或成排 |
| W16 | 图标混用 | 同片里同时出现 emoji、unicode 符号、SVG 三种图标来源 |
| W17 | 色相桶 | 画面（不含产品）饱和度大于 0.2 的色相按 30 度分桶：3 桶警告，4 桶以上失败 |
| W18 | 缓动单调 | 全片 GSAP tween 使用同一个 ease 加同一个 duration 的比例超过 70% |
| W19 | 对比度 | 文字与背景对比度低于 4.5：1 警告，低于 3：1 失败 |
| W20 | 舞台里的装饰 | 同一场景同时出现「高光斜扫」「彩色光晕」「聚光发光」中的 2 项以上 |
| W21 | 地址文字出现在非结尾 | 网址样式文字出现在 `data-endcard` 之外 |

### 4.5 输出示例

```
FAIL F1  scenes/beat-02-03-world.tsx  圆角 6px 不在尺子 {8,16,24} 内
FAIL F2  scenes/beat-02-03-world.tsx  画面注释: "REAL PRODUCT 2.5D STAGE"
FAIL F4a cinema-layers.tsx            类名/props 命中 chromeTitle / showChrome
FAIL F4c cinema-layers.tsx            三个 9px 圆点排成一行
WARN W2  scenes/beat-04-whip-morph.tsx 等宽字用于非代码文字 x4
```

### 4.6 实现提示

- 运行层只要抽样检查，不必逐帧；场景入场动画里元素透明度 0 的瞬间要跳过。
- 圆角、字号、坐标全部除以 `画布高 / 1080` 再比，否则竖屏、方屏会误报。
- 静态层的类名检查对 TSX 同样有效，因为类名、props 和字符串在源码里是明文。
- 报告里附「被豁免项」列表，防止 agent 用豁免规避规则。
- 先在现片上跑一次，预期命中：F1（多档圆角）、F2、F3、F4a/c/d、W2、W3、W5、W7。如果 lint 在现片上没抓到这些，说明实现有漏洞。

---

## 5. 怎么避免规则变成新模板

调研文档已提醒：反模板清单会被模型套成新模板。本节是防线。

### 5.1 风险点

- 「禁止 eyebrow」之后，agent 可能改用「极大的细衬线标题加大量留白」当新套路，所有片子又长一个样。
- 「圆角三档」可能被理解成「全部都 16」，整片没有层次。
- 「不画浏览器」之后，agent 改成统一的「悬浮卡片加紫色光」，只是换了个外壳。
- lint 全绿不等于好看。lint 只能挡已知的差。

### 5.2 对策

1. 规则只拦「已知坏」，不指定「必须这样好」。2.1 到 2.7 里全是上限和禁令，没有统一的版式模板。
2. 每支片先写 `BRIEF.md`（一页）：这个产品的行业、材质、气质是什么；这支片赌什么；一句话说明与上一支片哪里不同。这条来自 Anthropic frontend-design 的「视觉选择来自主题本身」。没有 BRIEF 不开工。
3. 变化预算：相邻两支片至少在下面 6 项里有 3 项不同：背景明暗、字体搭配、强调色色相、主构图（居中、偏左、满屏裁切、分屏）、主要运动（推近、横移、切换、静止加局部动）、展示做法（第 3 节的 1 到 6）。
4. 克制比花哨优先：「Spend your boldness in one place」。一支片只有一个让人记住的点，其余安静。
5. 正向参考先行：开工前看至少 3 支优秀片子并写下「它为什么好」（版式怎么分区、留白多大、几种颜色、刻意没做什么），再动手。参考范围：Linear、Vercel Ship、Raycast、Arc、Stripe Sessions、Apple 产品片（第 3 节的链接）。对照 `docs/前端设计.md` 里的调研写法。
6. 冻结帧测试（人工）：随机暂停 5 帧，换成别家品牌的 logo 后，如果帧还能「成立」，说明这帧没有个性，退回重做。
7. 规则自己要迭代：lint 上线后每月看一次报告。同一条警告在多支片里同时出现，说明规则可能过严；agent 反复用同一种方式「合规」（例如每片都是同一种聚光）则说明出现了新模板，补一条上限。
8. 给规则留出口：豁免必须写理由，理由合理的，进入「例外库」，供下一次修订规则时参考。规则是有人写的，不是神谕。

### 5.3 人工验收清单（成片前 1 分钟）

- 画面上有没有一个字是观众不需要读的。
- 同一帧里能数出几种圆角、几种阴影。
- 网页产品有没有被框在假窗口里。
- 这支片和上一支片放在一起，能不能一眼分出来。
- 只看静帧，是否有一个明确的视线落点。

---

## 6. 关联

- 现片：`src/registry/videos/aperture-cinema-launch/project/src/video/`
- 调研：`docs/调研/AI接入友商调研.md`（设计 skill 包一节，含「反模板清单自身可能成新模板」的提醒）
- 本机 skill：`impeccable`（`reference/craft-floor.md`）、`frontend-design`、`ui-ux-pro-max`
- 待办：实现 `scripts/lint-video-frames.mjs`；把第 2 节压缩成一份 agent 可读的短版规则放进视频写作 skill；改造 `ProductFrame3D`，移除 `showChrome`、`chromeTitle` 与外壳绘制，并让圆角只取 `{8, 16, 24}`。
