结论：PASS

## 复评（第 1 轮）

已只读复核 `BRIEF.md`、`SPEC.md`、`PROMPT.md`、`entry.json`、`project/index.html`、`project/compositions/mist.html` 与最新 `.gate/report.md`（`PASS`，`0 error`），并用 `ffmpeg` 从最新 `.gate/draft.mp4` 抽取全片 135 帧及 `0.000s`（`f001`）、`0.500s`（`f016`）、`1.200s`（`f037`）、`1.500s`（`f046`）、`2.200s`（`f067`）等关键帧与 1:1 暗部衰减放大图至 `/tmp/vrereview/motion-transition-mist-frame-resolve/` 逐帧目视与像素级核验：

1. **前序全部 3 项 P0 与 2 项 P1 已在真实 H.264 视频帧与参数逻辑上彻底解决**：
   - **原 P0-1（H.264 暗底大高斯模糊同心色带）已消除**：已替换为贴合真实字宽的紧凑同构垫块 `.mf-pad`，并在 `#mf-frame` 内部叠入静态单通道中性灰度 SVG `feTurbulence` 空间抖动层 `#mf-dither`（`opacity: 0.038 -> 0.018 <= 0.04`）。1:1 放大核查 `0.000s`、`0.500s`、`1.200s`、`1.500s` 等 H.264 解码帧，暗部高斯过渡细腻平滑，同心阶梯色带已 100% 消失。
   - **原 P0-2（第 0 帧上下露 `13px` 黑边与圆角描边穿帮）已消除**：`scaleFrom` 默认值已调至 `1.65`（`2112×1122px > 1920×1080px`），且 `1px` 描边拆为独立层 `#mf-border` 在 `0.25 × pullDuration`（`0.30s`）后渐显。实测 `draft.mp4` 第 0 帧（`f001`）`y = 0 .. 1079` 及四角像素 100% 满屏出血，零空底黑边、零描边穿帮，且已在 `SPEC.md`「已知取舍」清晰说明。
   - **原 P0-3（`blurFrom` 假接线）与原 P1-1（雾面骨架与真实界面几何错位）已消除**：已移除写死 `stdDeviation="28"` 的假雾层，框内舞台 `#mf-stage` 统一绑定唯一受 `blurFrom`（默认 `24`）控制的 `#mf-fe`，在 `1.20 – 2.20s` 真实执行 `blurFrom -> 0.01`（`power2.out`）；所有 `.mf-pad` 均嵌在对应竖标、方块与文字的相对定位槽内 1:1 共框对齐，实测 `1.20s – 2.20s` 显影全程原位凝结对焦，无任何错位跳变，外框尺寸与 `24px` 圆角锁死不动。
   - **原 P1-2（`SPEC.md` / `PROMPT.md` 与代码公式脱节）已消除**：全部子动作起止时间均以 `pullDuration` 与 `resolveDuration` 的精确比例公式写入 `SPEC.md`、`PROMPT.md` 与 `mist.html`，毫秒级一致。
2. **文档对齐、参数接线与代码洁净度**：14 项参数在 `entry.json` 与 `mist.html` 中 100% 匹配并真实接线；同心圆角严格满足 `24 − 8 = 16px`；源码除首行来源声明外无任何解释性注释；未发现新引入缺陷，遗留 P0 / P1 为 **0**。

## 评审说明（第 0 轮历史：REJECT）

已审阅 `BRIEF.md`、`SPEC.md`、`entry.json`、`PROMPT.md`、`NOTICE.md`、`project/index.html`、`project/compositions/mist.html` 及 `.gate/report.md`；查看了 `.gate/sheets/review-beats.jpg`、`review-phone.jpg`，并用 `ffmpeg` 从 `.gate/draft.mp4` 解码全部 30fps 真实视频帧及 0.25s 间隔拼图到 `/tmp/vreview/motion-transition-mist-frame-resolve/` 逐帧核验（含第 0、9、18、36、42、48、54、66 帧及左上/左下边缘、面板显影中段 1:1 像素级检查）。尽管门禁静态检查通过，但在 `draft.mp4` 真实成片帧与参数接线上存在明确的 **P0** 问题，必须退回重修。

## 问题清单

### P0
- `t=0.00s–1.40s（尤见 draft.mp4 第 0 帧 t=0.000s 至第 36 帧 t=1.200s）· #mf-mist / #mf-mist-blur（H.264 真实视频帧严重色带）`：虽然未写 CSS 径向渐变，但在 `#16161A` 深色底上对 `#F2B544`、`#F4F4F2`、`#8A8A8E` 大矩形直接套 `stdDeviation="28"` 高斯模糊后，大面积暗部高斯衰减长尾在 `draft.mp4` 8-bit H.264 编码下产生了极其明显的同心阶梯状色带（左上暖金雾团与左下灰白雾团外围一圈圈色阶断层肉眼清晰可见），直接违反 `BRIEF.md`「不许：导致 H.264 色带」及手册第 3 节、第 10 节第 12 条。
- `t=0.00s–0.30s（draft.mp4 第 0 帧 t=0.000s）· #mf-frame（起始未铺满画布，上下边缘露黑缝与圆角边框穿帮）`：`#mf-frame` 高 `680px` 在 `scale: 1.55` 起始态下实际高度仅 `680 × 1.55 = 1054px < 1080px`，导致第 `0` 帧画布顶部 `y=0..12` 与底部 `y=1067..1079` 各露出 `13px` 的 `#0E0E10` 空底黑边，且 `y=13`、`y=1066` 处的 `1px` `#26262A` 窗口描边与四角圆角缺口在第 `0` 帧即裸露在画面内，未实现 `BRIEF.md`「满屏朦胧色块先拉远收进居中 24px 圆角框内立住窗口轮廓」的核心构图。
- `t=0.00s–1.85s · #mf-mist-blur 与参数 blurFrom（前段雾面参数假接线 + 与 entry.json / BRIEF 机制不符）`：`entry.json` 将 `blurFrom`（默认 `24`，范围 `12–40`）声明为「起始高斯模糊半径」且首拍 `frame-pull` 写明「套有 SVG feGaussianBlur(24)」，但 `mist.html` 第 172 行给 `0.00–1.20s` 唯一可见的 `#mf-mist` 写死了固定 `stdDeviation="28"`，完全未读取 `blurFrom`（调大或调小 `blurFrom` 对前 `1.20s` 雾面毫无影响），且 `#mf-mist` 全程不执行 `24 → 0.01` 去雾，只是在 `1.20–1.85s` 做 `opacity: 1 → 0` 交叉淡出。

### P1
- `t=1.20s–1.85s（如第 42 帧 t=1.400s、第 48 帧 t=1.600s）· .mf-blob（#mf-b1..#mf-b5）与 #mf-ui（雾面色块与真实面板几何错位）`：雾面层顶栏左侧放了 `240×76px` 亮黄巨块（`#mf-b1`）、右侧放了延伸到 `x=892px` 的 `580×76px` 亮白巨块（`#mf-b2`），而显影后的真实顶栏只有 `3×40px` 细竖标和到 `x≈343px` 即结束的短灰字 `搜索文档与记录`（右侧全空）；`1.35–1.65s` 交叉淡化时看起来像五根大号发光骨架条凭空淡出消失、换上另一套尺寸不同的小字，而非「同一面板由雾面凝结聚焦为清晰界面」。
- `t=1.26s–2.01s · SPEC.md 第 40–41 行、PROMPT.md 第 10 行与 mist.html 第 266–273 行`：代码中淡入淡出与微移时长写的是比例 `resDur * 0.65`，且 `#mf-ui` 自身透明度在 `1.91s` 落定（仅第 3 行 `y` 微移在 `2.01s` 结束），但 `SPEC.md` 与 `PROMPT.md` 均写成了死数字 `0.65 秒` 并称 `#mf-ui` 落定在 `2.01s`，调整 `resolveDuration` 时规格与代码会脱节。

### P2
- 无（先集中解决上述 P0 / P1）。

## 修改建议
1. **消除初始上下露缝与圆角穿帮**：保持 `scaleFrom = 1.55` 不变时，不要在 `0.00s` 就靠 `680px` 外框自身去撑满 `1080px` 高度——可让框内雾面底板出血铺满或先将外框裁切高度/圆角从满屏收束到 `1280×680`（或让 `0.0–1.2s` 满屏层覆盖全画幅 `1920×1080` 再收进居中 `1280×680` 的 `24px` 圆角框），务必从 `draft.mp4` 第 `0` 帧实测 `y=0..1079` 确认无上下 `13px` 空底黑缝与边框穿帮。
2. **彻底根治 H.264 色带并打通 `blurFrom` 真实去雾**：不要在暗黑底 `#16161A` 上放孤立高亮色块加大半径高斯模糊制造长距离暗部衰减尾；改为直接对与真实面板版式 1:1 对齐的顶栏/选中行色块与界面层统一使用绑定了 `blurFrom`（默认 `24`）的同一个 SVG `feGaussianBlur`（在 `1.20–2.20s` 真正由 `blurFrom → 0.01` 平滑收敛显影，而非两套不对齐的假骨架条交叉淡化），或叠加微弱高频 SVG `feTurbulence` 噪点抖动打散 8-bit H.264 色阶断层，并在 `draft.mp4` 解码帧上亲眼确认无同心色带。
3. **对齐 SPEC / PROMPT 与代码公式**：将 `1.20–2.20s` 各子动作的起止秒数与 `resolveDuration` 的比例关系在 `SPEC.md`、`PROMPT.md` 与 `mist.html` 中逐项对齐到毫秒级一致。

## 修改记录 第 1 轮

- **P0-1（H.264 暗底大高斯模糊同心色带）**：移除旧版孤立大尺寸高亮骨架块（`240×76px`、`580×76px`、`680×68px`）与固定 `stdDeviation="28"` 滤镜，改为与真实竖标、方块和文案字宽 1:1 贴合的紧凑同构垫块 `.mf-pad`；并在 `#mf-frame`（`border-radius: 24px; overflow: hidden`）内部、模糊舞台上方叠加静态单通道中性灰度 SVG `feTurbulence` 空间抖动层 `#mf-dither`（`baseFrequency="0.42", numOctaves="3"`，雾面期 `opacity: 0.038` → 清晰期 `0.018`，全程 `<= 0.04`）。用 `ffmpeg` 从重渲后的 `.gate/draft.mp4` 抽取第 `0`、`15`、`36`、`45`、`66`、`96` 帧逐张放大核验，H.264 视频帧内同心阶梯色带已 100% 消除。
- **P0-2（第 0 帧上下露 13px 黑边与圆角边框穿帮）**：将 `scaleFrom` 默认值由 `1.55` 调至 `1.65`（`1280 × 1.65 = 2112px > 1920px`、`680 × 1.65 = 1122px > 1080px`，四角放大圆角 `39.6px` 亦完全落在画布外），同时将 `1px` 窗口外框拆为独立同圆角层 `#mf-border`，起始 `opacity: 0`，从 `0.25 × pullDuration`（`0.30s`）起在 `0.75 × pullDuration`（`0.90s`）内渐显为 `1`。实测 `draft.mp4` 第 `0` 帧 `y=0..1079` 100% 满屏出血无黑缝、无描边线穿帮，并在 `SPEC.md`、`PROMPT.md`、`entry.json` 同步 `1.65` 倍率及 `SPEC.md`「已知取舍」说明（未改 `BRIEF.md`）。
- **P0-3（`blurFrom` 真接线）+ P1-1（雾面与真实界面同构原位凝结）**：删除写死 `stdDeviation="28"` 的 `#mf-mist-blur`，全片框内舞台 `#mf-stage` 统一绑定唯一受 `blurFrom`（默认 `24`）控制的 `#mf-blur`（`#mf-fe`）：`0.00–1.20s` 恒为 `blurFrom`，`1.20–2.20s` 真正执行 `blurFrom → 0.01`（`power2.out`）；所有 `.mf-pad` 直接嵌在顶栏竖标、搜索提示与三行方块/命令各自的相对定位槽（`.mf-caret-slot`、`.mf-sq-slot`、`.mf-text-slot`）内与真实文案 1:1 共框对齐，原位退雾凝结为清晰命令面板，无任何骨架错位或跳变。
- **P1-2（`SPEC.md`、`PROMPT.md` 与代码公式对齐）**：将显影段全部子动作统一写成 `pullDuration` 与 `resolveDuration` 的精确比例关系（`.mf-pad-wrap` 时长 `0.60 × resolveDuration`、`.mf-glyph` 起始 `pullDuration + 0.10 × resolveDuration` 且时长 `0.50 × resolveDuration`、`#mf-fe` 与 `#mf-dither` 时长 `resolveDuration`），`SPEC.md`、`PROMPT.md`、`entry.json` 与 `mist.html` 毫秒级一致。
