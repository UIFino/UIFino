# PROMPT：motion-outro-shrink-to-slogan

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、4.5 秒的结尾动效，底色 `#E8E6E1`，只有一个字标和一句口号，没有任何其他元素。

做法：
1. 字标「UIFino」：Hanken Grotesk 700，字号 120、字距 -0.02em、行高 1（盒高 120px），水平居中。口号「给 AI 照抄的设计参考」：Noto Sans SC 500，字号 64、行高 80px（盒高 80px），色 `#6E6C66`，其中「AI」染强调色 `#2F5BFF`。字标色 `#1C1C1A`。
2. 最终排布：字标盒 + 间距 48px + 口号盒 = 248px，整体垂直居中，字标盒 416–536，口号盒 584–664。把两者包进一个加 `data-endcard` 的容器。
3. 0.0–0.8 秒：字标放大 3 倍（相当于 360px），中心在画面正中（相对最终位置下移 64px），完全静止，第 0 帧就是满的。
4. 0.8–1.6 秒：字标 `scale` 3 → 1、`y` 64 → 0，一个 tween，`power3.inOut`，0.8 秒。不旋转，不弹跳。
5. 1.2 秒（收小进行到一半）：口号开始升起，`y` 24 → 0，`opacity` 0 → 1，`expo.out`，0.8 秒，整句一起出现，不逐字。
6. 2.0–4.5 秒：整个组合完全静止，不退场，不呼吸，不缩放。

需要替换的地方：
- 字标文字 `brand`、口号 `tagline`、口号里要染色的词 `accentWord`（必须出现在口号里）。英文：`Design references your AI can copy`，强调词 `AI`。
- 颜色：`bg`、`ink`、`muted`、`accent`。
- 数字：`hold`（0.8）、`shrinkDuration`（0.8）、`shrinkEase`（power3.inOut）、`startSize`（360）、`endSize`（120）、`gap`（48）、`sloganSize`（64）、`sloganAt`（0.5）、`sloganRise`（24）、`sloganDuration`（0.8）、`sloganEase`（expo.out）。居中位置由代码按这些数字自动重算。
- 字体用本地 `@font-face` 指向 `assets/fonts/`，不要联网取字体。

## 只学手法
大字标先停 0.8 秒，再用 0.8 秒（power3.inOut）从 360px 收到 120px 并上移 64px；收小到一半时（1.2 秒）口号从下方 24px 升起（expo.out，0.8 秒）；最后字标和口号上下间距 48px、整体居中，静止 2.5 秒。不旋转、不弹跳、口号不逐字。
