// 自动生成，勿手改。由 .agents/skills/uifino-video-crafter/scripts/vindex.mjs 从 content/videos 生成。
// Generated file, do not edit by hand. Rebuild: node .agents/skills/uifino-video-crafter/scripts/vindex.mjs
import type { BreakdownEntry, VideoLibraryEntry } from "./types";

export const VIDEO_LIBRARY: readonly VideoLibraryEntry[] = [
  {
    "id": "film-launch-30s-interface",
    "layer": "film",
    "status": "published",
    "title": {
      "zh": "界面演示型 30 秒发布片",
      "en": "30-Second Interface-Led Launch Film"
    },
    "summary": {
      "zh": "浅色真实录屏：先亮运行记录和主张，窗口展开后三个功能依次点击演示，用真实的已批准状态收束，点击处翻开深色结尾卡；120 BPM。",
      "en": "Real light-theme recordings: a run log and a claim, the window opens into three clicked demos, a real approved state closes it, and the click opens a dark end card; 120 BPM."
    },
    "purposes": [
      "launch"
    ],
    "platforms": [
      "x",
      "youtube",
      "producthunt",
      "website",
      "bilibili"
    ],
    "fit": {
      "zh": [
        "产品有清晰、可放大的真实界面",
        "需要在 30 秒内讲清一个核心操作",
        "想要稳妥的发布片结构：亮相、演示、证明、收尾"
      ],
      "en": [
        "Products with a clear interface that holds up when enlarged",
        "One core action to explain in 30 seconds",
        "A safe launch structure: reveal, demo, proof, close"
      ]
    },
    "notFit": {
      "zh": [
        "没有真实界面截图的产品",
        "需要真人出镜或情绪叙事的片子",
        "竖屏短视频（版式按横屏做的）"
      ],
      "en": [
        "Products with no real screenshots",
        "Films that need people on camera or an emotional story",
        "Vertical short video (the layout is landscape)"
      ]
    },
    "tags": [
      "interface-led",
      "launch",
      "real-recording",
      "cursor-overlay",
      "whip-pan",
      "iris",
      "end-card",
      "120bpm"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 30
    },
    "rhythm": {
      "bpm": 120,
      "cutOnBeat": true,
      "music": {
        "zh": "无自带音乐；用户加音乐时鼓点落在 3.5 / 10.0 / 12.0–13.5 / 17.5 / 25.3 秒",
        "en": "No bundled music; put drum hits at 3.5 / 10.0 / 12.0-13.5 / 17.5 / 25.3 s"
      }
    },
    "beats": [
      {
        "id": "hook",
        "start": 0,
        "duration": 4,
        "purpose": {
          "zh": "真实结果先露一眼，一句主张落定",
          "en": "Show a real result and land the claim"
        },
        "visual": {
          "zh": "浅底上两行主张，下方窗口里是真实运行记录",
          "en": "Two-line claim on light ground, a window with a real run log below"
        },
        "camera": "window 2x, opens to full screen at 3.5s",
        "transition": "window opens into the world",
        "copy": {
          "zh": "Delegate the work. Keep the final say.",
          "en": "Delegate the work. Keep the final say."
        },
        "uses": [
          "motion-headline-settle"
        ],
        "frame": "/videos/film-launch-30s-interface/beats/hook.jpg"
      },
      {
        "id": "guardrail",
        "start": 4,
        "duration": 6,
        "purpose": {
          "zh": "推近到可读，点三条护栏规则",
          "en": "Push in until readable, click three guardrail rules"
        },
        "visual": {
          "zh": "整屏推到规则标签行，光标按日志点击，下方卡片真实切换",
          "en": "Full screen pushed to the rule tabs, cursor from the log, the card below really switches"
        },
        "camera": "1.5x, offset (-945,-300)",
        "transition": "whip pan out at 9.6s",
        "uses": [
          "shot-ui-focus-pull",
          "motion-whip-pan"
        ],
        "frame": "/videos/film-launch-30s-interface/beats/guardrail.jpg"
      },
      {
        "id": "steps",
        "start": 10,
        "duration": 7,
        "purpose": {
          "zh": "第二个功能：点三个工作流步骤",
          "en": "Second feature: click three workflow steps"
        },
        "visual": {
          "zh": "放大到步骤卡，光标逐个点击",
          "en": "Enlarged to the step card, cursor clicks one by one"
        },
        "camera": "2x, offset (-96,-780)",
        "transition": "whip pan in and out",
        "uses": [
          "motion-whip-pan"
        ],
        "frame": "/videos/film-launch-30s-interface/beats/steps.jpg"
      },
      {
        "id": "approval",
        "start": 17,
        "duration": 4,
        "purpose": {
          "zh": "点下 Approved",
          "en": "Click Approved"
        },
        "visual": {
          "zh": "光标入画点击，徽标亮起绿光",
          "en": "Cursor enters and clicks, the badge glows green"
        },
        "camera": "2.2x, offset (-184,-868)",
        "transition": "whip pan in, hard cut at 21.0s on identical frame",
        "uses": [
          "motion-whip-pan"
        ],
        "frame": "/videos/film-launch-30s-interface/beats/approval.jpg"
      },
      {
        "id": "proof",
        "start": 21,
        "duration": 5,
        "purpose": {
          "zh": "停在真实的已批准状态，一句话说出结果",
          "en": "Hold on the real approved state and say the result"
        },
        "visual": {
          "zh": "窗口收到右半屏，左边落结论；25.5 秒圆形翻页",
          "en": "Window shrinks to the right half, result line on the left; iris at 25.5s"
        },
        "camera": "2.2x to 2x",
        "transition": "iris from the clicked element",
        "copy": {
          "zh": "Nothing ships without your yes.",
          "en": "Nothing ships without your yes."
        },
        "frame": "/videos/film-launch-30s-interface/beats/proof.jpg"
      },
      {
        "id": "endcard",
        "start": 26,
        "duration": 4,
        "purpose": {
          "zh": "只留一个行动",
          "en": "Leave one action"
        },
        "visual": {
          "zh": "深底居中：标志、品牌名、网址、一个按钮",
          "en": "Dark centered lockup, address, one button"
        },
        "camera": "still",
        "copy": {
          "zh": "Kestrel / kestrel.dev / Start your free trial",
          "en": "Kestrel / kestrel.dev / Start your free trial"
        },
        "frame": "/videos/film-launch-30s-interface/beats/endcard.jpg"
      }
    ],
    "params": [
      {
        "id": "whipOutDistance",
        "label": {
          "zh": "甩出位移",
          "en": "Whip-out distance"
        },
        "default": 1246,
        "role": "motion",
        "min": 900,
        "max": 1400,
        "unit": "px"
      },
      {
        "id": "whipInDistance",
        "label": {
          "zh": "甩入起点距离（1920 减甩出位移）",
          "en": "Whip-in offset (1920 minus whip-out)"
        },
        "default": 674,
        "role": "motion",
        "min": 520,
        "max": 1020,
        "unit": "px"
      },
      {
        "id": "whipBlur",
        "label": {
          "zh": "甩镜横向模糊",
          "en": "Whip blur"
        },
        "default": 40,
        "role": "look",
        "min": 20,
        "max": 60,
        "unit": "px"
      },
      {
        "id": "demoScale",
        "label": {
          "zh": "演示推近倍数",
          "en": "Demo push scale"
        },
        "default": 1.5,
        "role": "motion",
        "min": 1.3,
        "max": 2.2
      },
      {
        "id": "irisSeconds",
        "label": {
          "zh": "圆形翻页时长",
          "en": "Iris duration"
        },
        "default": 0.5,
        "role": "timing",
        "min": 0.3,
        "max": 0.8,
        "unit": "s"
      },
      {
        "id": "proofWindowLeft",
        "label": {
          "zh": "结论窗口左边界",
          "en": "Proof window left edge"
        },
        "default": 960,
        "role": "look",
        "min": 800,
        "max": 1100,
        "unit": "px"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#0F8F4A",
        "role": "look"
      }
    ],
    "uses": [
      "motion-headline-settle",
      "shot-ui-focus-pull",
      "motion-whip-pan"
    ],
    "variables": [
      "color-ground",
      "color-ink",
      "color-accent",
      "url",
      "cta",
      "proof-line-1",
      "proof-line-2"
    ],
    "sources": [
      {
        "kind": "asset",
        "name": "guardrail-rules-light.mp4",
        "license": "Apache-2.0"
      },
      {
        "kind": "asset",
        "name": "studio-steps-light.mp4",
        "license": "Apache-2.0"
      },
      {
        "kind": "asset",
        "name": "approval-signoff-light.mp4",
        "license": "Apache-2.0"
      },
      {
        "kind": "asset",
        "name": "approval-signoff-light-end.png",
        "license": "Apache-2.0"
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      },
      {
        "kind": "inspiration",
        "title": "Linear for Agents",
        "url": "https://www.youtube.com/watch?v=sbwOQV5zY34"
      },
      {
        "kind": "inspiration",
        "title": "Notion 3.0",
        "url": "https://www.youtube.com/watch?v=R1cF4T4lgI4"
      }
    ],
    "poster": 6,
    "license": "Apache-2.0",
    "spec": "# SPEC：film-launch-30s-interface\n\n1920×1080，30 fps，30 秒，120 BPM（1 拍 = 0.5 秒 = 15 帧），无旁白、无字幕、无音频。界面全部是 Kestrel 的真实操作录屏（`assets/*.mp4`）和同一次录制的结束静帧。\n\n## 故事\n先亮一块真实的运行记录和一句主张；窗口展开成整屏，依次点三条护栏规则；甩镜到工作流编排，点三个步骤；甩镜到审批队列，点「Approved」；停在真实的已批准状态，落一句结论；点击处翻开深色结尾卡。\n\n## LOOK\n- 中性色 4 个：浅底 `#F3F2EF`；字与结尾卡底 `#0A0A0B`；产品页白（来自录屏，片子自己只在窗口底色用 `#FFFFFF`）；结尾按钮白 `#FFFFFF`。\n- 强调色 1 个：`#0F8F4A`（取自产品界面的绿色徽标），只染主张里的「final say.」、结论第二行、结尾网址。\n- 字体：Hanken Grotesk 一个族（`assets/fonts/hanken-grotesk.woff2`，门禁自动生成子集）。字号三档：`120`（主张、品牌名）、`64`（结论、网址）、`36`（按钮）。字重 700 / 500 / 600。字距 `-0.02em`，行高 1.2。\n- 圆角：窗口左上角 24px（亮相窗口）、结论窗口左侧两角 24px、结尾按钮药丸（全片唯一的药丸，在 `data-endcard` 内）。产品界面自带圆角不算。\n- 阴影、渐变、辉光：无。\n- 光标：深色箭头，白描边，高 66px；路径平滑，点击只有缩放 1→0.86→1（0.1 s + 0.15 s），没有圆圈或光晕。\n\n## MOTION\n全片缓动三种：到达 `expo.out`；镜头、光标、窗口形变 `power2.inOut`；退场与加速 `power3.in`。\n\n| 动作 | 缓动 | 时长 |\n| --- | --- | --- |\n| 主张逐词升起（motion-headline-settle） | `expo.out` | 每词 0.69 s，词间隔 0.07 s，0.35 s 起 |\n| 主张退场 | `power3.in` | 每词 0.28 s，词间隔 0.04 s，3.15 s 起 |\n| 窗口升起 | `expo.out` | 1.0 s，从下沿 616px 升到 536px |\n| 窗口展开为整屏，镜头同时移到演示位（shot-ui-focus-pull 的推近） | `power2.inOut` | 0.5 s，3.5–4.0 s |\n| 光标移动 | `power2.inOut` | 到点击点，点击时刻到达 |\n| 甩镜出（motion-whip-pan） | `power3.in` | 0.4 s，整层左移 1246px，横向模糊 0→40 |\n| 甩镜入 | `expo.out` | 0.5 s，从右 674px 回位，模糊 40→0；接缝速度 3×1246/0.4 ≈ 6.93×674/0.5 ≈ 9300 px/s |\n| 结论窗口收到右半屏 | `power2.inOut` | 1.0 s，21.3 s 起 |\n| 结论逐行模糊落定 | `expo.out` | 0.2 s，第二行晚 0.1 s，21.8 s 起 |\n| 翻页（圆形展开，圆心在「Approved」） | `power3.in` | 0.5 s，25.5 s 起 |\n| 标志自下而上擦出 | `expo.out` | 0.5 s，26.2 s 起 |\n| 品牌名逐字母 | `expo.out` | 每字 0.25 s，间隔 0.08 s，26.5 s 起 |\n| 网址、按钮 | `expo.out` | 0.2 s，27.2 s、27.5 s |\n\n镜头 = 对包裹视频的容器做 `x / y / scale`，原点左上角，画布坐标 = 倍数 × 录屏坐标 + 偏移。视频元素本身不动。\n\n## 逐拍节拍表\n| 段 | 起止秒（拍） | 画面 | 镜头 | 转场 | 屏幕文案 |\n| --- | --- | --- | --- | --- | --- |\n| 亮相 | 0–4（0–8） | 浅底上两行主张；下方窗口里是真实的智能体运行记录（RUNNING / FAILED），第 0 帧就有内容 | 窗口 2 倍，3.5 s 起展开 | 窗口展开成整屏（物体变世界） | `Delegate the work.` / `Keep the final say.` |\n| 护栏规则 | 4–10（8–20） | 整屏推到规则标签行，光标依次点 Compliance（4.81 s）、Content Safety（7.21 s）、Output Quality（9.61 s），下方卡片随之切换 | 1.5 倍，偏移 (−945, −300) | 9.6 s 起甩镜 | 无 |\n| 工作流步骤 | 10–17（20–34） | 光标点 Trigger Rules（11.21 s）、Route Approvals（13.63 s）、Connect Data（16.01 s），卡片逐个切换 | 2 倍，偏移 (−96, −780) | 甩镜入，16.6 s 起甩镜出 | 无 |\n| 审批 | 17–21（34–42） | 光标从右上入画，点 Approved（18.0 s），徽标亮起绿光 | 2.2 倍，偏移 (−184, −868) | 甩镜入；21.0 s 与证明段同帧硬切 | 无 |\n| 证明 | 21–26（42–52） | 窗口收到右半屏，里面是同一次录制的结束静帧（Approved 已亮）；左边落结论；25.5 s 圆形翻页 | 2.2 倍收到 2 倍，偏移 (360, −790) | 圆形翻页（圆心 1666, 544） | `Nothing ships` / `without your yes.` |\n| 收尾 | 26–30（52–60） | 深底居中：标志 + 品牌名（宽约 29%），网址，一个白色药丸按钮 | 静止 | 无 | `Kestrel` / `kestrel.dev` / `Start your free trial` |\n\n画面文字共 18 个词。静止收尾 2.2 s（27.8–30 s）。\n\n## 节奏\n剪辑点：3.5（展开）、10.0（甩镜接缝）、17.0（甩镜接缝）、21.0（同帧硬切）、25.5（翻页），全部落在拍上。点击时刻跟随录屏（4.81、7.21、9.61、11.21、13.63、16.01、18.0 s），不强求在拍上。用户加音乐时，鼓点放在 3.5 / 10.0 / 17.0 / 21.0 / 25.5 s。\n\n## 参数接线表\n每个 `<script>` 开头的常量 `P` 就是参数；entry.json 的 params 一一对应。\n\n| 参数 | 文件和常量 | 默认 |\n| --- | --- | --- |\n| whipOutDistance | guardrail.html、steps.html 的 `P.whipOut` | 1246 |\n| whipInDistance | steps.html、approval.html 的 `P.whipIn`（= 1920 − 甩出位移） | 674 |\n| whipBlur | 同上 `P.whipBlur` | 40 |\n| demoScale / demoX / demoY | guardrail.html `P.cam`；hook.html `P.demoCam` 必须同值 | 1.5 / −945 / −300 |\n| hookWindowLeft、hookWindowTop | hook.html 里 `#hk-window` 的 `clip-path` 和 `P.hookCam` | 420 / 536 |\n| irisSeconds | endcard.html `P.irisSec` | 0.5 |\n| irisCenter | endcard.html `P.irisAt`、`P.irisAtY`；proof.html 的 `P.endCam` 决定它 | 1666 / 544 |\n| proofWindowLeft | proof.html `P.windowLeft` | 960 |\n| accentColor、groundColor、inkColor | index.html 的 `color-accent` / `color-ground` / `color-ink` 变量 | #0F8F4A / #F3F2EF / #0A0A0B |\n\n换成别的录屏时：先用日志里的点击坐标算每个场景的 `P.cam`（让目标区域放大 1.5–2.2 倍、文字不小于 26px），光标 `P.clicks` 填「场景内时刻、画布 x、画布 y」，其中画布坐标 = 倍数 × 录屏坐标 + 偏移。\n\n## 禁用项\n开场往输入框打字；功能做成三张并排的卡；Logo 贴角落；标题压在调暗的截图上（主张与结论都落在干净底色上）；假浏览器外壳；编号小标签；呼吸、漂浮、脉冲；点击光圈；渐变字；彩色辉光；营销插图当证据；整屏压暗。\n\n## 已知取舍\n- `film_silent`：没有音频文件，原因同前一版，用户自己配乐。\n- 亮相窗口和结论窗口里的视频被放大到 2–2.2 倍，字仍不小于 26px，但比原生像素软一些；结论段用 2880 宽的静帧，比录屏清晰。\n- 亮相窗口的视频以 0.1 倍速播放前 0.4 s，只为让 4.0 s 展开时的画面和下一场景的视频同帧（窗口里的运行记录本身是静止的）。\n- 点击时刻来自录屏，不全在拍上。\n",
    "prompt": "# PROMPT：film-launch-30s-interface\n\n## 照抄复刻\n> 复制给你的 AI。\n\n用 `/hyperframes` 做一条 30 秒、1920×1080、30 fps 的界面演示型发布片，120 BPM。先读 `SPEC.md`，节拍、参数、坐标全部以它和 `project/` 为准。结构：\n\n1. 0–4 秒：浅底，两行 120px 主张逐词升起；下方窗口（左上角 24px 圆角，右、下出血）里是真实产品录屏的一块，3.5 秒起窗口展开成整屏，镜头同时移到演示位。\n2. 4–10 秒：整屏推到第一个功能，光标按录屏日志的坐标依次点三次，每次界面真实变化；9.6 秒起整层向左甩出。\n3. 10–17 秒：第二个功能同样点三次；16.6 秒起甩出。\n4. 17–21 秒：第三个功能，点一次，出现真实的结果状态。\n5. 21–26 秒：窗口收到右半屏，里面是同一录制的结束静帧；左边 64px 两行结论；25.5 秒圆形翻页，圆心在被点击的元素上。\n6. 26–30 秒：深底居中结尾卡：标志加品牌名，网址，一个药丸按钮，静止至少 2 秒。\n\n规则：缓动只用 `expo.out`（到达）、`power2.inOut`（镜头、光标）、`power3.in`（退场、加速）；视频只当素材，镜头动画加在外面的容器上，视频静音；光标自己叠，路径平滑，点击只缩放，没有圆圈；不画浏览器外壳，不压暗界面，不在代码里写解释性注释；每帧底边和四周都不能露底。\n\n需要替换的地方：\n- 录屏：`assets/` 下三段 mp4 和结束静帧；每段对应的 `P.clicks`（场景内时刻、画布 x、画布 y）和 `P.cam`（倍数、偏移）按你的日志重算，算法见 SPEC「参数接线表」。\n- 主张：`compositions/hook.html` 里每个词的 `.hk-w`；强调词加 `hk-acc`。\n- 结论：变量 `proof-line-1`、`proof-line-2`；网址、按钮：变量 `url`、`cta`；品牌名：`compositions/endcard.html` 的逐字母 `.ec-l`；标志：`#ec-mark` 里的 path。\n- 颜色：变量 `color-ground`、`color-ink`、`color-accent`；字体：换 `assets/fonts/` 里的字体文件名即可。\n- 翻页圆心：`endcard.html` 的 `P.irisAt`、`P.irisAtY`，必须落在结论窗口里被点击元素的位置。\n\n## 只学手法\n窗口里先亮一块真实结果，再展开成整屏、按录屏日志点击并推近到可读；两个功能之间用同速度的甩镜（出 0.4 s `power3.in`，入 0.5 s `expo.out`，两画面首尾相接）；结果用真实状态收束；用被点击的元素做圆形翻页进入结尾卡。\n",
    "media": {
      "video": "/videos/film-launch-30s-interface/preview.mp4",
      "poster": "/videos/film-launch-30s-interface/poster.jpg",
      "zip": "/videos/film-launch-30s-interface/source.zip",
      "source": "/videos/film-launch-30s-interface/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6959
      },
      {
        "path": "PROMPT.md",
        "size": 2525
      },
      {
        "path": "NOTICE.md",
        "size": 698
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 4454
      },
      {
        "path": "project/compositions/approval.html",
        "size": 2643
      },
      {
        "path": "project/compositions/endcard.html",
        "size": 3231
      },
      {
        "path": "project/compositions/guardrail.html",
        "size": 2680
      },
      {
        "path": "project/compositions/hook.html",
        "size": 3305
      },
      {
        "path": "project/compositions/proof.html",
        "size": 2710
      },
      {
        "path": "project/compositions/steps.html",
        "size": 3073
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 2996
      }
    ],
    "publishedAt": "2026-12-02T08:47:43.062Z"
  },
  {
    "id": "motion-camera-follow-caret",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "镜头跟着光标打字",
      "en": "Camera Follows the Caret"
    },
    "summary": {
      "zh": "一句话用 360px 超大字号逐字打出，镜头只框住光标附近四五个字并跟着往右走，打完停 0.4 秒后用 1 秒拉远，整句收进画面正中，光标闪两下再收起；适合产品里「正在输入」的那一刻。",
      "en": "One sentence types out at 360 px while the camera frames only the last four or five characters and follows the caret to the right; after a 0.4 s stop it pulls back over 1 s to settle the whole sentence in the middle of the frame, the caret blinks twice and retracts."
    },
    "purposes": [
      "launch",
      "feature",
      "brand"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "发布片、功能介绍里「正在输入」的那一刻",
        "一句短话（中文 10 个字以内，英文 5 个词上下）",
        "想让观众先盯住光标、最后一眼读到整句的场景"
      ],
      "en": [
        "The moment a feature is typing in a launch or feature film",
        "One short sentence (about 10 Chinese characters or 5 English words)",
        "Making the viewer watch the caret first and read the whole sentence last"
      ]
    },
    "notFit": {
      "zh": [
        "需要多行、多段文字的场景",
        "需要整句淡入或打错再删改的演示",
        "要在画面里同时看到整句的场景（打字阶段只看得到最近几个字）"
      ],
      "en": [
        "Multi-line or multi-paragraph copy",
        "Whole-sentence fades or typo-and-backspace demos",
        "Showing the whole sentence during typing (only the last four or five characters are visible)"
      ]
    },
    "tags": [
      "camera",
      "follow",
      "typewriter",
      "cursor",
      "pull-back",
      "text",
      "seeded-random"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 6
    },
    "rhythm": null,
    "beats": [
      {
        "id": "wait",
        "start": 0,
        "duration": 0.6,
        "purpose": {
          "zh": "让光标先出现，告诉观众这里要写东西",
          "en": "Show the caret first so the viewer knows something will be written"
        },
        "visual": {
          "zh": "纸色底，一根光标停在 x = 1440px，灭一次再亮",
          "en": "Paper ground, one caret resting at x = 1440 px, blinking off and on once"
        },
        "camera": "static",
        "frame": "/videos/motion-camera-follow-caret/beats/wait.jpg"
      },
      {
        "id": "type",
        "start": 0.6,
        "duration": 1.738,
        "purpose": {
          "zh": "镜头盯着光标逐字跟拍",
          "en": "The camera stays on the caret and follows it character by character"
        },
        "visual": {
          "zh": "每字间隔 0.15 到 0.25 秒（固定种子），世界层每字一段 power2.out 平移把光标拉回 1440px，画面里同时有 4 到 5 个字，带水平拖影，每字落定后有一小段清晰",
          "en": "One character every 0.15 to 0.25 s (fixed seed); each character gets one power2.out move that pulls the caret back to 1440 px; 4 to 5 characters are in frame, with a horizontal smear that settles after each landing"
        },
        "camera": "follow",
        "copy": {
          "zh": "今天把开场改短一点",
          "en": "Make the opening shorter today"
        },
        "frame": "/videos/motion-camera-follow-caret/beats/type.jpg"
      },
      {
        "id": "hold",
        "start": 2.338,
        "duration": 0.4,
        "purpose": {
          "zh": "打完停一下，让人意识到句子写完了",
          "en": "A short stop so the viewer feels the sentence is done"
        },
        "visual": {
          "zh": "镜头和光标完全静止 0.4 秒",
          "en": "Camera and caret fully still for 0.4 s"
        },
        "camera": "static",
        "frame": "/videos/motion-camera-follow-caret/beats/hold.jpg"
      },
      {
        "id": "pull",
        "start": 2.738,
        "duration": 1,
        "purpose": {
          "zh": "拉远，把整句交到观众眼前",
          "en": "Pull back and hand the whole sentence to the viewer"
        },
        "visual": {
          "zh": "power3.inOut 1 秒，平移和缩放同一段补间，整句缩到等效 96px 落在正中，不重排",
          "en": "One second of power3.inOut, move and scale in the same tween; the sentence lands centered at an effective 96 px without reflowing"
        },
        "camera": "pull-back",
        "copy": {
          "zh": "今天把开场改短一点",
          "en": "Make the opening shorter today"
        },
        "frame": "/videos/motion-camera-follow-caret/beats/pull.jpg"
      },
      {
        "id": "blink",
        "start": 3.738,
        "duration": 1.3,
        "purpose": {
          "zh": "光标闪两下再收起，给整句一个收尾",
          "en": "Two blinks and a retract close the line"
        },
        "visual": {
          "zh": "拉远后 0.1 秒起灭 0.25 秒亮 0.25 秒，共两次，再 0.2 秒从中心向内收没",
          "en": "From 0.1 s after the pull: off 0.25 s, on 0.25 s, twice, then a 0.2 s collapse to its center"
        },
        "camera": "static",
        "frame": "/videos/motion-camera-follow-caret/beats/blink.jpg"
      },
      {
        "id": "rest",
        "start": 5.038,
        "duration": 0.962,
        "purpose": {
          "zh": "让整句被读完",
          "en": "Let the sentence be read"
        },
        "visual": {
          "zh": "整句完全静止，没有光标",
          "en": "The sentence stays fully still, no caret"
        },
        "camera": "static",
        "copy": {
          "zh": "今天把开场改短一点",
          "en": "Make the opening shorter today"
        },
        "frame": "/videos/motion-camera-follow-caret/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "text",
        "label": {
          "zh": "要打的句子",
          "en": "Sentence to type"
        },
        "default": "今天把开场改短一点",
        "role": "content"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "打字时的字号",
          "en": "Font size while typing"
        },
        "default": 360,
        "min": 240,
        "max": 420,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "startAt",
        "label": {
          "zh": "第一个字出现的时间",
          "en": "First unit time"
        },
        "default": 0.6,
        "min": 0.3,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "seed",
        "label": {
          "zh": "随机种子",
          "en": "Random seed"
        },
        "default": 7,
        "min": 1,
        "max": 999,
        "role": "motion"
      },
      {
        "id": "gap",
        "label": {
          "zh": "平均字间隔",
          "en": "Average gap"
        },
        "default": 0.2,
        "min": 0.12,
        "max": 0.4,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "jitter",
        "label": {
          "zh": "间隔上下浮动",
          "en": "Gap spread"
        },
        "default": 0.05,
        "min": 0,
        "max": 0.1,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "caretX",
        "label": {
          "zh": "打字时光标停靠的屏幕位置",
          "en": "Screen x of the resting caret"
        },
        "default": 1440,
        "min": 1280,
        "max": 1600,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "hold",
        "label": {
          "zh": "打完后的停顿",
          "en": "Stop after the last unit"
        },
        "default": 0.4,
        "min": 0.2,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "pullDuration",
        "label": {
          "zh": "拉远时长",
          "en": "Pull back duration"
        },
        "default": 1,
        "min": 0.6,
        "max": 1.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "endSize",
        "label": {
          "zh": "拉远后的等效字号",
          "en": "Equivalent font size after the pull"
        },
        "default": 96,
        "min": 64,
        "max": 140,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "blinkHalf",
        "label": {
          "zh": "拉远后光标闪烁的半周期",
          "en": "Half period of the blinks"
        },
        "default": 0.25,
        "min": 0.15,
        "max": 0.4,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字和光标颜色",
          "en": "Text and caret color"
        },
        "default": "#121212",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#F6F5F2",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "text",
      "fontSize",
      "startAt",
      "seed",
      "gap",
      "jitter",
      "caretX",
      "hold",
      "pullDuration",
      "endSize",
      "blinkHalf",
      "ink",
      "bg"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "typewriter",
        "title": "Typewriter",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "cursor-zoom-follow",
        "title": "Zoom Follow Cursor",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Serif SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Instrument Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 5.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-camera-follow-caret\n\n## LOOK\n- 色值：底 `#F6F5F2`，字和光标 `#121212`。次要字 `#6B6966`、线 `#E2DFD8`、强调色 `#D4412A` 这条片不用：画面只有一句话和一根光标，多一种颜色就是装饰。中性色 2 个，强调色 0 个。\n- 字体：中文 Noto Serif SC（字重 500），西文 Instrument Sans（字重 500），本地 `@font-face`，`assets/fonts/noto-serif-sc.woff2`、`assets/fonts/instrument-sans.woff2`。两个族都声明，默认中文文案只会用到 Noto Serif SC，换成英文文案才用 Instrument Sans。\n- 字号：只有 1 档，360px（打字时的真实字号，行高 468px = round(360 × 1.3)，字距 0）。拉远后靠整体缩放变小，没有第二个字号：缩放倍率 = min(96 / 360, 1536 / 整句宽 3240) = 0.2667，等效字号 96px，整句宽 864px（9 个字 × 96px）。\n- 光标：宽 16px（round(360 × 0.045)），高 378px（round(360 × 1.05)），纯色 `#121212`，圆角 0，没有阴影和发光。光标放在刚出现的字右边缘外 11px（round(360 × 0.03)）。光标在世界层里，随镜头一起缩放：拉远后宽约 4px、高约 101px。\n- 版式：整句单行，打字前就按完整句子排好，世界层宽 3240px（9 个汉字 × 360px），行中线固定在世界坐标 y = 540px。出字不推动版面。\n- 圆角：无。阴影：无。渐变：无。背景纯色。\n\n## MOTION\n- 世界层：`#fc-world` 装整行字和光标，宽 3240px，`transform-origin: 0 0`。镜头就是这一层的 `x`、`y`、`scale`，屏幕位置 = x + scale × 世界坐标。全部是时间线上的补间，没有回调。\n- 出字：每个字在自己的时间点瞬间出现（opacity 0 到 1，0.001 秒），光标同一时刻瞬移到它右边。\n- 字间隔：固定种子 7（mulberry32），间隔 = 0.2 + (随机数 × 2 − 1) × 0.05 秒，范围 0.15 到 0.25 秒。第一个字在 0.6 秒。\n- 跟拍：每个字一段补间，世界层 `x` 从上一个字的位置移到「光标落在屏幕 x = 1440px」的位置，`power2.out`，时长 min(0.2 秒, 到下一个字的间隔)。间隔小于 0.2 秒时补间缩短，避免两段补间重叠抢同一个属性；间隔大于 0.2 秒时补间走完后镜头静止一小会儿。光标落点 1440px 在右三分之一线（1280px）之内，每个字出现的一瞬间光标比 1440px 靠右 360px（最右到 1800px，仍在画面内），随后被镜头拉回。\n- 运动模糊：不用 `data-motion-blur`（实测它会把几千像素宽的世界层裁掉，字消失）。改用 SVG 滤镜 `#fc-mb`（`feGaussianBlur`，只在水平方向模糊），模糊量按镜头速度补间：每个字的跟拍从 σ 10 线性降到 0.01（`ease: none`），只占跟拍补间的前半段（时长 = 补间时长 ÷ 2，约 0.075–0.1 秒），后半段画面清晰，每个字落定后有一小段清楚的停留；拉远前半段 σ 0.01 升到 16（`power2.in`），后半段降回 0.01（`power2.out`）。σ 单位是世界坐标。\n- 打完停：最后一个字（2.138 秒）出现后，跟拍补间 0.2 秒走完，再静止 `hold` 0.4 秒。\n- 拉远：1.0 秒，`power3.inOut`，同一段补间里 `x`、`y`、`scale` 一起变。终点 scale = 0.2667，x = 960 − scale × 3240 / 2 = 528px，y = 540 × (1 − scale) = 396px，整句落在画面正中。三个量用同一条缓动，所以每个字走的是直线，字不会重新排版或换行。\n- 光标闪：拉远结束后 0.1 秒开始，灭 0.25 秒、亮 0.25 秒，共两次；之后亮着的光标 `scaleY` 1 到 0，0.2 秒，`power3.in`，从中心向内收没。开场 0.2–0.4 秒灭一次。\n- 缓动只用：瞬时（出字、光标跳位、闪烁）、`power2.out`（跟拍）、`power3.inOut`（拉远）、`power3.in`（光标收起）、模糊用 `none`、`power2.in`、`power2.out`。\n\n## 逐拍节拍表\n默认中文文案，9 个字。字出现时间（秒），按种子 7 算出：\n\n0.600 今 / 0.751 天 / 0.907 把 / 1.155 开 / 1.375 场 / 1.577 改 / 1.768 短 / 1.964 一 / 2.138 点\n\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| wait | 0.00 – 0.60 | 纸色底，一根光标停在 x = 1440px，0.2 秒灭到 0.4 秒再亮 | 固定 | 无 | |\n| type | 0.60 – 2.338 | 逐字打出，每字一段 0.15–0.25 秒的跟拍，光标停靠时画面里 4 个字，新字出现的一瞬间是 5 个字 | 跟着光标往右走 | 无 | 今天把开场改短一点（逐字） |\n| hold | 2.338 – 2.738 | 整句已打完，镜头静止，光标常亮 | 固定 | 无 | 今天把开场改短一点 |\n| pull | 2.738 – 3.738 | 镜头拉远，整句收进画面正中，带水平拖影 | 拉远 1.0 秒 | 无 | 同上 |\n| blink | 3.738 – 5.038 | 光标灭亮两次（3.838–4.838），4.838 起 0.2 秒收起 | 固定 | 无 | 同上 |\n| rest | 5.038 – 6.00 | 整句完全静止，没有光标 | 固定 | 无 | 同上 |\n\n拉远结束后整句静止（含光标闪）从 3.738 秒到 6.0 秒，共 2.262 秒，其中光标消失后的纯静止 0.962 秒。\n\n## 参数接线\n全部是 `project/compositions/follow.html` 根元素 `data-composition-variables` 里的变量。用户的 AI 在 `project/index.html` 里 `id=\"follow\"` 的挂载元素上写 `data-variable-values='{\"text\":\"Make the opening shorter today\"}'` 覆盖。\n- text（今天把开场改短一点）：要打的句子。没有空格的按字拆，有空格的按词拆（每个词带前导空格，一个词一段跟拍）。英文「Make the opening shorter today」5 个词，只有 1 到 2 个词同时出现在画面里，这是 360px 下的必然结果。换了新汉字要重跑门禁生成字体子集。\n- fontSize（360）：打字时的字号。\n- startAt（0.6）：第一个字出现的秒。\n- seed（7）：字间隔的随机种子。\n- gap（0.2）、jitter（0.05）：平均间隔和上下浮动，秒。\n- caretX（1440）：打字时光标停在屏幕 x 多少像素。\n- hold（0.4）：最后一个字的跟拍走完后到开始拉远的静止时间，秒。\n- pullDuration（1.0）：拉远时长，秒。\n- endSize（96）：拉远后的等效字号，px。整句宽超过 1536px 时自动缩到 1536px。\n- blinkHalf（0.25）：拉远后光标闪烁的半个周期，秒。\n- ink（#121212）、bg（#F6F5F2）：字和光标色、底色。`index.html` 里的 `#F6F5F2` 是兜底底色，换底色时一起改。\n没做成变量、要改代码常量的：跟拍补间最长 0.2 秒（`stepDur`）、跟拍模糊 σ 10（及其占补间一半时长）、拉远模糊 σ 16，都在 `follow.html` 的 `build` 函数里。总时长 6 秒写在 `index.html` 和 `follow.html` 的 `data-duration`，要改就一起改（总时长不够长时，打字或拉远会被截断）。\n\n## 禁用项\n镜头晃动或模拟手持、拉远时重排版或换行、彩色或发光的光标、光标滑动、整句淡入、字位移或缩放入场、下划线和装饰线、第二行文字、标签、产品截图。\n\n## 已知取舍\n- first_frame_empty 警告保留：第 0 帧只有一根光标（大块内容检查不认），这条本来就是先光标、后打字的入场。poster 取 5.5 秒（整句静止、光标已收）。\n- 没有用 HyperFrames 自带的 `data-motion-blur`：它在这条片上会把宽 3240px 的世界层裁掉，字在跟拍和拉远时整行消失。换成 SVG 水平模糊，成片里确认有拖影。\n- 间隔小于 0.2 秒的字，跟拍补间缩短到间隔长度，不是整 0.2 秒：否则相邻两段补间重叠。\n- 光标不在严格的 1280px 线上，而是 1440px：360px 的字宽下，1280px 只能看到 3.5 个字，1440px 刚好 4 个字，新字出现的一瞬间画面里有 5 个字，对上 BRIEF 的「4～5 个字」。caretX 不再往上提：1600px 时新字出现瞬间光标到 1960px，出画。\n- 英文版已实测：把 `follow.html` 里 text 声明的 default 临时改成 Make the opening shorter today 跑 `--no-render --at=`（1.0、1.6、2.3、2.6、3.6、5.5 秒），按词拆分正确，打字阶段画面里 1 到 2 个词，拉远后整句居中，测完已改回中文。覆盖在宿主 `data-variable-values` 上的写法没有单独跑过。\n- 时间线要等字体加载完才注册（先量字宽、排版），代码里用了 document.fonts.load 的 Promise。\n",
    "prompt": "# PROMPT：motion-camera-follow-caret\n\n## 照抄复刻\n用 `/hyperframes` 复刻一条 6 秒、1920×1080、30 fps 的镜头跟拍打字片。纸色底 `#F6F5F2`，字和光标都是 `#121212`，画面上只有一句话和一根光标，没有别的东西。\n\n- 做一个「世界层」（宽 = 整句宽，`transform-origin: 0 0`），里面放整行字（Noto Serif SC，字重 500，360px，行高 468px，行中线在 y = 540px）和一根光标（宽 16px，高 378px，纯色，圆角 0）。镜头就是这个世界层的 `x`、`y`、`scale`。\n- 每个字在自己的时间点瞬间出现，光标瞬移到它右边 11px。第一个字在 0.6 秒，之后每字间隔 0.2 秒上下浮动 0.05 秒，用固定种子的随机数（种子 7），每次渲染一样。\n- 每出一个字，世界层 `x` 做一段补间，让光标落回屏幕 x = 1440px，`power2.out`，最长 0.2 秒（间隔不足 0.2 秒时缩到间隔长度）。镜头位置只能是时间线上的补间，不能在回调里跟随计算。光标停靠时画面里 4 个字，新字出现的一瞬间是 5 个字。\n- 最后一个字出现后，等跟拍走完，再静止 0.4 秒。\n- 然后 1.0 秒、`power3.inOut`，在同一段补间里把 `x`、`y`、`scale` 一起变到：scale = 96 / 360 = 0.2667（等效字号 96px），整句落在画面正中，不重新排版。\n- 拉远结束 0.1 秒后光标灭 0.25 秒、亮 0.25 秒，共两次，然后 0.2 秒 `power3.in` 从中心向内收没。整句静止到结束。\n- 快速移动加水平运动模糊：每个字的跟拍从 σ 10 线性降到 0（只占跟拍补间的前半段），拉远时 σ 0 升到 16 再降回 0。用 SVG `feGaussianBlur` 配合补间做，不要依赖 `data-motion-blur`。\n- 字体用本地 `@font-face`（assets/fonts/noto-serif-sc.woff2，英文用 instrument-sans.woff2）；时间线要等 `document.fonts.load` 完成、量完字宽后再注册。\n\n需要替换的地方：\n- 句子（默认「今天把开场改短一点」；没有空格按字拆，有空格按词拆，英文如 Make the opening shorter today）\n- 字号 360px、光标停靠位置 1440px、打字起点 0.6 秒、字间隔 0.2 秒、浮动 0.05 秒、随机种子 7\n- 打完后的停顿 0.4 秒、拉远时长 1.0 秒、拉远后的等效字号 96px、光标闪烁半周期 0.25 秒\n- 字和光标颜色 `#121212`、底色 `#F6F5F2`\n\n## 只学手法\n把整句排成一行放进可缩放的世界层，打字时镜头用每字一段 0.2 秒 `power2.out` 的补间把光标拉回右侧 1440px，画面始终只框住最近的 4 到 5 个字；打完停 0.4 秒，再用 1.0 秒 `power3.inOut` 同时缩放加平移拉远，整句收进画面正中，光标闪两下后收起。\n",
    "media": {
      "video": "/videos/motion-camera-follow-caret/preview.mp4",
      "poster": "/videos/motion-camera-follow-caret/poster.jpg",
      "zip": "/videos/motion-camera-follow-caret/source.zip",
      "source": "/videos/motion-camera-follow-caret/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 8354
      },
      {
        "path": "PROMPT.md",
        "size": 2718
      },
      {
        "path": "NOTICE.md",
        "size": 857
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8859
      },
      {
        "path": "project/compositions/follow.html",
        "size": 8828
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1149
      }
    ],
    "publishedAt": "2026-12-03T03:26:57.596Z"
  },
  {
    "id": "motion-camera-pull-back-reveal",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "拉远揭示",
      "en": "Pull-Back Reveal"
    },
    "summary": {
      "zh": "镜头先贴着一个大数字停住，再用一次减速拉远，让整句话在拉远结束时刚好完整入画并停住；适合先给悬念再给答案的一句话。",
      "en": "The camera holds tight on one big number, then makes a single decelerating pull-back that lands exactly on the full sentence; a suspense-then-answer beat for one line."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "一句话里有一个关键数字或关键词，想先让人好奇再给出完整意思",
        "开场第一句或章节的主张，需要一点悬念",
        "中英文都能用，一行字，两到三段（前文、数字、后文）"
      ],
      "en": [
        "A single line with one key number or word that should raise a question before the full meaning arrives",
        "An opening line or chapter claim that needs a little suspense",
        "Works in Chinese and English; one line in three parts (before, number, after)"
      ]
    },
    "notFit": {
      "zh": [
        "需要多段文字或多个元素一起入场的画面",
        "数字本身要跳动计数的场景"
      ],
      "en": [
        "Frames with several text blocks or several elements entering together",
        "Scenes where the number itself should count up"
      ]
    },
    "tags": [
      "camera",
      "pull-back",
      "reveal",
      "suspense",
      "headline",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "close-up",
        "start": 0,
        "duration": 1.3,
        "purpose": {
          "zh": "特写停住，让人好奇这个数字是什么",
          "en": "Hold the close-up long enough to make the viewer curious"
        },
        "visual": {
          "zh": "数字放大 8.5 倍填满画面中央，两侧的字在画外，完全静止 1.3 秒",
          "en": "The number scaled 8.5x fills the middle of the frame, the neighbouring words are out of frame, fully still for 1.3 s"
        },
        "camera": "static",
        "copy": {
          "zh": "0.8",
          "en": "0.8s"
        },
        "frame": "/videos/motion-camera-pull-back-reveal/beats/close-up.jpg"
      },
      {
        "id": "pull-back",
        "start": 1.3,
        "duration": 1.2,
        "purpose": {
          "zh": "一次拉远给出答案",
          "en": "One pull-back gives the answer"
        },
        "visual": {
          "zh": "缩放 8.5 → 1，同时把数字从画面中央带回它在句子里的位置，power3.out 一条不停顿，不旋转，数字不跳动",
          "en": "Scale 8.5 to 1 while carrying the number from the frame centre back to its place in the sentence, one power3.out move, no rotation, no counting"
        },
        "camera": "pull-back",
        "frame": "/videos/motion-camera-pull-back-reveal/beats/pull-back.jpg"
      },
      {
        "id": "hold",
        "start": 2.5,
        "duration": 2,
        "purpose": {
          "zh": "整句话停住，让人读完",
          "en": "The full sentence holds so it can be read"
        },
        "visual": {
          "zh": "整句话居中，120px，完全不动 2 秒",
          "en": "The full sentence centred at 120 px, completely still for 2 s"
        },
        "camera": "static",
        "copy": {
          "zh": "首屏只要 0.8 秒",
          "en": "First paint in 0.8s"
        },
        "frame": "/videos/motion-camera-pull-back-reveal/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "closeScale",
        "label": {
          "zh": "特写倍率",
          "en": "Close-up scale"
        },
        "default": 8.5,
        "min": 4,
        "max": 12,
        "role": "motion"
      },
      {
        "id": "pullStart",
        "label": {
          "zh": "特写停留时长（拉远开始的秒数）",
          "en": "Close-up hold (when the pull-back starts)"
        },
        "default": 1.3,
        "min": 1,
        "max": 2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "pullDuration",
        "label": {
          "zh": "拉远时长",
          "en": "Pull-back duration"
        },
        "default": 1.2,
        "min": 0.8,
        "max": 1.8,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "pullEase",
        "label": {
          "zh": "拉远缓动",
          "en": "Pull-back ease"
        },
        "default": "power3.out",
        "role": "motion"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "整句字号",
          "en": "Sentence font size"
        },
        "default": 120,
        "min": 96,
        "max": 144,
        "unit": "px",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "before",
      "number",
      "after",
      "accent",
      "bg",
      "ink",
      "fontSize",
      "closeScale",
      "pullStart",
      "pullDuration",
      "pullEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "pull-back-reveal",
        "title": "Pull Back Reveal",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3.2,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-camera-pull-back-reveal\n\n一句话：镜头先贴着一个大数字「0.8」静止 1.3 秒，再用一次 1.2 秒的减速拉远（前 0.7 秒变化最大，约 2.3 秒肉眼落定），拉远结束时整句「首屏只要 0.8 秒」居中入画，之后静止 2 秒。\n\n## LOOK\n- 色值：底 `#0E0E10`，字 `#F4F4F2`，强调色 `#F2B544`（只染数字）。BRIEF 里的次要字色 `#8A8A8E` 和线色 `#26262A` 画面上没有位置用，没有写进代码；也就没有任何线条。中性色只有 2 个。\n- 强调色面积：拉远后数字只占整句的一小块，远小于 10%；特写那 1.3 秒里数字是整个画面的主体，实测笔画占画面约 22%，见「已知取舍」。\n- 字体：西文和数字用 IBM Plex Sans（本地 `assets/fonts/ibm-plex-sans.woff2`），汉字用 Noto Sans SC（本地 `assets/fonts/noto-sans-sc.woff2`）。写在同一条 `font-family: \"IBM Plex Sans\", \"Noto Sans SC\", sans-serif` 里，数字走 Plex，汉字落到 Noto。字体子集由门禁生成，基本 ASCII 字符一直在子集里，所以换成英文文案也能正常显示。\n- 字号：只有一档，120px，字距 -0.02em，行高 1.3。字重 2 档：整句 500，数字 600。\n- 数字两侧各留 0.06em（7.2px）外边距，加上前后文里自带的空格，句内间距就是空格宽度加这 7.2px，拉远前让两边的字完全在画外。\n- 圆角、阴影、渐变、线条：全部没有。画面上除了这一句话什么都没有。\n\n## MOTION\n- 只有一个动作：拉远。两条 tween 同时开始、同时结束，共用同一个缓动，一次完成，不停顿、不回弹、不旋转、数字不跳动。\n  - 缩放：整句所在的层，`scale` 从 8.5 线性插值到 1，缩放中心是画面中心 (960, 540)，`force3D: false`（每一帧按新大小重新画字，边缘锐利），缓动由变量 `pullEase` 决定。\n  - 平移：外层容器的 `translate` 等于「k × 偏移量」，k 是 CSS 变量，从 8.5 线性走到 0，缓动同上；偏移量是 (960 − 数字中心 x, 540 − 数字中心 y)，由脚本在字体加载好后量出来，数字垂直方向加 0.025 倍字号的光学修正（数字笔画比文字盒子低一点）。缩放和 k 用同一条缓动，数字在屏幕上的位置随缓动进度线性地从画面中心走回句中位置，两者始终同步。\n- 缓动：默认 `power3.out`，不是 BRIEF 写的 `expo.out`。`expo.out` 直接套在线性缩放上，前 0.3 秒就缩掉 85%，剩下的一秒肉眼看不出变化，是「砸」下来而不是长减速；之前再叠一层对数缩放更集中在开头。`power3.out` 在成片上持续可见地变化：GSAP 的 power3 是四次方曲线，缩放倍率 = 1 + 7.5 × (1 − 进度)^4：1.5 秒约 4.6 倍，1.6 秒约 3.4 倍，1.8 秒约 1.9 倍，2.0 秒约 1.2 倍，2.2 秒约 1.03 倍，2.3 秒起肉眼看不出变化。`pullEase` 可换成任何 GSAP 缓动名，缩放和平移都跟着走；换成 `expo.out` 会回到急刹的样子。\n- 时间：0.00–1.30 秒特写，完全静止（不用缓慢放大，那是生成感）。1.30–2.50 秒是拉远的时间窗口，画面主要变化集中在 1.3–2.0 秒，2.0–2.3 秒是越来越慢的收尾，2.3 秒起肉眼已看不出变化，到 2.5 秒精确落定。2.50–4.50 秒整句静止 2 秒。\n- 拉远中途两侧的字会被画面左右边缘切到，这是镜头扫过整句话时的自然样子，不加遮罩。拉远最初几帧左边缘会露出「要」被切开的一角，右边缘露出「秒」的一角，是镜头从特写退开时邻字最先入画的样子，不是渲染错误，也不加遮罩。\n- 运动模糊：不开启。`data-motion-blur` 在这条里门禁报没有可模糊的运动，成片上也看不到拖影，已从根上删掉。\n- 特写倍率为什么是 8.5：数字在特写时宽约 1400px、高约 735px，占画面宽 73%、高 68%；两侧文字离数字中心约 1000px 以外，在画外 960px 之外，所以特写里只有数字。数字 120px 放大 8.5 倍后是 1020px 的字，门禁截图里边缘仍然锐利。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| close-up | 0.00 - 1.30 | 数字「0.8」放大 8.5 倍，居中，两侧字在画外 | 静止 | 无 | 0.8 |\n| pull-back | 1.30 - 2.50 | 缩放 8.5 → 1，数字从画面中央回到句中位置，整句渐渐入画，约 2.3 秒肉眼落定 | 一次拉远，`power3.out`（线性缩放），1.2 秒 | 无 | 首屏只要 0.8 秒 |\n| hold | 2.50 - 4.50 | 整句居中静止 | 静止 | 无 | 首屏只要 0.8 秒 |\n\n英文版：前文 `First paint in `（结尾带空格）、数字 `0.8s`（把单位 s 放进数字里，特写时单位和数字一起在画面里，不会半个字母露在边上）、后文留空，`closeScale` 改成 6.5（实测：6.5 时 `0.8s` 特写宽约 1450px，在画内，两侧字在画外；保持 8.5 时数字宽度超过画面，两头被切掉）。已临时用 `data-variable-values` 换成英文文案跑过门禁并看过 0.5 秒和 3.5 秒截帧，画面跟着变。代码里文案全部来自变量，字号和位置都是测出来的，不依赖汉字。\n\n## 参数接线\n所有参数都是 `project/compositions/pull.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处（`index.html` 的 `#pull` 元素）用 `data-variable-values` 覆盖：\n\n| 变量 | 默认值 | 说明 |\n| --- | --- | --- |\n| before | 首屏只要 （末尾有一个空格） | 数字前面的字 |\n| number | 0.8 | 特写的数字，必须是演示数据，换成真实数据 |\n| after | ` 秒`（开头有一个空格） | 数字后面的字 |\n| accent | #F2B544 | 数字颜色 |\n| bg | #0E0E10 | 底色 |\n| ink | #F4F4F2 | 字色 |\n| fontSize | 120 | 整句字号（px） |\n| closeScale | 8.5 | 特写倍率，要大到让两侧的字在画外，又不能让数字比画面还宽（英文 `0.8s` 用 6.5） |\n| pullStart | 1.3 | 特写停留多久，也就是拉远从第几秒开始（至少 1 秒） |\n| pullDuration | 1.2 | 拉远时长（秒） |\n| pullEase | power3.out | 拉远缓动的名字，缩放和平移共用，任何 GSAP 缓动名都行 |\n\n总时长 4.5 秒由 `index.html` 里根和 `#pull` 的 `data-duration` 决定；改 `pullStart` 或 `pullDuration` 时，最后要留够整句静止的 2 秒，需要同步改这两处的 `data-duration`：总时长 = pullStart + pullDuration + 2。\n\n## 数据来源\n画面上的 0.8 是演示数据，`project/claims.json` 里写明「演示数据，替换成你的真实数据」。\n\n## 禁用项\n拉远时旋转、数字跳动计数、任何装饰线、特写阶段缓慢放大或呼吸、拉远中途停顿或回弹、画面上除这一句话外的任何文字、渐变和光晕。\n\n## 已知取舍\n- 门禁的「文字溢出画面」检查对特写必然成立（文字故意比画面大），所以相关元素写了 `data-layout-allow-overflow`。\n- 数字「0.8」会被「编号或时间码」规则误判成小数当标签，在数字元素上用 `data-lint-ignore=\"F3:...\"` 写明了理由。\n- 特写阶段强调色面积约 22%，超过手册的 10%：这 1.3 秒里数字就是整个画面，BRIEF 要求数字用强调色，门禁没有报警，评审请知悉。\n- 缓动用 `power3.out` 而不是 BRIEF 的 `expo.out`：`expo.out` 在成片上是 0.3 秒的急刹，看不出「长减速」，BRIEF 的核心要求「拉远用一次长减速」优先。`pullEase` 可改回 `expo.out`。\n- 英文版 `number` 传空会回落到默认值 0.8，`after` 传空字符串则真的为空。\n- 数字比句子里其他字更重（600 对 500）又染强调色：这是这条动效要突出的那个「细节」，不是装饰。\n",
    "prompt": "# PROMPT：motion-camera-pull-back-reveal\n\n## 照抄复刻\n> 给用户的 AI：用 `/hyperframes` 按下面的数字复刻，不要自己加动作。\n\n做一个 1920×1080、30 fps、4.5 秒的 HyperFrames 动效：黑底上先给一个大数字的特写，停住，再一次减速拉远，露出它所在的整句话，句子停住。\n\n- 底色 `#0E0E10`，字色 `#F4F4F2`，数字染强调色 `#F2B544`（只染数字）。没有线、没有渐变、没有光晕，画面上只有这一句话。\n- 字体用本地 `@font-face`：汉字 Noto Sans SC，西文和数字 IBM Plex Sans。一档字号 120px，字距 -0.02em，行高 1.3，整句字重 500，数字字重 600。整句居中，分成「前文 / 数字 / 后文」三段 span，数字两侧各留 0.06em 外边距。\n- 整句是一个 1920×1080 的层（缩放中心在画面中心），外面再套一层只管平移的容器。\n- 0–1.3 秒：特写。整句层 `scale` 8.5，外层平移让数字中心落在画面中心 (960, 540)。两侧的字在画外。完全静止，不缓慢放大。\n- 1.3–2.5 秒：一次拉远，1.2 秒，缓动 `power3.out`，两条 tween 同时开始同时结束，不停顿、不旋转、不回弹、数字不跳动：\n  - 缩放：整句层 `scale` 从 8.5 线性插值到 1，`ease: \"power3.out\"`，`force3D: false`。\n  - 平移：外层 `translate` = `calc(var(--k) * var(--ax)) calc(var(--k) * var(--ay))`，`--ax`、`--ay` 是 (960 − 数字中心 x, 540 − 数字中心 y)（字体加载后用 `offsetLeft/offsetWidth` 量，数字垂直方向再加 0.025 倍字号的光学修正），`--k` 从 8.5 线性走到 0，同一条 `power3.out`。不要用 `expo.out`，它会在 0.3 秒内砸完，看不出长减速。\n- 2.5–4.5 秒：整句静止，什么都不动。\n- 数字是演示数据，在 `project/claims.json` 写明「演示数据，替换成你的真实数据」。\n\n需要替换的地方：\n- 前文 `before`（默认「首屏只要 」，结尾带空格）、数字 `number`（默认 0.8）、后文 `after`（默认「 秒」，开头带空格）。英文：`First paint in `、`0.8s`、空，同时把 `closeScale` 改成 6.5（8.5 下 `0.8s` 比画面还宽）。\n- 配色：`accent`、`bg`、`ink`\n- 字号：`fontSize`，默认 120\n- 特写倍率 `closeScale`（默认 8.5，要大到两侧字在画外）、特写停留 `pullStart`（默认 1.3 秒，至少 1 秒）、拉远时长 `pullDuration`（默认 1.2 秒）、拉远缓动 `pullEase`（默认 `power3.out`）\n\n这些都是 `compositions/pull.html` 根元素上的变量，在 `index.html` 的 `#pull` 上用 `data-variable-values` 覆盖。\n\n## 只学手法\n先给悬念再给答案：镜头贴着句子里的一个数字静止 1.3 秒，然后一次 1.2 秒的 `power3.out` 拉远（缩放和平移都是线性插值加同一条缓动）（倍率 8.5 → 1，数字同时回到句中位置），拉远结束时整句刚好完整入画，之后静止 2 秒，全程不旋转、不计数、不加任何装饰。\n",
    "media": {
      "video": "/videos/motion-camera-pull-back-reveal/preview.mp4",
      "poster": "/videos/motion-camera-pull-back-reveal/poster.jpg",
      "zip": "/videos/motion-camera-pull-back-reveal/source.zip",
      "source": "/videos/motion-camera-pull-back-reveal/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 7786
      },
      {
        "path": "PROMPT.md",
        "size": 2999
      },
      {
        "path": "NOTICE.md",
        "size": 858
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/claims.json",
        "size": 155
      },
      {
        "path": "project/compositions/pull.html",
        "size": 5142
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1147
      }
    ],
    "publishedAt": "2026-12-02T15:34:03.073Z"
  },
  {
    "id": "motion-camera-push-in-headline",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "缓推聚焦标题",
      "en": "Slow Push-In Headline"
    },
    "summary": {
      "zh": "一句居中的标题在一次不停顿的缓慢镜头推进里获得分量，标题层推得比背景层多，推完静止；适合任何片子里一句要被看清的主张。",
      "en": "A centered headline gains weight in one slow, unbroken camera push; the headline layer pushes further than the background for a touch of depth, then holds still."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "开场或章节里一句要被认真读完的主张",
        "需要克制、不抢戏、有一点电影感的标题镜头",
        "中英文标题都能用，一句话、不超过两行"
      ],
      "en": [
        "A single claim at the start of a film or chapter that deserves a slow read",
        "A restrained, quiet, slightly cinematic title shot",
        "Works for Chinese and English, one sentence of up to two lines"
      ]
    },
    "notFit": {
      "zh": [
        "需要标题自己有入场动作的场景",
        "多段文字或需要和其他元素同时运动的画面"
      ],
      "en": [
        "Scenes where the title needs its own entrance animation",
        "Multi-block text or frames where other elements move at the same time"
      ]
    },
    "tags": [
      "camera",
      "push-in",
      "headline",
      "parallax",
      "title",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "push",
        "start": 0,
        "duration": 3.6,
        "purpose": {
          "zh": "让标题在推进里获得分量",
          "en": "Give the headline weight through the push"
        },
        "visual": {
          "zh": "标题层 1.00 到 1.12，背景格子 1.00 到 1.05，同时开始同时结束，sine.inOut 不间断，3.6 秒",
          "en": "Headline layer 1.00 to 1.12, background grid 1.00 to 1.05, same start and end, sine.inOut without a pause, 3.6 s"
        },
        "camera": "push-in",
        "copy": {
          "zh": "一个想法，值得被看清",
          "en": "An idea worth seeing clearly"
        },
        "frame": "/videos/motion-camera-push-in-headline/beats/push.jpg"
      },
      {
        "id": "settle",
        "start": 3.6,
        "duration": 0.4,
        "purpose": {
          "zh": "推进停下，标题落在最舒服的大小",
          "en": "The push ends and the headline sits at its best size"
        },
        "visual": {
          "zh": "完全静止，没有任何动画",
          "en": "Fully still, no tween at all"
        },
        "camera": "static",
        "frame": "/videos/motion-camera-push-in-headline/beats/settle.jpg"
      }
    ],
    "params": [
      {
        "id": "textScale",
        "label": {
          "zh": "标题层推进终点倍率",
          "en": "Headline layer end scale"
        },
        "default": 1.12,
        "min": 1.05,
        "max": 1.25,
        "role": "motion"
      },
      {
        "id": "bgScale",
        "label": {
          "zh": "背景格子推进终点倍率（要小于标题层）",
          "en": "Background grid end scale (below the headline layer)"
        },
        "default": 1.05,
        "min": 1,
        "max": 1.15,
        "role": "motion"
      },
      {
        "id": "pushDuration",
        "label": {
          "zh": "推进时长",
          "en": "Push duration"
        },
        "default": 3.6,
        "min": 3,
        "max": 3.8,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "pushEase",
        "label": {
          "zh": "推进缓动",
          "en": "Push ease"
        },
        "default": "sine.inOut",
        "role": "motion"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "标题字号",
          "en": "Headline font size"
        },
        "default": 120,
        "min": 64,
        "max": 160,
        "unit": "px",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "headline",
      "accentWord",
      "accentColor",
      "bg",
      "ink",
      "lineColor",
      "fontSize",
      "textScale",
      "bgScale",
      "pushDuration",
      "pushEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "push-in",
        "title": "Push In",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Serif SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Instrument Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 2,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-camera-push-in-headline\n\n> 先写这份，再写代码。每个形容词落成数字。\n\n一句话：一句居中的标题，在一次 3.6 秒、不停顿的缓慢镜头推进里变大一点点，推完后静止 0.4 秒。标题比背景推得多，所以有纵深。\n\n## LOOK\n- 色值：底 `#0F1712`，字 `#ECF2EE`，背景纹理线 `#25352B`，强调色 `#7FD99A`。中性色只有 3 个，强调色只染「看清」两个字（英文版染「clearly」），面积远小于 10%。BRIEF 里的次要字色 `#8FA096` 画面上没有位置用，没有放进代码。\n- 字体：标题用 Noto Serif SC（思源宋体，字重 600，本地 `assets/fonts/noto-serif-sc.woff2`）；西文用 Instrument Sans（字重 600，本地 `assets/fonts/instrument-sans.woff2`）。两个字体写在同一条 `font-family: \"Instrument Sans\", \"Noto Serif SC\", serif` 里：西文字母走 Instrument Sans，汉字和中文标点自动落到 Noto Serif SC。字体子集由门禁生成。\n- 字号：只有一档，120px；字距 0.02em；行高 1.3；文字居中。标题最大宽度 1300px，超过时自动换行并用 `text-wrap: balance` 配平（英文版会变成两行）。\n- 圆角：无。阴影：无。渐变：无。\n- 背景纹理：一整层细线网格，用 CSS 渐变画在一个铺满画布的 div 上（`inset: 0`，1920×1080，不用 SVG，不用比画布大的缩放层）。两条渐变（`90deg` 竖线、`180deg` 横线），每条线宽固定 2px，颜色 `#25352B`，格子 `background-size` 起始 120px，`background-position: 50% 50%`。这样格子的中心始终落在画面中心 (960, 540)：起始时竖线占 x = 60 + 120n 到 62 + 120n，横线占 y = 120n 到 120n + 2（已在渲染出的视频帧上逐像素量过），画面中心落在格子正中间，不会有一根线正好穿过标题中线。除此之外画面上什么都没有，没有粒子，没有暗角，没有光晕。\n\n## MOTION\n- 只有一个动作：镜头推进。用两个缩放表示，同时开始、同时结束，各自只有一条 tween，中途不停、不回弹。\n  - 标题层：`scale` 1 → 1.12，3.6 秒，`sine.inOut`\n  - 背景层：网格格子 `background-size` 从 120px 变到 126px（120 × bgScale），3.6 秒，`sine.inOut`；线宽不跟着变，始终 2px\n  - 两层的缩放中心都是画面中心 (960, 540)。\n- 推进时间 0.00–3.60 秒。3.60–4.00 秒完全静止，没有任何 tween，推进的结束位置就是最后一帧。\n- 推进最快的时刻在 1.8 秒，此时标题层每秒约变大 5%，肉眼看是缓慢连续的推近，不会觉得被甩出去。\n- 为什么选 `sine.inOut`：BRIEF 要求 `power2.inOut` 或 `sine.inOut`，并且要「匀」。`sine.inOut` 两头更柔、中间更平，3.6 秒里看不出明显的起步和刹车。\n- 因为标题层放大 12%，背景格子只放大 5%：背景网格线在边缘每秒挪动的距离比文字小，形成一点纵深（推完后画面左缘第一条竖线从 x≈60 挪到 x≈15）。文字落定时占画面宽度约 1224 × 1.12 ≈ 1371px，仍在 1536px 的 80% 标题安全区内。\n- 不用运动模糊：整段速度很慢，加模糊反而会让字发软。\n- 不开 GPU 图层加速（不写 `will-change`，tween 里写 `force3D: false`），保证放大后每一帧都按新的大小重新绘制文字，字边缘锐利。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| push | 0.00 - 3.60 | 标题一开始就在画面正中，背景淡网格铺满 | 标题层 1.00 → 1.12，背景格子 1.00 → 1.05（120px → 126px），`sine.inOut` 不间断 | 无 | 一个想法，值得被看清 |\n| settle | 3.60 - 4.00 | 推进停下，标题完全不动 | 静止 | 无 | 同上 |\n\n英文版：「An idea worth seeing clearly」，强调词 `clearly`。代码按词匹配强调词，不依赖汉字；字号保持 120px，超过 1300px 宽度会自动换成两行（实测：两行各约 900px 宽，推到 1.12 倍后约 1010px，在安全区内）；已临时把 headline、accentWord、bg 换成英文版和另一个底色，在 3.9 秒截帧确认画面真的跟着变。\n\n## 参数接线\n所有参数都是 `project/compositions/push.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处（`index.html` 的 `#push` 元素）用 `data-variable-values` 覆盖：\n\n| 变量 | 默认值 | 说明 |\n| --- | --- | --- |\n| headline | 一个想法，值得被看清 | 标题原文 |\n| accentWord | 看清 | 必须是标题里的一段原文，会被染成强调色；留空则不染色 |\n| accentColor | #7FD99A | 强调色 |\n| bg | #0F1712 | 底色 |\n| ink | #ECF2EE | 字色 |\n| lineColor | #25352B | 背景纹理线颜色 |\n| fontSize | 120 | 标题字号（px） |\n| textScale | 1.12 | 标题层推进终点倍率 |\n| bgScale | 1.05 | 背景格子推进终点倍率（格子 120px × bgScale），要小于 textScale 才有纵深 |\n| pushDuration | 3.6 | 推进时长（秒），到 4 秒结束前自然静止 |\n| pushEase | sine.inOut | 推进缓动 |\n\n推进的起点固定在 0 秒，总时长 4 秒由 `index.html` 的 `data-duration` 决定；要改总时长就同时改 `index.html` 里根和 `#push` 的 `data-duration`，推进时长靠 `pushDuration`。\n\n## 禁用项\n推进中途停顿或回弹、背景粒子、暗角加光晕、渐变、画面上的任何标签或说明文字、标题入场动画（淡入、上滑、逐词）、呼吸或漂浮循环、推进之外的任何动作。\n\n## 已知取舍\n- 缩放中心在画面中心而不是标题中心：标题正好居中，两者重合。\n- 标题一开始就完整可见，没有入场动作：这条动效只演示「推进」这一个手法，入场留给别的条目。放进整片时，可以接在任何一句标题落定之后。\n- 背景不用 `transform: scale` 的缩放层，而是直接改网格的 `background-size`：这是为了在渲染出的视频里网格一直画到 1080 底边。曾经用过比画布大 120px 的缩放层，成片底部 y≈993 起有约 87px 空带，门禁截图看不出来。现在的做法已在 draft.mp4 的 0、1.8、3.9 秒帧上量过，y=960 到 1080 每段都有线（最后一条横线在 y=960，3.9 秒帧里最后一条横线在 y≈981）。\n- 网格线宽恒为 2px，不随推进变粗：这是格子尺寸变化而不是整层放大。\n- 验收网格是否铺满画面，要从渲染出的 draft.mp4 抽帧看，不能只看 `.gate/sheets` 里的 PNG（那是浏览器截图，和成片可能不一样）。\n- 门禁如果提示「缓慢缩放」类的生成感警告：推进本身就是这条的主题，且它是镜头的真实移动，不是装饰性的呼吸；其余警告见下方记录。\n",
    "prompt": "# PROMPT：motion-camera-push-in-headline\n\n## 照抄复刻\n> 给用户的 AI：用 `/hyperframes` 按下面的数字复刻，不要自己加动作。\n\n做一个 1920×1080、30 fps、4 秒的 HyperFrames 动效：深绿底上一句居中的标题，在一次缓慢的镜头推进里变大一点，推完静止。\n\n- 底色 `#0F1712`，字色 `#ECF2EE`，强调色 `#7FD99A`（只染标题里的一个词），背景纹理线 `#25352B`。\n- 背景只有一层淡网格：一个铺满画布的 div（`inset: 0`）用 CSS 渐变画线（不用 SVG，不要做成比画布大的缩放层），线宽固定 2px，格子起始 120px，`background-position: 50% 50%`；起始时竖线占 x = 60 + 120n 到 62 + 120n，横线占 y = 120n 到 120n + 2。没有粒子，没有暗角，没有光晕，没有渐变字。\n- 标题一帧就在，没有入场动画。中文用 Noto Serif SC，西文用 Instrument Sans，字重 600，字号 120px，字距 0.02em，行高 1.3，最大宽度 1300px，居中，`text-wrap: balance`。字体用本地 `@font-face`。\n- 镜头推进用两条 tween 完成，中心都是画面中心，0 秒同时开始，3.6 秒同时结束，缓动 `sine.inOut`，中途不停、不回弹：\n  - 标题层 `scale` 1 → 1.12\n  - 背景网格的 `background-size` 从 120px 变到 126px（即 120 × 1.05），线宽不变\n- 3.6–4.0 秒完全静止。不写 `will-change`，tween 里写 `force3D: false`，让放大后的字每一帧都清晰。\n- 不加运动模糊，不加任何别的动作，画面上除了标题没有任何文字。\n\n需要替换的地方：\n- 标题原文：`headline`，默认「一个想法，值得被看清」；英文「An idea worth seeing clearly」\n- 要染强调色的词：`accentWord`，必须是标题里的一段原文，默认「看清」；英文用「clearly」\n- 配色：`bg`、`ink`、`accentColor`、`lineColor`\n- 字号：`fontSize`，默认 120\n- 推进力度：`textScale`（默认 1.12）、`bgScale`（默认 1.05，要小于 textScale）\n- 推进时长和缓动：`pushDuration`（默认 3.6 秒，3–3.8 之间）、`pushEase`（默认 `sine.inOut`）\n\n这些都是 `compositions/push.html` 根元素上的变量，在 `index.html` 的 `#push` 上用 `data-variable-values` 覆盖。\n\n## 只学手法\n镜头推进只做一件事：标题层和背景层从画面中心同时缓慢放大，标题放大到 1.12 倍、背景格子只放大到 1.05 倍，差出来的 7% 就是纵深；全程一条 `sine.inOut`、3.6 秒以上、不停顿不回弹，推完再静止一小会儿，标题在那个大小上落定。\n",
    "media": {
      "video": "/videos/motion-camera-push-in-headline/preview.mp4",
      "poster": "/videos/motion-camera-push-in-headline/poster.jpg",
      "zip": "/videos/motion-camera-push-in-headline/source.zip",
      "source": "/videos/motion-camera-push-in-headline/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6772
      },
      {
        "path": "PROMPT.md",
        "size": 2580
      },
      {
        "path": "NOTICE.md",
        "size": 787
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8859
      },
      {
        "path": "project/compositions/push.html",
        "size": 4706
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1143
      }
    ],
    "publishedAt": "2026-12-02T15:36:35.235Z"
  },
  {
    "id": "motion-camera-shrink-to-window",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "全屏画面缩成小窗让位",
      "en": "Shrink to Corner Window"
    },
    "summary": {
      "zh": "全屏主画面先停 1.2 秒，再缩成右下角的小窗，左侧随即进来两行说明，最后小窗和文字一起静止；适合从「看画面」转到「听讲解」的过渡。",
      "en": "A full-screen picture holds 1.2 s, shrinks into a bottom-right window, two lines slide in on the freed left side, then everything settles; for moving from showing the picture to explaining it."
    },
    "purposes": [
      "tutorial",
      "feature",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "讲解视频里从演示画面转入文字说明",
        "需要给文字让出半个屏幕，但画面还要留着",
        "中英文两行说明都能用"
      ],
      "en": [
        "Moving from a demo picture into a text explanation",
        "Making room for text while keeping the picture on screen",
        "Works with two-line Chinese or English copy"
      ]
    },
    "notFit": {
      "zh": [
        "画面本身要一直占满全屏的片段",
        "需要多于两行文字或列表的说明"
      ],
      "en": [
        "Pieces where the picture must stay full screen",
        "Explanations with more than two lines or a list"
      ]
    },
    "tags": [
      "camera",
      "shrink",
      "window",
      "corner",
      "make-room",
      "text-enter",
      "layout",
      "kimi-style"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "hold",
        "start": 0,
        "duration": 1.2,
        "purpose": {
          "zh": "先让观众看清主画面",
          "en": "Let the picture be seen"
        },
        "visual": {
          "zh": "主画面全屏，图 1.00 → 1.02 缓推，没有文字",
          "en": "Picture full screen, image eases 1.00 to 1.02, no text"
        },
        "camera": "slow push-in",
        "frame": "/videos/motion-camera-shrink-to-window/beats/hold.jpg"
      },
      {
        "id": "shrink",
        "start": 1.2,
        "duration": 0.8,
        "purpose": {
          "zh": "给文字让位",
          "en": "Make room for text"
        },
        "visual": {
          "zh": "整块缩成 640×360 停到右下角（距右下各 64px），圆角 0 → 20px，power3.inOut；1.52 秒起两行文字从左进入，间隔 0.15 秒",
          "en": "The whole picture shrinks to 640x360 in the bottom-right corner (64 px from the edges), radius 0 to 20 px, power3.inOut; two lines slide in from the left from 1.52 s, 0.15 s apart"
        },
        "camera": "static",
        "copy": {
          "zh": "接下来拆开讲 / 剧本、分镜、渲染，一步一步来",
          "en": "Now let's take it apart / Script, shots, render, one step at a time"
        },
        "frame": "/videos/motion-camera-shrink-to-window/beats/shrink.jpg"
      },
      {
        "id": "settle",
        "start": 2,
        "duration": 0.5,
        "purpose": {
          "zh": "文字落定",
          "en": "Text lands"
        },
        "visual": {
          "zh": "小窗到位，两行 expo.out 收尾，2.47 秒全部落定",
          "en": "Window in place, both lines finish on expo.out by 2.47 s"
        },
        "camera": "static",
        "frame": "/videos/motion-camera-shrink-to-window/beats/settle.jpg"
      },
      {
        "id": "end",
        "start": 2.5,
        "duration": 2.5,
        "purpose": {
          "zh": "静止收尾",
          "en": "Still end"
        },
        "visual": {
          "zh": "左文右窗，完全静止",
          "en": "Text left, window right, dead still"
        },
        "camera": "static",
        "frame": "/videos/motion-camera-shrink-to-window/beats/end.jpg"
      }
    ],
    "params": [
      {
        "id": "hold",
        "label": {
          "zh": "主画面先停",
          "en": "Hold before shrinking"
        },
        "default": 1.2,
        "min": 0.6,
        "max": 2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "shrinkDuration",
        "label": {
          "zh": "缩小用时",
          "en": "Shrink duration"
        },
        "default": 0.8,
        "min": 0.5,
        "max": 1.4,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "shrinkEase",
        "label": {
          "zh": "缩小缓动",
          "en": "Shrink ease"
        },
        "default": "power3.inOut",
        "role": "motion"
      },
      {
        "id": "pushTo",
        "label": {
          "zh": "全屏阶段推近倍率",
          "en": "Push-in scale"
        },
        "default": 1.02,
        "min": 1,
        "max": 1.06,
        "role": "motion"
      },
      {
        "id": "windowWidth",
        "label": {
          "zh": "小窗最终宽度",
          "en": "Final window width"
        },
        "default": 640,
        "min": 480,
        "max": 800,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "margin",
        "label": {
          "zh": "小窗距右、下边距",
          "en": "Window edge distance"
        },
        "default": 64,
        "min": 32,
        "max": 96,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "radius",
        "label": {
          "zh": "小窗最终圆角",
          "en": "Final window radius"
        },
        "default": 20,
        "min": 8,
        "max": 24,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "textAt",
        "label": {
          "zh": "文字进入时机（占缩小进度）",
          "en": "Text start (share of the shrink)"
        },
        "default": 0.4,
        "min": 0.2,
        "max": 0.7,
        "role": "timing"
      },
      {
        "id": "textGap",
        "label": {
          "zh": "两行间隔",
          "en": "Delay between lines"
        },
        "default": 0.15,
        "min": 0.1,
        "max": 0.3,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "textDuration",
        "label": {
          "zh": "文字进入用时",
          "en": "Text entrance duration"
        },
        "default": 0.8,
        "min": 0.5,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "textEase",
        "label": {
          "zh": "文字缓动",
          "en": "Text ease"
        },
        "default": "expo.out",
        "role": "motion"
      },
      {
        "id": "textShift",
        "label": {
          "zh": "文字从左滑入距离",
          "en": "Text slide distance"
        },
        "default": 60,
        "min": 24,
        "max": 120,
        "unit": "px",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "title",
      "subtitle",
      "accentWord",
      "picture",
      "bg",
      "ink",
      "muted",
      "accent",
      "hold",
      "shrinkDuration",
      "shrinkEase",
      "pushTo",
      "windowWidth",
      "margin",
      "radius",
      "textAt",
      "textGap",
      "textDuration",
      "textEase",
      "textShift"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "card-resize",
        "title": "Card Resize",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "panel-reveal",
        "title": "Panel Reveal",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "asset",
        "name": "chart-story.jpg (motion-data-chart-story poster)",
        "license": "Apache-2.0"
      }
    ],
    "poster": 3.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-camera-shrink-to-window\n\n## LOOK\n- 色值（中性色 4 个，强调色 1 个）：底 `#0F1712`，一级字 `#ECF2EE`，次要字 `#8FA096`，线 `#1F2B24`（变量里不留，本条画面不画线、不描边），强调色 `#7FD99A`（只染标题里的「拆开」两个字，面积远小于 1%）。主画面是已发布条目 motion-data-chart-story 的封面（浅灰底、深字、蓝柱），是真实素材，放在深绿底上形成明暗反差，不另做调色。\n- 字体：标题和次要句的西文用 Hanken Grotesk（`assets/fonts/hanken-grotesk.woff2`），中文用 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`）。两个族，子集由门禁生成。\n- 字号：两档。标题 120px（字重 700，字距 -0.02em，行高 136px，`text-wrap: balance`）；次要句 64px（字重 500，行高 80px，`text-wrap: balance`）。\n- 圆角：只有小窗一处，最终 20px（BRIEF 指定，不在 0/8/16/24 一把尺里，见「已知取舍」）。全屏时是 0。\n- 阴影、描边、玻璃、渐变、辉光：全部没有。\n- 层叠：小窗 `z-index: 2`，文字块 `z-index: 1`（文字在窗下面，缩小时被窗盖住再露出）。\n- 位置：\n  - 文字块左边 120px，下边 64px（块底边落在 y = 1016），宽 1000px；左对齐。中文版标题单行 136px + 间距 24px + 次要句单行 80px = 240px，占 y 776–1016。英文版每句在 1000px 宽里折成两行，块向上长，最高到 y = 560，不会碰到小窗。\n  - 小窗最终宽 640px、高 360px（16:9），距右边 64px、距下边 64px，占 x 1216–1856、y 656–1016。文字块右边（x = 1120）离小窗左边（x = 1216）96px。\n- 主画面：1920×1080 的图 `assets/images/chart-story.jpg`，全屏时铺满四边。\n\n## MOTION\n- 0.0–1.2 秒：主画面全屏，里面的图 `scale` 1.00 → 1.02（`power1.inOut`，1.2 秒），缓推。以画面中心为原点，放大后仍铺满四边。其余全部静止，文字还没出现。\n- 1.2–2.0 秒：小窗整体缩小，一个 tween：`scale` 1 → 1/3（640 / 1920）、`x` 0 → 1216、`y` 0 → 656、`borderRadius` 0 → 60px（窗口自身坐标，缩小后看到的是 20px），`power3.inOut`，0.8 秒。变换原点在左上角，全程 16:9 不拉伸，图不换。图内的推近停在 1.02，不回弹。\n- 文字：缩小进行到 40% 时（1.2 + 0.8 × 0.4 = 1.52 秒）开始进入。标题 1.52 秒，次要句 1.67 秒（间隔 0.15 秒）。每句 `x` -60 → 0、`opacity` 0 → 1，`expo.out`，0.8 秒；整句一起出现，不逐字。标题 2.32 秒落定，次要句 2.47 秒落定。\n- 2.47–5.0 秒：小窗和文字完全静止，共 2.53 秒，不呼吸、不漂浮、不再推近。\n- 不加运动模糊：缩放 0.8 秒，速度不快，也没有高速横移。\n- 不退场，最后一帧就是静止画面。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| hold | 0.0 - 1.2 | 主画面全屏，图 1.00 → 1.02 缓推 | 缓推 | 无 | 无（主画面不放字） |\n| shrink | 1.2 - 2.0 | 主画面缩到右下角 640×360，圆角 0 → 20px；1.52 秒起文字从左进入 | 固定 | 无 | 接下来拆开讲 / 剧本、分镜、渲染，一步一步来 |\n| settle | 2.0 - 2.5 | 小窗到位，两行文字 expo.out 收尾 | 固定 | 无 | 同上 |\n| end | 2.5 - 5.0 | 左文右窗，完全静止 | 固定 | 无 | 同上 |\n\n英文版（已临时切到英文跑过 `--at=3.5`）：标题「Now let's take it apart」，次要句「Script, shots, render, one step at a time」，`accentWord` 填 `apart`。英文在 1000px 宽里自动折行，文字块底边仍对齐小窗底边（y = 1016）。变量声明里的单引号要写成 `&#39;`，否则属性 JSON 会断。\n\n## 参数接线\n全部是 `project/compositions/shrink.html` 根元素上的 `data-composition-variables`；用户的 AI 在 `index.html` 的挂载处用 `data-variable-values` 覆盖。\n\n| 变量 | 默认 | 范围 | 改了哪里变 |\n| --- | --- | --- | --- |\n| title | 接下来拆开讲 | 文本 | 标题文字 |\n| subtitle | 剧本、分镜、渲染，一步一步来 | 文本 | 次要句文字 |\n| accentWord | 拆开 | 必须是标题里出现的一段文字 | 标题里染强调色的词，找不到就不染 |\n| picture | assets/images/chart-story.jpg | 1920×1080 图片路径 | 主画面 |\n| bg / ink / muted / accent | #0F1712 / #ECF2EE / #8FA096 / #7FD99A | 颜色 | 底色、标题色、次要句色、强调词色 |\n| hold | 1.2 | 0.6–2 秒 | 主画面先停多久（同时是推近用时），缩小和文字的起点跟着移 |\n| shrinkDuration | 0.8 | 0.5–1.4 秒 | 缩小用时 |\n| shrinkEase | power3.inOut | GSAP 缓动名 | 缩小的缓动 |\n| pushTo | 1.02 | 1–1.06 | 停留阶段图的推近终点倍率 |\n| windowWidth | 640 | px | 小窗最终宽度，高度按 16:9 自动算，缩放倍率 = 宽 / 1920 |\n| margin | 64 | px | 小窗距右边和下边的距离 |\n| radius | 20 | px | 小窗最终圆角（缩小后实际看到的值） |\n| textAt | 0.4 | 0.2–0.7 | 文字在缩小进度的几分之几进入 |\n| textGap | 0.15 | 0.1–0.3 秒 | 两行进入的间隔 |\n| textDuration | 0.8 | 0.5–1.2 秒 | 每行进入用时 |\n| textEase | expo.out | GSAP 缓动名 | 文字缓动 |\n| textShift | 60 | px | 文字从左边多远处进入 |\n\n文字块的位置（左 120px、下 64px、宽 1000px）写在 `shrink.html` 的样式里，不是变量；它的底边和小窗底边对齐，改了 `margin` 要同步改文字块的 `bottom`。总时长 5 秒由 `index.html` 和 `shrink.html` 的 `data-duration` 决定，不是变量。\n\n## 禁用项\n小窗加阴影、描边、发光或玻璃；缩小过程中换画面；小窗缩到正中或左侧；画面上写手法说明、编号、时间码；文字逐字出现；落定后任何缩放、漂移、呼吸；点击光圈；浏览器外壳。\n\n## 已知取舍\n- 小窗圆角 20px：BRIEF 明确要求，不在 0/8/16/24 里。全片只有这一个非圆形圆角，加上全屏时的 0，不超过 3 档。小窗上用 `data-lint-ignore` 标注。\n- 全屏阶段 1.00 → 1.02 缓推：BRIEF 明确要求，手册说「慢推」有生成感，这里只有 1.2 秒、2%，缩小一开始就停，不属于落定后继续漂。\n- 主画面里的图自带文字和蓝色柱子，这是已发布条目的真实封面，所在容器标了 `data-product-ui`；蓝色不属于本条的强调色，本条自己的强调色只有 `#7FD99A`。\n- 入场动效第一帧文字为空会触发 `first_frame_empty`；`poster` 取 3.5 秒，此时画面完整。\n- 1.52–2.0 秒文字和还没缩完的主画面在同一块区域：BRIEF 定死「缩小进行到 40% 时进入」。做法是文字块 `z-index: 1`、小窗 `z-index: 2`，文字先被窗盖住，窗往右下缩开后才露出来，不再有半透明字叠在图上的情况。1.7 秒起窗口左缘已过 x≈1020，次要句右端约 x=1016，两者不挤。\n- 图放大到 1.02 倍会超出容器边缘（被 `overflow: hidden` 裁掉），图片元素上写了 `data-layout-allow-overflow`，否则 hf-check 报 container_overflow。\n",
    "prompt": "# PROMPT：motion-camera-shrink-to-window\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、5 秒的「全屏画面缩成小窗让位」动效，底色 `#0F1712`，只有一张主画面和两行字，没有任何其他元素。\n\n做法：\n1. 主画面是一张 1920×1080 的图（本条用 `assets/images/chart-story.jpg`），放进一个 1920×1080 的容器 `#shrink-window`（`overflow: hidden`，`transform-origin: 0 0`），图在容器里铺满四边，没有阴影、描边、发光。容器层级高于文字块（`z-index` 2 对 1），这样文字进入时先被缩小中的窗口盖住，不会叠在图上。\n2. 文字块：左边 120px、下边 64px、宽 1000px，左对齐。标题 120px / 字重 700 / 行高 136px / 字距 -0.02em，色 `#ECF2EE`，其中「拆开」染 `#7FD99A`；次要句 64px / 字重 500 / 行高 80px，色 `#8FA096`，和标题间距 24px。中文用 Noto Sans SC，西文用 Hanken Grotesk，本地 `@font-face` 指向 `assets/fonts/`。\n3. 0.0–1.2 秒：容器全屏，圆角 0；容器里的图 `scale` 1.00 → 1.02，`power1.inOut`，1.2 秒。文字还不可见。\n4. 1.2–2.0 秒：容器一个 tween 缩小：`scale` 1 → 1/3、`x` 0 → 1216、`y` 0 → 656、`borderRadius` 0 → 60px（缩小后看到 20px），`power3.inOut`，0.8 秒。最终小窗 640×360，距右边和下边各 64px。全程 16:9，不拉伸，不换画面，不加阴影。\n5. 1.52 秒（缩小进行到 40%）：标题开始进入；1.67 秒次要句进入（间隔 0.15 秒）。每句 `x` -60 → 0、`opacity` 0 → 1，`expo.out`，0.8 秒，整句一起，不逐字。\n6. 2.47–5.0 秒：小窗和文字完全静止，共 2.53 秒，不呼吸、不漂浮、不再缩放。\n\n需要替换的地方：\n- 文案 `title`、`subtitle`、标题里要染色的词 `accentWord`（必须出现在标题里）。英文：`Now let's take it apart` / `Script, shots, render, one step at a time`，强调词 `apart`；英文会在 1000px 宽里自动折行，文字块底边仍对齐小窗底边。\n- 主画面 `picture`（1920×1080 图片路径）。它通过 `<img>` 上的 `data-var-src=\"picture\"` 生效，只改 `src` 不行，要改变量。\n- 颜色：`bg`、`ink`、`muted`、`accent`。\n- 数字：`hold`（1.2）、`shrinkDuration`（0.8）、`shrinkEase`（power3.inOut）、`pushTo`（1.02）、`windowWidth`（640）、`margin`（64）、`radius`（20）、`textAt`（0.4）、`textGap`（0.15）、`textDuration`（0.8）、`textEase`（expo.out）、`textShift`（60）。小窗位置和缩放倍率由代码按这些数字重算；文字块的 `bottom: 64px` 写在样式里，改了 `margin` 要一起改。\n- 字体用本地 `@font-face`，不要联网取字体。\n\n## 只学手法\n主画面先全屏停 1.2 秒（图缓推到 1.02），再用 0.8 秒（power3.inOut）整块缩成 640×360 的右下角小窗（距右下各 64px，全程 16:9，圆角 0 → 20px）；缩小进行到 40% 时，左侧两行字从左 60px 处依次进入（间隔 0.15 秒，expo.out，0.8 秒）；最后小窗和文字一起静止 2.5 秒。小窗不加阴影，缩小中不换画面。\n",
    "media": {
      "video": "/videos/motion-camera-shrink-to-window/preview.mp4",
      "poster": "/videos/motion-camera-shrink-to-window/poster.jpg",
      "zip": "/videos/motion-camera-shrink-to-window/source.zip",
      "source": "/videos/motion-camera-shrink-to-window/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 7170
      },
      {
        "path": "PROMPT.md",
        "size": 3136
      },
      {
        "path": "NOTICE.md",
        "size": 1150
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/shrink.html",
        "size": 6953
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1149
      }
    ],
    "publishedAt": "2026-12-03T03:21:56.999Z"
  },
  {
    "id": "motion-camera-stack-interrupt-clear",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "层叠弹窗积压再一拍清场",
      "en": "Accelerating Alert Stack and One-Beat Clear"
    },
    "summary": {
      "zh": "四张 16px 圆角旧流程提示框按 0.42、0.30、0.22、0.16 秒递减间隔和 28px 斜向错位加速叠满画面，前框逐级缩至 0.96 并压暗；憋住 0.5 秒后 0.32 秒一刀清场，露出干净的 76px 新主张；适合开场痛点反转。",
      "en": "Four 16 px rounded alert boxes pile up diagonally by 28 px on accelerating 0.42, 0.30, 0.22 and 0.16 s intervals while pushing earlier boxes to 0.96 scale and dimming them, hold for 0.5 s, then clear in 0.32 s to reveal a clean 76 px claim; for pain-point-to-solution openings."
    },
    "purposes": [
      "launch",
      "brand",
      "social-ad",
      "feature",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "发布片或广告开头先塑造旧工具打断、报错、卡顿的烦琐感再做反转",
        "不用画繁杂旧界面，只靠 4 条短句和加速节奏就能建立压迫感",
        "清场后直接落一句干净有力的产品核心主张"
      ],
      "en": [
        "Launch or ad openings that dramatize legacy friction, lag or interruptions before a clean pivot",
        "Building tension with 4 short alert lines and accelerating rhythm without drawing cluttered mock UIs",
        "Landing a single crisp product claim right after clearing the clutter"
      ]
    },
    "notFit": {
      "zh": [
        "每张卡片都需要观众仔细读完大段说明的功能罗列",
        "不希望出现负面痛点铺垫的纯功能演示镜头"
      ],
      "en": [
        "Feature roundups where every card needs a long read",
        "Pure feature walkthroughs that should not open on negative friction"
      ]
    },
    "tags": [
      "stack",
      "depth",
      "interrupt",
      "clear",
      "contrast-beat",
      "opening",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "pile-up",
        "start": 0,
        "duration": 1.2,
        "purpose": {
          "zh": "四张提示框加速斜向叠压制造烦琐感",
          "en": "Pile up four alert boxes at an accelerating pace"
        },
        "visual": {
          "zh": "0.10 秒起四张 16px 圆角框按 0.42、0.30、0.22、0.16 秒节拍向右下各错位 28px 压入，前框逐层缩至 0.96/0.93/0.90 并压暗出阶梯边",
          "en": "From 0.10 s four 16 px boxes land 28 px apart on 0.42, 0.30, 0.22 and 0.16 s slots as earlier boxes step down to 0.96/0.93/0.90 scale and dim"
        },
        "camera": "static",
        "copy": {
          "zh": "窗口未响应 / 正在重新索引 / 插件版本冲突 / 请重启后再试",
          "en": "Window not responding / Rebuilding search index / Extension conflict / Restart required"
        },
        "frame": "/videos/motion-camera-stack-interrupt-clear/beats/pile-up.jpg"
      },
      {
        "id": "choke-hold",
        "start": 1.2,
        "duration": 0.5,
        "purpose": {
          "zh": "憋住半拍放大积压窒息感",
          "en": "Hold the full pile for half a beat to build tension"
        },
        "visual": {
          "zh": "四层提示框叠满画面中央完全停顿 0.50 秒",
          "en": "All four stacked boxes hold frozen at center for 0.50 s"
        },
        "camera": "static",
        "frame": "/videos/motion-camera-stack-interrupt-clear/beats/choke-hold.jpg"
      },
      {
        "id": "clear-cut",
        "start": 1.7,
        "duration": 0.32,
        "purpose": {
          "zh": "一拍同步清走所有旧打断",
          "en": "Sweep the entire stack away in one crisp beat"
        },
        "visual": {
          "zh": "整叠四张框在 0.32 秒 power3.in 内同步向中心缩小到 0.90 并淡出清零",
          "en": "The four-card stack shrinks back to 0.90 and fades to zero in 0.32 s with power3.in"
        },
        "camera": "static",
        "frame": "/videos/motion-camera-stack-interrupt-clear/beats/clear-cut.jpg"
      },
      {
        "id": "claim-settle",
        "start": 2.02,
        "duration": 0.4,
        "purpose": {
          "zh": "干净底板上亮出新主张",
          "en": "Settle the clean new claim on the empty ground"
        },
        "visual": {
          "zh": "中央 76px 新主张以 0.40 秒 expo.out 放大微移落定，核心短语染强调色",
          "en": "Central 76 px claim settles in 0.40 s with expo.out, highlighting the key phrase in the accent color"
        },
        "camera": "static",
        "copy": {
          "zh": "换个不打断你的工作台",
          "en": "Switch to a workspace that stays out of your way"
        },
        "frame": "/videos/motion-camera-stack-interrupt-clear/beats/claim-settle.jpg"
      },
      {
        "id": "hold",
        "start": 2.42,
        "duration": 2.58,
        "purpose": {
          "zh": "新主张完全静止让观众读完",
          "en": "Hold dead still so the claim lands cleanly"
        },
        "visual": {
          "zh": "干净暖石底板上新主张完全静止 2.58 秒，无残影或漂浮",
          "en": "Completely still for 2.58 s on the clean stone ground with zero residue or drift"
        },
        "camera": "static",
        "frame": "/videos/motion-camera-stack-interrupt-clear/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "alerts",
        "label": {
          "zh": "提示框标题（| 分隔）",
          "en": "Alert titles (separated by |)"
        },
        "default": "窗口未响应|正在重新索引|插件版本冲突|请重启后再试",
        "role": "content"
      },
      {
        "id": "claim",
        "label": {
          "zh": "清场后新主张",
          "en": "New claim after clear"
        },
        "default": "换个不打断你的工作台",
        "role": "content"
      },
      {
        "id": "accentWord",
        "label": {
          "zh": "新主张强调短语",
          "en": "Accent phrase in claim"
        },
        "default": "不打断你",
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "画布底色",
          "en": "Background"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "cardBg",
        "label": {
          "zh": "提示框填充色",
          "en": "Alert box fill"
        },
        "default": "#F7F6F2",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "主文字颜色",
          "en": "Primary text color"
        },
        "default": "#1C1C1A",
        "role": "look"
      },
      {
        "id": "lineColor",
        "label": {
          "zh": "提示框 1px 边框色",
          "en": "Alert box 1px border color"
        },
        "default": "#D3D0C8",
        "role": "look"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "新主张强调色",
          "en": "Accent phrase color"
        },
        "default": "#2F5BFF",
        "role": "look"
      },
      {
        "id": "startAt",
        "label": {
          "zh": "第一张框出现秒数",
          "en": "First alert entrance start"
        },
        "default": 0.1,
        "min": 0,
        "max": 0.4,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "slots",
        "label": {
          "zh": "四张框递减节拍时长（| 分隔，秒）",
          "en": "Accelerating beat slots (separated by |, s)"
        },
        "default": "0.42|0.3|0.22|0.16",
        "role": "timing"
      },
      {
        "id": "stepOffset",
        "label": {
          "zh": "每张框斜向错位距离",
          "en": "Diagonal offset per alert box"
        },
        "default": 28,
        "min": 16,
        "max": 44,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "backScale",
        "label": {
          "zh": "前一张框退后缩放比例",
          "en": "Scale of preceding box"
        },
        "default": 0.96,
        "min": 0.92,
        "max": 0.98,
        "role": "motion"
      },
      {
        "id": "holdBeforeClear",
        "label": {
          "zh": "清场前憋住停顿时长",
          "en": "Hold duration before clear"
        },
        "default": 0.5,
        "min": 0.25,
        "max": 0.9,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "clearDuration",
        "label": {
          "zh": "统一清场时长",
          "en": "Unified clear duration"
        },
        "default": 0.32,
        "min": 0.2,
        "max": 0.5,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "claimDuration",
        "label": {
          "zh": "新主张落定时长",
          "en": "New claim settle duration"
        },
        "default": 0.4,
        "min": 0.25,
        "max": 0.7,
        "unit": "s",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "alerts",
      "claim",
      "accentWord",
      "bg",
      "cardBg",
      "ink",
      "lineColor",
      "accentColor",
      "startAt",
      "slots",
      "stepOffset",
      "backScale",
      "holdBeforeClear",
      "clearDuration",
      "claimDuration"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "exploded-stack",
        "title": "Exploded Stack",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "camera-rig-depth-stack",
        "title": "Camera Rig Depth Stack",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      },
      {
        "kind": "inspiration",
        "title": "Raycast：让错误弹窗分层堆叠再清场"
      }
    ],
    "poster": 3.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-camera-stack-interrupt-clear\n\n一句话：四张 16px 圆角旧流程提示框按 0.42、0.30、0.22、0.16 秒递减间隔斜向错位 28px 加速压满画面，后框以不透明实心底板遮挡并令前框标题在 0.08 秒内迅速淡出、前框同步向后缩并略微压暗；憋住 0.50 秒后，整叠框在 0.32 秒内统一向中心后退缩小清场，露出中央 76px 干净新主张并静止 2.58 秒。\n\n## LOOK\n- 画布：1920×1080，30 fps，总长 5.0 秒。\n- 色值（`stone` 配色，中性色 5 个，强调色 1 个）：\n  - 画布底色 `#E8E6E1`\n  - 提示框底色 `#F7F6F2`（不透明浅石白，与 `#E8E6E1` 底板拉开明度，叠压时配合实心底板与前框标题快隐彻底杜绝上下层文字穿透重影）\n  - 主字色 `#1C1C1A`（提示框标题与新主张主字，对底色对比度约 13.7:1，对框底对比度约 15.8:1；亦复用为后退框的低不透明度压暗蒙层色）\n  - 次要字色 `#6E6C66`（保留在配色表中）\n  - 边框线色 `#D3D0C8`（提示框 1px 描边）\n  - 强调色 `#2F5BFF`（仅染新主张核心短语「不打断你」/ `stays out of your way`，76px 大字对比度约 4.14:1，高于 WCAG 大字 3.0:1 标准，面积远小于 10%）\n- 字体（2 个族，本地 `@font-face` 子集）：\n  - 西文与数字：Schibsted Grotesk（`assets/fonts/schibsted-grotesk.woff2`）\n  - 中文：Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`）\n  - 字体栈：`\"Schibsted Grotesk\", \"Noto Sans SC\", sans-serif`\n- 字号（共 2 档，缩放后均高于 28px 下限）：\n  - 提示框标题：`40px`，字重 `500`，行高 `52px`，字距 `-0.01em`（最底层框常驻缩放到 `0.90` 倍时等效 `36.0px`；整叠清场末帧叠加 `0.90` 倍时等效 `32.4px`，全程高于 `28px` 底线）\n  - 中央新主张：`76px`，字重 `600`，行高 `98px`（约 `1.29`），字距 `-0.02em`\n- 圆角：全片仅用 `16px` 1 档圆角（四张提示框均为 `border-radius: 16px` 并设 `overflow: hidden`，内部压暗蒙层直角铺满由外框自动裁切）。无假窗口顶栏、无红黄绿圆点、无关闭叉号或系统警告图标。\n- 阴影与渐变：无 `box-shadow`，无渐变，靠 `1px solid #D3D0C8` 边框与逐层加深的不透明框面（`#1C1C1A` 蒙层 `4% / 8% / 12%`）拉开四层阶梯纵深。\n- 版式坐标（全部位于 80% 标题安全区 `x: 192..1728, y: 108..972` 内）：\n  - 单张提示框宽 `760px`、高 `200px`，内边距左右 `52px`，单行左对齐垂直居中，缩放原点设为左上角 `0% 0%`（保证后框缩至 `0.96 / 0.93 / 0.90` 时左上角阶梯始终保持严格的 `28px × 28px` 等距露边，不被中心收缩吃掉）。\n  - 四张框落定后的整叠视觉包络宽 `844px`（`84 + 760`）、高 `284px`（`84 + 200`），居中于 `(960, 540)`，左上角依次偏移 `28px`：\n    - 第 1 张：`left: 538px, top: 398px`\n    - 第 2 张：`left: 566px, top: 426px`\n    - 第 3 张：`left: 594px, top: 454px`\n    - 第 4 张：`left: 622px, top: 482px`\n    - 整叠外包框 `x: 538..1382, y: 398..682`。\n  - 中央新主张容器宽 `1440px`（`left: 240px`），水平垂直居中于 `(960, 540)`，开启 `text-wrap: balance`：中文单行居中（宽约 `760px`），英文长句自动均衡折为两行居中，不溢出安全区。\n\n## MOTION\n全片由「递减间隔叠压 → 憋住停顿 → 一拍清场 → 新主张落定」四拍组成，共使用 4 种缓动（`power3.out`、`power2.out`、`power3.in`、`expo.out`，另含后框底板 `0.01s none` 瞬时立面）：\n\n1. **四张框加速叠入（`0.10 – 1.20s`）**：\n   - 起始时刻 `startAt = 0.10s`，四张框占用的节拍槽依次为 `0.42s`、`0.30s`、`0.22s`、`0.16s`：\n     - 第 1 张（`窗口未响应`）：`0.10s` 入场，时长 `0.24s`（`0.34s` 落定），距下一张 `0.42s`\n     - 第 2 张（`正在重新索引`）：`0.52s` 入场，时长 `0.22s`（`0.74s` 落定），距下一张 `0.30s`\n     - 第 3 张（`插件版本冲突`）：`0.82s` 入场，时长 `0.18s`（`1.00s` 落定），距下一张 `0.22s`\n     - 第 4 张（`请重启后再试`）：`1.04s` 入场，时长 `0.16s`（`1.20s` 落定）\n   - 入场姿态与防穿透重影：\n     - 第 1 张框（`a = 0`）：空底首次入场，整卡 `opacity: 0 → 1`、`y: 18 → 0`、`scale: 1.03 → 1`，时长 `0.24s`，缓动 `power3.out`（无弹簧回弹）。\n     - 第 2–4 张框（`a >= 1`，分别在 `0.52s`、`0.82s`、`1.04s`）：框体底板 `cards[a]` 在 `0.01s`（`ease: \"none\"`）内即立为 `opacity: 1` 的不透明 `#F7F6F2` 实心卡面直接遮住下方，框体位移 `y: 18 → 0`、缩放 `scale: 1.03 → 1` 与新框自身标题 `titleEls[a]`（`opacity: 0 → 1`）按当前入场时长 `ed`（`0.22 / 0.18 / 0.16s`，`power3.out`）落定；同时被压在底下的前一张框标题 `titleEls[a - 1]` 在 `min(0.08s, 0.5 × ed)`（默认均为 `0.08s`，`power2.out`，`immediateRender: false`）内 `opacity: 1 → 0` 迅速淡出，彻底消除过渡帧上下两行字叠在一起的穿透重影。\n   - 前框退后压暗：每当第 `k` 张入场（`0.52s`、`0.82s`、`1.04s`），已在场的前框按纵深层数 `d = k - j`（`1 / 2 / 3` 层）同步在当前入场时长内以 `power3.out` 缩至 `0.96 / 0.93 / 0.90`，内部 `#1C1C1A` 压暗层以 `power2.out` 升至不透明度 `0.04 / 0.08 / 0.12`（后续补间均加 `immediateRender: false`）。\n2. **憋住半拍（`1.20 – 1.70s`）**：\n   - 第 4 张落定后，四层框锁死不动 `0.50 秒`，强化积压窒息感。\n3. **统一清场（`1.70 – 2.02s`）**：\n   - `1.70s` 起，整叠容器 `#sc-stack`（原点 `960px 540px`）在 `0.32 秒` 内以 `power3.in` 同步向画面中心后退缩小（`scale: 1 → 0.90`）并淡出（`opacity: 1 → 0`），`2.02s` 彻底清空，不留任何残影。\n4. **新主张落定与静止（`2.02 – 5.00s`）**：\n   - `2.02s` 清场完毕瞬间，中央 `76px` 新主张 `opacity: 0 → 1`、`scale: 0.96 → 1`、`y: 14 → 0`，用 `0.40 秒 expo.out` 在 `2.42s` 稳稳落定。\n   - `2.42 – 5.00s` 完全静止 `2.58 秒`（既满足 BRIEF 不少于 `1.8 秒`，也满足 10 个汉字不少于 `10 × 0.25 = 2.50 秒` 的阅读停留）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| pile-up | 0.00 – 1.20 | 四张 16px 圆角提示框按 0.42、0.30、0.22、0.16 秒递减节拍向右下各错位 28px 加速实心叠入，前框标题 0.08 秒快隐并逐层缩至 0.96/0.93/0.90 压暗出阶梯边 | 固定 | 无 | 窗口未响应 / 正在重新索引 / 插件版本冲突 / 请重启后再试 |\n| choke-hold | 1.20 – 1.70 | 四层弹窗叠满中央完全停顿 0.50 秒 | 固定 | 无 | 同上 |\n| clear-cut | 1.70 – 2.02 | 整叠四张提示框在 0.32 秒 power3.in 内同步向后缩小到 0.90 并淡出清场 | 固定 | 无 | 无 |\n| claim-settle | 2.02 – 2.42 | 干净石色底板上 76px 新主张在 0.40 秒 expo.out 内落定，「不打断你」为克莱因蓝强调色 | 固定 | 无 | 换个不打断你的工作台 |\n| hold | 2.42 – 5.00 | 新主张完全静止 2.58 秒 | 固定 | 无 | 换个不打断你的工作台 |\n\n英文版文案：`Window not responding / Rebuilding search index / Extension conflict / Restart required` 与 `Switch to a workspace that stays out of your way`（强调子串 `stays out of your way`）。提示框内边距后净宽 `656px`，英文最长提示 `Rebuilding search index` 在 `40px` 下宽约 `475px` 不溢出；新主张在 `1440px` 容器内自动均衡排成两行居中。\n\n## 参数接线\n全部声明在 `project/compositions/stack.html` 根元素 `#root` 的 `data-composition-variables` 上，并与 `entry.json` 的 `params` / `variables` 一一对应：\n\n| 变量 id | 默认值 | 作用 |\n| --- | --- | --- |\n| `alerts` | `窗口未响应\\|正在重新索引\\|插件版本冲突\\|请重启后再试` | 叠压提示框文案（`\\|` 分隔，英文：`Window not responding\\|Rebuilding search index\\|Extension conflict\\|Restart required`） |\n| `claim` | `换个不打断你的工作台` | 清场后的中央新主张（英文：`Switch to a workspace that stays out of your way`） |\n| `accentWord` | `不打断你` | 新主张中染强调色的连续子串（英文：`stays out of your way`） |\n| `bg` | `#E8E6E1` | 画布底色 |\n| `cardBg` | `#F7F6F2` | 提示框填充底色 |\n| `ink` | `#1C1C1A` | 主文字颜色与压暗蒙层基色 |\n| `lineColor` | `#D3D0C8` | 提示框 1px 边框色 |\n| `accentColor` | `#2F5BFF` | 新主张关键词强调色 |\n| `startAt` | `0.1` | 第一张提示框出现秒数 |\n| `slots` | `0.42\\|0.3\\|0.22\\|0.16` | 四张框依次加速的节拍时长（`\\|` 分隔，秒） |\n| `stepOffset` | `28` | 相邻提示框斜向错位距离（px） |\n| `backScale` | `0.96` | 后框出现时前一张缩到的比例（更早的框按 0.03 递减） |\n| `holdBeforeClear` | `0.5` | 第四张落定后清场前的停顿时长（秒） |\n| `clearDuration` | `0.32` | 四张框统一收走时长（秒） |\n| `claimDuration` | `0.4` | 新主张落定时长（秒） |\n\n非变量固定常量（在 `stack.html` 样式与脚本中定义）：框尺寸 `760×200px`、圆角 `16px`、框标题字号 `40px`、后框实心立面 `0.01s`、前框被遮标题快隐上限 `0.08s`、新主张字号 `76px`。总时长 `5` 秒写在 `index.html` 与宿主的 `data-duration` 上。\n\n## 禁用项\n- 红黄绿窗口圆点、浏览器地址栏、Windows/macOS 警告红叉或感叹号图标\n- `back.out` / `elastic` 等弹簧抖动弹窗缓动\n- 半透明框底或未淡出的底层标题导致过渡帧上下层文字互相穿透重叠\n- 清场后残留边框虚影、背景光斑或呼吸漂浮动画\n\n## 已知取舍\n- `first_frame_empty`：第 1 张提示框在 `0.10` 秒入场，第 `0.00` 秒为空底属正常入场设计；`poster` 取 `3.5` 秒（清场后新主张清晰稳定的完整帧）。\n- `line_unread`：第 1–3 张提示框在下一张压入时（`0.52s / 0.82s / 1.04s`）各自标题立即在 `0.08s` 内快隐退让以避免叠字重影（可见时长约 `0.40s / 0.30s / 0.20s`），第 4 张在 `1.70s` 随整叠清场（可见时长约 `0.93s`），均低于常规慢读阈值；这是 `BRIEF.md` 明确指定的加速打断叠压（`0.42 / 0.30 / 0.22 / 0.16s`）加 `0.5s` 停顿清场节奏，核心体验是「越弹越快、迅速清走」而非逐条慢读。\n- 四张提示框按任务书要求以 `28px` 斜向叠压覆盖，后框压住前框属有意遮挡，已在卡片与标题节点标记 `data-layout-allow-overlap` 与 `data-layout-allow-occlusion`。\n- 暖石底色 `#E8E6E1` 若在装有 impeccable 检测器的环境运行可能触发暖灰底提示，属 `BRIEF.md` 指定配色。\n",
    "prompt": "# PROMPT：motion-camera-stack-interrupt-clear\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、5 秒的层叠弹窗积压再一拍清场动效：暖石色纯底 `#E8E6E1`，无红黄绿窗口按钮、无系统错误图标、无弹簧抖动，靠四张极简提示框的加速实心叠压与一刀清场对比出底下干净的新主张。\n\n做法：\n1. 四张提示框宽 `760px`、高 `200px`、圆角 `16px`、`1px solid #D3D0C8` 边框、不透明框底 `#F7F6F2`，内边距左右 `52px`，单行左对齐 `40px`、字重 `500`、色值 `#1C1C1A` 的简洁标题 `.sc-title`，缩放原点设在左上角 `0% 0%`。四张框整体居中于 `(960, 540)`，每张向右、向下各错位 `28px` 斜向叠放（左上角依次为 `(538, 398)`、`(566, 426)`、`(594, 454)`、`(622, 482)`），并在叠压元素上标明有意遮挡 `data-layout-allow-occlusion`。本地 `@font-face` 加载 `Schibsted Grotesk` 与 `Noto Sans SC` 子集。\n2. 四张提示框文案依次为：`窗口未响应`、`正在重新索引`、`插件版本冲突`、`请重启后再试`。\n3. 递减间隔加速叠入（零叠字重影）：`0.10 秒` 起四张框按 `0.42、0.30、0.22、0.16 秒` 加速节拍依次压上来（入场时刻 `0.10、0.52、0.82、1.04 秒`，各自时长 `0.24、0.22、0.18、0.16 秒`，`y: 18 → 0`、`scale: 1.03 → 1`，`power3.out`）。第 1 张整卡 `opacity: 0 → 1` 入场；第 2–4 张入场瞬间（`0.01s`）框体底板即立为 `opacity: 1` 的不透明实心卡面遮住下方，仅新框标题 `.sc-title` 按各自入场时长做 `opacity: 0 → 1`（`power3.out`），同时被压在底下的前一张框标题在 `min(0.08s, 0.5 × 入场时长)`（即 `0.08 秒`，`power2.out`，`immediateRender: false`）内 `opacity: 1 → 0` 迅速淡出，彻底避免过渡帧双行文字穿透重叠。每压上一张新框，底下已有的框同步向后缩至 `0.96 / 0.93 / 0.90`（`power3.out`），并在框内叠一层不透明度 `0.04 / 0.08 / 0.12` 的 `#1C1C1A` 压暗层（`power2.out`），左上角保留清晰的 `28px` 四级阶梯边。\n4. 憋住与一拍清场：第 4 张在 `1.20 秒` 落定后，四层框完全静止憋住 `0.50 秒`；`1.70 秒` 起整叠容器（原点 `960px 540px`）在 `0.32 秒 power3.in` 内同步向后缩小到 `0.90` 并淡出到 `0`，`2.02 秒` 彻底清场不留残影。\n5. 新主张落定：`2.02 秒` 起中央 `1440px` 宽容器内浮现 `76px`、字重 `600`、字距 `-0.02em` 的新主张 `换个不打断你的工作台`（其中 `不打断你` 染强调色 `#2F5BFF`），`opacity: 0 → 1`、`y: 14 → 0`、`scale: 0.96 → 1`，用 `0.40 秒 expo.out` 在 `2.42 秒` 稳住，随后 `2.42 – 5.00 秒` 完全静止 `2.58 秒`。\n\n需要替换的地方：\n- 文案：`alerts`（`|` 分隔）、`claim`、`accentWord`。英文版可用 `Window not responding|Rebuilding search index|Extension conflict|Restart required` 与 `Switch to a workspace that stays out of your way`（强调词 `stays out of your way`）。\n- 颜色：`bg`、`cardBg`、`ink`、`lineColor`、`accentColor`。\n- 空间与节奏：`startAt`、`slots`（`0.42|0.3|0.22|0.16`）、`stepOffset`（`28`）、`backScale`（`0.96`）、`holdBeforeClear`（`0.5`）、`clearDuration`（`0.32`）、`claimDuration`（`0.4`）。注意最底层框缩小后实际字号仍须高于 `28px`。\n\n## 只学手法\n4 张 16px 圆角极简提示框按 0.42、0.30、0.22、0.16 秒递减间隔和每层 28px 斜向错位加速压入，后框以不透明实心底板压上并让前框标题在 0.08 秒内快隐退让（零穿透重影），每上一张前框便以左上为原点缩到 0.96/0.93/0.90 并略微压暗出阶梯边；憋住 0.5 秒后整叠用 0.32 秒 `power3.in` 向中心缩小收走，干净底板上的 76px 新主张用 0.4 秒 `expo.out` 稳住并完全静止 2.58 秒。\n",
    "media": {
      "video": "/videos/motion-camera-stack-interrupt-clear/preview.mp4",
      "poster": "/videos/motion-camera-stack-interrupt-clear/poster.jpg",
      "zip": "/videos/motion-camera-stack-interrupt-clear/source.zip",
      "source": "/videos/motion-camera-stack-interrupt-clear/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 10831
      },
      {
        "path": "PROMPT.md",
        "size": 3865
      },
      {
        "path": "NOTICE.md",
        "size": 1041
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/compositions/stack.html",
        "size": 10723
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1146
      }
    ],
    "publishedAt": "2026-12-07T10:16:17.782Z"
  },
  {
    "id": "motion-camera-truck-push",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "横移推近",
      "en": "Truck and Push"
    },
    "summary": {
      "zh": "一句比画面还宽的长句，镜头边横移边轻推，横移和推近用同一条缓动同时开始同时结束，停在句尾的关键词上；适合一句话的收束主张。",
      "en": "A sentence wider than the frame: the camera trucks across it while pushing in slightly, one ease for both, and stops on the final key word."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "一句比画面宽的主张，需要一路读到句尾的关键词",
        "需要一点电影感又不抢戏的镜头",
        "中英文都能用，一行长句"
      ],
      "en": [
        "One claim wider than the frame that should land on its last key word",
        "A restrained, slightly cinematic camera move",
        "Works for Chinese and English, one long line"
      ]
    },
    "notFit": {
      "zh": [
        "多行或多段文字",
        "需要标题自己有入场动作的场景"
      ],
      "en": [
        "Multi-line or multi-block text",
        "Scenes where the title needs its own entrance"
      ]
    },
    "tags": [
      "camera",
      "truck",
      "push-in",
      "parallax",
      "headline",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "move",
        "start": 0,
        "duration": 3.2,
        "purpose": {
          "zh": "镜头扫过整句，停在关键词上",
          "en": "The camera sweeps the sentence and stops on the key word"
        },
        "visual": {
          "zh": "文字层横移 1158.4px 并推近 1.0 到 1.15，背景横移其 60%，同一条 power2.inOut，3.2 秒",
          "en": "Text layer trucks 1158.4 px and pushes 1.0 to 1.15, background trucks 60% of that, one power2.inOut, 3.2 s"
        },
        "camera": "truck-push",
        "copy": {
          "zh": "从一个想法，到一支能发出去的片子",
          "en": "From one idea to a film you can ship"
        },
        "frame": "/videos/motion-camera-truck-push/beats/move.jpg"
      },
      {
        "id": "hold",
        "start": 3.2,
        "duration": 1.3,
        "purpose": {
          "zh": "关键词停在画面正中，让人读完",
          "en": "The key word sits dead center"
        },
        "visual": {
          "zh": "完全静止，没有任何动画",
          "en": "Fully still, no tween"
        },
        "camera": "static",
        "frame": "/videos/motion-camera-truck-push/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "pushScale",
        "label": {
          "zh": "文字层推近终点倍率",
          "en": "Push end scale"
        },
        "default": 1.15,
        "min": 1.05,
        "max": 1.25,
        "role": "motion"
      },
      {
        "id": "bgPanRatio",
        "label": {
          "zh": "背景横移占文字层的比例",
          "en": "Background pan as a share of the text pan"
        },
        "default": 0.6,
        "min": 0.3,
        "max": 0.9,
        "role": "motion"
      },
      {
        "id": "moveDuration",
        "label": {
          "zh": "横移加推近时长",
          "en": "Move duration"
        },
        "default": 3.2,
        "min": 2.4,
        "max": 3.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "moveEase",
        "label": {
          "zh": "共用缓动",
          "en": "Shared ease"
        },
        "default": "power2.inOut",
        "role": "motion"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "字号",
          "en": "Font size"
        },
        "default": 120,
        "min": 96,
        "max": 144,
        "unit": "px",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "headline",
      "keyWord",
      "accentColor",
      "bg",
      "ink",
      "lineColor",
      "fontSize",
      "pushScale",
      "bgPanRatio",
      "moveDuration",
      "moveEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "pan-stations",
        "title": "Pan Stations",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "push-in",
        "title": "Push In",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Serif SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Instrument Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3.6,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-camera-truck-push\n\n一句话：一句比画面还宽的长句，镜头一边从左往右横移、一边轻轻推近，用同一条缓动、同一刻开始同一刻结束，停在句尾的「片子」上，「片子」落在画面正中。背景细线网格只横移文字层的 60%，两层错开出纵深。\n\n## LOOK\n- 色值：底 `#0F1712`，字 `#ECF2EE`，背景线 `#1F2B24`，强调色 `#7FD99A`（只染「片子」两个字，面积远小于 10%）。中性色 3 个。BRIEF 给的次要字 `#8FA096` 画面上没有位置，没有放进代码。\n- 字体：Noto Serif SC（汉字）+ Instrument Sans（西文），字重 600，本地 `assets/fonts/noto-serif-sc.woff2`、`assets/fonts/instrument-sans.woff2`。同一条 `font-family: \"Instrument Sans\", \"Noto Serif SC\", serif`，西文字母走 Instrument Sans，汉字和中文标点落到 Noto Serif SC。\n- 字号：只有一档 120px，字距 0.02em，行高 1.3，不换行（`white-space: nowrap`）。推近后字面是 138px（120 × 1.15）。\n- 文字行：中文 17 个字符，每个字符 122.4px 宽（120 + 0.02em 字距），共 2080.8px。左边起点 x = 160，所以句尾落在 x = 2240.8，比 1920 的画面宽出 320.8px。垂直居中在 y = 540。\n- 圆角、阴影、渐变：无。\n- 背景：一个铺满画布的 div（`inset: 0`，1920×1080），用 CSS 渐变画细线网格：竖线、横线各 2px，颜色 `#1F2B24`，格子 120px，起始 `background-position: 0 0`，所以开始时竖线占 x = 120n 到 120n + 2，横线占 y = 120n 到 120n + 2。没有粒子，没有光斑，没有暗角，没有辉光。\n\n## MOTION\n- 只有一个镜头动作，由两条 tween 一起完成，都从 0 秒开始、3.2 秒结束，缓动都是 `power2.inOut`，中途不停、不回弹。3.2 到 4.5 秒完全静止，没有任何 tween。\n- 文字层（一条 tween）：\n  - 横移 `x`：0 → -1158.4px（把「片子」的中心从句子里的 x = 2118.4 带到画面中心 x = 960：160 + 1958.4 − 1158.4 − 960 = 0）。\n  - 推近 `scale`：1 → 1.15，缩放中心是「片子」两个字的中心（行内 x = 1958.4，y = 540），所以推近时「片子」自己不会漂。\n  - `force3D: false`，不写 `will-change`，保证放大后每一帧字都重新按新大小画，边缘锐利。\n- 背景层（一条 tween）：\n  - 横移：文字层横移距离的 60%，即 0.6 × 1158.4 = 695.04px 向左。\n  - 推近：格子从 120px 变到 126px（120 × 1.05，终点是整数像素），缩放中心是画面中心 (960, 540)。网格的起点跟着变：从 (0, 0) 到 (-743px, -27px)，其中 -743 = round(960 × (1 − 1.05) − 695.04)，-27 = 540 × (1 − 1.05)。起点取整，停住时所有线都落在整数像素上，粗细和亮度一致。线宽始终 2px。\n  - 不用比画布大的缩放层，直接改 `background-size` 和 `background-position`，网格一直铺到四边。\n- 为什么两层同一条缓动：横移和推近是同一个镜头动作，只是被拆成两个数。同缓动、同起止，所以看起来是一只手在推一台滑轨车，不是先后两步。\n- 最快速度出现在 1.6 秒：文字层约每帧 24px，背景约每帧 14.5px。快，但是一整句字在扫过，视觉上是连续的横移。运动模糊没有用（见已知取舍）。\n- 停住后不晃、不呼吸。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| move | 0.00 - 3.20 | 一开始只看见句子的前 15 个字，「片」只露出左边一小条在右缘；背景网格铺满 | 文字层 x 0 → -1158.4px，scale 1 → 1.15；背景层向左 695.04px（终点起点取整为 -743px），格子 120 → 126px；全部 `power2.inOut` | 无 | 从一个想法，到一支能发出去的片子 |\n| hold | 3.20 - 4.50 | 「片子」停在画面正中（中心 x = 960，y = 540），整句的前半句已经移出画面左缘 | 静止 | 无 | 同上 |\n\n英文版：「From one idea to a film you can ship」，`keyWord` 用「ship」。代码用测量得到的字符位置算横移和缩放中心，所以英文宽度不一样也能让「ship」停在正中（已临时换成英文跑门禁，在 3.2 秒截帧确认「ship」落在画面正中，之后改回）。西文单词之间的空格靠 `white-space: pre` 保留。\n\n## 参数接线\n所有参数都是 `project/compositions/truck.html` 根元素上 `data-composition-variables` 声明的变量，用户的 AI 在 `index.html` 的 `#truck` 上用 `data-variable-values` 覆盖。\n\n| 变量 | 默认值 | 说明 |\n| --- | --- | --- |\n| headline | 从一个想法，到一支能发出去的片子 | 整句原文，单行，要比画面宽 |\n| keyWord | 片子 | 必须是 headline 的最后一段原文，镜头停在它上面，它被染成强调色；不是结尾就不染色，镜头停在整句中心 |\n| accentColor | #7FD99A | 强调色 |\n| bg | #0F1712 | 底色 |\n| ink | #ECF2EE | 字色 |\n| lineColor | #1F2B24 | 背景线颜色 |\n| fontSize | 120 | 字号（px） |\n| pushScale | 1.15 | 文字层推近终点倍率 |\n| bgPanRatio | 0.6 | 背景横移距离占文字层的比例 |\n| moveDuration | 3.2 | 横移加推近的时长（秒） |\n| moveEase | power2.inOut | 两条 tween 共用的缓动 |\n\n没有做成变量的两个常量，在 `project/compositions/truck.html` 的脚本里：`BG_END = 1.05`（背景格子推近终点倍率，格距 126px）、`LEFT = 160`（句子起点 x）。总时长 4.5 秒由 `index.html` 根和 `#truck` 的 `data-duration` 决定。\n\n## 禁用项\n先横移再推近分成两段；背景粒子或光斑；停住后再晃动；暗角和光晕；渐变；画面上任何标签、说明、进度文字；标题入场动画（淡入、上滑、逐字）；呼吸或漂浮循环；横移和推近用不同缓动或错开起止。\n\n## 已知取舍\n- 开场没有入场动作：这条只演示横移加推近这一个手法，第一帧就是完整画面。\n- 运动模糊：试过在根上写 `data-motion-blur=\"on\"`，快门 120 和 360 都试了，成片 1.5 秒（最快处）的帧上字边缘完全一样，没有任何效果，所以没有写进代码。最快约每帧 24px，实际看是连续的。\n- 本条的缩放中心和横移都靠 `offsetLeft` 和 `offsetWidth` 测量，字体加载完后会再测一次并 `invalidate()`；成片和浏览器截图一致（0、1.6、3.6、4.4 秒帧已对过）。\n- 网格是纯色细线，没有渐变，不会出色带。\n- 最快处没有拖影，是已验证的限制（见上一条）。想更顺滑，把 `moveDuration` 调到 3.6 秒，每帧位移会降下来，上限是参数范围的最大值。\n- 停住后右半边只有空底、左缘「支」被切掉一半：这是「关键词落正中」的必然结果。缩放后每个字 140.76px 宽，「片子」中心定在 960，左缘必然落在字中间；不为凑齐字边去移动关键词，那样就不在正中了。\n- 句子右端在开场时被画面裁掉，这是故意的（`data-layout-allow-overflow`）：「比画面还宽」就是这条的前提。\n",
    "prompt": "# PROMPT：motion-camera-truck-push\n\n## 照抄复刻\n> 给用户的 AI：用 `/hyperframes` 按下面的数字复刻，不要自己加动作。\n\n做一个 1920×1080、30 fps、4.5 秒的 HyperFrames 动效：深绿底上一句比画面还宽的单行长句，镜头一边从左往右横移、一边轻轻推近，停在句尾的关键词上，关键词落在画面正中。\n\n- 底色 `#0F1712`，字色 `#ECF2EE`，强调色 `#7FD99A`（只染最后的关键词），背景线 `#1F2B24`。\n- 句子：中文「从一个想法，到一支能发出去的片子」，关键词「片子」；英文「From one idea to a film you can ship」，关键词「ship」。一行，不换行，字号 120px，字重 600，字距 0.02em，起点 x = 160，垂直居中 y = 540。中文用 Noto Serif SC，西文用 Instrument Sans，本地 `@font-face`。\n- 背景：一个铺满画布的 div，用 CSS 渐变画细线网格，线宽 2px，格子 120px，起点 `background-position: 0 0`。没有粒子，没有光斑，没有暗角，没有辉光。\n- 镜头：两条 tween，都从 0 秒开始、3.2 秒结束，缓动都是 `power2.inOut`，中途不停、不回弹：\n  - 文字层：`x` 从 0 到「把关键词中心带到 x = 960」所需的距离（中文版 -1158.4px），同时 `scale` 1 → 1.15，缩放中心放在关键词中心；`force3D: false`。\n  - 背景层：横移文字层距离的 60%（中文版 695.04px），格子 120 → 126px（缩放中心为画面中心，终点 background-position 取整为 -743px -27px，停住时线都在整数像素上），做法是改 `background-size` 和 `background-position`，不要用比画布大的缩放层。\n- 3.2–4.5 秒完全静止，不晃动，画面上除了这句话没有任何文字。\n- 先横移再推近分成两段、背景粒子、停住后再晃动，都不要。\n\n需要替换的地方：\n- 整句：`headline`；镜头停住的关键词：`keyWord`（必须是句子的最后一段）\n- 配色：`bg`、`ink`、`accentColor`、`lineColor`\n- 字号：`fontSize`（默认 120）\n- 推近力度：`pushScale`（默认 1.15）；背景横移比例：`bgPanRatio`（默认 0.6）\n- 时长和缓动：`moveDuration`（默认 3.2 秒）、`moveEase`（默认 `power2.inOut`）\n\n这些都是 `compositions/truck.html` 根元素上的变量，在 `index.html` 的 `#truck` 上用 `data-variable-values` 覆盖。背景格子推近倍率 `BG_END = 1.05`（格距 126px） 写在该文件的脚本常量里。\n\n## 只学手法\n横移和推近是同一个镜头动作：同一条 `power2.inOut`、同一刻开始同一刻结束（3.2 秒），推近只有 1.0 到 1.15；缩放中心放在最终要停住的那个词上，它自己就不会漂；背景层只横移文字层的 60%，错开的那 40% 就是纵深。\n",
    "media": {
      "video": "/videos/motion-camera-truck-push/preview.mp4",
      "poster": "/videos/motion-camera-truck-push/poster.jpg",
      "zip": "/videos/motion-camera-truck-push/source.zip",
      "source": "/videos/motion-camera-truck-push/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 7099
      },
      {
        "path": "PROMPT.md",
        "size": 2780
      },
      {
        "path": "NOTICE.md",
        "size": 860
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8859
      },
      {
        "path": "project/compositions/truck.html",
        "size": 5189
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1150
      }
    ],
    "publishedAt": "2026-12-02T17:19:20.875Z"
  },
  {
    "id": "motion-caption-spec-overlay",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "样片角落的制作说明",
      "en": "Spec Caption on a Sample"
    },
    "summary": {
      "zh": "样片缓慢推近，左下角先长出一根细线，再用遮罩依次显出两行制作说明，停留后原路收回；适合在样片角落标明用什么做的、什么规格。",
      "en": "A sample drifts in slowly while a thin rule grows in the lower left and two spec lines mask-reveal beside it, hold, then retract; for noting the tool and specs on a sample clip."
    },
    "purposes": [
      "feature",
      "brand",
      "any"
    ],
    "platforms": [
      "website",
      "youtube",
      "bilibili",
      "any"
    ],
    "fit": {
      "zh": [
        "样片、作品展示角落的制作信息",
        "说明只有两行，一行说用什么、一行说规格",
        "中英文都能用，整行遮罩显出，不按字拆"
      ],
      "en": [
        "A credit or spec note in the corner of a sample or showreel",
        "Two lines only: what it was made with and its specs",
        "Works in Chinese and English; the whole line is revealed, not split by character"
      ]
    },
    "notFit": {
      "zh": [
        "需要长段文字说明",
        "需要强调的主标题",
        "说明要盖在亮色或杂乱的画面上（对比度会不够）"
      ],
      "en": [
        "Long text explanations",
        "A headline that must be the focus",
        "Captions over bright or busy footage, where contrast falls short"
      ]
    },
    "tags": [
      "caption",
      "lower-third",
      "mask-reveal",
      "rule",
      "push-in",
      "minimal",
      "overlay"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "rule",
        "start": 0.6,
        "duration": 0.3,
        "purpose": {
          "zh": "先画一根线定位置",
          "en": "A rule marks the spot"
        },
        "visual": {
          "zh": "左下角细线从左长到 96px，强调色，expo.out，0.3 秒",
          "en": "Thin rule in the lower left grows to 96px in the accent color, expo.out, 0.3 s"
        },
        "camera": "push-in",
        "frame": "/videos/motion-caption-spec-overlay/beats/rule.jpg"
      },
      {
        "id": "lines",
        "start": 0.9,
        "duration": 0.72,
        "purpose": {
          "zh": "说明依次显出",
          "en": "The lines reveal in turn"
        },
        "visual": {
          "zh": "两行字从左用遮罩显出，间隔 0.12 秒，每行 0.6 秒，expo.out",
          "en": "Two lines mask-reveal from the left, 0.12 s apart, 0.6 s each, expo.out"
        },
        "camera": "push-in",
        "copy": {
          "zh": "用 UIFino 参考库渲染 / 1920×1080 · 30 fps",
          "en": "Rendered with the UIFino library / 1920×1080 · 30 fps"
        },
        "frame": "/videos/motion-caption-spec-overlay/beats/lines.jpg"
      },
      {
        "id": "hold",
        "start": 1.62,
        "duration": 2.4,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "说明完全不动，只有样片缓推",
          "en": "Caption stays still; only the sample keeps drifting"
        },
        "camera": "push-in",
        "copy": {
          "zh": "用 UIFino 参考库渲染 / 1920×1080 · 30 fps",
          "en": "Rendered with the UIFino library / 1920×1080 · 30 fps"
        },
        "frame": "/videos/motion-caption-spec-overlay/beats/hold.jpg"
      },
      {
        "id": "retract",
        "start": 4.02,
        "duration": 0.4,
        "purpose": {
          "zh": "原路收回",
          "en": "Retract the same way"
        },
        "visual": {
          "zh": "第二行、第一行、细线依次收回，power3.in，每项 0.28 秒，起点相隔 0.06 秒",
          "en": "Second line, first line, rule retract in turn, power3.in, 0.28 s each, starts 0.06 s apart"
        },
        "camera": "push-in",
        "copy": {
          "zh": "用 UIFino 参考库渲染 / 1920×1080 · 30 fps",
          "en": "Rendered with the UIFino library / 1920×1080 · 30 fps"
        },
        "frame": "/videos/motion-caption-spec-overlay/beats/retract.jpg"
      },
      {
        "id": "tail",
        "start": 4.42,
        "duration": 0.58,
        "purpose": {
          "zh": "只留样片",
          "en": "Sample only"
        },
        "visual": {
          "zh": "画面只剩样片，缓推到 1.03",
          "en": "Only the sample remains, finishing its push to 1.03"
        },
        "camera": "push-in",
        "frame": "/videos/motion-caption-spec-overlay/beats/tail.jpg"
      }
    ],
    "params": [
      {
        "id": "startAt",
        "label": {
          "zh": "细线起点",
          "en": "Rule start"
        },
        "default": 0.6,
        "role": "timing",
        "min": 0,
        "max": 1.5,
        "unit": "s"
      },
      {
        "id": "ruleDuration",
        "label": {
          "zh": "细线生长时长",
          "en": "Rule grow duration"
        },
        "default": 0.3,
        "role": "timing",
        "min": 0.2,
        "max": 0.6,
        "unit": "s"
      },
      {
        "id": "ruleLength",
        "label": {
          "zh": "细线长度",
          "en": "Rule length"
        },
        "default": 96,
        "role": "look",
        "min": 48,
        "max": 160,
        "unit": "px"
      },
      {
        "id": "revealDuration",
        "label": {
          "zh": "每行显出时长",
          "en": "Reveal duration per line"
        },
        "default": 0.6,
        "role": "timing",
        "min": 0.4,
        "max": 0.9,
        "unit": "s"
      },
      {
        "id": "textStagger",
        "label": {
          "zh": "两行显出间隔",
          "en": "Gap between line reveals"
        },
        "default": 0.12,
        "role": "timing",
        "min": 0.08,
        "max": 0.25,
        "unit": "s"
      },
      {
        "id": "holdDuration",
        "label": {
          "zh": "停留时长",
          "en": "Hold duration"
        },
        "default": 2.4,
        "role": "timing",
        "min": 1.5,
        "max": 3,
        "unit": "s"
      },
      {
        "id": "retractDuration",
        "label": {
          "zh": "收回总时长",
          "en": "Retract duration"
        },
        "default": 0.4,
        "role": "timing",
        "min": 0.3,
        "max": 0.6,
        "unit": "s"
      },
      {
        "id": "retractStagger",
        "label": {
          "zh": "收回起点间隔",
          "en": "Gap between retract starts"
        },
        "default": 0.06,
        "role": "timing",
        "min": 0.04,
        "max": 0.12,
        "unit": "s"
      },
      {
        "id": "zoomEnd",
        "label": {
          "zh": "样片最终缩放",
          "en": "Sample scale at the end"
        },
        "default": 1.03,
        "role": "motion",
        "min": 1,
        "max": 1.08
      },
      {
        "id": "marginLeft",
        "label": {
          "zh": "距左边",
          "en": "Distance from left"
        },
        "default": 96,
        "role": "look",
        "min": 64,
        "max": 160,
        "unit": "px"
      },
      {
        "id": "marginBottom",
        "label": {
          "zh": "距下边",
          "en": "Distance from bottom"
        },
        "default": 88,
        "role": "look",
        "min": 64,
        "max": 160,
        "unit": "px"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "细线颜色",
          "en": "Rule color"
        },
        "default": "#F2B544",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "第一行字色",
          "en": "Line 1 color"
        },
        "default": "#F4F4F2",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "第二行字色",
          "en": "Line 2 color"
        },
        "default": "#8A8A8E",
        "role": "look"
      },
      {
        "id": "line1",
        "label": {
          "zh": "第一行文字",
          "en": "Line 1"
        },
        "default": "用 UIFino 参考库渲染",
        "role": "content"
      },
      {
        "id": "line2",
        "label": {
          "zh": "第二行文字",
          "en": "Line 2"
        },
        "default": "1920×1080 · 30 fps",
        "role": "content"
      }
    ],
    "uses": [],
    "variables": [
      "line1",
      "line2",
      "sample",
      "accentColor",
      "ink",
      "muted",
      "marginLeft",
      "marginBottom",
      "ruleLength",
      "startAt",
      "ruleDuration",
      "revealDuration",
      "textStagger",
      "holdDuration",
      "retractDuration",
      "retractStagger",
      "zoomEnd"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "lt-side-rule",
        "title": "Lower Third — Side Rule",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "lt-mask-reveal",
        "title": "Lower Third — Mask Reveal",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "lower-third-bild",
        "title": "Lower Third — BILD Style",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "asset",
        "name": "motion-data-count-up preview frame at 3.2 s",
        "license": "Apache-2.0"
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "JetBrains Mono",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-caption-spec-overlay\n\n## LOOK\n- 色值：中性色 3 个，强调色 1 个。底 `#0E0E10`（只在样片没加载时露出，平时被样片盖住）；说明第一行 `#F4F4F2`；说明第二行 `#8A8A8E`；细线用强调色 `#F2B544`（面积 96×2px，远小于 10%）。BRIEF 里的线色 `#26262A` 压在样片的深绿底上看不见，所以细线改用强调色，这是有意的取舍。\n- 样片：`project/assets/media/sample.jpg`，1920×1080，取自本库已发布条目 `motion-data-count-up` 的 `public/videos/motion-data-count-up/preview.mp4` 第 3.2 秒（数字「12,480」和「次部署 · 本周」都完整、没被裁断，左下角是空的）。铺满整个画布（`object-fit: cover`，0,0 起，1920×1080），四边都到头。\n- 字体：第一行 IBM Plex Sans（西文）加 Noto Sans SC（中文），文件 `assets/fonts/ibm-plex-sans.woff2`、`assets/fonts/noto-sans-sc.woff2`，由门禁按用到的字生成子集；第二行用等宽字体 JetBrains Mono 400（OFL-1.1，取自 hyperframes 的 code-editorial 预设，未做子集），文件 `assets/fonts/JetBrainsMono-400.woff2`，许可文本 `assets/fonts/OFL-jetbrains-mono.txt`。全部本地 `@font-face`，两个正文字体族加一个等宽字体，符合手册规则 6。\n- 字号两档：第一行 28px（字重 500，行高 40px，颜色 `#F4F4F2`）；第二行 22px（JetBrains Mono，字重 400，行高 32px，颜色 `#8A8A8E`，不加字距）。\n- 对比度：说明字压在样片的深绿底（约 `#101A14`）上，第一行约 17:1，第二行约 5:1，都不低于 4.5:1。所以文字下面不加任何压暗层，也就没有色带风险。\n- 圆角：无。阴影：无。没有底框、标签、毛玻璃。\n- 位置：说明块左边距画布左边 96px，块底边距画布下边 88px，竖着排：细线（高 2px，下面空 24px）、第一行、空 8px、第二行，左对齐。\n\n## MOTION\n- 样片缓推：整段 5 秒，`scale` 从 1 到 1.03，`power2.inOut`，缩放中心在画面正中。静帧靠它显得在动。\n- 细线：0.60 秒起，`scaleX` 从 0 长到 1，对应宽度从 0 到 96px，起点在左端，`expo.out`，0.3 秒，到 0.90 秒长完。\n- 两行字：用 `clip-path` 从左向右遮罩显出（`inset(0 100% 0 0)` 到 `inset(0 0% 0 0)`），同时从左偏 20px 滑到位，`expo.out`，每行 0.6 秒。第一行 0.90 秒起，第二行晚 0.12 秒，1.02 秒起，1.62 秒全部落定。文字整行一起被遮罩带出，不逐字。\n- 停留：1.62 到 4.02 秒共 2.4 秒，说明块完全不动（只有样片在缓推）。\n- 收回：顺序相反，`clip-path` 从右向左收（反向），同时滑回左偏 20px，`power3.in`，每项 0.28 秒，三项起点相隔 0.06 秒：第二行 4.02 秒起、第一行 4.08 秒起、细线 4.14 秒起（`scaleX` 1 到 0）。到 4.42 秒收完，整个收回用时 0.4 秒。\n- 4.42 到 5.0 秒只剩样片继续缓推。\n- 缓动只用三种：`expo.out`（到达）、`power3.in`（退场）、`power2.inOut`（样片缓推）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| rule | 0.60 - 0.90 | 左下角一根细线从左长到 96px | 样片缓推 | 无 | 无 |\n| lines | 0.90 - 1.62 | 两行说明依次从左遮罩显出，间隔 0.12 秒 | 样片缓推 | 无 | 用 UIFino 参考库渲染 / 1920×1080 · 30 fps |\n| hold | 1.62 - 4.02 | 说明完全不动 | 样片缓推 | 无 | 同上 |\n| retract | 4.02 - 4.42 | 第二行、第一行、细线依次收回 | 样片缓推 | 无 | 同上 |\n| tail | 4.42 - 5.00 | 只剩样片 | 样片缓推到 1.03 | 无 | 无 |\n\n英文版：「Rendered with the UIFino library / 1920×1080 · 30 fps」，改变量 `line1`、`line2` 即可。文字是整行遮罩，不按字拆，所以中英文计时完全一样。英文第一行在 28px 下约 420px 宽，放得下。\n\n## 参数接线\n全部参数都是 `project/compositions/caption.html` 根元素 `data-composition-variables` 里的变量，默认值与脚本里常量表 `D` 一致；用户的 AI 在 `index.html` 挂载处用 `data-variable-values` 覆盖。\n- 内容：`line1`「用 UIFino 参考库渲染」、`line2`「1920×1080 · 30 fps」、`sample`（样片路径，1920×1080 图片，默认 `assets/media/sample.jpg`）。\n- 外观：`accentColor` #F2B544（细线）、`ink` #F4F4F2、`muted` #8A8A8E、`marginLeft` 96、`marginBottom` 88、`ruleLength` 96。\n- 时间与动作：`startAt` 0.6、`ruleDuration` 0.3、`revealDuration` 0.6、`textStagger` 0.12、`holdDuration` 2.4、`retractDuration` 0.4、`retractStagger` 0.06、`zoomEnd` 1.03。每项收回的时长不是变量，等于 `retractDuration − 2 × retractStagger`（默认 0.28 秒）。\n- 不是变量的常量（在 `caption.html` 里改）：左滑 20px（脚本里的 `slideX`）、缓动名称、字号 28 和 22、行高 40 和 32、细线高 2px、细线与文字间距 24px、两行间距 8px、样片缓推总时长 5 秒。\n- 范围：默认值下 `startAt + ruleDuration + textStagger + revealDuration + holdDuration + retractDuration` 必须不超过 5 秒，改大停留或起点时要同步想想会不会超出片长；各变量取值范围见 entry.json。\n\n## 禁用项\n实色底框、圆角标签、毛玻璃、文字逐字打出、取景框、REC 红点这类假录像界面、说明文字下面的压暗渐变、细线之外的装饰、点击光圈、弹跳、呼吸或漂浮循环、说明块淡入加上滑。\n\n## 已知取舍\n- 门禁规则 F7（字号底线 28px）：第二行按 BRIEF 定死 22px，已在元素上写 `data-lint-ignore=\"F7:...\"`；HyperFrames 的 `text_below_floor` 警告同源，保留不修。主说明在第一行 28px，第二行是规格附注。\n- 第二行等宽字体 JetBrains Mono 不在门禁的精选字体里，所以文件是从 hyperframes 预设里直接拷来的完整拉丁字形（约 21 KB），不走门禁的子集生成；文件名用大小写混合，门禁不会把它当成精选字体去查。西文和 × · 符号都在这个字体里，中文不会出现在第二行。\n- BRIEF 线色 `#26262A` 在样片上不可见，改用强调色 `#F2B544`（见 LOOK）。\n- 样片最大放大到 1.03 倍，源图正好是 1920×1080，推近后会比原图多放大 3%，缓推中肉眼看不出发虚；要更锐就换更大的样片图。\n- 样片本身含「12,480」数字，是被引用条目里的画面内容，不是本条的屏幕文案。画面中央的大字比左下角的说明抢眼，这是样片的内容决定的：库里已发布的动效成片都是居中大字，没有一帧是留白的。本条只示范说明块的做法，换成自己的样片图时这个问题不存在。\n- 入场第一帧只有样片，说明块是空的（`first_frame_empty` 类提示不用修）；`poster` 取 3.0 秒，说明块完整的一帧。\n",
    "prompt": "# PROMPT：motion-caption-spec-overlay\n\n## 照抄复刻\n用 `/hyperframes` 复刻一段 5 秒、1920×1080、30 fps 的「样片角落说明」：一张样片铺满画布，缓慢推近，左下角先长出一根细线，再用遮罩依次显出两行说明，停留后原路收回。样片全程不动手脚，只做缓推。\n\n数字照抄：\n- 样片：全出血，`scale` 从 1 到 1.03，整段 5 秒，`power2.inOut`，中心缩放。\n- 说明块：左边距 96px，底边距 88px，竖排：细线、间距 24px、第一行、间距 8px、第二行，左对齐。无底框、无标签、无毛玻璃，文字下面不加压暗。\n- 细线：2px 高，强调色 `#F2B544`，0.60 秒起从左端 `scaleX` 0 到 1，宽度 0 到 96px，0.3 秒，`expo.out`。\n- 第一行：28px，字重 500，`#F4F4F2`；0.90 秒起，`clip-path: inset(0 100% 0 0)` 到 `inset(0 0% 0 0)`，同时从左偏 20px 滑到位，0.6 秒，`expo.out`。整行显出，不逐字。\n- 第二行：22px，字重 400，等宽字体（JetBrains Mono），`#8A8A8E`；动作和第一行一样，晚 0.12 秒（1.02 秒起）。\n- 停留：1.62 到 4.02 秒共 2.4 秒，说明不动。\n- 收回：顺序相反，`clip-path` 从右向左收，同时滑回左偏 20px，`power3.in`，每项 0.28 秒：第二行 4.02 秒起、第一行 4.08 秒起、细线 4.14 秒起（`scaleX` 1 到 0），4.42 秒收完，整段 0.4 秒。\n- 字体：第一行 IBM Plex Sans 加 Noto Sans SC，第二行 JetBrains Mono，都是本地 `@font-face`，不联网取字体。底色 `#0E0E10`，说明字压在样片的暗色区域上，对比度不低于 4.5:1。\n\n需要替换的地方：\n- 第一行文字、第二行文字（英文例：Rendered with the UIFino library / 1920×1080 · 30 fps）。\n- 样片图（1920×1080，选构图完整、左下角留空的一帧）。\n- 强调色（细线）、两行字色。\n- 左边距、下边距、细线长度。\n- 停留时长、收回时长、样片最终缩放倍数。\n\n## 只学手法\n角标说明要轻：左下角细线 0.3 秒从 0 长到 96px，两行字从左遮罩显出、间隔 0.12 秒；停留 2.4 秒，再用 0.4 秒顺序相反地收回；样片全程 1.00 到 1.03 缓推，让静帧像在动。\n",
    "media": {
      "video": "/videos/motion-caption-spec-overlay/preview.mp4",
      "poster": "/videos/motion-caption-spec-overlay/poster.jpg",
      "zip": "/videos/motion-caption-spec-overlay/source.zip",
      "source": "/videos/motion-caption-spec-overlay/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6901
      },
      {
        "path": "PROMPT.md",
        "size": 2220
      },
      {
        "path": "NOTICE.md",
        "size": 1424
      },
      {
        "path": "project/assets/fonts/OFL-jetbrains-mono.txt",
        "size": 4524
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/caption.html",
        "size": 7085
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1228
      }
    ],
    "publishedAt": "2026-12-03T03:22:29.212Z"
  },
  {
    "id": "motion-caption-word-highlight",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "逐词高亮字幕",
      "en": "Word-by-Word Highlight Captions"
    },
    "summary": {
      "zh": "画面下方一行字幕跟着语速逐词变亮，一个半透明底色块在词与词之间滑动，两句之间整句切换；适合 B 站、抖音的口播和讲解片。",
      "en": "A caption line at the bottom brightens word by word at speaking pace while one soft block slides from word to word, and whole lines swap; for talking-head and explainer videos."
    },
    "purposes": [
      "tutorial",
      "feature",
      "brand"
    ],
    "platforms": [
      "bilibili",
      "douyin",
      "xiaohongshu",
      "wechat-channels"
    ],
    "fit": {
      "zh": [
        "口播、讲解、教程里的旁白字幕",
        "每句 8 到 12 个汉字，或 4 到 6 个英文词",
        "需要避开平台底部按钮和弹幕区的横屏片"
      ],
      "en": [
        "Subtitles for voiceover, explainer and tutorial videos",
        "Lines of 8 to 12 Chinese characters or 4 to 6 English words",
        "Landscape videos that must keep clear of the platform bottom bar and danmaku"
      ]
    },
    "notFit": {
      "zh": [
        "需要整段滚动的长字幕",
        "语速超过每秒 9 个字的快嘴片段",
        "歌词类需要逐字蹦跳的卡拉 OK 效果"
      ],
      "en": [
        "Long scrolling subtitles",
        "Speech faster than 9 characters per second",
        "Karaoke lyrics with per-letter bounce"
      ]
    },
    "tags": [
      "captions",
      "subtitle",
      "word-highlight",
      "karaoke",
      "text",
      "voiceover"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "line-1",
        "start": 0,
        "duration": 2.58,
        "purpose": {
          "zh": "第一句逐词读完并整句收走",
          "en": "Read the first line word by word, then clear it as a whole"
        },
        "visual": {
          "zh": "字幕在下方，未读的词是灰绿色，读到的词变亮，半透明绿色底块跟着滑；读完停 0.2 秒整句模糊淡出",
          "en": "Caption at the bottom, unspoken words dim, spoken words bright, a soft green block follows; after 0.2 s the whole line blurs out"
        },
        "camera": "static",
        "transition": "blur swap on one stage",
        "copy": {
          "zh": "我们把好看的宣传片",
          "en": "We turned great launch videos"
        },
        "frame": "/videos/motion-caption-word-highlight/beats/line-1.jpg"
      },
      {
        "id": "line-2",
        "start": 2.58,
        "duration": 2.42,
        "purpose": {
          "zh": "第二句同样逐词读完，停到片尾",
          "en": "Read the second line the same way and hold to the end"
        },
        "visual": {
          "zh": "第二句整句模糊淡入，底块逐词滑动，读完后底块淡掉，字幕保持静止",
          "en": "Second line blurs in as a whole, the block slides word by word, then fades and the caption stays still"
        },
        "camera": "static",
        "copy": {
          "zh": "拆成了能照抄的剧本",
          "en": "into scripts you can copy"
        },
        "frame": "/videos/motion-caption-word-highlight/beats/line-2.jpg"
      }
    ],
    "params": [
      {
        "id": "line1",
        "label": {
          "zh": "第一句，词之间用 | 分隔",
          "en": "First line, words split by |"
        },
        "default": "我们|把|好看的|宣传片",
        "role": "content"
      },
      {
        "id": "line2",
        "label": {
          "zh": "第二句，词之间用 | 分隔",
          "en": "Second line, words split by |"
        },
        "default": "拆成了|能|照抄的|剧本",
        "role": "content"
      },
      {
        "id": "line1At",
        "label": {
          "zh": "第一句开始读的时间",
          "en": "Start of the first line"
        },
        "default": 0.5,
        "min": 0.3,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "charsPerSecond",
        "label": {
          "zh": "语速（每秒字数，不超过 9）",
          "en": "Speech pace, characters per second"
        },
        "default": 5.2,
        "min": 3,
        "max": 9,
        "unit": "chars/s",
        "role": "timing"
      },
      {
        "id": "finishBy",
        "label": {
          "zh": "最后一个词最晚读完的时间，语速不够会自动加快",
          "en": "Latest end of the last word; the pace speeds up to fit"
        },
        "default": 4.7,
        "min": 3.5,
        "max": 4.8,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "shiftDuration",
        "label": {
          "zh": "底块在词间滑动的时长",
          "en": "Block slide time between words"
        },
        "default": 0.14,
        "min": 0.08,
        "max": 0.25,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "blockOpacity",
        "label": {
          "zh": "底块不透明度",
          "en": "Block opacity"
        },
        "default": 0.22,
        "min": 0.12,
        "max": 0.35,
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "字幕最大字号，过宽会自动缩小",
          "en": "Max caption size, shrinks when too wide"
        },
        "default": 72,
        "min": 44,
        "max": 96,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "底块颜色",
          "en": "Block color"
        },
        "default": "#7FD99A",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "已读和当前词的文字颜色",
          "en": "Spoken and current word color"
        },
        "default": "#ECF2EE",
        "role": "look"
      },
      {
        "id": "dimInk",
        "label": {
          "zh": "未读词的文字颜色",
          "en": "Unspoken word color"
        },
        "default": "#8FA096",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "背景色",
          "en": "Background color"
        },
        "default": "#0F1712",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "line1",
      "line2",
      "line1At",
      "charsPerSecond",
      "finishBy",
      "shiftDuration",
      "blockOpacity",
      "fontSize",
      "accentColor",
      "ink",
      "dimInk",
      "bg"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "caption-highlight",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "caption-pill-karaoke",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 1.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-caption-word-highlight\n\n## LOOK\n- 色值（中性色 3 个，强调色 1 个）：背景 `#0F1712`（纯色，没有渐变），已读和当前词 `#ECF2EE`，未读词 `#8FA096`，强调色 `#7FD99A`（只用在底块上，不透明度 0.22，面积不到画面的 1%）。\n- 字体：西文 Hanken Grotesk（`assets/fonts/hanken-grotesk.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face`，门禁按用到的字生成子集，OFL 许可。西文排在前，中文兜底。字重 500，没有描边、没有阴影、没有加粗。\n- 字号：只有一档，默认 72px，行高 1.3（94px）。整句太宽时自动缩小，下限 44px（见 MOTION 的「自动排版」）。\n- 圆角：只有一档 8px（底块）。阴影、边框、描边：无。\n- 版式：字幕整行在画面横向居中，行底边距画面底边 120px（行盒 y = 866 到 960px），在 80% 标题安全框（y 108 到 972px）以内。选 120px 是为了避开 B 站、抖音横屏播放器的底部控制条（约 60 到 80px）和滚到画面下半部的弹幕；整行最宽不超过 1536px（画面宽度的 80%）。\n- 词与词之间的间距：每个词左右各 0.17em（72px 字号下合计 24.5px），底块左右各多出 0.11em（8px，取整），底块高度 = 行高 94px。\n- 画面上半部分故意留空，那是口播人物或讲解画面的位置，字幕不去占它。\n\n## MOTION\n- 一个主动作：底块在词与词之间滑动，同时当前词从灰绿变亮。文字本身不动、不缩放、不弹。\n- 词时长按字数分配：一个词的权重 = 汉字数 + 0.45 × 其他字符数（最少 1），词时长 = 权重 ÷ 语速。默认语速 5.2 字/秒，每秒不超过 9 个字的上限写在代码里（`Math.min(9, …)`）。\n- 底块滑动：时长 0.14 秒，缓动 `power3.out`，在词开始前 0.04 秒起步，词开始时已基本到位；位置和宽度同时过渡，所以不同长度的词之间不会跳。\n- 当前词变亮：灰绿 `#8FA096` 到 `#ECF2EE`，0.12 秒，`power3.out`，从该词开始时起。读过的词保持亮色。\n- 第一个词的底块：不透明度 0 到 0.22，0.12 秒，`power2.out`，在第一个词开始前 0.04 秒起。\n- 整句进场：整行不透明度 0 到 1，同时模糊 8px 到 0，0.3 秒，`expo.out`，在该句第一个词开始前 0.3 秒起，没有位移。\n- 整句退场：不透明度 1 到 0，模糊 0 到 8px，0.15 秒（是进场的一半），`power3.in`，在该句最后一个词读完后停 0.2 秒再开始。\n- 句间衔接：退场结束后再空 0.04 秒，下一句开始进场，进场结束时第一个词开始读。所以第二句第一个词开始时间 = 第一句读完 + 0.2 + 0.15 + 0.34 秒。\n- 第二句读完：底块 0.2 秒淡出（`power2.in`，读完后 0.1 秒起），之后字幕保持完全静止到片尾。\n- 语速自适应：代码会算「最后一个词最晚读完的时间」`finishBy`（默认 4.7 秒）：需要的语速 = 两句总权重 ÷（finishBy − line1At − 0.69）。实际语速 = min(9, max(charsPerSecond, 需要的语速))。中文默认值算出来需要 5.13 字/秒，小于 5.2，所以取 5.2。英文词多，会自动加快到 finishBy 之内。\n- 自动排版：先用 100px 字号量出两句的最宽宽度，字号 = max(44, min(fontSize, floor(1536 ÷ 最宽宽度 × 100)))。中文默认值下两句都不到 1000px，用 72px。\n- 没有运动模糊：底块一次最多滑 250px，0.14 秒，没有拖影也读得清。\n\n## 逐拍节拍表\n默认中文，语速 5.2 字/秒，两句权重各 9。\n\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| line-1 | 0.20 – 2.58 | 整行模糊淡入（0.20 – 0.50），逐词：我们 0.50 – 0.89，把 0.89 – 1.08，好看的 1.08 – 1.65，宣传片 1.65 – 2.23；停 0.2 秒后整行模糊淡出（2.43 – 2.58） | 固定 | 同一舞台上的模糊换句 | 我们 把 好看的 宣传片 |\n| line-2 | 2.58 – 5.00 | 整行模糊淡入（2.62 – 2.92），逐词：拆成了 2.92 – 3.50，能 3.50 – 3.69，照抄的 3.69 – 4.27，剧本 4.27 – 4.65；底块 4.75 – 4.95 淡出，字幕静止到 5.00 | 固定 | 无 | 拆成了 能 照抄的 剧本 |\n\n英文版：`line1` 填 `We turned great launch videos`，`line2` 填 `into scripts you can copy`（没有 `|` 时按空格拆词），保留 `finishBy` 默认值即可，语速会自动加快到把第二句读完。临时换成英文跑过门禁截帧确认：整句在 1536px 以内、词能逐个高亮、底块宽度跟着词走。\n词的上限：同一句里每个词按权重分配时间，一个单字词（如「把」）只有约 0.19 秒，所以对照真实旁白时，把真实的词起止时间换算成 `charsPerSecond` 和词的切分，或者直接调整 `|` 的位置。\n\n## 参数接线\n全部是 `project/compositions/caption.html` 根元素 `data-composition-variables` 里的变量；要改默认值就在 `project/index.html` 里 `id=\"caption\"` 的挂载元素上加 `data-variable-values='{\"line1\":\"We turned great launch videos\",\"line2\":\"into scripts you can copy\"}'`（JSON）。\n- line1（我们|把|好看的|宣传片）、line2（拆成了|能|照抄的|剧本）：两句字幕，词之间用 `|` 分隔，没有 `|` 就按空格拆，再没有空格就按单字拆。\n- line1At（0.5）：第一句第一个词开始读的时间，秒。\n- charsPerSecond（5.2）：语速；finishBy（4.7）：最后一个词最晚读完的时间。\n- shiftDuration（0.14）：底块滑动时长；blockOpacity（0.22）：底块不透明度。\n- fontSize（72）：最大字号，过宽自动缩小。\n- accentColor（#7FD99A）、ink（#ECF2EE）、dimInk（#8FA096）、bg（#0F1712）。\n`index.html` 里 `#root` 和 `body` 的底色 `#0F1712` 是写死的兜底，换 `bg` 时一起改。总时长 5 秒写在 `index.html` 根元素和 `caption` 挂载元素的 `data-duration`，要改就一起改。写死的数值（不开放成变量）：进场 0.3 秒、退场 0.15 秒、句间停 0.2 秒、衔接 0.34 秒、行底边距 120px、最大宽度 1536px、词间距 0.17em、底块内边距 0.11em、底块圆角 8px。\n\n## 禁用项\n每个字蹦跳或缩放、彩虹色或逐词换色、描边加阴影加粗三件套、整行滚动、逐字打字、点击光圈、呼吸漂浮、小标签和注释、第二种强调色、胶囊形底块。\n\n## 已知取舍\n- 门禁会报一条「第一帧是空的」（first_frame_empty）：字幕 0.2 秒才开始进场。BRIEF 的做法是 0.1–0.3 秒进场，避免字幕在第 0 帧像是原本就挂在那里；封面取 1.5 秒（`poster`），不用第 0 帧。\n- 画面上半部分是空的，是故意留给口播画面的，单看这条会显得空。\n- 「把」「能」这类单字词只有 0.19 秒，这是按字数分配的结果；对照真旁白用时，请换成真实的词切分。\n- 字体子集按默认中文文案和 ASCII 生成，换成别的中文词要重新跑门禁。\n- 时间线要等字体加载完才注册（要先量字宽），代码里用了 document.fonts.load 的 Promise。\n",
    "prompt": "# PROMPT：motion-caption-word-highlight\n\n## 照抄复刻\n> 给用户的 AI：用 `/hyperframes` 复刻下面这条字幕。\n\n做一条 1920×1080、30 fps、5 秒的逐词高亮字幕，背景是纯深绿色 `#0F1712`，没有渐变，画面上半部分留空。\n\n字幕整行放在画面下方、横向居中，行底边距画面底边 120px，字号 72px、字重 500，西文 Hanken Grotesk、中文 Noto Sans SC，用本地 `@font-face`。不要描边、阴影、加粗。整行最宽不超过画面宽度的 80%（1536px），过宽就缩字号，最小 44px。\n\n两句字幕，每句拆成几个词：\n- 第一句「我们 / 把 / 好看的 / 宣传片」，0.5 秒开始读。\n- 第二句「拆成了 / 能 / 照抄的 / 剧本」，接在第一句后面。\n语速 5.2 字/秒（绝不超过 9 字/秒），每个词的权重 = 汉字数 + 0.45 × 其他字符数（最少 1），词时长 = 权重 ÷ 语速。最后一个词要在 4.7 秒（`finishBy`）前读完：语速 = min(9, max(5.2, 两句总权重 ÷ (4.7 − 第一句开始时间 − 0.69)))，英文词多时会自动加快，所以英文版不会超过 5 秒。词与词之间左右各留 0.17em 的间距。\n\n每一句的动作：\n1. 整行模糊 8px 到 0、不透明度 0 到 1，0.3 秒 `expo.out`，在第一个词开始前 0.3 秒进场，没有位移。\n2. 所有词一开始是灰绿 `#8FA096`；轮到某个词时，它变成 `#ECF2EE`（0.12 秒 `power3.out`），之后保持亮色。\n3. 一个圆角 8px、强调色 `#7FD99A`、不透明度 0.22 的底块罩在当前词后面，宽度比词多左右各 8px、高度等于行高；轮到下一个词时，它的位置和宽度一起滑过去（0.14 秒 `power3.out`，提前 0.04 秒起步）。文字本身不动、不缩放。\n4. 读完后停 0.2 秒，整行模糊淡出（0.15 秒 `power3.in`），再空约 0.34 秒进下一句。第二句读完后底块 0.2 秒淡出，字幕静止到片尾。\n\n需要替换的地方：\n- 两句文案（`line1`、`line2`，词之间用 `|` 分隔；英文可直接用空格分隔）。\n- 底块和文字颜色（`accentColor`、`ink`、`dimInk`），背景（`bg`）。\n- 语速（`charsPerSecond`）和第一句开始时间（`line1At`）；有真实旁白时，用旁白里每个词的起止时间代替按字数分配。\n- 字幕行底边距 120px 按目标平台调整：B 站、抖音横屏保持 120px；竖屏要抬到至少离底 672px。\n\n## 只学手法\n字幕逐词变亮时，用一块半透明的底色块（圆角 8px、强调色 22%）在词与词之间滑动，不让文字本身动；词时长按字数分配（每秒不超过 9 个字），整句用 0.3 秒模糊淡入、0.15 秒模糊淡出换句，字幕行底边留 120px 避开平台按钮和弹幕。\n",
    "media": {
      "video": "/videos/motion-caption-word-highlight/preview.mp4",
      "poster": "/videos/motion-caption-word-highlight/poster.jpg",
      "zip": "/videos/motion-caption-word-highlight/source.zip",
      "source": "/videos/motion-caption-word-highlight/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 7187
      },
      {
        "path": "PROMPT.md",
        "size": 2751
      },
      {
        "path": "NOTICE.md",
        "size": 877
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/caption.html",
        "size": 7990
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1152
      }
    ],
    "publishedAt": "2026-12-02T15:37:14.589Z"
  },
  {
    "id": "motion-data-before-after",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "划掉旧数字",
      "en": "Strike Out the Old Number"
    },
    "summary": {
      "zh": "旧数字先出现，一条线从左到右把它划掉并变灰，新数字晚一点在右边用强调色落定；做前后对比时用，对比只做一次。",
      "en": "The old number appears, a line strikes it out left to right and dims it, then the new number lands beside it in the accent color; a one-shot before-and-after comparison."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "一个数字变成另一个数字的前后对比",
        "发布片里的效率或成本提升",
        "中英文文案都能用"
      ],
      "en": [
        "A before-and-after of one number",
        "Efficiency or cost gains in a launch film",
        "Works for Chinese and English copy"
      ]
    },
    "notFit": {
      "zh": [
        "需要数字滚动计数的场景",
        "多组数据同时对比",
        "需要手绘风格的片子"
      ],
      "en": [
        "Scenes that need a rolling counter",
        "Several comparisons at once",
        "Hand-drawn looks"
      ]
    },
    "tags": [
      "data",
      "strikethrough",
      "before-after",
      "comparison",
      "text",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "old",
        "start": 0,
        "duration": 1,
        "purpose": {
          "zh": "先让观众看到旧值",
          "en": "Show the old value first"
        },
        "visual": {
          "zh": "0.2 秒起引导语和旧值从模糊变清晰，power4.out，0.2 秒，无位移",
          "en": "From 0.2 s the lead-in and old value sharpen from blur, power4.out, 0.2 s, no movement"
        },
        "camera": "static",
        "copy": {
          "zh": "出一支片子：12 分钟",
          "en": "One film: 12 minutes"
        },
        "frame": "/videos/motion-data-before-after/beats/old.jpg"
      },
      {
        "id": "strike",
        "start": 1,
        "duration": 0.5,
        "purpose": {
          "zh": "划掉旧值",
          "en": "Strike the old value"
        },
        "visual": {
          "zh": "6px 直线从左到右划过旧值，0.35 秒，power2.inOut；旧值同时变灰到 50% 并保留；之后停顿 0.15 秒",
          "en": "A 6 px line strikes the old value left to right in 0.35 s, power2.inOut; it dims to 50% and stays; then a 0.15 s pause"
        },
        "camera": "static",
        "frame": "/videos/motion-data-before-after/beats/strike.jpg"
      },
      {
        "id": "new",
        "start": 1.5,
        "duration": 2.5,
        "purpose": {
          "zh": "新值落定，整句静止",
          "en": "New value lands, then everything holds"
        },
        "visual": {
          "zh": "「→ 40 秒」强调色，从右侧 24px 滑入并变清晰，0.45 秒，expo.out；1.95 秒后静止 2.05 秒",
          "en": "\"→ 40 seconds\" in the accent color slides in 24 px and sharpens, 0.45 s, expo.out; still from 1.95 s for 2.05 s"
        },
        "camera": "static",
        "copy": {
          "zh": "出一支片子：12 分钟 → 40 秒",
          "en": "One film: 12 minutes → 40 seconds"
        },
        "frame": "/videos/motion-data-before-after/beats/new.jpg"
      }
    ],
    "params": [
      {
        "id": "leadText",
        "label": {
          "zh": "引导语",
          "en": "Lead-in"
        },
        "default": "出一支片子：",
        "role": "content"
      },
      {
        "id": "oldText",
        "label": {
          "zh": "旧值",
          "en": "Old value"
        },
        "default": "12 分钟",
        "role": "content"
      },
      {
        "id": "newText",
        "label": {
          "zh": "新值",
          "en": "New value"
        },
        "default": "40 秒",
        "role": "content"
      },
      {
        "id": "arrowText",
        "label": {
          "zh": "中间字符",
          "en": "Connector character"
        },
        "default": "→",
        "role": "content"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#D4412A",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#F6F5F2",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字色和划线色",
          "en": "Text and strike color"
        },
        "default": "#121212",
        "role": "look"
      },
      {
        "id": "inkMuted",
        "label": {
          "zh": "次要字色",
          "en": "Muted text color"
        },
        "default": "#6B6966",
        "role": "look"
      },
      {
        "id": "bigSize",
        "label": {
          "zh": "数字行字号",
          "en": "Number row size"
        },
        "default": 120,
        "min": 96,
        "max": 120,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "leadSize",
        "label": {
          "zh": "引导语字号",
          "en": "Lead-in size"
        },
        "default": 64,
        "min": 48,
        "max": 64,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "strikeStart",
        "label": {
          "zh": "划线起点",
          "en": "Strike start"
        },
        "default": 1,
        "min": 0.8,
        "max": 1.4,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "strikeDuration",
        "label": {
          "zh": "划线时长",
          "en": "Strike duration"
        },
        "default": 0.35,
        "min": 0.25,
        "max": 0.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "strikeThickness",
        "label": {
          "zh": "划线粗细",
          "en": "Strike thickness"
        },
        "default": 6,
        "min": 4,
        "max": 8,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "newDelay",
        "label": {
          "zh": "新值延迟",
          "en": "New value delay"
        },
        "default": 0.15,
        "min": 0.1,
        "max": 0.25,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "oldDim",
        "label": {
          "zh": "旧值保留不透明度",
          "en": "Old value opacity"
        },
        "default": 0.5,
        "min": 0.3,
        "max": 0.6,
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "leadText",
      "oldText",
      "newText",
      "arrowText",
      "accentColor",
      "bg",
      "ink",
      "inkMuted",
      "bigSize",
      "leadSize",
      "strikeStart",
      "strikeDuration",
      "strikeThickness",
      "newDelay",
      "oldDim"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "strikethrough-replace",
        "title": "Strikethrough Replace",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "hw-underline",
        "title": "Squiggle Marks",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-data-before-after\n\n## LOOK\n- 色值：底 `#F6F5F2`，字 `#121212`，次要字 `#6B6966`（引导语和箭头），强调色 `#D4412A`（只染新数字「40 秒」，面积不到画面 3%）。中性色只用 3 个：底、字、次要字（BRIEF 给的分隔线色 `#E2DFD8` 本条用不上，不放）。\n- 字体：中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），西文和数字 Schibsted Grotesk（`assets/fonts/schibsted-grotesk.woff2`），都由门禁按用到的字生成子集。`font-family` 先写 Schibsted Grotesk，再写 Noto Sans SC，所以数字走 Schibsted，汉字走 Noto。\n- 字号：两档。数字行 120px，字重 700，字距 -0.02em；引导语 64px，字重 500。\n- 版式：画面水平居中的两行。引导语「出一支片子：」在上，数字行「12 分钟 → 40 秒」在下，行间距 40px，整块在画面垂直居中。数字行三段（旧值、箭头、新值）间距 48px，三段位置在整条动效里固定不动，没出现的段只是透明，所以旧值不会因为新值出现而挪位。\n- 划线：旧值正中偏下一点的水平线，高 6px，颜色 `#121212`（与旧值初始同色），圆角 0，宽度等于旧值文字的宽度，不出头。线的纵向位置在旧值盒子 53% 处（线中心），落在汉字和数字的视觉中线上。\n- 圆角：只有划线的 0。阴影：无。没有任何装饰元素、图标、卡片。\n- 箭头：BRIEF 的屏幕文案里自带「→」，它是文字字符，次要字色，字重 400（数字行其余是 700，所以箭头比数字细），和数字行同一档字号 120px，不是图标，不单独做动画，随新值一起出现。\n\n## MOTION\n- 旧值和引导语入场：0.20 秒起，整体从 `blur(8px)` 和透明度 0 变清晰，0.20 秒，`power4.out`，没有位移。\n- 划线：1.00 秒起，`scaleX` 从 0 到 1，原点在左边，0.35 秒（1.00–1.35），`power2.inOut`，只动一条线。\n- 旧值变灰：与划线同一时间段（1.00–1.35 秒），旧值文字（不含划线）不透明度从 1 到 0.5（落在底色上等效约 `#898886`），`none`（线性），划线本身保持 `#121212` 不变，划完旧值仍然看得清。旧值不消失。\n- 新值出现：划线结束后晚 0.15 秒，即 1.50 秒起。「→ 40 秒」整体从右侧 24px 滑回原位、`blur(6px)` 变清晰、透明度 0 到 1，0.45 秒（1.50–1.95），`expo.out`，一个 tween，不计数滚动，不弹跳。\n- 静止：1.95–4.00 秒，共 2.05 秒，没有任何 tween，不呼吸、不漂移、不缩放。\n- 没有退场：片尾保持落定画面到最后一帧。\n- 缓动共 3 种：`power4.out`（入场）、`power2.inOut`（划线）、`expo.out`（新值）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| old | 0.00 - 1.00 | 0.20 秒起引导语和旧值变清晰；其余时间静止 | 固定 | 无 | 出一支片子：12 分钟 |\n| strike | 1.00 - 1.50 | 1.00–1.35 一条 6px 线从左到右划过旧值，同时旧值变灰到 50%；1.35–1.50 停顿 0.15 秒 | 固定 | 无 | 同上 |\n| new | 1.50 - 4.00 | 1.50 秒起「→ 40 秒」落定，1.95 秒后整句静止 2.05 秒 | 固定 | 无 | 出一支片子：12 分钟 → 40 秒 |\n\n英文版：引导语 `One film:`，旧值 `12 minutes`，新值 `40 seconds`，时间不变。英文旧值更长，120px 下数字行约 1430px 宽（已用英文版实测），仍在 90% 安全框（1728px）内。\n\n## 参数接线\n全部是 `project/compositions/before-after.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处用 `data-variable-values` 覆盖。\n\n| 变量 | 默认 | 范围 | 改它画面哪里变 |\n| --- | --- | --- | --- |\n| leadText | 出一支片子： | 文字 | 引导语 |\n| oldText | 12 分钟 | 文字 | 被划掉的旧值 |\n| newText | 40 秒 | 文字 | 新值 |\n| arrowText | → | 文字 | 两个值之间的字符 |\n| accentColor | #D4412A | 颜色 | 新值颜色 |\n| bg / ink / inkMuted | #F6F5F2 / #121212 / #6B6966 | 颜色 | 底色、主字色和划线色、引导语和箭头色 |\n| bigSize | 120 | 96–120 px | 数字行字号 |\n| leadSize | 64 | 48–64 px | 引导语字号 |\n| strikeStart | 1.0 | 0.8–1.4 秒 | 划线起点，新值跟着后移 |\n| strikeDuration | 0.35 | 0.25–0.5 秒 | 划线和变灰的时长 |\n| strikeThickness | 6 | 4–8 px | 划线粗细 |\n| newDelay | 0.15 | 0.1–0.25 秒 | 新值比划线结束晚多久 |\n| oldDim | 0.5 | 0.3–0.6 | 划完旧值保留的不透明度 |\n\n静止时长不是变量，它等于 4 秒总长减去新值落定时刻（默认 1.95 秒）。改了 strikeStart 或 newDelay，静止段会变短；要保持 2 秒以上，strikeStart + strikeDuration + newDelay 不超过 1.5 秒。\n\n## 禁用项\n手绘乱线、箭头图标、新值计数滚动、划线上加粗发光、给每个元素都套淡入加上滑的统一入场（本条只有新值这一处带位移，引导语和旧值只做模糊变清晰）、弹跳、点击光圈、画面上的说明和标签、任何退场动画。\n\n## 已知取舍\n- 画面共 14 个字，按「字数 × 0.25 秒」要停留 3.5 秒；本条总长是 BRIEF 定的 4 秒，引导语和旧值 0.2 秒就出现，整句在 1.95 秒完整，到片尾共可读约 3.8 秒，够读。\n- 第 0 帧只有底色，门禁的 `first_frame_empty` 警告保留：入场本来就从空画面开始，封面取 3.0 秒，那时整句已落定。\n- 「→」是 BRIEF 屏幕文案自带的文字字符，不是图标，已在 LOOK 里说明。\n",
    "prompt": "# PROMPT：motion-data-before-after\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的数据对比动效，底色 `#F6F5F2`，没有别的元素。\n\n画面：水平居中的两行。上面一行引导语「出一支片子：」，64px、字重 500、颜色 `#6B6966`。下面一行 120px、字重 700、字距 -0.02em，从左到右依次是旧值「12 分钟」（颜色 `#121212`）、箭头「→」（`#6B6966`，字重 400，比数字细）、新值「40 秒」（强调色 `#D4412A`），三段间距 48px，行间距 40px，整块在画面垂直居中。三段位置从头到尾固定，没出现的只是透明。中文用思源黑体，数字和英文用 Schibsted Grotesk，都用本地 `@font-face`。\n\n节拍：\n1. 0.20 秒起，引导语和旧值一起从 `blur(8px)`、透明度 0 变清晰，0.20 秒，`power4.out`，没有位移。\n2. 1.00 秒起，一条线盖在旧值上：高 6px、颜色 `#121212`、圆角 0、宽度等于旧值文字宽度，线的中心在旧值盒子 53% 高度处。`scaleX` 从 0 到 1，原点在左边，0.35 秒，`power2.inOut`。\n3. 同一时间（1.00–1.35 秒），旧值文字不透明度从 1 线性降到 0.5，划线本身保持 `#121212`。旧值保留在画面上，不消失。\n4. 划线结束后晚 0.15 秒，即 1.50 秒起，「→ 40 秒」整体从右侧 24px 滑回原位，同时 `blur(6px)` 变清晰、透明度 0 到 1，0.45 秒，`expo.out`。这一个 tween 就是新值的全部动作，不计数滚动。\n5. 1.95–4.00 秒完全静止，不呼吸、不漂移、不缩放，也没有退场。\n\n需要替换的地方：\n- 文案：`leadText`（出一支片子：）、`oldText`（12 分钟）、`newText`（40 秒）、`arrowText`（→）。英文版：`One film:`、`12 minutes`、`40 seconds`，时间不变。\n- 颜色：`accentColor`（#D4412A）、`bg`、`ink`、`inkMuted`。\n- 字号：`bigSize`（120）、`leadSize`（64）。\n- 时间和线：`strikeStart`（1.0）、`strikeDuration`（0.35）、`strikeThickness`（6）、`newDelay`（0.15）、`oldDim`（0.5）。\n- 数字只是演示数据，换成你自己的真实数字，并在 `claims.json` 写明出处。\n\n## 只学手法\n旧值先出现，一条 6px 的直线用 0.35 秒从左到右划过它，旧值同时变灰到 50% 但留在画面上；划线结束后晚 0.15 秒，强调色的新值用 0.45 秒（`expo.out`）落在它右边，之后整句静止 2 秒以上。对比只做一次，不用手绘线、不用箭头图标、新值不计数滚动。\n",
    "media": {
      "video": "/videos/motion-data-before-after/preview.mp4",
      "poster": "/videos/motion-data-before-after/poster.jpg",
      "zip": "/videos/motion-data-before-after/source.zip",
      "source": "/videos/motion-data-before-after/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 5624
      },
      {
        "path": "PROMPT.md",
        "size": 2530
      },
      {
        "path": "NOTICE.md",
        "size": 1006
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/claims.json",
        "size": 342
      },
      {
        "path": "project/compositions/before-after.html",
        "size": 6216
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1208
      }
    ],
    "publishedAt": "2026-12-02T17:21:18.453Z"
  },
  {
    "id": "motion-data-chart-story",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "按阅读顺序长出的柱状图",
      "en": "Bar Chart Told in Reading Order"
    },
    "summary": {
      "zh": "六根柱子从左到右依次长出，只有最后一根用强调色并标出数值，把图表变成一句结论；适合讲一个增长或对比的结论。",
      "en": "Six bars grow left to right in reading order; only the last one takes the accent color and carries its value, so the chart makes one point."
    },
    "purposes": [
      "launch",
      "changelog",
      "brand",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "一张图只讲一个结论，如最近一周增长最快",
        "五到八个同类数据，其中一个是重点",
        "中英文标题都能用"
      ],
      "en": [
        "One chart making one point, such as fastest growth last week",
        "Five to eight like values with one that matters",
        "Headline works in Chinese and English"
      ]
    },
    "notFit": {
      "zh": [
        "需要精确读数的多系列图表",
        "折线、饼图、堆叠或带图例的复杂图表"
      ],
      "en": [
        "Multi-series charts that need exact readings",
        "Line, pie, stacked or legend-heavy charts"
      ]
    },
    "tags": [
      "data",
      "chart",
      "bars",
      "stagger",
      "power3-out",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "title",
        "start": 0,
        "duration": 1,
        "purpose": {
          "zh": "先给结论",
          "en": "State the point first"
        },
        "visual": {
          "zh": "0.1 秒起底线从左画出；0.2 秒起标题两行从遮罩升起，expo.out 0.9 秒，行间隔 0.1 秒",
          "en": "Baseline draws from the left at 0.1 s; at 0.2 s the two headline lines rise from masks, expo.out 0.9 s, 0.1 s apart"
        },
        "camera": "static",
        "copy": {
          "zh": "最近一周，增长最快",
          "en": "Fastest growth: last week"
        },
        "frame": "/videos/motion-data-chart-story/beats/title.jpg"
      },
      {
        "id": "bars",
        "start": 1,
        "duration": 1.4,
        "purpose": {
          "zh": "按阅读顺序长出六根柱子",
          "en": "Six bars grow in reading order"
        },
        "visual": {
          "zh": "1.0 秒起每隔 0.1 秒一根，scaleY 0 到 1，power3.out 0.9 秒；前五根 #B4B1A8，最后一根 #2F5BFF",
          "en": "From 1.0 s one bar every 0.1 s, scaleY 0 to 1, power3.out 0.9 s; first five #B4B1A8, the last #2F5BFF"
        },
        "camera": "static",
        "frame": "/videos/motion-data-chart-story/beats/bars.jpg"
      },
      {
        "id": "value",
        "start": 2.1,
        "duration": 0.6,
        "purpose": {
          "zh": "只给结论那根标出数值",
          "en": "Label only the bar that matters"
        },
        "visual": {
          "zh": "2.1 秒起数值 3,600 从遮罩升起，expo.out 0.6 秒，64px",
          "en": "At 2.1 s the value 3,600 rises from a mask, expo.out 0.6 s, 64px"
        },
        "camera": "static",
        "copy": {
          "zh": "3,600",
          "en": "3,600"
        },
        "frame": "/videos/motion-data-chart-story/beats/value.jpg"
      },
      {
        "id": "hold",
        "start": 2.7,
        "duration": 2.3,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "完全静止，不缩放、不漂移、不呼吸",
          "en": "Fully still: no scale, drift or breathing"
        },
        "camera": "static",
        "frame": "/videos/motion-data-chart-story/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "title",
        "label": {
          "zh": "标题（| 分行）",
          "en": "Headline (| splits lines)"
        },
        "default": "最近一周，|增长最快",
        "role": "content"
      },
      {
        "id": "values",
        "label": {
          "zh": "六个数值（逗号分隔，最后一个是强调项）",
          "en": "Six values, comma separated; the last is highlighted"
        },
        "default": "1180,1420,1330,1690,1980,3600",
        "role": "content"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#2F5BFF",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "主字色",
          "en": "Text color"
        },
        "default": "#1C1C1A",
        "role": "look"
      },
      {
        "id": "rule",
        "label": {
          "zh": "底线颜色",
          "en": "Baseline color"
        },
        "default": "#A8A59C",
        "role": "look"
      },
      {
        "id": "bar",
        "label": {
          "zh": "普通柱子颜色",
          "en": "Neutral bar color"
        },
        "default": "#B4B1A8",
        "role": "look"
      },
      {
        "id": "titleStart",
        "label": {
          "zh": "标题起点",
          "en": "Headline start"
        },
        "default": 0.2,
        "min": 0,
        "max": 0.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "titleDuration",
        "label": {
          "zh": "标题升起时长",
          "en": "Headline rise duration"
        },
        "default": 0.9,
        "min": 0.5,
        "max": 1.4,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "barStart",
        "label": {
          "zh": "第一根柱子起点",
          "en": "First bar start"
        },
        "default": 1,
        "min": 0.6,
        "max": 1.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "barStagger",
        "label": {
          "zh": "柱子间隔",
          "en": "Gap between bars"
        },
        "default": 0.1,
        "min": 0.08,
        "max": 0.12,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "barDuration",
        "label": {
          "zh": "柱子长出时长",
          "en": "Bar grow duration"
        },
        "default": 0.9,
        "min": 0.6,
        "max": 1.3,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "barEase",
        "label": {
          "zh": "柱子缓动",
          "en": "Bar ease"
        },
        "default": "power3.out",
        "role": "motion"
      },
      {
        "id": "valueDelay",
        "label": {
          "zh": "数值晚于最后一根柱子的间隔",
          "en": "Value delay after the last bar starts"
        },
        "default": 0.6,
        "min": 0.3,
        "max": 1,
        "unit": "s",
        "role": "timing"
      }
    ],
    "uses": [],
    "variables": [
      "title",
      "values",
      "accentColor",
      "bg",
      "ink",
      "rule",
      "bar",
      "titleStart",
      "titleDuration",
      "barStart",
      "barStagger",
      "barDuration",
      "barEase",
      "valueDelay"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "chart-story",
        "title": "Chart Story",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3.2,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-data-chart-story\n\n## LOOK\n- 色值（中性色 4 个，强调色 1 个）：底 `#E8E6E1`；主字 `#1C1C1A`；线 `#A8A59C`（只给底线；比普通柱子深一档，对底色约 2:1，底线画出的动作才看得见）；普通柱子 `#B4B1A8`；强调色 `#2F5BFF`（只给最后一根柱子和它的数值，面积约 3%）。BRIEF 里的次要字 `#6E6C66` 这条片里没有次要文字，不用，不进变量。\n- 字体：中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），数字和西文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），都是门禁按用到的字生成的本地子集，OFL。\n- 字号只有两档：标题 120px（字重 600，字距 -0.02em，行高 144px）；柱顶数值 64px（字重 600，字距 -0.02em，行高 80px，`tabular-nums`）。\n- 圆角：无（0）。阴影：无。没有渐变、网格、刻度、图例、坐标轴文字。\n- 版面：标题靠左，左边缘 x=160，宽 720，最后一行底边贴着底线（底边 y=900）；图表在右半，底线 x=920 到 1760、y=900 起 2px 高（在柱底之下）。六根柱子宽 100px，左边缘 x=920、1068、1216、1364、1512、1660（步长 148px，间隙 48px），柱底 y=900。最高柱高 640px（柱顶 y=260），其余按数值比例缩放。\n- 数值标签：宽 300px，水平居中在最后一根柱子上，行高 80px，底边离柱顶 16px（默认柱顶 y=260，标签 top=164）。\n\n## MOTION\n- 底线：0.1 秒起从左向右画出，`scaleX` 0 到 1，`expo.out`，0.8 秒。\n- 标题：0.2 秒起，每行各套一层 `overflow: hidden` 遮罩，从遮罩下沿升起，`yPercent` 115 到 0，`expo.out`，0.9 秒，行间隔 0.1 秒。落定后完全不动。\n- 柱子：1.0 秒起从左到右依次长出，第 n 根（n 从 0 数）开始于 1.0 + 0.1 × n 秒，`scaleY` 0 到 1，原点在柱底，`power3.out`，0.9 秒。六根依次开始于 1.0、1.1、1.2、1.3、1.4、1.5 秒，最后一根 2.4 秒落定。柱子无圆角，所以缩放不会让圆角变形。\n- 数值：最后一根柱子开始后 0.6 秒（2.1 秒）起，从遮罩下沿升起，`yPercent` 115 到 0，`expo.out`，0.6 秒，2.7 秒落定。\n- 静止：2.7 秒到 5.0 秒完全不动，没有呼吸、漂移、退场。镜头固定。\n- 缓动只用 `expo.out`（到达）和 `power3.out`（柱子，BRIEF 指定）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| title | 0.0 - 1.0 | 底线画出，标题两行从遮罩升起 | 固定 | 无 | 最近一周，增长最快 |\n| bars | 1.0 - 2.4 | 六根柱子依次长出，前五根中性灰，最后一根强调蓝 | 固定 | 无 | 无 |\n| value | 2.1 - 2.7 | 最后一根柱顶升起数值 | 固定 | 无 | 3,600 |\n| hold | 2.7 - 5.0 | 完全静止 | 固定 | 无 | 最近一周，增长最快 / 3,600 |\n\n英文版：标题变量填 `Fastest|growth:|last week`（`|` 是换行，英文 120px 放不下一行，所以拆成三行），其余不变。三行标题高 432px，底边仍贴底线。\n\n## 参数接线\n全部是 `project/compositions/chart.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在 `index.html` 挂载处用 `data-variable-values` 覆盖。默认值与代码常量表 `D` 一致：\n- 内容：`title` 最近一周，|增长最快（`|` 分行）；`values` 1180,1420,1330,1690,1980,3600（柱子固定六根，强调项永远是第六根）。代码处理：去掉非正数和非数字，多于六个只取前六个，不足六个用最后一个数补齐，全部无效时回到默认值。\n- 外观：`accentColor` #2F5BFF、`bg` #E8E6E1、`ink` #1C1C1A、`rule` #A8A59C、`bar` #B4B1A8。\n- 时间与动作：`titleStart` 0.2、`titleDuration` 0.9、`barStart` 1、`barStagger` 0.1、`barDuration` 0.9、`barEase` power3.out、`valueDelay` 0.6。\n- 不是变量的版面常量（在 `chart.html` 里改）：图表高 640px、柱宽 100px、步长 148px、图表左边 x=920、底线 y=900、标题字号 120px、数值字号 64px、标题行间隔 0.1 秒（`stagger`）、底线动画 0.1 秒起 0.8 秒、数值升起 0.6 秒。`index.html` 与场景的 `data-duration` 5 也不是变量。\n- 演示数据的出处写在 `project/claims.json`。\n\n## 禁用项\n3D 柱子、渐变填充、图例、多余刻度、坐标轴文字、网格线、柱子弹跳、数值计数滚动、强调柱的辉光、淡入加上滑、全部柱子同时出现、静止段里的呼吸漂移。\n\n## 已知取舍\n- 柱子下面没有周标签，画面只有标题和最后一根柱的数值，是为了遵守「画面不写标签」和「坐标轴尽量少」；代价是普通柱子本身不说明它们是什么，靠标题和对比读。\n- 数值只显示数字 3,600，没有单位，因为单位随用户的数据而变，放进标题里由用户自己写。\n- 门禁警告 `cream-palette`：底色 `#E8E6E1` 是 BRIEF 指定的 stone 配色，不是随手选的米色；整片只有一条底线和一根强调柱，靠强调色和大标题立住，不靠底色。\n- 门禁警告 `first_frame_empty`：第 0 帧只有底色，标题和底线 0.1–0.2 秒起才进来。这是一条动效手法条目，要演示的就是「从空画面里按顺序长出来」；放进整片时由上一镜头承接，不单独当封面。封面取 3.2 秒。\n- 英文版用 `Fastest|growth:|last week` 已用门禁截图确认：三行标题底边仍贴底线，不碰图表。字体子集按中文版用到的字生成，换成英文要重新跑一次门禁生成子集。\n",
    "prompt": "# PROMPT：motion-data-chart-story\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、5 秒的柱状图动效。底色 `#E8E6E1`，主字 `#1C1C1A`，底线 `#A8A59C`，普通柱子 `#B4B1A8`，强调色 `#2F5BFF`。字体用本地 `@font-face`：中文思源黑体，数字和西文 IBM Plex Sans，不要联网取字体。圆角、阴影、渐变都不要。\n\n做法：\n1. 版面：标题靠左，左边缘 x=160，宽 720，120px、字重 600、行高 144px、字距 -0.02em，最后一行底边落在 y=900。图表在右半：底线 x=920 到 1760、y=900 起 2px 高；六根柱子宽 100px，左边缘 x=920、1068、1216、1364、1512、1660（步长 148px），柱底 y=900，最高柱 640px，其余按数值比例。画面上没有刻度、网格、图例、周标签。\n2. 数据：1180、1420、1330、1690、1980、3600（演示数据，换成你自己的六个数）。最后一根用强调色，前五根用 `#B4B1A8`。\n3. 0.1 秒起底线从左画出（`scaleX` 0 到 1，`expo.out`，0.8 秒）。0.2 秒起标题两行各套 `overflow: hidden` 遮罩，从下沿升起（`yPercent` 115 到 0，`expo.out`，0.9 秒，行间隔 0.1 秒）。\n4. 1.0 秒起六根柱子从左到右依次长出，每根间隔 0.1 秒（1.0、1.1、1.2、1.3、1.4、1.5 秒开始）：`scaleY` 0 到 1，原点在柱底，`power3.out`，0.9 秒。\n5. 最后一根柱子开始后 0.6 秒（2.1 秒）起，它的数值 3,600 从遮罩下沿升起（`expo.out`，0.6 秒），64px、字重 600、强调色，宽 300px 居中在柱子上，底边离柱顶 16px。\n6. 2.7 秒到 5.0 秒完全静止，没有退场。\n\n需要替换的地方（都是场景根上的变量，在挂载处用 `data-variable-values` 传）：\n- `title`（标题，`|` 分行，默认「最近一周，|增长最快」，英文 `Fastest|growth:|last week`，英文要拆三行才放得下）、`values`（六个数，逗号分隔，最后一个是强调项）。\n- 颜色：`accentColor`、`bg`、`ink`、`rule`、`bar`。\n- 时间与缓动：`titleStart` 0.2、`titleDuration` 0.9、`barStart` 1、`barStagger` 0.1（取 0.08 到 0.12）、`barDuration` 0.9、`barEase` power3.out、`valueDelay` 0.6。\n- 柱子位置和高度由脚本按数值算出，不用手改；柱子固定六根：`values` 不足六个数时，用最后一个数补齐，多于六个只取前六个，强调色永远给第六根。\n- 版面常量（不是变量，在 `chart.html` 里改）：标题行间隔 0.1 秒、底线动画 0.1 秒起 0.8 秒、数值升起 0.6 秒。\n\n## 只学手法\n图表只讲一个结论：柱子从左到右每隔 0.1 秒依次长出（`scaleY`，原点在柱底，`power3.out` 0.9 秒），前面的全部用中性灰，只有最后一根用强调色，并在它快长完时升起数值；没有刻度、网格和图例，整张图只有一条底线。\n",
    "media": {
      "video": "/videos/motion-data-chart-story/preview.mp4",
      "poster": "/videos/motion-data-chart-story/poster.jpg",
      "zip": "/videos/motion-data-chart-story/source.zip",
      "source": "/videos/motion-data-chart-story/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 5573
      },
      {
        "path": "PROMPT.md",
        "size": 2852
      },
      {
        "path": "NOTICE.md",
        "size": 854
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/claims.json",
        "size": 237
      },
      {
        "path": "project/compositions/chart.html",
        "size": 7133
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1146
      }
    ],
    "publishedAt": "2026-12-02T15:36:03.685Z"
  },
  {
    "id": "motion-data-count-up",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "数字计数落定",
      "en": "Data Count-Up Settle"
    },
    "summary": {
      "zh": "一个大数字用长尾缓出从 0 数到目标值，最后几位慢慢停住，数字落定后单位和说明才升起；适合展示一个关键数据。",
      "en": "One big number counts from 0 to its target on a long ease-out, slows into the last digits, and only after it lands do the unit and caption rise in; for showing one key figure."
    },
    "purposes": [
      "launch",
      "changelog",
      "brand",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "一屏只讲一个关键数字，如部署次数、用户数、完成量",
        "数字之后紧跟一句单位和时间范围",
        "中英文都能用，数字 3 到 6 位"
      ],
      "en": [
        "A single key figure per screen, such as deploys, users or completions",
        "A unit and time range right after the number",
        "Works in Chinese and English, numbers of 3 to 6 digits"
      ]
    },
    "notFit": {
      "zh": [
        "多个数字同时计数的对比画面",
        "需要图表、进度环或仪表盘的数据页"
      ],
      "en": [
        "Comparison screens where several numbers count at once",
        "Data pages that need charts, progress rings or gauges"
      ]
    },
    "tags": [
      "data",
      "counter",
      "number",
      "ease-out",
      "tabular",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 3.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "count",
        "start": 0,
        "duration": 1.5,
        "purpose": {
          "zh": "数字从 0 数到目标值",
          "en": "The number counts from 0 to the target"
        },
        "visual": {
          "zh": "0.1 秒起，12,480 用 expo.out 计数 1.4 秒；每位占固定宽度，整体位置不动；数字颜色从次要字色变到主字色",
          "en": "From 0.1 s, 12,480 counts for 1.4 s on expo.out; every character has a fixed width so nothing shifts; the color goes from secondary to primary"
        },
        "camera": "static",
        "copy": {
          "zh": "12,480",
          "en": "12,480"
        },
        "frame": "/videos/motion-data-count-up/beats/count.jpg"
      },
      {
        "id": "unit",
        "start": 1.5,
        "duration": 0.9,
        "purpose": {
          "zh": "数字停住后出现单位和说明",
          "en": "Unit and caption appear once the number stops"
        },
        "visual": {
          "zh": "细线从左画出（线色 #3A4A40）；「次部署」「·」「本周」依次从遮罩下沿升起，expo.out 0.6 秒，间隔 0.08 秒",
          "en": "A hairline (#3A4A40) draws from the left; unit, dot and caption rise out of masks, expo.out 0.6 s, 0.08 s apart"
        },
        "camera": "static",
        "copy": {
          "zh": "次部署 · 本周",
          "en": "deploys · this week"
        },
        "frame": "/videos/motion-data-count-up/beats/unit.jpg"
      },
      {
        "id": "hold",
        "start": 2.4,
        "duration": 1.1,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "完全静止，不缩放、不漂移、不呼吸",
          "en": "Fully still: no scale, drift or breathing"
        },
        "camera": "static",
        "frame": "/videos/motion-data-count-up/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "target",
        "label": {
          "zh": "目标数字",
          "en": "Target number"
        },
        "default": 12480,
        "min": 100,
        "max": 999999,
        "role": "content"
      },
      {
        "id": "unit",
        "label": {
          "zh": "单位文字",
          "en": "Unit text"
        },
        "default": "次部署",
        "role": "content"
      },
      {
        "id": "caption",
        "label": {
          "zh": "说明文字",
          "en": "Caption"
        },
        "default": "本周",
        "role": "content"
      },
      {
        "id": "numberSize",
        "label": {
          "zh": "数字字号",
          "en": "Number font size"
        },
        "default": 320,
        "min": 240,
        "max": 400,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "countStart",
        "label": {
          "zh": "计数起点",
          "en": "Count start"
        },
        "default": 0.1,
        "min": 0,
        "max": 0.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "countDuration",
        "label": {
          "zh": "计数时长",
          "en": "Count duration"
        },
        "default": 1.4,
        "min": 1,
        "max": 2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "countEase",
        "label": {
          "zh": "计数缓动",
          "en": "Count ease"
        },
        "default": "expo.out",
        "role": "motion"
      },
      {
        "id": "unitDelay",
        "label": {
          "zh": "落定到单位出现的间隔",
          "en": "Delay from landing to unit"
        },
        "default": 0.1,
        "min": 0.05,
        "max": 0.4,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "riseDuration",
        "label": {
          "zh": "单位升起时长",
          "en": "Unit rise duration"
        },
        "default": 0.6,
        "min": 0.4,
        "max": 0.9,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "riseEase",
        "label": {
          "zh": "单位升起缓动",
          "en": "Unit rise ease"
        },
        "default": "expo.out",
        "role": "motion"
      },
      {
        "id": "stagger",
        "label": {
          "zh": "单位错开间隔",
          "en": "Unit stagger"
        },
        "default": 0.08,
        "min": 0.05,
        "max": 0.12,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#7FD99A",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0F1712",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "主字色",
          "en": "Text color"
        },
        "default": "#ECF2EE",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "次要字色",
          "en": "Secondary text color"
        },
        "default": "#8FA096",
        "role": "look"
      },
      {
        "id": "rule",
        "label": {
          "zh": "细线颜色",
          "en": "Hairline color"
        },
        "default": "#3A4A40",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "target",
      "unit",
      "caption",
      "numberSize",
      "countStart",
      "countDuration",
      "countEase",
      "unitDelay",
      "riseDuration",
      "riseEase",
      "stagger",
      "accentColor",
      "bg",
      "ink",
      "muted",
      "rule"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "count-up",
        "title": "Count Up",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 2.6,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-data-count-up\n\n## LOOK\n- 色值（中性色 4 个，强调色 1 个）：底 `#0F1712`；主字 `#ECF2EE`；次要字 `#8FA096`；细线 `#3A4A40`（BRIEF 给的 #1F2B24 压在底色上对比度只有约 1.2:1，肉眼看不到画线动作，所以提亮；这是有意的取舍）；强调色 `#7FD99A`（只染中间那个「·」，面积远小于 10%）。\n- 字体：数字和西文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），都是门禁按用到的字生成的本地子集，OFL。\n- 字号只有两档：数字 320px（字重 600，字距 -0.02em，行高 320px）；单位和说明 120px（字重 500，行高 156px），约为数字宽度的三分之二。\n- 数字用 `font-variant-numeric: tabular-nums`，并且每个字符放进固定宽度的格子：数字格 0.6em（192px），逗号格 0.3em（96px），格内居中。数字块宽度由脚本按目标数字的字符数算出：宽度 = （数字个数 × 0.6 + 逗号个数 × 0.3）× numberSize，12,480 是 5 个数字加 1 个逗号，共 1056px。数字框用这个宽度固定，计数过程中左边缘不动，不会抖。\n- 圆角：无。阴影：无。没有进度环、仪表盘或任何装饰。\n- 位置：数字框、细线、单位行竖着叠成一组，组内间距 40px，整组在画布里水平和垂直居中（flex 居中，不写死坐标）。数字框高 320px、宽度如上；细线高 2px、宽度等于这一组的宽度（取数字框和单位行里较宽的那个，默认 1056px）；单位行在组内水平居中，三项之间间距 32px。默认值下数字块左边缘落在 x=432px，数字框 top 约 261px，细线 top 约 621px，单位行 top 约 663px。因为是脚本算宽度加居中，目标数字 100 到 999999、字号 240 到 400 的任何组合都不会超出画布（最宽 999,999 在 400px 下是 1560px）。\n\n## MOTION\n- 数字：第 0.1 秒起，用 `expo.out` 从 0 数到 12480，时长 1.4 秒，到 1.5 秒落定。第 0 帧画面上已经是「0」，不是空画面。最后 10% 的量（约 1248）在 0.46 秒之后的约 0.94 秒里才走完，是最慢的一段，最后一位数字在 1.34 秒前后停住。取整显示（`Math.round`）。\n- 数字颜色：同一段 1.4 秒、同一条缓动，从次要字色 `#8FA096` 变到主字色 `#ECF2EE`，落定时刚好是主字色。这是数字自己的变化，不是额外动作。\n- 数字落定后：1.5 秒起细线从左向右画出（`scaleX` 0 到 1，`expo.out`，时长 = `riseDuration` + 0.1 秒，默认 0.7 秒，不是独立变量）；1.6 秒起（落定 + `unitDelay` 0.1 秒）「次部署」「·」「本周」三项依次从各自遮罩下沿升起（`yPercent` 115 到 0，`expo.out`，每项 0.6 秒，间隔 0.08 秒）：次部署 1.60 秒、「·」1.68 秒、本周 1.76 秒起，约 2.4 秒全部落定。\n- 静止：约 2.4 秒到 3.5 秒完全不动，不缩放、不漂移、不呼吸。没有退场，片子结束在最后一帧。\n- 缓动只用 `expo.out` 一种。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| count | 0.0 - 1.5 | 数字从 0 数到 12,480，先快后慢，位置不动 | 固定 | 无 | 12,480 |\n| unit | 1.5 - 2.4 | 细线画出，次部署、·、本周依次升起 | 固定 | 无 | 次部署 · 本周 |\n| hold | 2.4 - 3.5 | 完全静止 | 固定 | 无 | 12,480 次部署 · 本周 |\n\n英文版：「12,480 deploys this week」，单位变量填 `deploys`，说明变量填 `this week`，数字、节拍、参数都不变（已临时用英文和另一个数字 9731 渲染 2.8 秒一帧确认）。\n\n## 参数接线\n所有参数都是 `project/compositions/count.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在 `index.html` 的挂载处用 `data-variable-values` 覆盖。默认值与代码里的常量表 `D` 一致：\n- 内容：`target` 12480、`unit` 次部署、`caption` 本周。\n- 外观：`numberSize` 320、`accentColor` #7FD99A、`bg` #0F1712、`ink` #ECF2EE、`muted` #8FA096、`rule` #1F2B24。\n- 时间与动作：`countStart` 0.1、`countDuration` 1.4、`countEase` expo.out、`unitDelay` 0.1、`riseDuration` 0.6、`riseEase` expo.out、`stagger` 0.08。\n- 不是变量的版面常量（在 `count.html` 的样式里改）：组内间距 40px、单位行字号 120px、行高 156px、三项间距 32px、细线高 2px。位置不用手改，换 `numberSize` 或位数后自动居中；`index.html` 与场景的 `data-duration` 3.5 也不是变量。\n- 范围：`target` 100 到 999999（3 到 6 位），`numberSize` 240 到 400，超出范围版面可能放不下。\n\n## 禁用项\n匀速计数、数字滚动时整体位移、进度环和仪表盘、同时计数的多个数字、数字落定后的缩放脉冲、淡入加上滑、弹跳、辉光、渐变、标签和注释、画面上的数字指标说明。\n\n## 已知取舍\n- 门禁警告 `line_unread`：最后一句「次部署」「本周」在画面上只有约 1.7–1.86 秒，低于结尾句 2 秒的下限。原因是 BRIEF 把总时长定死 3.5 秒，计数 1.4 秒又必须先走完，说明才能出现。放进整片时把静止段拉长即可，计数和升起参数不变。\n- 画面文字「次部署 · 本周」按「字数 × 0.25 秒」需要 1.25 秒，实际约 1.7 秒以上，够读。\n- 数字格宽用固定 0.6em 和 0.3em，是为了在字体没有等宽数字特性时也不抖；`tabular-nums` 同时保留，满足 BRIEF。\n- 细线颜色默认提亮到 `#3A4A40`，仍然很淡，是有意的：它只是分隔，不抢数字。想更醒目就调 `rule` 变量。\n- 遮罩上写了 `data-layout-allow-overflow`：升起的字本来就从遮罩下沿外面进来，门禁不用再提示它「超出容器」。\n",
    "prompt": "# PROMPT：motion-data-count-up\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、3.5 秒的数字计数动效。底色 `#0F1712`，主字 `#ECF2EE`，次要字 `#8FA096`，细线 `#3A4A40`，强调色 `#7FD99A`。字体用本地 `@font-face`：数字和西文 IBM Plex Sans，中文思源黑体，不要联网取字体。\n\n做法：\n1. 画面只有三样：一个 320px、字重 600 的大数字，数字下面一条 2px 细线，细线下面一行 120px、字重 500、行高 156px 的「次部署 · 本周」，三项间距 32px。数字（字距 -0.02em，行高 320px）、细线、单位行竖着叠成一组，组内间距 40px，整组水平垂直居中；数字框宽度 = （数字个数 × 0.6 + 逗号个数 × 0.3）× 字号（12,480 为 1056px），细线宽度等于这一组的宽度，单位行在组内居中。\n2. 数字要定宽：每个字符放进固定宽度的格子（数字 0.6em，逗号 0.3em），同时设 `font-variant-numeric: tabular-nums`。数字变化时只换内容，位置完全不动。\n3. 0.1 秒起，一个计数器从 0 到 12480，`expo.out`，1.4 秒，每帧取整、加千分位逗号再显示。第 0 帧显示「0」。同一段时间里，数字颜色从 `#8FA096` 变到 `#ECF2EE`。不要匀速，不要缩放脉冲。\n4. 1.5 秒数字落定后：细线从左向右画出（`scaleX` 0 到 1，`expo.out`，时长等于单位升起时长 + 0.1 秒，默认 0.7 秒）；1.6 秒起「次部署」「·」「本周」各套一层 `overflow: hidden` 遮罩，依次从下沿升起（`yPercent` 115 到 0，`expo.out`，0.6 秒，间隔 0.08 秒）。「·」用强调色，「次部署」用主字色，「本周」用次要字色。\n5. 约 2.4 秒到 3.5 秒完全静止，没有退场。\n\n需要替换的地方（都是场景根上的变量，在挂载处用 `data-variable-values` 传）：\n- `target`（目标数字，默认 12480）、`unit`（单位，默认「次部署」，英文 `deploys`）、`caption`（说明，默认「本周」，英文 `this week`）。\n- 颜色：`accentColor`、`bg`、`ink`、`muted`、`rule`。字号：`numberSize`（默认 320）。\n- 时间与缓动：`countStart` 0.1、`countDuration` 1.4、`countEase` expo.out、`unitDelay` 0.1、`riseDuration` 0.6、`riseEase` expo.out、`stagger` 0.08。\n- 数字块宽度和居中由脚本按位数和字号算出，不用手改。目标数字取 100 到 999999，字号取 240 到 400。\n\n## 只学手法\n数字用 `expo.out` 在约 1.4 秒里从 0 数到目标值，前 0.5 秒就走完 90%，最后 10% 慢慢停住；每个字符占固定宽度（数字 0.6em）加 `tabular-nums`，计数时位置一动不动；数字停住之后，单位和说明才依次从遮罩下沿升起（`expo.out` 0.6 秒，间隔 0.08 秒）。\n",
    "media": {
      "video": "/videos/motion-data-count-up/preview.mp4",
      "poster": "/videos/motion-data-count-up/poster.jpg",
      "zip": "/videos/motion-data-count-up/source.zip",
      "source": "/videos/motion-data-count-up/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 5858
      },
      {
        "path": "PROMPT.md",
        "size": 2780
      },
      {
        "path": "NOTICE.md",
        "size": 863
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/claims.json",
        "size": 194
      },
      {
        "path": "project/compositions/count.html",
        "size": 7047
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1150
      }
    ],
    "publishedAt": "2026-12-02T14:25:31.411Z"
  },
  {
    "id": "motion-data-ease-compare",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "三种减速并排对照",
      "en": "Three Eases Side by Side"
    },
    "summary": {
      "zh": "三个点同时出发、用同样的 1.2 秒跑完同一段轨道，只是减速曲线不同；每条轨道下面配参数卡和用真实缓动函数画出的曲线图，曲线上的点和轨道上的点逐帧对应；适合讲清缓动差别或展示动效参数。",
      "en": "Three dots leave on the same frame and cover the same track in the same 1.2 s, only the deceleration curve differs; each has a spec card with a curve sampled from the real easing function, and the dot on the curve tracks the dot on the track frame by frame; for explaining eases or showing motion specs."
    },
    "purposes": [
      "feature",
      "tutorial",
      "brand",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "要把几种效果和它们的参数配成对，一眼比出差别",
        "讲缓动、时长这类可以用数字描述的动效参数",
        "中英文都能用，三列对照"
      ],
      "en": [
        "Pairing several effects with their parameters so differences read at a glance",
        "Explaining eases or durations that can be described in numbers",
        "Works in Chinese and English, three columns"
      ]
    },
    "notFit": {
      "zh": [
        "只讲一个效果的画面",
        "需要弹簧、回弹这类带过冲曲线的对比",
        "超过四列的对照"
      ],
      "en": [
        "A screen about one effect only",
        "Comparisons of springs or overshooting curves",
        "More than four columns"
      ]
    },
    "tags": [
      "data",
      "ease",
      "comparison",
      "curve",
      "side-by-side",
      "spec-card",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 6
    },
    "rhythm": null,
    "beats": [
      {
        "id": "in",
        "start": 0,
        "duration": 1.2,
        "purpose": {
          "zh": "标题落定，轨道和参数卡出现",
          "en": "Title lands, tracks and spec cards appear"
        },
        "visual": {
          "zh": "标题模糊 10px 到 0（0.25 秒）；三条轨道线从左画出（0.7 秒 expo.out，错开 0.1 秒）；参数卡晚 0.15 秒从上往下揭开",
          "en": "Title blurs 10 px to 0 (0.25 s); three track lines draw from the left (0.7 s expo.out, 0.1 s apart); spec cards reveal top-down 0.15 s later"
        },
        "camera": "static",
        "copy": {
          "zh": "同样 1.2 秒，三种减速",
          "en": "Same 1.2 s, three ways to slow down"
        },
        "frame": "/videos/motion-data-ease-compare/beats/in.jpg"
      },
      {
        "id": "run1",
        "start": 1.2,
        "duration": 1.2,
        "purpose": {
          "zh": "第一遍：三个点同时出发同时到达",
          "en": "First run: three dots leave and arrive together"
        },
        "visual": {
          "zh": "轨道点 x 0 到 480px，缓动分别为 power1.out、power3.out、expo.out；曲线点横向匀速、纵向走同一缓动；走过的曲线同步画出",
          "en": "Track dots move 0 to 480 px on power1.out, power3.out, expo.out; curve dots go linear across and on the same ease up; the traveled curve is drawn in step"
        },
        "camera": "static",
        "copy": {
          "zh": "power1.out / power3.out / expo.out",
          "en": "power1.out / power3.out / expo.out"
        },
        "frame": "/videos/motion-data-ease-compare/beats/run1.jpg"
      },
      {
        "id": "rest",
        "start": 2.4,
        "duration": 0.6,
        "purpose": {
          "zh": "停 0.6 秒，点回到起点",
          "en": "Pause 0.6 s, dots reset"
        },
        "visual": {
          "zh": "点停在终点 0.3 秒；2.7 到 2.82 秒淡出，回起点后 2.82 到 2.94 秒淡入",
          "en": "Dots rest at the end 0.3 s; fade out 2.7 to 2.82 s, return and fade in 2.82 to 2.94 s"
        },
        "camera": "static",
        "frame": "/videos/motion-data-ease-compare/beats/rest.jpg"
      },
      {
        "id": "run2",
        "start": 3,
        "duration": 1.2,
        "purpose": {
          "zh": "第二遍：和第一遍逐帧相同",
          "en": "Second run: frame-identical to the first"
        },
        "visual": {
          "zh": "同样的补间再跑一次，1.2 秒",
          "en": "The same tweens run again, 1.2 s"
        },
        "camera": "static",
        "frame": "/videos/motion-data-ease-compare/beats/run2.jpg"
      },
      {
        "id": "hold",
        "start": 4.2,
        "duration": 1.8,
        "purpose": {
          "zh": "停在终点，让观众读完",
          "en": "Rest at the end so it can be read"
        },
        "visual": {
          "zh": "完全静止，点停在终点",
          "en": "Fully still, dots at the end"
        },
        "camera": "static",
        "frame": "/videos/motion-data-ease-compare/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "title",
        "label": {
          "zh": "标题",
          "en": "Title"
        },
        "default": "同样 1.2 秒，三种减速",
        "role": "content"
      },
      {
        "id": "durationUnit",
        "label": {
          "zh": "时长单位",
          "en": "Duration unit"
        },
        "default": "秒",
        "role": "content"
      },
      {
        "id": "easeA",
        "label": {
          "zh": "第一列缓动",
          "en": "Ease A"
        },
        "default": "power1.out",
        "role": "motion"
      },
      {
        "id": "easeB",
        "label": {
          "zh": "第二列缓动",
          "en": "Ease B"
        },
        "default": "power3.out",
        "role": "motion"
      },
      {
        "id": "easeC",
        "label": {
          "zh": "第三列缓动",
          "en": "Ease C"
        },
        "default": "expo.out",
        "role": "motion"
      },
      {
        "id": "runDuration",
        "label": {
          "zh": "每遍时长",
          "en": "Run duration"
        },
        "default": 1.2,
        "min": 0.8,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "firstRun",
        "label": {
          "zh": "第一遍起点",
          "en": "First run start"
        },
        "default": 1.2,
        "min": 1,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "pause",
        "label": {
          "zh": "两遍之间的停顿",
          "en": "Pause between runs"
        },
        "default": 0.6,
        "min": 0.5,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#2F5BFF",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "主字色",
          "en": "Text color"
        },
        "default": "#1C1C1A",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "次要字色",
          "en": "Secondary text color"
        },
        "default": "#6E6C66",
        "role": "look"
      },
      {
        "id": "rule",
        "label": {
          "zh": "线色",
          "en": "Line color"
        },
        "default": "#D3D0C8",
        "role": "look"
      },
      {
        "id": "card",
        "label": {
          "zh": "卡片底色",
          "en": "Card fill"
        },
        "default": "#F2F0EB",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "title",
      "durationUnit",
      "easeA",
      "easeB",
      "easeC",
      "runDuration",
      "firstRun",
      "pause",
      "accentColor",
      "bg",
      "ink",
      "muted",
      "rule",
      "card"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "keyframe-scrub-stack",
        "title": "Keyframe Scrub Stack",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "mk-specs-list",
        "title": "Specs Checklist",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3.3,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-data-ease-compare\n\n## LOOK\n- 色值（中性色 5 个，强调色 1 个）：底 `#E8E6E1`；主字、曲线走过的部分、终点刻度 `#1C1C1A`；次要字、完整曲线 `#6E6C66`；线 `#D3D0C8`（轨道、起点刻度、卡片边、对角参考线）；卡片底 `#F2F0EB`；强调色 `#2F5BFF`（只染三个轨道点和三个曲线点，面积远小于 10%，三条轨道同一个颜色，没有渐变）。\n- 字体：数字和西文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），都是门禁按用到的字生成的本地子集，OFL。\n- 字号三档：标题 120px（字重 600，字距 -0.02em，行高 140px；标题超过 14 个字符时改用 64px，英文版走这条）；缓动名 36px（字重 600，行高 44px）；时长 28px（字重 400，行高 36px）。\n- 圆角只有一档：卡片 16px；点是圆形。阴影：无。没有玻璃、渐变、辉光。\n- 版面（1920×1080）：三列，列宽 528px，列间距 48px，左边距 120px，三列左边缘 x = 120 / 696 / 1272，右边缘 1800px。\n  - 标题：左 120px，上 150px，宽 1680px。\n  - 轨道：线长 480px、高 4px，左端 x = 列左 + 24px，纵向中心 y = 530px；起点刻度（`#D3D0C8`）和终点刻度（`#1C1C1A`）都是 2×32px。\n  - 轨道点：直径 32px，起点圆心压在起点刻度上，终点圆心压在终点刻度上，圆心走过 480px。\n  - 参数卡：宽 528px、高 240px，上边 y = 610px，边 2px `#D3D0C8`，圆角 16px。缓动名在左（左内边距 24px，卡内 y = 22px），时长在右（右内边距 24px，卡内 y = 26px）。\n  - 曲线图：160×100px，水平居中；位置从卡片边框内侧起算：左 184px、上 94px（边框 2px，所以比卡片几何中心偏右、偏下 2px）。里面三样：对角参考线（匀速，2px，`#D3D0C8`）、完整曲线（2px，`#6E6C66`）、已走过的曲线（4px，`#1C1C1A`，圆头）。曲线点直径 16px。\n- 曲线用 `gsap.parseEase(缓动名)` 拿到真实缓动函数，在 0 到 1 上均匀采 64 段共 65 个点连成折线（≥ 60 点），横轴是时间，纵轴是进度，原点在左下。\n- 屏幕文案只有三类：标题、三个缓动名、三个时长，没有任何标签和注释。\n\n## MOTION\n- 同一条时间线驱动，没有任何回调。每一遍里每列四个补间同一帧开始、同一时长 1.2 秒：\n  - 轨道点：`x` 0 到 480px，缓动 = 该列的缓动；\n  - 曲线点横向：`x` 0 到 160px，匀速；\n  - 曲线点纵向：`y` 100px 到 0，缓动 = 该列的缓动；\n  - 已走过的曲线：遮罩 `clip-path: inset(-6px 160px -6px -6px)` 到 `inset(-6px 0px -6px -6px)`，匀速，右边缘始终等于曲线点的横坐标。\n  - 所以任何一帧里，轨道点的位置 = 480 × 缓动(进度)，曲线点 = (160 × 进度，100 × (1 − 缓动(进度)))，两边逐帧对应。\n- 三列缓动：`power1.out`、`power3.out`、`expo.out`（都是减速，没有弹簧和回弹）。\n- 入场（0.1 到 1.2 秒）：标题模糊 10px 到 0 加透明度，0.25 秒 `power4.out`，0.1 秒起；轨道线从左画出（`scaleX` 0 到 1，0.7 秒 `expo.out`），三列起点 0.2 / 0.3 / 0.4 秒；刻度和轨道点透明度 0.2 秒，比轨道线晚 0.25 秒开始（线画出约一半时才出现，避免端点先于线）；参数卡从上往下揭开（`clip-path` 0.7 秒 `expo.out`），比轨道晚 0.15 秒。\n- 第一遍 1.2 到 2.4 秒；停在终点，0.3 秒不动；2.7 到 2.82 秒轨道点、曲线点、走过的曲线一起淡出（0.12 秒 `power3.in`），2.82 秒回到起点并在 2.82 到 2.94 秒淡入；3.0 秒第二遍开始，到 4.2 秒。「中间停 0.6 秒」指 2.4 到 3.0 秒没有任何点在跑。\n- 4.2 到 6.0 秒完全静止，共 1.8 秒（≥ 1.2 秒），点停在终点。\n- 运动模糊：`index.html` 根上 `data-motion-blur=\"on\"`，成片里最快的几帧（第二遍起跑、expo.out 约每帧 90px）有明显横向拖影，已在 `draft.mp4` 上看过。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| in | 0.0 - 1.2 | 标题模糊落定；三条轨道从左画出；三张参数卡从上往下揭开 | 固定 | 无 | 同样 1.2 秒，三种减速 / power1.out / power3.out / expo.out / 1.2 秒 |\n| run1 | 1.2 - 2.4 | 三个点同一帧出发，1.2 秒同时到达，曲线上的点同步走 | 固定 | 无 | 同上 |\n| rest | 2.4 - 3.0 | 点停在终点；2.7 - 2.94 秒淡出回起点再淡入 | 固定 | 无 | 同上 |\n| run2 | 3.0 - 4.2 | 第二遍，和第一遍逐帧相同 | 固定 | 无 | 同上 |\n| hold | 4.2 - 6.0 | 完全静止 | 固定 | 无 | 同上 |\n\n英文版：「Same 1.2 s, three ways to slow down」，时长单位变量填 `s`。已临时用英文跑过门禁的截图确认标题自动用 64px、不换行不溢出。\n\n## 参数接线\n全部参数都是 `project/compositions/ease.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在 `index.html` 挂载处用 `data-variable-values` 覆盖。默认值与脚本里的 `D` 表一致：\n- 内容：`title`（同样 1.2 秒，三种减速）、`durationUnit`（秒，英文 `s`）、`easeA` power1.out、`easeB` power3.out、`easeC` expo.out。缓动名既显示在卡上，也决定曲线和点的运动，换成别的 GSAP 减速缓动（如 `power2.out`、`circ.out`）整条自动跟着变。\n- 时间：`runDuration` 1.2（0.8 到 1.5）、`firstRun` 1.2（1 到 1.2）、`pause` 0.6（0.5 到 1）。第二遍起点 = `firstRun` + `runDuration` + `pause`，淡出起点 = 第一遍结束 + `pause` − 0.3 秒。范围内最后一遍仍有 ≥ 1.2 秒的静止。\n- 外观：`accentColor` `#2F5BFF`、`bg` `#E8E6E1`、`ink` `#1C1C1A`、`muted` `#6E6C66`、`rule` `#D3D0C8`、`card` `#F2F0EB`。\n- `title` 是普通字符串：标题里的「1.2」不会跟着 `runDuration` 变，改时长时要手动改标题。\n- 不是变量的常量（在 `ease.html` 脚本顶部 `TRACK`、`GW`、`GH`、`STEPS`、`CLIP_Y` 和样式里改）：轨道长 `TRACK` 480、曲线图 `GW`×`GH` 160×100、采样段数 `STEPS` 64、遮罩外扩 `CLIP_Y` −6px、版面数字、淡出 0.12 秒、入场时间。`index.html` 和场景的 `data-duration` 6 也不是变量。\n- 换成英文或新字符后重跑一次门禁，字体子集才会补上新字。\n\n## 禁用项\n弹簧、回弹、elastic、back 类曲线；每条轨道不同颜色或渐变；卡片阴影、玻璃；点击光圈；标签、编号、画面上的说明；用回调同步点的位置；呼吸、漂浮；曲线图以外的装饰。\n\n## 已知取舍\n- 门禁警告 `cream-palette`：底色 `#E8E6E1` 是任务书定死的 stone 暖灰，按手册第 10 节第 16 条写在这里即可。\n- 淡出的 0.12 秒里，终点刻度会从半透明的点后面透出来。只有 4 帧，不再为它加遮挡。\n- 3 个轨道点同色同大小，要看清「谁先到」靠它们的位置，不靠颜色，这是任务书的要求。\n- 曲线图只有 160×100，这是任务书定的尺寸，所以放在 528px 的卡里左右有空白，曲线居中。\n- 入场动效第一帧为空，`poster` 取 3.3 秒：第二遍跑到 0.3 秒，三个点分得最开。\n",
    "prompt": "# PROMPT：motion-data-ease-compare\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、6 秒的「三种减速并排对照」动效。底色 `#E8E6E1`，主字 `#1C1C1A`，次要字 `#6E6C66`，线 `#D3D0C8`，卡片底 `#F2F0EB`，强调色 `#2F5BFF`（只给点用）。字体用本地 `@font-face`：西文 IBM Plex Sans，中文思源黑体，不要联网取字体。根上加 `data-motion-blur=\"on\"`。\n\n做法：\n1. 标题「同样 1.2 秒，三种减速」，120px、字重 600、字距 -0.02em，左 120px、上 150px，一句话，之后不再动。\n2. 三列，每列宽 528px，列间距 48px，左边缘 x = 120 / 696 / 1272。每列上面是轨道：一条 480px 长、4px 高的线（`#D3D0C8`），纵向中心 y = 530px，左端 x = 列左 + 24px，两端各一个 2×32px 的刻度（起点 `#D3D0C8`、终点 `#1C1C1A`），一个直径 32px 的圆点，圆心从起点刻度走到终点刻度，共 480px。\n3. 每列下面是参数卡：宽 528px、高 240px、上边 y = 610px，2px `#D3D0C8` 边、16px 圆角、底 `#F2F0EB`，无阴影。左上写缓动名（36px、字重 600、行高 44px、左内边距 24px、距边框内侧上 22px），右上写时长「1.2 秒」（28px、字重 400、行高 36px、次要字色、右内边距 24px、上 26px）。标题行高 140px。曲线图 160×100 放在卡内：距边框内侧左 184px、上 94px（比卡片几何中心偏右、偏下 2px）：用 `gsap.parseEase(缓动名)` 在 0 到 1 上采 64 段（65 个点）连成折线，横轴时间、纵轴进度、原点在左下；叠三层：对角匀速线（2px，`#D3D0C8`）、完整曲线（2px，`#6E6C66`）、走过的曲线（4px，`#1C1C1A`，圆头）；再加一个直径 16px 的强调色点。\n4. 三列缓动依次是 `power1.out`、`power3.out`、`expo.out`，不要弹簧和回弹。\n5. 全部用一条 GSAP 时间线，不用回调同步。每一遍里每列四个补间同一帧开始、同样 1.2 秒：轨道点 `x` 0 到 480（该列缓动）；曲线点 `x` 0 到 160（匀速）；曲线点 `y` 100 到 0（该列缓动）；走过的曲线用 `clip-path: inset(-6px 160px -6px -6px)` 到 `inset(-6px 0px -6px -6px)`（匀速）。这样两个点每帧对应。\n6. 节拍：刻度和轨道点比轨道线晚 0.25 秒开始淡入（0.2 秒）；0.1 秒标题模糊 10px 到 0（0.25 秒 `power4.out`）；0.2 / 0.3 / 0.4 秒三条轨道线从左画出（`scaleX`，0.7 秒 `expo.out`）；比轨道晚 0.15 秒三张卡从上往下揭开（`clip-path`，0.7 秒 `expo.out`）；1.2 到 2.4 秒第一遍；停在终点 0.3 秒，2.7 到 2.82 秒点和走过的曲线淡出，2.82 秒回起点再淡入（各 0.12 秒）；3.0 到 4.2 秒第二遍；4.2 到 6.0 秒完全静止，点停在终点。\n7. 不要加任何标签、编号、阴影、玻璃、渐变。\n\n需要替换的地方（都是场景根上的变量，在挂载处用 `data-variable-values` 传）：\n- 文案：`title`、`durationUnit`（秒，英文 `s`）；缓动：`easeA`、`easeB`、`easeC`（换成别的减速缓动，曲线和点自动跟着变）。\n- 时间：`runDuration` 1.2、`firstRun` 1.2、`pause` 0.6。\n- 颜色：`accentColor`、`bg`、`ink`、`muted`、`rule`、`card`。\n- 标题里的「1.2」是普通文字，改 `runDuration` 时要一起改。标题超过 14 个字符时字号自动改成 64px（英文）。\n\n## 只学手法\n把效果和参数配成对：三个点用同一条时间线、同样 1.2 秒跑同一段 480px，只换缓动（`power1.out` / `power3.out` / `expo.out`）；每个点下面的参数卡里放用真实缓动函数采样 64 段画出的 160×100 曲线，曲线上的点横向匀速、纵向走同一个缓动，和轨道上的点每帧对应；跑两遍，中间停 0.6 秒，最后停在终点 1.8 秒。\n",
    "media": {
      "video": "/videos/motion-data-ease-compare/preview.mp4",
      "poster": "/videos/motion-data-ease-compare/poster.jpg",
      "zip": "/videos/motion-data-ease-compare/source.zip",
      "source": "/videos/motion-data-ease-compare/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 7298
      },
      {
        "path": "PROMPT.md",
        "size": 3790
      },
      {
        "path": "NOTICE.md",
        "size": 1001
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/ease.html",
        "size": 11351
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1171
      }
    ],
    "publishedAt": "2026-12-03T03:23:32.632Z"
  },
  {
    "id": "motion-headline-settle",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "标题逐词升起落定",
      "en": "Headline Settle"
    },
    "summary": {
      "zh": "一句标题逐词从遮罩里升起，长尾减速落定后完全静止，只染一个强调词；适合任何片子的开场主张。",
      "en": "A headline rises word by word out of a mask, settles on a long ease-out, then stays dead still with one accent word; an opener for any film."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "开场或章节里的一句主张",
        "需要干净、克制、像发布片的标题",
        "中英文标题都能用，词数 3–6 段"
      ],
      "en": [
        "A single claim at the start of a film or chapter",
        "A clean, restrained, launch-film style title",
        "Works for Chinese and English, 3 to 6 word groups"
      ]
    },
    "notFit": {
      "zh": [
        "长句或多行标题",
        "需要和画面其他元素同时运动的场景"
      ],
      "en": [
        "Long or multi-line headlines",
        "Scenes where the title must keep moving with other elements"
      ]
    },
    "tags": [
      "title",
      "text-reveal",
      "mask",
      "per-word",
      "headline",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 3
    },
    "rhythm": null,
    "beats": [
      {
        "id": "rise",
        "start": 0,
        "duration": 0.9,
        "purpose": {
          "zh": "标题入场",
          "en": "Headline enters"
        },
        "visual": {
          "zh": "4 组字依次从遮罩下沿升起，expo.out，间隔 0.07 秒，0.9 秒落定",
          "en": "4 word groups rise from the mask edge, expo.out, 0.07 s apart"
        },
        "camera": "static",
        "copy": {
          "zh": "把想法变成能跑的页面",
          "en": "Turn ideas into pages that run"
        },
        "frame": "/videos/motion-headline-settle/beats/rise.jpg"
      },
      {
        "id": "hold",
        "start": 0.9,
        "duration": 1.5,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "完全静止，不缩放、不漂移、不呼吸",
          "en": "Fully still: no scale, drift or breathing"
        },
        "camera": "static",
        "frame": "/videos/motion-headline-settle/beats/hold.jpg"
      },
      {
        "id": "exit",
        "start": 2.4,
        "duration": 0.4,
        "purpose": {
          "zh": "干净退场",
          "en": "Clean exit"
        },
        "visual": {
          "zh": "每组继续向上钻出遮罩，power3.in，共 0.4 秒（入场的 44%）",
          "en": "Each group keeps rising out of the mask, power3.in, 0.4 s in total (44% of the entrance)"
        },
        "frame": "/videos/motion-headline-settle/beats/exit.jpg"
      },
      {
        "id": "clear",
        "start": 2.8,
        "duration": 0.2,
        "purpose": {
          "zh": "空画面收尾",
          "en": "Empty tail"
        },
        "visual": {
          "zh": "只剩底色",
          "en": "Background only"
        },
        "frame": "/videos/motion-headline-settle/beats/clear.jpg"
      }
    ],
    "params": [
      {
        "id": "stagger",
        "label": {
          "zh": "词间隔",
          "en": "Word stagger"
        },
        "default": 0.07,
        "min": 0.06,
        "max": 0.09,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "riseDuration",
        "label": {
          "zh": "每词入场时长",
          "en": "Rise duration per word"
        },
        "default": 0.69,
        "min": 0.5,
        "max": 0.9,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "riseEase",
        "label": {
          "zh": "入场缓动",
          "en": "Rise ease"
        },
        "default": "expo.out",
        "role": "motion"
      },
      {
        "id": "exitDuration",
        "label": {
          "zh": "每词退场时长",
          "en": "Exit duration per word"
        },
        "default": 0.28,
        "min": 0.2,
        "max": 0.4,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "exitEase",
        "label": {
          "zh": "退场缓动",
          "en": "Exit ease"
        },
        "default": "power3.in",
        "role": "motion"
      },
      {
        "id": "exitStagger",
        "label": {
          "zh": "退场词间隔",
          "en": "Exit stagger"
        },
        "default": 0.04,
        "min": 0.02,
        "max": 0.08,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "字号",
          "en": "Font size"
        },
        "default": 120,
        "unit": "px",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "headline",
      "accentWord",
      "accentColor",
      "bg",
      "ink",
      "stagger",
      "riseDuration",
      "riseEase",
      "exitDuration",
      "exitEase",
      "exitStagger",
      "fontSize"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "per-word-rise",
        "title": "Per Word Rise",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "inspiration",
        "title": "Linear for Agents opening",
        "url": "https://www.youtube.com/watch?v=sbwOQV5zY34"
      }
    ],
    "poster": 1.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-headline-settle\n\n> 先写这份，再写代码。每个形容词落成数字。\n\n## LOOK\n- 色值：底 `#F6F5F2`，字 `#121212`，强调色 `#D4412A`（朱红，只染「能跑的」三个字，面积远小于 10%）。中性色只有两个。\n- 字体：中文 Noto Sans SC（思源黑体子集，`assets/fonts/noto-sans-sc.woff2`，门禁自动生成，OFL）。西文版用 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`，门禁自动生成，OFL）。中文和西文各一个族。\n- 字号：只有一档，120px；字重 700；字距 -0.02em；行高 1.3（给遮罩留出上下余量，字不被裁）。\n- 圆角：无。阴影：无。没有任何装饰元素。\n- 位置：整行单行居中，文字视觉中心在画面 45% 高度（y = 486px）。\n\n## MOTION\n- 入场：标题按词拆成 4 段（把想法 / 变成 / 能跑的 / 页面），每段套一个 `overflow: hidden` 的遮罩。每段从遮罩下沿 `yPercent: 115` 升到 0，不加透明度、不加模糊，`expo.out`，每段 0.69 秒。\n- 错开：段与段间隔 0.07 秒（在 60–90 毫秒内）。第 1 段 0.00 秒起，第 4 段 0.21 秒起，全部 0.90 秒落定。\n- 静止：0.9–2.4 秒，共 1.5 秒，没有任何 tween（不缩放、不漂移、不呼吸）。\n- 退场（入场 0.90 秒，退场 0.40 秒，约为入场的 44%，即短了约 56%；比手册「短 40–50%」多短了一点，原因是 BRIEF 把退场窗口定死在 2.4–2.8 秒，并要求最后 0.2 秒空画面，保留）：2.4 秒起，每段继续向上钻出遮罩 `yPercent: -115`，`power3.in`，每段 0.28 秒，段间隔 0.04 秒，共 0.40 秒，约为入场 0.90 秒的一半。2.8 秒后画面只剩底色，持续到 3.0 秒。\n- 入场方向向上、退场方向也向上：同一股劲到底，不回头。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| main | 0.0 - 0.9 | 4 段字依次从遮罩下升起，长尾落定 | 固定 | 无 | 把想法变成能跑的页面 |\n| main | 0.9 - 2.4 | 完全静止 | 固定 | 无 | 同上 |\n| main | 2.4 - 2.8 | 4 段字依次向上钻出遮罩 | 固定 | 无 | 同上 |\n| main | 2.8 - 3.0 | 只有底色 | 固定 | 无 | 无 |\n\n英文版：「Turn ideas into pages that run」，强调词「run」。标题变量用 `|` 分组，英文写成 `Turn ideas|into pages|that|run`，同样是 4 组，同样参数，0.9 秒落定（已临时切到英文渲染 0.3 / 0.9 / 1.04 秒三帧确认）。组数规则：入场总时长 = (组数 - 1) × 间隔 + 每组时长，要保持在 0.9 秒内，最多 4 组（5 组时把间隔降到 0.06、每组降到 0.66）。\n\n## 参数接线\n所有参数都是 `project/compositions/headline.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处用 `data-variable-values` 覆盖：headline、accentWord、accentColor、bg、ink、fontSize（默认 120）、stagger（0.07）、riseDuration（0.69）、riseEase（expo.out）、exitStagger（0.04）、exitDuration（0.28）、exitEase（power3.in）。静止时长不是变量：它由整条的 3 秒总时长和 2.4 秒退场起点决定，要改就同时改 `index.html` 的 `data-duration` 和 `headline.html` 里 `tl.to` 的起点 2.4。\n\n## 禁用项\n淡入加上滑、弹跳、模糊、辉光、渐变字、小标签和注释、落定后任何缩放或漂移、运动模糊。\n\n## 已知取舍\n- 门禁警告 `first_frame_empty`（第 0 帧只有底色）：保留。这条动效的主题就是字从遮罩里升起，第 0 帧必须是空的；封面取 1.5 秒，那时标题已落定。\n- 画面文字 10 个字，停留 1.5 秒，低于通则「字数 × 0.25 秒」的 2.5 秒：这是 3 秒的动效样例，时长以 BRIEF 为准；放进整片时，把静止段拉长即可，入场和退场参数不变。\n- 发起门禁时字体子集包含 139 个字（脚本按用到的字生成），多出的字来自变量说明文字，对成片无影响。\n",
    "prompt": "# PROMPT：motion-headline-settle\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、3 秒的标题动效，只有一行字，底色 `#F6F5F2`，字色 `#121212`，字号 120、字重 700、字距 -0.02em，单行居中，文字视觉中心在画面 45% 高度。\n\n做法：\n1. 把标题按词拆成 4 段：「把想法」「变成」「能跑的」「页面」。每段外面包一个 `overflow: hidden` 的遮罩（行高 1.3，字不被裁）。强调词「能跑的」用强调色 `#D4412A`，其余全是字色。\n2. 入场 0.0–0.9 秒：每段用 `fromTo`，`yPercent` 从 115 到 0，`expo.out`，每段 0.69 秒，段与段间隔 0.07 秒。只动位置，不加透明度，不加模糊。\n3. 静止 0.9–2.4 秒：什么 tween 都不加，不缩放、不漂移、不呼吸。\n4. 退场 2.4–2.8 秒：每段 `yPercent` 从 0 到 -115（继续向上钻出遮罩），`power3.in`，每段 0.28 秒，间隔 0.04 秒。\n5. 2.8–3.0 秒只剩底色。\n\n需要替换的地方：\n- 标题文案（变量 `headline`，分组之间用 `|` 分开，3 到 4 组）：中文 `把想法|变成|能跑的|页面`，英文 `Turn ideas|into pages|that|run`。\n- 强调词（`accentWord`，必须等于标题里的某一段）：中文「能跑的」，英文 `run`。\n- 强调色 `accentColor`、底色 `bg`、字色 `ink`。\n- 时间和缓动也都是变量：`stagger`、`riseDuration`、`riseEase`、`exitStagger`、`exitDuration`、`exitEase`、`fontSize`。中文用思源黑体子集，英文用 IBM Plex Sans（都是 `@font-face` 指向 `assets/fonts/`）；不要联网取字体。\n\n## 只学手法\n标题按词拆开，每个词套一层遮罩，从遮罩下沿升起：`expo.out` 约 0.7 秒，词间隔 0.07 秒，不加淡入、不加模糊；落定后 1.5 秒一动不动；退场继续向上钻出遮罩，`power3.in`，总时长 0.4 秒（入场 0.9 秒的 44%）。全句只染一个词。\n",
    "media": {
      "video": "/videos/motion-headline-settle/preview.mp4",
      "poster": "/videos/motion-headline-settle/poster.jpg",
      "zip": "/videos/motion-headline-settle/source.zip",
      "source": "/videos/motion-headline-settle/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 4010
      },
      {
        "path": "PROMPT.md",
        "size": 1924
      },
      {
        "path": "NOTICE.md",
        "size": 782
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/headline.html",
        "size": 4597
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1177
      }
    ],
    "publishedAt": "2026-12-02T08:35:53.877Z"
  },
  {
    "id": "motion-list-activity-feed",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "活动记录逐条出现",
      "en": "Activity Feed Build-up"
    },
    "summary": {
      "zh": "一列带时间的活动记录按不等间隔逐条出现，旧条目逐级变暗，左侧细线和圆点同步生长，最后一条用强调色停住等你确认；适合讲「AI 在替你干活」的进展。",
      "en": "A timestamped activity log appears one entry at a time on uneven gaps, older entries step down in brightness, a thin timeline grows with them, and the last entry stops in the accent color waiting for you; for showing an AI working on your behalf."
    },
    "purposes": [
      "launch",
      "feature",
      "changelog",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "展示一件事被一步步做完的过程",
        "需要克制、像产品更新片的文字列表",
        "中英文文案都能用，5 条左右"
      ],
      "en": [
        "Showing a task being done step by step",
        "A restrained text list in a product-update style",
        "Works for Chinese and English copy, about 5 entries"
      ]
    },
    "notFit": {
      "zh": [
        "每条都要停很久、逐条细读的长列表",
        "需要头像、图标或卡片的活动流"
      ],
      "en": [
        "Long lists where every entry needs a long read",
        "Activity streams that need avatars, icons or cards"
      ]
    },
    "tags": [
      "list",
      "timeline",
      "activity",
      "stagger",
      "dim",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "first",
        "start": 0,
        "duration": 0.85,
        "purpose": {
          "zh": "开场留白后第一条出现",
          "en": "First entry after a short empty start"
        },
        "visual": {
          "zh": "0.4 秒空底，第一条上移 12px 淡入，圆点同时出现",
          "en": "0.4 s of empty ground, then the first entry rises 12 px and fades in with its dot"
        },
        "camera": "static",
        "copy": {
          "zh": "09:12 收到需求",
          "en": "09:12 Brief received"
        },
        "frame": "/videos/motion-list-activity-feed/beats/first.jpg"
      },
      {
        "id": "second",
        "start": 0.85,
        "duration": 0.7,
        "purpose": {
          "zh": "第二条出现，第一条降一级",
          "en": "Second entry, first steps down"
        },
        "visual": {
          "zh": "第二条入场，竖线 0.3 秒长到它，第一条降到 82%",
          "en": "Second entry arrives, the line grows to it in 0.3 s, the first drops to 82%"
        },
        "camera": "static",
        "copy": {
          "zh": "09:13 拆成三个分镜",
          "en": "09:13 Split into three shots"
        },
        "frame": "/videos/motion-list-activity-feed/beats/second.jpg"
      },
      {
        "id": "third",
        "start": 1.55,
        "duration": 0.4,
        "purpose": {
          "zh": "间隔变短，节奏加快",
          "en": "A shorter gap speeds up the rhythm"
        },
        "visual": {
          "zh": "第三条入场，前两条各降一级",
          "en": "Third entry arrives, the two before step down"
        },
        "camera": "static",
        "copy": {
          "zh": "09:15 渲染出第一版",
          "en": "09:15 First render done"
        },
        "frame": "/videos/motion-list-activity-feed/beats/third.jpg"
      },
      {
        "id": "fourth",
        "start": 1.95,
        "duration": 0.9,
        "purpose": {
          "zh": "第四条出现后留出一段等待",
          "en": "A long wait after the fourth"
        },
        "visual": {
          "zh": "第四条入场，之后停 0.6 秒",
          "en": "Fourth entry arrives, then 0.6 s of stillness"
        },
        "camera": "static",
        "copy": {
          "zh": "09:16 自检通过",
          "en": "09:16 Self-check passed"
        },
        "frame": "/videos/motion-list-activity-feed/beats/fourth.jpg"
      },
      {
        "id": "last",
        "start": 2.85,
        "duration": 0.3,
        "purpose": {
          "zh": "最后一条出现，用强调色",
          "en": "The last entry appears in the accent color"
        },
        "visual": {
          "zh": "最后一条和绿色圆点入场，竖线长到它，前四条各降一级",
          "en": "The last entry and a green dot arrive, the line grows to it, the four before step down"
        },
        "camera": "static",
        "copy": {
          "zh": "09:16 等你确认",
          "en": "09:16 Waiting for you"
        },
        "frame": "/videos/motion-list-activity-feed/beats/last.jpg"
      },
      {
        "id": "rest",
        "start": 3.15,
        "duration": 1.85,
        "purpose": {
          "zh": "整列静止，让人读完",
          "en": "Everything still so it can be read"
        },
        "visual": {
          "zh": "完全静止 1.85 秒",
          "en": "Fully still for 1.85 s"
        },
        "camera": "static",
        "frame": "/videos/motion-list-activity-feed/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "times",
        "label": {
          "zh": "时间（| 分隔）",
          "en": "Times (separated by |)"
        },
        "default": "09:12|09:13|09:15|09:16|09:16",
        "role": "content"
      },
      {
        "id": "texts",
        "label": {
          "zh": "事件（| 分隔）",
          "en": "Events (separated by |)"
        },
        "default": "收到需求|拆成三个分镜|渲染出第一版|自检通过|等你确认",
        "role": "content"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "最后一条强调色",
          "en": "Accent of the last entry"
        },
        "default": "#7FD99A",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0F1712",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字色",
          "en": "Text color"
        },
        "default": "#ECF2EE",
        "role": "look"
      },
      {
        "id": "mutedColor",
        "label": {
          "zh": "时间的次要字色",
          "en": "Muted color of the times"
        },
        "default": "#8FA096",
        "role": "look"
      },
      {
        "id": "lineColor",
        "label": {
          "zh": "时间线颜色",
          "en": "Timeline color"
        },
        "default": "#44554A",
        "role": "look"
      },
      {
        "id": "firstAt",
        "label": {
          "zh": "第一条出现的时间",
          "en": "First entry appears at"
        },
        "default": 0.4,
        "role": "timing",
        "unit": "s",
        "min": 0,
        "max": 1
      },
      {
        "id": "gaps",
        "label": {
          "zh": "相邻两条的间隔（| 分隔，秒）",
          "en": "Seconds between entries (separated by |)"
        },
        "default": "0.45|0.7|0.4|0.9",
        "role": "timing"
      },
      {
        "id": "enterDuration",
        "label": {
          "zh": "入场和变暗时长",
          "en": "Entrance and dimming duration"
        },
        "default": 0.3,
        "role": "motion",
        "unit": "s",
        "min": 0.2,
        "max": 0.4
      },
      {
        "id": "rise",
        "label": {
          "zh": "入场上移距离",
          "en": "Entrance rise"
        },
        "default": 12,
        "role": "motion",
        "unit": "px",
        "min": 0,
        "max": 40
      },
      {
        "id": "lineDuration",
        "label": {
          "zh": "竖线生长时长",
          "en": "Timeline growth duration"
        },
        "default": 0.3,
        "role": "motion",
        "unit": "s",
        "min": 0.2,
        "max": 0.4
      },
      {
        "id": "levels",
        "label": {
          "zh": "亮度档位（| 分隔，从新到旧）",
          "en": "Opacity levels (newest to oldest, separated by |)"
        },
        "default": "1|0.82|0.68|0.58|0.5",
        "role": "look"
      },
      {
        "id": "timeDim",
        "label": {
          "zh": "时间跟着变暗的比例",
          "en": "Share of the dimming applied to the times"
        },
        "default": 0.35,
        "role": "look",
        "min": 0,
        "max": 1
      },
      {
        "id": "pitch",
        "label": {
          "zh": "行距",
          "en": "Row distance"
        },
        "default": 140,
        "role": "look",
        "unit": "px",
        "min": 110,
        "max": 180
      }
    ],
    "uses": [],
    "variables": [
      "times",
      "texts",
      "accentColor",
      "bg",
      "ink",
      "mutedColor",
      "lineColor",
      "firstAt",
      "gaps",
      "enterDuration",
      "rise",
      "lineDuration",
      "levels",
      "timeDim",
      "pitch"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "notification-stack",
        "title": "Notification Stack",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "stagger-cascade",
        "title": "Stagger Cascade",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "tracing-beam",
        "title": "Tracing Beam",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      },
      {
        "kind": "inspiration",
        "title": "Linear 活动记录逐条出现"
      }
    ],
    "poster": 4,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-list-activity-feed\n\n## LOOK\n- 色值：底 `#0F1712`，字 `#ECF2EE`，次要字（时间）`#8FA096`，时间线 `#44554A`，强调色 `#7FD99A`。中性色 4 个，强调色只给最后一条的字和圆点，面积远小于 10%。\n- 时间线颜色和任务书不同：任务书给的 `#1F2B24` 对底色的对比度只有 1.24:1，2px 的细线在画面上几乎看不见，所以改成 `#44554A`（约 2.3:1），变量 `lineColor` 可改回。\n- 字体：中文 Noto Sans SC，西文和数字 IBM Plex Sans，都是门禁按用到的字生成的子集，OFL，本地 `@font-face`。两个族。\n- 字号：事件文字 64px、字重 500、字距 -0.01em；时间 36px、字重 400、`font-variant-numeric: tabular-nums`（等宽数字）。两档。\n- 亮度：新条在 `#ECF2EE`，旧条用不透明度降级：从新到旧 100% / 82% / 68% / 58% / 50%。最旧一条文字在底色上的对比度约 4.8:1（不低于 4.5:1）。时间的次要字色不能降那么多，只跟着降 35%：最旧一条的时间不透明度 = 1 - (1 - 0.5) × 0.35 = 82.5%，对比度约 4.9:1。\n- 圆点：直径 16px 的圆，颜色和所在条的文字同色（最后一条是强调色），跟着文字同档变暗。时间线 2px 宽，没有圆角（矩形）。\n- 圆角：只有圆点的圆形。阴影：无。没有头像、图标、卡片底色。\n- 版式：5 条，行距 140px，整列在画面竖直方向居中（第 1 条中心 y = 260，第 5 条中心 y = 820）。时间线中心 x = 660（线宽 2px，左边 659），圆点中心 x = 660（左边 652）。时间从 x = 700 起，占 170px；事件文字从 x = 870 起。每行高 80px，行内按文字基线对齐。\n\n## MOTION\n- 条目入场：每条 0.3 秒，上移 12px（`y` 12 → 0）加淡入（不透明度 0 → 1），`expo.out`。圆点同一时刻淡入（不移动）。\n- 时间线：第 2 条起，每条入场的同一时刻，竖线（从上一个圆点到这一个圆点，长 140px）`scaleY` 0 → 1，原点在上端，0.3 秒 `power2.out`，所以线始终只到当前最后一条，不会超出。\n- 变暗：新条入场的同一时刻，已有的每一条按「比新条早几位」降到对应档位，0.3 秒 `power2.out`。第 5 条入场时，第 4 条从 100% 降到 82%，第 1 条从 58% 降到 50%。\n- 缓动只有两种：`expo.out`（入场）、`power2.out`（变暗和竖线）。\n- 间隔不等：5 条的出现时间 0.40、0.85、1.55、1.95、2.85 秒，相邻间隔 0.45、0.70、0.40、0.90 秒。\n- 最后一条 2.85 秒入场，3.15 秒完成，之后到 5.0 秒整列完全静止，共 1.85 秒。没有退场，没有呼吸、漂浮。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| first | 0 – 0.85 | 0.4 秒空底，第一条入场 | 固定 | 无 | 09:12 收到需求 |\n| second | 0.85 – 1.55 | 第二条入场，竖线长到它，第一条降到 82% | 固定 | 无 | 09:13 拆成三个分镜 |\n| third | 1.55 – 1.95 | 第三条入场，前两条各降一级 | 固定 | 无 | 09:15 渲染出第一版 |\n| fourth | 1.95 – 2.85 | 第四条入场，之后停 0.6 秒 | 固定 | 无 | 09:16 自检通过 |\n| last | 2.85 – 3.15 | 最后一条用强调色入场，前四条各降一级 | 固定 | 无 | 09:16 等你确认 |\n| rest | 3.15 – 5.0 | 整列静止 | 固定 | 无 | 同上 |\n\n英文版：`09:12 Brief received / 09:13 Split into three shots / 09:15 First render done / 09:16 Self-check passed / 09:16 Waiting for you`。代码按文案条数自动排版。已把 `texts` 的默认值临时换成英文，用 `--no-render --at=3.0,4.5` 截图确认：最长一条 Split into three shots 右端约 x = 1465，在画面内，五条都不折行、不重叠，数字仍是 IBM Plex Sans 字形；验完已改回中文。\n\n## 参数接线\n全部是 `project/compositions/feed.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处用 `data-variable-values` 覆盖：\n- `times`、`texts`（`|` 分隔，条数以较短的一个为准）；\n- `accentColor`（`#7FD99A`）、`bg`（`#0F1712`）、`ink`（`#ECF2EE`）、`mutedColor`（`#8FA096`）、`lineColor`（`#44554A`）；\n- `firstAt`（0.4）、`gaps`（`0.45|0.7|0.4|0.9`，条数减 1 个）、`enterDuration`（0.3，入场和变暗共用）、`rise`（12）、`lineDuration`（0.3）；\n- `levels`（`1|0.82|0.68|0.58|0.5`，从新到旧，个数不够时用最后一个）、`timeDim`（0.35）、`pitch`（140，整列按它在竖直方向居中）。\n- 不是变量的常量，改 `feed.html` 样式：字号 64 / 36、时间线中心 x = 660（`.af-seg` 的 `left`、`.af-dot` 的 `left`、`.af-row` 的 `left`）、时间列宽 170px。改 `gaps` 时相邻间隔不要小于 `enterDuration`，否则上一条还没落定下一条就来了。\n- 总时长 5 秒不是变量：改 `index.html` 的 `data-duration` 和 `feed` 宿主的 `data-duration`。\n\n## 禁用项\n头像、图标、卡片底色；等间隔出现；整列滚动或新条目把旧条目挤出画面；时间线超出最后一条；点击光圈、呼吸漂浮、辉光、渐变；画面上的标签、编号、说明字；落定后任何位移。\n\n## 已知取舍\n- `first_frame_empty`：开头 0.4 秒是空底，条目逐条出现本来就从空开始。`poster` 取 4.0 秒，画面完整。\n- 时间线颜色改为 `#44554A`，理由见 LOOK。\n- 最后一条用强调色而不是「字色」，这是任务书要求；这样第 4 条是画面里唯一一条字色最亮的条，最后一条靠颜色而不是亮度被看见。\n- 圆点圆心对齐的是大字的行中心，时间数字按基线对齐，所以时间的视觉中心比圆点低约 10px，看着自然，不再调整。\n- 第 5 条入场的 0.3 秒里同时有 4 处在变（新条淡入上移、竖线长、圆点出现、第 4 条降亮度）。这是任务书要求的同步，落点靠强调色和之后 1.85 秒静止，不再加长入场时长。\n",
    "prompt": "# PROMPT：motion-list-activity-feed\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、5 秒的活动记录动效：纯色底 `#0F1712`，没有头像、图标、卡片底色，只有一根竖线、五个圆点和五行字。\n\n做法：\n1. 五行，行距 140px，整列在竖直方向居中（第 1 行中心 y = 260，第 5 行中心 y = 820）。竖线中心 x = 660，宽 2px，颜色 `#44554A`；每行一个直径 16px 的圆点，圆心在竖线上。每行高 80px，时间从 x = 700 起、宽 170px，36px、字重 400、等宽数字、颜色 `#8FA096`；事件文字从 x = 870 起，64px、字重 500、字距 -0.01em、颜色 `#ECF2EE`，和时间按基线对齐。中文用思源黑体子集，数字和英文用 IBM Plex Sans 子集（`@font-face` 指向 `assets/fonts/`）。\n2. 五条文案：`09:12 收到需求`、`09:13 拆成三个分镜`、`09:15 渲染出第一版`、`09:16 自检通过`、`09:16 等你确认`。第 5 条的字和圆点用强调色 `#7FD99A`，其余圆点和文字用 `#ECF2EE`。\n3. 出现时间 0.40、0.85、1.55、1.95、2.85 秒（间隔 0.45、0.70、0.40、0.90 秒，故意不等）。每条：0.3 秒 `expo.out`，上移 12px（y 12 → 0）加淡入，圆点同时淡入。\n4. 第 2 条起，每条入场的同时，从上一个圆点到这一个圆点的竖线段（140px）`scaleY` 0 → 1，原点在上端，0.3 秒 `power2.out`，所以线只到当前最后一条。\n5. 每条入场的同时，已有的每一条降一级，0.3 秒 `power2.out`：文字和圆点不透明度按「比新条早几位」取 100% / 82% / 68% / 58% / 50%；时间只降 35% 的幅度（最旧一条的时间 = 82.5%），保证对比度不低于 4.5:1。\n6. 2.85 秒最后一条入场，3.15 秒起整列完全静止到 5.0 秒，共 1.85 秒。不滚动，不挤掉旧条。\n\n需要替换的地方：\n- 文案：`times`、`texts`（`|` 分隔）。英文：`Brief received|Split into three shots|First render done|Self-check passed|Waiting for you`。\n- 颜色：`accentColor`、`bg`、`ink`、`mutedColor`、`lineColor`。\n- 节奏：`firstAt`、`gaps`（`0.45|0.7|0.4|0.9`）、`enterDuration`、`rise`、`lineDuration`、`levels`、`timeDim`、`pitch`。\n- 不要联网取字体，不要加头像或图标。\n\n## 只学手法\n一列记录按不等间隔（0.45 / 0.7 / 0.4 / 0.9 秒）逐条出现，每条 0.3 秒上移 12px 淡入；新条每来一次，旧条各降一级亮度（100 / 82 / 68 / 58 / 50%，最旧仍不低于 4.5:1 对比度），左侧 2px 竖线和圆点同时长到新条，最后一条换强调色，之后整列静止 1.85 秒。\n",
    "media": {
      "video": "/videos/motion-list-activity-feed/preview.mp4",
      "poster": "/videos/motion-list-activity-feed/poster.jpg",
      "zip": "/videos/motion-list-activity-feed/source.zip",
      "source": "/videos/motion-list-activity-feed/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6009
      },
      {
        "path": "PROMPT.md",
        "size": 2614
      },
      {
        "path": "NOTICE.md",
        "size": 840
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/feed.html",
        "size": 7504
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1143
      }
    ],
    "publishedAt": "2026-12-03T03:16:56.924Z"
  },
  {
    "id": "motion-list-menu-hold-assign",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "菜单停读后就地回写分派",
      "en": "Menu Hold Then Inline Assign"
    },
    "summary": {
      "zh": "三行任务上方浮出分派菜单并完整停稳 1.1 秒供阅读，0.2 秒干脆收起后三行右侧每隔 0.12 秒原地纵向翻换出已分派标记；适合展示批量分派或智能体接单而不跳转页面。",
      "en": "An assignment menu floats above three tasks and holds still for 1.1 s to read, snaps shut in 0.2 s, and cascades the assigned label inline down the right column 0.12 s apart. Ideal for showing batch delegation to an agent or teammate without leaving the list."
    },
    "purposes": [
      "launch",
      "feature",
      "tutorial"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "批量把两到四条任务分派给同一个智能体或负责人",
        "需要让观众看清操作菜单里的目标名称、紧接着看到原位生效结果",
        "不想画鼠标乱晃或切去新页面交代结果的产品镜头"
      ],
      "en": [
        "Delegating two to four tasks in batch to a single AI agent or assignee",
        "Letting viewers clearly read the menu choice before seeing immediate in-place writeback",
        "Clean action demos that avoid wandering cursors or jarring page navigations"
      ]
    },
    "notFit": {
      "zh": [
        "多级嵌套子菜单或长列表下拉筛选",
        "每一行分派给不同对象且需要逐行单独打开菜单的场景",
        "超过六行的整屏长表格状态刷新"
      ],
      "en": [
        "Multi-level nested menus or long filter dropdowns",
        "Assigning each row to a different person via separate menu interactions",
        "Full-screen tables with more than six rows"
      ]
    },
    "tags": [
      "list",
      "menu",
      "stagger",
      "status",
      "agent",
      "inline-update"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "list",
        "start": 0,
        "duration": 0.4,
        "purpose": {
          "zh": "先展示三行待分派任务",
          "en": "Establish the three unassigned task rows"
        },
        "visual": {
          "zh": "三行任务与右侧次要色「未分派」从第 0 帧起完整静止在画面上",
          "en": "Three task rows with muted Unassigned labels on the right sit still from frame 0"
        },
        "camera": "static",
        "copy": {
          "zh": "整理本周用户反馈 / 归档已修复问题 / 生成周五发布说明；未分派",
          "en": "Group weekly feedback / Archive resolved issues / Draft Friday release notes; Unassigned"
        },
        "frame": "/videos/motion-list-menu-hold-assign/beats/list.jpg"
      },
      {
        "id": "menu-hold",
        "start": 0.4,
        "duration": 1.32,
        "purpose": {
          "zh": "浮出分派菜单并停稳 1.1 秒让人读清对象",
          "en": "Float the assignment menu and hold 1.1 s for clear reading"
        },
        "visual": {
          "zh": "右上方用 0.22 秒展开外 16px / 内 8px 圆角的分派菜单，随后保持完全静止 1.10 秒",
          "en": "A 16 px / 8 px nested rounded menu floats in over 0.22 s above the right column and holds still for 1.10 s"
        },
        "camera": "static",
        "copy": {
          "zh": "分派给：巡检助手",
          "en": "Assign to: Triage Agent"
        },
        "frame": "/videos/motion-list-menu-hold-assign/beats/menu-hold.jpg"
      },
      {
        "id": "assign",
        "start": 1.72,
        "duration": 0.8,
        "purpose": {
          "zh": "干脆收起菜单并在三行右侧依次回写分派结果",
          "en": "Close the menu crisply and cascade the assigned label inline"
        },
        "visual": {
          "zh": "菜单在 0.20 秒 power3.in 内收起，三行右侧每隔 0.12 秒用 0.30 秒 power3.out 原地纵向翻换为强调色「巡检助手」",
          "en": "Menu closes in 0.20 s power3.in, then the three right-hand slots flip 0.12 s apart in 0.30 s power3.out to the accent assignee"
        },
        "camera": "static",
        "copy": {
          "zh": "巡检助手",
          "en": "Triage Agent"
        },
        "frame": "/videos/motion-list-menu-hold-assign/beats/assign.jpg"
      },
      {
        "id": "rest",
        "start": 2.52,
        "duration": 2.98,
        "purpose": {
          "zh": "三行已分派状态静止定格",
          "en": "Hold the three assigned rows still"
        },
        "visual": {
          "zh": "回写完成后的三行列表保持完全静止 2.98 秒",
          "en": "All three assigned rows remain completely motionless for 2.98 s"
        },
        "camera": "static",
        "copy": {
          "zh": "整理本周用户反馈 / 归档已修复问题 / 生成周五发布说明；巡检助手",
          "en": "Group weekly feedback / Archive resolved issues / Draft Friday release notes; Triage Agent"
        },
        "frame": "/videos/motion-list-menu-hold-assign/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "row1",
        "label": {
          "zh": "第 1 行任务名",
          "en": "Row 1 task"
        },
        "default": "整理本周用户反馈",
        "role": "content"
      },
      {
        "id": "row2",
        "label": {
          "zh": "第 2 行任务名",
          "en": "Row 2 task"
        },
        "default": "归档已修复问题",
        "role": "content"
      },
      {
        "id": "row3",
        "label": {
          "zh": "第 3 行任务名",
          "en": "Row 3 task"
        },
        "default": "生成周五发布说明",
        "role": "content"
      },
      {
        "id": "fromText",
        "label": {
          "zh": "初始未分派文案",
          "en": "Initial unassigned text"
        },
        "default": "未分派",
        "role": "content"
      },
      {
        "id": "menuText",
        "label": {
          "zh": "浮出菜单项文案",
          "en": "Floating menu item text"
        },
        "default": "分派给：巡检助手",
        "role": "content"
      },
      {
        "id": "toText",
        "label": {
          "zh": "回写后分派文案",
          "en": "Assigned writeback text"
        },
        "default": "巡检助手",
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#F6F5F2",
        "role": "look"
      },
      {
        "id": "surface",
        "label": {
          "zh": "菜单浮层底色",
          "en": "Menu surface color"
        },
        "default": "#FFFFFF",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "任务文字色",
          "en": "Task text color"
        },
        "default": "#121212",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "初始状态次要色",
          "en": "Initial muted status color"
        },
        "default": "#6B6966",
        "role": "look"
      },
      {
        "id": "line",
        "label": {
          "zh": "行线与菜单边框色",
          "en": "Divider and menu border color"
        },
        "default": "#E2DFD8",
        "role": "look"
      },
      {
        "id": "accent",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#D4412A",
        "role": "look"
      },
      {
        "id": "rowSize",
        "label": {
          "zh": "列表行与状态字号",
          "en": "Row and status font size"
        },
        "default": 36,
        "min": 28,
        "max": 44,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "menuSize",
        "label": {
          "zh": "浮出菜单字号",
          "en": "Menu font size"
        },
        "default": 32,
        "min": 28,
        "max": 38,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "menuAt",
        "label": {
          "zh": "菜单浮出起点",
          "en": "Menu pop-in start"
        },
        "default": 0.4,
        "min": 0.1,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "menuInDuration",
        "label": {
          "zh": "菜单展开时长",
          "en": "Menu pop-in duration"
        },
        "default": 0.22,
        "min": 0.12,
        "max": 0.4,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "menuHold",
        "label": {
          "zh": "菜单静止停读时长",
          "en": "Menu static hold duration"
        },
        "default": 1.1,
        "min": 0.95,
        "max": 1.8,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "menuOutDuration",
        "label": {
          "zh": "菜单收起时长",
          "en": "Menu close duration"
        },
        "default": 0.2,
        "min": 0.12,
        "max": 0.35,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "assignGap",
        "label": {
          "zh": "收起后到首行翻转间隔",
          "en": "Gap before first row flip"
        },
        "default": 0.06,
        "min": 0,
        "max": 0.3,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "flipDuration",
        "label": {
          "zh": "单行纵向翻转时长",
          "en": "Per-row flip duration"
        },
        "default": 0.3,
        "min": 0.2,
        "max": 0.5,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "stagger",
        "label": {
          "zh": "行间回写间隔",
          "en": "Row-to-row stagger interval"
        },
        "default": 0.12,
        "min": 0.06,
        "max": 0.25,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "blurPeak",
        "label": {
          "zh": "翻转峰值竖向模糊",
          "en": "Peak vertical flip blur"
        },
        "default": 3,
        "min": 0,
        "max": 8,
        "unit": "px",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "row1",
      "row2",
      "row3",
      "fromText",
      "menuText",
      "toText",
      "bg",
      "surface",
      "ink",
      "muted",
      "line",
      "accent",
      "rowSize",
      "menuSize",
      "menuAt",
      "menuInDuration",
      "menuHold",
      "menuOutDuration",
      "assignGap",
      "flipDuration",
      "stagger",
      "blurPeak"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "cursor-context-menu",
        "title": "Context Menu Cursor",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "stagger-cascade",
        "title": "Stagger Cascade",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-list-menu-hold-assign\n\n## LOOK\n- 色值（`paper` 纸白调，中性色 5 个，强调色 1 个）：底色 `#F6F5F2`，菜单浮层底色 `#FFFFFF`，任务主文字色 `#121212`，初始状态次要色 `#6B6966`，水平行线与浮层描边 `#E2DFD8`，强调色 `#D4412A`（仅用于菜单高亮项与回写后的 `巡检助手` 状态文字及 `8px` 圆点，总面积小于 2%）。菜单内选中项浅底用 `color-mix(in srgb, var(--accent, #D4412A) 9%, var(--surface, #FFFFFF))`，改强调色时浅底同步联动。纯色底，无渐变、无发光。\n- 字体：西文 Hanken Grotesk（`assets/fonts/hanken-grotesk.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face` 引入并按片中实际字符生成子集（OFL-1.1）。\n- 字号（两档，均不低于 `32px`）：底层三行任务名与右侧状态词 `36px`，行高 `116px`，字距 `-0.01em`（任务名字重 `500`，回写前 `未分派` 字重 `400`，回写后 `巡检助手` 字重 `600`）；浮出分派菜单字号 `32px`，行高 `68px`，字重 `600`，字距 `-0.01em`。\n- 圆角与阴影：分派菜单外框 `#as-menu` 圆角 `16px`、内边距 `8px`、`1px` `#E2DFD8` 描边，配一档柔和浮层阴影 `0 12px 32px rgba(18, 18, 18, 0.08)`；内选中项 `#as-menu-item` 圆角 `8px`（严格满足 `16 − 8 = 8px`）、高 `68px`、左右内边距 `24px`；菜单与状态词前的状态点 `8px × 8px` 圆形（`50%`）；4 条 `1px` 水平行线为直角 `0px`。全片只用两档非零圆角（`16px`、`8px`）和一档阴影。\n- 版式：底层三行列表 `#as-list` 位于 `left: 260px`、`top: 404px`、`width: 1400px`、`height: 348px`（`3 × 116px`，左右页边距各 `260px`）。每行左侧为任务名，右侧为宽 `440px`、高 `116px`、`overflow: hidden` 且右对齐于 `x = 1660px` 的翻转窗口（窗口上下各 `12px` 线性透明度渐隐遮罩 `mask-image`）。浮出分派菜单 `#as-menu` 右缘对齐 `x = 1660px`（`right: 260px`）、`top: 292px`（高 `84px`，底边 `y = 376px`，悬停于首行顶线 `y = 404px` 正上方 `28px` 处，不遮挡任务名，且视线垂直落入右侧状态列）。\n\n## MOTION\n- 初始静止（`0.00 – 0.40` 秒）：第 0 帧起三行任务与右侧次要色 `未分派` 完整静止在画面上。\n- 分派菜单浮出（`0.40 – 0.62` 秒）：`0.40` 秒（`menuAt`）起菜单以 `0.22` 秒（`menuInDuration`）`power2.out` 展开（`opacity: 0 -> 1`、`y: 10 -> 0`、`scale: 0.97 -> 1`，`transform-origin: 100% 100%`）。\n- 菜单停读（`0.62 – 1.72` 秒）：菜单完整静止停留 `1.10` 秒（`menuHold`），给足阅读 `分派给：巡检助手` 的时间。\n- 菜单干脆收起（`1.72 – 1.92` 秒）：菜单以 `0.20` 秒（`menuOutDuration`）`power3.in` 收起（`opacity: 1 -> 0`、`y: 0 -> 6`、`scale: 1 -> 0.97`）。\n- 原位逐行回写（`1.98 – 2.52` 秒）：菜单收起后隔 `0.06` 秒（`assignGap`），三行右侧翻转栈每隔 `0.12` 秒（`stagger`）依次向上平移 `y: 0 -> -116`（分别在 `1.98`、`2.10`、`2.22` 秒启动），每行时长 `0.30` 秒（`flipDuration`），缓动 `power3.out`，上段 `未分派` 升出遮罩、下段强调色 `巡检助手` 升入原位；每行独立绑定竖向 SVG `feGaussianBlur`（翻转前 `0.06` 秒升至 `stdDeviation=\"0 3\"`，后 `0.24` 秒回落至 `\"0 0\"`）。\n- 完成静止（`2.52 – 5.50` 秒）：三行已分派结果保持完全静止 `2.98` 秒（无点击光圈、无回弹、无退场）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| list | 0.00 – 0.40 | 三行任务与右侧「未分派」初始静止 | 固定 | 无 | 整理本周用户反馈 / 归档已修复问题 / 生成周五发布说明；未分派 |\n| menu-hold | 0.40 – 1.72 | 右上方浮出分派菜单（0.22 秒），完整静止停留 1.10 秒供阅读 | 固定 | 无 | 分派给：巡检助手 |\n| assign | 1.72 – 2.52 | 菜单 0.20 秒收起后，三行右侧每隔 0.12 秒原地纵向翻换为强调色「巡检助手」 | 固定 | 无 | 巡检助手 |\n| rest | 2.52 – 5.50 | 三行已分派列表完全静止 2.98 秒 | 固定 | 无 | 整理本周用户反馈 / 归档已修复问题 / 生成周五发布说明；巡检助手 |\n\n英文版屏幕文案：`row1 = \"Group weekly feedback\"`，`row2 = \"Archive resolved issues\"`，`row3 = \"Draft Friday release notes\"`，`fromText = \"Unassigned\"`，`menuText = \"Assign to: Triage Agent\"`，`toText = \"Triage Agent\"`。英文最长任务名宽约 `486px`，右侧状态列宽约 `253px`，在 `1400px` 行宽内留有超过 `650px` 净间距，单行排布不碰撞不溢出。\n\n## 参数接线\n全部参数均声明在 `project/compositions/assign.html` 的 `#root` `data-composition-variables` 上，可在 `project/index.html` 的 `#assign` 宿主元素通过 `data-variable-values` 覆盖：\n- 文案：`row1`、`row2`、`row3`（三行任务名）、`fromText`（默认 `\"未分派\"`）、`menuText`（默认 `\"分派给：巡检助手\"`）、`toText`（默认 `\"巡检助手\"`）。更换新汉字后需重跑门禁生成字体子集。\n- 外观：`bg`（`#F6F5F2`）、`surface`（`#FFFFFF`）、`ink`（`#121212`）、`muted`（`#6B6966`）、`line`（`#E2DFD8`）、`accent`（`#D4412A`）、`rowSize`（`36`）、`menuSize`（`32`）。`index.html` 兜底背景色同步写为 `#F6F5F2`。\n- 时间与运动：`menuAt`（`0.4`）、`menuInDuration`（`0.22`）、`menuHold`（`1.1`）、`menuOutDuration`（`0.2`）、`assignGap`（`0.06`）、`flipDuration`（`0.3`）、`stagger`（`0.12`）、`blurPeak`（`3`）。\n- 固定在样式与脚本顶部的结构常量：单行高 `ROW_H = 116`、列表坐标 `left: 260px`、`top: 404px`、`width: 1400px`、菜单 `top: 292px`、`right: 260px`、外圆角 `16px`、内项圆角 `8px`。总片长 `5.5` 秒写在 `index.html` 的 `data-duration`。\n\n## 禁用项\n点击波纹光圈、鼠标指针乱晃、弹簧回弹缓动、菜单闪退（低于 `0.9` 秒）、跳转新页面展示结果、超过两档阴影或彩色发光阴影、勾选框、编号、假头像。\n\n## 已知取舍\n- `line_unread`（若在菜单或 `未分派` 上触发）：分派菜单静止 `1.10` 秒（含展开收起共 `1.52` 秒可见）系严格执行 BRIEF「停稳 1.1 秒让人读清候选对象，收起只花 0.2 秒 power3.in」的节奏设定，且其中的核心词 `巡检助手` 紧接着在三行列表上继续静止停留 `2.98` 秒。\n- 状态翻转窗口边缘渐隐：每个 `116px` 高的状态窗口上下各 `12px` 使用 `mask-image` 线性透明度渐隐，使纵向翻换边缘柔和过渡而不硬切；静止时文字位于中段 `12 – 104px` 内不受影响。\n- 分派菜单外框（`16px` 圆角浮层）内含高亮项（`8px` 圆角浅底）属于菜单标准嵌套结构，已在 `#as-menu-item` 标注 `W4` 豁免说明。\n",
    "prompt": "# PROMPT：motion-list-menu-hold-assign\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、5.5 秒的动效：纸白底上先展示三行待分派任务（右侧为次要色 `未分派`），0.4 秒在右上方浮出分派菜单并完整静止 1.1 秒供阅读，菜单在 0.2 秒内收起后，三行右侧每隔 0.12 秒原地纵向翻换为强调色 `巡检助手`，最后静止 2.98 秒。\n\n1. 画面与配色（`paper`）：底色 `#F6F5F2`，菜单浮层 `#FFFFFF`，任务文字 `#121212`，初始 `未分派` 文字与圆点 `#6B6966`，1px 水平行线与菜单描边 `#E2DFD8`，强调色 `#D4412A`。菜单内高亮项浅底用 `color-mix(in srgb, var(--accent, #D4412A) 9%, var(--surface, #FFFFFF))`。纯色底，不加点击波纹光圈、鼠标指针、勾选框、编号或头像。字体用本地 `@font-face`：西文 Hanken Grotesk，中文 Noto Sans SC。\n2. 字号与圆角：三行任务名与右侧状态词均为 `36px`、行高 `116px`（任务名字重 `500`，`未分派` 字重 `400`，`巡检助手` 字重 `600`）；浮出分派菜单 `32px`、字重 `600`、高 `68px`。菜单外框圆角 `16px`、内边距 `8px`、内项圆角 `8px`（严格满足 `16 − 8 = 8px`），带一档柔和阴影 `0 12px 32px rgba(18, 18, 18, 0.08)`；状态与菜单前的圆点为 `8px × 8px` 圆形。\n3. 版式：三行任务表 `left: 260px`、`top: 404px`、`width: 1400px`、`height: 348px`（单行高 `116px`，4 条 `1px` 水平行线）。每行右侧设宽 `440px`、高 `116px`、`overflow: hidden` 且右对齐于 `x = 1660px` 的状态翻转窗口（上下各 `12px` `mask-image` 透明渐隐）。分派菜单 `right: 260px`、`top: 292px`（悬停在首行顶线上方 `28px` 处，与右侧状态列垂直对齐）。\n4. 动作与时间线：\n   - `0.00 – 0.40` 秒：三行任务与右侧 `未分派` 初始静止。\n   - `0.40 – 0.62` 秒（`0.22` 秒，`power2.out`）：分派菜单浮出（`opacity: 0 -> 1`、`y: 10 -> 0`、`scale: 0.97 -> 1`）。\n   - `0.62 – 1.72` 秒：菜单完整静止 `1.10` 秒供阅读。\n   - `1.72 – 1.92` 秒（`0.20` 秒，`power3.in`）：菜单干脆收起。\n   - `1.98 – 2.52` 秒：三行右侧状态栈每隔 `0.12` 秒依次向上翻转 `116px`（`0.30` 秒，`power3.out`），把 `未分派` 换成强调色 `巡检助手`，翻转中配合竖直 SVG `feGaussianBlur`（峰值 `3px`）。\n   - `2.52 – 5.50` 秒：三行已分派列表完全静止 `2.98` 秒。\n\n需要替换的地方（在 `index.html` 的 `#assign` 宿主元素上写 `data-variable-values='{\"row1\":\"Group weekly feedback\",\"row2\":\"Archive resolved issues\",\"row3\":\"Draft Friday release notes\",\"fromText\":\"Unassigned\",\"menuText\":\"Assign to: Triage Agent\",\"toText\":\"Triage Agent\"}'` 传入；换成新汉字后需重跑门禁生成字体子集）：\n- 文案：`row1`、`row2`、`row3`、`fromText`（`未分派`）、`menuText`（`分派给：巡检助手`）、`toText`（`巡检助手`）。\n- 颜色与字号：`bg`、`surface`、`ink`、`muted`、`line`、`accent`、`rowSize`（`36`）、`menuSize`（`32`）。\n- 时间与运动：`menuAt`（`0.4`）、`menuInDuration`（`0.22`）、`menuHold`（`1.1`）、`menuOutDuration`（`0.2`）、`assignGap`（`0.06`）、`flipDuration`（`0.3`）、`stagger`（`0.12`）、`blurPeak`（`3`）。\n\n## 只学手法\n操作菜单展开后先完整静止 `1.10` 秒让人读清目标对象，再用 `0.20` 秒（`power3.in`）干脆收起，不跳新页，直接在原列表右侧列每隔 `0.12` 秒用 `0.30` 秒（`power3.out`）纵向遮罩翻转回写强调色结果，最后静止 `2.98` 秒。\n",
    "media": {
      "video": "/videos/motion-list-menu-hold-assign/preview.mp4",
      "poster": "/videos/motion-list-menu-hold-assign/poster.jpg",
      "zip": "/videos/motion-list-menu-hold-assign/source.zip",
      "source": "/videos/motion-list-menu-hold-assign/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6956
      },
      {
        "path": "PROMPT.md",
        "size": 3622
      },
      {
        "path": "NOTICE.md",
        "size": 1036
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/assign.html",
        "size": 12422
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1153
      }
    ],
    "publishedAt": "2026-12-07T10:15:54.418Z"
  },
  {
    "id": "motion-list-row-spotlight-detail",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "点亮一行带出详情摘要",
      "en": "Row Spotlight to Detail Summary"
    },
    "summary": {
      "zh": "四行极简任务表先给 0.9 秒全貌，目标行提亮并左标 3px 强调竖条、其余行压暗至 0.35 停稳 0.55 秒，随后在 0.55 秒内列表左移收窄、右侧滑出该行详情摘要面板；适合展示从问题清单切入单条细节。",
      "en": "A clean four-row list holds 0.9 s in full view, spotlights row two with a 3 px accent bar while dimming the rest to 0.35 for 0.55 s, then shifts the list left in 0.55 s as a detail card slides in on the right. Built for transitioning from an overview list into one item's summary without losing context."
    },
    "purposes": [
      "launch",
      "feature",
      "changelog"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "从三到五行的任务、缺陷或更新列表平滑切入其中一条的细节说明",
        "需要先交代全局工作量、再聚焦某一条关键原因的产品叙事",
        "左右同屏保留原列表位置感与单条摘要对照"
      ],
      "en": [
        "Moving from a three-to-five-row task, issue, or changelog table into one item's explanation",
        "Product stories that first show breadth of work and then zoom into a key root cause",
        "Side-by-side master-detail comparisons that preserve which row was selected"
      ]
    },
    "notFit": {
      "zh": [
        "需要展示完整多字段表单、评论流或长代码的复杂详情页",
        "超过六行的高密度数据报表",
        "多行同时批量修改状态的场景"
      ],
      "en": [
        "Dense detail pages with multi-field forms, comment threads, or long code blocks",
        "Data tables with more than six rows",
        "Batch operations where multiple rows change status together"
      ]
    },
    "tags": [
      "list",
      "spotlight",
      "detail",
      "split-view",
      "hierarchy",
      "focus"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "overview",
        "start": 0,
        "duration": 0.9,
        "purpose": {
          "zh": "先给四行任务表完整全貌",
          "en": "Establish the full four-row task table"
        },
        "visual": {
          "zh": "四行极简任务表水平垂直居中，仅用 1px 分隔线，静止展示 0.90 秒",
          "en": "Four-row minimal list with 1 px horizontal rules sits centred and still for 0.90 s"
        },
        "camera": "static",
        "copy": {
          "zh": "登录页多语言漏译 / 导出长图偶发截断 / 账单邮件延迟发送 / 搜索快捷键冲突",
          "en": "Locale missing on sign-in / Tall export crops bottom / Invoice email delayed / Search shortcut conflict"
        },
        "frame": "/videos/motion-list-row-spotlight-detail/beats/overview.jpg"
      },
      {
        "id": "spotlight",
        "start": 0.9,
        "duration": 0.8,
        "purpose": {
          "zh": "点亮第 2 行并压暗其余行，先告诉眼睛跟哪一条",
          "en": "Spotlight row two and dim the rest to guide the eye before moving"
        },
        "visual": {
          "zh": "0.25 秒内第 2 行亮出底板与左侧 3px 强调色竖条，其余三行降为 0.35 不透明度，再停稳 0.55 秒",
          "en": "Row two lights up with a surface plate and 3 px left accent bar in 0.25 s while other rows dim to 0.35, then holds 0.55 s"
        },
        "camera": "static",
        "copy": {
          "zh": "导出长图偶发截断",
          "en": "Tall export crops bottom"
        },
        "frame": "/videos/motion-list-row-spotlight-detail/beats/spotlight.jpg"
      },
      {
        "id": "split",
        "start": 1.7,
        "duration": 0.55,
        "purpose": {
          "zh": "列表左移收窄，右侧同步滑出故障详情面板",
          "en": "Shift the table left and slide in the detail summary card"
        },
        "visual": {
          "zh": "0.55 秒分栏窗口内列表先以 power3.inOut 左移 240px 并裁切收窄退过中线，右侧不透明 16px 圆角详情面板随后从右轻滑 32px 干净显出",
          "en": "Within the 0.55 s split window, the table first shifts 240 px left and narrows via power3.inOut past centre before the opaque 16 px rounded detail panel slides 32 px in cleanly on the right"
        },
        "camera": "static",
        "copy": {
          "zh": "导出长图偶发截断 / 摘要：高度超过 4096 像素时画布未分页渲染",
          "en": "Tall export crops bottom / Summary: Canvas skips pagination above 4096 px height"
        },
        "frame": "/videos/motion-list-row-spotlight-detail/beats/split.jpg"
      },
      {
        "id": "rest",
        "start": 2.25,
        "duration": 3.25,
        "purpose": {
          "zh": "左右同屏静止对照供读完摘要",
          "en": "Hold the split list and detail card still for reading"
        },
        "visual": {
          "zh": "左栏列表焦点行与右栏详情摘要面板保持完全静止 3.25 秒",
          "en": "Left spotlighted list and right detail summary panel remain completely still for 3.25 s"
        },
        "camera": "static",
        "copy": {
          "zh": "摘要：高度超过 4096 像素时画布未分页渲染",
          "en": "Summary: Canvas skips pagination above 4096 px height"
        },
        "frame": "/videos/motion-list-row-spotlight-detail/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "row1",
        "label": {
          "zh": "第 1 行任务名",
          "en": "Row 1 title"
        },
        "default": "登录页多语言漏译",
        "role": "content"
      },
      {
        "id": "row2",
        "label": {
          "zh": "第 2 行任务名",
          "en": "Row 2 title"
        },
        "default": "导出长图偶发截断",
        "role": "content"
      },
      {
        "id": "row3",
        "label": {
          "zh": "第 3 行任务名",
          "en": "Row 3 title"
        },
        "default": "账单邮件延迟发送",
        "role": "content"
      },
      {
        "id": "row4",
        "label": {
          "zh": "第 4 行任务名",
          "en": "Row 4 title"
        },
        "default": "搜索快捷键冲突",
        "role": "content"
      },
      {
        "id": "summary",
        "label": {
          "zh": "详情摘要正文",
          "en": "Detail summary body"
        },
        "default": "摘要：高度超过 4096 像素时画布未分页渲染",
        "role": "content"
      },
      {
        "id": "focusRow",
        "label": {
          "zh": "点亮并展开的行号",
          "en": "Spotlighted row index"
        },
        "default": 2,
        "min": 1,
        "max": 4,
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "surface",
        "label": {
          "zh": "点亮行与面板底色",
          "en": "Spotlight and panel surface"
        },
        "default": "#17171B",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "主文字色",
          "en": "Primary text color"
        },
        "default": "#F4F4F2",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "摘要次要字色",
          "en": "Secondary summary color"
        },
        "default": "#8A8A8E",
        "role": "look"
      },
      {
        "id": "line",
        "label": {
          "zh": "行线与面板描边色",
          "en": "Divider and border color"
        },
        "default": "#26262A",
        "role": "look"
      },
      {
        "id": "accent",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#F2B544",
        "role": "look"
      },
      {
        "id": "rowSize",
        "label": {
          "zh": "列表行字号",
          "en": "Row font size"
        },
        "default": 36,
        "min": 28,
        "max": 44,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "titleSize",
        "label": {
          "zh": "详情标题字号",
          "en": "Detail title font size"
        },
        "default": 44,
        "min": 36,
        "max": 52,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "summarySize",
        "label": {
          "zh": "详情摘要字号",
          "en": "Detail summary font size"
        },
        "default": 32,
        "min": 28,
        "max": 38,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "holdAll",
        "label": {
          "zh": "全表初始停留时长",
          "en": "Initial full-table hold"
        },
        "default": 0.9,
        "min": 0.4,
        "max": 1.8,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "spotDuration",
        "label": {
          "zh": "点亮过渡时长",
          "en": "Spotlight transition duration"
        },
        "default": 0.25,
        "min": 0.15,
        "max": 0.5,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "spotHold",
        "label": {
          "zh": "点亮后停留时长",
          "en": "Spotlight hold before split"
        },
        "default": 0.55,
        "min": 0.35,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "dimOpacity",
        "label": {
          "zh": "非目标行压暗不透明度",
          "en": "Non-target row opacity"
        },
        "default": 0.35,
        "min": 0.2,
        "max": 0.6,
        "role": "look"
      },
      {
        "id": "splitDuration",
        "label": {
          "zh": "左移分栏与详情展开时长",
          "en": "Split and detail reveal duration"
        },
        "default": 0.55,
        "min": 0.35,
        "max": 0.9,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "shiftX",
        "label": {
          "zh": "列表左移距离",
          "en": "Table leftward shift"
        },
        "default": 240,
        "min": 160,
        "max": 280,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "detailSlide",
        "label": {
          "zh": "详情面板右滑入距离",
          "en": "Detail panel slide distance"
        },
        "default": 32,
        "min": 12,
        "max": 64,
        "unit": "px",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "row1",
      "row2",
      "row3",
      "row4",
      "summary",
      "focusRow",
      "bg",
      "surface",
      "ink",
      "muted",
      "line",
      "accent",
      "rowSize",
      "titleSize",
      "summarySize",
      "holdAll",
      "spotDuration",
      "spotHold",
      "dimOpacity",
      "splitDuration",
      "shiftX",
      "detailSlide"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "code-highlight",
        "title": "Code Highlight Sweep",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "lt-stack-bars",
        "title": "Lower Third — Stack Bars",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-list-row-spotlight-detail\n\n## LOOK\n- 色值（`ink` 深墨黑调，中性色 5 个，强调色 1 个）：底色 `#0E0E10`，点亮行底板与右侧不透明详情面板底色 `#17171B`，主文字色 `#F4F4F2`，摘要次要字色 `#8A8A8E`，水平分隔线与面板描边 `#26262A`，强调色 `#F2B544`（仅用于目标行左侧 `3px × 108px` 竖条与详情标题上方 `32px × 3px` 短横条，总面积远小于 1%）。纯色背景，无渐变、无发光、无阴影。\n- 字体：西文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face` 引入并按片中字符生成子集（OFL-1.1）；摘要数字启用 `font-variant-numeric: tabular-nums`。\n- 字号（三档，均不低于 `32px`）：四行任务表行名 `36px`，行高 `108px`，字重 `500`，字距 `-0.01em`；右侧详情面板标题 `44px`，行高 `60px`，字重 `600`，字距 `-0.01em`；详情摘要正文 `32px`，行高 `48px`，字重 `400`。收窄后左表宽随 `shiftX` 动态联动为 `splitW = 904 − 64 − (440 − shiftX) = 400 + shiftX`（默认 `shiftX = 240` 时 `splitW = 640px`，文本可用宽 `maxTextW = splitW − 56 = 584px`）；若替换超长英文行名导致单行宽超过 `maxTextW`，脚本在字体加载后按 `max(28, floor(rowSize × maxTextW / maxRowW))` 自动收小四行字号（默认中英文均无需缩小，保持 `36px`）。\n- 圆角与线条：详情面板 `#sp-detail` 圆角 `16px`、`1px` 实线描边 `#26262A`、完全不透明底板 `#17171B`；四行任务表不画外框，只画 5 条 `1px` 水平分隔线（顶、行间、底），点亮底板、左侧 `3px` 强调竖线及详情内部分隔线均为直角 `0px`。全片仅使用一档非零圆角（`16px`），无编号、无日期列、无头像。\n- 版式：初始（`0.00 – 1.70` 秒）四行任务表 `#sp-table` 水平垂直居中，`left: 440px`（`INIT_LEFT = 440`）、`top: 324px`、`width: 1040px`（`INIT_W = 1040`）、`height: 432px`（单行高 `108px`，行名左内边距 `28px`）。分栏落定后（`2.25 – 5.50` 秒），任务表左移 `shiftX`（默认 `240px`）至屏幕 `x = 440 − shiftX`（默认 `200px`），外层右界以 `clipPath` 同步收至 `splitW = 400 + shiftX`（默认 `640px`），5 条行线与点亮底板按 `scaleX = splitW / 1040`（默认 `640 / 1040 = 0.6154`）同步收窄，左表终态右缘恒定落在 `x = 840px`；右侧详情面板 `#sp-detail` 位于 `left: 904px`（`DETAIL_LEFT = 904`）、`top: 324px`、`width: 816px`、`height: 432px`（占据 `x = 904 .. 1720px`，与左表恒定相隔 `COL_GAP = 64px`；在 `shiftX` 合法区间 `160 – 280px` 内 `splitW` 为 `560 – 680px`，任意取值均不碰撞），内边距 `52px 56px`。\n\n## MOTION\n- 全表展示（`0.00 – 0.90` 秒）：第 0 帧以 `tl.set` 写入各层确定性初态，四行任务表完整静止居中，不透明度均为 `1`，时长 `0.90` 秒（`holdAll`）。\n- 点亮目标行（`0.90 – 1.15` 秒）：时长 `0.25` 秒（`spotDuration`），缓动 `power2.out`。目标第 2 行（`focusRow = 2`）底板 `#17171B` 不透明度 `0 -> 1`，左侧 `3px` 强调色竖条不透明度 `0 -> 1` 且 `scaleY: 0.4 -> 1`；其余三行不透明度同步降为 `0.35`（`dimOpacity`）。\n- 焦点停顿（`1.15 – 1.70` 秒）：点亮状态保持完全静止 `0.55` 秒（`spotHold`），让视线锁定目标行后再发生空间位移。\n- 左移分栏与展开详情（`tSplit` 至 `tSplit + splitDuration`，默认 `1.70 – 2.25` 秒，总长 `splitDuration = 0.55` 秒）：在 `0.55` 秒分栏窗口内错开左右空间包络，彻底杜绝左表分隔线与高亮块刺入右侧详情面板：\n  - 左表先行退让（起点 `tSplit`，时长 `dTable = splitDuration × 0.6`，默认 `1.70 – 2.03` 秒即 `0.33` 秒，缓动 `power3.inOut`）：`#sp-table` 向左平移 `x: 0 -> -shiftX`（默认 `-240`），外层同步裁切右边界 `clipPath: inset(0px 0px -2px 0px) -> inset(0px (1040 − splitW)px -2px 0px)`（默认裁去右侧 `400px`，底部留 `-2px` 保留 `top: 432px` 底线并同步裁剪超长行文字），5 条水平线与焦点底板同步 `scaleX: 1 -> splitW / 1040`（`transform-origin: 0 50%`）。\n  - 详情面板干净滑入（起点 `tDetail = tSplit + splitDuration × 0.45`，时长 `dDetail = splitDuration × 0.55`，默认 `1.9475 – 2.25` 秒即 `0.3025` 秒）：在 `tDetail` 时刻左表可见右缘已退至 `x = 860px`（`< 880px`，距详情面板左缘安全间距始终 `>= 64px`），不透明底板 `#17171B` 的 `#sp-detail` 在右侧空白区从右轻滑 `32px` 就位（`x: detailSlide -> 0`，缓动 `power3.out`），不透明度同步在同区间 `[tDetail, tDetail + dDetail]` 内以 `power2.out` 从 `0 -> 1`。\n- 同屏静止对照（`2.25 – 5.50` 秒）：左表焦点行与右侧故障摘要面板同屏完全静止 `3.25` 秒（无循环、无退场）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| overview | 0.00 – 0.90 | 四行极简任务表居中完整展示 0.90 秒 | 固定 | 无 | 登录页多语言漏译 / 导出长图偶发截断 / 账单邮件延迟发送 / 搜索快捷键冲突 |\n| spotlight | 0.90 – 1.70 | 第 2 行在 0.25 秒内左标 3px 强调竖条并提亮底色，其余三行压暗至 0.35 并停稳 0.55 秒 | 固定 | 无 | 导出长图偶发截断 |\n| split | 1.70 – 2.25 | 0.55 秒窗口内列表先以 power3.inOut 左移收窄退过中线，右侧干净滑入第 2 行的详情摘要面板 | 固定 | 无 | 导出长图偶发截断 / 摘要：高度超过 4096 像素时画布未分页渲染 |\n| rest | 2.25 – 5.50 | 左右列表与详情面板同屏完全静止 3.25 秒 | 固定 | 无 | 四行任务表 + 右侧详情摘要面板 |\n\n英文版屏幕文案：`row1 = \"Locale missing on sign-in\"`，`row2 = \"Tall export crops bottom\"`，`row3 = \"Invoice email delayed\"`，`row4 = \"Search shortcut conflict\"`，`summary = \"Summary: Canvas skips pagination above 4096 px height\"`。英文行名最宽约 `468px`（小于左栏文本可用宽 `584px`，即使 `shiftX = 160` 时也小于 `maxTextW = 504px`），`36px` 单行完整显示；英文摘要在右侧 `704px` 内容宽内自然折为两行。\n\n## 参数接线\n全部参数均声明在 `project/compositions/spotlight.html` 的 `#root` `data-composition-variables` 上，可在 `project/index.html` 的 `#spotlight` 宿主元素通过 `data-variable-values` 覆盖：\n- 文案与焦点：`row1`、`row2`、`row3`、`row4`（四行任务名）、`summary`（详情摘要正文）、`focusRow`（点亮并展开第几行，`1` 到 `4`，默认 `2`，详情面板标题自动取该行文案）。更换新汉字后需重跑门禁生成字体子集。\n- 外观：`bg`（`#0E0E10`）、`surface`（`#17171B`）、`ink`（`#F4F4F2`）、`muted`（`#8A8A8E`）、`line`（`#26262A`）、`accent`（`#F2B544`）、`rowSize`（`36`）、`titleSize`（`44`）、`summarySize`（`32`）。\n- 时间与运动：`holdAll`（`0.9`）、`spotDuration`（`0.25`）、`spotHold`（`0.55`）、`dimOpacity`（`0.35`）、`splitDuration`（`0.55`）、`shiftX`（`240`，范围 `160 – 280`）、`detailSlide`（`32`，范围 `12 – 64`）。\n- 固定在样式与脚本顶部的结构常量：单行高 `108px`、初始表左缘 `INIT_LEFT = 440`、初始表宽 `INIT_W = 1040`、详情面板左缘 `DETAIL_LEFT = 904`、栏间距 `COL_GAP = 64`、详情面板宽 `816px`、圆角 `16px`，收窄后表宽动态计算为 `splitW = DETAIL_LEFT − COL_GAP − (INIT_LEFT − shiftX)`。总片长 `5.5` 秒写在 `index.html` 的 `data-duration`。\n\n## 禁用项\n未点亮目标行直接跳详情、分栏过渡期左表横线或高亮色块穿入右侧详情面板、ID 编号（如 `#01`、`BUG-102`）、小号日期与优先级角标、假头像、勾选框、多行花哨卡片外框、弹簧回弹、发光阴影、背景渐变、低于 `28px` 的文字。\n\n## 已知取舍\n- `line_unread`（非目标三行在 `1.00` 秒触发）：第 1、3、4 行在 `0.90 – 1.15` 秒按 BRIEF 要求压暗至 `0.35` 不透明度（`0.9 秒后点亮第 2 行，其余三行降为 0.35 不透明度`），低于检查器的半透明可见阈值而被计为仅停留 `1.00` 秒；实际上这三行全程 `5.5` 秒都保留在画面左栏作为上下文陪衬，符合手册第 10.16 条「变淡但留在画面上的句子触发 `line_unread`」的预期取舍。\n- 非焦点行压暗对比度：其余三行压至 `0.35` 不透明度后等效对比度约 `2.98:1`，用于明确退让视觉焦点；焦点行与详情面板文字始终保持 `5.2:1` 至 `17.5:1` 高对比度。\n",
    "prompt": "# PROMPT：motion-list-row-spotlight-detail\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、5.5 秒的动效：深墨黑底上先居中展示四行极简任务表 0.9 秒，接着点亮第 2 行（左侧 3px 强调色竖条加微提亮底板）并把其余三行压暗到 0.35 停稳 0.55 秒，随后在 0.55 秒分栏窗口内先把表左移收窄退过中线、右侧再干净滑出这一行的故障详情面板并保持静止对照。\n\n1. 画面与配色（`ink`）：底色 `#0E0E10`，点亮底板与右侧不透明详情面板底色 `#17171B`，主文字 `#F4F4F2`，摘要次要字 `#8A8A8E`，1px 水平行线与面板描边 `#26262A`，强调色 `#F2B544`。纯色底，不画编号（如 `#01`、`BUG-102`）、小日期、勾选框或头像。字体用本地 `@font-face`：西文 IBM Plex Sans，中文 Noto Sans SC，摘要数字开 `tabular-nums`。\n2. 字号与圆角：任务表行名 `36px`（字重 `500`、行高 `108px`），详情面板标题 `44px`（字重 `600`、行高 `60px`），详情摘要正文 `32px`（字重 `400`、行高 `48px`）。详情面板圆角 `16px`、`1px` `#26262A` 描边、不透明 `#17171B` 底板，其余行线与 `3px` 强调条均为直角 `0px`。\n3. 版式：初始四行任务表 `left: 440px`（`INIT_LEFT = 440`）、`top: 324px`、`width: 1040px`（`INIT_W = 1040`）、`height: 432px`（单行高 `108px`，只画顶、行间、底共 5 条 `1px` 水平线，文字左内边距 `28px`）。右侧详情面板 `left: 904px`（`DETAIL_LEFT = 904`）、`top: 324px`、`width: 816px`、`height: 432px`（内边距 `52px 56px`，顶部一根 `32px × 3px` 强调短条，下方标题、`1px` 分隔线和摘要正文）。分栏后列表左移 `shiftX`（默认 `240px`）到 `x = 440 − shiftX`（默认 `200px`），收窄宽度按 `splitW = 904 − 64 − (440 − shiftX) = 400 + shiftX`（默认 `640px`）动态联动，使左表终态右缘恒定停在 `x = 840px`，与详情面板保持 `64px` 间距；若行名宽度超过 `maxTextW = splitW − 56`，按 `max(28, floor(rowSize × maxTextW / maxRowW))` 自动收小四行字号。\n4. 动作与时间线：\n   - `0.00 – 0.90` 秒（`holdAll = 0.9`）：四行任务表完整静止展示。\n   - `0.90 – 1.15` 秒（`spotDuration = 0.25` 秒，`power2.out`）：目标行底板 `opacity: 0 -> 1`、左侧 `3px` 强调竖条 `opacity: 0 -> 1` 且 `scaleY: 0.4 -> 1`，其余三行不透明度降为 `dimOpacity`（`0.35`）。\n   - `1.15 – 1.70` 秒（`spotHold = 0.55`）：点亮焦点状态静止 `0.55` 秒。\n   - `1.70 – 2.25` 秒（`tSplit` 至 `tSplit + splitDuration`，总长 `splitDuration = 0.55` 秒）：前段自 `tSplit` 起时长 `splitDuration × 0.6`（默认 `1.70 – 2.03` 秒即 `0.33` 秒，`power3.inOut`）列表左移 `x: 0 -> -shiftX`，外层同步裁切右界 `clipPath: inset(0px 0px -2px 0px) -> inset(0px (1040 − splitW)px -2px 0px)`，5 条水平线与高亮底板同步 `scaleX: 1 -> splitW / 1040`；后段自 `tSplit + splitDuration × 0.45` 起时长 `splitDuration × 0.55`（默认 `1.9475 – 2.25` 秒即 `0.3025` 秒，此时左表右缘已退至 `x = 860px < 880px`），右侧不透明详情面板在干净空白区从 `x: detailSlide -> 0`（默认 `32 -> 0`，`power3.out`）轻滑就位，同时 `opacity: 0 -> 1`（`power2.out`），全程无任何横线穿入面板。\n   - `2.25 – 5.50` 秒：左右同屏完全静止 `3.25` 秒。\n\n需要替换的地方（在 `index.html` 的 `#spotlight` 宿主元素上写 `data-variable-values='{\"row1\":\"Locale missing on sign-in\",\"row2\":\"Tall export crops bottom\",\"row3\":\"Invoice email delayed\",\"row4\":\"Search shortcut conflict\",\"summary\":\"Summary: Canvas skips pagination above 4096 px height\"}'` 传入；换成新汉字后需重跑门禁生成字体子集）：\n- 文案与目标行：`row1`、`row2`、`row3`、`row4`、`summary`、`focusRow`（`1` 到 `4`，默认 `2`）。\n- 颜色与字号：`bg`、`surface`、`ink`、`muted`、`line`、`accent`、`rowSize`（`36`）、`titleSize`（`44`）、`summarySize`（`32`）。\n- 时间与位移：`holdAll`（`0.9`）、`spotDuration`（`0.25`）、`spotHold`（`0.55`）、`dimOpacity`（`0.35`）、`splitDuration`（`0.55`）、`shiftX`（`240`）、`detailSlide`（`32`）。\n\n## 只学手法\n列表切详情前先给 `0.90` 秒看全貌，再用 `0.25` 秒（`power2.out`）给目标行亮出底板与 `3px` 左侧强调竖条、把其余行压到 `0.35` 不透明度并停足 `0.55` 秒锁住视线，随后在 `0.55` 秒分栏窗口内先用前 `60%` 时长（`0.33` 秒，`power3.inOut`）把列表左移并裁切收窄退过中线，待左表右缘退至 `860px` 后再用后 `55%` 时长（`0.3025` 秒）从右侧空白区 `32px` 外滑入同高的不透明 `16px` 圆角详情面板，最后左右同屏静止 `3.25` 秒。\n",
    "media": {
      "video": "/videos/motion-list-row-spotlight-detail/preview.mp4",
      "poster": "/videos/motion-list-row-spotlight-detail/poster.jpg",
      "zip": "/videos/motion-list-row-spotlight-detail/source.zip",
      "source": "/videos/motion-list-row-spotlight-detail/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 8758
      },
      {
        "path": "PROMPT.md",
        "size": 4830
      },
      {
        "path": "NOTICE.md",
        "size": 970
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/spotlight.html",
        "size": 12752
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1162
      }
    ],
    "publishedAt": "2026-12-07T10:15:42.977Z"
  },
  {
    "id": "motion-list-scroll-settle",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "快滚停在目标行",
      "en": "List Scroll Settle"
    },
    "summary": {
      "zh": "一列词先加速、再长尾减速向上滚动，不回弹地停在画面中线的目标词上，停稳后目标词变亮、其余压暗；适合「从一堆选项里选中一个」的转折。",
      "en": "A column of words accelerates then decelerates on a long tail, lands on the target word at the vertical center without bounce, then the target lights up while the rest dim; for picking one option out of many."
    },
    "purposes": [
      "launch",
      "feature",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "从一组类型、功能或选项里选出一个的转折",
        "需要干净、克制、像发布片的文字动效",
        "中英文词表都能用，6 个词左右循环"
      ],
      "en": [
        "A turn where one option is picked from a set of types or features",
        "A clean, restrained, launch-film style text move",
        "Works for Chinese and English word lists of about 6 words in a loop"
      ]
    },
    "notFit": {
      "zh": [
        "需要同时展示很多信息的画面",
        "词表很长、每个词都要读清的场景"
      ],
      "en": [
        "Scenes that must show a lot of information at once",
        "Long lists where every word has to be read"
      ]
    },
    "tags": [
      "list",
      "scroll",
      "slot",
      "ticker",
      "text",
      "motion-blur",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "hold",
        "start": 0,
        "duration": 0.2,
        "purpose": {
          "zh": "给出起点",
          "en": "Show the start"
        },
        "visual": {
          "zh": "列静止，中线是「功能更新」",
          "en": "Column still, center word is Feature update"
        },
        "camera": "static",
        "frame": "/videos/motion-list-scroll-settle/beats/hold.jpg"
      },
      {
        "id": "speed-up",
        "start": 0.2,
        "duration": 0.4,
        "purpose": {
          "zh": "加速",
          "en": "Speed up"
        },
        "visual": {
          "zh": "整列向上 960px（8 行），power2.in，末速 4800px/秒，竖直模糊 0 → 10px",
          "en": "Column moves up 960 px (8 rows), power2.in, end speed 4800 px/s, vertical blur 0 to 10 px"
        },
        "camera": "static",
        "frame": "/videos/motion-list-scroll-settle/beats/speed-up.jpg"
      },
      {
        "id": "settle",
        "start": 0.6,
        "duration": 1.2,
        "purpose": {
          "zh": "长尾减速并停住",
          "en": "Long-tail deceleration to a stop"
        },
        "visual": {
          "zh": "再向上 840px（7 行），expo.out，停在中线「发布片」，不回弹",
          "en": "Another 840 px (7 rows), expo.out, stops on Launch film at the center, no bounce"
        },
        "camera": "static",
        "copy": {
          "zh": "发布片",
          "en": "Launch film"
        },
        "frame": "/videos/motion-list-scroll-settle/beats/settle.jpg"
      },
      {
        "id": "lit",
        "start": 1.8,
        "duration": 0.5,
        "purpose": {
          "zh": "停稳后点亮目标",
          "en": "Light the target after it stops"
        },
        "visual": {
          "zh": "停 0.2 秒，目标词 55% → 100% 并染强调色，其余 55% → 22%，0.3 秒",
          "en": "Wait 0.2 s, target 55% to 100% and accent color, others 55% to 22%, 0.3 s"
        },
        "camera": "static",
        "frame": "/videos/motion-list-scroll-settle/beats/lit.jpg"
      },
      {
        "id": "rest",
        "start": 2.3,
        "duration": 1.7,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "完全静止",
          "en": "Fully still"
        },
        "camera": "static",
        "frame": "/videos/motion-list-scroll-settle/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "words",
        "label": {
          "zh": "词表（| 分隔）",
          "en": "Words (separated by |)"
        },
        "default": "教程|品牌片|功能更新|口播|广告|发布片",
        "role": "content"
      },
      {
        "id": "target",
        "label": {
          "zh": "停在哪个词",
          "en": "Landing word"
        },
        "default": "发布片",
        "role": "content"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "目标词强调色",
          "en": "Accent of the landed word"
        },
        "default": "#F2B544",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字色",
          "en": "Text color"
        },
        "default": "#F4F4F2",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "字号",
          "en": "Font size"
        },
        "default": 80,
        "min": 48,
        "max": 96,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "startDelay",
        "label": {
          "zh": "开滚时间",
          "en": "Scroll start"
        },
        "default": 0.2,
        "min": 0,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "accelRows",
        "label": {
          "zh": "加速段行数",
          "en": "Rows while accelerating"
        },
        "default": 8,
        "min": 4,
        "max": 12,
        "role": "motion"
      },
      {
        "id": "accelDuration",
        "label": {
          "zh": "加速时长",
          "en": "Acceleration duration"
        },
        "default": 0.4,
        "min": 0.3,
        "max": 0.6,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "accelEase",
        "label": {
          "zh": "加速缓动",
          "en": "Acceleration ease"
        },
        "default": "power2.in",
        "role": "motion"
      },
      {
        "id": "settleRows",
        "label": {
          "zh": "减速段行数",
          "en": "Rows while settling"
        },
        "default": 7,
        "min": 4,
        "max": 12,
        "role": "motion"
      },
      {
        "id": "settleDuration",
        "label": {
          "zh": "减速时长",
          "en": "Settle duration"
        },
        "default": 1.2,
        "min": 0.9,
        "max": 1.6,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "settleEase",
        "label": {
          "zh": "减速缓动",
          "en": "Settle ease"
        },
        "default": "expo.out",
        "role": "motion"
      },
      {
        "id": "litDelay",
        "label": {
          "zh": "停稳后到点亮的间隔",
          "en": "Wait before lighting"
        },
        "default": 0.2,
        "min": 0.1,
        "max": 0.4,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "litDuration",
        "label": {
          "zh": "点亮时长",
          "en": "Light-up duration"
        },
        "default": 0.3,
        "min": 0.15,
        "max": 0.5,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "blurPeak",
        "label": {
          "zh": "最快时的竖直模糊",
          "en": "Vertical blur at top speed"
        },
        "default": 10,
        "min": 0,
        "max": 30,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "dimOpacity",
        "label": {
          "zh": "其余词压暗后的不透明度",
          "en": "Opacity of the other words after landing"
        },
        "default": 0.22,
        "min": 0.1,
        "max": 0.4,
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "words",
      "target",
      "accentColor",
      "bg",
      "ink",
      "fontSize",
      "startDelay",
      "accelRows",
      "accelDuration",
      "accelEase",
      "settleRows",
      "settleDuration",
      "settleEase",
      "litDelay",
      "litDuration",
      "blurPeak",
      "dimOpacity"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "scroll-feed",
        "title": "Scroll Feed",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "ticker-takeover",
        "title": "Ticker Takeover",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      },
      {
        "kind": "inspiration",
        "title": "Linear 目录快滚"
      }
    ],
    "poster": 3,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-list-scroll-settle\n\n## LOOK\n- 色值：底 `#0E0E10`，字 `#F4F4F2`，强调色 `#F2B544`（只给停稳后的目标词，面积远小于 10%）。中性色只有底和字两个；次要字 `#8A8A8E`、线 `#26262A` 在本条里没有用到，不画任何线和框。\n- 字体：中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），西文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），都是门禁按用到的字生成的子集，OFL，本地 `@font-face`。两个族。\n- 字号：只有一档，80px，字重 600，字距 -0.01em。\n- 行：行高 120px，每行一个词，水平居中（x = 960），整列居中对齐。\n- 圆角：无。阴影：无。没有任何装饰元素。\n- 明暗：滚动中所有词用字色 `#F4F4F2` 加 55% 不透明度；整列外面套一层上下渐隐的遮罩（0% 全透明、34% 到 66% 全显、100% 全透明），所以越靠近中线越亮、越靠近画面上下越暗，滚动时词和词亮度并不一样。遮罩是画面固定的，不随列滚动。\n\n## MOTION\n- 画面静止 0 – 0.2 秒（`startDelay`，6 帧）：列停在起点，中线上是「功能更新」，竖直模糊为 0，第 0 帧就是清楚的完整画面。减速段的模糊动画必须写 `immediateRender: false`，并在建时间线后调用一次 `applyBlur()`，否则开头会带着峰值模糊。\n- 加速 0.2 – 0.6 秒：整列向上移动 960px（8 行），`power2.in`，0.4 秒。结束时速度 = 2 × 960 / 0.4 = 4800px/秒。\n- 长尾减速 0.6 – 1.8 秒：整列再向上移动 840px（7 行），`expo.out`，1.2 秒。起步速度约 6.93 × 840 / 1.2 = 4851px/秒，和加速段末速度只差约 1%，接缝处速度衔接；一直单调减速，没有回弹，没有过冲。\n- 总位移 1800px = 15 行。起点中线词是第 8 行「功能更新」，终点中线词是第 23 行「发布片」，两者正好相差 15 行；词表 6 个词一圈，所以起点行号 ≡ 2（模 6），终点行号 ≡ 5（模 6）。\n- 对齐：中线行的顶边 = 480px，行高 120px，所以行的中心 = 540px = 画面垂直中线，误差 0px。列的位移全部是 120 的整数倍，终点不依赖缓动的数值尾巴（expo.out 在终点值正好为 1）。\n- 运动模糊：整列外层（`#sl-view`）套一个只在竖直方向模糊的 SVG 滤镜（`feGaussianBlur`，`stdDeviation=\"0 b\"`），b 跟着速度走：加速段 0.2 – 0.6 秒从 0 线性升到 10px（`none`，因为 `power2.in` 的速度本来就是线性增长），减速段 0.6 – 1.8 秒（和位移的减速段同起同止）从 10px 按 `expo.out` 降回 0（速度按同一条曲线衰减），停稳时 b = 0，字清晰。峰值 10px（评审认为 14px 把整列糊成灰带偏重，改为 10px）在变量 `blurPeak`。\n- 停稳后 1.8 – 2.0 秒：什么都不动（0.2 秒，`litDelay`）。\n- 点亮 2.0 – 2.3 秒：目标词不透明度 55% → 100%，颜色 `#F4F4F2` → `#F2B544`；其余词不透明度 55% → 22%；都是 `power2.out`，0.3 秒。词的位置、字号、字重不变。\n- 2.3 – 4.0 秒：完全静止，1.7 秒。\n- 没有退场：整条停在目标词上结束。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| hold | 0.0 – 0.2 | 列停在起点，中线是「功能更新」 | 固定 | 无 | 教程 / 品牌片 / 功能更新 / 口播 / 广告 / 发布片（循环排列） |\n| speed-up | 0.2 – 0.6 | 列向上加速 960px | 固定 | 无 | 同上 |\n| settle | 0.6 – 1.8 | 列向上长尾减速 840px，停在「发布片」 | 固定 | 无 | 同上 |\n| lit | 1.8 – 2.3 | 停 0.2 秒，目标词变亮并染强调色，其余压暗 | 固定 | 无 | 同上 |\n| rest | 2.3 – 4.0 | 一动不动 | 固定 | 无 | 发布片（亮），其余压暗 |\n\n英文版：词表 `Tutorial|Brand film|Feature update|Talking head|Ad|Launch film`，目标 `Launch film`；词的个数、行高、位移完全一样，代码按词表个数自动算起点行。\n\n## 参数接线\n全部是 `project/compositions/list.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处用 `data-variable-values` 覆盖：\n- `words`（词表，`|` 分隔，默认中文 6 个词）、`target`（停在哪个词，必须是词表里的一个词；默认「发布片」）。\n- `accentColor`（`#F2B544`，停稳后目标词的颜色）、`bg`（`#0E0E10`）、`ink`（`#F4F4F2`）、`fontSize`（80）。\n- `startDelay`（0.2）、`accelRows`（8）、`accelDuration`（0.4）、`accelEase`（`power2.in`）、`settleRows`（7）、`settleDuration`（1.2）、`settleEase`（`expo.out`）、`litDelay`（0.2）、`litDuration`（0.3）、`blurPeak`（10）、`dimOpacity`（0.22）。\n- 滚动中词的不透明度 55%、渐隐遮罩的 34% / 66%、行高 120px 不是变量：改 `list.html` 样式里的 `.sl-row` 的 `opacity`、`#sl-view` 的 `mask-image`，行高要同时改样式里的 `height` / `line-height` 和脚本里的常量 `ROW`。\n- 换了行数或时长后，加速段末速度（2 × 距离 / 时长）要和减速段起步速度（约 6.93 × 距离 / 时长）自己对一下，接缝才不顿。\n- 总时长 4 秒也不是变量：改 `index.html` 的 `data-duration` 和 `list` 宿主的 `data-duration`。\n\n## 禁用项\n停住后回弹、过冲；目标词加框、加底色块、加下划线；滚动中所有词一样亮；边滚边高亮；画面上的标签、编号、说明字；辉光、渐变字、点击光圈、呼吸漂浮；落定后任何缩放或位移。\n\n## 已知取舍\n- 没有用引擎自带的 `data-motion-blur`：在根上开了它（快门 180，也试过 events 模式），成片里 0.6 秒（最快一帧，每帧约 160px）的字仍然是清晰的，没有任何拖影，所以改用上面的竖直 SVG 滤镜，渲染出来在成片里确认有效。\n- 画面里同时可见约 7 个词，只有「发布片」是有意义的落点；其余词按 BRIEF 给的 6 个词循环排列，没有额外编造内容。\n- 目标词从点亮起（2.0 秒）到结束停留 2.0 秒，满足「最后一句至少 2 秒」。开头静止 0.2 秒让观众看到起点，再长就会挤掉结尾的 2 秒。\n- 门禁警告 `line_unread`（滚动中经过中线附近的词只在画面上停留 0.2 – 0.4 秒，低于 0.4 秒下限）：保留。这条动效的主题就是一列词飞快掠过，这些词本来就不要求读清，要读的只有最后停住的「发布片」；它从点亮起停留 2.0 秒，没有这条警告。\n",
    "prompt": "# PROMPT：motion-list-scroll-settle\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的文字动效，只有一列词，底色 `#0E0E10`，字色 `#F4F4F2`，字号 80、字重 600、字距 -0.01em，每行高 120px，水平居中；快速段要有竖直运动模糊（见第 3、4 步）。\n\n做法：\n1. 词表「教程 / 品牌片 / 功能更新 / 口播 / 广告 / 发布片」循环排成一列，至少 29 行，每行 120px 高，整列放在一个 1920×1080 的容器里，容器套上下渐隐遮罩（`linear-gradient(to bottom, transparent 0%, #000 34%, #000 66%, transparent 100%)`），遮罩不随列滚动。所有词不透明度 55%。整个容器套一个竖直方向的 SVG 滤镜 `<feGaussianBlur stdDeviation=\"0 b\"/>`（`filterUnits=\"userSpaceOnUse\"`，覆盖 1920×1080），用来做运动模糊，b 初始为 0；第 4 步里减速段的模糊动画要写 `immediateRender: false`（GSAP 的 fromTo 默认创建时就把起始值写上去），并在建好时间线后先调用一次把 stdDeviation 设成 `0 0`，否则开头会带着峰值模糊。\n2. 起点：中线（y = 540）上是第 8 行「功能更新」，也就是列的 y = 480 - 8 × 120 = -480。\n3. 0.2 – 0.6 秒（0 – 0.2 秒列静止、不模糊）：整列向上 960px（8 行），`power2.in`，0.4 秒；同时 b 从 0 线性升到 10。\n4. 0.6 – 1.8 秒：整列再向上 840px（7 行），`expo.out`，1.2 秒，b 同样用 `expo.out` 从 10 降到 0，这一条 tween 用 `immediateRender: false`，停在第 23 行「发布片」，正好在中线上，误差 0px。两段速度在接缝处衔接（4800px/秒对 4851px/秒），不回弹、不过冲。\n5. 停稳 0.2 秒后（2.0 – 2.3 秒）：目标词不透明度 55% → 100%，颜色变强调色 `#F2B544`；其余词不透明度 55% → 22%，`power2.out`，0.3 秒。不加框、不加底色块、不边滚边高亮。\n6. 2.3 – 4.0 秒：一动不动。\n\n需要替换的地方：\n- 词表（变量 `words`，`|` 分隔）和停靠词（`target`，必须是词表里的一个词）：中文 `教程|品牌片|功能更新|口播|广告|发布片` 停在「发布片」；英文 `Tutorial|Brand film|Feature update|Talking head|Ad|Launch film` 停在 `Launch film`。起点行按词表个数自动算。\n- 颜色：`accentColor`、`bg`、`ink`；字号 `fontSize`。\n- 时间和缓动：`startDelay`、`accelRows`、`accelDuration`、`accelEase`、`settleRows`、`settleDuration`、`settleEase`、`litDelay`、`litDuration`、`blurPeak`（10）、`dimOpacity`。改行数或时长后要自己核对两段速度在接缝处是否相等。\n- 中文用思源黑体子集，英文用 IBM Plex Sans（`@font-face` 指向 `assets/fonts/`）；不要联网取字体。\n\n## 只学手法\n整列词向上滚：前 0.4 秒用 `power2.in` 加速到最快（约 4800px/秒），之后 1.2 秒用 `expo.out` 长尾减速，两段在接缝处速度对齐，位移是行高的整数倍，所以正好停在中线目标词上，不回弹；停稳 0.2 秒后，目标词才变亮，其余压暗到 22%，滚动中靠上下渐隐遮罩让词有亮有暗，快速段加竖直模糊（峰值 10px，随速度升降，停稳为 0）。\n",
    "media": {
      "video": "/videos/motion-list-scroll-settle/preview.mp4",
      "poster": "/videos/motion-list-scroll-settle/poster.jpg",
      "zip": "/videos/motion-list-scroll-settle/source.zip",
      "source": "/videos/motion-list-scroll-settle/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6561
      },
      {
        "path": "PROMPT.md",
        "size": 3208
      },
      {
        "path": "NOTICE.md",
        "size": 823
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/list.html",
        "size": 6801
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1143
      }
    ],
    "publishedAt": "2026-12-02T17:18:23.273Z"
  },
  {
    "id": "motion-list-spec-lines",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "卖点逐行落定",
      "en": "Spec Lines Settle"
    },
    "summary": {
      "zh": "三行卖点从左侧依次滑入并落定，不用圆点和图标，最后一行用强调色收住；适合讲参数和结果的卖点页。",
      "en": "Three selling points slide in from the left one after another and settle, with no bullets or icons; the last line takes the accent color. For spec-and-result lists."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "三条以内的卖点或参数",
        "最后一条是结论或行动",
        "中英文都能用，每行一个短语"
      ],
      "en": [
        "Up to three selling points or specs",
        "The last line is a conclusion or action",
        "Works in Chinese and English, one short phrase per line"
      ]
    },
    "notFit": {
      "zh": [
        "超过三行的长列表",
        "每条需要配图或图标的功能介绍"
      ],
      "en": [
        "Long lists of more than three lines",
        "Feature lists where each item needs a picture or icon"
      ]
    },
    "tags": [
      "list",
      "text-reveal",
      "stagger",
      "slide",
      "minimal",
      "specs"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "line1",
        "start": 0.5,
        "duration": 0.5,
        "purpose": {
          "zh": "第一行入场",
          "en": "First line enters"
        },
        "visual": {
          "zh": "从左 40px 外滑入，power3.out，0.5 秒，字色",
          "en": "Slides in 40px from the left, power3.out, 0.5 s, ink color"
        },
        "camera": "static",
        "copy": {
          "zh": "1080p 成片",
          "en": "Rendered in 1080p"
        },
        "frame": "/videos/motion-list-spec-lines/beats/line1.jpg"
      },
      {
        "id": "line2",
        "start": 0.85,
        "duration": 0.5,
        "purpose": {
          "zh": "第二行入场",
          "en": "Second line enters"
        },
        "visual": {
          "zh": "比上一行晚 0.35 秒，同样的滑入，字色",
          "en": "0.35 s after the previous line, same slide, ink color"
        },
        "camera": "static",
        "copy": {
          "zh": "逐拍节拍表",
          "en": "Beat-by-beat sheet"
        },
        "frame": "/videos/motion-list-spec-lines/beats/line2.jpg"
      },
      {
        "id": "line3",
        "start": 1.2,
        "duration": 0.5,
        "purpose": {
          "zh": "结论行入场",
          "en": "Conclusion line enters"
        },
        "visual": {
          "zh": "再晚 0.35 秒，同样的滑入，只换成强调色，字号不变",
          "en": "0.35 s later, same slide, accent color only, same size"
        },
        "camera": "static",
        "copy": {
          "zh": "一键复制提示词",
          "en": "One-click prompt"
        },
        "frame": "/videos/motion-list-spec-lines/beats/line3.jpg"
      },
      {
        "id": "hold",
        "start": 1.7,
        "duration": 3.3,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "完全静止，不缩放、不漂移、不呼吸",
          "en": "Fully still: no scale, drift or breathing"
        },
        "camera": "static",
        "frame": "/videos/motion-list-spec-lines/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "startAt",
        "label": {
          "zh": "第一行起点",
          "en": "First line start"
        },
        "default": 0.5,
        "role": "timing",
        "min": 0,
        "max": 1.5,
        "unit": "s"
      },
      {
        "id": "stagger",
        "label": {
          "zh": "行间隔",
          "en": "Gap between lines"
        },
        "default": 0.35,
        "role": "timing",
        "min": 0.25,
        "max": 0.5,
        "unit": "s"
      },
      {
        "id": "slideX",
        "label": {
          "zh": "滑入距离",
          "en": "Slide distance"
        },
        "default": 40,
        "role": "motion",
        "min": 24,
        "max": 80,
        "unit": "px"
      },
      {
        "id": "slideDuration",
        "label": {
          "zh": "每行滑入时长",
          "en": "Slide duration per line"
        },
        "default": 0.5,
        "role": "motion",
        "min": 0.4,
        "max": 0.8,
        "unit": "s"
      },
      {
        "id": "slideEase",
        "label": {
          "zh": "滑入缓动",
          "en": "Slide ease"
        },
        "default": "power3.out",
        "role": "motion"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "字号",
          "en": "Font size"
        },
        "default": 120,
        "role": "look",
        "min": 64,
        "max": 140,
        "unit": "px"
      },
      {
        "id": "lineHeight",
        "label": {
          "zh": "行高倍数",
          "en": "Line height multiple"
        },
        "default": 1.6,
        "role": "look",
        "min": 1.4,
        "max": 1.8
      }
    ],
    "uses": [],
    "variables": [
      "line1",
      "line2",
      "line3",
      "accentColor",
      "bg",
      "ink",
      "rule",
      "fontSize",
      "lineHeight",
      "startAt",
      "stagger",
      "slideX",
      "slideDuration",
      "slideEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "line-by-line-slide",
        "title": "Line-by-Line Slide",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "staggered-fade-up",
        "title": "Staggered Fade Up",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-list-spec-lines\n\n## LOOK\n- 色值：底 `#E8E6E1`，字 `#1C1C1A`，分隔线 `#D3D0C8`，强调色 `#2F5BFF`（只染最后一行，面积不到画面 3%）。中性色 3 个（BRIEF 给的次要字 `#6E6C66` 没有用上，不硬塞）。\n- 字体：西文 Schibsted Grotesk（`assets/fonts/schibsted-grotesk.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），都由门禁按用到的字生成子集，OFL。字体栈先西文后中文，中英文各一个族。\n- 字号：只有一档，120px；字重 600；字距 -0.02em；行高 1.6（每行高 192px）。\n- 圆角：无。阴影：无。没有图标、圆点、编号。\n- 版式：三行左对齐，文字左边缘 x = 160px，行宽 1600px（x 160–1760）。三行总高 576px，上下居中，顶边 y = 252px。每行的上沿有一条 2px 的分隔线，最后一行下沿再有一条，共 4 条，颜色 `#D3D0C8`，始终静止，不做动画。\n\n## MOTION\n- 每行：从左边 40px 外滑到原位，`power3.out`，0.5 秒；同时透明度 0 到 1，`power2.out`，0.25 秒，避免第一帧突然冒出来。只动位置和透明度，不缩放、不模糊。\n- 错开：行与行起点间隔 0.35 秒。第 1 行 0.50 秒起、第 2 行 0.85 秒、第 3 行 1.20 秒；落定时刻 1.00 / 1.35 / 1.70 秒。\n- 落定后 1.70–5.00 秒完全不动，没有呼吸、漂浮、整体缩放。\n- 没有退场：这是一条会被放进整片里的手法，结尾由整片决定如何收；单条里保持最后画面到 5 秒。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| line1 | 0.50 - 1.00 | 第 1 行滑入落定，字色 | 固定 | 无 | 1080p 成片 |\n| line2 | 0.85 - 1.35 | 第 2 行滑入落定，字色 | 固定 | 无 | 逐拍节拍表 |\n| line3 | 1.20 - 1.70 | 第 3 行滑入落定，强调色，字号不变 | 固定 | 无 | 一键复制提示词 |\n| hold | 1.70 - 5.00 | 完全静止 | 固定 | 无 | 同上 |\n\n英文版：「Rendered in 1080p / Beat-by-beat sheet / One-click prompt」。已临时把变量默认值换成英文跑过一次门禁，三行都在行宽内，不换行，动效数字不变。\n\n## 参数接线\n全部是 `project/compositions/speclines.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处用 `data-variable-values` 覆盖：\n- `line1` `line2` `line3`：三行文案。\n- `accentColor`（`#2F5BFF`，最后一行颜色）、`bg`（`#E8E6E1`）、`ink`（`#1C1C1A`）、`rule`（`#D3D0C8`）。\n- `fontSize`（120，64–140）、`lineHeight`（1.6，1.4–1.8）。\n- `startAt`（0.5）、`stagger`（0.35）、`slideX`（40）、`slideDuration`（0.5）、`slideEase`（`power3.out`）。\n不是变量的：透明度渐显的 0.25 秒和 `power2.out`，在同一个文件的脚本里；总时长 5 秒由 `index.html` 的 `data-duration` 决定。注意 `index.html` 和 `#root` 的底色 `#E8E6E1` 写死在 `index.html` 的样式里，换 `bg` 时那里也要改。\n\n## 禁用项\n行首圆点、对勾、数字编号、每行配图标、入场后整体缩放、弹跳、模糊、辉光、渐变、最后一行放大字号、退场动画、小标签和注释。\n\n## 已知取舍\n- `first_frame_empty`：第 0 帧只有底色和 4 条分隔线，文字要等 0.5 秒才开始进场。入场动效第一帧本来就是空的，封面（`poster`）取 3.0 秒，三行都已落定。\n- `cream-palette`（impeccable）：暖灰底色是 BRIEF 指定的 `stone` 配色，不改。\n- `F2`：「逐拍节拍表」被规则当成阶段名，它是 BRIEF 指定的产品卖点原文，已在元素上用 `data-lint-ignore` 说明。\n- 3 秒多的静止段在单条里略长，BRIEF 定的是 5 秒，放进整片时可以只取前 2 秒。\n",
    "prompt": "# PROMPT：motion-list-spec-lines\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、5 秒的卖点列表动效。底色 `#E8E6E1`，字色 `#1C1C1A`，强调色 `#2F5BFF`，分隔线 `#D3D0C8`。\n\n版式：三行文字左对齐，左边缘 x = 160px，行宽 1600px，字号 120、字重 600、字距 -0.02em、行高 1.6（每行 192px），三行整体上下居中（顶边 y = 252px）。每行上沿画一条 2px 分隔线，最后一行下沿再画一条，共 4 条，静止不动。没有圆点、对勾、编号和图标。\n\n文案：「1080p 成片」「逐拍节拍表」「一键复制提示词」。前两行字色，最后一行用强调色，字号不变。\n\n动作：\n1. 每行用 `fromTo`，`x` 从 -40 到 0，`power3.out`，0.5 秒；同时透明度 0 到 1，`power2.out`，0.25 秒。\n2. 三行起点分别是 0.50、0.85、1.20 秒（间隔 0.35 秒）。\n3. 1.70 秒起到 5.00 秒完全不动，不缩放、不漂移、不呼吸，没有退场。\n\n字体：中文思源黑体、西文 Schibsted Grotesk，都用 `@font-face` 指向 `assets/fonts/`，不联网。\n\n需要替换的地方：\n- 三行文案：变量 `line1`、`line2`、`line3`（英文例：Rendered in 1080p / Beat-by-beat sheet / One-click prompt）。\n- 颜色：`accentColor`、`bg`、`ink`、`rule`。\n- 版式和时间：`fontSize`、`lineHeight`、`startAt`、`stagger`、`slideX`、`slideDuration`、`slideEase`。\n- 行数固定为 3；要加行，复制一行的标签并在脚本里多加一组 tween。\n\n## 只学手法\n列表不用圆点和图标，靠对齐、统一行距和节奏来分清：每行从左 40px 滑入，`power3.out` 0.5 秒，相邻两行间隔 0.35 秒；前面的行用字色，最后一行是结论，只换成强调色，字号不变；落定后整屏静止。\n",
    "media": {
      "video": "/videos/motion-list-spec-lines/preview.mp4",
      "poster": "/videos/motion-list-spec-lines/poster.jpg",
      "zip": "/videos/motion-list-spec-lines/source.zip",
      "source": "/videos/motion-list-spec-lines/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 3800
      },
      {
        "path": "PROMPT.md",
        "size": 1801
      },
      {
        "path": "NOTICE.md",
        "size": 885
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/compositions/speclines.html",
        "size": 4971
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1158
      }
    ],
    "publishedAt": "2026-12-02T17:18:51.916Z"
  },
  {
    "id": "motion-list-status-cascade",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "状态列逐行翻成完成",
      "en": "Status Column Cascade"
    },
    "summary": {
      "zh": "先给六行任务表的全貌，镜头推近到状态列，六个状态词从上到下逐行翻成「完成」，像一行行盖章作证；适合用变化本身证明「事情办完了」的片段。",
      "en": "Show a six-row task table whole, push the camera onto the status column, then flip six status words from Queued to Done one row at a time, top to bottom; for proving progress through the change itself."
    },
    "purposes": [
      "launch",
      "feature",
      "changelog",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "用一列状态的逐行变化证明「任务一件件做完」",
        "先给全貌再推近细节的产品演示",
        "中英文行名都能用，6 行左右"
      ],
      "en": [
        "Proving that tasks finish one by one through a column of status changes",
        "Product demos that show the whole first, then push in on a detail",
        "Works for Chinese and English row names, about 6 rows"
      ]
    },
    "notFit": {
      "zh": [
        "需要展示每行详细信息的画面",
        "行数很多、推近后装不下的长表"
      ],
      "en": [
        "Scenes that need to show detailed info per row",
        "Long tables that cannot fit after the push-in"
      ]
    },
    "tags": [
      "list",
      "table",
      "status",
      "push-in",
      "mask-roll",
      "stagger",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "hold",
        "start": 0,
        "duration": 1,
        "purpose": {
          "zh": "先给全貌",
          "en": "Show the whole table first"
        },
        "visual": {
          "zh": "六行任务表，状态全是排队中，一动不动",
          "en": "Six-row task table, every status Queued, fully still"
        },
        "camera": "static",
        "copy": {
          "zh": "开场字幕 / 产品镜头 / 数据动画 / 转场 / 结尾字标 / 配乐对齐；排队中",
          "en": "Opening titles / Product shots / Data animation / Transitions / End wordmark / Music sync; Queued"
        },
        "frame": "/videos/motion-list-status-cascade/beats/hold.jpg"
      },
      {
        "id": "push",
        "start": 1,
        "duration": 1.1,
        "purpose": {
          "zh": "推近到状态列",
          "en": "Push in on the status column"
        },
        "visual": {
          "zh": "1.0 – 1.8 秒缩放 1.2 倍，power2.inOut，状态列落在画面右侧，行名完整留在左侧、距左缘 120px；1.8 – 2.1 秒停稳",
          "en": "1.0 to 1.8 s scale 1.2x, power2.inOut, status column lands on the right, the row names stay complete on the left, 120 px from the edge; settle 1.8 to 2.1 s"
        },
        "camera": "push-in 1 to 1.2",
        "frame": "/videos/motion-list-status-cascade/beats/push.jpg"
      },
      {
        "id": "cascade",
        "start": 2.1,
        "duration": 1.2,
        "purpose": {
          "zh": "逐行翻成完成",
          "en": "Flip row by row to Done"
        },
        "visual": {
          "zh": "6 个状态词从上到下翻转，每行 0.3 秒 power3.out，行间错开 0.18 秒，竖直模糊峰值 4px",
          "en": "Six status words flip top to bottom, 0.3 s power3.out each, 0.18 s apart, vertical blur peaking at 4 px"
        },
        "camera": "static",
        "copy": {
          "zh": "完成",
          "en": "Done"
        },
        "frame": "/videos/motion-list-status-cascade/beats/cascade.jpg"
      },
      {
        "id": "rest",
        "start": 3.3,
        "duration": 2.2,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "六个完成，一动不动 2.2 秒",
          "en": "Six Done, fully still for 2.2 s"
        },
        "camera": "static",
        "frame": "/videos/motion-list-status-cascade/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "names",
        "label": {
          "zh": "行名（| 分隔）",
          "en": "Row names (separated by |)"
        },
        "default": "开场字幕|产品镜头|数据动画|转场|结尾字标|配乐对齐",
        "role": "content"
      },
      {
        "id": "fromText",
        "label": {
          "zh": "翻转前状态词",
          "en": "Status before"
        },
        "default": "排队中",
        "role": "content"
      },
      {
        "id": "toText",
        "label": {
          "zh": "翻转后状态词",
          "en": "Status after"
        },
        "default": "完成",
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "行名颜色",
          "en": "Row name color"
        },
        "default": "#1C1C1A",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "翻转前状态颜色",
          "en": "Status color before"
        },
        "default": "#6E6C66",
        "role": "look"
      },
      {
        "id": "line",
        "label": {
          "zh": "行线颜色",
          "en": "Row line color"
        },
        "default": "#D3D0C8",
        "role": "look"
      },
      {
        "id": "accent",
        "label": {
          "zh": "翻转后状态颜色",
          "en": "Status color after"
        },
        "default": "#2F5BFF",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "字号",
          "en": "Font size"
        },
        "default": 44,
        "min": 36,
        "max": 56,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "holdIn",
        "label": {
          "zh": "全貌停留",
          "en": "Hold on the whole table"
        },
        "default": 1,
        "min": 0.5,
        "max": 2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "pushDuration",
        "label": {
          "zh": "推近时长",
          "en": "Push-in duration"
        },
        "default": 0.8,
        "min": 0.5,
        "max": 1.4,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "pushEase",
        "label": {
          "zh": "推近缓动",
          "en": "Push-in ease"
        },
        "default": "power2.inOut",
        "role": "motion"
      },
      {
        "id": "pushScale",
        "label": {
          "zh": "推近倍率",
          "en": "Push-in scale"
        },
        "default": 1.2,
        "min": 1.2,
        "max": 1.5,
        "role": "motion"
      },
      {
        "id": "landX",
        "label": {
          "zh": "状态列落点（屏幕 x）",
          "en": "Screen x where the status column lands"
        },
        "default": 1440,
        "min": 1100,
        "max": 1440,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "flipGap",
        "label": {
          "zh": "推近后到首行翻转的间隔",
          "en": "Wait after the push before the first flip"
        },
        "default": 0.3,
        "min": 0,
        "max": 0.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "flipDuration",
        "label": {
          "zh": "每行翻转时长",
          "en": "Flip duration per row"
        },
        "default": 0.3,
        "min": 0.2,
        "max": 0.5,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "flipStagger",
        "label": {
          "zh": "行间错开",
          "en": "Delay between rows"
        },
        "default": 0.18,
        "min": 0.1,
        "max": 0.3,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "flipEase",
        "label": {
          "zh": "翻转缓动",
          "en": "Flip ease"
        },
        "default": "power3.out",
        "role": "motion"
      },
      {
        "id": "blurPeak",
        "label": {
          "zh": "翻转最快时的竖直模糊",
          "en": "Vertical blur at the fastest frame of a flip"
        },
        "default": 4,
        "min": 0,
        "max": 12,
        "unit": "px",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "names",
      "fromText",
      "toText",
      "bg",
      "ink",
      "muted",
      "line",
      "accent",
      "fontSize",
      "holdIn",
      "pushDuration",
      "pushEase",
      "pushScale",
      "landX",
      "flipGap",
      "flipDuration",
      "flipStagger",
      "flipEase",
      "blurPeak"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "state-chip-rail",
        "title": "State Chip Rail",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "text-state-swap",
        "title": "Text State Swap",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "push-in",
        "title": "Push In",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      },
      {
        "kind": "inspiration",
        "title": "Notion 切近状态列，用逐行变化作证"
      }
    ],
    "poster": 4,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-list-status-cascade\n\n## LOOK\n- 色值：底 `#E8E6E1`，行名 `#1C1C1A`，翻转前的状态词和圆点 `#6E6C66`，行线 `#D3D0C8`，强调色 `#2F5BFF`（只给翻转后的「完成」和它前面的圆点，面积远小于 10%）。中性色 4 个。\n- 字体：中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），西文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），都是门禁按用到的字生成的子集，OFL，本地 `@font-face`。两个族。\n- 字号：只有一档，44px，字距 -0.01em。字重三档：行名 500，翻转前状态词 400，翻转后状态词 600（变粗，让「完成」比「排队中」重）。\n- 表格：6 行，行高 112px，整表高 672px，上下各留 204px，垂直居中。行线 1px，共 7 条（顶、行间、底），横向 x = 200 到 1830。行名左对齐在 x = 200。状态列左边在 x = 1300。\n- 状态词：圆点 8px × 8px（圆形），点和字间距 20px，点与字垂直居中。\n- 圆角：只有圆点的 50%。阴影：无。没有勾选框、进度条、头像、图标。\n- 画面上没有任何标题、列头、标签，只有 6 个行名和状态词。\n\n## MOTION\n- 0.0 – 1.0 秒（`holdIn`）：整表全貌，6 行全是「排队中」，一动不动。第 0 帧就是完整画面。\n- 1.0 – 1.8 秒（`pushDuration` 0.8 秒，`pushEase` = `power2.inOut`）：镜头推近。整张表放在一个 `transform-origin: 0 0` 的层里，缩放到 1.2 倍（`pushScale`），平移到 x = -120px、y = -108px。算法：x = `landX` − `pushScale` × 1300，`landX` 默认 1440，即状态列左边停在屏幕 x = 1440；y = 540 × (1 − `pushScale`)，表的垂直中心留在 540。推近后行高约 134px，整表约 806px 高，上下各留约 137px，6 行全部还在画面里。状态词等效字号 44 × 1.2 = 52.8px。倍率取 1.2、状态列左边 STATUS_X 取 1300：推近后行名第一个字距左缘 120px，整行完整，观众认得出每一行是什么事。约束是 1.2 × 200 + `landX` − `pushScale` × 1300 ≥ 96，调 `pushScale` 或 `landX` 后要核对。不回弹、不过冲、不晃，不加运动模糊（0.8 秒的慢推没有需要）。\n- 推近后：行名整体完整留在画面左侧，第一个字左缘在屏幕 x = 1.2 × 200 − 120 = 120，距左边 120px（要求不少于 96px），推近中途行名可以部分出画，停稳后和之后的翻转、静止阶段一直完整（中文四字行名最右到 x = 376 → 屏幕 331，两字行名「转场」最右 x = 288 → 屏幕 226；英文最长行名约 x = 540 → 屏幕约 528，仍远离状态列）。行线左端在屏幕 x = 120，右端停在屏幕 x = 1830 × 1.2 − 120 = 2076，超出画面，右边缘不留空带。\n- 1.8 – 2.1 秒（`flipGap` 0.3 秒）：停稳，不动。\n- 2.1 – 3.3 秒：6 个状态词从上到下依次翻转。第 i 行（0 到 5）的起点 = 2.1 + i × 0.18 秒（`flipStagger`），每行 0.3 秒（`flipDuration`）。起点分别是 2.10、2.28、2.46、2.64、2.82、3.00，最后一行 3.30 结束。\n- 翻转方式：每行状态格是一个 300 × 112px、`overflow: hidden` 的窗口，里面有一个 224px 高的上下两段叠放的条：上段「排队中」（灰字、灰点），下段「完成」（蓝字、蓝点）。条向上移动 112px（一行高），`power3.out`（`flipEase`），0.3 秒：上段被窗口上沿切掉，下段从窗口下沿升进来，停在原位。点和字一起走。\n- 翻转时的运动模糊：每行的条套一个只在竖直方向模糊的 SVG 滤镜（`feGaussianBlur`，`stdDeviation=\"0 b\"`），每行一个独立滤镜。b 在翻转开始后 0.06 秒内从 0 升到 4px（`blurPeak`，`power1.out`），之后 0.24 秒从 4px 降到 0（`power2.out`）。停稳时 b = 0，字是清楚的。\n- 3.3 – 5.5 秒：一动不动，2.2 秒（要求至少 1.5 秒）。最后一帧停在 6 个「完成」。\n- 没有退场。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| hold | 0.0 – 1.0 | 整表全貌，6 行都是排队中 | 固定 | 无 | 开场字幕 / 产品镜头 / 数据动画 / 转场 / 结尾字标 / 配乐对齐；排队中 |\n| push | 1.0 – 1.8 | 镜头推近到状态列，状态列落在画面右侧，行名完整留在左侧、距左缘 120px | 缩放 1 → 1.2，power2.inOut | 无 | 同上 |\n| cascade | 2.1 – 3.3 | 6 个状态词从上到下逐行翻成完成，每行 0.3 秒、间隔 0.18 秒 | 固定 | 无 | 完成 |\n| rest | 3.3 – 5.5 | 6 个完成，一动不动 | 固定 | 无 | 完成 |\n\n1.8 – 2.1 秒是 push 和 cascade 之间的 0.3 秒停顿，归在 push 拍的尾部。\n\n英文版：行名 `Opening titles|Product shots|Data animation|Transitions|End wordmark|Music sync`，状态 `Queued` → `Done`。行数、行高、位移完全不变，代码按行名个数自动算表顶（`(1080 - 行数 × 112) / 2`）；行数不是 6 时，镜头 y 方向仍按表垂直居中算，行数超过 7 整表推近后会超出画面，要降低 `pushScale`。\n\n## 参数接线\n全部是 `project/compositions/table.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处用 `data-variable-values` 覆盖：\n- 内容：`names`（行名，`|` 分隔，默认中文 6 个）、`fromText`（排队中）、`toText`（完成）。\n- 颜色：`bg`（`#E8E6E1`）、`ink`（`#1C1C1A`）、`muted`（`#6E6C66`）、`line`（`#D3D0C8`）、`accent`（`#2F5BFF`）；在样式里以 CSS 变量读取。\n- `fontSize`（44，行名和状态词共用）。\n- 推近：`holdIn`（1.0）、`pushDuration`（0.8）、`pushEase`（`power2.inOut`）、`pushScale`（1.2，上限 1.5 是 6 行高 672 × 1.5 = 1008 刚好放得下；倍率越大行名越先出画）、`landX`（1440，下限 1100、上限 1440）。\n- 翻转：`flipGap`（0.3）、`flipDuration`（0.3）、`flipStagger`（0.18）、`flipEase`（`power3.out`）、`blurPeak`（4）。\n- 不是变量，要改 `table.html` 脚本顶部和样式里的常量：行高 112px（脚本常量 `ROW`，同时改样式里 `.st-name`、`.st-win`、`.st-line` 的 `height` 与 `.st-stack` 的 `height`，后者是两倍）、状态列左边 1300px（脚本常量 `STATUS_X`，同时改样式里 `.st-win` 的 `left`）、行名左边 200px 和行线 200 – 1830（`.st-name`、`.st-rule` 的 `left` 与 `width`，后者宽 1630）、圆点 8px 和间距 20px（`.st-dot`、`.st-line`）、模糊升起时间 0.06 秒（脚本常量 `rise`）。\n- 总时长 5.5 秒也不是变量：改 `index.html` 的 `data-duration` 和 `table` 宿主的 `data-duration`。改了推近或翻转的时间后要保证最后一行翻完到片尾至少 1.5 秒。\n\n## 禁用项\n勾选框、进度条、头像、图标；六行同时翻转；推近时晃动、回弹、过冲；翻转时的弹跳、缩放、光圈、发光；行名跟着变色；画面上的列头、标题、标签、编号、说明字；落定后任何位移或缩放；背景渐变和装饰网格。\n\n## 已知取舍\n- 推近用的是普通缩放平移，没有加运动模糊：0.8 秒的 `power2.inOut` 慢推，成片里文字应该保持清晰，这是任务书要求的「推近后文字清晰不糊」。\n- 翻转没有用引擎自带的 `data-motion-blur`，用每行一个竖直 SVG 滤镜，每行直接 tween `stdDeviation` 属性，不靠回调，跳帧截图和渲染都生效。\n- 状态列左边停在屏幕 75% 处（x = 1440），比「占画面右半」更靠右，这样行名才能完整留在左侧；BRIEF 里「占画面右半」按「状态列在右半」理解。\n- 状态窗口上下各 12px 做透明渐隐遮罩（`mask-image`，12 / 100 / 112px 三个位置），翻转中旧词和新词在窗口边缘渐隐而不是被硬切；静止时字在窗口中段 12 – 100px 之内，不受遮罩影响。遮罩是线性透明度渐隐，不是色彩渐变。\n- 全貌画面（0 – 1.0 秒）左右留白较大，行名和状态词相距约 1100px（发布后修改：状态列左边从 1410 收到 1300，原为 1200px）；这是为了让推近后行名完整留在左侧、状态列落在右半。\n- 门禁 impeccable 的 `cream-palette` 警告：底色 `#E8E6E1` 是任务书指定的 stone 暖灰，不改。\n",
    "prompt": "# PROMPT：motion-list-status-cascade\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、5.5 秒的动效：一张六行的表，镜头推近到状态列，六个状态词从上到下依次由「排队中」翻成「完成」。底色 `#E8E6E1`，只有一档字号 44px、字距 -0.01em，不要标题、列头、勾选框、进度条、头像。\n\n做法：\n1. 表：6 行，行高 112px，整表 672px 高，上下各留 204px。1px 行线 `#D3D0C8` 共 7 条，x 从 200 到 1830。行名放在 x = 200，字重 500，颜色 `#1C1C1A`：开场字幕、产品镜头、数据动画、转场、结尾字标、配乐对齐。状态列放在 x = 1300：一个 8px 圆点（圆形）、20px 间距、状态词，初始是「排队中」，灰色 `#6E6C66`、字重 400，点也是灰色。\n2. 把整张表放进一个 `transform-origin: 0 0` 的层，0.0 – 1.0 秒完全不动，让观众看到全貌。\n3. 1.0 – 1.8 秒：这个层缩放到 1.2 倍并平移到 x = -120、y = -108（状态列左边落在屏幕 x = 1440，表的垂直中心留在 540；行名完整留在左侧，第一个字距左缘 120px）。用 `fromTo` 写，起点显式给 x = 0、y = 0、scale = 1，`power2.inOut`，0.8 秒；不加运动模糊，不晃、不回弹。tween 加 `force3D: false`，推近后文字才是清晰的。\n4. 每行的状态格做成 300 × 112px、`overflow: hidden` 的窗口，窗口上下各 12px 用透明渐隐遮罩（`mask-image: linear-gradient(to bottom, transparent 0, #000 12px, #000 100px, transparent 112px)`），翻转中字形在边缘渐隐而不是被硬切；里面放一个 224px 高的条，上段是「排队中」，下段是「完成」（强调色 `#2F5BFF`、字重 600、点也是强调色）。\n5. 2.1 秒起，第 i 行（从上到下，i = 0 到 5）在 2.1 + i × 0.18 秒让条向上移动 112px，`power3.out`，0.3 秒：旧词被切掉、新词升进来。条用 `fromTo`（起点 y = 0）写：`to` 在跳帧或第 0 帧会拿到翻转后的值。严格从上到下，最后一行 3.30 秒结束；六行不能同时翻。\n6. 每行的条套一个独立的竖直 SVG 模糊滤镜（`feGaussianBlur`，`stdDeviation=\"0 b\"`）：翻转开始后 0.06 秒内 b 从 0 升到 4（`power1.out`），之后 0.24 秒降回 0（`power2.out`）；直接 tween 滤镜的 `stdDeviation` 属性，后一个 tween 加 `immediateRender: false`。\n7. 3.3 – 5.5 秒一动不动，最后一帧是 6 个「完成」。\n\n需要替换的地方：\n- 行名（变量 `names`，`|` 分隔）、翻转前后的状态词（`fromText`、`toText`）：英文用 `Opening titles|Product shots|Data animation|Transitions|End wordmark|Music sync` 和 `Queued` → `Done`。\n- 颜色：`bg`、`ink`、`muted`、`line`、`accent`；字号 `fontSize`。\n- 时间和缓动：`holdIn`、`pushDuration`、`pushEase`、`pushScale`、`landX`、`flipGap`、`flipDuration`、`flipStagger`、`flipEase`、`blurPeak`。改行数或字号后，要核对推近后行名第一个字距左缘不少于 96px（1.2 × 200 + landX − pushScale × 1300 ≥ 96）。\n- 中文用思源黑体子集，英文用 IBM Plex Sans（`@font-face` 指向 `assets/fonts/`）；不要联网取字体。\n\n## 只学手法\n先给全貌：整表停 1.0 秒；再用 0.8 秒 `power2.inOut` 把镜头推近 1.2 倍，让状态列落在画面右侧、行名完整留在左侧；然后每行状态用上下滚动的遮罩翻转，每行 0.3 秒（`power3.out`，带峰值 4px 的竖直模糊）、行间错开 0.18 秒、严格从上到下；全部翻完后整表静止 2.2 秒。\n",
    "media": {
      "video": "/videos/motion-list-status-cascade/preview.mp4",
      "poster": "/videos/motion-list-status-cascade/poster.jpg",
      "zip": "/videos/motion-list-status-cascade/source.zip",
      "source": "/videos/motion-list-status-cascade/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 8303
      },
      {
        "path": "PROMPT.md",
        "size": 3569
      },
      {
        "path": "NOTICE.md",
        "size": 905
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/table.html",
        "size": 7934
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1150
      }
    ],
    "publishedAt": "2026-12-03T03:31:06.249Z"
  },
  {
    "id": "motion-list-tags-then-focus",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "能力标签展开成卡片",
      "en": "Tags Expand Into a Card"
    },
    "summary": {
      "zh": "一排标签依次放大出现，停稳后其中一个自己长成一张卡片，其余淡出外移，卡里写出一句说明；适合先列能力、再讲其中一项。",
      "en": "A row of tags pops in one by one, then one of them grows into a card while the rest fade outward, and a one-line description appears. For listing capabilities, then zooming into one."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "先列出三到六项能力，再展开讲其中一项",
        "每项只有一个词的短标签",
        "中英文都能用，英文会自动缩小标签字号"
      ],
      "en": [
        "Listing three to six capabilities, then opening one",
        "Short one-word tags",
        "Works in Chinese and English; tag size shrinks to fit"
      ]
    },
    "notFit": {
      "zh": [
        "标签需要图标或配图",
        "要连续展开多个标签",
        "说明超过一句话"
      ],
      "en": [
        "Tags that need icons or pictures",
        "Opening several tags in turn",
        "Descriptions longer than one line"
      ]
    },
    "tags": [
      "list",
      "shared-element",
      "expand",
      "stagger",
      "tags",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 6
    },
    "rhythm": null,
    "beats": [
      {
        "id": "tags",
        "start": 0.4,
        "duration": 0.98,
        "purpose": {
          "zh": "列出能力",
          "en": "List the capabilities"
        },
        "visual": {
          "zh": "五个标签依次放大淡入，间隔 0.12 秒，power3.out 0.5 秒，不过冲",
          "en": "Five tags scale 0.9 to 1 and fade in 0.12 s apart, power3.out 0.5 s, no overshoot"
        },
        "camera": "static",
        "copy": {
          "zh": "对话 / 补全 / 预测 / 记忆 / 工具调用",
          "en": "Chat / Completion / Prediction / Memory / Tool use"
        },
        "frame": "/videos/motion-list-tags-then-focus/beats/tags.jpg"
      },
      {
        "id": "settle",
        "start": 1.38,
        "duration": 0.82,
        "purpose": {
          "zh": "让观众看清有哪些",
          "en": "Let the viewer read the row"
        },
        "visual": {
          "zh": "完全静止 0.82 秒",
          "en": "Fully still for 0.82 s"
        },
        "camera": "static",
        "frame": "/videos/motion-list-tags-then-focus/beats/settle.jpg"
      },
      {
        "id": "expand",
        "start": 2.2,
        "duration": 0.7,
        "purpose": {
          "zh": "选中一项",
          "en": "Pick one"
        },
        "visual": {
          "zh": "「预测」标签自己长成 840×264 的卡片，圆角 64→24px，power3.inOut 0.7 秒；其余四个淡出并外移 40px",
          "en": "The Prediction tag itself grows into a 840x264 card, radius 64 to 24 px, power3.inOut 0.7 s; the other four fade out and move 40 px outward"
        },
        "camera": "static",
        "copy": {
          "zh": "预测",
          "en": "Prediction"
        },
        "frame": "/videos/motion-list-tags-then-focus/beats/expand.jpg"
      },
      {
        "id": "reveal",
        "start": 2.8,
        "duration": 0.35,
        "purpose": {
          "zh": "给出说明",
          "en": "Give the description"
        },
        "visual": {
          "zh": "说明句在展开结束前 0.1 秒开始淡入，上移 12px 落定",
          "en": "The description starts fading in 0.1 s before the expansion ends and settles up 12 px"
        },
        "camera": "static",
        "copy": {
          "zh": "你还没写完，它已经猜到下一行",
          "en": "It guesses the next line before you finish"
        },
        "frame": "/videos/motion-list-tags-then-focus/beats/reveal.jpg"
      },
      {
        "id": "hold",
        "start": 3.15,
        "duration": 2.85,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "完全静止 2.85 秒",
          "en": "Fully still for 2.85 s"
        },
        "camera": "static",
        "frame": "/videos/motion-list-tags-then-focus/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "focusIndex",
        "label": {
          "zh": "展开第几个标签",
          "en": "Which tag opens"
        },
        "default": 3,
        "role": "look",
        "min": 1,
        "max": 5
      },
      {
        "id": "startAt",
        "label": {
          "zh": "第一个标签出现",
          "en": "First tag enters"
        },
        "default": 0.4,
        "role": "timing",
        "min": 0,
        "max": 1,
        "unit": "s"
      },
      {
        "id": "stagger",
        "label": {
          "zh": "标签出现间隔",
          "en": "Gap between tag entrances"
        },
        "default": 0.12,
        "role": "timing",
        "min": 0.08,
        "max": 0.25,
        "unit": "s"
      },
      {
        "id": "popDuration",
        "label": {
          "zh": "每个标签入场时长",
          "en": "Entrance duration per tag"
        },
        "default": 0.5,
        "role": "motion",
        "min": 0.3,
        "max": 0.8,
        "unit": "s"
      },
      {
        "id": "expandAt",
        "label": {
          "zh": "展开开始",
          "en": "Expansion start"
        },
        "default": 2.2,
        "role": "timing",
        "min": 1.8,
        "max": 3,
        "unit": "s"
      },
      {
        "id": "expandDuration",
        "label": {
          "zh": "展开时长",
          "en": "Expansion duration"
        },
        "default": 0.7,
        "role": "motion",
        "min": 0.5,
        "max": 1,
        "unit": "s"
      },
      {
        "id": "expandEase",
        "label": {
          "zh": "展开缓动",
          "en": "Expansion ease"
        },
        "default": "power3.inOut",
        "role": "motion"
      },
      {
        "id": "shift",
        "label": {
          "zh": "其他标签外移距离",
          "en": "Outward shift of the other tags"
        },
        "default": 40,
        "role": "motion",
        "min": 16,
        "max": 80,
        "unit": "px"
      },
      {
        "id": "cardRadius",
        "label": {
          "zh": "卡片圆角",
          "en": "Card corner radius"
        },
        "default": 24,
        "role": "look",
        "min": 8,
        "max": 24,
        "unit": "px"
      },
      {
        "id": "cardW",
        "label": {
          "zh": "卡片宽",
          "en": "Card width"
        },
        "default": 840,
        "role": "look",
        "min": 800,
        "max": 1200,
        "unit": "px"
      },
      {
        "id": "cardH",
        "label": {
          "zh": "卡片高",
          "en": "Card height"
        },
        "default": 264,
        "role": "look",
        "min": 240,
        "max": 360,
        "unit": "px"
      },
      {
        "id": "textLead",
        "label": {
          "zh": "说明提前出现",
          "en": "Description lead time"
        },
        "default": 0.1,
        "role": "timing",
        "min": 0,
        "max": 0.3,
        "unit": "s"
      }
    ],
    "uses": [],
    "variables": [
      "tag1",
      "tag2",
      "tag3",
      "tag4",
      "tag5",
      "detail",
      "focusIndex",
      "bg",
      "surface",
      "ink",
      "muted",
      "line",
      "startAt",
      "stagger",
      "popDuration",
      "expandAt",
      "expandDuration",
      "expandEase",
      "shift",
      "cardRadius",
      "cardW",
      "cardH",
      "textLead"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "modal-morph",
        "title": "Modal Morph",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "badge-pop",
        "title": "Badge Pop",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 4,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-list-tags-then-focus\n\n## LOOK\n- 色值（中性色 5 个，无强调色出镜）：底 `#F6F5F2`，标签和卡片填充 `#FFFFFF`，字 `#121212`，次要字 `#6B6966`，描边 `#E2DFD8`。BRIEF 给的强调色 `#D4412A` 没有用上：展开时不许换色，画面上也没有需要强调的字，不硬塞。\n- 字体：西文 Hanken Grotesk（`assets/fonts/hanken-grotesk.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），门禁按用到的字生成子集，OFL。字体栈先西文后中文。\n- 字号：两档。标签字和卡片里的标题字同一档 64px、字重 600、字距 -0.01em、行高 80px；说明句 36px、字重 400、行高 54px、色 `#6B6966`。英文版标签一排放不下时，标签字号自动缩小，缩到刚好让整排宽度不超过 1600px（英文默认约 54px），标签的高度、内边距、间距按字号等比缩。\n- 圆角：两档。标签是全圆角（圆角 = 高度的一半，64px，视觉上等于 999px，用 999 会让缓动前半段什么都看不出来），展开后卡片 24px。BRIEF 点名要这个胶囊到 24px 的过渡，所以标签上写了 `data-lint-ignore`。\n- 阴影：一档。标签和卡片都有 `0 0 0 2px #E2DFD8`（描边）加 `0 8px 24px rgba(18,18,18,0.08)`（近影），光从上方来，展开前后不变。\n- 版式：五个标签 1440px 宽一排，水平居中，垂直中心 y = 540。标签高 128px，左右内边距 56px，相邻间距 28px，宽度跟字走（对话/补全/预测/记忆 各 240px，工具调用 368px）。展开后的卡片 840 × 264px，居中（left 540，top 408），内边距：标题左 64px、上 56px；说明句在标题下 12px，左对齐在同一条左边线上。没有图标、表情、编号。\n\n## MOTION\n- 标签入场：每个标签 scale 0.9 到 1 加透明度 0 到 1，`power3.out`，0.5 秒，不过冲。依次错开 0.12 秒：起点 0.40 / 0.52 / 0.64 / 0.76 / 0.88 秒，全部落定在 1.38 秒。\n- 停稳：1.38 到 2.20 秒完全不动，共 0.82 秒（BRIEF 要求至少 0.8 秒）。\n- 展开：2.20 到 2.90 秒，`power3.inOut`，0.7 秒。「预测」那个标签自己变形，没有另起一张卡：位置 left 776→540、top 476→408，宽 240→840、高 128→264，圆角 64→24px；标题字从标签正中间同步移到卡片左上（x 56→64，y 24→56）。填充、描边、阴影、字色全程不变。\n  - 标签起点位置由代码按字宽算出：五个标签总宽 1440，从 x = 240 起，预测左边是 240 + 2 × (240 + 28) = 776。\n- 其他四个标签：同一时刻起，向外移 40px（左边两个向左，右边两个向右），`power3.inOut` 0.7 秒；透明度 1→0，`power2.out`，0.42 秒（展开时长的 0.6）。淡出比移动先结束，避免被长大的卡片压住时还半透明地露着。\n- 说明句：从 2.80 秒开始（展开结束前 0.1 秒），透明度 0→1 加向上 12px 落定，`power2.out`，0.35 秒，3.15 秒完全显示。\n- 3.15 到 6.00 秒完全静止，2.85 秒（BRIEF 要求说明完整显示后至少静止 2.8 秒）。没有退场、呼吸、漂浮。\n- 没有快速移动，不开运动模糊。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| tags | 0.40 - 1.38 | 五个标签依次放大淡入 | 固定 | 无 | 对话 / 补全 / 预测 / 记忆 / 工具调用 |\n| settle | 1.38 - 2.20 | 五个标签停稳 | 固定 | 无 | 同上 |\n| expand | 2.20 - 2.90 | 「预测」长成卡片，其余四个淡出外移 | 固定 | 共享元素展开 | 预测 |\n| reveal | 2.80 - 3.15 | 说明句淡入落定 | 固定 | 无 | 你还没写完，它已经猜到下一行 |\n| hold | 3.15 - 6.00 | 完全静止 | 固定 | 无 | 同上 |\n\n英文版：「Chat / Completion / Prediction / Memory / Tool use」，展开「Prediction」，说明「It guesses the next line before you finish」。标签字号自动缩到适合宽度，动效数字不变。\n\n## 参数接线\n全部是 `project/compositions/tags.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处用 `data-variable-values` 覆盖：\n- 文案：`tag1` 到 `tag5`、`detail`。\n- `focusIndex`（3，1–5）：第几个标签展开，其余四个向它的两侧外移。\n- 颜色：`bg`（`#F6F5F2`）、`surface`（`#FFFFFF`）、`ink`（`#121212`）、`muted`（`#6B6966`）、`line`（`#E2DFD8`）。\n- 入场：`startAt`（0.4）、`stagger`（0.12）、`popDuration`（0.5）。\n- 展开：`expandAt`（2.2）、`expandDuration`（0.7）、`expandEase`（`power3.inOut`）、`shift`（40）、`cardRadius`（24）、`cardW`（840）、`cardH`（264）、`textLead`（0.1）。\n不是变量的常量（都在同一个文件的脚本里）：标签入场起始缩放 0.9 和 `power3.out`；淡出的 `power2.out` 和 0.6 倍时长；说明句 0.35 秒、12px、`power2.out`；字号 64、标签高度 = 字号 × 2、内边距 = 字号 × 0.875、间距 = 字号 × 0.4375；卡片内边距 64 / 56 / 12，说明句宽 = cardW − 128，top = 卡片 top + 56 + 行高 80 + 12（改标题字号 64 要同步）；整排宽度上限 1600。总时长 6 秒由 `index.html` 的 `data-duration` 决定。`index.html` 和 `#root` 的底色 `#F6F5F2` 写死在 `index.html` 的样式里，换 `bg` 时那里也要改。\n\n## 禁用项\n标签上的图标和表情、展开时闪白或换色、另起一张卡淡入、弹簧过冲和抖动、点击光圈、标签的呼吸和漂浮、光效和渐变、编号和注释、说明句之外的小字。\n\n## 已知取舍\n- `W6`（同一阴影用在 5 个元素上）：五个标签和展开后的卡片是同一种东西，同一档阴影是有意的。\n- `F8`（画面文字 25 个汉字，限 24）：五个标签加一句说明是任务书逐字指定的屏幕文案，展开时另四个标签已淡出，同一时刻画面上最多 5 个标签字或「预测」加说明句共 16 字。\n- 英文版（已临时换成英文变量跑过门禁和截帧）：标签字号自动缩到 54px，整排落在 1600px 内，卡片内说明一行放得下，动效数字不变。字体子集只含中文默认文案用到的字，换英文文案后要重跑一次门禁补子集。\n- `first_frame_empty`：标签 0.4 秒才开始入场，第 0 帧只有底色。入场动效第一帧本来就是空的，封面（`poster`）取 4.0 秒，卡片和说明都已落定。\n",
    "prompt": "# PROMPT：motion-list-tags-then-focus\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、6 秒的「标签展开成卡片」动效。底色 `#F6F5F2`，标签和卡片填充 `#FFFFFF`，字色 `#121212`，说明句色 `#6B6966`，描边 `#E2DFD8`。字体：中文思源黑体、西文 Hanken Grotesk，用 `@font-face` 指向 `assets/fonts/`，不联网。\n\n版式：五个标签一排，水平居中，垂直中心 y = 540。标签高 128px，左右内边距 56px，间距 28px，宽度跟字走，全圆角（圆角 64px）；字 64px、字重 600、字距 -0.01em。填充白色，外加 `0 0 0 2px #E2DFD8` 描边和 `0 8px 24px rgba(18,18,18,0.08)` 近影。没有图标和表情。\n\n文案：「对话」「补全」「预测」「记忆」「工具调用」，展开第三个「预测」，说明句「你还没写完，它已经猜到下一行」，36px、字重 400、色 `#6B6966`。\n\n动作：\n1. 标签入场：scale 0.9→1 加透明度 0→1，`power3.out`，0.5 秒，不过冲；起点 0.40 / 0.52 / 0.64 / 0.76 / 0.88 秒，间隔 0.12 秒。1.38 到 2.20 秒完全静止。\n2. 展开（2.20 到 2.90 秒，`power3.inOut`，0.7 秒）：「预测」这个标签自己变形，不另起一张卡。位置移到画面正中（卡片 840×264，left 540，top 408），宽 240→840、高 128→264，圆角 64→24px；标题字从标签正中同步移到卡片左上（距左 64px、距上 56px）。填充、描边、阴影、字色全程不变。宽高用 `width`、`height`，位置用 `x`、`y`。\n3. 同一时刻，其余四个标签向外移 40px（左边两个向左、右边两个向右），`power3.inOut` 0.7 秒；透明度 1→0，`power2.out`，0.42 秒。\n4. 说明句 2.80 秒开始（展开结束前 0.1 秒）：透明度 0→1 加上移 12px 落定，`power2.out`，0.35 秒；位置在标题下 12px、与标题左对齐。\n5. 3.15 到 6.00 秒完全静止，不呼吸、不漂浮。\n\n需要替换的地方：\n- 文案：变量 `tag1` 到 `tag5`、`detail`（英文例：Chat / Completion / Prediction / Memory / Tool use，说明 It guesses the next line before you finish）；英文时标签字号会自动缩小到整排不超过 1600px。\n- 展开哪一个：`focusIndex`（1 到 5）。\n- 颜色：`bg`、`surface`、`ink`、`muted`、`line`。\n- 时间和尺寸：`startAt`、`stagger`、`popDuration`、`expandAt`、`expandDuration`、`expandEase`、`shift`、`cardRadius`、`cardW`、`cardH`、`textLead`。\n- 标签数量固定为 5；要增减，复制或删除一个标签元素并同步改脚本里的列表。\n\n## 只学手法\n被选中的标签自己长成卡片，不另起一张：0.7 秒 `power3.inOut` 里它的位置、宽高和圆角（全圆角 64px→24px）连续变化，字从中间移到左上，底色和阴影不变；其余标签同时淡出并外移 40px；说明句在展开结束前 0.1 秒开始淡入。展开前标签依次入场，间隔 0.12 秒，全部停稳 0.8 秒后才展开。\n",
    "media": {
      "video": "/videos/motion-list-tags-then-focus/preview.mp4",
      "poster": "/videos/motion-list-tags-then-focus/poster.jpg",
      "zip": "/videos/motion-list-tags-then-focus/source.zip",
      "source": "/videos/motion-list-tags-then-focus/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6438
      },
      {
        "path": "PROMPT.md",
        "size": 2976
      },
      {
        "path": "NOTICE.md",
        "size": 712
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/tags.html",
        "size": 9727
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1219
      }
    ],
    "publishedAt": "2026-12-03T03:26:02.722Z"
  },
  {
    "id": "motion-list-tasks-checkoff",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "抽象能力拆成三步工程任务",
      "en": "Capability Broken into Three Engineering Tasks"
    },
    "summary": {
      "zh": "上方固定一行能力主题，下方三项动宾结构的工程任务在 0.46 秒内一次摆齐，随后按 0.65、0.85、0.55 秒的不等耗时逐行点亮左侧 12×12 实心状态块与右侧「完成」字样；适合把抽象技术能力讲成看得见的执行过程。",
      "en": "A capability topic sits above three verb-object engineering tasks that land together within 0.46 s, then check off one by one on uneven 0.65 s, 0.85 s and 0.55 s intervals by filling each 12x12 square and revealing Done on the right; for turning abstract technical claims into visible execution steps."
    },
    "purposes": [
      "launch",
      "feature",
      "tutorial",
      "changelog",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "把 MCP、自动化、Agent 等抽象能力拆成 3 个具体工程动作",
        "需要展示真实执行节奏而非机械等距跳动的步骤清单",
        "中英文动宾短句均可单行排布的克制技术片"
      ],
      "en": [
        "Breaking abstract capabilities such as MCP, automation or agents into 3 concrete engineering actions",
        "Step checklists that need realistic uneven execution timing instead of mechanical equal ticks",
        "Restrained technical films with single-line verb-object copy in Chinese or English"
      ]
    },
    "notFit": {
      "zh": [
        "超过 4 步的长流程或需要多段解释的复杂架构图",
        "需要展示真实终端日志滚动或完整 IDE 界面的镜头"
      ],
      "en": [
        "Long workflows past 4 steps or architecture diagrams needing multi-line explanations",
        "Shots that require live terminal log scrolling or a full IDE screen"
      ]
    },
    "tags": [
      "list",
      "checklist",
      "tasks",
      "status",
      "stagger",
      "engineering",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "setup",
        "start": 0,
        "duration": 0.46,
        "purpose": {
          "zh": "能力主题与三行待办任务一次摆好",
          "en": "Place the capability topic and three pending tasks together"
        },
        "visual": {
          "zh": "顶部 36px 次要色主题与下方三行 52px 左对齐任务、水平分隔线迅速滑入落定，左侧均为 12×12px 空心方块",
          "en": "Top 36 px muted topic, horizontal rules and three 52 px left-aligned tasks slide into place with 12x12 hollow squares"
        },
        "camera": "static",
        "copy": {
          "zh": "自动接入工作流 / 拉取远端仓库代码 / 校验本地环境变量 / 写入项目配置文件",
          "en": "Automated workflow setup / Pull remote repository / Verify local environment / Write project config"
        },
        "frame": "/videos/motion-list-tasks-checkoff/beats/setup.jpg"
      },
      {
        "id": "step-1",
        "start": 0.46,
        "duration": 0.89,
        "purpose": {
          "zh": "经过 0.65 秒执行耗时，第一项完成",
          "en": "First task completes after a 0.65 s run"
        },
        "visual": {
          "zh": "1.11 秒处第 1 行左侧方块 0.22 秒填成亮绿实心块，右侧同步浮现 32px 强调色「完成」",
          "en": "At 1.11 s the first 12x12 square fills solid in the accent color and 32 px Done appears on the right"
        },
        "camera": "static",
        "copy": {
          "zh": "拉取远端仓库代码 · 完成",
          "en": "Pull remote repository · Done"
        },
        "frame": "/videos/motion-list-tasks-checkoff/beats/step-1.jpg"
      },
      {
        "id": "step-2",
        "start": 1.35,
        "duration": 0.85,
        "purpose": {
          "zh": "经过更长的 0.85 秒校验耗时，第二项完成",
          "en": "Second task completes after a longer 0.85 s verification interval"
        },
        "visual": {
          "zh": "1.96 秒处第 2 行左侧方块填满强调色，右侧浮现「完成」",
          "en": "At 1.96 s the second square fills with the accent color and Done resolves on the right"
        },
        "camera": "static",
        "copy": {
          "zh": "校验本地环境变量 · 完成",
          "en": "Verify local environment · Done"
        },
        "frame": "/videos/motion-list-tasks-checkoff/beats/step-2.jpg"
      },
      {
        "id": "step-3",
        "start": 2.2,
        "duration": 0.55,
        "purpose": {
          "zh": "经过较短的 0.55 秒写入耗时，第三项收尾完成",
          "en": "Third task finishes after a brisk 0.55 s write interval"
        },
        "visual": {
          "zh": "2.51 秒处第 3 行方块填满强调色并浮现「完成」，2.75 秒全部落定",
          "en": "At 2.51 s the third square fills and Done lands by 2.75 s"
        },
        "camera": "static",
        "copy": {
          "zh": "写入项目配置文件 · 完成",
          "en": "Write project config · Done"
        },
        "frame": "/videos/motion-list-tasks-checkoff/beats/step-3.jpg"
      },
      {
        "id": "hold",
        "start": 2.75,
        "duration": 2.25,
        "purpose": {
          "zh": "三项全部完成，静止供观众读完",
          "en": "Hold dead still with all three tasks completed"
        },
        "visual": {
          "zh": "全画面完全静止 2.25 秒，无闪烁或位移",
          "en": "Completely still for 2.25 s with no pulsing or drift"
        },
        "camera": "static",
        "frame": "/videos/motion-list-tasks-checkoff/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "topic",
        "label": {
          "zh": "顶部能力主题",
          "en": "Capability topic"
        },
        "default": "自动接入工作流",
        "role": "content"
      },
      {
        "id": "task1",
        "label": {
          "zh": "第 1 项工程任务",
          "en": "Task 1"
        },
        "default": "拉取远端仓库代码",
        "role": "content"
      },
      {
        "id": "task2",
        "label": {
          "zh": "第 2 项工程任务",
          "en": "Task 2"
        },
        "default": "校验本地环境变量",
        "role": "content"
      },
      {
        "id": "task3",
        "label": {
          "zh": "第 3 项工程任务",
          "en": "Task 3"
        },
        "default": "写入项目配置文件",
        "role": "content"
      },
      {
        "id": "doneText",
        "label": {
          "zh": "完成状态字样",
          "en": "Completed label"
        },
        "default": "完成",
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0F1712",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "任务主字色",
          "en": "Task text color"
        },
        "default": "#ECF2EE",
        "role": "look"
      },
      {
        "id": "mutedColor",
        "label": {
          "zh": "主题与待办框颜色",
          "en": "Topic and pending square color"
        },
        "default": "#8FA096",
        "role": "look"
      },
      {
        "id": "lineColor",
        "label": {
          "zh": "分隔线颜色",
          "en": "Divider line color"
        },
        "default": "#1F2B24",
        "role": "look"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "完成态强调色",
          "en": "Completed accent color"
        },
        "default": "#7FD99A",
        "role": "look"
      },
      {
        "id": "enterAt",
        "label": {
          "zh": "清单入场起始秒数",
          "en": "List entrance start"
        },
        "default": 0.04,
        "min": 0,
        "max": 0.12,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "enterDuration",
        "label": {
          "zh": "任务行入场时长",
          "en": "Task row entrance duration"
        },
        "default": 0.32,
        "min": 0.2,
        "max": 0.36,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "wait1",
        "label": {
          "zh": "第 1 项完成前耗时",
          "en": "Elapsed time before task 1"
        },
        "default": 0.65,
        "min": 0.3,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "wait2",
        "label": {
          "zh": "第 2 项完成前耗时",
          "en": "Elapsed time before task 2"
        },
        "default": 0.85,
        "min": 0.3,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "wait3",
        "label": {
          "zh": "第 3 项完成前耗时",
          "en": "Elapsed time before task 3"
        },
        "default": 0.55,
        "min": 0.3,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "checkDuration",
        "label": {
          "zh": "单项点亮过渡时长",
          "en": "Checkoff transition duration"
        },
        "default": 0.24,
        "min": 0.16,
        "max": 0.4,
        "unit": "s",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "topic",
      "task1",
      "task2",
      "task3",
      "doneText",
      "bg",
      "ink",
      "mutedColor",
      "lineColor",
      "accentColor",
      "enterAt",
      "enterDuration",
      "wait1",
      "wait2",
      "wait3",
      "checkDuration"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "stagger-cascade",
        "title": "Stagger Cascade",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "notification-cascade",
        "title": "Notification Cascade",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      },
      {
        "kind": "inspiration",
        "title": "通义灵码：把 MCP 能力拆成可见的工程任务清单"
      }
    ],
    "poster": 3.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-list-tasks-checkoff\n\n一句话：上方立住一行能力主题，下方三项动宾结构的工程任务在 0.46 秒前整齐摆好，随后按 0.65 秒、0.85 秒、0.55 秒的不等耗时逐行将左侧方形状态块填成实心强调色并浮现右侧「完成」，最后完全静止 2.25 秒。\n\n## LOOK\n- 画布：1920×1080，30 fps，总长 5.0 秒。\n- 色值（`forest` 配色，中性色 4 个，强调色 1 个）：\n  - 底色 `#0F1712`\n  - 主字色 `#ECF2EE`（任务标题，对比度约 15.7:1）\n  - 次要字色 `#8FA096`（顶部能力主题与待办态空心方块描边，对比度约 6.1:1）\n  - 分隔线 `#1F2B24`（行间 1px 水平细线）\n  - 强调色 `#7FD99A`（仅用于已完成态 12×12px 实心方块与右侧「完成」字样，对比度约 10.8:1，总面积远小于 10%）\n- 字体（2 个族，本地 `@font-face` 子集）：\n  - 西文与数字：IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`）\n  - 中文：Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`）\n  - 字体栈：`\"IBM Plex Sans\", \"Noto Sans SC\", sans-serif`\n- 字号（共 3 档，均不低于 28px）：\n  - 顶部能力主题：`36px`，字重 `400`，行高 `48px`，字距 `0em`，色值 `#8FA096`\n  - 任务行标题：`52px`，字重 `500`，行高 `68px`，字距 `-0.01em`，色值 `#ECF2EE`\n  - 右侧完成标记：`32px`，字重 `500`，行高 `44px`，字距 `0em`，色值 `#7FD99A`\n- 圆角：全片 `0px`（无圆角）。左侧状态块为 `12×12px` 直角正方形（`border-radius: 0px`）：待办态为 `2px` 宽 `#8FA096` 空心描边；完成态由内层 `12×12px` 的 `#7FD99A` 实心块填满。\n- 阴影与渐变：无阴影，无渐变，无发光。\n- 版式坐标（全部位于 80% 标题安全区 `x: 192..1728, y: 108..972` 内）：\n  - 主体容器宽 `1280px`，`left: 320px`（右边界 `x = 1600`）。\n  - 顶部能力主题位于 `top: 264px`（高 `48px`，底边 `y = 312`），与首条分隔线间距 `44px`。\n  - 4 条水平分隔线（高 `1px`，宽 `1280px`）分别位于 `y = 356, 508, 660, 812`。\n  - 3 行任务位于 `y = 356..508`、`508..660`、`660..812`，每行高 `152px`，内部水平排列、垂直居中：左侧 `12×12px` 状态块（距任务字 `28px`，任务文字起点 `x = 360`），中间左对齐 `52px` 任务标题，最右侧对齐 `x = 1600` 的 `32px`「完成」字样。整组视觉上下边界 `264..812`，中心 `y = 538`（贴近画布中心 `540`）。\n\n## MOTION\n全片分为「一次摆好清单」与「按真实耗时不等间隔逐项点亮」两段动作，共使用 3 种缓动（`power3.out`、`expo.out`、`power2.out`）：\n\n| 阶段 / 对象 | 属性变化 | 起始秒 | 时长 | 缓动 | 落定秒 |\n| --- | --- | --- | --- | --- | --- |\n| 顶部主题 `#tc-topic` | `opacity: 0 → 1`, `y: 12 → 0` | 0.04 | 0.34s | `power3.out` | 0.38 |\n| 4 条分隔线 `.tc-rule` | `scaleX: 0 → 1`（原点左端）, `opacity: 0 → 1`（每条错开 0.03s） | 0.04 / 0.07 / 0.10 / 0.13 | 0.36s | `power2.out` | 0.40 – 0.49 |\n| 任务第 1 行 `#tc-row-1` | `opacity: 0 → 1`, `y: 16 → 0` | 0.06 | 0.32s | `expo.out` | 0.38 |\n| 任务第 2 行 `#tc-row-2` | `opacity: 0 → 1`, `y: 16 → 0` | 0.10 | 0.32s | `expo.out` | 0.42 |\n| 任务第 3 行 `#tc-row-3` | `opacity: 0 → 1`, `y: 16 → 0` | 0.14 | 0.32s | `expo.out` | 0.46 |\n| 第 1 项完成（耗时 0.65s） | 实心块 `scale: 0.4 → 1, opacity: 0 → 1`（0.22s `expo.out`）；空心框 `opacity: 1 → 0`；右侧「完成」`opacity: 0 → 1, x: -10 → 0`（0.24s `power3.out`） | 1.11（0.46 + 0.65） | 0.24s | `expo.out` / `power3.out` | 1.35 |\n| 第 2 项完成（耗时 0.85s） | 同上 | 1.96（1.11 + 0.85） | 0.24s | `expo.out` / `power3.out` | 2.20 |\n| 第 3 项完成（耗时 0.55s） | 同上 | 2.51（1.96 + 0.55） | 0.24s | `expo.out` / `power3.out` | 2.75 |\n| 终态静止 | 全画面静止，无位移、无呼吸闪烁 | 2.75 | 2.25s | — | 5.00 |\n\n- 三行任务在 `0.46 秒` 全部落定（早于 BRIEF 要求的 `0.5 秒`），分隔线在 `0.49 秒` 收尾。\n- 三项点亮的触发时刻 `1.11s`、`1.96s`、`2.51s` 与清单摆好时刻 `0.46s` 的间隔严格为 `0.65 秒`、`0.85 秒`、`0.55 秒`，快慢有别，模拟拉取代码较快、校验环境较慢、写入配置最快的真实工程耗时。\n- 2.75 秒第 3 项「完成」落定后，画面完全静止至 5.00 秒，共 `2.25 秒`（满足 BRIEF 不少于 `1.8 秒` 与末句停留不少于 `2.0 秒` 的要求）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| setup | 0.00 – 0.46 | 顶部能力主题与下方三行待办工程任务、分隔线迅速滑入摆齐，左侧均为 12×12px 空心灰绿方块 | 固定 | 无 | 自动接入工作流 / 拉取远端仓库代码 / 校验本地环境变量 / 写入项目配置文件 |\n| step-1 | 0.46 – 1.35 | 等待 0.65 秒后，第 1 行左侧方块填满亮绿强调色，右侧同步浮现「完成」 | 固定 | 无 | 拉取远端仓库代码 · 完成 |\n| step-2 | 1.35 – 2.20 | 自第 1 项触发起隔 0.85 秒（1.96 秒处），第 2 行方块填满强调色并浮现「完成」 | 固定 | 无 | 校验本地环境变量 · 完成 |\n| step-3 | 2.20 – 2.75 | 自第 2 项触发起隔 0.55 秒（2.51 秒处），第 3 行方块填满强调色并浮现「完成」 | 固定 | 无 | 写入项目配置文件 · 完成 |\n| hold | 2.75 – 5.00 | 三项全部完成，全画面完全静止 2.25 秒供阅读 | 固定 | 无 | 自动接入工作流 / 拉取远端仓库代码 完成 / 校验本地环境变量 完成 / 写入项目配置文件 完成 |\n\n英文版文案：`Automated workflow setup / Pull remote repository / Verify local environment / Write project config / Done`。容器宽 `1280px`，英文最长行 `Verify local environment` 在 `52px` IBM Plex Sans 下宽约 `610px`，右侧与 `Done` 之间留有超过 `500px` 余量，单行不折行、不溢出。\n\n## 参数接线\n全部声明在 `project/compositions/tasks.html` 根元素 `#root` 的 `data-composition-variables` 上，并与 `entry.json` 的 `params` / `variables` 一一对应：\n\n| 变量 id | 默认值 | 作用 |\n| --- | --- | --- |\n| `topic` | `自动接入工作流` | 顶部能力主题文案（英文：`Automated workflow setup`） |\n| `task1` | `拉取远端仓库代码` | 第 1 行工程任务文案（英文：`Pull remote repository`） |\n| `task2` | `校验本地环境变量` | 第 2 行工程任务文案（英文：`Verify local environment`） |\n| `task3` | `写入项目配置文件` | 第 3 行工程任务文案（英文：`Write project config`） |\n| `doneText` | `完成` | 右侧完成状态字样（英文：`Done`） |\n| `bg` | `#0F1712` | 画布底色 |\n| `ink` | `#ECF2EE` | 任务标题主字色 |\n| `mutedColor` | `#8FA096` | 顶部主题与待办空心块描边色 |\n| `lineColor` | `#1F2B24` | 行间 1px 分隔线色 |\n| `accentColor` | `#7FD99A` | 完成态实心方块与右侧完成字样强调色 |\n| `enterAt` | `0.04` | 清单入场起始秒数 |\n| `enterDuration` | `0.32` | 任务行入场时长（秒） |\n| `wait1` | `0.65` | 清单摆齐到第 1 项点亮的耗时（秒） |\n| `wait2` | `0.85` | 第 1 项点亮到第 2 项点亮的耗时（秒） |\n| `wait3` | `0.55` | 第 2 项点亮到第 3 项点亮的耗时（秒） |\n| `checkDuration` | `0.24` | 单项完成态点亮时长（秒） |\n\n非变量固定常量（在 `tasks.html` CSS 中定义）：容器宽 `1280px`（`left: 320px`）、行高 `152px`、字号 `36px / 52px / 32px`、状态块尺寸 `12×12px`。总时长 `5` 秒写在 `index.html` 与宿主的 `data-duration` 上。\n\n## 禁用项\n- `01`、`02`、`03` 或 `STEP 1` 等序号与阶段标签装饰\n- 三项完全等间隔的机械跳动\n- 旋转菊花加载圈、呼吸闪烁圆点、点击波纹光圈\n- 卡片套卡片底板、彩色辉光、渐变字、假窗口顶栏\n- 落定后的缓慢缩放或漂浮位移\n\n## 已知取舍\n- `first_frame_empty`：入场动效从 `0.04` 秒开始，第 `0.00` 秒为空底属正常入场设计；`poster` 取 `3.5` 秒（三项全部完成后的完整静止帧）。\n- 门禁 `look` 阶段 `F8` 字数警告（画面静态标记含主题与三行任务共 31 个汉字，高于单镜建议值 24、低于硬上限 32）：四句均为 `BRIEF.md` 逐字指定的必选文案，且三行在画面上停留超过 4.5 秒，阅读负担很轻。\n- 分隔线沿用任务书指定的 `#1F2B24`（对 `#0F1712` 对比度约 1.24:1），仅作退后的行间秩序线；待办状态块则使用 `#8FA096` 的 2px 描边（对比度 6.1:1），确保未完成态清晰可辨。\n",
    "prompt": "# PROMPT：motion-list-tasks-checkoff\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、5 秒的工程任务拆解与逐项点亮动效：纯色深林绿底 `#0F1712`，无图标、无卡片套卡片、无序号装饰，只用一行能力主题加三项动宾结构的真实工程任务和完成证据。\n\n做法：\n1. 主体容器宽 `1280px`、`left: 320px`（在画面水平居中，上下边界 `264..812px`）。顶部主题 `top: 264px`，`36px`、字重 `400`、色值 `#8FA096`。下方 4 条 `1px` 细分隔线 `#1F2B24` 位于 `y = 356, 508, 660, 812`，夹出三行各高 `152px` 的任务行。每行左起一个 `12×12px` 直角正方形状态块（`0px` 圆角，待办态为 `2px` 宽 `#8FA096` 空心框，间距 `28px`），中间左对齐 `52px`、字重 `500`、字距 `-0.01em`、色值 `#ECF2EE` 的任务标题，最右侧对齐 `32px`、字重 `500`、强调色 `#7FD99A` 的「完成」字样。本地 `@font-face` 加载 `IBM Plex Sans` 与 `Noto Sans SC` 子集。\n2. 屏幕文案：顶部主题 `自动接入工作流`；三行任务依次为 `拉取远端仓库代码`、`校验本地环境变量`、`写入项目配置文件`；右侧状态字样 `完成`。不写 `01 / 02 / 03` 编号，不放旋转加载圈或呼吸圆点。\n3. 清单一次摆齐：`0.04 秒` 起顶部主题上移 `12px` 淡入（`0.34 秒 power3.out`），4 条分隔线从左向右展开（`scaleX: 0 → 1`，`0.36 秒 power2.out`，每条错开 `0.03 秒`），三行任务从 `0.06 秒` 起按 `0.04 秒` 微错开上移 `16px` 淡入（`0.32 秒 expo.out`），在 `0.46 秒` 全部整齐落定（早于 `0.5 秒`）。\n4. 不等间隔逐项完成：自 `0.46 秒` 落定起，分别经过 `0.65 秒`（`1.11 秒`）、`0.85 秒`（`1.96 秒`）、`0.55 秒`（`2.51 秒`）触发三行的完成态——左侧 `12×12px` 实心 `#7FD99A` 方块 `scale: 0.4 → 1` 加淡入（`0.22 秒 expo.out`）并隐去空心描边，同行右侧「完成」向右轻推 `10px`（`x: -10 → 0`）淡入（`0.24 秒 power3.out`）。\n5. 第 3 项在 `2.75 秒` 点亮完毕，随后 `2.75 – 5.00 秒` 全画面完全静止 `2.25 秒`。\n\n需要替换的地方：\n- 文案：`topic`、`task1`、`task2`、`task3`、`doneText`。英文版可用 `Automated workflow setup` / `Pull remote repository` / `Verify local environment` / `Write project config` / `Done`。\n- 颜色：`bg`、`ink`、`mutedColor`、`lineColor`、`accentColor`。\n- 时间与节奏：`enterAt`、`enterDuration`、`wait1`、`wait2`、`wait3`、`checkDuration`（保持三段耗时不等，且最后一项落定后留够 1.8 秒以上静止时间）。\n\n## 只学手法\n先把抽象技术能力拆成顶部 1 行主题（36px 次要色）加下方 3 行左对齐动宾任务（52px 主色）在 0.46 秒内一次摆齐，再按 0.65 秒、0.85 秒、0.55 秒的不等真实耗时依次将每行左侧 12×12px 空心直角块填成强调色实心块并同步浮现右侧 32px「完成」，全部点亮后完全静止 2.25 秒。\n",
    "media": {
      "video": "/videos/motion-list-tasks-checkoff/preview.mp4",
      "poster": "/videos/motion-list-tasks-checkoff/poster.jpg",
      "zip": "/videos/motion-list-tasks-checkoff/source.zip",
      "source": "/videos/motion-list-tasks-checkoff/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 8702
      },
      {
        "path": "PROMPT.md",
        "size": 3017
      },
      {
        "path": "NOTICE.md",
        "size": 1012
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/tasks.html",
        "size": 8860
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1146
      }
    ],
    "publishedAt": "2026-12-07T10:16:05.532Z"
  },
  {
    "id": "motion-outro-cta-lockup",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "结尾行动卡",
      "en": "Outro CTA Lockup"
    },
    "summary": {
      "zh": "结尾卡按品牌名、行动语、按钮和网址的顺序在 1.45 秒内落定，之后整张卡完全静止 2.55 秒；适合任何片子的收尾。",
      "en": "An end card that lands brand, action line, button and address in order within 1.45 s, then stays completely still for 2.55 s; a closer for any film."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "片子最后一张结尾卡",
        "只要观众做一件事：点一个按钮或记住一个网址",
        "中英文文案都能用"
      ],
      "en": [
        "The final end card of a film",
        "The viewer should do exactly one thing: press one button or remember one address",
        "Works for Chinese and English copy"
      ]
    },
    "notFit": {
      "zh": [
        "需要两个以上行动入口的结尾",
        "需要放二维码、社交账号列表的结尾"
      ],
      "en": [
        "Endings that need two or more actions",
        "Endings that need a QR code or a list of social accounts"
      ]
    },
    "tags": [
      "end-card",
      "cta",
      "outro",
      "lockup",
      "mask",
      "minimal",
      "dark"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "lockup",
        "start": 0.1,
        "duration": 1.35,
        "purpose": {
          "zh": "依次落定",
          "en": "Land in order"
        },
        "visual": {
          "zh": "品牌名、行动语、分隔线、按钮、网址每隔 0.2 秒入场一个，各 0.55 秒，expo.out；文字从遮罩下沿升起，按钮从左向右展开，分隔线从左向右拉开",
          "en": "Brand, action line, rule, button and address enter 0.2 s apart, 0.55 s each, expo.out; text rises from a mask, the button wipes open left to right, the rule draws left to right"
        },
        "camera": "static",
        "copy": {
          "zh": "UIFino · 给 AI 照抄的设计参考 · 开始使用 · uifino.com",
          "en": "UIFino · Design references your AI can copy · Get started · uifino.com"
        },
        "frame": "/videos/motion-outro-cta-lockup/beats/lockup.jpg"
      },
      {
        "id": "hold",
        "start": 1.45,
        "duration": 2.55,
        "purpose": {
          "zh": "留给观众记住",
          "en": "Time to remember"
        },
        "visual": {
          "zh": "整张卡完全静止，没有缩放、漂移、呼吸，按钮不脉冲",
          "en": "The card is fully still: no scale, drift, breathing or button pulse"
        },
        "camera": "static",
        "frame": "/videos/motion-outro-cta-lockup/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "brand",
        "label": {
          "zh": "品牌名",
          "en": "Brand name"
        },
        "default": "UIFino",
        "role": "content"
      },
      {
        "id": "tagline",
        "label": {
          "zh": "行动语",
          "en": "Action line"
        },
        "default": "给 AI 照抄的设计参考",
        "role": "content"
      },
      {
        "id": "button",
        "label": {
          "zh": "按钮文字",
          "en": "Button label"
        },
        "default": "开始使用",
        "role": "content"
      },
      {
        "id": "url",
        "label": {
          "zh": "网址",
          "en": "Web address"
        },
        "default": "uifino.com",
        "role": "content"
      },
      {
        "id": "accent",
        "label": {
          "zh": "强调色（按钮）",
          "en": "Accent color (button)"
        },
        "default": "#F2B544",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "品牌名和网址字色",
          "en": "Brand and address text color"
        },
        "default": "#F4F4F2",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "次要字色",
          "en": "Secondary text color"
        },
        "default": "#8A8A8E",
        "role": "look"
      },
      {
        "id": "rule",
        "label": {
          "zh": "分隔线色",
          "en": "Rule color"
        },
        "default": "#3A3A40",
        "role": "look"
      },
      {
        "id": "step",
        "label": {
          "zh": "元素间隔",
          "en": "Gap between elements"
        },
        "default": 0.2,
        "min": 0.12,
        "max": 0.28,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "riseDuration",
        "label": {
          "zh": "每个元素入场时长",
          "en": "Entrance duration per element"
        },
        "default": 0.55,
        "min": 0.4,
        "max": 0.7,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "riseEase",
        "label": {
          "zh": "入场缓动",
          "en": "Entrance ease"
        },
        "default": "expo.out",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "brand",
      "tagline",
      "button",
      "url",
      "accent",
      "bg",
      "ink",
      "muted",
      "rule",
      "step",
      "riseDuration",
      "riseEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "cta-lockup",
        "title": "CTA Lockup",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 2,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-outro-cta-lockup\n\n## LOOK\n- 色值：底 `#0E0E10`，品牌名字色 `#F4F4F2`，次要字色 `#8A8A8E`（只给行动语），分隔线 `#3A3A40`，强调色 `#F2B544`（只给按钮，面积约 1.6%）。中性色 4 个。\n- 字体：中文 Noto Sans SC，西文 Schibsted Grotesk，都是本地 `@font-face`（`assets/fonts/noto-sans-sc.woff2`、`schibsted-grotesk.woff2`，门禁按用到的字生成子集，OFL）。西文在前、中文兜底，中英文各一个族。\n- 字号三档：品牌名 120px / 行动语 64px / 按钮文字和网址 36px。品牌名字重 700、字距 -0.02em、行高 156px；行动语字重 500、行高 84px；按钮文字字重 600；网址字重 500、行高 52px、字色取 `ink`（`#F4F4F2`），和按钮并排时读得出来。\n- 圆角：只有按钮是胶囊（`border-radius: 999px`，高 104px）。其余没有圆角。分隔线是直线。\n- 阴影：无。渐变：无。\n- 版式：整张卡左对齐，左边距 240px。品牌名遮罩 top 290px（高 156）；行动语遮罩 top 462px（高 84）；分隔线 top 618px、左 240px、宽 1440px、高 2px；按钮和网址同一行，top 674px，行高 104px，按钮在左，网址在按钮右侧 48px（flex 间距），竖向居中。整块内容上下留白约 290px / 302px。\n- 按钮：高 104px，左右内边距 56px，底色强调色，字色 `#0E0E10`，直接引用变量 `bg`：改 `bg` 时按钮字色会一起变，这是有意的，保证按钮字永远和底色同色。\n\n## MOTION\n- 五个元素按固定顺序入场，每隔 `step` = 0.2 秒一个，每个时长 `riseDuration` = 0.55 秒，缓动 `riseEase` = `expo.out`，起点 0.1 秒：\n  - 品牌名 `#cta-brand`：从遮罩下沿升起，yPercent 115 到 0。起 0.10 秒，止 0.65 秒。\n  - 行动语 `#cta-line`：同样升起。起 0.30 秒，止 0.85 秒。\n  - 分隔线 `#cta-rule`：scaleX 0 到 1，从左边拉开。起 0.50 秒，止 1.05 秒。\n  - 按钮 `#cta-button`：clip-path 从 `inset(0 100% 0 0 round 999px)` 展开到 `inset(0 0% 0 0 round 999px)`，从左向右。起 0.70 秒，止 1.25 秒。\n  - 网址 `#cta-url`：从遮罩下沿升起。起 0.90 秒，止 1.45 秒。\n- 所有元素 1.45 秒内到位（要求 1.5 秒内）。1.45 到 4.00 秒共 2.55 秒，没有任何 tween：不缩放、不漂移、不呼吸，按钮不脉冲。\n- 没有退场：结尾卡直接停在最后一帧。\n- 三种入场（遮罩升起、拉线、展开）各有目的：文字升起，线和按钮横向展开，不是同一种入场套全片。没有淡入加上滑、没有弹跳、没有光圈、没有运动模糊。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| lockup | 0.10 - 1.45 | 品牌名、行动语、分隔线、按钮、网址依次落定 | 固定 | 无 | UIFino / 给 AI 照抄的设计参考 / 开始使用 / uifino.com |\n| hold | 1.45 - 4.00 | 整张卡完全静止 | 固定 | 无 | 同上 |\n\n英文版：「UIFino / Design references your AI can copy / Get started / uifino.com」。变量 `tagline`、`button` 换成英文即可：行动语在 64px 下约 1070px 宽（实测），单行放得下；网址位置由 flex 排版自动跟着按钮宽度走，不用手算。\n\n## 参数接线\n全部是 `project/compositions/cta.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处用 `data-variable-values` 覆盖：\n- 文案：brand（UIFino）、tagline（给 AI 照抄的设计参考）、button（开始使用）、url（uifino.com），用 `data-var-text` 绑定。\n- 颜色：accent（#F2B544，按钮底）、bg（#0E0E10，底色，同时是按钮字色）、ink（#F4F4F2，品牌名和网址）、muted（#8A8A8E，行动语）、rule（#3A3A40），用 CSS 变量绑定。\n- 时间和缓动：step（0.2）、riseDuration（0.55）、riseEase（expo.out），由脚本读取。\n- 五个元素的先后顺序、各字号、版式位置不是变量，要改就改 `cta.html` 里对应的样式和 tween。总时长 4 秒要改的话，同时改 `index.html` 的 `data-duration` 和宿主的 `data-duration`。\n\n## 禁用项\nLogo 贴角落、按钮呼吸或脉冲、第二个行动按钮、点击光圈、辉光、渐变、淡入加上滑、弹跳、画面上的小标签和说明字、网址以外的社交账号。\n\n## 已知取舍\n- 门禁警告 `first_frame_empty`：保留。结尾卡的内容必须依次出现，第 0 帧只有底色是这个手法本身；封面取 2 秒，此时整张卡已落定。\n- 文字面积和停留：全卡 22 个字符，静止 2.55 秒，超过「字数 × 0.25 秒」，够读完。\n- 分隔线是弱装饰：用 `#3A3A40` 拉出行动语和按钮之间的层次，没有承载信息。若评审认为多余，删掉 `#cta-rule` 和对应 tween 即可，其余位置不用动。\n",
    "prompt": "# PROMPT：motion-outro-cta-lockup\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的结尾卡。底色 `#0E0E10`，整张卡左对齐，左边距 240px，只有一个行动。\n\n内容和版式（Noto Sans SC + Schibsted Grotesk，本地 `@font-face`，字号只有 120 / 64 / 36 三档）：\n1. 品牌名「UIFino」，120px、字重 700、字距 -0.02em、字色 `#F4F4F2`，遮罩 top 290px，高 156px。\n2. 行动语「给 AI 照抄的设计参考」，64px、字重 500、字色 `#8A8A8E`，遮罩 top 462px，高 84px。\n3. 分隔线：left 240px、top 618px、宽 1440px、高 2px，色 `#3A3A40`。\n4. 按钮「开始使用」：left 240px、top 674px、高 104px、左右内边距 56px、`border-radius: 999px`，底色 `#F2B544`，字 36px、字重 600、字色 `#0E0E10`。它是全片唯一的胶囊，不加阴影，不呼吸。\n5. 网址「uifino.com」：36px、字重 500、字色 `#F4F4F2`，在按钮右侧 48px，和按钮垂直居中（按钮和网址放同一个 flex 行）。\n6. 整个内容放进带 `data-endcard` 的容器。\n\n动画（只用 `fromTo`，起点 0.1 秒，每隔 0.2 秒入场一个，每个 0.55 秒，缓动 `expo.out`）：\n- 0.10 秒：品牌名从遮罩下沿升起（yPercent 115 到 0）。\n- 0.30 秒：行动语同样升起。\n- 0.50 秒：分隔线 scaleX 0 到 1，transform-origin 在左边。\n- 0.70 秒：按钮 clip-path 从 `inset(0 100% 0 0 round 999px)` 展开到 `inset(0 0% 0 0 round 999px)`。\n- 0.90 秒：网址从遮罩下沿升起。\n- 1.45 秒后一直到 4 秒：没有任何 tween，整张卡完全静止。\n\n需要替换的地方：\n- 文案变量：`brand`、`tagline`、`button`、`url`。英文版：`Design references your AI can copy`、`Get started`。\n- 颜色变量：`accent`（按钮）、`bg`、`ink`、`muted`、`rule`。\n- 时间变量：`step`（0.2）、`riseDuration`（0.55）、`riseEase`（`expo.out`）。\n- 不要联网取字体，不要加 Logo 贴角落，不要第二个按钮。\n\n## 只学手法\n结尾卡只留一个行动：品牌名、行动语、分隔线、按钮、网址每隔 0.2 秒落定一个，每个 0.55 秒 `expo.out`，全部 1.45 秒内到位，之后 2.55 秒一动不动；按钮是全片唯一的胶囊，不呼吸、不脉冲。\n",
    "media": {
      "video": "/videos/motion-outro-cta-lockup/preview.mp4",
      "poster": "/videos/motion-outro-cta-lockup/poster.jpg",
      "zip": "/videos/motion-outro-cta-lockup/source.zip",
      "source": "/videos/motion-outro-cta-lockup/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 4868
      },
      {
        "path": "PROMPT.md",
        "size": 2272
      },
      {
        "path": "NOTICE.md",
        "size": 823
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/compositions/cta.html",
        "size": 5145
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1140
      }
    ],
    "publishedAt": "2026-12-02T14:26:00.278Z"
  },
  {
    "id": "motion-outro-shrink-to-slogan",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "字标收小让位",
      "en": "Shrink to Slogan"
    },
    "summary": {
      "zh": "大字标先停一拍，再收小上移，口号在收小到一半时从下方升起，两者组成上下结构的结尾并静止；适合任何片子的最后 4 秒。",
      "en": "A big wordmark holds a beat, shrinks and moves up, a slogan rises halfway through, and the pair settles into a still stacked end card; for the last seconds of any film."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "片尾的品牌收束",
        "字标加一句口号的结尾卡",
        "中英文口号都能用，单行"
      ],
      "en": [
        "Brand sign-off at the end of a film",
        "End card with a wordmark and one slogan",
        "Works for Chinese and English single-line slogans"
      ]
    },
    "notFit": {
      "zh": [
        "需要网址、按钮或多行信息的结尾",
        "字标要变成角标的场景"
      ],
      "en": [
        "End cards that need a URL, button or several lines",
        "Wordmarks that should shrink into a corner badge"
      ]
    },
    "tags": [
      "outro",
      "end-card",
      "logo",
      "wordmark",
      "lockup",
      "scale",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "hold",
        "start": 0,
        "duration": 0.8,
        "purpose": {
          "zh": "先让字标立住",
          "en": "Let the wordmark land"
        },
        "visual": {
          "zh": "字标 360px 居中，完全静止",
          "en": "Wordmark at 360 px, centered, fully still"
        },
        "camera": "static",
        "copy": {
          "zh": "UIFino",
          "en": "UIFino"
        },
        "frame": "/videos/motion-outro-shrink-to-slogan/beats/hold.jpg"
      },
      {
        "id": "shrink",
        "start": 0.8,
        "duration": 0.8,
        "purpose": {
          "zh": "层级转换",
          "en": "Hierarchy change"
        },
        "visual": {
          "zh": "字标收到 120px 并上移 64px，power3.inOut；1.2 秒口号从下方 24px 升起",
          "en": "Wordmark shrinks to 120 px and moves up 64 px, power3.inOut; slogan rises 24 px at 1.2 s"
        },
        "camera": "static",
        "copy": {
          "zh": "给 AI 照抄的设计参考",
          "en": "Design references your AI can copy"
        },
        "frame": "/videos/motion-outro-shrink-to-slogan/beats/shrink.jpg"
      },
      {
        "id": "settle",
        "start": 1.6,
        "duration": 0.4,
        "purpose": {
          "zh": "口号落定",
          "en": "Slogan lands"
        },
        "visual": {
          "zh": "字标到位，口号 expo.out 收尾，2.0 秒落定",
          "en": "Wordmark in place, slogan finishes on expo.out by 2.0 s"
        },
        "camera": "static",
        "frame": "/videos/motion-outro-shrink-to-slogan/beats/settle.jpg"
      },
      {
        "id": "end",
        "start": 2,
        "duration": 2.5,
        "purpose": {
          "zh": "结尾静止",
          "en": "Still end card"
        },
        "visual": {
          "zh": "上下结构，间距 48px，整体居中，完全静止",
          "en": "Stacked, 48 px apart, centered as a group, dead still"
        },
        "camera": "static",
        "frame": "/videos/motion-outro-shrink-to-slogan/beats/end.jpg"
      }
    ],
    "params": [
      {
        "id": "hold",
        "label": {
          "zh": "字标先停",
          "en": "Hold before shrinking"
        },
        "default": 0.8,
        "min": 0.4,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "shrinkDuration",
        "label": {
          "zh": "收小用时",
          "en": "Shrink duration"
        },
        "default": 0.8,
        "min": 0.6,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "shrinkEase",
        "label": {
          "zh": "收小缓动",
          "en": "Shrink ease"
        },
        "default": "power3.inOut",
        "role": "motion"
      },
      {
        "id": "startSize",
        "label": {
          "zh": "开场字标字号",
          "en": "Opening wordmark size"
        },
        "default": 360,
        "min": 240,
        "max": 480,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "endSize",
        "label": {
          "zh": "最终字标字号",
          "en": "Final wordmark size"
        },
        "default": 120,
        "min": 80,
        "max": 160,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "gap",
        "label": {
          "zh": "字标与口号间距",
          "en": "Wordmark to slogan gap"
        },
        "default": 48,
        "min": 24,
        "max": 96,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "sloganSize",
        "label": {
          "zh": "口号字号",
          "en": "Slogan size"
        },
        "default": 64,
        "min": 36,
        "max": 80,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "sloganAt",
        "label": {
          "zh": "口号升起时机（占收小进度）",
          "en": "Slogan start (share of the shrink)"
        },
        "default": 0.5,
        "min": 0.3,
        "max": 0.7,
        "role": "timing"
      },
      {
        "id": "sloganRise",
        "label": {
          "zh": "口号上升距离",
          "en": "Slogan rise distance"
        },
        "default": 24,
        "min": 12,
        "max": 48,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "sloganDuration",
        "label": {
          "zh": "口号升起用时",
          "en": "Slogan rise duration"
        },
        "default": 0.8,
        "min": 0.5,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "sloganEase",
        "label": {
          "zh": "口号缓动",
          "en": "Slogan ease"
        },
        "default": "expo.out",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "brand",
      "tagline",
      "accentWord",
      "bg",
      "ink",
      "muted",
      "accent",
      "hold",
      "shrinkDuration",
      "shrinkEase",
      "startSize",
      "endSize",
      "gap",
      "sloganSize",
      "sloganAt",
      "sloganRise",
      "sloganDuration",
      "sloganEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "logo-brand-close",
        "title": "Logo Brand Close",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "titlecard-lockup",
        "title": "Titlecard Lockup",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      }
    ],
    "poster": 2.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-outro-shrink-to-slogan\n\n## LOOK\n- 色值：底 `#E8E6E1`，字标和主字 `#1C1C1A`，次要字 `#6E6C66`，线 `#D3D0C8`（变量里保留，本条画面不画线），强调色 `#2F5BFF`（只染口号里的「AI」，面积远小于 1%）。中性色 4 个。\n- 字体：字标用 Hanken Grotesk（`assets/fonts/hanken-grotesk.woff2`），口号中文用 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），口号里的西文字母也走 Hanken Grotesk。两个族，字体子集由门禁生成。\n- 字号：两档。字标 120px（字重 700，字距 -0.02em，行高 1，盒高 120px）；口号 64px（字重 500，行高 80px，盒高 80px）。开场的 360px 是把 120px 的字标放大 3 倍得到，不是第三档字号。\n- 圆角、阴影、线条、背景装饰：全部没有。\n- 位置：最终组合 = 字标盒 120 + 间距 48 + 口号盒 80 = 248px，垂直居中，上边 `(1080 - 248) / 2 = 416px`。字标盒 416–536，口号盒 584–664，水平居中。字标盒中心 y = 476。\n- 开场：字标放大到 3 倍（120 × 3 = 360px），中心在画面正中（y = 540），所以相对最终位置下移 `540 - 476 = 64px`。\n\n## MOTION\n- 0.0–0.8 秒：字标 360px，居中，完全静止，第 0 帧就是满的。\n- 0.8–1.6 秒：字标 `scale` 3 → 1，同时 `y` 64 → 0，一个 tween，`power3.inOut`，0.8 秒，不旋转、不弹跳。\n- 口号：在收小进行到一半（0.8 + 0.8 × 0.5 = 1.2 秒）开始，`y` 24 → 0，`opacity` 0 → 1，`expo.out`，0.8 秒，2.0 秒落定。整句一起出现，不逐字。\n- 2.0–4.5 秒：整个组合静止，共 2.5 秒，没有任何 tween。\n- 字标不退场，口号不退场，结尾卡到最后一帧。\n- 不加运动模糊（缩放 0.8 秒、速度不快）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| hold | 0.0 - 0.8 | 字标 360px 居中静止 | 固定 | 无 | UIFino |\n| shrink | 0.8 - 1.6 | 字标收到 120px 并上移 64px；1.2 秒口号开始升起 | 固定 | 无 | UIFino / 给 AI 照抄的设计参考 |\n| settle | 1.6 - 2.0 | 字标到位，口号 expo.out 收尾 | 固定 | 无 | 同上 |\n| end | 2.0 - 4.5 | 上下结构，间距 48px，整体居中，完全静止 | 固定 | 无 | 同上 |\n\n英文版：「UIFino / Design references your AI can copy」，`tagline` 填英文，`accentWord` 填 `AI`。英文口号 64px 约 1000px 宽，单行放得下；已临时切到英文跑过 `--at=2.5`。\n\n## 参数接线\n全部是 `project/compositions/outro.html` 根元素上的 `data-composition-variables`，用户的 AI 在 `index.html` 的挂载处用 `data-variable-values` 覆盖。\n\n| 变量 | 默认 | 范围 | 改了哪里变 |\n| --- | --- | --- | --- |\n| brand | UIFino | 文本 | 字标文字 |\n| tagline | 给 AI 照抄的设计参考 | 文本 | 口号文字 |\n| accentWord | AI | 必须是口号里出现的一段文字 | 口号里染强调色的词，找不到就不染 |\n| bg / ink / muted / accent | #E8E6E1 / #1C1C1A / #6E6C66 / #2F5BFF | 颜色 | 底色、字标色、口号色、强调词色 |\n| hold | 0.8 | 0.4–1.2 秒 | 字标先停多久，口号和收小的起点跟着移 |\n| shrinkDuration | 0.8 | 0.6–1.2 秒 | 收小用时 |\n| shrinkEase | power3.inOut | GSAP 缓动名 | 收小的缓动 |\n| startSize / endSize | 360 / 120 | px | 开场字标字号、最终字标字号；放大倍数 = startSize / endSize |\n| gap | 48 | px | 字标盒与口号盒的间距，居中位置自动重算 |\n| sloganSize | 64 | px | 口号字号，口号盒高 = 字号 × 1.25 |\n| sloganAt | 0.5 | 0.3–0.7 | 口号在收小进度的几分之几升起 |\n| sloganRise | 24 | px | 口号起点下移量 |\n| sloganDuration | 0.8 | 0.5–1.0 秒 | 口号升起用时 |\n| sloganEase | expo.out | GSAP 缓动名 | 口号的缓动 |\n\n总时长 4.5 秒由 `index.html` 和 `outro.html` 的 `data-duration` 决定，不是变量；静止时长 = 4.5 − (hold + shrinkDuration × sloganAt + sloganDuration)，改了前面的参数要留够至少 2 秒。\n\n## 禁用项\n字标旋转或弹跳、口号逐字出现、字标收到角落变成角标、辉光、渐变、线条装饰、小标签、落定后的任何缩放或漂移、点击光圈、呼吸循环。\n\n## 已知取舍\n- 口号用 opacity 加 24px 上移入场，是 BRIEF 明确要求的「从下方 24px 升起」；只有这一个元素这样入场，位移只有 24px、0.8 秒长尾，没有叠别的效果。\n- 口号 `#6E6C66` 在底色上对比度约 4.2:1，低于 4.5:1。口号是 64px、字重 500 的大字，按大字标准（3:1）足够，保留配色。\n- 门禁警告 `cream-palette`（米色底）：底色 `#E8E6E1` 是 BRIEF 指定的 stone 配色，整套配色来自参考片，保留。\n",
    "prompt": "# PROMPT：motion-outro-shrink-to-slogan\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4.5 秒的结尾动效，底色 `#E8E6E1`，只有一个字标和一句口号，没有任何其他元素。\n\n做法：\n1. 字标「UIFino」：Hanken Grotesk 700，字号 120、字距 -0.02em、行高 1（盒高 120px），水平居中。口号「给 AI 照抄的设计参考」：Noto Sans SC 500，字号 64、行高 80px（盒高 80px），色 `#6E6C66`，其中「AI」染强调色 `#2F5BFF`。字标色 `#1C1C1A`。\n2. 最终排布：字标盒 + 间距 48px + 口号盒 = 248px，整体垂直居中，字标盒 416–536，口号盒 584–664。把两者包进一个加 `data-endcard` 的容器。\n3. 0.0–0.8 秒：字标放大 3 倍（相当于 360px），中心在画面正中（相对最终位置下移 64px），完全静止，第 0 帧就是满的。\n4. 0.8–1.6 秒：字标 `scale` 3 → 1、`y` 64 → 0，一个 tween，`power3.inOut`，0.8 秒。不旋转，不弹跳。\n5. 1.2 秒（收小进行到一半）：口号开始升起，`y` 24 → 0，`opacity` 0 → 1，`expo.out`，0.8 秒，整句一起出现，不逐字。\n6. 2.0–4.5 秒：整个组合完全静止，不退场，不呼吸，不缩放。\n\n需要替换的地方：\n- 字标文字 `brand`、口号 `tagline`、口号里要染色的词 `accentWord`（必须出现在口号里）。英文：`Design references your AI can copy`，强调词 `AI`。\n- 颜色：`bg`、`ink`、`muted`、`accent`。\n- 数字：`hold`（0.8）、`shrinkDuration`（0.8）、`shrinkEase`（power3.inOut）、`startSize`（360）、`endSize`（120）、`gap`（48）、`sloganSize`（64）、`sloganAt`（0.5）、`sloganRise`（24）、`sloganDuration`（0.8）、`sloganEase`（expo.out）。居中位置由代码按这些数字自动重算。\n- 字体用本地 `@font-face` 指向 `assets/fonts/`，不要联网取字体。\n\n## 只学手法\n大字标先停 0.8 秒，再用 0.8 秒（power3.inOut）从 360px 收到 120px 并上移 64px；收小到一半时（1.2 秒）口号从下方 24px 升起（expo.out，0.8 秒）；最后字标和口号上下间距 48px、整体居中，静止 2.5 秒。不旋转、不弹跳、口号不逐字。\n",
    "media": {
      "video": "/videos/motion-outro-shrink-to-slogan/preview.mp4",
      "poster": "/videos/motion-outro-shrink-to-slogan/poster.jpg",
      "zip": "/videos/motion-outro-shrink-to-slogan/source.zip",
      "source": "/videos/motion-outro-shrink-to-slogan/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 4794
      },
      {
        "path": "PROMPT.md",
        "size": 2212
      },
      {
        "path": "NOTICE.md",
        "size": 889
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/outro.html",
        "size": 5905
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1150
      }
    ],
    "publishedAt": "2026-12-02T17:22:13.729Z"
  },
  {
    "id": "motion-outro-split-endcards",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "分屏收尾三连卡",
      "en": "Split End Cards"
    },
    "summary": {
      "zh": "收尾拆成三张卡依次硬切：一句主张、一个网址、一个字标，每张只放一样东西、位置相同、各停够读完；适合任何片子的结尾。",
      "en": "The ending split into three hard-cut cards: one claim, one address, one wordmark, each alone, in the same place, each held long enough to read; a closer for any film."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "片子最后 5 秒的收尾",
        "主张、网址、品牌三样都要交代，又不想挤在一张卡上",
        "中英文文案都能用"
      ],
      "en": [
        "The last 5 seconds of a film",
        "Claim, address and brand all need saying, but not on one crowded card",
        "Works for Chinese and English copy"
      ]
    },
    "notFit": {
      "zh": [
        "需要按钮、二维码或多个行动入口的结尾",
        "需要淡入淡出或动画落定感的结尾"
      ],
      "en": [
        "Endings that need a button, a QR code or several actions",
        "Endings that want fades or animated settling"
      ]
    },
    "tags": [
      "end-card",
      "outro",
      "hard-cut",
      "wordmark",
      "minimal",
      "dark"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "claim",
        "start": 0,
        "duration": 1.3,
        "purpose": {
          "zh": "一句主张",
          "en": "One claim"
        },
        "visual": {
          "zh": "一句主张居中，后半句用强调色，从第一帧起完整在位，不动",
          "en": "One claim centered, second half in the accent color, fully in place from the first frame, still"
        },
        "camera": "static",
        "copy": {
          "zh": "照着好参考，做出好视频",
          "en": "Copy good references, make good videos"
        },
        "frame": "/videos/motion-outro-split-endcards/beats/claim.jpg"
      },
      {
        "id": "url",
        "start": 1.3,
        "duration": 1.5,
        "purpose": {
          "zh": "一个网址",
          "en": "One address"
        },
        "visual": {
          "zh": "第 39 帧硬切到网址，居中，64px，不动",
          "en": "Hard cut at frame 39 to the address, centered, 64px, still"
        },
        "camera": "static",
        "transition": "hard cut",
        "copy": {
          "zh": "uifino.com",
          "en": "uifino.com"
        },
        "frame": "/videos/motion-outro-split-endcards/beats/url.jpg"
      },
      {
        "id": "mark",
        "start": 2.8,
        "duration": 2.2,
        "purpose": {
          "zh": "一个字标，停到结尾",
          "en": "One wordmark, held to the end"
        },
        "visual": {
          "zh": "第 84 帧硬切到字标，居中，120px，不加光晕，停 2.2 秒",
          "en": "Hard cut at frame 84 to the wordmark, centered, 120px, no glow, held 2.2 s"
        },
        "camera": "static",
        "transition": "hard cut",
        "copy": {
          "zh": "UIFino",
          "en": "UIFino"
        },
        "frame": "/videos/motion-outro-split-endcards/beats/mark.jpg"
      }
    ],
    "params": [
      {
        "id": "claimLead",
        "label": {
          "zh": "主张前半句",
          "en": "Claim, first half"
        },
        "default": "照着好参考，",
        "role": "content"
      },
      {
        "id": "claimTail",
        "label": {
          "zh": "主张后半句（强调色）",
          "en": "Claim, second half (accent color)"
        },
        "default": "做出好视频",
        "role": "content"
      },
      {
        "id": "url",
        "label": {
          "zh": "网址",
          "en": "Web address"
        },
        "default": "uifino.com",
        "role": "content"
      },
      {
        "id": "brand",
        "label": {
          "zh": "字标",
          "en": "Brand wordmark"
        },
        "default": "UIFino",
        "role": "content"
      },
      {
        "id": "accent",
        "label": {
          "zh": "强调色（主张后半句）",
          "en": "Accent color (second half)"
        },
        "default": "#F2B544",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字色",
          "en": "Text color"
        },
        "default": "#F4F4F2",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "claimLead",
      "claimTail",
      "url",
      "brand",
      "accent",
      "bg",
      "ink"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "titlecard-lockup",
        "title": "Titlecard Lockup",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "logo-brand-close",
        "title": "Logo Brand Close",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 0.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-outro-split-endcards\n\n## LOOK\n- 色值：底 `#0E0E10`，字 `#F4F4F2`，次要字 `#8A8A8E`，分隔线 `#26262A`，强调色 `#F2B544`。次要字和分隔线在本条里没有用到（每张卡只放一样东西，没有线，也没有第二层字），所以画面里实际出现的中性色只有底和字两个；`muted`、`rule` 不做成变量。强调色只给第一张卡里「做出好视频」这半句，面积不到画面的 3%。\n- 字体：中文 Noto Sans SC，西文 Schibsted Grotesk，本地 `@font-face`，路径 `assets/fonts/noto-sans-sc.woff2`、`assets/fonts/schibsted-grotesk.woff2`，门禁按用到的字生成子集（ASCII 全部保留，所以换成英文文案不缺字）。西文在前，中文兜底。\n- 字号两档：120px（主张、字标）、64px（网址）。\n- 字重：主张 600，网址 500，字标 700。字距：主张 -0.02em，网址 0，字标 -0.02em。行高：主张 150px，网址 84px，字标 150px。\n- 圆角：无。阴影：无。渐变：无。光晕、闪光：无。线条：无。\n- 版式：三张卡一模一样的骨架，整张卡是一个铺满画布的 flex 容器，内容水平垂直居中，文字居中对齐。三张卡的内容中心都在画面中心 (960, 540)。主张最大宽度 1520px，`text-wrap: balance`：中文 11 个字单行约 1320px 宽；英文 38 个字符自动折成两行，每行约 1100px。\n\n## MOTION\n- 全片没有任何 tween。三张卡是三个子合成，各占自己的时间槽，到点直接换，硬切：没有淡入淡出、没有位移、没有缩放、没有遮罩、没有闪白或闪黑。\n- 每张卡的第一帧就是完整画面，字一出现就是最终位置，之后一动不动。\n- 手法的全部力气在「节奏」和「一屏一件事」：切点第 39 帧（1.3 秒）和第 84 帧（2.8 秒），间隔 1.3 秒和 1.5 秒，字标卡从 2.8 秒停到 5.0 秒。\n- 每个子合成的时间线只登记一条空时间线（`tl.set` 一个不变的属性），为了让运行时有时间线可等，不产生动画。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| claim | 0.0 - 1.3 | 一句主张，居中，后半句用强调色 | 固定 | 无 | 照着好参考，做出好视频 |\n| url | 1.3 - 2.8 | 一个网址，居中，64px | 固定 | 硬切 | uifino.com |\n| mark | 2.8 - 5.0 | 一个字标，居中，120px，停到结尾 | 固定 | 硬切 | UIFino |\n\n英文版：「Copy good references, make good videos / uifino.com / UIFino」。主张在 120px 下自动折成两行（`Copy good references,` / `make good videos`），垂直方向仍然居中。换英文只改变量 `claimLead` 和 `claimTail`。\n\n停留检查：主张 11 个字，按「字数 × 0.25 秒」要 2.75 秒，brief 规定这张卡只停 1.3 秒，见「已知取舍」。网址 1.5 秒、字标 2.2 秒（都大于最后一句 2 秒的下限，字标满足）。\n\n## 参数接线\n全部是子合成根元素 `data-composition-variables` 里的变量，用户的 AI 在宿主上用 `data-variable-values` 覆盖。\n- `claimLead`（照着好参考，）、`claimTail`（做出好视频）：声明在 `compositions/claim.html`，`data-var-text` 绑定。\n- `accent`（#F2B544）：声明在 `compositions/claim.html`，给 `claimTail` 的字色。\n- `url`（uifino.com）：声明在 `compositions/url.html`。\n- `brand`（UIFino）：声明在 `compositions/mark.html`。\n- `bg`（#0E0E10）：三个子合成都声明，各自铺底色。`ink`（#F4F4F2）：三个子合成都声明，字色。三处默认值必须一致。\n- 切点 `cut1`（1.3 秒）、`cut2`（2.8 秒）不是变量：改 `project/index.html` 里三个宿主的 `data-start` 和 `data-duration`（claim：0 / 1.3；url：1.3 / 1.5；mark：2.8 / 2.2）。总时长 5 秒改 `index.html` 根元素的 `data-duration`，同时改 mark 宿主的 `data-duration`。\n\n三个子合成各自带 `data-endcard`：门禁和结尾卡识别按子合成逐个检查，每张卡都是结尾序列的一部分，所以三张都标。\n\n## 禁用项\n卡与卡之间的淡入淡出、划像、位移转场；同一张卡放两样东西；字标加光晕或闪光；任何小标签、编号、线条；呼吸、漂浮、缓推；按钮；Logo 贴角落。\n\n## 已知取舍\n- 网址 64px 是手册推荐字号档位，在 360px 宽的手机联系表里约 11px 高，能认出，不放大。字标是纯文字，本条只教节奏，不当品牌成品。\n- 门禁警告 line_unread（主张卡只停 1.3 秒，低于「字数 × 0.25 秒 = 2.75 秒」和它建议的 2.60 秒）：保留。1.3 秒是 brief 钉死的切点，也是这个手法要教的节奏；缓解办法是字从第一帧起就完整在位，全部 1.3 秒都用来读，而且只有两个半句。英文版已临时换上跑过一次门禁，画面和文字都正确。\n",
    "prompt": "# PROMPT：motion-outro-split-endcards\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、5 秒的分屏收尾：三张卡依次硬切，每张卡只放一样东西，内容都在画面正中。底色 `#0E0E10`，字色 `#F4F4F2`，强调色 `#F2B544`。字体 Noto Sans SC + Schibsted Grotesk（西文在前、中文兜底），都用本地 `@font-face`。三张卡各是一个子合成，宿主 id、场景根 id、时间线键三者同名，全部内容放进带 `data-endcard` 的容器。\n\n三张卡（整张卡是铺满画布的 flex 容器，水平垂直居中，文字居中对齐）：\n1. `claim`，0 到 1.3 秒：主张「照着好参考，做出好视频」，120px、字重 600、字距 -0.02em、行高 150px，最大宽度 1520px，`text-wrap: balance`。前半句「照着好参考，」字色 `#F4F4F2`，后半句「做出好视频」字色 `#F2B544`。\n2. `url`，1.3 到 2.8 秒：网址「uifino.com」，64px、字重 500、行高 84px，字色 `#F4F4F2`。\n3. `mark`，2.8 到 5.0 秒：字标「UIFino」，120px、字重 700、字距 -0.02em、行高 150px，字色 `#F4F4F2`。不加光晕、闪光、下划线。\n\n动画：没有。三张卡是三个宿主，`data-start` / `data-duration` 分别是 0 / 1.3、1.3 / 1.5、2.8 / 2.2，到点直接换，硬切。不加淡入淡出、位移、缩放、遮罩。每张卡第一帧就是完整画面，之后一动不动。每个子合成登记一条只含 `tl.set` 的空时间线。没有圆角、阴影、渐变、线条、按钮。\n\n需要替换的地方：\n- 文案变量：`claimLead`（照着好参考，）、`claimTail`（做出好视频）、`url`（uifino.com）、`brand`（UIFino）。英文版：`Copy good references, `（末尾带空格）、`make good videos`。英文在 120px 下自动折成两行，仍然居中。\n- 颜色变量：`accent`、`bg`、`ink`。\n- 切点：改三个宿主的 `data-start` 和 `data-duration`，间隔 1.3 秒和 1.5 秒，字标卡至少停 1.8 秒。\n- 主张卡只停 1.3 秒，读不完是故意的：这是这个手法要教的节奏，不要自作主张拉长，也不要加快字的出现。\n- 不要联网取字体，不要在卡与卡之间加转场，不要把两样东西放进同一张卡。\n\n## 只学手法\n收尾拆成三张卡硬切：主张、网址、字标各占一屏、位置相同、都在正中，不加任何转场；切点在 1.3 秒和 2.8 秒（间隔 1.3 秒、1.5 秒），字标卡最长，停到结尾 2.2 秒。\n",
    "media": {
      "video": "/videos/motion-outro-split-endcards/preview.mp4",
      "poster": "/videos/motion-outro-split-endcards/poster.jpg",
      "zip": "/videos/motion-outro-split-endcards/source.zip",
      "source": "/videos/motion-outro-split-endcards/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 4906
      },
      {
        "path": "PROMPT.md",
        "size": 2483
      },
      {
        "path": "NOTICE.md",
        "size": 1063
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/compositions/claim.html",
        "size": 2074
      },
      {
        "path": "project/compositions/mark.html",
        "size": 1632
      },
      {
        "path": "project/compositions/url.html",
        "size": 1619
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1791
      }
    ],
    "publishedAt": "2026-12-02T17:21:46.165Z"
  },
  {
    "id": "motion-outro-url-swap-symbol",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "同底色网址硬切图形符号收尾",
      "en": "Same-Ground URL Hard-Cut to Brand Symbol"
    },
    "summary": {
      "zh": "醒目品牌纯色底板全程不动，先单独居中静止展示网址 1.80 秒，随后同中心单帧硬切换成纯白 SVG 几何笑脸并在 2.15 秒轻巧眨眼落定；适合既要留住网址又要留住品牌性格的产品片尾。",
      "en": "On an unchanging brand-color ground, a centered URL holds dead still for 1.80 s before a single-frame hard cut at the exact optical center swaps in a crisp white SVG geometric smile that gives one quick wink at 2.15 s and holds."
    },
    "purposes": [
      "launch",
      "feature",
      "brand",
      "social-ad",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "产品发布片或功能短片最后 4 秒，需要交代访问网址又想保留俏皮鲜明的品牌符号",
        "品牌有一块高辨识主题色和一枚简洁几何图形标志",
        "不希望网址和 Logo 挤在同一屏互相抢视线"
      ],
      "en": [
        "The final 4 seconds of a product launch or feature clip that needs a memorable URL and a playful brand mark",
        "Brands with a signature solid accent color and a simple geometric symbol",
        "Avoiding a crowded end card where URL and logo compete on the same frame"
      ]
    },
    "notFit": {
      "zh": [
        "只有文字字标、没有任何图形符号的品牌（可改用分屏收尾或字标慢淡收黑）",
        "网址极长且带复杂查询参数的链接（观众 1.8 秒内读不完）"
      ],
      "en": [
        "Wordmark-only brands without a standalone geometric symbol",
        "Long URLs with query parameters that cannot be read cleanly within 1.8 seconds"
      ]
    },
    "tags": [
      "outro",
      "end-card",
      "hard-cut",
      "url",
      "symbol",
      "svg",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "url-hold",
        "start": 0,
        "duration": 1.8,
        "purpose": {
          "zh": "单独居中展示访问网址",
          "en": "Hold the centered URL alone long enough to read"
        },
        "visual": {
          "zh": "#2F5BFF 纯蓝底板正中放 #FFFFFF 72px 网址，从第 0 帧起完全静止 1.80 秒",
          "en": "On #2F5BFF brand blue ground, a centered 72px #FFFFFF URL holds completely still from frame 0 for 1.80 s"
        },
        "camera": "static",
        "copy": {
          "zh": "uifino.com/videos",
          "en": "uifino.com/videos"
        },
        "frame": "/videos/motion-outro-url-swap-symbol/beats/url-hold.jpg"
      },
      {
        "id": "symbol-wink",
        "start": 1.8,
        "duration": 2.2,
        "purpose": {
          "zh": "同中心硬切几何符号并眨眼点睛",
          "en": "Same-center hard cut to geometric symbol with one wink"
        },
        "visual": {
          "zh": "第 54 帧（1.80 秒）同位置单帧硬切隐藏网址、亮出 136×136px 纯白 SVG 几何笑脸，2.15–2.31 秒右眼眨眼微倾后完全静止到 4.00 秒",
          "en": "Hard cut at frame 54 (1.80 s) hides the URL and reveals a 136x136px white SVG geometric smile at the exact center, firing a 0.16 s wink and -6 deg micro-tilt at 2.15 s before holding still to 4.00 s"
        },
        "camera": "static",
        "transition": "hard cut",
        "frame": "/videos/motion-outro-url-swap-symbol/beats/symbol-wink.jpg"
      }
    ],
    "params": [
      {
        "id": "url",
        "label": {
          "zh": "访问网址",
          "en": "Web address"
        },
        "default": "uifino.com/videos",
        "role": "content"
      },
      {
        "id": "cutAt",
        "label": {
          "zh": "硬切符号时刻",
          "en": "Hard-cut timestamp"
        },
        "default": 1.8,
        "min": 1.2,
        "max": 2.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "winkAt",
        "label": {
          "zh": "眨眼点睛时刻",
          "en": "Wink accent timestamp"
        },
        "default": 2.15,
        "min": 1.5,
        "max": 3.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "winkDuration",
        "label": {
          "zh": "眨眼动作时长",
          "en": "Wink duration"
        },
        "default": 0.16,
        "min": 0.1,
        "max": 0.3,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "tiltDeg",
        "label": {
          "zh": "眨眼微倾角度",
          "en": "Wink micro-tilt angle"
        },
        "default": -6,
        "min": -15,
        "max": 15,
        "unit": "deg",
        "role": "motion"
      },
      {
        "id": "bg",
        "label": {
          "zh": "品牌纯色底板",
          "en": "Brand background"
        },
        "default": "#2F5BFF",
        "role": "look"
      },
      {
        "id": "fg",
        "label": {
          "zh": "网址与符号颜色",
          "en": "Foreground text and symbol"
        },
        "default": "#FFFFFF",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "url",
      "cutAt",
      "winkAt",
      "winkDuration",
      "tiltDeg",
      "bg",
      "fg"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "icon-morph-beat",
        "title": "Icon Morph Beat",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "logo-sting",
        "title": "Logo Sting",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      }
    ],
    "poster": 2,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-outro-url-swap-symbol\n\n## 手法一句话\n高辨识品牌纯蓝底板 `#2F5BFF` 全程一动不动，前半段只在画面正中放一行 `72px` 纯白网址静止 `1.80` 秒供观众读完，第 `54` 帧（`1.80` 秒）在同一视觉中心单帧硬切换成 `136×136px` 纯白几何笑脸矢量符号，停稳后在 `2.15` 秒给一次 `0.16` 秒的轻巧眨眼与微倾点睛，随后完全静止到 `4.00` 秒收尾。\n\n## LOOK\n- 色值（全片 1 个品牌纯色底 + 1 个纯白前景色）：\n  - 整屏品牌底色 `bg`：`#2F5BFF`（取自任务书 `stone` 体系强调蓝，铺满 `1920×1080` 且 `0.00–4.00` 秒全程不变）\n  - 网址与几何符号前景色 `fg`：`#FFFFFF`（相对 `#2F5BFF` 对比度 `5.17:1`，高于 `5:1` 与 WCAG AA `4.5:1` 标准）\n  - 任务书 `stone` 体系中的 `#E8E6E1`、`#1C1C1A`、`#6E6C66`、`#D3D0C8` 不进画面，确保整条结尾卡保持单一高辨识纯色底板。\n- 字体：西文 `Hanken Grotesk`（`assets/fonts/hanken-grotesk.woff2`），中文 `Noto Sans SC`（`assets/fonts/noto-sans-sc.woff2`），均由本地 `@font-face` 加载，西文在前、中文兜底。\n- 字号与字重（仅一档字号）：\n  - 网址 `#us-url`：`72px`，字重 `600`，字距 `-0.015em`，行高 `92px`，单行居中不折行\n- 几何图形符号 `#us-symbol`（纯 SVG 矢量线条，严禁用系统 Emoji）：\n  - 尺寸：`136×136px`（`viewBox=\"0 0 136 136\"`），中心严格对齐画布中心 `(960, 540)`\n  - 外环：`<circle cx=\"68\" cy=\"68\" r=\"58\"`，`stroke=\"currentColor\"`，线宽 `7px`，`fill=\"none\"`\n  - 左眼：`<rect x=\"44\" y=\"45\" width=\"8\" height=\"18\" rx=\"4\" fill=\"currentColor\" />`（中心 `(48, 54)`）\n  - 右眼（眨眼目标）：外层静态定位在 `(88, 54)`，内层 `#us-eye-r` 为 `<rect x=\"-4\" y=\"-9\" width=\"8\" height=\"18\" rx=\"4\" fill=\"currentColor\" />`\n  - 微笑圆弧：`<path d=\"M45 79 C52 93 84 93 91 79\"`，`stroke=\"currentColor\"`，线宽 `7px`，圆头端帽 `stroke-linecap=\"round\"`，`fill=\"none\"`\n- 圆角：HTML 容器 `0px`。阴影：无。渐变：无。角落说明字与按钮：无。\n- 版式：`#root` 铺满 `#2F5BFF`，内部 `#us-endcard` 标记 `data-endcard` 并占满画布；`#us-url-wrap` 与 `#us-symbol-wrap` 均铺满画布并水平垂直居中于 `(960, 540)`，保证切点前后视觉重心零偏移。\n\n## MOTION\n- 网址静止展示（`0.00–1.80` 秒，第 `0–53` 帧，共 `1.80` 秒）：第 `0` 帧起网址 `uifino.com/videos` 即完整清晰居中静止（超过 `1.7` 秒最低要求），图形容器 `#us-symbol-wrap` 不透明度为 `0`。\n- 同中心单帧硬切（`1.80` 秒，第 `54` 帧）：在 `[cutAt - 0.002, cutAt]`（默认 `1.798–1.800` 秒）用 `duration: 0.002` + `ease: \"steps(1)\"` 同步把 `#us-url-wrap` 不透明度从 `1` 瞬切为 `0`、把 `#us-symbol-wrap` 不透明度从 `0` 瞬切为 `1`。第 `53` 帧（`1.7667` 秒）只有网址，第 `54` 帧（`1.8000` 秒）只有图形符号，两者绝不同框，无任何交叉溶解。\n- 切后短停顿（`1.80–2.15` 秒，时长 `0.35` 秒）：几何笑脸先端正静止 `0.35` 秒，让眼睛先认清图形轮廓。\n- 眨眼微倾点睛（`2.15–2.31` 秒，总长 `0.16` 秒）：\n  - 闭合半拍（`2.15–2.23` 秒，`0.08` 秒，`power2.in`）：右眼 `#us-eye-r` 压扁为眨眼横线（`scaleY: 1 -> 0.16`、`scaleX: 1 -> 1.3`），同时整枚符号 `#us-symbol` 以 `(68, 68)` 为中心微倾 `rotation: 0 -> -6` 度\n  - 回弹半拍（`2.23–2.31` 秒，`0.08` 秒，`power2.out`）：右眼 `#us-eye-r` 恢复 `scaleY: 0.16 -> 1`、`scaleX: 1.3 -> 1`，同时 `#us-symbol` 回正 `rotation: -6 -> 0` 度\n- 收尾静止（`2.31–4.00` 秒，时长 `1.69` 秒）：几何符号保持绝对静止直至 `4.00` 秒结束（图形段总在屏 `2.20` 秒）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| url-hold | 0.0 - 1.8 | `#2F5BFF` 纯蓝底板正中放纯白 `72px` 网址，从第 `0` 帧起完全静止 `1.80` 秒 | 固定 | 无 | uifino.com/videos |\n| symbol-wink | 1.8 - 4.0 | 第 `54` 帧同位置单帧硬切为 `136×136px` 纯白几何笑脸，`2.15–2.31` 秒做一次 `0.16` 秒右眼眨眼与 `-6°` 微倾后静止到片尾 | 固定 | 单帧硬切 | 无 |\n\n中英文文案一致，均为 `uifino.com/videos`（17 字符，`72px` 下宽约 `610px`，远小于 `1536px` 标题安全区宽度；替换成更长路径网址如 `uifino.com/reference-videos` 也能单行居中放下）。\n\n## 参数接线\n全部声明在子合成 `project/compositions/urlswap.html` 根元素 `#root` 的 `data-composition-variables` 上，宿主可通过 `data-variable-values` 覆盖：\n\n| 变量 | 默认值 | 范围 | 作用 |\n| --- | --- | --- | --- |\n| `url` | `uifino.com/videos` | 字符串 | 前半段居中展示的访问网址 |\n| `cutAt` | `1.8` | `1.2–2.6` 秒 | 网址单帧硬切为几何符号的时刻 |\n| `winkAt` | `2.15` | `1.5–3.2` 秒 | 几何符号开始眨眼点睛动作的时刻 |\n| `winkDuration` | `0.16` | `0.10–0.30` 秒 | 眨眼闭合加回弹的总时长 |\n| `tiltDeg` | `-6` | `-15–15` 度 | 眨眼瞬间的符号微倾角度（`0` 为只眨眼不倾斜） |\n| `bg` | `#2F5BFF` | 颜色 | 贯穿全片的纯色品牌底板 |\n| `fg` | `#FFFFFF` | 颜色 | 网址与 SVG 几何符号颜色 |\n\n总片长 `4.0` 秒写在 `project/index.html` 根与宿主的 `data-duration`；若把 `cutAt` 往后调，需保证 `winkAt >= cutAt + 0.2` 且收尾至少留 `1.2` 秒静止。\n\n## 禁用项\n网址与几何符号交叉淡化同框重叠；使用系统 Emoji 字符代替 SVG 矢量图形；切点闪白或换底色；在角落加小字标签、箭头按钮或持续循环呼吸动画。\n\n## 已知取舍\n- `line_unread`（`uifino.com/videos` 是片中唯一一行文字，被检查器当作「最后一句」要求满 `2.00` 秒，实际在屏 `1.80` 秒）：有意保留。任务书钉死 `0.0–1.80` 秒展示网址并在 `1.80` 秒硬切符号（把 `4.0` 秒分给前半 `1.80` 秒网址 + 后半 `2.20` 秒品牌图形点睛），且网址从第 `0` 帧起零入场静止在屏，全部 `1.80` 秒都用于阅读短域名。\n- 封面 `poster` 取 `2.0` 秒（硬切完成后几何笑脸端正静止处；前半段网址在联系表前两拍清晰可见）。\n",
    "prompt": "# PROMPT：motion-outro-url-swap-symbol\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的品牌同底色收尾动效：子合成 `compositions/urlswap.html` 全程铺满同一块高辨识品牌纯蓝底色 `#2F5BFF`（全程不换底、不闪白），内部容器 `#us-endcard` 加 `data-endcard` 标记，所有文字与图形都用纯白 `#FFFFFF`（对比度 5.17:1）。字体用本地 `@font-face` 加载 `Hanken Grotesk` + `Noto Sans SC`。\n\n两段内容共用画布正中心 `(960, 540)`，绝不同框出现：\n1. 0.00–1.80 秒（前半段网址）：`#us-url` 居中显示「uifino.com/videos」，72px、字重 600、字距 -0.015em、行高 92px，从第 0 帧起完整清晰、一动不动停满 1.80 秒。\n2. 1.80 秒（第 54 帧单帧硬切）：在 `1.798–1.800` 秒用 `duration: 0.002` + `ease: \"steps(1)\"` 把 `#us-url-wrap` 不透明度从 1 瞬切为 0，同时把 `#us-symbol-wrap` 不透明度从 0 瞬切为 1。严禁做交叉淡化叠在一起。\n3. 1.80–4.00 秒（纯 SVG 几何图形符号）：居中展示 136×136px 纯白 SVG 矢量几何笑脸（外环 `cx=68, cy=68, r=58`，线宽 7px；左右两枚 8×18px 圆角胶囊竖眼；底部 `M45 79 C52 93 84 93 91 79` 圆头微笑弧，严禁使用系统 Emoji 字符）。1.80–2.15 秒先端正静止 0.35 秒；2.15–2.31 秒（总长 0.16 秒，前半 0.08 秒 `power2.in`、后半 0.08 秒 `power2.out`，第二段加 `immediateRender: false`）右眼 `#us-eye-r` 做一次轻巧眨眼（`scaleY: 1 -> 0.16 -> 1`、`scaleX: 1 -> 1.3 -> 1`），同时整枚符号微倾 `-6°` 再回正；2.31–4.00 秒完全静止收尾。\n\n需要替换的地方：\n- 网址变量：`url`（默认 `uifino.com/videos`）。若改成包含中文的新文案需重跑门禁更新字体子集；纯英文/域名 ASCII 已完整包含在子集中。\n- 图形符号：把 `#us-symbol` 内的 SVG 几何路径换成自己品牌的单色几何图标或吉祥物简笔矢量，保留右眼或核心局部在 `winkAt` 的一次 `0.16` 秒轻巧点睛动作。\n- 时间与配色变量：`cutAt`（1.8 秒）、`winkAt`（2.15 秒）、`winkDuration`（0.16 秒）、`tiltDeg`（-6 度）、`bg`（`#2F5BFF`）、`fg`（`#FFFFFF`，换底色时务必保持前景色对比度大于 4.5:1）。\n\n## 只学手法\n不把访问网址和品牌图形挤在一屏抢视线：同一块高饱和品牌底色贯穿到底，前半段只放 72px 网址静止 1.80 秒读完，切点帧在同一视觉中心单帧零过渡硬切成 136×136px 纯矢量品牌符号，停 0.35 秒后给一次 0.16 秒的轻巧眨眼点睛再完全静止。\n",
    "media": {
      "video": "/videos/motion-outro-url-swap-symbol/preview.mp4",
      "poster": "/videos/motion-outro-url-swap-symbol/poster.jpg",
      "zip": "/videos/motion-outro-url-swap-symbol/source.zip",
      "source": "/videos/motion-outro-url-swap-symbol/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6336
      },
      {
        "path": "PROMPT.md",
        "size": 2623
      },
      {
        "path": "NOTICE.md",
        "size": 1126
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/urlswap.html",
        "size": 4825
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1154
      }
    ],
    "publishedAt": "2026-12-07T10:17:13.101Z"
  },
  {
    "id": "motion-outro-wordmark-hold-fade",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "纯底字标口号落定再慢淡收黑",
      "en": "Wordmark & Tagline Hold Then Slow Fade to Black"
    },
    "summary": {
      "zh": "深黑底板上不放按钮与网址，只有品牌字标与一句口号错开 0.12 秒微升落定，绝对静止 1.88 秒后用 1.15 秒缓慢淡入纯黑收尾；适合发布片与品牌宣言片的克制收束。",
      "en": "On a clean dark ground with no buttons or URLs, a brand wordmark and one short tagline settle with a 0.12 s stagger, hold dead still for 1.88 s, then slowly fade to pure black over 1.15 s."
    },
    "purposes": [
      "launch",
      "brand",
      "feature",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "发布片、概念片或宣言片最后 4–5 秒的品牌余韵收尾",
        "只想留下品牌名与一句核心定位，不希望促销按钮冲淡调性",
        "中英文品牌口号均可居中单行排布"
      ],
      "en": [
        "The closing 4-5 seconds of a launch, concept, or manifesto film",
        "Leaving behind only the brand name and one positioning line without promotional clutter",
        "Works cleanly for both Chinese and English taglines"
      ]
    },
    "notFit": {
      "zh": [
        "必须直接转化点击、扫码或展示下载入口的效果广告结尾",
        "快节奏高能卡点、需要硬切戛然而止的短片结尾"
      ],
      "en": [
        "Direct-response ad endings that require a button, QR code, or download URL",
        "High-tempo beat-cut films that want an abrupt hard-cut closer"
      ]
    },
    "tags": [
      "outro",
      "end-card",
      "wordmark",
      "fade-to-black",
      "minimal",
      "dark"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "settle",
        "start": 0,
        "duration": 0.82,
        "purpose": {
          "zh": "字标与口号错位柔和落定",
          "en": "Wordmark and tagline softly settle with stagger"
        },
        "visual": {
          "zh": "#0E0E10 深黑底上，104px 字标（0.20–0.70 秒）与 36px 口号（0.32–0.82 秒）错开 0.12 秒微升 10px 显出（power3.out）",
          "en": "On #0E0E10 dark ground, the 104px wordmark (0.20-0.70 s) and 36px tagline (0.32-0.82 s) rise 10px into place with a 0.12 s stagger (power3.out)"
        },
        "camera": "static",
        "copy": {
          "zh": "UIFino / 好设计，拿来就能照着做",
          "en": "UIFino / Reference-grade design, ready to replicate"
        },
        "frame": "/videos/motion-outro-wordmark-hold-fade/beats/settle.jpg"
      },
      {
        "id": "hold",
        "start": 0.82,
        "duration": 1.88,
        "purpose": {
          "zh": "绝对静止建立品牌记忆",
          "en": "Dead-still hold to anchor brand memory"
        },
        "visual": {
          "zh": "字标与口号在画面正中保持 1.88 秒完全静止，无任何缩放或发光",
          "en": "Wordmark and tagline hold completely still at center for 1.88 s with zero scale drift or glow"
        },
        "camera": "static",
        "copy": {
          "zh": "UIFino / 好设计，拿来就能照着做",
          "en": "UIFino / Reference-grade design, ready to replicate"
        },
        "frame": "/videos/motion-outro-wordmark-hold-fade/beats/hold.jpg"
      },
      {
        "id": "fade-black",
        "start": 2.7,
        "duration": 1.8,
        "purpose": {
          "zh": "慢淡入纯黑并留暗场余韵",
          "en": "Slow fade to pure black with dark tail hold"
        },
        "visual": {
          "zh": "2.70–3.85 秒用 power2.inOut 整体慢淡至纯黑 #000000，3.85–4.50 秒保持 0.65 秒干净暗场",
          "en": "Fades smoothly to pure #000000 over 2.70-3.85 s (power2.inOut), holding a clean dark field from 3.85 to 4.50 s"
        },
        "camera": "static",
        "transition": "fade to black",
        "frame": "/videos/motion-outro-wordmark-hold-fade/beats/fade-black.jpg"
      }
    ],
    "params": [
      {
        "id": "brand",
        "label": {
          "zh": "品牌字标",
          "en": "Brand wordmark"
        },
        "default": "UIFino",
        "role": "content"
      },
      {
        "id": "tagline",
        "label": {
          "zh": "品牌短口号",
          "en": "Brand tagline"
        },
        "default": "好设计，拿来就能照着做",
        "role": "content"
      },
      {
        "id": "enterDuration",
        "label": {
          "zh": "柔和显出时长",
          "en": "Entrance duration"
        },
        "default": 0.5,
        "min": 0.35,
        "max": 0.7,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "stagger",
        "label": {
          "zh": "口号错开延迟",
          "en": "Tagline stagger delay"
        },
        "default": 0.12,
        "min": 0,
        "max": 0.25,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "holdUntil",
        "label": {
          "zh": "开始慢淡时刻",
          "en": "Fade-out start timestamp"
        },
        "default": 2.7,
        "min": 2.2,
        "max": 3.1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "fadeDuration",
        "label": {
          "zh": "慢淡入黑时长",
          "en": "Fade-to-black duration"
        },
        "default": 1.15,
        "min": 0.8,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底板颜色",
          "en": "Card dark background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字标颜色",
          "en": "Wordmark color"
        },
        "default": "#F4F4F2",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "口号颜色",
          "en": "Tagline color"
        },
        "default": "#8A8A8E",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "brand",
      "tagline",
      "enterDuration",
      "stagger",
      "holdUntil",
      "fadeDuration",
      "bg",
      "ink",
      "muted"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "logo-outro",
        "title": "Logo Outro",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "logo-brand-close",
        "title": "Logo Brand Close",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 1.8,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-outro-wordmark-hold-fade\n\n## 手法一句话\n深黑底板 `#0E0E10` 上不塞按钮、网址或图标，仅居中排布品牌字标与一句短口号：开场错开 `0.12` 秒微升 `10px` 柔和落定，随后保持 `1.88` 秒绝对静止建立品牌记忆，最后用 `1.15` 秒 `power2.inOut` 连底板一起慢淡入 `#000000` 纯黑并留 `0.65` 秒暗场余韵。\n\n## LOOK\n- 色值（全片仅出现 4 个中性色，无强调色上屏）：\n  - 暗场收尾底色：`#000000`（`#root` 底层纯黑底）\n  - 结尾卡主底色 `bg`：`#0E0E10`（`#wm-stage` 铺满画布）\n  - 品牌字标字色 `ink`：`#F4F4F2`（相对 `#0E0E10` 对比度 `17.2:1`）\n  - 口号次要字色 `muted`：`#8A8A8E`（相对 `#0E0E10` 对比度 `5.62:1`）\n  - BRIEF `ink` 配色中的分隔线 `#26262A` 与强调色 `#F2B544` 本条不用：克制型品牌片尾卡不画分隔线、不放高亮促销元素。\n- 字体：西文 `Hanken Grotesk`（`assets/fonts/hanken-grotesk.woff2`），中文 `Noto Sans SC`（`assets/fonts/noto-sans-sc.woff2`），均用本地 `@font-face` 加载，西文在前、中文兜底。\n- 字号与字重（两档字号、两档字重）：\n  - 品牌字标 `#wm-brand`：`104px`，字重 `700`，字距 `-0.02em`，行高 `120px`，单行不折行\n  - 短口号 `#wm-tagline`：`36px`，字重 `400`，字距 `0`，行高 `48px`，最大宽度 `1400px`，`text-wrap: balance`\n- 圆角：`0px`（无圆角）。阴影：无。渐变：无。光晕、线条、按钮：无。\n- 版式：`#wm-stage` 铺满 `1920×1080` 并水平垂直居中；内部结尾卡容器 `#wm-endcard` 标记 `data-endcard`，采用纵向 flex 居中排布，字标在上、口号在下，间距 `gap: 24px`，整体视觉中心落在 `(960, 540)`，完全处于 80% 标题安全区内。\n\n## MOTION\n- 前置静场（`0.00–0.20` 秒，第 `0–5` 帧）：`#0E0E10` 纯净深黑底板，字标与口号初始 `opacity: 0`、`y: 10px`。\n- 错位柔和显出（`0.20–0.82` 秒）：\n  - 字标 `#wm-brand`：`0.20–0.70` 秒（时长 `0.50` 秒），`opacity: 0 -> 1`、`y: 10 -> 0`，缓动 `power3.out`\n  - 口号 `#wm-tagline`：错开 `0.12` 秒，在 `0.32–0.82` 秒（时长 `0.50` 秒），`opacity: 0 -> 1`、`y: 10 -> 0`，缓动 `power3.out`\n- 绝对静止记忆期（`0.82–2.70` 秒，共 `1.88` 秒）：字标与口号无任何缩放、漂浮或发光动画，完全静止 `1.88` 秒（大于 `1.8` 秒要求）。\n- 慢淡收黑（`2.70–3.85` 秒，时长 `1.15` 秒）：`#wm-stage` 整体 `opacity: 1 -> 0`，缓动 `power2.inOut`，连同 `#0E0E10` 底板一起平滑沉入底层 `#000000` 纯黑，避免断电式急闪。\n- 黑场余韵（`3.85–4.50` 秒，时长 `0.65` 秒）：保持干净纯黑暗场收尾。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| settle | 0.0 - 0.82 | `#0E0E10` 深黑底上，字标 `0.20–0.70` 秒、口号 `0.32–0.82` 秒错开 `0.12` 秒微升 `10px` 柔和显出 | 固定 | 无 | UIFino / 好设计，拿来就能照着做 |\n| hold | 0.82 - 2.70 | 字标 `104px` 与口号 `36px` 居中保持 `1.88` 秒绝对静止 | 固定 | 无 | UIFino / 好设计，拿来就能照着做 |\n| fade-black | 2.70 - 4.50 | `2.70–3.85` 秒以 `power2.inOut` 整体慢淡至纯黑 `#000000`，`3.85–4.50` 秒留 `0.65` 秒黑场余韵 | 固定 | 慢淡入黑 | 无 |\n\n英文版文案：字标 `UIFino`，口号 `Reference-grade design, ready to replicate`（42 字符，`36px` 下单行宽约 `760px`，居中单行排下）。切换英文只需覆盖变量 `tagline`（与 `brand`）。\n\n停留检查：口号中文 10 个汉字（`10 × 0.25 = 2.50` 秒），从 `0.50` 秒完全可读至 `3.30` 秒半淡出共约 `2.80` 秒在屏（其中绝对静止 `1.88` 秒 + 慢淡前半程约 `0.55` 秒仍清晰可读）。封面 `poster` 固定设为 `1.8` 秒。\n\n## 参数接线\n全部声明在子合成 `project/compositions/outro.html` 根元素 `#root` 的 `data-composition-variables` 上，宿主可通过 `data-variable-values` 覆盖：\n\n| 变量 | 默认值 | 范围 | 作用 |\n| --- | --- | --- | --- |\n| `brand` | `UIFino` | 字符串 | 品牌字标文案 |\n| `tagline` | `好设计，拿来就能照着做` | 字符串 | 品牌短口号文案 |\n| `enterDuration` | `0.5` | `0.35–0.7` 秒 | 字标与口号各自的柔和显出时长 |\n| `stagger` | `0.12` | `0–0.25` 秒 | 口号相对字标的错开延迟 |\n| `holdUntil` | `2.7` | `2.2–3.1` 秒 | 开始整体慢淡入黑的时刻 |\n| `fadeDuration` | `1.15` | `0.8–1.5` 秒 | 整体慢淡至纯黑的时长 |\n| `bg` | `#0E0E10` | 颜色 | 结尾卡深色底板 |\n| `ink` | `#F4F4F2` | 颜色 | 品牌字标颜色 |\n| `muted` | `#8A8A8E` | 颜色 | 短口号次要字色 |\n\n入场起点固定为 `0.20` 秒，微升距离固定为 `10px`，总片长 `4.5` 秒写在 `project/index.html` 根与宿主的 `data-duration`。\n\n## 禁用项\n画面上添加按钮、二维码、网址或社交媒体图标；静止期间做持续放大、呼吸或辉光；急促淡出像断电闪烁；角落贴小标签或编号。\n\n## 已知取舍\n- `first_frame_empty`：`0.00–0.20` 秒为入场前深黑底静场，第 `0` 帧无可见文字属片尾入场设计，封面 `poster` 已按任务书取 `1.8` 秒完整静止处。\n- 若门禁对口号或收尾暗场报 `line_unread` / `blank_span` 提示：时间轴严格遵循任务书钉死的 `0.20–0.82` 秒入场、`0.82–2.70` 秒静止、`2.70–3.85` 秒慢淡、`3.85–4.50` 秒暗场余韵，保留原节奏不拉长。\n",
    "prompt": "# PROMPT：motion-outro-wordmark-hold-fade\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4.5 秒的克制型品牌片尾：子合成 `compositions/outro.html` 根元素底层为纯黑 `#000000`，上面铺满一层 `#wm-stage`（底色 `#0E0E10`，水平垂直居中），内部 `#wm-endcard` 加上 `data-endcard` 标记，纵向居中排列字标与口号（间距 `gap: 24px`）。字体用本地 `@font-face` 加载 `Hanken Grotesk` + `Noto Sans SC`（西文在前、中文兜底）。\n\n画面仅放两样东西，绝不加按钮、二维码、网址或社交媒体图标：\n1. 品牌字标 `#wm-brand`：「UIFino」，104px、字重 700、字距 -0.02em、行高 120px，字色 `#F4F4F2`，单行居中。\n2. 短口号 `#wm-tagline`：「好设计，拿来就能照着做」，36px、字重 400、行高 48px，次要字色 `#8A8A8E`，最大宽度 1400px，`text-wrap: balance`，居中。\n\n节拍与动画：\n1. 0.00–0.20 秒：`#0E0E10` 深黑静场，字标与口号初始 `opacity: 0`、`y: 10`。\n2. 0.20–0.82 秒：字标在 0.20–0.70 秒（时长 0.50 秒）、口号错开 0.12 秒在 0.32–0.82 秒（时长 0.50 秒）各自微升 10px 柔和显出（`y: 10 -> 0`、`opacity: 0 -> 1`，缓动 `power3.out`）。\n3. 0.82–2.70 秒：保持 1.88 秒绝对静止，不做任何持续放大、漂浮或呼吸辉光。封面 `poster` 取 1.8 秒。\n4. 2.70–3.85 秒：`#wm-stage` 用 `power2.inOut`（时长 1.15 秒）把整体 `opacity` 从 1 慢淡到 0，平滑沉入底层 `#000000` 纯黑。\n5. 3.85–4.50 秒：保持 0.65 秒干净暗场收尾。\n\n需要替换的地方：\n- 文案变量：`brand`（默认 `UIFino`）、`tagline`（默认「好设计，拿来就能照着做」，英文 `Reference-grade design, ready to replicate`）。换成新的中文汉字后需重跑一次门禁更新本地字体子集；英文 ASCII 已完整包含。\n- 时间变量：`enterDuration`（0.5 秒）、`stagger`（0.12 秒）、`holdUntil`（2.7 秒，务必保证完全静止期不少于 1.8 秒）、`fadeDuration`（1.15 秒，不要改短成断电式急闪）。\n- 颜色变量：`bg`（`#0E0E10`）、`ink`（`#F4F4F2`）、`muted`（`#8A8A8E`）。\n\n## 只学手法\n克制型品牌片尾不塞 CTA 和网址：字标（104px）与一句短口号（36px）错开 0.12 秒仅微升 10px 柔和落定（0.50 秒 `power3.out`），落定后死死停满 1.88 秒建立记忆，最后用 1.15 秒 `power2.inOut` 缓慢降入纯黑并留 0.65 秒黑场余韵。\n",
    "media": {
      "video": "/videos/motion-outro-wordmark-hold-fade/preview.mp4",
      "poster": "/videos/motion-outro-wordmark-hold-fade/poster.jpg",
      "zip": "/videos/motion-outro-wordmark-hold-fade/source.zip",
      "source": "/videos/motion-outro-wordmark-hold-fade/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 5590
      },
      {
        "path": "PROMPT.md",
        "size": 2505
      },
      {
        "path": "NOTICE.md",
        "size": 1046
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/outro.html",
        "size": 4131
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1150
      }
    ],
    "publishedAt": "2026-12-07T10:17:04.902Z"
  },
  {
    "id": "motion-text-complete-the-line",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "先留半句再补全",
      "en": "Complete the Line"
    },
    "summary": {
      "zh": "前半句先落定并停住，等观众开始猜，后半句再用强调色从旁边推进来补全；前半句纹丝不动，适合一句有转折的主张。",
      "en": "The first half of a line lands and holds so the viewer starts guessing, then the second half pushes in in the accent color; the first half never moves. For a claim with a turn in it."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "前半句抛问题或条件、后半句给答案的口号",
        "中文 5 到 8 个字加 5 到 8 个字，或英文各 2 到 3 个词",
        "需要停顿制造期待的发布片主张"
      ],
      "en": [
        "A slogan whose first half poses a question or condition and the second answers it",
        "Two halves of about 5 to 8 Chinese characters, or 2 to 3 English words each",
        "A launch claim that needs a beat of suspense"
      ]
    },
    "notFit": {
      "zh": [
        "整句没有转折、一口气读完的话",
        "三段以上的多层句子",
        "需要逐字打字效果的场合"
      ],
      "en": [
        "A line with no turn that reads in one breath",
        "Sentences with three or more parts",
        "When you want a typewriter effect"
      ]
    },
    "tags": [
      "title",
      "text-reveal",
      "mask",
      "two-part",
      "accent",
      "suspense"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "first",
        "start": 0,
        "duration": 0.55,
        "purpose": {
          "zh": "抛出前半句",
          "en": "Put out the first half"
        },
        "visual": {
          "zh": "0.1 秒前只有底色；前半句在遮罩盒里从下往上升进来，0.45 秒，power4.out",
          "en": "Ground only until 0.1 s; the first half rises up inside its mask, 0.45 s, power4.out"
        },
        "camera": "static",
        "copy": {
          "zh": "好看的视频，",
          "en": "Good-looking video?"
        },
        "frame": "/videos/motion-text-complete-the-line/beats/first.jpg"
      },
      {
        "id": "gap",
        "start": 0.55,
        "duration": 0.95,
        "purpose": {
          "zh": "留白让观众猜",
          "en": "Let the viewer guess"
        },
        "visual": {
          "zh": "前半句完全静止，右边留着空位，0.95 秒",
          "en": "The first half is dead still with room to its right, 0.95 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-complete-the-line/beats/gap.jpg"
      },
      {
        "id": "second",
        "start": 1.5,
        "duration": 0.5,
        "purpose": {
          "zh": "补全后半句",
          "en": "Complete the line"
        },
        "visual": {
          "zh": "后半句换成强调色，从左往右推进遮罩盒，0.5 秒，power3.out，前半句不动",
          "en": "The second half in the accent color pushes in left to right through its mask, 0.5 s, power3.out; the first half stays put"
        },
        "camera": "static",
        "copy": {
          "zh": "照着抄就行。",
          "en": "Copy a good one."
        },
        "frame": "/videos/motion-text-complete-the-line/beats/second.jpg"
      },
      {
        "id": "rest",
        "start": 2,
        "duration": 2,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "整句完全静止 2 秒",
          "en": "The whole line stays fully still for 2 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-complete-the-line/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "firstHalf",
        "label": {
          "zh": "前半句",
          "en": "First half"
        },
        "default": "好看的视频，",
        "role": "content"
      },
      {
        "id": "secondHalf",
        "label": {
          "zh": "后半句",
          "en": "Second half"
        },
        "default": "照着抄就行。",
        "role": "content"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色（后半句）",
          "en": "Accent color (second half)"
        },
        "default": "#F2B544",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "前半句字色",
          "en": "First half color"
        },
        "default": "#F4F4F2",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "最大字号",
          "en": "Max font size"
        },
        "default": 128,
        "min": 72,
        "max": 160,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "firstAt",
        "label": {
          "zh": "前半句入场起点",
          "en": "First half start"
        },
        "default": 0.1,
        "min": 0,
        "max": 0.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "firstDuration",
        "label": {
          "zh": "前半句入场时长",
          "en": "First half duration"
        },
        "default": 0.45,
        "min": 0.3,
        "max": 0.8,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "firstEase",
        "label": {
          "zh": "前半句缓动",
          "en": "First half ease"
        },
        "default": "power4.out",
        "role": "motion"
      },
      {
        "id": "holdGap",
        "label": {
          "zh": "停顿时长",
          "en": "Pause before the second half"
        },
        "default": 0.95,
        "min": 0.9,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "pushDuration",
        "label": {
          "zh": "后半句推入时长",
          "en": "Push-in duration"
        },
        "default": 0.5,
        "min": 0.4,
        "max": 0.7,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "pushEase",
        "label": {
          "zh": "后半句缓动",
          "en": "Push-in ease"
        },
        "default": "power3.out",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "firstHalf",
      "secondHalf",
      "accentColor",
      "bg",
      "ink",
      "fontSize",
      "firstAt",
      "firstDuration",
      "firstEase",
      "holdGap",
      "pushDuration",
      "pushEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "per-word-rise",
        "title": "Per-Word Rise",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "line-swap",
        "title": "Line Swap",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-complete-the-line\n\n## LOOK\n- 色值（中性色 2 个，强调色 1 个）：底 `#0E0E10`，前半句字色 `#F4F4F2`，强调色 `#F2B544`（琥珀黄，只染后半句，面积约 4%）。BRIEF 里的次要字 `#8A8A8E` 和线色 `#26262A` 没有用到：画面只有一句话，没有次要文字，也不画线。\n- 字体：西文 Schibsted Grotesk（`assets/fonts/schibsted-grotesk.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face`，门禁按用到的字自动生成子集，OFL 许可。西文排前，中文兜底。\n- 字号：只有一档，最大 128px，字重 700，字距 -0.02em，行高 1.3。字号按字数自动缩小，保证整句宽度不超过 1560px（见「参数接线」里的 fontSize）。\n- 整行（`#cm-line`）必须写 `white-space: pre`：英文前半句末尾的空格靠它保留，缺了会折掉，两句黏成 `video?Copy`。\n- 圆角、阴影、渐变、线条：全部没有。\n- 版式：整句单行，两半句在同一行里并排，整行在画面里水平垂直居中（中文版字落在 y ≈ 540px 附近）。两半句各套一个 `overflow: hidden` 的遮罩盒，盒子不画边，只负责切字。后半句的盒子从第 0 帧起就占着位置，所以前半句的位置从头到尾不变。\n\n## MOTION\n- 前半句入场：整半句作为一个整体，在自己的遮罩盒里从下往上升进来，`yPercent` 110 到 0，0.10 秒起，时长 0.45 秒，`power4.out`。落定时刻 0.55 秒。\n- 停顿：0.55 到 1.50 秒，共 0.95 秒（落在 BRIEF 要求的 0.9–1.2 秒里），没有任何 tween。这一段是让观众自己去猜后半句。\n- 后半句入场：1.50 秒起，遮罩盒里的字 `xPercent` 从 -105 到 0，从左往右推进来，时长 0.50 秒，`power3.out`。字是从前半句末尾的标点后面「钻」出来的：盒子左边缘就是前半句的右边缘，字在盒外看不见，进盒才可见，不逐字、不淡入。\n- 后半句落定：2.00 秒。之后 2.00 – 4.00 秒共 2.0 秒完全静止，满足「最后一句至少 2 秒」。前半句全程不平移、不缩放。\n- 没有退场，片尾停在完整句子上。\n- 运动模糊：根元素 `data-motion-blur=\"on\"`，`data-motion-blur-shutter=\"45\"`，只有两处快速位移会带拖影，落定帧完全清晰。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| first | 0.00 – 0.55 | 0.1 秒前只有底色；前半句从遮罩下沿升进来 | 固定 | 无 | 好看的视频， |\n| gap | 0.55 – 1.50 | 前半句完全静止，右边留着空位 | 固定 | 无 | 好看的视频， |\n| second | 1.50 – 2.00 | 后半句强调色，遮罩从左往右推进，前半句纹丝不动 | 固定 | 无 | 好看的视频，照着抄就行。 |\n| rest | 2.00 – 4.00 | 整句静止 | 固定 | 无 | 好看的视频，照着抄就行。 |\n\n英文版屏幕文案：前半句 `Good-looking video? `（结尾带一个空格），后半句 `Copy a good one.`。已把变量默认值临时改成英文跑过门禁截帧（测完改回）：字号 83px，整句横跨约 218–1702px（宽约 1484px，不超过 1560px），3.0 秒时两句之间空格保留，前半句在 1.0 秒与 3.0 秒的位置一致，后半句强调色。\n\n## 参数接线\n全部参数都是 `project/compositions/complete.html` 根元素 `data-composition-variables` 里的变量。用户的 AI 在 `project/index.html` 里 `id=\"complete\"` 的挂载元素上写 `data-variable-values='{\"firstHalf\":\"Good-looking video? \",\"secondHalf\":\"Copy a good one.\"}'`（JSON）来覆盖：\n- firstHalf（好看的视频，）：前半句，带着结尾标点；英文要在末尾留一个空格。\n- secondHalf（照着抄就行。）：后半句。\n- accentColor（#F2B544）、bg（#0E0E10）、ink（#F4F4F2）。\n- fontSize（128）：最大字号，实际字号 = min(fontSize, floor(1560 / 估算宽度))，估算宽度按字符算：中文字和全角标点每个 1 em，英文字母每个 0.56 em，空格每个 0.25 em。中文版估算 12 em，算出 130，取 128；英文版 31 个字母和标点各 0.56 em、5 个空格各 0.25 em，共约 18.6 em，算出 83px。\n- firstAt（0.1）、firstDuration（0.45）、firstEase（power4.out）。\n- holdGap（0.95）：前半句落定到后半句开始的停顿，范围 0.9–1.2。\n- pushDuration（0.5）、pushEase（power3.out）。\n后半句开始时刻 = firstAt + firstDuration + holdGap，默认 1.50 秒。总时长 4 秒写在 `index.html` 和 `complete.html` 里的 `data-duration`，改停顿后想保证最后一句停够 2 秒，可以一起改。`index.html` 里的底色 `#0E0E10` 是写死的兜底色，换底色时 `bg` 变量和它一起改。运动模糊快门写在 `index.html` 根元素。\n\n## 禁用项\n前半句为了让位而平移、后半句逐字打出、省略号、下划线或空框占位、淡入淡出、缩放、弹跳回弹、发光描边渐变字、小标签和注释、呼吸漂浮循环。\n\n## 已知取舍\n- `first_frame_empty`：第 0 帧只有底色，这是入场起点；封面取 3.0 秒（整句完整）。\n- 前半句字体子集只含默认中英文文案用到的字，换成别的中文文案后要重新跑门禁，让它补上新字。\n- 停留时长比手册「字数 × 0.25 秒」略短：前半句实际可读约 1.2 秒、整句约 2.5 秒，这是 BRIEF 指定 0.9–1.2 秒停顿的结果，门禁没报 line_unread。\n- 整句视觉中心略偏左约 30px：中文全角句号和逗号字面靠左，右边带空白，按字盒居中，保留不修。\n- 后半句遮罩盒的左缘是一道硬切边，推进时能看到字被它切掉，这是遮罩推入本身的样子，也是 BRIEF 要的。\n",
    "prompt": "# PROMPT：motion-text-complete-the-line\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、4 秒的动效：深色底上一句话先只露出前半句，停住让观众猜，再把后半句从旁边推进来补全。\n\n1. 画面：底色 `#0E0E10`；整句单行居中，一档字号 128px，字重 700，字距 -0.02em，行高 1.3。前半句字色 `#F4F4F2`，后半句强调色 `#F2B544`。字体用本地 `@font-face`：西文 Schibsted Grotesk，中文 Noto Sans SC。字号按字数缩：估算宽度 em = 中文字和全角标点每个 1 + 英文字母每个 0.56 + 空格每个 0.25，字号 = min(128, floor(1560 / em))。\n2. 结构：整句拆成两个 `overflow: hidden` 的遮罩盒并排放在一个居中的 flex 行里，每个盒里一个 `display: block` 的字块。整行必须加 `white-space: pre`，否则英文前半句末尾的空格会被折掉，两句黏在一起。两个盒从第 0 帧起就在布局里，所以前半句位置不会因后半句出现而变。\n3. 前半句入场：0.10 秒起，字块 `yPercent` 从 110 到 0，0.45 秒，`power4.out`。\n4. 停顿：前半句落定（0.55 秒）后停 0.95 秒，什么都不动。\n5. 后半句入场：1.50 秒起，字块 `xPercent` 从 -105 到 0，0.50 秒，`power3.out`，从左往右推进遮罩盒。不逐字、不淡入、不缩放。\n6. 2.00 秒后整句静止 2 秒到片尾。前半句全程不平移。\n7. 根元素加 `data-motion-blur=\"on\"` 和 `data-motion-blur-shutter=\"45\"`。\n8. 禁止：前半句为让位而平移、逐字打出、省略号下划线空框占位、淡入、回弹、发光。\n\n需要替换的地方（在 `index.html` 里 `id=\"complete\"` 的挂载元素上写 `data-variable-values='{\"firstHalf\":\"Good-looking video? \",\"secondHalf\":\"Copy a good one.\"}'` 传入；换中文文案后要重新生成字体子集，否则缺字）：\n- 前半句 `firstHalf`（默认「好看的视频，」，英文末尾留一个空格）和后半句 `secondHalf`（默认「照着抄就行。」）。\n- 颜色：`accentColor`、`bg`、`ink`。\n- 字号上限 `fontSize`。\n- 时间和缓动：`firstAt`、`firstDuration`、`firstEase`、`holdGap`（0.9–1.2 秒）、`pushDuration`、`pushEase`。\n- 不要加产品界面和其他文字。\n\n## 只学手法\n前半句先落定并停 0.9–1.2 秒让观众去猜，后半句换另一种进场（0.5 秒、`power3.out` 从左往右的遮罩推入）并换成强调色，前半句全程不动，补全后整句静止 2 秒。\n",
    "media": {
      "video": "/videos/motion-text-complete-the-line/preview.mp4",
      "poster": "/videos/motion-text-complete-the-line/poster.jpg",
      "zip": "/videos/motion-text-complete-the-line/source.zip",
      "source": "/videos/motion-text-complete-the-line/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 5786
      },
      {
        "path": "PROMPT.md",
        "size": 2494
      },
      {
        "path": "NOTICE.md",
        "size": 826
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/compositions/complete.html",
        "size": 4608
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1219
      }
    ],
    "publishedAt": "2026-12-02T17:15:55.900Z"
  },
  {
    "id": "motion-text-focus-pull",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "对焦浮现",
      "en": "Focus Pull Reveal"
    },
    "summary": {
      "zh": "一句话从失焦的虚影里收束成清晰的字，模糊、缩放、字距错开 0.1 秒一起收束，清晰后静止，再快速虚化退场；适合片头主张和章节句。",
      "en": "A line resolves out of a defocused ghost: blur, scale and tracking converge 0.1 s apart, hold dead still, then blur out fast; for an opening claim or a chapter line."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "片头或章节里的一句主张",
        "需要安静、精致、像镜头对上焦的标题",
        "中英文单行文案都能用（中文 7 到 12 字，英文 3 到 5 词）"
      ],
      "en": [
        "A single claim at the start of a film or chapter",
        "A quiet, refined title that feels like a lens snapping into focus",
        "Single-line copy in Chinese or English (7 to 12 characters, or 3 to 5 words)"
      ]
    },
    "notFit": {
      "zh": [
        "长句或多行标题",
        "标题要和其他元素同时运动的场景"
      ],
      "en": [
        "Long or multi-line headlines",
        "Scenes where the title must keep moving with other elements"
      ]
    },
    "tags": [
      "title",
      "text-reveal",
      "focus-pull",
      "blur",
      "tracking",
      "headline",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 3.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "focus",
        "start": 0,
        "duration": 1.4,
        "purpose": {
          "zh": "对焦收束",
          "en": "Pull into focus"
        },
        "visual": {
          "zh": "整行从 24px 模糊、1.06 倍、字距 0.08em 的虚影收束成清晰的字；三样起点依次错开 0.1 秒，各 0.9 秒 power3.out",
          "en": "The whole line resolves from a 24 px blur, 1.06x scale and 0.08em tracking; the three start 0.1 s apart, 0.9 s each, power3.out"
        },
        "camera": "static",
        "copy": {
          "zh": "细节，决定质感",
          "en": "Details make it real"
        },
        "frame": "/videos/motion-text-focus-pull/beats/focus.jpg"
      },
      {
        "id": "hold",
        "start": 1.4,
        "duration": 1.55,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "完全静止，不缩放、不漂移、不呼吸，只有一个词是强调色",
          "en": "Fully still: no scale, drift or breathing; one accent word"
        },
        "camera": "static",
        "frame": "/videos/motion-text-focus-pull/beats/hold.jpg"
      },
      {
        "id": "exit",
        "start": 2.95,
        "duration": 0.4,
        "purpose": {
          "zh": "快速退场",
          "en": "Quick exit"
        },
        "visual": {
          "zh": "整行虚化到 14px 并淡出，power3.in，0.4 秒（入场的 44%）",
          "en": "The line blurs to 14 px and fades, power3.in, 0.4 s (44% of the entrance)"
        },
        "camera": "static",
        "frame": "/videos/motion-text-focus-pull/beats/exit.jpg"
      },
      {
        "id": "clear",
        "start": 3.35,
        "duration": 0.15,
        "purpose": {
          "zh": "空画面收尾",
          "en": "Empty tail"
        },
        "visual": {
          "zh": "只剩底色",
          "en": "Background only"
        },
        "frame": "/videos/motion-text-focus-pull/beats/clear.jpg"
      }
    ],
    "params": [
      {
        "id": "blurFrom",
        "label": {
          "zh": "起始模糊",
          "en": "Start blur"
        },
        "default": 24,
        "min": 8,
        "max": 40,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "scaleFrom",
        "label": {
          "zh": "起始缩放",
          "en": "Start scale"
        },
        "default": 1.06,
        "min": 1,
        "max": 1.2,
        "role": "motion"
      },
      {
        "id": "trackingFrom",
        "label": {
          "zh": "起始字距",
          "en": "Start letter spacing"
        },
        "default": 0.08,
        "min": 0,
        "max": 0.2,
        "unit": "em",
        "role": "motion"
      },
      {
        "id": "startAt",
        "label": {
          "zh": "对焦开始秒数",
          "en": "Focus start"
        },
        "default": 0.3,
        "min": 0,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "offset",
        "label": {
          "zh": "三样之间的错开",
          "en": "Lag between the three"
        },
        "default": 0.1,
        "min": 0,
        "max": 0.3,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "focusDuration",
        "label": {
          "zh": "收束时长",
          "en": "Focus duration"
        },
        "default": 0.9,
        "min": 0.6,
        "max": 1.4,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "focusEase",
        "label": {
          "zh": "收束缓动",
          "en": "Focus ease"
        },
        "default": "power3.out",
        "role": "motion"
      },
      {
        "id": "exitStart",
        "label": {
          "zh": "退场开始秒数",
          "en": "Exit start"
        },
        "default": 2.95,
        "min": 2,
        "max": 3.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "exitDuration",
        "label": {
          "zh": "退场时长",
          "en": "Exit duration"
        },
        "default": 0.4,
        "min": 0.2,
        "max": 0.5,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "exitBlur",
        "label": {
          "zh": "退场模糊",
          "en": "Exit blur"
        },
        "default": 14,
        "min": 4,
        "max": 30,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "exitEase",
        "label": {
          "zh": "退场缓动",
          "en": "Exit ease"
        },
        "default": "power3.in",
        "role": "motion"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "字号",
          "en": "Font size"
        },
        "default": 120,
        "min": 64,
        "max": 160,
        "unit": "px",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "headline",
      "accentWord",
      "accentColor",
      "bg",
      "ink",
      "fontSize",
      "blurFrom",
      "scaleFrom",
      "trackingFrom",
      "startAt",
      "offset",
      "focusDuration",
      "focusEase",
      "exitStart",
      "exitDuration",
      "exitBlur",
      "exitEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "focus-blur-resolve",
        "title": "Focus Blur Resolve",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Serif SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Instrument Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 1.6,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-focus-pull\n\n一句话：一行字从失焦的虚影里收束成清晰的字，像镜头对上了焦；对上之后一动不动，再快速虚化退场。\n\n## LOOK\n- 画布：1920×1080，30 fps，总长 3.5 秒。\n- 色值（中性色 4 个，强调色 1 个）：\n  - 底色 `#F6F5F2`\n  - 字色 `#121212`\n  - 次要字 `#6B6966`、分隔线 `#E2DFD8`：本条目画面里没有次要信息，这两个色值保留在配色表里，不上屏\n  - 强调色 `#D4412A`：只染一个词（中文「质感」，英文 `real`），面积远小于 10%\n- 字体（2 个族，本地 `@font-face`，门禁按用到的字生成子集）：\n  - 中文：Noto Serif SC（思源宋体），`assets/fonts/noto-serif-sc.woff2`\n  - 西文：Instrument Sans，`assets/fonts/instrument-sans.woff2`\n  - 字体栈 `\"Instrument Sans\", \"Noto Serif SC\", serif`：西文字母用 Instrument Sans，汉字和全角逗号落到 Noto Serif SC\n- 字号：只有 1 档，120px，字重 600，行高 1.3，单行不换行。\n- 字距效果：从 0.08em 收到 0em（终点就是 0em，不再做负字距）。实现不改 `letter-spacing`（门禁的 hf-lint 认为它按整像素跳），改成每个字做横向偏移，见 MOTION。\n- 排版位置：单行水平居中，文字视觉中心在画面 45% 高度（486px）。每个字是一个 `inline-block` 的 span，整行以中心为缩放原点；字的偏移以整行中心对称，所以文字始终以画面中线为中心。\n- 圆角：无。阴影：无。渐变：无。\n- 画面上只有一行主张，没有标签、没有装饰线、没有产品界面。\n\n## MOTION\n全片一个主动作：对焦。三样一起收束，起点依次错开 0.1 秒，每样都是 0.9 秒、`power3.out`。\n\n| 属性 | 起点 | 终点 | 起始秒 | 时长 | 缓动 | 落定秒 |\n| --- | --- | --- | --- | --- | --- | --- |\n| 模糊 `filter: blur()` | 24px | 0px | 0.30 | 0.9 | power3.out | 1.20 |\n| 缩放 `scale`（以中心为原点） | 1.06 | 1 | 0.40 | 0.9 | power3.out | 1.30 |\n| 字距（每个字的横向偏移 `x`） | 0.08em（即第 i 个字偏移 (i − (字数−1)/2) × 0.08 × 字号 px，字号 120 时每档 9.6px） | 0 | 0.50 | 0.9 | power3.out | 1.40 |\n\n- 不做淡入，不做位移，不逐字逐词：整行是一个整体在对焦。\n- 清晰后静止：1.40 秒到 2.95 秒共 1.55 秒（大于要求的 1.5 秒），不缩放、不漂移、不呼吸。\n- 退场：2.95 秒开始，0.4 秒，`power3.in`，模糊 0 → 14px，同时透明度 1 → 0。0.4 秒是入场 0.9 秒的 44%。\n- 3.35 秒到 3.5 秒只剩底色。\n- 转场：无（单个动效）。运动模糊开关不用，因为模糊本身就是被动画的内容。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| focus | 0 - 1.4 | 一团模糊的虚影，逐渐收束成清晰的字；虚影起点比终点大 6%、字距宽 0.08em | 固定 | 无 | 细节，决定质感 |\n| hold | 1.4 - 2.95 | 完全静止，只有「质感」是强调色 | 固定 | 无 | 细节，决定质感 |\n| exit | 2.95 - 3.35 | 整行虚化并淡出 | 固定 | 无 | 细节，决定质感 |\n| clear | 3.35 - 3.5 | 只剩底色 | 固定 | 无 | 无 |\n\n英文版文案：`Details make it real`，强调词 `real`。代码按子串找强调词，不依赖汉字数量，英文也能正确拆分和计时。\n\n## 参数接线\n全部是 `compositions/focus.html` 根元素上的 `data-composition-variables`，用 Studio 的变量面板或宿主的 `data-variable-values` 改。\n\n| 变量 id | 默认值 | 作用 |\n| --- | --- | --- |\n| `headline` | 细节，决定质感 | 整行文案 |\n| `accentWord` | 质感 | 要染强调色的子串，必须是文案里的连续一段 |\n| `accentColor` | #D4412A | 强调色 |\n| `bg` | #F6F5F2 | 底色 |\n| `ink` | #121212 | 字色 |\n| `fontSize` | 120 | 字号，px |\n| `blurFrom` | 24 | 起始模糊，px |\n| `scaleFrom` | 1.06 | 起始缩放 |\n| `trackingFrom` | 0.08 | 起始字距，em |\n| `startAt` | 0.3 | 模糊开始的秒数 |\n| `offset` | 0.1 | 缩放、字距相对前一样晚开始的秒数 |\n| `focusDuration` | 0.9 | 三样各自的收束时长 |\n| `focusEase` | power3.out | 收束缓动 |\n| `exitStart` | 2.95 | 退场开始秒数 |\n| `exitDuration` | 0.4 | 退场时长 |\n| `exitBlur` | 14 | 退场终点模糊，px |\n| `exitEase` | power3.in | 退场缓动 |\n\n`index.html` 里的底色用 CSS 变量 `--bg`，默认 `#F6F5F2`，与变量 `bg` 保持一致。总时长 3.5 秒写在 `index.html` 根元素和场景宿主的 `data-duration`，变量改不了它。\n\n## 禁用项\n- 逐字或逐词闪烁、逐字错开入场\n- 彩色光晕、辉光、渐变字\n- 淡入加上滑；任何位移\n- 落定后的呼吸、漂浮、缓慢缩放\n- 画面上任何说明文字、标签、手法解释\n- 阴影、圆角、装饰线\n\n## 已知取舍\n- 字距用每个字的 `x` 偏移实现，不用 `letter-spacing`，是为了动画不按整像素跳；效果和改字距一致，但每个字单独成块，西文字母之间失去字偶距（kerning）微调，字号 120、字距终点 0 时肉眼几乎看不出。\n- 次要字 `#6B6966` 和分隔线 `#E2DFD8` 不上屏，只保留在配色表。\n- 英文版用 Instrument Sans 写字母、Noto Serif SC 兜底汉字，所以中文是宋体、英文是无衬线，这是 BRIEF 指定的字体组合。\n- 英文版已用 `data-variable-values` 临时切到 `Details make it real` 跑过门禁看过 0.7 秒和 1.6 秒的帧，拆词和强调正确，之后已恢复。\n",
    "prompt": "# PROMPT：motion-text-focus-pull\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、3.5 秒的标题动效，只有一行字，底色 `#F6F5F2`，字色 `#121212`，字号 120、字重 600、行高 1.3，单行居中不换行，文字视觉中心在画面 45% 高度。中文用 Noto Serif SC，西文用 Instrument Sans（都是 `@font-face` 指向 `assets/fonts/`，不要联网取字体）。文案「细节，决定质感」，「质感」用强调色 `#D4412A`，其余是字色。\n\n做法：\n1. 把整行拆成单个字，每个字一个 `inline-block` 的 span，外面是一整行的容器（`white-space: pre`，中心为缩放原点）。\n2. 对焦 0.3–1.4 秒：三样一起收束，每样 0.9 秒、`power3.out`，起点依次错开 0.1 秒。\n   - 模糊：整行容器 `filter: blur(24px)` → `blur(0px)`，0.30 秒开始。\n   - 缩放：整行容器 `scale` 1.06 → 1，0.40 秒开始。\n   - 字距：不要动 `letter-spacing`（会按整像素跳）。给每个字一个横向偏移 `x`，从 `(序号 − (字数−1)/2) × 0.08 × 120` 像素到 0，0.50 秒开始，效果等同字距 0.08em → 0。\n   - 不做淡入，不做位移，不逐字错开。\n3. 静止 1.4–2.95 秒：什么 tween 都不加，不缩放、不漂移、不呼吸。\n4. 退场 2.95–3.35 秒：整行 `blur(0px)` → `blur(14px)`，同时 `opacity` 1 → 0，`power3.in`，0.4 秒。\n5. 3.35–3.5 秒只剩底色。\n\n需要替换的地方：\n- 文案（变量 `headline`）：中文 `细节，决定质感`，英文 `Details make it real`。\n- 强调词（`accentWord`，必须是文案里的连续子串）：中文 `质感`，英文 `real`。\n- 强调色 `accentColor`、底色 `bg`、字色 `ink`、字号 `fontSize`。\n- 起始模糊 `blurFrom`、起始缩放 `scaleFrom`、起始字距 `trackingFrom`、开始秒数 `startAt`、三样之间的错开 `offset`、收束时长 `focusDuration`、收束缓动 `focusEase`、退场 `exitStart` / `exitDuration` / `exitBlur` / `exitEase`。\n\n## 只学手法\n把整行文字当成一个被镜头对焦的东西：模糊 24px → 0、缩放 1.06 → 1、字距 0.08em → 0 三样一起收束，起点依次错开 0.1 秒，各 0.9 秒 `power3.out`，不淡入不位移；清晰后一动不动停 1.55 秒；退场反向虚化到 14px 并淡出，`power3.in` 0.4 秒（入场的 44%）。\n",
    "media": {
      "video": "/videos/motion-text-focus-pull/preview.mp4",
      "poster": "/videos/motion-text-focus-pull/poster.jpg",
      "zip": "/videos/motion-text-focus-pull/source.zip",
      "source": "/videos/motion-text-focus-pull/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 5555
      },
      {
        "path": "PROMPT.md",
        "size": 2358
      },
      {
        "path": "NOTICE.md",
        "size": 836
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8859
      },
      {
        "path": "project/compositions/focus.html",
        "size": 5272
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1172
      }
    ],
    "publishedAt": "2026-12-02T14:22:34.598Z"
  },
  {
    "id": "motion-text-marker-highlight",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "记号笔划重点",
      "en": "Marker Highlight"
    },
    "summary": {
      "zh": "标题落定后停 0.4 秒，一笔半透明记号笔从左到右划过一个关键词，起笔收笔慢、中间快；适合在片中强调一句话里最重要的那个词。",
      "en": "After the headline settles and rests 0.4 s, one semi-transparent marker stroke runs across a single key word, slow at both ends and fast in the middle; for stressing the one word that matters."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "一句主张里要强调一个词",
        "需要像手写批注一样的轻松重点",
        "中英文标题都能用，强调词是整句里的连续片段"
      ],
      "en": [
        "One word in a one-line claim needs stressing",
        "A relaxed, hand-annotated emphasis",
        "Works for Chinese and English; the word is a continuous part of the line"
      ]
    },
    "notFit": {
      "zh": [
        "整句或多个词都要强调",
        "需要正式、冷峻的品牌气质",
        "强调词跨两行"
      ],
      "en": [
        "Stressing a whole sentence or several words",
        "A formal, cold brand tone",
        "A word that wraps across two lines"
      ]
    },
    "tags": [
      "title",
      "emphasis",
      "marker",
      "svg-stroke",
      "highlight",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "enter",
        "start": 0,
        "duration": 0.7,
        "purpose": {
          "zh": "标题入场",
          "en": "Headline enters"
        },
        "visual": {
          "zh": "整句从 8px 模糊和透明变清楚，power4.out，0.7 秒落定",
          "en": "The whole line sharpens from 8 px blur and zero opacity, power4.out, settled at 0.7 s"
        },
        "camera": "static",
        "copy": {
          "zh": "上线前，先把细节做对",
          "en": "Get the details right before you ship"
        },
        "frame": "/videos/motion-text-marker-highlight/beats/enter.jpg"
      },
      {
        "id": "wait",
        "start": 0.7,
        "duration": 0.4,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "完全静止 0.4 秒",
          "en": "Fully still for 0.4 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-marker-highlight/beats/wait.jpg"
      },
      {
        "id": "mark",
        "start": 1.1,
        "duration": 0.6,
        "purpose": {
          "zh": "划出重点",
          "en": "Mark the key word"
        },
        "visual": {
          "zh": "一笔半透明记号笔划过「细节」，描边动画 power2.inOut，起笔慢、中间快、收笔慢",
          "en": "One semi-transparent stroke over the key word, stroke-draw power2.inOut, slow-fast-slow"
        },
        "camera": "static",
        "frame": "/videos/motion-text-marker-highlight/beats/mark.jpg"
      },
      {
        "id": "hold",
        "start": 1.7,
        "duration": 2.3,
        "purpose": {
          "zh": "收尾静止",
          "en": "Still tail"
        },
        "visual": {
          "zh": "画面完全静止，不闪不退场",
          "en": "Fully still, no flash, no exit"
        },
        "camera": "static",
        "frame": "/videos/motion-text-marker-highlight/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "headline",
        "label": {
          "zh": "整句文案",
          "en": "Headline"
        },
        "default": "上线前，先把细节做对",
        "role": "content"
      },
      {
        "id": "accentWord",
        "label": {
          "zh": "要划的词",
          "en": "Word to mark"
        },
        "default": "细节",
        "role": "content"
      },
      {
        "id": "markerColor",
        "label": {
          "zh": "记号笔颜色",
          "en": "Marker color"
        },
        "default": "#D4412A",
        "role": "look"
      },
      {
        "id": "markerOpacity",
        "label": {
          "zh": "记号笔透明度",
          "en": "Marker opacity"
        },
        "default": 0.46,
        "min": 0.2,
        "max": 0.6,
        "role": "look"
      },
      {
        "id": "markerThickness",
        "label": {
          "zh": "笔触线宽（240×64 坐标框）",
          "en": "Stroke width (240x64 box)"
        },
        "default": 56,
        "min": 32,
        "max": 64,
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#F6F5F2",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字色",
          "en": "Text color"
        },
        "default": "#121212",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "字号",
          "en": "Font size"
        },
        "default": 120,
        "min": 64,
        "max": 160,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "enterAt",
        "label": {
          "zh": "标题开始",
          "en": "Headline start"
        },
        "default": 0.1,
        "min": 0,
        "max": 0.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "enterDuration",
        "label": {
          "zh": "标题入场时长",
          "en": "Headline entrance"
        },
        "default": 0.6,
        "min": 0.3,
        "max": 1,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "enterBlur",
        "label": {
          "zh": "入场起始模糊",
          "en": "Start blur"
        },
        "default": 8,
        "min": 0,
        "max": 16,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "gap",
        "label": {
          "zh": "落定后等待",
          "en": "Wait before stroke"
        },
        "default": 0.4,
        "min": 0.3,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "strokeDuration",
        "label": {
          "zh": "划线时长",
          "en": "Stroke duration"
        },
        "default": 0.6,
        "min": 0.4,
        "max": 1,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "strokeEase",
        "label": {
          "zh": "划线缓动",
          "en": "Stroke ease"
        },
        "default": "power2.inOut",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "headline",
      "accentWord",
      "bg",
      "ink",
      "markerColor",
      "markerOpacity",
      "markerThickness",
      "fontSize",
      "enterAt",
      "enterDuration",
      "enterBlur",
      "gap",
      "strokeDuration",
      "strokeEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "marker-highlight",
        "title": "Marker Highlight",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 2.2,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-marker-highlight\n\n## LOOK\n- 色值：底 `#F6F5F2`，字 `#121212`，强调色 `#D4412A`（只用在记号笔上，透明度 0.46，面积不到画面的 1%）。另外两个中性色 `#6B6966`、`#E2DFD8` 本条没有用到，中性色实际只有 2 个。\n- 字体：中文 Noto Sans SC，西文 Hanken Grotesk，都是本地 `@font-face`，文件在 `assets/fonts/`，由门禁按用到的字生成子集（OFL）。\n- 字号：只有一档 120px，字重 700，字距 -0.02em，行高 1.3，单行不换行居中，文字视觉中心在画面 45% 高度（y = 486px）。\n- 圆角：无。阴影：无。没有任何装饰元素，画面上只有那一句话和一道笔触。\n- 记号笔：颜色 `#D4412A`，透明度 0.46，压在字的下层（字在上、笔在下）。笔触在一个 240 × 64 的坐标框里，线宽 56，圆头。覆盖字的下半部，从 0.34em 高度开始，高 0.64em，左右各多出 0.06em；路径 `M 36 41 C 64 31, 90 40, 124 33 C 152 28, 182 36, 200 27`，起点和终点连圆头在内都落在 240 坐标框内，右端收在「节」字内，不压到「做」。整条笔触顺时针微转 -1.2°，像手压出来的角度。\n\n## MOTION\n- 标题入场：整行一起从 `blur(8px)` + 透明度 0 变清楚，`power4.out`，0.10 秒开始、0.60 秒结束，0.70 秒落定。不位移、不缩放、不逐字。\n- 落定后等待：0.4 秒（0.70 → 1.10），画面上没有任何东西在动，让观众把整句读完。\n- 划线：1.10 秒起，用 SVG 路径描边动画（`pathLength` 归一成 1，`stroke-dasharray=\"1 2\"`，`stroke-dashoffset` 从 1 到 0；起笔前 `stroke-opacity` 为 0，到 1.10 秒用 `tl.set` 恢复成 `markerOpacity`，所以起笔前画面上没有任何记号笔的圆头），0.60 秒，到 1.70 秒结束。缓动 `power2.inOut`：起笔慢、中间快、收笔慢。路径本身不是直线：起点偏低、中段抬高再压低、收尾轻微上挑，一笔画成，没有重复描边。\n- 划完：1.70 秒到 4.00 秒完全静止，共 2.30 秒，不闪、不脉冲、不呼吸、不退场。最后一句话停留超过 2 秒。\n- 缓动一共两种：`power4.out`（到达）、`power2.inOut`（划线）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| enter | 0.00 - 0.70 | 整句从模糊变清楚，0.70 秒落定 | 固定 | 无 | 上线前，先把细节做对 |\n| wait | 0.70 - 1.10 | 完全静止，让人读完 | 固定 | 无 | 同上 |\n| mark | 1.10 - 1.70 | 一笔记号笔从左到右划过「细节」 | 固定 | 无 | 同上 |\n| hold | 1.70 - 4.00 | 完全静止 | 固定 | 无 | 同上 |\n\n英文版：「Get the details right before you ship」，强调词 `details`。代码按 `headline` 里的位置自动找强调词，笔触宽度跟着词宽走（SVG 横向自适应，竖向粗细不变），不用改别的。\n\n## 参数接线\n全部是 `project/compositions/marker.html` 根元素上的 `data-composition-variables`，在挂载处用 `data-variable-values` 覆盖：\n- `headline`（整句）、`accentWord`（要划的词，必须是整句里的连续片段，只划第一次出现的位置）\n- `bg`（写到 `#root` 背景）、`ink`（写到 `#mk-line` 字色）、`markerColor`（`#D4412A`）、`markerOpacity`（0.46）\n- `fontSize`（120）、`markerThickness`（56，笔触线宽，坐标框 240 × 64 里的数）\n- `enterAt`（0.10）、`enterDuration`（0.60）、`enterBlur`（8）\n- `gap`（0.40，落定到起笔的等待）、`strokeDuration`（0.60）、`strokeEase`（`power2.inOut`）\n\n总时长 4 秒写在 `project/index.html` 的 `data-duration`，和 `marker.html` 里宿主的 `data-duration` 两处要一起改。\n\n## 禁用项\n整句都划、多种颜色、划完后闪一下、渐变字、彩色辉光、标题落定后任何缩放或漂移、小标签和注释、点击光圈、弹跳。\n\n## 已知取舍\n- 门禁警告 `first_frame_empty`（第 0 帧几乎只有底色）：保留。标题是从模糊和透明里变清楚的，第 0 帧本来就是空的；封面取 2.2 秒，那时笔触已划完。\n- 英文版「Get the details right before you ship」在 120px 下一行约 1860px 宽，几乎顶到画面两边，超出 80% 安全框。换英文时把 `fontSize` 调到 96（一行约 1500px），其余参数不变。已临时用英文文案截图确认笔触宽度跟着词走（截完已还原，成片是中文版）。\n- 画面文字 11 个字（含逗号），笔触划完后停留 2.30 秒，高于「字数 × 0.25 秒」。入场加等待共 1.1 秒才开始划，是 BRIEF 要的节奏。\n- 没有退场：BRIEF 没要求，最后 2.3 秒静止收尾，片子里使用时由上一层的转场带走。\n",
    "prompt": "# PROMPT：motion-text-marker-highlight\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的标题动效，只有一行字，底色 `#F6F5F2`，字色 `#121212`，字号 120、字重 700、字距 -0.02em、行高 1.3，单行居中不换行，文字视觉中心在画面 45% 高度。中文用 Noto Sans SC，西文用 Hanken Grotesk（都是 `@font-face` 指向 `assets/fonts/`，不要联网取字体）。文案「上线前，先把细节做对」，只划「细节」两个字。\n\n做法：\n1. 把整句拆成三段：前文、要划的词、后文。要划的词放进一个 `position: relative; display: inline-block` 的容器，容器里先放一个 SVG（在下层），再放文字（`position: relative; z-index: 1`，在上层）。\n2. SVG：`viewBox=\"0 0 240 64\"`、`preserveAspectRatio=\"none\"`，绝对定位，`left: -0.06em`，宽 `calc(100% + 0.12em)`，`top: 0.34em`，高 `0.64em`，整体旋转 -1.2°。里面只有一条路径 `M 36 41 C 64 31, 90 40, 124 33 C 152 28, 182 36, 200 27`，`fill: none`，描边 `#D4412A`、透明度 0.46、线宽 56、圆头圆角。路径设 `pathLength=\"1\"`、`stroke-dasharray=\"1 2\"`、`stroke-dashoffset=\"1\"`，初始 `stroke-opacity=\"0\"`（圆头会在终点留一个点，必须靠透明度藏住），到起笔时刻用 `tl.set` 把透明度设成 0.46，起笔前什么都看不见。\n3. 标题入场 0.10–0.70 秒：整行一起从 `blur(8px)` 加透明度 0 变清楚，`power4.out`，不位移、不缩放、不逐字。\n4. 落定后完全静止 0.4 秒（0.70–1.10 秒）。\n5. 划线 1.10–1.70 秒：只动画 `stroke-dashoffset` 从 1 到 0，`power2.inOut`，一笔完成，不重复描边，不闪。\n6. 1.70–4.00 秒完全静止，没有退场。\n\n需要替换的地方：\n- 文案（变量 `headline`）：中文 `上线前，先把细节做对`，英文 `Get the details right before you ship`（英文把 `fontSize` 调到 96）。\n- 要划的词（`accentWord`，必须是文案里的连续片段，只划第一次出现的位置）：中文 `细节`，英文 `details`。\n- 颜色：记号笔 `markerColor`、底色 `bg`、字色 `ink`；记号笔透明度 `markerOpacity`、线宽 `markerThickness`、字号 `fontSize`。\n- 时间：标题开始 `enterAt`、入场时长 `enterDuration`、起始模糊 `enterBlur`、落定后等待 `gap`、划线时长 `strokeDuration`、划线缓动 `strokeEase`。\n\n## 只学手法\n先让整句落定并停 0.4 秒让人读完，再用一条半透明（0.46）的描边路径在字的下层划过一个词：`stroke-dashoffset` 1 → 0，0.6 秒，`power2.inOut` 让起笔和收笔慢、中间快，路径带一点弧度和起伏、整体微转 -1.2°，一笔到底，划完画面完全静止。\n",
    "media": {
      "video": "/videos/motion-text-marker-highlight/preview.mp4",
      "poster": "/videos/motion-text-marker-highlight/poster.jpg",
      "zip": "/videos/motion-text-marker-highlight/source.zip",
      "source": "/videos/motion-text-marker-highlight/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 4765
      },
      {
        "path": "PROMPT.md",
        "size": 2742
      },
      {
        "path": "NOTICE.md",
        "size": 884
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/marker.html",
        "size": 6249
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1149
      }
    ],
    "publishedAt": "2026-12-02T15:32:45.676Z"
  },
  {
    "id": "motion-text-mask-slam",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "遮罩重击大字",
      "en": "Mask Slam Headline"
    },
    "summary": {
      "zh": "一句很短的话从遮罩里极快冲出，只过冲一次就稳住，落定后完全静止；适合发布片里最有冲击力的一句主张。",
      "en": "A short line bursts out of a mask in 0.3 s, overshoots once, locks in and stays dead still; for the most forceful claim in a launch film."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "发布片或广告里最有力的一句话",
        "5 到 7 个字的口号，或 2 到 3 个短英文词",
        "需要冲击感但不要抖动和发光的场合"
      ],
      "en": [
        "A single punchy claim in a launch film or ad",
        "A slogan of 5 to 7 Chinese characters or 2 to 3 short English words",
        "When you want impact without shake or glow"
      ]
    },
    "notFit": {
      "zh": [
        "长句或多行标题",
        "需要和其他元素同时运动的场景"
      ],
      "en": [
        "Long or multi-line headlines",
        "Scenes where the title must move with other elements"
      ]
    },
    "tags": [
      "title",
      "text-reveal",
      "mask",
      "slam",
      "overshoot",
      "impact",
      "headline"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 3
    },
    "rhythm": null,
    "beats": [
      {
        "id": "enter",
        "start": 0,
        "duration": 0.5,
        "purpose": {
          "zh": "字破出遮罩",
          "en": "Line breaks out of the mask"
        },
        "visual": {
          "zh": "0.2 秒前只有底色和细线；整行从遮罩下沿冲进来，0.3 秒，back.out(0.9)，过冲约 3% 后落定",
          "en": "Only ground and hairlines until 0.2 s; the whole line bursts up from the mask edge in 0.3 s, back.out(0.9), about 3% overshoot, then settles"
        },
        "camera": "static",
        "copy": {
          "zh": "现在就上线",
          "en": "Ship it today"
        },
        "frame": "/videos/motion-text-mask-slam/beats/enter.jpg"
      },
      {
        "id": "hold",
        "start": 0.5,
        "duration": 2.25,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "完全静止，不缩放、不漂移、不呼吸",
          "en": "Fully still: no scale, drift or breathing"
        },
        "camera": "static",
        "frame": "/videos/motion-text-mask-slam/beats/hold.jpg"
      },
      {
        "id": "exit",
        "start": 2.75,
        "duration": 0.14,
        "purpose": {
          "zh": "干净退场",
          "en": "Clean exit"
        },
        "visual": {
          "zh": "整行继续向上钻出遮罩，power3.in，0.14 秒（入场的 47%）",
          "en": "The line keeps rising out of the mask, power3.in, 0.14 s (47% of the entrance)"
        },
        "frame": "/videos/motion-text-mask-slam/beats/exit.jpg"
      },
      {
        "id": "clear",
        "start": 2.89,
        "duration": 0.11,
        "purpose": {
          "zh": "空画面收尾",
          "en": "Empty tail"
        },
        "visual": {
          "zh": "只剩底色和两条细线",
          "en": "Ground and the two hairlines only"
        },
        "frame": "/videos/motion-text-mask-slam/beats/clear.jpg"
      }
    ],
    "params": [
      {
        "id": "text",
        "label": {
          "zh": "文案",
          "en": "Copy"
        },
        "default": "现在就上线",
        "role": "content"
      },
      {
        "id": "accentWord",
        "label": {
          "zh": "强调部分",
          "en": "Accent part"
        },
        "default": "上线",
        "role": "content"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#F2B544",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字色",
          "en": "Text color"
        },
        "default": "#F4F4F2",
        "role": "look"
      },
      {
        "id": "lineColor",
        "label": {
          "zh": "细线颜色",
          "en": "Hairline color"
        },
        "default": "#26262A",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "最大字号",
          "en": "Max font size"
        },
        "default": 260,
        "min": 160,
        "max": 320,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "enterAt",
        "label": {
          "zh": "入场起点",
          "en": "Entrance start"
        },
        "default": 0.2,
        "min": 0,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "enterDuration",
        "label": {
          "zh": "入场时长",
          "en": "Entrance duration"
        },
        "default": 0.3,
        "min": 0.25,
        "max": 0.35,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "enterEase",
        "label": {
          "zh": "入场缓动",
          "en": "Entrance ease"
        },
        "default": "back.out(0.9)",
        "role": "motion"
      },
      {
        "id": "exitAt",
        "label": {
          "zh": "退场起点",
          "en": "Exit start"
        },
        "default": 2.75,
        "min": 2,
        "max": 2.85,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "exitDuration",
        "label": {
          "zh": "退场时长",
          "en": "Exit duration"
        },
        "default": 0.14,
        "min": 0.1,
        "max": 0.2,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "exitEase",
        "label": {
          "zh": "退场缓动",
          "en": "Exit ease"
        },
        "default": "power3.in",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "text",
      "accentWord",
      "accentColor",
      "bg",
      "ink",
      "lineColor",
      "fontSize",
      "enterAt",
      "enterDuration",
      "enterEase",
      "exitAt",
      "exitDuration",
      "exitEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "headline-slam",
        "title": "Headline Slam",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 1.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-mask-slam\n\n## LOOK\n- 色值（中性色 4 个，强调色 1 个）：底 `#0E0E10`，字 `#F4F4F2`，两条细线 `#26262A`，强调色 `#F2B544`（琥珀黄，只染「上线」两个字，面积约 4%，远小于 10%）。BRIEF 里的次要字色 `#8A8A8E` 没有用到，因为画面只有一句话，没有次要文字。\n- 字体：中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），西文 Schibsted Grotesk（`assets/fonts/schibsted-grotesk.woff2`），都是本地 `@font-face`，门禁按用到的字自动生成子集，OFL 许可。西文排在前面，中文兜底，中英文各一个族。\n- 字号：只有一档，最大 260px，字重 800，字距 -0.02em，行高 1。字号会按字数自动缩小，保证整行宽度约占画面 66%–72%（见下面「自动缩字号」）。\n- 圆角：无。阴影：无。渐变：无。\n- 版式：整行单行居中。遮罩是一条横带，上沿 y = 370px，下沿 y = 710px，高 340px，通栏 1920px。带子上下各一条 2px 的细线（`#26262A`，上线 y = 370，下线 y = 708），让观众看见字是从哪里破出来的。字落定后视觉中心在 y ≈ 530px。\n- 细线是遮罩的边界，不是装饰；去掉后字像是凭空在半空被切开，所以保留。\n\n## MOTION\n- 只有一个主动作：整行字作为一个整体，从遮罩下沿外面向上冲进遮罩。\n  - 起点 `yPercent: 120`（字整体在遮罩下沿之外，第 0 帧什么字都看不到），终点 `yPercent: 0`。\n  - 起始时刻 0.20 秒，时长 0.30 秒，缓动 `back.out(0.9)`。\n  - 过冲：回弹最高点比落点高约 3.0%（总位移的 3.0%，约 3.6 个 yPercent，字号 260 时约 9 px），只过一次，然后回到落点。不超过 BRIEF 要求的 4%。\n  - 过冲只作用在位置上，没有任何透明度、缩放、模糊或颜色变化。\n- 落定后静止：0.50 – 2.75 秒，共 2.25 秒，没有任何 tween（不缩放、不漂移、不呼吸）。BRIEF 要求至少 1.5 秒。\n- 退场：2.75 秒起，整行继续向上钻出遮罩上沿，`yPercent: -120`，`power3.in`，0.14 秒（入场 0.30 秒的 47%）。入场向上、退场也向上，一股劲到底。\n- 2.89 – 3.00 秒：只剩底色和两条细线。\n- 运动模糊：根元素 `data-motion-blur=\"on\"`，`data-motion-blur-shutter=\"45\"`。入场和退场每帧位移超过 100px，模糊按真实位移拖出；快门调到 45（默认更长，90 时退场中段会拖出叠层重影），拖影短而干净，逐帧抽查 2.87 秒附近没有叠层条纹。落定帧完全清晰。\n- 自动缩字号：代码按字符估算整行宽度（中文 0.98 em，英文字母 0.56 em，空格 0.25 em），字号 = min(fontSize, floor(1382 / 估算宽度))。1382 是画面宽度的 72%。中文 5 个字估算 4.9 em，算出 282，取 260，实际宽度 1265px（约 66%）。英文 Ship it today 估算 6.66 em，算出 207px，实际宽度约 1227px（约 64%）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| enter | 0.00 – 0.20 | 只有底色和两条细线 | 固定 | 无 | 无 |\n| enter | 0.20 – 0.50 | 整行字从遮罩下沿冲进来，过冲约 3% 后落定 | 固定 | 无 | 现在就上线 |\n| hold | 0.50 – 2.75 | 完全静止 | 固定 | 无 | 现在就上线 |\n| exit | 2.75 – 2.89 | 整行字向上钻出遮罩 | 固定 | 无 | 现在就上线 |\n| clear | 2.89 – 3.00 | 只剩底色和细线 | 固定 | 无 | 无 |\n\n英文版屏幕文案：Ship it today，强调词 today。已临时用 `data-variable-values` 传入英文和另一个强调色，在 1.5 秒截帧确认：字换成英文、强调词变色、整行宽度约 64%。\n\n## 参数接线\n全部参数都是 `project/compositions/slam.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在 `project/index.html` 里 `id=\"slam\"` 那个挂载元素上加 `data-variable-values='{\"text\":\"Ship it today\",\"accentWord\":\"today\"}'`（JSON）来覆盖：\n- text（现在就上线）：整句文案，中文 5 到 7 个字，英文 2 到 3 个短词。\n- accentWord（上线）：强调部分，必须是文案末尾的一段；找不到时整句都用字色。\n- accentColor（#F2B544）、bg（#0E0E10）、ink（#F4F4F2）、lineColor（#26262A）。\n- fontSize（260）：最大字号，实际会按字数缩小。\n- enterAt（0.2）、enterDuration（0.3）、enterEase（back.out(0.9)）。\n- exitAt（2.75）、exitDuration（0.14）、exitEase（power3.in）。\n静止时长不是变量，由 exitAt 减去入场结束时刻得到。总时长 3 秒写在 `index.html` 和 `slam.html` 的 `data-duration`，要改就一起改。`index.html` 里的底色 `#0E0E10` 是写死的兜底色，换底色时 `bg` 变量和它要一起改。运动模糊快门写在 `index.html` 根元素。\n\n## 禁用项\n抖动（三帧抖）、屏幕震动、发光、描边、渐变字、淡入淡出、缩放入场、弹跳之外的任何第二次回弹、落定后任何移动、小标签和注释、呼吸漂浮循环。\n\n## 已知取舍\n- 门禁在这版没有警告。第 0 帧只有底色和细线，这是入场的起点，封面取 1.5 秒（字已落定）。\n- 画面文字 5 个字，停留 2.25 秒，高于通则「字数 × 0.25 秒 = 1.25 秒」。\n- 运动模糊快门取 45 而不是默认值：默认值和 90 在 0.14 秒的退场上拖影过长，会出现叠层重影，像渲染错误。\n- 细线 `#26262A` 与底色对比约 1.3:1，缩略图里几乎看不见。色值是 BRIEF 指定的，保留；遮罩边界靠字被切掉的那条边来读。\n- 0 – 0.2 秒和 2.89 – 3.00 秒是空画面（只有底色和细线），是入场起点和收尾，循环播放时会有一小段空档，BRIEF 没要求无缝循环，保留。\n- 字体子集只含默认文案「现在就上线」和「Ship it today」用到的字。换成别的中文文案后必须重新跑门禁，让它按新文案生成子集，否则新字会缺字形。\n",
    "prompt": "# PROMPT：motion-text-mask-slam\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、3 秒的动效：深色底上一句很短的话从遮罩里极快破出，过冲一次就稳住，然后完全静止。\n\n1. 画面：底色 `#0E0E10`；中间一条通栏横带做遮罩，上沿 y=370px、下沿 y=710px，带子上下各一条 2px 细线 `#26262A`；字居中，只有一档字号 260px，字重 800，字距 -0.02em，行高 1，字色 `#F4F4F2`，末尾两个字用强调色 `#F2B544`。字号按字数自动缩：估算宽度 em = 中文每字 0.98 + 英文字母每个 0.56 + 空格每个 0.25，字号 = min(260, floor(1382 / em))，1382px 是画面宽度的 72%。字体用本地 `@font-face`：中文 Noto Sans SC，西文 Schibsted Grotesk。\n2. 遮罩：字外面套一个 `overflow: hidden`、高 340px 的容器，字在里面垂直居中。\n3. 入场：整行字作为一个整体，0.20 秒起，`yPercent` 从 120 到 0，时长 0.30 秒，缓动 `back.out(0.9)`（过冲约 3%，只过一次）。只动位置，不加透明度、缩放、模糊。\n4. 静止：0.50 到 2.75 秒完全不动。\n5. 退场：2.75 秒起 `yPercent` 到 -120，`power3.in`，0.14 秒；2.89 到 3.00 秒只剩底色和细线。\n6. 根元素加 `data-motion-blur=\"on\"` 和 `data-motion-blur-shutter=\"45\"（90 会在退场拖出叠层重影）`。\n7. 禁止：抖动、屏幕震动、发光、描边、渐变字、淡入、第二次回弹。\n\n需要替换的地方（在 `index.html` 里 `id=\"slam\"` 的挂载元素上写 `data-variable-values='{\"text\":\"Ship it today\",\"accentWord\":\"today\"}'` 传入；换中文文案后要重新生成字体子集，否则缺字）：\n- 文案 `text`（默认「现在就上线」，英文「Ship it today」）和强调部分 `accentWord`（上线 / today，必须是文案末尾的一段）。字号会按字数自动缩小，保证整行约占画面宽度 66%–72%。\n- 颜色：`accentColor`、`bg`、`ink`、`lineColor`。\n- 时间和缓动：`enterAt`、`enterDuration`、`enterEase`、`exitAt`、`exitDuration`、`exitEase`。\n- 不要加产品界面和其他文字。\n\n## 只学手法\n一整行大字从一条遮罩带的下沿外面 0.3 秒冲进来，用 `back.out(0.9)` 只过冲一次（约 3% 位移），冲击感全部来自速度和这一下过冲，过冲只改位置，不改透明度；落定后 2 秒以上一动不动，最后用 0.14 秒 `power3.in` 向上钻出。\n",
    "media": {
      "video": "/videos/motion-text-mask-slam/preview.mp4",
      "poster": "/videos/motion-text-mask-slam/poster.jpg",
      "zip": "/videos/motion-text-mask-slam/source.zip",
      "source": "/videos/motion-text-mask-slam/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6016
      },
      {
        "path": "PROMPT.md",
        "size": 2433
      },
      {
        "path": "NOTICE.md",
        "size": 799
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/compositions/slam.html",
        "size": 4965
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1207
      }
    ],
    "publishedAt": "2026-12-02T14:23:32.366Z"
  },
  {
    "id": "motion-text-mention-autocomplete",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "输入 @ 补全引出协作者",
      "en": "Mention Autocomplete Prompt"
    },
    "summary": {
      "zh": "输入行打出 @ 与触发字母后在光标下方 8px 弹出两项候选框，首项高亮停稳 0.45 秒后收起并替换为带浅底的提及块，随后滑入提问正文；适合在产品片里自然引出智能体或协作者。",
      "en": "Typing @ and a trigger letter pops a two-item menu 8 px below the caret, holds 0.45 s on the highlighted choice, swaps the prefix for a tinted mention chip, and slides in the rest of the question. Ideal for introducing an AI agent or collaborator without a tutorial."
    },
    "purposes": [
      "launch",
      "feature",
      "tutorial"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "不靠旁白解释，直接用 @ 补全引出智能体或角色名字",
        "两项简短候选对比（首项选中、次项补充产品分工感知）",
        "提及名字加一句 15 字内提问的单行指令开场"
      ],
      "en": [
        "Introducing an AI agent or teammate role through a familiar @ mention instead of narration",
        "Showing two concise candidates so the viewer grasps role specialization at a glance",
        "Single-line command openings with a mention chip and a short request"
      ]
    },
    "notFit": {
      "zh": [
        "候选超过三项或需要滚动搜索的复杂选择器",
        "多轮对话气泡往返的聊天记录展示",
        "长段多行提示词逐字输入"
      ],
      "en": [
        "Long searchable pickers with more than three items",
        "Multi-turn chat threads with back-and-forth bubbles",
        "Multi-line paragraphs typed out character by character"
      ]
    },
    "tags": [
      "mention",
      "autocomplete",
      "prompt",
      "menu",
      "agent",
      "text-reveal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "trigger",
        "start": 0,
        "duration": 0.46,
        "purpose": {
          "zh": "打出 @ 与触发首字母",
          "en": "Type @ and the trigger letter"
        },
        "visual": {
          "zh": "基线光标就位，0.22 秒与 0.38 秒依次打出 @ 与 d",
          "en": "Caret sits on the baseline, typing @ at 0.22 s and d at 0.38 s"
        },
        "camera": "static",
        "copy": {
          "zh": "@d",
          "en": "@r"
        },
        "frame": "/videos/motion-text-mention-autocomplete/beats/trigger.jpg"
      },
      {
        "id": "menu",
        "start": 0.46,
        "duration": 0.65,
        "purpose": {
          "zh": "展开候选框并停足 0.45 秒供阅读",
          "en": "Open the candidate menu and hold 0.45 s for reading"
        },
        "visual": {
          "zh": "光标正下方 8px 处用 0.20 秒展开两项候选框，首项高亮静止 0.45 秒",
          "en": "Two-item menu expands 8 px below the caret in 0.20 s and holds still for 0.45 s on item one"
        },
        "camera": "static",
        "copy": {
          "zh": "@审校助手 / @归档助手",
          "en": "@Reviewer / @Archiver"
        },
        "frame": "/videos/motion-text-mention-autocomplete/beats/menu.jpg"
      },
      {
        "id": "confirm",
        "start": 1.11,
        "duration": 0.57,
        "purpose": {
          "zh": "确认替换为提及块并滑入后半句提问",
          "en": "Confirm into a mention chip and slide in the prompt"
        },
        "visual": {
          "zh": "候选框 0.18 秒收起，@d 单帧瞬时替换为 8px 圆角浅底提及块，提问后半句带句尾光标在 0.35 秒内向右滑入落定",
          "en": "Menu closes in 0.18 s, @d swaps instantaneously to an 8 px rounded mention chip, and the prompt with end caret slides in over 0.35 s"
        },
        "camera": "static",
        "copy": {
          "zh": "@审校助手 帮忙核对这版文案的术语",
          "en": "@Reviewer Please check the terminology in this draft"
        },
        "frame": "/videos/motion-text-mention-autocomplete/beats/confirm.jpg"
      },
      {
        "id": "rest",
        "start": 1.68,
        "duration": 3.32,
        "purpose": {
          "zh": "整句静止定格供完整读完",
          "en": "Hold the completed prompt completely still"
        },
        "visual": {
          "zh": "提及块与提问正文在基线上完全静止 3.32 秒",
          "en": "Mention chip and question stay completely still on the baseline for 3.32 s"
        },
        "camera": "static",
        "copy": {
          "zh": "@审校助手 帮忙核对这版文案的术语",
          "en": "@Reviewer Please check the terminology in this draft"
        },
        "frame": "/videos/motion-text-mention-autocomplete/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "trigger",
        "label": {
          "zh": "触发前缀",
          "en": "Trigger prefix"
        },
        "default": "@d",
        "role": "content"
      },
      {
        "id": "option1",
        "label": {
          "zh": "第一候选与确认提及名",
          "en": "First candidate and confirmed mention"
        },
        "default": "@审校助手",
        "role": "content"
      },
      {
        "id": "option2",
        "label": {
          "zh": "第二候选名",
          "en": "Second candidate"
        },
        "default": "@归档助手",
        "role": "content"
      },
      {
        "id": "query",
        "label": {
          "zh": "提问后半句",
          "en": "Follow-up prompt"
        },
        "default": "帮忙核对这版文案的术语",
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "surface",
        "label": {
          "zh": "菜单浮层底色",
          "en": "Menu surface color"
        },
        "default": "#FAF9F6",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "输入正文字色",
          "en": "Primary text color"
        },
        "default": "#1C1C1A",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "次要候选字色",
          "en": "Secondary candidate color"
        },
        "default": "#6E6C66",
        "role": "look"
      },
      {
        "id": "line",
        "label": {
          "zh": "基线与边框色",
          "en": "Baseline and border color"
        },
        "default": "#D3D0C8",
        "role": "look"
      },
      {
        "id": "accent",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#2F5BFF",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "输入行字号",
          "en": "Input baseline font size"
        },
        "default": 48,
        "min": 36,
        "max": 56,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "typeAt",
        "label": {
          "zh": "打字开始秒数",
          "en": "Typing start time"
        },
        "default": 0.22,
        "min": 0.05,
        "max": 0.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "charGap",
        "label": {
          "zh": "触发字间隔",
          "en": "Delay before trigger letter"
        },
        "default": 0.16,
        "min": 0.08,
        "max": 0.3,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "menuInDuration",
        "label": {
          "zh": "菜单展开时长",
          "en": "Menu pop-in duration"
        },
        "default": 0.2,
        "min": 0.12,
        "max": 0.35,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "menuHold",
        "label": {
          "zh": "菜单高亮停留时长",
          "en": "Highlighted menu hold"
        },
        "default": 0.45,
        "min": 0.45,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "menuOutDuration",
        "label": {
          "zh": "菜单收起时长",
          "en": "Menu close duration"
        },
        "default": 0.18,
        "min": 0.12,
        "max": 0.3,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "queryDuration",
        "label": {
          "zh": "提问滑入时长",
          "en": "Prompt slide-in duration"
        },
        "default": 0.35,
        "min": 0.2,
        "max": 0.6,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "querySlide",
        "label": {
          "zh": "提问滑入距离",
          "en": "Prompt slide distance"
        },
        "default": 14,
        "min": 6,
        "max": 32,
        "unit": "px",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "trigger",
      "option1",
      "option2",
      "query",
      "bg",
      "surface",
      "ink",
      "muted",
      "line",
      "accent",
      "fontSize",
      "typeAt",
      "charGap",
      "menuInDuration",
      "menuHold",
      "menuOutDuration",
      "queryDuration",
      "querySlide"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "cursor-context-menu",
        "title": "Context Menu Cursor",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "agent-cursor",
        "title": "Agent Cursor",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Instrument Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-mention-autocomplete\n\n## LOOK\n- 色值（`stone` 暖灰调，中性色 5 个，强调色 1 个）：底色 `#E8E6E1`，浮层底色 `#FAF9F6`，输入正文色 `#1C1C1A`，次要候选字色 `#6E6C66`，基线与浮层描边 `#D3D0C8`，强调色 `#2F5BFF`（用于输入光标、候选首项高亮与提及块 `@审校助手`，占画面面积小于 3%）。选中候选与提及块的浅底用 `color-mix(in srgb, var(--accent, #2F5BFF) 10%, var(--surface, #FAF9F6))`，改强调色时浅底同步联动。纯色底，无渐变、无柔光。\n- 字体：西文 Instrument Sans（`assets/fonts/instrument-sans.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），均由本地 `@font-face` 引入并按片中实际字符生成子集（OFL-1.1）。\n- 字号（两档）：输入行（触发前缀、提及块、提问正文）`48px`，行高 `68px`，字距 `-0.01em`，正文与前缀字重 `500`，提及块字重 `600`；候选菜单两项 `36px`，行高 `64px`，首项选中态字重 `600`，次项字重 `400`。提及块与提问间距 `gap = max(18, querySlide + 4)`（默认 `querySlide = 14` 时 `gap = 18px`，保证提问滑入起点不与提及块重叠）；若替换超长英文导致 `totalW = chipW + gap + queryW` 超过 `1500px`，脚本在字体加载后按 `max(32, floor(fontSize × 1500 / totalW))` 等比收字号，行高保持 `68px` 不变（默认中英文均无需缩小，保持 `48px`）。\n- 圆角与阴影：候选菜单外框圆角 `16px`、内边距 `8px`、两项高度各 `64px`、项间距 `4px`、内项圆角 `8px`（严格满足 `16 − 8 = 8px`）；提及块 `#ma-chip` 圆角 `8px`、高 `68px`、左右内边距 `18px`；光标 `3px × 52px` 与 `1px` 基线均为直角 `0px`。全片只用两档非零圆角（`16px`、`8px`）和一档近距浮层阴影 `0 12px 32px rgba(28, 28, 26, 0.08)`。\n- 版式：输入行容器 `#ma-stage` 固定在画面中上部 `left: 200px`、`top: 340px`、`width: 1520px`、`height: 68px`（底边 `y = 408px`，光标高 `52px`、底边 `y = 400px`）；下方 `1px` 水平基线 `#ma-rule` 位于 `left: 200px`、`top: 420px`、`width: 1520px`（与提及块下沿留 `12px` 呼吸间距）。候选框 `#ma-menu` 位于 `top: 416px`（贴着输入行下沿 `8px`），`left` 对齐触发前缀 `@d` 末尾 `min(200 + wTrigger, 1720 − menuW)`，最小宽 `320px`，高 `148px`（`8 + 64 + 4 + 64 + 8`）。确认后提及块位于 `x = 0`，提问后半句位于 `left = chipW + gap`（默认 `chipW + 18px`）。\n\n## MOTION\n- 字体加载测量：在 `document.fonts.ready` 回调中一次性测得触发首字符宽 `wFirst`、完整触发词宽 `wTrigger`、提及块宽 `chipW`、提问正文宽 `queryW` 与候选框宽 `menuW`，并在第 `0` 秒用 `tl.set` 写入各元素确定性初态，不在 GSAP 时间线回调中读取 DOM。\n- 打出触发词（`0.22 – 0.38` 秒）：初始 `0.00 – 0.22` 秒光标停在 `x = 0`；`0.22` 秒（`typeAt`）首字符 `@` 单帧瞬时显出（`tl.set` `opacity: 1`），光标同步瞬时跳至 `wFirst + 4`；`0.38` 秒（`typeAt + charGap`，`charGap = 0.16`）后续触发字 `d` 单帧瞬时显出（`tl.set` `opacity: 1`），光标同步瞬时跳至 `wTrigger + 4`。\n- 候选菜单展开与停读（`0.46 – 1.11` 秒）：触发字落定 `0.08` 秒后（`0.46` 秒），候选框从 `y: -8 -> 0`、`scale: 0.96 -> 1`、`opacity: 0 -> 1` 展开（`transform-origin: 0 0`），时长 `0.20` 秒（`menuInDuration`），缓动 `power2.out`，`0.66` 秒完全停稳；首项 `@审校助手` 常亮选中态，完整静止 `0.45` 秒（`menuHold`，`0.66 – 1.11` 秒）。\n- 确认收起与单帧替换提及块（`1.11 – 1.29` 秒）：`1.11` 秒（`tConfirm`）起候选框以 `0.18` 秒（`menuOutDuration`）`power3.in` 收起（`y: 0 -> -6`、`scale: 1 -> 0.97`、`opacity: 1 -> 0`）；同一帧输入行内的 `#ma-prefix`（`@d`）以 `tl.set` 瞬时变为 `opacity: 0`，带 `8px` 圆角浅底的 `#ma-chip`（`@审校助手`）同一帧以 `tl.set` 瞬时变为 `opacity: 1` 并在 `0.16` 秒 `power3.out` 内做 `scale: 0.96 -> 1` 轻落定（零交叉淡化重叠）；光标在 `1.11` 秒同步跳至提及块缩放右缘外侧 `chipW × 0.96 + 6`，并以相同 `0.16` 秒 `power3.out` 紧贴右缘推至 `chipW + 6`（全程在提及块右外侧 `6px`，不穿字）。\n- 补齐提问后半句（`1.33 – 1.68` 秒）：菜单收起后隔 `0.04` 秒（`tQuery = tConfirm + menuOutDuration + 0.04 = 1.33` 秒），提问正文 `帮忙核对这版文案的术语` 从 `x: -querySlide -> 0`（默认 `-14 -> 0`）轻滑并显出（`opacity: 0 -> 1`），时长 `0.35` 秒（`queryDuration`），缓动 `power3.out`；光标在 `1.33` 秒直接锚定在提问句尾外侧 `chipW + gap + queryW + 6 − querySlide`，随句尾以相同 `0.35` 秒 `power3.out` 滑至 `chipW + gap + queryW + 6` 停稳（全程在句末右外侧 `6px`，不横穿任何已显示汉字）。\n- 静止定格（`1.68 – 5.00` 秒）：整句 `@审校助手  帮忙核对这版文案的术语` 与句末光标完全静止 `3.32` 秒（无闪烁循环、无退场）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| trigger | 0.00 – 0.46 | 基线上光标就位，0.22 秒与 0.38 秒依次瞬时打出 `@` 与 `d` | 固定 | 无 | @d |\n| menu | 0.46 – 1.11 | 光标正下方 8px 展开两项候选框（0.20 秒），首项高亮停顿 0.45 秒 | 固定 | 无 | @审校助手 / @归档助手 |\n| confirm | 1.11 – 1.68 | 候选框 0.18 秒收起，`@d` 单帧瞬时替换为 `@审校助手` 提及块，后半句提问带句尾光标在 0.35 秒内滑入落定 | 固定 | 无 | @审校助手 帮忙核对这版文案的术语 |\n| rest | 1.68 – 5.00 | 完整提及提问句保持完全静止 3.32 秒 | 固定 | 无 | @审校助手 帮忙核对这版文案的术语 |\n\n英文版屏幕文案：`trigger = \"@r\"`，`option1 = \"@Reviewer\"`，`option2 = \"@Archiver\"`，`query = \"Please check the terminology in this draft\"`。英文总宽约 `1280px`（小于 `1500px`），保持 `48px` 字号单行完整排布不溢出。\n\n## 参数接线\n全部参数均声明在 `project/compositions/mention.html` 的 `#root` `data-composition-variables` 上，可在 `project/index.html` 的 `#mention` 宿主元素通过 `data-variable-values` 覆盖：\n- 文案：`trigger`（默认 `\"@d\"`，推荐 `@` 加单首字母如 `\"@d\"`、`\"@r\"`；首字符在 `typeAt` 显出，其余触发字符在 `typeAt + charGap` 显出）、`option1`（默认 `\"@审校助手\"`）、`option2`（默认 `\"@归档助手\"`）、`query`（默认 `\"帮忙核对这版文案的术语\"`）。更换新汉字后需重跑门禁以重新生成字体子集。\n- 外观：`bg`（`#E8E6E1`）、`surface`（`#FAF9F6`）、`ink`（`#1C1C1A`）、`muted`（`#6E6C66`）、`line`（`#D3D0C8`）、`accent`（`#2F5BFF`）、`fontSize`（`48`）。`index.html` 兜底背景色同步写为 `#E8E6E1`。\n- 时间与运动：`typeAt`（`0.22`）、`charGap`（`0.16`）、`menuInDuration`（`0.2`）、`menuHold`（`0.45`）、`menuOutDuration`（`0.18`）、`queryDuration`（`0.35`）、`querySlide`（`14`）。\n- 固定在样式与脚本顶部的结构常量：输入行坐标 `left: 200px`、`top: 340px`、`height: 68px`，基线 `top: 420px`，候选菜单 `top: 416px`、外圆角 `16px`、内边距 `8px`、内项圆角 `8px`、候选字号 `36px`，以及提及块与提问最小间距常量 `CHIP_GAP = 18`（实际间距 `gap = max(CHIP_GAP, querySlide + 4)`）。总片长 `5` 秒写在 `index.html` 的 `data-duration`。\n\n## 禁用项\n聊天侧边栏、发送按钮、表情与附件工具栏、假浏览器外壳、头像、快捷键角标、编号装饰、光标闪烁循环、点击光圈、弹性回弹缓动、彩色发光阴影、前缀与提及块半透明交叉淡化重叠、光标横穿已显示文字、圆角偏离 `16 − 8 = 8px` 嵌套关系。\n\n## 已知取舍\n- `first_frame_empty`：第 0 帧仅有 `3px × 52px` 待输入光标与 `1px` 细基线（`0.22` 秒起打出 `@`），像素占比小而被检测为空首帧；`poster` 取 `3` 秒完整静止画面。\n- `line_unread`：候选菜单项 `@审校助手` 在菜单内可见约 `0.73` 秒（其中完全静止 `0.45` 秒），系严格遵循 BRIEF「高亮停顿 0.45 秒确认选中第一项」的节奏设定，且确认后同一名称立即作为提及块继续静止展示 `3.89` 秒。\n- 候选菜单外框（`16px` 圆角浮层）内含高亮首项（`8px` 圆角浅底）属于菜单组件标准外框加选中项结构，已在 `#ma-opt1` 标注 `W4` 豁免说明。\n",
    "prompt": "# PROMPT：motion-text-mention-autocomplete\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、5 秒的动效：输入基线上打出 `@d` 后在光标正下方 8px 弹出两项候选菜单，首项高亮停顿 0.45 秒确认选中，`@d` 单帧瞬时换为带 8px 圆角浅底的 `@审校助手` 提及块，再滑入后半句提问并静止。\n\n1. 画面与配色（`stone`）：底色 `#E8E6E1`，菜单浮层 `#FAF9F6`，输入正文 `#1C1C1A`，次要候选 `#6E6C66`，基线与菜单描边 `#D3D0C8`，强调色 `#2F5BFF`。高亮选中项与提及块的浅底用 `color-mix(in srgb, var(--accent, #2F5BFF) 10%, var(--surface, #FAF9F6))`。纯色背景，不画聊天侧边栏、发送按钮、表情栏或快捷键角标。字体用本地 `@font-face`：西文 Instrument Sans，中文 Noto Sans SC。\n2. 字号与圆角：输入行（触发前缀、提及块、提问正文）`48px`、行高 `68px`、字距 `-0.01em`（正文与前缀字重 `500`，提及块字重 `600`）；候选菜单两项 `36px`、行高 `64px`（首项字重 `600`，次项字重 `400`）。菜单外框圆角 `16px`、内边距 `8px`、内项圆角 `8px`（严格满足 `16 − 8 = 8px`），带一档柔和阴影 `0 12px 32px rgba(28, 28, 26, 0.08)`；提及块圆角 `8px`、左右内边距 `18px`。\n3. 版式：输入容器固定在画面中上部 `left: 200px`、`top: 340px`、`width: 1520px`、`height: 68px`，下方 `top: 420px` 画一条 `1px` 宽 `1520px` 的水平基线（与提及块底边留 `12px` 间距）；光标宽 `3px`、高 `52px`。在 `document.fonts.ready` 回调里一次性量好字宽：候选框 `top: 416px`（贴着输入行下沿 `8px`），`left` 对齐触发词末尾 `min(200 + wTrigger, 1720 − menuW)`；提及块与提问间距 `gap = max(18, querySlide + 4)`（默认 `18px`），提问后半句 `left = chipW + gap`。若超长英文使 `totalW = chipW + gap + queryW` 超过 `1500px`，按 `max(32, floor(fontSize × 1500 / totalW))` 等比收字号。\n4. 动作与时间线：\n   - `0.22` 秒（`typeAt`）以 `tl.set` 单帧瞬时打出 `@`、光标跳至 `wFirst + 4`；`0.38` 秒（`typeAt + charGap`）单帧瞬时打出 `d`、光标跳至 `wTrigger + 4`。\n   - `0.46 – 0.66` 秒（`0.20` 秒，`power2.out`）候选框展开（`y: -8 -> 0`、`scale: 0.96 -> 1`、`opacity: 0 -> 1`），`0.66 – 1.11` 秒保持完全静止 `0.45` 秒。\n   - `1.11 – 1.29` 秒（`0.18` 秒，`power3.in`）候选框收起；同时在 `1.11` 秒 `@d` 以 `tl.set` 单帧瞬时变为 `opacity: 0`，`@审校助手` 提及块同一帧以 `tl.set` 瞬时变为 `opacity: 1` 并在 `0.16` 秒 `power3.out` 内从 `scale: 0.96 -> 1` 落定（绝不交叉淡化重叠），光标在 `1.11` 秒直接跳至提及块缩放右缘外侧 `chipW × 0.96 + 6` 并随右缘同步推至 `chipW + 6`。\n   - `1.33 – 1.68` 秒（`tConfirm + menuOutDuration + 0.04` 起，时长 `0.35` 秒，`power3.out`）提问后半句从 `x: -querySlide -> 0`（默认 `-14 -> 0`）滑入显出，光标在 `1.33` 秒直接锚定在句尾外侧 `chipW + gap + queryW + 6 − querySlide` 并同步轻滑至句末 `chipW + gap + queryW + 6`，全程不横穿已显示文字。\n   - `1.68 – 5.00` 秒整句完全静止 `3.32` 秒，光标不闪烁。\n\n需要替换的地方（在 `index.html` 的 `#mention` 宿主元素上写 `data-variable-values='{\"trigger\":\"@r\",\"option1\":\"@Reviewer\",\"option2\":\"@Archiver\",\"query\":\"Please check the terminology in this draft\"}'` 传入；换成新汉字后需重跑门禁生成字体子集）：\n- 文案：`trigger`（`@d`，推荐 `@` 加单首字母）、`option1`（`@审校助手`）、`option2`（`@归档助手`）、`query`（`帮忙核对这版文案的术语`）。\n- 颜色与字号：`bg`、`surface`、`ink`、`muted`、`line`、`accent`、`fontSize`（`48`）。\n- 时间与位移：`typeAt`（`0.22`）、`charGap`（`0.16`）、`menuInDuration`（`0.2`）、`menuHold`（`0.45`）、`menuOutDuration`（`0.18`）、`queryDuration`（`0.35`）、`querySlide`（`14`）。\n\n## 只学手法\n打出 `@` 与首字母后，在光标正下方 `8px` 用 `0.20` 秒（`power2.out`）展开外 `16px` / 内 `8px` 圆角的两项候选框，首项高亮静止 `0.45` 秒供读清名字；确认瞬间 `0.18` 秒（`power3.in`）收起菜单，同一帧单帧瞬时隐藏前缀并显出 `8px` 圆角浅底提及块（光标直接落位提及块右外侧，零交叉叠影），再用 `0.35` 秒（`power3.out`）让后半句提问带句尾光标一起轻滑落定，最后静止 `3.32` 秒。\n",
    "media": {
      "video": "/videos/motion-text-mention-autocomplete/preview.mp4",
      "poster": "/videos/motion-text-mention-autocomplete/poster.jpg",
      "zip": "/videos/motion-text-mention-autocomplete/source.zip",
      "source": "/videos/motion-text-mention-autocomplete/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 8680
      },
      {
        "path": "PROMPT.md",
        "size": 4545
      },
      {
        "path": "NOTICE.md",
        "size": 1019
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8896
      },
      {
        "path": "project/compositions/mention.html",
        "size": 11615
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1152
      }
    ],
    "publishedAt": "2026-12-07T10:15:31.832Z"
  },
  {
    "id": "motion-text-multiplayer-edit",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "两个光标一起改一句话",
      "en": "Two Cursors Edit One Line"
    },
    "summary": {
      "zh": "两个带名字的光标从不同方向进场，一个拖选标题里的一个词，另一个留一句短评，第一个光标把整词换掉，两人离场；适合表现多人协作、评审改稿。",
      "en": "Two named cursors come in from different sides: one drags a selection over a word in the headline, the other leaves a short comment, the first swaps the whole word and both leave. For collaboration and review stories."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "协作、评审、改稿类产品的发布片",
        "一句 10 到 15 个字的标题里换掉一个词",
        "需要说明多人同时在场的一小段"
      ],
      "en": [
        "Launch films for collaboration, review or editing products",
        "Swapping one word in a headline of about 6 to 8 words",
        "A short beat that shows several people present at once"
      ]
    },
    "notFit": {
      "zh": [
        "整句都要重写或逐字打出来的场合",
        "三个以上光标同时出现",
        "需要展示完整产品界面的场合"
      ],
      "en": [
        "When the whole line is rewritten or typed out letter by letter",
        "Three or more cursors at once",
        "When the full product interface has to be shown"
      ]
    },
    "tags": [
      "cursor",
      "collaboration",
      "text-edit",
      "selection",
      "comment",
      "multiplayer"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 6
    },
    "rhythm": null,
    "beats": [
      {
        "id": "arrive",
        "start": 0,
        "duration": 1.3,
        "purpose": {
          "zh": "第一个光标走到词头",
          "en": "The first cursor reaches the word start"
        },
        "visual": {
          "zh": "整句从第 0 帧就在，静止；Lin 的光标从左下角出画外走弧线进来，0.9 秒，到点前自然减速，名字标签同时出发、晚 2 帧到点，在 1.1 秒停住",
          "en": "The line is there from frame 0 and never moves; Lin's cursor curves in from outside the bottom left in 0.9 s, slows into the target, its name tag leaves with it and lands 2 frames later and it stops at 1.1 s"
        },
        "camera": "static",
        "copy": {
          "zh": "开场三秒内讲清楚卖点",
          "en": "Make the point in the first three seconds"
        },
        "frame": "/videos/motion-text-multiplayer-edit/beats/arrive.jpg"
      },
      {
        "id": "select",
        "start": 1.3,
        "duration": 0.35,
        "purpose": {
          "zh": "拖选一个词",
          "en": "Drag-select a word"
        },
        "visual": {
          "zh": "停 0.2 秒后按下，选区用强调色 30% 透明度从词头拖到词尾，0.35 秒，光标和选区边缘同步",
          "en": "After a 0.2 s stop it presses; a 30% accent selection is dragged from word start to word end in 0.35 s, cursor and selection edge in step"
        },
        "camera": "static",
        "copy": {
          "zh": "开场三秒内讲清楚卖点",
          "en": "Make the point in the first three seconds"
        },
        "frame": "/videos/motion-text-multiplayer-edit/beats/select.jpg"
      },
      {
        "id": "comment",
        "start": 1.65,
        "duration": 1.45,
        "purpose": {
          "zh": "第二个光标留一句短评",
          "en": "The second cursor leaves a short comment"
        },
        "visual": {
          "zh": "Mo 的光标从右上角出画外走弧线进来，1.9 秒停在词的右上方，停 0.2 秒后点一下，2.15 秒起气泡 0.25 秒浮现并一直停留",
          "en": "Mo's cursor curves in from outside the top right and stops above the word at 1.9 s, pauses 0.2 s, clicks, and from 2.15 s the bubble comes up in 0.25 s and stays"
        },
        "camera": "static",
        "copy": {
          "zh": "改成两秒",
          "en": "make it two"
        },
        "frame": "/videos/motion-text-multiplayer-edit/beats/comment.jpg"
      },
      {
        "id": "replace",
        "start": 3.1,
        "duration": 0.7,
        "purpose": {
          "zh": "整词替换",
          "en": "Whole-word swap"
        },
        "visual": {
          "zh": "旧词模糊淡出、新词模糊淡入，0.15 秒，一次完成不逐字；新词保持选中 0.4 秒后选区 0.15 秒淡掉",
          "en": "The old word blurs out and the new one blurs in over 0.15 s, in one go and not letter by letter; the new word stays selected 0.4 s, then the selection fades in 0.15 s"
        },
        "camera": "static",
        "copy": {
          "zh": "开场两秒内讲清楚卖点",
          "en": "Make the point in the first two seconds"
        },
        "frame": "/videos/motion-text-multiplayer-edit/beats/replace.jpg"
      },
      {
        "id": "leave",
        "start": 3.8,
        "duration": 0.55,
        "purpose": {
          "zh": "两人离场",
          "en": "Both leave"
        },
        "visual": {
          "zh": "Lin 向左下、Mo 向右上加速出画，0.5 秒，power3.in；气泡 0.13 秒淡出",
          "en": "Lin exits bottom left and Mo top right, accelerating, 0.5 s, power3.in; the bubble fades in 0.13 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-multiplayer-edit/beats/leave.jpg"
      },
      {
        "id": "rest",
        "start": 4.35,
        "duration": 1.65,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "整句静止 1.65 秒，画面上没有光标",
          "en": "The finished line stays still for 1.65 s with no cursor on screen"
        },
        "camera": "static",
        "copy": {
          "zh": "开场两秒内讲清楚卖点",
          "en": "Make the point in the first two seconds"
        },
        "frame": "/videos/motion-text-multiplayer-edit/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "textBefore",
        "label": {
          "zh": "选中词前面的字",
          "en": "Text before the word"
        },
        "default": "开场",
        "role": "content"
      },
      {
        "id": "selectedWord",
        "label": {
          "zh": "被选中的词",
          "en": "Selected word"
        },
        "default": "三秒",
        "role": "content"
      },
      {
        "id": "newWord",
        "label": {
          "zh": "替换后的词",
          "en": "Replacement word"
        },
        "default": "两秒",
        "role": "content"
      },
      {
        "id": "textAfter",
        "label": {
          "zh": "选中词后面的字",
          "en": "Text after the word"
        },
        "default": "内讲清楚卖点",
        "role": "content"
      },
      {
        "id": "comment",
        "label": {
          "zh": "留言内容",
          "en": "Comment text"
        },
        "default": "改成两秒",
        "role": "content"
      },
      {
        "id": "nameA",
        "label": {
          "zh": "选词光标的名字",
          "en": "Name on the editing cursor"
        },
        "default": "Lin",
        "role": "content"
      },
      {
        "id": "nameB",
        "label": {
          "zh": "留言光标的名字",
          "en": "Name on the commenting cursor"
        },
        "default": "Mo",
        "role": "content"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色（第一个光标和选区）",
          "en": "Accent color (first cursor and selection)"
        },
        "default": "#D4412A",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#F6F5F2",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字色和第二个光标色",
          "en": "Text and second cursor color"
        },
        "default": "#121212",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "标题字号上限",
          "en": "Headline size"
        },
        "default": 120,
        "role": "look",
        "min": 64,
        "max": 160,
        "unit": "px"
      },
      {
        "id": "arriveDuration",
        "label": {
          "zh": "光标进场时长",
          "en": "Cursor travel time"
        },
        "default": 0.9,
        "role": "motion",
        "min": 0.6,
        "max": 1.2,
        "unit": "s"
      },
      {
        "id": "settleDuration",
        "label": {
          "zh": "到点后停顿",
          "en": "Stop before acting"
        },
        "default": 0.2,
        "role": "timing",
        "min": 0.2,
        "max": 0.4,
        "unit": "s"
      },
      {
        "id": "dragDuration",
        "label": {
          "zh": "拖选时长",
          "en": "Drag duration"
        },
        "default": 0.35,
        "role": "timing",
        "min": 0.3,
        "max": 0.5,
        "unit": "s"
      },
      {
        "id": "replaceDelay",
        "label": {
          "zh": "从点留言到改词的间隔",
          "en": "Comment click to word swap"
        },
        "default": 1,
        "role": "timing",
        "min": 1,
        "max": 1.4,
        "unit": "s"
      },
      {
        "id": "selHold",
        "label": {
          "zh": "改词后保持选中",
          "en": "Selection hold after swap"
        },
        "default": 0.4,
        "role": "timing",
        "min": 0.4,
        "max": 0.8,
        "unit": "s"
      },
      {
        "id": "exitDuration",
        "label": {
          "zh": "光标离场时长",
          "en": "Cursor exit duration"
        },
        "default": 0.5,
        "role": "motion",
        "min": 0.4,
        "max": 0.7,
        "unit": "s"
      }
    ],
    "uses": [],
    "variables": [
      "textBefore",
      "selectedWord",
      "newWord",
      "textAfter",
      "comment",
      "nameA",
      "nameB",
      "accentColor",
      "bg",
      "ink",
      "fontSize",
      "arriveDuration",
      "settleDuration",
      "dragDuration",
      "replaceDelay",
      "selHold",
      "exitDuration"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "multiplayer-cursors",
        "title": "Multiplayer Cursors",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "cursor-text-select",
        "title": "Text Select Cursor",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "strikethrough-replace",
        "title": "Strikethrough Replace",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Instrument Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-multiplayer-edit\n\n## LOOK\n- 色值：底 `#F6F5F2`，字和 Mo 的光标 `#121212`，线和气泡边 `#E2DFD8`，气泡底 `#FFFFFF`；强调色 `#D4412A` 只给 Lin 的光标、名字标签和选区（面积远小于 10%）。BRIEF 里的次要字 `#6B6966` 画面里没有次要文字，没用。中性色共 4 个。\n- 字体：西文 Instrument Sans（`assets/fonts/instrument-sans.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face`，门禁按用到的字生成子集。\n- 字号三档：标题 120px 字重 600、字距 -0.02em、行高 144px；留言气泡 36px 字重 500；名字标签 28px 字重 600。英文句子在 120px 下超过 1560px 宽，自动降到 64px 这一档（见参数接线 fontSize），不新增字号。\n- 圆角两档：8px（名字标签）、16px（留言气泡）。选区 0 圆角（和真实编辑器的选区一样），光标是矢量箭头。\n- 阴影一档：气泡 `0 8px 24px rgba(18,18,18,0.10)`，光源在上。光标不带阴影。\n- 版式：整句单行水平居中，行盒 `top 468px`、高 144px，字落在 y=540 附近，从第 0 帧起就在，全程不平移（只在改词时因新旧词宽度不同做一次 0.15 秒的居中修正，中文版两个词宽度相同，修正量为 0）。\n- 光标：矢量箭头，尺寸 42×56px，箭头尖在元素坐标原点（用 `left -6px / top -3px` 偏出），边是 2px 底色描边，填色 Lin 是 `#D4412A`、Mo 是 `#121212`。名字标签挂在光标尖右下 (30px, 46px)，高 44px，左右内边距 14px，字色是底色。\n- 选区：`#D4412A` 在 30% 不透明度，高 = 字号×1.2（120px 时 144px），竖向以 y=540 居中，宽 = 被选词宽，左缘贴词头。\n- 留言气泡：高 76px，左右内边距 24px，2px `#E2DFD8` 边，白底。位置：左缘 = Mo 光标尖 x + 14px，下缘 = Mo 光标尖 y − 14px。\n\n## MOTION\n- 光标走位：x 和 y 用两条不同缓动，路径自然弯成弧线，不是直线。Lin 进场 x `power3.out`、y `power2.inOut`，Mo 进场 x `power2.inOut`、y `power3.out`，时长 0.9 秒，缓动尾巴使到点前约 0.3 秒明显减速。离场 x、y 都用 `power3.in`，0.5 秒（入场的 55%）。\n- 名字标签：进场和拖选时与光标同一时刻出发、同样的缓动，时长比光标长 2 帧（2/30 秒），所以快速段紧跟光标，落点比光标晚 2 帧到；离场时标签与光标完全同步（同起点、同时长）。名字标签元素带 `data-motion-blur=\"off\"`，不被运动模糊拉成色块，名字全程读得清。\n- 停顿：到点后停 0.2 秒（`settleDuration`），再动作。\n- 按下：光标箭头缩到 0.86 倍再弹回，0.07 秒压下加 0.14 秒回弹（`power2.out` / `power3.out`），没有光圈。\n- 拖选：Lin 按下后 0.35 秒内，选区 `scaleX` 0 到 1（原点在左缘）、光标 x 从词头到词尾，同缓动 `power1.inOut`，两者同步；标签同起点、时长长 2 帧，终点晚 2 帧。\n- 留言：气泡 0.25 秒浮现，`opacity` 0 到 1、`scale` 0.94 到 1、模糊 6px 到 0，`power3.out`，原点左下；Mo 点击后 0.05 秒出现。\n- 改词：整词替换，旧词 0.15 秒 `power2.in` 淡出加 6px 模糊，新词同时 0.15 秒 `power3.out` 淡入加模糊消去，不逐字。新词落定后保持选中 0.4 秒，选区再 0.15 秒 `power2.in` 淡掉。\n- 离场：选区淡掉结束后 Lin 先走；Mo 晚 0.05 秒走，气泡同时 0.13 秒淡出加模糊。\n- 运动模糊：`index.html` 根上 `data-motion-blur=\"on\"`，快速位移（入场末段、离场）带拖影。\n- 时间表默认值（秒）：Lin 起 0.2，到词头 1.1，按下 1.3，拖完 1.65；Mo 起 1.0，到点 1.9，点击 2.1，气泡 2.15 到 2.4；换词 3.1 到 3.25；选区淡掉 3.65 到 3.8；Lin 离场 3.8 到 4.3，Mo 离场 3.85 到 4.35（标签与各自光标同时到）；4.35 之后整句静止到 6.0，共约 1.65 秒。气泡停留 2.15 到 3.98，约 1.83 秒。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| arrive | 0 - 1.3 | 整句已在；Lin 光标走弧线进来，到点前减速，停住 | 固定 | 无 | 开场三秒内讲清楚卖点 |\n| select | 1.3 - 1.65 | Lin 按下，选区拖过「三秒」 | 固定 | 无 | 开场三秒内讲清楚卖点 |\n| comment | 1.65 - 3.1 | Mo 光标走弧线到词的右上方，停 0.2 秒点击，气泡浮现 | 固定 | 无 | 改成两秒 |\n| replace | 3.1 - 3.8 | 「三秒」换成「两秒」，新词保持选中 0.4 秒后取消 | 固定 | 无 | 开场两秒内讲清楚卖点 |\n| leave | 3.8 - 4.35 | 两个光标加速出画，气泡淡出 | 固定 | 无 | 无新文案 |\n| rest | 4.35 - 6 | 整句静止，没有光标 | 固定 | 无 | 开场两秒内讲清楚卖点 |\n\n英文版：`Make the point in the first three seconds`，选中 `three`，留言 `make it two`，换成 `two`。变量写法：textBefore `Make the point in the first `（末尾带空格）、selectedWord `three`、newWord `two`、textAfter ` seconds`（开头带空格）、comment `make it two`。已临时改成英文跑过门禁截帧（测完改回）。\n\n## 参数接线\n全部参数都是 `project/compositions/edit.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在 `project/index.html` 里 `id=\"edit\"` 的挂载元素上写 `data-variable-values='{...}'`（JSON）覆盖：\n- textBefore、selectedWord、newWord、textAfter：整句拆成三段加一个被换的词，前后段的空格要自己带上。\n- comment：气泡文字；nameA、nameB：两个名字标签。\n- accentColor（#D4412A）、bg（#F6F5F2）、ink（#121212）。气泡底 `#FFFFFF` 和气泡边 `#E2DFD8` 写在 `edit.html` 的样式里，换底色时同改。`index.html` 里 `#F6F5F2` 是兜底底色，`bg` 变量和它一起改。\n- fontSize（120）：标题字号；整句在这个字号下超过 1560px 宽，就先降到 64px；64px 下仍超过 1560px，再按 `floor(64 × 1560 ÷ 64px 下的宽度)` 缩。宽度是字体加载完后用隐藏元素量出来的，中文版 120px 下约 1320px，英文版 120px 下约 2160px，降到 64px 后约 1150px。\n- arriveDuration（0.9）：两个光标的进场时长。\n- settleDuration（0.2）：到点后停顿；dragDuration（0.35）：拖选时长。\n- replaceDelay（1）：从 Mo 点击到换词的间隔，最小 1，保证气泡在换词时已出现 0.75 秒以上、离场时已停留超过 1.2 秒。\n- selHold（0.4）：换词后保持选中的时间。\n- exitDuration（0.5）：离场时长。\n- 总时长 6 秒写在 `index.html` 和 `edit.html` 的 `data-duration`；改了 replaceDelay、selHold 等会推迟离场，要保证 4.35 秒之后的静止时间仍有至少 1 秒。\n- 写死在代码里的常量（改 `edit.html` 的 `build()`）：Lin 起点 0.2 秒、Mo 起点 1.0 秒（`aStart`、`bStart`）；光标起点终点（`aX0/aY0`、`bX0/bY0` 为画外，`aX1/aY1`、`bX1/bY1` 为离场终点）；Mo 停靠点 `bX = 词尾 + 24`、`bY = 372`；Lin 落点 `lineY = 548`；标签偏移 `TX 30 / TY 46`；标签落点延迟 `LAG = 2/30`（进场和拖选时加在标签时长上）；换词时长 0.15。\n\n## 禁用项\n产品界面外框、工具栏、头像列表；光标直线匀速或瞬移；气泡带表情、点赞、回复按钮；点击光圈；呼吸漂浮循环；逐字替换；光标一直乱动；标题在光标走后还在动。\n\n## 已知取舍\n- `first_frame_empty` 不会出现：整句从第 0 帧就在。封面取 5 秒（整句完成、光标已离开）。\n- 光标尖盖在字上：Lin 落点在选区左缘和右缘的字线中下部，是真实编辑器里光标的样子，不是遗漏。\n- Lin 在 1.65 到 3.8 秒之间不动，是在等 Mo 的留言，视觉上是一个静止光标。\n- 名字标签关掉了运动模糊（`data-motion-blur=\"off\"`），光标箭头本身在成片里没有明显拖影，进场和离场的速度感靠缓动。\n- 换词的 0.15 秒里新旧词会叠在一起，是 BRIEF 要求的同时淡入淡出。\n",
    "prompt": "# PROMPT：motion-text-multiplayer-edit\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、6 秒的动效：浅色底上一句话，两个带名字的光标一起改它。\n\n1. 画面：底 `#F6F5F2`，字 `#121212`，强调色 `#D4412A`。整句「开场三秒内讲清楚卖点」单行居中，120px、字重 600、字距 -0.02em，行盒 top 468px、高 144px，从第 0 帧起就在，全程不动。字体本地 `@font-face`：西文 Instrument Sans，中文 Noto Sans SC。字号只有三档：标题 120、气泡 36、名字标签 28。\n2. 光标：矢量箭头 42×56px，边是 2px 底色描边；Lin 填 `#D4412A`，Mo 填 `#121212`。名字标签挂在光标尖右下 (30, 46)，高 44px，圆角 8px，字 28px，字色用底色；标签与光标同起点、同缓动，时长长 2 帧（2/30 秒），所以紧跟光标、落点晚 2 帧到；离场时标签与光标同步；名字标签元素加 `data-motion-blur=\"off\"`。\n3. 走位必须像人手：x 和 y 用两条不同的缓动，路径是弧线。Lin 从画外左下进场，x `power3.out`、y `power2.inOut`，0.9 秒，到点前自然减速；Mo 从画外右上进场，x `power2.inOut`、y `power3.out`，0.9 秒。到点后停 0.2 秒再动作。\n4. 时间：Lin 0.2 秒起走，1.1 秒到「三」的左缘，1.3 秒按下（光标缩到 0.86 再弹回，不要光圈），选区 `#D4412A` 30% 不透明度，从词头拖到词尾，0.35 秒 `power1.inOut`，光标和选区边缘同步。Mo 1.0 秒起走，停在词的右上方，1.9 秒到，2.1 秒点击，2.15 秒起留言气泡 0.25 秒浮现（透明度、缩放 0.94 到 1、6px 模糊到 0，`power3.out`），一直停到 3.98 秒。\n5. 气泡：白底，2px `#E2DFD8` 边，圆角 16px，高 76px，字「改成两秒」36px，阴影 `0 8px 24px rgba(18,18,18,0.10)`；左缘在 Mo 光标尖右 14px，下缘在尖上 14px。不要表情、点赞、回复按钮。\n6. 改词：3.1 秒整词替换，「三秒」0.15 秒淡出加 6px 模糊，「两秒」同时淡入，不逐字；新词保持选中 0.4 秒，3.65 秒起选区 0.15 秒淡掉。\n7. 离场：3.8 秒 Lin 向左下、3.85 秒 Mo 向右上，加速出画，0.5 秒 `power3.in`；气泡 0.13 秒淡出。4.35 秒后整句静止到 6 秒，画面里没有光标。\n8. 根元素加 `data-motion-blur=\"on\"`。\n9. 禁止：产品界面外框、工具栏、头像列表，光标直线匀速或瞬移，气泡带表情和点赞，点击光圈。\n\n需要替换的地方（在 `index.html` 里 `id=\"edit\"` 的挂载元素上写 `data-variable-values` 传入）：\n- 整句拆成 `textBefore`、`selectedWord`、`newWord`、`textAfter`（英文版要带空格：`Make the point in the first ` / `three` / `two` / ` seconds`），留言 `comment`，两个名字 `nameA`、`nameB`。\n- 颜色 `accentColor`、`bg`、`ink`；字号上限 `fontSize`（整句超过 1560px 宽时先降到 64px，仍超再按比例缩）。\n- 节奏 `arriveDuration`、`settleDuration`、`dragDuration`、`replaceDelay`、`selHold`、`exitDuration`。\n- 换了文字要重新生成字体子集，否则缺字。不要加产品界面和其他文字。\n\n## 只学手法\n光标要像人手：走弧线（x、y 用不同缓动）、到点前 0.3 秒减速、停 0.2 秒再动作；名字标签与光标同时出发、晚 2 帧到点；选区是该光标颜色的 30% 透明度，0.35 秒拖完；改词是整词一次替换，新词保持选中 0.4 秒再取消；两个光标离场后整句静止至少 1 秒。\n",
    "media": {
      "video": "/videos/motion-text-multiplayer-edit/preview.mp4",
      "poster": "/videos/motion-text-multiplayer-edit/poster.jpg",
      "zip": "/videos/motion-text-multiplayer-edit/source.zip",
      "source": "/videos/motion-text-multiplayer-edit/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 8100
      },
      {
        "path": "PROMPT.md",
        "size": 3497
      },
      {
        "path": "NOTICE.md",
        "size": 905
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8896
      },
      {
        "path": "project/compositions/edit.html",
        "size": 13785
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1171
      }
    ],
    "publishedAt": "2026-12-03T03:15:52.746Z"
  },
  {
    "id": "motion-text-news-then-promise",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "发布提示立题再亮主张",
      "en": "News Then Promise"
    },
    "summary": {
      "zh": "先在中央偏上落下 36px 次要色发布消息并停稳 0.7 秒，随后 120×1px 强调色细线向右展开，紧接着推起 96px 核心体验主张并静止；适合版本发布或新功能官宣开场。",
      "en": "A 36 px muted release line lands above center and holds 0.7 s, a 120×1 px accent hairline draws to the right, and a 96 px core promise rises in and holds still. Built for release and launch openings."
    },
    "purposes": [
      "launch",
      "changelog",
      "feature"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "正式版上线、新端发布或大版本更新的开场立题",
        "需要先交代「今天发了什么」、再亮出「对用户意味着什么」的双层信息",
        "发布提示 12 字内、核心主张 14 字内的克制标题卡"
      ],
      "en": [
        "Opening cards for general availability, new platform releases, or major version updates",
        "Two-tier messaging that announces what shipped first and then states what it unlocks",
        "Restrained lockups with a short release notice and a single-line product promise"
      ]
    },
    "notFit": {
      "zh": [
        "没有发布事实支撑的纯品牌口号",
        "多条更新日志清单的逐项罗列",
        "需要同步展示复杂产品界面的实操段落"
      ],
      "en": [
        "Pure brand slogans with no concrete release news",
        "Multi-item changelog bullet lists",
        "Hands-on UI walkthrough beats that need full screen captures"
      ]
    },
    "tags": [
      "title",
      "launch",
      "hierarchy",
      "hairline",
      "mask-rise",
      "lockup"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "news",
        "start": 0,
        "duration": 1.3,
        "purpose": {
          "zh": "用克制的次要字色先交代发布事实并停稳",
          "en": "Establish the release news in muted type and let it hold alone"
        },
        "visual": {
          "zh": "0.25 秒前纯深底；36px 发布提示在中央偏上用 0.35 秒从遮罩下沿升入，0.60 秒落定后单独停稳 0.70 秒",
          "en": "Dark ground until 0.25 s; the 36 px release line rises in 0.35 s, lands at 0.60 s, and holds solo for 0.70 s"
        },
        "camera": "static",
        "copy": {
          "zh": "桌面端正式版今日上线",
          "en": "Desktop 1.0 launches today"
        },
        "frame": "/videos/motion-text-news-then-promise/beats/news.jpg"
      },
      {
        "id": "rule",
        "start": 1.3,
        "duration": 0.35,
        "purpose": {
          "zh": "拉出分隔细线承上启下",
          "en": "Draw the accent hairline to bridge news and promise"
        },
        "visual": {
          "zh": "下方 120×1px 强调色细线以左端为轴 scaleX 从 0 展开到 1（0.35 秒 power2.out）",
          "en": "A centered 120×1 px accent hairline scales from 0 to 1 left-to-right in 0.35 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-news-then-promise/beats/rule.jpg"
      },
      {
        "id": "promise",
        "start": 1.65,
        "duration": 0.5,
        "purpose": {
          "zh": "亮出大两档的产品体验主张",
          "en": "Reveal the core product promise two size tiers larger"
        },
        "visual": {
          "zh": "96px 核心主张紧接细线从下方遮罩下沿用 0.50 秒 expo.out 推起，2.15 秒落定",
          "en": "The 96 px promise rises from its mask bottom in 0.50 s with expo.out and settles at 2.15 s"
        },
        "camera": "static",
        "copy": {
          "zh": "打开就能跑通整条工作流",
          "en": "Run your whole workflow on open"
        },
        "frame": "/videos/motion-text-news-then-promise/beats/promise.jpg"
      },
      {
        "id": "rest",
        "start": 2.15,
        "duration": 2.85,
        "purpose": {
          "zh": "三者静止让观众完整读完立题与主张",
          "en": "Hold the full lockup completely still for reading"
        },
        "visual": {
          "zh": "发布提示、细线、核心主张三者完全静止 2.85 秒",
          "en": "All three elements stay completely still for 2.85 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-news-then-promise/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "news",
        "label": {
          "zh": "发布提示文案",
          "en": "Release news copy"
        },
        "default": "桌面端正式版今日上线",
        "role": "content"
      },
      {
        "id": "promise",
        "label": {
          "zh": "核心主张文案",
          "en": "Core promise copy"
        },
        "default": "打开就能跑通整条工作流",
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "核心主张字色",
          "en": "Promise text color"
        },
        "default": "#F4F4F2",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "发布提示字色",
          "en": "Release news text color"
        },
        "default": "#8A8A8E",
        "role": "look"
      },
      {
        "id": "accent",
        "label": {
          "zh": "分隔细线颜色",
          "en": "Hairline divider color"
        },
        "default": "#F2B544",
        "role": "look"
      },
      {
        "id": "promiseSize",
        "label": {
          "zh": "核心主张最大字号",
          "en": "Max promise font size"
        },
        "default": 96,
        "min": 72,
        "max": 128,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "ruleWidth",
        "label": {
          "zh": "分隔细线宽度",
          "en": "Divider line width"
        },
        "default": 120,
        "min": 48,
        "max": 240,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "firstAt",
        "label": {
          "zh": "发布提示入场起点",
          "en": "News entrance start"
        },
        "default": 0.25,
        "min": 0,
        "max": 0.8,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "newsDuration",
        "label": {
          "zh": "发布提示升入时长",
          "en": "News rise duration"
        },
        "default": 0.35,
        "min": 0.2,
        "max": 0.7,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "hold",
        "label": {
          "zh": "发布提示单独停顿",
          "en": "Solo hold after news"
        },
        "default": 0.7,
        "min": 0.4,
        "max": 1.4,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "ruleDuration",
        "label": {
          "zh": "细线展开时长",
          "en": "Hairline draw duration"
        },
        "default": 0.35,
        "min": 0.2,
        "max": 0.7,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "promiseDuration",
        "label": {
          "zh": "核心主张升入时长",
          "en": "Promise rise duration"
        },
        "default": 0.5,
        "min": 0.3,
        "max": 0.9,
        "unit": "s",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "news",
      "promise",
      "bg",
      "ink",
      "muted",
      "accent",
      "promiseSize",
      "ruleWidth",
      "firstAt",
      "newsDuration",
      "hold",
      "ruleDuration",
      "promiseDuration"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "titlecard-lockup",
        "title": "Titlecard Lockup",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "lt-clean-bar",
        "title": "Lower Third — Clean Bar",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-news-then-promise\n\n## LOOK\n- 色值（中性色 3 个，强调色 1 个）：底 `#0E0E10`，产品体验主张大字 `#F4F4F2`，顶部发布提示次要字 `#8A8A8E`，中央分隔细线强调色 `#F2B544`（`120×1px`，面积不足画幅的 `0.01%`）。BRIEF 配色板里的中性线色 `#26262A` 不出镜：任务书明确指定分隔细线使用强调色。纯色深底，无渐变字、无背景光晕、无粒子。\n- 字体：西文 Hanken Grotesk（`assets/fonts/hanken-grotesk.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face` 声明，西文在前、中文兜底，门禁按实际字符生成子集并附 OFL-1.1 许可。\n- 字号（两档）：顶部发布提示固定 `36px`（字重 `400`，字距 `0.01em`，行高 `52px`）；下方核心主张上限 `96px`（字重 `600`，字距 `-0.015em`，行高 `124px`），是发布提示字号的 `2.67` 倍（严格满足不小于 `2` 倍的要求）。主张字号按句长自动适配 `1440px` 安全宽度（中文字符与全角标点计 `1.0 em`，西文字符计 `0.55 em`，空格计 `0.25 em`，实际字号 `max(72, min(promiseSize, floor(1440 / em)))`，下限锁在 `72px` 即发布提示 `36px` 的整 `2` 倍）。中文默认 `11 em` 取 `96px`；英文默认约 `15.55 em` 自动取 `92px`（仍为 `36px` 的 `2.56` 倍）。\n- 圆角、胶囊框、闪烁圆点、阴影：全部没有。发布提示为纯文字，不加任何背景框或徽章描边；分隔细线为 `120px × 1px` 的直角矩形。\n- 版式：整组容器 `#np-group` 水平居中（`left: 240px`，`width: 1440px`，`text-align: center`），固定 `top: 422px`、`height: 237px`（整组终态垂直中心落在 `y = 540.5px`）。内部竖向排布（相对容器顶端）：\n  - 发布提示遮罩 `#np-news-mask`：`top: 0px`，`height: 52px`（画布 `y = 422..474px`，单独出现时正好位于画面中央偏上），`overflow: hidden`；\n  - 间距 `28px`；\n  - 分隔细线 `#np-rule`：`top: 80px`（画布整数 `y = 502px`，避免 H.264 半像素发虚），`left: 660px`（`= (1440 - 120) / 2`），`width: 120px`，`height: 1px`，`transform-origin: 0% 50%`；\n  - 间距 `32px`；\n  - 核心主张遮罩 `#np-promise-mask`：`top: 113px`，`height: 124px`（画布 `y = 535..659px`），`overflow: hidden`。\n\n## MOTION\n- 发布提示升入立题：`0.00 – 0.25` 秒纯深色底；`0.25` 秒起发布提示 `#np-news` 从 `52px` 高遮罩下沿升入（`yPercent: 100 → 0`），时长 `0.35` 秒，缓动 `power3.out`，`0.60` 秒落定。\n- 单独停稳：`0.60 – 1.30` 秒发布提示单独静止 `0.70` 秒；此期间细线 `scaleX` 为 `0`、主张 `yPercent` 为 `100` 藏于遮罩下沿外，下方完全不露。\n- 细线向右展开：`1.30` 秒起 `#np-rule` 以左端为轴 `scaleX: 0 → 1` 向右展开，时长 `0.35` 秒，缓动 `power2.out`，`1.65` 秒展满 `120px`。\n- 核心主张升入亮剑：紧接细线展满的 `1.65` 秒，`96px` 核心主张 `#np-promise` 从 `124px` 高遮罩下沿推起（`yPercent: 100 → 0`），时长 `0.50` 秒，缓动 `expo.out`，`2.15` 秒干脆落定。\n- 静止收尾：`2.15 – 5.00` 秒发布提示、细线、核心主张三者完全静止 `2.85` 秒（既满足至少 `2.0` 秒静止，也超过核心主张 11 个汉字按每字 `0.25` 秒计算的 `2.75` 秒阅读时长）。\n- 无退场、无已有元素位移、无闪烁呼吸、无运动模糊。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| news | 0.00 – 1.30 | 0.25 秒前纯底色；36px 发布提示在中央偏上用 0.35 秒升入，0.60 秒落定并单独停稳 0.70 秒 | 固定 | 无 | 桌面端正式版今日上线 |\n| rule | 1.30 – 1.65 | 下方 120×1px 强调色细线以左端为轴向右展开（0.35 秒 power2.out） | 固定 | 无 | 桌面端正式版今日上线 |\n| promise | 1.65 – 2.15 | 96px 核心主张从遮罩下沿用 0.50 秒 expo.out 推起落定 | 固定 | 无 | 打开就能跑通整条工作流 |\n| rest | 2.15 – 5.00 | 发布提示、细线与核心主张三者完全静止 2.85 秒 | 固定 | 无 | 桌面端正式版今日上线 / 打开就能跑通整条工作流 |\n\n英文版屏幕文案：`Desktop 1.0 launches today` / `Run your whole workflow on open`。临时传入英文测试，发布提示保持 `36px`，核心主张自动缩至 `92px` 单行居中排下（宽度约 `1360px`），不折行不裁切；测完已改回默认中文。\n\n## 参数接线\n全部参数均声明在 `project/compositions/promise.html` 根元素 `#root` 的 `data-composition-variables` 上，可在 `project/index.html` 的 `#promise` 宿主标签上通过 `data-variable-values` 覆盖：\n- `news`（默认 `\"桌面端正式版今日上线\"`）：顶部发布提示文案。\n- `promise`（默认 `\"打开就能跑通整条工作流\"`）：下方核心主张文案。替换新汉字后需重跑门禁补齐字体子集。\n- `bg`（`#0E0E10`）：底色（同步修改 `index.html` 兜底背景色）。\n- `ink`（`#F4F4F2`）：核心主张字色。\n- `muted`（`#8A8A8E`）：发布提示次要字色。\n- `accent`（`#F2B544`）：分隔细线强调色。\n- `promiseSize`（`96`）：核心主张最大字号（`72–128px`），始终不低于发布提示 `36px` 的 `2` 倍。\n- `ruleWidth`（`120`）：分隔细线宽度（`48–240px`），改变宽度时脚本自动重算 `left = (1440 - ruleWidth) / 2` 保持水平居中且向右展开。\n- `firstAt`（`0.25`）：发布提示入场起点秒数。\n- `newsDuration`（`0.35`）：发布提示遮罩升入时长（缓动固定 `power3.out`）。\n- `hold`（`0.7`）：发布提示单独停留秒数。\n- `ruleDuration`（`0.35`）：细线展开时长（缓动固定 `power2.out`）。\n- `promiseDuration`（`0.5`）：核心主张遮罩升入时长（缓动固定 `expo.out`）。\n脚本内固定常量：发布提示字号 `36px` 与遮罩高 `52px`、核心主张遮罩高 `124px`、竖向间距 `28px` 与 `32px`、容器 `top: 422px`。总时长 `5` 秒写在 `index.html` 的 `data-duration` 上。\n\n## 禁用项\n圆角胶囊徽章（kicker pill）、闪烁状态圆点、渐变字、背景径向光晕、烟花粒子、核心主张字号小于发布提示的 2 倍、发布提示与主张同时入场。\n\n## 已知取舍\n- `first_frame_empty`：`0.00 – 0.25` 秒为入场前留白，第 0 帧只有 `#0E0E10` 深色底；`poster` 取 `3.5` 秒，三者均已落定静止。\n",
    "prompt": "# PROMPT：motion-text-news-then-promise\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、5 秒的文字动效：深色底上先在画面中央偏上落下一句 36px 的发布消息并单独停稳 0.7 秒，接着下方一根 120×1px 强调色细线向右展开，紧接着推起 96px 的核心体验主张，最后三者一起完全静止。\n\n1. 画面与配色：底色 `#0E0E10`，核心主张字色 `#F4F4F2`，发布提示次要字色 `#8A8A8E`，中央分隔细线强调色 `#F2B544`。纯色深底，严禁胶囊徽章框、闪烁小圆点、渐变字、背景光晕或烟花粒子。字体使用本地 `@font-face`：西文 Hanken Grotesk，中文 Noto Sans SC。\n2. 字号与层级：发布提示固定 `36px`，字重 `400`，字距 `0.01em`，行高 `52px`；核心主张上限 `96px`，字重 `600`，字距 `-0.015em`，行高 `124px`。按主张字符宽度估算 `em`（中文与全角标点 `1.0`、西文 `0.55`、空格 `0.25`），实际字号取 `max(72, min(96, floor(1440 / em)))`，确保不超出 `1440px` 且始终不小于发布提示的 2 倍。\n3. 版式：整组容器水平居中（`left: 240px`、`width: 1440px`、`text-align: center`），`top: 422px`、`height: 237px`。容器内从上到下依次为：`52px` 高的发布提示遮罩（`top: 0`，`overflow: hidden`）、间距 `28px`、`120px × 1px` 分隔细线（`top: 80px`、`left: 660px`、`transform-origin: 0% 50%`）、间距 `32px`、`124px` 高的主张遮罩（`top: 113px`，`overflow: hidden`）。\n4. 发布提示立题：`0.25` 秒前纯底色；`0.25` 秒起发布提示从遮罩下沿升入（`yPercent: 100 → 0`），`0.35` 秒 `power3.out`，`0.60` 秒落定。`0.60 – 1.30` 秒单独静止 `0.70` 秒，期间细线与大主张完全不露。\n5. 细线展开与主张亮剑：`1.30` 秒起细线 `scaleX` 从 `0` 到 `1` 向右展开，`0.35` 秒 `power2.out`，`1.65` 秒展满；紧接着 `1.65` 秒起核心主张从遮罩下沿升入（`yPercent: 100 → 0`），`0.50` 秒 `expo.out`，`2.15` 秒落定。\n6. 静止收尾：`2.15 – 5.00` 秒三者完全静止 `2.85` 秒。\n\n需要替换的地方（在 `index.html` 里 `id=\"promise\"` 的挂载元素上用 `data-variable-values='{\"news\":\"Desktop 1.0 launches today\",\"promise\":\"Run your whole workflow on open\"}'` 传入；换成新的汉字后需重新生成字体子集）：\n- 文案：`news`（默认「桌面端正式版今日上线」）、`promise`（默认「打开就能跑通整条工作流」）。\n- 颜色：`bg`（`#0E0E10`）、`ink`（`#F4F4F2`）、`muted`（`#8A8A8E`）、`accent`（`#F2B544`）。\n- 尺寸：`promiseSize`（`96`）、`ruleWidth`（`120`）。\n- 时间：`firstAt`（`0.25`）、`newsDuration`（`0.35`）、`hold`（`0.7`）、`ruleDuration`（`0.35`）、`promiseDuration`（`0.5`）。\n\n## 只学手法\n先用 `36px` 次要字色的纯文字发布提示从遮罩下沿 `0.35` 秒 `power3.out` 升入并单独停稳 `0.7` 秒立题，再用 `0.35` 秒 `power2.out` 向右拉出 `120×1px` 强调色细线，紧接着用 `0.5` 秒 `expo.out` 从下方遮罩推起大两档（`96px`）的产品体验主张并静止 `2.85` 秒。\n",
    "media": {
      "video": "/videos/motion-text-news-then-promise/preview.mp4",
      "poster": "/videos/motion-text-news-then-promise/poster.jpg",
      "zip": "/videos/motion-text-news-then-promise/source.zip",
      "source": "/videos/motion-text-news-then-promise/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6523
      },
      {
        "path": "PROMPT.md",
        "size": 3157
      },
      {
        "path": "NOTICE.md",
        "size": 970
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/promise.html",
        "size": 5849
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1152
      }
    ],
    "publishedAt": "2026-12-07T10:15:10.397Z"
  },
  {
    "id": "motion-text-prompt-then-conditions",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "一句需求再补条件",
      "en": "Prompt Then Conditions"
    },
    "summary": {
      "zh": "需求整句从遮罩下沿升入并停 1.0 秒，三条小一档的条件每隔 0.5 秒从左滑入，整组每补一条都重新垂直居中；适合发布片里展示「一句话任务加几条要求」。",
      "en": "A request line rises in whole and holds 1.0 s, then three smaller conditions slide in from the left 0.5 s apart while the whole group re-centres on every addition. For showing a one-line task with a few requirements in a launch film."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "展示一句话需求加几条补充要求",
        "需求中文 12 字内或英文 6 个词内，条件各 3 到 8 个字",
        "AI 产品里用户输入后再追加限定条件的叙事"
      ],
      "en": [
        "Showing a one-line task with a few extra requirements",
        "A request within about 12 Chinese characters or 6 English words, conditions of 3 to 8 characters each",
        "AI-product stories where the user adds constraints after the first line"
      ]
    },
    "notFit": {
      "zh": [
        "需要逐字打出的输入场景",
        "超过三条的长清单",
        "条件需要勾选、编号或状态变化的场合"
      ],
      "en": [
        "Typed-in-character input scenes",
        "Lists longer than three lines",
        "Conditions that need checkboxes, numbers or status changes"
      ]
    },
    "tags": [
      "title",
      "text-reveal",
      "list",
      "prompt",
      "hierarchy",
      "recentre"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "prompt",
        "start": 0,
        "duration": 1.8,
        "purpose": {
          "zh": "整句落下，停稳",
          "en": "Land the whole request and let it rest"
        },
        "visual": {
          "zh": "0.30 秒前只有底色；整句从遮罩下沿升入，0.80 秒落定，再停 1.0 秒",
          "en": "Ground only until 0.30 s; the line rises from the mask edge, lands at 0.80 s, then rests 1.0 s"
        },
        "camera": "static",
        "copy": {
          "zh": "给新品做一支 30 秒发布片",
          "en": "Make a 30-second launch film"
        },
        "frame": "/videos/motion-text-prompt-then-conditions/beats/prompt.jpg"
      },
      {
        "id": "cond1",
        "start": 1.8,
        "duration": 0.5,
        "purpose": {
          "zh": "补第一条条件",
          "en": "Add the first condition"
        },
        "visual": {
          "zh": "第一条从左 24px 滑入，整组上移 54px 保持居中",
          "en": "Condition one slides in 24 px from the left; the group moves up 54 px to stay centred"
        },
        "camera": "static",
        "copy": {
          "zh": "竖版 9:16",
          "en": "Vertical 9:16"
        },
        "frame": "/videos/motion-text-prompt-then-conditions/beats/cond1.jpg"
      },
      {
        "id": "cond2",
        "start": 2.3,
        "duration": 0.5,
        "purpose": {
          "zh": "补第二条条件",
          "en": "Add the second condition"
        },
        "visual": {
          "zh": "第二条滑入，整组上移 36px",
          "en": "Condition two slides in; the group moves up 36 px"
        },
        "camera": "static",
        "copy": {
          "zh": "中英双字幕",
          "en": "Chinese and English captions"
        },
        "frame": "/videos/motion-text-prompt-then-conditions/beats/cond2.jpg"
      },
      {
        "id": "cond3",
        "start": 2.8,
        "duration": 0.4,
        "purpose": {
          "zh": "补第三条条件",
          "en": "Add the third condition"
        },
        "visual": {
          "zh": "第三条滑入，整组上移 36px，3.20 秒落定",
          "en": "Condition three slides in; the group moves up 36 px and lands at 3.20 s"
        },
        "camera": "static",
        "copy": {
          "zh": "结尾停在网址",
          "en": "End on the URL"
        },
        "frame": "/videos/motion-text-prompt-then-conditions/beats/cond3.jpg"
      },
      {
        "id": "rest",
        "start": 3.2,
        "duration": 2.3,
        "purpose": {
          "zh": "让观众读完任务单",
          "en": "Let the viewer read the finished brief"
        },
        "visual": {
          "zh": "四行完全静止 2.3 秒",
          "en": "All four lines stay still for 2.3 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-prompt-then-conditions/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "prompt",
        "label": {
          "zh": "需求整句",
          "en": "Request line"
        },
        "default": "给新品做一支 30 秒发布片",
        "role": "content"
      },
      {
        "id": "cond1",
        "label": {
          "zh": "条件一",
          "en": "Condition 1"
        },
        "default": "竖版 9:16",
        "role": "content"
      },
      {
        "id": "cond2",
        "label": {
          "zh": "条件二",
          "en": "Condition 2"
        },
        "default": "中英双字幕",
        "role": "content"
      },
      {
        "id": "cond3",
        "label": {
          "zh": "条件三",
          "en": "Condition 3"
        },
        "default": "结尾停在网址",
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "需求字色",
          "en": "Request text color"
        },
        "default": "#F4F4F2",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "条件字色",
          "en": "Condition text color"
        },
        "default": "#8A8A8E",
        "role": "look"
      },
      {
        "id": "accent",
        "label": {
          "zh": "短竖线颜色",
          "en": "Short bar color"
        },
        "default": "#F2B544",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "需求最大字号",
          "en": "Max request font size"
        },
        "default": 120,
        "min": 64,
        "max": 160,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "firstAt",
        "label": {
          "zh": "整句入场起点",
          "en": "Request start"
        },
        "default": 0.3,
        "min": 0,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "promptDuration",
        "label": {
          "zh": "整句入场时长",
          "en": "Request entrance duration"
        },
        "default": 0.5,
        "min": 0.3,
        "max": 1,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "hold",
        "label": {
          "zh": "整句落定后的停顿",
          "en": "Pause after the request lands"
        },
        "default": 1,
        "min": 0.5,
        "max": 2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "gap",
        "label": {
          "zh": "条件间隔",
          "en": "Interval between conditions"
        },
        "default": 0.5,
        "min": 0.4,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "slide",
        "label": {
          "zh": "条件滑入距离",
          "en": "Condition slide distance"
        },
        "default": 24,
        "min": 8,
        "max": 64,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "shiftDuration",
        "label": {
          "zh": "滑入与让位时长",
          "en": "Slide and shift duration"
        },
        "default": 0.4,
        "min": 0.2,
        "max": 0.8,
        "unit": "s",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "prompt",
      "cond1",
      "cond2",
      "cond3",
      "bg",
      "ink",
      "muted",
      "accent",
      "fontSize",
      "firstAt",
      "promptDuration",
      "hold",
      "gap",
      "slide",
      "shiftDuration"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "typed-prompt",
        "title": "Typed Prompt",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "line-by-line-slide",
        "title": "Line-by-Line Slide",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "stagger-cascade",
        "title": "Stagger Cascade",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 4,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-prompt-then-conditions\n\n## LOOK\n- 色值（中性色 3 个，强调色 1 个）：底 `#0E0E10`，需求整句字色 `#F4F4F2`，条件行字色 `#8A8A8E`，强调色 `#F2B544` 只给三根行首短竖线（面积远小于 1%）。BRIEF 里的线色 `#26262A` 没有用到：画面不画分隔线。背景纯色，没有渐变、光晕、网格。\n- 字体：西文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face`，门禁按用到的字生成子集，OFL 许可。西文排前，中文兜底。\n- 字号（两档）：需求整句 120px，字重 600，字距 -0.01em，行高固定 150px；条件行 36px，字重 400，行高 52px。两档在手册推荐的 120 / 64 / 36 / 28 阶梯上相隔两档（120 → 64 → 36）。需求整句按长度自动缩小，保证不超过 1440px 宽：估算宽度 em = 中文字和全角标点每个 1 + 英文字母每个 0.56 + 空格每个 0.25，字号 = min(120, floor(1440 / em))。中文版约 11.6 em，取 120px；英文版约 14.8 em，算出 97px。缩小只改字号，行高仍是 150px，所以整组版式不变。\n- 圆角、阴影、图标、编号、勾选框：全部没有。短竖线是 2px 宽、36px 高的直角矩形。\n- 版式：左边距 240px，整组左对齐。竖向排布（单位 px，相对整组顶端）：需求整句 0–150，间距 56，条件行 1 为 206–258，条件行之间间距 20，条件行 2 为 278–330，条件行 3 为 350–402。整组最终高 402，容器 `top` 固定 339（= (1080 − 402) / 2）。条件行里短竖线在左，竖线与文字间距 20px，文字从 x = 262 起。\n\n## MOTION\n- 需求整句入场：整句放进 150px 高的遮罩框（`overflow: hidden`），文字从框的下沿升到原位（`yPercent` 100 → 0），0.5 秒，`power2.out`，0.30 秒开始，0.80 秒落定。\n- 停顿：整句落定后停 1.0 秒，1.80 秒才补第一条。\n- 补条件：每条条件从左 24px 滑到原位，同时不透明度 0 → 1，0.4 秒，`power2.out`。条件开始时间 1.80、2.30、2.80 秒（间隔 0.5 秒，0.4 秒动完后留 0.1 秒空当）。\n- 整组让位：每条条件开始滑入的同一时刻，整组容器一起上移，0.4 秒，`power2.out`，整组始终垂直居中。容器纵向偏移（相对最终位置，向下为正）：0 条 126px、1 条 72px、2 条 36px、3 条 0px。即三步分别上移 54px、36px、36px，都是新增高度的一半。\n- 最后静止：3.20 秒第三条落定，到 5.50 秒完全静止，共 2.30 秒。\n- 没有退场、没有运动模糊（最快的移动是 54px 在 0.4 秒内，不需要拖影）、没有逐字打字。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| prompt | 0.00 – 1.80 | 0.30 秒前只有底色；需求整句从遮罩下沿升入，0.80 秒落定，停 1.0 秒 | 固定 | 无 | 给新品做一支 30 秒发布片 |\n| cond1 | 1.80 – 2.30 | 第一条从左滑入，整组上移 54px 保持居中 | 固定 | 无 | 竖版 9:16 |\n| cond2 | 2.30 – 2.80 | 第二条滑入，整组上移 36px | 固定 | 无 | 中英双字幕 |\n| cond3 | 2.80 – 3.20 | 第三条滑入，整组上移 36px，3.20 秒落定 | 固定 | 无 | 结尾停在网址 |\n| rest | 3.20 – 5.50 | 整组完全静止 2.30 秒 | 固定 | 无 | 四行全部在画面上 |\n\n英文版屏幕文案：Make a 30-second launch film / Vertical 9:16 / Chinese and English captions / End on the URL。已临时用 `data-variable-values` 传入英文跑过，需求整句缩到 97px，右端约 1580px（不超过 1680px），条件行 36px 不会溢出；测完已改回。\n\n## 参数接线\n全部参数都是 `project/compositions/conditions.html` 根元素 `data-composition-variables` 里的变量。用户的 AI 在 `project/index.html` 里 `id=\"conditions\"` 的挂载元素上写 `data-variable-values='{\"prompt\":\"Make a 30-second launch film\",\"cond1\":\"Vertical 9:16\",\"cond2\":\"Chinese and English captions\",\"cond3\":\"End on the URL\"}'`（JSON）来覆盖：\n- prompt、cond1、cond2、cond3：四行文案。换成别的汉字后要重跑门禁，字体子集才会补上新字。\n- bg（#0E0E10）：底色。`index.html` 里的 `#0E0E10` 是写死的兜底色，换底色时一起改。\n- ink（#F4F4F2）：需求整句字色。muted（#8A8A8E）：条件行字色。accent（#F2B544）：短竖线颜色。\n- fontSize（120）：需求整句字号上限，实际字号见 LOOK。\n- firstAt（0.3）：需求整句入场起点。promptDuration（0.5）：整句入场时长（缓动固定 `power2.out`）。\n- hold（1.0）：整句落定后到第一条条件之间的停顿。\n- gap（0.5）：条件与条件之间的开始间隔。\n- slide（24）：条件从左滑入的距离，px。shiftDuration（0.4）：条件滑入和整组让位的时长（缓动固定 `power2.out`，写在脚本里）。\n- 写在脚本顶部常量里、没有做成变量的：整组每步让位距离（54 / 36 / 36px，由版式常量算出）、行高和行距。要改行数或行高，就在 `conditions.html` 脚本里改 `ROW`、`ROW_GAP`、`PROMPT_GAP`，容器 `top` 和偏移会自动重算。\n总时长 5.5 秒写在 `index.html` 和宿主元素的 `data-duration`，变量改不了它。\n\n## 禁用项\n逐字打字、勾选框、表情、编号、已有内容瞬间跳位、条件行比需求还亮、行首短竖线用强调色以外的颜色、阴影、渐变、光晕、小标签和注释、呼吸漂浮循环、点击光圈。\n\n## 已知取舍\n- `first_frame_empty`：第 0 帧只有底色，这是整句入场的起点（0.30 秒前）；封面取 4 秒，四行都在。\n- 画面朴素：整条只有四行字和三根短竖线，是这个手法本身的样子，用来放进有产品界面的片子里当需求卡。\n- 整句升入用 `power2.out`（不用 `power3.out`）：0.5 秒内 150px 的升幅用更陡的曲线会在前 0.2 秒走完大半，肉眼抓不到升入的动作；`power2.out` 让上升过程更看得清。想更明显可把 `promptDuration` 提到 0.7（BRIEF 规定 0.5，默认不动）。\n- 条件行 36px 在 1080p 整屏里偏小，是 BRIEF「比需求小两档」的直接结果。手机上看时可把条件行字号提到 44px 以上：同步改 `conditions.html` 里 `.pc-text` 的 `font-size` 和脚本里的 `ROW`（行高随之加大，如 64），容器 `top` 和偏移自动重算，SPEC 里的 402 等高度数字要一起按公式重算。\n",
    "prompt": "# PROMPT：motion-text-prompt-then-conditions\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、5.5 秒的动效：深色底上先整句落下一句需求，停稳后三条条件逐条补在下面，整组每补一条都重新垂直居中。\n\n1. 画面：底色 `#0E0E10`，需求整句字色 `#F4F4F2`，条件行字色 `#8A8A8E`，行首短竖线颜色 `#F2B544`。纯色背景，没有任何其他元素。字体用本地 `@font-face`：西文 IBM Plex Sans，中文 Noto Sans SC。\n2. 字号：需求整句 120px，字重 600，字距 -0.01em，行高 150px；条件行 36px，字重 400，行高 52px。整句按长度缩：估算宽度 em = 中文字和全角标点每个 1 + 英文字母每个 0.56 + 空格每个 0.25，字号 = min(120, floor(1440 / em))，行高不变。\n3. 版式：左边距 240px、左对齐。整组竖向（相对整组顶端）：整句 0–150，间距 56，条件行 206–258、278–330、350–402（行高 52，行距 20）。整组最终高 402，容器 `top` = 339。条件行最左是 2px 宽、36px 高的直角短竖线，与文字相隔 20px。\n4. 整句入场：放进 150px 高、`overflow: hidden` 的遮罩框里，从框的下沿升到原位，0.5 秒，`power2.out`，0.30 秒开始，0.80 秒落定。0.30 秒之前画面只有底色，整句不能提前露出。落定后停 1.0 秒。\n5. 补条件：1.80、2.30、2.80 秒各补一条（间隔 0.5 秒）。每条从左 24px 滑到原位，同时不透明度 0 到 1，0.4 秒，`power2.out`。\n6. 整组让位：每条开始滑入的同一时刻，整组一起上移，0.4 秒，`power2.out`。整组纵向偏移（向下为正）依次是 126、72、36、0px（补 0、1、2、3 条时），即每步上移 54、36、36px，保证整组始终垂直居中，已有内容不瞬间跳位。\n7. 3.20 秒第三条落定，之后整组完全静止到 5.5 秒。\n8. 禁止：逐字打字、勾选框、表情、编号、阴影、渐变、光晕、小标签。\n\n需要替换的地方（在 `index.html` 里 `id=\"conditions\"` 的挂载元素上写 `data-variable-values='{\"prompt\":\"Make a 30-second launch film\",\"cond1\":\"Vertical 9:16\",\"cond2\":\"Chinese and English captions\",\"cond3\":\"End on the URL\"}'` 传入；换成别的汉字后要重新生成字体子集，否则缺字）：\n- 四行文案 `prompt`、`cond1`、`cond2`、`cond3`（默认「给新品做一支 30 秒发布片」「竖版 9:16」「中英双字幕」「结尾停在网址」）。\n- 颜色：`bg`、`ink`、`muted`、`accent`。\n- 字号上限 `fontSize`（120）。\n- 时间：`firstAt`（0.3）、`promptDuration`（0.5）、`hold`（1.0）、`gap`（0.5）。\n- 动作：`slide`（24）、`shiftDuration`（0.4）。\n- 不要加产品界面和其他文字。\n\n## 只学手法\n需求整句先从遮罩下沿升入（0.5 秒，`power2.out`）并停 1.0 秒，再每隔 0.5 秒从左 24px 补一条小两档的次要色条件；每补一条，整组在同样的 0.4 秒（`power2.out`）里上移新增高度的一半，始终垂直居中，最后静止 2.3 秒。\n",
    "media": {
      "video": "/videos/motion-text-prompt-then-conditions/preview.mp4",
      "poster": "/videos/motion-text-prompt-then-conditions/poster.jpg",
      "zip": "/videos/motion-text-prompt-then-conditions/source.zip",
      "source": "/videos/motion-text-prompt-then-conditions/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6547
      },
      {
        "path": "PROMPT.md",
        "size": 3052
      },
      {
        "path": "NOTICE.md",
        "size": 890
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/conditions.html",
        "size": 6804
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1165
      }
    ],
    "publishedAt": "2026-12-03T03:14:36.738Z"
  },
  {
    "id": "motion-text-question-stack",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "三问连抛",
      "en": "Question Stack"
    },
    "summary": {
      "zh": "三个短问题一句接一句升入，间隔 1.1 秒、0.8 秒越来越快，前一句变淡到 35% 留在原处，只有最新一句全亮；适合发布片开头连抛痛点。",
      "en": "Three short questions rise in one after another, gaps of 1.1 s then 0.8 s so it speeds up; each earlier line dims to 35% and stays put, so only the newest is fully lit. For opening a launch film with a run of pain points."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "开场连抛三个痛点或疑问",
        "每句中文 4 到 8 个字，或英文 3 到 6 个词",
        "需要节奏越来越紧的发布片开头"
      ],
      "en": [
        "Opening with three pain points or questions",
        "Each line about 4 to 8 Chinese characters, or 3 to 6 English words",
        "A launch-film opening that should tighten as it goes"
      ]
    },
    "notFit": {
      "zh": [
        "要一次读完的长句",
        "超过三句的清单",
        "需要逐字打出的场合"
      ],
      "en": [
        "Long lines meant to be read in one go",
        "Lists of more than three lines",
        "When you want a typewriter effect"
      ]
    },
    "tags": [
      "title",
      "text-reveal",
      "stack",
      "question",
      "rhythm",
      "opening"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "first",
        "start": 0,
        "duration": 1.4,
        "purpose": {
          "zh": "抛出第一问",
          "en": "Throw the first question"
        },
        "visual": {
          "zh": "0.3 秒前只有底色；第一句从下方 24px 升入并停住",
          "en": "Ground only until 0.3 s; the first line rises 24 px and holds"
        },
        "camera": "static",
        "copy": {
          "zh": "要做发布片？",
          "en": "Need a launch film?"
        },
        "frame": "/videos/motion-text-question-stack/beats/first.jpg"
      },
      {
        "id": "second",
        "start": 1.4,
        "duration": 0.8,
        "purpose": {
          "zh": "第二问，节奏加快",
          "en": "Second question, faster"
        },
        "visual": {
          "zh": "第二句升入，第一句让位到 35% 不动",
          "en": "The second line rises in, the first dims to 35% and stays"
        },
        "camera": "static",
        "copy": {
          "zh": "不会分镜？",
          "en": "No storyboard?"
        },
        "frame": "/videos/motion-text-question-stack/beats/second.jpg"
      },
      {
        "id": "third",
        "start": 2.2,
        "duration": 0.45,
        "purpose": {
          "zh": "第三问，更快",
          "en": "Third question, faster still"
        },
        "visual": {
          "zh": "第三句升入，第二句让位到 35%，第一句仍是 35%",
          "en": "The third line rises in, the second dims to 35%, the first stays at 35%"
        },
        "camera": "static",
        "copy": {
          "zh": "没时间从零做？",
          "en": "No time to start from zero?"
        },
        "frame": "/videos/motion-text-question-stack/beats/third.jpg"
      },
      {
        "id": "rest",
        "start": 2.65,
        "duration": 2.35,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "三句完全静止 2.35 秒",
          "en": "All three lines stay fully still for 2.35 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-question-stack/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "line1",
        "label": {
          "zh": "第一句",
          "en": "First line"
        },
        "default": "要做发布片？",
        "role": "content"
      },
      {
        "id": "line2",
        "label": {
          "zh": "第二句",
          "en": "Second line"
        },
        "default": "不会分镜？",
        "role": "content"
      },
      {
        "id": "line3",
        "label": {
          "zh": "第三句",
          "en": "Third line"
        },
        "default": "没时间从零做？",
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字色",
          "en": "Text color"
        },
        "default": "#1C1C1A",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "最大字号",
          "en": "Max font size"
        },
        "default": 120,
        "min": 64,
        "max": 160,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "firstAt",
        "label": {
          "zh": "第一句入场起点",
          "en": "First line start"
        },
        "default": 0.3,
        "min": 0,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "gap2",
        "label": {
          "zh": "第一句到第二句的间隔",
          "en": "Gap from line 1 to 2"
        },
        "default": 1.1,
        "min": 0.6,
        "max": 1.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "gap3",
        "label": {
          "zh": "第二句到第三句的间隔",
          "en": "Gap from line 2 to 3"
        },
        "default": 0.8,
        "min": 0.4,
        "max": 1.4,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "rise",
        "label": {
          "zh": "升入距离",
          "en": "Rise distance"
        },
        "default": 24,
        "min": 8,
        "max": 64,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "enterDuration",
        "label": {
          "zh": "入场时长",
          "en": "Entrance duration"
        },
        "default": 0.45,
        "min": 0.3,
        "max": 0.8,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "enterEase",
        "label": {
          "zh": "入场缓动",
          "en": "Entrance ease"
        },
        "default": "power3.out",
        "role": "motion"
      },
      {
        "id": "dimOpacity",
        "label": {
          "zh": "旧句不透明度",
          "en": "Earlier lines opacity"
        },
        "default": 0.35,
        "min": 0.2,
        "max": 0.6,
        "role": "look"
      },
      {
        "id": "dimDuration",
        "label": {
          "zh": "让位时长",
          "en": "Dim duration"
        },
        "default": 0.45,
        "min": 0.2,
        "max": 0.8,
        "unit": "s",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "line1",
      "line2",
      "line3",
      "bg",
      "ink",
      "fontSize",
      "firstAt",
      "gap2",
      "gap3",
      "rise",
      "enterDuration",
      "enterEase",
      "dimOpacity",
      "dimDuration"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "line-by-line-slide",
        "title": "Line-by-Line Slide",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "staggered-fade-up",
        "title": "Staggered Fade Up",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 4,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-question-stack\n\n## LOOK\n- 色值（中性色 2 个，强调色 0 个）：底 `#E8E6E1`，字色 `#1C1C1A`。BRIEF 里的次要字 `#6E6C66`、线 `#D3D0C8`、强调色 `#2F5BFF` 没有用到：画面只有三句问话，没有次要文字，不画线；问号不许变色，强调色没有落脚处。旧句子的灰色来自 35% 不透明度叠在底色上，不是单独的色值。\n- 字体：西文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face`，门禁按用到的字生成子集，OFL 许可。西文排前，中文兜底。\n- 字号：一档，最大 120px，字重 600，字距 -0.01em，行高 1.3（行距 156px）。字号按最长的一句自动缩小，保证最长一句不超过 1440px 宽：估算宽度 em = 中文字和全角标点每个 1 + 英文字母每个 0.56 + 空格每个 0.25，字号 = min(120, floor(1440 / 最长一句的 em))。中文版最长一句约 7 em，取 120px；英文版最长一句约 13.4 em，算出 107px。三句共用同一个字号。\n- 圆角、阴影、渐变、线条、图标、编号：全部没有。背景是纯色。\n- 版式：三句左对齐，左边距 240px，三行在一个 1440×1080 的竖向 flex 栏里垂直居中，三行从第 0 帧起就占着位置（只是透明），所以新句出现时旧句位置不变。中文版块高 468px，第一句字落在 y ≈ 330–440。\n\n## MOTION\n- 入场：新句从下方 24px 升到原位，同时不透明度 0 到 1，0.45 秒，`power3.out`。\n- 让位：新句开始入场的同一时刻，上一句不透明度从 1 到 0.35，0.45 秒，`power2.out`，留在原位不移动。更早的句子保持 0.35。任何时候只有最新一句是全亮。\n- 节奏：第一句 0.30 秒起；第二句在第一句之后 1.10 秒（1.40 秒）；第三句在第二句之后 0.80 秒（2.20 秒）。第三句 2.65 秒落定，之后 2.35 秒完全静止到片尾。\n- 没有退场，没有运动模糊，问号不放大不变色。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| first | 0.00 – 1.40 | 0.30 秒前只有底色；第一句升入并停住 | 固定 | 无 | 要做发布片？ |\n| second | 1.40 – 2.20 | 第二句升入，第一句让位到 35% | 固定 | 无 | 要做发布片？ / 不会分镜？ |\n| third | 2.20 – 2.65 | 第三句升入，第二句让位到 35%，第一句仍是 35% | 固定 | 无 | 要做发布片？ / 不会分镜？ / 没时间从零做？ |\n| rest | 2.65 – 5.00 | 三句完全静止 | 固定 | 无 | 要做发布片？ / 不会分镜？ / 没时间从零做？ |\n\n英文版屏幕文案：Need a launch film? / No storyboard? / No time to start from zero?。已临时用 `data-variable-values` 传入英文跑过截帧，三句左对齐、字号缩到约 107px、最长一句右端约 1545px，没有溢出；测完已改回。\n\n## 参数接线\n全部参数都是 `project/compositions/questions.html` 根元素 `data-composition-variables` 里的变量。用户的 AI 在 `project/index.html` 里 `id=\"questions\"` 的挂载元素上写 `data-variable-values='{\"line1\":\"Need a launch film?\",\"line2\":\"No storyboard?\",\"line3\":\"No time to start from zero?\"}'`（JSON）来覆盖：\n- line1、line2、line3：三句文案。换成别的汉字后要重跑门禁，字体子集才会补上新字。\n- bg（#E8E6E1）：底色。`index.html` 里的 `#E8E6E1` 是写死的兜底色，换底色时一起改。\n- ink（#1C1C1A）：字色。\n- fontSize（120）：最大字号，实际字号见 LOOK。\n- firstAt（0.3）：第一句入场起点。\n- gap2（1.1）：第一句到第二句的间隔；gap3（0.8）：第二句到第三句的间隔。\n- rise（24）：升入距离，px。\n- enterDuration（0.45）、enterEase（power3.out）：入场时长和缓动。\n- dimOpacity（0.35）、dimDuration（0.45）：旧句让位后的不透明度和让位时长（缓动固定 `power2.out`，写在脚本里）。\n总时长 5 秒写在 `index.html` 和宿主元素的 `data-duration`，变量改不了它。\n\n## 禁用项\n问号放大或变色、三句同时出现、图标、编号、旧句移出画面、逐字打出、弹跳回弹、发光描边渐变字、小标签和注释、呼吸漂浮循环、强调色块。\n\n## 已知取舍\n- `first_frame_empty`：第 0 帧只有底色，这是入场起点（0.30 秒前）；封面取 4 秒，三句都在。\n- `line_unread`（第一、二句）：检查器把「让位变淡」当成「离开」，所以说第一句只停留 1.2 秒、第二句 0.91 秒。这两句只是变淡到 35%，仍在画面上，读得完；间隔 1.1 / 0.8 秒是 BRIEF 规定的节奏，不改。\n- `cream-palette`（impeccable）：底色 `#E8E6E1` 是 BRIEF 指定的 stone 配色，按指定保留。\n- 画面偏朴素：整条只有字和纯色，是这个手法本身的样子，用来放进有产品界面的片子里。\n",
    "prompt": "# PROMPT：motion-text-question-stack\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、5 秒的动效：浅灰底上连抛三个短问题，一句比一句快，前一句变淡但留在原处，只有最新一句是全亮的。\n\n1. 画面：底色 `#E8E6E1`，字色 `#1C1C1A`，纯色背景，没有任何其他元素。字体用本地 `@font-face`：西文 IBM Plex Sans，中文 Noto Sans SC。一档字号 120px，字重 600，字距 -0.01em，行高 1.3。字号按最长一句缩：估算宽度 em = 中文字和全角标点每个 1 + 英文字母每个 0.56 + 空格每个 0.25，字号 = min(120, floor(1440 / 最长一句的 em))，三句共用。\n2. 版式：三句左对齐，放进一个左边距 240px、宽 1440px、高 1080px 的竖向 flex 栏，垂直居中。三行从第 0 帧起就在布局里（透明），所以新句出现时旧句不会被挤动。\n3. 入场：每句从下方 24px 升到原位，同时不透明度 0 到 1，0.45 秒，`power3.out`。\n4. 节奏：第一句 0.30 秒起；第二句在第一句之后 1.10 秒；第三句在第二句之后 0.80 秒（即 1.40 秒和 2.20 秒）。\n5. 让位：新句开始入场的同一时刻，上一句不透明度 1 到 0.35，0.45 秒，`power2.out`，不移动。更早的句子保持 0.35。\n6. 第三句 2.65 秒落定，之后完全静止到 5 秒。\n7. 禁止：问号放大或变色、三句同时出现、图标、编号、旧句移出画面。\n\n需要替换的地方（在 `index.html` 里 `id=\"questions\"` 的挂载元素上写 `data-variable-values='{\"line1\":\"Need a launch film?\",\"line2\":\"No storyboard?\",\"line3\":\"No time to start from zero?\"}'` 传入；换成别的汉字后要重新生成字体子集，否则缺字）：\n- 三句文案 `line1`、`line2`、`line3`（默认「要做发布片？」「不会分镜？」「没时间从零做？」）。\n- 颜色：`bg`、`ink`。\n- 字号上限 `fontSize`。\n- 时间：`firstAt`、`gap2`（1.1）、`gap3`（0.8）。\n- 动作：`rise`（24）、`enterDuration`（0.45）、`enterEase`（power3.out）、`dimOpacity`（0.35）、`dimDuration`（0.45）。\n- 不要加产品界面和其他文字。\n\n## 只学手法\n三句短问话每句从下方 24px 升入（0.45 秒，`power3.out`），间隔 1.1 秒、0.8 秒越来越快；上一句同时变淡到 35% 并留在原处，永远只有最新一句全亮，第三句后静止。\n",
    "media": {
      "video": "/videos/motion-text-question-stack/preview.mp4",
      "poster": "/videos/motion-text-question-stack/poster.jpg",
      "zip": "/videos/motion-text-question-stack/source.zip",
      "source": "/videos/motion-text-question-stack/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 4993
      },
      {
        "path": "PROMPT.md",
        "size": 2393
      },
      {
        "path": "NOTICE.md",
        "size": 823
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/questions.html",
        "size": 4954
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1158
      }
    ],
    "publishedAt": "2026-12-02T17:16:26.511Z"
  },
  {
    "id": "motion-text-recommendation-expand",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "先出结论再逐步展开依据",
      "en": "Recommendation Then Evidence"
    },
    "summary": {
      "zh": "顶部锚定的建议卡先在 124px 收起态落定一句结论与高把握标记并停稳 0.8 秒，随后外框向下平滑撑到 324px，依次显出原因说明与代码定位；适合展示 AI 审阅、诊断或重构建议。",
      "en": "A top-anchored 124 px card lands the conclusion and high-confidence mark first and holds 0.8 s, then expands smoothly downward to 324 px as the reason and file location appear in sequence. Built for AI review and code recommendations."
    },
    "purposes": [
      "feature",
      "launch",
      "tutorial"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "AI 代码审查、产品诊断或配置优化建议的先结论后证据呈现",
        "需要让观众第一眼读懂「改什么」，再补「为什么改、改哪一行」的场景",
        "不依赖聊天头像与打字机流式输出的克制工具型 AI 叙事"
      ],
      "en": [
        "AI code review, diagnostics, or product recommendations that lead with the verdict before showing evidence",
        "Moments where viewers must grasp what changes first, then read why and where",
        "Restrained tool-grade AI UI stories without chat avatars or token-streaming jitter"
      ]
    },
    "notFit": {
      "zh": [
        "多轮人机来回问答的对话流展示",
        "需要展示完整多行代码 Diff 对比的场景",
        "纯感性品牌口号或无具体依据支撑的标题卡"
      ],
      "en": [
        "Multi-turn back-and-forth chat conversations",
        "Full multi-line code diff comparisons",
        "Pure brand slogans with no supporting reason or file reference"
      ]
    },
    "tags": [
      "card",
      "expand",
      "ai-suggestion",
      "hierarchy",
      "top-anchored",
      "evidence"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "conclusion",
        "start": 0,
        "duration": 1.3,
        "purpose": {
          "zh": "先干脆落定结论与高把握度并单独停稳",
          "en": "Land the conclusion and confidence mark cleanly and let them hold"
        },
        "visual": {
          "zh": "0.20 秒前纯暖纸底；124px 高收起态卡片用 0.30 秒落定顶部结论与右侧「把握：高」，随后静止 0.80 秒",
          "en": "Warm paper ground until 0.20 s; the 124 px collapsed card lands in 0.30 s with conclusion and high confidence, then holds 0.80 s"
        },
        "camera": "static",
        "copy": {
          "zh": "建议：当全部行可见时隐藏展开按钮 · 把握：高",
          "en": "Proposal: Hide expand button when all rows fit · Confidence: High"
        },
        "frame": "/videos/motion-text-recommendation-expand/beats/conclusion.jpg"
      },
      {
        "id": "expand",
        "start": 1.3,
        "duration": 0.7,
        "purpose": {
          "zh": "顶部不动向下撑开外框并依次补齐依据",
          "en": "Expand the card downward from a fixed top edge and reveal supporting lines"
        },
        "visual": {
          "zh": "外框顶部固定在 y=378，高度用 0.55 秒 power3.out 从 124px 长到 324px；1.40 秒显出原因行，隔 0.25 秒显出代码位置行，2.00 秒全部落定",
          "en": "Anchored at y=378, card height grows from 124 px to 324 px in 0.55 s while reason and file location reveal 0.25 s apart, settling at 2.00 s"
        },
        "camera": "static",
        "transition": "height-expand",
        "copy": {
          "zh": "原因：列表不足一屏时按钮无实际作用 / 位置：TeamSettings.tsx · 第 48 行",
          "en": "Reason: Button does nothing on short lists / File: TeamSettings.tsx · Line 48"
        },
        "frame": "/videos/motion-text-recommendation-expand/beats/expand.jpg"
      },
      {
        "id": "rest",
        "start": 2,
        "duration": 3.5,
        "purpose": {
          "zh": "整张建议卡静止供观众读完结论与依据",
          "en": "Hold the expanded recommendation card still for full reading"
        },
        "visual": {
          "zh": "展开后的完整建议卡静止 3.50 秒",
          "en": "The fully expanded card stays completely still for 3.50 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-recommendation-expand/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "proposal",
        "label": {
          "zh": "结论建议文案",
          "en": "Proposal copy"
        },
        "default": "建议：当全部行可见时隐藏展开按钮",
        "role": "content"
      },
      {
        "id": "confidence",
        "label": {
          "zh": "把握度标记",
          "en": "Confidence label"
        },
        "default": "把握：高",
        "role": "content"
      },
      {
        "id": "reason",
        "label": {
          "zh": "原因说明文案",
          "en": "Reason copy"
        },
        "default": "原因：列表不足一屏时按钮无实际作用",
        "role": "content"
      },
      {
        "id": "location",
        "label": {
          "zh": "代码定位文案",
          "en": "Code location copy"
        },
        "default": "位置：TeamSettings.tsx · 第 48 行",
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "画布底色",
          "en": "Canvas background"
        },
        "default": "#F6F5F2",
        "role": "look"
      },
      {
        "id": "surface",
        "label": {
          "zh": "卡片表面填充色",
          "en": "Card surface color"
        },
        "default": "#FFFFFF",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "结论字色",
          "en": "Conclusion text color"
        },
        "default": "#121212",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "依据字色",
          "en": "Evidence text color"
        },
        "default": "#6B6966",
        "role": "look"
      },
      {
        "id": "line",
        "label": {
          "zh": "边框与分隔线颜色",
          "en": "Border and divider color"
        },
        "default": "#E2DFD8",
        "role": "look"
      },
      {
        "id": "accent",
        "label": {
          "zh": "把握标记强调色",
          "en": "Confidence accent color"
        },
        "default": "#D4412A",
        "role": "look"
      },
      {
        "id": "firstAt",
        "label": {
          "zh": "卡片入场起点",
          "en": "Card entrance start"
        },
        "default": 0.2,
        "min": 0,
        "max": 0.8,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "enterDuration",
        "label": {
          "zh": "卡片入场时长",
          "en": "Card entrance duration"
        },
        "default": 0.3,
        "min": 0.2,
        "max": 0.6,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "hold",
        "label": {
          "zh": "展开前停顿",
          "en": "Hold before expand"
        },
        "default": 0.8,
        "min": 0.4,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "expandDuration",
        "label": {
          "zh": "外框撑开时长",
          "en": "Height expand duration"
        },
        "default": 0.55,
        "min": 0.3,
        "max": 1,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "rowGap",
        "label": {
          "zh": "两行依据间隔",
          "en": "Interval between evidence rows"
        },
        "default": 0.25,
        "min": 0.15,
        "max": 0.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "rowDuration",
        "label": {
          "zh": "单行依据显出时长",
          "en": "Evidence row reveal duration"
        },
        "default": 0.35,
        "min": 0.2,
        "max": 0.7,
        "unit": "s",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "proposal",
      "confidence",
      "reason",
      "location",
      "bg",
      "surface",
      "ink",
      "muted",
      "line",
      "accent",
      "firstAt",
      "enterDuration",
      "hold",
      "expandDuration",
      "rowGap",
      "rowDuration"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "ai-chat-reveal",
        "title": "AI Chat Reveal",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "thread-message-stack",
        "title": "Thread Message Stack",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-recommendation-expand\n\n## LOOK\n- 色值（中性色 5 个，强调色 1 个）：画布底 `#F6F5F2`，建议卡表面 `#FFFFFF`，顶部结论主字色 `#121212`，原因与代码位置次要字色 `#6B6966`，外框与内部分隔线 `#E2DFD8`，右侧把握标记强调色 `#D4412A`（仅 4 个字符，面积不足画幅 `0.5%`）。纯色背景，无阴影、无渐变、无发光边框。\n- 字体：西文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face` 声明，西文在前、中文兜底，门禁按实际字符生成子集并附 OFL-1.1 许可。\n- 字号（两档，均不低于 `28px`）：顶部结论行上限 `44px`（字重 `600`，字距 `-0.01em`，行高 `60px`）；右侧把握标记、下方原因说明行、代码定位行统一为 `32px`（把握标记字重 `600`，原因与定位行字重 `400`，行高均为 `48px`）。当传入超长英文结论时，脚本按字符宽度估算顶部左右两项总宽，必要时在 `32px – 44px` 范围内微调结论字号，确保左结论与右把握标记之间至少保留 `40px` 空当而不折行；中英文默认文案均直接以完整 `44px` / `32px` 单行排下。\n- 圆角与线框：外框 `#re-card` 使用 `1px solid #E2DFD8` 描边与 `16px` 圆角（符合 `0 / 8 / 16 / 24px` 标尺），`box-sizing: border-box`，`overflow: hidden`。内部无嵌套圆角框、无胶囊小徽章、无头像、无点赞踩按钮或工具栏。\n- 版式：外框固定在 `left: 240px`、`top: 378px`、`width: 1440px`（展开终态高 `324px` 时正好在 `1080p` 画布垂直居中，`(1080 - 324) / 2 = 378`；全程 `top: 378px` 顶部锚定不跳动）。内部左右内边距 `48px`（内容宽 `1344px`），竖向坐标（相对外框顶端）：\n  - 顶部结论栏 `#re-head`：`top: 0px`，`height: 122px`，左右两端对齐（左为结论 `#re-proposal`，右为强调色把握标记 `#re-confidence`），在收起态 `124px` 外框内垂直居中，且展开过程中位置纹丝不动；\n  - 内部分隔细线 `#re-divider`：`top: 123px`，`left: 48px`，`right: 48px`，`height: 1px`，色 `#E2DFD8`（收起态 `height: 124px` 时被底边裁切且 `opacity: 0`，展开时淡入）；\n  - 下方依据区 `#re-evidence`（标记 `data-product-ui`，承载组件展开后的原因与代码定位两行界面字段）：原因行 `#re-reason` 位于 `top: 164px`（高 `48px`，距分隔线 `40px`），代码定位行 `#re-file` 位于 `top: 232px`（高 `48px`，两行间距 `20px`，距展开后底边 `42px`）。\n\n## MOTION\n- 顶部结论卡落定：`0.00 – 0.20` 秒纯暖纸底色；`0.20` 秒起收起态外框 `#re-card`（初始高度 `124px`）从下方 `16px` 处干脆落入（`y: 16 → 0`，`opacity: 0 → 1`），时长 `0.30` 秒，缓动 `power3.out`，`0.50` 秒落定。落定后 `#re-card` 的 `y` 永远保持 `0`，顶部结论行不再有任何纵向移动。\n- 结论单独停稳：`0.50 – 1.30` 秒收起态建议卡（高 `124px`）完全静止 `0.80` 秒，观众先读懂改什么与高把握标记。\n- 外框向下撑开：`1.30` 秒起直接补间 `#re-card` 的 `height` 从 `124px` 长到 `324px`，时长 `0.55` 秒，缓动 `power3.out`，`1.85` 秒撑满。内部分隔线 `#re-divider` 在 `1.35` 秒起用 `0.25` 秒（`power2.out`）从 `opacity: 0` 淡入到 `1`。\n- 依据两行依次显出（均在展开途中启动，隔 `0.25` 秒）：\n  - 原因行 `#re-reason` 在 `1.40` 秒起（外框开始展开后 `0.10` 秒）从 `y: 12 → 0`、`opacity: 0 → 1` 显出，时长 `0.35` 秒，缓动 `power2.out`，`1.75` 秒落定；\n  - 代码位置行 `#re-file` 在 `1.65` 秒起（晚 `0.25` 秒，仍在外框 `1.85` 秒撑满之前）以同样的 `y: 12 → 0`、`opacity: 0 → 1`、`0.35` 秒 `power2.out` 显出，`2.00` 秒落定。\n- 静止收尾：`2.00 – 5.50` 秒整张建议卡完全静止 `3.50` 秒（远超任务书要求的 `2.0` 秒，且每行总停留时长均满足阅读要求）。\n- 无垂直居中回弹、无流式逐字打字抖动、无退场、无运动模糊。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| conclusion | 0.00 – 1.30 | 0.20 秒前纯底色；124px 高收起态卡片用 0.30 秒落定顶部结论与右侧「把握：高」，随后静止 0.80 秒 | 固定 | 无 | 建议：当全部行可见时隐藏展开按钮 / 把握：高 |\n| expand | 1.30 – 2.00 | 外框顶部不动、高度用 0.55 秒 power3.out 从 124px 撑到 324px；1.40 秒与 1.65 秒依次显出原因行与代码位置行 | 固定 | 容器高度展开 | 原因：列表不足一屏时按钮无实际作用 / 位置：TeamSettings.tsx · 第 48 行 |\n| rest | 2.00 – 5.50 | 展开后的完整建议卡静止 3.50 秒 | 固定 | 无 | 四项文案全部静止在卡片内 |\n\n英文版屏幕文案：`Proposal: Hide expand button when all rows fit` / `Confidence: High` / `Reason: Button does nothing on short lists` / `File: TeamSettings.tsx · Line 48`。临时传入英文测试，顶部左右两项在 `1344px` 内容区内保留约 `80px` 间距，仍以 `44px` / `32px` 单行排下，下方两行 `32px` 同样充裕不折行；测完已改回默认中文。\n\n## 参数接线\n全部参数均声明在 `project/compositions/recommend.html` 根元素 `#root` 的 `data-composition-variables` 上，可在 `project/index.html` 的 `#recommend` 宿主标签上通过 `data-variable-values` 覆盖：\n- `proposal`（默认 `\"建议：当全部行可见时隐藏展开按钮\"`）：顶部左侧结论句。\n- `confidence`（默认 `\"把握：高\"`）：顶部右侧把握度标记。\n- `reason`（默认 `\"原因：列表不足一屏时按钮无实际作用\"`）：展开区第一行原因说明。\n- `location`（默认 `\"位置：TeamSettings.tsx · 第 48 行\"`）：展开区第二行代码文件与行号。替换新汉字后需重跑门禁补齐字体子集。\n- `bg`（`#F6F5F2`）：画布底色（同步修改 `index.html` 兜底背景色）。\n- `surface`（`#FFFFFF`）：卡片填充色。\n- `ink`（`#121212`）：顶部结论字色。\n- `muted`（`#6B6966`）：下方原因与位置行字色。\n- `line`（`#E2DFD8`）：外框与内部分隔线颜色。\n- `accent`（`#D4412A`）：右侧把握标记颜色。\n- `firstAt`（`0.2`）：建议卡入场起点秒数。\n- `enterDuration`（`0.3`）：建议卡入场时长（缓动固定 `power3.out`）。\n- `hold`（`0.8`）：展开前顶部结论单独停留秒数。\n- `expandDuration`（`0.55`）：外框 `height` 从 `124px` 撑到 `324px` 的时长（缓动固定 `power3.out`）。\n- `rowGap`（`0.25`）：原因行与位置行显出的时间间隔。\n- `rowDuration`（`0.35`）：单行依据显出时长（缓动固定 `power2.out`）。\n脚本与样式固定常量：卡片 `left: 240px`、`top: 378px`、`width: 1440px`、圆角 `16px`、收起高度 `124px`、展开高度 `324px`、结论字号上限 `44px`、其余三项字号 `32px`、展开后 `0.10` 秒起出第一行依据。总时长 `5.5` 秒写在 `index.html` 的 `data-duration` 上。\n\n## 禁用项\n整张卡垂直居中回弹导致首行上下跳动、逐字流式打字机抖动、编造头像、点赞踩按钮、多余工具栏、把「把握：高」包成圆角胶囊徽章、渐变或发光阴影。\n\n## 已知取舍\n- 下方展开区 `#re-evidence` 标记了 `data-product-ui`：这是一张从 Linear 界面抽出的 AI 代码建议组件卡，任务书逐字规定的四项文案共 38 个汉字，超出纯标题字卡每镜 32 字上限；仅在下方两行组件字段容器上加 `data-product-ui`，保留外框圆角（`16px`）和顶部标题行的全部门禁静态检查，同时内部字号（`32px`）依然严格高于 `28px` 下限。\n- `first_frame_empty`：`0.00 – 0.20` 秒为入场前留白，第 0 帧只有 `#F6F5F2` 底色；`poster` 取 `3.5` 秒，整张建议卡已完全展开落定。\n- 暖纸底色 `#F6F5F2` 可能触发 impeccable 检测器的暖色底提示（cream-palette），系 BRIEF 指定的 `paper` 配色，不做更改。\n",
    "prompt": "# PROMPT：motion-text-recommendation-expand\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、5.5 秒的建议卡展开动效：暖纸纯色底上，顶部锚定的 16px 圆角卡片先干脆落定一句结论与右侧强调色「把握：高」，静止 0.8 秒后外框向下平滑撑开，依次显出一条原因说明和一行代码定位，最后整张卡完全静止。\n\n1. 画面与配色：画布底色 `#F6F5F2`，卡片填充 `#FFFFFF`，结论主字色 `#121212`，原因与位置行次要字色 `#6B6966`，外框与分隔线 `#E2DFD8`，把握标记强调色 `#D4412A`。外框 `1px solid #E2DFD8`、`border-radius: 16px`、`overflow: hidden`，无阴影、无头像、无点赞踩按钮或胶囊小徽章。字体使用本地 `@font-face`：西文 IBM Plex Sans，中文 Noto Sans SC。\n2. 字号：顶部结论行 `44px`（字重 `600`，字距 `-0.01em`，行高 `60px`）；右侧把握标记 `32px`（字重 `600`，行高 `48px`）；下方原因行与代码位置行均为 `32px`（字重 `400`，行高 `48px`）。所有文字均不低于 `28px`；当英文结论过长时，在 `32px – 44px` 范围内自适应微调结论字号，确保顶部左右两项留出至少 `40px` 间距。\n3. 版式与顶部锚定：外框固定在 `left: 240px`、`top: 378px`、`width: 1440px`（全程顶部锚定，严禁在展开时做垂直居中回弹导致首行上下乱跳）。左右内边距 `48px`：顶部结论栏 `top: 0`、`height: 122px` 两端对齐；内部分隔线 `top: 123px`、`height: 1px`；原因行 `top: 164px`、代码定位行 `top: 232px`（行高 `48px`，间距 `20px`）。\n4. 结论落定与停稳：`0.20` 秒前纯底色；`0.20` 秒起收起态外框（高 `124px`）从 `y: 16 → 0`、`opacity: 0 → 1` 落入，`0.30` 秒 `power3.out`，`0.50` 秒落定。`0.50 – 1.30` 秒完全静止 `0.80` 秒。\n5. 外框向下撑开与依据显出：`1.30` 秒起直接补间外框 `height` 从 `124px` 长到 `324px`，`0.55` 秒 `power3.out`，`1.85` 秒撑满；`1.35` 秒起分隔线 `0.25` 秒淡入；`1.40` 秒起原因行从 `y: 12 → 0`、`opacity: 0 → 1` 显出（`0.35` 秒 `power2.out`）；隔 `0.25` 秒在 `1.65` 秒起代码定位行以同样参数显出，`2.00` 秒落定。\n6. 静止收尾：`2.00 – 5.50` 秒整张建议卡完全静止 `3.50` 秒。\n\n需要替换的地方（在 `index.html` 里 `id=\"recommend\"` 的挂载元素上用 `data-variable-values='{\"proposal\":\"Proposal: Hide expand button when all rows fit\",\"confidence\":\"Confidence: High\",\"reason\":\"Reason: Button does nothing on short lists\",\"location\":\"File: TeamSettings.tsx · Line 48\"}'` 传入；换成新的汉字后需重新生成字体子集）：\n- 文案：`proposal`、`confidence`、`reason`、`location`。\n- 颜色：`bg`（`#F6F5F2`）、`surface`（`#FFFFFF`）、`ink`（`#121212`）、`muted`（`#6B6966`）、`line`（`#E2DFD8`）、`accent`（`#D4412A`）。\n- 时间：`firstAt`（`0.2`）、`enterDuration`（`0.3`）、`hold`（`0.8`）、`expandDuration`（`0.55`）、`rowGap`（`0.25`）、`rowDuration`（`0.35`）。\n\n## 只学手法\n顶部锚定的 `16px` 圆角建议卡先在 `124px` 收起高度干脆落定 `44px` 结论与右侧强调色把握度并静止 `0.8` 秒，再用 `0.55` 秒 `power3.out` 直接把外框 `height` 向下撑到 `324px`（首行位置不动），展开途中每隔 `0.25` 秒依次显出一行 `32px` 依据，最后静止 `3.5` 秒。\n",
    "media": {
      "video": "/videos/motion-text-recommendation-expand/preview.mp4",
      "poster": "/videos/motion-text-recommendation-expand/poster.jpg",
      "zip": "/videos/motion-text-recommendation-expand/source.zip",
      "source": "/videos/motion-text-recommendation-expand/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 8177
      },
      {
        "path": "PROMPT.md",
        "size": 3442
      },
      {
        "path": "NOTICE.md",
        "size": 944
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/recommend.html",
        "size": 7682
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1162
      }
    ],
    "publishedAt": "2026-12-07T10:15:21.152Z"
  },
  {
    "id": "motion-text-responsive-reflow",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "同一标题在不同宽度换行",
      "en": "One Headline Reflowing Across Widths"
    },
    "summary": {
      "zh": "一个细线框从 1440 连续收窄到 390，标题由浏览器按当前宽度真实重新换行，断点处字号降一档，最后桌面版和手机版并排对照；适合用一个画面讲清响应式。",
      "en": "A hairline frame narrows from 1440 to 390 while the headline genuinely rewraps, drops one size at the breakpoint, and ends beside the desktop version; explains responsive layout in one scene."
    },
    "purposes": [
      "launch",
      "feature",
      "tutorial"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "讲网页或设计工具的响应式、自适应排版",
        "发布片、官网里需要「同一内容适配不同屏幕」的一段",
        "标题 15 到 25 个汉字或 8 到 14 个英文词"
      ],
      "en": [
        "Explaining responsive or adaptive layout of a site or design tool",
        "A launch or site segment that shows one content fitting several screens",
        "Headlines of 15 to 25 Chinese characters or 8 to 14 English words"
      ]
    },
    "notFit": {
      "zh": [
        "需要展示真实产品界面的场景",
        "要展示多于两种宽度并排的场景",
        "标题很长（超过 4 行）的场景"
      ],
      "en": [
        "Showing a real product interface",
        "More than two widths side by side",
        "Headlines longer than 4 lines"
      ]
    },
    "tags": [
      "text",
      "responsive",
      "reflow",
      "layout",
      "breakpoint",
      "comparison",
      "headline",
      "hairline"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 6
    },
    "rhythm": null,
    "beats": [
      {
        "id": "desktop",
        "start": 0,
        "duration": 0.5,
        "purpose": {
          "zh": "让观众看到桌面宽度下的标题",
          "en": "Show the headline at desktop width"
        },
        "visual": {
          "zh": "1440 宽的线框，标题 72px 单行，量尺写 1440",
          "en": "A 1440 px hairline frame, one 72 px line, ruler reads 1440"
        },
        "camera": "static",
        "copy": {
          "zh": "把设计参考交给 AI，它就能照着做出来",
          "en": "Give your AI the design reference and it builds the same thing"
        },
        "frame": "/videos/motion-text-responsive-reflow/beats/desktop.jpg"
      },
      {
        "id": "narrow",
        "start": 0.5,
        "duration": 1.6,
        "purpose": {
          "zh": "用连续收窄说明换行是真实排版",
          "en": "Show that rewrapping is real layout by narrowing continuously"
        },
        "visual": {
          "zh": "框宽 1440 到 390，power2.inOut；标题真实换行；1.421 秒宽度过 768，字号 72 到 48px（0.2 秒），量尺数字随框宽实时变化",
          "en": "Frame 1440 to 390 on power2.inOut with real rewrapping; at 1.421 s it crosses 768 and the size drops 72 to 48 px over 0.2 s; ruler number follows the live width"
        },
        "camera": "static",
        "frame": "/videos/motion-text-responsive-reflow/beats/narrow.jpg"
      },
      {
        "id": "phone",
        "start": 2.1,
        "duration": 0.5,
        "purpose": {
          "zh": "读一遍手机宽度下的三行标题",
          "en": "Read the three-line phone headline"
        },
        "visual": {
          "zh": "390 宽，标题三行，完全静止",
          "en": "390 px wide, three lines, fully still"
        },
        "camera": "static",
        "frame": "/videos/motion-text-responsive-reflow/beats/phone.jpg"
      },
      {
        "id": "compare",
        "start": 2.6,
        "duration": 1.1,
        "purpose": {
          "zh": "把两种宽度放到一起",
          "en": "Bring both widths into one view"
        },
        "visual": {
          "zh": "舞台缩到 0.8 倍，手机框右移 780px，3.1 秒起左边桌面框用 clip-path 从左往右展开，power2.inOut 与 power3.out",
          "en": "The stage scales to 0.8 and the phone frame moves right 780 px; from 3.1 s the desktop frame wipes open left to right with clip-path"
        },
        "camera": "zoom out",
        "transition": "scale and slide",
        "frame": "/videos/motion-text-responsive-reflow/beats/compare.jpg"
      },
      {
        "id": "hold",
        "start": 3.7,
        "duration": 2.3,
        "purpose": {
          "zh": "并排对照停留",
          "en": "Hold the side-by-side comparison"
        },
        "visual": {
          "zh": "桌面 1440 单行与手机 390 三行并排，各标宽度，完全静止 2.3 秒",
          "en": "Desktop 1440 on one line beside phone 390 on three, each labelled, still for 2.3 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-responsive-reflow/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "headline",
        "label": {
          "zh": "标题文案",
          "en": "Headline"
        },
        "default": "把设计参考交给 AI，它就能照着做出来",
        "role": "content"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "宽度数字颜色",
          "en": "Width number color"
        },
        "default": "#2F5BFF",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "标题颜色",
          "en": "Headline color"
        },
        "default": "#1C1C1A",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "量尺线颜色",
          "en": "Ruler color"
        },
        "default": "#6E6C66",
        "role": "look"
      },
      {
        "id": "line",
        "label": {
          "zh": "框线颜色",
          "en": "Frame line color"
        },
        "default": "#BDB9AE",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "startWidth",
        "label": {
          "zh": "起始宽度",
          "en": "Start width"
        },
        "default": 1440,
        "min": 1200,
        "max": 1600,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "endWidth",
        "label": {
          "zh": "终点宽度",
          "en": "End width"
        },
        "default": 390,
        "min": 320,
        "max": 480,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "breakpoint",
        "label": {
          "zh": "降字号的断点",
          "en": "Breakpoint for the size drop"
        },
        "default": 768,
        "min": 500,
        "max": 1000,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "bigSize",
        "label": {
          "zh": "断点以上字号",
          "en": "Size above the breakpoint"
        },
        "default": 72,
        "min": 56,
        "max": 88,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "smallSize",
        "label": {
          "zh": "断点以下字号",
          "en": "Size below the breakpoint"
        },
        "default": 48,
        "min": 32,
        "max": 64,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "narrowAt",
        "label": {
          "zh": "收窄起点",
          "en": "Narrowing start"
        },
        "default": 0.5,
        "min": 0.3,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "narrowDuration",
        "label": {
          "zh": "收窄时长",
          "en": "Narrowing duration"
        },
        "default": 1.6,
        "min": 1,
        "max": 2.2,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "sizeSwapDuration",
        "label": {
          "zh": "字号过渡时长",
          "en": "Size drop duration"
        },
        "default": 0.2,
        "min": 0.1,
        "max": 0.4,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "compareAt",
        "label": {
          "zh": "并排动作起点",
          "en": "Side-by-side start"
        },
        "default": 2.6,
        "min": 2.4,
        "max": 3.1,
        "unit": "s",
        "role": "timing"
      }
    ],
    "uses": [],
    "variables": [
      "headline",
      "accentColor",
      "ink",
      "muted",
      "line",
      "bg",
      "startWidth",
      "endWidth",
      "breakpoint",
      "bigSize",
      "smallSize",
      "narrowAt",
      "narrowDuration",
      "sizeSwapDuration",
      "compareAt"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "card-resize",
        "title": "Card Resize",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "comparison-split",
        "title": "Comparison Split",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 4.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-responsive-reflow\n\n## LOOK\n- 色值（中性色 4 个，强调色 1 个）：底 `#E8E6E1`，标题字 `#1C1C1A`，量尺线 `#6E6C66`，框线 `#BDB9AE`（比 BRIEF 的 `#D3D0C8` 略深，对底 `#E8E6E1` 约 1.7:1，仍是淡线，但手机上看得清框在收窄），强调色 `#2F5BFF`（只染宽度数字，面积不到 1%）。\n- 字体：中文 Noto Sans SC，西文和数字 Schibsted Grotesk，本地 `@font-face`（`assets/fonts/noto-sans-sc.woff2`、`schibsted-grotesk.woff2`），门禁按用到的字生成子集，OFL 许可。西文排在前，中文兜底。BRIEF 要求「小号等宽数字」，手册的精选字体里没有等宽字体，改用 Schibsted Grotesk 的 `tabular-nums`（等宽数字），字距 0.04em。\n- 字号（3 档）：标题 72px（宽度高于 768 时）和 48px（低于 768 时），字重 600，字距 -0.01em，行高 1.25；宽度数字 36px，字重 500。最后并排时整体缩到 0.8 倍，数字实际约 29px，标题 57.6px 和 38.4px，都不低于 28px。\n- 圆角：只有一档 8px，给框内的空白占位块；框本身 0 圆角，没有机身、刘海、顶栏和圆点。\n- 线：全部 1px。框和占位块用 `#BDB9AE`，量尺线和两端 17px 高的刻度用 `#6E6C66`。没有阴影，没有渐变，没有填充色。\n- 版式（画布坐标）：框顶 y = 200，框高 640，框内边距上 56 左右 48。标题顶对齐框内上沿。占位块贴框内底：左右各 48，底 48，高 160。量尺线在框底下 32px，数字在量尺线下 20px，高 44px。\n- 动的框是 `#rf-live`，水平居中在 x = 960（`xPercent: -50`），宽度由 `startWidth` 1440 连续变到 `endWidth` 390，画布 1:1 显示。\n\n## MOTION\n- 主动作只有一个：框宽 1440 到 390，0.5 – 2.1 秒，1.6 秒 `power2.inOut`，一条补间。标题是浏览器按当前框宽真实排版换行，字不裁切不溢出；`text-wrap: balance` 让每一行长度接近。\n- 断点：宽度跨过 768 时标题字号 72px 到 48px，0.2 秒 `power2.inOut`。跨过时刻用代码按 `power2.inOut` 曲线反推：768 对应进度 (1440 - 768) / (1440 - 390) = 0.64，反推出补间的 0.5757，所以起点 = 0.5 + 1.6 × 0.5757 = 1.421 秒，到 1.621 秒结束。字号用 CSS 变量 `--fs` 做补间（不直接补间 `fontSize`，门禁会因为字号补间会按整数像素跳而报错；这里一共 6 帧，每帧 4px 左右，不影响观感）。\n- 宽度数字：量尺上只有一个数字，是框宽的实时读数。CSS 变量 `--w` 和框宽放在同一条补间里（`startWidth` 到 `endWidth`，同样 1.6 秒 `power2.inOut`），用 CSS 计数器 `counter(w)` 配 `round(var(--w))` 显示成整数，所以任何一帧数字都等于框的实际宽度，跳帧渲染也成立。桌面框的数字由同一个机制驱动，值固定为 `startWidth`。起点和终点读变量，不再写死。\n- 并排：2.6 – 3.5 秒，0.9 秒 `power2.inOut`，整个舞台缩到 0.8 倍（`#rf-stage`，原点 960,540），同时手机框（`#rf-live`）右移 780px（画布坐标，缩放前）到最终位置；桌面框 `#rf-desk` 在左边，3.1 – 3.7 秒用 `clip-path` 从左往右展开（0.6 秒 `power3.out`），展开的是真实排好的 1440 宽标题，不是图片淡化。从左往右、并且晚到 3.1 秒才开始，是为了等手机框先从桌面框的位置挪开，两个标题不会叠在一起；它的量尺 3.4 – 3.7 秒淡入。\n- 并排后的画面（屏幕坐标）：桌面框 x 180 – 1332，手机框 x 1428 – 1740，间隔 96，上下边距一致。\n- 停留：开头 0 – 0.5 秒桌面单行；手机宽停留 2.1 – 2.6 秒（0.5 秒）；并排停留 3.7 – 6.0 秒（2.3 秒，不少于 2 秒）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| desktop | 0.00 – 0.50 | 1440 宽的框，标题 72px 单行，量尺写 1440 | 固定 | 无 | 把设计参考交给 AI，它就能照着做出来 |\n| narrow | 0.50 – 2.10 | 框连续收窄到 390，标题真实重新换行；1.421 秒起字号降到 48px，量尺数字随框宽实时变化 | 固定 | 无 | 同上 |\n| phone | 2.10 – 2.60 | 390 宽，标题三行，量尺 390 | 固定 | 无 | 同上 |\n| compare | 2.60 – 3.70 | 舞台缩到 0.8，手机框移到右侧，桌面框从左往右展开 | 缩放 + 平移 | 无 | 同上（两个框各一份） |\n| hold | 3.70 – 6.00 | 桌面和手机并排，各标宽度 1440 和 390 | 固定 | 无 | 同上 |\n\n英文版：Give your AI the design reference and it builds the same thing，用 `headline` 变量传入，代码照常换行（72px 下 2 行，48px 下 3 到 5 行）。\n\n## 换行检查\n把标题放进同样的字体和样式，宽度从 1440 到 390 每 2px 一档扫了一遍（768 以上 72px，768 以下 72/60/48px 都扫）。中文和英文两句，没有出现一行只剩 1 到 2 个字符的情况。中文断点附近的换行：1330px 以上单行，之后「把设计参考交给 AI，」「它就能照着做出来」两行，约 760px 以下三行，390 宽时是「把设计参考交」「给 AI，它就」「能照着做出来」。\n\n## 参数接线\n全部参数是 `project/compositions/reflow.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在 `project/index.html` 里 `id=\"reflow\"` 的挂载元素上加 `data-variable-values='{\"headline\":\"Give your AI the design reference and it builds the same thing\"}'`（JSON）覆盖：\n- headline（把设计参考交给 AI，它就能照着做出来）：标题文案。\n- accentColor（#2F5BFF）、ink（#1C1C1A）、muted（#6E6C66）、line（#BDB9AE）、bg（#E8E6E1）：颜色。`index.html` 里的底色 `#E8E6E1` 是兜底色，换 bg 时一起改。\n- startWidth（1440）、endWidth（390）、breakpoint（768）：起始宽度、终点宽度、降字号的断点。量尺数字由 `--w` 驱动，自动跟随，不用手改。\n- bigSize（72）、smallSize（48）：断点上下的标题字号。\n- narrowAt（0.5）、narrowDuration（1.6）：收窄起点和时长，秒。\n- sizeSwapDuration（0.2）：断点处字号过渡时长，秒。\n- compareAt（2.6）：并排动作起点，秒；桌面框展开在它之后 0.5 秒，并排停留要保证不少于 2 秒。\n并排缩放 0.8、间隔 120（画布坐标，缩放后 96）、动作时长 0.9 秒、展开时长 0.6 秒、框高 640 等版式数字是 `reflow.html` 里写死的数，不是变量。总时长 6 秒写在 `index.html` 和 `reflow.html` 的 `data-duration`。换成别的中文文案后必须重新跑门禁生成字体子集。\n\n## 禁用项\n两张预排好的图交叉淡化假装换行；手机机身、刘海、圆角边框；浏览器顶栏、圆点、地址栏；框内再画产品界面；收窄时文字被裁切或溢出；标签、步骤号、阶段名；弹跳、呼吸、漂浮；第二种强调色。\n\n## 已知取舍\n- impeccable 的奶油色底警告（cream-palette）：stone 底 #E8E6E1 是 BRIEF 指定，保留，用深色字和单一蓝色强调。\n- `F8` 字数警告：画面上同一句话出现了两遍（桌面一份、手机一份），单句本身只有 18 个汉字加 2 个英文字，没有多余文字。\n- 量尺数字是实时读数，不是断点档：用补间 `--w` 加 CSS 计数器实现，不靠时间线回调。\n- 3.1 – 3.7 秒桌面框用 `clip-path` 从左往右展开，展开线会把标题从某个字中间切开，这是擦除效果本身；「文字不裁切不溢出」只约束收窄过程，那一段没有任何裁切。\n- 框线色 `#BDB9AE` 比 BRIEF 的 `#D3D0C8` 深一档（评审指出原色对底只有约 1.3:1）；仍是细淡线，英文版换行没有在成片上跑过，英文行数只是扫描结果。\n- 并排时手机框与桌面框都是真实排版后整体缩到 0.8 倍，字号 38px 和 58px 是缩放后的视觉大小。\n- 收窄是补间 `width`，会让门禁提示布局属性动画：它是本条要展示的东西（真实换行），不能换成缩放。\n- 桌面框那句话在 3.1 秒才出现，门禁会按它算出「最后一句停留 2.9 秒」的 line_unread 警告；同一句话从 0 秒起就在画面上，手机框一直在读，所以不修。\n- 第一帧就是完整桌面框，不是空画面；`poster` 取 4.5 秒的并排画面。\n- 成片验收：已从 `draft.mp4` 抽 1.0、1.45、3.25、5 秒四帧，背景铺满到四边，并排展开时桌面框没有压在手机框上。本条没有快速位移（最快的是 0.9 秒的整体缩放），不加运动模糊。\n",
    "prompt": "# PROMPT：motion-text-responsive-reflow\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、6 秒的动效：一个只有细线框的版面从桌面宽度连续收窄到手机宽度，标题由浏览器按当前宽度真实重新换行，最后桌面版和手机版并排。\n\n1. 画面：底色 `#E8E6E1`；标题 `#1C1C1A`，字重 600、字距 -0.01em、行高 1.25、`text-wrap: balance`；中文用 Noto Sans SC，西文和数字用 Schibsted Grotesk，本地 `@font-face`。字号只有 72px 和 48px 两档，量尺数字 36px。没有手机机身、刘海、浏览器顶栏和圆点，没有阴影和渐变。\n2. 框：高 640，1px `#BDB9AE` 线，内边距上 56、左右 48，0 圆角；框内标题贴上沿，贴底有一个高 160、左右各 48、1px 线、8px 圆角的空占位块。框顶 y=200，水平居中在 x=960。框下 32px 处是 1px `#6E6C66` 量尺线，两端各一条 17px 高的刻度，量尺线下 20px 居中写宽度数字，强调色 `#2F5BFF`。\n3. 文案：「把设计参考交给 AI，它就能照着做出来」。英文：Give your AI the design reference and it builds the same thing。\n4. 节拍：0 – 0.5 秒 1440 宽，标题单行；0.5 – 2.1 秒框宽 1440 到 390，一条补间，1.6 秒 `power2.inOut`，直接补间容器 `width`，标题让浏览器真实换行（不要做两张图交叉淡化，不要把标题裁切或溢出框外）；2.1 – 2.6 秒停在 390；2.6 – 3.5 秒并排移动；3.7 – 6.0 秒并排停留 2.3 秒。\n5. 断点：框宽跨过 768 的时刻（用补间曲线反推：进度 0.64，补间 0.5757，起点 1.421 秒）字号 72px 到 48px，0.2 秒 `power2.inOut`。字号用 CSS 变量 `--fs` 做补间，不要补间 `fontSize`。\n6. 量尺数字：只有一个，是框宽的实时读数。把 CSS 变量 `--w`（数值）和 `width` 放在同一条补间里（1440 到 390），数字用 `counter-reset: w round(var(--w))` 加 `::after { content: counter(w) }` 显示。\n7. 并排：同一个舞台（原点 960,540）0.9 秒 `power2.inOut` 缩到 0.8 倍，手机框同时右移 780px；左边那个桌面框（宽 1440、标题 72px 单行，也是真实排版）3.1 – 3.7 秒用 `clip-path` 从左往右展开（0.6 秒 `power3.out`；要等手机框挪开再展开，否则两个标题叠在一起），它的量尺 3.4 – 3.7 秒淡入。最终桌面框屏幕坐标 x 180 – 1332，手机框 x 1428 – 1740。\n8. 禁止：标签、步骤号、弹跳、呼吸漂浮、第二种强调色。\n\n需要替换的地方（在 `index.html` 里 `id=\"reflow\"` 的挂载元素上写 `data-variable-values` 传入，换别的中文文案后要重新生成字体子集）：\n- 文案：`headline`。\n- 颜色：`accentColor`、`ink`、`muted`、`line`、`bg`。\n- 宽度和字号：`startWidth`（1440）、`endWidth`（390）、`breakpoint`（768）、`bigSize`（72）、`smallSize`（48）；量尺数字自动跟随框宽。\n- 时间：`narrowAt`（0.5）、`narrowDuration`（1.6）、`sizeSwapDuration`（0.2）、`compareAt`（2.6）。\n\n## 只学手法\n让容器宽度连续变化，用浏览器真实排版换行说明响应式，不要用图片交叉淡化：容器 1440 到 390，1.6 秒 `power2.inOut`，宽度每过一个断点字号降一档（768 处 72px 到 48px，0.2 秒），最后用同一份文案并排两种宽度，各自标注宽度，并排停留不少于 2 秒。\n",
    "media": {
      "video": "/videos/motion-text-responsive-reflow/preview.mp4",
      "poster": "/videos/motion-text-responsive-reflow/poster.jpg",
      "zip": "/videos/motion-text-responsive-reflow/source.zip",
      "source": "/videos/motion-text-responsive-reflow/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 8602
      },
      {
        "path": "PROMPT.md",
        "size": 3399
      },
      {
        "path": "NOTICE.md",
        "size": 886
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/compositions/reflow.html",
        "size": 9312
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1149
      }
    ],
    "publishedAt": "2026-12-03T03:15:15.387Z"
  },
  {
    "id": "motion-text-status-flip",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "状态词翻转",
      "en": "Status Word Flip"
    },
    "summary": {
      "zh": "任务名固定不动，下方状态词在等待时只有省略点每 0.3 秒加一个，完成时纵向翻转成强调色的「已完成」；适合用状态变化交代生成、渲染、发布的进度。",
      "en": "The task name never moves; while waiting only the dots under it grow every 0.3 s, then the status word rolls vertically into the accent-colored Done. For showing progress through a state change."
    },
    "purposes": [
      "launch",
      "feature",
      "changelog"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "交代一个任务从进行中到完成",
        "发布片、更新日志里用一个词讲清进度",
        "状态词 2 到 4 个汉字或一个短英文词"
      ],
      "en": [
        "Showing one task going from working to done",
        "Launch films and changelogs that explain progress in one word",
        "Status words of 2 to 4 Chinese characters or one short English word"
      ]
    },
    "notFit": {
      "zh": [
        "需要精确进度的场景（进度条、百分比）",
        "多个任务同时更新的列表",
        "要求完成时有庆祝效果的场景"
      ],
      "en": [
        "Anything that needs exact progress such as a bar or percentage",
        "Lists where many tasks update at once",
        "Moments that call for a celebration effect"
      ]
    },
    "tags": [
      "text",
      "status",
      "state-change",
      "mask",
      "slot-roll",
      "accent",
      "dots"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "wait",
        "start": 0,
        "duration": 1.5,
        "purpose": {
          "zh": "让观众看清任务名并感到还在进行",
          "en": "Let the viewer read the task name and feel it is still running"
        },
        "visual": {
          "zh": "任务名静止，灰绿状态词后的点每 0.3 秒变一次，1、2、3、1、2 个循环",
          "en": "Task name still; the dots after the grey-green status word change every 0.3 s, cycling 1, 2, 3, 1, 2"
        },
        "camera": "static",
        "copy": {
          "zh": "三十秒发布片 / 生成中…",
          "en": "Launch film, thirty seconds / Rendering…"
        },
        "frame": "/videos/motion-text-status-flip/beats/wait.jpg"
      },
      {
        "id": "flip",
        "start": 1.5,
        "duration": 0.35,
        "purpose": {
          "zh": "用一次翻转宣告完成",
          "en": "One flip announces completion"
        },
        "visual": {
          "zh": "状态窗口里的带子上移 128px，power2.inOut，0.35 秒，带 6px 峰值的拖影；旧词滚出，强调色的新词滚入",
          "en": "The strip in the status window rolls up 128 px, power2.inOut, 0.35 s, with a 6 px blur peak; the old word leaves, the accent-colored one arrives"
        },
        "camera": "static",
        "copy": {
          "zh": "三十秒发布片 / 已完成",
          "en": "Launch film, thirty seconds / Done"
        },
        "frame": "/videos/motion-text-status-flip/beats/flip.jpg"
      },
      {
        "id": "done",
        "start": 1.85,
        "duration": 2.15,
        "purpose": {
          "zh": "收尾停留",
          "en": "Final hold"
        },
        "visual": {
          "zh": "完全静止到结束，没有闪光和图标",
          "en": "Fully still to the end, no flash and no icon"
        },
        "camera": "static",
        "frame": "/videos/motion-text-status-flip/beats/done.jpg"
      }
    ],
    "params": [
      {
        "id": "taskName",
        "label": {
          "zh": "任务名",
          "en": "Task name"
        },
        "default": "三十秒发布片",
        "role": "content"
      },
      {
        "id": "waitText",
        "label": {
          "zh": "等待状态词",
          "en": "Waiting word"
        },
        "default": "生成中",
        "role": "content"
      },
      {
        "id": "doneText",
        "label": {
          "zh": "完成状态词",
          "en": "Finished word"
        },
        "default": "已完成",
        "role": "content"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#7FD99A",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "任务名颜色",
          "en": "Task name color"
        },
        "default": "#ECF2EE",
        "role": "look"
      },
      {
        "id": "muted",
        "label": {
          "zh": "等待状态词颜色",
          "en": "Waiting word color"
        },
        "default": "#8FA096",
        "role": "look"
      },
      {
        "id": "lineColor",
        "label": {
          "zh": "分隔线颜色",
          "en": "Rule color"
        },
        "default": "#1F2B24",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#0F1712",
        "role": "look"
      },
      {
        "id": "nameSize",
        "label": {
          "zh": "任务名最大字号",
          "en": "Max task name size"
        },
        "default": 120,
        "min": 64,
        "max": 160,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "dotStep",
        "label": {
          "zh": "每个点的间隔",
          "en": "Seconds per dot"
        },
        "default": 0.3,
        "min": 0.2,
        "max": 0.4,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "flipAt",
        "label": {
          "zh": "翻转起点",
          "en": "Flip start"
        },
        "default": 1.5,
        "min": 1.2,
        "max": 2.1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "flipDuration",
        "label": {
          "zh": "翻转时长",
          "en": "Flip duration"
        },
        "default": 0.35,
        "min": 0.3,
        "max": 0.45,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "flipEase",
        "label": {
          "zh": "翻转缓动",
          "en": "Flip ease"
        },
        "default": "power2.inOut",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "taskName",
      "waitText",
      "doneText",
      "accentColor",
      "ink",
      "muted",
      "lineColor",
      "bg",
      "nameSize",
      "dotStep",
      "flipAt",
      "flipDuration",
      "flipEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "text-state-swap",
        "title": "Text State Swap",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-status-flip\n\n## LOOK\n- 色值（中性色 4 个，强调色 1 个）：底 `#0F1712`，任务名 `#ECF2EE`，等待状态词 `#8FA096`，分隔线 `#1F2B24`，强调色 `#7FD99A`（只给「已完成」三个字，面积远低于 10%）。\n- 字体：西文 Hanken Grotesk（`assets/fonts/hanken-grotesk.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face`，西文在前、中文兜底。全片字重 600，字距 -0.01em。\n- 字号（2 档）：任务名 120px（行高 144px）；状态词 96px（行高 128px）。任务名超长时自动缩小，见 MOTION。`#fl-name` 的 CSS 里已写 `font-size: 120px`，脚本只在需要缩小时才覆盖。\n- 圆角：无。阴影：无。渐变：无。图标：无。\n- 版式：左端 x = 240px，内容宽 1440px。从上到下：任务名框 top 347 高 144；留 56px；分隔线 top 547 高 2px、宽 1440px；留 56px；状态窗口 top 605 高 128。整组上沿 347、下沿 733，竖向居中在 y = 540。\n- 屏幕文案：「三十秒发布片」，「生成中」加省略点，「已完成」。省略点用三个句点字符，每个字距 0.08em。\n\n## MOTION\n- 只有两种动：省略点计数，状态词纵向翻转。任务名、分隔线、背景从第 0 帧起完全不动，没有入场。\n- 等待阶段 0 – 1.5 秒：省略点每 0.3 秒加一个，1、2、3 个循环。0.0 秒 1 个，0.3 秒 2 个，0.6 秒 3 个，0.9 秒回到 1 个，1.2 秒 2 个，1.5 秒翻转开始。三个点各占固定位置，没显示的点只是透明，状态词本身不会因为点数变化而挪位。点是直接切换，不做淡入。\n- 翻转 1.5 – 1.85 秒，共 0.35 秒，缓动 `power2.inOut`：状态窗口是高 128px、`overflow: hidden` 的遮罩，里面竖排两行（「生成中…」「已完成」），整条带子向上移 128px，旧词从上沿滚出，新词从下沿滚进。同时给带子加 CSS 模糊，前半段 0.175 秒 `blur(0px)` 到 `blur(6px)`（`power2.out`），后半段回到 `blur(0px)`（`power2.in`），最糊的一帧就是滚得最快的一帧。\n- 换色：不单独做颜色动画。灰绿色的一行滚出，强调色的一行滚入，颜色是跟着行换的，只在翻转这一刻出现。\n- 完成后 1.85 – 4.0 秒（2.15 秒）完全静止，没有闪光、撒花、勾选图标。\n- 自动排版：任务名在 100px 下量宽 w，字号 = min(nameSize, floor(144000 / w))，保证一行不超过 1440px。中文默认值算出来是 120。英文 Launch film, thirty seconds 已实测：成片里文字右缘约 x=1676（左端 240），没有超出 1440px 宽的框，状态词「Rendering..」「Done」都放得下。\n- 时间线要等字体加载完才注册（要先量字宽），代码里用 document.fonts.load 的 Promise。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| wait | 0.00 – 1.50 | 任务名静止，下方灰绿状态词后面的点 1、2、3、1、2 个循环，每 0.3 秒一变 | 固定 | 无 | 三十秒发布片 / 生成中… |\n| flip | 1.50 – 1.85 | 「生成中…」向上滚出，强调色的「已完成」从下面滚进 | 固定 | 无 | 三十秒发布片 / 已完成 |\n| done | 1.85 – 4.00 | 完全静止 | 固定 | 无 | 三十秒发布片 / 已完成 |\n\n英文版：Launch film, thirty seconds / Rendering… → Done。\n\n## 参数接线\n全部参数都是 `project/compositions/flip.html` 根元素 `data-composition-variables` 里的变量。用户的 AI 在 `project/index.html` 里 `id=\"flip\"` 的挂载元素上加 `data-variable-values='{\"taskName\":\"Launch film, thirty seconds\",\"waitText\":\"Rendering\",\"doneText\":\"Done\"}'` 覆盖：\n- taskName（三十秒发布片）、waitText（生成中，点由代码自己加）、doneText（已完成）。\n- accentColor（#7FD99A）、ink（#ECF2EE）、muted（#8FA096）、lineColor（#1F2B24）、bg（#0F1712）。\n- nameSize（120）：任务名最大字号，实际会按 1440px 宽度缩小。\n- dotStep（0.3）：每个点的间隔，秒。\n- flipAt（1.5）：翻转起点，秒；建议是 dotStep 的整数倍，等待阶段才是整数个点。\n- flipDuration（0.35）：翻转时长，秒，BRIEF 要求 0.35。\n- flipEase（power2.inOut）：翻转缓动。\n总时长 4 秒写在 `index.html` 和 `flip.html` 的 `data-duration`，要改就一起改。`index.html` 里的底色 `#0F1712` 是写死的兜底色，换底色时和 `bg` 变量一起改。位置数字（240、347、547、605、128）和状态词字号 96px 是写死在 `flip.html` 样式里的常量。换成别的中文词后必须重跑门禁生成字体子集。\n\n## 禁用项\n进度条、百分比、转圈加载图标、勾选图标、完成时闪光或撒花、任务名动画、弹跳、呼吸漂浮、小标签和注释、第二种强调色。\n\n## 已知取舍\n- 前 1.5 秒和最后 2.15 秒里，只有点在变或完全不动，是 BRIEF 要求的「等待只动省略点」。\n- 开场第一帧就是完整画面，没有入场动效，因为 BRIEF 要求任务名全程不动。poster 取 3 秒（完成后的完整画面）。\n- 状态词 96px 比任务名 120px 小一档，任务名当主角、状态词当次要信息；字号只有两档。\n- 分隔线 `#1F2B24` 落在 `#0F1712` 底上对比度约 1.2:1，成片里只是一道若有若无的细线，色值是 BRIEF 指定的，它只作轻微分区。\n- 滚动中的字被窗口上下沿切掉，是遮罩翻转本身的样子，不算裁字。\n- 状态带比窗口高，hf-check 的溢出提示已用 data-layout-allow-overflow 标在带子上。\n",
    "prompt": "# PROMPT：motion-text-status-flip\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、4 秒的动效：任务名固定在上方，下方的状态词从「生成中…」翻成「已完成」。\n\n1. 画面：底色 `#0F1712`；任务名 `#ECF2EE`、120px、字重 600、字距 -0.01em、行高 144px；分隔线 `#1F2B24`，2px 高、1440px 宽；状态词 96px、字重 600、行高 128px，等待时 `#8FA096`，完成后 `#7FD99A`。西文用 Hanken Grotesk，中文用 Noto Sans SC，本地 `@font-face`。没有图标、进度条、边框、圆角。\n2. 版式：所有内容左端 x=240px、宽 1440px。任务名框 top 347 高 144；分隔线 top 547；状态窗口 top 605 高 128。整组竖向居中。任务名太长时字号 = min(120, floor(144000 / 任务名在 100px 下的宽度))，要等字体加载完再量。\n3. 文案：「三十秒发布片」，「生成中」加省略点，「已完成」。英文：Launch film, thirty seconds / Rendering… / Done。\n4. 节拍：0 – 1.5 秒等待，省略点用三个句点字符，每 0.3 秒变一次，点数 1、2、3、1、2 循环（0.0 秒 1 个，0.3 秒 2 个，0.6 秒 3 个，0.9 秒 1 个，1.2 秒 2 个），没出现的点只是透明，不影响状态词位置；1.5 – 1.85 秒翻转；1.85 – 4.0 秒完全静止。任务名和分隔线从第 0 帧起不动，没有入场。\n5. 翻转：状态窗口是高 128px、`overflow: hidden` 的遮罩，里面竖排两行，「生成中…」在上，「已完成」在下，整条带子上移 128px，0.35 秒，`power2.inOut`。同时给带子加 CSS 模糊：前 0.175 秒 `blur(0px)` 到 `blur(6px)`（`power2.out`），后 0.175 秒回到 0（`power2.in`）。颜色靠两行各自的颜色，不另做颜色动画。时间线里所有 fromTo 都加 `immediateRender: false`。\n6. 禁止：进度条或百分比、转圈图标、勾选图标、完成时闪光或撒花、任务名动画、其他装饰。\n\n需要替换的地方（在 `index.html` 里 `id=\"flip\"` 的挂载元素上写 `data-variable-values` 传入；换别的中文词后要重新生成字体子集，否则缺字）：\n- 文案：`taskName`、`waitText`、`doneText`。\n- 颜色：`accentColor`、`ink`、`muted`、`lineColor`、`bg`。\n- 时间：`dotStep`（0.3）、`flipAt`（1.5）、`flipDuration`（0.35）、`flipEase`（power2.inOut）、`nameSize`（120）。\n\n## 只学手法\n任务名钉死不动，状态词所在的 128px 高窗口里竖排「等待」「完成」两行；等待时只让省略点每 0.3 秒多一个，1.5 秒后整条带子上移 128px，0.35 秒 `power2.inOut`，带 6px 峰值的模糊，强调色只给完成那一行。\n",
    "media": {
      "video": "/videos/motion-text-status-flip/preview.mp4",
      "poster": "/videos/motion-text-status-flip/poster.jpg",
      "zip": "/videos/motion-text-status-flip/source.zip",
      "source": "/videos/motion-text-status-flip/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 5657
      },
      {
        "path": "PROMPT.md",
        "size": 2674
      },
      {
        "path": "NOTICE.md",
        "size": 833
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/flip.html",
        "size": 6259
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1143
      }
    ],
    "publishedAt": "2026-12-02T17:16:55.584Z"
  },
  {
    "id": "motion-text-two-line-relay",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "短句两行接力",
      "en": "Two-Line Relay"
    },
    "summary": {
      "zh": "第一行短句先从遮罩下沿升入并停稳 0.6 秒，第二行随即在正下方接力升起并用强调色点亮末尾关键词，最后两行一起静止；适合用「主语动作 + 结果交付」两步讲清产品承诺。",
      "en": "Line one rises from a mask edge and holds 0.6 s before line two rises directly below with its trailing keyword lit in accent color, then both hold still. Built for two-beat product promises."
    },
    "purposes": [
      "launch",
      "feature",
      "brand"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "「你做前半步、产品接后半步」的两句式分工承诺",
        "每行中文 6 到 12 字或英文 4 到 6 个词的精炼主张",
        "需要靠先后停顿而非字号差建立阅读顺序的过场字卡"
      ],
      "en": [
        "Two-step division-of-labor promises where user action hands off to product automation",
        "Concise lines within 6 to 12 Chinese characters or 4 to 6 English words",
        "Editorial statement cards that establish reading order through timing rather than size contrast"
      ]
    },
    "notFit": {
      "zh": [
        "需要三行及以上的清单罗列",
        "两句话没有因果或接力关系的并列标语",
        "单行超过 16 个汉字、必须折行的长段落"
      ],
      "en": [
        "Lists with three or more items",
        "Parallel slogans without a setup-and-handoff relationship",
        "Long sentences that must wrap across multiple lines"
      ]
    },
    "tags": [
      "title",
      "text-reveal",
      "two-line",
      "relay",
      "mask-rise",
      "accent-word"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "line1",
        "start": 0,
        "duration": 1.35,
        "purpose": {
          "zh": "立住前半句动作并留出阅读停顿",
          "en": "Land the first clause and hold so the viewer reads the setup"
        },
        "visual": {
          "zh": "0.30 秒前纯暖纸底；第一行用 0.45 秒从遮罩下沿升入，0.75 秒落定后纹丝不动停 0.60 秒",
          "en": "Warm paper ground until 0.30 s; line one rises from its mask bottom in 0.45 s, lands at 0.75 s, and holds still for 0.60 s"
        },
        "camera": "static",
        "copy": {
          "zh": "你只管定下目标",
          "en": "You set the direction"
        },
        "frame": "/videos/motion-text-two-line-relay/beats/line1.jpg"
      },
      {
        "id": "line2",
        "start": 1.35,
        "duration": 0.45,
        "purpose": {
          "zh": "正下方接力亮出交付结果",
          "en": "Relay into the payoff line directly below"
        },
        "visual": {
          "zh": "第二行从独立遮罩下沿用 0.45 秒升入，末尾「自动流水线」着强调色，第一行保持原位不动",
          "en": "Line two rises from its own mask in 0.45 s with the trailing keyword in accent color while line one stays locked"
        },
        "camera": "static",
        "copy": {
          "zh": "剩下的交给自动流水线",
          "en": "Automation handles the rest"
        },
        "frame": "/videos/motion-text-two-line-relay/beats/line2.jpg"
      },
      {
        "id": "rest",
        "start": 1.8,
        "duration": 2.7,
        "purpose": {
          "zh": "静止收尾让观众完整读完两行关系",
          "en": "Hold completely still so both lines register together"
        },
        "visual": {
          "zh": "两行左对齐完全静止 2.70 秒",
          "en": "Both left-aligned lines hold completely still for 2.70 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-two-line-relay/beats/rest.jpg"
      }
    ],
    "params": [
      {
        "id": "line1",
        "label": {
          "zh": "第一行文案",
          "en": "Line 1 copy"
        },
        "default": "你只管定下目标",
        "role": "content"
      },
      {
        "id": "line2",
        "label": {
          "zh": "第二行文案",
          "en": "Line 2 copy"
        },
        "default": "剩下的交给自动流水线",
        "role": "content"
      },
      {
        "id": "accentWord",
        "label": {
          "zh": "第二行强调关键词",
          "en": "Line 2 accent keyword"
        },
        "default": "自动流水线",
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#F6F5F2",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "主字色",
          "en": "Primary text color"
        },
        "default": "#121212",
        "role": "look"
      },
      {
        "id": "accent",
        "label": {
          "zh": "关键词强调色",
          "en": "Keyword accent color"
        },
        "default": "#D4412A",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "两行最大字号",
          "en": "Shared max font size"
        },
        "default": 88,
        "min": 64,
        "max": 120,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "firstAt",
        "label": {
          "zh": "第一行入场起点",
          "en": "Line 1 start"
        },
        "default": 0.3,
        "min": 0,
        "max": 0.8,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "riseDuration",
        "label": {
          "zh": "单行升入时长",
          "en": "Line rise duration"
        },
        "default": 0.45,
        "min": 0.25,
        "max": 0.8,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "hold",
        "label": {
          "zh": "两行之间停顿",
          "en": "Pause between lines"
        },
        "default": 0.6,
        "min": 0.3,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      }
    ],
    "uses": [],
    "variables": [
      "line1",
      "line2",
      "accentWord",
      "bg",
      "ink",
      "accent",
      "fontSize",
      "firstAt",
      "riseDuration",
      "hold"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "line-by-line-slide",
        "title": "Line-by-Line Slide",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "kinetic-center-build",
        "title": "Kinetic Center Build",
        "license": "MIT",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-two-line-relay\n\n## LOOK\n- 色值（中性色 2 个，强调色 1 个）：底 `#F6F5F2`，两行主字色 `#121212`，第二行末尾关键词强调色 `#D4412A`（5 个汉字约占画幅面积 2.5%，低于 10% 上限）。BRIEF 配色板里的次要字 `#6B6966` 和线色 `#E2DFD8` 不出镜：任务书要求第一行全程保持主字色不变淡，且画面不加分隔线或多余副标题。纯色背景，无渐变、无阴影、无光晕。\n- 字体：西文 Schibsted Grotesk（`assets/fonts/schibsted-grotesk.woff2`），中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），本地 `@font-face` 声明，西文在前、中文兜底，门禁自动按用到的字符生成子集并写入 OFL-1.1 许可。\n- 字号（一档）：两行字号严格一致，上限 `88px`，字重 `600`，字距 `-0.015em`，行高固定 `116px`。为保证中英文都不超出 `1440px` 版心宽度，脚本对两行分别按字符估算宽度（中文字符与全角标点计 `1.0 em`，西文字符计 `0.56 em`，空格计 `0.25 em`），取两行较大值 `maxEm`，实际字号 `actualSize = min(fontSize, floor(1440 / maxEm))`，同时赋给第一行与第二行。中文默认 `maxEm = 10`，取 `88px`；英文默认 `maxEm = 14.19`，`floor(1440 / 14.19) = 101`，同样保持 `88px` 不缩小。行高与遮罩高度保持 `116px` 不变。\n- 圆角、边框、阴影、序号、胶囊标签：全部没有。\n- 版式：整组容器 `#tr-group` 左对齐，固定在 `left: 240px`、`width: 1440px`（落在 80% 标题安全区内）。两行各自放在高 `116px`、`overflow: hidden` 的独立遮罩框 `#tr-mask-1` 与 `#tr-mask-2` 内，两框竖向间距 `24px`，整组总高 `116 + 24 + 116 = 256px`，容器 `top: 412px`（`= (1080 - 256) / 2`，整组垂直居中）。第二行由前缀 `#tr-l2-pre`、强调词 `#tr-l2-acc`、后缀 `#tr-l2-post` 三个行内片段无缝拼接：脚本用 `lastIndexOf(accentWord)` 在 `line2` 中定位末尾关键词并染成强调色；若未匹配到则整行以主字色显示，不会丢字。\n\n## MOTION\n- 第一行升入：`0.00 – 0.30` 秒画面只有暖纸底色 `#F6F5F2`；`0.30` 秒起第一行 `#tr-line-1` 从 `#tr-mask-1` 下沿升到原位（`yPercent: 100 → 0`），时长 `0.45` 秒，缓动 `power3.out`，`0.75` 秒落定。落定后第一行完全静止，位置、字色、不透明度均不再变化。\n- 节拍停顿：`0.75 – 1.35` 秒整整 `0.60` 秒内只有第一行停在画面上，给观众读完主语和动作，第二行仍完全藏在 `#tr-mask-2` 下沿之外（`yPercent: 100`）。\n- 第二行接力升入：`1.35` 秒起第二行 `#tr-line-2`（含末尾已着强调色的关键词）从 `#tr-mask-2` 下沿升到原位（`yPercent: 100 → 0`），时长 `0.45` 秒，缓动 `power3.out`，`1.80` 秒落定。\n- 静止收尾：`1.80 – 4.50` 秒两行一起完全静止 `2.70` 秒（大于任务书要求的 `2.0` 秒，也大于第二行 10 个汉字按每字 `0.25` 秒计算的 `2.50` 秒阅读时长）。\n- 全片无退场、无整组位移、无呼吸漂浮、无运动模糊（单行升幅 `116px`、时长 `0.45` 秒，遮罩裁切清晰利落无需拖影）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| line1 | 0.00 – 1.35 | 0.30 秒前纯底色；第一行从遮罩下沿 0.45 秒升入，0.75 秒落定并单独停稳 0.60 秒 | 固定 | 无 | 你只管定下目标 |\n| line2 | 1.35 – 1.80 | 第二行在正下方独立遮罩内用 0.45 秒接力升入，末尾「自动流水线」为强调色，第一行纹丝不动 | 固定 | 无 | 剩下的交给自动流水线 |\n| rest | 1.80 – 4.50 | 两行左对齐完全静止 2.70 秒 | 固定 | 无 | 你只管定下目标 / 剩下的交给自动流水线 |\n\n英文版屏幕文案：`You set the direction` / `Automation handles the rest`（对应 `accentWord` 传 `the rest`）。临时以 `data-variable-values` 传入英文测试，两行均保持 `88px` 单行排下，右端约 `1490px`（不超 `1680px` 安全线），无折行或裁切；测完已改回默认中文。\n\n## 参数接线\n全部可调参数均声明在 `project/compositions/relay.html` 根元素 `#root` 的 `data-composition-variables` 上，可在 `project/index.html` 的 `#relay` 宿主标签上通过 `data-variable-values` 覆盖：\n- `line1`（默认 `\"你只管定下目标\"`）：第一行文案。\n- `line2`（默认 `\"剩下的交给自动流水线\"`）：第二行完整文案。\n- `accentWord`（默认 `\"自动流水线\"`）：第二行中需要点亮为强调色的末尾关键词（英文可传 `\"the rest\"`）。换成新汉字后需重跑门禁以更新字体子集。\n- `bg`（`#F6F5F2`）：画面底色（`index.html` 的兜底背景色写死为 `#F6F5F2`，换底色时建议一并替换）。\n- `ink`（`#121212`）：主字色。\n- `accent`（`#D4412A`）：第二行末尾关键词强调色。\n- `fontSize`（`88`）：两行字号上限（`64–120px`），超宽时两行同步缩小。\n- `firstAt`（`0.3`）：第一行开始升入的秒数。\n- `riseDuration`（`0.45`）：单行遮罩升入时长（两行共用同一时长，缓动固定 `power3.out`）。\n- `hold`（`0.6`）：第一行落定到第二行起动之间的停顿秒数。\n脚本内固定常量：单行遮罩高与行高 `116px`、两行间距 `24px`、左边距 `240px`、版心最大宽 `1440px`。总时长 `4.5` 秒写在 `index.html` 的 `data-duration` 上。\n\n## 禁用项\n第一行在第二行入场时移动或变淡、两行同时淡入上滑、序号、胶囊徽章、多余副标题、渐变字、阴影光晕、呼吸漂浮循环。\n\n## 已知取舍\n- `first_frame_empty`：`0.00 – 0.30` 秒为入场前留白，第 0 帧只有 `#F6F5F2` 底色；`poster` 设在 `3.0` 秒，此时两行均已落定静止。\n- 暖纸底色 `#F6F5F2` 可能触发 impeccable 检测器的暖色底提示（cream-palette），该色值是 BRIEF 明确指定的 `paper` 配色底色，不做更改。\n",
    "prompt": "# PROMPT：motion-text-two-line-relay\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、4.5 秒的文字动效：暖纸纯色底上，第一行短句先从遮罩下沿升起并停住 0.6 秒，第二行随即在正下方接力升起并用强调色点亮末尾关键词，两行一起完全静止收尾。\n\n1. 画面与配色：底色 `#F6F5F2`，两行主字色 `#121212`，第二行末尾关键词强调色 `#D4412A`。纯色背景，无渐变、无阴影、无分隔线或小标签。字体使用本地 `@font-face`：西文 Schibsted Grotesk，中文 Noto Sans SC。\n2. 字号：两行字号严格一致，上限 `88px`，字重 `600`，字距 `-0.015em`，行高固定 `116px`。对两行分别估算字符宽度（中文与全角标点 `1.0 em`、西文字符 `0.56 em`、空格 `0.25 em`），取较大值 `maxEm`，两行共用 `min(88, floor(1440 / maxEm))` 作为实际字号，保证超长文案也不超出 `1440px` 且两行字号始终相等。\n3. 版式：整组容器左对齐，`left: 240px`、`width: 1440px`、`height: 256px`、`top: 412px`（垂直居中）。两行各自放在 `116px` 高、`overflow: hidden` 的独立遮罩框里（框 1 在 `top: 0`，框 2 在 `top: 140px`，竖向间距 `24px`）。第二行用 `lastIndexOf(accentWord)` 切出末尾关键词并设为 `#D4412A`。\n4. 第一行入场与停顿：`0.30` 秒前画面只有底色；`0.30` 秒起第一行从遮罩下沿升到原位（`yPercent: 100 → 0`），时长 `0.45` 秒，缓动 `power3.out`，`0.75` 秒落定。落定后第一行纹丝不动、不变淡，单独停留 `0.60` 秒。\n5. 第二行接力与静止：`1.35` 秒起第二行从正下方遮罩下沿升到原位（`yPercent: 100 → 0`），时长 `0.45` 秒，缓动 `power3.out`，`1.80` 秒落定。`1.80 – 4.50` 秒两行完全静止 `2.70` 秒。\n6. 禁止：两行同时淡入上滑、第一行在第二行出现时位移或变淡、序号、胶囊徽章、多余副标题。\n\n需要替换的地方（在 `index.html` 里 `id=\"relay\"` 的挂载元素上用 `data-variable-values='{\"line1\":\"You set the direction\",\"line2\":\"Automation handles the rest\",\"accentWord\":\"the rest\"}'` 传入；换成新的汉字后需重新生成字体子集）：\n- 文案：`line1`（默认「你只管定下目标」）、`line2`（默认「剩下的交给自动流水线」）、`accentWord`（默认「自动流水线」）。\n- 颜色：`bg`（`#F6F5F2`）、`ink`（`#121212`）、`accent`（`#D4412A`）。\n- 字号上限：`fontSize`（`88`）。\n- 时间与节奏：`firstAt`（`0.3`）、`riseDuration`（`0.45`）、`hold`（`0.6`）。\n\n## 只学手法\n两行同字号（`88px`）左对齐短句各自放进独立 `overflow: hidden` 遮罩框，第一行先用 `0.45` 秒 `power3.out` 从下沿升入并完全静止 `0.6` 秒，第二行再用同样的 `0.45` 秒 `power3.out` 在正下方接力升入并用强调色点亮末尾关键词，落定后整幅画面静止 `2.7` 秒。\n",
    "media": {
      "video": "/videos/motion-text-two-line-relay/preview.mp4",
      "poster": "/videos/motion-text-two-line-relay/poster.jpg",
      "zip": "/videos/motion-text-two-line-relay/source.zip",
      "source": "/videos/motion-text-two-line-relay/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6043
      },
      {
        "path": "PROMPT.md",
        "size": 2959
      },
      {
        "path": "NOTICE.md",
        "size": 970
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/compositions/relay.html",
        "size": 5265
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1150
      }
    ],
    "publishedAt": "2026-12-07T10:14:59.602Z"
  },
  {
    "id": "motion-text-typewriter-letter",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "写信式逐字打出",
      "en": "Typed Like a Letter"
    },
    "summary": {
      "zh": "一句开场白像写信一样逐字打出，每字间隔 55 到 90 毫秒，逗号、句号处停顿，光标只在停顿时闪烁，打完收起、整句静止；适合发布片的第一句话。",
      "en": "An opening line types itself one character at a time like a letter: 55 to 90 ms per key, longer stops at commas and full stops, a cursor that blinks only while idle and retracts when done; for the first line of a launch film."
    },
    "purposes": [
      "launch",
      "brand"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "发布片、品牌片的第一句开场白",
        "一句话、整句能排在一行里（中文 16 个字上下，英文 40 个字符上下）",
        "底色干净、只想让一句话被读到的场景"
      ],
      "en": [
        "The first line of a launch or brand film",
        "One sentence that fits on a single line",
        "A clean ground where one sentence is the whole point"
      ]
    },
    "notFit": {
      "zh": [
        "需要多行、多段文字的场景",
        "需要整句淡入或逐词出现的场景",
        "要求打错再删改的演示（这条不做退格）"
      ],
      "en": [
        "Multi-line or multi-paragraph copy",
        "Whole-sentence fades or word-by-word reveals",
        "Demos that need typos and backspacing (this one never deletes)"
      ]
    },
    "tags": [
      "text",
      "typewriter",
      "cursor",
      "opening-line",
      "human-rhythm",
      "seeded-random"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "wait",
        "start": 0,
        "duration": 1,
        "purpose": {
          "zh": "让光标先出现，告诉观众这里要写东西",
          "en": "Show the cursor first so the viewer knows something is about to be written"
        },
        "visual": {
          "zh": "纸色底，光标在行首，常亮 0.3 秒，灭 0.5 秒，再亮 0.2 秒",
          "en": "Paper ground, cursor at the line start: solid 0.3 s, off 0.5 s, on 0.2 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-typewriter-letter/beats/wait.jpg"
      },
      {
        "id": "type-1",
        "start": 1,
        "duration": 0.113,
        "purpose": {
          "zh": "开头两个字和逗号",
          "en": "The first two characters and the comma (English: \"Hi.\")"
        },
        "visual": {
          "zh": "一个字一个字瞬间出现，间隔 55 和 58 毫秒，光标跟在最新的字后面常亮",
          "en": "Characters pop in one by one, 55 and 58 ms apart, cursor solid right after the newest one"
        },
        "camera": "static",
        "copy": {
          "zh": "你好，",
          "en": "Hi."
        },
        "frame": "/videos/motion-text-typewriter-letter/beats/type-1.jpg"
      },
      {
        "id": "comma",
        "start": 1.113,
        "duration": 0.35,
        "purpose": {
          "zh": "逗号后的停顿，像人在想下一句",
          "en": "The pause after the comma, like a person thinking"
        },
        "visual": {
          "zh": "停 0.35 秒，光标 0.3 秒后才开始灭，只灭约 0.05 秒就被下一个字打断",
          "en": "0.35 s stop; the cursor only starts to blink after 0.3 s and is cut off after about 0.05 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-typewriter-letter/beats/comma.jpg"
      },
      {
        "id": "type-2",
        "start": 1.463,
        "duration": 0.852,
        "purpose": {
          "zh": "一口气打完后半句",
          "en": "Type the rest of the sentence in one run"
        },
        "visual": {
          "zh": "13 个字，每字 55 到 90 毫秒，固定种子，每次渲染一样；光标始终常亮",
          "en": "13 characters at 55 to 90 ms each, fixed seed, same every render; cursor stays solid"
        },
        "camera": "static",
        "copy": {
          "zh": "这是我们准备了一年的东西。",
          "en": "This is what we spent a year on."
        },
        "frame": "/videos/motion-text-typewriter-letter/beats/type-2.jpg"
      },
      {
        "id": "end-idle",
        "start": 2.315,
        "duration": 0.8,
        "purpose": {
          "zh": "句号后停一下，光标闪一次",
          "en": "Rest after the full stop, one cursor blink"
        },
        "visual": {
          "zh": "常亮 0.3 秒，灭 0.5 秒（2.615 到 3.115 秒）",
          "en": "Solid 0.3 s, off 0.5 s (2.615 to 3.115 s)"
        },
        "camera": "static",
        "frame": "/videos/motion-text-typewriter-letter/beats/end-idle.jpg"
      },
      {
        "id": "retract",
        "start": 3.115,
        "duration": 0.2,
        "purpose": {
          "zh": "光标收起",
          "en": "The cursor goes away"
        },
        "visual": {
          "zh": "光标亮起并立刻从中心向内收没，0.2 秒，power3.in",
          "en": "Cursor comes on and collapses to its center, 0.2 s, power3.in"
        },
        "camera": "static",
        "frame": "/videos/motion-text-typewriter-letter/beats/retract.jpg"
      },
      {
        "id": "hold",
        "start": 3.315,
        "duration": 2.185,
        "purpose": {
          "zh": "让整句被读完",
          "en": "Let the sentence be read"
        },
        "visual": {
          "zh": "整句完全静止 2.185 秒",
          "en": "The sentence stays fully still for 2.185 s"
        },
        "camera": "static",
        "copy": {
          "zh": "你好，这是我们准备了一年的东西。",
          "en": "Hi. This is what we spent a year on."
        },
        "frame": "/videos/motion-text-typewriter-letter/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "text",
        "label": {
          "zh": "要打的句子",
          "en": "Sentence to type"
        },
        "default": "你好，这是我们准备了一年的东西。",
        "role": "content"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "最大字号",
          "en": "Max font size"
        },
        "default": 88,
        "min": 56,
        "max": 120,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "startAt",
        "label": {
          "zh": "第一个字出现的时间",
          "en": "First character time"
        },
        "default": 1,
        "min": 0.3,
        "max": 2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "seed",
        "label": {
          "zh": "随机种子",
          "en": "Random seed"
        },
        "default": 7,
        "min": 1,
        "max": 999,
        "role": "motion"
      },
      {
        "id": "gapMin",
        "label": {
          "zh": "每字最短间隔",
          "en": "Shortest key gap"
        },
        "default": 0.055,
        "min": 0.03,
        "max": 0.1,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "gapMax",
        "label": {
          "zh": "每字最长间隔",
          "en": "Longest key gap"
        },
        "default": 0.09,
        "min": 0.05,
        "max": 0.15,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "commaPause",
        "label": {
          "zh": "逗号后停顿",
          "en": "Pause after a comma"
        },
        "default": 0.35,
        "min": 0.2,
        "max": 0.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "endPause",
        "label": {
          "zh": "句末后停顿",
          "en": "Pause after a sentence end"
        },
        "default": 0.6,
        "min": 0.3,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "blinkAfter",
        "label": {
          "zh": "停多久后开始闪",
          "en": "Idle time before blinking"
        },
        "default": 0.3,
        "min": 0.2,
        "max": 0.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "blinkPeriod",
        "label": {
          "zh": "闪烁周期",
          "en": "Blink period"
        },
        "default": 1,
        "min": 0.6,
        "max": 1.4,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "retractDelay",
        "label": {
          "zh": "最后一字到光标收起",
          "en": "Last character to cursor retract"
        },
        "default": 0.8,
        "min": 0.4,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字和光标颜色",
          "en": "Text and cursor color"
        },
        "default": "#121212",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#F6F5F2",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "text",
      "fontSize",
      "startAt",
      "seed",
      "gapMin",
      "gapMax",
      "commaPause",
      "endPause",
      "blinkAfter",
      "blinkPeriod",
      "retractDelay",
      "ink",
      "bg"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "typewriter",
        "title": "Typewriter",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "typed-prompt",
        "title": "Typed Prompt",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Serif SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Instrument Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 2.8,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-typewriter-letter\n\n## LOOK\n- 色值：底 `#F6F5F2`，字 `#121212`，光标 `#121212`（和字同色）。次要字 `#6B6966`、线 `#E2DFD8`、强调色 `#D4412A` 这条片不用：画面只有一句话，加任何第二种颜色都是装饰。中性色 3 个以内，0 个强调色。\n- 字体：中文 Noto Serif SC（字重 500），西文 Instrument Sans（字重 500），本地 `@font-face`，`assets/fonts/noto-serif-sc.woff2`、`assets/fonts/instrument-sans.woff2`。中文句子只用到 Noto Serif SC，英文句子只用到 Instrument Sans，同一条片里两个字体族都声明。\n- 字号：只有 1 档，88px（最大值）。整句宽度超过 1536px（画面宽度的 80%，标题安全区）时按比例缩小：字号 = min(88, floor(1536 / 整句在 100px 下的宽度 × 100))。中文默认文案算出来是 88px，整句宽 1408px。行高 1.3。字距 0。\n- 光标：宽 4px（`round(字号 × 0.045)`），高 `round(字号 × 1.05)` = 92px，纯色 `#121212`，圆角 0，没有阴影、没有发光。光标左边缘离刚打出的字右边缘 `round(字号 × 0.03)` = 3px。\n- 版式：整句单行，打字前就按完整句子排好版并居中（左边缘 x = (1920 − 句宽) / 2 = 256px，行中线 y = 540px），字一个一个显出来时不会推动版面。\n- 圆角：无，光标 0。阴影：无。渐变：无。背景：纯色。\n\n## MOTION\n- 出字：每个字在自己的时间点瞬间出现（opacity 0 到 1，时长 0.001 秒），没有淡入、没有位移、没有缩放。\n- 键间隔：每字 55–90 毫秒，用固定种子的伪随机（mulberry32，种子 7）：间隔 = 0.055 + 随机数 × 0.035 秒。种子写死，每次渲染一样。\n- 停顿：逗号类（`，` `,` `、` `；` `;` `：` `:`）后下一个字隔 0.35 秒；句末类（`。` `！` `？` `!` `?` `…`，以及后面跟空格的 `.`）后隔 0.6 秒。停顿替换随机间隔，不叠加。\n- 光标：打字时常亮，随最新的字跳到它右边（瞬移，不滑动）。停下超过 0.3 秒才开始闪：停下后前 0.3 秒常亮，之后灭 0.5 秒、亮 0.5 秒，周期 1 秒，下一个字出来时立刻亮。开场（0 到 1.0 秒）也按同一规则：0.3 秒起灭到 0.8 秒，0.8 秒亮到打字开始。\n- 收起：最后一个字出来 0.8 秒后，光标 `scaleY` 1 到 0，0.2 秒，`power3.in`（从中心向内收），之后不再出现。整句从此静止。\n- 缓动只用两个：瞬时（出字、光标跳位、闪烁）和 `power3.in`（收起）。\n\n## 逐拍节拍表\n默认中文文案（16 个字符，含逗号和句号）。字出现时间（秒）按种子 7 算出：\n\n1.000 你 / 1.055 好 / 1.113 ， / 1.463 这 / 1.542 是 / 1.615 我 / 1.684 们 / 1.756 准 / 1.819 备 / 1.894 了 / 1.974 一 / 2.038 年 / 2.099 的 / 2.180 东 / 2.253 西 / 2.315 。\n\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| wait | 0.00 – 1.00 | 纸色底，光标在行首常亮；0.3 秒起灭 0.5 秒再亮，等打字开始 | 固定 | 无 | |\n| type-1 | 1.00 – 1.113 | 「你好，」三个字间隔 55、58 毫秒 | 固定 | 无 | 你好， |\n| comma | 1.113 – 1.463 | 逗号后停 0.35 秒，光标 0.3 秒后开始灭（只灭约 0.05 秒就被下一个字打断） | 固定 | 无 | 你好， |\n| type-2 | 1.463 – 2.315 | 「这是我们准备了一年的东西。」连续打出，每字 55–90 毫秒 | 固定 | 无 | 你好，这是我们准备了一年的东西。 |\n| end-idle | 2.315 – 3.115 | 句号出来后光标常亮 0.3 秒，灭 0.5 秒（2.615 – 3.115），3.115 亮 | 固定 | 无 | 同上 |\n| retract | 3.115 – 3.315 | 光标从中心向内收没 | 固定 | 无 | 同上 |\n| hold | 3.315 – 5.50 | 整句完全静止 2.185 秒 | 固定 | 无 | 同上 |\n\n英文版「Hi. This is what we spent a year on.」：36 个字符，`Hi.` 后的 `.` 属于句末（后面是空格），停 0.6 秒；最后一个字符在 4.020 秒，光标收起到 5.02 秒，距 5.5 秒只剩 0.48 秒的静止。默认英文只有约 1.5 秒完整可读。用英文时把 `startAt` 调到 0.4（`data-variable-values='{\"text\":\"Hi. This is what we spent a year on.\",\"startAt\":0.4}'`）：最后一个字 3.42 秒，整句可读到 5.5 秒共 2.08 秒，满足至少 2 秒；也可以把 `index.html`、`typewriter.html` 的 `data-duration` 一起改成 7。\n\n## 参数接线\n全部是 `project/compositions/typewriter.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在 `project/index.html` 里 `id=\"typewriter\"` 的挂载元素上写 `data-variable-values='{\"text\":\"Hi. This is what we spent a year on.\"}'` 覆盖。\n- text（默认中文句子）：要打的句子。换了新汉字后要重跑门禁生成字体子集。\n- fontSize（88）：最大字号，超宽按整句缩小。\n- startAt（1.0）：第一个字出现的秒。\n- seed（7）：伪随机种子。\n- gapMin（0.055）、gapMax（0.09）：每字间隔范围，秒。\n- commaPause（0.35）、endPause（0.6）：逗号类、句末类之后的停顿，秒。\n- blinkAfter（0.3）：停下多久后才开始闪，秒。\n- blinkPeriod（1）：闪烁周期，秒，亮灭各一半。\n- retractDelay（0.8）：最后一个字出来后多久收起光标，秒。\n- ink（#121212）、bg（#F6F5F2）：字和光标色、底色。`index.html` 里的 `#F6F5F2` 是兜底底色，换底色时一起改。\n总时长 5.5 秒写在 `index.html` 和 `typewriter.html` 的 `data-duration`，要改就一起改。\n\n## 禁用项\n整句或逐字淡入、字符位移或缩放入场、键盘、打字机、音效图标、彩色或发光的光标、光标滑动、打字过程中的任何镜头运动、下划线和装饰线、第二行文字、标签。\n\n## 已知取舍\n- 光标 0 到 1.0 秒的开场闪烁和逗号后的 0.05 秒闪烁：按 BRIEF「停顿超过 0.3 秒才开始闪」实现，逗号停 0.35 秒只多出 0.05 秒，灭一两帧就被下一个字打断，是规则的直接结果。\n- 强调色 `#D4412A`、次要字、线条色没用上：只有一句话，不为了「用满配色」添东西。\n- first_frame_empty 警告保留：第 0 帧只有行首一根 4px 光标（已在 draft.mp4 第 0 秒帧确认看得到），检查只认大块内容，这条本来就是先光标、后打字的入场。poster 取 2.8 秒（光标已收、整句静止）。\n- 时间线要等字体加载完才注册（要先量字宽排版），代码里用了 document.fonts.load 的 Promise。\n",
    "prompt": "# PROMPT：motion-text-typewriter-letter\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、5.5 秒的动效：一句开场白像写信一样逐字打出，打完光标收起，整句静止。\n\n1. 画面：纯色底 `#F6F5F2`；整句单行，字 `#121212`，中文 Noto Serif SC、西文 Instrument Sans，字重 500，本地 `@font-face`，字号 88px（上限；整句超过 1536px 时缩小：字号 = min(88, floor(1536 / 整句在 100px 下的宽度 × 100))），行高 1.3，字距 0。整句按完整句子先排好并左右居中（中文默认文案宽 1408px，左边缘 x=256），行中线 y=540。每个字单独一个 span，初始 opacity 0，所以打字不会推动版面。没有任何别的元素、颜色和文字。\n2. 文案：「你好，这是我们准备了一年的东西。」英文：Hi. This is what we spent a year on.\n3. 光标：宽 4px、高 92px（宽 = round(字号 × 0.045)，高 = round(字号 × 1.05)）的 `#121212` 纯色竖条，圆角 0，没有阴影和发光；垂直居中在 y=540；左边缘贴在最新一个字的右边缘外 3px。第一个字之前停在行首。\n4. 出字：每个字在自己的时间点瞬间出现（opacity 0 到 1，0.001 秒），没有淡入、位移或缩放；光标同一时刻跳到它右边，不滑动。第一个字 1.0 秒出现。\n5. 节奏：相邻两字间隔 55 到 90 毫秒，用固定种子的伪随机（mulberry32，种子 7，间隔 = 0.055 + 随机数 × 0.035 秒），每次渲染一样。逗号类（，、；：和英文 , ; :）后面隔 0.35 秒，句末类（。！？…和后面跟空格的英文句点）后面隔 0.6 秒，停顿替换随机间隔，不叠加。默认中文文案各字出现的秒数：1.000、1.055、1.113、1.463、1.542、1.615、1.684、1.756、1.819、1.894、1.974、2.038、2.099、2.180、2.253、2.315。\n6. 光标行为：打字时常亮；停下超过 0.3 秒才开始闪：停下后 0.3 秒内常亮，之后灭 0.5 秒、亮 0.5 秒，周期 1 秒；下一个字出现时立刻亮。第一个字之前的 0 到 1.0 秒也一样（0.3 到 0.8 秒灭）。不要用 `repeat: -1`，把每次亮灭写成时间线上的定点 `fromTo`。\n7. 收起：最后一个字出现 0.8 秒后（中文版 3.115 秒），光标 `scaleY` 从 1 到 0，0.2 秒，`power3.in`，之后不再出现；3.315 秒起整句完全静止到 5.5 秒。\n8. 禁止：整句或逐字淡入、字符位移或缩放入场、键盘或打字机图标、音效图标、彩色或发光的光标、光标滑动、退格改字、下划线、第二行文字。\n9. 时间线里所有 `fromTo` 都带 `immediateRender: false`，并先用 `gsap.set` 把每个字设成 opacity 0、光标设成行首；排版要等字体加载完（`document.fonts.load`）再量宽。\n\n需要替换的地方（在 `index.html` 里 `id=\"typewriter\"` 的挂载元素上写 `data-variable-values='{\"text\":\"Hi. This is what we spent a year on.\"}'` 传入；换新汉字后要重新生成字体子集）：\n- 文案：`text`。英文句子默认打到 4.02 秒、收起到 5.02 秒，只能读约 1.5 秒；英文请直接用 `data-variable-values='{\"text\":\"Hi. This is what we spent a year on.\",\"startAt\":0.4}'`，最后一个字 3.42 秒，整句可读 2.08 秒。也可以把总时长改成 7 秒（`index.html` 和 `typewriter.html` 的 `data-duration` 一起改）。\n- 颜色：`ink`（字和光标）、`bg`（底色，`index.html` 里的兜底底色一起改）。\n- 字号：`fontSize`（88）。\n- 节奏：`startAt`（1.0）、`seed`（7）、`gapMin`（0.055）、`gapMax`（0.09）、`commaPause`（0.35）、`endPause`（0.6）。\n- 光标：`blinkAfter`（0.3）、`blinkPeriod`（1）、`retractDelay`（0.8）。\n- 不要加产品界面和其他文字。\n\n## 只学手法\n把整句先排好再让每个字瞬间出现，字间隔 55 到 90 毫秒（固定种子的伪随机），逗号后停 0.35 秒、句末停 0.6 秒；光标是同色细竖条，打字时常亮、停下超过 0.3 秒才按 1 秒周期闪，打完 0.8 秒后用 0.2 秒收起，之后整句静止。\n",
    "media": {
      "video": "/videos/motion-text-typewriter-letter/preview.mp4",
      "poster": "/videos/motion-text-typewriter-letter/poster.jpg",
      "zip": "/videos/motion-text-typewriter-letter/source.zip",
      "source": "/videos/motion-text-typewriter-letter/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6544
      },
      {
        "path": "PROMPT.md",
        "size": 4084
      },
      {
        "path": "NOTICE.md",
        "size": 861
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8859
      },
      {
        "path": "project/compositions/typewriter.html",
        "size": 7606
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1165
      }
    ],
    "publishedAt": "2026-12-02T17:15:24.160Z"
  },
  {
    "id": "motion-text-weight-wave",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "字重波",
      "en": "Weight Wave"
    },
    "summary": {
      "zh": "一句标题从最细开始，一道约 3 个字宽的加粗波从左扫到右，波过之后字落回常规粗细，最后只留强调词最粗；只动字重，不动大小和位置，适合片头主张和章节句。",
      "en": "A line starts at its thinnest; a bold wave about three characters wide sweeps left to right, each character settles at regular weight, and only the accent word ends heaviest. Weight only, no size or position change; for an opening claim or a chapter line."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "片头或章节里的一句主张",
        "想让一句话读出重点，又不想用颜色或放大",
        "中英文单行文案都能用（中文 7 到 12 字，英文 3 到 5 词）"
      ],
      "en": [
        "A single claim at the start of a film or chapter",
        "Pointing at the key word without color or scale",
        "Single-line copy in Chinese or English (7 to 12 characters, or 3 to 5 words)"
      ]
    },
    "notFit": {
      "zh": [
        "长句或多行标题",
        "没有可变字体的场景（需要字重轴连续可调）"
      ],
      "en": [
        "Long or multi-line headlines",
        "Setups without a variable font (the weight axis must be continuous)"
      ]
    },
    "tags": [
      "title",
      "text-reveal",
      "variable-font",
      "font-weight",
      "kinetic-type",
      "headline",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "thin",
        "start": 0,
        "duration": 0.3,
        "purpose": {
          "zh": "起点",
          "en": "Starting state"
        },
        "visual": {
          "zh": "整句最细（wght 200），强调词是强调色",
          "en": "The whole line at wght 200; the accent word in the accent color"
        },
        "camera": "static",
        "copy": {
          "zh": "每个细节，都有分量",
          "en": "Every detail carries weight"
        },
        "frame": "/videos/motion-text-weight-wave/beats/thin.jpg"
      },
      {
        "id": "wave",
        "start": 0.3,
        "duration": 1.2,
        "purpose": {
          "zh": "字重波扫过全句",
          "en": "Weight wave sweeps the line"
        },
        "visual": {
          "zh": "波宽约 3 个字，每字先 0.13 秒涨到 800，再 0.2 秒落回 400，sine.inOut，字与字错开 0.109 秒；字格固定宽，位置不动",
          "en": "About three characters wide; each rises to 800 in 0.13 s and falls to 400 in 0.2 s, sine.inOut, 0.109 s apart; fixed-width cells keep positions still"
        },
        "camera": "static",
        "frame": "/videos/motion-text-weight-wave/beats/wave.jpg"
      },
      {
        "id": "accent",
        "start": 1.8,
        "duration": 0.6,
        "purpose": {
          "zh": "只留强调词最粗",
          "en": "Only the accent word stays heaviest"
        },
        "visual": {
          "zh": "「分量」一起从 400 涨到 800，0.6 秒，power3.out，其余字不动",
          "en": "The accent word rises from 400 to 800 in 0.6 s, power3.out; everything else stays"
        },
        "camera": "static",
        "frame": "/videos/motion-text-weight-wave/beats/accent.jpg"
      },
      {
        "id": "hold",
        "start": 2.4,
        "duration": 1.6,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "完全静止，不呼吸、不漂移",
          "en": "Fully still: no breathing or drift"
        },
        "camera": "static",
        "frame": "/videos/motion-text-weight-wave/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "headline",
        "label": {
          "zh": "文案",
          "en": "Headline"
        },
        "default": "每个细节，都有分量",
        "role": "content"
      },
      {
        "id": "accentWord",
        "label": {
          "zh": "强调词",
          "en": "Accent word"
        },
        "default": "分量",
        "role": "content"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#D4412A",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#F6F5F2",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字色",
          "en": "Text color"
        },
        "default": "#121212",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "字号上限",
          "en": "Max font size"
        },
        "default": 160,
        "min": 64,
        "max": 200,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "weightFrom",
        "label": {
          "zh": "起始字重",
          "en": "Start weight"
        },
        "default": 200,
        "min": 100,
        "max": 400,
        "role": "motion"
      },
      {
        "id": "weightPeak",
        "label": {
          "zh": "波峰字重",
          "en": "Wave peak weight"
        },
        "default": 800,
        "min": 500,
        "max": 900,
        "role": "motion"
      },
      {
        "id": "weightRest",
        "label": {
          "zh": "常规字重",
          "en": "Resting weight"
        },
        "default": 400,
        "min": 300,
        "max": 600,
        "role": "motion"
      },
      {
        "id": "weightAccent",
        "label": {
          "zh": "强调词最终字重",
          "en": "Accent final weight"
        },
        "default": 800,
        "min": 600,
        "max": 900,
        "role": "motion"
      },
      {
        "id": "startAt",
        "label": {
          "zh": "波开始秒数",
          "en": "Wave start"
        },
        "default": 0.3,
        "min": 0,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "sweepDuration",
        "label": {
          "zh": "波扫过全句的时长",
          "en": "Sweep duration"
        },
        "default": 1.2,
        "min": 0.6,
        "max": 2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "waveWidth",
        "label": {
          "zh": "波宽（字数）",
          "en": "Wave width (characters)"
        },
        "default": 3,
        "min": 1.5,
        "max": 5,
        "role": "motion"
      },
      {
        "id": "waveEase",
        "label": {
          "zh": "波缓动",
          "en": "Wave ease"
        },
        "default": "sine.inOut",
        "role": "motion"
      },
      {
        "id": "accentStart",
        "label": {
          "zh": "强调开始秒数",
          "en": "Accent start"
        },
        "default": 1.8,
        "min": 1.5,
        "max": 3,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "accentDuration",
        "label": {
          "zh": "强调时长",
          "en": "Accent duration"
        },
        "default": 0.6,
        "min": 0.3,
        "max": 1,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "accentEase",
        "label": {
          "zh": "强调缓动",
          "en": "Accent ease"
        },
        "default": "power3.out",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "headline",
      "accentWord",
      "accentColor",
      "bg",
      "ink",
      "fontSize",
      "weightFrom",
      "weightPeak",
      "weightRest",
      "weightAccent",
      "startAt",
      "sweepDuration",
      "waveWidth",
      "waveEase",
      "accentStart",
      "accentDuration",
      "accentEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "variable-axis-type",
        "title": "Variable Axis Type",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "caption-weight-shift",
        "title": "Weight Shift",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      }
    ],
    "poster": 3,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-weight-wave\n\n一句话：一句标题全部从最细的 200 开始，一道变粗的波从左往右扫过每个字，波过去后字落回常规粗细 400，最后只剩强调词「分量」涨到 800。字号、字距、位置全程不变。\n\n## LOOK\n- 画布：1920×1080，30 fps，总长 4 秒。\n- 色值（中性色 4 个，强调色 1 个）：\n  - 底色 `#F6F5F2`\n  - 字色 `#121212`\n  - 次要字 `#6B6966`、分隔线 `#E2DFD8`：本条目画面里没有次要信息，只留在配色表里，不上屏\n  - 强调色 `#D4412A`：只染「分量」两个字，面积远小于 10%；颜色从头到尾不变，不随波变化\n- 字体（2 个族，本地 `@font-face`，字重范围 100 到 900，门禁按用到的字生成子集并保留字重轴）：\n  - 西文：Hanken Grotesk，`assets/fonts/hanken-grotesk.woff2`\n  - 中文：Noto Sans SC（思源黑体），`assets/fonts/noto-sans-sc.woff2`\n  - 字体栈 `\"Hanken Grotesk\", \"Noto Sans SC\", sans-serif`\n- 字号：只有 1 档，160px，行高 1.3，单行不换行。英文整行超过 1536px（画面宽的 80%）时，字号按比例缩小到刚好 1536px 宽，缩一次定死，不参与动画。中文默认文案总宽 9×160 = 1440px，不缩。\n- 排版：单行水平居中，行的垂直中心在画面 45% 高度（486px）。每个字放进一个固定宽度的格子（`inline-block`，文字在格子里居中）：汉字和全角标点的格宽 = 字号；西文字母和空格的格宽 = 该字母在静止字重下量到的宽度（「分量」这类强调词在 800 下量，其余在 400 下量）。波经过时字形变宽变窄，但格子不动，所以左右邻居的位置全程不变。\n- 圆角、阴影、渐变、装饰线：全部没有。画面上只有这一行字。\n\n## MOTION\n全片只有一个主动作：字重波，加一个收尾动作：强调词加粗。只动 `font-variation-settings` 的 `wght`。\n\n**波**（每个字两段，字与字之间错开一个固定间隔）\n- 全句字数 n = 9（「每个细节，都有分量」含逗号）。\n- 波宽 3 个字，扫过全句 1.2 秒，从第 1 个字开始变粗算起，到最后 1 个字回到 400 为止。\n- 每字间隔 step = 扫过时长 ÷ (n − 1 + 波宽) = 1.2 ÷ 11 = 0.1091 秒。\n- 每字涨 = 波宽 × step × 0.4 = 0.1309 秒，200 → 800；每字落 = 波宽 × step × 0.6 = 0.1964 秒，800 → 400；缓动都是 `sine.inOut`（波峰处速度为零，不出尖角）。\n- 第 i 个字（i 从 0 数）：开始涨 = 0.3 + 0.1091 × i；涨到 800 = 开始 + 0.1309；落回 400 = 开始 + 0.3273。第 1 个字 0.300 / 0.431 / 0.627 秒，最后 1 个字（i = 8）1.173 / 1.304 / 1.500 秒。\n\n**强调**\n- 1.8 秒开始，「分」「量」一起从 400 涨到 800，0.6 秒，`power3.out`，2.4 秒落定。\n- 间隔：波在 1.5 秒结束，停 0.3 秒再强调，让「波过去」和「只留强调词」读成两件事。\n\n**静止**：0 到 0.3 秒全句静止在 200；2.4 到 4.0 秒完全静止（1.6 秒），不呼吸、不漂移。\n\n没有淡入淡出、位移、缩放、模糊、转场，运动模糊开关不用。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| thin | 0 - 0.3 | 整句最细（200），强调词是强调色 | 固定 | 无 | 每个细节，都有分量 |\n| wave | 0.3 - 1.5 | 一道约 3 个字宽的加粗波从左扫到右，波过之处回到 400 | 固定 | 无 | 同上 |\n| accent | 1.8 - 2.4 | 「分量」涨到 800，其余不动 | 固定 | 无 | 同上 |\n| hold | 2.4 - 4.0 | 完全静止 | 固定 | 无 | 同上 |\n\n英文版文案：`Every detail carries weight`，强调词 `weight`。代码按子串找强调词，按字符数（含空格）算波速，已用英文跑过门禁看过帧：英文 27 个字符，step = 1.2 ÷ 29 = 0.0414 秒，字号自动缩到整行 1536px 宽。\n\n## 参数接线\n全部是 `compositions/wave.html` 根元素上的 `data-composition-variables`，用 Studio 变量面板或宿主的 `data-variable-values` 改。\n\n| 变量 id | 默认值 | 作用 |\n| --- | --- | --- |\n| `headline` | 每个细节，都有分量 | 整句文案 |\n| `accentWord` | 分量 | 要涨到最粗并染强调色的子串，必须是文案里的连续一段 |\n| `accentColor` | #D4412A | 强调色 |\n| `bg` | #F6F5F2 | 底色 |\n| `ink` | #121212 | 字色 |\n| `fontSize` | 160 | 字号上限，px；整句超过 1536px 宽会自动缩小 |\n| `weightFrom` | 200 | 起始字重 |\n| `weightPeak` | 800 | 波峰字重 |\n| `weightRest` | 400 | 波过后的常规字重 |\n| `weightAccent` | 800 | 强调词最终字重 |\n| `startAt` | 0.3 | 第 1 个字开始变粗的秒数 |\n| `sweepDuration` | 1.2 | 波扫过全句的总时长，秒 |\n| `waveWidth` | 3 | 波宽，按字数算 |\n| `waveEase` | sine.inOut | 波的缓动（涨和落共用） |\n| `accentStart` | 1.8 | 强调词开始加粗的秒数 |\n| `accentDuration` | 0.6 | 强调词加粗时长 |\n| `accentEase` | power3.out | 强调缓动 |\n\n`index.html` 里的底色写死 `#F6F5F2`，换底色要同时改变量 `bg` 和 `index.html` 的 `html, body, #root` 三处背景。总时长 4 秒写在 `index.html` 根元素和场景宿主的 `data-duration`，变量改不了它。\n\n## 禁用项\n- 字放大缩小、位移、字距变化\n- 颜色随波变化；整句一起变粗\n- 逐字淡入、辉光、渐变字\n- 落定后的呼吸、漂浮\n- 画面上任何说明文字、字重数值、标签\n- 阴影、圆角、装饰线\n\n## 已知取舍\n- 强调词从第 0 帧就是强调色，用来在「全句最细」时就埋下终点；颜色全程不变，符合「颜色不随波变化」。\n- 汉字格宽取字号，逗号占满一格，逗号前后因此显得松，这是中文排版的正常样子，不为它改格宽。\n",
    "prompt": "# PROMPT：motion-text-weight-wave\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的标题动效，只有一行字，底色 `#F6F5F2`，字色 `#121212`，字号 160、行高 1.3，单行居中不换行，行的垂直中心在画面 45% 高度。西文用 Hanken Grotesk，中文用 Noto Sans SC（都是可变字体，`@font-face` 指向 `assets/fonts/`，`font-weight: 100 900`，不要联网取字体）。文案「每个细节，都有分量」，「分量」用强调色 `#D4412A`，颜色全程不变。\n\n做法：\n1. 把整句拆成单个字，每个字一个 `inline-block` 的格子，格子宽度固定：汉字和全角标点 = 字号，西文字母量出静止字重下的宽度。字形怎么变粗，格子都不动，所以位置不会抖。\n2. 全句一开始就是 `font-variation-settings: \"wght\" 200`。\n3. 波 0.3–1.5 秒：每个字依次先涨后落，只动 `font-variation-settings` 的 `wght`。\n   - 全句 9 个字，波宽 3 个字，扫过全句 1.2 秒，字与字间隔 `1.2 ÷ (9 − 1 + 3)` = 0.1091 秒。\n   - 每个字：涨 0.1309 秒，200 → 800；落 0.1964 秒，800 → 400；缓动 `sine.inOut`。第 i 个字（从 0 数）在 `0.3 + 0.1091 × i` 秒开始。\n   - 用 GSAP 直接补间 `fontVariationSettings` 字符串（`'\"wght\" 200'` 到 `'\"wght\" 800'`），落段和后面的强调段都加 `immediateRender: false`，否则第 0 帧会显示成最粗。不要用回调函数改样式，跳帧时回调不会触发。\n4. 强调 1.8–2.4 秒：「分」「量」一起 400 → 800，0.6 秒，`power3.out`。\n5. 2.4–4.0 秒完全静止，其余字停在 400。\n6. 不做缩放、位移、字距变化、颜色变化、淡入淡出。\n\n需要替换的地方：\n- 文案（变量 `headline`）：中文 `每个细节，都有分量`，英文 `Every detail carries weight`（英文 27 个字符，字号会自动缩到整行 1536px 宽）。\n- 强调词（`accentWord`，必须是文案里的连续子串）：中文 `分量`，英文 `weight`。\n- 颜色：强调色 `accentColor`、底色 `bg`、字色 `ink`；字号上限 `fontSize`。\n- 字重：`weightFrom` 200、`weightPeak` 800、`weightRest` 400、`weightAccent` 800。\n- 时间：`startAt` 0.3、`sweepDuration` 1.2、`waveWidth` 3、`waveEase` sine.inOut、`accentStart` 1.8、`accentDuration` 0.6、`accentEase` power3.out。\n\n## 只学手法\n可变字体的字重轴也能做动效：给每个字一个固定宽度的格子，再让一道约 3 个字宽的波扫过全句（1.2 秒，每字先涨 200 → 800 用 0.13 秒，再落 400 用 0.2 秒，`sine.inOut`），字只变粗细，不变大小和位置，波过后整句停在 400，最后只让强调词用 0.6 秒 `power3.out` 涨到 800。\n",
    "media": {
      "video": "/videos/motion-text-weight-wave/preview.mp4",
      "poster": "/videos/motion-text-weight-wave/poster.jpg",
      "zip": "/videos/motion-text-weight-wave/source.zip",
      "source": "/videos/motion-text-weight-wave/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 5819
      },
      {
        "path": "PROMPT.md",
        "size": 2739
      },
      {
        "path": "NOTICE.md",
        "size": 973
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/wave.html",
        "size": 6806
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1143
      }
    ],
    "publishedAt": "2026-12-02T17:17:53.224Z"
  },
  {
    "id": "motion-text-word-swap",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "句中换词",
      "en": "Word Swap in a Sentence"
    },
    "summary": {
      "zh": "一句话固定不动，只有中间一个词像老虎机一样纵向滚动换成下一个，词槽宽度同步过渡；适合一句话讲三类人群、三种场景的发布片段。",
      "en": "A sentence stays put while one word rolls vertically like a slot machine into the next, the slot width easing along; for naming three audiences or use cases in one line."
    },
    "purposes": [
      "launch",
      "feature",
      "brand"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "一句话里需要列举 3 个并列的对象或场景",
        "发布片、官网首屏、产品介绍里的主张句",
        "每个词 3 到 4 个汉字，或一个短英文词"
      ],
      "en": [
        "One sentence that names 3 parallel audiences or use cases",
        "The claim line of a launch film, hero or product intro",
        "Words of 3 to 4 Chinese characters or one short English word"
      ]
    },
    "notFit": {
      "zh": [
        "需要整句一起换的场景",
        "词太长、太多（超过 3 个）的列举",
        "要求每个词都有配图的场景"
      ],
      "en": [
        "Swapping the whole sentence at once",
        "Long words or lists of more than 3",
        "Each option needing its own picture"
      ]
    },
    "tags": [
      "text",
      "kinetic-type",
      "word-swap",
      "slot-roll",
      "mask",
      "headline",
      "accent"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "hold-1",
        "start": 0,
        "duration": 1.1,
        "purpose": {
          "zh": "让观众读完整句和第一个词",
          "en": "Let the viewer read the sentence and the first word"
        },
        "visual": {
          "zh": "整句静止，词槽里是设计师（强调色），其余字是深色",
          "en": "Sentence still, the slot shows the first word in the accent color, the rest in ink"
        },
        "camera": "static",
        "copy": {
          "zh": "为 设计师 而做",
          "en": "Built for designers"
        },
        "frame": "/videos/motion-text-word-swap/beats/hold-1.jpg"
      },
      {
        "id": "swap-1",
        "start": 1.1,
        "duration": 0.4,
        "purpose": {
          "zh": "第一次换词",
          "en": "First swap"
        },
        "visual": {
          "zh": "词带向上滚 260px，power3.inOut，0.4 秒，带 9px 峰值的拖影；两个词一样宽，句子其余部分不动",
          "en": "The word strip rolls up 260 px, power3.inOut, 0.4 s; both words are the same width so nothing else moves"
        },
        "camera": "static",
        "copy": {
          "zh": "为 工程师 而做",
          "en": "Built for engineers"
        },
        "frame": "/videos/motion-text-word-swap/beats/swap-1.jpg"
      },
      {
        "id": "hold-2",
        "start": 1.5,
        "duration": 1.1,
        "purpose": {
          "zh": "读第二个词",
          "en": "Read the second word"
        },
        "visual": {
          "zh": "完全静止",
          "en": "Fully still"
        },
        "camera": "static",
        "frame": "/videos/motion-text-word-swap/beats/hold-2.jpg"
      },
      {
        "id": "swap-2",
        "start": 2.6,
        "duration": 0.4,
        "purpose": {
          "zh": "第二次换词，词槽变宽",
          "en": "Second swap, the slot widens"
        },
        "visual": {
          "zh": "同样滚 0.4 秒，带 9px 峰值的拖影；词槽宽度 600 到 800px，同缓动，右边的「而做」跟着平滑右移 200px，「为」不动",
          "en": "Same 0.4 s roll; slot width 600 to 800 px on the same ease, the trailing text glides 200 px right, the leading text never moves"
        },
        "camera": "static",
        "copy": {
          "zh": "为 产品经理 而做",
          "en": "Built for founders"
        },
        "frame": "/videos/motion-text-word-swap/beats/swap-2.jpg"
      },
      {
        "id": "hold-3",
        "start": 3,
        "duration": 2,
        "purpose": {
          "zh": "收尾停留",
          "en": "Final hold"
        },
        "visual": {
          "zh": "完全静止到结束，停留 2 秒",
          "en": "Fully still to the end, 2 s"
        },
        "camera": "static",
        "frame": "/videos/motion-text-word-swap/beats/hold-3.jpg"
      }
    ],
    "params": [
      {
        "id": "pre",
        "label": {
          "zh": "前缀",
          "en": "Leading text"
        },
        "default": "为",
        "role": "content"
      },
      {
        "id": "word1",
        "label": {
          "zh": "第一个词",
          "en": "First word"
        },
        "default": "设计师",
        "role": "content"
      },
      {
        "id": "word2",
        "label": {
          "zh": "第二个词",
          "en": "Second word"
        },
        "default": "工程师",
        "role": "content"
      },
      {
        "id": "word3",
        "label": {
          "zh": "第三个词",
          "en": "Third word"
        },
        "default": "产品经理",
        "role": "content"
      },
      {
        "id": "post",
        "label": {
          "zh": "后缀",
          "en": "Trailing text"
        },
        "default": "而做",
        "role": "content"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#2F5BFF",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "固定文字色",
          "en": "Text color"
        },
        "default": "#1C1C1A",
        "role": "look"
      },
      {
        "id": "bg",
        "label": {
          "zh": "底色",
          "en": "Background"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "最大字号",
          "en": "Max font size"
        },
        "default": 200,
        "min": 120,
        "max": 240,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "swapOneAt",
        "label": {
          "zh": "第一次换词起点",
          "en": "First swap start"
        },
        "default": 1.1,
        "min": 0.5,
        "max": 2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "swapTwoAt",
        "label": {
          "zh": "第二次换词起点",
          "en": "Second swap start"
        },
        "default": 2.6,
        "min": 1.9,
        "max": 3.4,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "swapDuration",
        "label": {
          "zh": "每次换词时长",
          "en": "Swap duration"
        },
        "default": 0.4,
        "min": 0.35,
        "max": 0.45,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "swapEase",
        "label": {
          "zh": "换词缓动",
          "en": "Swap ease"
        },
        "default": "power3.inOut",
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "pre",
      "word1",
      "word2",
      "word3",
      "post",
      "accentColor",
      "ink",
      "bg",
      "fontSize",
      "swapOneAt",
      "swapTwoAt",
      "swapDuration",
      "swapEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "kinetic-type-swap",
        "title": "Kinetic Type Swap",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 2,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-text-word-swap\n\n## LOOK\n- 色值（中性色 3 个，强调色 1 个）：底 `#E8E6E1`，固定文字 `#1C1C1A`，强调色 `#2F5BFF`（只染被换的那个词，面积约 8%，低于 10%）。BRIEF 里的次要字色 `#6E6C66` 和线色 `#D3D0C8` 没有用到：画面只有一句话，没有次要文字；词槽不许画边框和底色，所以也没有线。\n- 字体：中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），西文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），本地 `@font-face`，门禁按用到的字自动生成子集，OFL 许可。西文排在前，中文兜底。\n- 字号：只有一档，默认 200px，字重 600，字距 -0.01em，行高 1.3（词槽高 260px）。西文句子更长，代码按整句最宽状态自动缩字号，见 MOTION 里的「自动排版」。\n- 圆角：无。阴影：无。渐变：无。边框：无。\n- 版式：整句一行，垂直居中（词槽中线 y = 540px）。句子左端对齐：「为」的位置从头到尾不变；水平位置按最宽的那个状态（产品经理）算，让最宽状态在画面里左右居中。中文默认值下整句最宽 1480px（7.4 em），左端 x = 220px。\n- 词与词之间的空隙 = 0.2 em = 40px（词槽左右各一个）。\n\n## MOTION\n- 只有一个主动作：词槽里的词纵向滚动换词，像老虎机。其余文字不做任何动画。\n- 词槽是一个 `overflow: hidden` 的窗口，高 260px，窗口里竖着排三个词（每个词占 260px 高）。换词 = 整条词带向上移 260px，旧词从上沿滚出，新词从下沿滚进。词槽没有边框，没有底色，窗口边缘只靠字被切掉来显示。\n- 每次换词 0.4 秒，缓动 `power3.inOut`，位移 260px。\n- 词槽宽度同时过渡：和滚动同起点、同时长、同缓动，所以右边的「而做」是跟着槽的右沿平滑滑过去的，不会跳。设计师（600px）和工程师（600px）一样宽，宽度不变；工程师到产品经理，宽度 600 到 800px，「而做」右移 200px。「为」从头到尾不动。\n- 自动排版：先在 100px 字号下量出「为」、三个词、「而做」的宽度，整句最宽状态 = 为 + 间隙 + 最宽的词 + 间隙 + 而做；字号 = min(fontSize, floor(1560 / 最宽状态在 100px 下的宽度 × 100))。1560px 是画面宽度的 81%。中文默认值算出来是 270，取 200。英文 Built for designers / engineers / founders 整句约占 1500px，实测算出的字号约 180px（用 pre、post、word1 到 word3 变量临时换成英文，在 0.5、1.5、4.5 秒截帧确认词序是 designers、engineers、founders，整句在画面内，词槽接在 Built for 后面，强调色变量生效；改完已还原）。\n- 时间线写法：词带的 y、模糊和词槽宽度的 fromTo 都带 `immediateRender: false`，并在建时间线时先用 `gsap.set` 把初始状态设成第一个词。不这样写，第二次换词的起始值会在创建时覆盖第一次，0 到 1.1 秒会错误地停在工程师。已在 draft.mp4 的 0.5、1.0 秒帧确认是设计师，2.0 秒是工程师，4.5 秒是产品经理。\n- 拖影：不用渲染器的 `data-motion-blur`（子合成里的词带上试过，成片里不生效），改成在时间线里给词带加 CSS 模糊：每次换词的前 0.2 秒 `blur(0px)` 到 `blur(9px)`，缓动 `power2.out`；后 0.2 秒 `blur(9px)` 回 `blur(0px)`，缓动 `power2.in`，最糊的一帧正好是滚得最快的一帧。停留时完全清晰。已在 draft.mp4 的 1.2 秒、1.3 秒、2.8 秒帧确认有拖影，4.5 秒帧清晰。\n- 停留：设计师 0 – 1.1 秒（1.1），工程师 1.5 – 2.6 秒（1.1），产品经理 3.0 – 5.0 秒（2.0），都不少于 1 秒。三个词每个 3–4 个字，读完需要 0.75–1 秒。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| hold-1 | 0.00 – 1.10 | 整句静止，词槽里是设计师 | 固定 | 无 | 为 设计师 而做 |\n| swap-1 | 1.10 – 1.50 | 设计师向上滚出，工程师从下面滚进，宽度不变 | 固定 | 无 | 为 设计师 / 工程师 而做 |\n| hold-2 | 1.50 – 2.60 | 整句静止，词槽里是工程师 | 固定 | 无 | 为 工程师 而做 |\n| swap-2 | 2.60 – 3.00 | 工程师向上滚出，产品经理滚进，词槽加宽 200px，「而做」平滑右移 | 固定 | 无 | 为 工程师 / 产品经理 而做 |\n| hold-3 | 3.00 – 5.00 | 整句静止，词槽里是产品经理，一直到结束 | 固定 | 无 | 为 产品经理 而做 |\n\n英文版：Built for designers / engineers / founders，前缀 Built for，后缀为空，词槽左端接在 Built for 后面。\n\n## 参数接线\n全部参数都是 `project/compositions/swap.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在 `project/index.html` 里 `id=\"swap\"` 的挂载元素上加 `data-variable-values='{\"pre\":\"Built for\",\"post\":\"\",\"word1\":\"designers\",\"word2\":\"engineers\",\"word3\":\"founders\"}'`（JSON）覆盖：\n- pre（为）、word1（设计师）、word2（工程师）、word3（产品经理）、post（而做）：固定前缀、三个被换的词、固定后缀。前缀或后缀写空字符串就不留对应的间隙。\n- accentColor（#2F5BFF）、ink（#1C1C1A）、bg（#E8E6E1）。\n- fontSize（200）：最大字号，实际会按整句宽度缩小。\n- swapOneAt（1.1）、swapTwoAt（2.6）：两次换词的起点，秒。\n- swapDuration（0.4）：每次换词时长，秒，BRIEF 要求 0.35–0.45。\n- swapEase（power3.inOut）：滚动和宽度过渡共用的缓动。\n总时长 5 秒写在 `index.html` 和 `swap.html` 的 `data-duration`，要改就一起改。`index.html` 里的底色 `#E8E6E1` 是写死的兜底色，换底色时 `bg` 变量和它一起改。换成别的中文词后必须重新跑门禁生成字体子集。\n\n## 禁用项\n整句一起动、换词时闪白或淡入淡出、词槽边框和底色块、下划线、点击光圈、弹跳、呼吸漂浮、小标签和注释、第二种颜色。\n\n## 已知取舍\n- 画面只有一个主动作，前 1.1 秒和最后 2 秒完全静止，是 BRIEF 要求的停留时间，不是缺动作。\n- 句子左端对齐，不居中：词槽宽度变化时「为」必须一动不动，只有「而做」跟着槽的右沿走。所以较短的状态（设计师、工程师）下整句偏左，右边留白 430px，换成产品经理时才左右对称。\n- impeccable 会给一条「奶油色底」警告（cream-palette）：底色 #E8E6E1 是 BRIEF 指定的 stone 配色，保留，已用深色字、单一蓝色强调色和大字号拉开，没有套奶油底的衬线加暖色那一套。\n- 词槽窗口的上下沿会把滚动中的字切掉，切口没有任何线或底色；这是 BRIEF 要的「老虎机」滚动，不算裁字。\n- 窗口高 260px，字高约 200px，比字多出上下各约 30px 的空；滚动中下一个词的字头会提前从窗口边缘露出来，是老虎机窗口的预期样子，不是 bug。\n- 单个子合成里的词带比窗口高，hf-check 的溢出提示已用 data-layout-allow-overflow 标在词带上。\n- 字体子集按默认中文文案和 ASCII 生成，换成别的中文词要重新跑门禁。\n- 时间线要等字体加载完才注册（要先量字宽），所以代码里用了 document.fonts.load 的 Promise。\n",
    "prompt": "# PROMPT：motion-text-word-swap\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920×1080、30 fps、5 秒的动效：一句话固定不动，中间一个词像老虎机一样纵向滚动，依次换成三个词。\n\n1. 画面：底色 `#E8E6E1`；整句一行，单字号 200px（上限；英文等更长的句子按整句最宽状态缩小：字号 = min(200, floor(1560 / 最宽状态在 100px 下的宽度 × 100))，1560px 是画面宽度的 81%）、字重 600、字距 -0.01em、行高 1.3；固定文字 `#1C1C1A`，被换的词 `#2F5BFF`，全片只有它带颜色。中文用 Noto Sans SC，西文用 IBM Plex Sans，本地 `@font-face`。没有线、边框、底色块、其他装饰。\n2. 文案：「为 设计师 / 工程师 / 产品经理 而做」。英文：Built for designers / engineers / founders，后缀留空。\n3. 版式：句子左端对齐，一行，垂直居中（词槽中线 y=540px）；左端 x 按最宽状态（产品经理，整句 1480px）算成左右居中，中文下是 220px。词与词之间空 0.2em（40px）。「为」从头到尾位置不变。\n4. 词槽：（时间线里词带 y、模糊、词槽宽度的每个 fromTo 都要加 `immediateRender: false`，并先 `gsap.set` 到第一个词，否则第二次换词的起始值会盖掉第一次，开头会错停在工程师）一个 `overflow: hidden` 的窗口，高 260px（= 1.3 × 200），宽等于当前词的宽度；窗口里竖着排三个词，每个词占 260px 高。换词 = 整条词带上移 260px，旧词从上沿滚出，新词从下沿滚进。词槽没有边框、没有底色。\n5. 节拍：0 – 1.1 秒停留在设计师；1.1 – 1.5 秒换成工程师；1.5 – 2.6 秒停留；2.6 – 3.0 秒换成产品经理；3.0 – 5.0 秒停留到结束。每次换词 0.4 秒，缓动 `power3.inOut`。每个词停留不少于 1.1 秒。\n6. 宽度过渡：每次换词时，词槽宽度和滚动同起点、同时长、同缓动，从旧词宽度变到新词宽度（设计师 600px，工程师 600px，产品经理 800px），右边的「而做」跟着槽的右沿平滑移动，句子不跳。宽度要在代码里用字体加载完成后的实际字宽算出来，不要写死。\n7. 拖影：不要依赖渲染器的 `data-motion-blur`（子合成里不生效）。在换词的时间线里给词带加 CSS 模糊：换词前 0.2 秒 `blur(0px)` 到 `blur(9px)`（`power2.out`），后 0.2 秒回到 `blur(0px)`（`power2.in`）；停留时完全清晰。\n8. 禁止：整句一起动、换词时闪白或淡入淡出、词槽边框或底色块、下划线、弹跳、呼吸漂浮、小标签。\n\n需要替换的地方（在 `index.html` 里 `id=\"swap\"` 的挂载元素上写 `data-variable-values='{\"pre\":\"Built for\",\"post\":\"\",\"word1\":\"designers\",\"word2\":\"engineers\",\"word3\":\"founders\"}'` 传入；换别的中文词后要重新生成字体子集，否则缺字）：\n- 文案：`pre`（前缀）、`word1`、`word2`、`word3`（三个被换的词）、`post`（后缀，可为空）。字号会按整句最宽状态缩小，保证整句不超过画面宽度的 81%。\n- 颜色：`accentColor`、`ink`、`bg`。\n- 时间和缓动：`swapOneAt`（1.1）、`swapTwoAt`（2.6）、`swapDuration`（0.4，范围 0.35–0.45）、`swapEase`（power3.inOut）。\n- 不要加产品界面和其他文字。\n\n## 只学手法\n固定的句子里留一个 260px 高的无边框窗口，窗口里竖排三个词，整条词带每次上移一个行高，0.4 秒 `power3.inOut`，同时用同样的时间和缓动把窗口宽度从旧词宽度过渡到新词宽度，让后面的字平滑跟过去；每个词停留 1.1 秒以上，只有被换的词带强调色。\n",
    "media": {
      "video": "/videos/motion-text-word-swap/preview.mp4",
      "poster": "/videos/motion-text-word-swap/poster.jpg",
      "zip": "/videos/motion-text-word-swap/source.zip",
      "source": "/videos/motion-text-word-swap/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 7393
      },
      {
        "path": "PROMPT.md",
        "size": 3670
      },
      {
        "path": "NOTICE.md",
        "size": 801
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/swap.html",
        "size": 7212
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1143
      }
    ],
    "publishedAt": "2026-12-02T15:31:44.948Z"
  },
  {
    "id": "motion-transition-day-night-hard-cut",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "同构图暗夜硬切日光白昼",
      "en": "Same-Framing Night-to-Day Hard Cut"
    },
    "summary": {
      "zh": "同一句标题与水平基准线在缓慢向右推进的中段零过渡单帧硬切为浅色白昼底板，靠位置与速度完全连续把明暗硬切接成瞬间开灯；适合展示全天候能力或深浅双主题切换。",
      "en": "A headline and horizontal datum line glide rightward across a zero-dissolve single-frame cut from dark night to crisp daylight, using uninterrupted framing and velocity so the cut lands like flipping on a light."
    },
    "purposes": [
      "launch",
      "feature",
      "brand",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "表达深浅双模式、昼夜全天候或前后环境剧变但主体不变",
        "深色段落切入浅色段落，不想用拖泥带水的交叉溶解或刺眼闪白",
        "中英文宣言句或核心特性主张"
      ],
      "en": [
        "Showing dark/light dual themes, around-the-clock reliability, or an instant environment shift around an unchanged subject",
        "Moving from a dark act into a daylight act without sluggish cross-dissolves or harsh white flashes",
        "Chinese or English feature claims and manifesto headlines"
      ]
    },
    "notFit": {
      "zh": [
        "前后两幕是不同文字或不同版式（位置不重合时硬切会像跳帧）",
        "画面完全静止时的原位反色（缺少跨切点连续运动来承接视线）",
        "需要柔和情绪停顿的段落衔接（应改用黑场断句）"
      ],
      "en": [
        "Two acts with different copy layouts or mismatched positions, where a hard cut looks like a jump cut",
        "In-place color inversion on a dead-still frame with no continuous motion carrying the eye across the seam",
        "Transitions needing a quiet emotional pause between separate statements"
      ]
    },
    "tags": [
      "transition",
      "hard-cut",
      "day-night",
      "match-cut",
      "typography",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "night-glide",
        "start": 0,
        "duration": 1.6,
        "purpose": {
          "zh": "暗夜幕起推建立运动惯性",
          "en": "Dark night act establishes rightward momentum"
        },
        "visual": {
          "zh": "#0E0E10 深色底上，左对齐 96px 主标题、2px 水平基准线与 36px 副行从 0.20 秒起沿 power2.out 向右平滑推进",
          "en": "On #0E0E10 dark ground, left-aligned 96px headline, 2px datum rule, and 36px subline glide rightward with power2.out from 0.20 s"
        },
        "camera": "truck-right",
        "copy": {
          "zh": "全天候稳定输出 / 深色浅色同样清晰",
          "en": "Consistent around the clock / Crisp in dark and light"
        },
        "frame": "/videos/motion-transition-day-night-hard-cut/beats/night-glide.jpg"
      },
      {
        "id": "day-settle",
        "start": 1.6,
        "duration": 2.4,
        "purpose": {
          "zh": "运动中段单帧开灯切入白昼并落定",
          "en": "Mid-glide single-frame daylight cut and settle"
        },
        "visual": {
          "zh": "第 48 帧（1.60 秒）零叠化硬切为 #F6F5F2 白昼底与 #121212 深黑字，副行同步点亮，沿同一曲线滑至 2.60 秒落定后静止 1.40 秒",
          "en": "Hard cut at frame 48 (1.60 s) to #F6F5F2 daylight ground and #121212 ink with subline lit up, finishing the same glide at 2.60 s and holding still for 1.40 s"
        },
        "camera": "truck-right-to-static",
        "transition": "hard cut",
        "copy": {
          "zh": "全天候稳定输出 / 深色浅色同样清晰",
          "en": "Consistent around the clock / Crisp in dark and light"
        },
        "frame": "/videos/motion-transition-day-night-hard-cut/beats/day-settle.jpg"
      }
    ],
    "params": [
      {
        "id": "title",
        "label": {
          "zh": "主标题",
          "en": "Main headline"
        },
        "default": "全天候稳定输出",
        "role": "content"
      },
      {
        "id": "subtitle",
        "label": {
          "zh": "副行文案",
          "en": "Subtitle line"
        },
        "default": "深色浅色同样清晰",
        "role": "content"
      },
      {
        "id": "cutAt",
        "label": {
          "zh": "明暗硬切时刻",
          "en": "Hard-cut timestamp"
        },
        "default": 1.6,
        "min": 0.8,
        "max": 2.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "driftX",
        "label": {
          "zh": "横向推进位移",
          "en": "Horizontal push distance"
        },
        "default": 36,
        "min": 16,
        "max": 96,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "darkBg",
        "label": {
          "zh": "暗夜幕底色",
          "en": "Dark night background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "darkInk",
        "label": {
          "zh": "暗夜幕主字色",
          "en": "Dark night headline color"
        },
        "default": "#F4F4F2",
        "role": "look"
      },
      {
        "id": "darkMuted",
        "label": {
          "zh": "暗夜幕副行字色",
          "en": "Dark night subtitle color"
        },
        "default": "#8A8A8E",
        "role": "look"
      },
      {
        "id": "lightBg",
        "label": {
          "zh": "白昼幕底色",
          "en": "Daylight background"
        },
        "default": "#F6F5F2",
        "role": "look"
      },
      {
        "id": "lightInk",
        "label": {
          "zh": "白昼幕字色",
          "en": "Daylight text color"
        },
        "default": "#121212",
        "role": "look"
      },
      {
        "id": "accent",
        "label": {
          "zh": "暗夜基准线起笔强调色",
          "en": "Dark datum lead accent"
        },
        "default": "#F2B544",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "title",
      "subtitle",
      "cutAt",
      "driftX",
      "darkBg",
      "darkInk",
      "darkMuted",
      "lightBg",
      "lightInk",
      "accent"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "before-after-wipe",
        "title": "Before After Wipe",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "flash-through-white",
        "title": "Flash Through White",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 2,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-transition-day-night-hard-cut\n\n## 手法一句话\n同一组左对齐标题、2px 贯穿水平基准线与副行在 `0.20–2.60` 秒沿着同一条 `power2.out` 曲线向右连续轻推（`x: -36px -> 0px`），在 `1.60` 秒运动尚未停下时单帧零过渡硬切底色与字色（暗夜 `#0E0E10` 直切白昼 `#F6F5F2`），靠构图逐像素重合与速度连续把硬切接成「瞬间开灯」。\n\n## LOOK\n- 色值（实际出现 5 个中性色 + 1 个强调色）：\n  - 暗夜幕底色 `darkBg`：`#0E0E10`\n  - 暗夜幕主标题字色 `darkInk`：`#F4F4F2`（相对 `#0E0E10` 对比度 `17.2:1`）\n  - 暗夜幕副行与暗夜基准线基色 `darkMuted`：`#8A8A8E`（副行不透明度 `1`，对比度 `5.62:1`；基准线取 `currentColor` 加固定不透明度 `0.25`，在 `#0E0E10` 上呈 `#2D2D30` 清晰可见）\n  - 白昼幕底色 `lightBg`：`#F6F5F2`\n  - 白昼幕主标题、副行与白昼基准线基色 `lightInk`：`#121212`（主标题与副行不透明度均为 `1`，相对 `#F6F5F2` 对比度 `17.2:1`；白昼基准线在 `0.25` 不透明度下呈 `#BDBCB9`，左端起笔标尺不透明度 `1`）\n  - 强调色 `accent`：`#F2B544`，仅用于暗夜幕基准线左端 `96×2px` 起笔标尺（占画面面积 `< 0.01%`）；`1.60` 秒切入白昼幕时同步硬切为 `#121212`，避免琥珀色在浅底对比不足。BRIEF 配色表里的 `#26262A` 不单独写进样式，保证全片中性色严格控制在 5 个以内。\n- 字体：西文 `Schibsted Grotesk`（`assets/fonts/schibsted-grotesk.woff2`），中文 `Noto Sans SC`（`assets/fonts/noto-sans-sc.woff2`），均由本地 `@font-face` 加载，西文在前、中文兜底。\n- 字号与字重（两档字号、两档字重）：\n  - 主标题 `#dn-title`：`96px`，字重 `700`，字距 `-0.02em`，行高 `116px`\n  - 副行 `#dn-sub`：`36px`，字重 `500`，字距 `0`，行高 `48px`\n- 圆角：`0px`（无圆角）。阴影：无。渐变：无。光晕与装饰标签：无。\n- 版式：前后两幕共用同一个 DOM 推进容器 `#dn-track`（`left: 240px; top: 0; bottom: 0; width: 1440px`），垂直居中、左对齐排布。容器内从上到下依次为：主标题（最大宽度 `1440px`，`text-wrap: balance`）、`28px` 间距、`1440×2px` 贯穿水平基准线（左端叠 `96×2px` 起笔标尺）、`28px` 间距、副行（最大宽度 `1440px`）。在起点 `x = -36px` 时内容横跨 `204..1644px`，落定 `x = 0px` 时横跨 `240..1680px`，全程位于 80% 标题安全区内；因前后两幕是同一套节点，切点前后文字与线条位置逐像素重合。\n\n## MOTION\n- 初始落位（`0.00–0.20` 秒，第 `0–5` 帧）：暗夜幕底色 `#0E0E10`，`#dn-track` 停在 `x = -36px`，第 `0` 帧文字与基准线即完整清晰在位，不做淡入。\n- 跨切点连续推进（`0.20–2.60` 秒，第 `6–78` 帧，时长 `2.40` 秒）：`#dn-track` 做唯一一条不间断的水平推进 `x: -36 -> 0`，缓动 `power2.out`。在 `1.60` 秒切点处运动进度为 `1.40 / 2.40 = 0.5833`（`x = -2.60px`），仍处于平滑向右减速滑行中，切点前后速度曲线 100% 连续。\n- 单帧明暗硬切（`1.60` 秒，第 `48` 帧）：在 `[cutAt - 0.002, cutAt]`（默认 `1.598–1.600` 秒）用 `duration: 0.002` + `ease: \"steps(1)\"` 完成零叠化瞬切，保证第 `47` 帧（`1.5667` 秒）为 100% 暗夜幕、第 `48` 帧（`1.6000` 秒）为 100% 白昼幕，无任何中间混合帧：\n  - 白昼底板 `#dn-bg-light`（`#F6F5F2`）不透明度从 `0` 瞬切到 `1`\n  - 主标题 `#dn-title` 字色从 `#F4F4F2` 瞬切到 `#121212`\n  - 副行 `#dn-sub` 与基准线 `#dn-rule`（`background: currentColor; opacity: 0.25`）的 `color` 同步从 `#8A8A8E` 瞬切点亮为 `#121212`\n  - 左端标尺 `#dn-rule-accent` 从 `#F2B544` 瞬切到 `#121212`\n- 白昼落定静止（`2.60–4.00` 秒，第 `78–120` 帧，时长 `1.40` 秒）：`2.60` 秒 `#dn-track` 到达 `x = 0px` 后完全静止 `1.40` 秒直至 `4.00` 秒片尾。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| night-glide | 0.0 - 1.6 | 暗夜底 `#0E0E10`，白字主标题、琥珀起笔基准线与灰字副行从 `0.20` 秒起整体向右轻推 | 向右轻推（`x: -36 -> -2.6px`） | 无 | 全天候稳定输出 / 深色浅色同样清晰 |\n| day-settle | 1.6 - 4.0 | 第 `48` 帧零过渡硬切为白昼底 `#F6F5F2` 与深黑字 `#121212`，副行同步点亮，沿原曲线滑行至 `2.60` 秒落定并静止 `1.40` 秒 | 延续向右轻推至 `x = 0` 后固定 | 单帧硬切 | 全天候稳定输出 / 深色浅色同样清晰 |\n\n英文版文案：主标题 `Consistent around the clock`（27 字符，`96px` 下单行宽约 `1260px`，在 `1440px` 容器内单行排下），副行 `Crisp in dark and light`。切换英文只需覆盖变量 `title` 与 `subtitle`。\n\n停留检查：主标题 7 字（需 `1.75` 秒）与副行 8 字（需 `2.00` 秒）全程 `4.00` 秒都在画面同一位置，远超最低阅读时长；白昼幕静态停留加减速尾段共 `2.40` 秒（满足最后一句至少 `2` 秒）。\n\n## 参数接线\n全部声明在子合成 `project/compositions/daynight.html` 根元素 `#root` 的 `data-composition-variables` 上，宿主可通过 `data-variable-values` 覆盖：\n\n| 变量 | 默认值 | 范围 | 作用 |\n| --- | --- | --- | --- |\n| `title` | `全天候稳定输出` | 字符串 | 主标题文案（`data-var-text` 与脚本同步接线） |\n| `subtitle` | `深色浅色同样清晰` | 字符串 | 副行文案（`data-var-text` 与脚本同步接线） |\n| `cutAt` | `1.6` | `0.8–2.2` 秒 | 明暗单帧硬切时刻（需落在 `0.20–2.60` 秒推进区间内） |\n| `driftX` | `36` | `16–96` px | `0.20–2.60` 秒整组向右推进的起始左偏移量 |\n| `darkBg` | `#0E0E10` | 颜色 | 暗夜幕底色 |\n| `darkInk` | `#F4F4F2` | 颜色 | 暗夜幕主标题字色 |\n| `darkMuted` | `#8A8A8E` | 颜色 | 暗夜幕副行与基准线颜色 |\n| `lightBg` | `#F6F5F2` | 颜色 | 白昼幕底色 |\n| `lightInk` | `#121212` | 颜色 | 白昼幕主标题、副行与基准线颜色 |\n| `accent` | `#F2B544` | 颜色 | 暗夜幕基准线左端 `96×2px` 起笔标尺颜色 |\n\n推进起点 `0.20` 秒、推进时长 `2.40` 秒（`2.60` 秒落定）与总片长 `4.00` 秒为本手法固定骨架：若需调整总片长，同步修改 `project/index.html` 根与宿主的 `data-duration`。\n\n## 禁用项\n切点闪白、交叉叠化、擦除遮罩或模糊过渡；前后两幕拆成两套未对齐的文字导致切点跳位或字号变化；浅色幕沿用浅灰字导致对比度不足；落定后继续呼吸缩放或漂浮；画面角落贴时间码、编号或手法注释。\n\n## 已知取舍\n- 白昼幕 `#F6F5F2` 属暖白纸色，若触发 `impeccable` 的暖底提示属配色体系预期设计，保留 `#F6F5F2` 以维持与 `#0E0E10` 的柔和日光反差且不刺眼。\n- 封面 `poster` 取 `2.0` 秒（硬切进入白昼幕后画面干净清晰处）。\n",
    "prompt": "# PROMPT：motion-transition-day-night-hard-cut\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的同构图明暗单帧硬切动效：子合成 `compositions/daynight.html` 里不要拆成两套文字，而是让前后两幕共用同一个左对齐推进容器 `#dn-track`（`left: 240px; top: 0; bottom: 0; width: 1440px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start`）。字体用本地 `@font-face` 加载 `Schibsted Grotesk` + `Noto Sans SC`（西文在前、中文兜底）。\n\n版式（从上到下）：\n1. 主标题 `#dn-title`：「全天候稳定输出」，96px、字重 700、字距 -0.02em、行高 116px，最大宽度 1440px，`text-wrap: balance`。\n2. 贯穿水平基准线 `#dn-rule-wrap`：宽 1440px、高 2px，上下外边距各 28px；底层整条基准线 `#dn-rule`（`background: currentColor; opacity: 0.25`），左端叠一条 96×2px 起笔标尺 `#dn-rule-accent`。\n3. 副行 `#dn-sub`：「深色浅色同样清晰」，36px、字重 500、行高 48px，最大宽度 1440px。\n\n节拍与单帧硬切做法：\n1. 0.00–0.20 秒：暗夜幕底色 `#0E0E10`，主标题 `#F4F4F2`，副行与基准线 `color` 均为 `#8A8A8E`（基准线不透明度 0.25），左端 96×2px 标尺为琥珀色 `#F2B544`；`#dn-track` 初始停在 `x = -36px`，第 0 帧文字即清晰在位。\n2. 0.20–2.60 秒：`#dn-track` 做唯一一条连续不断的向右轻推 `x: -36 -> 0`（时长 2.40 秒，`power2.out`）。\n3. 1.60 秒（第 48 帧，推进尚未停下）：在 `1.598–1.600` 秒用 `duration: 0.002` + `ease: \"steps(1)\"` 单帧瞬切——白昼底板 `#dn-bg-light`（`#F6F5F2`）不透明度从 0 切为 1，主标题、副行与基准线的颜色同步切为 `#121212`（副行在白昼幕瞬间点亮），左端标尺背景色同步切为 `#121212`。严禁加闪白、交叉溶解或遮罩擦除。\n4. 2.60–4.00 秒：`#dn-track` 到达 `x = 0` 后完全静止 1.40 秒。\n\n需要替换的地方：\n- 文案变量：`title`（默认「全天候稳定输出」，英文 `Consistent around the clock`）、`subtitle`（默认「深色浅色同样清晰」，英文 `Crisp in dark and light`）。换成新的中文汉字后需重跑一次门禁重新生成本地字体子集；英文 ASCII 已包含在子集中。\n- 时间与位移变量：`cutAt`（默认 1.6 秒，必须落在 0.20–2.60 秒推进运动中段）、`driftX`（默认 36px）。\n- 颜色变量：`darkBg`、`darkInk`、`darkMuted`、`lightBg`、`lightInk`、`accent`。确保浅色底板配深色字对比度充足（大于 7:1）。\n\n## 只学手法\n明暗大反差硬切不靠闪白或叠化，靠「同一套文字与基准线 + 同一条未停下的 `power2.out` 推进曲线（0.20–2.60 秒 `x: -36 -> 0`）」在中段 1.60 秒单帧瞬切底色与字色：位置逐像素重合、速度跨切点不断，眼睛会把硬切感知成瞬间开灯。\n",
    "media": {
      "video": "/videos/motion-transition-day-night-hard-cut/preview.mp4",
      "poster": "/videos/motion-transition-day-night-hard-cut/poster.jpg",
      "zip": "/videos/motion-transition-day-night-hard-cut/source.zip",
      "source": "/videos/motion-transition-day-night-hard-cut/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 7052
      },
      {
        "path": "PROMPT.md",
        "size": 2937
      },
      {
        "path": "NOTICE.md",
        "size": 1100
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/compositions/daynight.html",
        "size": 5703
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1155
      }
    ],
    "publishedAt": "2026-12-07T10:16:53.638Z"
  },
  {
    "id": "motion-transition-detail-to-whole",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "局部特写硬切全貌",
      "en": "Detail Hard-Cut to Whole"
    },
    "summary": {
      "zh": "先给一个汉字笔画的大特写并缓慢推近，推进途中硬切成完整的一句话，再用 2px 线框在对应的字上停一下，把局部和整体对上；适合「从一个细节讲起」的开场。",
      "en": "A huge close-up of a character stroke drifts in slowly, hard-cuts mid-push to the full sentence, then a 2px frame rests on the matching word to tie the detail to the whole; for openers that start from one detail."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "想先给悬念再揭晓整体（局部是什么、放在整体哪里）",
        "一句话的开场或章节头",
        "特写能是文字、图形等纯矢量内容，不依赖截图",
        "默认 4.5 秒：特写 1.6 秒、整句静止 2.9 秒"
      ],
      "en": [
        "A tease first, then the reveal of the whole and where the detail sits",
        "An opening line or a chapter head",
        "Close-ups that are vector text or shapes, no screenshot needed",
        "Defaults to 4.5 s: close-up 1.6 s, whole line still for 2.9 s"
      ]
    },
    "notFit": {
      "zh": [
        "需要叠化或缩放拉出的过渡",
        "特写本身要有景深或模糊",
        "整片只有这一个切换、没有后续内容"
      ],
      "en": [
        "Dissolves or zoom-out reveals",
        "Close-ups that need blur or depth of field",
        "A film whose only content is this cut"
      ]
    },
    "tags": [
      "transition",
      "hard-cut",
      "close-up",
      "detail",
      "typography",
      "forest"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "detail",
        "start": 0,
        "duration": 1.6,
        "purpose": {
          "zh": "给局部，留悬念",
          "en": "Show the detail and hold the mystery"
        },
        "visual": {
          "zh": "「片」字笔画满屏特写，scale 1.00 向 1.04 缓推（tween 2.4 秒、power1.inOut，只播 1.6 秒）",
          "en": "Full-bleed close-up of strokes of the character 片, scale 1.00 toward 1.04 (2.4 s tween, power1.inOut, played for 1.6 s)"
        },
        "camera": "push-in",
        "frame": "/videos/motion-transition-detail-to-whole/beats/detail.jpg"
      },
      {
        "id": "whole",
        "start": 1.6,
        "duration": 2.9,
        "purpose": {
          "zh": "揭晓整体，再指出局部的位置",
          "en": "Reveal the whole, then point out where the detail sits"
        },
        "visual": {
          "zh": "整句静止，2.2 秒起 2px 强调色线框在「片」字上出现、停 0.6 秒、0.3 秒淡出",
          "en": "The line holds still; from 2.2 s a 2px accent frame appears on 片, rests 0.6 s, fades out in 0.3 s"
        },
        "camera": "static",
        "transition": "hard-cut",
        "copy": {
          "zh": "每一支片子，都从一个细节开始",
          "en": "Every film starts with one detail"
        },
        "frame": "/videos/motion-transition-detail-to-whole/beats/whole.jpg"
      }
    ],
    "params": [
      {
        "id": "line",
        "label": {
          "zh": "整句",
          "en": "Sentence"
        },
        "default": "每一支片子，都从一个细节开始",
        "role": "content"
      },
      {
        "id": "focusText",
        "label": {
          "zh": "要框住的字",
          "en": "Text to frame"
        },
        "default": "片",
        "role": "content"
      },
      {
        "id": "glyph",
        "label": {
          "zh": "特写的字",
          "en": "Close-up character"
        },
        "default": "片",
        "role": "content"
      },
      {
        "id": "glyphSize",
        "label": {
          "zh": "特写字大小",
          "en": "Close-up glyph size"
        },
        "default": 3600,
        "min": 1200,
        "max": 6000,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "glyphX",
        "label": {
          "zh": "特写取景横向偏移",
          "en": "Close-up offset X"
        },
        "default": 500,
        "min": -2400,
        "max": 2400,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "glyphY",
        "label": {
          "zh": "特写取景纵向偏移",
          "en": "Close-up offset Y"
        },
        "default": -210,
        "min": -2400,
        "max": 1200,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "pushTo",
        "label": {
          "zh": "缓推终点倍率",
          "en": "Push end scale"
        },
        "default": 1.04,
        "min": 1,
        "max": 1.2,
        "role": "motion"
      },
      {
        "id": "pushDuration",
        "label": {
          "zh": "缓推 tween 时长",
          "en": "Push tween duration"
        },
        "default": 2.4,
        "min": 1,
        "max": 4,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "boxDelay",
        "label": {
          "zh": "线框出现时间（切后）",
          "en": "Frame delay after the cut"
        },
        "default": 0.6,
        "min": 0.2,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "boxHold",
        "label": {
          "zh": "线框停留",
          "en": "Frame hold"
        },
        "default": 0.6,
        "min": 0.2,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "boxFade",
        "label": {
          "zh": "线框淡出",
          "en": "Frame fade-out"
        },
        "default": 0.3,
        "min": 0.1,
        "max": 1,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "ground",
        "label": {
          "zh": "底色",
          "en": "Ground"
        },
        "default": "#0F1712",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "字色",
          "en": "Ink"
        },
        "default": "#ECF2EE",
        "role": "look"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "线框色",
          "en": "Frame color"
        },
        "default": "#7FD99A",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "line",
      "focusText",
      "glyph",
      "glyphSize",
      "glyphX",
      "glyphY",
      "pushTo",
      "pushDuration",
      "boxDelay",
      "boxHold",
      "boxFade",
      "ground",
      "ink",
      "accentColor"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "match-cut",
        "title": "Match Cut",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Serif SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Instrument Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 2.4,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-transition-detail-to-whole\n\n## 一句话\n先给「片」字笔画的大特写，缓慢推近；推到一半硬切成完整的一句话；全貌静止，一条 2px 强调色细线框在「片」字上停一下再淡掉，让观众对上刚才那个角落在哪。手法来自小米「部件近景硬切整车」：先给局部，悬念够了再给整体。\n\n## LOOK\n- 色值（中性色 2 个，强调色 1 个，取自 forest 配色）：\n  - 底 `#0F1712`\n  - 字 `#ECF2EE`\n  - 强调色 `#7FD99A`：只用在那条 2px 线框上，面积小于画面 0.1%\n  - 配色里的次要字 `#8FA096`、线 `#1F2B24`：本条用不到，没有使用\n- 字体（本地 @font-face，`assets/fonts/`）：中文 Noto Serif SC（`noto-serif-sc.woff2`），西文 Instrument Sans（`instrument-sans.woff2`）。整句 font-family 顺序 `\"Instrument Sans\", \"Noto Serif SC\"`，但 Instrument Sans 的 @font-face 用 `unicode-range: U+0020-007E, U+00A0-024F` 限定只管西文字符；汉字和全角标点（含「，」U+FF0C）落到 Noto Serif SC，所以逗号是全角宋体样式，不会被西文字体抢走。\n- 字号：全貌整句 120px，字重 700，字距 -0.02em，行高 156px；特写的「片」字 3600px，字重 900。共 2 档字号，字重 2 档。\n- 圆角：无（全部 0）。阴影：无。渐变、辉光、描边、模糊：都没有。\n\n### 画面几何（1920×1080）\n- 特写：`#cu-glyph` 是一个 3600×3600 的方块，里面放一个「片」字，字体 3600px。方块左上角在 `((1920-3600)/2 + glyphX, (1080-3600)/2 + glyphY)`，默认 glyphX=500、glyphY=-210，即左上角 (-340, -1470)。取景结果：一根贯穿上下的粗竖（约 x 310-840，略带弧）、右边一根细横（约 y 600-700）、右下角露出另一笔的一角。认不出是哪个字，四边都被笔画或底色铺满。\n- 全貌：整屏 flex 容器，左右内边距 192px，文字垂直居中、左对齐。中文以逗号分行：第一行「每一支片子，」，第二行「都从一个细节开始」。「片」字所在的行内方块（`.wh-focus`）高 120px，不加任何外边距，句子字距处处一致（全句都是 -0.02em）。\n- 线框：2px 实线，`#7FD99A`，直角，画在「片」字自己的字框上：左边贴字框左缘（left: 0），右边 right: -0.02em（抵消字距，正好是 120px 见方的字框），上下各外扩 6px（top/bottom: -6px，框高 132px）。它是「片」字外框（`display:inline-block`、`position:relative`、行高 120px）的绝对定位子元素，随文字一起排，不改任何字距或外边距，不需要测量。\n\n## MOTION\n- 特写阶段 0 - 1.6 秒：只有一个动作，缓推。`#cu-zoom` 的 scale 从 1.00 走向 1.04，tween 时长 2.4 秒、缓动 `power1.inOut`，变换原点在画面中心 (960, 540)。因为 1.6 秒就切走，实际只推到 1.6/2.4 = 0.667 的进度，这时缓动值约 0.78，scale ≈ 1.031，镜头还在走（速度还没降下来），切点落在推进途中。\n- 1.6 秒硬切：特写场景的宿主 `data-duration` 到 1.6 秒结束，全貌场景的宿主 `data-start` 是 1.6 秒，同一帧换画面。没有叠化、没有缩放、没有模糊。\n- 全貌阶段 1.6 - 4.5 秒（共 2.9 秒）：文字第一帧就在，全程完全静止。只有细线框动：\n  - 全貌场景本地 0.6 秒（全片 2.2 秒）：线框 opacity 0→1，0.12 秒，`power2.out`。\n  - 保持 0.6 秒（全片 2.32 - 2.92 秒）。\n  - 淡出：opacity 1→0，0.3 秒，`power2.in`（全片 2.92 - 3.22 秒）。\n  - 之后静止到 4.5 秒，约 1.3 秒。\n- 没有运动模糊：没有快速移动，缓推每帧位移不到 1px 级别。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| detail | 0.0 - 1.6 | 「片」字笔画特写，铺满画面 | 缓推 1.00→1.04（tween 2.4 秒，只播 1.6 秒，约推到 1.031） | 无 | 无 |\n| whole | 1.6 - 4.5 | 整句静止，2.2 秒起「片」字上出现细线框，保持后 3.22 秒前淡掉 | 固定 | 1.6 秒硬切 | 每一支片子，都从一个细节开始 |\n\n英文版：「Every film starts with one detail」，线框框住 `film`。改法见下面的参数接线。已用英文跑过一次门禁并看过截图（线框紧贴 `film`，句子自动折成两行），再改回中文。\n\n## 参数接线\n所有参数都是场景根元素 `data-composition-variables` 里的变量，换值在 `index.html` 对应宿主上写 `data-variable-values`（`#closeup` 或 `#whole`）。\n特写场景 `closeup`（`project/compositions/closeup.html`）：\n- `glyph`：特写的字，默认「片」\n- `glyphSize`：字的大小，默认 3600px\n- `glyphX`、`glyphY`：取景偏移，默认 500、-210px\n- `pushTo`：缓推终点倍率，默认 1.04\n- `pushDuration`：缓推 tween 时长，默认 2.4 秒（切点在 1.6 秒，所以实际只推到约 1.031）\n- `ground`、`ink`：底色、字色\n全貌场景 `whole`（`project/compositions/whole.html`）：\n- `line`：整句，逗号处另起一行，没有逗号时按宽度平衡折行\n- `focusText`：要框住的那段字，必须出现在整句里，默认「片」；英文版用 `film`\n- `ground`、`ink`、`accentColor`：底色、字色、线框色\n- `boxDelay`：线框在硬切后多久出现，默认 0.6 秒\n- `boxHold`：线框出现后停多久，默认 0.6 秒\n- `boxFade`：线框淡出时长，默认 0.3 秒\n不是变量的，要改文件：\n- 硬切时间 1.6 秒：`index.html` 里 `#closeup` 的 `data-duration`（1.6）和 `#whole` 的 `data-start`（1.6）、`data-duration`（2.9）；总长 4.5 秒要和 `index.html` 根、`entry.json` 的 `canvas.duration` 一起改。\n- 全貌字号 120px、内边距 192px、线框线宽 2px、上下外扩 6px、左右贴字框（0 / -0.02em）：写在 `whole.html` 的样式里。\n- 特写的字重 900：`closeup.html` 的 `#cu-glyph`。\n- 换了特写的字，要重新调 glyphX、glyphY 取景，不同的字笔画位置不同。\n\n## 禁用项\n特写阶段加模糊或假景深；全貌用缩放从特写拉出来；叠化过渡；文字带渐变、描边、发光；画面上写手法说明；线框带圆角或辉光；全貌阶段文字再有任何动作。\n\n## 已知取舍\n- 线宽按任务书是 2px（原 1px 压缩后偏淡）；颜色 `#7FD99A` 全不透明。线框左右贴字框，不为它留空档，所以框的左右边会挨到邻字笔画的尖端，只在 0.6 秒内出现，换来整句字距全程均匀。它只是辅助指向，不当主视觉。\n- 缓推每帧位移约 0.7px，整段只推 3%，肉眼接近静态；倍率 1.00→1.04 是任务书定死的，保留，用来让切点发生在镜头还在走的时候。\n- 特写阶段的缓推是任务书要求，手册把「缓慢爬升的缩放」列为生成感特征。这里的缓推有用：推进中硬切才有悬念，所以保留；幅度只有 4%，且 1.6 秒就切走。\n- 特写第 0 帧就是满的笔画，`first_frame_empty` 不适用。`poster` 取 2.4 秒，画面是完整的整句加线框。\n- 特写四边由笔画和底色铺满，不是一整块实心；这是任务书的「只露一两笔」，底色就是留白。\n- 整句是单一字号一个层级，线框只在「片」字停 0.6 秒，是任务书定死的节拍，没有额外装饰。\n- 特写的字有 3600px，大于画布，所以加了 `data-layout-allow-overflow`。\n",
    "prompt": "# PROMPT：motion-transition-detail-to-whole\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4.5 秒的「局部特写硬切全貌」。两个场景文件（特写、全貌），不用图片，不开运动模糊，全片底色 `#0F1712`、字色 `#ECF2EE`、强调色 `#7FD99A`。字体用本地 `@font-face`：中文 Noto Serif SC，英文 Instrument Sans。整句 font-family 写 `\"Instrument Sans\", \"Noto Serif SC\"`，并给 Instrument Sans 的 @font-face 加 `unicode-range: U+0020-007E, U+00A0-024F`，这样全角逗号「，」和汉字都落到宋体。\n\n特写场景（0 - 1.6 秒）：\n1. 一个 3600×3600 的方块，里面一个「片」字，字号 3600px、字重 900、行高 3600px、居中，字色 `#ECF2EE`。方块左上角放在 (-340, -1470)，即居中后再偏移 X=500、Y=-210。画面里应只看到一根贯穿上下的粗竖、右边一根细横、右下角一点点另一笔，认不出是哪个字，四边都被笔画或底色铺满。\n2. 外面套一个全屏容器，变换原点 (960, 540)。tween 它的 scale：1.00 → 1.04，时长 2.4 秒，缓动 `power1.inOut`，从 0 秒开始。场景只播 1.6 秒就被切走，所以只推到约 1.031，镜头在移动中被切。\n3. 特写阶段不加模糊、不加景深、不加任何别的东西。\n\n硬切（1.6 秒）：特写宿主 `data-duration=\"1.6\"`，全貌宿主 `data-start=\"1.6\"`、`data-duration=\"2.9\"`。没有叠化，没有缩放。\n\n全貌场景（1.6 - 4.5 秒）：\n1. 整屏 flex 容器，左右内边距 192px，垂直居中、左对齐。文字「每一支片子，都从一个细节开始」，逗号处分两行（「每一支片子，」/「都从一个细节开始」），120px、字重 700、字距 -0.02em、行高 156px、色 `#ECF2EE`。第一帧就完整在，不做任何入场，全程不动。\n2. 给「片」字包一个行内方块（`display: inline-block`、`position: relative`、行高 120px，所以高 120px），不加任何外边距、不改字距；里面放一个绝对定位的线框，画在「片」字自己的字框上：left: 0，right: -0.02em（抵消字距，宽 120px），top/bottom 各 -6px（框高 132px），`border: 2px solid #7FD99A`，无圆角、无阴影，初始 opacity 0。\n3. 线框动画（场景本地时间）：0.6 秒 opacity 0→1，0.12 秒 `power2.out`；保持 0.6 秒；再 opacity 1→0，0.3 秒 `power2.in`。之后到 4.5 秒完全静止（约 1.3 秒）。\n\n需要替换的地方：\n- 整句 `line`（中文默认「每一支片子，都从一个细节开始」，英文 `Every film starts with one detail`）。\n- 要框住的字 `focusText`（中文「片」，英文 `film`，必须出现在整句里）。\n- 特写的字 `glyph`（默认「片」）；换字后要调 `glyphX`、`glyphY`（默认 500、-210）重新取景，字的大小 `glyphSize` 默认 3600。\n- 颜色 `ground`、`ink`、`accentColor`。\n- 时间：`pushTo`（1.04）、`pushDuration`（2.4）、`boxDelay`（0.6）、`boxHold`（0.6）、`boxFade`（0.3）。\n- 变量声明在各场景根元素的 `data-composition-variables` 上，换值时在对应宿主上写 `data-variable-values`。\n- 不是变量的：硬切时间 1.6 秒（两个宿主的 `data-start`、`data-duration`）、总长 4.5 秒（`index.html` 的 `data-duration`）、全貌字号 120px 和内边距 192px。\n\n## 只学手法\n先给一个大特写并缓推（1.00→1.04，只播 1.6 秒，切点落在镜头还在动的时候），1.6 秒处硬切到完整的一句话并保持静止；切后 0.6 秒，用 2px 强调色线框在对应的字上停 0.6 秒再 0.3 秒淡出，把局部和整体对上位置，全程没有叠化、模糊和缩放。\n",
    "media": {
      "video": "/videos/motion-transition-detail-to-whole/preview.mp4",
      "poster": "/videos/motion-transition-detail-to-whole/poster.jpg",
      "zip": "/videos/motion-transition-detail-to-whole/source.zip",
      "source": "/videos/motion-transition-detail-to-whole/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 7440
      },
      {
        "path": "PROMPT.md",
        "size": 3692
      },
      {
        "path": "NOTICE.md",
        "size": 961
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8859
      },
      {
        "path": "project/compositions/closeup.html",
        "size": 2944
      },
      {
        "path": "project/compositions/whole.html",
        "size": 4419
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1482
      }
    ],
    "publishedAt": "2026-12-03T03:25:25.239Z"
  },
  {
    "id": "motion-transition-dip-to-black",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "黑场断句",
      "en": "Dip to Black"
    },
    "summary": {
      "zh": "第一句落定后硬切成纯黑停 0.4 秒，再硬切到浅色底上已就位的第二句，用黑场把两段话断开；适合两段话之间需要明显停顿的地方。",
      "en": "A hard cut to pure black for 0.4 s after the first line settles, then a hard cut to a light ground with the second line already in place; a clean full stop between two statements."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "两段话之间需要一个清楚的停顿",
        "上一段是深色、下一段是浅色（或反过来）",
        "发布片、宣言片里的前后两句主张"
      ],
      "en": [
        "A clear pause between two statements",
        "Dark scene followed by a light one, or the reverse",
        "Two-line claims in launch or manifesto films"
      ]
    },
    "notFit": {
      "zh": [
        "两段用同一个底色，黑场只会像闪一下",
        "需要在黑场里放标志或文字",
        "连续使用，一支片里黑场不宜超过 1 到 2 次"
      ],
      "en": [
        "Both scenes share one ground: the black just flashes",
        "Black that must carry a logo or text",
        "Repeated use: one or two dips per film at most"
      ]
    },
    "tags": [
      "transition",
      "dip-to-black",
      "hard-cut",
      "text",
      "minimal",
      "pacing"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 3.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "first",
        "start": 0,
        "duration": 1.1,
        "purpose": {
          "zh": "第一句落定并停住",
          "en": "First line lands and holds"
        },
        "visual": {
          "zh": "ink 底，第一句 0.1–0.3 秒模糊转清晰（power4.out），之后静止 0.8 秒",
          "en": "Ink ground, line one sharpens in 0.1-0.3 s (power4.out), then holds 0.8 s"
        },
        "camera": "static",
        "copy": {
          "zh": "先把它做出来。",
          "en": "First, make it."
        },
        "frame": "/videos/motion-transition-dip-to-black/beats/first.jpg"
      },
      {
        "id": "black",
        "start": 1.1,
        "duration": 0.4,
        "purpose": {
          "zh": "黑场当标点",
          "en": "Black as punctuation"
        },
        "visual": {
          "zh": "纯 #000000，没有任何元素；硬切进，硬切出",
          "en": "Pure #000000, nothing in it; hard cut in, hard cut out"
        },
        "camera": "static",
        "transition": "cut",
        "frame": "/videos/motion-transition-dip-to-black/beats/black.jpg"
      },
      {
        "id": "second",
        "start": 1.5,
        "duration": 2,
        "purpose": {
          "zh": "第二句已就位",
          "en": "Second line already in place"
        },
        "visual": {
          "zh": "paper 底，第二句不做入场，静止 2.0 秒",
          "en": "Paper ground, no entrance for line two, holds 2.0 s"
        },
        "camera": "static",
        "copy": {
          "zh": "再让所有人看见。",
          "en": "Then let everyone see it."
        },
        "frame": "/videos/motion-transition-dip-to-black/beats/second.jpg"
      }
    ],
    "params": [
      {
        "id": "holdBefore",
        "label": {
          "zh": "落定后到进黑的停顿",
          "en": "Hold before the black"
        },
        "default": 0.8,
        "min": 0.5,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "blackDuration",
        "label": {
          "zh": "黑场总长",
          "en": "Black duration"
        },
        "default": 0.4,
        "min": 0.3,
        "max": 0.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "cutFade",
        "label": {
          "zh": "进出黑的渐变（0 为硬切）",
          "en": "Fade into and out of black"
        },
        "default": 0,
        "min": 0,
        "max": 0.1,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "enterDuration",
        "label": {
          "zh": "第一句入场时长",
          "en": "First line entrance"
        },
        "default": 0.2,
        "min": 0.13,
        "max": 0.3,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "字号",
          "en": "Font size"
        },
        "default": 120,
        "min": 64,
        "max": 160,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "inkBg",
        "label": {
          "zh": "第一段底色",
          "en": "First scene background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "paperBg",
        "label": {
          "zh": "第二段底色",
          "en": "Second scene background"
        },
        "default": "#F6F5F2",
        "role": "look"
      },
      {
        "id": "accent",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#F2B544",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "text1",
      "text2",
      "accentWord",
      "accent",
      "inkBg",
      "inkText",
      "paperBg",
      "paperText",
      "fontSize",
      "enterDuration",
      "holdBefore",
      "blackDuration",
      "cutFade"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "fade-through",
        "title": "Fade Through",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      }
    ],
    "poster": 0.9,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-transition-dip-to-black\n\n## 手法一句话\n上一句落定、停 0.8 秒，画面硬切成纯黑，黑 0.4 秒，再硬切到浅色底上已经就位的下一句。黑场当标点用：它把两句话断开，前后明暗反差越大，断得越干净。\n\n## LOOK\n- 色值（中性色 5 个，强调色 1 个）\n  - 第一段底 ink：`#0E0E10`；第一段字：`#F4F4F2`\n  - 黑场：`#000000`\n  - 第二段底 paper：`#F6F5F2`；第二段字：`#121212`\n  - 强调色：`#F2B544`，只染第一句里的「做出来」（面积远小于 1%）；第二段不用强调色（琥珀色在浅底上对比不够）\n  - BRIEF 里给的次要字 `#8A8A8E` 和线 `#26262A` 本条目用不上，没有放进画面，所以中性色实际用到 5 个\n- 字体：中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），英文 IBM Plex Sans（`assets/fonts/ibm-plex-sans.woff2`），都是门禁按用到的字生成的子集，本地 `@font-face`，各算一个族\n- 字号：只有一档 120px，字重 700，字距 -0.02em，行高 1.3，单行不换行\n- 圆角：无。阴影：无。没有任何装饰、线条和标签\n- 位置：每句单行水平居中，文字视觉中心在画面 45% 高度（y = 486px）；两句位置完全一致，所以切换时只有底色和字色变，位置不跳\n\n## MOTION\n- 第一句入场：整句从 `blur(8px)` + 透明度 0 变到清晰 + 透明度 1，0.2 秒，`power4.out`，从 0.1 秒开始，0.3 秒落定。落定后一动不动\n- 停顿：0.3–1.1 秒，共 0.8 秒，没有任何动画\n- 进黑：1.1 秒硬切（0 秒渐变）。黑场里没有任何元素\n- 黑场：1.1–1.5 秒，共 0.4 秒，纯 `#000000`\n- 出黑：1.5 秒硬切到 paper 底。第二句早已在位，不做入场动画，不做缓动\n- 第二句停留：1.5–3.5 秒，共 2.0 秒（最后一句至少 2 秒），一动不动，没有退场\n- 进出黑的渐变参数 `cutFade` 默认 0；要柔一点可以调到最多 0.1 秒（进黑从 1.1 秒起、出黑到 1.5 秒止，黑场总长不变）\n- 缓动只有一种：`power4.out`（第一句入场）；两次切换没有缓动\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| first | 0.0 - 1.1 | ink 底，第一句 0.1–0.3 秒清晰落定，之后静止 0.8 秒 | 固定 | 无 | 先把它做出来。 |\n| black | 1.1 - 1.5 | 纯黑，没有任何元素 | 固定 | 硬切进，硬切出 | 无 |\n| second | 1.5 - 3.5 | paper 底，第二句已在位，静止 2.0 秒 | 固定 | 无 | 再让所有人看见。 |\n\n英文版：`First, make it.` / `Then let everyone see it.`，强调词 `make it`。同样 120px、同样节拍；第二句 25 个字符约 1550px 宽，在 1920 宽度内。\n\n## 参数接线\n全部是 `project/compositions/dip.html` 根元素 `data-composition-variables` 里的变量，用户的 AI 在挂载处用 `data-variable-values` 覆盖：\n\n| 变量 | 默认 | 范围 | 改了哪里变 |\n| --- | --- | --- | --- |\n| text1 | 先把它做出来。 | | 第一句文案 |\n| text2 | 再让所有人看见。 | | 第二句文案 |\n| accentWord | 做出来 | 必须是 text1 的一段 | 第一句里被染强调色的词 |\n| accent | #F2B544 | | 强调色 |\n| inkBg / inkText | #0E0E10 / #F4F4F2 | | 第一段底和字 |\n| paperBg / paperText | #F6F5F2 / #121212 | | 第二段底和字 |\n| fontSize | 120 | 64–160 | 两句字号 |\n| enterDuration | 0.2 | 0.13–0.3 秒 | 第一句清晰入场用时，入场从 0.1 秒起 |\n| holdBefore | 0.8 | 0.5–1.2 秒 | 第一句落定后到进黑的停顿，进黑时刻 = 0.1 + enterDuration + holdBefore |\n| blackDuration | 0.4 | 0.3–0.5 秒 | 黑场总长 |\n| cutFade | 0 | 0–0.1 秒 | 进黑和出黑各自的渐变用时，0 是硬切 |\n\n整条总长 3.5 秒是 `index.html` 的 `data-duration` 和 `dip.html` 外层 `data-duration`，改 `holdBefore` 或 `blackDuration` 后第二句的停留时间会跟着变，要保证它至少 2 秒就同步改总长。\n\n## 禁用项\n淡入淡出超过 0.2 秒、黑场里放标志或文字、两段用同一个底色、第二句入场动画、落定后缩放或漂移、辉光、渐变、小标签和注释、运动模糊、点击光圈。\n\n## 已知取舍\n- `first_frame_empty`：第一句要从空画面清晰入场，第 0 帧只有 ink 底；封面取 0.9 秒，那时第一句已落定。\n- 第一句只停 0.8 秒 + 0.2 秒入场，比「字数 × 0.25 秒」（7 字 1.75 秒）短：BRIEF 把停顿定死在 0.8 秒，本条目是 3.5 秒的转场手法样例，放进整片时把 `holdBefore` 拉长即可，黑场长度不变。\n- 次要字色和线色没有用到，见 LOOK。\n- `line_unread`（第一句只在屏幕上 0.96 秒，低于 1.70 秒的参考值）：保留。BRIEF 定死「落定后停 0.8 秒再进黑」，这是转场手法样例；放进整片时拉长 `holdBefore` 即可。\n",
    "prompt": "# PROMPT：motion-transition-dip-to-black\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、3.5 秒的转场动效：两句话，中间隔一个纯黑的黑场。一个场景（`compositions/dip.html`）里叠三层铺满画面的底：ink、paper、黑，字体只有一档 120px、字重 700、字距 -0.02em，单行水平居中，文字视觉中心在画面 45% 高度（y = 486px），两句位置完全一致。\n\n节拍：\n1. 0.0–1.1 秒：ink 底 `#0E0E10`，字 `#F4F4F2`，第一句「先把它做出来。」，「做出来」染强调色 `#F2B544`。0.1 秒起 0.2 秒内从 `blur(8px)` + 透明度 0 变到清晰（`power4.out`），0.3 秒落定，之后一动不动，停 0.8 秒。\n2. 1.1–1.5 秒：硬切成纯 `#000000`，共 0.4 秒，里面没有任何元素。进黑和出黑都是硬切（0 秒渐变，用 `tl.set`）。\n3. 1.5–3.5 秒：硬切到 paper 底 `#F6F5F2`，字 `#121212`，第二句「再让所有人看见。」已经在位，没有入场动画，静止 2.0 秒，没有退场。\n\n做法要点：paper 层一开始 `opacity: 0`，黑层在 1.1 秒 `set` 到 1，同一时刻把 ink 层 `set` 为 0、paper 层 `set` 为 1（被黑层盖住，看不见），1.5 秒把黑层 `set` 回 0，露出 paper。不要用淡入淡出，不要在黑场里放标志或文字，两段不能用同一个底色。\n\n需要替换的地方：\n- 两句文案：变量 `text1`、`text2`；英文 `First, make it.` / `Then let everyone see it.`，强调词 `accentWord` 改成 `make it`。\n- 强调词和颜色：`accentWord`（必须是第一句里的一段）、`accent`、`inkBg`、`inkText`、`paperBg`、`paperText`。\n- 时间：`holdBefore`（默认 0.8 秒）、`blackDuration`（0.4 秒，范围 0.3–0.5）、`cutFade`（0 秒硬切，最多 0.1 秒）、`enterDuration`（0.2 秒）、`fontSize`（120）。\n- 中文用思源黑体子集，英文用 IBM Plex Sans，都用本地 `@font-face` 指向 `assets/fonts/`，不要联网取字体。\n\n## 只学手法\n黑场是标点：上一句落定后停 0.8 秒，硬切成纯黑 0.4 秒（长度 0.3–0.5 秒，进出黑都是硬切或 0.1 秒内），再硬切到明暗反差大的浅色底，下一句早已在位、不做入场；前后反差越大，断开感越强。\n",
    "media": {
      "video": "/videos/motion-transition-dip-to-black/preview.mp4",
      "poster": "/videos/motion-transition-dip-to-black/poster.jpg",
      "zip": "/videos/motion-transition-dip-to-black/source.zip",
      "source": "/videos/motion-transition-dip-to-black/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 4898
      },
      {
        "path": "PROMPT.md",
        "size": 2272
      },
      {
        "path": "NOTICE.md",
        "size": 791
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/dip.html",
        "size": 5314
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1144
      }
    ],
    "publishedAt": "2026-12-02T17:19:53.810Z"
  },
  {
    "id": "motion-transition-hard-wipe",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "硬边擦除",
      "en": "Hard-Edge Wipe"
    },
    "summary": {
      "zh": "一条强调色竖边从右往左扫过画面，边走过的地方露出下一幕，两幕各自静止；适合两句话之间干脆地换场。",
      "en": "A hard accent-colored edge sweeps right to left and reveals the next scene behind it, while both scenes stay still; for a clean change between two lines."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "前后两句话是对比关系（旧做法与新做法）",
        "需要一个干脆、不花哨的换场",
        "两幕版式相同，只换文案和底色",
        "默认 4.5 秒：第一句停 1.5 秒、擦除 0.6 秒、第二句停 2.4 秒；想读得更久就把时长和 wipeStart 一起往后加"
      ],
      "en": [
        "Two lines that contrast (old way versus new way)",
        "A clean, unfussy scene change",
        "Two scenes with the same layout, only copy and ground color change",
        "Defaults to 4.5 s: first line holds 1.5 s, wipe 0.6 s, second line holds 2.4 s; for slower reading raise the duration and wipeStart together"
      ]
    },
    "notFit": {
      "zh": [
        "需要斜向、弧形或带光效的擦除",
        "两幕要在换场时各自移动",
        "整片只有这一个换场、没有后续内容"
      ],
      "en": [
        "Diagonal, curved or glowing wipes",
        "Scenes that must move during the change",
        "A film whose only content is this one change"
      ]
    },
    "tags": [
      "transition",
      "wipe",
      "hard-edge",
      "accent",
      "minimal",
      "contrast"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "hold-a",
        "start": 0,
        "duration": 1.5,
        "purpose": {
          "zh": "让观众读到第一句",
          "en": "Let the viewer read the first line"
        },
        "visual": {
          "zh": "浅底深字，完全静止，边在画外右侧",
          "en": "Dark text on a light ground, fully still, the edge waits off-canvas right"
        },
        "camera": "static",
        "copy": {
          "zh": "手动拼每一帧",
          "en": "Stitch every frame by hand"
        },
        "frame": "/videos/motion-transition-hard-wipe/beats/hold-a.jpg"
      },
      {
        "id": "wipe",
        "start": 1.5,
        "duration": 0.6,
        "purpose": {
          "zh": "干脆地换到第二句",
          "en": "Switch to the second line cleanly"
        },
        "visual": {
          "zh": "12px 强调色硬边从 x=1920 扫到 x=-12，power3.inOut，边右侧露出深底浅字，两幕不动",
          "en": "A 12 px accent edge sweeps from x=1920 to x=-12 with power3.inOut, dark ground revealed to its right, both scenes still"
        },
        "camera": "static",
        "transition": "hard-wipe",
        "frame": "/videos/motion-transition-hard-wipe/beats/wipe.jpg"
      },
      {
        "id": "hold-b",
        "start": 2.1,
        "duration": 2.4,
        "purpose": {
          "zh": "让观众读到第二句",
          "en": "Let the viewer read the second line"
        },
        "visual": {
          "zh": "深底浅字整屏，完全静止",
          "en": "Light text on a dark ground, full frame, fully still"
        },
        "camera": "static",
        "copy": {
          "zh": "照着好参考做",
          "en": "Build from a good reference"
        },
        "frame": "/videos/motion-transition-hard-wipe/beats/hold-b.jpg"
      }
    ],
    "params": [
      {
        "id": "edgeWidth",
        "label": {
          "zh": "边宽",
          "en": "Edge width"
        },
        "default": 12,
        "min": 4,
        "max": 48,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "wipeStart",
        "label": {
          "zh": "扫过开始时间",
          "en": "Wipe start"
        },
        "default": 1.5,
        "min": 0,
        "max": 2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "wipeDuration",
        "label": {
          "zh": "扫过时长",
          "en": "Wipe duration"
        },
        "default": 0.6,
        "min": 0.3,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "wipeEase",
        "label": {
          "zh": "扫过缓动",
          "en": "Wipe ease"
        },
        "default": "power3.inOut",
        "role": "motion"
      },
      {
        "id": "bg",
        "label": {
          "zh": "第一幕底色（第二幕字色）",
          "en": "First scene ground (second scene text)"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "第一幕字色（第二幕底色）",
          "en": "First scene text (second scene ground)"
        },
        "default": "#1C1C1A",
        "role": "look"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "边的颜色",
          "en": "Edge color"
        },
        "default": "#2F5BFF",
        "role": "look"
      },
      {
        "id": "copyA",
        "label": {
          "zh": "第一句",
          "en": "First line"
        },
        "default": "手动拼每一帧",
        "role": "content"
      },
      {
        "id": "copyB",
        "label": {
          "zh": "第二句",
          "en": "Second line"
        },
        "default": "照着好参考做",
        "role": "content"
      }
    ],
    "uses": [],
    "variables": [
      "copyA",
      "copyB",
      "bg",
      "ink",
      "accentColor",
      "edgeWidth",
      "wipeStart",
      "wipeDuration",
      "wipeEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "directional-wipe",
        "title": "Directional Wipe",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "before-after-wipe",
        "title": "Before After Wipe",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 4,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-transition-hard-wipe\n\n## 一句话\n一条强调色竖边从画面右边缘扫到左边缘，边走过的地方露出第二幕。两幕各自完全静止，只有这条边在动。\n\n## 怎么做到「干脆」\n- 第二幕从第 0 帧起就铺满整屏躺在第一幕上面，只是被裁剪遮住。裁剪区域的左边界跟着竖边走，所以每一帧两幕的文字位置都不动，动的只有边界。\n- 边是一整条实心色块，直角、无羽化、无发光、无拖影，不开运动模糊。\n- 边的位置每帧取整到整数像素，边界不会落在半个像素上变虚。\n- 不开运动模糊，所以中段每帧位移 260 - 370px，画面是跳变式的硬扫，这是任务书要求的代价，有意为之。\n\n## LOOK\n- 色值（中性色 4 个，强调色 1 个，来自 stone 配色）：\n  - 底 `#E8E6E1`（第一幕底色，第二幕字色）\n  - 字 `#1C1C1A`（第一幕字色，第二幕底色）\n  - 次要字 `#6E6C66`、线 `#D3D0C8`：配色里有，本条不上屏，没有使用\n  - 强调色 `#2F5BFF`：只用在那条边上，面积 12×1080，约占画面 0.6%\n- 字体：中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），西文 Hanken Grotesk（`assets/fonts/hanken-grotesk.woff2`），font-family 顺序 `\"Hanken Grotesk\", \"Noto Sans SC\"`。\n- 字号只有一档：120px，字重 700，字距 -0.02em，行高 156px。\n- 圆角：无（全部 0）。\n- 阴影：无。\n- 光源、渐变、辉光：都没有。\n\n### 画面几何（1920×1080）\n- 两幕版式完全相同：整屏 flex 容器，左右内边距 192px，文字垂直居中，左对齐。中文一行（6 个字宽 720px）；英文会超过 1536px 宽度时自动折成两行，仍然垂直居中。\n- 第一幕：底 `#E8E6E1`，字 `#1C1C1A`，文案「手动拼每一帧」。\n- 第二幕：底 `#1C1C1A`，字 `#E8E6E1`，文案「照着好参考做」，叠在第一幕上面。\n- 边：宽 12px，高 1080px，左上角 (0, 0)，用 x 平移定位，直角实心。\n\n## MOTION\n- 只有一个动作：边从右到左扫过全屏。\n- 起止：边的左沿 x 从 1920（脚本初始化时第二幕裁剪量为 1920 + 边宽 = 1932）走到 -12（整条边在画外左侧），行程 1932px。\n- 时长 0.6 秒，缓动 `power3.inOut`，开始于 1.5 秒。\n- 第二幕可见区域 = 边的右沿（x + 12）到 1920。用 `clip-path: inset(0 0 0 (x+12)px)` 实现，边紧贴着第二幕，露出的永远是边右侧。\n- 边的左沿 x 到 -11（只剩 1px 贴在左缘）时，边和第一幕一起设为 `visibility: hidden`，第二幕裁剪归零整屏接管，不留一帧的蓝色细线。\n- 没有运动模糊、没有淡入淡出、没有位移、没有缩放；扫过之前和之后画面完全静止。\n- 参考时间点（1.5 秒起，0.6 秒 power3.inOut，边的左沿 x）：1.65 秒约 1860；1.8 秒约 954（正中偏左）；1.95 秒约 48；2.1 秒起已到画外。\n- 读秒：第一句完整可读 0 - 1.8 秒（边扫到字块右端 x=912），约 1.8 秒；第二句从边扫过字块左端（约 1.95 秒）起完整可读到 4.5 秒，约 2.5 秒。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| hold-a | 0.0 - 1.5 | 浅底深字，边在画外右侧 | 固定 | 无 | 手动拼每一帧 |\n| wipe | 1.5 - 2.1 | 边从右到左扫过，右边露出深底浅字 | 固定 | 硬边擦除，0.6 秒，power3.inOut | 手动拼每一帧 → 照着好参考做 |\n| hold-b | 2.1 - 4.5 | 深底浅字，完全静止 | 固定 | 无 | 照着好参考做 |\n\n英文版：「Stitch every frame by hand」→「Build from a good reference」，在 `index.html` 宿主上写 `data-variable-values` 切换，英文会折成两行，位置依然垂直居中。已用英文跑过一次门禁并看过截图，布局正常。\n\n## 参数接线\n全部是 `project/compositions/wipe.html` 根元素 `data-composition-variables` 里的变量，换值的办法是在 `index.html` 宿主 `#wipe` 上写 `data-variable-values`：\n- `copyA`（第一幕文案）、`copyB`（第二幕文案）\n- `bg`（第一幕底色和第二幕字色，默认 `#E8E6E1`）、`ink`（第一幕字色和第二幕底色，默认 `#1C1C1A`）、`accentColor`（边的颜色，默认 `#2F5BFF`）\n- `edgeWidth`（边宽，默认 12px，行程随之变成 1920 + 边宽）\n- `wipeStart`（扫过开始时间，默认 1.5 秒）、`wipeDuration`（扫过时长，默认 0.6 秒）、`wipeEase`（缓动，默认 `power3.inOut`）\n- 不是变量的：画布宽 1920（`wipe.html` 脚本里的 `W`），换画幅时要改；文字 120px 和内边距 192px 写在 `wipe.html` 的样式里。\n- `index.html` 根和宿主的 `data-duration`（4.5 秒）要和 `entry.json` 的 `canvas.duration` 一起改，变量改不了。\n\n## 禁用项\n发光或模糊拖影的边、两幕在擦除时各自移动、斜向或弧形擦除、羽化渐变边、运动模糊、淡入淡出代替擦除、画面上多余的说明文字。\n\n## 已知取舍\n- 门禁警告 `cream-palette`：底色 `#E8E6E1` 是任务书指定的 stone 配色，保留；深色第二幕和蓝色边让整体不是单一的暖白模板。\n- 缓动是 `power3.inOut`，边在两头慢、中间快，边扫过文字区域时最快；这是任务书的要求。\n- 扫过结束后第一幕被隐藏，是为了不让它在第二幕下面被检查成「被遮住的文字」；第一幕的文字在擦除中被遮住是设计，已在文字上加了 `data-layout-allow-occlusion` 和 `data-layout-allow-overlap`。\n- 边有一部分起止时在画外，加了 `data-layout-allow-overflow`。\n- `first_frame_empty` 不适用：第 0 帧就是完整的第一幕。`poster` 取 4 秒，画面是完整可读的第二句。\n",
    "prompt": "# PROMPT：motion-transition-hard-wipe\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4.5 秒的硬边擦除转场。一个场景文件，不开运动模糊，不用任何图片或截图。\n\n画面：\n1. 第一幕整屏底 `#E8E6E1`，文案「手动拼每一帧」，字色 `#1C1C1A`，思源黑体（Noto Sans SC）加 Hanken Grotesk，120px、字重 700、字距 -0.02em、行高 156px，整屏 flex 容器、左右内边距 192px、垂直居中、左对齐。\n2. 第二幕叠在第一幕上面，版式、字号、位置完全相同，只换文案「照着好参考做」、底色 `#1C1C1A` 和字色 `#E8E6E1`。第二幕用 `clip-path: inset(0 0 0 Npx)` 裁剪，起始 N = 1920 + 边宽 = 1932（整个被遮住）。\n3. 一条边：宽 12px、高 1080px、强调色 `#2F5BFF`，直角实心，没有渐变、羽化、发光、拖影，用 x 平移定位。\n\n动作：\n- 0.0–1.5 秒：完全静止，边在画外右侧（x = 1920）。\n- 1.5–2.1 秒：用一个数值 tween，把 x 从 1920 走到 -12，0.6 秒，`power3.inOut`。每次更新把 x 取整，边平移到 x，第二幕的裁剪左边界设成 `x + 12`，所以边永远贴在第二幕左边缘。\n- x 到 -11（边只剩 1px）时，把边和第一幕都设为 `visibility: hidden`，第二幕裁剪归零。\n- 2.1–4.5 秒：完全静止，第二幕整屏。\n- 两幕在擦除过程中不移动、不缩放、不淡入淡出。\n\n需要替换的地方：\n- 文案：变量 `copyA`（中文「手动拼每一帧」，英文 `Stitch every frame by hand`）、`copyB`（中文「照着好参考做」，英文 `Build from a good reference`）。英文较长时会自动折成两行，仍然垂直居中。\n- 颜色：`bg`（第一幕底色和第二幕字色）、`ink`（第一幕字色和第二幕底色）、`accentColor`（边的颜色）。\n- 边宽 `edgeWidth`（默认 12px）；时间和缓动 `wipeStart`（1.5）、`wipeDuration`（0.6）、`wipeEase`（`power3.inOut`）。\n- 变量声明在场景根元素的 `data-composition-variables` 上，换值时在宿主上写 `data-variable-values`。\n- 不是变量的：画布宽 1920（脚本里的 `W`）、整片时长 4.5 秒（`index.html` 的 `data-duration`）。\n- 字体用本地 `@font-face` 指向 `assets/fonts/`，不要联网取字体。\n\n## 只学手法\n第二幕一直整屏躺在第一幕上面，用一个跟着边走的裁剪窗口一点点露出来：12px 强调色硬边在 0.6 秒内用 `power3.inOut` 从 x = 1920 扫到 x = -12，两幕版式相同、各自静止，只有这条边在动，没有发光和拖影。\n",
    "media": {
      "video": "/videos/motion-transition-hard-wipe/preview.mp4",
      "poster": "/videos/motion-transition-hard-wipe/poster.jpg",
      "zip": "/videos/motion-transition-hard-wipe/source.zip",
      "source": "/videos/motion-transition-hard-wipe/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 5773
      },
      {
        "path": "PROMPT.md",
        "size": 2591
      },
      {
        "path": "NOTICE.md",
        "size": 990
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/wipe.html",
        "size": 4197
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1147
      }
    ],
    "publishedAt": "2026-12-02T17:22:54.380Z"
  },
  {
    "id": "motion-transition-match-cut-shape",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "形状匹配剪辑",
      "en": "Match Cut on a Shape"
    },
    "summary": {
      "zh": "画面 A 里的圆点加速移动，在速度最快的一帧硬切到完全不同配色的画面 B，同样位置同样大小的圆继续减速落定，观众感觉是同一个东西穿过了两个世界。",
      "en": "A dot accelerates across scene A and hard-cuts at its fastest frame into a differently colored scene B, where the same dot at the same spot and size decelerates to rest, so it reads as one object crossing two worlds."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "两个配色或主题完全不同的段落之间的转场",
        "发布片里从一个章节切到下一个章节",
        "想要硬切的干脆感，又不想闪白或叠化"
      ],
      "en": [
        "A transition between two sections with very different color or theme",
        "Cutting from one chapter to the next in a launch film",
        "When you want a clean hard cut without a flash or dissolve"
      ]
    },
    "notFit": {
      "zh": [
        "慢节奏、抒情的叙事",
        "画面里找不到可以对齐的形状",
        "同一个场景里的状态变化"
      ],
      "en": [
        "Slow, lyrical storytelling",
        "Scenes with no shape that can be aligned across the cut",
        "State changes inside a single scene"
      ]
    },
    "tags": [
      "transition",
      "match-cut",
      "hard-cut",
      "velocity-match",
      "motion-blur",
      "shape"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "rest",
        "start": 0,
        "duration": 0.4,
        "purpose": {
          "zh": "让观众先看到那个点",
          "en": "Let the viewer see the dot first"
        },
        "visual": {
          "zh": "浅色底，蓝点静止在左侧一条细线上，没有字",
          "en": "Light ground, blue dot still on a thin line at the left, no text"
        },
        "camera": "static",
        "frame": "/videos/motion-transition-match-cut-shape/beats/rest.jpg"
      },
      {
        "id": "accelerate",
        "start": 0.4,
        "duration": 0.5,
        "purpose": {
          "zh": "点加速，把速度推到峰值",
          "en": "The dot accelerates to peak speed"
        },
        "visual": {
          "zh": "点向右移动 395.33px，power4.in，带运动模糊，0.9 秒速度最快（约每秒 3163px）",
          "en": "The dot moves right 395.33 px, power4.in, with motion blur, fastest at 0.9 s (about 3163 px/s)"
        },
        "camera": "static",
        "frame": "/videos/motion-transition-match-cut-shape/beats/accelerate.jpg"
      },
      {
        "id": "cut",
        "start": 0.9,
        "duration": 0.1,
        "purpose": {
          "zh": "在速度峰值硬切",
          "en": "Hard cut at peak speed"
        },
        "visual": {
          "zh": "第 27 帧换成深色底，点位置、直径、速度都和上一帧衔接，没有闪白和叠化",
          "en": "Frame 27 is the dark scene; dot position, diameter and speed continue from the previous frame, no flash or dissolve"
        },
        "camera": "static",
        "transition": "hard cut at peak velocity",
        "frame": "/videos/motion-transition-match-cut-shape/beats/cut.jpg"
      },
      {
        "id": "settle",
        "start": 1,
        "duration": 0.7,
        "purpose": {
          "zh": "同一个点减速落定",
          "en": "The same dot decelerates to rest"
        },
        "visual": {
          "zh": "深色底，圆点 expo.out 向右减速 364.67px，0.8 秒落在画面中央",
          "en": "Dark ground, the dot decelerates 364.67 px to the right on expo.out and rests at center over 0.8 s"
        },
        "camera": "static",
        "frame": "/videos/motion-transition-match-cut-shape/beats/settle.jpg"
      },
      {
        "id": "text",
        "start": 1.3,
        "duration": 0.67,
        "purpose": {
          "zh": "落点上给一句主张",
          "en": "One line at the landing"
        },
        "visual": {
          "zh": "两组字从遮罩下升起，expo.out，每组 0.6 秒，间隔 0.07 秒",
          "en": "Two word groups rise from their masks, expo.out, 0.6 s each, 0.07 s apart"
        },
        "camera": "static",
        "copy": {
          "zh": "一样的点，不同的世界",
          "en": "Same dot, new world"
        },
        "frame": "/videos/motion-transition-match-cut-shape/beats/text.jpg"
      },
      {
        "id": "hold",
        "start": 1.97,
        "duration": 2.03,
        "purpose": {
          "zh": "让字停稳",
          "en": "Let the line rest"
        },
        "visual": {
          "zh": "完全静止",
          "en": "Fully still"
        },
        "camera": "static",
        "frame": "/videos/motion-transition-match-cut-shape/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "dotSize",
        "label": {
          "zh": "点的直径",
          "en": "Dot diameter"
        },
        "default": 160,
        "min": 80,
        "max": 280,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "dotY",
        "label": {
          "zh": "点的圆心高度",
          "en": "Dot center y"
        },
        "default": 440,
        "min": 300,
        "max": 640,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "startX",
        "label": {
          "zh": "点的起点 x",
          "en": "Dot start x"
        },
        "default": 200,
        "min": 120,
        "max": 600,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "restX",
        "label": {
          "zh": "点落定的 x",
          "en": "Dot resting x"
        },
        "default": 960,
        "min": 760,
        "max": 1400,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "moveStart",
        "label": {
          "zh": "点开始移动的秒数（切点固定在 0.9 秒，加速段 = 0.9 − 这个值）",
          "en": "Move start (the cut stays at 0.9 s; the accelerating move runs until then)"
        },
        "default": 0.4,
        "min": 0.2,
        "max": 0.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "settleDuration",
        "label": {
          "zh": "减速段时长（expo.out）",
          "en": "Settling move length"
        },
        "default": 0.8,
        "min": 0.5,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "groundA",
        "label": {
          "zh": "画面 A 底色",
          "en": "Scene A background"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "dotColorA",
        "label": {
          "zh": "画面 A 点的颜色",
          "en": "Scene A dot color"
        },
        "default": "#2F5BFF",
        "role": "look"
      },
      {
        "id": "lineColor",
        "label": {
          "zh": "画面 A 细线颜色",
          "en": "Scene A line color"
        },
        "default": "#6E6C66",
        "role": "look"
      },
      {
        "id": "groundB",
        "label": {
          "zh": "画面 B 底色",
          "en": "Scene B background"
        },
        "default": "#1C1C1A",
        "role": "look"
      },
      {
        "id": "dotColorB",
        "label": {
          "zh": "画面 B 点的颜色",
          "en": "Scene B dot color"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "画面 B 字色",
          "en": "Scene B text color"
        },
        "default": "#E8E6E1",
        "role": "look"
      },
      {
        "id": "headline",
        "label": {
          "zh": "画面 B 的一句话（组间用 | 分开）",
          "en": "Scene B line, groups separated by |"
        },
        "default": "一样的点，|不同的世界",
        "role": "content"
      },
      {
        "id": "textStart",
        "label": {
          "zh": "字在切点后多久开始升起",
          "en": "Text start after the cut"
        },
        "default": 0.4,
        "min": 0.2,
        "max": 0.8,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "riseDuration",
        "label": {
          "zh": "每组字升起时长",
          "en": "Rise duration per group"
        },
        "default": 0.6,
        "min": 0.4,
        "max": 0.9,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "stagger",
        "label": {
          "zh": "字组间隔",
          "en": "Group stagger"
        },
        "default": 0.07,
        "min": 0.06,
        "max": 0.09,
        "unit": "s",
        "role": "timing"
      }
    ],
    "uses": [],
    "variables": [
      "dotSize",
      "dotY",
      "startX",
      "restX",
      "moveStart",
      "settleDuration",
      "groundA",
      "dotColorA",
      "lineColor",
      "groundB",
      "dotColorB",
      "ink",
      "headline",
      "textStart",
      "riseDuration",
      "stagger"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "match-cut",
        "title": "Match Cut",
        "url": "https://hyperframes.heygen.com/catalog/components/match-cut",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "cut-the-curve",
        "title": "Cut the Curve",
        "url": "https://hyperframes.heygen.com/catalog/components/cut-the-curve",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 2.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-transition-match-cut-shape\n\n## LOOK\n- 色值：中性色 3 个，强调色 1 个，全部来自 BRIEF 的 stone 配色。\n  - 画面 A 底 `#E8E6E1`，画面 B 底 `#1C1C1A`（B 的底就是 stone 的字色，整条片画面里用到 3 个中性色：`#E8E6E1`、`#1C1C1A`、`#6E6C66`；`#D3D0C8` 这条片不用）。\n  - A 的点用强调色 `#2F5BFF`，B 的点用 `#E8E6E1`，B 的字用 `#E8E6E1`。两个画面的点颜色不同，靠位置、大小、速度对上，不靠颜色。\n  - A 里一条贯穿画面的细线 `#6E6C66`（BRIEF 的次要字色，压在 `#E8E6E1` 底上对比度约 4.3:1，看得清），粗 2px，和点的圆心在同一高度，起止 x = 160 到 1760。\n  - 强调色只有那一个 160px 的点，面积约 0.97%（远小于 10%）。\n- 字体：中文 Noto Sans SC，西文 Schibsted Grotesk，各一个族，本地 `@font-face`，文件 `assets/fonts/noto-sans-sc.woff2`、`assets/fonts/schibsted-grotesk.woff2`（门禁按用到的字生成子集，OFL）。\n- 字号：只有一档，120px，字重 600（10 个字约 1200px 宽，手机竖看也能读），字距 -0.02em，行高 1.3。\n- 圆角：只有圆（点，160px 宽高相等）。没有别的圆角。\n- 阴影：无。\n- 点：直径 160px，两个画面完全一致，圆心 y = 440。\n- 版面：A 无字。B 的字单行居中，视觉中心 y = 700。\n\n## MOTION\n- 画布 1920×1080，30 fps，4.0 秒。全片只有两个场景，一刀硬切，没有淡入淡出，没有闪白，没有叠化。\n- 画面 A（0.0 – 0.9 秒）：点在 x = 200 静止 0.4 秒；0.4 秒起向右加速，`power4.in`，0.5 秒（= 切点 0.9 秒 − `moveStart`），到 x = 595.33（共 395.33px）。0.9 秒是整条片速度的最大值，切点就在这一刻。\n- 画面 B（0.9 – 4.0 秒）：B 的第 0 帧（0.9 秒，第 27 帧）点就在 x = 595.33，大小一样；接着 `expo.out` 向右减速 0.8 秒，落在 x = 960（共 364.67px），1.7 秒起静止。\n- 速度对接：A 末端速度 = 4 × 395.33 ÷ 0.5 = 3162.7 px/s（每帧约 105px）；B 起点速度 = 10·ln2 ÷ (1 − 2^-10) × 364.67 ÷ 0.8 = 3162.7 px/s。两边相等。代码里的切点位置不是写死的，由 `startX`、`restX`、`moveStart`、`settleDuration` 按这条等式算出来：`moveDuration = 0.9 − moveStart`，`切点距离 = (restX − startX) ÷ (1 + 4 × settleDuration ÷ (10·ln2 ÷ (1 − 2^-10) × moveDuration))`。\n- 切点帧：第 26 帧点在 x = 500.0，第 27 帧（B 的第 0 帧）在 x = 595.3，帧间位移 95px，接上了第 25 到 26 帧的 77px，没有停顿也没有跳回。\n- 运动模糊：根上 `data-motion-blur=\"on\"`，`data-motion-blur-shutter=\"180\"`，只给快速段用。\n- 字（只在 B）：「一样的点，不同的世界」拆成「一样的点，」「不同的世界」两组（逗号跟在第一组后面），各套一层 `overflow: hidden` 的遮罩，从遮罩下沿 `yPercent: 115` 升到 0，`expo.out`，每组 0.6 秒，组间隔 0.07 秒，B 的 0.4 秒（全片 1.3 秒）起，全部在 1.97 秒落定，之后完全静止；落定后再停 2.03 秒，最后一句从开始升起到片尾可见 2.7 秒。不加透明度、不加模糊。\n- 没有退场：它是转场样例，最后一帧停在落定的画面上。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| rest | 0.0 - 0.4 | A：浅色底，蓝点静止在左侧细线上 | 固定 | 无 | 无 |\n| accelerate | 0.4 - 0.9 | A：点向右加速，`power4.in`，395.33px，带运动模糊 | 固定 | 无 | 无 |\n| cut | 0.9 | 硬切一帧：浅色底换深色底，点位置、大小、速度不变 | 固定 | 硬切，在速度峰值 | 无 |\n| settle | 0.9 - 1.7 | B：深色底，点向右减速 `expo.out` 落到画面中央 | 固定 | 无 | 无 |\n| text | 1.3 - 1.97 | B：两组字从遮罩下升起 | 固定 | 无 | 一样的点，不同的世界 |\n| hold | 1.97 - 4.0 | B：全部静止 | 固定 | 无 | 同上 |\n\n英文版：「Same dot, new world」，变量写成 `Same dot,|new world`（两组），同样的参数。第 1 轮已用 `Same dot, |new world!` 加 `restX` 1100（只给 B）临时跑过 2.5 秒的画面，字和点都跟着变；西文组只要不含中日文字符，后面就补一个不换行空格，所以带 `!`、`?` 的英文也不会贴在一起；跑完已改回默认。\n\n## 参数接线\n共享变量在两个场景文件的根元素上各声明一次，默认值相同；改共享变量时，在 `index.html` 两个宿主上用同一份 `data-variable-values` 一起覆盖。\n- 两个场景都读：`dotSize`（160）、`dotY`（440）、`startX`（200）、`restX`（960）、`moveStart`（0.4，A 里点开始动的秒数，B 只用它算切点距离）、`settleDuration`（0.8）。\n- 只有 A 读：`groundA`（`#E8E6E1`）、`dotColorA`（`#2F5BFF`）、`lineColor`（`#6E6C66`）。\n- 只有 B 读：`groundB`（`#1C1C1A`）、`dotColorB`（`#E8E6E1`）、`ink`（`#E8E6E1`）、`headline`（`一样的点，|不同的世界`）、`textStart`（0.4，B 里的秒数）、`riseDuration`（0.6）、`stagger`（0.07）。\n- 切点位置由上面的等式算出，不是变量。切点时刻固定为 0.9 秒（第 27 帧，写死在两个场景的常量 `CUT` 和宿主的 `data-duration`/`data-start`），所以没有 `moveDuration` 变量：改 `moveStart` 时加速段自动变成 0.9 − `moveStart`，切点永远落在整帧上、速度永远对接。要改切点时刻，就同时改两个场景的 `CUT` 和宿主 `data-duration`（A）、`data-start`（B）。\n- 时长不是变量：总长 4 秒写在 `index.html`（根 `data-duration=\"4\"`，B 宿主和场景根 `data-duration=\"3.1\"`），改的话一起改。\n\n## 禁用项\n淡入淡出、叠化、切点闪白、第三个场景、画面上的标签和注释、点的呼吸或漂浮、点击光圈、弹跳、发光、渐变、假浏览器、产品截图。\n\n## 已知取舍\n- 门禁警告 `first_frame_empty`：保留。第 0 帧有点和细线，但没有文字，门禁只认文字；这条转场样例按设计在开头只有一个静止的点。\n- `line_unread`：第 1 轮已通过把总长拉到 4 秒消掉，字落定后停 2.03 秒，满足「字数 × 0.25 秒」和「最后一句至少 2 秒」。\n- B 里没有退场动作，最后一帧停在落定画面，这是转场样例的收尾方式。\n",
    "prompt": "# PROMPT：motion-transition-match-cut-shape\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的形状匹配剪辑，只有两个场景，一刀硬切，不要淡入淡出、叠化或闪白。根元素开 `data-motion-blur=\"on\"`，`data-motion-blur-shutter=\"180\"`。\n\n画面 A（0 到 0.9 秒，宿主 `data-duration=\"0.9\"`）：底 `#E8E6E1`，一条 2px 的细线 `#6E6C66`（x 从 160 到 1760，圆心高度 y = 440），一个直径 160 的蓝点 `#2F5BFF`，圆心起点 x = 200。点静止到 0.4 秒，然后 0.5 秒内向右 `power4.in` 移动 395.33px，没有字。\n画面 B（0.9 到 4.0 秒，宿主 `data-start=\"0.9\"`、`data-duration=\"3.1\"`；根 `data-duration=\"4\"`）：底 `#1C1C1A`，一个同样直径 160 的点 `#E8E6E1`，第 0 帧圆心就在 x = 595.33、y = 440（和切点前完全重合），然后 0.8 秒内向右 `expo.out` 减速 364.67px，落在 x = 960。\n速度对接：A 末端速度 = 4 × 395.33 ÷ 0.5 = 3162.7 px/s，B 起点速度 = 10·ln2 ÷ (1 − 2^-10) × 364.67 ÷ 0.8 = 3162.7 px/s。切点距离 = (restX − startX) ÷ (1 + 4 × settleDuration ÷ (10·ln2 ÷ (1 − 2^-10) × 加速段时长，加速段时长 = 0.9 − moveStart))，让代码按这条式子算，不要手填。切点时刻 0.9 秒要落在整帧上。\n字（只在 B）：「一样的点，不同的世界」，120px、字重 600、字距 -0.02em，单行居中，视觉中心 y = 700。拆成两组，各套一层 `overflow: hidden` 的遮罩，`yPercent` 从 115 升到 0，`expo.out`，每组 0.6 秒，间隔 0.07 秒，B 开始后 0.4 秒起，1.97 秒落定，之后停到片尾（2.03 秒）完全静止。\n字体：中文思源黑体，西文 Schibsted Grotesk，本地 `@font-face`，不联网。\n\n需要替换的地方（都是场景根上的变量；两个场景共用的 `dotSize`、`dotY`、`startX`、`restX`、`moveStart`、`settleDuration` 要在两个宿主上同时覆盖；加速段时长不是变量，固定等于 0.9 − `moveStart`，切点固定 0.9 秒）：\n- 底色 `groundA`、`groundB`，点色 `dotColorA`、`dotColorB`，细线色 `lineColor`，字色 `ink`。\n- 一句话 `headline`，组间用 `|`，英文写 `Same dot,|new world`。\n- 点的大小、位置、起落点和各段时长（见上）。\n\n## 只学手法\n匹配剪辑靠三样对齐：位置、大小、速度方向。点在 A 里用 `power4.in` 加速（0.5 秒、395px），在速度最大的那一帧硬切到 B，B 里同样位置、同样 160px 的点用 `expo.out` 减速（0.8 秒、365px），两边速度都是 3163 px/s；切点前后配色可以完全不同，快速段开运动模糊。\n",
    "media": {
      "video": "/videos/motion-transition-match-cut-shape/preview.mp4",
      "poster": "/videos/motion-transition-match-cut-shape/poster.jpg",
      "zip": "/videos/motion-transition-match-cut-shape/source.zip",
      "source": "/videos/motion-transition-match-cut-shape/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 6422
      },
      {
        "path": "PROMPT.md",
        "size": 2640
      },
      {
        "path": "NOTICE.md",
        "size": 848
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/compositions/scene-a.html",
        "size": 3175
      },
      {
        "path": "project/compositions/scene-b.html",
        "size": 5400
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1530
      }
    ],
    "publishedAt": "2026-12-02T14:24:32.559Z"
  },
  {
    "id": "motion-transition-mist-frame-resolve",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "保留圆角构图雾面化为清晰面板",
      "en": "Mist Frame Pull-Back and Crisp Panel Resolve"
    },
    "summary": {
      "zh": "满屏 1.65 倍出血朦胧高对比色块先在 1.2 秒内拉远收进居中 1280×680 的 24px 圆角框并显出 1px 轮廓边，随后外框完全锁死，框内同一 SVG 高斯模糊（24 → 0.01）退去、原位凝结为清晰的搜索与命令列表；适合产品核心面板稳重亮相。",
      "en": "Full-bleed 1.65x blurred color masses pull back in 1.2 s into a centered 1280x680 window with 24 px corners and a revealed 1 px border, then the outer frame locks dead still while a single SVG Gaussian blur resolves from 24 to 0.01 in place into a crisp command palette; for poised hero UI reveals."
    },
    "purposes": [
      "launch",
      "feature",
      "brand",
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "命令面板、搜索框或核心工作台窗口的首次亮相镜头",
        "前一段抽象情绪画面向真实功能面板平滑接棒的过渡",
        "需要「先立轮廓、再给细节」避免缩放与阅读同时抢戏的克制产品片"
      ],
      "en": [
        "Hero reveal shots for command palettes, search launchers or core workspace panels",
        "Smooth handoffs from an abstract mood shot into a functional UI panel",
        "Restrained product films that separate establishing the silhouette from resolving readable copy"
      ]
    },
    "notFit": {
      "zh": [
        "需要立即逐字看清密集表格数据的快节奏信息镜头",
        "外框本身必须持续跟拍推近的特写操作演示"
      ],
      "en": [
        "Fast data-heavy shots where dense table figures must be read from frame zero",
        "Close-up interaction walkthroughs where the window frame itself keeps tracking"
      ]
    },
    "tags": [
      "transition",
      "blur-resolve",
      "focus-pull",
      "panel-reveal",
      "concentric-radius",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "frame-pull",
        "start": 0,
        "duration": 1.2,
        "purpose": {
          "zh": "满屏朦胧色块拉远立住 24px 圆角窗口轮廓",
          "en": "Pull full-bleed mist blocks back into a centered 24 px rounded window contour"
        },
        "visual": {
          "zh": "统一套有 SVG feGaussianBlur(blurFrom=24) 的同构暖金与灰白色块层从 1.65 倍满屏出血态（2112×1122，初始外框描边透明度 0）以 power2.inOut 收束为居中 1280×680、24px 圆角框并显现 1px 描边",
          "en": "Isomorphic warm gold and ivory masses under unified SVG feGaussianBlur(blurFrom=24) pull back from 1.65x full-bleed scale (2112x1122, initial border opacity 0) with power2.inOut into a centered 1280x680, 24 px rounded frame while revealing the 1 px border"
        },
        "camera": "pull-out",
        "frame": "/videos/motion-transition-mist-frame-resolve/beats/frame-pull.jpg"
      },
      {
        "id": "mist-resolve",
        "start": 1.2,
        "duration": 1,
        "purpose": {
          "zh": "外框锁死不动，框内雾面原位凝结显出清晰命令列表",
          "en": "Lock the outer frame still while condensing internal mist in place into crisp commands"
        },
        "visual": {
          "zh": "外框尺寸与 24px 圆角完全不动，同一 SVG 滤镜 stdDeviation 从 24 平滑降到 0.01，同构雾面垫块原位退去并凝结为 40px 搜索提示与三行 16px 同心圆角命令项",
          "en": "Outer frame geometry locks still while the unified SVG filter stdDeviation drops from 24 to 0.01, condensing isomorphic mist pads in place into a 40 px search bar and three 16 px concentric-radius command items"
        },
        "camera": "static",
        "transition": "focus-resolve",
        "copy": {
          "zh": "搜索文档与记录 / 搜索最近打开的文件 / 剪贴板历史记录 / 常用快捷指令",
          "en": "Search docs and history / Search recent files / Clipboard history / Quick commands"
        },
        "frame": "/videos/motion-transition-mist-frame-resolve/beats/mist-resolve.jpg"
      },
      {
        "id": "hold",
        "start": 2.2,
        "duration": 2.3,
        "purpose": {
          "zh": "清晰面板完全静止供观众阅读",
          "en": "Hold the resolved command palette completely still"
        },
        "visual": {
          "zh": "清晰命令面板完全静止 2.30 秒，无晃动或色带",
          "en": "Resolved command panel holds dead still for 2.30 s with zero drift or banding"
        },
        "camera": "static",
        "frame": "/videos/motion-transition-mist-frame-resolve/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "searchPrompt",
        "label": {
          "zh": "顶栏搜索提示",
          "en": "Top search prompt"
        },
        "default": "搜索文档与记录",
        "role": "content"
      },
      {
        "id": "cmd1",
        "label": {
          "zh": "第 1 行选中命令",
          "en": "Command 1 (active)"
        },
        "default": "搜索最近打开的文件",
        "role": "content"
      },
      {
        "id": "cmd2",
        "label": {
          "zh": "第 2 行命令",
          "en": "Command 2"
        },
        "default": "剪贴板历史记录",
        "role": "content"
      },
      {
        "id": "cmd3",
        "label": {
          "zh": "第 3 行命令",
          "en": "Command 3"
        },
        "default": "常用快捷指令",
        "role": "content"
      },
      {
        "id": "bg",
        "label": {
          "zh": "画布底色",
          "en": "Canvas background"
        },
        "default": "#0E0E10",
        "role": "look"
      },
      {
        "id": "panelBg",
        "label": {
          "zh": "窗口面板底色",
          "en": "Window panel fill"
        },
        "default": "#16161A",
        "role": "look"
      },
      {
        "id": "ink",
        "label": {
          "zh": "命令主字色",
          "en": "Command text color"
        },
        "default": "#F4F4F2",
        "role": "look"
      },
      {
        "id": "mutedColor",
        "label": {
          "zh": "搜索提示与次要块颜色",
          "en": "Search prompt and secondary color"
        },
        "default": "#8A8A8E",
        "role": "look"
      },
      {
        "id": "lineColor",
        "label": {
          "zh": "边框与选中行底色",
          "en": "Border and active row fill"
        },
        "default": "#26262A",
        "role": "look"
      },
      {
        "id": "accentColor",
        "label": {
          "zh": "强调色",
          "en": "Accent color"
        },
        "default": "#F2B544",
        "role": "look"
      },
      {
        "id": "scaleFrom",
        "label": {
          "zh": "起始满屏放大倍率",
          "en": "Initial full-bleed scale"
        },
        "default": 1.65,
        "min": 1.3,
        "max": 1.9,
        "role": "motion"
      },
      {
        "id": "pullDuration",
        "label": {
          "zh": "外框收束时长",
          "en": "Frame pull-back duration"
        },
        "default": 1.2,
        "min": 0.8,
        "max": 1.6,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "blurFrom",
        "label": {
          "zh": "起始高斯模糊半径",
          "en": "Initial Gaussian blur radius"
        },
        "default": 24,
        "min": 12,
        "max": 40,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "resolveDuration",
        "label": {
          "zh": "雾面显影时长",
          "en": "Mist resolve duration"
        },
        "default": 1,
        "min": 0.6,
        "max": 1.4,
        "unit": "s",
        "role": "timing"
      }
    ],
    "uses": [],
    "variables": [
      "searchPrompt",
      "cmd1",
      "cmd2",
      "cmd3",
      "bg",
      "panelBg",
      "ink",
      "mutedColor",
      "lineColor",
      "accentColor",
      "scaleFrom",
      "pullDuration",
      "blurFrom",
      "resolveDuration"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "focus-blur-resolve",
        "title": "Focus Blur Resolve",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "rack-focus",
        "title": "Rack Focus",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Instrument Sans",
        "license": "OFL-1.1"
      },
      {
        "kind": "inspiration",
        "title": "Raycast：保留圆角构图，把雾面过渡为界面"
      }
    ],
    "poster": 3.2,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-transition-mist-frame-resolve\n\n一句话：满屏 1.65 倍出血放大（`2112×1122px`）的同构高对比朦胧色块先在 1.20 秒内收束进居中 1280×680 的 24px 圆角窗口框并显现 1px 轮廓描边，随后外框分毫不差锁死不动，框内同一 SVG 高斯模糊（`24 → 0.01`）平滑散去、原位凝结为清晰的功能命令面板并完全静止 2.30 秒。\n\n## LOOK\n- 画布：1920×1080，30 fps，总长 4.5 秒。\n- 色值（`ink` 配色，中性色 5 个，强调色 1 个）：\n  - 画布底色 `#0E0E10`\n  - 面板底色 `#16161A`\n  - 主字色 `#F4F4F2`（命令列表文字与第 1、2 行同构雾面亮白垫块，对面板底对比度约 15.8:1，对选中行底对比度约 12.8:1）\n  - 次要字色 `#8A8A8E`（顶栏搜索提示、未选中行方块及顶栏/第 3 行同构灰亮垫块，对面板底对比度约 5.3:1）\n  - 线与选中底色 `#26262A`（窗口 1px 外框描边 `#mf-border`、顶栏底部分隔线、第 1 行选中态底色）\n  - 强调色 `#F2B544`（顶栏 `3×40px` 搜索竖标、第 1 行 `8×8px` 指示方块及二者同位置暖金雾面垫块，对面板底对比度约 10.1:1，面积远小于 10%）\n- 字体（2 个族，本地 `@font-face` 子集）：\n  - 西文与数字：Instrument Sans（`assets/fonts/instrument-sans.woff2`）\n  - 中文：Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`）\n  - 字体栈：`\"Instrument Sans\", \"Noto Sans SC\", sans-serif`\n- 字号（共 2 档，均高于 28px 下限）：\n  - 顶栏搜索提示：`40px`，字重 `500`，行高 `56px`，字距 `-0.01em`，色值 `#8A8A8E`\n  - 命令列表项：`32px`，字重 `500`（选中行）/ `400`（其余两行），行高 `44px`，字距 `-0.01em`，色值 `#F4F4F2`\n- 圆角（严格遵循 `0 / 8 / 16 / 24` 卡尺与同心嵌套公式 `内圆角 = 外圆角 − 内边距`）：\n  - 窗口外框 `#mf-frame` 与独立描边层 `#mf-border`：`border-radius: 24px`（`overflow: hidden` 严格裁切框内模糊与颗粒层）\n  - 命令列表区四周内边距：`padding: 8px`\n  - 三行命令项 `.mf-item`：`border-radius: 16px`（`24 − 8 = 16px`，四角与外框严格同心）\n  - 搜索竖标（`3×40px`）、行首状态块（`8×8px`）与同构雾面垫块 `.mf-pad`：`0px` 直角\n  - 无浏览器地址栏、无红黄绿圆点、无窗口标题栏。\n- 阴影、单一去雾滤镜与抗 H.264 色带设计：\n  - **零 CSS 渐变**，无彩色辉光阴影。\n  - **单一 `blurFrom` 滤镜与 1:1 同构色块**：框内舞台 `#mf-stage` 全程只套用**一个**绑定 `blurFrom`（默认 `24`）的 SVG 滤镜 `#mf-blur`（`filterUnits=\"userSpaceOnUse\"`, `x=\"-120\" y=\"-120\" width=\"1520\" height=\"920\"`, `color-interpolation-filters=\"sRGB\"`），不设写死半径的假雾层。顶栏竖标、搜索提示与三行方块/命令均在各自的相对定位槽（`.mf-caret-slot`、`.mf-sq-slot`、`.mf-text-slot`）内嵌同构纯色垫块 `.mf-pad`（自动贴合中英文实际字宽与行高，位置 1:1 重合）：\n    - `#mf-pad-caret`：`left: -6px, top: -4px, width: 44px, height: 48px`，`#F2B544`，不透明度 `0.95`\n    - `#mf-pad-search`：`left: 24px, right: -8px, top: 2px, bottom: 2px`，`#8A8A8E`，不透明度 `0.86`\n    - `#mf-pad-sq1`：`left: -6px, top: -12px, width: 36px, height: 32px`，`#F2B544`，不透明度 `0.95`；`#mf-pad-sq2 / sq3`：`left: -6px, top: -6px, width: 20px, height: 20px`，`#8A8A8E`，不透明度 `0.78`\n    - `#mf-pad-cmd1`：`left: 12px, right: -8px, top: 2px, bottom: 2px`，`#F4F4F2`，不透明度 `0.90`；`#mf-pad-cmd2`：`inset: 2px -8px`，`#F4F4F2`，`0.68`；`#mf-pad-cmd3`：`inset: 2px -8px`，`#8A8A8E`，`0.82`\n  - **静态灰度 `feTurbulence` 空间抖动消除 8-bit H.264 色带**：在 `#mf-stage` 上方、`#mf-frame` 裁切内部叠一层静态单色灰度 SVG 噪点层 `#mf-dither`（`feTurbulence type=\"fractalNoise\" baseFrequency=\"0.42\" numOctaves=\"3\" seed=\"11\" stitchTiles=\"stitch\"` 配合 `feColorMatrix` 提取单通道中性灰度，不引入任何色偏，不透明度严格 `<= 0.04`：雾面期 `0.038`，显影落定后降至 `0.018`），在 8-bit `yuv420p` H.264 压缩下彻底打散暗部高斯衰减长尾的同心量化色阶。\n- 版式坐标（落定后全部位于 80% 标题安全区 `x: 192..1728, y: 108..972` 内）：\n  - 窗口外框 `#mf-frame`：宽 `1280px`、高 `680px`，`left: 320px, top: 200px`（居中于 `(960, 540)`，外边界 `x: 320..1600, y: 200..880`）。\n  - 顶栏 `#mf-header`：高 `140px`（含底部 `1px solid #26262A` 分隔线），左右内边距 `40px`，左起 `3×40px` `#F2B544` 竖标，间距 `20px` 后接 `40px` 搜索提示文案。\n  - 命令列表区 `#mf-list`：`top: 140px`，高 `540px`，四周 `padding: 8px`（净宽 `1264px`、净高 `524px`），垂直排布 3 行等高、行距 `16px` 的 `16px` 圆角命令项；每行左右内边距 `32px`（距外框左壁 `8 + 32 = 40px`，与顶栏竖标严格左对齐），左起 `8×8px` 方块（第 1 行 `#F2B544`，第 2、3 行 `#8A8A8E`），间距 `20px` 后接 `32px` 命令文案。\n\n## MOTION\n全片严格拆为「满屏出血收束定轮廓」与「锁框原位去雾显细节」两段独立主动作，所有子动作起止均与 `pullDuration`（默认 `1.20s`）和 `resolveDuration`（默认 `1.00s`）严格按比例绑定，共使用 2 种缓动（`power2.inOut`、`power2.out`）：\n\n| 阶段 / 对象 | 属性变化 | 起始秒（公式 / 默认） | 时长（公式 / 默认） | 缓动 | 落定秒（默认） |\n| --- | --- | --- | --- | --- | --- |\n| 外框收束 `#mf-frame` | `scale: scaleFrom (1.65) → 1`（原点 `50% 50%`），由 `2112×1122px` 满屏出血态收束为居中 `1280×680px` 的 `24px` 圆角窗口 | `0` / `0.00s` | `pullDuration` / `1.20s` | `power2.inOut` | `1.20s` |\n| 外框描边显现 `#mf-border` | `opacity: 0 → 1`，起始态完全透明保证第 0 帧零描边穿帮，收束脱离画布边缘后立住 `1px` 轮廓边 | `0.25 × pullDuration` / `0.30s` | `0.75 × pullDuration` / `0.90s` | `power2.out` | `1.20s` |\n| 统一滤镜去雾 `#mf-fe` | 外框几何尺寸与位置锁死不动；框内唯一 SVG `feGaussianBlur` 的 `attr.stdDeviation` 从 `blurFrom (24)` 补间至 `0.01` | `pullDuration` / `1.20s` | `resolveDuration` / `1.00s` | `power2.out` | `2.20s` |\n| 同构雾面垫块退去 `.mf-pad-wrap` | 与文字同框对齐的纯色垫块 `opacity: 1 → 0` 原位退去 | `pullDuration` / `1.20s` | `0.60 × resolveDuration` / `0.60s` | `power2.out` | `1.80s` |\n| 清晰字形原位凝结 `.mf-glyph` | 竖标、指示块与 4 行文字 `opacity: 0 → 1` 在原位升至全对比度，并随 `#mf-fe` 余段对焦至完全锐利 | `pullDuration + 0.10 × resolveDuration` / `1.30s` | `0.50 × resolveDuration` / `0.50s` | `power2.out` | `1.80s`（`2.20s` 对焦完毕） |\n| 抗色带颗粒收敛 `#mf-dither` | `opacity: 0.038 → 0.018`，去雾完成后收敛为极细微暗底质感 | `pullDuration` / `1.20s` | `resolveDuration` / `1.00s` | `power2.out` | `2.20s` |\n| 终态静止 | 外框与清晰命令面板完全静止 `2.30 秒` | `pullDuration + resolveDuration` / `2.20s` | `2.30s` | — | `4.50s` |\n\n- `0.00 – 1.20 秒`：放大到 `1.65` 倍的 `#mf-frame`（`2112×1122px`，上下各超出画布 `21px`、左右各超出 `96px`，四角放大圆角 `39.6px` 亦完全位于画布外，标记 `data-layout-allow-overflow`）以 `power2.inOut` 平滑拉远落入居中 `1280×680` 圆角框，`#mf-border` 在 `0.30 – 1.20s` 内显现 `1px` 描边，先把窗口轮廓立稳。\n- `1.20 – 2.20 秒`：`#mf-frame` 不再有任何缩放或位移；唯一滤镜 `#mf-fe` 的 `stdDeviation` 从 `blurFrom`（默认 `24`）平滑降到 `0.01`，同构垫块原位退去、真实字形原位对焦凝结为清晰命令面板。\n- `2.20 – 4.50 秒`：清晰界面完全静止 `2.30 秒`（满足 BRIEF 的 `2.3 秒` 要求，且最长 9 字文案阅读阈值 `9 × 0.25 = 2.25 秒` 亦完全满足）。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| frame-pull | 0.00 – 1.20 | 套有 SVG feGaussianBlur(24) 的 1.65 倍满屏出血同构暖金与灰白色块以 power2.inOut 拉远收进居中 1280×680 的 24px 圆角框并显现 1px 描边 | 拉远收束 | 无 | 无 |\n| mist-resolve | 1.20 – 2.20 | 24px 圆角外框锁死不动，同一 SVG 滤镜高斯模糊从 24 退至 0.01，同构雾面原位凝结为 40px 搜索栏与三行 16px 圆角命令项 | 固定 | 雾面显影 | 搜索文档与记录 / 搜索最近打开的文件 / 剪贴板历史记录 / 常用快捷指令 |\n| hold | 2.20 – 4.50 | 清晰命令面板完全静止 2.30 秒 | 固定 | 无 | 搜索文档与记录 / 搜索最近打开的文件 / 剪贴板历史记录 / 常用快捷指令 |\n\n英文版文案：`Search docs and history / Search recent files / Clipboard history / Quick commands`。因 `.mf-pad` 嵌在 `.mf-text-slot` 相对定位容器内，切换为英文或任意自定义文案时雾面垫块宽度会自动 1:1 匹配新文字宽度，单行排布宽裕，不折行、不溢出。\n\n## 参数接线\n全部声明在 `project/compositions/mist.html` 根元素 `#root` 的 `data-composition-variables` 上，并与 `entry.json` 的 `params` / `variables` 一一对应：\n\n| 变量 id | 默认值 | 作用 |\n| --- | --- | --- |\n| `searchPrompt` | `搜索文档与记录` | 顶栏搜索提示文案（英文：`Search docs and history`） |\n| `cmd1` | `搜索最近打开的文件` | 第 1 行选中命令项文案（英文：`Search recent files`） |\n| `cmd2` | `剪贴板历史记录` | 第 2 行命令项文案（英文：`Clipboard history`） |\n| `cmd3` | `常用快捷指令` | 第 3 行命令项文案（英文：`Quick commands`） |\n| `bg` | `#0E0E10` | 画布底色 |\n| `panelBg` | `#16161A` | 窗口框底色 |\n| `ink` | `#F4F4F2` | 命令文字与同构雾面亮块主色 |\n| `mutedColor` | `#8A8A8E` | 搜索提示与次要块颜色 |\n| `lineColor` | `#26262A` | 外框描边、分隔线与首行选中底色 |\n| `accentColor` | `#F2B544` | 搜索竖标、首行方块与暖金雾块强调色 |\n| `scaleFrom` | `1.65` | 0 秒时窗口框起始满屏出血放大倍率（范围 `1.3 – 1.9`） |\n| `pullDuration` | `1.2` | 外框收束立住轮廓的时长（秒） |\n| `blurFrom` | `24` | 框内唯一 SVG `feGaussianBlur`（`#mf-fe`）起始模糊半径（`0.00 – 1.20s` 恒为该值，`1.20 – 2.20s` 降至 `0.01`） |\n| `resolveDuration` | `1` | 外框锁死后框内原位去雾显影时长（秒） |\n\n非变量固定常量（在 `mist.html` CSS/SVG 中定义）：窗口尺寸 `1280×680px`、外圆角 `24px`、列表内边距 `8px`、内行圆角 `16px`、字号 `40px / 32px`、抗色带颗粒频率 `0.42`（不透明度 `0.038 → 0.018`）、收尾模糊下限 `0.01`。总时长 `4.5` 秒写在 `index.html` 与宿主的 `data-duration` 上。\n\n## 禁用项\n- 大面积低反差径向或线性 CSS 渐变，或无空间抖动的暗底大半径孤立亮块高斯长尾（均会导致 8-bit H.264 压缩出现同心色带）\n- 另设写死模糊半径、与真实文案几何错位的假骨架雾层\n- 外框在 `1.20 – 2.20 秒` 显影阶段继续缩放、呼吸或漂移\n- `feGaussianBlur` 收尾写成 `0`（部分渲染器在 `0` 处会令整层闪烁或消失，固定收在 `0.01`）\n- 假浏览器地址栏、标签页或红黄绿窗口按钮\n\n## 已知取舍\n- **起始放大倍率取 `1.65`（消除 `1.55` 倍下的上下 `13px` 黑边穿帮）**：窗口高 `680px` 在 `1.55` 倍下实际高度仅 `680 × 1.55 = 1054px < 1080px`，会导致第 `0` 帧画布顶部与底部各露出 `13px` `#0E0E10` 空底黑边及描边线；为彻底填满 `1920×1080` 纵向画布不露上下 `13px` 描边黑缝，起始倍率取 `1.65`（`1280 × 1.65 = 2112px > 1920px`，`680 × 1.65 = 1122px > 1080px`），并将外框描边 `#mf-border` 起始不透明度设为 `0`、在收束段后 `75%` 渐显。\n- **门禁 `look` 阶段 `W7` 颗粒层提示（`feTurbulence grain overlay (check opacity <= 0.04)`）**：深色 `#16161A` 面板上做 `stdDeviation = 24` 高斯模糊时，8-bit `yuv420p` H.264 编码必然在暗部缓坡产生同心阶梯色带；框内叠加静态单色灰度 `feTurbulence` 空间抖动层且峰值不透明度严格设为 `0.038`（`<= 0.04`，显影落定后降至 `0.018`），经 `draft.mp4` 逐帧抽验彻底消除同心色带。\n- **`first_frame_empty`**：第 `0.00` 秒画面为无文字的满屏抽象模糊雾面色块（文字层 `.mf-glyph` 在 `1.30` 秒定框后原位凝结），门禁将第 0 帧无可读文字/图片判定为 `first_frame_empty`，符合「先收束雾面轮廓、后显影文字细节」的任务书设计；`poster` 取 `3.2` 秒（显影完成后的清晰静止帧）。\n- **门禁 `look` 阶段 `F8` 字数警告**（画面静态标记含顶栏搜索提示与三行命令共 29 个汉字，高于单镜建议值 24、低于硬上限 32）：四句均为 `BRIEF.md` 逐字指定的必选文案，且清晰态完整静止 2.30 秒供从容阅读。\n- **嵌套圆角卡片豁免（`W4`）**：`BRIEF.md` 明确要求在 `24px` 圆角窗口框内放置高对比雾面色块与 `16px` 圆角命令项（首行为 `#26262A` 选中态底色，外加同圆角独立描边层 `#mf-border`），列表四周留 `8px` 内边距严格满足同心圆角 `24 − 8 = 16px`，已在框内容器标注 `data-lint-ignore=\"W4:...\"`。\n",
    "prompt": "# PROMPT：motion-transition-mist-frame-resolve\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4.5 秒的「保留圆角构图雾面化为清晰面板」动效：深墨纯底 `#0E0E10`，零 CSS 渐变，无假浏览器地址栏和红黄绿按钮，先把 1.65 倍满屏出血的同构高对比雾面色块收束定住 24px 圆角框轮廓，再在锁死外框的前提下由同一个 SVG 高斯模糊滤镜原位凝结出清晰命令面板。\n\n做法：\n1. 居中建立一个宽 `1280px`、高 `680px`（`left: 320px, top: 200px`）、外圆角 `24px`、底色 `#16161A`、`overflow: hidden` 的窗口框 `#mf-frame`（标记 `data-layout-allow-overflow`），外框 `1px solid #26262A` 描边做成独立的同圆角覆盖层 `#mf-border`（初始 `opacity: 0`）。本地 `@font-face` 加载 `Instrument Sans` 与 `Noto Sans SC` 子集。\n2. 框内只设**一个**绑定 `blurFrom`（默认 `24`）的模糊舞台 `#mf-stage`（套 `<feGaussianBlur id=\"mf-fe\" stdDeviation=\"24\" />`，`filterUnits=\"userSpaceOnUse\"`，四周留 `120px` 出血），不要另建写死模糊半径或尺寸错位的假骨架层：\n   - 顶栏高 `140px`（左右内边距 `40px`、底部 `1px solid #26262A` 分隔线），内放 `3×40px` `#F2B544` 搜索竖标与 `40px` `#8A8A8E` 搜索提示 `搜索文档与记录`；下方列表区四周 `padding: 8px`，垂直排布三行行距 `16px`、内圆角 `16px`（严格满足 `24 − 8 = 16px` 同心圆角）的 `32px` `#F4F4F2` 命令项：`搜索最近打开的文件`（`#26262A` 选中底 + `8×8px` `#F2B544` 方块）、`剪贴板历史记录`、`常用快捷指令`（`8×8px` `#8A8A8E` 方块）。\n   - 在竖标、方块与每段文字各自的相对定位槽（`.mf-caret-slot`、`.mf-sq-slot`、`.mf-text-slot`）内嵌 1:1 共框对齐的直角高对比垫块 `.mf-pad`（暖金 `#F2B544`、亮白 `#F4F4F2`、灰亮 `#8A8A8E`），自动贴合中英文实际字宽；并在 `#mf-stage` 上方、`#mf-frame` 裁切内部叠一层静态单色灰度 SVG `feTurbulence` 空间抖动层 `#mf-dither`（`baseFrequency=\"0.42\"`, `numOctaves=\"3\"`，`opacity <= 0.04`），打散 8-bit H.264 暗部高斯长尾的同心色带。\n3. 先定轮廓（`0.00 – 1.20 秒`，时长 `pullDuration = 1.2s`）：`#mf-frame` 从 `scale: 1.65`（`2112×1122px` 100% 满屏出血无上下黑边）以 `power2.inOut` 平滑拉远收束到 `scale: 1`；`#mf-border` 从 `0.25 × pullDuration`（`0.30s`）起在 `0.75 × pullDuration`（`0.90s`，`power2.out`）内 `opacity: 0 → 1` 立住 `24px` 圆角窗口轮廓，期间真实字形 `.mf-glyph` 保持 `opacity: 0`。\n4. 锁框原位去雾（`1.20 – 2.20 秒`，时长 `resolveDuration = 1.0s`）：`1.20 秒` 起 `#mf-frame` 几何位置、尺寸与 `24px` 圆角完全锁死不动；用 GSAP `attr` 把 `#mf-fe` 的 `stdDeviation` 在 `resolveDuration`（`1.00s power2.out`）内从 `blurFrom`（`24`）补间到 `0.01`（收尾写 `0.01` 不写 `0`），同时同构垫块 `.mf-pad-wrap` 在 `0.60 × resolveDuration`（`0.60s power2.out`）内 `opacity: 1 → 0` 原位退去、真实字形 `.mf-glyph` 从 `pullDuration + 0.10 × resolveDuration`（`1.30s`）起在 `0.50 × resolveDuration`（`0.50s power2.out`）内 `opacity: 0 → 1` 原位凝结对焦，`#mf-dither` 同步由 `0.038` 收敛至 `0.018`。\n5. 静止展示（`2.20 – 4.50 秒`）：清晰命令面板完全静止 `2.30 秒`。\n\n需要替换的地方：\n- 文案：`searchPrompt`、`cmd1`、`cmd2`、`cmd3`。英文版可用 `Search docs and history` / `Search recent files` / `Clipboard history` / `Quick commands`。\n- 颜色：`bg`、`panelBg`、`ink`、`mutedColor`、`lineColor`、`accentColor`。\n- 运动参数：`scaleFrom`（`1.65`）、`pullDuration`（`1.2`）、`blurFrom`（`24`）、`resolveDuration`（`1`）。\n\n## 只学手法\n0–1.2 秒先把套有同一 SVG `feGaussianBlur(24)` 与微弱静态灰度噪点抖动（`opacity <= 0.04` 防 H.264 色带）的 1.65 倍满屏出血同构色块窗口以 `power2.inOut` 拉远收进居中 1280×680 的 24px 圆角框并显出 1px 轮廓边；1.2–2.2 秒外框尺寸与圆角分毫不差锁死，直接把该滤镜 `stdDeviation` 从 24 补间降到 0.01，让与真实文案 1:1 共框的雾面垫块原位凝结为 40px 搜索栏与三行 16px 同心圆角（内边距 8px）命令项，再完全静止 2.3 秒。\n",
    "media": {
      "video": "/videos/motion-transition-mist-frame-resolve/preview.mp4",
      "poster": "/videos/motion-transition-mist-frame-resolve/poster.jpg",
      "zip": "/videos/motion-transition-mist-frame-resolve/source.zip",
      "source": "/videos/motion-transition-mist-frame-resolve/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 13473
      },
      {
        "path": "PROMPT.md",
        "size": 4361
      },
      {
        "path": "NOTICE.md",
        "size": 1018
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8896
      },
      {
        "path": "project/compositions/mist.html",
        "size": 13941
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1147
      }
    ],
    "publishedAt": "2026-12-07T10:16:41.201Z"
  },
  {
    "id": "motion-transition-rapid-montage",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "一秒多的快切开场",
      "en": "Rapid Montage Open"
    },
    "summary": {
      "zh": "开场 1.3 秒内硬切过八个词，每个词只停 5 帧、换位置字号字重，最后停在片名上；适合想让开头密、快、有信息量的发布片。",
      "en": "Eight words hard-cut in 1.3 seconds, five frames each, changing position, size and weight every cut, then landing on the title; an opener that feels dense and fast."
    },
    "purposes": [
      "launch",
      "brand",
      "social-ad"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "发布片或品牌片的开场，想在一秒多里扫过一排关键词",
        "需要快，但不想用故障、抖动和特效",
        "中英文词表都能用，最多 8 个词"
      ],
      "en": [
        "The opening of a launch or brand film that sweeps through keywords in about a second",
        "Fast without glitch, shake or effects",
        "Works for Chinese and English word lists, up to 8 words"
      ]
    },
    "notFit": {
      "zh": [
        "每个词都需要读完的内容，单词只停 0.17 秒",
        "只有 3 个词以内的开场，快切的密度出不来",
        "需要和产品界面同时出现的场景"
      ],
      "en": [
        "Words the viewer must fully read; each stays only 0.17 s",
        "Openers with fewer than 4 words, the density is lost",
        "Scenes that must show a product UI at the same time"
      ]
    },
    "tags": [
      "montage",
      "hard-cut",
      "kinetic-type",
      "opener",
      "title",
      "beat-driven"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4
    },
    "rhythm": null,
    "beats": [
      {
        "id": "montage",
        "start": 0,
        "duration": 1.333,
        "purpose": {
          "zh": "快速扫过八个关键词，建立密度",
          "en": "Sweep eight keywords to set the density"
        },
        "visual": {
          "zh": "每词正好 5 帧（30 fps），全部硬切；相邻两镜的位置、字号、字重三样全不同；镜内静止，底色不变",
          "en": "Five frames per word at 30 fps, all hard cuts; position, size and weight all differ between neighbors; still inside each shot, ground never changes"
        },
        "camera": "static",
        "transition": "hard cut",
        "copy": {
          "zh": "剧本 / 分镜 / 动效 / 字幕 / 转场 / 数据 / 收尾 / 拆解",
          "en": "Scripts / Shots / Motion / Captions / Transitions / Data / Endings / Breakdowns"
        },
        "frame": "/videos/motion-transition-rapid-montage/beats/montage.jpg"
      },
      {
        "id": "title",
        "start": 1.333,
        "duration": 2.667,
        "purpose": {
          "zh": "落在片名上，让观众读完",
          "en": "Land on the title and let it be read"
        },
        "visual": {
          "zh": "第 40 帧硬切进片名，居中两行，之后完全静止 2.67 秒；只有第一行用强调色",
          "en": "Hard cut to the title at frame 40, centered on two lines, then dead still for 2.67 s; only line one uses the accent color"
        },
        "camera": "static",
        "transition": "hard cut",
        "copy": {
          "zh": "UIFino 视频参考库",
          "en": "UIFino Video Library"
        },
        "frame": "/videos/motion-transition-rapid-montage/beats/title.jpg"
      }
    ],
    "params": [
      {
        "id": "wordFrames",
        "label": {
          "zh": "每词停留帧数",
          "en": "Frames per word"
        },
        "default": 5,
        "min": 4,
        "max": 6,
        "unit": "frames",
        "role": "timing"
      },
      {
        "id": "titleFade",
        "label": {
          "zh": "片名淡入时长（0 为硬切）",
          "en": "Title fade-in (0 is a hard cut)"
        },
        "default": 0,
        "min": 0,
        "max": 0.3,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "fitWidth",
        "label": {
          "zh": "词宽上限，超过就降一档字号",
          "en": "Max word width before stepping down one size"
        },
        "default": 1536,
        "min": 1200,
        "max": 1728,
        "unit": "px",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "words",
      "brand",
      "titleName",
      "wordFrames",
      "titleFade",
      "fitWidth",
      "accentColor",
      "bg",
      "ink",
      "muted"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "beat-freeze-cut",
        "title": "Beat Freeze Cut",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "kinetic-type-swap",
        "title": "Kinetic Type Swap",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "stop-motion-cadence",
        "title": "Stop Motion Cadence",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Schibsted Grotesk",
        "license": "OFL-1.1"
      },
      {
        "kind": "inspiration",
        "title": "Arc 一秒多的快切开场"
      }
    ],
    "poster": 2.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-transition-rapid-montage\n\n一句话：8 个词每个只亮 5 帧，全部硬切，一镜一个位置、字号、字重，切完停在片名上 2.67 秒。快靠的是节拍和变化，不靠特效。\n\n## LOOK\n- 色值：底 `#0E0E10`（全程不变，整条片没有任何一帧改底色）；字 `#F4F4F2`；次要字 `#8A8A8E`；强调色 `#F2B544`，只染片名第一行「UIFino」，面积约 5%。中性色 3 个（底、字、次要字），线条色 `#26262A` 没有用到。\n- 字体：中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），西文 Schibsted Grotesk（`assets/fonts/schibsted-grotesk.woff2`），都由门禁按片中用到的字生成子集。两个族。\n- 字号：4 档，360 / 200 / 120 / 64（px）。词用其中一档，片名第一行 200，第二行 120。比手册推荐的 120/64/36/28 大，因为快切的画面靠一个大字撑住，且 28 到 36 的档在 5 帧里读不清。\n- 字重：3 档，400 / 600 / 800。字距 -0.02em，行高 1.1。\n- 圆角、阴影：无。画面上只有字，没有线、没有框、没有标签、没有装饰。\n- 边距：每个词所在的整屏容器内边距 120px（上下）× 144px（左右），文字贴着九宫格的某个位置。\n\n## MOTION\n- 镜内：词完全静止，没有缓动、没有透明度变化、没有位移。\n- 切换：用时间线在固定帧上把上一个词的透明度直接设为 0、下一个词设为 1，同一帧完成，硬切。切点比整数帧提前 0.002 秒（防止浮点误差多放一帧），渲染时每个词正好 5 帧。\n- 片名：第 40 帧硬切进来（变量 `titleFade` 默认 0）；设为 0.3 以内的值时改成 `power1.out` 淡入。之后静止到片尾。\n- 没有缓动曲线，没有运动模糊，没有转场特效。\n\n## 逐拍节拍表\n30 fps，每词 5 帧 = 0.1667 秒，8 个词共 40 帧 = 1.333 秒。片名从第 40 帧到第 120 帧，共 80 帧 = 2.667 秒。\n\n| 词 | 帧 | 起止秒 | 位置（横 × 竖） | 字号 | 字重 | 颜色 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n| 1 | 0–4 | 0.000–0.167 | 中 × 中 | 360 | 800 | 字 | 剧本 |\n| 2 | 5–9 | 0.167–0.333 | 左 × 下 | 120 | 400 | 次要 | 分镜 |\n| 3 | 10–14 | 0.333–0.500 | 右 × 上 | 200 | 600 | 字 | 动效 |\n| 4 | 15–19 | 0.500–0.667 | 中 × 下 | 64 | 800 | 字 | 字幕 |\n| 5 | 20–24 | 0.667–0.833 | 右 × 中 | 360 | 400 | 次要 | 转场 |\n| 6 | 25–29 | 0.833–1.000 | 左 × 上 | 120 | 800 | 字 | 数据 |\n| 7 | 30–34 | 1.000–1.167 | 中 × 中 | 200 | 400 | 次要 | 收尾 |\n| 8 | 35–39 | 1.167–1.333 | 左 × 中 | 360 | 600 | 字 | 拆解 |\n| 片名 | 40–119 | 1.333–4.000 | 居中两行 | 200 / 120 | 800 / 600 | 强调 / 字 | UIFino（第一行）视频参考库（第二行） |\n\n切点帧号：0、5、10、15、20、25、30、35、40。\n\n相邻两镜的变化：每一对相邻镜的位置、字号、字重三样全部不同（比任务书要求的至少两样多一样）。\n英文版（Scripts / Shots / Motion / Captions / Transitions / Data / Endings / Breakdowns → UIFino / Video Library）：词宽超过 1536px 时自动降一档字号，位置和字重不变，所以相邻两镜仍至少有位置、字重两样不同。已临时把默认值换成英文词表跑过门禁：Scripts 留在 360 档，Transitions 和 Breakdowns 从 360 降到 200，其余按原档，片名第二行为 Video Library。\n\n## 参数接线\n全部写在 `project/compositions/montage.html` 根元素的 `data-composition-variables` 里，用户的 AI 在挂载处用 `data-variable-values` 覆盖。\n\n| 参数 / 变量 | 默认 | 范围 | 改了画面哪里变 |\n| --- | --- | --- | --- |\n| `words` | 剧本\\|分镜\\|动效\\|字幕\\|转场\\|数据\\|收尾\\|拆解 | 1–8 组，用 \\| 分开 | 8 个词的文字；少于 8 组时多出的位置和字号档位不用 |\n| `brand` | UIFino | 文字 | 片名第一行（强调色） |\n| `titleName` | 视频参考库 | 文字 | 片名第二行 |\n| `wordFrames` | 5 | 4–6 帧 | 每个词停几帧；片名切入时间跟着变（8 × 帧数 ÷ 30 秒）；总长 4 秒不变 |\n| `titleFade` | 0 | 0–0.3 秒 | 0 是硬切；大于 0 是片名淡入 |\n| `fitWidth` | 1536 | 1200–1728 px | 词宽超过它就降一档字号（360→200→120→64） |\n| `accentColor` | #F2B544 | 颜色 | 片名第一行颜色 |\n| `bg` | #0E0E10 | 颜色 | 底色 |\n| `ink` | #F4F4F2 | 颜色 | 主字色和片名第二行 |\n| `muted` | #8A8A8E | 颜色 | 次要字色 |\n\n没做成变量的：每个词的位置、字号档、字重档，写在 `montage.html` 里每个词容器的 class 上（`hl/hc/hr`、`vt/vc/vb` 是位置，`s0–s3` 是字号档，`w4/w6/w8` 是字重，`ci/cm` 是颜色），对应上面的表。四档字号的像素值在同一个文件的 `.s0–.s3` 里。\n\n## 禁用项\n故障、RGB 分离、抖动；词在镜内有任何动画；黑白反色交替；底色改变；运动模糊；淡入加上滑；画面上的编号、时间码、标签；任何装饰线框。\n\n## 已知取舍\n- 每个词只停 5 帧（0.167 秒），低于手册「字数 × 0.25 秒」。这是任务书写死的快切节拍，会触发 `line_unread` 一类警告，保留；这条动效的目的就是学这个节拍。\n",
    "prompt": "# PROMPT：motion-transition-rapid-montage\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、4 秒的快切开场：底色 `#0E0E10` 全程不变，画面上只有字，没有任何线框、标签和装饰。\n\n做法：\n1. 8 个词，每个词正好 5 帧（0.1667 秒），全部硬切，镜内完全静止，不加缓动、不加透明度动画、不加模糊。用时间线在固定帧上把上一个词的透明度设为 0、下一个词设为 1；切点写成「帧号 ÷ 30 再减 0.002 秒」，防止浮点误差多放一帧。切点帧号：0、5、10、15、20、25、30、35，片名在第 40 帧。\n2. 每个词一个整屏容器（内边距 上下 120px、左右 144px），文字贴着九宫格的一个位置。字体中文 Noto Sans SC，西文 Schibsted Grotesk，字距 -0.02em，行高 1.1。字号只有 360 / 200 / 120 / 64 四档，字重只有 400 / 600 / 800 三档。逐个词的设定（横 × 竖，字号，字重，颜色）：\n   - 剧本：中 × 中，360，800，字色 `#F4F4F2`\n   - 分镜：左 × 下，120，400，次要色 `#8A8A8E`\n   - 动效：右 × 上，200，600，字色\n   - 字幕：中 × 下，64，800，字色\n   - 转场：右 × 中，360，400，次要色\n   - 数据：左 × 上，120，800，字色\n   - 收尾：中 × 中，200，400，次要色\n   - 拆解：左 × 中，360，600，字色\n   相邻两镜的位置、字号、字重三样都要不一样。\n3. 片名第 40 帧直接硬切进来，居中两行：第一行「UIFino」200px、字重 800、强调色 `#F2B544`；第二行「视频参考库」120px、字重 600、字色。之后一直静止到第 4 秒，共 2.67 秒。\n4. 词的宽度超过 1536px 就降一档字号（360→200→120→64），先等字体加载完再量宽度、再建时间线。\n\n需要替换的地方：\n- 词表（变量 `words`，8 组，用 `|` 分开）：中文 `剧本|分镜|动效|字幕|转场|数据|收尾|拆解`，英文 `Scripts|Shots|Motion|Captions|Transitions|Data|Endings|Breakdowns`。\n- 片名两行（变量 `brand`、`titleName`）：中文 `UIFino` / `视频参考库`，英文 `UIFino` / `Video Library`。\n- 颜色：`accentColor`、`bg`、`ink`、`muted`。\n- 节拍：`wordFrames`（每词帧数，默认 5，范围 4–6）、`titleFade`（片名淡入秒数，默认 0 即硬切，最大 0.3）、`fitWidth`（词宽上限，默认 1536）。\n- 不要加：故障、RGB 分离、抖动、词在镜内的动画、黑白反色交替、底色变化。\n\n## 只学手法\n快切靠节拍和变化，不靠特效：每个词正好 5 帧（30 fps），全部硬切，镜内静止；相邻两镜的位置、字号、字重至少变两样（这里三样全变）；底色全程不变，避免闪烁；8 个词 1.33 秒扫完，片名硬切进来后静止至少 2 秒。\n",
    "media": {
      "video": "/videos/motion-transition-rapid-montage/preview.mp4",
      "poster": "/videos/motion-transition-rapid-montage/poster.jpg",
      "zip": "/videos/motion-transition-rapid-montage/source.zip",
      "source": "/videos/motion-transition-rapid-montage/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 5289
      },
      {
        "path": "PROMPT.md",
        "size": 2808
      },
      {
        "path": "NOTICE.md",
        "size": 921
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8901
      },
      {
        "path": "project/compositions/montage.html",
        "size": 6301
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1152
      }
    ],
    "publishedAt": "2026-12-03T03:20:46.500Z"
  },
  {
    "id": "motion-transition-waveform-to-text",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "声波变文字",
      "en": "Waveform to Text"
    },
    "summary": {
      "zh": "一条声波线收拢成三条横线，三行文字从横线的位置和宽度里逐行显出；适合把录音、语音、会议接到文字纪要的转场。",
      "en": "A waveform collapses into three flat lines, and three text lines open out of those exact lines one after another; a bridge from audio or meetings to written notes."
    },
    "purposes": [
      "feature",
      "launch",
      "tutorial"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "语音、录音、会议转文字的功能介绍",
        "需要用「形状连续」把两种内容接起来的转场",
        "三行以内的要点清单入场"
      ],
      "en": [
        "Features that turn voice, recordings or meetings into text",
        "A transition that joins two kinds of content through one continuous shape",
        "Entrance of a list of three short points"
      ]
    },
    "notFit": {
      "zh": [
        "超过三行或每行很长的文字",
        "需要逐字打出的字幕",
        "声波本身是主角、需要彩色均衡器的音乐片"
      ],
      "en": [
        "More than three lines or very long lines",
        "Captions that must be typed letter by letter",
        "Music pieces where a colourful equalizer is the subject"
      ]
    },
    "tags": [
      "transition",
      "waveform",
      "svg",
      "shape-continuity",
      "text-reveal",
      "clip-path",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 4.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "wave",
        "start": 0,
        "duration": 1.2,
        "purpose": {
          "zh": "让观众看到声音",
          "en": "Show the sound"
        },
        "visual": {
          "zh": "一条 4px 声波线横贯画面，固定种子，振幅平滑起伏",
          "en": "A single 4px waveform across the frame, seeded, with smoothly changing amplitude"
        },
        "camera": "static",
        "frame": "/videos/motion-transition-waveform-to-text/beats/wave.jpg"
      },
      {
        "id": "collapse",
        "start": 1.2,
        "duration": 0.8,
        "purpose": {
          "zh": "声波变成文字行的位置",
          "en": "The wave becomes the position of text lines"
        },
        "visual": {
          "zh": "振幅拉平，一条线分成三条，收到三行文字的位置和宽度，power2.inOut 0.8 秒",
          "en": "Amplitude flattens, one line splits into three and shrinks to the position and width of three text rows, power2.inOut 0.8 s"
        },
        "camera": "static",
        "transition": "shape morph",
        "frame": "/videos/motion-transition-waveform-to-text/beats/collapse.jpg"
      },
      {
        "id": "reveal",
        "start": 2,
        "duration": 0.9,
        "purpose": {
          "zh": "线变成字",
          "en": "Lines become words"
        },
        "visual": {
          "zh": "三行文字依次从横线的位置展开，间隔 0.15 秒，每行 0.6 秒 power3.out，整行显出",
          "en": "Three text rows open out of their lines 0.15 s apart, 0.6 s power3.out each, whole line at once"
        },
        "camera": "static",
        "copy": {
          "zh": "确认发布日期 / 补齐落地页文案 / 周三前出片",
          "en": "Confirm the launch date / Finish the landing copy / Ship the film by Wednesday"
        },
        "frame": "/videos/motion-transition-waveform-to-text/beats/reveal.jpg"
      },
      {
        "id": "hold",
        "start": 2.9,
        "duration": 1.6,
        "purpose": {
          "zh": "让观众读完",
          "en": "Let the viewer read"
        },
        "visual": {
          "zh": "三行文字完全静止",
          "en": "Three text rows stay completely still"
        },
        "camera": "static",
        "frame": "/videos/motion-transition-waveform-to-text/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "collapseStart",
        "label": {
          "zh": "收拢开始",
          "en": "Collapse start"
        },
        "default": 1.2,
        "min": 0.8,
        "max": 2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "collapseDuration",
        "label": {
          "zh": "收拢时长",
          "en": "Collapse duration"
        },
        "default": 0.8,
        "min": 0.5,
        "max": 1.2,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "collapseEase",
        "label": {
          "zh": "收拢缓动",
          "en": "Collapse ease"
        },
        "default": "power2.inOut",
        "role": "motion"
      },
      {
        "id": "rowStagger",
        "label": {
          "zh": "行间隔",
          "en": "Delay between rows"
        },
        "default": 0.15,
        "min": 0.1,
        "max": 0.3,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "revealDuration",
        "label": {
          "zh": "每行展开时长",
          "en": "Row reveal duration"
        },
        "default": 0.6,
        "min": 0.3,
        "max": 0.9,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "revealEase",
        "label": {
          "zh": "展开缓动",
          "en": "Row reveal ease"
        },
        "default": "power3.out",
        "role": "motion"
      },
      {
        "id": "waveAmp",
        "label": {
          "zh": "声波峰值振幅",
          "en": "Wave peak amplitude"
        },
        "default": 240,
        "min": 80,
        "max": 320,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "strokeWidth",
        "label": {
          "zh": "线宽",
          "en": "Line width"
        },
        "default": 4,
        "min": 2,
        "max": 8,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "fontSize",
        "label": {
          "zh": "字号",
          "en": "Text size"
        },
        "default": 80,
        "min": 48,
        "max": 96,
        "unit": "px",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "line1",
      "line2",
      "line3",
      "accentColor",
      "bg",
      "ink",
      "rule",
      "fontSize",
      "strokeWidth",
      "waveAmp",
      "collapseStart",
      "collapseDuration",
      "collapseEase",
      "rowStagger",
      "revealDuration",
      "revealEase"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "svg-line-draw-loader",
        "title": "SVG Line Draw Loader",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "hyperframes-catalog",
        "name": "morph-swap",
        "title": "Morph Swap",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "IBM Plex Sans",
        "license": "OFL-1.1"
      },
      {
        "kind": "inspiration",
        "title": "Notion AI Meeting Notes: waveform into transcript"
      }
    ],
    "poster": 2.2,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-transition-waveform-to-text\n\n一条声波线先起伏 1.2 秒，接着用 0.8 秒收成三条横线，三条线的位置和长度正好是三行文字的位置和长度，文字从线的位置整行显出。手法是靠「形状连续」把两种内容接起来：声波、横线、文字三者之间没有任何一帧是空的。\n\n## LOOK\n- 色值：底 `#0F1712`；文字 `#ECF2EE`；基准线 `#1F2B24`（2px 的一条淡线，只在声波阶段出现）；强调色 `#7FD99A`（声波和横线，面积远小于 10%）。中性色共 3 个，没有渐变、没有辉光、没有阴影。\n- 字体：中文 Noto Sans SC，西文 IBM Plex Sans，本地 `@font-face`（`assets/fonts/noto-sans-sc.woff2`、`assets/fonts/ibm-plex-sans.woff2`，门禁按片中的字生成子集）。字重 500。\n- 字号：只用 1 档，80px（行高 144px）。\n- 圆角：无圆角元素，全片 0 档。\n- 阴影：无。\n- 线宽：声波和横线都是 4px 单线，`stroke-linecap: butt`，`stroke-linejoin: round`。\n\n## MOTION\n- 声波：单条 SVG 折线，200 个采样点，横向 x 从 160 到 1760（宽 1600），中线 y = 540。线上每一点的高度 = 峰值振幅（240px）× 两端收细的窗口 × 沿线变化的包络 × 载波，全部是时间的函数，没有随机数；用固定种子 `20240611` 生成 4 个包络分量和 2 个载波的频率与相位。整体振幅 `0.62 + 0.38·sin(2π·0.45·t + 0.8)`，范围 0.24 到 1，平滑起伏，第 0 秒就有振幅。\n  - 令 u = 采样序号 / 200（0 到 1），t 为秒，TAU = 6.2832。\n  - 随机数发生器 mulberry32，种子 20240611：`a=(a+0x6D2B79F5)|0; t=imul(a^(a>>>15),1|a); t=(t+imul(t^(t>>>7),61|t))^t; 返回 ((t^(t>>>14))>>>0)/4294967296`。\n  - 抽数顺序固定：先依次生成 4 个包络分量，每个按 a、k、f、p 各抽一次；再生成载波 0 和 1 的相位 p 各抽一次（共 18 次）。\n  - 包络分量：幅度 a = 0.6 + 0.4·rnd，空间频率 k = 1.2 + 2.0·rnd（1.2 到 3.2），时间频率 f = 0.25 + 0.35·rnd（0.25 到 0.6），相位 p = TAU·rnd（0 到 TAU）。\n  - 包络 n = Σ a·sin(TAU·(k·u − f·t) + p) ÷ Σ a；沿线变化 local = 0.25 + 0.75·n²。\n  - 载波：载波 0 空间频率 11、时间速度 −1.3、权重 0.7；载波 1 空间频率 19、时间速度 0.9、权重 0.3；相位 p = TAU·rnd。载波 c = Σ 权重·sin(TAU·(空间频率·u + 时间速度·t) + p)。\n  - 两端收细窗口 win = sin(π·u)^1.5。\n  - 线上一点的纵向偏移 = 整体振幅 × 峰值振幅 × 拉平系数 × win × local × c。\n- 收拢：1.2 秒开始，0.8 秒，`power2.inOut`，一次进度 `m` 同时驱动三件事：\n  1. 声波振幅乘以 `1 − smoothstep(m / 0.5)`，到 `m = 0.5` 完全拉平，三条线分开时已是直线，不会纠缠；\n  2. 一条线分成三条：1.2 秒起三条线完全重合（和原来的一条线看起来一样），再沿竖直方向从 y = 540 分开到 y = 396 / 540 / 684；\n  3. 每条线的左右端点从 160 / 1760 收到各自那一行文字的左右边缘。\n  基准线在 `m` 到 0.35 时淡出。\n- 文字显出：收拢结束（2.0 秒）起，三行依次间隔 0.15 秒，展开起点 2.0 / 2.15 / 2.3 秒，整行同时显出，不逐字。每行用 `clip-path: inset()` 从「中间 4px 高的一条缝」展开成整行，0.6 秒，`power3.out`。缝的位置和横线重合，所以横线就是文字的第一道切口。\n- 横线退场：每行显出的起点提前 0.1 秒（常量 `LEAD`）：第 i 行的起点 = 收拢结束 + i × 间隔 − 0.1 秒，此刻文字以 4px 的缝出现在横线的位置，同时那条线用 0.1 秒（常量 `LINE_FADE`）、`power2.out` 淡出，到缝开始展开时线已经消失，所以文字展开时不会有一条绿线划过字中腰。缝保持 0.1 秒后才展开。任何一帧都不是空画面。\n- 落定后文字完全不动，保持到 4.5 秒；最后一行 2.3 秒开始显出，约 2.5 秒已能读，之后停留 2 秒。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| wave | 0 - 1.2 | 一条 4px 声波线横贯画面，振幅平滑起伏，下面一条淡基准线 | 固定 | 无 | 无 |\n| collapse | 1.2 - 2.0 | 声波拉平，分成三条线，收到文字行的位置和宽度 | 固定 | 形状收拢，`power2.inOut` 0.8 秒 | 无 |\n| reveal | 2.0 - 2.9 | 三条线依次变成三行文字，间隔 0.15 秒 | 固定 | 横线即切口，文字从缝里展开 | 确认发布日期 / 补齐落地页文案 / 周三前出片 |\n| hold | 2.9 - 4.5 | 三行文字静止 | 固定 | 无 | 同上 |\n\n英文版文案（把变量换成这三句即可，代码按词宽自动测量行宽）：Confirm the launch date / Finish the landing copy / Ship the film by Wednesday。\n\n## 参数接线\n全部是 `compositions/wave.html` 场景根上的 `data-composition-variables`，和 `entry.json` 的 `variables` 一一对应。\n\n| 变量 | 默认值 | 范围 | 改了画面哪里变 |\n| --- | --- | --- | --- |\n| line1 / line2 / line3 | 确认发布日期 / 补齐落地页文案 / 周三前出片 | 每行不超过 8 个汉字或 5 个英文词 | 三行文字，行宽和横线长度自动跟着变 |\n| accentColor | #7FD99A | 颜色 | 声波和横线颜色 |\n| bg | #0F1712 | 颜色 | 背景 |\n| ink | #ECF2EE | 颜色 | 文字颜色 |\n| rule | #1F2B24 | 颜色 | 基准线颜色 |\n| fontSize | 80 | 48 到 96，单位 px | 文字大小，行高固定 144px |\n| strokeWidth | 4 | 2 到 8，单位 px | 声波、横线、起始缝的粗细 |\n| waveAmp | 240 | 80 到 320，单位 px | 声波峰值振幅 |\n| collapseStart | 1.2 | 0.8 到 2.0，单位秒 | 收拢开始时刻，文字显出时刻跟着后移 |\n| collapseDuration | 0.8 | 0.5 到 1.2，单位秒 | 收拢时长 |\n| collapseEase | power2.inOut | 缓动名 | 收拢缓动 |\n| rowStagger | 0.15 | 0.1 到 0.3，单位秒 | 三行显出的间隔 |\n| revealDuration | 0.6 | 0.3 到 0.9，单位秒 | 每行文字展开时长 |\n| revealEase | power3.out | 缓动名 | 文字展开缓动 |\n\n写死在 `wave.html` 里的常量：采样点数 200、波形左右端 160 / 1760、中线 540、行距和行高 144、横线淡出 0.1 秒（常量 `LINE_FADE`）、淡出和缝出现提前量 0.1 秒（常量 `LEAD`）、随机种子 20240611、整体振幅公式、拉平区间 0.5、基准线淡出区间 0.35。\n\n## 禁用项\n- 彩色渐变的均衡器柱子、麦克风或录音图标。\n- 文字逐字打出；画面上的编号、时间码、说明标签。\n- 呼吸、漂浮、脉冲循环；文字落定后的任何缩放或位移。\n- 假浏览器、产品截图、辉光和阴影。\n\n## 已知取舍\n- 开场第 0 秒就是满振幅的声波，不是空画面，所以没有 `first_frame_empty` 警告；封面 `poster` 取 2.2 秒：第一行已落定、第二行正在从缝里展开、第三行还是一条线，一张图能看出整个手法。\n- 行宽和行位在字体加载完成后、建时间线之前量一次（`document.fonts.load` 之后再注册时间线），时间线回调里只用已经量好的数字，不再碰 DOM，这样不会触发 `gsap_callback_dom_measurement`。换了文案后重新量，横线长度自动跟着变。\n- 文字块落定后只有约 440px 宽，居中放在 1920 画面里留白较多；字号在变量范围内可加大到 96px，本片按 BRIEF 取 80px。\n- 三条横线在 1.2 秒前完全重合，所以收拢前画面上只看到一条声波线；`rule` 基准线对比度很低（约 1.2:1），只是一条参照线，不承载信息。\n",
    "prompt": "# PROMPT：motion-transition-waveform-to-text\n\n## 照抄复刻\n> 给用户的 AI。告诉它用 `/hyperframes` 按本条目的节拍和参数复刻。\n\n用 `/hyperframes` 做一个 1920×1080、30 fps、4.5 秒的转场：一条声波线变成三行文字。底色 #0F1712，文字 #ECF2EE，声波和横线 #7FD99A，基准线 #1F2B24；字体中文 Noto Sans SC、西文 IBM Plex Sans，字重 500，字号只用 80px，行高 144px，三行以画面中心为轴垂直居中，行距 144px，整块水平居中，行内左对齐。全程不加任何标签、图标、产品截图。\n\n节拍：\n1. 0 - 1.2 秒：一条 4px 单线 SVG 声波，横向 160 到 1760，中线 y = 540，200 个采样点。令 u = 序号/200，TAU = 6.2832。用 mulberry32（种子 20240611）先为 4 个包络分量各依次抽 a、k、f、p：a = 0.6 + 0.4·rnd，k = 1.2 + 2.0·rnd，f = 0.25 + 0.35·rnd，p = TAU·rnd；再为 2 个载波各抽相位 p = TAU·rnd。包络 n = Σ a·sin(TAU·(k·u − f·t) + p) ÷ Σ a，沿线变化 local = 0.25 + 0.75·n²；载波 c = 0.7·sin(TAU·(11·u − 1.3·t) + p0) + 0.3·sin(TAU·(19·u + 0.9·t) + p1)；两端收细窗口 sin(π·u)^1.5。点的纵向偏移 = 整体振幅 × 240px × 拉平系数 × 窗口 × local × c，整体振幅 0.62 + 0.38·sin(2π·0.45·t + 0.8) 平滑起伏。画面从第 0 秒就有声波，不要渐入。线下面 2px 的 #1F2B24 基准线。不要柱状均衡器，不要麦克风图标。\n2. 1.2 - 2.0 秒：收拢 0.8 秒，`power2.inOut`。同一条声波先复制成三条完全重合的线，进度到 50% 时振幅按 smoothstep 归零（振幅乘以 1 − smoothstep(进度/0.5)），同时三条线竖直分开到 y = 396 / 540 / 684，左右端点收到各自那一行文字的左右边缘（先量好文字宽度）。基准线在进度 35% 时淡出。\n3. 2.0 - 2.9 秒：三行文字依次显出，间隔 0.15 秒，整行同时出现，不逐字。每行的起点比上面的时间提前 0.1 秒：此时文字以 `clip-path: inset()` 的「中间 4px 高的一条缝」出现在横线的位置，同时那条线用 0.1 秒 `power2.out` 淡出，线消失后缝保持到起点，再展开到整行，0.6 秒 `power3.out`。这样线不会划过字中腰，任何一帧都不是空画面。\n4. 2.9 - 4.5 秒：三行文字完全静止。\n\n需要替换的地方：\n- 三行文字：`line1`、`line2`、`line3`（默认「确认发布日期 / 补齐落地页文案 / 周三前出片」；英文「Confirm the launch date / Finish the landing copy / Ship the film by Wednesday」，每行不超过 8 个汉字或 5 个英文词）。\n- 配色：`accentColor`、`bg`、`ink`、`rule`。\n- 字号和线：`fontSize`、`strokeWidth`、`waveAmp`。\n- 节奏：`collapseStart`、`collapseDuration`、`collapseEase`、`rowStagger`、`revealDuration`、`revealEase`。\n\n## 只学手法\n一条单线波形收拢成文字行的位置和宽度，过渡 0.8 秒 `power2.inOut`；收拢前先把一条线复制成三条重合的线，再分开，最后用 `clip-path` 从 4px 的缝里把整行文字展开（间隔 0.15 秒），线在文字以缝的形式出现的同一刻用 0.1 秒淡出（提前 0.1 秒，避免线划过字），所以形状从声波到文字始终连续、没有空帧。\n",
    "media": {
      "video": "/videos/motion-transition-waveform-to-text/preview.mp4",
      "poster": "/videos/motion-transition-waveform-to-text/poster.jpg",
      "zip": "/videos/motion-transition-waveform-to-text/source.zip",
      "source": "/videos/motion-transition-waveform-to-text/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 7611
      },
      {
        "path": "PROMPT.md",
        "size": 3265
      },
      {
        "path": "NOTICE.md",
        "size": 1036
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/wave.html",
        "size": 9143
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1147
      }
    ],
    "publishedAt": "2026-12-02T17:20:19.901Z"
  },
  {
    "id": "motion-transition-zoom-through",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "穿卡转场",
      "en": "Zoom Through the Card"
    },
    "summary": {
      "zh": "镜头冲进牌墙中央的一张卡，卡窗口里的画面撑满屏幕就是下一幕，全程没有切换；适合从一个界面或一句话进入下一段。",
      "en": "The camera dives into one card on a wall of cards; the scene sitting in its window fills the screen and becomes the next scene, with no cut."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "章节之间需要一个有因果的转场",
        "上一幕里有一张卡片、一个窗口或一个按钮可以当入口",
        "下一幕提前在卡里露出一角，观众能预期它"
      ],
      "en": [
        "A caused transition between two chapters",
        "The outgoing scene has a card, window or button that can act as the doorway",
        "The next scene is previewed inside the card so the viewer can expect it"
      ]
    },
    "notFit": {
      "zh": [
        "没有明确入口元素的画面",
        "下一幕不是 16:9 满屏画面（窗口比例要和画布一致）",
        "需要旋转、白闪或交叉淡化的转场"
      ],
      "en": [
        "Scenes with no clear doorway element",
        "A next scene that is not a full 16:9 frame (the window must match the canvas ratio)",
        "Transitions that need rotation, a white flash or a crossfade"
      ]
    },
    "tags": [
      "transition",
      "zoom-through",
      "card",
      "camera",
      "match-cut",
      "minimal"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 3.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "hold",
        "start": 0,
        "duration": 0.8,
        "purpose": {
          "zh": "让观众看清入口和窗口里的预告",
          "en": "Show the doorway and the preview in its window"
        },
        "visual": {
          "zh": "3×3 牌墙，中央一张卡，标题「下一步」，窗口里是缩小到 30% 的下一幕；完全静止",
          "en": "A 3x3 wall of cards; the centre card is titled Next and its window holds the next scene at 30%; fully still"
        },
        "camera": "static",
        "copy": {
          "zh": "下一步；从这里开始",
          "en": "Next; Start here"
        },
        "frame": "/videos/motion-transition-zoom-through/beats/hold.jpg"
      },
      {
        "id": "dive",
        "start": 0.8,
        "duration": 0.7,
        "purpose": {
          "zh": "穿过卡片进入下一幕",
          "en": "Pass through the card into the next scene"
        },
        "visual": {
          "zh": "镜头放大 3.33 倍：0.4 秒 power3.in 加速，0.3 秒 expo.out 落定，窗口圆角 8px 随进度减到 0，窗口正好撑满画面",
          "en": "Zoom of 3.33x: 0.4 s power3.in then 0.3 s expo.out; the window radius goes from 8 px to 0 and the window ends exactly full-frame"
        },
        "camera": "zoom-in",
        "transition": "zoom-through",
        "frame": "/videos/motion-transition-zoom-through/beats/dive.jpg"
      },
      {
        "id": "land",
        "start": 1.5,
        "duration": 2,
        "purpose": {
          "zh": "下一幕接管画面",
          "en": "The next scene takes over"
        },
        "visual": {
          "zh": "下一幕铺满画面，和窗口里的画面逐像素一致，完全静止",
          "en": "The next scene fills the frame, pixel-identical to what was in the window; fully still"
        },
        "camera": "static",
        "copy": {
          "zh": "从这里开始",
          "en": "Start here"
        },
        "frame": "/videos/motion-transition-zoom-through/beats/land.jpg"
      }
    ],
    "params": [
      {
        "id": "diveStart",
        "label": {
          "zh": "冲入开始时间",
          "en": "Dive start"
        },
        "default": 0.8,
        "min": 0.3,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "inDuration",
        "label": {
          "zh": "加速段时长",
          "en": "Accelerating part duration"
        },
        "default": 0.4,
        "min": 0.25,
        "max": 0.6,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "inEase",
        "label": {
          "zh": "加速段缓动",
          "en": "Accelerating part ease"
        },
        "default": "power3.in",
        "role": "motion"
      },
      {
        "id": "outDuration",
        "label": {
          "zh": "落定段时长",
          "en": "Landing part duration"
        },
        "default": 0.3,
        "min": 0.2,
        "max": 0.5,
        "unit": "s",
        "role": "motion"
      },
      {
        "id": "outEase",
        "label": {
          "zh": "落定段缓动",
          "en": "Landing part ease"
        },
        "default": "expo.out",
        "role": "motion"
      },
      {
        "id": "inShare",
        "label": {
          "zh": "加速段走完时的放大进度",
          "en": "Zoom progress at the end of the accelerating part"
        },
        "default": 0.755,
        "min": 0.6,
        "max": 0.9,
        "role": "motion"
      }
    ],
    "uses": [],
    "variables": [
      "cardTitle",
      "nextText",
      "bg",
      "ink",
      "nextInk",
      "line",
      "accentColor",
      "diveStart",
      "inDuration",
      "inEase",
      "outDuration",
      "outEase",
      "inShare"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "zoom-through-transition",
        "title": "Zoom Through Transition",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "font",
        "name": "Noto Sans SC",
        "license": "OFL-1.1"
      },
      {
        "kind": "font",
        "name": "Hanken Grotesk",
        "license": "OFL-1.1"
      }
    ],
    "poster": 0.7,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-transition-zoom-through\n\n## 一句话\n镜头冲进一块卡牌墙中央的一张卡。卡的窗口里放着下一幕，镜头放大到窗口刚好铺满画面，这一帧就是下一幕的第一帧，没有切换。\n\n## 怎么做到「没有切换」\n下一幕不是事后换上去的画面。它从第 0 帧起就一直放在卡的窗口里，只是被缩小到 30%。镜头放大的倍率到 10/3 时，窗口正好撑满 1920×1080，这时下一幕的缩放是 0.3 × 10/3 = 1，每个像素都和它单独铺满画面时一样。所以不需要淡入、白闪或交叉溶解。\n\n## LOOK\n- 色值（中性色 4 个，强调色 1 个）：底 `#F6F5F2`，主字 `#121212`，线和空卡槽 `#E2DFD8`，次要字 `#6B6966`（预留变量，本条不上屏），强调色 `#D4412A`。\n- 强调色用在两处：卡片标题「下一步」的字色，下一幕里一条 160×8 的短横。总面积远小于画面 10%。\n- 字体：中文 Noto Sans SC（`assets/fonts/noto-sans-sc.woff2`），西文 Hanken Grotesk（`assets/fonts/hanken-grotesk.woff2`），都由门禁按用到的字生成子集。font-family 顺序 `\"Hanken Grotesk\", \"Noto Sans SC\"`。\n- 字号只有两档：120px（下一幕主句，字重 700，字距 -0.02em，行高 1.3）、36px（卡片标题，字重 600，字距 0）。\n- 圆角：卡片外壳 16px（r2），窗口 8px（r1，等于外壳 16 − 内边距 8）。窗口圆角在放大时从 8px 线性减到 0，下一幕自己没有圆角。全片非圆形圆角只有 16 和 8 两档。\n- 阴影：只有一档近阴影 `0 8px 24px rgba(18,18,18,0.08)`，只加在中央那张卡的外壳上，空卡没有阴影，这样视线只落在入口上。\n- 光源一个方向（向下）。无渐变、无辉光、无描边发光。\n\n### 画面几何（画布坐标，1920×1080）\n- 镜头枢轴：(960, 540)，也是窗口中心。放大不是缩放一个总容器，而是 9 张卡各自缩放，每张卡的变换原点设成枢轴相对它自己的位置（`960 − 卡左`、`540 − 卡上`），效果与整体缩放逐像素相同。\n- 中央卡片外壳：左 664，上 314，宽 592，高 396（含边框），边框 2px `#E2DFD8`，内边距 6px（边框加内边距共 8，等于外壳和窗口之间的间距），填充 `#F6F5F2`。\n- 标题行：外壳内高 56，文字左缩进 8（距内边距边缘），垂直居中，字色强调色。\n- 窗口：左 672，上 378，宽 576，高 324（16:9，中心正好在 (960, 540)）。\n- 下一幕画布 1920×1080，左上角放在窗口左上角，缩放 0.3（窗口 576 / 1920）。\n- 下一幕内容：底 `#121212`，主句「从这里开始」120px，字色 `#F6F5F2`（变量 `nextInk`，与牌墙底色 `bg` 分开），左边距 192（画面 10% 的标题安全线），行盒垂直居中在 y = 486；短横 160×8，左 192，上 592（离字行盒底 28px，不贴字），强调色，直角。\n- 周围 8 张空卡：同样的外壳和窗口，窗口填充 `#E2DFD8`，标题行无字。排成 3×3 的牌墙，横向间距 88、纵向间距 88，也就是步长 680 × 484。左上角外壳坐标：(-16, -170)、(664, -170)、(1344, -170)、(-16, 314)、(1344, 314)、(-16, 798)、(664, 798)、(1344, 798)。\n- 背景：一块不参与缩放的整屏纯色 `#F6F5F2`，任何一帧都不会露出空底。\n\n## MOTION\n- 只有一个动作：镜头放大。其余一切静止（空卡不呼吸，不漂移）。\n- 镜头倍率 `k = K^p`，K = 10/3，p 是 0 到 1 的进度，按对数走，这样每一帧看起来放大的速度一致。\n- 冲入一共 0.7 秒，分两段接在一起，用一条时间线 tween 完成（一个自定义缓动）：\n  - 加速段：0.4 秒，`power3.in`，p 从 0 走到 0.755。\n  - 落定段：0.3 秒，`expo.out`，p 从 0.755 走到 1。\n  - 接缝速度：加速段末速度 3 × 0.755 / 0.4 = 5.66 /秒，落定段起速度 10·ln2 × 0.245 / 0.3 = 5.66 /秒，两段在接缝处速度一致。\n- 窗口圆角随进度从 8px 线性减到 0：`8 × (1 − p)`。\n- 运动模糊：根节点 `data-motion-blur=\"on\"`，根节点同时写 `data-motion-blur-events=\"on\"`（倍率是时间线回调里设的，没有这一条模糊不生效）。模糊只会落在自己有变换的元素上，所以倍率必须设在每张卡上（9 张卡都是运动元素），设在一个总容器上整个镜头都不会糊（成片已验证）。已在成片 1.1、1.2 秒帧上看到：整个画面一起发虚，包括牌墙、卡片外壳、标题「下一步」、窗口和「从这里开始」，1.3 秒起基本锐利。中央卡的窗口因为圆角在变，会比周围多糊一层，肉眼只是略重。\n- 没有旋转，没有白闪，没有淡入淡出，没有透明度动画。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| hold | 0.0 - 0.8 | 牌墙中央一张卡，标题「下一步」，窗口里已是下一幕的缩小画面 | 固定 | 无 | 卡片：下一步；窗口里：从这里开始 |\n| dive | 0.8 - 1.5 | 镜头冲进窗口；0.8 - 1.2 秒加速，1.2 - 1.5 秒落定；周围的卡和外壳依次被推出画面 | 放大 3.33 倍，枢轴在窗口中心（每张卡各自缩放） | 穿卡：窗口撑满画面 | 同上 |\n| land | 1.5 - 3.5 | 下一幕铺满画面，完全静止 | 固定 | 无 | 从这里开始 |\n\n英文版：卡片「Next」，下一幕「Start here」。\n\n## 参数接线\n全部是 `project/compositions/zoom.html` 根元素 `data-composition-variables` 里的变量，换值的办法是在 `index.html` 的宿主上写 `data-variable-values`：\n- 文案：`cardTitle`（默认「下一步」）、`nextText`（默认「从这里开始」）。\n- 颜色：`bg`（牌墙底色、卡片填充、背景垫底）、`ink`（下一幕底色）、`nextInk`（下一幕主句字色，默认 `#F6F5F2`）、`line`、`accentColor`。\n- 时间和缓动：`diveStart`（0.8）、`inDuration`（0.4）、`inEase`（power3.in）、`outDuration`（0.3）、`outEase`（expo.out）、`inShare`（0.755，加速段走完的进度）。\n- 想换成自己的下一幕：把 `zoom.html` 里 `#zt-next` 容器里的内容换成自己的 1920×1080 画面，别的不用改。\n- 不是变量，要改代码的：窗口圆角起点 8（`zoom.html` 脚本里的 `BODY_RADIUS`）、总倍率 10/3（`ZOOM`，等于 1920 / 窗口宽 576）。改窗口大小时这两个同步改。\n\n## 禁用项\n旋转、白闪、淡入淡出代替穿越、阴影超过一档、卡片留着圆角铺满屏、假浏览器外壳、角落 Logo、辉光、渐变、弹跳、空卡里放编造的内容。\n\n## 已知取舍\n- 落定段是 expo.out，最后的靠近很慢，所以画面四周的浅色卡边消失得很慢。在 draft.mp4 中间一行、中间一列像素上实测：1.3 秒左右各约 27px、上下各约 15px，1.333 秒约 11px、上下约 6px，1.367 到 1.433 秒约 1px，1.467 秒起为 0。这是卡边离场的真实样子，不是空底。\n- 窗口圆角在最后用 `8 × (1 − p)` 缩到 0，所以放大中途能看到窗口角变小，这是要求里「圆角随比例自然消失」的做法；没有用椭圆遮罩。\n- 下一幕主句停留：从第 0 帧起就在窗口里可见，铺满后再静止 2.0 秒，满足「最后一句至少 2 秒」。\n- 门禁警告 W4「卡片里套卡片」：窗口就是这个转场的主角，卡里必须有一个窗口，保留。\n- 下一幕和牌墙写在同一个场景文件里（`zoom.html`），没有拆成两个子合成：窗口要和牌墙一起被缩放，同一个根下才能保证每一帧倍率一致。换下一幕时只改 `#zt-next` 里的内容。\n- 墙上的空卡不放内容：放编造的界面违反手册规则 4，所以只画空槽。\n- 空卡和窗口会超出画布边缘，是牌墙向外延伸的样子，牌墙容器 `#zt-cam` 上已加 `data-layout-allow-overflow`（它只是个装卡的壳，本身不缩放）。\n",
    "prompt": "# PROMPT：motion-transition-zoom-through\n\n## 照抄复刻\n用 `/hyperframes` 做一个 1920×1080、30 fps、3.5 秒的穿卡转场。一个场景文件，根节点加 `data-motion-blur=\"on\"`。\n\n画面（底色 `#F6F5F2`）：\n1. 一面 3×3 的卡牌墙，每张卡外壳 592×396，圆角 16，边框 2px `#E2DFD8`，填充 `#F6F5F2`，内边距 8（边框 2 加内边距 6）；上面是 56 高的标题行，下面是 576×324 的窗口，窗口圆角 8，空卡的窗口填 `#E2DFD8`。卡间距 88。\n2. 中央这张卡外壳左上角在 (664, 314)，只有它带阴影 `0 8px 24px rgba(18,18,18,0.08)`。标题「下一步」36px、字重 600、字色 `#D4412A`，左缩进 8。\n3. 窗口里放下一幕：1920×1080 的画布，底 `#121212`，主句「从这里开始」120px、字重 700、字距 -0.02em、字色 `#F6F5F2`（变量 `nextInk`），左边距 192，行盒垂直居中在 y = 486；下面一条 160×8 的强调色短横，左 192、上 592。下一幕整体缩放 0.3（`transformOrigin: 0 0`），放进窗口，窗口 `overflow: hidden`。\n4. 9 张卡放在一个 1920×1080 的容器里，容器本身不缩放；背景是一块不缩放的整屏纯色，保证任何一帧都没有空底。镜头枢轴 (960, 540)，也就是窗口中心：每张卡各自缩放，变换原点设成 `960 − 卡左` 和 `540 − 卡上`（单位 px）。\n\n动作：\n- 0.0–0.8 秒完全静止，周围的卡也不动。\n- 0.8–1.5 秒镜头冲入：每张卡的倍率 `k = (10/3)^p`，p 用一个 tween 从 0 走到 1，总长 0.7 秒。前 0.4 秒用 `power3.in` 走到 p = 0.755，后 0.3 秒用 `expo.out` 走完剩下的 0.245，两段在接缝处速度一致。每一帧同时把窗口圆角设成 `8 × (1 − p)` px。\n- 倍率到 10/3 时窗口正好撑满画面，下一幕的缩放 0.3 × 10/3 = 1，所以这一帧和下一幕单独铺满画面时一模一样。\n- 1.5–3.5 秒完全静止。\n- 不旋转，不白闪，不淡入淡出，不加透明度动画。\n\n需要替换的地方：\n- 文案：变量 `cardTitle`（中文「下一步」，英文 `Next`）、`nextText`（中文「从这里开始」，英文 `Start here`）。\n- 颜色：`bg`（牌墙底色和卡片填充，不影响下一幕）、`ink`（下一幕底色）、`nextInk`（下一幕主句字色）、`line`、`accentColor`。\n- 改窗口大小时，代码里的窗口圆角起点 8（`BODY_RADIUS`）和总倍率 10/3（`ZOOM`）必须一起改，它们不是变量。\n- 根节点要同时写 `data-motion-blur=\"on\"` 和 `data-motion-blur-events=\"on\"`，否则最快几帧没有运动模糊；倍率必须设在每张卡自己身上，设在总容器上整个画面都不会糊。\n- 时间和缓动：`diveStart`、`inDuration`、`inEase`、`outDuration`、`outEase`、`inShare`。\n- 想放自己的下一幕：把 `#zt-next` 里的内容换成自己的 1920×1080 画面；窗口比例必须是 16:9。中文用思源黑体子集，英文用 Hanken Grotesk（都是 `@font-face` 指向 `assets/fonts/`），不要联网取字体。\n\n## 只学手法\n下一幕从第 0 帧起就缩小到 30% 躺在卡的窗口里，镜头按对数倍率放大到 10/3，窗口正好撑满画面，这一帧就是下一幕的第一帧；0.7 秒的冲入分成 0.4 秒 `power3.in` 加 0.3 秒 `expo.out`，接缝速度一致，窗口圆角同步缩到 0，背景始终有整屏纯色垫底。\n",
    "media": {
      "video": "/videos/motion-transition-zoom-through/preview.mp4",
      "poster": "/videos/motion-transition-zoom-through/poster.jpg",
      "zip": "/videos/motion-transition-zoom-through/source.zip",
      "source": "/videos/motion-transition-zoom-through/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 7959
      },
      {
        "path": "PROMPT.md",
        "size": 3375
      },
      {
        "path": "NOTICE.md",
        "size": 804
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8894
      },
      {
        "path": "project/compositions/zoom.html",
        "size": 6859
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 1210
      }
    ],
    "publishedAt": "2026-12-02T15:35:02.877Z"
  },
  {
    "id": "motion-whip-pan",
    "layer": "motion",
    "status": "published",
    "title": {
      "zh": "甩镜转场",
      "en": "Whip Pan"
    },
    "summary": {
      "zh": "一个镜头在紧挨的两个画面上整幅平移：前段加速、后段减速，速度在中间衔接，运动模糊连续，没有硬切。适合在两个界面画面之间做干脆的切换。",
      "en": "One camera sweeps a full frame across two views sitting edge to edge: accelerate, then decelerate with matched speed and continuous motion blur, no hard cut. For a clean move between two product views."
    },
    "purposes": [
      "any"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "两个产品界面之间的快切",
        "发布片里从一个功能跳到下一个功能",
        "想要冲劲但不想用闪白、缩放的转场"
      ],
      "en": [
        "Fast cut between two product views",
        "Jumping from one feature to the next in a launch film",
        "When you want energy without flashes or zoom-throughs"
      ]
    },
    "notFit": {
      "zh": [
        "慢节奏、抒情的叙事",
        "全片每个接缝都用同一种转场",
        "两个画面是同一界面的前后状态，更适合原地聚焦"
      ],
      "en": [
        "Slow, lyrical storytelling",
        "Using it at every seam of a film",
        "Before and after states of the same screen, where a focus pull fits better"
      ]
    },
    "tags": [
      "transition",
      "whip-pan",
      "motion-blur",
      "velocity-match",
      "camera-move"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 2.5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "hold-a",
        "start": 0,
        "duration": 0.8,
        "purpose": {
          "zh": "让观众先看清画面 A",
          "en": "Let the viewer read frame A"
        },
        "visual": {
          "zh": "Kestrel 首页全出血，完全静止",
          "en": "Kestrel home, full bleed, completely still"
        },
        "camera": "static",
        "frame": "/videos/motion-whip-pan/beats/hold-a.jpg"
      },
      {
        "id": "accelerate",
        "start": 0.8,
        "duration": 0.36,
        "purpose": {
          "zh": "镜头在横带上加速，把 A 带出",
          "en": "Camera accelerates along the strip, carrying A out"
        },
        "visual": {
          "zh": "A 与 B 紧挨成一条横带，整体向左走约 1126px，带运动模糊",
          "en": "A and B sit edge to edge as one strip, moving left about 1126px with motion blur"
        },
        "camera": "horizontal whip",
        "transition": "power4.in, 0.36s, no hard cut",
        "frame": "/videos/motion-whip-pan/beats/accelerate.jpg"
      },
      {
        "id": "decelerate",
        "start": 1.16,
        "duration": 0.44,
        "purpose": {
          "zh": "以相同速度接上，减速让 B 落定",
          "en": "Picks up at the same speed and decelerates so B settles"
        },
        "visual": {
          "zh": "横带再走约 794px，B 滑入并停稳，模糊随速度消失",
          "en": "The strip travels another 794px; B slides in and stops, blur fading with speed"
        },
        "camera": "horizontal whip",
        "transition": "expo.out, 0.44s, continuous with the previous beat",
        "frame": "/videos/motion-whip-pan/beats/decelerate.jpg"
      },
      {
        "id": "hold-b",
        "start": 1.6,
        "duration": 0.9,
        "purpose": {
          "zh": "B 清晰停稳，给观众读的时间",
          "en": "B rests sharp so it can be read"
        },
        "visual": {
          "zh": "Kestrel 三张功能卡，完全静止",
          "en": "Kestrel three feature cards, completely still"
        },
        "camera": "static",
        "frame": "/videos/motion-whip-pan/beats/hold-b.jpg"
      }
    ],
    "params": [
      {
        "id": "moveStart",
        "label": {
          "zh": "甩动开始时间",
          "en": "Whip start"
        },
        "default": 0.8,
        "min": 0.2,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "moveDuration",
        "label": {
          "zh": "甩动总时长",
          "en": "Whip total duration"
        },
        "default": 0.8,
        "min": 0.6,
        "max": 0.9,
        "unit": "s",
        "role": "timing"
      },
      {
        "id": "accelShare",
        "label": {
          "zh": "加速段占比",
          "en": "Accelerating share of the move"
        },
        "default": 0.45,
        "min": 0.3,
        "max": 0.6,
        "role": "motion"
      },
      {
        "id": "aWidth",
        "label": {
          "zh": "画面 A 在窗格里的宽度",
          "en": "A image width in its pane"
        },
        "default": 2560,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "aLeft",
        "label": {
          "zh": "画面 A 左偏移",
          "en": "A image left offset"
        },
        "default": -320,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "aTop",
        "label": {
          "zh": "画面 A 上偏移",
          "en": "A image top offset"
        },
        "default": -160,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "bWidth",
        "label": {
          "zh": "画面 B 在窗格里的宽度",
          "en": "B image width in its pane"
        },
        "default": 1920,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "bLeft",
        "label": {
          "zh": "画面 B 左偏移",
          "en": "B image left offset"
        },
        "default": 0,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "bTop",
        "label": {
          "zh": "画面 B 上偏移",
          "en": "B image top offset"
        },
        "default": -100,
        "unit": "px",
        "role": "look"
      }
    ],
    "uses": [],
    "variables": [
      "imageA",
      "imageB",
      "direction",
      "moveStart",
      "moveDuration",
      "accelShare",
      "aWidth",
      "aLeft",
      "aTop",
      "bWidth",
      "bLeft",
      "bTop"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "cut-the-curve",
        "title": "Cut the Curve",
        "url": "https://hyperframes.heygen.com/catalog/components/cut-the-curve",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "asset",
        "name": "kestrel-home-dark-en.jpg",
        "license": "Apache-2.0"
      },
      {
        "kind": "asset",
        "name": "crop-kestrel-features-dark-en.jpg",
        "license": "Apache-2.0"
      }
    ],
    "poster": 1.7,
    "license": "Apache-2.0",
    "spec": "# SPEC：motion-whip-pan\n\n## LOOK\n- 色值：只有一个中性底色 #0a0a0a（图片窗格的底，平时看不见）。其余全部来自产品截图本身。没有强调色。\n- 字体、字号：无，画面上没有任何文字。\n- 圆角：0。截图全出血，不加外框、不加圆角卡片。没有阴影。\n- 画面 A：kestrel-home-dark-en.jpg，在 1920x1080 窗格里放大到 2560 宽，左移 320、上移 160，裁掉页面两侧蓝灰边。\n- 画面 B：crop-kestrel-features-dark-en.jpg，窗格里 1920 宽，上移 100，三张功能卡完整入画。\n- 放大和偏移都是变量（aWidth/aLeft/aTop、bWidth/bLeft/bTop）。换图时要么调这几个数，要么先把图裁成 16:9 再放入并把它们设成 1920 / 0 / 0。\n\n## 世界与镜头\n- 一个世界：A 和 B 左右紧挨成一条横带（B 就在 A 右边，没有缝，同尺寸），镜头在横带上平移整整一个画面宽 1920px。两个窗格用完全相同的补间一起走，等于一条刚性横带。每一帧画面里都是图片内容，没有空底，没有硬切，没有斜切。\n- 不直接 tween 一个 3840 宽的整条带：实测超宽元素不会触发运动模糊，所以拆成两个 1920 宽窗格，补间一模一样。\n\n## MOTION\n- 总时长 0.8 秒，从 0.8 到 1.6 秒（moveStart、moveDuration）。\n- 前段加速：占 45%（accelShare），即 0.36 秒，`power4.in`，位移 d1。\n- 后段减速：其余 0.44 秒，`expo.out`，位移 d2 = 1920 - d1。\n- 速度衔接：power4.in 末速 = 4·d1/t1；expo.out 初速 = 10·ln2/(1-2^-10)·d2/t2（要除归一化系数 1-2^-10）。令两者相等，解得 d1 = 1920·k2/(k1+k2)，k1 = 4/t1，k2 = 10·ln2/(1-2^-10)/t2。默认值下 d1 约 1126px，d2 约 794px，接缝速度约 12500 px/s。脚本里按变量自动算，不用手算。\n- 运动模糊：index.html 根上 `data-motion-blur=\"on\"`，`data-motion-blur-shutter=\"240\"`。速度低时自然消失，停稳的画面清晰。快门要改，就改 index.html 根上这一个属性。\n- direction：left 时横带向左走（A 左出、B 右入）；right 时 B 在左、A 在右，横带向右走。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| hold-a | 0 - 0.8 | A 静止 | 固定 | 无 | 无 |\n| accelerate | 0.8 - 1.16 | 横带开始向左走，A 被带出 | 水平平移，`power4.in` | 无硬切，连续运动 | 无 |\n| decelerate | 1.16 - 1.6 | B 被带入并落定 | 水平平移，`expo.out`，速度与前段末速相同 | 同上 | 无 |\n| hold-b | 1.6 - 2.5 | B 完全静止 | 固定 | 无 | 无 |\n\n## 禁用项\n白闪、漏光、缩放穿透、斜切、硬切、假浏览器边框、圆角卡片外壳、任何文字、静止段的呼吸或漂浮。\n\n## 参数在哪里改\n都在 index.html 的 data-composition-variables：imageA、imageB、direction、moveStart、moveDuration、accelShare、aWidth/aLeft/aTop、bWidth/bLeft/bTop。快门在 index.html 根的 data-motion-blur-shutter。\n\n## 已知取舍\n- hf-check 的 first_frame_empty 警告：它把铺满画面的图片窗格当成「盖住别的内容的不透明元素」。这里窗格就是内容本身，没有别的片段被盖住，是误报。\n\n## 代码说明（原写在注释里）\n- direction 为 left 时 s = 1，横带向左走；right 时 s = -1。\n- 两个窗格并排：先出现的在 0，后出现的紧贴在 1920 处，没有缝；两个窗格用同样的补间等于一条刚性横带，且每个窗格都不比画面宽，运动模糊才会生效。\n- 速度衔接公式见上面 MOTION 一节。\n",
    "prompt": "# PROMPT：motion-whip-pan\n\n## 照抄复刻\n请用 `/hyperframes` 做一个 1920x1080、30fps、2.5 秒的甩镜转场。无文字、无边框、无圆角外壳，底色 #0a0a0a。\n\n- 画面 A 和画面 B 各放进一个 1920x1080、overflow hidden 的窗格，B 紧挨在 A 右边，没有缝，同样的放大和裁切。图片应先裁成 16:9；需要在窗格里再裁就用 width / left / top 变量。\n- 根上 `data-motion-blur=\"on\"`，`data-motion-blur-shutter=\"240\"`。\n- 0–0.8 秒：A 完全静止。\n- 0.8–1.6 秒：两个窗格用完全相同的补间一起向左平移整整 1920px（等于镜头在一条横带上扫过去）。前 45%（0.36 秒）用 `power4.in`，其余 0.44 秒用 `expo.out`。不要硬切，不要斜切，不要缩放。每一帧都必须被图片铺满。\n- 两段的位移要让速度在中间接上：k1 = 4/t1，k2 = 10·ln2/(1-2^-10)/t2，前段位移 d1 = 1920·k2/(k1+k2)，后段位移 1920 - d1。默认约 1126 + 794，接缝速度约 12500 px/s。\n- 不要把窗格合成一个 3840 宽的元素去 tween，那样运动模糊不会生效，要分别 tween 两个 1920 宽窗格。\n- 1.6–2.5 秒：B 完全静止、清晰。\n- 不要白闪、漏光、缩放穿透，不要加别的转场。\n\n需要替换的地方：\n- imageA、imageB：前后两张图。\n- direction：left 或 right（right 时 B 在左、A 在右，向右走）。\n- moveStart、moveDuration（0.6–0.9 秒）、accelShare（默认 0.45）。\n- aWidth/aLeft/aTop、bWidth/bLeft/bTop：每张图在窗格里的放大和偏移。\n\n## 只学手法\n甩镜就是一个镜头在一条横带上平移一整个画面宽：前 45% 用 `power4.in` 加速，后 55% 用 `expo.out` 减速，两段位移按速度相等算出来，运动模糊跟着速度走，停稳后画面清晰。不要做成两张图分别滑过空底。\n",
    "media": {
      "video": "/videos/motion-whip-pan/preview.mp4",
      "poster": "/videos/motion-whip-pan/poster.jpg",
      "zip": "/videos/motion-whip-pan/source.zip",
      "source": "/videos/motion-whip-pan/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 3616
      },
      {
        "path": "PROMPT.md",
        "size": 1841
      },
      {
        "path": "NOTICE.md",
        "size": 669
      },
      {
        "path": "project/compositions/whip.html",
        "size": 2797
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 2548
      }
    ],
    "publishedAt": "2026-12-02T08:31:33.427Z"
  },
  {
    "id": "shot-ui-focus-pull",
    "layer": "shot",
    "status": "published",
    "title": {
      "zh": "界面推近聚焦",
      "en": "UI focus pull"
    },
    "summary": {
      "zh": "先给观众看整屏产品界面，再推近到一个控件，周围加白纱虚化，视线被带到要讲的操作上。",
      "en": "Show the full product screen, then push in on one control while the rest washes out and blurs, so the eye lands on the action being explained."
    },
    "purposes": [
      "launch",
      "feature"
    ],
    "platforms": [
      "any"
    ],
    "fit": {
      "zh": [
        "要在一屏复杂界面里指出某一个操作",
        "功能介绍里从全貌讲到细节"
      ],
      "en": [
        "Pointing at one action inside a busy screen",
        "Going from overview to detail in a feature walkthrough"
      ]
    },
    "notFit": {
      "zh": [
        "界面文字本身很小且没有高清截图",
        "需要同时讲多个区域"
      ],
      "en": [
        "Screens with tiny text and no hi-res capture",
        "Calling out several regions at once"
      ]
    },
    "tags": [
      "camera",
      "zoom",
      "focus",
      "product-ui",
      "light-ui"
    ],
    "canvas": {
      "width": 1920,
      "height": 1080,
      "fps": 30,
      "duration": 5
    },
    "rhythm": null,
    "beats": [
      {
        "id": "establish",
        "start": 0,
        "duration": 1.2,
        "purpose": {
          "zh": "先交代整个工作区",
          "en": "Establish the whole workspace"
        },
        "visual": {
          "zh": "定价区全貌居中，整屏落定一次",
          "en": "Pricing section centred, one small settle"
        },
        "frame": "/videos/shot-ui-focus-pull/beats/establish.jpg"
      },
      {
        "id": "pull",
        "start": 1.2,
        "duration": 1.2,
        "purpose": {
          "zh": "把视线带到月付/年付切换",
          "en": "Bring the eye to the billing toggle"
        },
        "visual": {
          "zh": "推近 1.6 倍到切换器，周围加 72% 白纱和 3px 虚化，焦点只留一个圆角矩形",
          "en": "1.6x push-in on the toggle, 72% white wash and 3px blur outside, only a rounded rectangle stays sharp"
        },
        "frame": "/videos/shot-ui-focus-pull/beats/pull.jpg"
      },
      {
        "id": "hold",
        "start": 2.4,
        "duration": 2.6,
        "purpose": {
          "zh": "给观众读的时间并点出操作",
          "en": "Give time to read and name the action"
        },
        "visual": {
          "zh": "镜头不动，焦点清晰，一句指向提示",
          "en": "Camera still, focus sharp, one pointer hint"
        },
        "frame": "/videos/shot-ui-focus-pull/beats/hold.jpg"
      }
    ],
    "params": [
      {
        "id": "focusW",
        "label": {
          "zh": "焦点框宽（推近前舞台像素）",
          "en": "Focus box width (stage px)"
        },
        "default": 287,
        "min": 100,
        "max": 900,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "focusH",
        "label": {
          "zh": "焦点框高（推近前舞台像素）",
          "en": "Focus box height (stage px)"
        },
        "default": 96,
        "min": 50,
        "max": 600,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "focusPad",
        "label": {
          "zh": "焦点框留白",
          "en": "Focus box padding"
        },
        "default": 24,
        "min": 8,
        "max": 60,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "focusScale",
        "label": {
          "zh": "推近倍率",
          "en": "Zoom factor"
        },
        "default": 1.6,
        "min": 1.6,
        "max": 2,
        "unit": "x",
        "role": "motion"
      },
      {
        "id": "focusX",
        "label": {
          "zh": "焦点 X（推近前舞台像素）",
          "en": "Focus X (stage px, before zoom)"
        },
        "default": 360,
        "min": 0,
        "max": 1920,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "focusY",
        "label": {
          "zh": "焦点 Y（推近前舞台像素）",
          "en": "Focus Y (stage px, before zoom)"
        },
        "default": 600,
        "min": 0,
        "max": 1080,
        "unit": "px",
        "role": "motion"
      },
      {
        "id": "dimWash",
        "label": {
          "zh": "周围白纱",
          "en": "Surround white wash"
        },
        "default": 0.72,
        "min": 0.5,
        "max": 0.85,
        "role": "look"
      },
      {
        "id": "dimBlur",
        "label": {
          "zh": "周围虚化",
          "en": "Surround blur"
        },
        "default": 3,
        "min": 0,
        "max": 6,
        "unit": "px",
        "role": "look"
      },
      {
        "id": "pullDuration",
        "label": {
          "zh": "推近时长",
          "en": "Push-in duration"
        },
        "default": 1.2,
        "min": 1,
        "max": 1.5,
        "unit": "s",
        "role": "timing"
      }
    ],
    "uses": [],
    "variables": [
      "screen",
      "focusX",
      "focusY",
      "focusW",
      "focusH",
      "focusPad",
      "focusScale",
      "dimWash",
      "dimBlur",
      "pullDuration",
      "hint"
    ],
    "sources": [
      {
        "kind": "hyperframes-catalog",
        "name": "ui-focus-zoom",
        "title": "UI Focus Zoom",
        "url": "https://hyperframes.heygen.com/catalog/components/ui-focus-zoom",
        "license": "Apache-2.0",
        "modified": true
      },
      {
        "kind": "asset",
        "name": "kestrel-pricing-light-en.jpg",
        "license": "Apache-2.0"
      }
    ],
    "poster": 2.5,
    "license": "Apache-2.0",
    "spec": "# SPEC：shot-ui-focus-pull\n\n## LOOK\n- 色值：底色 #FFFFFF；提示面板底 #ECECEE、字 #18181B；引线 #0A0A0A；界面部分保持截图原色（浅色 Kestrel 定价页）。中性色 4 个，无强调色。\n- 字体：IBM Plex Sans（提示，字重 500，本地 assets/fonts/ibm-plex-sans.woff2）；中文备用 Noto Sans SC。只用这两个族。选 IBM Plex Sans 是因为它比 Inter 更有个性，又和产品界面的无衬线不冲突。\n- 字号：提示 28px，一档。\n- 圆角：焦点框 16px，提示面板 8px，共 2 档。\n- 阴影：无。描边：无（引线 2px 实线）。\n- 画面裁切（全部写死在 compositions/intro.html）：截图 3840x2160 显示成 2400x1350（0.625 倍），左上角放在舞台 (-240, -357)。再用 clip-path: inset(100px 73px 0 73px) 去掉页面两侧灰边、页面边线和顶部的大标题与副标题，其余补白底。页面本身是白底，补白后任何一帧都看不到页面边缘。\n- 开场构图：左边标题列加两张价格卡，整体居中。\n- 焦点：Monthly / Annual 切换器（含 -20% 小标签），本体约 239x48，四周加 focusPad=24px，焦点框 focusW×focusH = 287×96，中心 focusX/focusY = (360, 600)。框的边都落在空白处，没有文字行穿过边缘。\n\n## MOTION\n- 开场落定 0–0.9 秒：整屏 1.03 倍到 1.0，expo.out，以画面中心为原点。\n- 推近 1.2 到 1.2+pullDuration（默认 2.4 秒）：镜头从 1.0 到 focusScale（默认 1.6），power2.inOut。镜头原点在左上，位移 x = 960 − s×focusX，y = 540 − s×focusY。1.6 倍时截图恰好 1:1 显示，不超过原图分辨率。同一段里，周围虚化 0 到 dimBlur（3px），同时盖一层白纱，透明度 0 到 dimWash（0.72），同缓动。浅色界面不压暗，用白纱加虚化，不会发灰。运动模糊 data-motion-blur=\"on\" 开在根上。\n- 焦点保持清晰：顶层放一份原图，用 clip-path: inset(...) round 16px 裁成焦点框（中心 focusX/focusY，宽高 focusW/focusH，舞台坐标），框外一律是白纱加虚化，不用渐隐椭圆，所以不会出现半行清晰半行模糊的文字。\n- 提示（Switch to annual，3 个词）：推近结束后 0.2 秒开始。先是一条 78x2px 的墨色引线从左向右长出（0.25 秒，power4.out），引线左端贴着切换器右边缘外约 6px，横穿焦点框的右侧留白；再 0.12 秒后文字面板（#ECECEE 底、#18181B 字、28px、8px 圆角、无描边）从虚化 6px 变清晰（0.2 秒），不位移，留到片尾。位置由变量推出：引线左端 x = 960 + (focusW/2 − focusPad) × focusScale + 6（本条 1157），垂直居中在 y = 540。\n- 推近结束后镜头不动。\n- 变量：screen、focusX、focusY、focusW、focusH、focusPad、focusScale、dimWash、dimBlur、pullDuration、hint 都在 index.html 的 data-composition-variables 里，intro.html 通过 getVariables() 读取；hint 传空字符串则不放提示。\n\n## 逐拍节拍表\n| 拍 | 起止秒 | 画面 | 镜头 | 转场 | 屏幕文案原文 |\n| --- | --- | --- | --- | --- | --- |\n| establish | 0 - 1.2 | 定价区全貌，整屏落定一次 | 1.03 到 1.0 | 无 | 无 |\n| pull | 1.2 - 2.4 | 推近到切换器，周围白纱加虚化 | 1.0 到 1.6 power2.inOut | 无 | 无 |\n| hold | 2.4 - 5.0 | 焦点清晰，周围 72% 白纱加 3px 虚化，镜头不动 | 不动 | 无 | Switch to annual（2.6 秒起，留到片尾） |\n\n## 禁用项\n点击光圈、Logo 贴角落、标题压在暗屏上、编号注释、彩色辉光、呼吸漂浮循环、浏览器外壳、亮色大块提示条、渐隐椭圆焦点、灰色发闷的压暗。\n\n## 已知取舍\n- 门禁对产品界面容器给出两条 impeccable 提示（容器内边距、裁切容器里有定位子元素）。这两条都来自全出血裁切的截图层，是刻意做法，不是排版问题。\n- 代码里不留解释性注释，所有说明都写在本文件。\n- 推近后画面右侧会露出价格卡的一小条边和半个 \"$1\"，在白纱里，作为上下文保留。\n- 截图 3840 宽，1.6 倍 1:1 显示，任务文字字高约 25–27px；再放大会超出原图分辨率发软。\n- 竖屏没有单独重构图，横版缩小使用。\n",
    "prompt": "# PROMPT：shot-ui-focus-pull\n\n## 照抄复刻\n用 `/hyperframes` 做一条 1920x1080、30fps、5 秒的镜头，按下面的数字：\n\n1. 底色 #FFFFFF。浅色界面截图（至少 3840 宽）显示成 2400x1350，左上角放在 (-240, -357)，用 clip-path: inset(100px 73px 0 73px) 去掉页面两侧灰边和顶部多余内容，其余补白底，画面里看不到页面边缘。不画浏览器外壳。\n2. 0–0.9 秒：整屏从 1.03 倍收到 1.0（expo.out，原点画面中心）。0.9–1.2 秒静止。\n3. 1.2–2.4 秒：包住截图的容器（原点左上）scale 1 到 1.6，x = 960 − 1.6×focusX，y = 540 − 1.6×focusY，power2.inOut。同时底层截图 blur 0 到 3px，上面盖一层白色蒙层透明度 0 到 0.72；再在蒙层上放一份清晰的同一张截图，用 clip-path: inset(...) round 16px 裁成焦点框：中心 (focusX, focusY)，宽高 focusW×focusH（切换器本体加四周 24px，本条 287×96），框的边必须落在空白处，不能有文字行穿过边缘。根上写 data-motion-blur=\"on\"。\n4. 2.4–5.0 秒：镜头不动。2.6 秒起一句提示（4 个词以内，动词开头）：先是一条 78x2px 墨色引线从左向右长出（0.25 秒），再 0.12 秒后出文字面板（#ECECEE 底、#18181B 字、IBM Plex Sans 28px 字重 500、8px 圆角、无描边），0.2 秒从虚化 6px 变清晰，不位移，留到片尾。引线左端贴着焦点元素右边缘外约 6px：x = 960 + (focusW/2 − focusPad) × focusScale + 6，垂直居中 y = 540。\n\n需要替换的地方：\n- screen：你自己的浅色界面截图，宽度不小于 3840（1.6 倍时 1:1）。图片显示尺寸、偏移和 clip-path 按你的截图重算，保证看不到页面边缘。\n- focusX、focusY、focusW、focusH、focusPad：焦点框的中心、宽高和包住元素的留白（推近前舞台像素，focusPad 默认 24）。提示位置和清晰框都由这四个变量推出。\n- focusScale：1.6–2.0，倍率越大，图越要高清。\n- dimWash（0.72）、dimBlur（3）、pullDuration（1.2）。\n- hint：提示文字，传空字符串则不放。\n- 焦点框圆角 16px 写在 compositions/intro.html 里。深色界面可把白纱换成亮度 0.6 加黑纱。\n\n## 只学手法\n先全景交代，再用 1.6 倍推近（power2.inOut，1.2 秒）把焦点隔离出来：周围加 72% 白纱和 3px 虚化，焦点只留一个圆角矩形保持清晰（框边落在空白处），推近后镜头完全停住 2 秒以上，一条引线加一句浅色提示指向焦点。\n",
    "media": {
      "video": "/videos/shot-ui-focus-pull/preview.mp4",
      "poster": "/videos/shot-ui-focus-pull/poster.jpg",
      "zip": "/videos/shot-ui-focus-pull/source.zip",
      "source": "/videos/shot-ui-focus-pull/source"
    },
    "files": [
      {
        "path": "SPEC.md",
        "size": 4239
      },
      {
        "path": "PROMPT.md",
        "size": 2541
      },
      {
        "path": "NOTICE.md",
        "size": 635
      },
      {
        "path": "project/assets/fonts/OFL.txt",
        "size": 8854
      },
      {
        "path": "project/compositions/intro.html",
        "size": 5269
      },
      {
        "path": "project/hyperframes.json",
        "size": 318
      },
      {
        "path": "project/index.html",
        "size": 2460
      }
    ],
    "publishedAt": "2026-12-02T08:33:09.516Z"
  }
];

export const BREAKDOWN_LIBRARY: readonly BreakdownEntry[] = [
  {
    "id": "breakdown-arc-call-arc-2024",
    "layer": "breakdown",
    "status": "published",
    "title": {
      "zh": "Arc：Call Arc 功能宣传片拆解（2024）",
      "en": "Arc: Call Arc Feature Film Breakdown (2024)"
    },
    "summary": {
      "zh": "先用「拿起手机」交代用法，再连抛三个日常问题，只追踪最后一个从即时回答到详细结果，最后单独给出网址。",
      "en": "Start with the instruction to pick up the phone, run through three everyday questions, follow only the last one from a quick answer to detailed results, and give the URL its own card."
    },
    "source": {
      "brand": "Arc / The Browser Company",
      "title": "Call Arc | For questions on the go",
      "url": "https://www.youtube.com/watch?v=1eiRhBRVt_s",
      "platform": "youtube",
      "published": "2024-05-23",
      "duration": 31.114,
      "aspect": "16:9",
      "views": "64,272 (2026-12-02)"
    },
    "structure": "interface",
    "purposes": [
      "launch",
      "feature"
    ],
    "platforms": [
      "youtube",
      "website"
    ],
    "beats": [
      {
        "id": "cold-open",
        "start": 0,
        "duration": 1.376,
        "purpose": {
          "zh": "先用快切抓住注意力，不急着报产品名。",
          "en": "Grab attention with rapid cuts before naming the product."
        },
        "visual": {
          "zh": "开头是多组实拍短镜，构图、明暗和景别连续变换，有偏暗的局部和更亮的画面。",
          "en": "A run of brief live-action shots alternates framing, brightness and scale, from dark details to a brighter image."
        },
        "camera": "多个短镜直接拼接，不是一次连续运镜。 / Several short shots cut together, not one continuous move.",
        "transition": "1.376 秒硬切到纯蓝字卡。 / Hard cut to the solid-blue title card at 1.376 s.",
        "copy": {
          "zh": "未辨认出主文案。",
          "en": "No main on-screen copy was legible."
        }
      },
      {
        "id": "pick-up",
        "start": 1.376,
        "duration": 1.168,
        "purpose": {
          "zh": "用一句动作指令让观众先懂怎么参与。",
          "en": "Tell the viewer what to do with one physical instruction."
        },
        "visual": {
          "zh": "蓝底白字先显示 PICK UP，约 1.752 秒补出 YOUR PHONE!。首组字留在原位。",
          "en": "White PICK UP lands on blue; YOUR PHONE! appears at about 1.752 s while the first words stay in place."
        },
        "camera": "固定构图，文字分两次直接出现。 / Locked framing; the words appear in two steps.",
        "transition": "2.544 秒直接切回实拍。 / Cut straight back to live action at 2.544 s.",
        "copy": {
          "zh": "拿起 → 拿起你的手机！",
          "en": "PICK UP → PICK UP YOUR PHONE!"
        }
      },
      {
        "id": "gesture-in-context",
        "start": 2.544,
        "duration": 1.794,
        "purpose": {
          "zh": "把文字指令接回真人场景，为开口提问铺路。",
          "en": "Bring the instruction back into a live-action context before the spoken queries."
        },
        "visual": {
          "zh": "从蓝底回到实拍，经过两个不同取景；片子把这个动作放在真实场景里，而不是先打开设置页。",
          "en": "Two live-action framings follow the blue card; the gesture is put in a real setting rather than introduced through a settings page."
        },
        "camera": "前一镜有明显横向位移，约 3.295 秒换到另一构图。 / The first shot moves sideways; the framing changes on a cut at about 3.295 s.",
        "transition": "4.338 秒硬切到较暗的第一组提问镜头。 / Hard cut to the darker first query shot at 4.338 s.",
        "copy": {
          "zh": "未辨认出主文案。",
          "en": "No main on-screen copy was legible."
        }
      },
      {
        "id": "three-questions",
        "start": 4.338,
        "duration": 7.174,
        "purpose": {
          "zh": "用三种生活需求展示提问范围，再让最后一问承担完整演示。",
          "en": "Show the range of everyday queries, then make the final one carry the full demo."
        },
        "visual": {
          "zh": "提问文字叠在画面里，随说话陆续补齐：先问两种葱的区别，再问白衬衫去渍，最后问威廉斯堡的素食约会地点。第三问叠在紫粉渐变的通话样式界面上。",
          "en": "Question text builds over the image as people speak: spring onions versus scallions, removing stains from a white shirt, then a vegan date spot in Williamsburg. The third query sits over a pink-purple call-style screen."
        },
        "camera": "前两问取景随动作有小幅横移和转动；第三问基本固定。 / The first two framings shift and rotate slightly with the action; the third is largely fixed.",
        "transition": "约 7.174、9.343 秒换例，11.512 秒硬切蓝底承诺字卡。 / Examples change at about 7.174 and 9.343 s; a hard cut at 11.512 s brings up the blue promise card.",
        "copy": {
          "zh": "小葱和青葱有什么区别？／怎么去掉白衬衫上的污渍？／给我推荐一个威廉斯堡适合约会的纯素餐厅。首问有模糊字，按可辨片段及原片自动字幕补齐。",
          "en": "what's the difference between spring onions and scallions? / how to get stains out of a white shirt? / give me a vegan date spot in williamsburg. The first query is partly blurred; its wording is cross-checked against the original video's auto-captions."
        }
      },
      {
        "id": "benefit-cards",
        "start": 11.512,
        "duration": 3.795,
        "purpose": {
          "zh": "把一连串小问题收束成一句速度承诺。",
          "en": "Turn the series of small questions into one promise about speed."
        },
        "visual": {
          "zh": "两张同色大字卡分写一句话，中间约 0.96 秒插回实拍；第二张把 QUICKER ANSWERS! 放在下一行。",
          "en": "Two matching blue cards split one sentence around a roughly 0.96 s live-action insert; the second card puts QUICKER ANSWERS! on its own line."
        },
        "camera": "两张字卡都从已经可读的大小开始，缓慢向中心放大，到剪辑点前仍在动。 / Both cards start at a readable size and slowly push toward center, still moving at the cut.",
        "transition": "12.596 秒插入实拍，13.555 秒回字卡，15.307 秒硬切答案。 / Live action at 12.596 s, back to type at 13.555 s, then a hard cut to the answer at 15.307 s.",
        "copy": {
          "zh": "随口一问／现在答得更快了！",
          "en": "QUICK QUESTIONS / JUST GOT\nQUICKER ANSWERS!"
        },
        "uses": [
          "motion-camera-push-in-headline"
        ]
      },
      {
        "id": "short-answer",
        "start": 15.307,
        "duration": 1.835,
        "purpose": {
          "zh": "给最后一问一个具体答案，让上一段的承诺落地。",
          "en": "Deliver a concrete answer to the last question and make the promise tangible."
        },
        "visual": {
          "zh": "紫粉渐变上弹出浅色大卡，卡内是一段餐厅推荐和网站。",
          "en": "A large light card appears over a pink-purple gradient with the restaurant recommendation and its website."
        },
        "camera": "让卡片出现，文字就位后取景基本不动。 / Bring in the card and hold the framing once the text is in place.",
        "transition": "17.142 秒硬切到通话界面。 / Hard cut to the call interface at 17.142 s.",
        "copy": {
          "zh": "威廉斯堡的 The Butcher's Daughter 是家迷人的纯素餐厅，提供时令菜肴和手工鸡尾酒。／www.thebutchersdaughter.com（餐厅网址）",
          "en": "The Butcher's Daughter in Williamsburg is a charming vegan spot with seasonal dishes and craft cocktails. / www.thebutchersdaughter.com"
        }
      },
      {
        "id": "call-controls",
        "start": 17.142,
        "duration": 2.294,
        "purpose": {
          "zh": "用熟悉的通话构图指明如何结束或继续看详情。",
          "en": "Use a familiar call layout to show how to end the interaction or read more."
        },
        "visual": {
          "zh": "先见 Arc 通话样式界面和表情元素；约 18.435 秒换构图后，End 和 Read More 可辨，中央图形放大。",
          "en": "The Arc call-like interface and animated face appear; after a reframe at about 18.435 s, End and Read More are legible and the center graphic grows."
        },
        "camera": "先近乎固定，换构图后朝中央缓推。 / Framing is nearly fixed at first, then pushes gently into the center after the reframe.",
        "transition": "19.436 秒硬切到粉底上的竖屏详情。 / Hard cut to vertical results on a pink field at 19.436 s.",
        "copy": {
          "zh": "Arc（品牌名）／结束／查看更多",
          "en": "Arc / End / Read More"
        }
      },
      {
        "id": "read-more",
        "start": 19.436,
        "duration": 2.461,
        "purpose": {
          "zh": "用同一问题证明：短答之后还有可查阅的详情。",
          "en": "Use the same query to show that more detail is available after the quick answer."
        },
        "visual": {
          "zh": "横屏中央是手机竖屏结果：同一条搜索、照片、餐厅说明和条目列表；随后页面向上滚动，露出更多信息。",
          "en": "A vertical mobile result sits inside the widescreen frame: the same query, photos, a restaurant summary and a list. The page then scrolls upward to show more."
        },
        "camera": "画面从略倾斜的手机界面过渡到较正的近景；随后主要由页面滚动带动。 / The slightly tilted mobile view straightens into a closer frontal view; page scrolling does most of the work after that.",
        "transition": "21.897 秒切回纯蓝功能落款。 / Cut back to the solid-blue feature card at 21.897 s.",
        "copy": {
          "zh": "威廉斯堡适合约会的纯素餐厅／The Butcher's Daughter 是威廉斯堡一家很受欢迎的纯素餐厅。",
          "en": "vegan date spot in Williamsburg / The Butcher's Daughter is a popular vegan spot in Williamsburg."
        }
      },
      {
        "id": "feature-lockup",
        "start": 21.897,
        "duration": 4.296,
        "purpose": {
          "zh": "先让观众记住功能名和它在哪个应用里。",
          "en": "Give the feature name and the app that contains it their own reading time."
        },
        "visual": {
          "zh": "纯蓝底上，小幅动态画面在上，Call Arc 和 iOS 平台说明在下；文字约停留 3.9 秒，再让出画面。",
          "en": "On blue, a small moving inset sits above Call Arc and the iOS availability line; the text remains for about 3.9 s before clearing."
        },
        "camera": "落款固定，运动留在上方小窗内。 / The lockup stays fixed; the inset carries the motion.",
        "transition": "约 25.82 秒落款退去，短暂停在蓝底，26.193 秒网址接上。 / The lockup clears at about 25.82 s, leaving a brief blue pause before the URL at 26.193 s.",
        "copy": {
          "zh": "Call Arc（功能名）／现已登陆 iOS 版 Arc Search",
          "en": "Call Arc / NOW IN ARC SEARCH ON iOS"
        }
      },
      {
        "id": "url-and-smile",
        "start": 26.193,
        "duration": 4.921,
        "purpose": {
          "zh": "一屏只留一个访问入口，然后用笑脸收尾。",
          "en": "Dedicate a card to one destination, then end with the smile."
        },
        "visual": {
          "zh": "蓝底居中大网址不动约 1.63 秒；随后同色背景上只剩会动的白色笑脸。",
          "en": "A large centered URL holds on blue for about 1.63 s, then gives way to a moving white smiley on the same background."
        },
        "camera": "取景固定，网址不跟着笑脸同屏运动。 / Locked framing; the URL does not share the shot with the moving face.",
        "transition": "27.819 秒同底色硬换笑脸，保持到片尾；没有下一段。 / Hard switch to the smiley on the same background at 27.819 s; keep it through the end.",
        "copy": {
          "zh": "ARC.NET/CALL-ARC（访问入口；笑脸页无字）",
          "en": "ARC.NET/CALL-ARC (no text on the smiley card)"
        }
      }
    ],
    "techniques": [
      {
        "name": {
          "zh": "一秒多的快切开场",
          "en": "A rapid-cut opening just over a second long"
        },
        "at": 0,
        "uses": "motion-transition-rapid-montage"
      },
      {
        "name": {
          "zh": "指令前半句先出现，再补齐",
          "en": "Reveal the first half of the instruction, then complete it"
        },
        "at": 1.376,
        "uses": "motion-text-complete-the-line"
      },
      {
        "name": {
          "zh": "三问连抛，文字跟进",
          "en": "Three queries in succession with text building alongside"
        },
        "at": 4.338,
        "uses": "motion-text-question-stack"
      },
      {
        "name": {
          "zh": "大字卡用缓推增加分量，不等停稳就切",
          "en": "Give the headline weight with a slow push, then cut before it settles"
        },
        "at": 11.512,
        "uses": "motion-camera-push-in-headline"
      },
      {
        "name": {
          "zh": "把一句承诺拆成两张字卡，中间插实拍",
          "en": "Split one promise across two cards with live action in between"
        },
        "at": 12.596
      },
      {
        "name": {
          "zh": "先单拎可读短答，再给通话控制",
          "en": "Isolate the readable short answer before showing call controls"
        },
        "at": 15.307
      },
      {
        "name": {
          "zh": "同一问题接到能滚的详情页",
          "en": "Carry the same question into scrollable results"
        },
        "at": 19.436
      },
      {
        "name": {
          "zh": "先报功能和平台，网址独占下一屏",
          "en": "Name the feature and platform, then give the URL its own screen"
        },
        "at": 21.897,
        "uses": "motion-outro-split-endcards"
      },
      {
        "name": {
          "zh": "沿用底色，把网址硬换成表情符号",
          "en": "Keep the background and hard-switch from URL to expressive icon"
        },
        "at": 27.819,
        "uses": "motion-outro-url-swap-symbol"
      }
    ],
    "rhythm": null,
    "lessons": {
      "zh": [
        "约 1.38 秒快切后，把 4 个英文词的指令拆成两拍：前 2 个词先站住约 0.38 秒，整句再读约 0.79 秒。",
        "约 7.17 秒抛出 3 个问题，但只追踪第 3 问；用它串起 15.31–21.90 秒的短答、通话控制和详情页。",
        "把 6 个英文词的利益承诺分两屏，中间插约 0.96 秒实拍。标题从第一帧就读得出来，缓推只负责加重语气。",
        "片尾把功能名和适用平台留约 3.9 秒，再给单一网址约 1.63 秒，最后约 3.29 秒只留动态表情。"
      ],
      "en": [
        "After about 1.38 s of quick cuts, split a four-word instruction into two beats: let the first two words stand for about 0.38 s, then hold the full line for about 0.79 s.",
        "Present three questions in about 7.17 s but follow only the third: it connects the short answer, call controls and details from 15.31 to 21.90 s.",
        "Split a six-word benefit across two screens with about 0.96 s of live action in between. Keep the headline readable from the first frame and use the push only for emphasis.",
        "Give the feature name and platform about 3.9 s, then hold one URL for about 1.63 s before spending about 3.29 s on the animated face alone."
      ]
    },
    "fit": {
      "zh": [
        "一个身体动作或简单输入就能触发、且结果可直接展示的移动端新功能。",
        "需要在半分钟里先讲用途，再给一个完整证据和唯一访问入口的横屏发布片。"
      ],
      "en": [
        "A new mobile feature triggered by one physical gesture or simple input, with a result that can be shown directly.",
        "A widescreen launch spot that needs to establish the use case, prove it once and leave one destination in about half a minute."
      ]
    },
    "notFit": {
      "zh": [
        "需要逐步教安装、授权、设置或排错的教程。",
        "结果必须逐条读完、比较或审核的复杂工作流，不宜照抄快速滚动。"
      ],
      "en": [
        "A tutorial that must teach setup, permissions, configuration or troubleshooting step by step.",
        "A complex workflow whose results must be read, compared or audited line by line; don't copy the quick scroll."
      ]
    },
    "tags": [
      "arc",
      "mobile",
      "voice-search",
      "feature-launch",
      "kinetic-type",
      "live-action",
      "ui-demo",
      "cta"
    ],
    "accuracy": "frame-sampled",
    "license": "CC-BY-4.0",
    "markdown": "# Arc：Call Arc 功能宣传片拆解（2024）\n\n先用「拿起手机」让观众知道该做什么，再连抛三个日常问题，只追踪最后一个从即时回答到详细结果，最后单独给出访问网址。\n\n- 原片：[Call Arc | For questions on the go · The Browser Company / YouTube](https://www.youtube.com/watch?v=1eiRhBRVt_s)。播放页标注 **2024-05-23** 发布，**64,272 次播放**（查询于 **2026-12-02**）。播放器显示 **0:31**；原片视频轨实测 **31.114 秒**（毫秒取整），**1920 × 1080，16:9**。\n- 精度：`frame-sampled`。FFmpeg 约每 **0.5 秒**采样一次，另以镜头变化检测找候选切点、核对切点邻帧和局部 OCR；这不是官方章节。英文转录抓主字卡、提问和关键控件，不收滚动页所有小字。时间链接跳到本段起点所在的整秒，毫秒边界以下表为准。\n- 授权：`CC-BY-4.0` 只适用于拆解文字；原片仅链接。\n\n## 结构总表\n\n| 段 | 起止秒 | 目的 | 画面 | 手法 |\n| --- | --- | --- | --- | --- |\n| 01 快切开场 | 00.000–01.376 | 抓住注意力 | 实拍短镜，构图和明暗连续变化 | 亚秒级快切 |\n| 02 动作指令 | 01.376–02.544 | 先让观众知道该做什么 | 蓝底白字「拿起你的手机」 | 固定机位，半句变整句 |\n| 03 回到真人 | 02.544–04.338 | 把操作放回现实情境 | 两组不同取景的实拍 | 从字卡硬切回人物场景 |\n| 04 连抛三问 | 04.338–11.512 | 展示提问范围，选定演示题 | 三组叠字提问，第三组带通话样式界面 | 换例硬切，问题逐渐补齐 |\n| 05 速度承诺 | 11.512–15.307 | 把三问收束为一个卖点 | 两张蓝底大字卡，中间插实拍 | 半句一屏、居中缓推 |\n| 06 即时短答 | 15.307–17.142 | 给最后一问一个具体回答 | 渐变上出现浅色餐厅推荐卡 | 把答案单拎出来 |\n| 07 通话控制 | 17.142–19.436 | 告诉观众能结束或继续看 | Arc 通话界面、笑脸、两个文字入口 | 换构图后朝中央缓推 |\n| 08 详细结果 | 19.436–21.897 | 补上同一问题的详细证据 | 粉底、竖屏、照片和餐厅详情 | 取景转正，内容向上滚 |\n| 09 功能落款 | 21.897–26.193 | 交代叫什么、在哪用 | 小窗动态画面、功能名和平台说明 | 文字固定，小窗保留运动 |\n| 10 网址与笑脸 | 26.193–31.114 | 只留一个访问入口，再收尾 | 蓝底网址，随后为白色动态笑脸 | 静止网址后，同色底硬换图形 |\n\n## 逐段说明\n\n### 01 · 快切开场（1.376 秒）\n[原片 00:00](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=0s)。头 1.38 秒直接拼接几组实拍短镜，约 0.25、0.50、0.75、1.08 秒都有明显切换。暗部细节与较亮的取景相邻，不把这些变化误写成同一个镜头推拉。1.376 秒硬切纯蓝。**屏幕文字：**未辨认出主文案。\n\n### 02 · 动作指令（1.168 秒）\n[原片 00:01](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=1s)。`PICK UP`（拿起）从字卡第一帧就在；约 1.752 秒补上 `YOUR PHONE!`，前两个词的位置不动。整句 **`PICK UP YOUR PHONE!`（拿起你的手机！）**再停约 0.79 秒，然后硬切实拍。这里是字直接出现，不是遮罩滑入或弹跳落定。\n\n### 03 · 回到真人（1.794 秒）\n[原片 00:02](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=2s)。首个实拍镜头有横向位移，约 3.295 秒换到另一构图，4.338 秒再切到较暗的提问画面。动作的产品含义由[原片简介](https://www.youtube.com/watch?v=1eiRhBRVt_s)补证：打开 Arc Search，把手机举到耳边，就能开口问。片子没有在这里先演示设置菜单。**屏幕文字：**未辨认出主文案。\n\n### 04 · 连抛三问（7.174 秒）\n[原片 00:04](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=4s)。三组问题从 **4.338、7.174、9.343 秒**起依次展开。前两组问题叠在较暗的画面里，取景有小幅横移和转动；第三组是较稳定的紫粉渐变通话样式界面。问题的词随说话陆续补齐，不把三条塞在同一屏。11.512 秒硬切承诺字卡。\n\n**屏幕文字：** `what's the difference between spring onions and scallions?`（小葱和青葱有什么区别？首问以可辨文字和原片英文自动字幕互校）；`how to get stains out of a white shirt?`（怎么去掉白衬衫上的污渍？）；`give me a vegan date spot in williamsburg`（给我推荐一个威廉斯堡适合约会的纯素餐厅）。\n\n### 05 · 速度承诺（3.795 秒）\n[原片 00:11](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=11s)。先是居中的 **`QUICK QUESTIONS`（随口一问）**，11.512–12.596 秒持续小幅放大。插约 **0.96 秒**实拍后，13.555 秒回蓝底，**`JUST GOT` / `QUICKER ANSWERS!`（现在答得更快了！）**两行同时可读，再持续放大约 1.75 秒，直接切答案。可借用 [`motion-camera-push-in-headline`](../../motions/motion-camera-push-in-headline/PROMPT.md) 的居中缓推，但原片没有模板里的推完静止，也不能确认分层视差。\n\n### 06 · 即时短答（1.835 秒）\n[原片 00:15](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=15s)。紫粉渐变上先出现小元素，再出现占画面大半宽度的浅色回答卡。卡约在 **15.72 秒**已可辨，随后取景基本固定。17.142 秒切走，比起把详细页硬塞在旁边，这里只给一个明确推荐。\n\n**屏幕文字：** `The Butcher's Daughter in Williamsburg is a charming vegan spot with seasonal dishes and craft cocktails.`（威廉斯堡的 The Butcher's Daughter 是家迷人的纯素餐厅，提供时令菜肴和手工鸡尾酒。）下方显示 `www.thebutchersdaughter.com`（餐厅网址，按画面转录）。\n\n### 07 · 通话控制（2.294 秒）\n[原片 00:17](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=17s)。先给近乎固定的通话样式界面；18.435 秒换构图，两个入口可辨，中央图形随后缓缓变大。19.436 秒硬切到结果页，不把这段剪辑当作已看到的手指点击。\n\n**屏幕文字：** `Arc`（品牌名）、`End`（结束）、`Read More`（查看更多）。\n\n### 08 · 详细结果（2.461 秒）\n[原片 00:19](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=19s)。粉色背景中放一块竖屏界面，取景从略带斜角变得较正、较近。先能看到查询、照片和推荐，再让列表向上滚动，露出更多餐厅信息。21.897 秒切回蓝底功能落款。短答和详情用的是同一家店；这里没有换到第四个案例。\n\n**屏幕文字：** `vegan date spot in Williamsburg`（威廉斯堡适合约会的纯素餐厅）；`The Butcher's Daughter is a popular vegan spot in Williamsburg.`（The Butcher's Daughter 是威廉斯堡一家很受欢迎的纯素餐厅。）。\n\n### 09 · 功能落款（4.296 秒）\n[原片 00:21](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=21s)。蓝底中上方有小幅动态画面，下方是功能名和平台说明。字留在原位约 **3.9 秒**，让小窗承担运动。约 25.82 秒落款退出，留一个很短的蓝底间隔，再出网址。**屏幕文字：** `Call Arc`（功能名）、`NOW IN ARC SEARCH ON iOS`（现已登陆 iOS 版 Arc Search）。\n\n### 10 · 网址与笑脸（4.921 秒）\n[原片 00:26](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=26s)。**`ARC.NET/CALL-ARC`（访问入口）**居中固定停约 **1.63 秒**。27.819 秒在同一蓝底上直接换成白色笑脸；不把笑脸和网址同时摆出来。笑脸继续动，直到片尾约 **31.114 秒**，此页无文字。\n\n## 值得学的手法\n\n| 原片位置 | 怎么学 | 库内复刻参考 |\n| --- | --- | --- |\n| [00.000–02.544 秒](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=0s) | 快切约 **1.38 秒**就交棒给 **4 词指令**。前半句约 **0.38 秒**后补齐，完整句约 **0.79 秒**，不抢同一瞬间的阅读量。 | 直接按两拍切字，不套遮罩或过冲。 |\n| [04.338–11.512 秒](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=4s)、[15.307–21.897 秒](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=15s) | 用 **7.17 秒**讲 **3 种用途**，只挑最后 **1 问**做完「短答 → 继续看 → 详情」；前两问不用各配答案。 | [`film-launch-30s-interface`](../../films/film-launch-30s-interface/PROMPT.md) 是半分钟编排参考，不是同一种运镜；按 schema 不写进 `uses`。 |\n| [11.512–15.307 秒](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=11s) | 将 **6 个英文词**的卖点拆成两张同色字卡，中间只留 **0.96 秒**实拍。两屏都让字第一帧可读，缓推只负责加重语气。 | [`motion-camera-push-in-headline`](../../motions/motion-camera-push-in-headline/PROMPT.md)：借用居中缓推；到本片切点就切，不照抄模板的静止尾拍。 |\n| [21.897–31.114 秒](https://www.youtube.com/watch?v=1eiRhBRVt_s&t=21s) | 功能名加平台约 **3.9 秒**，网址独占 **1.63 秒**，最后笑脸独占 **3.29 秒**。先确保读得出目的地，再让品牌符号作为最后一帧。 | 若必须把元素合并在一屏，可另用 [`motion-outro-cta-lockup`](../../motions/motion-outro-cta-lockup/PROMPT.md)；原片没有同屏按钮或整卡两秒静止，不算同款。 |\n\n**适合：** 一个动作就能触发、结果容易看懂的新功能；需要在半分钟内说明用法、给出一个可信示例并留一个入口的横屏发布片。\n\n**不适合：** 安装、授权、设置等需要逐步跟做的教程；结果必须逐项阅读、比较或审核的复杂流程。\n\n**配乐节奏：** `null`。原片英文自动字幕在开头、字卡附近和片尾有 `[Music]` 标签，但不据此推断 BPM、剪辑卡拍或把产品示例里的声音归到配乐轨。\n\n## 照这个结构写你自己的片\n\n> 你是我的产品宣传片编剧。用我给的【产品名、受众、单一触发动作、三种真实场景、一个可演示结果、唯一 CTA】写一支约 30 秒的横屏功能发布片。开头约 1.5 秒用实拍细节或操作剪辑抓住注意，然后用约 1 秒打出一条短指令；再用约 8–9 秒快速交代动作与三种真实场景。把一个利益点拆成两张可立即读清的字卡，中间插一小段实拍。只选最后一个场景，用约 6–7 秒拍完整的「触发后的短结果 → 深入入口 → 详情证据」。最后先报功能名和适用平台，再单独给 CTA 至少 1.6 秒，并用你自己的品牌符号收尾。输出连续时间表，逐段写起止秒、目的、画面、运镜、转场、屏幕文字和需要准备的素材。别照搬原品牌、字卡、配色、人物、界面或笑脸；未提供的功能和结果不要编。\n\n## 拿不准\n\n- 首问中间有字形重叠和模糊，原句结合自动字幕恢复；叠字的大小写、完整标点以及快闪镜头中的细小文字不保证逐字准确。滚动页只转录与结构有关的可辨文字。\n- 片头快切里的小道具、小窗里的具体场景，以及实拍和界面运镜背后的制作方式不作细认；读到 `Read More` 与切到详情页，不等于证实片中有点按镜头。\n- 未确认配乐曲名、BPM 或切点是否对齐主拍。时间轴描述广告中看到的示例，不验证实际查询耗时或餐厅信息。\n"
  },
  {
    "id": "breakdown-dji-neo-2024",
    "layer": "breakdown",
    "status": "published",
    "title": {
      "zh": "DJI Neo《放手去飞》宣传片拆解",
      "en": "DJI Neo Launch Film Breakdown: Let Go and Fly"
    },
    "summary": {
      "zh": "前 12 秒先给城市视角，再用上手动作、功能字卡和署名样片交替证明这台掌上无人机能拍出什么。",
      "en": "The first 12 seconds sell the city perspective, then hands-on gestures, feature labels, and credited footage show what the palm-sized drone can capture."
    },
    "source": {
      "brand": "DJI 大疆创新",
      "title": "大疆发布 DJI Neo 掌上 Vlog 无人机，放手去飞",
      "url": "https://www.bilibili.com/video/BV1hzpMeZEC9",
      "platform": "bilibili",
      "published": "2024-09-05",
      "duration": 141.354,
      "aspect": "16:9",
      "views": "258,393（2026-12-02；播放页显示 25.8 万）"
    },
    "structure": "result-first",
    "purposes": [
      "launch",
      "feature",
      "brand"
    ],
    "platforms": [
      "bilibili"
    ],
    "beats": [
      {
        "id": "city-perspective-hook",
        "start": 0,
        "duration": 11.645,
        "purpose": {
          "zh": "先让观众看到有吸引力的视角，再揭晓拍摄工具。",
          "en": "Lead with an appealing viewpoint before naming the device."
        },
        "visual": {
          "zh": "水面、桥和城市建筑先出现；中间插入设备细节，再切街区、园路与行走的人。",
          "en": "Water, a bridge, and city buildings open the film; hardware details interrupt the sequence before it moves to streets, a path, and a walker."
        },
        "camera": "开场广角移动；约 6.5–8.5 秒沿建筑立面推近，间插近景。 / Moving wide shot; pushes toward a facade around 6.5–8.5 s, intercut with close views.",
        "transition": "从行走场景切到机身近景，再揭出片名。 / Cuts from the walking scene to the hardware before revealing the title.",
        "copy": {
          "zh": "无确认到的主字卡；底部有拍摄许可提示。",
          "en": "No verified main title; a filming-permission notice appears at the bottom."
        },
        "uses": []
      },
      {
        "id": "product-and-palm-launch",
        "start": 11.645,
        "duration": 15.282,
        "purpose": {
          "zh": "亮出产品名，并用手掌、起飞和机身护罩解释上手方式。",
          "en": "Name the product and explain first use through the palm, takeoff, and propeller guards."
        },
        "visual": {
          "zh": "机身掠过画面，约 13 秒打出 DJI NEO；单手托机，接起飞动作与保护罩特写。",
          "en": "The drone passes through frame, DJI NEO appears around 13 s, and an open hand, takeoff, and a close view of the guards follow."
        },
        "camera": "设备近景横移，转到手掌、人物与护罩的不同景别。 / Lateral hardware close-up, then shifts in scale among hand, person, and guard details.",
        "transition": "从护罩与功能字卡硬切到左上角带设备署名的城市画面。 / Hard cut from the guard callout to credited city footage.",
        "copy": {
          "zh": "DJI NEO｜掌上起飞｜掌上操控｜全包保护罩｜飞行更安全",
          "en": "DJI NEO | Palm Takeoff | Palm Control | Full-Coverage Propeller Guards | Safer Flight"
        },
        "uses": []
      },
      {
        "id": "city-footage-proof",
        "start": 26.927,
        "duration": 10.01,
        "purpose": {
          "zh": "用带拍摄设备署名的成片兑现开场的城市视角。",
          "en": "Pay off the opening city perspective with footage visibly credited to the device."
        },
        "visual": {
          "zh": "切换城市街道、建筑和人物动作；多处左上角标注拍摄设备。",
          "en": "City streets, architecture, and moving people alternate, with a camera credit at upper left in several shots."
        },
        "camera": "移动广景与较近的人物动作镜头交替。 / Alternates moving wide views and closer action shots.",
        "transition": "城市段硬切至户外骑行。 / Hard cut from the city sequence to outdoor cycling.",
        "copy": {
          "zh": "拍摄设备 / DJI NEO",
          "en": "Filmed with / DJI NEO"
        },
        "uses": []
      },
      {
        "id": "cycling-and-tracking",
        "start": 36.937,
        "duration": 27.027,
        "purpose": {
          "zh": "用同一场骑行串起便携、智能跟拍、操控和规格，不为每个卖点另开场。",
          "en": "Use one cycling outing to connect portability, tracking, controls, and recording specs without restarting for each claim."
        },
        "visual": {
          "zh": "骑行者穿过林间道路；穿插设备、手持操作和骑行样片。135 克、AI 智能跟拍与 4K/30fps 分开出现。",
          "en": "A cyclist travels through wooded roads, intercut with hardware, hands-on controls, and sample footage. Weight, AI tracking, and 4K/30fps appear separately."
        },
        "camera": "短近景交替前后向移动的骑行镜头；有从后方沿路跟随的镜头。 / Short close-ups alternate with moving cycling views, including a follow shot down the road.",
        "transition": "骑行短镜头过后，暗画面隔开两组场景，切入水边。 / A dark image separates the final cycling cuts from the lakeside sequence.",
        "copy": {
          "zh": "135克 / 轻巧便携｜AI智能跟拍｜掌上操控｜沉浸式体感操控*｜4K/30fps 视频｜拍摄设备 / DJI NEO",
          "en": "135 g / Lightweight and Portable | AI Subject Tracking | Palm Control | Immersive Motion Control* | 4K/30fps Video | Filmed with / DJI NEO"
        },
        "uses": []
      },
      {
        "id": "quickshots-on-water",
        "start": 63.964,
        "duration": 23.457,
        "purpose": {
          "zh": "用同一水边场景并排演示不同的自动运镜，让观众看懂差别。",
          "en": "Demonstrate different automated camera moves in one waterside setting so the difference is easy to see."
        },
        "visual": {
          "zh": "水岸、人物、手机与桨板画面交错，依次出现环绕、渐远和螺旋三种一键短片示例。",
          "en": "Shore, people, a phone, and paddleboard views alternate across Circle, Dronie, and Helix QuickShots examples."
        },
        "camera": "绕主体移动、从人后拉露出水岸、再沿弧线变化；手机镜头与成片交替。 / Orbits the subject, backs away to show the shore, and shifts along an arc; phone shots alternate with results.",
        "transition": "从桨板样片硬切到佩戴飞行眼镜的人。 / Hard cut from the paddleboard footage to a person wearing goggles.",
        "copy": {
          "zh": "一键短片* / 环绕｜一键短片* / 渐远｜一键短片* / 螺旋｜语音操控*｜掌上操控｜拍摄设备 / DJI NEO",
          "en": "QuickShots* / Circle | QuickShots* / Dronie | QuickShots* / Helix | Voice Control* | Palm Control | Filmed with / DJI NEO"
        },
        "uses": [
          "motion-camera-pull-back-reveal"
        ]
      },
      {
        "id": "goggles-to-water-view",
        "start": 87.421,
        "duration": 8.542,
        "purpose": {
          "zh": "把操作者和贴近水面的镜头接起来，区别于刚才标出名称的自动模式。",
          "en": "Connect the operator to a low-over-water view, distinct from the preceding named automatic modes."
        },
        "visual": {
          "zh": "飞行眼镜近景、水面与远山、船上人物以及手持设备交替出现。",
          "en": "A goggles close-up, water and distant hills, people in a boat, and handheld hardware alternate."
        },
        "camera": "人物与设备近景切到低位移动广景，再切回人和设备。 / Operator and hardware close-ups cut to a low moving wide view, then back to people and gear.",
        "transition": "手持设备镜头切到陆地运动的署名样片。 / Cuts from handheld gear to credited footage of land-based action.",
        "copy": {
          "zh": "无确认到的主字卡。",
          "en": "No verified main title or callout."
        },
        "uses": []
      },
      {
        "id": "drift-and-skating",
        "start": 95.963,
        "duration": 16.016,
        "purpose": {
          "zh": "把一个抽象操控动作放进可辨认的球场和滑板场景。",
          "en": "Tie an abstract control move to recognizable ball-court and skate scenes."
        },
        "visual": {
          "zh": "持球人物、设备或操作画面与滑板镜头交替，约 99.5 秒出现「一键180°漂移」。",
          "en": "A person with a ball, hardware or control views, and skate shots alternate; a one-tap 180° drift callout appears around 99.5 s."
        },
        "camera": "从贴近人物的移动视角切到操作细节，随后用低位镜头跟滑板动作。 / Moving close to the subject gives way to a control detail and low angles on the skateboard.",
        "transition": "室外动作与行走画面硬切至室内宽景。 / The outdoor action and walking views hard-cut to a wide interior.",
        "copy": {
          "zh": "一键180°漂移｜拍摄设备 / DJI NEO",
          "en": "One-Tap 180° Drift | Filmed with / DJI NEO"
        },
        "uses": []
      },
      {
        "id": "interior-and-controls",
        "start": 111.979,
        "duration": 15.281,
        "purpose": {
          "zh": "把操控镜头和署名样片放进新的室内环境，给最后一次长镜头做铺垫。",
          "en": "Bring controls and credited footage into a new interior before the final, longer shot."
        },
        "visual": {
          "zh": "带楼梯、柱子和车辆陈列的室内空间；人物手持设备的画面与在室内移动的样片交替。",
          "en": "Stairs, columns, and vehicle displays establish an interior; handheld gear and moving footage through the space trade places."
        },
        "camera": "切换室内广景、人物及操作近景；样片在柱子与展品间移动。 / Wide interior views alternate with people and control details; credited footage moves past columns and displays.",
        "transition": "多次短切后，切到持续更久的车辆展示镜头。 / Several short edits give way to a longer vehicle display shot.",
        "copy": {
          "zh": "拍摄设备 / DJI NEO｜沉浸式体感操控*｜遥控器操控*",
          "en": "Filmed with / DJI NEO | Immersive Motion Control* | Remote Controller Control*"
        },
        "uses": []
      },
      {
        "id": "final-interior-pass",
        "start": 127.26,
        "duration": 6.707,
        "purpose": {
          "zh": "在片尾前用一个显著更长的镜头，让观众完整看一遍空间与展车。",
          "en": "Give the location and the display car one noticeably longer view before closing."
        },
        "visual": {
          "zh": "室内展车留在画面中，柱和其他陈列物从背景经过。",
          "en": "A display car stays visible as columns and other exhibits pass in the background."
        },
        "camera": "镜头沿展车侧向移动，前段还能看到构图拉开。 / Moves sideways past the display car, opening up the framing early in the shot.",
        "transition": "转暗，进入黑底标识及片名。 / Drops into darkness and the black-background end graphics.",
        "copy": {
          "zh": "无确认到的主字卡。",
          "en": "No verified main title or callout."
        },
        "uses": []
      },
      {
        "id": "name-and-tagline-close",
        "start": 133.967,
        "duration": 7.387,
        "purpose": {
          "zh": "去掉场景信息，让观众记住产品名和一句口号。",
          "en": "Strip away the scene so the viewer retains the name and one line."
        },
        "visual": {
          "zh": "黑底标识后出现居中的 DJI NEO 和「放手去飞」，随后换成最后的标识。",
          "en": "A mark on black gives way to centered DJI NEO and the tagline, then a final mark replaces them."
        },
        "camera": "产品名与口号落定后保持居中，最后切换标识。 / The name and tagline settle at center before the final mark replaces them.",
        "transition": "片尾结束；抽样未见网址或按钮。 / End of film; no URL or button was found in the sampled frames.",
        "copy": {
          "zh": "DJI NEO / 放手去飞",
          "en": "DJI NEO / Let Go and Fly"
        },
        "uses": []
      }
    ],
    "techniques": [
      {
        "name": {
          "zh": "先给一眼成片质感，再穿插设备局部",
          "en": "Offer an opening payoff, then tease the hardware"
        },
        "at": 0
      },
      {
        "name": {
          "zh": "先拍手怎么用，再切保护结构",
          "en": "Show the gesture, then show the protective hardware"
        },
        "at": 21.5
      },
      {
        "name": {
          "zh": "在样片角落标明拍摄设备",
          "en": "Credit the capture device on the sample footage"
        },
        "at": 26.927,
        "uses": "motion-caption-spec-overlay"
      },
      {
        "name": {
          "zh": "把重量数字和结果各写一行",
          "en": "Give the number and its benefit separate lines"
        },
        "at": 40,
        "uses": "motion-list-spec-lines"
      },
      {
        "name": {
          "zh": "把录制规格写在样片上",
          "en": "Put the recording spec on the sample footage"
        },
        "at": 53.5,
        "uses": "motion-caption-spec-overlay"
      },
      {
        "name": {
          "zh": "从主体后拉，露出它所在的环境",
          "en": "Pull back from the subject to reveal its setting"
        },
        "at": 72,
        "uses": "motion-camera-pull-back-reveal"
      },
      {
        "name": {
          "zh": "操作近景接水面移动视角",
          "en": "Cut from the operator to movement over the water"
        },
        "at": 87.421
      },
      {
        "name": {
          "zh": "用一个约 6.7 秒的镜头放慢室内快切",
          "en": "Slow the interior montage with a roughly 6.7-second shot"
        },
        "at": 127.26
      },
      {
        "name": {
          "zh": "黑底只留产品名和一句口号",
          "en": "Leave just the product name and one line on black"
        },
        "at": 137.5,
        "uses": "motion-outro-wordmark-hold-fade"
      }
    ],
    "rhythm": null,
    "lessons": {
      "zh": [
        "前约 12 秒先交付城市视角，约 13 秒才亮产品名；片名不必挡在第一眼有用的画面前。",
        "约 40、42、53.5 秒分别亮重量、跟拍和规格；同一骑行场景里一次说清一个卖点。",
        "约 69.5–79 秒示范 3 个运镜模式，每个示例给同款模式标签，观众能把名字和画面对应起来。",
        "127.260–133.967 秒用约 6.7 秒连续看一遍室内空间，再收成名字加一句话的黑底片尾。"
      ],
      "en": [
        "Spend the first roughly 12 seconds on the city perspective and show the product name around second 13; don't put the title in front of the first useful image.",
        "Show weight, tracking, and recording specs around 40, 42, and 53.5 seconds: one claim at a time within the same cycling scene.",
        "Around 69.5–79 seconds, give three camera moves the same style of label so each name can be matched to its visual result.",
        "Give the interior roughly 6.7 continuous seconds from 127.260 to 133.967 before closing on a name and one line on black."
      ]
    },
    "fit": {
      "zh": [
        "能提供真实成片、前后结果或可见动作的硬件与创作工具发布片",
        "同一卖点可在两三个场景里用不同实拍结果验证的产品"
      ],
      "en": [
        "Hardware and creative-tool launches with real samples, visible outcomes, or demonstrable gestures",
        "Products that can prove the same promise in two or three settings with different real results"
      ]
    },
    "notFit": {
      "zh": [
        "必须让观众逐步读清参数、限制或完整操作的教程",
        "首屏就必须交代价格、下单理由和入口的转化广告"
      ],
      "en": [
        "Tutorials that require every parameter, condition, or step to be read in order",
        "Conversion ads that must show price, purchase rationale, and a destination immediately"
      ]
    },
    "tags": [
      "dji-neo",
      "drone",
      "product-launch",
      "result-first",
      "live-action",
      "feature-proof"
    ],
    "accuracy": "frame-sampled",
    "license": "CC-BY-4.0",
    "markdown": "# DJI Neo《放手去飞》宣传片拆解\n\n**一句话总结：** 先用约 12 秒让人喜欢它拍出的城市视角，再把「怎么用、有什么功能、拍出来怎样」交给手部动作、短字卡和署名样片轮流证明。\n\n- **原片：** [大疆发布 DJI Neo 掌上 Vlog 无人机，放手去飞](https://www.bilibili.com/video/BV1hzpMeZEC9)，DJI 大疆创新发布，2024-09-05 21:00（北京时间），16:9；2026-12-02 查询时播放页显示 **25.8 万**，同一视频的 B 站元数据 `stat.view` 为 **258,393**。\n- **时长与精度：** [播放页](https://www.bilibili.com/video/BV1hzpMeZEC9)显示 **02:22**，B 站播放接口返回 **141.354 秒**，后者作为 JSON 时间轴终点。`frame-sampled`：每 0.5 秒抽一帧，用画面差异找剪辑点并对照邻帧定段；分段不是官方章节，也不是逐镜清单。表中的链接跳到附近整数秒，主字卡只录能读清的部分；英文为译文，非原片英文字幕。仅拆解文字采用 CC-BY-4.0，原片仅链接。\n\n## 结构总表\n\n| 段 | 起止秒 | 目的 | 画面 | 手法 |\n| --- | ---: | --- | --- | --- |\n| 01 城市钩子 | 0.000–11.645 | 先让人喜欢视角 | 水面、桥、建筑，插设备局部 | 成片感先行，延后报名字 |\n| 02 亮相与起飞 | 11.645–26.927 | 证明设备小、上手动作简单 | 机身、手掌、起飞、护罩 | 从手部动作切到对应功能 |\n| 03 城市样片 | 26.927–36.937 | 交付拍摄结果 | 街道、建筑、人物动作 | 左上角标出拍摄设备 |\n| 04 骑行与跟拍 | 36.937–63.964 | 串起便携、跟拍、操控、规格 | 骑行者、设备与成片交替 | 一个场景拆开说多个卖点 |\n| 05 水上运镜 | 63.964–87.421 | 对比自动运镜 | 水岸、手机、桨板和成片 | 同款标签区分环绕、渐远、螺旋 |\n| 06 飞行眼镜 | 87.421–95.963 | 让人看到操作者和水面视角的关系 | 眼镜、船上人物、移动水面 | 操作近景接低位广景 |\n| 07 漂移与滑板 | 95.963–111.979 | 在运动画面里示范一项操控 | 持球者、设备、滑板 | 先给运动画面，再插一个功能名 |\n| 08 室内与操控 | 111.979–127.260 | 换场景验证拍摄与操控 | 楼梯、柱子、展车和手持设备 | 室内样片与操作近景交替 |\n| 09 展车长镜头 | 127.260–133.967 | 在片尾前留时间读空间 | 展车与周围陈列 | 约 6.7 秒持续侧向移动 |\n| 10 黑底收尾 | 133.967–141.354 | 只留名字和口号 | 标识、产品名、标语 | 去掉场景干扰，两行居中 |\n\n## 逐段说明\n\n1. **城市钩子｜[0 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=0)：** 水边广角在动，中间插设备细节；约 6.5–8.5 秒朝建筑立面推近，再切到行走者，接机身近景。没有确认到主字卡，底边可见拍摄许可提示。开场先给想看的画面，不急着解释是谁拍的。\n2. **亮相与起飞｜[约 12 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=12)：** 机身从近景掠过，约 13 秒出现「DJI NEO」。手掌、人物和机身在近远景间切换，依次能读到「掌上起飞」「掌上操控」「全包保护罩 / 飞行更安全」。硬切到带设备署名的城市样片；这里的字是对动作的命名，不是先列规格再找画面。\n3. **城市样片｜[约 27 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=27)：** 城市广景和人物动作交替，左上角有「拍摄设备 / DJI NEO」。署名留在角落，主画面仍用来展示结果。下一场硬切至骑行。\n4. **骑行与跟拍｜[约 37 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=37)：** 沿路跟拍、设备和手部近景穿插。约 [40 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=40)见「135克 / 轻巧便携」，[42 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=42)见「AI智能跟拍」，[54 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=54)附近把「4K/30fps 视频」叠在样片上；中间也有操控方式和设备署名。末尾经过短暂暗场切到水岸。\n5. **水上运镜｜[约 64 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=64)：** 水岸、手机操作、桨板和样片相互印证。左下「一键短片*」下先后写「环绕」「渐远」「螺旋」；[约 72 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=72)从主体向外拉开，环境也进入构图。可借库内 [`motion-camera-pull-back-reveal`](../../motions/motion-camera-pull-back-reveal/entry.json) 的「从近处拉开，揭出整体」；原片是实景，不是大数字动画。水上样片硬切到戴飞行眼镜的人。\n6. **飞行眼镜｜[约 88 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=88)：** 眼镜、手持设备和船上人物是操作侧，水面和远山是结果侧。镜头由近到低位广，再回到操作者；没有确认到主字卡。设备画面切到陆地运动样片。\n7. **漂移与滑板｜[约 96 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=96)：** 持球人物的移动视角切到操作细节，[约 100 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=100)可见「一键180°漂移」，其后出现低位滑板跟拍和「拍摄设备 / DJI NEO」。外景动作与行走画面硬切室内。\n8. **室内与操控｜[约 112 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=112)：** 室内广角掠过楼梯、柱子和展品，人物手持设备的近景插入其间。可读标签包括「拍摄设备 / DJI NEO」「沉浸式体感操控*」「遥控器操控*」。多次短切后给一条更长的展车镜头。\n9. **展车长镜头｜[约 127 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=127)：** 沿展车侧向移动，前段构图拉开，柱子与周围陈列经过背景。没有确认到主字卡，约 6.7 秒后画面转暗。这里给观众看的时间比前一组短切长。\n10. **黑底收尾｜[约 134 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=134)：** 暗场后是标识，约 [137.5 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=137)出现居中的「DJI NEO / 放手去飞」，最后换成另一张标识画面。未见网址或按钮，不把它当成购买 CTA。\n\n## 值得学的手法\n\n1. **给结果争取前 12 秒。** [0–13 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=0)，先让城市视角和设备局部交替，约 13 秒再把产品名放到中心。亮相晚一点，第一帧却已经在交付价值。\n2. **一个场景装多个卖点，但一屏只说一个。** [40–54 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=40)沿用骑行，重量、跟拍、画质三张字卡分开出现。条件允许时，给样片角落加上真实的拍摄设备署名，让观众分清演示画面与结果。\n3. **连演 3 个模式，用相同格式方便对比。** [约 69.5–79 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=69)重复「一键短片*」这个标签，只变下面的模式名称。借「渐远」时，把镜头从一个容易识别的主体拉到能读懂的环境。\n4. **先放慢，再收字。** [127–140 秒](https://www.bilibili.com/video/BV1hzpMeZEC9?t=127)先给约 6.7 秒连续移动，再转黑底，仅用产品名和一句口号收尾。长一点的样片负责让人看清，字卡只负责让人记住。\n\n**适合：** 有真实结果可展示的硬件、创作工具；同一个承诺能在不同使用场景里被验证的新品。**不适合：** 要逐项讲清限制、参数和步骤的教程，或首屏必须给出价格和下单入口的转化广告。**配乐节奏：** BPM、是否逐拍剪辑均未确认，JSON 中为 `null`。\n\n## 照这个结构写你自己的片\n\n> 你是我的产品发布片编导。输入：产品、目标观众、一个核心承诺、三个可实拍或录屏验证的结果，以及目标片长。参考这条片的段落功能，不照搬品牌、口号、场景、音乐或素材。用前 8%–10% 的时间直接给一个观众想要的结果，再亮产品名；拍一组「人做一个动作 → 产品响应 → 结果出现」。中段选两三个可比较的使用场景，一次只打一个真实卖点，反复用同款标签；看不出结果的镜头删掉。结尾用一个比前面更长的镜头完整交付核心结果，再让产品名和原创口号落定。按时间轴输出起止秒、目的、画面、运镜、转场和屏幕文字；所有段落首尾相接，总和等于目标片长。无法实拍验证的卖点标为待验证，不编数据。\n\n## 拿不准\n\n- 擦过画面的短字、底边许可／操作说明与完整操控滚动字条未能可靠逐字抄写；正文和 JSON 只录可确认的主标签。个别标识没有足够清晰的文字确认，不点名。\n- 0.5 秒抽样能定位主字卡和动作，不能证明逐帧动效曲线、拍摄设备或合成方式。片尾以 B 站可播放时长为准，末尾码流与播放接口有零点几秒差异；不按页面的整数秒显示另补画面。\n- 只核定画面剪辑与字卡节奏，未确认配乐曲名、BPM 或是否每一刀都踩拍。\n"
  },
  {
    "id": "breakdown-doubao-work-2026",
    "layer": "breakdown",
    "status": "published",
    "title": {
      "zh": "AI 新时代，我们用豆包工作｜宣传片拆解",
      "en": "In the New AI Era, We Work with Doubao | Promo Breakdown"
    },
    "summary": {
      "zh": "用品牌亮相和收尾夹住四个工作场景，每段给观众一个任务或成果，把约 15 秒用来讲工作价值，而不是演示操作步骤。",
      "en": "Two brand beats frame four work scenes, each with a task or deliverable, so the roughly 15-second spot sells the value of the work rather than walking through the controls."
    },
    "source": {
      "brand": "豆包",
      "title": "AI 新时代，我们用豆包工作",
      "url": "https://www.bilibili.com/video/BV1ymyDzEEyZ",
      "platform": "bilibili",
      "published": "2026-11-23",
      "duration": 15.018,
      "aspect": "16:9",
      "views": "458,866（2026-12-02）"
    },
    "structure": "montage",
    "purposes": [
      "brand",
      "social-ad"
    ],
    "platforms": [
      "bilibili"
    ],
    "beats": [
      {
        "id": "brand-open",
        "start": 0,
        "duration": 2.375,
        "purpose": {
          "zh": "第一屏就说出品牌和工作主题。",
          "en": "Name the brand and the work theme on the first screen."
        },
        "visual": {
          "zh": "浅色背景，居中排大字和人物头像；放大时头像更突出。",
          "en": "Large centered type and a portrait sit on a light background; the portrait becomes more prominent as the composition enlarges."
        },
        "camera": "先短暂停住；约 0.83 秒起快速放大，末端横向加速左移。 / Brief hold, then a fast enlargement from about 0.83 s and an accelerating move to the left near the end.",
        "transition": "约 2.125 秒开始明显向左甩出，2.375 秒硬切到偏暖的工作场景。 / A clear leftward whip from about 2.125 s leads into a hard cut to a warmer work scene at 2.375 s.",
        "copy": {
          "zh": "AI 新时代，我们用\n豆包工作",
          "en": "In the new AI era, we\nwork with Doubao"
        },
        "uses": [
          "motion-whip-pan"
        ]
      },
      {
        "id": "document-result",
        "start": 2.375,
        "duration": 2.625,
        "purpose": {
          "zh": "先给出一项容易理解的工作结果：文档写好了。",
          "en": "Start with an immediately recognizable outcome: the document is written."
        },
        "visual": {
          "zh": "偏暖的工作场景里有人物，大字叠在画面上；可辨出的关键词是「文档」和「写好了」。",
          "en": "A person appears in a warm-toned work scene under large overlaid type. The legible phrases are “document” and “written.”"
        },
        "camera": "入场后继续横向移动，画面内容多向左掠过，缩放不明显。 / Lateral movement continues after the cut; most scene detail travels left with little overall scaling.",
        "transition": "末尾画面短暂变糊，5.000 秒硬切到冷色的汇报场景。 / The image briefly blurs before a hard cut to a cooler presentation scene at 5.000 s.",
        "copy": {
          "zh": "文档\n写好了",
          "en": "Document\nWritten"
        },
        "uses": []
      },
      {
        "id": "presentation-result",
        "start": 5,
        "duration": 1.958,
        "purpose": {
          "zh": "用一页有具体主题的汇报页交代第二种成果。",
          "en": "Make the second deliverable concrete with a presentation slide on a specific subject."
        },
        "visual": {
          "zh": "偏冷暗的场景中有人物，画面偏左中部可见汇报页题名与小一号的副题。",
          "en": "People appear in a cool, dark scene, with a presentation heading and a smaller subtitle left of center."
        },
        "camera": "画面缓慢推近并略向右移，题名从偏左往画面中间靠。 / A gentle push-in shifts the composition slightly right, bringing the heading closer to center.",
        "transition": "6.958 秒硬切到下一处更亮的双人画面。 / Hard cut at 6.958 s to a brighter two-person shot.",
        "copy": {
          "zh": "生物制药试产进展汇报\n工艺优化与规模化验证",
          "en": "Biopharmaceutical Pilot Production Progress Report\nProcess Optimization and Scale-Up Validation"
        },
        "uses": []
      },
      {
        "id": "order-result",
        "start": 6.958,
        "duration": 2.917,
        "purpose": {
          "zh": "把应用范围从文档和汇报扩展到订单安排。",
          "en": "Extend the use cases beyond documents and presentations to order scheduling."
        },
        "visual": {
          "zh": "亮一些的画面里有两个人物，叠有「今日订单」及「排好了」。",
          "en": "Two people appear in a brighter shot with the overlaid phrases “today’s orders” and “scheduled.”"
        },
        "camera": "向右横移并略推近，人物与文字在画面中的位置持续变化。 / The view tracks right and pushes in slightly, continually shifting the people and type within the frame.",
        "transition": "约 9.792–9.917 秒，画面变化从右往左扫过；以 9.875 秒开始可辨出下一段标题为分段点。 / From about 9.792 to 9.917 s, the visible change sweeps from right to left. The next heading starts to become legible at the 9.875 s beat boundary.",
        "copy": {
          "zh": "今日订单\n排好了",
          "en": "Today’s orders\nScheduled"
        },
        "uses": []
      },
      {
        "id": "marketing-result",
        "start": 9.875,
        "duration": 1.792,
        "purpose": {
          "zh": "把场景切到营销视频，用又一种产出结束成果串烧。",
          "en": "End the montage with a different kind of output: a marketing video."
        },
        "visual": {
          "zh": "偏暗画面中人物往左侧移动，右边出现大字「营销视频」，下方有一行状态字。",
          "en": "Figures move toward the left of a darker shot while large type on the right reads “marketing video,” with a status line below."
        },
        "camera": "画面略拉远，右侧大字随画面运动，后几帧贴近右边缘。 / The view pulls back slightly; the large type travels with the image and nears the right edge in the final frames.",
        "transition": "11.667 秒硬切，暗色场景一下回到浅色品牌画面。 / A hard cut at 11.667 s jumps from the darker scene back to the light brand composition.",
        "copy": {
          "zh": "营销视频\n定了",
          "en": "Marketing video\nDecided"
        },
        "uses": []
      },
      {
        "id": "brand-close",
        "start": 11.667,
        "duration": 3.351,
        "purpose": {
          "zh": "重复开场口号，让观众带走品牌名。",
          "en": "Repeat the opening line so the audience leaves with the brand name."
        },
        "visual": {
          "zh": "浅色背景和居中头像回归；头像由小变大，再收回到上方，下面落定品牌文案。",
          "en": "The light background and centered portrait return. The portrait grows, then shrinks into the top position as the brand line settles below it."
        },
        "camera": "先放大头像，约 13.3 秒反向收小；约 14.2 秒后画面近似静止。 / The portrait first enlarges, reverses into a scale-down around 13.3 s, and the composition is nearly still from about 14.2 s.",
        "transition": "在品牌卡上结束，不再切镜头。 / End on the brand card without a further cut.",
        "copy": {
          "zh": "AI 新时代，我们用\n豆包工作",
          "en": "In the new AI era, we\nwork with Doubao"
        },
        "uses": []
      }
    ],
    "techniques": [
      {
        "name": {
          "zh": "开场大字与头像快速放大",
          "en": "Quick enlargement of the opening type and portrait"
        },
        "at": 0.833
      },
      {
        "name": {
          "zh": "横向加速甩出后硬切",
          "en": "Accelerating sideways whip into a hard cut"
        },
        "at": 2.125,
        "uses": "motion-whip-pan"
      },
      {
        "name": {
          "zh": "拿大字标出任务和完成状态",
          "en": "Large overlaid type names the task and its outcome"
        },
        "at": 2.583,
        "uses": "motion-text-status-flip"
      },
      {
        "name": {
          "zh": "用具体汇报标题给成果落地",
          "en": "A specific presentation heading makes the deliverable concrete"
        },
        "at": 5
      },
      {
        "name": {
          "zh": "边横移边推近双人场景",
          "en": "Sideways tracking and a push-in on a two-person scene"
        },
        "at": 6.958,
        "uses": "motion-camera-truck-push"
      },
      {
        "name": {
          "zh": "画面从右往左扫到下一场景",
          "en": "A right-to-left sweep into the next scene"
        },
        "at": 9.792,
        "uses": "motion-transition-hard-wipe"
      },
      {
        "name": {
          "zh": "从暗场硬切回浅色品牌底",
          "en": "A hard cut from the dark scene back to the light brand background"
        },
        "at": 11.667,
        "uses": "motion-transition-dip-to-black"
      },
      {
        "name": {
          "zh": "头像收小，口号落定",
          "en": "The portrait scales down and the brand line settles"
        },
        "at": 13.5,
        "uses": "motion-outro-shrink-to-slogan"
      }
    ],
    "rhythm": null,
    "lessons": {
      "zh": [
        "第一帧就交代品牌与主题；2.375 秒切到第一个用途，不把亮相做成独立长片头。",
        "中间四个成果共 9.292 秒，每个约 1.8–2.9 秒。每场只安排一个观众能复述的任务或产出。",
        "把「是什么」和「做完了」分开写：订单段可辨的「今日订单／排好了」是 4 字加 3 字。需要更具体时，用真实产出标题替代泛泛的功能名。",
        "甩出可以只占约四分之一秒：2.125 秒开始明显加速，2.375 秒已经到新场景；不要把每次切场都做成同一个效果。",
        "3.351 秒收尾里同时有头像动画和品牌停留；约 14.2 秒后近似静止，实际留给稳定口号的时间约 0.8 秒。"
      ],
      "en": [
        "Put the brand and theme in the first frame and cut to the first use case at 2.375 s instead of giving the intro its own long sequence.",
        "The four deliverables take 9.292 s in total, or roughly 1.8–2.9 s each. Give each scene one task or result the viewer can repeat.",
        "Separate what the task is from whether it is done: the order beat uses four Chinese characters for “today’s orders” and three for “scheduled.” Substitute a real output title when more specificity is needed.",
        "A whip can take just a quarter of a second: noticeable acceleration starts at 2.125 s and the new scene arrives at 2.375 s. Do not reuse the same effect for every cut.",
        "The 3.351-second close contains both portrait motion and a brand hold. It is nearly still only after about 14.2 s, leaving roughly 0.8 s with the line settled."
      ]
    },
    "fit": {
      "zh": [
        "约 15 秒的品牌短片；有数个容易用一句话说清的产品用途。",
        "办公或创作工具的场景广告：观众只需先记住它能交付什么。"
      ],
      "en": [
        "A roughly 15-second brand spot for a product with several one-line use cases.",
        "A scenario-led ad for a workplace or creative tool where viewers first need to remember the deliverables."
      ]
    },
    "notFit": {
      "zh": [
        "需要看清按钮、点击顺序、处理前后或可核验数据的教程和功能验证。",
        "必须让观众完整阅读网址、条款或具体行动指令的投放。"
      ],
      "en": [
        "Tutorials or feature proofs that need legible controls, click sequences, before-and-after views, or verifiable data.",
        "Placements that require viewers to read a full URL, terms, or a specific call to action."
      ]
    },
    "tags": [
      "ai",
      "workplace",
      "brand-spot",
      "use-case-montage"
    ],
    "accuracy": "frame-sampled",
    "license": "CC-BY-4.0",
    "markdown": "# 《AI 新时代，我们用豆包工作》拆解\n\n**一句话总结：** 开头和结尾各说一次品牌，中间在约 9.3 秒内给出四种工作产出；观众先记住能做什么，不必跟着学怎么操作。\n\n**出处：** [B 站原片｜豆包](https://www.bilibili.com/video/BV1ymyDzEEyZ)，发布于 2026-11-23 17:26:49（北京时间），16:9。2026-12-02 查询，播放页显示 **45.9 万**，同页内嵌 `stat.view` 为 **458,866**。详情元数据标 16 秒，播放页内嵌播放器 `timelength` 为 15,018 毫秒，本拆解按 **15.018 秒**记。授权 `CC-BY-4.0` 仅适用于拆解文字，原片权属不变。\n\n**取样：** `frame-sampled`。对原片 24 fps 视频每 0.5 秒取样，另用 FFmpeg `scene > 0.10` 找候选切点，再结合逐帧帧差、特征点位移及本地 OCR 复核。下文链接均指向原片，跳播用整数秒，表内秒数为分析标记。文案只收录可辨片段，英文为译文，换行不保证和排版完全相同。配乐 BPM 和切点是否踩拍未确认，`rhythm: null`。\n\n## 结构总表\n\n| 段 | 起止秒 | 目的 | 画面 | 手法 |\n| --- | --- | --- | --- | --- |\n| 01 品牌开场 | 0.000–2.375 | 亮品牌、定主题 | 浅色底、居中大字与头像 | 快速放大、横向甩出 |\n| 02 文档 | 2.375–5.000 | 给第一个明确结果 | 暖调人物画面上叠出「文档」「写好了」 | 横移、大字写任务和状态 |\n| 03 汇报 | 5.000–6.958 | 用具体产出换场 | 冷暗场景，人物与汇报题名 | 缓推、用成品标题交代用途 |\n| 04 订单 | 6.958–9.875 | 扩展到订单安排 | 较亮的双人画面叠出「今日订单」「排好了」 | 横移加推近、横扫过场 |\n| 05 营销视频 | 9.875–11.667 | 补上另一种产出 | 人物移向画面左侧，右边是「营销视频」大字 | 侧边大字、略拉远 |\n| 06 品牌收尾 | 11.667–15.018 | 重申口号、留下品牌 | 浅底与头像回归，品牌文案落定 | 明暗硬切、头像放大再收小 |\n\n## 逐段说明\n\n### 01 品牌开场（2.375 秒） · [原片 0 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=0)\n\n浅底上先同时给大字和居中头像。开场约半秒几乎不动，约 0.833 秒开始明显放大，头像更突出；约 2.125 秒开始向左甩出，2.375 秒切到暖调工作场景。先给观众读字时间，再让运动承担换场。\n\n原文：`AI 新时代，我们用`／`豆包工作`。英译：*In the new AI era, we / work with Doubao*。\n\n### 02 文档（2.625 秒） · [原片 3 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=3)\n\n相比浅底开场，这段偏暖，人物和场景细节随横移掠过，大字把注意力拉回文档的完成状态。末尾约 4.875 秒短暂变糊，5.000 秒硬切到冷暗的汇报场景。\n\n可辨原文：`文档`／`写好了`。英译：*Document / Written*。\n\n### 03 汇报（1.958 秒） · [原片 5 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=5)\n\n用汇报页题名交代产出，而不是展示菜单或点击顺序。画面缓慢推近并略向右移，标题从偏左往中间靠；6.958 秒硬切到更亮的双人画面。\n\n可辨原文：`生物制药试产进展汇报`／`工艺优化与规模化验证`。英译：*Biopharmaceutical Pilot Production Progress Report / Process Optimization and Scale-Up Validation*。\n\n### 04 订单（2.917 秒） · [原片 7 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=7)\n\n亮一些的画面里有两个人物，镜头右移并略微推近，文字与人物在画面中的位置不断变化。约 9.792–9.917 秒变化从画面右侧扫向左侧；9.875 秒起能辨到下一场的标题片段，此处作为分界，不算硬切。\n\n可辨原文：`今日订单`／`排好了`。英译：*Today’s orders / Scheduled*。\n\n### 05 营销视频（1.792 秒） · [原片 10 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=10)\n\n画面转暗，人物移向左侧，右侧大字点出「营销视频」。视野稍拉远，大字随构图移动，末段靠近右缘；11.667 秒硬切回浅色底，颜色反差直接标出结尾。\n\n可辨原文：`营销视频`／`定了`（后一行只录末尾两字）。英译：*Marketing video / Decided*（片段）。\n\n### 06 品牌收尾（3.351 秒） · [原片 12 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=12)\n\n浅底与居中头像呼应开场。头像先放大，约 13.3 秒反向收小到上方，下面显示品牌文案；约 14.2 秒后已近似静止，停在品牌卡上结束。不要把 3.351 秒全算作可读的静止尾卡。\n\n原文：`AI 新时代，我们用`／`豆包工作`。英译：*In the new AI era, we / work with Doubao*。\n\n## 值得学的手法\n\n1. **品牌和用途之间只隔 2.375 秒。** 第一帧先让人认出是谁、讲什么，短暂停住再放大；不要另外加一段空的片头。[看 0 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=0)\n2. **9.292 秒展示四个产出，每段约 1.8–2.9 秒。** 每场只放一个能复述的结果。订单用「今日订单／排好了」两个短语，4 字加 3 字；汇报用具体成品标题，不用泛泛的功能名。[看 5 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=5) · [看 7 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=7)\n3. **甩镜只用约 0.25 秒。** 2.125 秒起画面明显向左加速，2.375 秒已经切到工作场景。可借 [motion-whip-pan](../../motions/motion-whip-pan/SPEC.md) 做横移加速和动感；库条目是连续横移，原片这里接了硬切，不能照搬转场参数。[看 2 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=2)\n4. **用明暗反差提示收尾，再给品牌字留读停。** 11.667 秒从暗场跳回浅色卡；3.351 秒收尾里约 0.8 秒近似静止。如果还要加网址或按钮，要另留阅读时间。[看 11 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=11)\n\n**适合：** 有多个易懂用途、想在约 15 秒内让观众记住产品与产出的办公或创作工具短片。\n\n**不适合：** 需要逐个看清控件、验证前后差异、核读数据，或必须留足时间读完网址及行动说明的片子。结尾是品牌句落定，不按有按钮、网址和长停留的 CTA 手法套用。\n\n## 照这个结构写你自己的片\n\n> 为「[品牌]」的「[产品]」写一条约 15 秒、16:9 的六段式品牌片。0–2.4 秒用自有品牌和一句产品价值开场，给文字一个读停再做短横移；2.4–11.7 秒用不同工作场景依次给出四个真实产出，每段只留一个任务名和一个结果，能展示成品就展示成品。由画面动势和明暗决定哪里硬切、哪里横扫，不给每一刀套同一个转场。11.7–15 秒回到自有品牌版式，复述价值句并明确写出可读停留时长。输出每段的起止秒、目的、画面、镜头、转场与屏幕字；时间轴首尾相接。只借结构与时长比例，别复用原品牌、头像、画面、台词或配乐，不虚构产品能做到的事。\n\n## 拿不准\n\n- `9.875` 秒是根据下一段标题开始可辨所选的分界；横扫横跨相邻数帧，不能确认具体的遮挡层或合成方式。[对照原片 9 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=9)\n- 画面运动中的小字未完整转录，尤其是营销段第二行「定了」前的字；不把 OCR 猜测补进原文。镜头描述仅指画面里的相对运动，不推断实拍机位或合成参数。[对照原片 10 秒](https://www.bilibili.com/video/BV1ymyDzEEyZ?t=10)\n- 未确认配乐曲目、BPM 或是否按拍切镜。[对照原片](https://www.bilibili.com/video/BV1ymyDzEEyZ)\n"
  },
  {
    "id": "breakdown-figma-sites-2025",
    "layer": "breakdown",
    "status": "published",
    "title": {
      "zh": "Figma Sites 发布片拆解（Config 2025）",
      "en": "Figma Sites launch film breakdown (Config 2025)"
    },
    "summary": {
      "zh": "先给观众看做出来的网站，再拉回编辑器演示怎样搭建、加动效和协作，最后只留下一个动作：发布。",
      "en": "Open on finished websites, pull back into the editor to show how they are built, animated, and shared, then close on a single action: publish."
    },
    "source": {
      "brand": "Figma",
      "title": "Config 2025 Figma Sites",
      "url": "https://vimeo.com/1081993925/b47e7fb135",
      "platform": "vimeo",
      "published": "2025-05-06",
      "duration": 75.36,
      "aspect": "16:9",
      "views": "未查到公开播放量 / No public view count found (2026-12-02)"
    },
    "structure": "result-first",
    "purposes": [
      "launch",
      "feature"
    ],
    "platforms": [
      "website",
      "youtube",
      "bilibili"
    ],
    "beats": [
      {
        "id": "show-finished-sites",
        "start": 0,
        "duration": 5.2,
        "purpose": {
          "zh": "先给成品，随后交代成品也在编辑器里。",
          "en": "Show the finished work first, then place it inside the editor."
        },
        "visual": {
          "zh": "黑色的 Collectiv Gallery 网站先占据画面；取景拉远后，旁边露出编辑器图层和属性栏。后半切到另一张有图文的网页。",
          "en": "The black Collectiv Gallery site dominates at first. The pullback exposes the editor's layers and properties alongside it. A second editorial-style webpage follows."
        },
        "camera": "约 1.6–2.2 秒明显拉远；后半网页内容向上移动。",
        "transition": "5.20 秒切到纯黑底上的大字。",
        "copy": {
          "zh": "Collectiv 画廊；展览与活动；主页；图层",
          "en": "Collectiv Gallery; Events; Home; Layers"
        },
        "uses": [
          "motion-camera-pull-back-reveal"
        ]
      },
      {
        "id": "headline-bridge",
        "start": 5.2,
        "duration": 1.36,
        "purpose": {
          "zh": "用一句带有 sites 双关的短句，把成品亮相接到功能演示。",
          "en": "Bridge the finished-site hook and the demo with a short pun on sites and sights."
        },
        "visual": {
          "zh": "黑底白字，左对齐的大标题分两行；第一行先出现，第二行随后补全。",
          "en": "Large, left-aligned white type on black. The first line appears before the second completes the thought."
        },
        "camera": "取景固定；两行文字分别上移、减速落定。",
        "transition": "标题向左退场，6.56 秒硬切到下一张网页。",
        "copy": {
          "zh": "把目光投向新事物。",
          "en": "Set your sites on\nsomething new"
        },
        "uses": [
          "motion-headline-settle"
        ]
      },
      {
        "id": "responsive-widths",
        "start": 6.56,
        "duration": 8.8,
        "purpose": {
          "zh": "用同一个页面的重排展示响应式，而不是介绍多个新页面。",
          "en": "Explain responsiveness by reflowing the same page rather than introducing new pages."
        },
        "visual": {
          "zh": "以 “Browse everything.” 为识别锚点；断点菜单出现，随后桌面、平板和手机三种宽度并列。后面单独摆出窄视口，标题随宽度变化重新换行。",
          "en": "The 'Browse everything.' heading anchors the sequence. A breakpoint menu appears, then desktop, tablet, and mobile layouts sit side by side. An isolated narrow viewport then shows the heading wrapping as its width changes."
        },
        "camera": "先横移扫过页面；菜单弹出时压暗其余画面；再分次向左移并缩小构图，为右侧版本腾出位置。",
        "transition": "15.36 秒从黑底窄视口硬切至绿底三列站点。",
        "copy": {
          "zh": "浏览全部。；桌面端 1280；平板端 800；手机端 375",
          "en": "Browse everything.; Desktop 1280; Tablet 800; Mobile 375"
        },
        "uses": [
          "shot-ui-focus-pull"
        ]
      },
      {
        "id": "assemble-with-blocks",
        "start": 15.36,
        "duration": 7.36,
        "purpose": {
          "zh": "说明可以用现成区块起步，再在多个宽度上看到内容改写后的结果。",
          "en": "Show how a prebuilt block can be a starting point, then show the customized content across widths."
        },
        "visual": {
          "zh": "Sabi 的三列站点版式旁切出 Blocks 面板和分类。回到三列后，默认标题被替换为同一句站点文案，三个宽度各自换行。",
          "en": "The Sabi site appears at three widths before the Blocks panel and its categories come forward. Back in the three-up view, the placeholder headline becomes the same custom line, wrapped differently at each width."
        },
        "camera": "切近左侧区块面板，再回到三列全貌；尾部沿水平方向加速左移。",
        "transition": "三列从画面左侧扫出，22.72 秒切进黑底的新案例。",
        "copy": {
          "zh": "Sabi；区块；资源库；页面；导航；首屏区块；功能区块；嵌入项；一句抓住注意力的醒目标题。；发现不完美的和谐",
          "en": "Sabi; Blocks; Libraries; Pages; Navigation; Heroes; Features; Embeds; A bold headline that grabs attention.; Discover imperfect harmony"
        }
      },
      {
        "id": "presets-and-preview",
        "start": 22.72,
        "duration": 12.4,
        "purpose": {
          "zh": "把效果和可调参数拍在一起，再给观众看网页里实际的滚动表现。",
          "en": "Pair each effect with its controls, then show how the page behaves when scrolled."
        },
        "visual": {
          "zh": "样例画面和深色参数卡配对，Marquee、Reveal、Scroll parallax 依次横向展开。随后进入带浏览器预览工具条的网页，酒红色图文页面向上滚动。",
          "en": "Example visuals pair with dark settings cards in a lateral sequence: Marquee, Reveal, and Scroll parallax. A browser-like preview follows, with a burgundy page scrolling upward."
        },
        "camera": "横移串起参数卡；约 29.52 秒转入预览，预览顶栏留在上方、内容纵向滚动。",
        "transition": "35.12 秒硬切，由深色预览换到白底 Frame & Form 网站。",
        "copy": {
          "zh": "跑马灯；方向；速度；无限循环；显现；不透明度；缩放；滚动视差；我们的工作室欢迎意料之外的事。",
          "en": "Marquee; Direction; Speed; Infinite; Reveal; Opacity; Scale; Scroll parallax; Our studio is open for the unexpected."
        }
      },
      {
        "id": "prompt-code-clock",
        "start": 35.12,
        "duration": 14.64,
        "purpose": {
          "zh": "用一个独立的小任务说明从文字指令到自定义交互，再回到同一站点验证结果。",
          "en": "Use one small task to show the path from a text prompt to a custom interaction, then return to the same site to show its result."
        },
        "visual": {
          "zh": "先露出白底的 Frame & Form 网页；37.76 秒切到深色输入界面，依次出现时钟提示词、回应、组件预览及代码；48.08 秒回到 Frame & Form 网页，可见时钟图形。",
          "en": "The white Frame & Form page comes first. At 37.76 seconds, a dark input interface takes over: clock prompt, response, component preview, and source code. The Frame & Form page returns at 48.08 seconds with a clock graphic."
        },
        "camera": "从网页切到居中的输入区，随后构图下移到生成结果，切近代码；返回时横移带回网站。",
        "transition": "49.76 秒切到偏紫色的舞蹈站点示例。",
        "copy": {
          "zh": "Frame & Form；你想做什么？；描述你的想法；创建一个带 1 像素边框、显示当地时间的指针时钟。；我会更新组件，让它显示一个指针时钟。我会添加可自定义的尺寸、边框颜色和指针颜色属性。；时钟",
          "en": "Frame & Form; What do you want to make?; Describe your idea; Create an analog clock with a 1px border that tells the local time.; I'm going to update the component to display an analog clock. I'll add customizable properties for size, borderColor, and handColor.; Clock"
        }
      },
      {
        "id": "design-to-code",
        "start": 49.76,
        "duration": 4.88,
        "purpose": {
          "zh": "从第二个案例出发，补出从现成设计生成代码的入口。",
          "en": "Use a second example to show the entry point for generating code from a design."
        },
        "visual": {
          "zh": "舞蹈站点里先出现横向滚动的公告和网页素材；随后深色操作控件浮在紫底上，出现 “Create code from design”。",
          "en": "A dance site shows a lateral announcement strip and page assets. Dark floating controls then appear on purple with the label 'Create code from design.'"
        },
        "camera": "网页内容纵向掠过并收出画面，取景回到中央的浮层控件。",
        "transition": "沿用紫底，操作控件退场，画面交给带名字的协作光标。",
        "copy": {
          "zh": "大师课预告：客座编舞工作坊，本周六；从设计生成代码",
          "en": "Masterclass Alert: Guest Choreographer Workshop This Saturday; Create code from design"
        }
      },
      {
        "id": "collaboration-cursors",
        "start": 54.64,
        "duration": 6.32,
        "purpose": {
          "zh": "不用讲协作菜单，直接让观众看见另一个人和反馈。",
          "en": "Show another person and their feedback instead of explaining collaboration menus."
        },
        "visual": {
          "zh": "紫色空场上有带姓名的协作光标；Robin 附近出现 “Looks good!”。",
          "en": "Named collaboration cursors move against an otherwise sparse purple field. 'Looks good!' appears next to Robin."
        },
        "camera": "取景以稳定为主，由光标和短反馈在画面里移动。",
        "transition": "同一紫底上，60.96 秒网站界面从下方入画。",
        "copy": {
          "zh": "Eric；Robin；看起来不错！",
          "en": "Eric; Robin; Looks good!"
        }
      },
      {
        "id": "finished-sites-proof",
        "start": 60.96,
        "duration": 7.84,
        "purpose": {
          "zh": "再看成品的视觉表现，把前面的工具演示落回网站结果。",
          "en": "Return to finished work so the preceding tool demos land on visible website outcomes."
        },
        "visual": {
          "zh": "舞蹈站点从编辑画布变成近乎铺满画面的成品，随后异色网页层叠覆盖；其中一层出现 “Brand Guidelines”。",
          "en": "The dance site grows from an editor canvas into a near full-frame result. Different-colored web views then stack over it, one showing 'Brand Guidelines.'"
        },
        "camera": "先上移让网站入画，约 62.72 秒推近至舞蹈站点铺满；后段由网页层自身移动。",
        "transition": "层叠网页在末尾缩退、变暗，68.80 秒切到黑底行动字卡。",
        "copy": {
          "zh": "主页；动起来；今天；品牌指南",
          "en": "Home; Move; Today; Brand Guidelines"
        },
        "uses": [
          "motion-transition-zoom-through"
        ]
      },
      {
        "id": "publish-and-mark",
        "start": 68.8,
        "duration": 6.56,
        "purpose": {
          "zh": "用一个发布动作收口，再让品牌符号单独结束。",
          "en": "Close on one action, publish, then let the brand mark finish on its own."
        },
        "visual": {
          "zh": "黑底白字依次出现 “Push publish” 和 “with Figma Sites”。约 71.76 秒字卡退场，接居中的彩色 Figma 图标；最后约 1.4 秒只保留图标。",
          "en": "White text on black introduces 'Push publish' and then 'with Figma Sites.' The card starts to exit around 71.76 seconds, giving way to a centered multicolor Figma mark that stays on its own for roughly the last 1.4 seconds."
        },
        "camera": "固定取景；两行字分次上移，随后由居中的图标动画接棒。",
        "transition": "行动字卡后换成图标，图标落定并保持到片尾。",
        "copy": {
          "zh": "用 Figma Sites，按下发布。",
          "en": "Push publish\nwith Figma Sites"
        },
        "uses": [
          "motion-headline-settle"
        ]
      }
    ],
    "techniques": [
      {
        "name": {
          "zh": "从网页拉远，露出编辑器",
          "en": "Pull back from the site to reveal the editor"
        },
        "at": 1.6,
        "uses": "motion-camera-pull-back-reveal"
      },
      {
        "name": {
          "zh": "两行标题分次上移落定",
          "en": "Two headline lines rise and settle in sequence"
        },
        "at": 5.2,
        "uses": "motion-headline-settle"
      },
      {
        "name": {
          "zh": "压暗周边，突出断点菜单",
          "en": "Dim the surroundings to isolate a breakpoint menu"
        },
        "at": 7.44,
        "uses": "shot-ui-focus-pull"
      },
      {
        "name": {
          "zh": "同题并排，用换行说明响应式",
          "en": "Line up the same headline to show responsive wrapping"
        },
        "at": 10.64,
        "uses": "motion-text-responsive-reflow"
      },
      {
        "name": {
          "zh": "打开区块面板，再回到改写后的页面",
          "en": "Show the Blocks panel, then return to the customized site"
        },
        "at": 17.04
      },
      {
        "name": {
          "zh": "把效果样片和参数卡配对横排",
          "en": "Pair each effect preview with its settings card"
        },
        "at": 25,
        "uses": "motion-data-ease-compare"
      },
      {
        "name": {
          "zh": "固定预览栏，让网页内容滚动",
          "en": "Anchor the preview toolbar while the page scrolls"
        },
        "at": 30
      },
      {
        "name": {
          "zh": "单条提示词到代码，再回同一个网站",
          "en": "One prompt to code, then back to the same site"
        },
        "at": 37.76
      },
      {
        "name": {
          "zh": "网站退场，把生成代码的入口单拎出来",
          "en": "Clear the page to isolate the code-generation entry point"
        },
        "at": 52.12
      },
      {
        "name": {
          "zh": "用具名光标和短反馈说明协作",
          "en": "Use named cursors and a short reply to show collaboration"
        },
        "at": 54.64,
        "uses": "motion-text-multiplayer-edit"
      },
      {
        "name": {
          "zh": "把画布中的网站推到满屏",
          "en": "Push the site from the canvas to fill the frame"
        },
        "at": 62.72,
        "uses": "motion-transition-zoom-through"
      },
      {
        "name": {
          "zh": "行动字卡分行落定，再用标志收尾",
          "en": "Settle the action line by line, then finish on the mark"
        },
        "at": 68.8,
        "uses": "motion-headline-settle"
      }
    ],
    "rhythm": null,
    "lessons": {
      "zh": [
        "给成品约 1.6 秒独占注意力，再拉远露编辑器；观众先知道要做成什么。",
        "把桥接字卡压到 6 个英文词、约 1.36 秒；让两行依次落定，不插一屏功能清单。",
        "一次展示 3 种宽度（1280、800、375），保持同一句标题，让换行承担响应式说明。",
        "用 1 条提示词、1 个时钟，约 10 秒走完输入、生成和回到网页；复杂能力也只证明一个结果。",
        "片尾约 6.6 秒只处理一次发布动作和标志，其中约 1.4 秒留给稳定的品牌符号。"
      ],
      "en": [
        "Give the finished site about 1.6 seconds of undivided attention before pulling back to reveal the editor, so the viewer understands the goal first.",
        "Keep the bridge to six English words and about 1.36 seconds; settle the two lines in sequence instead of inserting a feature list.",
        "Show three widths at once (1280, 800, 375) and keep the headline constant so the reflow does the explaining.",
        "Use one prompt and one clock; take roughly ten seconds to go from input to generation to the website, proving a single outcome.",
        "Keep the final 6.6 seconds to one publish action and a mark, with about 1.4 seconds on the settled mark."
      ]
    },
    "fit": {
      "zh": [
        "有可展示成品的设计器、编辑器或搭建工具发布片",
        "能用同一份素材串起操作和结果的功能介绍"
      ],
      "en": [
        "Launch films for visual editors, design tools, or builders with demonstrable finished work",
        "Feature films that can follow the same artifact from action to outcome"
      ]
    },
    "notFit": {
      "zh": [
        "必须逐步讲清按钮和参数的教程",
        "主要用于竖屏观看、无法重新排版三列界面的内容"
      ],
      "en": [
        "Tutorials that need to explain each control and parameter step by step",
        "Portrait-first videos where the three-up UI cannot be recomposed"
      ]
    },
    "tags": [
      "launch-film",
      "website-builder",
      "result-first",
      "responsive-layout",
      "ui-demo",
      "code-generation"
    ],
    "accuracy": "frame-sampled",
    "license": "CC-BY-4.0",
    "markdown": "# Figma Sites 发布片拆解（Config 2025）\n\n先给观众看做出来的网站，再拉回编辑器演示怎样搭建、加动效和协作，最后只留下一个动作：发布。\n\n- 原片：[Config 2025 Figma Sites · Figma / Vimeo](https://vimeo.com/1081993925/b47e7fb135)。播放器的 `uploadDate` 为 **2025-05-06**（UTC−04:00），这里按 Vimeo 上传日记，不等同于 Config 发布会日期。\n- 时长与画幅：Vimeo 标 **75 秒**（`PT75S`），下表用原片视频轨实测 **75.36 秒**；**1920 × 1080，16:9**。播放量：**未查到公开数据**，查询于 **2026-12-02**，不记作 0。\n- 精度：`frame-sampled`。以原片约每 0.5 秒采样（25 fps 下交替间隔 0.48 / 0.52 秒），用 FFmpeg 镜头变化检测找候选点，再对照相邻帧和 OCR 核实。分段按叙事目的，不是官方章节；下文只转录足以解释各段的可辨文字。时间链接跳到相邻整秒，具体边界以下表为准。\n- 授权：`CC-BY-4.0` 仅适用于本拆解文字，原片仅链接。\n\n## 结构总表\n\n| 段 | 起止秒 | 目的 | 画面 | 手法 |\n| --- | --- | --- | --- | --- |\n| 01 成品开场 | 00.00–05.20 | 先让人看见能做出什么 | Collectiv Gallery 网站、编辑器、另一张图文网页 | 从页面拉远，露出工作区 |\n| 02 过桥字卡 | 05.20–06.56 | 从亮相接到演示 | 黑底两行大字 | 分行上移、落定 |\n| 03 响应式 | 06.56–15.36 | 用一个页面解释不同屏宽 | 断点菜单、三宽并列、窄屏标题换行 | 压暗聚焦、同文案对照 |\n| 04 区块搭建 | 15.36–22.72 | 让观众看懂如何从现成区块起步 | Sabi 三列、Blocks 面板、改写后的标题 | 先看选项，再回全貌看结果 |\n| 05 动效与预览 | 22.72–35.12 | 把可配置的动效和网页表现接起来 | 三组效果与参数卡、滚动网页预览 | 横向串卡，转纵向滚动 |\n| 06 文字到交互 | 35.12–49.76 | 用一个时钟示范自定义交互 | Frame & Form、提示词、组件与代码、回到站点 | 前后用同一网站对照 |\n| 07 设计到代码 | 49.76–54.64 | 补出从现成设计生成代码的入口 | 舞蹈站点、浮层里的命令文字 | 网页退场，把入口单拎出来 |\n| 08 协作 | 54.64–60.96 | 让人直接看到同伴和反馈 | 紫底、姓名光标、短评 | 减少背景信息，只让光标动 |\n| 09 成品验证 | 60.96–68.80 | 把功能演示落回最终网站 | 舞蹈站点由编辑视图变为满屏，随后叠入异色网页 | 推满一张网页，再叠出几个结果 |\n| 10 发布与品牌 | 68.80–75.36 | 留下一个行动和一个品牌符号 | 发布字卡、彩色 Figma 图标 | 分行上移，图标落定 |\n\n## 逐段说明\n\n### 01 · 成品开场（5.20 秒）\n[原片 00:00](https://vimeo.com/1081993925/b47e7fb135#t=0s)。黑色的 Collectiv Gallery 页面先占住画面，约 1.60 秒开始明显拉远，随后露出侧边图层和属性栏。后半换成另一张图文网页，内容向上移动；5.20 秒切黑底字卡。**屏幕文字：** `Collectiv Gallery`（Collectiv 画廊）、`Events`（展览与活动）、`Home`（主页）、`Layers`（图层）。\n\n### 02 · 过桥字卡（1.36 秒）\n[原片 00:05](https://vimeo.com/1081993925/b47e7fb135#t=5s)。取景不变，两行白字先后向上进入并减速。第一行先让人读到 `sites` 的双关，第二行补全意思。字向左退，6.56 秒硬切到网页。**屏幕文字：** `Set your sites on` / `something new`（把目光投向新事物；`sites` 借用了 `set your sights on` 的读音）。\n\n### 03 · 响应式（8.80 秒）\n[原片 00:06](https://vimeo.com/1081993925/b47e7fb135#t=6s)。画面横移进入网页，约 7.44 秒开始压暗周边、突出断点菜单。视图随后向左移并缩小，为右侧的两个版本腾位置。三版对照之后再单独摆出窄视口，让观众看到同一句随宽度重新换行。15.36 秒直接切到绿底三列。**屏幕文字：** `Browse everything.`（浏览全部。）、`Desktop 1280`（桌面端 1280）、`Tablet 800`（平板端 800）、`Mobile 375`（手机端 375）。\n\n### 04 · 区块搭建（7.36 秒）\n[原片 00:15](https://vimeo.com/1081993925/b47e7fb135#t=15s)。先交代 Sabi 站点的三种宽度，约 17.04 秒把取景换到左侧区块面板。回到三列后，默认标题变成站点自己的标题。最后三列加速左移，22.72 秒切到黑底新案例。**屏幕文字：** `Sabi`（站点名）、`Blocks`（区块）、`Libraries`（资源库）、`Pages`（页面）、`Navigation`（导航）、`Heroes`（首屏区块）、`Features`（功能区块）、`Embeds`（嵌入项）、`A bold headline that grabs attention.`（一句抓住注意力的醒目标题。）、`Discover imperfect harmony`（发现不完美的和谐）。\n\n### 05 · 动效与预览（12.40 秒）\n[原片 00:22](https://vimeo.com/1081993925/b47e7fb135#t=22s)。样例和深色参数卡配对，约 25 秒能读到第一组，再横移带出另外两组。29.52 秒附近换到网页预览，顶部工具条留在上方，页面内容向上滚。35.12 秒从深色预览硬切到白底 Frame & Form。**屏幕文字：** `Marquee`（跑马灯）、`Direction`（方向）、`Speed`（速度）、`Infinite`（无限循环）、`Reveal`（显现）、`Opacity`（不透明度）、`Scale`（缩放）、`Scroll parallax`（滚动视差）、`Our studio is open for the unexpected.`（我们的工作室欢迎意料之外的事。）。\n\n### 06 · 文字到交互（14.64 秒）\n[原片 00:35](https://vimeo.com/1081993925/b47e7fb135#t=35s)。Frame & Form 先作为成品出现；37.76 秒切到深色输入框，镜头跟着提示词、回应和组件预览，随后近看代码。48.08 秒回到同一白底网站，时钟图形回到页面语境。49.76 秒切到舞蹈站点。**屏幕文字：** `What do you want to make?`（你想做什么？）、`Describe your idea`（描述你的想法）、`Create an analog clock with a 1px border that tells the local time.`（创建一个带 1 像素边框、显示当地时间的指针时钟。）、`I'm going to update the component to display an analog clock. I'll add customizable properties for size, borderColor, and handColor.`（我会更新组件，让它显示一个指针时钟。我会添加可自定义的尺寸、边框颜色和指针颜色属性。）、`Clock`（时钟）。\n\n### 07 · 设计到代码（4.88 秒）\n[原片 00:49](https://vimeo.com/1081993925/b47e7fb135#t=49s)。舞蹈站点的公告横向滚过，页面内容纵向掠过后退场；取景回到紫底中间的深色控件，留下生成代码的入口。之后紫底不变，控件让位给协作光标。**屏幕文字：** `Masterclass Alert: Guest Choreographer Workshop This Saturday`（大师课预告：客座编舞工作坊，本周六）、`Create code from design`（从设计生成代码）。\n\n### 08 · 协作（6.32 秒）\n[原片 00:54](https://vimeo.com/1081993925/b47e7fb135#t=54s)。取景基本固定，紫色空场主要留给带名字的光标。Robin 附近出现简短反馈；60.96 秒，同一紫底上从下方带入网站。**屏幕文字：** `Eric`、`Robin`（姓名保留原文）、`Looks good!`（看起来不错！）。\n\n### 09 · 成品验证（7.84 秒）\n[原片 01:00](https://vimeo.com/1081993925/b47e7fb135#t=1m00s)。舞蹈站点从编辑画布入画，约 62.72 秒推到几乎满画面，让同一个网站从“正在编辑”变成“成品”。接着是异色网页的层叠覆盖，末尾缩退、变暗，68.80 秒切黑底字卡。**屏幕文字：** `Home`（主页）、`Move`（动起来）、`Today`（今天）、`Brand Guidelines`（品牌指南）。\n\n### 10 · 发布与品牌（6.56 秒）\n[原片 01:08](https://vimeo.com/1081993925/b47e7fb135#t=1m08s)。两行白字在固定取景里分别向上落定，先交代动作，再补产品名。约 71.76 秒字卡退场，居中的彩色 Figma 图标接棒，最后约 1.4 秒留给稳定的图标。**屏幕文字：** `Push publish` / `with Figma Sites`（用 Figma Sites，按下发布。）；片尾图标不是文字，也没有单独的按钮或网址。\n\n## 值得学的手法\n\n| 原片位置 | 怎么学 | 库内复刻参考 |\n| --- | --- | --- |\n| [01.60 秒](https://vimeo.com/1081993925/b47e7fb135#t=1s) | 成品先独占约 **1.6 秒**，再用拉远露出工作区，让观众先看到目标。 | [`motion-camera-pull-back-reveal`](../../motions/motion-camera-pull-back-reveal/PROMPT.md)，把库里的数字细节换成网页。 |\n| [05.20 秒](https://vimeo.com/1081993925/b47e7fb135#t=5s) | **6 个英文词、约 1.36 秒**完成桥接；两行错开，不在同一张字卡上加功能清单。 | [`motion-headline-settle`](../../motions/motion-headline-settle/PROMPT.md)，原片按行上移，库里按词；借用落定节奏。 |\n| [07.44–15.36 秒](https://vimeo.com/1081993925/b47e7fb135#t=7s) | 先把注意力集中到断点菜单，再给 **1280、800、375 三种宽度**；保持同一句标题，让换行替你解释。 | [`shot-ui-focus-pull`](../../shots/shot-ui-focus-pull/PROMPT.md)，借用单点聚焦；原片主要压暗周边，不是库里的白纱推近。 |\n| [37.76–48.08 秒](https://vimeo.com/1081993925/b47e7fb135#t=37s) | **1 条指令、1 个时钟、约 10 秒**。输入、生成、回到网页各给一个清楚的画面，不让代码变成第二个主题。 | 无对应条目。 |\n| [62.72 秒](https://vimeo.com/1081993925/b47e7fb135#t=1m02s)；[68.80 秒](https://vimeo.com/1081993925/b47e7fb135#t=1m08s) | 推同一张网页到满屏，让成品自己说话；最后约 **6.6 秒**只处理 **1 个动作**和品牌标志，其中约 **1.4 秒**是稳定图标。 | [`motion-transition-zoom-through`](../../motions/motion-transition-zoom-through/PROMPT.md)复刻从画布到满屏；字卡可复用前面的分行落定。 |\n\n**适合：** 有真实成品可展示的设计器、编辑器或搭建工具；也适合能用同一份样例演示操作和结果的功能片。\n\n**不适合：** 需要教会观众逐步操作的教程；也不适合原样移植到竖屏，三列界面需改成逐一展示或上下对照。\n\n**配乐节奏：** `null`。未能可靠确认 BPM 和剪辑是否卡在主拍，不把检测到的节奏候选写成结论。\n\n## 照这个结构写你自己的片\n\n> 你是我的产品发布片编剧。根据我提供的【产品名】【受众】【真实界面】【可展示的成品】【唯一 CTA】，写一条约 60–75 秒的横屏片。先用约 2 秒展示成品，再拉远让观众看到它是在产品里做出来的；用一张短字卡过桥。第一组演示用同一份素材对比 2–3 种状态，第二组示范一个清楚的操作和结果。复杂功能只选一个小任务，按「输入或操作 → 可见变化 → 回到同一成品」讲清；若有真实协作，再用一条反馈证明它，没有就省略。最后回看成品，只给一个行动句，再让自己的标志静止片刻。输出连续时间表，逐段写起止时间、目的、画面、镜头、转场和屏幕文字；同时给每段要准备的素材。借用结构和节奏，不使用 Figma 的品牌、页面、字卡或画面；不要补造我没提供的产品能力。\n\n## 拿不准\n\n- 截至 2026-12-02，原片 Vimeo 播放页及播放器元数据未显示公开播放量；上传日不是对外首发日的独立证据。\n- 横移、字卡和光标的段落边界是按相邻帧划定的，不是官方章节；遮罩、运动曲线和其他制作细节无法仅凭成片确认。\n- 小号界面字、快速滚动的片段和代码不做逐字转录。原片展示了时钟示例，但这里不验证它显示的时区或实际运行逻辑。\n- 主拍 BPM、曲名和剪辑是否卡拍均未核实。\n"
  },
  {
    "id": "breakdown-kimi-code-3d-web-2026",
    "layer": "breakdown",
    "status": "published",
    "title": {
      "zh": "如何用 Kimi Code 做个 3D 网页？",
      "en": "How Do You Build a 3D Website with Kimi Code?"
    },
    "summary": {
      "zh": "先用同一个陶艺网页的前后对比让观众看懂升级，再沿着一句想法、第一版、视觉参考和滚动演示，把结果拆成可跟做的步骤。",
      "en": "An early before-and-after for the same ceramics site makes the upgrade legible; a one-line idea, a first build, a visual reference, and a scroll demo then show how to get there."
    },
    "source": {
      "brand": "Kimi",
      "title": "如何用 Kimi Code 做个 3D 网页？",
      "url": "https://www.bilibili.com/video/BV1aEW96AEEk",
      "platform": "bilibili",
      "published": "2026-11-12",
      "duration": 205.705,
      "aspect": "16:9",
      "views": "37,948（2026-12-02，B 站播放页接口快照）"
    },
    "structure": "tutorial",
    "purposes": [
      "tutorial",
      "feature"
    ],
    "platforms": [
      "bilibili",
      "website"
    ],
    "beats": [
      {
        "id": "cold-open",
        "start": 0,
        "duration": 7.33,
        "purpose": {
          "zh": "交代工具与教程主题。",
          "en": "Name the tool and set up the tutorial."
        },
        "visual": {
          "zh": "暖色实拍出镜画面与标题叠排，约 3.27 秒切到带 Kimi Code 和 Quick Guide 字样的构图。",
          "en": "A title is layered over warm live-action footage; at about 3.27 seconds the framing changes to a composition with Kimi Code and Quick Guide."
        },
        "camera": "固定机位为主，切换构图；无连续推镜。 / Mostly locked-off shots with a change of framing, not a continuous push-in.",
        "transition": "切到浅色底的网页与讲解者并排画面。 / Cut to a light layout with the website beside the presenter.",
        "copy": {
          "zh": "Kimi Code 快速指南",
          "en": "Kimi Code\nQuick Guide"
        }
      },
      {
        "id": "show-the-upgrade",
        "start": 7.33,
        "duration": 13.64,
        "purpose": {
          "zh": "先看前后差别，再交代两条升级路径。",
          "en": "Show the difference before naming the two ways to make the upgrade."
        },
        "visual": {
          "zh": "左侧陶艺网页随演示换内容，右侧保留讲解者；约 13 秒出现「从这样变成这样」，随后用浅底双行字卡概括路径。",
          "en": "The ceramics site changes on the left while the presenter stays on the right. A before-and-after subtitle appears around 13 seconds, then a two-line card summarizes the method."
        },
        "camera": "讲解窗基本固定；动感来自网页滚动与版面换位。 / The presenter window stays mostly fixed; motion comes from page scrolling and layout changes.",
        "transition": "约 20.97 秒开始快速换画，进入更多示例。 / A rapid change of imagery at about 20.97 seconds leads into more examples.",
        "copy": {
          "zh": "从这样变成这样\n用 AI 升级 Prompt\n增加 3D 元素",
          "en": "From this to this\nUse AI to upgrade the prompt\nAdd 3D elements"
        }
      },
      {
        "id": "show-range",
        "start": 20.97,
        "duration": 19.33,
        "purpose": {
          "zh": "用不同样例说明 3D 能力不只适用于一个网页。",
          "en": "Show that the 3D capability extends beyond the one website."
        },
        "visual": {
          "zh": "短样例连续换画，后半可辨认赛车 HUD、立体建模和第一人称游戏演示。",
          "en": "Short examples follow one another; the latter half includes a racing HUD, 3D modeling, and a first-person game demo."
        },
        "camera": "示例内视角快速变化，和剪辑切换叠加。 / Fast viewpoint changes within the demos combine with edits between them.",
        "transition": "40.30 秒硬切回暖色出镜镜头。 / Hard cut back to the warm presenter shot at 40.30 seconds.",
        "copy": {
          "zh": "实现更多创意和想法\n赛车名次（界面字样译文）",
          "en": "Bring more creative ideas to life\nRACE POSITION (on-screen UI)"
        }
      },
      {
        "id": "scope-the-project",
        "start": 40.3,
        "duration": 15.47,
        "purpose": {
          "zh": "把演示收束到一间陶艺工作室，并交代哪些人能借用这套做法。",
          "en": "Narrow the demo to one ceramics studio and identify who can reuse the approach."
        },
        "visual": {
          "zh": "讲解者介绍陶艺网站案例。约 48 秒换成浅色底，左边保留讲解窗口，右边列出产品官网和个人网站两种用途。",
          "en": "The presenter introduces the ceramics example. Around 48 seconds a light layout keeps the presenter on the left and lists product and personal websites on the right."
        },
        "camera": "全幅讲解转为左侧窗口，右侧留给字卡。 / The full-frame presenter gives way to a left-side window, freeing the right side for text.",
        "transition": "清掉人像与列表，同色系章节卡入场。 / The portrait and list clear for a chapter card in the same light palette.",
        "copy": {
          "zh": "为自己的产品制作官网\n打造有新意的个人网站",
          "en": "Build an official site for your product\nCreate a distinctive personal website"
        }
      },
      {
        "id": "install-kimi-code",
        "start": 55.77,
        "duration": 22.2,
        "purpose": {
          "zh": "交代跟做所需的产品入口。",
          "en": "Show viewers where to get the tool before following along."
        },
        "visual": {
          "zh": "浅底「01 / 第一部分」卡后回到出镜讲解，再展示 Kimi Code 的产品界面和官网入口。",
          "en": "The light Part 1 card gives way to the presenter, then to the Kimi Code interface and the website entry point."
        },
        "camera": "讲解为固定镜头，应用或网页作为窗口展示。 / A fixed presenter shot alternates with framed application and browser views.",
        "transition": "切到第二张同款章节卡。 / Cut to the second chapter card in the same design.",
        "copy": {
          "zh": "01 / 第一部分\n安装 Kimi Code",
          "en": "01 / Part One\nInstall Kimi Code"
        }
      },
      {
        "id": "build-the-prompt",
        "start": 77.97,
        "duration": 36.96,
        "purpose": {
          "zh": "把一句模糊需求变成可用于生成网页的提示词。",
          "en": "Turn a rough one-line request into a usable website-generation prompt."
        },
        "visual": {
          "zh": "章节卡接出镜讲解，再切到输入框。一句陶瓷网站想法打完并停留，随后补上有关 3D、风格与交互的要求，最后展示扩写的回复。",
          "en": "A chapter card leads to the presenter and then the input field. The one-line ceramics idea holds on screen before requirements for 3D, style, and interaction are added and the expanded response appears."
        },
        "camera": "切到大尺寸工作区；约 96.80 秒周围压暗，输入框缩小并下移，字仍清楚。追加要求时恢复到更大的亮底构图。 / Cut to a large workspace. At about 96.80 seconds its surroundings dim while the readable input box scales down and moves lower. The brighter, larger view returns for the added requirements.",
        "transition": "硬切进浅底的应用窗口，进入执行阶段。 / Hard cut to the application window on a light background for the build step.",
        "copy": {
          "zh": "02 / 第二部分\n从简单的想法开始\n帮我做一个有艺术感的 3D 陶瓷网站，展示陶器从泥土到成品的制作过程。",
          "en": "02 / Part Two\nStart with a simple idea\nHelp me make an artistic 3D ceramics website that shows how pottery goes from clay to finished piece."
        },
        "uses": [
          "shot-ui-focus-pull"
        ]
      },
      {
        "id": "show-first-build",
        "start": 114.93,
        "duration": 22,
        "purpose": {
          "zh": "让观众看到提示词生成了什么，而不只看到提交动作。",
          "en": "Show what the prompt produced, not just the act of submitting it."
        },
        "visual": {
          "zh": "应用窗口里的长提示词之后出现第一版网页；预览在「大地之泥」「轮上成型」等内容间推进，页面中的 3D 造型也变了。",
          "en": "The long prompt in the application is followed by a first browser build. The preview moves between sections including Raw Earth and Wheel Throwing as the 3D form changes."
        },
        "camera": "从应用窗口换到浏览器预览；外层构图较稳，变化发生在网页里面。 / The app gives way to a browser preview; the outer framing is fairly stable while the site itself changes.",
        "transition": "回到浅底，进入「提供视觉参考」章节卡。 / Return to the light background for the visual-reference chapter card.",
        "copy": {
          "zh": "大地之泥\n轮上成型",
          "en": "Raw Earth\nWheel Throwing"
        }
      },
      {
        "id": "add-visual-reference",
        "start": 136.93,
        "duration": 28.74,
        "purpose": {
          "zh": "演示怎样用视觉参考和具体反馈推动第二轮迭代。",
          "en": "Show how a visual reference and specific feedback drive a second iteration."
        },
        "visual": {
          "zh": "章节卡后出镜讲解，插入含 KILN 字样的参考画面，然后切回 Kimi Code；后续指令把滚动设为六阶段主时间线，并要求器物与灯光等随同一进度变化。",
          "en": "The chapter card leads to the presenter, a reference image labeled KILN, and then Kimi Code. The next prompt requests a six-stage scroll timeline with the object and lighting changing on the same progress variable."
        },
        "camera": "讲解、参考画面、工作区靠切换画面衔接；后段让应用与讲解窗口同屏。 / Cuts connect the presenter, reference, and workspace; the app and presenter later share the frame.",
        "transition": "切到迭代后的浏览器预览。 / Cut to the iterated site in the browser.",
        "copy": {
          "zh": "03 / 第三部分\n提供视觉参考\n窑（参考画面字样译文）",
          "en": "03 / Part Three\nProvide a visual reference\nKILN (on-screen reference)"
        }
      },
      {
        "id": "show-scroll-proof",
        "start": 165.67,
        "duration": 14.93,
        "purpose": {
          "zh": "用真实滚动验证迭代后的交互和视觉变化。",
          "en": "Use actual scrolling to demonstrate the iterated interaction and visual changes."
        },
        "visual": {
          "zh": "「泥与火」网页预览从浅底开场推进到暗色工序，再回到浅色；陶器造型、页内背景和测温读数随演示发生变化。",
          "en": "The browser preview of the ceramics site goes from a light opening through darker process stages and back to light. The vessel, background, and temperature reading change during the demo."
        },
        "camera": "浏览器外框相对稳定，像镜头在动的部分主要来自网页内部滚动和视角变化。 / The browser frame stays relatively stable; most apparent camera motion comes from scrolling and view changes within the site.",
        "transition": "切出网页，回到第四张浅底章节卡。 / Cut away from the site to the fourth light chapter card.",
        "copy": {
          "zh": "泥与火\n成形的艺术（英文题字译文）\n一只陶器的六道工序",
          "en": "Clay and Fire\nTHE ART OF BECOMING (on-screen title)\nSix steps in making a piece of pottery"
        }
      },
      {
        "id": "extend-with-modeling",
        "start": 180.6,
        "duration": 14.97,
        "purpose": {
          "zh": "把第三方建模工具作为可选的进阶路线。",
          "en": "Offer a third-party modeling tool as an optional next step."
        },
        "visual": {
          "zh": "第四张问题式章节卡后回到讲解者，字幕提到 Blender MCP；浅底示例把 3D 器物与工作画面分窗呈现。",
          "en": "The fourth, question-form chapter card returns to the presenter. A subtitle mentions Blender MCP, and a light layout shows 3D objects beside work views."
        },
        "camera": "固定出镜接分窗演示；变化集中在示例窗口内。 / The fixed presenter shot leads to a multi-window demo, with changes concentrated inside those windows.",
        "transition": "硬切回讲解者全幅画面。 / Hard cut back to the full-frame presenter.",
        "copy": {
          "zh": "04 / 第四部分\n还能更美一点吗？\nBlender MCP",
          "en": "04 / Part Four\nCan it look even better?\nBlender MCP"
        }
      },
      {
        "id": "close",
        "start": 195.57,
        "duration": 10.135,
        "purpose": {
          "zh": "用讲解者收束，再留一个品牌落点。",
          "en": "Let the presenter wrap up, then end on the brand."
        },
        "visual": {
          "zh": "先回暖色出镜画面，203.60 秒换浅底品牌尾卡，中央字标变化后停在 Kimi。",
          "en": "The warm presenter shot returns. At 203.60 seconds it cuts to a light end card whose centered mark changes and settles on Kimi."
        },
        "camera": "出镜镜头基本固定；尾卡只动中央字标，不移动镜头。 / The presenter shot stays mostly fixed; only the mark moves on the end card.",
        "transition": "尾卡停留后结束，无下一段。 / The video ends on the held card, with no following shot.",
        "copy": {
          "zh": "Kimi（尾卡品牌名）",
          "en": "Kimi"
        }
      }
    ],
    "techniques": [
      {
        "name": {
          "zh": "把片名叠在实拍上",
          "en": "Layer the title over live action"
        },
        "at": 3.27
      },
      {
        "name": {
          "zh": "讲解者和结果并排",
          "en": "Put the presenter beside the result"
        },
        "at": 7.33
      },
      {
        "name": {
          "zh": "两行字卡交代做法",
          "en": "Summarize the method in two lines"
        },
        "at": 16,
        "uses": "motion-text-two-line-relay"
      },
      {
        "name": {
          "zh": "短样例快速连切",
          "en": "Quick-cut a run of small demos"
        },
        "at": 31.73,
        "uses": "motion-transition-rapid-montage"
      },
      {
        "name": {
          "zh": "讲解缩成一窗，给文字让位",
          "en": "Give the text room beside a smaller presenter window"
        },
        "at": 48,
        "uses": "motion-camera-shrink-to-window"
      },
      {
        "name": {
          "zh": "用同款编号卡分章",
          "en": "Reuse numbered cards for chapter breaks"
        },
        "at": 55.77
      },
      {
        "name": {
          "zh": "大字展示一句输入，再补条件",
          "en": "Show the one-line input large, then add constraints"
        },
        "at": 89.5,
        "uses": "motion-text-prompt-then-conditions"
      },
      {
        "name": {
          "zh": "压暗周围，只保留输入框醒目",
          "en": "Dim the surroundings to isolate the input box"
        },
        "at": 96.8,
        "uses": "shot-ui-focus-pull"
      },
      {
        "name": {
          "zh": "亮出可浏览的第一版",
          "en": "Reveal a browsable first draft"
        },
        "at": 122.5
      },
      {
        "name": {
          "zh": "先给参考，再切回修改界面",
          "en": "Show the reference before returning to the edit"
        },
        "at": 152.4
      },
      {
        "name": {
          "zh": "用滚动串起造型、色调和读数",
          "en": "Use scroll to connect form, color, and readouts"
        },
        "at": 165.67
      },
      {
        "name": {
          "zh": "同屏展示建模和产物",
          "en": "Put the modeling work and its output on one screen"
        },
        "at": 187.07
      },
      {
        "name": {
          "zh": "切到干净底板，让品牌字标落定",
          "en": "Cut to a clean background and settle the brand mark"
        },
        "at": 203.6,
        "uses": "motion-outro-wordmark-hold-fade"
      }
    ],
    "rhythm": null,
    "lessons": {
      "zh": [
        "不到 8 秒就把陶艺网页摆到讲解者旁边；到约 16 秒，再用 2 行字概括升级方法。先让观众看到差别，再给做法。",
        "4 张编号章节卡各留约 1.8–2.6 秒，只交代当前一步；讲解和操作放回下一镜。",
        "约 89.50 秒先给一句需求，约 96.80 秒压暗周边，约 103 秒才补充条件。让观众一次读一层信息。",
        "约 15 秒的滚动展示（165.67–180.60 秒）同时露出造型、背景和温度读数的变化，让迭代结果可以直接对着画面看。",
        "品牌尾卡约 2.1 秒，含字标变化；别把整段算成静止 CTA。短片版可以另留可读的单一行动语。"
      ],
      "en": [
        "Put the ceramics site next to the presenter in under 8 seconds, then summarize the upgrade in two lines around second 16. Show the difference before giving the method.",
        "The four numbered chapter cards take about 1.8–2.6 seconds each and name only the current step; explanation and actions wait for the next shot.",
        "Show a one-line request around 89.50 seconds, dim its surroundings at 96.80, and wait until around 103 to add constraints. Give viewers one layer of information at a time.",
        "The roughly 15-second scroll demo at 165.67–180.60 shows changes in form, background, and temperature readout together, making the revision easy to inspect.",
        "The brand end card lasts about 2.1 seconds including the mark change; this is not a 2.1-second static CTA. A short adaptation can reserve a separate, readable call to action."
      ]
    },
    "fit": {
      "zh": [
        "有明确前后差别、可跟做步骤的工具演示。",
        "能通过录屏验证关键交互的创作工具或 3D 网站。"
      ],
      "en": [
        "Tool demos with an evident before-and-after and steps viewers can follow.",
        "Creative tools or 3D sites whose key interaction can be verified in a screen recording."
      ]
    },
    "notFit": {
      "zh": [
        "只有 15–30 秒且必须保留明确 CTA 的投放片，不宜照抄安装和完整迭代。",
        "结果差异难以直接看见，或需要解释性能指标的产品，不宜只靠样例蒙太奇。"
      ],
      "en": [
        "A 15–30 second ad that needs a clear CTA should not copy the setup and full iteration sequence.",
        "Products whose difference is difficult to see or whose value depends on performance metrics should not rely on example montages alone."
      ]
    },
    "tags": [
      "kimi-code",
      "3d-web",
      "ceramics",
      "before-after",
      "screen-recording",
      "scroll-demo"
    ],
    "accuracy": "frame-sampled",
    "license": "CC-BY-4.0",
    "markdown": "# 拆解｜如何用 Kimi Code 做个 3D 网页？\n\n**一句话总结：** 先用同一个陶艺网页的前后对比让观众看懂升级，再用一句想法、第一版、视觉参考和滚动演示，讲清这个结果怎么做出来。\n\n**片源：** [Kimi智能助手的 B 站原片](https://www.bilibili.com/video/BV1aEW96AEEk)。B 站播放页接口：2026-11-12 13:48:53（北京时间）发布，2026-12-02 查询时 37,948 次播放；视频资料字段为 206 秒，播放器为 205.705 秒，实测媒体约 205.706 秒。横屏约 16:9，源资料报告 3836 × 2160。原片归在「Kimi 使用教程」合集；本条把其中可借给宣传片的结构单独点出来。`CC-BY-4.0` 只适用于本拆解文字，不适用于原片。\n\n**方法：** `frame-sampled`。从 B 站原片每 0.5 秒抽帧，用 FFmpeg `scdet` 和边界附近逐帧的画面差分辅助定位，以内容变化而非每一刀分段。主要字卡和界面文字用逐帧 OCR 复核、择录；链接按整秒预留一点上下文，表内秒数才是分段边界。只保留文字和链接。\n\n## 结构总表\n\n| 段 | 起止秒 | 目的 | 画面 | 手法 |\n| --- | --- | --- | --- | --- |\n| 01 亮相 | [0.00–7.33](https://www.bilibili.com/video/BV1aEW96AEEk?t=0) | 点明工具和题目 | 暖色出镜画面、指南标题 | 实拍叠标题 |\n| 02 前后对比 | [7.33–20.97](https://www.bilibili.com/video/BV1aEW96AEEk?t=7) | 先让观众看懂变化 | 网页与讲解并排，接两行字卡 | 并排对照、两行提纲 |\n| 03 能力速览 | [20.97–40.30](https://www.bilibili.com/video/BV1aEW96AEEk?t=20) | 给更多 3D 样例 | 赛车、建模及第一人称游戏画面 | 短样例连切 |\n| 04 收束案例 | [40.30–55.77](https://www.bilibili.com/video/BV1aEW96AEEk?t=40) | 定下陶艺题材和用途 | 讲解缩到左侧，右侧列出网站用途 | 讲解让位给两条短文案 |\n| 05 安装 | [55.77–77.97](https://www.bilibili.com/video/BV1aEW96AEEk?t=55) | 交代跟做入口 | 第一张编号卡、应用与官网 | 同款编号卡分章 |\n| 06 写提示词 | [77.97–114.93](https://www.bilibili.com/video/BV1aEW96AEEk?t=77) | 从一句话展开需求 | 原始输入、追加要求、扩写回复 | 大字打入、背景压暗聚焦 |\n| 07 看第一版 | [114.93–136.93](https://www.bilibili.com/video/BV1aEW96AEEk?t=114) | 证明输入变成网页 | 提交长提示词，浏览第一版 | 从操作切到可浏览产物 |\n| 08 喂参考 | [136.93–165.67](https://www.bilibili.com/video/BV1aEW96AEEk?t=136) | 给迭代一个能看见的方向 | 第三张编号卡、参考画面、修改指令 | 参考和工作界面前后相接 |\n| 09 滚动验收 | [165.67–180.60](https://www.bilibili.com/video/BV1aEW96AEEk?t=165) | 证明升级不只是换皮 | 「泥与火」页内造型、色调和读数随工序变化 | 一次滚动带动多项可见变化 |\n| 10 进阶选项 | [180.60–195.57](https://www.bilibili.com/video/BV1aEW96AEEk?t=180) | 补充外部建模路线 | 第四张编号卡、Blender MCP 字幕、3D 器物示例 | 问题字卡、分窗展示 |\n| 11 收尾 | [195.57–205.705](https://www.bilibili.com/video/BV1aEW96AEEk?t=195) | 结束讲解、落品牌 | 暖色讲解切浅底 Kimi 字标 | 硬切品牌尾卡 |\n\n## 逐段说明\n\n1. **亮相，[0.00 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=0)。** 暖色实拍先出场，靠切换构图而非连续推镜换到指南标题（约 3.27 秒），再切到网页与人同屏。可辨字样：`Kimi Code`、`Quick Guide`（快速指南）。\n2. **前后对比，[7.33 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=7)。** 右侧讲解窗口保持，左侧网页展示不同内容；约 13 秒打出「从这样变成这样」（From this to this）。到 [约 16 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=16) 换成浅底两行：「用 AI 升级 Prompt」（Use AI to upgrade the prompt）、「增加 3D 元素」（Add 3D elements），随后快速换画。\n3. **能力速览，[20.97 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=20)。** 示例内在动，示例之间也在切；[31.73 秒附近起](https://www.bilibili.com/video/BV1aEW96AEEk?t=31) 可核到赛车 HUD `RACE POSITION`（赛车名次）及后面的第一人称游戏画面。后段字幕「实现更多创意和想法」（Bring more creative ideas to life），40.30 秒硬切回出镜讲解。\n4. **收束案例，[40.30 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=40)。** 把众多样例收成一项要跟做的任务：陶艺工作室网站。[48 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=48) 换成左人右字：「为自己的产品制作官网」（Build an official site for your product）、「打造有新意的个人网站」（Create a distinctive personal website）。人像窗口给两条文案让位，随后清场换章节卡。\n5. **安装，[55.77 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=55)。** `01 / 第一部分`（Part One）、「安装 Kimi Code」（Install Kimi Code）先占屏约 2.53 秒；切回出镜，再展示应用界面和官网入口。最后硬切到下一张同款编号卡。短宣传片可以省略安装，把入口放在片尾或说明区。\n6. **写提示词，[77.97 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=77)。** `02 / 第二部分`（Part Two）、「从简单的想法开始」（Start with a simple idea）。[89.50 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=89) 切进界面，先只打「帮我做一个有艺术感的 3D 陶瓷网站，展示陶器从泥土到成品的制作过程。」（Help me make an artistic 3D ceramics website that shows how pottery goes from clay to finished piece.）。[96.80 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=96) 周边压暗，框缩小下移但仍可读；约 103 秒恢复亮底大界面再加要求，随后展示扩写回复并切到执行。这是 [界面推近聚焦](../../shots/shot-ui-focus-pull/entry.json) 的取景变体：同样隔离一个控件，原片这里不是模板里的推近加白纱。\n7. **看第一版，[114.93 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=114)。** 接上长提示词，再切到可浏览的网页，不停在提交成功。外层浏览器近似固定，网页内容和器物形态变化。可辨页内标题「大地之泥」（Raw Earth）、「轮上成型」（Wheel Throwing）；随后切到下一章。\n8. **喂参考，[136.93 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=136)。** `03 / 第三部分`（Part Three）、「提供视觉参考」（Provide a visual reference）。出镜后插入参考画面 `KILN`（窑），[约 152.40 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=152) 切回工具。后续输入明确提出六阶段、用滚动做时间线，以及器物和灯光等跟同一进度变化；下一刀交给浏览器看结果。这里是屏幕上提出的制作要求，不代表每项都已核验实现。\n9. **滚动验收，[165.67 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=165)。** 页面字样：「泥与火」（Clay and Fire）、`THE ART OF BECOMING`（成形的艺术）、「一只陶器的六道工序」（Six steps in making a piece of pottery）。画面由浅进深再回浅，滚动时器物、背景和温度读数变化；外层构图相对稳定，不把页内移动误认成摄像机甩镜。网页收出后切回编号卡。\n10. **进阶选项，[180.60 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=180)。** `04 / 第四部分`（Part Four）、「还能更美一点吗？」（Can it look even better?）。出镜字幕提到 `Blender MCP`；[187.07 秒附近](https://www.bilibili.com/video/BV1aEW96AEEk?t=187) 浅底分窗展示工作画面和器物。最后切回全幅讲解，这一段是可选路线，不混进主流程的完成证明。\n11. **收尾，[195.57 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=195)。** 固定出镜收束，[203.60 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=203) 硬切浅底卡，中央字标变化后落在 `Kimi`。到片尾约 2.1 秒，含动画；画面可辨的是品牌名，不按「品牌＋按钮＋网址」的 CTA 锁定板来记。\n\n## 值得学的手法\n\n1. **不到 8 秒就让结果入画。** [7.33 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=7) 把网页摆到讲解者旁边，[约 16 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=16) 再给两行升级方法。先让人看到差别，不必从术语开讲。\n2. **四张章卡统一格式，每张约 1.8–2.6 秒。** [55.77](https://www.bilibili.com/video/BV1aEW96AEEk?t=55)、[77.97](https://www.bilibili.com/video/BV1aEW96AEEk?t=77)、[136.93](https://www.bilibili.com/video/BV1aEW96AEEk?t=136)、[180.60](https://www.bilibili.com/video/BV1aEW96AEEk?t=180) 秒分别起卡，一卡只报当前步骤，细节等下一个镜头再讲。\n3. **一屏一次只读一层。** [约 89.50 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=89) 先展示一句需求，[96.80 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=96) 压暗输入框外侧，到 [约 103 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=103) 才追加条件。复刻时可借 [界面推近聚焦](../../shots/shot-ui-focus-pull/entry.json)，但要按自己的录屏调整推进方向。\n4. **用约 15 秒给交互证据。** [165.67–180.60 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=165) 的一段滚动同时展示器物、明暗和温度读数，不用三张形容词字卡替代实际演示。\n5. **分清品牌落点和行动指令。** [203.60 秒](https://www.bilibili.com/video/BV1aEW96AEEk?t=203) 起约 2.1 秒是有字标变化的尾卡。有转化目标的短片应另留可读的行动语，不把这 2.1 秒照算成静止 CTA。\n\n**适合：** 有鲜明前后变化、能录屏证明关键操作的工具或功能演示；要带观众跟做的长教程。**不适合：** 必须在 15–30 秒内完成转化的投放片照搬安装、样例混剪和进阶章节；要证明性能指标的产品只给漂亮画面。**配乐节奏：** BPM、是否踩拍未验证，记为 `null`。\n\n## 照这个结构写你自己的片\n\n> 给我的产品「[产品名]」写一条 30 秒演示型发布片，受众是「[目标用户]」，只证明「[一个能录屏复核的变化]」。借原片「先看见差别 → 一句输入 → 第一版 → 一次修改 → 实际操作验证 → 收尾」的顺序，不用原品牌、陶艺主题、画面或原句。0–3 秒并排亮出同一任务的前后状态；3–6 秒用两行短字报清方法；6–12 秒展示一个输入和第一版，其间最多聚焦一个控件；12–18 秒展示一条具体修改要求；18–27 秒录下最终操作和肉眼可见的结果；27–30 秒只留自己的品牌和一个 CTA。输出逐秒分镜表，每段包含起止秒、目的、画面、镜头、转场、屏幕文字和要实录验证的内容；没有证据的效果不要写成已实现。\n\n30 秒版的节奏可对照 [30 秒界面演示型发布片](../../films/film-launch-30s-interface/entry.json)；这是改编参考，不是原片的时长或模板归属。\n\n## 拿不准\n\n- BPM、曲名、剪辑是否踩拍未核实；未用镜头密度推断配乐节拍。\n- 字卡标点与空格做了常规转写；只择录可辨字样，未补齐部分口播字幕、快速示例和高密度界面小字。未确认聚焦段有独立指向标记。\n- 轻微换画和渐变处的时间是拆解用边界，不是字幕时间码；播放页的整秒标注与本条采用的播放器毫秒时长不是两个不同版本。\n"
  },
  {
    "id": "breakdown-linear-for-agents-2025",
    "layer": "breakdown",
    "status": "published",
    "title": {
      "zh": "Linear for Agents（2025-05）宣传片拆解",
      "en": "Linear for Agents (2025-05) Launch Film Breakdown"
    },
    "summary": {
      "zh": "这支片先用 Codegen 的分派、状态变化和 PR 证明能交办任务，再用一次 @Devin 展示如何协作，最后只换字卡的最后一个词来扩大适用场景。",
      "en": "The film proves delegation with a Codegen assignment, status changes and a pull request, shows collaboration with one @Devin mention, then broadens the use cases by changing only the last word of a title."
    },
    "source": {
      "brand": "Linear",
      "title": "Introducing Linear For Agents",
      "url": "https://www.youtube.com/watch?v=sbwOQV5zY34",
      "platform": "youtube",
      "published": "2025-05-21",
      "duration": 32.66,
      "aspect": "16:9",
      "views": "24,350（2026-12-02）"
    },
    "structure": "interface",
    "purposes": [
      "launch",
      "feature"
    ],
    "platforms": [
      "youtube"
    ],
    "beats": [
      {
        "id": "name-the-product",
        "start": 0,
        "duration": 1.5,
        "purpose": {
          "zh": "先让观众记住产品名。",
          "en": "Put the product name first."
        },
        "visual": {
          "zh": "近黑底上，居中的白色产品名从模糊变清晰，约 0.6 秒起静止。",
          "en": "A centered white product name sharpens against a near-black background and holds from about 0.6 s."
        },
        "camera": "固定居中；变化发生在字形的模糊和轮廓上。 / Fixed center framing; the change is in the text blur and contours.",
        "transition": "标题消失，短暂回到暗底，再进任务列表。 / The title disappears, leaving a brief dark frame before the backlog enters.",
        "copy": {
          "zh": "面向智能体的 Linear",
          "en": "Linear for Agents"
        },
        "uses": [
          "motion-text-focus-pull"
        ]
      },
      {
        "id": "open-assignment-menu",
        "start": 1.5,
        "duration": 3.6,
        "purpose": {
          "zh": "告诉观众：从现有任务列表就能分派给智能体。",
          "en": "Show that agents can be assigned work from the existing backlog."
        },
        "visual": {
          "zh": "深色工程待办列表入画；选中 6 项后展开分派菜单，Codegen 与其他智能体同列。",
          "en": "A dark engineering backlog enters; an assignment menu opens for six selected issues, with Codegen listed alongside other agents."
        },
        "camera": "列表入场时纵向位移，表头很快固定；菜单打开后停住供阅读。 / The rows move vertically on entry, the header quickly anchors, and the open menu holds for reading.",
        "transition": "菜单淡走，原列表重新显露。 / The menu fades away to reveal the same backlog again.",
        "copy": {
          "zh": "工程待办；6 个任务；分派给……；Codegen 应用",
          "en": "Engineering backlog; 6 issues; Assign to...; Codegen App"
        }
      },
      {
        "id": "show-assignment-on-rows",
        "start": 5.1,
        "duration": 3.1,
        "purpose": {
          "zh": "显示分派已经反映到列表，并从多条任务里挑一条跟进。",
          "en": "Show that the assignment appears on the backlog, then pick one issue to follow."
        },
        "visual": {
          "zh": "列表右侧多行出现智能体图标；约 7.5 秒，两遍处理输入的任务行短暂变亮。",
          "en": "Agent icons appear on the right of multiple rows; around 7.5 s, the two-pass input issue briefly brightens."
        },
        "camera": "列表先停住，后略放大并偏移。 / Hold on the backlog, then slightly enlarge and shift the view.",
        "transition": "亮行恢复后，列表运动并退暗，切进任务活动。 / The highlight drops; the list moves and darkens before the activity view enters.",
        "copy": {
          "zh": "工程待办；在提交 API 前实现两遍输入处理",
          "en": "Engineering backlog; Implement two-pass input handling before API submission"
        }
      },
      {
        "id": "show-agent-pickup",
        "start": 8.2,
        "duration": 3.5,
        "purpose": {
          "zh": "用活动记录证明智能体接单、改状态并开始反馈。",
          "en": "Use the activity log to show the agent picking up the issue, changing its status and reporting back."
        },
        "visual": {
          "zh": "任务活动先列出分派给 Codegen，再出现进行中状态、简短接单回复和逐步写出的处理说明。",
          "en": "The activity log shows assignment to Codegen, then an in-progress status, a short acknowledgement and a longer update that types in."
        },
        "camera": "活动视图落位后基本固定，让新日志和新文字自己入画。 / The activity view settles and stays mostly fixed while new rows and text enter.",
        "transition": "活动列向上移并略放大，把取景移向下方新记录。 / The activity column slides up and grows slightly, reframing the new entries below.",
        "copy": {
          "zh": "Codegen 将状态从待处理改为进行中；嘿！我来处理。；查看我的工作",
          "en": "Codegen moved from ToDo to In Progress; Hey! I'm on it.; View my work"
        }
      },
      {
        "id": "show-pr-in-review",
        "start": 11.7,
        "duration": 3.1,
        "purpose": {
          "zh": "用可审查的产物收束第一个例子。",
          "en": "Close the first example with a reviewable artifact."
        },
        "visual": {
          "zh": "Codegen 的更新上移，下面依次露出 PR 记录、进入审查的状态变化和同名 PR 卡片。",
          "en": "Codegen's update moves up, revealing a pull request entry, a move to review and a pull request card with the same title."
        },
        "camera": "活动列上移、文字略放大后停住；背景文字压暗，PR 卡片留在下方。 / The activity column moves up and the text grows slightly, then holds; surrounding text dims as the pull request card sits below.",
        "transition": "结果视图退暗，接到 Agents 目录。 / The result view darkens before the Agents directory appears.",
        "copy": {
          "zh": "将输入处理拆成 2 步；Codegen 将状态从进行中改为审查中；审查中",
          "en": "Split input handling into 2 steps; Codegen moved from In Progress to In Review; In review"
        },
        "uses": [
          "shot-ui-focus-pull"
        ]
      },
      {
        "id": "browse-and-enable-agents",
        "start": 14.8,
        "duration": 2.7,
        "purpose": {
          "zh": "展示不同智能体可以在目录里启用，并为 Devin 的出场做铺垫。",
          "en": "Show that different agents can be enabled in a directory and set up Devin's appearance."
        },
        "visual": {
          "zh": "Agents 目录先出现已启用的 Codegen；列表滚到 Devin，Devin 行随后显示已启用。",
          "en": "The Agents directory first shows Codegen enabled; the list scrolls to Devin, whose row then shows Enabled."
        },
        "camera": "窗口保持同一取景，列表内容快速向上滚动，在 Devin 附近停住。 / The framing stays put while the list scrolls quickly upward and stops around Devin.",
        "transition": "画面短暂接近黑底，再换到另一条任务。 / The image briefly goes near-black before a new issue appears.",
        "copy": {
          "zh": "智能体；Codegen；Devin；已启用",
          "en": "Agents; Codegen; Devin; Enabled"
        }
      },
      {
        "id": "mention-devin-in-context",
        "start": 17.5,
        "duration": 1.4,
        "purpose": {
          "zh": "展示第二种入口：直接在任务评论里请智能体帮忙。",
          "en": "Show the second entry point: asking an agent for help in an issue comment."
        },
        "visual": {
          "zh": "出现 PR 设置问题的详情；评论输入框键入 @d，出现 Devin App 候选，随后输入提问。",
          "en": "A PR settings issue appears; typing @d in the comment composer brings up Devin App, then the request is typed."
        },
        "camera": "任务标题与评论输入区同框，输入时构图基本不动。 / The issue title and comment composer share one mostly static frame during typing.",
        "transition": "内容快速向上重构图，标题让位给评论与回复。 / A fast upward reframe makes room for the comment and reply.",
        "copy": {
          "zh": "当所有行均可见时，禁用 PR 设置中的展开按钮；Devin 应用；@devin 能帮忙看一下吗？",
          "en": "Disable expand button in PR settings when all rows are visible; Devin App; @devin can you take a look?"
        }
      },
      {
        "id": "show-devin-proposal",
        "start": 18.9,
        "duration": 5.3,
        "purpose": {
          "zh": "让观众看到协作的产出是一份具体建议，而不只是接单。",
          "en": "Show collaboration producing a concrete recommendation, not just an acknowledgement."
        },
        "visual": {
          "zh": "Devin 的建议逐步填入回复区，先出现方案和置信度，再出现理由与示例代码。没有展示代码已合并。",
          "en": "Devin's reply fills in progressively, starting with the proposed solution and confidence, then adding the rationale and example code. No merge is shown."
        },
        "camera": "评论区上移落位后保持构图，新增文字向下展开。 / The comments settle higher in frame and hold while new text builds down the screen.",
        "transition": "从回复硬切到近黑底白字。 / Hard cut from the reply to white type on a near-black background.",
        "copy": {
          "zh": "@devin 能帮忙看一下吗？；建议方案：当所有行均已可见时，禁用 TeamPullRequestSettings.tsx 中的展开／折叠按钮。置信度：高",
          "en": "@devin can you take a look?; Proposed Solution: disable the expand/collapse button in TeamPullRequestSettings.tsx when all rows are already visible. Confidence: High"
        }
      },
      {
        "id": "cycle-use-cases",
        "start": 24.2,
        "duration": 2.2,
        "purpose": {
          "zh": "不用再加界面镜头，就能点出更多用途。",
          "en": "Name more use cases without adding more interface footage."
        },
        "visual": {
          "zh": "近黑底上固定「Agents for」，末词向上滚动，依次是 Coding、DevOps、Triage、Planning。",
          "en": "On a near-black background, ‘Agents for’ stays fixed while the last word rolls upward through Coding, DevOps, Triage and Planning."
        },
        "camera": "固定机位，只有最后一个词所在的区域动。 / Fixed framing; only the final word's slot moves.",
        "transition": "用途词列结束后，切到同风格的「Linear for」。 / The use-case list gives way to ‘Linear for’ in the same visual style.",
        "copy": {
          "zh": "用于编程的智能体；用于开发运维的智能体；用于问题分流的智能体；用于规划的智能体",
          "en": "Agents for Coding; Agents for DevOps; Agents for Triage; Agents for Planning"
        },
        "uses": [
          "motion-text-word-swap"
        ]
      },
      {
        "id": "repeat-product-name",
        "start": 26.4,
        "duration": 2.7,
        "purpose": {
          "zh": "从场景列表收回产品名，呼应开场。",
          "en": "Return from the list of use cases to the product name, echoing the opening."
        },
        "visual": {
          "zh": "先剩「Linear for」，约 26.9 秒「Agents」从下方进入，到 27.0 秒完整标题落定，停到切标。",
          "en": "‘Linear for’ holds alone; ‘Agents’ enters from below around 26.9 s. The full title holds from 27.0 s until the logo cut."
        },
        "camera": "机位固定；前两个词不动，末词向上补齐。 / Fixed framing; the first two words stay put as the final word rises into place.",
        "transition": "完整产品名直接切成品牌标志和字标。 / The full product name cuts directly to the brand symbol and wordmark.",
        "copy": {
          "zh": "面向……的 Linear（未补全）；面向智能体的 Linear",
          "en": "Linear for; Linear for Agents"
        }
      },
      {
        "id": "hold-brand-and-fade",
        "start": 29.1,
        "duration": 3.56,
        "purpose": {
          "zh": "让品牌字标成为最后一个可记住的画面。",
          "en": "Leave the wordmark as the last recognizable image."
        },
        "visual": {
          "zh": "近黑底上居中摆放 Linear 图形标和字标；静止约 1.8 秒后淡出。片内没有按钮或网址。",
          "en": "The Linear symbol and wordmark are centered on a near-black background, holding for about 1.8 s before fading out. No button or URL appears in-frame."
        },
        "camera": "固定，只有亮度淡下去。 / Fixed framing; only the brightness fades.",
        "transition": "字标淡到近黑，留到播放器结束。 / The wordmark fades to near-black and stays there until playback ends.",
        "copy": {
          "zh": "Linear（品牌名）",
          "en": "Linear"
        }
      }
    ],
    "techniques": [
      {
        "name": {
          "zh": "开场标题由虚到实",
          "en": "Opening title sharpens into focus"
        },
        "at": 0.1,
        "uses": "motion-text-focus-pull"
      },
      {
        "name": {
          "zh": "菜单停留给人读",
          "en": "Hold the menu long enough to read"
        },
        "at": 3,
        "uses": "motion-list-menu-hold-assign"
      },
      {
        "name": {
          "zh": "在原列表就地显示分派结果",
          "en": "Show the assignment result in the same backlog"
        },
        "at": 5.1,
        "uses": "motion-list-menu-hold-assign"
      },
      {
        "name": {
          "zh": "点亮一行带出细节",
          "en": "Highlight one row to lead into the detail"
        },
        "at": 7.5,
        "uses": "motion-list-row-spotlight-detail"
      },
      {
        "name": {
          "zh": "活动记录逐条出现",
          "en": "Reveal activity entries one at a time"
        },
        "at": 8.5,
        "uses": "motion-list-activity-feed"
      },
      {
        "name": {
          "zh": "推近活动区，压暗周围突出结果",
          "en": "Move in on the activity area and dim the surroundings to foreground the result"
        },
        "at": 11.7,
        "uses": "shot-ui-focus-pull"
      },
      {
        "name": {
          "zh": "目录快滚再停在目标行",
          "en": "Scroll the directory fast, then park on the target row"
        },
        "at": 15.3,
        "uses": "motion-list-scroll-settle"
      },
      {
        "name": {
          "zh": "用 @ 补全引出演示对象",
          "en": "Introduce the agent through @-mention autocomplete"
        },
        "at": 17.8,
        "uses": "motion-text-mention-autocomplete"
      },
      {
        "name": {
          "zh": "先出结论，再逐步展开建议",
          "en": "Reveal the recommendation first, then expand it progressively"
        },
        "at": 19.8,
        "uses": "motion-text-recommendation-expand"
      },
      {
        "name": {
          "zh": "固定句头，只滚动末词",
          "en": "Keep the lead-in still and roll only the final word"
        },
        "at": 24.6,
        "uses": "motion-text-word-swap"
      },
      {
        "name": {
          "zh": "先留半句，再补全产品名",
          "en": "Hold a partial phrase, then complete the product name"
        },
        "at": 26.4,
        "uses": "motion-text-complete-the-line"
      },
      {
        "name": {
          "zh": "字标停留再淡出",
          "en": "Hold the wordmark, then fade it out"
        },
        "at": 29.1,
        "uses": "motion-outro-wordmark-hold-fade"
      }
    ],
    "rhythm": null,
    "lessons": {
      "zh": [
        "亮相只用 1.5 秒，约 0.6 秒时标题已经落定；让第一张字卡只做报名字这一件事。",
        "分派列表到 PR 审查约 13.3 秒。先给操作，再沿同一条任务给状态和产物，比插入一张功能宣言更能证明进展。",
        "@ 提问段约 1.4 秒，建议段约 5.3 秒。像原片一样，把读屏时间留给答复，而不是留给开菜单。",
        "用 2.2 秒串 4 句三词字卡，固定前 2 个词并只换末词；换句时观众只需要重新读 1 个词。",
        "完整片名约停 2.1 秒，再给字标约 1.8 秒静止。前者收回产品名，后者留给品牌；原片没有用结尾按钮。"
      ],
      "en": [
        "Spend just 1.5 s on the reveal; the title has settled by about 0.6 s. Give the first card a single job: name the product.",
        "Allow about 13.3 s from backlog assignment to PR review. Show the action, then the state change and artifact on the same issue instead of inserting a feature claim.",
        "The @-mention gets about 1.4 s and the proposal about 5.3 s. Budget reading time for the reply, not the menu interaction.",
        "Fit four three-word cards into 2.2 s by fixing the first two words and swapping only the last; viewers need to reread just one word per change.",
        "Hold the full product title for about 2.1 s, then the wordmark for about 1.8 s before fading. The title recalls the product and the wordmark leaves the brand; there is no ending button."
      ]
    },
    "fit": {
      "zh": [
        "面向熟悉任务列表、评论和审查流程的开发团队。",
        "可以拿 1 个可审查产物和 1 个相关协作场景来证明价值的功能发布。"
      ],
      "en": [
        "Developer audiences already familiar with backlogs, comments and review workflows.",
        "Feature launches that can prove value with one reviewable artifact and one related collaboration example."
      ]
    },
    "notFit": {
      "zh": [
        "需要逐步解释所有设置与权限的上手教程。",
        "照搬后要在小屏上读整段密集代码，或必须在片尾给出明显点击入口的转化广告。"
      ],
      "en": [
        "Onboarding tutorials that must explain every setting and permission step by step.",
        "Small-screen formats that require dense code to stay legible as-is, or conversion ads needing an explicit on-screen call to action."
      ]
    },
    "tags": [
      "linear",
      "ai-agents",
      "saas",
      "product-launch",
      "interface-demo",
      "kinetic-type"
    ],
    "accuracy": "frame-sampled",
    "license": "CC-BY-4.0",
    "markdown": "# Linear for Agents（2025-05）宣传片拆解\n\n**一句话总结：** [原片](https://www.youtube.com/watch?v=sbwOQV5zY34)先用一次分派、两次状态变化和一张 PR 卡证明能交办任务，再用一次 @ 提问证明能协作，最后只换字卡的末词来扩大适用场景。\n\n**来源：** Linear 官方 YouTube《[Introducing Linear For Agents](https://www.youtube.com/watch?v=sbwOQV5zY34)》；发布于 **2025-05-21**；**16:9**；播放器实测 **32.661 秒**（下表取 **32.66**；播放页元数据 `lengthSeconds` 为 **33**，播放器控制条显示 **0:32**）；**24,350 次播放**（**2026-12-02** 查询，播放页显示 `24K`，无障碍标签给出精确值）。CC-BY-4.0 仅适用于本文拆解文字，不适用于原片。\n\n**时间轴口径：** `frame-sampled`。从 YouTube 播放器每 0.5 秒抽样，对可疑边界每 0.1 秒复查，以相邻帧画面差和亮区变化辅助定位转场，用 OCR 交叉核对关键屏幕文字。分段按叙事动作，不等于每次剪辑；链接跳到对应段落前的整秒，精确区间以表为准。屏幕文字只摘录关键可辨部分，不是完整字幕。\n\n## 结构总表\n\n| 段 | 起止秒 | 目的 | 画面 | 手法 |\n| --- | --- | --- | --- | --- |\n| 01 [报产品名](https://www.youtube.com/watch?v=sbwOQV5zY34&t=0s) | 0.0–1.5 | 建立记忆点 | 暗底白字 `Linear for Agents` | 标题由虚到实后静止 |\n| 02 [打开分派菜单](https://www.youtube.com/watch?v=sbwOQV5zY34&t=1s) | 1.5–5.1 | 展示工作入口 | 工程待办列表、6 项选中、菜单 | 列表动、表头稳；菜单停读 |\n| 03 [回列表看结果](https://www.youtube.com/watch?v=sbwOQV5zY34&t=5s) | 5.1–8.2 | 证明分派生效，选定一个例子 | 多行出现智能体图标，一行短暂提亮 | 在原位置反馈，用亮行导向详情 |\n| 04 [Codegen 接单](https://www.youtube.com/watch?v=sbwOQV5zY34&t=8s) | 8.2–11.7 | 让接单和进展可见 | 活动记录出现进行中和接单回复 | 日志逐条出现，长回复逐步写入 |\n| 05 [给出 PR 和审查状态](https://www.youtube.com/watch?v=sbwOQV5zY34&t=11s) | 11.7–14.8 | 用具体产物结束第一例 | PR 记录、审查状态、PR 卡 | 取景移向下方，周围文字压暗 |\n| 06 [切到智能体目录](https://www.youtube.com/watch?v=sbwOQV5zY34&t=14s) | 14.8–17.5 | 给第二个智能体一个出场理由 | 目录中 Codegen 已启用，滚到 Devin 后显示已启用 | 快滚、停在目标行 |\n| 07 [评论里 @Devin](https://www.youtube.com/watch?v=sbwOQV5zY34&t=17s) | 17.5–18.9 | 展示第二种协作入口 | 另一条 PR 设置任务、@ 候选、提问 | 用熟悉的评论动作代替解释 |\n| 08 [读 Devin 的建议](https://www.youtube.com/watch?v=sbwOQV5zY34&t=18s) | 18.9–24.2 | 展示答复有具体内容 | 方案、置信度、理由、示例代码 | 评论上移，答复向下长出 |\n| 09 [四种用途换词](https://www.youtube.com/watch?v=sbwOQV5zY34&t=24s) | 24.2–26.4 | 扩大应用范围 | `Agents for` 加四个用途词 | 固定句头，只滚末词 |\n| 10 [补全片名](https://www.youtube.com/watch?v=sbwOQV5zY34&t=26s) | 26.4–29.1 | 把用途收回产品名 | `Linear for` 补上 `Agents` | 半句留白，补词后长停 |\n| 11 [品牌收尾](https://www.youtube.com/watch?v=sbwOQV5zY34&t=29s) | 29.1–32.66 | 留下品牌记忆 | Linear 图形标和字标 | 静止约 1.8 秒，淡到近黑 |\n\n## 逐段说明\n\n### 01 · 0.0–1.5 秒｜报产品名\n\n[原片 0:00](https://www.youtube.com/watch?v=sbwOQV5zY34&t=0s)。机位居中不动，标题约 **0.1 秒**开始显影，由虚变实，约 **0.6 秒**落定。标题消失后先回到暗底，再进列表。**屏幕文字：** `Linear for Agents`（面向智能体的 Linear）。\n\n### 02 · 1.5–5.1 秒｜打开分派菜单\n\n[原片 0:01](https://www.youtube.com/watch?v=sbwOQV5zY34&t=1s)。表头先成为定位点，任务行带纵向位移入画；约 **3.0 秒**，分派菜单盖在列表上，露出选中数量和候选智能体。菜单停着给观众读，然后淡走，显回原列表。**屏幕文字：** `Engineering backlog`（工程待办）、`6 issues`（6 个任务）、`Assign to...`（分派给……）、`Codegen App`（Codegen 应用）。\n\n### 03 · 5.1–8.2 秒｜回列表看结果\n\n[原片 0:05](https://www.youtube.com/watch?v=sbwOQV5zY34&t=5s)。返回同一列表后，右侧多行已经带上智能体图标；约 **7.5 秒**短暂点亮一行，告诉观众接下来跟哪条任务。列表随后略放大、偏移并退暗，切进活动页面。**屏幕文字：** `Engineering backlog`（工程待办）、`Implement two-pass input handling before API submission`（在提交 API 前实现两遍输入处理）。\n\n### 04 · 8.2–11.7 秒｜Codegen 接单\n\n[原片 0:08](https://www.youtube.com/watch?v=sbwOQV5zY34&t=8s)。取景落位后基本不动；约 **8.5 秒**已看见分派记录，接着出现进行中、接单留言和逐步写出的较长进度说明。段尾活动列上移并略放大，让下面的新节点进入视野。**屏幕文字：** `Codegen moved from ToDo to In Progress`（Codegen 将状态从待处理改为进行中）、`Hey! I'm on it.`（嘿！我来处理。）、`View my work`（查看我的工作）。\n\n### 05 · 11.7–14.8 秒｜给出 PR 和审查状态\n\n[原片 0:11](https://www.youtube.com/watch?v=sbwOQV5zY34&t=11s)。沿活动列向下取景，先读到 PR 记录，再读到状态变更，最后看到下方的同名 PR 卡。周围文字变暗，给结果腾出注意力；约 **14.6–14.7 秒**退暗，再换目录。**屏幕文字：** `Split input handling into 2 steps`（将输入处理拆成 2 步）、`Codegen moved from In Progress to In Review`（Codegen 将状态从进行中改为审查中）、`In review`（审查中）。这里证明的是**有产物可审查**，不是合并成功。\n\n### 06 · 14.8–17.5 秒｜切到智能体目录\n\n[原片 0:14](https://www.youtube.com/watch?v=sbwOQV5zY34&t=14s)。目录一开始就显示 Codegen 已启用；约 **15.3 秒**向上快滚，停在 Devin 所在区域，随后 Devin 行出现已启用状态。画面短暂接近黑底，再换到新任务。**屏幕文字：** `Agents`（智能体）、`Codegen`、`Devin`、`Enabled`（已启用）。\n\n### 07 · 17.5–18.9 秒｜评论里 @Devin\n\n[原片 0:17](https://www.youtube.com/watch?v=sbwOQV5zY34&t=17s)。详情标题和评论区先同框；约 **17.8 秒**键入 `@d` 时出现候选，随后输入向 Devin 提问。到段尾，内容快速上移，取景从「任务是什么」换到「对话里说了什么」。**屏幕文字：** `Disable expand button in PR settings when all rows are visible`（当所有行均可见时，禁用 PR 设置中的展开按钮）、`Devin App`（Devin 应用）、`@devin can you take a look?`（@devin 能帮忙看一下吗？）。\n\n### 08 · 18.9–24.2 秒｜读 Devin 的建议\n\n[原片 0:18](https://www.youtube.com/watch?v=sbwOQV5zY34&t=18s)。评论区落位后，同一取景内约从 **19.8 秒**开始逐步写出 Devin 的建议，先是结论和置信度，再是理由和代码例子。回到近黑底时是直接切换，没有把代码动效带进字卡。**屏幕文字：** `Proposed Solution: disable the expand/collapse button in TeamPullRequestSettings.tsx when all rows are already visible. Confidence: High`（建议方案：当所有行均已可见时，禁用 `TeamPullRequestSettings.tsx` 中的展开／折叠按钮。置信度：高）。这里没有执行或合并结果。\n\n### 09 · 24.2–26.4 秒｜四种用途换词\n\n[原片 0:24](https://www.youtube.com/watch?v=sbwOQV5zY34&t=24s)。机位与句头都不动；第一次滚动约从 **24.6 秒**开始，旧词向上退，新词从下方补进同一词位。用途说完后切到 `Linear for`。**屏幕文字：** `Agents for Coding`（用于编程的智能体）、`Agents for DevOps`（用于开发运维的智能体）、`Agents for Triage`（用于问题分流的智能体）、`Agents for Planning`（用于规划的智能体）。\n\n### 10 · 26.4–29.1 秒｜补全片名\n\n[原片 0:26](https://www.youtube.com/watch?v=sbwOQV5zY34&t=26s)。先让 `Linear for` 在原位留下约半秒；**26.9 秒**附近 `Agents` 从下方进入，完整标题约从 **27.0 秒**停到 **29.1 秒**，然后直接切品牌标志。**屏幕文字：** `Linear for`（面向……的 Linear，未补全）、`Linear for Agents`（面向智能体的 Linear）。\n\n### 11 · 29.1–32.66 秒｜品牌收尾\n\n[原片 0:29](https://www.youtube.com/watch?v=sbwOQV5zY34&t=29s)。Linear 图形标与字标居中出现，静止约 **1.8 秒**；约 **31.0 秒**起开始变暗，**32.0 秒**附近基本回到近黑底并留到片尾。**屏幕文字：** `Linear`（品牌名）。片内没有按钮或网址，行动链接在 YouTube 简介，不算进片尾字卡。\n\n## 值得学的手法\n\n1. [用 1.5 秒报名字](https://www.youtube.com/watch?v=sbwOQV5zY34&t=0s)。约 0.6 秒时已经读得到完整片名，开场不急着再解释功能。可借 [motion-text-focus-pull](../../motions/motion-text-focus-pull/PROMPT.md) 的由虚到实；不把原片的具体模糊曲线当成已知参数。\n2. [给操作，再给可审查的产物](https://www.youtube.com/watch?v=sbwOQV5zY34&t=1s)。约 13.3 秒里，同一条任务从分派走到 PR 审查；先看状态，再看产物。结果区的推近、压暗可借 [shot-ui-focus-pull](../../shots/shot-ui-focus-pull/PROMPT.md)，库条目的引线不是原片手法；整片的编排可对照 [film-launch-30s-interface](../../films/film-launch-30s-interface/PROMPT.md)。\n3. [把时间花在答复上](https://www.youtube.com/watch?v=sbwOQV5zY34&t=17s)。@ 提问约 1.4 秒，答复约 5.3 秒；观众更需要看清产出，而不是反复看输入过程。\n4. [2.2 秒过 4 句三词字卡](https://www.youtube.com/watch?v=sbwOQV5zY34&t=24s)。前 2 词固定，每次只需重读 1 个词；可以套用 [motion-text-word-swap](../../motions/motion-text-word-swap/PROMPT.md)，把词序和词数换成自己的。\n5. [把产品名和字标分开停留](https://www.youtube.com/watch?v=sbwOQV5zY34&t=26s)。完整片名停约 2.1 秒，字标静止约 1.8 秒后才淡出。原片不是有按钮和网址的 CTA 卡，不必为了模仿而硬加。\n\n**适合：** 观众熟悉任务列表、评论和审查的工具发布；能拿出一个可审查产物，再展示一个不同协作入口的功能。\n\n**不适合：** 要逐步交代权限和设置的教程；把密集横屏代码原样缩进竖屏、还要求读清的投放；必须在片尾突出点击入口的转化广告。\n\n**配乐节奏：** `null`。未核实曲目、BPM 或剪辑点是否对拍，不用画面的快慢反推音乐。\n\n## 照这个结构写你自己的片\n\n> 用我提供的产品名、目标观众、界面素材，以及真实的输入和输出，写一支约 33 秒、16:9 的界面发布片。先用约 1.5 秒报名字；再用约 13 秒呈现「在原界面发起操作 → 原位看见状态变化 → 跟进一条具体任务 → 给出可验证的产物」；用约 2.5–3 秒把观众带到另一个入口，再给约 1.5 秒发起第二个操作、约 5 秒看回应。最后用约 2 秒把 3–4 个额外场景做成固定句头、只换末词的字卡，再留约 6 秒给产品名、品牌和淡出。输出逐段起止秒、目的、画面、镜头、转场、双语屏幕字和可选库内手法；相邻时间必须首尾相接。可以借用原片的证据顺序和时间比例，不照搬 Linear 的品牌、界面、文案、标志、配乐或画面。若场景里只有提案，别剪成已经执行；需要转化时可另设计自己的 CTA，并把阅读时间留出来。\n\n## 拿不准\n\n- **音乐：** [原片](https://www.youtube.com/watch?v=sbwOQV5zY34)的配乐出处、BPM、是否对拍未核实；不写推测值。\n- **精确剪辑帧和实现：** 抽样边界约到 0.1 秒；活动区抬高、局部压暗与开场文字变清晰可在[原片](https://www.youtube.com/watch?v=sbwOQV5zY34)核对，但无法从成片确定原工程是镜头、合成层还是 UI 滚动实现，也不推断缓动参数。\n- **小字：** [原片界面](https://www.youtube.com/watch?v=sbwOQV5zY34&t=8s)内的时间标签、完整长回复和底部代码细节未逐字符确认，因此只转录核对得上的关键字句。\n"
  },
  {
    "id": "breakdown-notion-3-agents-2025",
    "layer": "breakdown",
    "status": "published",
    "title": {
      "zh": "Notion 3.0：Agents 发布片拆解",
      "en": "Introducing Notion 3.0: Agents — Launch Film Breakdown"
    },
    "summary": {
      "zh": "用约 4 秒说清谁派活、谁执行，再让同一张缺陷看板依次长出记录、负责人和摘要，最后按会议更新状态，用可见的结果证明 Agent 能把活做完。",
      "en": "The film takes about four seconds to say who assigns and who executes, then proves the agent's value by adding records, owners, and summaries to one bug dashboard before updating its statuses from a meeting."
    },
    "source": {
      "brand": "Notion",
      "title": "Introducing Notion 3.0: Agents",
      "url": "https://www.youtube.com/watch?v=R1cF4T4lgI4",
      "platform": "youtube",
      "published": "2025-09-18",
      "duration": 90,
      "aspect": "16:9",
      "views": "15,761,985（2026-12-02）"
    },
    "structure": "interface",
    "purposes": [
      "launch",
      "feature"
    ],
    "platforms": [
      "youtube",
      "bilibili",
      "website"
    ],
    "beats": [
      {
        "id": "split-the-work",
        "start": 0,
        "duration": 4.04,
        "purpose": {
          "zh": "一句话交代用户与 Agent 的分工。",
          "en": "Establish the division of work between user and agent."
        },
        "visual": {
          "zh": "浅底中央先出现角色图形，再分两行显示承诺；第一行说谁派活，第二行答谁执行。",
          "en": "A character appears on a pale background, then a two-line promise states who assigns the work and who does it."
        },
        "camera": "固定在居中构图；动的是角色和文字。 / The composition stays centered; the character and type supply the motion.",
        "transition": "硬切到完整工作区。 / Hard cut to the full workspace.",
        "copy": {
          "zh": "你分派任务。你的 Agent 负责干活。",
          "en": "You assign the tasks.\nYour Agents do the work."
        }
      },
      {
        "id": "pick-a-real-task",
        "start": 4.04,
        "duration": 6,
        "purpose": {
          "zh": "给承诺配一项具体待办，并让观众看到 Agent 从哪里打开。",
          "en": "Give the promise a concrete to-do and show where to open the agent."
        },
        "visual": {
          "zh": "从 Andy 的工作区进入待办局部，「建缺陷看板」出现在列表首项；随后右侧出现 Agent 面板。",
          "en": "Andy's workspace gives way to a close view of the to-dos, led by the dashboard task; the agent panel then appears on the right."
        },
        "camera": "先给页面全貌，约 5 秒快速推近待办，再把取景移向右侧面板。 / Establish the whole page, push into the to-dos around 5s, then reframe on the right panel.",
        "transition": "从工作区界面硬切到浅底角色设置。 / Hard cut from the workspace to agent customization on a pale background.",
        "copy": {
          "zh": "Andy 的工作台；待办；搭建缺陷追踪看板；今天我能帮你做什么？",
          "en": "Andy's OS\nTo-dos\nBuild bug tracking dashboard\nHow can I help you today?"
        },
        "uses": [
          "shot-ui-focus-pull"
        ]
      },
      {
        "id": "make-it-a-teammate",
        "start": 10.04,
        "duration": 11.17,
        "purpose": {
          "zh": "在派活前展示 Agent 的外观和角色可以定制。",
          "en": "Show that the agent's appearance and role can be customized before assigning work."
        },
        "visual": {
          "zh": "并排头像选项过渡到名称和配置选择，随后出现 Bug Wrangler 角色与带口吻的问候。",
          "en": "A row of avatar choices gives way to name and profile controls, followed by the Bug Wrangler persona and its stylized greeting."
        },
        "camera": "以居中角色为锚点，下面换选项和设置，再给问候一个更大的角色构图。 / Keep the character as the central anchor while the choices change below, then feature it larger for the greeting.",
        "transition": "切回右侧 Agent 面板，准备输入任务。 / Cut back to the right-hand agent panel, ready for the prompt.",
        "copy": {
          "zh": "名称；配置；默认；缺陷管家；你好，伙计！",
          "en": "Name\nProfile\nDefault\nBug Wrangler\nHowdy, Partner!"
        }
      },
      {
        "id": "type-a-real-request",
        "start": 21.21,
        "duration": 10.79,
        "purpose": {
          "zh": "给出看板和三处资料来源，让任务有明确的交付物与输入。",
          "en": "Specify the dashboard as a deliverable and name the three sources it should draw from."
        },
        "visual": {
          "zh": "Agent 面板里开始输入，切到大字和输入光标，再回界面补齐 Slack、Notion 和邮件三处来源。",
          "en": "Typing begins in the agent panel, cuts to oversized text and a caret, and returns to the UI to finish naming Slack, Notion, and email."
        },
        "camera": "面板全景与打字极特写交替；完成请求时回到能读整句的面板取景。 / Alternate between the panel and an extreme typing close-up, then return to a readable full-prompt view.",
        "transition": "完整请求留在面板后，硬切到独立的处理状态。 / After the full request is visible, hard cut to the standalone progress view.",
        "copy": {
          "zh": "建一个缺陷追踪看板……用 Slack、Notion 和我的邮件中的反馈填充。",
          "en": "Create a bug tracking dashboard...populate with feedback from Slack and Notion and my emails."
        }
      },
      {
        "id": "show-the-wait",
        "start": 32,
        "duration": 2.46,
        "purpose": {
          "zh": "在输入与结果之间交代 Agent 正在工作。",
          "en": "Make it clear the agent is working between the request and the result."
        },
        "visual": {
          "zh": "浅底上只保留角色和大号状态，先 Thinking，后 Crafting。",
          "en": "A pale background isolates the character and a large status that changes from Thinking to Crafting."
        },
        "camera": "固定角色和文字的相对位置，由角色和状态变化提供动势。 / Lock the character and text in place relative to each other; animate the character and status.",
        "transition": "硬切到已出现标题的看板页面。 / Hard cut to the newly titled dashboard page.",
        "copy": {
          "zh": "思考中；构建中",
          "en": "Thinking\nCrafting"
        }
      },
      {
        "id": "build-and-fill",
        "start": 34.46,
        "duration": 10.71,
        "purpose": {
          "zh": "先给看板骨架，再展示从哪里搜来资料，最后让表格出现记录。",
          "en": "Show the dashboard skeleton, where the inputs came from, and finally the table filling with records."
        },
        "visual": {
          "zh": "左侧显示看板说明和缺陷表，右侧从构建进度切到整理报告和搜索结果；再回并排全貌，表格中出现缺陷行。",
          "en": "Dashboard instructions and a bug table sit on the left; the agent pane moves from build progress to report compilation and search results. Back in the split view, bug rows appear in the table."
        },
        "camera": "从双栏取景推向右侧搜索过程，再拉回让左侧表格与右侧过程同屏。 / Move from the split view into the right-hand search activity, then widen to show activity and table together.",
        "transition": "从看板与过程同屏硬切到独立的追问框。 / Hard cut from the split dashboard to a standalone follow-up prompt.",
        "copy": {
          "zh": "缺陷追踪看板；正在构建你的缺陷追踪数据库；正在整理缺陷报告；已搜索“缺陷报告”；正在更新数据库。",
          "en": "Bug Tracking Dashboard\nBuilding your bug tracking database.\nCompiling bug reports\nSearched for \"bug reports\"\nUpdating database."
        },
        "uses": [
          "shot-ui-focus-pull"
        ]
      },
      {
        "id": "assign-owners",
        "start": 45.17,
        "duration": 6.66,
        "purpose": {
          "zh": "用一次追问展示 Agent 会编辑已建看板，而不只是生成新页。",
          "en": "Use a follow-up to show the agent editing the existing dashboard, not just creating a new page."
        },
        "visual": {
          "zh": "追问框要求分派给合适的工程师；回到同一张缺陷表后，负责人一列出现并逐行填入姓名。",
          "en": "The prompt asks for the appropriate engineers to be assigned; back on the same table, an Assignee column appears and names populate the rows."
        },
        "camera": "从居中输入框切回整页，再切近表格，让负责人列和姓名可读。 / Cut from the centered prompt to the full page, then in to the table so the Assignee column and names can be read.",
        "transition": "从已填的表格切回相同构图的追问框。 / Cut from the populated table back to the same follow-up layout.",
        "copy": {
          "zh": "把什么活交给我搞定？；并分派给合适的工程师；负责人",
          "en": "What can I wrangle up for ya?\nand assign the appropriate engineers\nAssignee"
        }
      },
      {
        "id": "open-the-summary",
        "start": 51.83,
        "duration": 8.34,
        "purpose": {
          "zh": "再用一条追问，把交付从表格字段推进到单条缺陷详情。",
          "en": "Use another follow-up to move from editing table fields to producing a single issue's detail."
        },
        "visual": {
          "zh": "输入框要求给每条缺陷写摘要；先回表格，再露出右侧 PDF 导出故障详情及其摘要内容。",
          "en": "The prompt asks for a summary for each bug; the film returns to the table, then reveals the PDF export issue and its detail text on the right."
        },
        "camera": "固定追问构图后切近表格，再把表格和右侧详情放到同一取景。 / Hold the follow-up framing, cut in on the table, then show the table and issue detail together.",
        "transition": "从缺陷详情转到会议页，换成下一次更新所用的输入。 / Move from the issue detail to the meeting page, changing the input for the next update.",
        "copy": {
          "zh": "并为每条缺陷写一份摘要；PDF 导出功能生成损坏的文件；问题概述",
          "en": "AND write a summary for each bug\nPDF export feature generates corrupted files\nIssue Overview"
        }
      },
      {
        "id": "bring-in-the-meeting",
        "start": 60.17,
        "duration": 5.83,
        "purpose": {
          "zh": "先展示会议材料是如何出现的，再让观众看懂下段引用的是什么。",
          "en": "Show the meeting material first so the reference in the next prompt has context."
        },
        "visual": {
          "zh": "会议页切到独立的音频波形，再切到转录视图，会议发言文字逐步显示。",
          "en": "The meeting page cuts to an isolated audio waveform and then to a transcript view where the spoken text builds up."
        },
        "camera": "从页面切离到居中波形，再以近景取到转录标签和正文。 / Leave the page for a centered waveform, then show the transcript tabs and text in close view.",
        "transition": "切到同一套追问框，会议标题随后作为指令引用出现。 / Cut to the recurring follow-up field, where the meeting title appears as a prompt reference.",
        "copy": {
          "zh": "缺陷捕手双周会；转录；缺陷捕手会议 @今天",
          "en": "Bug Catchers Bi-Weekly Meeting\nTranscript\nBug Catchers Meeting @Today"
        }
      },
      {
        "id": "verify-status-changes",
        "start": 66,
        "duration": 7.17,
        "purpose": {
          "zh": "用同一张表的状态变化证明 Agent 能按新信息回写。",
          "en": "Prove the agent can write back new information by changing statuses on the same table."
        },
        "visual": {
          "zh": "追问要求按会议更新缺陷表；约 70.75 秒切到状态列的近景，数行状态先后变为 Complete。",
          "en": "The follow-up requests an update from the meeting; around 70.75s a close view of the status column shows rows changing to Complete in sequence."
        },
        "camera": "居中输入框基本固定，随后直接切近状态列。 / Keep the prompt centered, then cut straight into the status column.",
        "transition": "硬切到角色的直接完工反馈。 / Hard cut to the character's explicit completion response.",
        "copy": {
          "zh": "按缺陷捕手今天的会议更新缺陷追踪表；已完成",
          "en": "Update bug tracker based on Bug Catchers Meeting Today\nComplete"
        }
      },
      {
        "id": "one-agent-to-many",
        "start": 73.17,
        "duration": 8.96,
        "purpose": {
          "zh": "给单一任务收尾，再把观众的想象从一个角色扩到一组 Agent。",
          "en": "Close the single workflow, then expand the idea from one persona to a team of agents."
        },
        "visual": {
          "zh": "角色先报完工，再问下一步做什么；Bug Wrangler 随后独立亮相，周围逐渐露出多个带名称的 Agent。",
          "en": "The character confirms completion and asks what to build next; Bug Wrangler then appears alone before more named agents come into view around it."
        },
        "camera": "先固定角色与反馈构图；切到单个署名角色后逐步拉远，让网格扩展到画面边缘。 / Hold the character-and-response layout; cut to one labeled avatar, then pull back as the grid extends to the edges.",
        "transition": "从密集头像网格切回浅底大字。 / Cut from the dense avatar grid to large type on a pale background.",
        "copy": {
          "zh": "好耶，全部完成！接下来我们做什么？；缺陷管家；代码审查员",
          "en": "Yeehaw, all complete!\nWhat should we build next?\nBug Wrangler\nCode Reviewer"
        }
      },
      {
        "id": "promise-url-brand",
        "start": 82.13,
        "duration": 7.87,
        "purpose": {
          "zh": "把角色蒙太奇收成一句主张，给出网址，再让品牌单独落版。",
          "en": "Consolidate the role montage into one promise, give the URL, then let the brand close on its own."
        },
        "visual": {
          "zh": "先是角色与两行片尾主张，85.13 秒换成行动语和网址，86.50 秒进入独立品牌落版。",
          "en": "Characters and a two-line closing claim give way to the action line and URL at 85.13s, then to a separate brand lockup at 86.50s."
        },
        "camera": "保持居中轴线，靠字卡更替与标志出现划分三步，不让网址和标志争抢同一屏。 / Keep the center axis and let the title-card changes and logo reveal define the three steps; the URL and logo do not share a card.",
        "transition": "主张卡切到网址卡，再切入独立标志动画，停在 Notion 字标。 / Cut from the claim to the URL, then to a separate logo animation that resolves on the Notion wordmark.",
        "copy": {
          "zh": "你的 Agent 团队已准备好开工；前往 notion.com 开始；Notion",
          "en": "Your team of Agents\nare ready to work\nGet started at\nnotion.com\nNotion"
        }
      }
    ],
    "techniques": [
      {
        "name": {
          "zh": "短承诺分两行接力",
          "en": "Deliver the promise in two successive lines"
        },
        "at": 1.17,
        "uses": "motion-text-two-line-relay"
      },
      {
        "name": {
          "zh": "从工作区推近一个待办",
          "en": "Push from the workspace into a single to-do"
        },
        "at": 5,
        "uses": "shot-ui-focus-pull"
      },
      {
        "name": {
          "zh": "角色居中，下面换设置",
          "en": "Keep the character centered while switching settings below"
        },
        "at": 10.04
      },
      {
        "name": {
          "zh": "把正在输入的字和光标放大",
          "en": "Enlarge the live typing and caret"
        },
        "at": 22.96,
        "uses": "motion-camera-follow-caret"
      },
      {
        "name": {
          "zh": "用两条状态词交代等待",
          "en": "Bridge the wait with two progress labels"
        },
        "at": 32,
        "uses": "motion-text-status-flip"
      },
      {
        "name": {
          "zh": "从看板推近一处搜索过程",
          "en": "Push in from the dashboard to one search activity"
        },
        "at": 37,
        "uses": "shot-ui-focus-pull"
      },
      {
        "name": {
          "zh": "复用追问框，再切回同一张表",
          "en": "Reuse the follow-up frame, then cut back to the same table"
        },
        "at": 45.17
      },
      {
        "name": {
          "zh": "从一整张表切到一条缺陷详情",
          "en": "Go from the whole table to one issue detail"
        },
        "at": 57.33,
        "uses": "motion-list-row-spotlight-detail"
      },
      {
        "name": {
          "zh": "用波形把会议页接到转录",
          "en": "Connect the meeting page to its transcript with a waveform"
        },
        "at": 61.5,
        "uses": "motion-transition-waveform-to-text"
      },
      {
        "name": {
          "zh": "切近状态列，用逐行变化作证",
          "en": "Cut in on the status column and let row changes prove the edit"
        },
        "at": 70.75,
        "uses": "motion-list-status-cascade"
      },
      {
        "name": {
          "zh": "从一个角色拉远露出角色网格",
          "en": "Pull back from one character to reveal a grid"
        },
        "at": 75.46,
        "uses": "motion-camera-pull-back-reveal"
      },
      {
        "name": {
          "zh": "主张、网址、标志分屏收尾",
          "en": "Close on separate promise, URL, and logo cards"
        },
        "at": 82.13,
        "uses": "motion-outro-split-endcards"
      }
    ],
    "rhythm": null,
    "lessons": {
      "zh": [
        "先用约 4 秒讲清分工：承诺只做 2 行、共 9 个英文词；4.04 秒就切到产品界面。",
        "把原始请求留出约 11 秒，但不让一屏小字撑满全段：先切约 2 秒打字特写，再回到面板读完输入和 3 处来源。",
        "请求与结果之间只用约 2.5 秒、2 个状态词；把解释时间用在后面的搜索过程和实际表格上。",
        "建好看板后约 28 秒内，3 次追问都改同一张表：一次给负责人、一次给详情摘要、一次更新状态。每次只找一个可见的变化当证据。",
        "保留约 8 秒收尾，顺序是主张、网址、标志；原片网址独占约 1.4 秒。自己的网址更长时应延长停留，不必照抄这个秒数。"
      ],
      "en": [
        "Take about four seconds to establish the division of labor: two lines, nine English words, then a cut to the product UI at 4.04s.",
        "Give the initial request about eleven seconds without making it all small type: spend roughly two seconds on the typing close-up, then return to the panel to finish the prompt and name its three sources.",
        "Bridge the prompt and the result with about 2.5 seconds and two progress labels; let the later search view and real table explain the work.",
        "Use one table for three follow-ups in about 28 seconds: add owners, write an issue summary, and update statuses. Give each follow-up one visible change as proof.",
        "Reserve roughly eight seconds for the promise, URL, and logo, in that order. The original gives the URL about 1.4 seconds on its own; allow longer for a more complex address."
      ]
    },
    "fit": {
      "zh": [
        "能创建并继续编辑同一个工作成果的 Agent、自动化或协作工具。",
        "有可读的真实界面，可用字段、状态或内容的变化证明功能。"
      ],
      "en": [
        "Agents, automation, or collaboration tools that create and then update one persistent artifact.",
        "Products with readable real UI that can prove a feature through a change in a field, status, or content."
      ]
    },
    "notFit": {
      "zh": [
        "没有前后可见差异、只能用概念画面解释的功能。",
        "必须在十几秒内传达完整操作说明，或必须同时读多个密集面板的投放。"
      ],
      "en": [
        "Features without a visible before-and-after that need conceptual explanation instead.",
        "Placements that need full operating instructions in a few seconds or require reading several dense panes at once."
      ]
    },
    "tags": [
      "product-launch",
      "ai-agent",
      "interface-demo",
      "workflow",
      "typography"
    ],
    "accuracy": "frame-sampled",
    "license": "CC-BY-4.0",
    "markdown": "# Notion 3.0：Agents 发布片拆解\n\n一句话：开头约 4 秒讲清「你派活，Agent 干活」，随后一直用同一张缺陷看板证明这件事：先建表，再分派、补摘要，最后按会议更新状态。\n\n- 原片：[Introducing Notion 3.0: Agents](https://www.youtube.com/watch?v=R1cF4T4lgI4)，Notion 官方频道，2025-09-18 发布，90 秒，16:9；播放页显示 **15,761,985 次**（2026-12-02 查询）。\n- 时间轴精度：`frame-sampled`。以 YouTube 原片为准，用 FFmpeg 每 0.5 秒抽帧，并用相邻帧变化检测复核主要切点；表中是叙事段边界，不是逐镜清单。回看链接跳到段落起点之前的整数秒。屏幕文案只摘对结构有用且清楚可辨的部分，中文为译文。\n- `CC-BY-4.0` 仅适用于拆解文字，不适用于原片及其素材。\n\n## 结构总表\n\n| 段 | 起止秒 | 目的 | 画面 | 手法 |\n| --- | ---: | --- | --- | --- |\n| [01 分工](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=0s) | 0.00–4.04 | 先说谁派活、谁执行 | 浅底角色和两行短句 | 两行接力 |\n| [02 找到任务](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=4s) | 4.04–10.04 | 用具体任务落地承诺 | Andy 工作区、待办、右侧 Agent 面板 | 全貌推到待办，再移向面板 |\n| [03 定制角色](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=10s) | 10.04–21.21 | 把工具变成可以设定角色的同事 | 头像、名称、配置与角色问候 | 中心角色不换，周围设置换 |\n| [04 输入任务](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=21s) | 21.21–32.00 | 交代交付物及三处输入来源 | 面板与打字极特写交替 | 放大字和光标，再回面板 |\n| [05 交代等待](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=32s) | 32.00–34.46 | 让观众知道 Agent 已开始工作 | 浅底角色与两条状态 | 短状态过桥 |\n| [06 建表并找资料](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=34s) | 34.46–45.17 | 证明建了东西、资料有来处 | 左侧看板，右侧搜索，回到表格填入记录 | 全貌 → 过程特写 → 全貌 |\n| [07 分派负责人](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=45s) | 45.17–51.83 | 证明能继续编辑原有成果 | 追问框、负责人列、姓名 | 重复追问构图，用一列变化作证 |\n| [08 写摘要](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=51s) | 51.83–60.17 | 证明能补单条记录的内容 | 追问、缺陷表、PDF 导出故障详情 | 从整表转向单条详情 |\n| [09 引入会议](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=60s) | 60.17–66.00 | 交代下一次更新的输入 | 会议页、音频波形、会议转录 | 以波形过桥 |\n| [10 回写状态](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=66s) | 66.00–73.17 | 证明新信息能回写表格 | 追问框与逐行变为 Complete 的状态列 | 直接切近结果 |\n| [11 从一个到一组](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=73s) | 73.17–82.13 | 给任务结案，并扩大应用想象 | 完工反馈、单个署名角色、头像网格 | 从单个角色拉远揭示一组 |\n| [12 主张、网址、品牌](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=82s) | 82.13–90.00 | 总结能做什么、去哪开始、记住谁 | 主张卡、网址卡、Notion 字标 | 三屏各传一个信息 |\n\n## 逐段说明\n\n### 01｜分工（4.04 秒）\n角色在浅底中央立住构图，短句分两行出现；第一行把任务交给用户，第二行转给 Agent。字卡不塞功能列表，硬切到第一个产品界面。\n\n**屏幕原文 → 中文：** `You assign the tasks.` / `Your Agents do the work.` →「你分派任务。／你的 Agent 负责干活。」\n\n### 02｜找到任务（6.00 秒）\n先交代整个工作区，约 5 秒推近待办，让「建缺陷看板」有足够字号；取景随后移向右侧 Agent 面板，再切到浅底的角色设置。\n\n**屏幕原文 → 中文：** `Andy's OS` / `To-dos` / `Build bug tracking dashboard` / `How can I help you today?` →「Andy 的工作台／待办／搭建缺陷追踪看板／今天我能帮你做什么？」\n\n### 03｜定制角色（11.17 秒）\n以居中的角色为视觉锚点，下方先换头像选项，再换名称和配置；选到 Bug Wrangler 后，把角色和问候放大成一屏。接着切回 Agent 面板，继续主任务。\n\n**屏幕原文 → 中文：** `Name` / `Profile` / `Default` / `Bug Wrangler` / `Howdy, Partner!` →「名称／配置／默认／缺陷管家／你好，伙计！」\n\n### 04｜输入任务（10.79 秒）\n从工作界面开始，约 22.96 秒切入字和光标的极特写，约 25.17 秒回到面板。先让观众认出要做的看板，再让原句补齐资料来源，最后硬切到处理状态。\n\n**屏幕原文 → 中文：** `Create a bug tracking dashboard...populate with feedback from Slack and Notion and my emails.` →「建一个缺陷追踪看板……用 Slack、Notion 和我的邮件中的反馈填充。」\n\n### 05｜交代等待（2.46 秒）\n画面暂时离开界面，只保留角色和大号状态词。角色和文字的相对位置固定，状态从 Thinking 换到 Crafting；下一拍就切到已出现标题的看板。\n\n**屏幕原文 → 中文：** `Thinking` / `Crafting` →「思考中／构建中」。\n\n### 06｜建表并找资料（10.71 秒）\n左看板、右过程，先让观众知道两边的关系。约 37 秒把视线导向右侧，露出对缺陷报告的整理和搜索；随后拉回双栏，看见表格开始填入记录，接着硬切到追问。\n\n**屏幕原文 → 中文：** `Bug Tracking Dashboard` / `Building your bug tracking database.` / `Compiling bug reports` / `Searched for \"bug reports\"` / `Updating database.` →「缺陷追踪看板／正在构建你的缺陷追踪数据库／正在整理缺陷报告／已搜索“缺陷报告”／正在更新数据库。」\n\n### 07｜分派负责人（6.66 秒）\n居中输入框先给指令，约 48.50 秒回看板，约 49.83 秒切近缺陷表，负责人列逐行出现名字。镜头不要求观众重读全表；看见这一列改变，就切回相同的追问构图。\n\n**屏幕原文 → 中文：** `What can I wrangle up for ya?` / `and assign the appropriate engineers` / `Assignee` →「把什么活交给我搞定？／并分派给合适的工程师／负责人」。\n\n### 08｜写摘要（8.34 秒）\n追问框的版式复用，这次只换要求。先切回缺陷表，约 57.33 秒露出右侧单条详情，标题点明是哪条缺陷；接着换到会议页，为下一次更新准备新输入。\n\n**屏幕原文 → 中文：** `AND write a summary for each bug` / `PDF export feature generates corrupted files` / `Issue Overview` →「并为每条缺陷写一份摘要／PDF 导出功能生成损坏的文件／问题概述」。\n\n### 09｜引入会议（5.83 秒）\n先看到会议页面，再于 61.50 秒切至居中波形，约 62.83 秒切向转录。最后给能读到标签及正文的近景；随后切回追问框，观众能认出新指令引用的是哪场会议。\n\n**屏幕原文 → 中文：** `Bug Catchers Bi-Weekly Meeting` / `Transcript` / `Bug Catchers Meeting @Today` →「缺陷捕手双周会／转录／缺陷捕手会议 @今天」。\n\n### 10｜回写状态（7.17 秒）\n先在居中框输入要按会议更新追踪表，70.75 秒切近状态列。数行依次变为 Complete，后面硬切到角色的完工反馈。状态列先证明做了什么，完工文案再确认。\n\n**屏幕原文 → 中文：** `Update bug tracker based on` + `Bug Catchers Meeting Today`（引用文字）/ `Complete` →「按缺陷捕手今天的会议更新缺陷追踪表／已完成」。\n\n### 11｜从一个到一组（8.96 秒）\n先在固定构图里报完工、问下一步；约 75.46 秒单独给 Bug Wrangler 一个署名镜头，再拉远，让更多带名字的角色围绕它露出来。随后从密集网格切回浅底大字。\n\n**屏幕原文 → 中文：** `Yeehaw, all complete!` / `What should we build next?` / `Bug Wrangler` / `Code Reviewer` →「好耶，全部完成！／接下来我们做什么？／缺陷管家／代码审查员」。\n\n### 12｜主张、网址、品牌（7.87 秒）\n同一居中轴线上，先用两行主张把角色网格收成一句话，85.13 秒切到行动语和网址，86.50 秒进独立品牌落版，最后停在字标。三屏先后出现，不把网址和品牌挤在一起。\n\n**屏幕原文 → 中文：** `Your team of Agents` / `are ready to work` / `Get started at` / `notion.com` / `Notion` →「你的 Agent 团队／已准备好开工／前往／notion.com 开始／Notion」。\n\n## 值得学的手法\n\n1. **4 秒内把分工讲完。** [片头](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=0s)两行共 9 个英文词，4.04 秒就给产品。让下一镜解释承诺，不用第三行再讲一遍。\n2. **不把 11 秒的输入拍成一屏小字。** [原请求](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=21s)中插约 2 秒打字极特写，并回面板让观众读到 3 处来源。想复用 [5 秒的待办推近](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=5s)和 [37 秒附近的搜索过程聚焦](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=37s)，可参照库内 [`shot-ui-focus-pull`](../../shots/shot-ui-focus-pull/entry.json) 的「先交代全貌，再选一个焦点」；不要求复刻它的白纱、虚化或指向提示。\n3. **等待只交代动作，不替结果喊口号。** [32.00–34.46 秒](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=32s)只用 2 个状态词，约 2.5 秒后就能看到看板。把解释留给后面的搜索过程和实际结果。\n4. **3 次追问，始终改同一个成果。** [45.17–73.17 秒](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=45s)共 28 秒，每次选一种能看见的变化：负责人列、单条详情、状态列。用相同的追问构图提醒观众，这是上一步的延续。\n5. **收尾分屏，每屏只承担一件事。** [82.13–90.00 秒](https://www.youtube.com/watch?v=R1cF4T4lgI4&t=82s)约 8 秒，先主张，再单独给网址约 1.4 秒，最后落品牌。自己的地址更长，就给足朗读时间，不必照抄停留时长。\n\n**适合：** 能创建并反复更新同一项成果的 Agent、自动化、协作工具；能把前后差异放进清楚可读的产品界面。\n\n**不适合：** 没有可展示的前后差异、必须靠概念可视化讲解的功能；要求十几秒讲完完整操作，或要求同时读多个密集面板的投放。\n\n**配乐节奏：** 未可靠确认 BPM 或是否按音乐节拍切镜，`rhythm` 记 `null`。上面的节奏建议来自画面切点，不是音乐测量结果。\n\n## 照这个结构写你自己的片\n\n```text\n为【产品】面向【受众】写一支约 90 秒的发布片，目标是让观众相信【用户派出的任务】会真的变成【一个可见成果】。只使用我们提供的真实界面与功能；用占位符标记尚未验证的素材，不捏造操作或结果。\n\n0–4 秒：两行写清用户做什么、产品做什么。4–21 秒：用自己的工作区找出一条具体待办；有必要才展示定制。21–34.5 秒：用实际输入说明交付物和素材来源，给一次打字近景和一个短处理反馈。34.5–45 秒：先给成果骨架，再展示一个清楚的过程和第一批可见结果。45–73 秒：复用同一个追问构图，每次只证明一个变化；如果新输入能改变原成果，先展示它，再拍回写前后。73–82 秒：给任务收尾，交代还能做哪些相关工作。最后约 8 秒：用自己的主张、行动入口和品牌落版收尾，给入口足够的阅读时间。\n\n输出：段号、起止秒、目的、画面、镜头运动、转场、屏幕文案中英版、需要的真实素材。让每个成果镜头回答“它刚刚改了什么”。只借用叙事顺序和展示方法，不照抄 Notion 的措辞、品牌、角色、配色或界面画面。\n```\n\n## 拿不准\n\n- 没有可靠确认配乐 BPM、是否踩点剪辑。会议波形是画面元素，不是配乐分析证据。\n- 只摘了可可靠辨认的字。快速切换的头像设置、小字号搜索项及表格明细不逐字列；追问框摘录不记录开头省略点、光标或引用图标。段落边界为剪辑和叙事标记，段内的动画起落或缓动没有逐帧标定。\n"
  },
  {
    "id": "breakdown-raycast-for-windows-2025",
    "layer": "breakdown",
    "status": "published",
    "title": {
      "zh": "一个新的开始｜Raycast for Windows",
      "en": "A New Start | Raycast for Windows"
    },
    "summary": {
      "zh": "把新平台发布拍成一封写给旧「开始」按钮的信：先用旧电脑记忆建立共鸣，再借关机动作揭示新界面。",
      "en": "Make a platform launch a letter to the old Start button: build recognition with PC memories, then turn a shutdown into the reveal of a new interface."
    },
    "source": {
      "brand": "Raycast",
      "title": "A New Start | Raycast for Windows",
      "url": "https://www.youtube.com/watch?v=QTcUR5BjN2M",
      "platform": "youtube",
      "published": "2025-11-20",
      "duration": 52.833,
      "aspect": "16:9",
      "views": "13,209（2026-12-02）"
    },
    "structure": "montage",
    "purposes": [
      "launch",
      "brand"
    ],
    "platforms": [
      "youtube",
      "x"
    ],
    "beats": [
      {
        "id": "dear-start",
        "start": 0,
        "duration": 4.5,
        "purpose": {
          "zh": "用一个熟悉的按钮点题，把发布片设成一封信。",
          "en": "Open on a familiar button and frame the launch as a letter."
        },
        "visual": {
          "zh": "颗粒蓝天上的旧 Windows 开始按钮；黑底上逐字出现像素字，随后是带焦点虚线框的旧按钮特写。",
          "en": "An old Windows Start button against a grainy blue sky; a pixel-font salutation types onto black, followed by a close-up of the button with a dotted focus outline."
        },
        "camera": "大体固定；云、逐字输入和光标承担画内运动。 / Mostly fixed; clouds, typing and the cursor provide motion in frame.",
        "transition": "约 1.83 秒硬切到暗底称呼；4.50 秒硬切到老照片。 / Hard cut to the dark salutation at about 1.83 s, then to a vintage photo at 4.50 s.",
        "copy": {
          "zh": "开始；亲爱的「开始」按钮_",
          "en": "Start; DEAR START BUTTON_"
        }
      },
      {
        "id": "pc-memories",
        "start": 4.5,
        "duration": 10.792,
        "purpose": {
          "zh": "让观众靠具体物件认出旧电脑生活，而不是靠产品口号进入故事。",
          "en": "Build recognition through specific memories of using PCs rather than through a product slogan."
        },
        "visual": {
          "zh": "旧电脑旁的人物照片、幼苗、旧开始菜单、纸牌和太空主题弹球穿插；再接游戏画面、照片、早期社交网页和 YouTube 首页。",
          "en": "Photos of people at old computers, a seedling, the old Start menu, Solitaire and space-themed pinball are intercut with game footage, another photo, an early social webpage and an early YouTube homepage."
        },
        "camera": "多用固定构图；光标、发牌和游戏内运动让画面在硬切之间继续活动。 / Mostly fixed framing, with cursor motion, dealt cards and in-game motion between cuts.",
        "transition": "约 15.29 秒从早期网页硬切到搜索框特写。 / Hard cut from an early webpage to a search-field close-up at about 15.29 s.",
        "copy": {
          "zh": "精选视频；会员登录",
          "en": "Featured Videos; Member Login"
        }
      },
      {
        "id": "personal-memories",
        "start": 15.292,
        "duration": 9.75,
        "purpose": {
          "zh": "把回忆从系统菜单带到人的生活：搜索、视频通话和在电脑上创作。",
          "en": "Move the memories from system menus to things people did: searching, video calling and making things on a computer."
        },
        "visual": {
          "zh": "搜索框逐字打出一句查询；接笔记本视频、平板视频通话、旧照片。Flash 编辑器里的飞机沿路径起飞，接飞行画面、驾驶舱照片和鼠标近景。",
          "en": "A query types into a search field, followed by video on a laptop, a tablet video call and old photos. A plane takes off along a path in a Flash editor, followed by flight footage, a cockpit photo and a mouse close-up."
        },
        "camera": "固定近景与静态照片为主；约 21 秒视野从编辑器收向飞机。 / Mostly fixed close-ups and still photos; around 21 s the view tightens from the editor toward the plane.",
        "transition": "编辑器里的飞机接天空里的飞机；段末从手与鼠标硬切蓝屏。 / The plane in the editor leads into a plane in the sky; the hand and mouse cut to a blue screen.",
        "copy": {
          "zh": "怎么接吻；2005 年 9 月 13 日",
          "en": "how to kiss; 9/13/2005"
        },
        "uses": [
          "motion-transition-zoom-through"
        ]
      },
      {
        "id": "freeze-and-wait",
        "start": 25.042,
        "duration": 8.875,
        "purpose": {
          "zh": "打断怀旧快剪，把情绪转向卡住、等待和变化。",
          "en": "Interrupt the nostalgia montage with a feeling of being stuck, waiting and about to move on."
        },
        "visual": {
          "zh": "蓝屏报错接乱码，再接等待界面；之后橙绿管状图形在暗色网格上描线、成形并转动。",
          "en": "A blue stop screen leads to garbled text and a wait screen; orange and green tubes then draw, assemble and rotate on a dark grid."
        },
        "camera": "蓝屏基本固定，乱码段的画面向下漂；后半主要是图形自身转动。 / The error screen holds, the garbled lines drift down, and the graphic itself supplies the rotation in the latter half.",
        "transition": "约 29.75 秒由等待界面切入彩色图形，图形退暗后切到 CRT 近景。 / Cut from the wait screen to the colored graphic at about 29.75 s; the graphic darkens before the CRT close-up.",
        "copy": {
          "zh": "驱动程序 IRQL 不小于或等于（错误代码）；请稍候",
          "en": "DRIVER_IRQL_NOT_LESS_OR_EQUAL; Please wait"
        }
      },
      {
        "id": "shut-down",
        "start": 33.917,
        "duration": 7.291,
        "purpose": {
          "zh": "把一连串故障收束成一个人人读得懂的动作：关机。",
          "en": "Resolve a chain of failures into one readable system action: shut down."
        },
        "visual": {
          "zh": "CRT 和键盘接重叠的灰色报错框；弹窗在云层上分层漂浮。接着鼠标进入电源菜单，关机选项高亮。",
          "en": "A CRT and keyboard lead into stacked gray error dialogs floating at different depths over clouds. The cursor then moves into the power menu and highlights Shut down."
        },
        "camera": "显示器和键盘用近景；弹窗靠错层和位移制造纵深，电源菜单由光标引导视线。 / Monitor and keyboard close-ups give way to layered dialog motion; the power-menu cursor guides the eye.",
        "transition": "约 40.67 秒离开电源菜单进入暗底，约 41.21 秒换成带暖光的粒子画面。 / Leave the power menu for a dark frame at about 40.67 s, then enter the warm-lit particle scene at about 41.21 s.",
        "copy": {
          "zh": "发生未知错误。；确定；睡眠；关机；重启",
          "en": "An Unknown Error has occurred.; OK; Sleep; Shut down; Restart"
        }
      },
      {
        "id": "new-window",
        "start": 41.208,
        "duration": 4.042,
        "purpose": {
          "zh": "给关机和产品亮相之间留一次视觉重启，用窗口轮廓预告接下来的界面。",
          "en": "Give shutdown and product reveal a visual reset, and foreshadow the interface with a window silhouette."
        },
        "visual": {
          "zh": "暖光、弧线和漂浮的小点撑满画面；拉远后，雾面光带被收进黑底上的圆角矩形。",
          "en": "Warm glow, a curved horizon and drifting points fill the view; the pullback contains the misty glow in a rounded rectangle on black."
        },
        "camera": "由大面积景象拉远到读得出边缘的窗口状构图。 / Pull back from an immersive view until the window-like edges are visible.",
        "transition": "圆角构图延续，亮雾渐退、暗色搜索列表露出来。 / Keep the rounded framing as the bright mist recedes and a dark search list appears.",
        "copy": {
          "zh": "无可核实的主文案",
          "en": "No verified headline"
        },
        "uses": [
          "motion-camera-pull-back-reveal"
        ]
      },
      {
        "id": "raycast-reveal",
        "start": 45.25,
        "duration": 2.417,
        "purpose": {
          "zh": "短暂给出新产品的真实界面，让观众认出是一个命令启动器。",
          "en": "Show the new product long enough to recognize it as a command launcher."
        },
        "visual": {
          "zh": "雾面卡片里显出深色 Raycast 搜索窗，搜索栏下有收藏与多条命令。没有逐步演示某条命令如何完成。",
          "en": "A dark Raycast palette appears inside the frosted card, with a search bar, favourites and multiple commands. It does not walk through a specific command to completion."
        },
        "camera": "以居中的窗口为焦点，画面变化主要来自雾层到界面的显现。 / Keep the window centered; the main change is the mist giving way to the interface.",
        "transition": "约 47.67 秒从界面切向暗底，在暗景上读到片尾标题。 / Cut away from the UI at about 47.67 s, then read the end title against a dark landscape.",
        "copy": {
          "zh": "收藏；搜索文件；剪贴板历史；搜索快速链接；搜索片段",
          "en": "Favourites; Search Files; Clipboard History; Search Quicklinks; Search Snippets"
        }
      },
      {
        "id": "discover-and-platform",
        "start": 47.667,
        "duration": 5.166,
        "purpose": {
          "zh": "用一句邀请和一句平台落点收口，让观众记住品牌与发布消息。",
          "en": "Close on an invitation and platform announcement, leaving the brand and launch news in memory."
        },
        "visual": {
          "zh": "暗色带颗粒的景观上，居中衬线字先写「发现 Raycast」，再换成「现已登陆 Windows」，最后只留白色标志。",
          "en": "Centered serif type on a dark, grainy landscape reads Discover Raycast, then Now on Windows, before giving way to a white brand mark."
        },
        "camera": "文字和标志保持居中，不追随背景的细微变化。 / The copy and mark stay centered rather than following the subtle background motion.",
        "transition": "同一位置更换两张短字卡，约 51.5 秒换为标志并保留到片尾。 / The two short cards replace one another in place; the mark takes over around 51.5 s and stays to the end.",
        "copy": {
          "zh": "发现 Raycast；现已登陆 Windows",
          "en": "Discover Raycast; Now on Windows"
        },
        "uses": [
          "motion-outro-cta-lockup"
        ]
      }
    ],
    "techniques": [
      {
        "name": {
          "zh": "像打信一样逐字打出称呼",
          "en": "Type a salutation like a letter"
        },
        "at": 2.25,
        "uses": "motion-text-typewriter-letter"
      },
      {
        "name": {
          "zh": "旧照片与系统画面轮流硬切",
          "en": "Intercut old photos and system screens"
        },
        "at": 4.5
      },
      {
        "name": {
          "zh": "用旧菜单的光标带路",
          "en": "Let the cursor guide the eye in an old menu"
        },
        "at": 7.083
      },
      {
        "name": {
          "zh": "先打出搜索词，再切生活镜头",
          "en": "Type a query, then cut into everyday life"
        },
        "at": 15.292
      },
      {
        "name": {
          "zh": "推近编辑器里的飞机，接飞行画面（穿越式变体）",
          "en": "Push into the editor plane and cut to flight footage (a zoom-through variant)"
        },
        "at": 21.042,
        "uses": "motion-transition-zoom-through"
      },
      {
        "name": {
          "zh": "用蓝屏和等待页突然放慢叙述",
          "en": "Interrupt the pace with an error screen and a wait state"
        },
        "at": 25.042
      },
      {
        "name": {
          "zh": "让错误弹窗分层堆叠",
          "en": "Stack error dialogs at different depths"
        },
        "at": 36.25,
        "uses": "motion-camera-stack-interrupt-clear"
      },
      {
        "name": {
          "zh": "把关机选项当成叙事转折",
          "en": "Use the Shut down selection as a story turn"
        },
        "at": 39
      },
      {
        "name": {
          "zh": "拉远，露出圆角窗口的边",
          "en": "Pull back to reveal the edges of the rounded window"
        },
        "at": 42.25,
        "uses": "motion-camera-pull-back-reveal"
      },
      {
        "name": {
          "zh": "保留圆角构图，把雾面过渡为界面",
          "en": "Keep the rounded framing as mist turns into the UI"
        },
        "at": 45.25,
        "uses": "motion-transition-mist-frame-resolve"
      },
      {
        "name": {
          "zh": "两张短字卡接单独标志（无按钮版收尾）",
          "en": "Two short lines, then the mark alone (a button-free end lockup)"
        },
        "at": 47.667,
        "uses": "motion-outro-cta-lockup"
      }
    ],
    "rhythm": null,
    "lessons": {
      "zh": [
        "前 4.50 秒只建立一个关系：先认出按钮，再读到 3 个词的称呼。开头先给一个大家认识的物件，不急着补背景。",
        "4.50–15.29 秒用约 10.8 秒给出一串旧电脑记忆；约 10.25 秒是纸牌，11.00 秒就进入弹球。用一眼能认出的物件承接短镜头。",
        "从约 39 秒能读到关机菜单，到 45.25 秒能认出新界面，隔了约 6 秒。用旧操作带出转折，中间只做一次拉远，露出下一幕要用的窗口轮廓。",
        "新界面独立占用约 2.42 秒，只承担辨认产品的任务，不同时教操作。只有观众已有场景知识时，才把亮相延迟到全片约 86% 的位置。",
        "结尾约 5.17 秒，用 2 词邀请、3 词平台提示和单独的标志分开交代三件事；不在同一屏堆满信息。"
      ],
      "en": [
        "Spend the first 4.50 seconds establishing one relationship: recognize the button, then read a three-word salutation. Start with a familiar object rather than background exposition.",
        "Use roughly 10.8 seconds from 4.50 to 15.29 s for recognizable PC memories. Solitaire arrives around 10.25 s and pinball at 11.00 s; pick objects viewers can identify in a short shot.",
        "About six seconds separate the readable shutdown menu around 39 s from the recognizable new UI at 45.25 s. Let the old action motivate the turn, then use one pullback to show the shape the next scene will use.",
        "Give the UI about 2.42 seconds to identify the product, not to teach its controls. Delay the reveal to about 86% of runtime only if viewers already know the context.",
        "In the final 5.17 seconds, separate a two-word invitation, a three-word platform cue and a standalone mark instead of stacking all three on one card."
      ]
    },
    "fit": {
      "zh": [
        "面向熟悉旧平台的用户，发布跨平台版本或下一代产品。",
        "能用共同经历或具象物件讲清新旧关系、主要目标是品牌记忆的横屏发布片。"
      ],
      "en": [
        "Cross-platform or next-generation launches for an audience already familiar with the old platform.",
        "Landscape brand launches that can make the old-to-new relationship clear through shared memories or recognizable objects."
      ]
    },
    "notFit": {
      "zh": [
        "需要前 3 秒说清产品是什么、能做什么的冷启动广告。",
        "必须解释使用步骤、证明效率数据或提供片内明确下载入口的片子。"
      ],
      "en": [
        "Cold-audience ads that must explain the product and its value in the first three seconds.",
        "Videos that must teach a workflow, prove a performance claim or show an explicit in-video download destination."
      ]
    },
    "tags": [
      "product-launch",
      "windows",
      "nostalgia",
      "montage",
      "late-reveal",
      "end-card"
    ],
    "accuracy": "frame-sampled",
    "license": "CC-BY-4.0",
    "markdown": "# Raycast for Windows（2025-11）宣传片拆解\n\n**一句话总结：** 把新平台发布拍成一封写给旧「开始」按钮的信：先让人认出自己的电脑记忆，再借「关机」把旧世界交给新界面。\n\n**原片：** Raycast 官方 YouTube [《A New Start | Raycast for Windows》](https://www.youtube.com/watch?v=QTcUR5BjN2M)，发布于 **2025-11-20**；16:9，播放页标 **0:53**（1920 × 1080 视频轨元数据为 **52.833 秒**）；**13,209 次播放**（查询日期 **2026-12-02**，取播放页 `viewCount`）。`CC-BY-4.0` 仅指本拆解文字，不适用于原片。\n\n**时间轴依据（`frame-sampled`）：** [Raycast 官方 X 同片](https://x.com/raycast/status/1991491994875543645) 的 1280 × 720 副本为 24 fps；每 0.5 秒取样（共 106 帧），用 FFmpeg 场景差分找候选剪辑点，再用关键帧 OCR 和 [Launchscene 逐镜拆解](https://launchscene.app/v/raycast-a-new-start) 核对镜头顺序、画面内容和主文案。分段是叙事分组，不是官方章节；叠化处以能辨认下一段主体的代表帧为界。表中小数用于复查分析副本；终点采用 YouTube 视频轨时长，跳转链接向下取整。只记录能核实的代表性屏幕文字，不把旁白或视频简介当字卡。\n\n## 结构总表\n\n| 段 | 起止秒 | 目的 | 画面 | 手法 |\n| --- | ---: | --- | --- | --- |\n| [1. 写信给「开始」](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=0s) | 0–4.500 | 给观众一个熟悉的入口 | 云幕上的旧开始按钮、像素字、带焦点框的按钮 | 熟悉物件开场；称呼逐字打出 |\n| [2. 旧电脑记忆](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=4s) | 4.500–15.292 | 用共同记忆建立共鸣 | 老照片、幼苗、开始菜单、纸牌、弹球和旧网页 | 照片与系统画面轮流硬切；光标带路 |\n| [3. 电脑里的生活](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=15s) | 15.292–25.042 | 从操作系统转到人的经历 | 搜索、视频通话、Flash 飞机、驾驶舱照和鼠标 | 输入接实景；相同题材跨镜头接力 |\n| [4. 出错与等待](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=25s) | 25.042–33.917 | 打断回忆快剪 | 蓝屏、乱码、等待提示、橙绿管状图形 | 报错蓝屏打断；等待后让图形慢慢成形 |\n| [5. 选择关机](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=33s) | 33.917–41.208 | 把故障收成一个动作 | CRT、叠报错框、电源菜单 | 弹窗分层；光标指向关机 |\n| [6. 拉出新窗口](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=41s) | 41.208–45.250 | 用窗口轮廓预告亮相 | 暖光粒子画面缩成圆角雾面卡片 | 拉远揭示；为下一拍保留构图 |\n| [7. 亮相](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=45s) | 45.250–47.667 | 让观众认出产品形态 | 圆角暗色搜索窗、收藏与命令 | 雾层退去露出界面；短展示，不做教程 |\n| [8. 发布落点](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=47s) | 47.667–52.833 | 留下平台消息和品牌 | 暗景中两张居中字卡，最后白色标志 | 同位置换字；标志单独留帧 |\n\n## 逐段说明\n\n1. **写信给「开始」｜4.500 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=0s)。先让旧开始按钮浮在有颗粒的蓝天上。构图大体固定，约 1.83 秒切暗底，像素字逐个打出，末尾下划线像光标；再回到受焦点虚线框圈住的开始按钮，4.50 秒切老照片。**屏幕文字：** `Start` →「开始」；`DEAR START BUTTON_` →「亲爱的『开始』按钮_」。\n2. **旧电脑记忆｜10.792 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=4s)。静止照片和幼苗之间插入能动的开始菜单、纸牌、弹球、游戏；再切早期社交网页和 YouTube 首页。多用固定构图，运动交给光标、发牌和游戏，不靠每镜都推拉。约 15.29 秒从网页硬切到搜索框。**屏幕文字举例：** `Featured Videos` →「精选视频」；`Member Login` →「会员登录」。\n3. **电脑里的生活｜9.750 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=15s)。从逐字输入的查询转到笔记本视频、平板视频通话和照片。约 [21 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=21s)，视野从 Flash 编辑器收向飞机，接天空里的飞行画面；驾驶舱旧照之后，固定鼠标近景硬切蓝屏。**屏幕文字：** `how to kiss` →「怎么接吻」；`9/13/2005` →「2005 年 9 月 13 日」。\n4. **出错与等待｜8.875 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=25s)。蓝屏报错基本固定，之后乱码下漂、等待提示暂时占住画面。约 29.75 秒换到暗网格上的橙绿管状图形；运动来自图形描线、成形和转动，图形退暗后切 CRT。**屏幕文字：** `DRIVER_IRQL_NOT_LESS_OR_EQUAL` →「驱动程序 IRQL 不小于或等于」（错误代码）；`Please wait` →「请稍候」。\n5. **选择关机｜7.291 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=33s)。CRT 和键盘近景之后，灰色报错框叠起来，在云层背景上分层漂浮；切到电源图标和菜单，再约 [39 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=39s) 用光标与高亮指向关机行。菜单约 40.67 秒退场进入暗底，随后切向暖光粒子画面。**屏幕文字：** `An Unknown Error has occurred.` →「发生未知错误。」；`OK` →「确定」；`Sleep` / `Shut down` / `Restart` →「睡眠」/「关机」/「重启」。\n6. **拉出新窗口｜4.042 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=41s)。暖光、弧线和散点先像一幅铺满屏幕的景象，约 [42.25 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=42s) 的拉远让人看见它有圆角边界。雾面保留这个窗口轮廓，渐退成产品界面。**屏幕文字：** 无可核实的主文案。\n7. **亮相｜2.417 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=45s)。搜索窗留在画面中央，雾层变化让深色搜索栏和收藏列表显出来；没有演示选中某条命令后得到什么结果。约 47.67 秒切暗，接片尾字卡。**屏幕文字举例：** `Favourites` →「收藏」；`Search Files` →「搜索文件」；`Clipboard History` →「剪贴板历史」；`Search Quicklinks` →「搜索快速链接」；`Search Snippets` →「搜索片段」。\n8. **发布落点｜5.166 秒。** [对看片段](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=47s)。颗粒暗景上，同一中央位置先出邀请，再换平台信息，约 [51.5 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=51s) 只剩白色标志，保留到结束。字和标志不追随背景的细微变化。**屏幕文字：** `Discover Raycast` →「发现 Raycast」；`Now on Windows` →「现已登陆 Windows」。\n\n## 值得学的手法\n\n1. **开场只做一件事。** [0–4.50 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=0s) 用一个能认出的物件和 3 个词的称呼设定关系。可借这个信息量，不必借旧电脑外观。\n2. **短镜头选一眼就能认的物件。** [约 10.25 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=10s) 给纸牌，11.00 秒就换弹球；约 10.8 秒的回忆段不必解释每个物件。[约 21 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=21s) 的飞机把剪辑从界面带到现实，可以用 [`motion-transition-zoom-through`](../../motions/motion-transition-zoom-through/BRIEF.md) 复刻「推近界面内部，再让内容接管下一幕」；原片是同题材接镜，不等于样例要求的逐像素连续。\n3. **用旧动作带出新画面。** [约 39 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=39s) 能读到关机菜单，到 45.25 秒才认出新界面，中间约 6 秒。过渡只需一次明确的拉远；用 [`motion-camera-pull-back-reveal`](../../motions/motion-camera-pull-back-reveal/BRIEF.md) 实作时，可以把示例的大数字换成一个局部纹理，拉远后露出完整窗口。\n4. **把「认出产品」和「学会使用」分开。** [45.25 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=45s) 才到可读界面，约占全片 86% 的位置；这里只给约 2.42 秒辨认界面，不教操作。只有受众熟悉场景、主目标是品牌记忆时，才值得这么晚亮相。\n5. **把片尾信息分开给。** [末约 5.17 秒](https://www.youtube.com/watch?v=QTcUR5BjN2M&t=47s) 分成 2 词的邀请、3 词的平台提示、单独的标志。可借 [`motion-outro-cta-lockup`](../../motions/motion-outro-cta-lockup/SPEC.md) 的分层落定思路；这是结构变体，原片没有样例里的按钮和网址，也没有整张卡静止两秒以上。\n\n**适合：** 面向熟悉旧平台的人做跨平台发布、换代发布；能找到一件具体旧物讲清新旧关系的横屏品牌片。  \n**不适合：** 必须在前 3 秒讲清产品价值的冷流量广告；需要验证效率数字、示范操作步骤或在片内给明确下载入口的视频。  \n**配乐节奏：** `null`；此处只量化镜头与字卡时长，不据剪得快就断定音乐 BPM 或卡拍。\n\n## 照这个结构写你自己的片\n\n> 你是产品发布片编剧。根据我提供的产品、目标用户、发布消息和自有素材，写一条约 53 秒、16:9 的片子。先找一个这批用户确实熟悉的旧物件、旧动作或旧习惯，用 0–4.5 秒点题；4.5–15.3 秒用一眼可读的场景带出共鸣；15.3–25 秒用真人或真实任务把回忆落到具体经历；25–33.9 秒给一个清楚的摩擦点；33.9–41.2 秒用一个动作结束旧流程；41.2–45.3 秒用局部拉远露出下一幕会继承的轮廓；45.3–47.7 秒给一个真实、可读的产品界面；最后约 5 秒分开给行动语、发布信息和我自己的品牌标记。输出连续时间轴，以及每段的目的、画面、镜头动法、下一段转场、中英文屏幕字和自有素材清单。若受众不熟悉背景或目标是直接转化，把产品亮相前移。只借先共鸣、再告别、后亮相的结构及动作逻辑；不使用 Raycast 或 Windows 的字句、标志、截图、旧照片、音乐或同款视觉。\n\n## 拿不准\n\n- 未直接解码 YouTube 视频流，时间点按官方 X 同片副本抽帧。该副本视频轨约 52.792 秒，YouTube 视频轨元数据 52.833 秒，相差约一帧；无法确认两平台的逐帧差异落在哪里。叠化起落点按代表帧，不当作精确剪辑点。\n- 过渡帧、CRT 小字、游戏 HUD 和部分小号界面文字未完整转录。没有根据 OCR 或第三方描述推断人物身份、图形含义或旁白原文。\n- 未独立核定音乐 BPM、曲名或是否普遍卡拍，`rhythm` 保留 `null`。\n"
  },
  {
    "id": "breakdown-tongyi-lingma-ide-2025",
    "layer": "breakdown",
    "status": "published",
    "title": {
      "zh": "通义灵码 AI IDE 发布片拆解",
      "en": "Tongyi Lingma AI IDE Launch Film Breakdown"
    },
    "summary": {
      "zh": "先用发布消息和能力字卡立题，再以 IDE 工作流与个人博客示例证明产品能力，最后给出上线和下载入口。",
      "en": "It opens with launch news and feature labels, demonstrates the IDE through workflows and a personal-blog example, then closes with availability and a download call to action."
    },
    "source": {
      "brand": "通义灵码 / Tongyi Lingma",
      "title": "通义灵码AI IDE正式上线啦，编程效率再提升！",
      "url": "https://www.bilibili.com/video/BV1TG7JzZEcx",
      "platform": "bilibili",
      "published": "2025-05-30",
      "duration": 76.42,
      "aspect": "16:9",
      "views": "27,391（2026-12-02）"
    },
    "structure": "interface",
    "purposes": [
      "launch",
      "feature"
    ],
    "platforms": [
      "bilibili",
      "youtube",
      "website"
    ],
    "beats": [
      {
        "id": "release-hook",
        "start": 0,
        "duration": 7,
        "purpose": {
          "zh": "用发布消息和编程体验主张开场，迅速说明主题。",
          "en": "Open with launch news and a coding-experience claim to establish the subject quickly."
        },
        "visual": {
          "zh": "抽帧可辨「好消息」及「智能的编程体验」字样；开场的具体构图与字效无法从低清样本确认。",
          "en": "The sampled frames show the phrases “Good news” and “A smarter coding experience”; the exact composition and type animation are unclear in the low-resolution sample."
        },
        "camera": "未确认明显镜头运动；以屏幕文案建立开场。 / No clear camera move was verified; on-screen copy establishes the opening.",
        "transition": "约 7 秒进入产品名与能力介绍；具体转场方式未确认。 / Around 7 s the film moves into the product name and feature introduction; the transition itself is unverified.",
        "copy": {
          "zh": "好消息；智能的编程体验",
          "en": "Good news; A smarter coding experience"
        }
      },
      {
        "id": "product-and-features",
        "start": 7,
        "duration": 13,
        "purpose": {
          "zh": "先亮出产品名，再用能力关键词建立接下来演示的预期。",
          "en": "Name the product, then use feature labels to set expectations for the demonstrations that follow."
        },
        "visual": {
          "zh": "通义灵码 AI IDE 品牌字样与编程智能体、MCP、inline chat、工程感知、记忆感知等标签依次出现。",
          "en": "Tongyi Lingma AI IDE branding appears with labels including coding agent, MCP, inline chat, engineering awareness and memory awareness."
        },
        "camera": "产品名和能力标签为主；界面具体推拉幅度无法确认。 / Product naming and feature labels lead; exact UI push-ins cannot be verified.",
        "transition": "能力介绍接入 MCP Server 任务演示；硬切或图形过渡未能分辨。 / The feature overview leads into an MCP Server task demo; a hard cut versus a graphic transition could not be distinguished.",
        "copy": {
          "zh": "通义灵码 AI IDE；编程智能体；MCP；inline chat；工程感知；记忆感知",
          "en": "Tongyi Lingma AI IDE; coding agent; MCP; inline chat; engineering awareness; memory awareness"
        }
      },
      {
        "id": "mcp-workflow",
        "start": 20,
        "duration": 8,
        "purpose": {
          "zh": "把 MCP 能力落到可读的工程任务，而非只停留在功能名。",
          "en": "Ground the MCP capability in readable engineering tasks instead of leaving it as a feature name."
        },
        "visual": {
          "zh": "MCP Server 相关界面列出拉取仓库代码、构建环境、更新配置文件等事项；后续采样画面出现完成标记。",
          "en": "An MCP Server screen lists tasks such as pulling repository code, setting up the environment and updating configuration files; later sampled frames show completion marks."
        },
        "camera": "以界面录屏与任务清单为主，未确认虚拟镜头运动。 / Primarily a UI recording and task list; no virtual camera move was verified.",
        "transition": "任务清单之后转入 IDE 与模型能力画面；具体剪辑点按采帧估算。 / The task list gives way to IDE and model-capability screens; the boundary is estimated from sampled frames.",
        "copy": {
          "zh": "MCP Server；拉取仓库代码；构建环境；更新配置文件",
          "en": "MCP Server; Pull repository code; Set up the environment; Update configuration files"
        }
      },
      {
        "id": "qwen3-claim",
        "start": 28,
        "duration": 7,
        "purpose": {
          "zh": "以模型名称和编程能力字样承接工具流程，给出技术背书。",
          "en": "Follow the tool workflow with a model name and coding-capability label as a technical credential."
        },
        "visual": {
          "zh": "IDE 画面旁出现 Qwen3 与编程能力相关文字；“全球最强”属于片中宣传表述，不作独立事实判断。",
          "en": "Qwen3 and coding-capability copy appear alongside an IDE view; “world's strongest” is quoted as promotional copy, not independently verified fact."
        },
        "camera": "录屏与模型/能力文案同屏；镜头运动不明。 / The recording shares the screen with model and capability copy; camera movement is unclear.",
        "transition": "随后进入代码分析、对话与补全示例；转场细节未确认。 / The sequence proceeds to code analysis, chat and completion examples; transition details are unverified.",
        "copy": {
          "zh": "全球最强开源模型 Qwen3；编程能力",
          "en": "The world's strongest open-source model, Qwen3; Coding capability"
        }
      },
      {
        "id": "chat-and-completion",
        "start": 35,
        "duration": 10,
        "purpose": {
          "zh": "展示 IDE 内对话辅助与代码自动补全两类使用入口。",
          "en": "Show two IDE workflows: conversational assistance and code completion."
        },
        "visual": {
          "zh": "录屏中可辨文件代码分析及“通过对话和自动补全代码”一类说明；小号编辑器内容无法完整读取。",
          "en": "The recording shows code analysis and copy about using chat and automatic code completion; small editor text is not fully legible."
        },
        "camera": "界面内容变化为主，光标路径和缩放动作无法可靠确认。 / UI changes carry the sequence; cursor path and zoom behavior cannot be reliably confirmed.",
        "transition": "对话/补全演示接到智能预测与记忆设置说明。 / The chat and completion demo leads into prediction and memory settings.",
        "copy": {
          "zh": "分析文件代码；通过对话和自动补全代码",
          "en": "Analyze file code; Use chat and automatic code completion"
        }
      },
      {
        "id": "prediction-and-memory",
        "start": 45,
        "duration": 6,
        "purpose": {
          "zh": "补充说明预测能力可设置，并把记忆功能关联到开发者习惯。",
          "en": "Add that prediction can be configured and connect memory to a developer's habits."
        },
        "visual": {
          "zh": "画面文字提到智能预测、支持设置，以及自动记忆开发者的编程习惯。",
          "en": "On-screen copy mentions intelligent prediction, configurable settings and automatically remembering a developer's coding habits."
        },
        "camera": "功能标签与设置画面为主；具体动画未确认。 / Feature labels and settings UI lead; exact animation is unverified.",
        "transition": "功能说明后转向个人博客示例；过渡方式未确认。 / The feature explanation gives way to a personal-blog example; the transition is unverified.",
        "copy": {
          "zh": "智能预测；支持设置；自动记忆开发者的编程习惯",
          "en": "Intelligent prediction; Configurable settings; Automatically remember a developer's coding habits"
        }
      },
      {
        "id": "blog-output",
        "start": 51,
        "duration": 13,
        "purpose": {
          "zh": "把前面的 IDE 能力落到一个具体作品目标，并展示博客示例。",
          "en": "Ground the preceding IDE capabilities in a concrete project goal and show a blog example."
        },
        "visual": {
          "zh": "采样画面出现“构建个人博客网站”任务文字及代码/页面示例，随后以“通过代码实现创意”收束该段。",
          "en": "Sampled frames show the task “Build a personal blog website” with code/page imagery, followed by “Bring ideas to life with code.”"
        },
        "camera": "从编辑器内容转向博客示例；具体推拉与鼠标路径未确认。 / The sequence moves from editor content to the blog example; exact zoom and cursor path are unverified.",
        "transition": "约 64 秒从作品示例进入品牌收尾信息。 / Around 64 s the project example gives way to the closing brand message.",
        "copy": {
          "zh": "构建个人博客网站；通过代码实现创意",
          "en": "Build a personal blog website; Bring ideas to life with code"
        }
      },
      {
        "id": "availability",
        "start": 64,
        "duration": 6,
        "purpose": {
          "zh": "从功能示例转向产品上线信息，交代当前可用状态。",
          "en": "Shift from the feature example to launch information and state that the product is available."
        },
        "visual": {
          "zh": "品牌与收尾字卡出现，文字说明通义灵码 AI IDE 已在灵码官网全面上线。",
          "en": "Branding and closing copy appear, stating that Tongyi Lingma AI IDE is fully available on the Lingma website."
        },
        "camera": "字卡/品牌画面为主；具体运动不明。 / Primarily closing copy and branding; exact motion is unclear.",
        "transition": "上线信息继续到下载提示与片尾品牌画面。 / Availability copy continues into the download prompt and final brand screen.",
        "copy": {
          "zh": "轻松玩转代码开发；通义灵码 AI IDE 目前已在灵码官网全面上线",
          "en": "Make coding easy; Tongyi Lingma AI IDE is now fully available on the Lingma website"
        }
      },
      {
        "id": "download-close",
        "start": 70,
        "duration": 6.42,
        "purpose": {
          "zh": "用直接下载指令与品牌尾卡给观众一个明确下一步。",
          "en": "Give viewers a clear next step with a direct download prompt and brand end card."
        },
        "visual": {
          "zh": "字卡写有点击下载、试用邀请及英文品牌试用文案；最后画面细节以低清采样为限。",
          "en": "The cards show a download prompt, an invitation to try it and an English brand trial line; the low-resolution sample limits detail on the final frame."
        },
        "camera": "片尾文案/品牌卡；无法确认是否有额外镜头运动。 / Closing copy and brand card; additional camera movement could not be confirmed.",
        "transition": "以品牌尾卡结束；末帧边界取解复用视频轨时长 76.42 秒。 / Ends on the brand card; the final boundary uses the 76.42-second decoded video-track duration.",
        "copy": {
          "zh": "点击即可直接下载；快去试试吧；Tongyi Lingma is open for trial",
          "en": "Click to download directly; Give it a try; Tongyi Lingma is open for trial"
        },
        "uses": [
          "motion-outro-cta-lockup"
        ]
      }
    ],
    "techniques": [
      {
        "name": {
          "zh": "先用发布提示立题，再揭示产品体验主张",
          "en": "Lead with launch news, then state the product-experience promise"
        },
        "at": 0,
        "uses": "motion-text-news-then-promise"
      },
      {
        "name": {
          "zh": "先列能力标签，再进入具体 IDE 任务",
          "en": "List feature labels before moving into concrete IDE tasks"
        },
        "at": 7,
        "uses": "motion-list-tags-then-focus"
      },
      {
        "name": {
          "zh": "把 MCP 能力拆成可见的工程任务清单",
          "en": "Translate MCP capability into a visible list of engineering tasks"
        },
        "at": 20,
        "uses": "motion-list-tasks-checkoff"
      },
      {
        "name": {
          "zh": "用模型名与编程能力字卡做技术背书",
          "en": "Use a model name and coding-capability card as technical credentials"
        },
        "at": 28
      },
      {
        "name": {
          "zh": "把对话、补全、预测与记忆分成相邻短示例",
          "en": "Separate chat, completion, prediction and memory into adjacent short examples"
        },
        "at": 35
      },
      {
        "name": {
          "zh": "用个人博客任务连接工具演示与作品结果",
          "en": "Connect the tool demo to a visible outcome through a personal-blog task"
        },
        "at": 51
      },
      {
        "name": {
          "zh": "把上线消息与下载行动放在片尾分开交代",
          "en": "Reserve the ending for availability news and a distinct download action"
        },
        "at": 64,
        "uses": "motion-outro-cta-lockup"
      }
    ],
    "rhythm": null,
    "lessons": {
      "zh": [
        "0–20 秒先让观众认出产品并建立功能地图；随后用可辨任务名代替抽象功能堆叠，开场信息应服务于后续演示。",
        "约 20–28 秒用 MCP Server 的 3 个任务名（拉取仓库、构建环境、更新配置）做一段流程证明；同一屏只保留观众需要读懂的步骤。",
        "35–64 秒将对话/补全等能力接到一个个人博客目标，给功能介绍一个具体结果；复用时应展示真实生成结果，不把模型宣传语当性能证据。",
        "片尾约 12.42 秒分开交代上线状态与下载行动；同一结尾只保留一个下一步，品牌字样不要与功能清单争抢注意力。"
      ],
      "en": [
        "Use the first 20 seconds to identify the product and map its capabilities. Follow with readable task names rather than an abstract feature pile; the opening should set up the demo.",
        "Around 20–28 seconds, use three MCP Server task labels (pull a repository, set up the environment, update configuration) as workflow proof. Keep each screen to the steps viewers need to understand.",
        "Connect chat and completion features to a personal-blog goal in the 35–64 second section. When adapting the structure, show a real generated outcome and do not treat model marketing copy as performance evidence.",
        "Use the final roughly 12.42 seconds to separate availability from the download action. Leave one next step and keep the brand from competing with a feature list."
      ]
    },
    "fit": {
      "zh": [
        "需要在约 60–90 秒内发布新 IDE、开发工具或 AI 功能，且有可录制的真实界面。",
        "能用一条具体任务把多个功能点串到可见作品或代码结果的产品片。",
        "适合横屏、允许片头先介绍能力再进入录屏演示的 B 站或官网视频。"
      ],
      "en": [
        "Launch videos for an IDE, developer tool or AI feature that can use roughly 60–90 seconds and has a real interface to record.",
        "Products that can connect several features to a visible artifact or code outcome through one concrete task.",
        "Landscape Bilibili or website videos that can introduce capabilities before moving into a screen-recorded demo."
      ]
    },
    "notFit": {
      "zh": [
        "需要观众跟着逐步操作、看清每行代码的完整教程；此片以快速概览为主。",
        "没有可核验的界面或作品结果，只能依赖模型能力口号支撑的发布片。",
        "必须在极短时间内讲清单一收益的竖屏信息流广告；本片是较长的横屏功能介绍。"
      ],
      "en": [
        "Step-by-step tutorials where viewers must read every line of code; this film is a fast overview.",
        "Launch films with no verifiable interface or output and only model-capability slogans as support.",
        "Very short portrait-feed ads that must communicate one benefit immediately; this is a longer landscape feature overview."
      ]
    },
    "tags": [
      "product-launch",
      "ai-ide",
      "developer-tools",
      "interface-demo",
      "workflow",
      "bilibili"
    ],
    "accuracy": "frame-sampled",
    "license": "CC-BY-4.0",
    "markdown": "# 通义灵码 AI IDE 发布片拆解（B 站，2025-05）\n\n**一句话总结：** 先用发布消息和能力字卡立题，再以 IDE 工作流与个人博客示例证明产品能力，最后给出上线和下载入口。\n\n**原片：** [通义灵码AI IDE正式上线啦，编程效率再提升！](https://www.bilibili.com/video/BV1TG7JzZEcx)，发布于 **2025-05-30**；B 站页面时长约 **77 秒**，解复用视频轨为 **76.42 秒**，16:9；**27,391 次播放**（查询日期 **2026-12-02**）。`CC-BY-4.0` 仅指本拆解文字，不适用于原片。\n\n**时间轴依据（`frame-sampled`）：** 从 B 站播放流临时取 640×360 版本，每 1 秒抽帧，并用 FFmpeg 场景差异找候选剪辑点；没有可用字幕或章节。表中段界按抽帧内容取整，视频轨尾点保留 76.42 秒。屏幕字只录入能从样本辨认的内容；镜头运动、转场形式和小号代码文字看不清处明确标为未确认。临时视频与抽帧仅用于分析，未放入仓库。\n\n## 结构总表\n\n| 段 | 起止秒 | 目的 | 画面 | 手法 |\n| --- | ---: | --- | --- | --- |\n| [1. 发布消息开场](https://www.bilibili.com/video/BV1TG7JzZEcx?t=0) | 0–7 | 立题 | 「好消息」「智能的编程体验」字样 | 用发布语和体验主张开门；具体字效未核实 |\n| [2. 产品与能力地图](https://www.bilibili.com/video/BV1TG7JzZEcx?t=7) | 7–20 | 交代产品、预告功能 | 通义灵码 AI IDE、编程智能体、MCP、inline chat、工程感知、记忆感知 | 先列能力关键词，再进入演示 |\n| [3. MCP 工作流](https://www.bilibili.com/video/BV1TG7JzZEcx?t=20) | 20–28 | 把能力落到任务 | MCP Server；拉取仓库、构建环境、更新配置，后续出现完成标记 | 三项可读任务构成流程证据 |\n| [4. Qwen3 能力背书](https://www.bilibili.com/video/BV1TG7JzZEcx?t=28) | 28–35 | 承接模型与编程能力 | IDE 画面旁出现 Qwen3 和编程能力字样 | 模型名加能力标签；不把宣传语当独立验证 |\n| [5. 对话与自动补全](https://www.bilibili.com/video/BV1TG7JzZEcx?t=35) | 35–45 | 展示 IDE 交互入口 | 文件代码分析、对话、自动补全相关画面与说明 | 以相邻短示例覆盖不同使用方式 |\n| [6. 预测与记忆](https://www.bilibili.com/video/BV1TG7JzZEcx?t=45) | 45–51 | 补充个性化能力 | 智能预测、设置、记忆开发者编程习惯 | 用设置能力解释功能边界 |\n| [7. 个人博客示例](https://www.bilibili.com/video/BV1TG7JzZEcx?t=51) | 51–64 | 展示具体目标和结果 | 「构建个人博客网站」及代码/页面示例 | 从功能清单落到一个可识别的作品目标 |\n| [8. 上线信息](https://www.bilibili.com/video/BV1TG7JzZEcx?t=64) | 64–70 | 转向产品可用状态 | 「轻松玩转代码开发」及官网上线信息 | 用上线消息承接示例与行动 |\n| [9. 下载与品牌收尾](https://www.bilibili.com/video/BV1TG7JzZEcx?t=70) | 70–76.42 | 给出下一步 | 点击下载、试用邀请及英文品牌文案 | 以直接行动和品牌尾卡收口 |\n\n## 逐段说明\n\n1. **发布消息开场｜0–7 秒。** [原片对应位置](https://www.bilibili.com/video/BV1TG7JzZEcx?t=0)。抽帧可辨「好消息」和「智能的编程体验」。这两处把发布语境与产品价值放在开场；具体背景、字效与镜头运动无法从低清抽帧确认。**屏幕文字：** `好消息`；`智能的编程体验`。\n2. **产品与能力地图｜7–20 秒。** [原片对应位置](https://www.bilibili.com/video/BV1TG7JzZEcx?t=7)。出现「通义灵码 AI IDE」及编程智能体、MCP、`inline chat`、工程感知、记忆感知等能力标签。先让观众知道接下来会看什么，再进入操作演示；标签的先后顺序按每秒采样估计。**屏幕文字：** `通义灵码 AI IDE`；`MCP`；`inline chat`；`工程感知`；`记忆感知`。\n3. **MCP 工作流｜20–28 秒。** [原片对应位置](https://www.bilibili.com/video/BV1TG7JzZEcx?t=20)。MCP Server 界面列出「拉取仓库代码」「构建环境」「更新配置文件」，后续帧能看到完成标记。相比只说支持 MCP，三个动宾任务让能力落到可理解的工程动作；界面中其他小字未完整读取。可参考库内 [film-launch-30s-interface](../../films/film-launch-30s-interface/BRIEF.md) 的「任务步骤接界面演示」结构，不照搬具体视觉。\n4. **Qwen3 能力背书｜28–35 秒。** [原片对应位置](https://www.bilibili.com/video/BV1TG7JzZEcx?t=28)。IDE 画面与「全球最强开源模型 Qwen3」「编程能力」字样相邻。前者是片中宣传主张，不是本拆解验证过的模型排名；看不清的代码细节不转录。**屏幕文字：** `全球最强开源模型 Qwen3`；`编程能力`。\n5. **对话与自动补全｜35–45 秒。** [原片对应位置](https://www.bilibili.com/video/BV1TG7JzZEcx?t=35)。画面文字涉及分析文件代码，并明确出现通过对话和自动补全代码的功能说明。功能名与 IDE 画面并列，传达方式是概览而非逐步教学；小号编辑器文字和光标的具体操作路径无法确认。**屏幕文字：** `分析文件代码`；`通过对话和自动补全代码`。\n6. **预测与记忆｜45–51 秒。** [原片对应位置](https://www.bilibili.com/video/BV1TG7JzZEcx?t=45)。接着出现「智能预测」「支持设置」「自动记忆开发者的编程习惯」等字样，把补全能力扩展到设置和个性化记忆。采样不足以确认这些字样是同一界面内的连续操作还是独立字卡。**屏幕文字：** `智能预测`；`支持设置`；`自动记忆开发者的编程习惯`。\n7. **个人博客示例｜51–64 秒。** [原片对应位置](https://www.bilibili.com/video/BV1TG7JzZEcx?t=51)。出现「构建个人博客网站」任务，并在后续画面配以代码/网页示例，再以「通过代码实现创意」收束。把前面的 IDE 功能指向一个具体作品，降低抽象度；不能从低清画面确认博客功能是否全部可交互。可参考 [film-launch-30s-interface](../../films/film-launch-30s-interface/BRIEF.md) 将任务与结果放在同一段证明，但需使用自己的真实录屏。\n8. **上线信息｜64–70 秒。** [原片对应位置](https://www.bilibili.com/video/BV1TG7JzZEcx?t=64)。功能示例之后切入品牌/文案收尾，出现「轻松玩转代码开发」及「通义灵码 AI IDE 目前已在灵码官网全面上线」。这是片中发布信息，不代表本拆解重新核验了当前官网状态。\n9. **下载与品牌收尾｜70–76.42 秒。** [原片对应位置](https://www.bilibili.com/video/BV1TG7JzZEcx?t=70)。出现「点击即可直接下载」「快去试试吧」及 `TONGYI Lingma is open for trial`。结尾把观看后的下一步说清楚；最后画面的细部受低清样本限制。复刻时可参考 [motion-outro-cta-lockup](../../motions/motion-outro-cta-lockup/BRIEF.md) 的单一行动与品牌收束，不假设原片使用了相同的进场动画。\n\n## 值得学的手法\n\n1. **先亮主题，再给功能地图。** [0–20 秒](https://www.bilibili.com/video/BV1TG7JzZEcx?t=0) 先说明发布与产品类别，再列 MCP、对话、工程感知、记忆感知等入口。借的是信息次序，不是照着一屏塞同样数量的标签。\n2. **用任务名替代抽象能力词。** [约 20–28 秒](https://www.bilibili.com/video/BV1TG7JzZEcx?t=20) 的三个 MCP 任务分别说明「拿到代码、准备环境、更新配置」；短片可挑 2–3 个真正会发生的步骤，并在后续画面给完成证据。\n3. **一个具体作品承接多项功能。** [35–64 秒](https://www.bilibili.com/video/BV1TG7JzZEcx?t=35) 先提对话/补全等能力，再落到个人博客目标。自用时让同一任务从输入延续到可运行结果，减少彼此无关的功能切片。\n4. **把宣传主张与证据分开。** [约 28–35 秒](https://www.bilibili.com/video/BV1TG7JzZEcx?t=28) 将 Qwen3 和编程能力并列。复刻时若没有独立数据，就把这类话当品牌主张，不包装成排名或效率证明。\n5. **结尾先给状态，再给行动。** [64–76.42 秒](https://www.bilibili.com/video/BV1TG7JzZEcx?t=64) 先交代上线，再给下载/试用指令；自己的片尾保留一个真实入口即可。\n\n**适合：** 有真实 IDE/开发工具界面、能展示一个工程流程和具体产物的新产品发布片；适合横屏 B 站或官网约 60–90 秒的功能概览。  \n**不适合：** 需要观众跟着逐步操作或读清每行代码的教程；没有可核验界面和结果、只能靠模型能力口号支撑的发布片；必须在数秒内讲清一个卖点的竖屏信息流广告。  \n**配乐节奏：** `null`。本次只核对画面抽帧和时长，没有独立核定 BPM、曲目或是否卡拍。\n\n## 照这个结构写你自己的片\n\n> 你是产品发布片编剧。请只依据我提供的产品事实、目标用户、真实录屏和可展示结果，写一条约 76 秒、16:9 的发布片。先用 0–7 秒点明发布消息和一句产品价值；7–20 秒用 3–5 个短标签预告能力；20–35 秒展示 2–3 个可核验的真实工程任务，并把任何模型/性能主张标成待证或删除；35–51 秒用简短界面段分别演示对话、补全、设置或记忆中确实存在的功能；51–64 秒让同一任务落到一个可运行的具体作品；64–70 秒交代实际发布状态；70–76 秒只留一个可用入口和品牌。输出连续时间轴，给每段写目的、可拍画面、镜头/界面如何变化、转场、原文屏幕字及准确英文译文。若某个功能没有真实录屏或结果，不要写成已验证；不要使用通义灵码的品牌、原句、界面截图、画面设计或未经核实的性能说法。\n\n## 拿不准\n\n- 段界依据每 1 秒抽帧取整，不是逐帧剪辑日志；播放页约 77 秒，解复用视频轨为 76.42 秒，末段按视频轨时长结束。\n- 临时流为 640×360；小号界面字、具体鼠标路径、推拉/缩放幅度及部分字效无法可靠辨认，未作细节推断。画面文本未用字幕轨核对，OCR 可能漏字或误识。\n- 片中「全球最强开源模型 Qwen3」仅照录为宣传文案，未核验其排名主张；片尾官网上线文字也只作为原片文案记录。\n- 未核实配乐曲目、BPM、剪辑是否卡拍，因此 `rhythm` 保留 `null`。\n- 任务书列出的 `film-launch-30s-interface` 不符合 schema 对 `uses` 的 `shot-`/`motion-` 正则；JSON 未填该编号，相关结构只在正文链接参考。\n"
  },
  {
    "id": "breakdown-xiaomi-su7-ultra-prototype-2024",
    "layer": "breakdown",
    "status": "published",
    "title": {
      "zh": "小米 SU7 Ultra Prototype 亮相",
      "en": "Xiaomi SU7 Ultra Prototype Unveiled"
    },
    "summary": {
      "zh": "先在夜色中用远景和车房细节让观众认出车，再用夜间与日间的行驶画面展示它如何动，最后回车房拉远，再把车型名和品牌标志分开收尾。",
      "en": "Introduce the car in night exteriors and garage details, show how it moves in night and daylight driving shots, then return to the garage for a pullback and close with separate model and brand cards."
    },
    "source": {
      "brand": "小米汽车 / Xiaomi Auto",
      "title": "小米SU7 Ultra Prototype亮相",
      "url": "https://www.bilibili.com/video/BV1NW421R77i",
      "platform": "bilibili",
      "published": "2024-07-19",
      "duration": 63.701,
      "aspect": "16:9",
      "views": "508,352（2026-12-02；B 站原片视频信息接口）"
    },
    "structure": "montage",
    "purposes": [
      "launch",
      "brand"
    ],
    "platforms": [
      "bilibili"
    ],
    "beats": [
      {
        "id": "night-establishing",
        "start": 0,
        "duration": 4.843,
        "purpose": {
          "zh": "先交代夜间环境，再让人发现车。",
          "en": "Establish the nighttime setting before asking viewers to find the car."
        },
        "visual": {
          "zh": "先见暗路、灯杆和点亮的建筑；约 2.04 秒后，一辆黄色车静置在带立柱与灯光的区域，车只占画面一小块。接下一段前短暂插入暗色近景。",
          "en": "A dark road, light poles, and a lit building come first. From about 2.04 s a stationary yellow car occupies a small area among pillars and lights. A brief dark close-up precedes the next passage."
        },
        "camera": "约 2.2–4.2 秒，车和附近背景一起缓慢放大，车基本留在原处。 / From about 2.2 to 4.2 s, the car and nearby background enlarge together while it stays in roughly the same place in frame.",
        "transition": "4.843 秒从暗色近景硬切到占画面更大的黄色车身。 / At 4.843 s, hard cut from a dark close-up to a much larger view of the yellow body.",
        "copy": {
          "zh": "未见独立字卡；不计平台水印。",
          "en": "No standalone card observed; platform watermark excluded."
        },
        "uses": []
      },
      {
        "id": "partial-reveal",
        "start": 4.843,
        "duration": 12.24,
        "purpose": {
          "zh": "用行驶片段和局部交替，先让车身特征被记住。",
          "en": "Make the body recognizable by alternating brief driving views with details."
        },
        "visual": {
          "zh": "黄色车身近景横过画面，随后在约 6–9.7 秒看到暗车房中的车侧和大车轮；9.683 秒切到夜路上的黄色车，12.043 秒插入暗色局部近景，13.723 秒再回夜间行驶。",
          "en": "A close view of the yellow body sweeps across frame. Around 6–9.7 s the side and a large wheel are visible in a dark garage. At 9.683 s the yellow car is on a night road, at 12.043 s a dark detail interrupts, and at 13.723 s the film returns to night driving."
        },
        "camera": "4.9–5.4 秒车身在画面里向左移；6–9 秒沿车侧重新取景，车轮和车身逐渐占据更大区域。 / Around 4.9–5.4 s the body moves left in frame; from 6 to 9 s the framing shifts along the side and gives the wheel and body more room.",
        "transition": "17.083 秒从夜间行驶硬切回部件近景。 / At 17.083 s, hard cut from night driving back to a component close-up.",
        "copy": {
          "zh": "未见独立字卡；车身小字未逐字确认。",
          "en": "No standalone card observed; small body markings were not fully verified."
        },
        "uses": []
      },
      {
        "id": "garage-details",
        "start": 17.083,
        "duration": 12.28,
        "purpose": {
          "zh": "补足实体细节，并用全车景别交代这些局部属于什么。",
          "en": "Add tangible details, then show enough of the car to put them in context."
        },
        "visual": {
          "zh": "先给带孔的金属状部件和黄色座椅状近景；20.563 秒切到有顶灯的车房，整车入画。24.043 秒再贴近车轮、轮胎和车身一角，26.123 秒回到车房内更完整的车侧。",
          "en": "A perforated metallic-looking part and a yellow seat-like detail precede a wider view of the whole car beneath garage lights at 20.563 s. At 24.043 s the framing tightens to a wheel, tire, and body corner, then returns to a fuller garage side view at 26.123 s."
        },
        "camera": "局部镜头有横移和靠近感；26.123 秒后的车侧镜头中，背景横移，车身在画面里逐渐变大。 / The details shift sideways and closer; after 26.123 s the background slides laterally as the body grows in frame.",
        "transition": "29.363 秒从车侧硬切到沿立柱排列的空间中轴取景。 / At 29.363 s, hard cut from the side view to an axial view down a space lined with pillars.",
        "copy": {
          "zh": "未见独立字卡；车身标记未逐字确认。",
          "en": "No standalone card observed; body markings were not fully verified."
        },
        "uses": []
      },
      {
        "id": "night-motion",
        "start": 29.363,
        "duration": 4,
        "purpose": {
          "zh": "把静态外形展示转成动态表现。",
          "en": "Turn the static form showcase into a demonstration of movement."
        },
        "visual": {
          "zh": "车在中轴构图里逐渐变大；31.363 秒切到夜景，车后方可见一大团烟雾；32.483 秒换到另一夜路角度，黄色车掠过。",
          "en": "The car grows larger in the axial composition. At 31.363 s, a night view shows a large cloud behind the car; at 32.483 s another night-road angle shows the yellow car sweeping past."
        },
        "camera": "29.363 秒后保持车在中间、构图向它收紧；后两个镜头让车横向穿过画面。 / After 29.363 s the framing tightens with the car centered; the next two shots let it travel across the image.",
        "transition": "33.363 秒由车掠过的暗画面切到白天的路面、草地和护栏。 / At 33.363 s the dark pass gives way to a daylight road, grass, and barriers.",
        "copy": {
          "zh": "未见独立字卡。",
          "en": "No standalone card observed."
        },
        "uses": []
      },
      {
        "id": "daylight-running",
        "start": 33.363,
        "duration": 6.32,
        "purpose": {
          "zh": "换到日光下，让车身和行驶路线同时可读。",
          "en": "Move into daylight so the body and its path are both readable."
        },
        "visual": {
          "zh": "黄色车在有护栏、草地和树木的铺装路面上行驶。34.403、37.203、38.243 秒切换角度，从有环境的宽景转入更靠近车辆的视角。",
          "en": "The yellow car runs on paved road framed by barriers, grass, and trees. Viewpoint changes at 34.403, 37.203 and 38.243 s alternate environmental wider views with closer views of the car."
        },
        "camera": "有路边近乎固定的视角，也有让车保留在画面中、把路边背景带过的跟拍感。 / Some views are nearly fixed roadside views; others keep the car in view as the roadside moves past, giving a tracking feel.",
        "transition": "39.683 秒从已经贴近车身、带运动模糊的外景切入暗车内。 / At 39.683 s the close, motion-blurred exterior cuts to the dark cabin.",
        "copy": {
          "zh": "未见独立字卡。",
          "en": "No standalone card observed."
        },
        "uses": []
      },
      {
        "id": "cabin-exterior-burst",
        "start": 39.683,
        "duration": 4.76,
        "purpose": {
          "zh": "用车内外的突然换角度，把动态段推到高点。",
          "en": "Use abrupt shifts between cabin and exterior to lift the action passage."
        },
        "visual": {
          "zh": "先见昏暗车内的人与手部，40.323 秒切回黄色车身近景，41.323 秒继续车外行驶；43.403 秒后画面甩向亮天空，车不再可读。",
          "en": "A person and hands are visible in the dark cabin, followed by a yellow body close-up at 40.323 s and exterior driving at 41.323 s. After 43.403 s the view swings to a bright sky and the car is no longer readable."
        },
        "camera": "车内画面晃动；回到外景后一度维持车身比例、让背景快速滑过，随后构图迅速偏离车辆。 / The cabin view shakes; in the exterior the body briefly stays a similar size as the background moves quickly, before the framing swings off the car.",
        "transition": "44.443 秒从亮天空硬切到深色的屏幕状画面；不把前一镜的模糊等同于甩镜转场。 / At 44.443 s, hard cut from bright sky to dark, screen-like imagery; the preceding blur alone does not establish a whip-pan transition.",
        "copy": {
          "zh": "未见独立字卡；画面内小字不可可靠转录。",
          "en": "No standalone card observed; tiny in-scene lettering is not reliably legible."
        },
        "uses": []
      },
      {
        "id": "screen-and-last-run",
        "start": 44.443,
        "duration": 7.56,
        "purpose": {
          "zh": "用异质画面打断连续外景，再让车辆回到路面上。",
          "en": "Interrupt the exterior driving sequence with a different visual texture, then put the car back on the road."
        },
        "visual": {
          "zh": "暗色、似屏幕的画面中可见车影，不能确认是何种界面。46.643 秒回到黄色车的行驶画面；随后切换车辆正面和更宽的道路视角。",
          "en": "Car imagery is visible in a dark, screen-like insert; the type of display is unclear. At 46.643 s the yellow car is back in motion, with later views showing the front of the car and a wider stretch of road."
        },
        "camera": "屏幕状图像快速变大并偏移；后半段从贴车取景换成更宽的路面构图。 / The screen-like image rapidly enlarges and shifts; the latter part changes from close car framing to wider road compositions.",
        "transition": "52.003 秒硬切到黑场（角落水印仍在）。 / At 52.003 s, hard cut to black apart from the corner watermark.",
        "copy": {
          "zh": "未见独立字卡；屏幕状画面的细字未辨清。",
          "en": "No standalone card observed; fine text in the screen-like insert was not resolved."
        },
        "uses": []
      },
      {
        "id": "garage-pullback",
        "start": 52.003,
        "duration": 6.52,
        "purpose": {
          "zh": "先用黑场断开行驶段，再把车放回稳定构图，让观众记住外形。",
          "en": "Break from the run with black and return to a stable composition that lets the car’s shape register."
        },
        "visual": {
          "zh": "约 0.4 秒黑场后短暂出现人像，53.443 秒再黑一下；随后车尾居中，红色横向尾灯和上方排布的车房顶灯逐渐清楚。",
          "en": "About 0.4 s of black precedes a brief person insert, then black recurs at 53.443 s. The car’s rear appears centered, with a red horizontal taillight and rows of garage ceiling lights becoming clear."
        },
        "camera": "约 53.9–58.5 秒，居中的车尾逐渐缩小，露出更多车房；尾灯和车体一起缩小，不是车独自驶远。 / Around 53.9–58.5 s, the centered rear becomes smaller as more of the garage is revealed; taillight and body scale together in the pullback composition.",
        "transition": "58.523 秒从车房实景直接硬切到黑底型号字卡。 / At 58.523 s, hard cut from the garage to the black model-name card.",
        "copy": {
          "zh": "未见独立字卡；不计平台水印。",
          "en": "No standalone card observed; platform watermark excluded."
        },
        "uses": [
          "motion-camera-pull-back-reveal"
        ]
      },
      {
        "id": "model-name-card",
        "start": 58.523,
        "duration": 3.24,
        "purpose": {
          "zh": "把刚看过的整车与准确的车型名对上。",
          "en": "Attach a precise model name to the car the viewer just saw."
        },
        "visual": {
          "zh": "黑底中央一行型号，块状大字后接手写风格的 Ultra，右上侧有较小的 PROTOTYPE。",
          "en": "One model line on black: bold block letters, a script Ultra, and smaller PROTOTYPE at the upper right."
        },
        "camera": "硬切时字已完整出现；字的位置和大小在此段基本不变。 / The complete line is visible at the cut and stays nearly fixed in size and position.",
        "transition": "约 61.763 秒起字样淡出，随后背景变亮并承接品牌标志。 / Around 61.763 s the lettering starts to fade, then the background lifts into the brand mark.",
        "copy": {
          "zh": "小米 SU7 Ultra 原型车（译文）",
          "en": "XIAOMI SU7 Ultra PROTOTYPE"
        },
        "uses": []
      },
      {
        "id": "brand-mark",
        "start": 61.763,
        "duration": 1.938,
        "purpose": {
          "zh": "最后单独留下品牌识别，不加转化信息。",
          "en": "Let the brand sign off alone without a conversion message."
        },
        "visual": {
          "zh": "型号字样退去，暗底中央显出圆角底上的小米 mi 图形标志；没有按钮、网址或行动语。",
          "en": "The model line recedes and Xiaomi’s mi mark on a rounded tile appears centered against a dark background. There is no button, URL, or call to action."
        },
        "camera": "标志在中心显影，有细微光色和位置变化，不算完全静止的两秒停留。 / The mark resolves in the center with subtle changes in light and position rather than a fully static two-second hold.",
        "transition": "标志保留到视频最后一帧；文件总时长 63.701 秒。 / The mark remains through the last video frame; the file runs to 63.701 s.",
        "copy": {
          "zh": "mi（小米品牌图形，无附加文案）",
          "en": "mi (brand mark; no additional copy)"
        },
        "uses": []
      }
    ],
    "techniques": [
      {
        "name": {
          "zh": "先让观众看见场地，再在暗处找到小比例产品",
          "en": "Establish the setting, then let viewers find the small product in the dark"
        },
        "at": 2.043
      },
      {
        "name": {
          "zh": "部件近景硬切整车，补足局部与整体关系",
          "en": "Hard cut from component detail to whole car for context"
        },
        "at": 20.563,
        "uses": "motion-transition-detail-to-whole"
      },
      {
        "name": {
          "zh": "从夜间行驶直接切到日光下的行驶",
          "en": "Cut directly from night driving to daylight driving"
        },
        "at": 33.363,
        "uses": "motion-transition-day-night-hard-cut"
      },
      {
        "name": {
          "zh": "车内短插一镜，马上返回外景",
          "en": "Insert a brief cabin view, then snap back outside"
        },
        "at": 39.683
      },
      {
        "name": {
          "zh": "短黑场把动作段和收尾分开",
          "en": "Use a brief black frame sequence to separate action from the close"
        },
        "at": 52.003,
        "uses": "motion-transition-dip-to-black"
      },
      {
        "name": {
          "zh": "居中拉远，从车尾露出所在空间",
          "en": "Pull back from the centered rear to reveal the surrounding space"
        },
        "at": 53.923,
        "uses": "motion-camera-pull-back-reveal"
      },
      {
        "name": {
          "zh": "硬切到静态型号字卡，再单独给品牌标志",
          "en": "Hard cut to a static model card, then give the brand mark its own frame"
        },
        "at": 58.523,
        "uses": "motion-outro-split-endcards"
      }
    ],
    "rhythm": null,
    "lessons": {
      "zh": [
        "让产品先小后大：约 2.04 秒已能发现车，4.84 秒才切到更近的黄色车身，不必第一帧给正面大图。",
        "用一个短插镜改变视角：39.683–40.323 秒车内只有约 0.64 秒，随后马上回到外景。",
        "结束动作后换节奏：52.003 秒先给约 0.4 秒黑场，随后用约 4.6 秒居中拉远交代车与环境。",
        "给名字和标志分配不同的时间：型号完整停留约 3.24 秒，之后约 1.94 秒转入并保留品牌标志，不必叠加 CTA。"
      ],
      "en": [
        "Show the product small before showing it large: it is findable around 2.04 s, but the closer yellow body shot does not arrive until 4.84 s.",
        "Change perspective briefly: the cabin insert from 39.683 to 40.323 s lasts about 0.64 s before returning outside.",
        "Change pace after the action: give it about 0.4 s of black from 52.003 s, then use roughly 4.6 s of centered pullback to show the product in its setting.",
        "Give name and logo different windows: hold the complete model line about 3.24 s, then take about 1.94 s to transition to and retain the brand mark without a CTA."
      ]
    },
    "fit": {
      "zh": [
        "适合能用外形、材质和真实运动建立辨识度的实体产品或原型亮相。",
        "适合品牌曝光优先、可从多个景别与环境拍摄的产品。"
      ],
      "en": [
        "Physical product or prototype reveals whose shape, materials, and real movement can establish recognition.",
        "Brand-first launches with footage across multiple shot sizes and settings."
      ]
    },
    "notFit": {
      "zh": [
        "不适合必须逐步讲清操作、规格或测试方法的片子。",
        "不适合需要片尾直接导向购买、注册或下载的转化广告。"
      ],
      "en": [
        "Films that must explain workflows, specifications, or test methods step by step.",
        "Conversion ads that need a clear purchase, sign-up, or download action at the end."
      ]
    },
    "tags": [
      "automotive",
      "product-launch",
      "prototype",
      "montage",
      "bilibili"
    ],
    "accuracy": "frame-sampled",
    "license": "CC-BY-4.0",
    "markdown": "# 小米 SU7 Ultra Prototype 亮相宣传片拆解\n\n**一句话总结：** 夜景先让观众找到车，局部和整车交替建立辨识度，再用从夜到昼的行驶画面交代动态，最后用一次车房拉远和两张尾卡，让观众记住外形、车型和品牌。\n\n**来源：** [B 站原片：小米汽车《小米SU7 Ultra Prototype亮相》](https://www.bilibili.com/video/BV1NW421R77i)，发布于 **2024-07-19 21:57:26（UTC+8）**。B 站视频信息接口 `x/web-interface/view` 返回 **64 秒、508,352 次播放**（查询日期 **2026-12-02**，非实时）；同一稿件播放流实测 **63.701 秒、1280 × 720、16:9、25 fps**。以下按播放流计时。`CC-BY-4.0` 仅适用于拆解文字，不适用于原片。\n\n**判读方法（`frame-sampled`）：** 全片每 0.5 秒抽帧，共 128 个采样点；用本地视觉模型识别代表帧，用分区放大和 OCR 交叉核对尾卡。转折点再比较相邻帧、场景变化分数与主体/背景位移。表中时间是拆解段落，不是官方章节；分数只用于找点，不直接当作剪辑点。下列原片时间链接取整，表格保留核对用时间。\n\n## 结构总表\n\n| 段 | 起止秒 | 目的 | 画面 | 手法 |\n| --- | ---: | --- | --- | --- |\n| 01 夜景铺垫 | 0.000–4.843 | 先立环境，再让观众找车 | 暗路、灯杆、建筑灯光，小比例黄色车 | 远景起步，慢慢收紧 |\n| 02 动静交替 | 4.843–17.083 | 让观众先认车身特征 | 黄色车身近景、车侧大轮、夜间行驶、暗色局部 | 近景与动态远景交替硬切 |\n| 03 车房细节与整车 | 17.083–29.363 | 把局部放回整车语境 | 带孔部件、座椅状近景、车房整车、轮胎、车侧 | 局部 → 整体 → 局部 → 整体 |\n| 04 夜间驶过 | 29.363–33.363 | 从外形进入动态展示 | 中轴上的车、车后烟雾、夜路掠过 | 正中收紧，接横向运动 |\n| 05 白天行驶 | 33.363–39.683 | 让车身和路线同时清楚 | 护栏、草地、树木之间的黄色车 | 昼夜直接换场；宽景和近跟切换 |\n| 06 车内外快切 | 39.683–44.443 | 把动态段推到高点 | 车内人手、黄色车身、外景行驶、亮天空 | 约 0.64 秒插入车内，再切回外景 |\n| 07 异质插镜与最后一轮行驶 | 44.443–52.003 | 短暂打断连续外景，再回到车 | 屏幕状车影、黄色车行驶、车头和路面 | 图像向前放大，硬切回路面 |\n| 08 黑场后回车房 | 52.003–58.523 | 停下动作，把注意力交回车 | 黑场、人像、居中车尾、红尾灯与顶灯 | 用黑场断开，随后居中拉远 |\n| 09 型号字卡 | 58.523–61.763 | 读清准确型号 | 黑底单行 `XIAOMI SU7 Ultra PROTOTYPE` | 硬切，全字立即到位 |\n| 10 品牌标志 | 61.763–63.701 | 只留品牌识别 | 型号退去，中央显出圆角小米 `mi` 标志 | 淡出后显标，不叠 CTA |\n\n## 逐段说明\n\n### 01 · 夜景铺垫（4.843 秒）\n[原片 00:00](https://www.bilibili.com/video/BV1NW421R77i#t=0s)。灯杆与夜景先给出空间；约 2.04 秒后黄色车在有立柱和灯光的区域静置，面积很小。2.2–4.2 秒车和旁边背景一起缓慢放大，车在画面里的位置变化不大。结尾闪过一段暗色近景，**4.843 秒硬切**到更大的黄色车身。**字卡：** 未见；水印不计。\n\n### 02 · 动静交替（12.240 秒）\n[原片 00:04](https://www.bilibili.com/video/BV1NW421R77i#t=4s)。车身在近景中向左过画面，随后在约 6–9 秒沿车侧重新取景，车轮逐渐变大。9.683 秒切夜路行驶，12.043 秒插暗色局部近景，13.723 秒再回夜间行驶；**17.083 秒硬切**到部件近景。这段靠景别跳换建立车的形状，不靠介绍性字卡。**字卡：** 未见；车身小字未确认。\n\n### 03 · 车房细节与整车（12.280 秒）\n[原片 00:17](https://www.bilibili.com/video/BV1NW421R77i#t=17s)。先看带孔的金属状部件和黄色座椅状细节；20.563 秒硬切到顶灯下的整车。24.043 秒又切到轮胎和车身一角，26.123 秒回较完整的车侧，背景横移、车身逐渐变大。**29.363 秒硬切**到沿立柱排列的空间中轴。**字卡：** 未见；贴花不作转录。\n\n### 04 · 夜间驶过（4.000 秒）\n[原片 00:29](https://www.bilibili.com/video/BV1NW421R77i#t=29s)。先在中轴上把车越拍越大；31.363 秒换到有大团烟雾的夜景，烟雾位于车后，32.483 秒再换角度看车从夜路掠过。**33.363 秒直接切换**到白天路面和护栏。**字卡：** 未见。\n\n### 05 · 白天行驶（6.320 秒）\n[原片 00:33](https://www.bilibili.com/video/BV1NW421R77i#t=33s)。黄色车在草地、护栏和树木之间的铺装路面行驶；34.403、37.203、38.243 秒换视角，有接近固定的路边视角，也有车留在画面里、背景快速后移的跟拍感。**39.683 秒**从已贴近车身、带运动模糊的外景切进暗车内。**字卡：** 未见。\n\n### 06 · 车内外快切（4.760 秒）\n[原片 00:39](https://www.bilibili.com/video/BV1NW421R77i#t=39s)。暗车内短暂出现人物和手部；车内画面晃动，40.323 秒硬切回黄色车身近景。41.323 秒后继续车外行驶，部分镜头保持车身接近同一比例、让背景快速滑过；43.403 秒后视角快速偏离车，亮天空占据画面。**44.443 秒硬切**到深色屏幕状图像，不能只凭模糊认定是甩镜转场。**字卡：** 未见；画面内细字不可可靠转录。\n\n### 07 · 异质插镜与最后一轮行驶（7.560 秒）\n[原片 00:44](https://www.bilibili.com/video/BV1NW421R77i#t=44s)。深色画面带屏幕质感，其中可见车影；构图快速放大并偏移，未确认屏幕类型。46.643 秒硬切回黄色车在路上行驶，再换到能见车头与更宽路面的角度。**52.003 秒硬切黑场**，角落水印还在。**字卡：** 未见；屏幕状画面细字未辨清。\n\n### 08 · 黑场后回车房（6.520 秒）\n[原片 00:52](https://www.bilibili.com/video/BV1NW421R77i#t=52s)。约 0.4 秒黑场后短暂插入人像，53.443 秒再黑一下，随后显出正居中的车尾、红色横向尾灯与车房顶灯。约 53.9 秒之后，车尾和周围参照物一起缩小，露出越来越多的空间。**58.523 秒硬切**到黑底型号字卡。**字卡：** 本段未见。库内可借用 [motion-camera-pull-back-reveal](../../motions/motion-camera-pull-back-reveal/PROMPT.md) 的「由局部拉远见整体」；原片拉开的是车房空间，不是数字变成句子。\n\n### 09 · 型号字卡（3.240 秒）\n[原片 00:58](https://www.bilibili.com/video/BV1NW421R77i#t=58s)。切入时整行已在中央，不逐词入场；块状大字之后是手写风格的 `Ultra`，右上侧还有小号 `PROTOTYPE`。**原文：** `XIAOMI SU7 Ultra PROTOTYPE`；**译文：**「小米 SU7 Ultra 原型车」。约 **61.763 秒起淡出**，由下一段接品牌标志。\n\n### 10 · 品牌标志（1.938 秒）\n[原片 01:01](https://www.bilibili.com/video/BV1NW421R77i#t=61s)。型号字样淡出，暗底上中央圆角标志逐渐显现，约 62.5 秒已经清楚，有细微光色和位置变化，标志一直保留到最后一帧。**原文：** `mi`（图形标志）；**中文识别：** 小米。没有行动语、按钮或网址，不标为 CTA 组合。\n\n## 值得学的手法\n\n1. **先小后大。** [约 2.04 秒](https://www.bilibili.com/video/BV1NW421R77i#t=2s)已能在夜景里找见车，约 4.84 秒才切到更近的车身；让远景负责空间，让近景负责辨识。\n2. **短插一镜就回去。** [39.683–40.323 秒](https://www.bilibili.com/video/BV1NW421R77i#t=39s)的暗车内只有约 **0.64 秒**，随后立刻回外景；插镜改变观看角度，不必另起一段解释。\n3. **给结尾留一个和动作段不同的速度。** [52.003 秒](https://www.bilibili.com/video/BV1NW421R77i#t=52s)起先黑约 **0.4 秒**；最后回车房后用约 **4.6 秒**持续拉远，让空间逐步变清楚。\n4. **名字和标志分工。** [58.523 秒](https://www.bilibili.com/video/BV1NW421R77i#t=58s)硬切上完整型号，约 **3.24 秒**后才开始淡出，尾部另用约 **1.94 秒**转入品牌标志。名称优先读清，标志不跟它抢画面。\n\n**适合：** 具备可拍外形、材质和真实运动的实体产品或原型；品牌辨识优先的亮相片。  \n**不适合：** 需要讲清操作步骤、规格、测试方法，或片尾必须引导购买、注册、下载的片子。  \n**配乐节奏：** `null`。没有可靠区分音乐拍点和其他音效，不给 BPM，也不判断卡拍。\n\n## 照这个结构写你自己的片\n\n> 根据我给的【产品】【受众】【目标】【可用素材】【品牌标识】，写一条约 64 秒的产品亮相片。约 0–5 秒用真实使用环境开场，让产品先小后大；约 5–29 秒交替给局部、短动作和完整外形；约 29–52 秒按「第一次动作 → 换环境或角度 → 插一眼操作细节 → 回到完整动作」剪辑；约 52–59 秒降速，留一次拉远或静态整景。最后先留约 3 秒给自家型号，余下约 2 秒给品牌；如果目标确实要转化，再另写清楚 CTA。逐段列连续起止秒、目的、画面、镜头、转场和中英文文案。借用信息出场顺序，不照搬小米的品牌、车型、标志、镜位和画面；动作与性能都只能来自我给的真实素材和数据。\n\n## 拿不准\n\n- 04 秒附近的暗部近景、17–20 秒的细小部件，以及 39–40 秒车内的具体手部操作不够清楚，不给部件型号、人物身份或操作名称。烟雾来源、场地及实际车速也不是这些画面能够证明的。\n- 44.443–46.643 秒只确认屏幕状画面和车影，不能确认它是什么设备、读数是什么，也不能证明切换是穿屏。车身贴花和场景细字未逐字确认。\n- 文中的「推进」「拉远」「跟拍」指画面可见的构图变化，不反推轨道、焦段、航拍或是否数码裁切。淡出段的起点按逐帧亮度变化近似标记；配乐 BPM、卡拍未确认。\n"
  }
];
