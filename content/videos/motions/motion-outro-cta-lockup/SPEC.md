# SPEC：motion-outro-cta-lockup

## LOOK
- 色值：底 `#0E0E10`，品牌名字色 `#F4F4F2`，次要字色 `#8A8A8E`（只给行动语），分隔线 `#3A3A40`，强调色 `#F2B544`（只给按钮，面积约 1.6%）。中性色 4 个。
- 字体：中文 Noto Sans SC，西文 Schibsted Grotesk，都是本地 `@font-face`（`assets/fonts/noto-sans-sc.woff2`、`schibsted-grotesk.woff2`，门禁按用到的字生成子集，OFL）。西文在前、中文兜底，中英文各一个族。
- 字号三档：品牌名 120px / 行动语 64px / 按钮文字和网址 36px。品牌名字重 700、字距 -0.02em、行高 156px；行动语字重 500、行高 84px；按钮文字字重 600；网址字重 500、行高 52px、字色取 `ink`（`#F4F4F2`），和按钮并排时读得出来。
- 圆角：只有按钮是胶囊（`border-radius: 999px`，高 104px）。其余没有圆角。分隔线是直线。
- 阴影：无。渐变：无。
- 版式：整张卡左对齐，左边距 240px。品牌名遮罩 top 290px（高 156）；行动语遮罩 top 462px（高 84）；分隔线 top 618px、左 240px、宽 1440px、高 2px；按钮和网址同一行，top 674px，行高 104px，按钮在左，网址在按钮右侧 48px（flex 间距），竖向居中。整块内容上下留白约 290px / 302px。
- 按钮：高 104px，左右内边距 56px，底色强调色，字色 `#0E0E10`，直接引用变量 `bg`：改 `bg` 时按钮字色会一起变，这是有意的，保证按钮字永远和底色同色。

## MOTION
- 五个元素按固定顺序入场，每隔 `step` = 0.2 秒一个，每个时长 `riseDuration` = 0.55 秒，缓动 `riseEase` = `expo.out`，起点 0.1 秒：
  - 品牌名 `#cta-brand`：从遮罩下沿升起，yPercent 115 到 0。起 0.10 秒，止 0.65 秒。
  - 行动语 `#cta-line`：同样升起。起 0.30 秒，止 0.85 秒。
  - 分隔线 `#cta-rule`：scaleX 0 到 1，从左边拉开。起 0.50 秒，止 1.05 秒。
  - 按钮 `#cta-button`：clip-path 从 `inset(0 100% 0 0 round 999px)` 展开到 `inset(0 0% 0 0 round 999px)`，从左向右。起 0.70 秒，止 1.25 秒。
  - 网址 `#cta-url`：从遮罩下沿升起。起 0.90 秒，止 1.45 秒。
- 所有元素 1.45 秒内到位（要求 1.5 秒内）。1.45 到 4.00 秒共 2.55 秒，没有任何 tween：不缩放、不漂移、不呼吸，按钮不脉冲。
- 没有退场：结尾卡直接停在最后一帧。
- 三种入场（遮罩升起、拉线、展开）各有目的：文字升起，线和按钮横向展开，不是同一种入场套全片。没有淡入加上滑、没有弹跳、没有光圈、没有运动模糊。

## 逐拍节拍表
| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |
| --- | --- | --- | --- | --- | --- |
| lockup | 0.10 - 1.45 | 品牌名、行动语、分隔线、按钮、网址依次落定 | 固定 | 无 | UIFino / 给 AI 照抄的设计参考 / 开始使用 / uifino.com |
| hold | 1.45 - 4.00 | 整张卡完全静止 | 固定 | 无 | 同上 |

英文版：「UIFino / Design references your AI can copy / Get started / uifino.com」。变量 `tagline`、`button` 换成英文即可：行动语在 64px 下约 1070px 宽（实测），单行放得下；网址位置由 flex 排版自动跟着按钮宽度走，不用手算。

## 参数接线
全部是 `project/compositions/cta.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处用 `data-variable-values` 覆盖：
- 文案：brand（UIFino）、tagline（给 AI 照抄的设计参考）、button（开始使用）、url（uifino.com），用 `data-var-text` 绑定。
- 颜色：accent（#F2B544，按钮底）、bg（#0E0E10，底色，同时是按钮字色）、ink（#F4F4F2，品牌名和网址）、muted（#8A8A8E，行动语）、rule（#3A3A40），用 CSS 变量绑定。
- 时间和缓动：step（0.2）、riseDuration（0.55）、riseEase（expo.out），由脚本读取。
- 五个元素的先后顺序、各字号、版式位置不是变量，要改就改 `cta.html` 里对应的样式和 tween。总时长 4 秒要改的话，同时改 `index.html` 的 `data-duration` 和宿主的 `data-duration`。

## 禁用项
Logo 贴角落、按钮呼吸或脉冲、第二个行动按钮、点击光圈、辉光、渐变、淡入加上滑、弹跳、画面上的小标签和说明字、网址以外的社交账号。

## 已知取舍
- 门禁警告 `first_frame_empty`：保留。结尾卡的内容必须依次出现，第 0 帧只有底色是这个手法本身；封面取 2 秒，此时整张卡已落定。
- 文字面积和停留：全卡 22 个字符，静止 2.55 秒，超过「字数 × 0.25 秒」，够读完。
- 分隔线是弱装饰：用 `#3A3A40` 拉出行动语和按钮之间的层次，没有承载信息。若评审认为多余，删掉 `#cta-rule` 和对应 tween 即可，其余位置不用动。
