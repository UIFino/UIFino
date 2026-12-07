# BRIEF · motion-camera-stack-interrupt-clear

- **层**：motion
- **名称**：层叠弹窗积压再一拍清场
- **一句话**：四张旧流程提示框按越来越快的间隔斜向错位叠满画面制造窒息感，停顿半拍后，一刀清场露出底下干净的一句新主张。来自 Raycast「让错误弹窗分层堆叠」。
- **要让 AI 学会**：用空间堆叠讲清旧工具的烦琐：4 张框用 16px 圆角和递减间隔（0.42、0.30、0.22、0.16 秒）分层压上来，后框出现时前框略微压暗缩到 0.96；憋住 0.5 秒后用 0.32 秒 power3.in 统一收走，干净底板上的新主张立刻稳住。
- **画布**：1920×1080，30 fps，5 秒
- **目录起点**：`exploded-stack`、`camera-rig-depth-stack`。只取技法，不要它的演示文案和配色。
- **屏幕文案（逐字）**：中文「窗口未响应 / 正在重新索引 / 插件版本冲突 / 请重启后再试 / 换个不打断你的工作台」；英文「Window not responding / Rebuilding search index / Extension conflict / Restart required / Switch to a workspace that stays out of your way」。画面渲染中文版，英文写进变量默认值说明并保证代码能正确处理。
- **配色**：`stone`：底 #E8E6E1，字 #1C1C1A，次要字 #6E6C66，线 #D3D0C8，强调色 #2F5BFF
- **字体**：noto-sans-sc + schibsted-grotesk（本地 @font-face，见手册规则 6）
- **产品界面**：不需要，不放任何产品截图
- **必须**：
  - 四张提示框只用简洁标题加 1px 边框（圆角 16px，字号 40px），按 0.42、0.30、0.22、0.16 秒加速叠入，每张偏移 28px 形成纵深，不画红黄绿圆点或复古系统图标
  - 第四张落定后停顿 0.5 秒，随后四张框在 0.32 秒 power3.in 内同步向后缩小淡出清场，露出中央 76px 新主张（0.4 秒 expo.out 落定）
  - 新主张落定后完全静止至少 1.8 秒
- **不许**：
  - 画假浏览器或 Windows/macOS 系统红叉图标
  - 弹窗带夸张弹簧抖动
  - 清场后背景还留残影或漂浮装饰
