# PROMPT：motion-list-spec-lines

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、5 秒的卖点列表动效。底色 `#E8E6E1`，字色 `#1C1C1A`，强调色 `#2F5BFF`，分隔线 `#D3D0C8`。

版式：三行文字左对齐，左边缘 x = 160px，行宽 1600px，字号 120、字重 600、字距 -0.02em、行高 1.6（每行 192px），三行整体上下居中（顶边 y = 252px）。每行上沿画一条 2px 分隔线，最后一行下沿再画一条，共 4 条，静止不动。没有圆点、对勾、编号和图标。

文案：「1080p 成片」「逐拍节拍表」「一键复制提示词」。前两行字色，最后一行用强调色，字号不变。

动作：
1. 每行用 `fromTo`，`x` 从 -40 到 0，`power3.out`，0.5 秒；同时透明度 0 到 1，`power2.out`，0.25 秒。
2. 三行起点分别是 0.50、0.85、1.20 秒（间隔 0.35 秒）。
3. 1.70 秒起到 5.00 秒完全不动，不缩放、不漂移、不呼吸，没有退场。

字体：中文思源黑体、西文 Schibsted Grotesk，都用 `@font-face` 指向 `assets/fonts/`，不联网。

需要替换的地方：
- 三行文案：变量 `line1`、`line2`、`line3`（英文例：Rendered in 1080p / Beat-by-beat sheet / One-click prompt）。
- 颜色：`accentColor`、`bg`、`ink`、`rule`。
- 版式和时间：`fontSize`、`lineHeight`、`startAt`、`stagger`、`slideX`、`slideDuration`、`slideEase`。
- 行数固定为 3；要加行，复制一行的标签并在脚本里多加一组 tween。

## 只学手法
列表不用圆点和图标，靠对齐、统一行距和节奏来分清：每行从左 40px 滑入，`power3.out` 0.5 秒，相邻两行间隔 0.35 秒；前面的行用字色，最后一行是结论，只换成强调色，字号不变；落定后整屏静止。
