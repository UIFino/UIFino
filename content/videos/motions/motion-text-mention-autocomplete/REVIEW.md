结论：PASS

## 复评（第 1 轮）

已只读复核 `BRIEF.md`、`SPEC.md`、`PROMPT.md`、`entry.json`、`project/index.html`、`project/compositions/mention.html` 与最新 `.gate/report.md`（`PASS`，`0 error`），并用 `ffmpeg` 从最新 `.gate/draft.mp4` 抽取全片 150 帧及 `1.067s – 1.700s`（`f033 – f052`）逐帧图至 `/tmp/vrereview/motion-text-mention-autocomplete/` 逐帧目视核验：

1. **前序 P0 / P1 / P2 已在真实 H.264 视频帧上彻底解决**：
   - **原 P0 #1（`1.11 – 1.17s` 新旧前缀交叉淡化叠影）已消除**：代码中已改为在 `tConfirm`（`1.11s`）以 `tl.set` 单帧瞬时将 `#ma-prefix` 置为 `opacity: 0`、`#ma-chip` 置为 `opacity: 1`（仅做 `scale: 0.96 -> 1` 轻落定），并在 `t = 0` 补齐全部元素确定性 `tl.set` 初态。实测 `draft.mp4` `t=1.100s`（`f034`）为干净 `@d|`，下一帧 `t=1.133s`（`f035`）已干净切换为 `@审校助手 |`，零 `@d` 叠字残影。
   - **原 P0 #2（`1.11 – 1.27s` 与 `1.33 – 1.57s` 蓝色光标横穿已显示汉字）已消除**：光标在 `1.11s` 直接跳至提及块缩放右缘外侧 `chipW × 0.96 + 6` 并随右缘同步推至 `chipW + 6`；在 `1.33s` 直接锚定在提问句尾外侧 `chipW + gap + queryW + 6 − slide` 并随 `#ma-query`（`x: -slide -> 0`，`gap = max(18, querySlide + 4)`）同步轻滑落定。实测 `1.100s – 1.700s` 连续 19 帧（含原穿字帧 `1.133s / 1.167s / 1.367s / 1.433s / 1.500s`），光标全程稳定停在可见文字右外侧 `6px`，无任何压字或穿字。
   - **原 P2 已处理**：`SPEC.md` 与 `PROMPT.md` 已补充 `trigger` 推荐 `@` 加单首字母的参数说明。
2. **文档对齐、参数接线与代码洁净度**：`SPEC.md`、`PROMPT.md`、`entry.json` 与 `mention.html` 的时间线公式和数值 100% 一致；18 项参数全部真实接线；源码除首行来源声明外无任何解释性注释；未发现新引入缺陷，遗留 P0 / P1 为 **0**。

## 盲审记录（第 0 轮历史：REJECT）

已核查：`BRIEF.md`、`SPEC.md`、`entry.json`、`PROMPT.md`、`NOTICE.md`、`project/index.html`、`project/compositions/mention.html`、`project/hyperframes.json`、`.gate/report.md`、`.gate/sheets/review-beats.jpg` 与 `review-phone.jpg`，并用 `ffmpeg` 从 `.gate/draft.mp4` 抽取 `0.25s` 间隔联系表及 `1.10s – 1.60s` 确认替换与提问滑入段的逐帧原尺寸图至 `/tmp/vreview/motion-text-mention-autocomplete/` 检查。均匀节拍联系表（`0.5s / 1.5s / 2.5s`）恰好跳过了 `1.11s – 1.56s` 的运动过程，但 `draft.mp4` 真实视频帧暴露出两处严重重叠与光标穿字缺陷。

### 三项核心审查
1. **去 AI 味与成片画面**：静态帧配色（`stone`）、圆角嵌套（`16 − 8 = 8px`）与去装饰克制感均符合规范，但在 `confirm` 拍（`1.11 – 1.57s`）存在两处 **P0 级文字叠影与光标穿字错乱**，见下方问题清单。
2. **SPEC / PROMPT 复刻精度与参数接线**：SPEC 与 PROMPT 的数字同当前代码一致，`entry.json` 的 18 项 `params` / `variables` 全部真实接线并在 `document.fonts.ready` 后测量排布；但 SPEC / PROMPT 把导致重叠穿字的错误时间线原样写成了复刻说明，用户的 AI 照抄会复现同样坏帧。
3. **BRIEF 约束与代码洁净度**：圆角嵌套、候选框 `0.45s` 静止停读、终态 `3.32s` 静止及源码零解释性注释均达标；但 `1.11s` 前缀交叉淡化违背了 BRIEF「输入行里的前缀即时替换为强调色文字加 8px 圆角浅底的『@审校助手』」的即时替换要求。

## 问题清单

### P0
- `t=1.11 – 1.17s（confirm 拍起始，draft.mp4 第 34 帧 t=1.133s）· #ma-prefix 与 #ma-chip · 新旧前缀坐标错位重叠成乱码残影`：`#ma-prefix`（`@d`，`left: 0` 无内边距，`#1C1C1A`）用 `0.06s` 淡出，同时 `#ma-chip`（`@审校助手`，`left: 0` 且含 `padding: 0 18px`，`#2F5BFF`）同步淡入放大，导致第 34 帧上黑色 `@d` 与蓝色 `@审` 在不同水平位置直接叠印成重影（`@@d审校助手`），画面出现明显乱码感且不符合编辑器自动补全「即时替换前缀」的真实行为。
- `t=1.11 – 1.27s 及 t=1.33 – 1.57s（confirm 拍，draft.mp4 第 34–36 帧与第 41–46 帧）· #ma-caret 与 #ma-chip / #ma-query · 高亮蓝光标横穿已显示的文字`：`#ma-chip` 与 `#ma-query`（`帮忙核对这版文案的术语`）均为整块同时显出，但 `3×52px` 蓝色光标 `#ma-caret` 却从左端耗时 `0.16s` 与 `0.35s` 横向扫过整段已渲染在画面上的汉字。成片连续多帧（如 `t=1.133s`、`1.167s`、`1.367s`、`1.400s`、`1.433s`、`1.467s`、`1.500s`）出现蓝竖条把「助」「手」「对」「案」「的」「术」「语」从中劈开的穿字错乱。

### P1
- 无。

### P2
- `t=0.22 – 0.42s（trigger 拍）· #ma-p2`：当用户把 `trigger` 改为 3 个及以上字符（如 `@rev`）时，`restChars` 会一次性显出而非逐字输入，可在 SPEC 参数说明中注明 `trigger` 推荐 `@` 加单首字母。

## 修改建议（最多 3 条）
1. 修复 `1.11s` 前缀叠影与提及块穿字：在 `tConfirm` 时刻让 `#ma-prefix` 瞬时隐藏（不要与带 `18px` 左内边距的 `#ma-chip` 做 `0.06s` 交叉淡化，注意保证往回跳帧也能复原），并让 `#ma-caret` 在 `tConfirm` 直接落位在 `#ma-chip` 右缘外侧（如直接置于 `chipW + 6` 或随 `#ma-chip` 实际缩放右缘同步定位），绝不从 `wTrigger + 4` 横穿「助」「手」二字。
2. 修复 `1.33 – 1.68s` 提问滑入时的光标穿字：二选一——要么将 `#ma-caret` 在 `tQuery` 瞬间锚定在整句提问末尾并随 `#ma-query` 一起轻滑 `14px` 落定（即 `x: chipW + CHIP_GAP + queryW + 6 - slide -> chipW + CHIP_GAP + queryW + 6`，符合整句补齐/粘贴后光标已在句尾的真实交互）；要么对 `#ma-query` 做与光标 `x` 严格同步的左起裁切遮罩，确保任一帧光标右侧都没有已显出的文字。改完必须从新的 `draft.mp4` 逐帧抽查 `1.10 – 1.70s`。
3. 代码修好并验收 `draft.mp4` 后，同步更新 `SPEC.md`（MOTION 第 4、5 段）与 `PROMPT.md`（动作与时间线第 3、4 条）中的前缀隐藏方式与光标位移参数，保证文档与代码完全一致。

## 修改记录 第 1 轮

1. **消除前缀与提及块交叉淡化叠影（修复 P0 #1）**：在 `project/compositions/mention.html` 中移除 `#ma-prefix` 的 `0.06s` 线性淡出与 `#ma-chip` 的透明度渐变，改为在 `tConfirm`（默认 `1.11s`）同一时刻用 `tl.set` 将 `#ma-prefix` 单帧瞬时置为 `opacity: 0`、`#ma-chip` 单帧瞬时置为 `opacity: 1`（仅保留 `scale: 0.96 -> 1` 的 `0.16s power3.out` 轻落定），并在 `t = 0` 补齐所有动画元素的确定性 `tl.set` 初态以保证正逆向任意跳帧均可复原。同时将 `0.22s`、`0.38s` 打出 `@` 与 `d` 改为 `tl.set` 单帧瞬时显出与光标同步跳位。
2. **消除光标横穿提及块与提问汉字（修复 P0 #2 及 P2）**：在 `tConfirm`（`1.11s`）让 `#ma-caret` 直接跳至提及块缩放右缘外侧 `chipW × 0.96 + 6`，以相同 `0.16s power3.out` 随提及块右缘同步推至 `chipW + 6`；在 `tQuery`（`1.33s`）让 `#ma-caret` 直接锚定在提问句尾外侧 `chipW + gap + queryW + 6 − querySlide`，随 `#ma-query`（`x: -querySlide -> 0`）以相同 `0.35s power3.out` 同步滑至 `chipW + gap + queryW + 6`，并用 `gap = max(18, querySlide + 4)` 防止大滑入距离擦碰提及块。同步更新 `SPEC.md`、`PROMPT.md` 与 `entry.json` 分拍描述（含 `trigger` 推荐 `@` 加单首字母的参数说明）。
3. **`draft.mp4` 逐帧核验**：重跑完整带渲染 `vgate.mjs`（`0 error`），用 `ffmpeg` 从新 `.gate/draft.mp4` 逐帧抽取 `f006–f012`（`0.200s–0.400s`）与 `f032–f051`（`1.067s–1.700s` 共 20 个连续帧）至 `/tmp/vfix/motion-text-mention-autocomplete/` 逐帧检查：第 33 帧（`1.100s`）为干净 `@d|`，第 34 帧（`1.133s`）已单帧干净切换为 `@审校助手 |` 无任何残影叠印，第 34–39 帧（`1.133s–1.300s`）与第 40–51 帧（`1.333s–1.700s`，含原出问题的 `1.133s / 1.167s / 1.367s / 1.400s / 1.433s / 1.467s / 1.500s`）光标全程位于可见文字右缘外侧 `6px`，无任何一帧压字或穿字。
