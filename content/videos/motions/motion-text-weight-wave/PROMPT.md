# PROMPT：motion-text-weight-wave

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的标题动效，只有一行字，底色 `#F6F5F2`，字色 `#121212`，字号 160、行高 1.3，单行居中不换行，行的垂直中心在画面 45% 高度。西文用 Hanken Grotesk，中文用 Noto Sans SC（都是可变字体，`@font-face` 指向 `assets/fonts/`，`font-weight: 100 900`，不要联网取字体）。文案「每个细节，都有分量」，「分量」用强调色 `#D4412A`，颜色全程不变。

做法：
1. 把整句拆成单个字，每个字一个 `inline-block` 的格子，格子宽度固定：汉字和全角标点 = 字号，西文字母量出静止字重下的宽度。字形怎么变粗，格子都不动，所以位置不会抖。
2. 全句一开始就是 `font-variation-settings: "wght" 200`。
3. 波 0.3–1.5 秒：每个字依次先涨后落，只动 `font-variation-settings` 的 `wght`。
   - 全句 9 个字，波宽 3 个字，扫过全句 1.2 秒，字与字间隔 `1.2 ÷ (9 − 1 + 3)` = 0.1091 秒。
   - 每个字：涨 0.1309 秒，200 → 800；落 0.1964 秒，800 → 400；缓动 `sine.inOut`。第 i 个字（从 0 数）在 `0.3 + 0.1091 × i` 秒开始。
   - 用 GSAP 直接补间 `fontVariationSettings` 字符串（`'"wght" 200'` 到 `'"wght" 800'`），落段和后面的强调段都加 `immediateRender: false`，否则第 0 帧会显示成最粗。不要用回调函数改样式，跳帧时回调不会触发。
4. 强调 1.8–2.4 秒：「分」「量」一起 400 → 800，0.6 秒，`power3.out`。
5. 2.4–4.0 秒完全静止，其余字停在 400。
6. 不做缩放、位移、字距变化、颜色变化、淡入淡出。

需要替换的地方：
- 文案（变量 `headline`）：中文 `每个细节，都有分量`，英文 `Every detail carries weight`（英文 27 个字符，字号会自动缩到整行 1536px 宽）。
- 强调词（`accentWord`，必须是文案里的连续子串）：中文 `分量`，英文 `weight`。
- 颜色：强调色 `accentColor`、底色 `bg`、字色 `ink`；字号上限 `fontSize`。
- 字重：`weightFrom` 200、`weightPeak` 800、`weightRest` 400、`weightAccent` 800。
- 时间：`startAt` 0.3、`sweepDuration` 1.2、`waveWidth` 3、`waveEase` sine.inOut、`accentStart` 1.8、`accentDuration` 0.6、`accentEase` power3.out。

## 只学手法
可变字体的字重轴也能做动效：给每个字一个固定宽度的格子，再让一道约 3 个字宽的波扫过全句（1.2 秒，每字先涨 200 → 800 用 0.13 秒，再落 400 用 0.2 秒，`sine.inOut`），字只变粗细，不变大小和位置，波过后整句停在 400，最后只让强调词用 0.6 秒 `power3.out` 涨到 800。
