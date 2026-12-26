import type { CatalogScrapedData } from "@/core/design-md";

export const endelScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1240px",
  pages: [
    {
      id: "home",
      titleZh: "声景门户",
      titleEn: "Soundscapes Home",
      path: "/",
      url: "https://endel.io/",
      desktopImg: "/catalog/endel/pages/home-desktop.webp",
      mobileImg: "/catalog/endel/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "波纹圆徽与微光胶囊顶栏",
          nameEn: "Wave Emblem & Halo Topbar",
          layoutZh: "圆徽配微光钮",
          layoutEn: "Glyph + Glow CTA",
          noteZh: "72px 纯黑顶栏，左置单线波纹圆徽，居中排布五大心流状态入口，右置带 15px 柔和白光光晕的 `Try Today` 按钮。",
          noteEn: "72px #000000 header pairing the circular wave glyph, 5 scenario links, and a `0 0 15px #FFFFFF` luminous `Try Today` CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.58 },
            mobile: { topPct: 0, heightPct: 0.59 }
          }
        },
        {
          index: "02",
          nameZh: "全生态暗色终端与试听器",
          nameEn: "Ecosystem Stage & Live Player",
          layoutZh: "终端群配试听",
          layoutEn: "Devices + Player",
          noteZh: "手机、手表、头显与智能音箱组成纯黑暗调硬件全家福，下接十五家权威媒体墙与四模式实时声景试听手机框。",
          noteEn: "Multi-device dark hardware family portrait above a 15-press logo grid and interactive 4-scenario iPhone sound player.",
          bounds: {
            desktop: { topPct: 0.58, heightPct: 21.82 },
            mobile: { topPct: 0.59, heightPct: 19.91 }
          }
        },
        {
          index: "03",
          nameZh: "七倍专注实证与多端双列卡",
          nameEn: "7x Focus Metrics & Platforms",
          layoutZh: "指标配双列卡",
          layoutEn: "Metrics + 2-Col",
          noteZh: "箭头曲线大字展示 7x 专注提升与 3.6x 减压临床指标，随后以 #191919 炭黑双列卡逐一拆解移动、手表、音箱与桌面端。",
          noteEn: "`7x` focus and `3.6x` stress-reduction callouts followed by 2-column #191919 feature cards across Mobile, Watch, Alexa, TV, and Mac.",
          bounds: {
            desktop: { topPct: 22.4, heightPct: 48.6 },
            mobile: { topPct: 20.5, heightPct: 52.0 }
          }
        },
        {
          index: "04",
          nameZh: "流媒体彩封墙与桂冠问答底",
          nameEn: "Streaming Wall, Awards & FAQ",
          layoutZh: "专辑墙配问答",
          layoutEn: "Albums + FAQ Foot",
          noteZh: "横向流淌高饱和声景专辑封面带，下接五枚麦穗年度大奖徽章、用户证言、手绘社群插画、八道折叠问答与暗黑页脚。",
          noteEn: "Streaming album mosaic, 5 laurel award badges, Discord line-art community callout, 8-row FAQ, and #000000 footer.",
          bounds: {
            desktop: { topPct: 71.0, heightPct: 29.0 },
            mobile: { topPct: 72.5, heightPct: 27.5 }
          }
        }
      ]
    },
    {
      id: "science",
      titleZh: "神经科学",
      titleEn: "Neuroscience",
      path: "/science",
      url: "https://endel.io/science",
      desktopImg: "/catalog/endel/pages/science-desktop.webp",
      mobileImg: "/catalog/endel/pages/science-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "星轨坐标网格科学页顶栏",
          nameEn: "Coordinate-Grid Science Bar",
          layoutZh: "网格星轨顶栏",
          layoutEn: "Grid Science Bar",
          noteZh: "72px 顶栏背景浮现纤细极坐标圆弧与网格线，营造声学实验室氛围。",
          noteEn: "72px topbar overlaid on fine polar-coordinate arcs and laboratory grid lines.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.52 },
            mobile: { topPct: 0, heightPct: 0.55 }
          }
        },
        {
          index: "02",
          nameZh: "暖橙心流理论与脑电对比区",
          nameEn: "Amber Flow State & EEG Proof",
          layoutZh: "橙插画配三卡",
          layoutEn: "Amber Art + 3-Col",
          noteZh: "以暖琥珀橙几何插画开启专注章节，引用心流之父肖像讲堂，拆解节拍、昼夜节律与 ADHD 临床辅助研究。",
          noteEn: "Warm amber geometric illustrations framing Mihaly Csikszentmihalyi's Flow State research, EEG studies, and ADHD support.",
          bounds: {
            desktop: { topPct: 0.52, heightPct: 50.48 },
            mobile: { topPct: 0.55, heightPct: 52.45 }
          }
        },
        {
          index: "03",
          nameZh: "深紫睡眠三阶段与靛蓝舒缓",
          nameEn: "Violet Sleep & Indigo Relax",
          layoutZh: "紫眠配蓝舒缓",
          layoutEn: "Sleep + Relax Trio",
          noteZh: "星空深紫波浪过渡至入睡三阶段卡片，再以深靛蓝等高线演绎副交感神经自然放松机制。",
          noteEn: "Starlit violet waves introducing 3-phase sleep cards, shifting into indigo topographic waves for parasympathetic relaxation.",
          bounds: {
            desktop: { topPct: 51.0, heightPct: 33.5 },
            mobile: { topPct: 53.0, heightPct: 32.5 }
          }
        },
        {
          index: "04",
          nameZh: "十八篇同行评审文献与页脚",
          nameEn: "18 Peer-Reviewed Citations",
          layoutZh: "文献榜配页脚",
          layoutEn: "18 Papers + Foot",
          noteZh: "按编号严谨罗列十八篇神经科学与睡眠医学学术论文出处，底部收束于四列暗黑订阅页脚。",
          noteEn: "Numbered bibliography of 18 peer-reviewed neuroscience and circadian rhythm papers above the dark footer.",
          bounds: {
            desktop: { topPct: 84.5, heightPct: 15.5 },
            mobile: { topPct: 85.5, heightPct: 14.5 }
          }
        }
      ]
    },
    {
      id: "technology",
      titleZh: "声学引擎",
      titleEn: "Endel Pacific",
      path: "/technology",
      url: "https://endel.io/technology",
      desktopImg: "/catalog/endel/pages/technology-desktop.webp",
      mobileImg: "/catalog/endel/pages/technology-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "精密电路节点网背景顶栏",
          nameEn: "Node-Circuit Header",
          layoutZh: "电路网格顶栏",
          layoutEn: "Circuit Grid Bar",
          noteZh: "72px 顶栏下方直接连通白色脉冲光点与正交工程方格。",
          noteEn: "72px header opening onto orthogonal gridlines and glowing white signal nodes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.4 },
            mobile: { topPct: 0, heightPct: 1.41 }
          }
        },
        {
          index: "02",
          nameZh: "专利核心引擎纵向拓扑框图",
          nameEn: "Endel Pacific Node Schematic",
          layoutZh: "纵向引擎拓扑",
          layoutEn: "Vertical AI Graph",
          noteZh: "八枚环境传感器图标汇总进入 `CORE AI` 与 `SOUND GENERATOR` 单线框图，最终分发至五类硬件终端。",
          noteEn: "Vertical schematic routing 8 biometric/weather input icons through `CORE AI` and `FIJI SYNTH` nodes down to 5 device silhouettes.",
          bounds: {
            desktop: { topPct: 1.4, heightPct: 33.1 },
            mobile: { topPct: 1.41, heightPct: 29.59 }
          }
        },
        {
          index: "03",
          nameZh: "输入逻辑发声输出四宫格",
          nameEn: "2x2 Engine Pipeline Bento",
          layoutZh: "双列四步引擎",
          layoutEn: "2x2 Pipeline Grid",
          noteZh: "2x2 炭黑磨砂大卡配纯白精细矢量图解，完整拆解环境输入、核心画像、实时合成与全端输出四步闭环。",
          noteEn: "2x2 #191919 cards with white vector diagrams detailing Inputs, Core AI Logic, Sound Generation, and Device Output.",
          bounds: {
            desktop: { topPct: 34.5, heightPct: 35.5 },
            mobile: { topPct: 31.0, heightPct: 40.5 }
          }
        },
        {
          index: "04",
          nameZh: "奔驰索尼四联跨界与页脚",
          nameEn: "4 Hardware Partners & Footer",
          layoutZh: "四联合作页脚",
          layoutEn: "4 Partners + Foot",
          noteZh: "四列卡片展示奔驰座舱、索尼耳机与亚马逊音乐跨界集成案例，下接科学页导流按钮与页脚。",
          noteEn: "4-column integration showcase (Mercedes-Benz, Sony, Amazon Music, Smartwater) above a `Learn More` CTA and footer.",
          bounds: {
            desktop: { topPct: 70.0, heightPct: 30.0 },
            mobile: { topPct: 71.5, heightPct: 28.5 }
          }
        }
      ]
    },
    {
      id: "sleep",
      titleZh: "助眠场景",
      titleEn: "Sleep Scenario",
      path: "/sleep",
      url: "https://endel.io/sleep",
      desktopImg: "/catalog/endel/pages/sleep-desktop.webp",
      mobileImg: "/catalog/endel/pages/sleep-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "星尘月相弧光沉浸式顶栏",
          nameEn: "Starlight Crescent Topbar",
          layoutZh: "星尘纯黑顶栏",
          layoutEn: "Starlight Topbar",
          noteZh: "72px 暗夜顶栏与右侧月食柔光侧脸剪影自然融为一体。",
          noteEn: "72px #000000 topbar blending seamlessly into the lunar-halo sleeper silhouette.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.73 },
            mobile: { topPct: 0, heightPct: 0.81 }
          }
        },
        {
          index: "02",
          nameZh: "月蚀剪影视频与三联手机屏",
          nameEn: "Lunar Hero, Video & 3 Phones",
          layoutZh: "月影配三手机",
          layoutEn: "Moon + 3 iPhones",
          noteZh: "左文右月蚀剪影首屏下置睡眠原理解析视频，并排三台 iPhone 展示睡眠节律洞察、夜间声景与智能唤醒闹钟。",
          noteEn: "Lunar profile hero and explainer video above a 3-up iPhone showcase (Weekly Insight, Sleep Soundscape, Smart Alarm).",
          bounds: {
            desktop: { topPct: 0.73, heightPct: 26.27 },
            mobile: { topPct: 0.81, heightPct: 28.69 }
          }
        },
        {
          index: "03",
          nameZh: "脑波粉噪对比与音乐家联名",
          nameEn: "Pink-Noise Science & Artists",
          layoutZh: "声波配艺术家",
          layoutEn: "Waves + Artists",
          noteZh: "动态声波对比传统静态歌单后，分列冬眠、夜雨三大声景，以及 Grimes 与 James Blake 助眠联名专辑卡。",
          noteEn: "Adaptive colored-noise comparison, 3 sleeper sound cards, Grimes / James Blake collaborations, and Apple TV Wind Down.",
          bounds: {
            desktop: { topPct: 27.0, heightPct: 44.5 },
            mobile: { topPct: 29.5, heightPct: 43.5 }
          }
        },
        {
          index: "04",
          nameZh: "四列睡眠专栏问答与页脚",
          nameEn: "4 Sleep Essays, FAQ & Footer",
          layoutZh: "四专栏配问答",
          layoutEn: "4 Essays + FAQ",
          noteZh: "桂冠大奖与口碑卡片下方，排布四篇黑白插画睡眠科学文章、八行折叠问答及纯黑订阅页脚。",
          noteEn: "Awards and user reviews followed by 4 monochrome-illustrated sleep science articles, 8-row FAQ, and footer.",
          bounds: {
            desktop: { topPct: 71.5, heightPct: 28.5 },
            mobile: { topPct: 73.0, heightPct: 27.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "endel-sec-01",
      index: "01",
      nameZh: "正弦波圆徽与白光呼吸胶囊栏",
      nameEn: "Sine-Wave Glyph & Luminous Topbar",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/endel/sections/01-header.webp",
      noteZh: "#000000 顶栏居中排布五大生理状态入口，右上 `Try Today` 按钮散发 15px 纯白柔光光晕。",
      noteEn: "72px #000000 navbar centering `ADHD · Sleep · Focus · Relax · Activity` beside a soft white-glow `Try Today` CTA."
    },
    {
      id: "endel-sec-02",
      index: "02",
      nameZh: "纯黑全终端声波矩阵首屏大片",
      nameEn: "Nocturnal Multi-Device Sound Stage",
      selector: "<section>",
      bbox: "1440 × 920px (y: 72px)",
      img: "/catalog/endel/sections/02-section.webp",
      noteZh: "60px 舒展无衬线主标与 2px 白框行动钮下方，手机、平板、手表与头显在纯黑放射声波线上静谧排开。",
      noteEn: "60px `Apercu Pro` title and 2px white-ring CTA above dark-mode phones, watches, and spatial headsets on radial wave lines."
    },
    {
      id: "endel-sec-03",
      index: "03",
      nameZh: "临床专注提升指标与双列波形卡",
      nameEn: "7x Neuroscience Proof & Wave Cards",
      selector: "<section>",
      bbox: "1440 × 920px (y: 2997px)",
      img: "/catalog/endel/sections/03-section.webp",
      noteZh: "四组上升箭头大字亮出 `7x` 专注与 `95%` 维持时长，下方双列 #191919 炭黑卡片演示实时正弦声波与全天候自动流转。",
      noteEn: "4 ascending metric callouts (`#1`, `7x`, `3.6x`, `95%`) above 2-column #191919 cards with generative sine-wave diagrams."
    },
    {
      id: "endel-sec-04",
      index: "04",
      nameZh: "智能音箱语音助眠与客厅大屏风",
      nameEn: "Voice Sleep & Fullscreen TV Stage",
      selector: "<section>",
      bbox: "1440 × 920px (y: 5922px)",
      img: "/catalog/endel/sections/04-section.webp",
      noteZh: "上排双卡以暗光气泡展示无屏语音唤醒助眠，下排展开客厅电视大屏《WIND DOWN》夜间舒缓声景。",
      noteEn: "2-column Alexa voice-sleep cards above a widescreen Apple TV `WIND DOWN` ambient living-room showcase."
    },
    {
      id: "endel-sec-05",
      index: "05",
      nameZh: "流媒体光谱封面墙与五大桂冠奖",
      nameEn: "Streaming Mosaic & 5 Laurel Badges",
      selector: "<section>",
      bbox: "1440 × 920px (y: 8846px)",
      img: "/catalog/endel/sections/05-section.webp",
      noteZh: "双排流光溢彩的流媒体合作专辑封面横贯黑底，下方以纯白麦穗花环陈列苹果年度应用等五项大奖。",
      noteEn: "Two-row vibrant streaming album mosaic contrasting against #000000 above 5 monochrome laurel award emblems."
    },
    {
      id: "endel-sec-06",
      index: "06",
      nameZh: "纯黑暗房四列导航与通讯订阅底",
      nameEn: "Pitch-Black 4-Col & Newsletter Foot",
      selector: "<footer>",
      bbox: "1440 × 569px (y: 11771px)",
      img: "/catalog/endel/sections/06-footer.webp",
      noteZh: "左侧三列细字罗列全平台客户端下载入口，右侧配 12px 圆角描边邮箱框与 #262626 炭灰订阅钮。",
      noteEn: "#000000 footer pairing 3 link columns with a 12px-radius outlined email input and #262626 `Subscribe` button."
    }
  ],
  measuredColors: [
    {
      roleZh: "零蓝光昼夜节律纯黑主画布",
      roleEn: "Circadian Zero-Glare Black",
      cssVar: "--endel-canvas",
      hex: "#000000",
      share: "84.6%"
    },
    {
      roleZh: "声波图解卡片一级炭黑底",
      roleEn: "Waveform Card Matte Charcoal",
      cssVar: "--endel-surface",
      hex: "#191919",
      share: "9.8%"
    },
    {
      roleZh: "交互按钮与折叠条二级深灰",
      roleEn: "Elevated Control Dark Gray",
      cssVar: "--endel-elevated",
      hex: "#262626",
      share: "2.4%"
    },
    {
      roleZh: "标题与单线声波几何纯白",
      roleEn: "Pure White Waveform Ink",
      cssVar: "--endel-ink",
      hex: "#FFFFFF",
      share: "1.9%"
    },
    {
      roleZh: "神经科学导语柔和银灰字",
      roleEn: "Calm Secondary Silver Gray",
      cssVar: "--endel-muted",
      hex: "#BFBFBF",
      share: "0.9%"
    },
    {
      roleZh: "输入框与分隔细线暗钢灰",
      roleEn: "Subtle Input Border Gray",
      cssVar: "--endel-border",
      hex: "#333333",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "Brand H1",
      detectedFamily: "Apercu Pro",
      freeAlternative: "DM Sans",
      size: "60px",
      weight: "400",
      lineHeight: "72px (1.20)",
      tracking: "0.35px (0.006em)",
      cssSnippet:
        'font-family: "DM Sans", "Inter", sans-serif; font-size: 60px; font-weight: 400; line-height: 1.2; letter-spacing: 0.006em; color: #FFFFFF;'
    },
    {
      level: "Section H2",
      detectedFamily: "Apercu Pro",
      freeAlternative: "DM Sans",
      size: "44px",
      weight: "400",
      lineHeight: "56px (1.27)",
      tracking: "0.35px (0.008em)",
      cssSnippet:
        'font-family: "DM Sans", "Inter", sans-serif; font-size: 44px; font-weight: 400; line-height: 1.27; letter-spacing: 0.008em; color: #FFFFFF;'
    },
    {
      level: "Lead Subtitle",
      detectedFamily: "Apercu Pro",
      freeAlternative: "Inter",
      size: "22px",
      weight: "400",
      lineHeight: "28px (1.27)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 22px; font-weight: 400; line-height: 1.27; color: #BFBFBF;'
    },
    {
      level: "Card Body",
      detectedFamily: "Apercu Pro",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #BFBFBF;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "顶栏柔光呼吸主按钮（Try Today）",
      targetEn: "Ambient White-Halo Topbar CTA",
      radius: "12px",
      border: "2px solid transparent",
      shadow: "rgb(255, 255, 255) 0px 0px 15px 0px",
      extra: "width: 94px · height: 44px · #262626 fill",
      cssSnippet:
        "height: 44px; padding: 0 18px; border-radius: 12px; background: #262626; color: #FFFFFF; box-shadow: 0 0 15px rgba(255, 255, 255, 0.9);"
    },
    {
      targetZh: "首屏双像素白框行动钮（Try Today）",
      targetEn: "2px White-Ring Hero Button",
      radius: "12px",
      border: "2px solid #FFFFFF",
      shadow: "none",
      extra: "width: 172px · height: 56px",
      cssSnippet:
        "height: 56px; padding: 0 32px; border-radius: 12px; background: #262626; border: 2px solid #FFFFFF; color: #FFFFFF; font-size: 16px;"
    },
    {
      targetZh: "圆形纯白声景播放触发钮",
      targetEn: "Circular White Play Disc",
      radius: "100px",
      border: "2px solid #FFFFFF",
      shadow: "none",
      extra: "width: 72px · height: 72px",
      cssSnippet:
        "width: 72px; height: 72px; border-radius: 100px; background: #FFFFFF; color: #000000; display: grid; place-items: center;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "双像素白框主按钮（Try Today）",
      targetEn: "2px White-Ring Primary CTA",
      restBg: "#262626",
      restBorder: "#FFFFFF",
      restColor: "#FFFFFF",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#000000",
      transition: "background-color 200ms ease, color 200ms ease",
      cssSnippet:
        ".endel-cta { background: #262626; border: 2px solid #FFFFFF; color: #FFFFFF; border-radius: 12px; transition: background-color 200ms ease, color 200ms ease; }\n.endel-cta:hover { background: #FFFFFF; color: #000000; }"
    },
    {
      targetZh: "顶栏白光呼吸按钮（Try Today）",
      targetEn: "Ambient Halo Header Button",
      restBg: "#262626",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#333333",
      hoverBorder: "#FFFFFF",
      hoverColor: "#FFFFFF",
      transition: "background-color 200ms ease, box-shadow 200ms ease",
      cssSnippet:
        ".endel-halo-btn { background: #262626; box-shadow: 0 0 15px rgba(255,255,255,0.85); border-radius: 12px; transition: all 200ms ease; }\n.endel-halo-btn:hover { background: #333333; box-shadow: 0 0 22px #FFFFFF; }"
    },
    {
      targetZh: "炭黑声景模式试听卡片（Relax / Focus / Sleep）",
      targetEn: "Scenario Soundscape Card",
      restBg: "#191919",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#333333",
      hoverColor: "#FFFFFF",
      transition: "background-color 200ms ease",
      cssSnippet:
        ".endel-card { background: #191919; border-radius: 16px; transition: background-color 200ms ease; }\n.endel-card:hover { background: #262626; }"
    }
  ]
};
