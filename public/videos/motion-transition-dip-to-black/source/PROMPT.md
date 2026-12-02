# PROMPT：motion-transition-dip-to-black

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、3.5 秒的转场动效：两句话，中间隔一个纯黑的黑场。一个场景（`compositions/dip.html`）里叠三层铺满画面的底：ink、paper、黑，字体只有一档 120px、字重 700、字距 -0.02em，单行水平居中，文字视觉中心在画面 45% 高度（y = 486px），两句位置完全一致。

节拍：
1. 0.0–1.1 秒：ink 底 `#0E0E10`，字 `#F4F4F2`，第一句「先把它做出来。」，「做出来」染强调色 `#F2B544`。0.1 秒起 0.2 秒内从 `blur(8px)` + 透明度 0 变到清晰（`power4.out`），0.3 秒落定，之后一动不动，停 0.8 秒。
2. 1.1–1.5 秒：硬切成纯 `#000000`，共 0.4 秒，里面没有任何元素。进黑和出黑都是硬切（0 秒渐变，用 `tl.set`）。
3. 1.5–3.5 秒：硬切到 paper 底 `#F6F5F2`，字 `#121212`，第二句「再让所有人看见。」已经在位，没有入场动画，静止 2.0 秒，没有退场。

做法要点：paper 层一开始 `opacity: 0`，黑层在 1.1 秒 `set` 到 1，同一时刻把 ink 层 `set` 为 0、paper 层 `set` 为 1（被黑层盖住，看不见），1.5 秒把黑层 `set` 回 0，露出 paper。不要用淡入淡出，不要在黑场里放标志或文字，两段不能用同一个底色。

需要替换的地方：
- 两句文案：变量 `text1`、`text2`；英文 `First, make it.` / `Then let everyone see it.`，强调词 `accentWord` 改成 `make it`。
- 强调词和颜色：`accentWord`（必须是第一句里的一段）、`accent`、`inkBg`、`inkText`、`paperBg`、`paperText`。
- 时间：`holdBefore`（默认 0.8 秒）、`blackDuration`（0.4 秒，范围 0.3–0.5）、`cutFade`（0 秒硬切，最多 0.1 秒）、`enterDuration`（0.2 秒）、`fontSize`（120）。
- 中文用思源黑体子集，英文用 IBM Plex Sans，都用本地 `@font-face` 指向 `assets/fonts/`，不要联网取字体。

## 只学手法
黑场是标点：上一句落定后停 0.8 秒，硬切成纯黑 0.4 秒（长度 0.3–0.5 秒，进出黑都是硬切或 0.1 秒内），再硬切到明暗反差大的浅色底，下一句早已在位、不做入场；前后反差越大，断开感越强。
