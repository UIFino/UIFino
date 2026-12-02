# SPEC：motion-list-spec-lines

## LOOK
- 色值：底 `#E8E6E1`，字 `#1C1C1A`，分隔线 `#D3D0C8`，强调色 `#2F5BFF`（只染最后一行，面积不到画面 3%）。中性色 3 个（BRIEF 给的次要字 `#6E6C66` 没有用上，不硬塞）。
- 字体：西文 Schibsted Grotesk（`assets/fonts/schibsted-grotesk.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），都由门禁按用到的字生成子集，OFL。字体栈先西文后中文，中英文各一个族。
- 字号：只有一档，120px；字重 600；字距 -0.02em；行高 1.6（每行高 192px）。
- 圆角：无。阴影：无。没有图标、圆点、编号。
- 版式：三行左对齐，文字左边缘 x = 160px，行宽 1600px（x 160–1760）。三行总高 576px，上下居中，顶边 y = 252px。每行的上沿有一条 2px 的分隔线，最后一行下沿再有一条，共 4 条，颜色 `#D3D0C8`，始终静止，不做动画。

## MOTION
- 每行：从左边 40px 外滑到原位，`power3.out`，0.5 秒；同时透明度 0 到 1，`power2.out`，0.25 秒，避免第一帧突然冒出来。只动位置和透明度，不缩放、不模糊。
- 错开：行与行起点间隔 0.35 秒。第 1 行 0.50 秒起、第 2 行 0.85 秒、第 3 行 1.20 秒；落定时刻 1.00 / 1.35 / 1.70 秒。
- 落定后 1.70–5.00 秒完全不动，没有呼吸、漂浮、整体缩放。
- 没有退场：这是一条会被放进整片里的手法，结尾由整片决定如何收；单条里保持最后画面到 5 秒。

## 逐拍节拍表
| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |
| --- | --- | --- | --- | --- | --- |
| line1 | 0.50 - 1.00 | 第 1 行滑入落定，字色 | 固定 | 无 | 1080p 成片 |
| line2 | 0.85 - 1.35 | 第 2 行滑入落定，字色 | 固定 | 无 | 逐拍节拍表 |
| line3 | 1.20 - 1.70 | 第 3 行滑入落定，强调色，字号不变 | 固定 | 无 | 一键复制提示词 |
| hold | 1.70 - 5.00 | 完全静止 | 固定 | 无 | 同上 |

英文版：「Rendered in 1080p / Beat-by-beat sheet / One-click prompt」。已临时把变量默认值换成英文跑过一次门禁，三行都在行宽内，不换行，动效数字不变。

## 参数接线
全部是 `project/compositions/speclines.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处用 `data-variable-values` 覆盖：
- `line1` `line2` `line3`：三行文案。
- `accentColor`（`#2F5BFF`，最后一行颜色）、`bg`（`#E8E6E1`）、`ink`（`#1C1C1A`）、`rule`（`#D3D0C8`）。
- `fontSize`（120，64–140）、`lineHeight`（1.6，1.4–1.8）。
- `startAt`（0.5）、`stagger`（0.35）、`slideX`（40）、`slideDuration`（0.5）、`slideEase`（`power3.out`）。
不是变量的：透明度渐显的 0.25 秒和 `power2.out`，在同一个文件的脚本里；总时长 5 秒由 `index.html` 的 `data-duration` 决定。注意 `index.html` 和 `#root` 的底色 `#E8E6E1` 写死在 `index.html` 的样式里，换 `bg` 时那里也要改。

## 禁用项
行首圆点、对勾、数字编号、每行配图标、入场后整体缩放、弹跳、模糊、辉光、渐变、最后一行放大字号、退场动画、小标签和注释。

## 已知取舍
- `first_frame_empty`：第 0 帧只有底色和 4 条分隔线，文字要等 0.5 秒才开始进场。入场动效第一帧本来就是空的，封面（`poster`）取 3.0 秒，三行都已落定。
- `cream-palette`（impeccable）：暖灰底色是 BRIEF 指定的 `stone` 配色，不改。
- `F2`：「逐拍节拍表」被规则当成阶段名，它是 BRIEF 指定的产品卖点原文，已在元素上用 `data-lint-ignore` 说明。
- 3 秒多的静止段在单条里略长，BRIEF 定的是 5 秒，放进整片时可以只取前 2 秒。
