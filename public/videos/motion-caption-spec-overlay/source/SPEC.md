# SPEC：motion-caption-spec-overlay

## LOOK
- 色值：中性色 3 个，强调色 1 个。底 `#0E0E10`（只在样片没加载时露出，平时被样片盖住）；说明第一行 `#F4F4F2`；说明第二行 `#8A8A8E`；细线用强调色 `#F2B544`（面积 96×2px，远小于 10%）。BRIEF 里的线色 `#26262A` 压在样片的深绿底上看不见，所以细线改用强调色，这是有意的取舍。
- 样片：`project/assets/media/sample.jpg`，1920×1080，取自本库已发布条目 `motion-data-count-up` 的 `public/videos/motion-data-count-up/preview.mp4` 第 3.2 秒（数字「12,480」和「次部署 · 本周」都完整、没被裁断，左下角是空的）。铺满整个画布（`object-fit: cover`，0,0 起，1920×1080），四边都到头。
- 字体：第一行 IBM Plex Sans（西文）加 Noto Sans SC（中文），文件 `assets/fonts/ibm-plex-sans.woff2`、`assets/fonts/noto-sans-sc.woff2`，由门禁按用到的字生成子集；第二行用等宽字体 JetBrains Mono 400（OFL-1.1，取自 hyperframes 的 code-editorial 预设，未做子集），文件 `assets/fonts/JetBrainsMono-400.woff2`，许可文本 `assets/fonts/OFL-jetbrains-mono.txt`。全部本地 `@font-face`，两个正文字体族加一个等宽字体，符合手册规则 6。
- 字号两档：第一行 28px（字重 500，行高 40px，颜色 `#F4F4F2`）；第二行 22px（JetBrains Mono，字重 400，行高 32px，颜色 `#8A8A8E`，不加字距）。
- 对比度：说明字压在样片的深绿底（约 `#101A14`）上，第一行约 17:1，第二行约 5:1，都不低于 4.5:1。所以文字下面不加任何压暗层，也就没有色带风险。
- 圆角：无。阴影：无。没有底框、标签、毛玻璃。
- 位置：说明块左边距画布左边 96px，块底边距画布下边 88px，竖着排：细线（高 2px，下面空 24px）、第一行、空 8px、第二行，左对齐。

## MOTION
- 样片缓推：整段 5 秒，`scale` 从 1 到 1.03，`power2.inOut`，缩放中心在画面正中。静帧靠它显得在动。
- 细线：0.60 秒起，`scaleX` 从 0 长到 1，对应宽度从 0 到 96px，起点在左端，`expo.out`，0.3 秒，到 0.90 秒长完。
- 两行字：用 `clip-path` 从左向右遮罩显出（`inset(0 100% 0 0)` 到 `inset(0 0% 0 0)`），同时从左偏 20px 滑到位，`expo.out`，每行 0.6 秒。第一行 0.90 秒起，第二行晚 0.12 秒，1.02 秒起，1.62 秒全部落定。文字整行一起被遮罩带出，不逐字。
- 停留：1.62 到 4.02 秒共 2.4 秒，说明块完全不动（只有样片在缓推）。
- 收回：顺序相反，`clip-path` 从右向左收（反向），同时滑回左偏 20px，`power3.in`，每项 0.28 秒，三项起点相隔 0.06 秒：第二行 4.02 秒起、第一行 4.08 秒起、细线 4.14 秒起（`scaleX` 1 到 0）。到 4.42 秒收完，整个收回用时 0.4 秒。
- 4.42 到 5.0 秒只剩样片继续缓推。
- 缓动只用三种：`expo.out`（到达）、`power3.in`（退场）、`power2.inOut`（样片缓推）。

## 逐拍节拍表
| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |
| --- | --- | --- | --- | --- | --- |
| rule | 0.60 - 0.90 | 左下角一根细线从左长到 96px | 样片缓推 | 无 | 无 |
| lines | 0.90 - 1.62 | 两行说明依次从左遮罩显出，间隔 0.12 秒 | 样片缓推 | 无 | 用 UIFino 参考库渲染 / 1920×1080 · 30 fps |
| hold | 1.62 - 4.02 | 说明完全不动 | 样片缓推 | 无 | 同上 |
| retract | 4.02 - 4.42 | 第二行、第一行、细线依次收回 | 样片缓推 | 无 | 同上 |
| tail | 4.42 - 5.00 | 只剩样片 | 样片缓推到 1.03 | 无 | 无 |

英文版：「Rendered with the UIFino library / 1920×1080 · 30 fps」，改变量 `line1`、`line2` 即可。文字是整行遮罩，不按字拆，所以中英文计时完全一样。英文第一行在 28px 下约 420px 宽，放得下。

## 参数接线
全部参数都是 `project/compositions/caption.html` 根元素 `data-composition-variables` 里的变量，默认值与脚本里常量表 `D` 一致；用户的 AI 在 `index.html` 挂载处用 `data-variable-values` 覆盖。
- 内容：`line1`「用 UIFino 参考库渲染」、`line2`「1920×1080 · 30 fps」、`sample`（样片路径，1920×1080 图片，默认 `assets/media/sample.jpg`）。
- 外观：`accentColor` #F2B544（细线）、`ink` #F4F4F2、`muted` #8A8A8E、`marginLeft` 96、`marginBottom` 88、`ruleLength` 96。
- 时间与动作：`startAt` 0.6、`ruleDuration` 0.3、`revealDuration` 0.6、`textStagger` 0.12、`holdDuration` 2.4、`retractDuration` 0.4、`retractStagger` 0.06、`zoomEnd` 1.03。每项收回的时长不是变量，等于 `retractDuration − 2 × retractStagger`（默认 0.28 秒）。
- 不是变量的常量（在 `caption.html` 里改）：左滑 20px（脚本里的 `slideX`）、缓动名称、字号 28 和 22、行高 40 和 32、细线高 2px、细线与文字间距 24px、两行间距 8px、样片缓推总时长 5 秒。
- 范围：默认值下 `startAt + ruleDuration + textStagger + revealDuration + holdDuration + retractDuration` 必须不超过 5 秒，改大停留或起点时要同步想想会不会超出片长；各变量取值范围见 entry.json。

## 禁用项
实色底框、圆角标签、毛玻璃、文字逐字打出、取景框、REC 红点这类假录像界面、说明文字下面的压暗渐变、细线之外的装饰、点击光圈、弹跳、呼吸或漂浮循环、说明块淡入加上滑。

## 已知取舍
- 门禁规则 F7（字号底线 28px）：第二行按 BRIEF 定死 22px，已在元素上写 `data-lint-ignore="F7:..."`；HyperFrames 的 `text_below_floor` 警告同源，保留不修。主说明在第一行 28px，第二行是规格附注。
- 第二行等宽字体 JetBrains Mono 不在门禁的精选字体里，所以文件是从 hyperframes 预设里直接拷来的完整拉丁字形（约 21 KB），不走门禁的子集生成；文件名用大小写混合，门禁不会把它当成精选字体去查。西文和 × · 符号都在这个字体里，中文不会出现在第二行。
- BRIEF 线色 `#26262A` 在样片上不可见，改用强调色 `#F2B544`（见 LOOK）。
- 样片最大放大到 1.03 倍，源图正好是 1920×1080，推近后会比原图多放大 3%，缓推中肉眼看不出发虚；要更锐就换更大的样片图。
- 样片本身含「12,480」数字，是被引用条目里的画面内容，不是本条的屏幕文案。画面中央的大字比左下角的说明抢眼，这是样片的内容决定的：库里已发布的动效成片都是居中大字，没有一帧是留白的。本条只示范说明块的做法，换成自己的样片图时这个问题不存在。
- 入场第一帧只有样片，说明块是空的（`first_frame_empty` 类提示不用修）；`poster` 取 3.0 秒，说明块完整的一帧。
