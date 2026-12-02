# PROMPT：motion-transition-match-cut-shape

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的形状匹配剪辑，只有两个场景，一刀硬切，不要淡入淡出、叠化或闪白。根元素开 `data-motion-blur="on"`，`data-motion-blur-shutter="180"`。

画面 A（0 到 0.9 秒，宿主 `data-duration="0.9"`）：底 `#E8E6E1`，一条 2px 的细线 `#6E6C66`（x 从 160 到 1760，圆心高度 y = 440），一个直径 160 的蓝点 `#2F5BFF`，圆心起点 x = 200。点静止到 0.4 秒，然后 0.5 秒内向右 `power4.in` 移动 395.33px，没有字。
画面 B（0.9 到 4.0 秒，宿主 `data-start="0.9"`、`data-duration="3.1"`；根 `data-duration="4"`）：底 `#1C1C1A`，一个同样直径 160 的点 `#E8E6E1`，第 0 帧圆心就在 x = 595.33、y = 440（和切点前完全重合），然后 0.8 秒内向右 `expo.out` 减速 364.67px，落在 x = 960。
速度对接：A 末端速度 = 4 × 395.33 ÷ 0.5 = 3162.7 px/s，B 起点速度 = 10·ln2 ÷ (1 − 2^-10) × 364.67 ÷ 0.8 = 3162.7 px/s。切点距离 = (restX − startX) ÷ (1 + 4 × settleDuration ÷ (10·ln2 ÷ (1 − 2^-10) × 加速段时长，加速段时长 = 0.9 − moveStart))，让代码按这条式子算，不要手填。切点时刻 0.9 秒要落在整帧上。
字（只在 B）：「一样的点，不同的世界」，120px、字重 600、字距 -0.02em，单行居中，视觉中心 y = 700。拆成两组，各套一层 `overflow: hidden` 的遮罩，`yPercent` 从 115 升到 0，`expo.out`，每组 0.6 秒，间隔 0.07 秒，B 开始后 0.4 秒起，1.97 秒落定，之后停到片尾（2.03 秒）完全静止。
字体：中文思源黑体，西文 Schibsted Grotesk，本地 `@font-face`，不联网。

需要替换的地方（都是场景根上的变量；两个场景共用的 `dotSize`、`dotY`、`startX`、`restX`、`moveStart`、`settleDuration` 要在两个宿主上同时覆盖；加速段时长不是变量，固定等于 0.9 − `moveStart`，切点固定 0.9 秒）：
- 底色 `groundA`、`groundB`，点色 `dotColorA`、`dotColorB`，细线色 `lineColor`，字色 `ink`。
- 一句话 `headline`，组间用 `|`，英文写 `Same dot,|new world`。
- 点的大小、位置、起落点和各段时长（见上）。

## 只学手法
匹配剪辑靠三样对齐：位置、大小、速度方向。点在 A 里用 `power4.in` 加速（0.5 秒、395px），在速度最大的那一帧硬切到 B，B 里同样位置、同样 160px 的点用 `expo.out` 减速（0.8 秒、365px），两边速度都是 3163 px/s；切点前后配色可以完全不同，快速段开运动模糊。
