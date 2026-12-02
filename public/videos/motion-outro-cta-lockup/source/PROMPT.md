# PROMPT：motion-outro-cta-lockup

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的结尾卡。底色 `#0E0E10`，整张卡左对齐，左边距 240px，只有一个行动。

内容和版式（Noto Sans SC + Schibsted Grotesk，本地 `@font-face`，字号只有 120 / 64 / 36 三档）：
1. 品牌名「UIFino」，120px、字重 700、字距 -0.02em、字色 `#F4F4F2`，遮罩 top 290px，高 156px。
2. 行动语「给 AI 照抄的设计参考」，64px、字重 500、字色 `#8A8A8E`，遮罩 top 462px，高 84px。
3. 分隔线：left 240px、top 618px、宽 1440px、高 2px，色 `#3A3A40`。
4. 按钮「开始使用」：left 240px、top 674px、高 104px、左右内边距 56px、`border-radius: 999px`，底色 `#F2B544`，字 36px、字重 600、字色 `#0E0E10`。它是全片唯一的胶囊，不加阴影，不呼吸。
5. 网址「uifino.com」：36px、字重 500、字色 `#F4F4F2`，在按钮右侧 48px，和按钮垂直居中（按钮和网址放同一个 flex 行）。
6. 整个内容放进带 `data-endcard` 的容器。

动画（只用 `fromTo`，起点 0.1 秒，每隔 0.2 秒入场一个，每个 0.55 秒，缓动 `expo.out`）：
- 0.10 秒：品牌名从遮罩下沿升起（yPercent 115 到 0）。
- 0.30 秒：行动语同样升起。
- 0.50 秒：分隔线 scaleX 0 到 1，transform-origin 在左边。
- 0.70 秒：按钮 clip-path 从 `inset(0 100% 0 0 round 999px)` 展开到 `inset(0 0% 0 0 round 999px)`。
- 0.90 秒：网址从遮罩下沿升起。
- 1.45 秒后一直到 4 秒：没有任何 tween，整张卡完全静止。

需要替换的地方：
- 文案变量：`brand`、`tagline`、`button`、`url`。英文版：`Design references your AI can copy`、`Get started`。
- 颜色变量：`accent`（按钮）、`bg`、`ink`、`muted`、`rule`。
- 时间变量：`step`（0.2）、`riseDuration`（0.55）、`riseEase`（`expo.out`）。
- 不要联网取字体，不要加 Logo 贴角落，不要第二个按钮。

## 只学手法
结尾卡只留一个行动：品牌名、行动语、分隔线、按钮、网址每隔 0.2 秒落定一个，每个 0.55 秒 `expo.out`，全部 1.45 秒内到位，之后 2.55 秒一动不动；按钮是全片唯一的胶囊，不呼吸、不脉冲。
