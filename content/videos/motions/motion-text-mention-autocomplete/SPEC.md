# SPEC：motion-text-mention-autocomplete

## LOOK
- 色值（`stone` 暖灰调，中性色 5 个，强调色 1 个）：底色 `#E8E6E1`，浮层底色 `#FAF9F6`，输入正文色 `#1C1C1A`，次要候选字色 `#6E6C66`，基线与浮层描边 `#D3D0C8`，强调色 `#2F5BFF`（用于输入光标、候选首项高亮与提及块 `@审校助手`，占画面面积小于 3%）。选中候选与提及块的浅底用 `color-mix(in srgb, var(--accent, #2F5BFF) 10%, var(--surface, #FAF9F6))`，改强调色时浅底同步联动。纯色底，无渐变、无柔光。
- 字体：西文 Instrument Sans（`assets/fonts/instrument-sans.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），均由本地 `@font-face` 引入并按片中实际字符生成子集（OFL-1.1）。
- 字号（两档）：输入行（触发前缀、提及块、提问正文）`48px`，行高 `68px`，字距 `-0.01em`，正文与前缀字重 `500`，提及块字重 `600`；候选菜单两项 `36px`，行高 `64px`，首项选中态字重 `600`，次项字重 `400`。提及块与提问间距 `gap = max(18, querySlide + 4)`（默认 `querySlide = 14` 时 `gap = 18px`，保证提问滑入起点不与提及块重叠）；若替换超长英文导致 `totalW = chipW + gap + queryW` 超过 `1500px`，脚本在字体加载后按 `max(32, floor(fontSize × 1500 / totalW))` 等比收字号，行高保持 `68px` 不变（默认中英文均无需缩小，保持 `48px`）。
- 圆角与阴影：候选菜单外框圆角 `16px`、内边距 `8px`、两项高度各 `64px`、项间距 `4px`、内项圆角 `8px`（严格满足 `16 − 8 = 8px`）；提及块 `#ma-chip` 圆角 `8px`、高 `68px`、左右内边距 `18px`；光标 `3px × 52px` 与 `1px` 基线均为直角 `0px`。全片只用两档非零圆角（`16px`、`8px`）和一档近距浮层阴影 `0 12px 32px rgba(28, 28, 26, 0.08)`。
- 版式：输入行容器 `#ma-stage` 固定在画面中上部 `left: 200px`、`top: 340px`、`width: 1520px`、`height: 68px`（底边 `y = 408px`，光标高 `52px`、底边 `y = 400px`）；下方 `1px` 水平基线 `#ma-rule` 位于 `left: 200px`、`top: 420px`、`width: 1520px`（与提及块下沿留 `12px` 呼吸间距）。候选框 `#ma-menu` 位于 `top: 416px`（贴着输入行下沿 `8px`），`left` 对齐触发前缀 `@d` 末尾 `min(200 + wTrigger, 1720 − menuW)`，最小宽 `320px`，高 `148px`（`8 + 64 + 4 + 64 + 8`）。确认后提及块位于 `x = 0`，提问后半句位于 `left = chipW + gap`（默认 `chipW + 18px`）。

## MOTION
- 字体加载测量：在 `document.fonts.ready` 回调中一次性测得触发首字符宽 `wFirst`、完整触发词宽 `wTrigger`、提及块宽 `chipW`、提问正文宽 `queryW` 与候选框宽 `menuW`，并在第 `0` 秒用 `tl.set` 写入各元素确定性初态，不在 GSAP 时间线回调中读取 DOM。
- 打出触发词（`0.22 – 0.38` 秒）：初始 `0.00 – 0.22` 秒光标停在 `x = 0`；`0.22` 秒（`typeAt`）首字符 `@` 单帧瞬时显出（`tl.set` `opacity: 1`），光标同步瞬时跳至 `wFirst + 4`；`0.38` 秒（`typeAt + charGap`，`charGap = 0.16`）后续触发字 `d` 单帧瞬时显出（`tl.set` `opacity: 1`），光标同步瞬时跳至 `wTrigger + 4`。
- 候选菜单展开与停读（`0.46 – 1.11` 秒）：触发字落定 `0.08` 秒后（`0.46` 秒），候选框从 `y: -8 -> 0`、`scale: 0.96 -> 1`、`opacity: 0 -> 1` 展开（`transform-origin: 0 0`），时长 `0.20` 秒（`menuInDuration`），缓动 `power2.out`，`0.66` 秒完全停稳；首项 `@审校助手` 常亮选中态，完整静止 `0.45` 秒（`menuHold`，`0.66 – 1.11` 秒）。
- 确认收起与单帧替换提及块（`1.11 – 1.29` 秒）：`1.11` 秒（`tConfirm`）起候选框以 `0.18` 秒（`menuOutDuration`）`power3.in` 收起（`y: 0 -> -6`、`scale: 1 -> 0.97`、`opacity: 1 -> 0`）；同一帧输入行内的 `#ma-prefix`（`@d`）以 `tl.set` 瞬时变为 `opacity: 0`，带 `8px` 圆角浅底的 `#ma-chip`（`@审校助手`）同一帧以 `tl.set` 瞬时变为 `opacity: 1` 并在 `0.16` 秒 `power3.out` 内做 `scale: 0.96 -> 1` 轻落定（零交叉淡化重叠）；光标在 `1.11` 秒同步跳至提及块缩放右缘外侧 `chipW × 0.96 + 6`，并以相同 `0.16` 秒 `power3.out` 紧贴右缘推至 `chipW + 6`（全程在提及块右外侧 `6px`，不穿字）。
- 补齐提问后半句（`1.33 – 1.68` 秒）：菜单收起后隔 `0.04` 秒（`tQuery = tConfirm + menuOutDuration + 0.04 = 1.33` 秒），提问正文 `帮忙核对这版文案的术语` 从 `x: -querySlide -> 0`（默认 `-14 -> 0`）轻滑并显出（`opacity: 0 -> 1`），时长 `0.35` 秒（`queryDuration`），缓动 `power3.out`；光标在 `1.33` 秒直接锚定在提问句尾外侧 `chipW + gap + queryW + 6 − querySlide`，随句尾以相同 `0.35` 秒 `power3.out` 滑至 `chipW + gap + queryW + 6` 停稳（全程在句末右外侧 `6px`，不横穿任何已显示汉字）。
- 静止定格（`1.68 – 5.00` 秒）：整句 `@审校助手  帮忙核对这版文案的术语` 与句末光标完全静止 `3.32` 秒（无闪烁循环、无退场）。

## 逐拍节拍表
| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |
| --- | --- | --- | --- | --- | --- |
| trigger | 0.00 – 0.46 | 基线上光标就位，0.22 秒与 0.38 秒依次瞬时打出 `@` 与 `d` | 固定 | 无 | @d |
| menu | 0.46 – 1.11 | 光标正下方 8px 展开两项候选框（0.20 秒），首项高亮停顿 0.45 秒 | 固定 | 无 | @审校助手 / @归档助手 |
| confirm | 1.11 – 1.68 | 候选框 0.18 秒收起，`@d` 单帧瞬时替换为 `@审校助手` 提及块，后半句提问带句尾光标在 0.35 秒内滑入落定 | 固定 | 无 | @审校助手 帮忙核对这版文案的术语 |
| rest | 1.68 – 5.00 | 完整提及提问句保持完全静止 3.32 秒 | 固定 | 无 | @审校助手 帮忙核对这版文案的术语 |

英文版屏幕文案：`trigger = "@r"`，`option1 = "@Reviewer"`，`option2 = "@Archiver"`，`query = "Please check the terminology in this draft"`。英文总宽约 `1280px`（小于 `1500px`），保持 `48px` 字号单行完整排布不溢出。

## 参数接线
全部参数均声明在 `project/compositions/mention.html` 的 `#root` `data-composition-variables` 上，可在 `project/index.html` 的 `#mention` 宿主元素通过 `data-variable-values` 覆盖：
- 文案：`trigger`（默认 `"@d"`，推荐 `@` 加单首字母如 `"@d"`、`"@r"`；首字符在 `typeAt` 显出，其余触发字符在 `typeAt + charGap` 显出）、`option1`（默认 `"@审校助手"`）、`option2`（默认 `"@归档助手"`）、`query`（默认 `"帮忙核对这版文案的术语"`）。更换新汉字后需重跑门禁以重新生成字体子集。
- 外观：`bg`（`#E8E6E1`）、`surface`（`#FAF9F6`）、`ink`（`#1C1C1A`）、`muted`（`#6E6C66`）、`line`（`#D3D0C8`）、`accent`（`#2F5BFF`）、`fontSize`（`48`）。`index.html` 兜底背景色同步写为 `#E8E6E1`。
- 时间与运动：`typeAt`（`0.22`）、`charGap`（`0.16`）、`menuInDuration`（`0.2`）、`menuHold`（`0.45`）、`menuOutDuration`（`0.18`）、`queryDuration`（`0.35`）、`querySlide`（`14`）。
- 固定在样式与脚本顶部的结构常量：输入行坐标 `left: 200px`、`top: 340px`、`height: 68px`，基线 `top: 420px`，候选菜单 `top: 416px`、外圆角 `16px`、内边距 `8px`、内项圆角 `8px`、候选字号 `36px`，以及提及块与提问最小间距常量 `CHIP_GAP = 18`（实际间距 `gap = max(CHIP_GAP, querySlide + 4)`）。总片长 `5` 秒写在 `index.html` 的 `data-duration`。

## 禁用项
聊天侧边栏、发送按钮、表情与附件工具栏、假浏览器外壳、头像、快捷键角标、编号装饰、光标闪烁循环、点击光圈、弹性回弹缓动、彩色发光阴影、前缀与提及块半透明交叉淡化重叠、光标横穿已显示文字、圆角偏离 `16 − 8 = 8px` 嵌套关系。

## 已知取舍
- `first_frame_empty`：第 0 帧仅有 `3px × 52px` 待输入光标与 `1px` 细基线（`0.22` 秒起打出 `@`），像素占比小而被检测为空首帧；`poster` 取 `3` 秒完整静止画面。
- `line_unread`：候选菜单项 `@审校助手` 在菜单内可见约 `0.73` 秒（其中完全静止 `0.45` 秒），系严格遵循 BRIEF「高亮停顿 0.45 秒确认选中第一项」的节奏设定，且确认后同一名称立即作为提及块继续静止展示 `3.89` 秒。
- 候选菜单外框（`16px` 圆角浮层）内含高亮首项（`8px` 圆角浅底）属于菜单组件标准外框加选中项结构，已在 `#ma-opt1` 标注 `W4` 豁免说明。
