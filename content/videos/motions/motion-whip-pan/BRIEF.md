# BRIEF · motion-whip-pan

- **层**：动效（motion）
- **一句话**：两个画面之间的甩镜转场：前一画面加速向左甩出、带方向正确的运动模糊，后一画面从右侧减速甩入并清晰落定。
- **要让 AI 学会**：转场要有原因和方向；出场加速（`power4.in`）、入场减速（`expo.out`），速度在接缝处衔接；运动模糊只在快速段出现，停稳那一帧必须清晰。
- **用途 / 平台**：any / any
- **画布**：1920×1080，30 fps，2.5 秒。画面 A 静止 0–0.8 秒，甩出 0.8–1.15 秒，画面 B 甩入 1.15–1.6 秒，静止到 2.5 秒。
- **目录起点**：`cut-the-curve`（速度匹配的定向硬切）为主；`whip-pan` 是着色器块，可以参考它的时长，不要直接用着色器。
- **画面内容**：A 和 B 用同一产品的两张截图：A 用 `content/videos/_assets/ui/kestrel-home-dark-en.jpg`，B 用 `content/videos/_assets/ui/crop-kestrel-features-dark-en.jpg`（都裁成 16:9 全出血），全出血铺满，不加任何外框。
- **外观**：无文字。开启运动模糊（`data-motion-blur="on"`，快门 180–240），只在甩动段生效。
- **变量**：`imageA`、`imageB`、`direction`（left / right）。
- **必须**：甩动段总时长 0.6–0.9 秒；接缝处两边速度都在峰值；落定后画面 B 完全静止。
- **不许**：白闪、漏光、缩放穿透这类别的转场混进来；假浏览器边框；给截图加圆角卡片外壳。
- **参考**：Raycast for Windows 的快切节奏 https://www.youtube.com/watch?v=QTcUR5BjN2M
