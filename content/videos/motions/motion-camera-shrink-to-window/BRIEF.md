# BRIEF · motion-camera-shrink-to-window

- **层**：motion
- **名称**：全屏画面缩成小窗让位
- **一句话**：占满全屏的主画面缩成右下角的小窗，空出来的左侧随即进来两行说明，小窗保持比例和圆角停在角落。来自 Kimi「讲解缩成一窗，给文字让位」。
- **要让 AI 学会**：让位的时序：主画面先停 1.2 秒；缩小 0.8 秒 power3.inOut，全程 16:9，圆角从 0 长到 20px；文字在缩小进行到 40% 时从左进入，两行间隔 0.15 秒；最后小窗和文字一起静止。
- **画布**：1920×1080，30 fps，5 秒
- **目录起点**：`card-resize`、`panel-reveal`、`sticky-mock-swap`。只取技法，不要它的演示文案和配色。
- **屏幕文案（逐字）**：中文「接下来拆开讲 / 剧本、分镜、渲染，一步一步来（主画面不放字）」；英文「Now let's take it apart / Script, shots, render, one step at a time (no text on the main picture)」。画面渲染中文版，英文写进变量默认值说明并保证代码能正确处理。
- **配色**：`forest`：底 #0F1712，字 #ECF2EE，次要字 #8FA096，线 #1F2B24，强调色 #7FD99A
- **字体**：noto-sans-sc + hanken-grotesk（本地 @font-face，见手册规则 6）
- **产品界面**：不需要，不放任何产品截图
- **必须**：
  - 主画面用本库已发布条目 motion-data-chart-story 的封面 public/videos/motion-data-chart-story/poster.jpg（复制进 project/assets，NOTICE 写明来源），全屏阶段铺满四边并 1.00→1.02 缓推
  - 缩小全程 16:9 不拉伸；小窗最终宽 640px，距右边和下边各 64px，圆角 20px
  - 文字左对齐在左侧 120px 处，缩小进行到 40% 时开始进入；最后静止至少 1.8 秒
- **不许**：
  - 小窗加阴影、发光描边或玻璃效果
  - 缩小过程中换成另一张画面
  - 小窗缩到画面正中或左侧
