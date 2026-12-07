# PROMPT：motion-outro-wordmark-hold-fade

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、4.5 秒的克制型品牌片尾：子合成 `compositions/outro.html` 根元素底层为纯黑 `#000000`，上面铺满一层 `#wm-stage`（底色 `#0E0E10`，水平垂直居中），内部 `#wm-endcard` 加上 `data-endcard` 标记，纵向居中排列字标与口号（间距 `gap: 24px`）。字体用本地 `@font-face` 加载 `Hanken Grotesk` + `Noto Sans SC`（西文在前、中文兜底）。

画面仅放两样东西，绝不加按钮、二维码、网址或社交媒体图标：
1. 品牌字标 `#wm-brand`：「UIFino」，104px、字重 700、字距 -0.02em、行高 120px，字色 `#F4F4F2`，单行居中。
2. 短口号 `#wm-tagline`：「好设计，拿来就能照着做」，36px、字重 400、行高 48px，次要字色 `#8A8A8E`，最大宽度 1400px，`text-wrap: balance`，居中。

节拍与动画：
1. 0.00–0.20 秒：`#0E0E10` 深黑静场，字标与口号初始 `opacity: 0`、`y: 10`。
2. 0.20–0.82 秒：字标在 0.20–0.70 秒（时长 0.50 秒）、口号错开 0.12 秒在 0.32–0.82 秒（时长 0.50 秒）各自微升 10px 柔和显出（`y: 10 -> 0`、`opacity: 0 -> 1`，缓动 `power3.out`）。
3. 0.82–2.70 秒：保持 1.88 秒绝对静止，不做任何持续放大、漂浮或呼吸辉光。封面 `poster` 取 1.8 秒。
4. 2.70–3.85 秒：`#wm-stage` 用 `power2.inOut`（时长 1.15 秒）把整体 `opacity` 从 1 慢淡到 0，平滑沉入底层 `#000000` 纯黑。
5. 3.85–4.50 秒：保持 0.65 秒干净暗场收尾。

需要替换的地方：
- 文案变量：`brand`（默认 `UIFino`）、`tagline`（默认「好设计，拿来就能照着做」，英文 `Reference-grade design, ready to replicate`）。换成新的中文汉字后需重跑一次门禁更新本地字体子集；英文 ASCII 已完整包含。
- 时间变量：`enterDuration`（0.5 秒）、`stagger`（0.12 秒）、`holdUntil`（2.7 秒，务必保证完全静止期不少于 1.8 秒）、`fadeDuration`（1.15 秒，不要改短成断电式急闪）。
- 颜色变量：`bg`（`#0E0E10`）、`ink`（`#F4F4F2`）、`muted`（`#8A8A8E`）。

## 只学手法
克制型品牌片尾不塞 CTA 和网址：字标（104px）与一句短口号（36px）错开 0.12 秒仅微升 10px 柔和落定（0.50 秒 `power3.out`），落定后死死停满 1.88 秒建立记忆，最后用 1.15 秒 `power2.inOut` 缓慢降入纯黑并留 0.65 秒黑场余韵。
