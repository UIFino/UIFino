import type { CatalogScrapedData } from "@/core/design-md";

export const riveScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://rive.app/",
      desktopImg: "/catalog/rive/pages/home-desktop.jpg",
      mobileImg: "/catalog/rive/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑极简技术导航顶栏",
          nameEn: "Pitch-Black Engine Topbar",
          layoutZh: "单行纯黑顶栏",
          layoutEn: "Dark Engine Bar",
          noteZh: "64px #000000 纯黑顶栏，左侧 R 几何徽标与 12px 大写菜单，右侧 DOCS 入口配 4px 圆角纯白实心 GET STARTED 按钮。",
          noteEn: "64px #000000 header pairing the geometric R mark and 12px uppercase nav triggers with a crisp 4px-radius solid white GET STARTED CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.32 },
            mobile: { topPct: 0, heightPct: 0.19 }
          }
        },
        {
          index: "02",
          nameZh: "交互画布舞台与代理五步",
          nameEn: "Live Artboard Hero & Steps",
          layoutZh: "舞台配双栏步",
          layoutEn: "Stage + 5-Step",
          noteZh: "顶部 9 组可切换实时状态机场景配 48px Orbitron 宽体大写标题，下方左粘性目录、右光谱细框提示词分五步演示命令行生成交互界面。",
          noteEn: "9-scene live interactive Rive stage above 48px Orbitron 900 display type and a 2-column 5-step coding-agent prompt walkthrough.",
          bounds: {
            desktop: { topPct: 0.32, heightPct: 21.57 },
            mobile: { topPct: 0.19, heightPct: 21.11 }
          }
        },
        {
          index: "03",
          nameZh: "骨骼状态机二十一宫格",
          nameEn: "Pro Editor & 21-Cell Grid",
          layoutZh: "全幅器配三列",
          layoutEn: "Editor + 3-Col",
          noteZh: "全宽展示骨骼绑定与时间轴编辑器界面，下方以 3×7 暗黑微框矩阵逐一陈列网格变形、物理约束、逆向动力学与摇杆控制。",
          noteEn: "Full-width Rive Editor specimen above a 3x7 #0E0E10 dark grid detailing state machines, bone rigging, mesh deformation, and joysticks.",
          bounds: {
            desktop: { topPct: 21.89, heightPct: 23.14 },
            mobile: { topPct: 21.3, heightPct: 28.45 }
          }
        },
        {
          index: "04",
          nameZh: "纯文本标记脚本与导入流",
          nameEn: "Plain-Text RML & Figma Flow",
          layoutZh: "双栏代码对照",
          layoutEn: "2-Col Code + Flow",
          noteZh: "连续三段双栏工程拆解：RML 纯文本声明文件实时预览、带签名编译脚本与彩虹箭头串联的 Figma 至 Rive 转换流。",
          noteEn: "Three consecutive 2-column engineering bands showcasing plain-text .rml diffs, typed Luau scripting, and rainbow-arrow Figma-to-Rive conversion.",
          bounds: {
            desktop: { topPct: 45.03, heightPct: 19.91 },
            mobile: { topPct: 49.75, heightPct: 23.85 }
          }
        },
        {
          index: "05",
          nameZh: "跨端运行时对比与口碑墙",
          nameEn: "Runtimes, Matrix & Footer",
          layoutZh: "矩阵配三列墙",
          layoutEn: "Matrix + 3-Col",
          noteZh: "多端 GPU 运行时拓扑图、开源协议对账表、文件体积滑块实测、20 亿终端用户三列实名口碑墙与六栏纯黑页脚。",
          noteEn: "Multi-platform GPU runtime hub, feature check table, file-size slider benchmark, 3-column 2B-user wall of love, and 6-column black footer.",
          bounds: {
            desktop: { topPct: 64.94, heightPct: 35.06 },
            mobile: { topPct: 73.6, heightPct: 26.4 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://rive.app/pricing",
      desktopImg: "/catalog/rive/pages/pricing-desktop.webp",
      mobileImg: "/catalog/rive/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑单行引擎顶栏",
          nameEn: "Pitch-Black Engine Navbar",
          layoutZh: "单行纯黑顶栏",
          layoutEn: "Dark Engine Bar",
          noteZh: "64px #000000 顶栏，全暗色环境下以纯白主按钮形成清晰锚点。",
          noteEn: "64px pitch-black top navigation bar anchored by the high-contrast white GET STARTED button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.44 },
            mobile: { topPct: 0, heightPct: 0.23 }
          }
        },
        {
          index: "02",
          nameZh: "四档暗黑套餐与体积实测",
          nameEn: "4-Tier Plans & Benchmark",
          layoutZh: "四列暗色套餐",
          layoutEn: "4-Col Dark Plans",
          noteZh: "双栏导语配命令行安装框，下方并列 Free $0 / Cadet $9 / Voyager $32 / Enterprise $120 四列细框卡与双栏运行时性能实测。",
          noteEn: "Split intro with CLI prompt box above 4 equal #0E0E10 plan cards ($0/$9/$32/$120) and 2x2 runtime size/FPS benchmark cards.",
          bounds: {
            desktop: { topPct: 0.44, heightPct: 19.66 },
            mobile: { topPct: 0.23, heightPct: 19.82 }
          }
        },
        {
          index: "03",
          nameZh: "超长全量引擎能力对账表",
          nameEn: "Full Engine Spec Matrix",
          layoutZh: "四列圆标矩阵",
          layoutEn: "4-Col Spec Matrix",
          noteZh: "按编辑器、AI 生成、状态机、骨骼网格、导出格式与多端运行时分组，以 #38F2AF 薄荷青勾标与暗红叉标精准对比四档权益。",
          noteEn: "Exhaustive 4-column engine matrix contrasting tiers with #38F2AF neon-mint check badges and muted crimson crosses.",
          bounds: {
            desktop: { topPct: 20.1, heightPct: 48.2 },
            mobile: { topPct: 20.05, heightPct: 45.12 }
          }
        },
        {
          index: "04",
          nameZh: "客户口碑问答与六栏页脚",
          nameEn: "Social Proof, FAQ & Footer",
          layoutZh: "三列墙配双栏",
          layoutEn: "3-Col + Split FAQ",
          noteZh: "Duolingo、Spotify、Figma 等团队三列证言墙，下接双栏计费常见问题、邮件订阅横条与六栏纯黑页脚。",
          noteEn: "3-column customer proof wall (Duolingo, Spotify, Figma) above a 2-column pricing FAQ, newsletter bar, and 6-column black footer.",
          bounds: {
            desktop: { topPct: 68.3, heightPct: 31.7 },
            mobile: { topPct: 65.17, heightPct: 34.83 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/features",
      url: "https://rive.app/features",
      desktopImg: "/catalog/rive/pages/features-desktop.webp",
      mobileImg: "/catalog/rive/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑紧凑全局顶栏",
          nameEn: "Global Black Topbar",
          layoutZh: "单行纯黑顶栏",
          layoutEn: "Dark Engine Bar",
          noteZh: "64px 纯黑顶栏，与下方橙色微标引导的居中宽体标题无缝衔接。",
          noteEn: "64px black navbar framing the centered orange-eyebrow Orbitron hero headline.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.52 },
            mobile: { topPct: 0, heightPct: 0.24 }
          }
        },
        {
          index: "02",
          nameZh: "新特性横条与状态机网格",
          nameEn: "Release Strip & State Grid",
          layoutZh: "四卡条配三列",
          layoutEn: "4-Strip + 3-Col",
          noteZh: "四联近期发布速览卡下方，以 3 列 16 张暗黑卡片完整拆解脚本、AI 代理、数据绑定、响应式布局与事件监听。",
          noteEn: "4-card New Releases strip above a 16-card 3-column State Machine gallery covering scripting, data binding, responsive layouts, and listeners.",
          bounds: {
            desktop: { topPct: 0.52, heightPct: 31.98 },
            mobile: { topPct: 0.24, heightPct: 31.66 }
          }
        },
        {
          index: "03",
          nameZh: "全能动画工具三列画廊",
          nameEn: "Animate Anything Gallery",
          layoutZh: "三列动效画廊",
          layoutEn: "3-Col Anim Grid",
          noteZh: "高饱和插画与曲线面板交错的 17 张三列技术卡，涵盖时间轴、曲线插值、九宫拉伸、骨骼蒙皮、网格变形与路径跟随。",
          noteEn: "Vibrant 17-card 3-column showcase illustrating timelines, graph editors, N-slicing, skeletal animation, meshes, and path-follow.",
          bounds: {
            desktop: { topPct: 32.5, heightPct: 30.1 },
            mobile: { topPct: 31.9, heightPct: 34.6 }
          }
        },
        {
          index: "04",
          nameZh: "协同工作与十四端图标阵",
          nameEn: "Collab, Runtimes & Footer",
          layoutZh: "三列跨端矩阵",
          layoutEn: "3-Col SDK Matrix",
          noteZh: "团队组件库协同六宫格下接 Unity、Unreal、Apple、Android、React、Flutter 等 14 大平台方形徽标卡、洋红转化框与纯黑页脚。",
          noteEn: "6-card collaboration grid and 14-platform runtime badge matrix (Unity, Unreal, Apple, React, Flutter, C++) above a magenta CTA and black footer.",
          bounds: {
            desktop: { topPct: 62.6, heightPct: 37.4 },
            mobile: { topPct: 66.5, heightPct: 33.5 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "编辑器与命令行",
      titleEn: "Downloads & CLI",
      path: "/downloads",
      url: "https://rive.app/downloads",
      desktopImg: "/catalog/rive/pages/docs-desktop.webp",
      mobileImg: "/catalog/rive/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑全局导航顶栏",
          nameEn: "Pitch-Black Header",
          layoutZh: "单行纯黑顶栏",
          layoutEn: "Dark Engine Bar",
          noteZh: "64px 纯黑导航栏，直达桌面端安装包与命令行工具下载台。",
          noteEn: "64px pitch-black header leading directly into the desktop editor and CLI download hub.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.7 },
            mobile: { topPct: 0, heightPct: 1.52 }
          }
        },
        {
          index: "02",
          nameZh: "双栏桌面安装与赛车画布",
          nameEn: "Desktop App & F1 Editor",
          layoutZh: "双栏下载舞台",
          layoutEn: "2-Col App Stage",
          noteZh: "左 Orbitron 大标题、右 macOS / Windows 稳定版与抢先版暗灰胶囊钮，下方通栏嵌入 F1 上海赛道实时遥测编辑器全貌。",
          noteEn: "2-column header with macOS/Windows Production & Early Access buttons above a full-width F1 Shanghai live data-bound Rive Editor screenshot.",
          bounds: {
            desktop: { topPct: 1.7, heightPct: 35.8 },
            mobile: { topPct: 1.52, heightPct: 28.98 }
          }
        },
        {
          index: "03",
          nameZh: "命令行预览与三端安装条",
          nameEn: "Rive CLI & Shell Commands",
          layoutZh: "代码窗配命令",
          layoutEn: "CLI Preview + Sh",
          noteZh: "拆解 scene.rml 标记源码与暗色小猫卡片实时预览窗，下方右列叠放 curl、Homebrew 与 PowerShell 一键复制彩虹细框命令条。",
          noteEn: "Interactive `scene.rml` code and live cat-card preview above stacked curl, Homebrew, and PowerShell install snippets with spectrum borders.",
          bounds: {
            desktop: { topPct: 37.5, heightPct: 39.2 },
            mobile: { topPct: 30.5, heightPct: 37.3 }
          }
        },
        {
          index: "04",
          nameZh: "邮件订阅条与六栏纯黑底",
          nameEn: "Newsletter & 6-Col Footer",
          layoutZh: "订阅条配六列",
          layoutEn: "Input + 6-Col",
          noteZh: "单行暗黑输入框配纯白 SIGN UP 按钮，底部整齐排开六列引擎文档、运行时与标杆案例索引。",
          noteEn: "Minimal dark newsletter input bar with white SIGN UP CTA above the 6-column dark sitemap and Rive wordmark footer.",
          bounds: {
            desktop: { topPct: 76.7, heightPct: 23.3 },
            mobile: { topPct: 67.8, heightPct: 32.2 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rive-sec-01",
      index: "01",
      nameZh: "纯黑引擎顶栏与直角白按钮",
      nameEn: "Pitch-Black Engine Navbar & White CTA",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/rive/sections/01-header.webp",
      noteZh: "#000000 绝对纯黑顶栏搭配几何 R 标、12px 大写菜单与 4px 圆角纯白实心按钮。",
      noteEn: "#000000 header pairing the Rive mark, 12px uppercase links, and a 4px solid-white GET STARTED CTA."
    },
    {
      id: "rive-sec-02",
      index: "02",
      nameZh: "实时渲染游戏画布与宽体大标",
      nameEn: "Live 2D/3D Game Stage & Orbitron Hero",
      selector: "<section>",
      bbox: "1440 × 820px (y: 64px)",
      img: "/catalog/rive/sections/02-section.webp",
      noteZh: "全出血实时交互射击场景溶入纯黑底座，左列 48px 宽体大写标题，右列场景参数检视栏。",
      noteEn: "Full-bleed interactive game canvas fading into #000000 above 48px Orbitron display type and scene metadata."
    },
    {
      id: "rive-sec-03",
      index: "03",
      nameZh: "双栏五步导轨与光谱提示词框",
      nameEn: "5-Step Agent Rail & Spectrum Prompt Box",
      selector: "<section>",
      bbox: "1440 × 820px (y: 960px)",
      img: "/catalog/rive/sections/03-section.webp",
      noteZh: "左列 01～05 进度目录，右列 #0B0B0D 代码框外围勾勒 1px 霓虹光谱细描边。",
      noteEn: "Left numbered 01-05 rail paired with a #0B0B0D prompt container framed by a 1px prismatic spectrum border."
    },
    {
      id: "rive-sec-04",
      index: "04",
      nameZh: "跨端部署矩阵与骨骼编辑器头",
      nameEn: "Multi-Target Grid & Pro Editor Header",
      selector: "<section>",
      bbox: "1440 × 820px (y: 3980px)",
      img: "/catalog/rive/sections/04-section.webp",
      noteZh: "游戏引擎、主机、车载四格兼容表衔接下方专业绘制、骨骼绑定与状态机编辑器窗口。",
      noteEn: "4-cell engine/console/vehicle matrix transitioning into the full-width Rive Editor rigging interface."
    },
    {
      id: "rive-sec-05",
      index: "05",
      nameZh: "纯文本标记语言双栏工程对照",
      nameEn: "Plain-Text RML Diff & CLI Spec",
      selector: "<section>",
      bbox: "1440 × 820px (y: 8950px)",
      img: "/catalog/rive/sections/05-section.webp",
      noteZh: "左列大标题与暗透双按钮，右列横线拆分无窗编译、Git 可读对比与离线签名校验。",
      noteEn: "2-column engineering breakdown of plain-text `.rml` markup, Git diffs, and signed offline builds."
    },
    {
      id: "rive-sec-06",
      index: "06",
      nameZh: "彩虹箭头串联设计稿转真应用",
      nameEn: "Figma-to-Rive Prismatic Pipeline",
      selector: "<section>",
      bbox: "1440 × 820px (y: 12350px)",
      img: "/catalog/rive/sections/06-section.webp",
      noteZh: "两侧微暗框对照设计静态稿与可运行 `.riv` 成品，中间以光谱箭头连接命令行代理盒。",
      noteEn: "Before/After Figma vs `.riv` app frames bridged by prismatic arrows through the Rive CLI agent card."
    }
  ],
  measuredColors: [
    {
      roleZh: "OLED 纯黑主舞台",
      roleEn: "OLED Pitch-Black Canvas",
      cssVar: "--rive-canvas",
      hex: "#000000",
      share: "71.2%"
    },
    {
      roleZh: "暗炭黑编辑器卡面",
      roleEn: "Dark Graphite Card Surface",
      cssVar: "--rive-surface",
      hex: "#0E0E10",
      share: "22.2%"
    },
    {
      roleZh: "次级悬浮面板深灰",
      roleEn: "Elevated Inspector Panel",
      cssVar: "--rive-elevated",
      hex: "#17171B",
      share: "3.4%"
    },
    {
      roleZh: "微弱白透单像素框",
      roleEn: "Subtle Hairline Stroke",
      cssVar: "--rive-border",
      hex: "#27272D",
      share: "1.7%"
    },
    {
      roleZh: "高反差纯白主标题",
      roleEn: "Pure White Display Ink",
      cssVar: "--rive-ink",
      hex: "#FFFFFF",
      share: "1.0%"
    },
    {
      roleZh: "状态机霓虹薄荷青",
      roleEn: "State-Machine Neon Mint",
      cssVar: "--rive-accent",
      hex: "#38F2AF",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Orbitron",
      freeAlternative: "Space Grotesk",
      size: "48px",
      weight: "900",
      lineHeight: "49px (1.02)",
      tracking: "-1.44px (-0.03em)",
      cssSnippet:
        'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.02; letter-spacing: -0.03em; text-transform: uppercase; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Orbitron",
      freeAlternative: "Space Grotesk",
      size: "28px",
      weight: "700",
      lineHeight: "34px (1.21)",
      tracking: "-0.01em",
      cssSnippet:
        'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 28px; font-weight: 700; line-height: 1.21; text-transform: uppercase; color: #F1F1F1;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24.8px (1.55)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.55; color: #A1A1AA;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "PragmataPro VF",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "20px (1.54)",
      tracking: "0.04em",
      cssSnippet:
        'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.54; color: #ECEDF0;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "高反差纯白方形主按钮（START BUILDING FREE）",
      targetEn: "Crisp White Engine Primary CTA",
      radius: "4px",
      border: "1px solid #FFFFFF",
      shadow: "none",
      extra: "height: 44px · uppercase mono label",
      cssSnippet:
        "height: 44px; padding: 0 20px; border-radius: 4px; background: #FFFFFF; color: #000000; font-family: 'JetBrains Mono', monospace; font-size: 13px; text-transform: uppercase;"
    },
    {
      targetZh: "光谱细边代理提示词代码框",
      targetEn: "Spectrum-Rim Agent Prompt Box",
      radius: "6px",
      border: "1px solid transparent (prismatic border-image)",
      shadow: "0 0 32px rgba(56, 242, 175, 0.08)",
      extra: "background: #0B0B0D · 1px spectrum stroke",
      cssSnippet:
        "background: #0B0B0D; border-radius: 6px; padding: 20px; border: 1px solid rgba(56, 242, 175, 0.45);"
    },
    {
      targetZh: "半透微框次按钮（TRY IT LIVE / OPEN THE EDITOR）",
      targetEn: "Translucent Hairline Ghost CTA",
      radius: "4px",
      border: "1px solid rgba(255, 255, 255, 0.12)",
      shadow: "none",
      extra: "height: 32px · bg rgba(255,255,255,0.05)",
      cssSnippet:
        "height: 32px; padding: 0 12px; border-radius: 4px; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.12); color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白实心主按钮（START BUILDING FREE）",
      targetEn: "Solid White Engine CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#000000",
      hoverBg: "#E4E4E7",
      hoverBorder: "#E4E4E7",
      hoverColor: "#000000",
      transition: "background-color 200ms ease",
      cssSnippet:
        ".rive-primary-btn { background: #FFFFFF; color: #000000; border-radius: 4px; transition: background-color 200ms ease; }\n.rive-primary-btn:hover { background: #E4E4E7; }"
    },
    {
      targetZh: "暗透细框次按钮（TRY IT LIVE / GET SOURCE）",
      targetEn: "Translucent Dark Secondary CTA",
      restBg: "rgba(255, 255, 255, 0.05)",
      restBorder: "rgba(255, 255, 255, 0.10)",
      restColor: "#FFFFFF",
      hoverBg: "rgba(255, 255, 255, 0.12)",
      hoverBorder: "rgba(255, 255, 255, 0.28)",
      hoverColor: "#FFFFFF",
      transition: "background 200ms ease, border-color 200ms ease",
      cssSnippet:
        ".rive-ghost-btn { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); border-radius: 4px; color: #FFFFFF; transition: all 200ms ease; }\n.rive-ghost-btn:hover { background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.28); }"
    },
    {
      targetZh: "顶栏纯白透明导航项（PRODUCTS / PRICING）",
      targetEn: "Topbar Uppercase Nav Trigger",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "rgba(255, 255, 255, 0.85)",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "color 150ms ease",
      cssSnippet:
        ".rive-nav-link { color: rgba(255,255,255,0.85); font-size: 12px; text-transform: uppercase; transition: color 150ms ease; }\n.rive-nav-link:hover { color: #FFFFFF; }"
    }
  ]
};
