# PROMPT：motion-list-scroll-settle

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的文字动效，只有一列词，底色 `#0E0E10`，字色 `#F4F4F2`，字号 80、字重 600、字距 -0.01em，每行高 120px，水平居中；快速段要有竖直运动模糊（见第 3、4 步）。

做法：
1. 词表「教程 / 品牌片 / 功能更新 / 口播 / 广告 / 发布片」循环排成一列，至少 29 行，每行 120px 高，整列放在一个 1920×1080 的容器里，容器套上下渐隐遮罩（`linear-gradient(to bottom, transparent 0%, #000 34%, #000 66%, transparent 100%)`），遮罩不随列滚动。所有词不透明度 55%。整个容器套一个竖直方向的 SVG 滤镜 `<feGaussianBlur stdDeviation="0 b"/>`（`filterUnits="userSpaceOnUse"`，覆盖 1920×1080），用来做运动模糊，b 初始为 0；第 4 步里减速段的模糊动画要写 `immediateRender: false`（GSAP 的 fromTo 默认创建时就把起始值写上去），并在建好时间线后先调用一次把 stdDeviation 设成 `0 0`，否则开头会带着峰值模糊。
2. 起点：中线（y = 540）上是第 8 行「功能更新」，也就是列的 y = 480 - 8 × 120 = -480。
3. 0.2 – 0.6 秒（0 – 0.2 秒列静止、不模糊）：整列向上 960px（8 行），`power2.in`，0.4 秒；同时 b 从 0 线性升到 10。
4. 0.6 – 1.8 秒：整列再向上 840px（7 行），`expo.out`，1.2 秒，b 同样用 `expo.out` 从 10 降到 0，这一条 tween 用 `immediateRender: false`，停在第 23 行「发布片」，正好在中线上，误差 0px。两段速度在接缝处衔接（4800px/秒对 4851px/秒），不回弹、不过冲。
5. 停稳 0.2 秒后（2.0 – 2.3 秒）：目标词不透明度 55% → 100%，颜色变强调色 `#F2B544`；其余词不透明度 55% → 22%，`power2.out`，0.3 秒。不加框、不加底色块、不边滚边高亮。
6. 2.3 – 4.0 秒：一动不动。

需要替换的地方：
- 词表（变量 `words`，`|` 分隔）和停靠词（`target`，必须是词表里的一个词）：中文 `教程|品牌片|功能更新|口播|广告|发布片` 停在「发布片」；英文 `Tutorial|Brand film|Feature update|Talking head|Ad|Launch film` 停在 `Launch film`。起点行按词表个数自动算。
- 颜色：`accentColor`、`bg`、`ink`；字号 `fontSize`。
- 时间和缓动：`startDelay`、`accelRows`、`accelDuration`、`accelEase`、`settleRows`、`settleDuration`、`settleEase`、`litDelay`、`litDuration`、`blurPeak`（10）、`dimOpacity`。改行数或时长后要自己核对两段速度在接缝处是否相等。
- 中文用思源黑体子集，英文用 IBM Plex Sans（`@font-face` 指向 `assets/fonts/`）；不要联网取字体。

## 只学手法
整列词向上滚：前 0.4 秒用 `power2.in` 加速到最快（约 4800px/秒），之后 1.2 秒用 `expo.out` 长尾减速，两段在接缝处速度对齐，位移是行高的整数倍，所以正好停在中线目标词上，不回弹；停稳 0.2 秒后，目标词才变亮，其余压暗到 22%，滚动中靠上下渐隐遮罩让词有亮有暗，快速段加竖直模糊（峰值 10px，随速度升降，停稳为 0）。
