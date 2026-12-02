# PROMPT：motion-text-focus-pull

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、3.5 秒的标题动效，只有一行字，底色 `#F6F5F2`，字色 `#121212`，字号 120、字重 600、行高 1.3，单行居中不换行，文字视觉中心在画面 45% 高度。中文用 Noto Serif SC，西文用 Instrument Sans（都是 `@font-face` 指向 `assets/fonts/`，不要联网取字体）。文案「细节，决定质感」，「质感」用强调色 `#D4412A`，其余是字色。

做法：
1. 把整行拆成单个字，每个字一个 `inline-block` 的 span，外面是一整行的容器（`white-space: pre`，中心为缩放原点）。
2. 对焦 0.3–1.4 秒：三样一起收束，每样 0.9 秒、`power3.out`，起点依次错开 0.1 秒。
   - 模糊：整行容器 `filter: blur(24px)` → `blur(0px)`，0.30 秒开始。
   - 缩放：整行容器 `scale` 1.06 → 1，0.40 秒开始。
   - 字距：不要动 `letter-spacing`（会按整像素跳）。给每个字一个横向偏移 `x`，从 `(序号 − (字数−1)/2) × 0.08 × 120` 像素到 0，0.50 秒开始，效果等同字距 0.08em → 0。
   - 不做淡入，不做位移，不逐字错开。
3. 静止 1.4–2.95 秒：什么 tween 都不加，不缩放、不漂移、不呼吸。
4. 退场 2.95–3.35 秒：整行 `blur(0px)` → `blur(14px)`，同时 `opacity` 1 → 0，`power3.in`，0.4 秒。
5. 3.35–3.5 秒只剩底色。

需要替换的地方：
- 文案（变量 `headline`）：中文 `细节，决定质感`，英文 `Details make it real`。
- 强调词（`accentWord`，必须是文案里的连续子串）：中文 `质感`，英文 `real`。
- 强调色 `accentColor`、底色 `bg`、字色 `ink`、字号 `fontSize`。
- 起始模糊 `blurFrom`、起始缩放 `scaleFrom`、起始字距 `trackingFrom`、开始秒数 `startAt`、三样之间的错开 `offset`、收束时长 `focusDuration`、收束缓动 `focusEase`、退场 `exitStart` / `exitDuration` / `exitBlur` / `exitEase`。

## 只学手法
把整行文字当成一个被镜头对焦的东西：模糊 24px → 0、缩放 1.06 → 1、字距 0.08em → 0 三样一起收束，起点依次错开 0.1 秒，各 0.9 秒 `power3.out`，不淡入不位移；清晰后一动不动停 1.55 秒；退场反向虚化到 14px 并淡出，`power3.in` 0.4 秒（入场的 44%）。
