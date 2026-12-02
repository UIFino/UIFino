# PROMPT：motion-transition-waveform-to-text

## 照抄复刻
> 给用户的 AI。告诉它用 `/hyperframes` 按本条目的节拍和参数复刻。

用 `/hyperframes` 做一个 1920×1080、30 fps、4.5 秒的转场：一条声波线变成三行文字。底色 #0F1712，文字 #ECF2EE，声波和横线 #7FD99A，基准线 #1F2B24；字体中文 Noto Sans SC、西文 IBM Plex Sans，字重 500，字号只用 80px，行高 144px，三行以画面中心为轴垂直居中，行距 144px，整块水平居中，行内左对齐。全程不加任何标签、图标、产品截图。

节拍：
1. 0 - 1.2 秒：一条 4px 单线 SVG 声波，横向 160 到 1760，中线 y = 540，200 个采样点。令 u = 序号/200，TAU = 6.2832。用 mulberry32（种子 20240611）先为 4 个包络分量各依次抽 a、k、f、p：a = 0.6 + 0.4·rnd，k = 1.2 + 2.0·rnd，f = 0.25 + 0.35·rnd，p = TAU·rnd；再为 2 个载波各抽相位 p = TAU·rnd。包络 n = Σ a·sin(TAU·(k·u − f·t) + p) ÷ Σ a，沿线变化 local = 0.25 + 0.75·n²；载波 c = 0.7·sin(TAU·(11·u − 1.3·t) + p0) + 0.3·sin(TAU·(19·u + 0.9·t) + p1)；两端收细窗口 sin(π·u)^1.5。点的纵向偏移 = 整体振幅 × 240px × 拉平系数 × 窗口 × local × c，整体振幅 0.62 + 0.38·sin(2π·0.45·t + 0.8) 平滑起伏。画面从第 0 秒就有声波，不要渐入。线下面 2px 的 #1F2B24 基准线。不要柱状均衡器，不要麦克风图标。
2. 1.2 - 2.0 秒：收拢 0.8 秒，`power2.inOut`。同一条声波先复制成三条完全重合的线，进度到 50% 时振幅按 smoothstep 归零（振幅乘以 1 − smoothstep(进度/0.5)），同时三条线竖直分开到 y = 396 / 540 / 684，左右端点收到各自那一行文字的左右边缘（先量好文字宽度）。基准线在进度 35% 时淡出。
3. 2.0 - 2.9 秒：三行文字依次显出，间隔 0.15 秒，整行同时出现，不逐字。每行的起点比上面的时间提前 0.1 秒：此时文字以 `clip-path: inset()` 的「中间 4px 高的一条缝」出现在横线的位置，同时那条线用 0.1 秒 `power2.out` 淡出，线消失后缝保持到起点，再展开到整行，0.6 秒 `power3.out`。这样线不会划过字中腰，任何一帧都不是空画面。
4. 2.9 - 4.5 秒：三行文字完全静止。

需要替换的地方：
- 三行文字：`line1`、`line2`、`line3`（默认「确认发布日期 / 补齐落地页文案 / 周三前出片」；英文「Confirm the launch date / Finish the landing copy / Ship the film by Wednesday」，每行不超过 8 个汉字或 5 个英文词）。
- 配色：`accentColor`、`bg`、`ink`、`rule`。
- 字号和线：`fontSize`、`strokeWidth`、`waveAmp`。
- 节奏：`collapseStart`、`collapseDuration`、`collapseEase`、`rowStagger`、`revealDuration`、`revealEase`。

## 只学手法
一条单线波形收拢成文字行的位置和宽度，过渡 0.8 秒 `power2.inOut`；收拢前先把一条线复制成三条重合的线，再分开，最后用 `clip-path` 从 4px 的缝里把整行文字展开（间隔 0.15 秒），线在文字以缝的形式出现的同一刻用 0.1 秒淡出（提前 0.1 秒，避免线划过字），所以形状从声波到文字始终连续、没有空帧。
