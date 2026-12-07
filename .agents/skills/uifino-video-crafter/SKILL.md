---
name: uifino-video-crafter
description: >-
  为 UIFino「视频」频道批量生产给 AI 照抄的视频参考条目（剧本 / 分镜 / 动效）。条目用 HyperFrames（HTML + GSAP）写，每条都带渲染好的成片、分镜关键帧、可调参数和复刻提示词。
  当用户说「做视频条目」「批量做剧本 / 分镜 / 动效」「跑视频流水线」「视频门禁」「评审视频条目」「发布视频条目」时使用。
---

# UIFino 视频参考库生产手册（v4）

视频频道是**给 AI 照抄的参考库**。用户（人，或者他的 AI）来这里找剧本、分镜和动效，再交给自己的 AI 复刻。AI 从零做一定难看、AI 味重，照着好参考抄才好看，所以每一条都必须**拿来就能抄**，并且本身足够好看。

- 模块设计：[代码视频工坊](../../../docs/模块设计/代码视频工坊.md)
- 生产账本：[05 视频参考库总览](../../../docs/资产扩充/05-视频模板/_总览.md)
- 写法手册（必读）：[HyperFrames 写法与流水线](../../../docs/调研/HyperFrames写法与流水线.md)
- 画面规范（必读）：[视频画面去 AI 味](../../../docs/调研/视频画面去AI味.md)
- 官方技能（写之前读）：`.agents/skills/hyperframes/SKILL.md` 及其 `references/`，尤其 `motion.md`、`look.md`、`review.md`、`types/launch.md`

## 1. 三层条目

| 层 | 目录 | 是什么 | 典型时长 |
| :--- | :--- | :--- | :--- |
| 剧本 `film` | `content/videos/films/<slug>/` | 一整条片：分几段、每段多长、讲什么、怎么卡音乐 | 15–90 秒 |
| 分镜 `shot` | `content/videos/shots/<slug>/` | 一个镜头或一段：画面怎么摆、镜头怎么动、怎么转到下一段 | 3–8 秒 |
| 动效 `motion` | `content/videos/motions/<slug>/` | 一个手法：字怎么出来、镜头怎么推、转场怎么甩 | 2–5 秒 |

剧本引用分镜，分镜引用动效，引用写在 `entry.json` 的 `uses`。slug 用英文短横线，带层前缀，例如 `film-launch-30s-editorial`、`shot-ui-focus-pull`、`motion-whip-pan`。

## 2. 一条条目的文件

```
<entry>/
  entry.json      元数据，字段见 content/videos/entry.schema.json
  BRIEF.md        派活时写的任务书（总控写，写手不改）
  SPEC.md         写手先写的规格：LOOK、MOTION、逐拍节拍表、禁用项
  PROMPT.md       给用户 AI 的复刻提示词（两段：照抄复刻、只学手法）
  NOTICE.md       来源与授权（用了 HyperFrames 目录条目、字体、素材时必写）
  REVIEW.md       最近一次评审结论（评审写）
  project/        标准 HyperFrames 工程：index.html、compositions/、assets/、hyperframes.json
  .gate/          门禁产物（不进 git）：report.md、report.json、sheets/*.png、draft.mp4
```

渲染好的成片不放在条目里，发布时写到 `public/videos/<id>/`。

## 3. 画面铁律（去 AI 味）

完整规则和理由见《视频画面去 AI 味》。门禁会自动查其中能查的部分，查不到的靠评审。

1. **圆角一把尺**：只用 0 / 8 / 16 / 24 px，加上宽高相等元素上的圆形。一条片里非圆形的圆角最多 3 档。内层圆角 = 外层圆角 − 间距。胶囊形只给唯一的主按钮；任务书明确要胶囊（例如标签）时，在元素上写 `data-lint-ignore="F1:任务书要求……"`。
2. **画面上不写注释和标签**：不要「01 —」「STEP 2」、时间码、阶段名、`//` 开头的说明，也不要在画面上解释镜头手法。只允许四种字：产品界面自带的字、一句主张、紧贴目标的指向提示（4 个词以内，全片最多 3 个）、结尾卡。
3. **不画假浏览器**：没有红黄绿三个点，没有地址栏和标签页。网页产品按这几种方式展示：全出血裁切加推近、把单个组件拎出来、真实录屏加自动聚焦、景深聚焦，网址只在结尾卡上当文字出现。设备外壳只在设备本身是主题时出现。
4. **产品界面只用真东西**：用 `content/videos/_assets/ui/` 里我们自己模板的高清截图，或者照真实页面源码在 HTML 里渲染。不编造仪表盘、数据、头像，也不用 Lorem 和 John Doe。
5. **字少**：每个镜头英文不超过 12 个词、中文不超过 24 个字；一帧只讲一件事。一句话停留时间不少于「字数 × 0.25 秒」，最后一句至少 2 秒。
6. **字体与字号**：最多 2 个字体族，代码内容另算一个等宽字体。字号最多 4 档，1080p 推荐 120 / 64 / 36 / 28，最小 28px，竖屏 32px。禁止联网取字体，一律写本地 `@font-face`，`src` 指向 `assets/fonts/<字体名>.woff2`，门禁会按片中实际用到的字自动生成子集，并放好 OFL 许可文本。可选字体：中文 `noto-sans-sc`（思源黑体）、`noto-serif-sc`（思源宋体）；西文 `ibm-plex-sans`、`hanken-grotesk`、`instrument-sans`、`schibsted-grotesk`。按片子的气质在 SPEC 的 LOOK 里选一个。`inter` 也能用，但它是生成式设计的默认字体，门禁会给警告，除非产品本身用 Inter。精选字体里没有等宽字体，要数字对齐时：`ibm-plex-sans`、`hanken-grotesk`、`noto-sans-sc` 的数字本身等宽；`instrument-sans`、`inter`、`schibsted-grotesk` 加 `font-variant-numeric: tabular-nums`（字体子集会保留这个特性）；`noto-serif-sc` 的数字做不到等宽，数字列别用它。任务书写「等宽数字」就按这条做。
7. **颜色**：中性色最多 5 个；强调色 1 个，面积不超过 10%。不要紫蓝渐变、渐变字、彩色辉光、霓虹边。光源只有一个方向，阴影两档。
8. **动作有目的**：每个镜头一个主动作，其余静止。标题落定后完全不动。到达用长尾缓出（`expo.out` / `power4.out`），镜头移动用 `power2.inOut`，退场用 `power3.in`，退场比入场短 40–50%。快速移动加运动模糊（`data-motion-blur="on"`）。转场要有原因，全片 3–5 种，硬切不超过接缝的三分之一。
9. **禁止官方点名的「生成感」**：用呼吸、漂浮、脉冲循环代替真动作；每个场景同一种入场；什么都淡入加上滑；UI 弹跳；点击光圈；Logo 贴角落；开场往输入框打字；功能列表做成三张卡；标题压在调暗的截图上。
10. **代码里不写解释性注释**：条目的代码就是给用户 AI 照抄的成品，满屏注释本身就是 AI 味。每个文件最多留一行来源或许可声明（如「来源：HyperFrames push-in，Apache-2.0，已修改」），解释写进 SPEC.md。门禁会查。

这份清单只管「不要做什么」，好看靠参考：动手前先看 `content/videos/` 里已发布的条目，以及 BRIEF 给的参考片。

## 4. 写手：做一条条目

1. 读 `BRIEF.md`、本手册、两份必读文档和官方 `hyperframes` 技能。
2. 先查 HyperFrames 目录，找能当起点的条目：在 `.agents/skills/hyperframes/catalog.json` 里按关键词搜。选「最大且合适的单元」改写，保留原条目 id 前缀，并在 `NOTICE.md` 记一笔。
3. **先写 `SPEC.md`，再写代码**。SPEC 包括：LOOK（色值、字体、字号、圆角，全部写成数字）、MOTION（每类动作的缓动和时长）、逐拍节拍表（起止秒、画面、镜头、转场、屏幕文案原文）、禁用项。剧本条目还要写清节奏（BPM，剪辑点落在第几拍）。
4. 搭 `project/`：
   - 一个场景一个子合成，宿主 id、场景根 id、时间线键三者同名。
   - 文案、强调色、产品截图做成 `data-composition-variables`，方便用户的 AI 替换成自己的。
   - GSAP 用本地文件 `assets/vendor/gsap.min.js`，素材路径一律写 `assets/...`，不引用任何网络资源。
   - 给门禁的三个标记：
     - 产品界面所在的容器加 `data-product-ui`，里面的字和圆角不按片头规则查；
     - 结尾卡容器加 `data-endcard`；
     - 确有理由违反某条规则时，在元素上写 `data-lint-ignore="F1:理由"`，理由要写清楚，评审会看。
     - 故意超出容器或画布的元素（遮罩条、特写时放大到出画的字、比画布大的缩放层）加 `data-layout-allow-overflow`，HyperFrames check 就不再报溢出。
   - 画面文案不要放数字指标（如「快 3 倍」「99.9%」）。确实需要时，在 `project/claims.json` 写明出处，否则门禁不过。
5. 跑门禁（依次查：字段、去 AI 味静态检查、字体子集、HyperFrames lint 与 check、impeccable 反模式检测、联系表、草稿渲染）：`node .agents/skills/uifino-video-crafter/scripts/vgate.mjs content/videos/<layer>/<slug>`。读 `.gate/report.md`，亲眼看 `.gate/sheets/` 里的联系表，修到没有错误。警告要么修掉，要么在 SPEC 的「已知取舍」里写明理由。
   - 调排版时加 `--no-render` 省时间，交回前跑一次带渲染的完整门禁。
   - 均匀抽帧的联系表会漏掉转场接缝和运动峰值，加 `--at=1.0,1.15,1.3` 在指定秒数截帧，图在 `.gate/sheets/at/`。每个转场和每次快速运动，都要看它前后几帧。每次跑门禁都会清空这个目录，下一次跑之前先看完。
   - 自己从 `draft.mp4` 抽帧时注意：Windows 上的 ffmpeg 不支持通配符输入，拼图要逐张 `-i` 或用 `%03d` 这类序号；`-ss` 超过片长时 ffmpeg 会静默写出空文件。
   - 入场动效和字幕的第一帧本来就是空的，`first_frame_empty` 警告不用修：在 SPEC「已知取舍」写一句，`poster` 取画面完整的那一秒。
   - 换了屏幕文案（尤其换成英文或新的汉字），要重跑一次门禁，字体子集才会补上新字。
6. 写 `PROMPT.md`：
   - 第一段「照抄复刻」：告诉用户的 AI 用 `/hyperframes` 按本条目的节拍和参数复刻，需要替换的地方列成清单。
   - 第二段「只学手法」：一句话说明手法本身和关键数字。
7. 补全 `entry.json`，把 `status` 设为 `review`。
8. 交回：改了哪些文件、门禁结果、你自己觉得最弱的两处。不要提交 git。

写手只改自己条目目录里的文件。要改共享素材、脚本或本手册时，在回报里提出来，由总控改。

## 5. 评审：只读

1. 读 `BRIEF.md`、`SPEC.md`、`entry.json`、`.gate/report.md`，逐张看 `.gate/sheets/` 联系表；需要时抽看 `.gate/draft.mp4` 的帧。
2. 对照第 3 节铁律和官方 `review.md`：先问「看起来像不像 AI 生成的」，再问「用户的 AI 能不能照着抄出来」。
3. 问题分三级：P0（读不懂、坏了、明显 AI 味）、P1（削弱效果）、P2（打磨）。有 P0 就判 REJECT。
4. 写 `REVIEW.md`：第一行固定写 `结论：PASS` 或 `结论：REJECT`（发布脚本按这一行判断），下面是问题清单（每条指到节拍和秒数）和最多 3 条修改建议。不要打分。

## 6. 发布

`node .agents/skills/uifino-video-crafter/scripts/vpublish.mjs content/videos/<layer>/<slug>`

这一步在本机工具链里用 `--quality looks` 出定稿，再转出网页预览（H.264、faststart）、封面和每拍关键帧，写到 `public/videos/<id>/`，并重建 `content/videos/index.json`。发布前 `status` 必须是 `review`，且 `REVIEW.md` 结论为 PASS；发布后 `status` 改为 `published`。

规划表里写了 `implements` 的条目，发布时会顺手把对应拆解手法的 `uses` 指向它，拆解详情页就能链到这条参考；已经指向别的条目的手法不改，只打警告。要补链接时跑 `scripts/vlink.mjs`。

## 7. 总控：批量派活

1. 一条条目一路写手，各写各的目录，互不重叠。在本机跑时同时开 2 路（批量工作流默认就是 2，可用 `concurrency` 参数改）。
2. BRIEF 写清：层、用途、平台、时长和画幅、这条要让 AI 学会什么、起点用目录里的哪些条目、用哪张产品截图、参考片链接、必须做和不许做的事。任务书自己也要守第 3 节：字号不低于 28px，每句话按第 5 条留够停留时间再定总时长（第二、三批各有一条因为时长给短了返工），线色要在底色上看得见。成批的任务书写成 `content/videos/_plan/plan.json` 里的行，用 `scripts/vbrief.mjs --wave=<批次>` 生成骨架和 BRIEF；手法取自拆解的，在行里写 `implements`（拆解 id 加手法所在秒数）。
3. 写手交回后另开一路评审，最好换一家模型。REJECT 的让原写手接着改，最多 3 轮，3 轮还不过就换思路重写 BRIEF。
4. 每轮把反复出现的问题写回本手册第 3 节或门禁规则，这是这条流水线越跑越好的办法。
5. 进度记进 `docs/资产扩充/05-视频模板/_总览.md`，派活流水记进 `docs/进度/<日期>.md`。

## 8. 授权

- 条目本身按 Apache-2.0 发布。
- 用了 HyperFrames 目录条目：改过的文件头写一行「来源：HyperFrames <条目名>，Apache-2.0，已修改」，并在 `NOTICE.md` 列出。着色器块和带字体的条目要把随附的许可文本一起复制。
- 不收这些：七个 3D 条目、带第三方品牌或真人头像的条目、来源不明的贴图和音效。
- 产品界面只用我们自己模板的截图。别人的视频不搬运，参考片只放链接。
- GSAP 用的是 GSAP 自己的免费许可，在 `NOTICE.md` 里注明。

## 9. 环境

- 渲染和浏览器检查默认在本机跑，工具链在 `.local/video/toolchain`（不进 git）。第一次用先跑一次 `node .agents/skills/uifino-video-crafter/scripts/vsetup.mjs`：装固定版本的 `hyperframes@0.10.8`、字体子集工具和 impeccable 检测器的依赖，下载精选字体，并写好 `env.sh`（指向本机的 FFmpeg、FFprobe 和 Chrome，关掉遥测）。脚本自己加载 `env.sh`，不用手动设环境变量。
- 整台机器同一时间只跑一个重活（浏览器检查或渲染）。多路写手撞上时，后来的会打印「waiting for …」排队等，不用重试；等待时间不算门禁超时。
- 门禁一次大约 30–90 秒（看片长），排队时更久。
- `.gate/` 里有 `report.md`、`report.json`、联系表（`review-beats.jpg`、`review-phone.jpg`、每拍一张 png）、`draft.mp4` 和原始输出 `raw/`。
- 不在 cicd mac 上跑任何东西（2026-12-02 用户叫停，mac 上的旧副本已清空）。

## 10. 试产里反复出现的问题（写之前看一遍）

1. **参数没接线**：`entry.json` 的 `params` 每一项都要能改到——做成 `data-composition-variables`，或者在 SPEC 里写明改哪个文件的哪个常量。首批 3 条里有 3 条犯了这个错。
2. **SPEC 和代码对不上**：裁切尺寸、缩放倍率、偏移、遮罩半径这些数字，SPEC 和 PROMPT 里写的必须和代码一模一样。改完代码，回头同步 SPEC。
3. **转场露底**：任何一帧都不能出现大片空底。甩镜要把前后两个画面拼在同一条长画布上，一起移动，速度在接缝处衔接，不要两张图各滑各的。
4. **提示条离目标太远**：指向提示要贴着它说明的东西，有明确落点；颜色跟着画面走，不要做成一块亮白的胶囊，那样像字幕按钮。
5. **截图放大发虚**：推近后的像素不能超过原图的像素。先算好裁切区域再定倍率；暗色界面压暗到 55–65% 就够，压成全黑就看不出周围是什么了。
6. **双语只做了一半**：给了英文文案，就要保证代码按英文也能正确拆词和计时，最好临时切到英文跑一次门禁看看。
7. **本机没有 Python**：脚本化改文件用 Node，改完确认文件真的变了。
8. **聚焦区切过文字**：「清晰区 + 周围虚化」的清晰区要用和界面元素对齐的圆角矩形（r2 = 16px），边缘落在空白处，不用椭圆；任何一行字都不能一半清楚一半糊，那看起来像渲染出错。
9. **暗色截图发闷**：暗色界面整屏推近时，大片黑底会让画面发闷，先考虑用浅色版本的页面；浅色界面的周围不要压暗，改用 70% 左右的白色蒙层加轻微虚化。
10. **变量放错地方**：`data-composition-variables` 要声明在读它的那个场景的根元素上，或者由宿主用 `data-variable-values` 传进去；只声明在 `index.html` 根上，子场景读不到，改了也不生效。改完变量，临时换一个值跑一次 `--no-render --at=` 确认画面真的变了。脚本读到的是 `data-composition-variables` 里声明的 default，会盖过脚本里自己写的默认值，所以测试时改声明处，测完改回来。
11. **截图对、成片不对**：门禁里的 PNG 是浏览器截图，`draft.mp4` 是逐帧渲染出来的，两者可能不一样（缓推标题那条，截图里网格铺满，成片底部 87px 断掉）。铺满画面的背景、比画布大的缩放层，要从 `draft.mp4` 里抽帧验收；没在成片上看到效果的修法，不要写进 SPEC、PROMPT 或修改记录。
12. **渐变出色带**：大面积、明暗差很小的渐变（例如暗绿底上一圈 #1F2B24 到 #0F1712 的径向光），压成 H.264 后会分成一圈圈色带，截图里看不出来，成片里很明显；字幕或标题背后的一团柔光本身也像生成的。背景用纯色；确实要渐变，就拉开明暗差，并在 `draft.mp4` 的帧上看过。
13. **画面只能由当前时间决定**：门禁截帧和渲染都是直接跳到某一秒，截帧的秒数还可以任意排列。只按当前进度算的 `onUpdate` 可以用（`motion-data-count-up` 在 onUpdate 里按当前数值写数字，成片正确）；在 `call`、`onStart`、`onComplete` 里改样式，或在 onUpdate 里累加状态，跳过去时不一定补上，往回跳也不会复原。能直接 tween 的属性就直接 tween（例如直接 tween `fontVariationSettings` 字符串、SVG 滤镜的 `attr`）；同一属性后面的 tween 加 `immediateRender: false`，否则第 0 帧会显示后面的值。缓动按 GSAP 的定义算：power1 到 power4 分别是二次到五次曲线。
14. **量字宽要等字体**：版式要按字宽排时，先 `document.fonts.load(...)`，在它的回调里量一次、建时间线、注册；不要在时间线回调里量 DOM（门禁报 `gsap_callback_dom_measurement`）。字号在 CSS 里写 px，门禁按字面读，写 em 会报错；标题标签直接写字号，别吃浏览器默认的 2em。
15. **运动模糊要在成片上确认**：`data-motion-blur="on"` 写在 index.html 的根上，甩镜那条成片里有拖影；但第二批有两条加了没看到效果，第三批跟拍打字那条加了以后，比画布宽得多的世界层（3240px）在门禁截图里整行消失。比画布大很多的层、或者加了没效果时，改用 SVG `feGaussianBlur`，`stdDeviation` 用 `attr` 按速度补间，收尾写 0.01 别写 0（0 在部分实现里会让整层消失），见 `motion-list-scroll-settle`、`motion-camera-follow-caret`。加完到 `draft.mp4` 最快的那几帧确认：要有拖影，但每一帧的字还认得出来。
16. **可预期的警告**：stone、paper 这类暖灰底必然触发 impeccable 的 cream-palette；变淡但留在画面上的句子、任务书定死的短停留、快切里每个只停几帧的词会触发 `line_unread`；入场动效第一帧为空会触发 `first_frame_empty`。写进 SPEC「已知取舍」就行，不用为了消警告改设计。
17. **lint 不让 tween 布局属性**：HyperFrames lint 的 `gsap_non_transform_motion` 会拒绝 tween `left`、`top`、`fontSize` 这类属性。位置交给 `x`、`y`；字号做成 CSS 变量（例如 `--fs`）再 tween 这个变量；宽高可以直接 tween（标签长成卡片就是这样做的，见 `motion-list-tags-then-focus`）。
18. **字号下限按缩放后算**：`text_below_floor` 看的是缩放后的实际像素。整组最后缩到 0.8 倍时，原始字号要写到 28 ÷ 0.8 = 35px 以上。
19. **变量默认值里的撇号**：`data-composition-variables` 用单引号包 JSON，英文默认值里的撇号（let's）要写成 `&#39;`，否则 lint 报 `invalid_composition_variables_declaration`。
20. **字体子集只看 HTML 里写着的字**：脚本拼出来的句子，默认文案也要原样写在标记里，否则子集缺字、成片掉字。
21. **曲线运动不用插件**：没有 MotionPathPlugin 时，x 和 y 用不同的缓动就能走出弧线，光标、指针这类移动都这样做（见 `motion-text-multiplayer-edit`）。
22. **画面素材用本库自己的成片**：缩小窗、角标说明这类需要「一段画面」的条目，用本库已发布条目的封面或成片帧（`public/videos/<id>/`），复制进本条的 `project/assets`，NOTICE 写明来自哪一条哪一秒。这不算产品界面，也不涉及第三方版权。
23. **前缀补全用单帧瞬切，光标不穿可见字**：输入触发词换成提及块或整词时，旧前缀与新词块用 `tl.set` 在同一帧瞬切，不做交叉淡化（半透明叠印会糊成乱码）；整句或整块文字显出时，光标必须直接锚定在当前可见文字的右外侧同步滑入，绝不能从左往右横扫已显示在画面上的字面（见 `motion-text-mention-autocomplete`）。
24. **分栏与叠卡过渡不让半透明层透出底层文字**：列表左移收窄带出右侧详情卡时，先用 `clipPath` 同步裁切左表右界、等左表右缘退过分栏线后再让完全不透明底板的详情卡滑入（见 `motion-list-row-spotlight-detail`）；多层弹窗/卡片叠压时，新卡底板先立为实心遮挡并同步在 0.08 秒内快隐被压住的前卡文字，杜绝过渡帧上下双行字重影（见 `motion-camera-stack-interrupt-clear`）。
25. **暗底高斯模糊去雾防 H.264 色带**：深色底上对色块做大半径 `feGaussianBlur` 会在 8-bit `yuv420p` H.264 成片里拉出明显的同心阶梯色带（PNG 截图里看不出）。雾面垫块必须与真实文字槽位 1:1 紧凑同构并共用同一个绑定变量的 `feGaussianBlur`，且在圆角框 `overflow: hidden` 内部叠加一层 `opacity <= 0.04` 的静态单色灰度 `feTurbulence` 空间抖动打散暗部量化台阶；全出血拉远收束的起始倍率必须按较短边算足（如 680px 高框取 `1.65` 倍 = `1122px > 1080px`）并延迟显现外框描边，防止第 0 帧顶底露黑缝穿帮（见 `motion-transition-mist-frame-resolve`）。
