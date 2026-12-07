# SPEC：motion-transition-mist-frame-resolve

一句话：满屏 1.65 倍出血放大（`2112×1122px`）的同构高对比朦胧色块先在 1.20 秒内收束进居中 1280×680 的 24px 圆角窗口框并显现 1px 轮廓描边，随后外框分毫不差锁死不动，框内同一 SVG 高斯模糊（`24 → 0.01`）平滑散去、原位凝结为清晰的功能命令面板并完全静止 2.30 秒。

## LOOK
- 画布：1920×1080，30 fps，总长 4.5 秒。
- 色值（`ink` 配色，中性色 5 个，强调色 1 个）：
  - 画布底色 `#0E0E10`
  - 面板底色 `#16161A`
  - 主字色 `#F4F4F2`（命令列表文字与第 1、2 行同构雾面亮白垫块，对面板底对比度约 15.8:1，对选中行底对比度约 12.8:1）
  - 次要字色 `#8A8A8E`（顶栏搜索提示、未选中行方块及顶栏/第 3 行同构灰亮垫块，对面板底对比度约 5.3:1）
  - 线与选中底色 `#26262A`（窗口 1px 外框描边 `#mf-border`、顶栏底部分隔线、第 1 行选中态底色）
  - 强调色 `#F2B544`（顶栏 `3×40px` 搜索竖标、第 1 行 `8×8px` 指示方块及二者同位置暖金雾面垫块，对面板底对比度约 10.1:1，面积远小于 10%）
- 字体（2 个族，本地 `@font-face` 子集）：
  - 西文与数字：Instrument Sans（`assets/fonts/instrument-sans.woff2`）
  - 中文：Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`）
  - 字体栈：`"Instrument Sans", "Noto Sans SC", sans-serif`
- 字号（共 2 档，均高于 28px 下限）：
  - 顶栏搜索提示：`40px`，字重 `500`，行高 `56px`，字距 `-0.01em`，色值 `#8A8A8E`
  - 命令列表项：`32px`，字重 `500`（选中行）/ `400`（其余两行），行高 `44px`，字距 `-0.01em`，色值 `#F4F4F2`
- 圆角（严格遵循 `0 / 8 / 16 / 24` 卡尺与同心嵌套公式 `内圆角 = 外圆角 − 内边距`）：
  - 窗口外框 `#mf-frame` 与独立描边层 `#mf-border`：`border-radius: 24px`（`overflow: hidden` 严格裁切框内模糊与颗粒层）
  - 命令列表区四周内边距：`padding: 8px`
  - 三行命令项 `.mf-item`：`border-radius: 16px`（`24 − 8 = 16px`，四角与外框严格同心）
  - 搜索竖标（`3×40px`）、行首状态块（`8×8px`）与同构雾面垫块 `.mf-pad`：`0px` 直角
  - 无浏览器地址栏、无红黄绿圆点、无窗口标题栏。
- 阴影、单一去雾滤镜与抗 H.264 色带设计：
  - **零 CSS 渐变**，无彩色辉光阴影。
  - **单一 `blurFrom` 滤镜与 1:1 同构色块**：框内舞台 `#mf-stage` 全程只套用**一个**绑定 `blurFrom`（默认 `24`）的 SVG 滤镜 `#mf-blur`（`filterUnits="userSpaceOnUse"`, `x="-120" y="-120" width="1520" height="920"`, `color-interpolation-filters="sRGB"`），不设写死半径的假雾层。顶栏竖标、搜索提示与三行方块/命令均在各自的相对定位槽（`.mf-caret-slot`、`.mf-sq-slot`、`.mf-text-slot`）内嵌同构纯色垫块 `.mf-pad`（自动贴合中英文实际字宽与行高，位置 1:1 重合）：
    - `#mf-pad-caret`：`left: -6px, top: -4px, width: 44px, height: 48px`，`#F2B544`，不透明度 `0.95`
    - `#mf-pad-search`：`left: 24px, right: -8px, top: 2px, bottom: 2px`，`#8A8A8E`，不透明度 `0.86`
    - `#mf-pad-sq1`：`left: -6px, top: -12px, width: 36px, height: 32px`，`#F2B544`，不透明度 `0.95`；`#mf-pad-sq2 / sq3`：`left: -6px, top: -6px, width: 20px, height: 20px`，`#8A8A8E`，不透明度 `0.78`
    - `#mf-pad-cmd1`：`left: 12px, right: -8px, top: 2px, bottom: 2px`，`#F4F4F2`，不透明度 `0.90`；`#mf-pad-cmd2`：`inset: 2px -8px`，`#F4F4F2`，`0.68`；`#mf-pad-cmd3`：`inset: 2px -8px`，`#8A8A8E`，`0.82`
  - **静态灰度 `feTurbulence` 空间抖动消除 8-bit H.264 色带**：在 `#mf-stage` 上方、`#mf-frame` 裁切内部叠一层静态单色灰度 SVG 噪点层 `#mf-dither`（`feTurbulence type="fractalNoise" baseFrequency="0.42" numOctaves="3" seed="11" stitchTiles="stitch"` 配合 `feColorMatrix` 提取单通道中性灰度，不引入任何色偏，不透明度严格 `<= 0.04`：雾面期 `0.038`，显影落定后降至 `0.018`），在 8-bit `yuv420p` H.264 压缩下彻底打散暗部高斯衰减长尾的同心量化色阶。
- 版式坐标（落定后全部位于 80% 标题安全区 `x: 192..1728, y: 108..972` 内）：
  - 窗口外框 `#mf-frame`：宽 `1280px`、高 `680px`，`left: 320px, top: 200px`（居中于 `(960, 540)`，外边界 `x: 320..1600, y: 200..880`）。
  - 顶栏 `#mf-header`：高 `140px`（含底部 `1px solid #26262A` 分隔线），左右内边距 `40px`，左起 `3×40px` `#F2B544` 竖标，间距 `20px` 后接 `40px` 搜索提示文案。
  - 命令列表区 `#mf-list`：`top: 140px`，高 `540px`，四周 `padding: 8px`（净宽 `1264px`、净高 `524px`），垂直排布 3 行等高、行距 `16px` 的 `16px` 圆角命令项；每行左右内边距 `32px`（距外框左壁 `8 + 32 = 40px`，与顶栏竖标严格左对齐），左起 `8×8px` 方块（第 1 行 `#F2B544`，第 2、3 行 `#8A8A8E`），间距 `20px` 后接 `32px` 命令文案。

## MOTION
全片严格拆为「满屏出血收束定轮廓」与「锁框原位去雾显细节」两段独立主动作，所有子动作起止均与 `pullDuration`（默认 `1.20s`）和 `resolveDuration`（默认 `1.00s`）严格按比例绑定，共使用 2 种缓动（`power2.inOut`、`power2.out`）：

| 阶段 / 对象 | 属性变化 | 起始秒（公式 / 默认） | 时长（公式 / 默认） | 缓动 | 落定秒（默认） |
| --- | --- | --- | --- | --- | --- |
| 外框收束 `#mf-frame` | `scale: scaleFrom (1.65) → 1`（原点 `50% 50%`），由 `2112×1122px` 满屏出血态收束为居中 `1280×680px` 的 `24px` 圆角窗口 | `0` / `0.00s` | `pullDuration` / `1.20s` | `power2.inOut` | `1.20s` |
| 外框描边显现 `#mf-border` | `opacity: 0 → 1`，起始态完全透明保证第 0 帧零描边穿帮，收束脱离画布边缘后立住 `1px` 轮廓边 | `0.25 × pullDuration` / `0.30s` | `0.75 × pullDuration` / `0.90s` | `power2.out` | `1.20s` |
| 统一滤镜去雾 `#mf-fe` | 外框几何尺寸与位置锁死不动；框内唯一 SVG `feGaussianBlur` 的 `attr.stdDeviation` 从 `blurFrom (24)` 补间至 `0.01` | `pullDuration` / `1.20s` | `resolveDuration` / `1.00s` | `power2.out` | `2.20s` |
| 同构雾面垫块退去 `.mf-pad-wrap` | 与文字同框对齐的纯色垫块 `opacity: 1 → 0` 原位退去 | `pullDuration` / `1.20s` | `0.60 × resolveDuration` / `0.60s` | `power2.out` | `1.80s` |
| 清晰字形原位凝结 `.mf-glyph` | 竖标、指示块与 4 行文字 `opacity: 0 → 1` 在原位升至全对比度，并随 `#mf-fe` 余段对焦至完全锐利 | `pullDuration + 0.10 × resolveDuration` / `1.30s` | `0.50 × resolveDuration` / `0.50s` | `power2.out` | `1.80s`（`2.20s` 对焦完毕） |
| 抗色带颗粒收敛 `#mf-dither` | `opacity: 0.038 → 0.018`，去雾完成后收敛为极细微暗底质感 | `pullDuration` / `1.20s` | `resolveDuration` / `1.00s` | `power2.out` | `2.20s` |
| 终态静止 | 外框与清晰命令面板完全静止 `2.30 秒` | `pullDuration + resolveDuration` / `2.20s` | `2.30s` | — | `4.50s` |

- `0.00 – 1.20 秒`：放大到 `1.65` 倍的 `#mf-frame`（`2112×1122px`，上下各超出画布 `21px`、左右各超出 `96px`，四角放大圆角 `39.6px` 亦完全位于画布外，标记 `data-layout-allow-overflow`）以 `power2.inOut` 平滑拉远落入居中 `1280×680` 圆角框，`#mf-border` 在 `0.30 – 1.20s` 内显现 `1px` 描边，先把窗口轮廓立稳。
- `1.20 – 2.20 秒`：`#mf-frame` 不再有任何缩放或位移；唯一滤镜 `#mf-fe` 的 `stdDeviation` 从 `blurFrom`（默认 `24`）平滑降到 `0.01`，同构垫块原位退去、真实字形原位对焦凝结为清晰命令面板。
- `2.20 – 4.50 秒`：清晰界面完全静止 `2.30 秒`（满足 BRIEF 的 `2.3 秒` 要求，且最长 9 字文案阅读阈值 `9 × 0.25 = 2.25 秒` 亦完全满足）。

## 逐拍节拍表
| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |
| --- | --- | --- | --- | --- | --- |
| frame-pull | 0.00 – 1.20 | 套有 SVG feGaussianBlur(24) 的 1.65 倍满屏出血同构暖金与灰白色块以 power2.inOut 拉远收进居中 1280×680 的 24px 圆角框并显现 1px 描边 | 拉远收束 | 无 | 无 |
| mist-resolve | 1.20 – 2.20 | 24px 圆角外框锁死不动，同一 SVG 滤镜高斯模糊从 24 退至 0.01，同构雾面原位凝结为 40px 搜索栏与三行 16px 圆角命令项 | 固定 | 雾面显影 | 搜索文档与记录 / 搜索最近打开的文件 / 剪贴板历史记录 / 常用快捷指令 |
| hold | 2.20 – 4.50 | 清晰命令面板完全静止 2.30 秒 | 固定 | 无 | 搜索文档与记录 / 搜索最近打开的文件 / 剪贴板历史记录 / 常用快捷指令 |

英文版文案：`Search docs and history / Search recent files / Clipboard history / Quick commands`。因 `.mf-pad` 嵌在 `.mf-text-slot` 相对定位容器内，切换为英文或任意自定义文案时雾面垫块宽度会自动 1:1 匹配新文字宽度，单行排布宽裕，不折行、不溢出。

## 参数接线
全部声明在 `project/compositions/mist.html` 根元素 `#root` 的 `data-composition-variables` 上，并与 `entry.json` 的 `params` / `variables` 一一对应：

| 变量 id | 默认值 | 作用 |
| --- | --- | --- |
| `searchPrompt` | `搜索文档与记录` | 顶栏搜索提示文案（英文：`Search docs and history`） |
| `cmd1` | `搜索最近打开的文件` | 第 1 行选中命令项文案（英文：`Search recent files`） |
| `cmd2` | `剪贴板历史记录` | 第 2 行命令项文案（英文：`Clipboard history`） |
| `cmd3` | `常用快捷指令` | 第 3 行命令项文案（英文：`Quick commands`） |
| `bg` | `#0E0E10` | 画布底色 |
| `panelBg` | `#16161A` | 窗口框底色 |
| `ink` | `#F4F4F2` | 命令文字与同构雾面亮块主色 |
| `mutedColor` | `#8A8A8E` | 搜索提示与次要块颜色 |
| `lineColor` | `#26262A` | 外框描边、分隔线与首行选中底色 |
| `accentColor` | `#F2B544` | 搜索竖标、首行方块与暖金雾块强调色 |
| `scaleFrom` | `1.65` | 0 秒时窗口框起始满屏出血放大倍率（范围 `1.3 – 1.9`） |
| `pullDuration` | `1.2` | 外框收束立住轮廓的时长（秒） |
| `blurFrom` | `24` | 框内唯一 SVG `feGaussianBlur`（`#mf-fe`）起始模糊半径（`0.00 – 1.20s` 恒为该值，`1.20 – 2.20s` 降至 `0.01`） |
| `resolveDuration` | `1` | 外框锁死后框内原位去雾显影时长（秒） |

非变量固定常量（在 `mist.html` CSS/SVG 中定义）：窗口尺寸 `1280×680px`、外圆角 `24px`、列表内边距 `8px`、内行圆角 `16px`、字号 `40px / 32px`、抗色带颗粒频率 `0.42`（不透明度 `0.038 → 0.018`）、收尾模糊下限 `0.01`。总时长 `4.5` 秒写在 `index.html` 与宿主的 `data-duration` 上。

## 禁用项
- 大面积低反差径向或线性 CSS 渐变，或无空间抖动的暗底大半径孤立亮块高斯长尾（均会导致 8-bit H.264 压缩出现同心色带）
- 另设写死模糊半径、与真实文案几何错位的假骨架雾层
- 外框在 `1.20 – 2.20 秒` 显影阶段继续缩放、呼吸或漂移
- `feGaussianBlur` 收尾写成 `0`（部分渲染器在 `0` 处会令整层闪烁或消失，固定收在 `0.01`）
- 假浏览器地址栏、标签页或红黄绿窗口按钮

## 已知取舍
- **起始放大倍率取 `1.65`（消除 `1.55` 倍下的上下 `13px` 黑边穿帮）**：窗口高 `680px` 在 `1.55` 倍下实际高度仅 `680 × 1.55 = 1054px < 1080px`，会导致第 `0` 帧画布顶部与底部各露出 `13px` `#0E0E10` 空底黑边及描边线；为彻底填满 `1920×1080` 纵向画布不露上下 `13px` 描边黑缝，起始倍率取 `1.65`（`1280 × 1.65 = 2112px > 1920px`，`680 × 1.65 = 1122px > 1080px`），并将外框描边 `#mf-border` 起始不透明度设为 `0`、在收束段后 `75%` 渐显。
- **门禁 `look` 阶段 `W7` 颗粒层提示（`feTurbulence grain overlay (check opacity <= 0.04)`）**：深色 `#16161A` 面板上做 `stdDeviation = 24` 高斯模糊时，8-bit `yuv420p` H.264 编码必然在暗部缓坡产生同心阶梯色带；框内叠加静态单色灰度 `feTurbulence` 空间抖动层且峰值不透明度严格设为 `0.038`（`<= 0.04`，显影落定后降至 `0.018`），经 `draft.mp4` 逐帧抽验彻底消除同心色带。
- **`first_frame_empty`**：第 `0.00` 秒画面为无文字的满屏抽象模糊雾面色块（文字层 `.mf-glyph` 在 `1.30` 秒定框后原位凝结），门禁将第 0 帧无可读文字/图片判定为 `first_frame_empty`，符合「先收束雾面轮廓、后显影文字细节」的任务书设计；`poster` 取 `3.2` 秒（显影完成后的清晰静止帧）。
- **门禁 `look` 阶段 `F8` 字数警告**（画面静态标记含顶栏搜索提示与三行命令共 29 个汉字，高于单镜建议值 24、低于硬上限 32）：四句均为 `BRIEF.md` 逐字指定的必选文案，且清晰态完整静止 2.30 秒供从容阅读。
- **嵌套圆角卡片豁免（`W4`）**：`BRIEF.md` 明确要求在 `24px` 圆角窗口框内放置高对比雾面色块与 `16px` 圆角命令项（首行为 `#26262A` 选中态底色，外加同圆角独立描边层 `#mf-border`），列表四周留 `8px` 内边距严格满足同心圆角 `24 − 8 = 16px`，已在框内容器标注 `data-lint-ignore="W4:..."`。
