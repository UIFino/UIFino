# BRIEF · motion-text-recommendation-expand

- **层**：motion
- **名称**：先出结论再逐步展开依据
- **一句话**：顶部先干脆落定一句结论与高把握标记，停 0.8 秒后下方容器平滑向下撑开，依次显出一条原因说明和一行代码定位。来自 Linear「先出结论，再逐步展开建议」。
- **要让 AI 学会**：AI 建议要先给结论再给证据：结论行先落定停 0.8 秒，观众一眼看懂改什么；随后外框高度用 0.55 秒 power3.out 向下长高，原因行和定位行隔 0.25 秒依次显出，顶部结论行位置固定不动。
- **画布**：1920×1080，30 fps，5.5 秒
- **目录起点**：`ai-chat-reveal`、`thread-message-stack`。只取技法，不要它的演示文案和配色。
- **屏幕文案（逐字）**：中文「建议：当全部行可见时隐藏展开按钮 / 把握：高 / 原因：列表不足一屏时按钮无实际作用 / 位置：TeamSettings.tsx · 第 48 行」；英文「Proposal: Hide expand button when all rows fit / Confidence: High / Reason: Button does nothing on short lists / File: TeamSettings.tsx · Line 48」。画面渲染中文版，英文写进变量默认值说明并保证代码能正确处理。
- **配色**：`paper`：底 #F6F5F2，字 #121212，次要字 #6B6966，线 #E2DFD8，强调色 #D4412A
- **字体**：noto-sans-sc + ibm-plex-sans（本地 @font-face，见手册规则 6）
- **产品界面**：不需要，不放任何产品截图
- **必须**：
  - 外框用 1px 线色和 16px 圆角，顶部锚定不跳动；结论行（44px）与右侧强调色「把握：高」先出现并静止 0.8 秒
  - 展开阶段直接补间外框 height（从 124px 长到 324px，0.55 秒 power3.out），内部裁剪 overflow:hidden，原因行与代码位置行（32px）依次在展开途中显出
  - 展开完成后整张建议卡静止至少 2.0 秒，每行文字不低于 28px
- **不许**：
  - 整张卡做垂直居中回弹导致第一行结论上下乱跑
  - 逐字流式打字机抖动
  - 编造头像、点赞踩按钮或多余工具栏
