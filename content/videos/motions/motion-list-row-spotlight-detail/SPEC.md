# SPEC：motion-list-row-spotlight-detail

## LOOK
- 色值（`ink` 深墨黑调，中性色 5 个，强调色 1 个）：底色 `#0E0E10`，点亮行底板与右侧不透明详情面板底色 `#17171B`，主文字色 `#F4F4F2`，摘要次要字色 `#8A8A8E`，水平分隔线与面板描边 `#26262A`，强调色 `#F2B544`（仅用于目标行左侧 `3px × 108px` 竖条与详情标题上方 `32px × 3px` 短横条，总面积远小于 1%）。纯色背景，无渐变、无发光、无阴影。
- 字体：西文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face` 引入并按片中字符生成子集（OFL-1.1）；摘要数字启用 `font-variant-numeric: tabular-nums`。
- 字号（三档，均不低于 `32px`）：四行任务表行名 `36px`，行高 `108px`，字重 `500`，字距 `-0.01em`；右侧详情面板标题 `44px`，行高 `60px`，字重 `600`，字距 `-0.01em`；详情摘要正文 `32px`，行高 `48px`，字重 `400`。收窄后左表宽随 `shiftX` 动态联动为 `splitW = 904 − 64 − (440 − shiftX) = 400 + shiftX`（默认 `shiftX = 240` 时 `splitW = 640px`，文本可用宽 `maxTextW = splitW − 56 = 584px`）；若替换超长英文行名导致单行宽超过 `maxTextW`，脚本在字体加载后按 `max(28, floor(rowSize × maxTextW / maxRowW))` 自动收小四行字号（默认中英文均无需缩小，保持 `36px`）。
- 圆角与线条：详情面板 `#sp-detail` 圆角 `16px`、`1px` 实线描边 `#26262A`、完全不透明底板 `#17171B`；四行任务表不画外框，只画 5 条 `1px` 水平分隔线（顶、行间、底），点亮底板、左侧 `3px` 强调竖线及详情内部分隔线均为直角 `0px`。全片仅使用一档非零圆角（`16px`），无编号、无日期列、无头像。
- 版式：初始（`0.00 – 1.70` 秒）四行任务表 `#sp-table` 水平垂直居中，`left: 440px`（`INIT_LEFT = 440`）、`top: 324px`、`width: 1040px`（`INIT_W = 1040`）、`height: 432px`（单行高 `108px`，行名左内边距 `28px`）。分栏落定后（`2.25 – 5.50` 秒），任务表左移 `shiftX`（默认 `240px`）至屏幕 `x = 440 − shiftX`（默认 `200px`），外层右界以 `clipPath` 同步收至 `splitW = 400 + shiftX`（默认 `640px`），5 条行线与点亮底板按 `scaleX = splitW / 1040`（默认 `640 / 1040 = 0.6154`）同步收窄，左表终态右缘恒定落在 `x = 840px`；右侧详情面板 `#sp-detail` 位于 `left: 904px`（`DETAIL_LEFT = 904`）、`top: 324px`、`width: 816px`、`height: 432px`（占据 `x = 904 .. 1720px`，与左表恒定相隔 `COL_GAP = 64px`；在 `shiftX` 合法区间 `160 – 280px` 内 `splitW` 为 `560 – 680px`，任意取值均不碰撞），内边距 `52px 56px`。

## MOTION
- 全表展示（`0.00 – 0.90` 秒）：第 0 帧以 `tl.set` 写入各层确定性初态，四行任务表完整静止居中，不透明度均为 `1`，时长 `0.90` 秒（`holdAll`）。
- 点亮目标行（`0.90 – 1.15` 秒）：时长 `0.25` 秒（`spotDuration`），缓动 `power2.out`。目标第 2 行（`focusRow = 2`）底板 `#17171B` 不透明度 `0 -> 1`，左侧 `3px` 强调色竖条不透明度 `0 -> 1` 且 `scaleY: 0.4 -> 1`；其余三行不透明度同步降为 `0.35`（`dimOpacity`）。
- 焦点停顿（`1.15 – 1.70` 秒）：点亮状态保持完全静止 `0.55` 秒（`spotHold`），让视线锁定目标行后再发生空间位移。
- 左移分栏与展开详情（`tSplit` 至 `tSplit + splitDuration`，默认 `1.70 – 2.25` 秒，总长 `splitDuration = 0.55` 秒）：在 `0.55` 秒分栏窗口内错开左右空间包络，彻底杜绝左表分隔线与高亮块刺入右侧详情面板：
  - 左表先行退让（起点 `tSplit`，时长 `dTable = splitDuration × 0.6`，默认 `1.70 – 2.03` 秒即 `0.33` 秒，缓动 `power3.inOut`）：`#sp-table` 向左平移 `x: 0 -> -shiftX`（默认 `-240`），外层同步裁切右边界 `clipPath: inset(0px 0px -2px 0px) -> inset(0px (1040 − splitW)px -2px 0px)`（默认裁去右侧 `400px`，底部留 `-2px` 保留 `top: 432px` 底线并同步裁剪超长行文字），5 条水平线与焦点底板同步 `scaleX: 1 -> splitW / 1040`（`transform-origin: 0 50%`）。
  - 详情面板干净滑入（起点 `tDetail = tSplit + splitDuration × 0.45`，时长 `dDetail = splitDuration × 0.55`，默认 `1.9475 – 2.25` 秒即 `0.3025` 秒）：在 `tDetail` 时刻左表可见右缘已退至 `x = 860px`（`< 880px`，距详情面板左缘安全间距始终 `>= 64px`），不透明底板 `#17171B` 的 `#sp-detail` 在右侧空白区从右轻滑 `32px` 就位（`x: detailSlide -> 0`，缓动 `power3.out`），不透明度同步在同区间 `[tDetail, tDetail + dDetail]` 内以 `power2.out` 从 `0 -> 1`。
- 同屏静止对照（`2.25 – 5.50` 秒）：左表焦点行与右侧故障摘要面板同屏完全静止 `3.25` 秒（无循环、无退场）。

## 逐拍节拍表
| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |
| --- | --- | --- | --- | --- | --- |
| overview | 0.00 – 0.90 | 四行极简任务表居中完整展示 0.90 秒 | 固定 | 无 | 登录页多语言漏译 / 导出长图偶发截断 / 账单邮件延迟发送 / 搜索快捷键冲突 |
| spotlight | 0.90 – 1.70 | 第 2 行在 0.25 秒内左标 3px 强调竖条并提亮底色，其余三行压暗至 0.35 并停稳 0.55 秒 | 固定 | 无 | 导出长图偶发截断 |
| split | 1.70 – 2.25 | 0.55 秒窗口内列表先以 power3.inOut 左移收窄退过中线，右侧干净滑入第 2 行的详情摘要面板 | 固定 | 无 | 导出长图偶发截断 / 摘要：高度超过 4096 像素时画布未分页渲染 |
| rest | 2.25 – 5.50 | 左右列表与详情面板同屏完全静止 3.25 秒 | 固定 | 无 | 四行任务表 + 右侧详情摘要面板 |

英文版屏幕文案：`row1 = "Locale missing on sign-in"`，`row2 = "Tall export crops bottom"`，`row3 = "Invoice email delayed"`，`row4 = "Search shortcut conflict"`，`summary = "Summary: Canvas skips pagination above 4096 px height"`。英文行名最宽约 `468px`（小于左栏文本可用宽 `584px`，即使 `shiftX = 160` 时也小于 `maxTextW = 504px`），`36px` 单行完整显示；英文摘要在右侧 `704px` 内容宽内自然折为两行。

## 参数接线
全部参数均声明在 `project/compositions/spotlight.html` 的 `#root` `data-composition-variables` 上，可在 `project/index.html` 的 `#spotlight` 宿主元素通过 `data-variable-values` 覆盖：
- 文案与焦点：`row1`、`row2`、`row3`、`row4`（四行任务名）、`summary`（详情摘要正文）、`focusRow`（点亮并展开第几行，`1` 到 `4`，默认 `2`，详情面板标题自动取该行文案）。更换新汉字后需重跑门禁生成字体子集。
- 外观：`bg`（`#0E0E10`）、`surface`（`#17171B`）、`ink`（`#F4F4F2`）、`muted`（`#8A8A8E`）、`line`（`#26262A`）、`accent`（`#F2B544`）、`rowSize`（`36`）、`titleSize`（`44`）、`summarySize`（`32`）。
- 时间与运动：`holdAll`（`0.9`）、`spotDuration`（`0.25`）、`spotHold`（`0.55`）、`dimOpacity`（`0.35`）、`splitDuration`（`0.55`）、`shiftX`（`240`，范围 `160 – 280`）、`detailSlide`（`32`，范围 `12 – 64`）。
- 固定在样式与脚本顶部的结构常量：单行高 `108px`、初始表左缘 `INIT_LEFT = 440`、初始表宽 `INIT_W = 1040`、详情面板左缘 `DETAIL_LEFT = 904`、栏间距 `COL_GAP = 64`、详情面板宽 `816px`、圆角 `16px`，收窄后表宽动态计算为 `splitW = DETAIL_LEFT − COL_GAP − (INIT_LEFT − shiftX)`。总片长 `5.5` 秒写在 `index.html` 的 `data-duration`。

## 禁用项
未点亮目标行直接跳详情、分栏过渡期左表横线或高亮色块穿入右侧详情面板、ID 编号（如 `#01`、`BUG-102`）、小号日期与优先级角标、假头像、勾选框、多行花哨卡片外框、弹簧回弹、发光阴影、背景渐变、低于 `28px` 的文字。

## 已知取舍
- `line_unread`（非目标三行在 `1.00` 秒触发）：第 1、3、4 行在 `0.90 – 1.15` 秒按 BRIEF 要求压暗至 `0.35` 不透明度（`0.9 秒后点亮第 2 行，其余三行降为 0.35 不透明度`），低于检查器的半透明可见阈值而被计为仅停留 `1.00` 秒；实际上这三行全程 `5.5` 秒都保留在画面左栏作为上下文陪衬，符合手册第 10.16 条「变淡但留在画面上的句子触发 `line_unread`」的预期取舍。
- 非焦点行压暗对比度：其余三行压至 `0.35` 不透明度后等效对比度约 `2.98:1`，用于明确退让视觉焦点；焦点行与详情面板文字始终保持 `5.2:1` 至 `17.5:1` 高对比度。
