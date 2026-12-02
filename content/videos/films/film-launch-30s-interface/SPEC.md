# SPEC：film-launch-30s-interface

1920×1080，30 fps，30 秒，120 BPM（1 拍 = 0.5 秒 = 15 帧），无旁白、无字幕、无音频。界面全部是 Kestrel 的真实操作录屏（`assets/*.mp4`）和同一次录制的结束静帧。

## 故事
先亮一块真实的运行记录和一句主张；窗口展开成整屏，依次点三条护栏规则；甩镜到工作流编排，点三个步骤；甩镜到审批队列，点「Approved」；停在真实的已批准状态，落一句结论；点击处翻开深色结尾卡。

## LOOK
- 中性色 4 个：浅底 `#F3F2EF`；字与结尾卡底 `#0A0A0B`；产品页白（来自录屏，片子自己只在窗口底色用 `#FFFFFF`）；结尾按钮白 `#FFFFFF`。
- 强调色 1 个：`#0F8F4A`（取自产品界面的绿色徽标），只染主张里的「final say.」、结论第二行、结尾网址。
- 字体：Hanken Grotesk 一个族（`assets/fonts/hanken-grotesk.woff2`，门禁自动生成子集）。字号三档：`120`（主张、品牌名）、`64`（结论、网址）、`36`（按钮）。字重 700 / 500 / 600。字距 `-0.02em`，行高 1.2。
- 圆角：窗口左上角 24px（亮相窗口）、结论窗口左侧两角 24px、结尾按钮药丸（全片唯一的药丸，在 `data-endcard` 内）。产品界面自带圆角不算。
- 阴影、渐变、辉光：无。
- 光标：深色箭头，白描边，高 66px；路径平滑，点击只有缩放 1→0.86→1（0.1 s + 0.15 s），没有圆圈或光晕。

## MOTION
全片缓动三种：到达 `expo.out`；镜头、光标、窗口形变 `power2.inOut`；退场与加速 `power3.in`。

| 动作 | 缓动 | 时长 |
| --- | --- | --- |
| 主张逐词升起（motion-headline-settle） | `expo.out` | 每词 0.69 s，词间隔 0.07 s，0.35 s 起 |
| 主张退场 | `power3.in` | 每词 0.28 s，词间隔 0.04 s，3.15 s 起 |
| 窗口升起 | `expo.out` | 1.0 s，从下沿 616px 升到 536px |
| 窗口展开为整屏，镜头同时移到演示位（shot-ui-focus-pull 的推近） | `power2.inOut` | 0.5 s，3.5–4.0 s |
| 光标移动 | `power2.inOut` | 到点击点，点击时刻到达 |
| 甩镜出（motion-whip-pan） | `power3.in` | 0.4 s，整层左移 1246px，横向模糊 0→40 |
| 甩镜入 | `expo.out` | 0.5 s，从右 674px 回位，模糊 40→0；接缝速度 3×1246/0.4 ≈ 6.93×674/0.5 ≈ 9300 px/s |
| 结论窗口收到右半屏 | `power2.inOut` | 1.0 s，21.3 s 起 |
| 结论逐行模糊落定 | `expo.out` | 0.2 s，第二行晚 0.1 s，21.8 s 起 |
| 翻页（圆形展开，圆心在「Approved」） | `power3.in` | 0.5 s，25.5 s 起 |
| 标志自下而上擦出 | `expo.out` | 0.5 s，26.2 s 起 |
| 品牌名逐字母 | `expo.out` | 每字 0.25 s，间隔 0.08 s，26.5 s 起 |
| 网址、按钮 | `expo.out` | 0.2 s，27.2 s、27.5 s |

镜头 = 对包裹视频的容器做 `x / y / scale`，原点左上角，画布坐标 = 倍数 × 录屏坐标 + 偏移。视频元素本身不动。

## 逐拍节拍表
| 段 | 起止秒（拍） | 画面 | 镜头 | 转场 | 屏幕文案 |
| --- | --- | --- | --- | --- | --- |
| 亮相 | 0–4（0–8） | 浅底上两行主张；下方窗口里是真实的智能体运行记录（RUNNING / FAILED），第 0 帧就有内容 | 窗口 2 倍，3.5 s 起展开 | 窗口展开成整屏（物体变世界） | `Delegate the work.` / `Keep the final say.` |
| 护栏规则 | 4–10（8–20） | 整屏推到规则标签行，光标依次点 Compliance（4.81 s）、Content Safety（7.21 s）、Output Quality（9.61 s），下方卡片随之切换 | 1.5 倍，偏移 (−945, −300) | 9.6 s 起甩镜 | 无 |
| 工作流步骤 | 10–17（20–34） | 光标点 Trigger Rules（11.21 s）、Route Approvals（13.63 s）、Connect Data（16.01 s），卡片逐个切换 | 2 倍，偏移 (−96, −780) | 甩镜入，16.6 s 起甩镜出 | 无 |
| 审批 | 17–21（34–42） | 光标从右上入画，点 Approved（18.0 s），徽标亮起绿光 | 2.2 倍，偏移 (−184, −868) | 甩镜入；21.0 s 与证明段同帧硬切 | 无 |
| 证明 | 21–26（42–52） | 窗口收到右半屏，里面是同一次录制的结束静帧（Approved 已亮）；左边落结论；25.5 s 圆形翻页 | 2.2 倍收到 2 倍，偏移 (360, −790) | 圆形翻页（圆心 1666, 544） | `Nothing ships` / `without your yes.` |
| 收尾 | 26–30（52–60） | 深底居中：标志 + 品牌名（宽约 29%），网址，一个白色药丸按钮 | 静止 | 无 | `Kestrel` / `kestrel.dev` / `Start your free trial` |

画面文字共 18 个词。静止收尾 2.2 s（27.8–30 s）。

## 节奏
剪辑点：3.5（展开）、10.0（甩镜接缝）、17.0（甩镜接缝）、21.0（同帧硬切）、25.5（翻页），全部落在拍上。点击时刻跟随录屏（4.81、7.21、9.61、11.21、13.63、16.01、18.0 s），不强求在拍上。用户加音乐时，鼓点放在 3.5 / 10.0 / 17.0 / 21.0 / 25.5 s。

## 参数接线表
每个 `<script>` 开头的常量 `P` 就是参数；entry.json 的 params 一一对应。

| 参数 | 文件和常量 | 默认 |
| --- | --- | --- |
| whipOutDistance | guardrail.html、steps.html 的 `P.whipOut` | 1246 |
| whipInDistance | steps.html、approval.html 的 `P.whipIn`（= 1920 − 甩出位移） | 674 |
| whipBlur | 同上 `P.whipBlur` | 40 |
| demoScale / demoX / demoY | guardrail.html `P.cam`；hook.html `P.demoCam` 必须同值 | 1.5 / −945 / −300 |
| hookWindowLeft、hookWindowTop | hook.html 里 `#hk-window` 的 `clip-path` 和 `P.hookCam` | 420 / 536 |
| irisSeconds | endcard.html `P.irisSec` | 0.5 |
| irisCenter | endcard.html `P.irisAt`、`P.irisAtY`；proof.html 的 `P.endCam` 决定它 | 1666 / 544 |
| proofWindowLeft | proof.html `P.windowLeft` | 960 |
| accentColor、groundColor、inkColor | index.html 的 `color-accent` / `color-ground` / `color-ink` 变量 | #0F8F4A / #F3F2EF / #0A0A0B |

换成别的录屏时：先用日志里的点击坐标算每个场景的 `P.cam`（让目标区域放大 1.5–2.2 倍、文字不小于 26px），光标 `P.clicks` 填「场景内时刻、画布 x、画布 y」，其中画布坐标 = 倍数 × 录屏坐标 + 偏移。

## 禁用项
开场往输入框打字；功能做成三张并排的卡；Logo 贴角落；标题压在调暗的截图上（主张与结论都落在干净底色上）；假浏览器外壳；编号小标签；呼吸、漂浮、脉冲；点击光圈；渐变字；彩色辉光；营销插图当证据；整屏压暗。

## 已知取舍
- `film_silent`：没有音频文件，原因同前一版，用户自己配乐。
- 亮相窗口和结论窗口里的视频被放大到 2–2.2 倍，字仍不小于 26px，但比原生像素软一些；结论段用 2880 宽的静帧，比录屏清晰。
- 亮相窗口的视频以 0.1 倍速播放前 0.4 s，只为让 4.0 s 展开时的画面和下一场景的视频同帧（窗口里的运行记录本身是静止的）。
- 点击时刻来自录屏，不全在拍上。
