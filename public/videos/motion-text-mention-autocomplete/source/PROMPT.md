# PROMPT：motion-text-mention-autocomplete

## 照抄复刻
用 `/hyperframes` 做一条 1920×1080、30 fps、5 秒的动效：输入基线上打出 `@d` 后在光标正下方 8px 弹出两项候选菜单，首项高亮停顿 0.45 秒确认选中，`@d` 单帧瞬时换为带 8px 圆角浅底的 `@审校助手` 提及块，再滑入后半句提问并静止。

1. 画面与配色（`stone`）：底色 `#E8E6E1`，菜单浮层 `#FAF9F6`，输入正文 `#1C1C1A`，次要候选 `#6E6C66`，基线与菜单描边 `#D3D0C8`，强调色 `#2F5BFF`。高亮选中项与提及块的浅底用 `color-mix(in srgb, var(--accent, #2F5BFF) 10%, var(--surface, #FAF9F6))`。纯色背景，不画聊天侧边栏、发送按钮、表情栏或快捷键角标。字体用本地 `@font-face`：西文 Instrument Sans，中文 Noto Sans SC。
2. 字号与圆角：输入行（触发前缀、提及块、提问正文）`48px`、行高 `68px`、字距 `-0.01em`（正文与前缀字重 `500`，提及块字重 `600`）；候选菜单两项 `36px`、行高 `64px`（首项字重 `600`，次项字重 `400`）。菜单外框圆角 `16px`、内边距 `8px`、内项圆角 `8px`（严格满足 `16 − 8 = 8px`），带一档柔和阴影 `0 12px 32px rgba(28, 28, 26, 0.08)`；提及块圆角 `8px`、左右内边距 `18px`。
3. 版式：输入容器固定在画面中上部 `left: 200px`、`top: 340px`、`width: 1520px`、`height: 68px`，下方 `top: 420px` 画一条 `1px` 宽 `1520px` 的水平基线（与提及块底边留 `12px` 间距）；光标宽 `3px`、高 `52px`。在 `document.fonts.ready` 回调里一次性量好字宽：候选框 `top: 416px`（贴着输入行下沿 `8px`），`left` 对齐触发词末尾 `min(200 + wTrigger, 1720 − menuW)`；提及块与提问间距 `gap = max(18, querySlide + 4)`（默认 `18px`），提问后半句 `left = chipW + gap`。若超长英文使 `totalW = chipW + gap + queryW` 超过 `1500px`，按 `max(32, floor(fontSize × 1500 / totalW))` 等比收字号。
4. 动作与时间线：
   - `0.22` 秒（`typeAt`）以 `tl.set` 单帧瞬时打出 `@`、光标跳至 `wFirst + 4`；`0.38` 秒（`typeAt + charGap`）单帧瞬时打出 `d`、光标跳至 `wTrigger + 4`。
   - `0.46 – 0.66` 秒（`0.20` 秒，`power2.out`）候选框展开（`y: -8 -> 0`、`scale: 0.96 -> 1`、`opacity: 0 -> 1`），`0.66 – 1.11` 秒保持完全静止 `0.45` 秒。
   - `1.11 – 1.29` 秒（`0.18` 秒，`power3.in`）候选框收起；同时在 `1.11` 秒 `@d` 以 `tl.set` 单帧瞬时变为 `opacity: 0`，`@审校助手` 提及块同一帧以 `tl.set` 瞬时变为 `opacity: 1` 并在 `0.16` 秒 `power3.out` 内从 `scale: 0.96 -> 1` 落定（绝不交叉淡化重叠），光标在 `1.11` 秒直接跳至提及块缩放右缘外侧 `chipW × 0.96 + 6` 并随右缘同步推至 `chipW + 6`。
   - `1.33 – 1.68` 秒（`tConfirm + menuOutDuration + 0.04` 起，时长 `0.35` 秒，`power3.out`）提问后半句从 `x: -querySlide -> 0`（默认 `-14 -> 0`）滑入显出，光标在 `1.33` 秒直接锚定在句尾外侧 `chipW + gap + queryW + 6 − querySlide` 并同步轻滑至句末 `chipW + gap + queryW + 6`，全程不横穿已显示文字。
   - `1.68 – 5.00` 秒整句完全静止 `3.32` 秒，光标不闪烁。

需要替换的地方（在 `index.html` 的 `#mention` 宿主元素上写 `data-variable-values='{"trigger":"@r","option1":"@Reviewer","option2":"@Archiver","query":"Please check the terminology in this draft"}'` 传入；换成新汉字后需重跑门禁生成字体子集）：
- 文案：`trigger`（`@d`，推荐 `@` 加单首字母）、`option1`（`@审校助手`）、`option2`（`@归档助手`）、`query`（`帮忙核对这版文案的术语`）。
- 颜色与字号：`bg`、`surface`、`ink`、`muted`、`line`、`accent`、`fontSize`（`48`）。
- 时间与位移：`typeAt`（`0.22`）、`charGap`（`0.16`）、`menuInDuration`（`0.2`）、`menuHold`（`0.45`）、`menuOutDuration`（`0.18`）、`queryDuration`（`0.35`）、`querySlide`（`14`）。

## 只学手法
打出 `@` 与首字母后，在光标正下方 `8px` 用 `0.20` 秒（`power2.out`）展开外 `16px` / 内 `8px` 圆角的两项候选框，首项高亮静止 `0.45` 秒供读清名字；确认瞬间 `0.18` 秒（`power3.in`）收起菜单，同一帧单帧瞬时隐藏前缀并显出 `8px` 圆角浅底提及块（光标直接落位提及块右外侧，零交叉叠影），再用 `0.35` 秒（`power3.out`）让后半句提问带句尾光标一起轻滑落定，最后静止 `3.32` 秒。
