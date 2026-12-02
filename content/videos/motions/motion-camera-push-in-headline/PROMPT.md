# PROMPT：motion-camera-push-in-headline

## 照抄复刻
> 给用户的 AI：用 `/hyperframes` 按下面的数字复刻，不要自己加动作。

做一个 1920×1080、30 fps、4 秒的 HyperFrames 动效：深绿底上一句居中的标题，在一次缓慢的镜头推进里变大一点，推完静止。

- 底色 `#0F1712`，字色 `#ECF2EE`，强调色 `#7FD99A`（只染标题里的一个词），背景纹理线 `#25352B`。
- 背景只有一层淡网格：一个铺满画布的 div（`inset: 0`）用 CSS 渐变画线（不用 SVG，不要做成比画布大的缩放层），线宽固定 2px，格子起始 120px，`background-position: 50% 50%`；起始时竖线占 x = 60 + 120n 到 62 + 120n，横线占 y = 120n 到 120n + 2。没有粒子，没有暗角，没有光晕，没有渐变字。
- 标题一帧就在，没有入场动画。中文用 Noto Serif SC，西文用 Instrument Sans，字重 600，字号 120px，字距 0.02em，行高 1.3，最大宽度 1300px，居中，`text-wrap: balance`。字体用本地 `@font-face`。
- 镜头推进用两条 tween 完成，中心都是画面中心，0 秒同时开始，3.6 秒同时结束，缓动 `sine.inOut`，中途不停、不回弹：
  - 标题层 `scale` 1 → 1.12
  - 背景网格的 `background-size` 从 120px 变到 126px（即 120 × 1.05），线宽不变
- 3.6–4.0 秒完全静止。不写 `will-change`，tween 里写 `force3D: false`，让放大后的字每一帧都清晰。
- 不加运动模糊，不加任何别的动作，画面上除了标题没有任何文字。

需要替换的地方：
- 标题原文：`headline`，默认「一个想法，值得被看清」；英文「An idea worth seeing clearly」
- 要染强调色的词：`accentWord`，必须是标题里的一段原文，默认「看清」；英文用「clearly」
- 配色：`bg`、`ink`、`accentColor`、`lineColor`
- 字号：`fontSize`，默认 120
- 推进力度：`textScale`（默认 1.12）、`bgScale`（默认 1.05，要小于 textScale）
- 推进时长和缓动：`pushDuration`（默认 3.6 秒，3–3.8 之间）、`pushEase`（默认 `sine.inOut`）

这些都是 `compositions/push.html` 根元素上的变量，在 `index.html` 的 `#push` 上用 `data-variable-values` 覆盖。

## 只学手法
镜头推进只做一件事：标题层和背景层从画面中心同时缓慢放大，标题放大到 1.12 倍、背景格子只放大到 1.05 倍，差出来的 7% 就是纵深；全程一条 `sine.inOut`、3.6 秒以上、不停顿不回弹，推完再静止一小会儿，标题在那个大小上落定。
