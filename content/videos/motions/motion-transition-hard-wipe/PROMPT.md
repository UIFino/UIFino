# PROMPT：motion-transition-hard-wipe

## 照抄复刻
用 `/hyperframes` 做一个 1920×1080、30 fps、4.5 秒的硬边擦除转场。一个场景文件，不开运动模糊，不用任何图片或截图。

画面：
1. 第一幕整屏底 `#E8E6E1`，文案「手动拼每一帧」，字色 `#1C1C1A`，思源黑体（Noto Sans SC）加 Hanken Grotesk，120px、字重 700、字距 -0.02em、行高 156px，整屏 flex 容器、左右内边距 192px、垂直居中、左对齐。
2. 第二幕叠在第一幕上面，版式、字号、位置完全相同，只换文案「照着好参考做」、底色 `#1C1C1A` 和字色 `#E8E6E1`。第二幕用 `clip-path: inset(0 0 0 Npx)` 裁剪，起始 N = 1920 + 边宽 = 1932（整个被遮住）。
3. 一条边：宽 12px、高 1080px、强调色 `#2F5BFF`，直角实心，没有渐变、羽化、发光、拖影，用 x 平移定位。

动作：
- 0.0–1.5 秒：完全静止，边在画外右侧（x = 1920）。
- 1.5–2.1 秒：用一个数值 tween，把 x 从 1920 走到 -12，0.6 秒，`power3.inOut`。每次更新把 x 取整，边平移到 x，第二幕的裁剪左边界设成 `x + 12`，所以边永远贴在第二幕左边缘。
- x 到 -11（边只剩 1px）时，把边和第一幕都设为 `visibility: hidden`，第二幕裁剪归零。
- 2.1–4.5 秒：完全静止，第二幕整屏。
- 两幕在擦除过程中不移动、不缩放、不淡入淡出。

需要替换的地方：
- 文案：变量 `copyA`（中文「手动拼每一帧」，英文 `Stitch every frame by hand`）、`copyB`（中文「照着好参考做」，英文 `Build from a good reference`）。英文较长时会自动折成两行，仍然垂直居中。
- 颜色：`bg`（第一幕底色和第二幕字色）、`ink`（第一幕字色和第二幕底色）、`accentColor`（边的颜色）。
- 边宽 `edgeWidth`（默认 12px）；时间和缓动 `wipeStart`（1.5）、`wipeDuration`（0.6）、`wipeEase`（`power3.inOut`）。
- 变量声明在场景根元素的 `data-composition-variables` 上，换值时在宿主上写 `data-variable-values`。
- 不是变量的：画布宽 1920（脚本里的 `W`）、整片时长 4.5 秒（`index.html` 的 `data-duration`）。
- 字体用本地 `@font-face` 指向 `assets/fonts/`，不要联网取字体。

## 只学手法
第二幕一直整屏躺在第一幕上面，用一个跟着边走的裁剪窗口一点点露出来：12px 强调色硬边在 0.6 秒内用 `power3.inOut` 从 x = 1920 扫到 x = -12，两幕版式相同、各自静止，只有这条边在动，没有发光和拖影。
