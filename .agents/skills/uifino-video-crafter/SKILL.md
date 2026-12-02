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

1. **圆角一把尺**：只用 0 / 8 / 16 / 24 px，加上宽高相等元素上的圆形。一条片里非圆形的圆角最多 3 档。内层圆角 = 外层圆角 − 间距。胶囊形只给唯一的主按钮。
2. **画面上不写注释和标签**：不要「01 —」「STEP 2」、时间码、阶段名、`//` 开头的说明，也不要在画面上解释镜头手法。只允许四种字：产品界面自带的字、一句主张、紧贴目标的指向提示（4 个词以内，全片最多 3 个）、结尾卡。
3. **不画假浏览器**：没有红黄绿三个点，没有地址栏和标签页。网页产品按这几种方式展示：全出血裁切加推近、把单个组件拎出来、真实录屏加自动聚焦、景深聚焦，网址只在结尾卡上当文字出现。设备外壳只在设备本身是主题时出现。
4. **产品界面只用真东西**：用 `content/videos/_assets/ui/` 里我们自己模板的高清截图，或者照真实页面源码在 HTML 里渲染。不编造仪表盘、数据、头像，也不用 Lorem 和 John Doe。
5. **字少**：每个镜头英文不超过 12 个词、中文不超过 24 个字；一帧只讲一件事。一句话停留时间不少于「字数 × 0.25 秒」，最后一句至少 2 秒。
6. **字体与字号**：最多 2 个字体族，代码内容另算一个等宽字体。字号最多 4 档，1080p 推荐 120 / 64 / 36 / 28，最小 28px，竖屏 32px。禁止联网取字体：西文用 HyperFrames 自带的 Inter；中文统一写 `@font-face { font-family: "Noto Sans SC"; src: url("assets/fonts/noto-sans-sc.woff2"); font-weight: 100 900; }`，门禁会按片中实际用到的字自动生成这个子集文件（思源黑体，OFL 许可，许可文本一并放进 `assets/fonts/`）。
7. **颜色**：中性色最多 5 个；强调色 1 个，面积不超过 10%。不要紫蓝渐变、渐变字、彩色辉光、霓虹边。光源只有一个方向，阴影两档。
8. **动作有目的**：每个镜头一个主动作，其余静止。标题落定后完全不动。到达用长尾缓出（`expo.out` / `power4.out`），镜头移动用 `power2.inOut`，退场用 `power3.in`，退场比入场短 40–50%。快速移动加运动模糊（`data-motion-blur="on"`）。转场要有原因，全片 3–5 种，硬切不超过接缝的三分之一。
9. **禁止官方点名的「生成感」**：用呼吸、漂浮、脉冲循环代替真动作；每个场景同一种入场；什么都淡入加上滑；UI 弹跳；点击光圈；Logo 贴角落；开场往输入框打字；功能列表做成三张卡；标题压在调暗的截图上。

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
   - 画面文案不要放数字指标（如「快 3 倍」「99.9%」）。确实需要时，在 `project/claims.json` 写明出处，否则门禁不过。
5. 跑门禁：`node .agents/skills/uifino-video-crafter/scripts/vgate.mjs content/videos/<layer>/<slug>`。读 `.gate/report.md`，亲眼看 `.gate/sheets/` 里的联系表，修到没有错误。警告要么修掉，要么在 SPEC 的「已知取舍」里写明理由。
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

这一步会在 cicd mac 上用 `--quality looks` 出定稿，再转出网页预览（H.264、faststart）、封面和每拍关键帧，写到 `public/videos/<id>/`，并重建 `content/videos/index.json`。发布前 `status` 必须是 `review`，且 `REVIEW.md` 结论为 PASS；发布后 `status` 改为 `published`。

## 7. 总控：批量派活

1. 一条条目一路写手，同时开 3–5 路。各写各的目录，互不重叠。
2. BRIEF 写清：层、用途、平台、时长和画幅、这条要让 AI 学会什么、起点用目录里的哪些条目、用哪张产品截图、参考片链接、必须做和不许做的事。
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

- 所有渲染和浏览器检查都在 cicd mac 上跑，脚本会自动同步过去，并自动加载 mac 上的 `env.sh`，不用手动设环境变量；本机只跑 `vschema.mjs`、`vlook.mjs` 这类纯静态检查。
- 门禁一次大约 15–60 秒（看片长）；同一时间 mac 上只跑一个渲染，多路写手撞上时会自动排队，不用重试。
- `.gate/` 里有 `report.md`、`report.json`、联系表（`review-beats.jpg`、`review-phone.jpg`、每拍一张 png）、`draft.mp4` 和原始输出 `raw/`。
- mac 上的工具目录是 `~/remote-work/UIFino-video/toolchain`：固定 `hyperframes@0.10.8`，FFmpeg 用项目内的二进制，通过 `HYPERFRAMES_FFMPEG_PATH` 和 `HYPERFRAMES_FFPROBE_PATH` 指定，渲染浏览器用系统 Chrome，联网走 `http://127.0.0.1:7897` 代理。别动 mac 上别人的目录。
