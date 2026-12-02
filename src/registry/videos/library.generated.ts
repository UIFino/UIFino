// 自动生成，勿手改。由 .agents/skills/uifino-video-crafter/scripts/vindex.mjs 从 content/videos 生成。
// Generated file, do not edit by hand. Rebuild: node .agents/skills/uifino-video-crafter/scripts/vindex.mjs
import type { VideoLibraryEntry } from "./types";

export const VIDEO_LIBRARY: readonly VideoLibraryEntry[] = [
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
