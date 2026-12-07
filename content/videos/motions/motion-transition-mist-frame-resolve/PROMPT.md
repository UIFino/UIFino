# PROMPT：motion-transition-mist-frame-resolve

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、4.5 秒的「保留圆角构图雾面化为清晰面板」动效：深墨纯底 `#0E0E10`，零 CSS 渐变，无假浏览器地址栏和红黄绿按钮，先把 1.65 倍满屏出血的同构高对比雾面色块收束定住 24px 圆角框轮廓，再在锁死外框的前提下由同一个 SVG 高斯模糊滤镜原位凝结出清晰命令面板。

做法：
1. 居中建立一个宽 `1280px`、高 `680px`（`left: 320px, top: 200px`）、外圆角 `24px`、底色 `#16161A`、`overflow: hidden` 的窗口框 `#mf-frame`（标记 `data-layout-allow-overflow`），外框 `1px solid #26262A` 描边做成独立的同圆角覆盖层 `#mf-border`（初始 `opacity: 0`）。本地 `@font-face` 加载 `Instrument Sans` 与 `Noto Sans SC` 子集。
2. 框内只设**一个**绑定 `blurFrom`（默认 `24`）的模糊舞台 `#mf-stage`（套 `<feGaussianBlur id="mf-fe" stdDeviation="24" />`，`filterUnits="userSpaceOnUse"`，四周留 `120px` 出血），不要另建写死模糊半径或尺寸错位的假骨架层：
   - 顶栏高 `140px`（左右内边距 `40px`、底部 `1px solid #26262A` 分隔线），内放 `3×40px` `#F2B544` 搜索竖标与 `40px` `#8A8A8E` 搜索提示 `搜索文档与记录`；下方列表区四周 `padding: 8px`，垂直排布三行行距 `16px`、内圆角 `16px`（严格满足 `24 − 8 = 16px` 同心圆角）的 `32px` `#F4F4F2` 命令项：`搜索最近打开的文件`（`#26262A` 选中底 + `8×8px` `#F2B544` 方块）、`剪贴板历史记录`、`常用快捷指令`（`8×8px` `#8A8A8E` 方块）。
   - 在竖标、方块与每段文字各自的相对定位槽（`.mf-caret-slot`、`.mf-sq-slot`、`.mf-text-slot`）内嵌 1:1 共框对齐的直角高对比垫块 `.mf-pad`（暖金 `#F2B544`、亮白 `#F4F4F2`、灰亮 `#8A8A8E`），自动贴合中英文实际字宽；并在 `#mf-stage` 上方、`#mf-frame` 裁切内部叠一层静态单色灰度 SVG `feTurbulence` 空间抖动层 `#mf-dither`（`baseFrequency="0.42"`, `numOctaves="3"`，`opacity <= 0.04`），打散 8-bit H.264 暗部高斯长尾的同心色带。
3. 先定轮廓（`0.00 – 1.20 秒`，时长 `pullDuration = 1.2s`）：`#mf-frame` 从 `scale: 1.65`（`2112×1122px` 100% 满屏出血无上下黑边）以 `power2.inOut` 平滑拉远收束到 `scale: 1`；`#mf-border` 从 `0.25 × pullDuration`（`0.30s`）起在 `0.75 × pullDuration`（`0.90s`，`power2.out`）内 `opacity: 0 → 1` 立住 `24px` 圆角窗口轮廓，期间真实字形 `.mf-glyph` 保持 `opacity: 0`。
4. 锁框原位去雾（`1.20 – 2.20 秒`，时长 `resolveDuration = 1.0s`）：`1.20 秒` 起 `#mf-frame` 几何位置、尺寸与 `24px` 圆角完全锁死不动；用 GSAP `attr` 把 `#mf-fe` 的 `stdDeviation` 在 `resolveDuration`（`1.00s power2.out`）内从 `blurFrom`（`24`）补间到 `0.01`（收尾写 `0.01` 不写 `0`），同时同构垫块 `.mf-pad-wrap` 在 `0.60 × resolveDuration`（`0.60s power2.out`）内 `opacity: 1 → 0` 原位退去、真实字形 `.mf-glyph` 从 `pullDuration + 0.10 × resolveDuration`（`1.30s`）起在 `0.50 × resolveDuration`（`0.50s power2.out`）内 `opacity: 0 → 1` 原位凝结对焦，`#mf-dither` 同步由 `0.038` 收敛至 `0.018`。
5. 静止展示（`2.20 – 4.50 秒`）：清晰命令面板完全静止 `2.30 秒`。

需要替换的地方：
- 文案：`searchPrompt`、`cmd1`、`cmd2`、`cmd3`。英文版可用 `Search docs and history` / `Search recent files` / `Clipboard history` / `Quick commands`。
- 颜色：`bg`、`panelBg`、`ink`、`mutedColor`、`lineColor`、`accentColor`。
- 运动参数：`scaleFrom`（`1.65`）、`pullDuration`（`1.2`）、`blurFrom`（`24`）、`resolveDuration`（`1`）。

## 只学手法
0–1.2 秒先把套有同一 SVG `feGaussianBlur(24)` 与微弱静态灰度噪点抖动（`opacity <= 0.04` 防 H.264 色带）的 1.65 倍满屏出血同构色块窗口以 `power2.inOut` 拉远收进居中 1280×680 的 24px 圆角框并显出 1px 轮廓边；1.2–2.2 秒外框尺寸与圆角分毫不差锁死，直接把该滤镜 `stdDeviation` 从 24 补间降到 0.01，让与真实文案 1:1 共框的雾面垫块原位凝结为 40px 搜索栏与三行 16px 同心圆角（内边距 8px）命令项，再完全静止 2.3 秒。
