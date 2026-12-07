# PROMPT：motion-list-menu-hold-assign

## 照抄复刻
用 `/hyperframes` 做一条 1920×1080、30 fps、5.5 秒的动效：纸白底上先展示三行待分派任务（右侧为次要色 `未分派`），0.4 秒在右上方浮出分派菜单并完整静止 1.1 秒供阅读，菜单在 0.2 秒内收起后，三行右侧每隔 0.12 秒原地纵向翻换为强调色 `巡检助手`，最后静止 2.98 秒。

1. 画面与配色（`paper`）：底色 `#F6F5F2`，菜单浮层 `#FFFFFF`，任务文字 `#121212`，初始 `未分派` 文字与圆点 `#6B6966`，1px 水平行线与菜单描边 `#E2DFD8`，强调色 `#D4412A`。菜单内高亮项浅底用 `color-mix(in srgb, var(--accent, #D4412A) 9%, var(--surface, #FFFFFF))`。纯色底，不加点击波纹光圈、鼠标指针、勾选框、编号或头像。字体用本地 `@font-face`：西文 Hanken Grotesk，中文 Noto Sans SC。
2. 字号与圆角：三行任务名与右侧状态词均为 `36px`、行高 `116px`（任务名字重 `500`，`未分派` 字重 `400`，`巡检助手` 字重 `600`）；浮出分派菜单 `32px`、字重 `600`、高 `68px`。菜单外框圆角 `16px`、内边距 `8px`、内项圆角 `8px`（严格满足 `16 − 8 = 8px`），带一档柔和阴影 `0 12px 32px rgba(18, 18, 18, 0.08)`；状态与菜单前的圆点为 `8px × 8px` 圆形。
3. 版式：三行任务表 `left: 260px`、`top: 404px`、`width: 1400px`、`height: 348px`（单行高 `116px`，4 条 `1px` 水平行线）。每行右侧设宽 `440px`、高 `116px`、`overflow: hidden` 且右对齐于 `x = 1660px` 的状态翻转窗口（上下各 `12px` `mask-image` 透明渐隐）。分派菜单 `right: 260px`、`top: 292px`（悬停在首行顶线上方 `28px` 处，与右侧状态列垂直对齐）。
4. 动作与时间线：
   - `0.00 – 0.40` 秒：三行任务与右侧 `未分派` 初始静止。
   - `0.40 – 0.62` 秒（`0.22` 秒，`power2.out`）：分派菜单浮出（`opacity: 0 -> 1`、`y: 10 -> 0`、`scale: 0.97 -> 1`）。
   - `0.62 – 1.72` 秒：菜单完整静止 `1.10` 秒供阅读。
   - `1.72 – 1.92` 秒（`0.20` 秒，`power3.in`）：菜单干脆收起。
   - `1.98 – 2.52` 秒：三行右侧状态栈每隔 `0.12` 秒依次向上翻转 `116px`（`0.30` 秒，`power3.out`），把 `未分派` 换成强调色 `巡检助手`，翻转中配合竖直 SVG `feGaussianBlur`（峰值 `3px`）。
   - `2.52 – 5.50` 秒：三行已分派列表完全静止 `2.98` 秒。

需要替换的地方（在 `index.html` 的 `#assign` 宿主元素上写 `data-variable-values='{"row1":"Group weekly feedback","row2":"Archive resolved issues","row3":"Draft Friday release notes","fromText":"Unassigned","menuText":"Assign to: Triage Agent","toText":"Triage Agent"}'` 传入；换成新汉字后需重跑门禁生成字体子集）：
- 文案：`row1`、`row2`、`row3`、`fromText`（`未分派`）、`menuText`（`分派给：巡检助手`）、`toText`（`巡检助手`）。
- 颜色与字号：`bg`、`surface`、`ink`、`muted`、`line`、`accent`、`rowSize`（`36`）、`menuSize`（`32`）。
- 时间与运动：`menuAt`（`0.4`）、`menuInDuration`（`0.22`）、`menuHold`（`1.1`）、`menuOutDuration`（`0.2`）、`assignGap`（`0.06`）、`flipDuration`（`0.3`）、`stagger`（`0.12`）、`blurPeak`（`3`）。

## 只学手法
操作菜单展开后先完整静止 `1.10` 秒让人读清目标对象，再用 `0.20` 秒（`power3.in`）干脆收起，不跳新页，直接在原列表右侧列每隔 `0.12` 秒用 `0.30` 秒（`power3.out`）纵向遮罩翻转回写强调色结果，最后静止 `2.98` 秒。
