# PROMPT：motion-text-complete-the-line

## 照抄复刻
用 `/hyperframes` 做一条 1920×1080、30 fps、4 秒的动效：深色底上一句话先只露出前半句，停住让观众猜，再把后半句从旁边推进来补全。

1. 画面：底色 `#0E0E10`；整句单行居中，一档字号 128px，字重 700，字距 -0.02em，行高 1.3。前半句字色 `#F4F4F2`，后半句强调色 `#F2B544`。字体用本地 `@font-face`：西文 Schibsted Grotesk，中文 Noto Sans SC。字号按字数缩：估算宽度 em = 中文字和全角标点每个 1 + 英文字母每个 0.56 + 空格每个 0.25，字号 = min(128, floor(1560 / em))。
2. 结构：整句拆成两个 `overflow: hidden` 的遮罩盒并排放在一个居中的 flex 行里，每个盒里一个 `display: block` 的字块。整行必须加 `white-space: pre`，否则英文前半句末尾的空格会被折掉，两句黏在一起。两个盒从第 0 帧起就在布局里，所以前半句位置不会因后半句出现而变。
3. 前半句入场：0.10 秒起，字块 `yPercent` 从 110 到 0，0.45 秒，`power4.out`。
4. 停顿：前半句落定（0.55 秒）后停 0.95 秒，什么都不动。
5. 后半句入场：1.50 秒起，字块 `xPercent` 从 -105 到 0，0.50 秒，`power3.out`，从左往右推进遮罩盒。不逐字、不淡入、不缩放。
6. 2.00 秒后整句静止 2 秒到片尾。前半句全程不平移。
7. 根元素加 `data-motion-blur="on"` 和 `data-motion-blur-shutter="45"`。
8. 禁止：前半句为让位而平移、逐字打出、省略号下划线空框占位、淡入、回弹、发光。

需要替换的地方（在 `index.html` 里 `id="complete"` 的挂载元素上写 `data-variable-values='{"firstHalf":"Good-looking video? ","secondHalf":"Copy a good one."}'` 传入；换中文文案后要重新生成字体子集，否则缺字）：
- 前半句 `firstHalf`（默认「好看的视频，」，英文末尾留一个空格）和后半句 `secondHalf`（默认「照着抄就行。」）。
- 颜色：`accentColor`、`bg`、`ink`。
- 字号上限 `fontSize`。
- 时间和缓动：`firstAt`、`firstDuration`、`firstEase`、`holdGap`（0.9–1.2 秒）、`pushDuration`、`pushEase`。
- 不要加产品界面和其他文字。

## 只学手法
前半句先落定并停 0.9–1.2 秒让观众去猜，后半句换另一种进场（0.5 秒、`power3.out` 从左往右的遮罩推入）并换成强调色，前半句全程不动，补全后整句静止 2 秒。
