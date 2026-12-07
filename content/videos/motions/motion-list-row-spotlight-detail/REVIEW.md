结论：PASS

## 复评（第 1 轮）

已只读复核 `BRIEF.md`、`SPEC.md`、`PROMPT.md`、`entry.json`、`project/index.html`、`project/compositions/spotlight.html` 与最新 `.gate/report.md`（`PASS`，`0 error`），并用 `ffmpeg` 从最新 `.gate/draft.mp4` 抽取全片 165 帧及 `1.667s – 2.267s`（`f051 – f069`）分栏过渡逐帧图至 `/tmp/vrereview/motion-list-row-spotlight-detail/` 逐帧目视核验：

1. **前序 P0 / P1 / P2 已在真实 H.264 视频帧与参数逻辑上彻底解决**：
   - **原 P0（`1.75 – 2.07s` 左表分隔线与高亮底板刺穿右侧详情卡）及原 P2 已消除**：`split` 拍已在 `splitDuration`（`0.55s`）内重构为左右错峰空间包络加外层 `clipPath` 同步右裁切——前 `60%`（`1.70 – 2.03s`，`power3.inOut`）左表左移并同步裁切右边界与缩放行线/高亮底板，后 `55%`（`1.9475 – 2.25s`）待左表右缘退至 `860px` 以左后，不透明 `#17171B` 的 `#sp-detail`（`left: 904px`）再从右侧空白区干净滑入。逐帧核验 `1.700s – 2.267s` 全部 18 帧（含原穿帮帧 `1.767s / 1.833s / 1.900s / 1.967s / 2.033s`），左右两栏全程保持宽裕净距，零横线或色块刺入详情面板。
   - **原 P1 #1（`shiftX` 可调参数与固定列宽几何碰撞）已消除**：收窄表宽已改为按 `splitW = DETAIL_LEFT − COL_GAP − (INIT_LEFT − shiftX) = 400 + shiftX` 动态计算（`maxTextW = splitW − 56`），在 `shiftX` 全合法区间 `160 – 280px` 内左表终态右缘恒定落在 `x = 840px`，与 `left: 904px` 的详情卡恒定保持 `64px` 安全栏距。
   - **原 P1 #2（详情面板透明度时长公式与文档不一致）已消除**：`SPEC.md`、`PROMPT.md`、`entry.json` 已与 `spotlight.html` 的比例公式（`0.6 × splitDuration`、`tSplit + 0.45 × splitDuration`、`0.55 × splitDuration`）逐项对齐。
2. **文档对齐、参数接线与代码洁净度**：22 项参数在 `entry.json` 与 `spotlight.html` 中 100% 匹配并真实接线；源码除首行来源声明外无任何解释性注释；未发现新引入缺陷，遗留 P0 / P1 为 **0**。

## 盲审记录（第 0 轮历史：REJECT）

已核查：`BRIEF.md`、`SPEC.md`、`entry.json`、`PROMPT.md`、`NOTICE.md`、`project/index.html`、`project/compositions/spotlight.html`、`project/hyperframes.json`、`.gate/report.md`、`.gate/sheets/review-beats.jpg` 与 `review-phone.jpg`，并用 `ffmpeg` 从 `.gate/draft.mp4` 抽取 `0.25s` 间隔联系表及 `1.70s – 2.27s` 分栏过渡段的原尺寸（1920×1080）逐帧图至 `/tmp/vreview/motion-list-row-spotlight-detail/` 检查。门禁均匀抽帧（`1.65s` 直接跳到 `2.75s`）漏掉了整个 `split` 过渡期，而 `draft.mp4` 真实视频帧在 `1.75s – 2.07s` 存在严重的图层穿透与文字重叠穿帮。

### 三项核心审查
1. **去 AI 味与成片画面**：首尾静态帧（`0.55s` 全表、`1.65s` 点亮、`2.75s` 左右同屏）极简克制，无编号、假头像或花哨装饰；但在全片最核心的主动作 `split`（`1.70 – 2.25s`）中，左表尚未退出的横线与高亮底板直接刺穿半透明详情卡并切过详情标题与摘要文字，出现长达约 `0.32s`（约 10 帧）的 **P0 级重叠串行**。
2. **SPEC / PROMPT 复刻精度与参数接线**：22 项变量虽已声明读取，但可调参数 `shiftX`（声明范围 `160 – 280px`）与写死的 `SPLIT_W = 640`、`#sp-detail { left: 904px }` 存在几何冲突（取合法小值时终态永久重叠），且详情面板淡入时长公式在 SPEC / PROMPT 中未完整写出。
3. **BRIEF 约束与代码洁净度**：先给 `0.90s` 全貌、点亮第 2 行并压暗其余行至 `0.35` 停 `0.55s`、终态静止 `3.25s`、字号不低于 `32px` 以及源码零解释性注释均符合要求。

## 问题清单

### P0
- `t=1.75 – 2.07s（split 拍，draft.mp4 第 53–62 帧，尤以 t=1.767s、1.833s、1.900s 最明显）· #sp-table（.sp-rule / .sp-hl）与 #sp-detail · 左表未收窄部分刺穿半透明详情面板造成重叠错乱`：`#sp-table` 初始占据 `x = 440 .. 1480px`，`1.70s` 起以 `power3.inOut`（前半程极慢：`t=1.833s` 时右缘仍在 `x ≈ 1443px`，`t=1.900s` 时仍在 `x ≈ 1327px`）左移收窄；而 `#sp-detail`（`left: 904px`）在 `1.75s` 就以 `power2.out`（前半程极快）半透明淡入。成片连续约 10 帧里，左表尚未退出的 5 条 `1px` 分隔线和第 2 行 `#17171B` 高亮色块直接穿透半透明的右侧详情面板，横线与色块边界生生切过「导出长图偶发截断」标题和「摘要：高度超过 4096 像素时画布未分页渲染」正文字面。

### P1
- `t=2.25 – 5.50s（rest 拍）· 参数 shiftX 与固定常量 SPLIT_W / #sp-detail.left 几何冲突`：`entry.json` 与 `spotlight.html` 将 `shiftX` 开放为 `160 – 280px` 的可调参数，但收窄后表宽 `SPLIT_W = 640` 与详情面板 `left: 904px` 写死联动缺失；当 `shiftX` 设为声明下限 `160`（任意 `< 176` 的合法值）时，左表终态右缘落在 `440 - 160 + 640 = 920px`，会在整个 `3.25s` 静止收尾阶段永久压进右侧详情面板（`904px`）。
- `t=1.75 – 2.20s（split 拍）· #sp-detail 不透明度公式与 SPEC / PROMPT 不完全一致`：`spotlight.html` 第 260 行写的是起点 `tSplit + 0.05`、时长 `Math.max(0.2, dSplit - 0.1)`，`SPEC.md` 与 `PROMPT.md` 只写死默认结果 `1.75 – 2.20 秒（0.45 秒）`，改 `splitDuration` 时文档与代码行为对不上。

### P2
- `t=1.70 – 2.25s（split 拍）· .sp-row-text`：分栏过程中只对横线和底板做 `scaleX`，行容器无右边界裁剪；若用户替换为接近 `584px` 宽度上限的长英文行名，过渡中段文字右端也会逼近甚至擦碰滑入的详情卡左边框。

## 修改建议（最多 3 条）
1. 彻底消除 `1.70 – 2.25s` 分栏过渡期的图层重叠穿透：严禁半透明详情面板叠在尚未退出的左表横线与高亮色块上方。可在 `0.55s` 分栏窗口内错开空间包络（例如让左表先行或在左栏外包随收窄同步裁切右界的 `overflow: hidden` 遮罩容器，保证左表任一帧的可见右缘始终位于 `#sp-detail` 当前左缘左侧至少 `24–32px` 处；或待左表右缘退过 `x = 880px` 后再在右侧干净空白区淡入滑出 `#sp-detail`）。修完必须从新 `draft.mp4` 抽取 `1.75 / 1.83 / 1.90 / 1.97 / 2.05s` 帧亲眼确认无任何横线刺入详情卡。
2. 修复 `shiftX` 参数边界或联动计算：让收窄后表宽 `SPLIT_W`（或 `#sp-detail` 的 `left` / `width`）随 `shiftX` 动态计算以恒定保留 `64px` 栏间距，或把 `entry.json` 与 `spotlight.html` 中 `shiftX` 的 `min` 收紧到 `200px` 以上，确保参数合法区间内任意取值在过渡态与静止态都绝不碰撞。
3. 同步更新 `SPEC.md` 与 `PROMPT.md` 中 `split` 阶段左表收窄、遮罩/错峰逻辑及 `splitDuration` / `shiftX` 关联公式，确保文档每个数字与最终代码一模一样。

## 修改记录 第 1 轮

1. **消除分栏过渡期左表横线与高亮块刺穿详情卡（修复 P0 及 P2）**：在 `project/compositions/spotlight.html` 中将 `split`（`tSplit` 至 `tSplit + splitDuration`，默认 `1.70 – 2.25s`）重构为错峰空间包络 + 右边界同步裁切：前段 `[tSplit, tSplit + 0.6 × splitDuration]`（默认 `1.70 – 2.03s`，`0.33s`，`power3.inOut`）让 `#sp-table` 左移 `x: 0 -> -shiftX`，外层同步执行 `clipPath: inset(0px 0px -2px 0px) -> inset(0px (1040 − splitW)px -2px 0px)` 裁切右界（保留 `top: 432px` 底线并同步约束 `.sp-row-text` 右界），5 条 `.sp-rule` 与焦点 `.sp-hl` 同步 `scaleX: 1 -> splitW / 1040`；后段自 `tDetail = tSplit + 0.45 × splitDuration` 起、时长 `0.55 × splitDuration`（默认 `1.9475 – 2.25s`，`0.3025s`，此时左表可见右缘已退至 `x = 860px < 880px`），不透明 `#17171B` 底板的 `#sp-detail` 再从右侧干净空白区滑入（`x: detailSlide -> 0` 用 `power3.out`，`opacity: 0 -> 1` 用 `power2.out`），并在 `t = 0` 补齐确定性 `tl.set` 初态。
2. **修复 `shiftX` 参数几何联动与文档公式同步（修复 P1 #1、#2）**：将收窄后表宽改为按 `shiftX` 动态计算 `splitW = DETAIL_LEFT − COL_GAP − (INIT_LEFT − shiftX) = 400 + shiftX`（文本可用宽 `maxTextW = splitW − 56`），保证 `shiftX` 在 `160 – 280px` 任意合法取值下左表终态右缘恒定落在 `x = 840px`，与 `left: 904px` 的 `#sp-detail` 恒定保持 `64px` 安全间距。同步重写 `SPEC.md`、`PROMPT.md` 与 `entry.json` 分拍描述中的全部公式与时间参数，与代码逐字一致。
3. **`draft.mp4` 逐帧核验**：重跑完整带渲染 `vgate.mjs`（`0 error`），用 `ffmpeg` 从新 `.gate/draft.mp4` 逐帧抽取 `f050–f068`（`1.667s–2.267s` 共 19 个连续帧）至 `/tmp/vfix/motion-list-row-spotlight-detail/` 逐帧检查：第 51–58 帧（`1.700s–1.933s`，含原刺穿帧 `1.767s / 1.833s / 1.900s`）左表先行左移收窄至左栏、右侧详情卡尚未显出，第 59 帧（`1.967s`）详情卡初显时左表右缘已退至 `846.9px`（左右净距 `> 80px`），第 59–68 帧（`1.967s–2.267s`）详情卡在干净空白区平滑落定，全程无任何横线或高亮底板穿入详情卡。
