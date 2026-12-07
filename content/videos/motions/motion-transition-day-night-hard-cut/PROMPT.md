# PROMPT：motion-transition-day-night-hard-cut

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的同构图明暗单帧硬切动效：子合成 `compositions/daynight.html` 里不要拆成两套文字，而是让前后两幕共用同一个左对齐推进容器 `#dn-track`（`left: 240px; top: 0; bottom: 0; width: 1440px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start`）。字体用本地 `@font-face` 加载 `Schibsted Grotesk` + `Noto Sans SC`（西文在前、中文兜底）。

版式（从上到下）：
1. 主标题 `#dn-title`：「全天候稳定输出」，96px、字重 700、字距 -0.02em、行高 116px，最大宽度 1440px，`text-wrap: balance`。
2. 贯穿水平基准线 `#dn-rule-wrap`：宽 1440px、高 2px，上下外边距各 28px；底层整条基准线 `#dn-rule`（`background: currentColor; opacity: 0.25`），左端叠一条 96×2px 起笔标尺 `#dn-rule-accent`。
3. 副行 `#dn-sub`：「深色浅色同样清晰」，36px、字重 500、行高 48px，最大宽度 1440px。

节拍与单帧硬切做法：
1. 0.00–0.20 秒：暗夜幕底色 `#0E0E10`，主标题 `#F4F4F2`，副行与基准线 `color` 均为 `#8A8A8E`（基准线不透明度 0.25），左端 96×2px 标尺为琥珀色 `#F2B544`；`#dn-track` 初始停在 `x = -36px`，第 0 帧文字即清晰在位。
2. 0.20–2.60 秒：`#dn-track` 做唯一一条连续不断的向右轻推 `x: -36 -> 0`（时长 2.40 秒，`power2.out`）。
3. 1.60 秒（第 48 帧，推进尚未停下）：在 `1.598–1.600` 秒用 `duration: 0.002` + `ease: "steps(1)"` 单帧瞬切——白昼底板 `#dn-bg-light`（`#F6F5F2`）不透明度从 0 切为 1，主标题、副行与基准线的颜色同步切为 `#121212`（副行在白昼幕瞬间点亮），左端标尺背景色同步切为 `#121212`。严禁加闪白、交叉溶解或遮罩擦除。
4. 2.60–4.00 秒：`#dn-track` 到达 `x = 0` 后完全静止 1.40 秒。

需要替换的地方：
- 文案变量：`title`（默认「全天候稳定输出」，英文 `Consistent around the clock`）、`subtitle`（默认「深色浅色同样清晰」，英文 `Crisp in dark and light`）。换成新的中文汉字后需重跑一次门禁重新生成本地字体子集；英文 ASCII 已包含在子集中。
- 时间与位移变量：`cutAt`（默认 1.6 秒，必须落在 0.20–2.60 秒推进运动中段）、`driftX`（默认 36px）。
- 颜色变量：`darkBg`、`darkInk`、`darkMuted`、`lightBg`、`lightInk`、`accent`。确保浅色底板配深色字对比度充足（大于 7:1）。

## 只学手法
明暗大反差硬切不靠闪白或叠化，靠「同一套文字与基准线 + 同一条未停下的 `power2.out` 推进曲线（0.20–2.60 秒 `x: -36 -> 0`）」在中段 1.60 秒单帧瞬切底色与字色：位置逐像素重合、速度跨切点不断，眼睛会把硬切感知成瞬间开灯。
