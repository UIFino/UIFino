# SPEC：motion-outro-shrink-to-slogan

## LOOK
- 色值：底 `#E8E6E1`，字标和主字 `#1C1C1A`，次要字 `#6E6C66`，线 `#D3D0C8`（变量里保留，本条画面不画线），强调色 `#2F5BFF`（只染口号里的「AI」，面积远小于 1%）。中性色 4 个。
- 字体：字标用 Hanken Grotesk（`assets/fonts/hanken-grotesk.woff2`），口号中文用 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），口号里的西文字母也走 Hanken Grotesk。两个族，字体子集由门禁生成。
- 字号：两档。字标 120px（字重 700，字距 -0.02em，行高 1，盒高 120px）；口号 64px（字重 500，行高 80px，盒高 80px）。开场的 360px 是把 120px 的字标放大 3 倍得到，不是第三档字号。
- 圆角、阴影、线条、背景装饰：全部没有。
- 位置：最终组合 = 字标盒 120 + 间距 48 + 口号盒 80 = 248px，垂直居中，上边 `(1080 - 248) / 2 = 416px`。字标盒 416–536，口号盒 584–664，水平居中。字标盒中心 y = 476。
- 开场：字标放大到 3 倍（120 × 3 = 360px），中心在画面正中（y = 540），所以相对最终位置下移 `540 - 476 = 64px`。

## MOTION
- 0.0–0.8 秒：字标 360px，居中，完全静止，第 0 帧就是满的。
- 0.8–1.6 秒：字标 `scale` 3 → 1，同时 `y` 64 → 0，一个 tween，`power3.inOut`，0.8 秒，不旋转、不弹跳。
- 口号：在收小进行到一半（0.8 + 0.8 × 0.5 = 1.2 秒）开始，`y` 24 → 0，`opacity` 0 → 1，`expo.out`，0.8 秒，2.0 秒落定。整句一起出现，不逐字。
- 2.0–4.5 秒：整个组合静止，共 2.5 秒，没有任何 tween。
- 字标不退场，口号不退场，结尾卡到最后一帧。
- 不加运动模糊（缩放 0.8 秒、速度不快）。

## 逐拍节拍表
| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |
| --- | --- | --- | --- | --- | --- |
| hold | 0.0 - 0.8 | 字标 360px 居中静止 | 固定 | 无 | UIFino |
| shrink | 0.8 - 1.6 | 字标收到 120px 并上移 64px；1.2 秒口号开始升起 | 固定 | 无 | UIFino / 给 AI 照抄的设计参考 |
| settle | 1.6 - 2.0 | 字标到位，口号 expo.out 收尾 | 固定 | 无 | 同上 |
| end | 2.0 - 4.5 | 上下结构，间距 48px，整体居中，完全静止 | 固定 | 无 | 同上 |

英文版：「UIFino / Design references your AI can copy」，`tagline` 填英文，`accentWord` 填 `AI`。英文口号 64px 约 1000px 宽，单行放得下；已临时切到英文跑过 `--at=2.5`。

## 参数接线
全部是 `project/compositions/outro.html` 根元素上的 `data-composition-variables`，用户的 AI 在 `index.html` 的挂载处用 `data-variable-values` 覆盖。

| 变量 | 默认 | 范围 | 改了哪里变 |
| --- | --- | --- | --- |
| brand | UIFino | 文本 | 字标文字 |
| tagline | 给 AI 照抄的设计参考 | 文本 | 口号文字 |
| accentWord | AI | 必须是口号里出现的一段文字 | 口号里染强调色的词，找不到就不染 |
| bg / ink / muted / accent | #E8E6E1 / #1C1C1A / #6E6C66 / #2F5BFF | 颜色 | 底色、字标色、口号色、强调词色 |
| hold | 0.8 | 0.4–1.2 秒 | 字标先停多久，口号和收小的起点跟着移 |
| shrinkDuration | 0.8 | 0.6–1.2 秒 | 收小用时 |
| shrinkEase | power3.inOut | GSAP 缓动名 | 收小的缓动 |
| startSize / endSize | 360 / 120 | px | 开场字标字号、最终字标字号；放大倍数 = startSize / endSize |
| gap | 48 | px | 字标盒与口号盒的间距，居中位置自动重算 |
| sloganSize | 64 | px | 口号字号，口号盒高 = 字号 × 1.25 |
| sloganAt | 0.5 | 0.3–0.7 | 口号在收小进度的几分之几升起 |
| sloganRise | 24 | px | 口号起点下移量 |
| sloganDuration | 0.8 | 0.5–1.0 秒 | 口号升起用时 |
| sloganEase | expo.out | GSAP 缓动名 | 口号的缓动 |

总时长 4.5 秒由 `index.html` 和 `outro.html` 的 `data-duration` 决定，不是变量；静止时长 = 4.5 − (hold + shrinkDuration × sloganAt + sloganDuration)，改了前面的参数要留够至少 2 秒。

## 禁用项
字标旋转或弹跳、口号逐字出现、字标收到角落变成角标、辉光、渐变、线条装饰、小标签、落定后的任何缩放或漂移、点击光圈、呼吸循环。

## 已知取舍
- 口号用 opacity 加 24px 上移入场，是 BRIEF 明确要求的「从下方 24px 升起」；只有这一个元素这样入场，位移只有 24px、0.8 秒长尾，没有叠别的效果。
- 口号 `#6E6C66` 在底色上对比度约 4.2:1，低于 4.5:1。口号是 64px、字重 500 的大字，按大字标准（3:1）足够，保留配色。
- 门禁警告 `cream-palette`（米色底）：底色 `#E8E6E1` 是 BRIEF 指定的 stone 配色，整套配色来自参考片，保留。
