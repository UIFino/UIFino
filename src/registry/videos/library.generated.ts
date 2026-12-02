// 自动生成，勿手改。由 .agents/skills/uifino-video-crafter/scripts/vindex.mjs 从 content/videos 生成。
// Generated file, do not edit by hand. Rebuild: node .agents/skills/uifino-video-crafter/scripts/vindex.mjs
import type { VideoLibraryEntry } from "./types";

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
