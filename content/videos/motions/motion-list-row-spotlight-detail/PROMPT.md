# PROMPT：motion-list-row-spotlight-detail

## 照抄复刻
用 `/hyperframes` 做一条 1920×1080、30 fps、5.5 秒的动效：深墨黑底上先居中展示四行极简任务表 0.9 秒，接着点亮第 2 行（左侧 3px 强调色竖条加微提亮底板）并把其余三行压暗到 0.35 停稳 0.55 秒，随后在 0.55 秒分栏窗口内先把表左移收窄退过中线、右侧再干净滑出这一行的故障详情面板并保持静止对照。

1. 画面与配色（`ink`）：底色 `#0E0E10`，点亮底板与右侧不透明详情面板底色 `#17171B`，主文字 `#F4F4F2`，摘要次要字 `#8A8A8E`，1px 水平行线与面板描边 `#26262A`，强调色 `#F2B544`。纯色底，不画编号（如 `#01`、`BUG-102`）、小日期、勾选框或头像。字体用本地 `@font-face`：西文 IBM Plex Sans，中文 Noto Sans SC，摘要数字开 `tabular-nums`。
2. 字号与圆角：任务表行名 `36px`（字重 `500`、行高 `108px`），详情面板标题 `44px`（字重 `600`、行高 `60px`），详情摘要正文 `32px`（字重 `400`、行高 `48px`）。详情面板圆角 `16px`、`1px` `#26262A` 描边、不透明 `#17171B` 底板，其余行线与 `3px` 强调条均为直角 `0px`。
3. 版式：初始四行任务表 `left: 440px`（`INIT_LEFT = 440`）、`top: 324px`、`width: 1040px`（`INIT_W = 1040`）、`height: 432px`（单行高 `108px`，只画顶、行间、底共 5 条 `1px` 水平线，文字左内边距 `28px`）。右侧详情面板 `left: 904px`（`DETAIL_LEFT = 904`）、`top: 324px`、`width: 816px`、`height: 432px`（内边距 `52px 56px`，顶部一根 `32px × 3px` 强调短条，下方标题、`1px` 分隔线和摘要正文）。分栏后列表左移 `shiftX`（默认 `240px`）到 `x = 440 − shiftX`（默认 `200px`），收窄宽度按 `splitW = 904 − 64 − (440 − shiftX) = 400 + shiftX`（默认 `640px`）动态联动，使左表终态右缘恒定停在 `x = 840px`，与详情面板保持 `64px` 间距；若行名宽度超过 `maxTextW = splitW − 56`，按 `max(28, floor(rowSize × maxTextW / maxRowW))` 自动收小四行字号。
4. 动作与时间线：
   - `0.00 – 0.90` 秒（`holdAll = 0.9`）：四行任务表完整静止展示。
   - `0.90 – 1.15` 秒（`spotDuration = 0.25` 秒，`power2.out`）：目标行底板 `opacity: 0 -> 1`、左侧 `3px` 强调竖条 `opacity: 0 -> 1` 且 `scaleY: 0.4 -> 1`，其余三行不透明度降为 `dimOpacity`（`0.35`）。
   - `1.15 – 1.70` 秒（`spotHold = 0.55`）：点亮焦点状态静止 `0.55` 秒。
   - `1.70 – 2.25` 秒（`tSplit` 至 `tSplit + splitDuration`，总长 `splitDuration = 0.55` 秒）：前段自 `tSplit` 起时长 `splitDuration × 0.6`（默认 `1.70 – 2.03` 秒即 `0.33` 秒，`power3.inOut`）列表左移 `x: 0 -> -shiftX`，外层同步裁切右界 `clipPath: inset(0px 0px -2px 0px) -> inset(0px (1040 − splitW)px -2px 0px)`，5 条水平线与高亮底板同步 `scaleX: 1 -> splitW / 1040`；后段自 `tSplit + splitDuration × 0.45` 起时长 `splitDuration × 0.55`（默认 `1.9475 – 2.25` 秒即 `0.3025` 秒，此时左表右缘已退至 `x = 860px < 880px`），右侧不透明详情面板在干净空白区从 `x: detailSlide -> 0`（默认 `32 -> 0`，`power3.out`）轻滑就位，同时 `opacity: 0 -> 1`（`power2.out`），全程无任何横线穿入面板。
   - `2.25 – 5.50` 秒：左右同屏完全静止 `3.25` 秒。

需要替换的地方（在 `index.html` 的 `#spotlight` 宿主元素上写 `data-variable-values='{"row1":"Locale missing on sign-in","row2":"Tall export crops bottom","row3":"Invoice email delayed","row4":"Search shortcut conflict","summary":"Summary: Canvas skips pagination above 4096 px height"}'` 传入；换成新汉字后需重跑门禁生成字体子集）：
- 文案与目标行：`row1`、`row2`、`row3`、`row4`、`summary`、`focusRow`（`1` 到 `4`，默认 `2`）。
- 颜色与字号：`bg`、`surface`、`ink`、`muted`、`line`、`accent`、`rowSize`（`36`）、`titleSize`（`44`）、`summarySize`（`32`）。
- 时间与位移：`holdAll`（`0.9`）、`spotDuration`（`0.25`）、`spotHold`（`0.55`）、`dimOpacity`（`0.35`）、`splitDuration`（`0.55`）、`shiftX`（`240`）、`detailSlide`（`32`）。

## 只学手法
列表切详情前先给 `0.90` 秒看全貌，再用 `0.25` 秒（`power2.out`）给目标行亮出底板与 `3px` 左侧强调竖条、把其余行压到 `0.35` 不透明度并停足 `0.55` 秒锁住视线，随后在 `0.55` 秒分栏窗口内先用前 `60%` 时长（`0.33` 秒，`power3.inOut`）把列表左移并裁切收窄退过中线，待左表右缘退至 `860px` 后再用后 `55%` 时长（`0.3025` 秒）从右侧空白区 `32px` 外滑入同高的不透明 `16px` 圆角详情面板，最后左右同屏静止 `3.25` 秒。
