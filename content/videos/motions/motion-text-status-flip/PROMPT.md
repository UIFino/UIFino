# PROMPT：motion-text-status-flip

## 照抄复刻
用 `/hyperframes` 做一条 1920×1080、30 fps、4 秒的动效：任务名固定在上方，下方的状态词从「生成中…」翻成「已完成」。

1. 画面：底色 `#0F1712`；任务名 `#ECF2EE`、120px、字重 600、字距 -0.01em、行高 144px；分隔线 `#1F2B24`，2px 高、1440px 宽；状态词 96px、字重 600、行高 128px，等待时 `#8FA096`，完成后 `#7FD99A`。西文用 Hanken Grotesk，中文用 Noto Sans SC，本地 `@font-face`。没有图标、进度条、边框、圆角。
2. 版式：所有内容左端 x=240px、宽 1440px。任务名框 top 347 高 144；分隔线 top 547；状态窗口 top 605 高 128。整组竖向居中。任务名太长时字号 = min(120, floor(144000 / 任务名在 100px 下的宽度))，要等字体加载完再量。
3. 文案：「三十秒发布片」，「生成中」加省略点，「已完成」。英文：Launch film, thirty seconds / Rendering… / Done。
4. 节拍：0 – 1.5 秒等待，省略点用三个句点字符，每 0.3 秒变一次，点数 1、2、3、1、2 循环（0.0 秒 1 个，0.3 秒 2 个，0.6 秒 3 个，0.9 秒 1 个，1.2 秒 2 个），没出现的点只是透明，不影响状态词位置；1.5 – 1.85 秒翻转；1.85 – 4.0 秒完全静止。任务名和分隔线从第 0 帧起不动，没有入场。
5. 翻转：状态窗口是高 128px、`overflow: hidden` 的遮罩，里面竖排两行，「生成中…」在上，「已完成」在下，整条带子上移 128px，0.35 秒，`power2.inOut`。同时给带子加 CSS 模糊：前 0.175 秒 `blur(0px)` 到 `blur(6px)`（`power2.out`），后 0.175 秒回到 0（`power2.in`）。颜色靠两行各自的颜色，不另做颜色动画。时间线里所有 fromTo 都加 `immediateRender: false`。
6. 禁止：进度条或百分比、转圈图标、勾选图标、完成时闪光或撒花、任务名动画、其他装饰。

需要替换的地方（在 `index.html` 里 `id="flip"` 的挂载元素上写 `data-variable-values` 传入；换别的中文词后要重新生成字体子集，否则缺字）：
- 文案：`taskName`、`waitText`、`doneText`。
- 颜色：`accentColor`、`ink`、`muted`、`lineColor`、`bg`。
- 时间：`dotStep`（0.3）、`flipAt`（1.5）、`flipDuration`（0.35）、`flipEase`（power2.inOut）、`nameSize`（120）。

## 只学手法
任务名钉死不动，状态词所在的 128px 高窗口里竖排「等待」「完成」两行；等待时只让省略点每 0.3 秒多一个，1.5 秒后整条带子上移 128px，0.35 秒 `power2.inOut`，带 6px 峰值的模糊，强调色只给完成那一行。
