# PROMPT：motion-text-recommendation-expand

## 照抄复刻
用 `/hyperframes` 做一条 1920×1080、30 fps、5.5 秒的建议卡展开动效：暖纸纯色底上，顶部锚定的 16px 圆角卡片先干脆落定一句结论与右侧强调色「把握：高」，静止 0.8 秒后外框向下平滑撑开，依次显出一条原因说明和一行代码定位，最后整张卡完全静止。

1. 画面与配色：画布底色 `#F6F5F2`，卡片填充 `#FFFFFF`，结论主字色 `#121212`，原因与位置行次要字色 `#6B6966`，外框与分隔线 `#E2DFD8`，把握标记强调色 `#D4412A`。外框 `1px solid #E2DFD8`、`border-radius: 16px`、`overflow: hidden`，无阴影、无头像、无点赞踩按钮或胶囊小徽章。字体使用本地 `@font-face`：西文 IBM Plex Sans，中文 Noto Sans SC。
2. 字号：顶部结论行 `44px`（字重 `600`，字距 `-0.01em`，行高 `60px`）；右侧把握标记 `32px`（字重 `600`，行高 `48px`）；下方原因行与代码位置行均为 `32px`（字重 `400`，行高 `48px`）。所有文字均不低于 `28px`；当英文结论过长时，在 `32px – 44px` 范围内自适应微调结论字号，确保顶部左右两项留出至少 `40px` 间距。
3. 版式与顶部锚定：外框固定在 `left: 240px`、`top: 378px`、`width: 1440px`（全程顶部锚定，严禁在展开时做垂直居中回弹导致首行上下乱跳）。左右内边距 `48px`：顶部结论栏 `top: 0`、`height: 122px` 两端对齐；内部分隔线 `top: 123px`、`height: 1px`；原因行 `top: 164px`、代码定位行 `top: 232px`（行高 `48px`，间距 `20px`）。
4. 结论落定与停稳：`0.20` 秒前纯底色；`0.20` 秒起收起态外框（高 `124px`）从 `y: 16 → 0`、`opacity: 0 → 1` 落入，`0.30` 秒 `power3.out`，`0.50` 秒落定。`0.50 – 1.30` 秒完全静止 `0.80` 秒。
5. 外框向下撑开与依据显出：`1.30` 秒起直接补间外框 `height` 从 `124px` 长到 `324px`，`0.55` 秒 `power3.out`，`1.85` 秒撑满；`1.35` 秒起分隔线 `0.25` 秒淡入；`1.40` 秒起原因行从 `y: 12 → 0`、`opacity: 0 → 1` 显出（`0.35` 秒 `power2.out`）；隔 `0.25` 秒在 `1.65` 秒起代码定位行以同样参数显出，`2.00` 秒落定。
6. 静止收尾：`2.00 – 5.50` 秒整张建议卡完全静止 `3.50` 秒。

需要替换的地方（在 `index.html` 里 `id="recommend"` 的挂载元素上用 `data-variable-values='{"proposal":"Proposal: Hide expand button when all rows fit","confidence":"Confidence: High","reason":"Reason: Button does nothing on short lists","location":"File: TeamSettings.tsx · Line 48"}'` 传入；换成新的汉字后需重新生成字体子集）：
- 文案：`proposal`、`confidence`、`reason`、`location`。
- 颜色：`bg`（`#F6F5F2`）、`surface`（`#FFFFFF`）、`ink`（`#121212`）、`muted`（`#6B6966`）、`line`（`#E2DFD8`）、`accent`（`#D4412A`）。
- 时间：`firstAt`（`0.2`）、`enterDuration`（`0.3`）、`hold`（`0.8`）、`expandDuration`（`0.55`）、`rowGap`（`0.25`）、`rowDuration`（`0.35`）。

## 只学手法
顶部锚定的 `16px` 圆角建议卡先在 `124px` 收起高度干脆落定 `44px` 结论与右侧强调色把握度并静止 `0.8` 秒，再用 `0.55` 秒 `power3.out` 直接把外框 `height` 向下撑到 `324px`（首行位置不动），展开途中每隔 `0.25` 秒依次显出一行 `32px` 依据，最后静止 `3.5` 秒。
