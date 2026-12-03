# PROMPT：motion-list-status-cascade

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、5.5 秒的动效：一张六行的表，镜头推近到状态列，六个状态词从上到下依次由「排队中」翻成「完成」。底色 `#E8E6E1`，只有一档字号 44px、字距 -0.01em，不要标题、列头、勾选框、进度条、头像。

做法：
1. 表：6 行，行高 112px，整表 672px 高，上下各留 204px。1px 行线 `#D3D0C8` 共 7 条，x 从 200 到 1830。行名放在 x = 200，字重 500，颜色 `#1C1C1A`：开场字幕、产品镜头、数据动画、转场、结尾字标、配乐对齐。状态列放在 x = 1300：一个 8px 圆点（圆形）、20px 间距、状态词，初始是「排队中」，灰色 `#6E6C66`、字重 400，点也是灰色。
2. 把整张表放进一个 `transform-origin: 0 0` 的层，0.0 – 1.0 秒完全不动，让观众看到全貌。
3. 1.0 – 1.8 秒：这个层缩放到 1.2 倍并平移到 x = -120、y = -108（状态列左边落在屏幕 x = 1440，表的垂直中心留在 540；行名完整留在左侧，第一个字距左缘 120px）。用 `fromTo` 写，起点显式给 x = 0、y = 0、scale = 1，`power2.inOut`，0.8 秒；不加运动模糊，不晃、不回弹。tween 加 `force3D: false`，推近后文字才是清晰的。
4. 每行的状态格做成 300 × 112px、`overflow: hidden` 的窗口，窗口上下各 12px 用透明渐隐遮罩（`mask-image: linear-gradient(to bottom, transparent 0, #000 12px, #000 100px, transparent 112px)`），翻转中字形在边缘渐隐而不是被硬切；里面放一个 224px 高的条，上段是「排队中」，下段是「完成」（强调色 `#2F5BFF`、字重 600、点也是强调色）。
5. 2.1 秒起，第 i 行（从上到下，i = 0 到 5）在 2.1 + i × 0.18 秒让条向上移动 112px，`power3.out`，0.3 秒：旧词被切掉、新词升进来。条用 `fromTo`（起点 y = 0）写：`to` 在跳帧或第 0 帧会拿到翻转后的值。严格从上到下，最后一行 3.30 秒结束；六行不能同时翻。
6. 每行的条套一个独立的竖直 SVG 模糊滤镜（`feGaussianBlur`，`stdDeviation="0 b"`）：翻转开始后 0.06 秒内 b 从 0 升到 4（`power1.out`），之后 0.24 秒降回 0（`power2.out`）；直接 tween 滤镜的 `stdDeviation` 属性，后一个 tween 加 `immediateRender: false`。
7. 3.3 – 5.5 秒一动不动，最后一帧是 6 个「完成」。

需要替换的地方：
- 行名（变量 `names`，`|` 分隔）、翻转前后的状态词（`fromText`、`toText`）：英文用 `Opening titles|Product shots|Data animation|Transitions|End wordmark|Music sync` 和 `Queued` → `Done`。
- 颜色：`bg`、`ink`、`muted`、`line`、`accent`；字号 `fontSize`。
- 时间和缓动：`holdIn`、`pushDuration`、`pushEase`、`pushScale`、`landX`、`flipGap`、`flipDuration`、`flipStagger`、`flipEase`、`blurPeak`。改行数或字号后，要核对推近后行名第一个字距左缘不少于 96px（1.2 × 200 + landX − pushScale × 1300 ≥ 96）。
- 中文用思源黑体子集，英文用 IBM Plex Sans（`@font-face` 指向 `assets/fonts/`）；不要联网取字体。

## 只学手法
先给全貌：整表停 1.0 秒；再用 0.8 秒 `power2.inOut` 把镜头推近 1.2 倍，让状态列落在画面右侧、行名完整留在左侧；然后每行状态用上下滚动的遮罩翻转，每行 0.3 秒（`power3.out`，带峰值 4px 的竖直模糊）、行间错开 0.18 秒、严格从上到下；全部翻完后整表静止 2.2 秒。
