import type { CatalogScrapedData } from "@/core/design-md";

export const splineScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1416px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://spline.design/",
      desktopImg: "/catalog/spline/pages/home-desktop.webp",
      mobileImg: "/catalog/spline/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "订阅优惠公告与胶囊顶栏",
          nameEn: "Offer Banner & Pill Navbar",
          layoutZh: "公告配黑顶栏",
          layoutEn: "Banner + Topbar",
          noteZh: "顶部翠绿微光促销通告条下接纯黑导航栏，左侧彩色球标配中灰菜单，右侧双胶囊按钮。",
          noteEn: "Subtle green subscriber promo banner above a pitch-black header with the prismatic Spline orb and dual pill CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.23 },
            mobile: { topPct: 0, heightPct: 1.39 }
          }
        },
        {
          index: "02",
          nameZh: "三维控制框首屏与点云台",
          nameEn: "3D Selection Hero & Stage",
          layoutZh: "居中标配舞台",
          layoutEn: "Hero + 3D Stage",
          noteZh: "72px 双色紧字距标题为 3D design 加上顶点包围盒，下方通栏嵌入实时生成地形点云的三维编辑器与大厂徽标。",
          noteEn: "72px two-tone Geist headline with live 3D bounding-box handles above a full-width point-cloud editor stage and logo strip.",
          bounds: {
            desktop: { topPct: 1.23, heightPct: 17.46 },
            mobile: { topPct: 1.39, heightPct: 13.28 }
          }
        },
        {
          index: "03",
          nameZh: "提示词四步流与火星车展",
          nameEn: "4-Step Flow & Mars Showcase",
          layoutZh: "四联卡配画廊",
          layoutEn: "4-Step + Gallery",
          noteZh: "四列暗卡拆解代理提示词经 MCP 到多端发布全链路，下方胶囊标签切换火星探测车等交互式三维成品。",
          noteEn: "4-card prompt-to-production pipeline above a category-pill showcase featuring the interactive Mars Rover 3D scene.",
          bounds: {
            desktop: { topPct: 18.69, heightPct: 22.08 },
            mobile: { topPct: 14.67, heightPct: 23.95 }
          }
        },
        {
          index: "04",
          nameZh: "建模材质面板与人机接力",
          nameEn: "3D Inspector & Agent Co-Edit",
          layoutZh: "双栏交替视口",
          layoutEn: "Alternating Split",
          noteZh: "上下两段左右交替双栏：上段剖析建模、光照与物理状态面板，下段演示代理生成初稿后设计师同文件精修。",
          noteEn: "Two alternating 2-column splits detailing modeling/lighting inspector panels and real-time designer-agent handoff.",
          bounds: {
            desktop: { topPct: 40.77, heightPct: 19.78 },
            mobile: { topPct: 38.62, heightPct: 19.54 }
          }
        },
        {
          index: "05",
          nameZh: "三端原生渲染与口碑页脚",
          nameEn: "Native Runtimes & Footer",
          layoutZh: "三列端配口碑",
          layoutEn: "3-Col + Footer",
          noteZh: "展示同一场景直出 WebGPU、Apple Metal 与 Android Vulkan，下接 Resend 等团队三列证言卡、收尾胶囊与五栏黑底。",
          noteEn: "Single-scene WebGPU/Metal/Vulkan export stage followed by 3-column customer stories, final CTA, and 5-column dark footer.",
          bounds: {
            desktop: { topPct: 60.55, heightPct: 39.45 },
            mobile: { topPct: 58.16, heightPct: 41.84 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://spline.design/pricing",
      desktopImg: "/catalog/spline/pages/pricing-desktop.webp",
      mobileImg: "/catalog/spline/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑悬浮胶囊导航顶栏",
          nameEn: "Pitch-Black Pill Navbar",
          layoutZh: "单行纯黑顶栏",
          layoutEn: "Dark Pill Topbar",
          noteZh: "65px 纯黑顶栏，右侧亮白 Start building 胶囊按钮形成鲜明视觉锚点。",
          noteEn: "65px #000000 top navigation bar anchored by a crisp #EEEEEE pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.77 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "四档订阅卡片与免费横条",
          nameEn: "4-Tier Cards & Free Band",
          layoutZh: "四列暗卡配横",
          layoutEn: "4-Col + Free Row",
          noteZh: "年付半价胶囊开关下方并列 Hobby $6、Pro $12.50、Max $30、Enterprise 四张暗黑细框卡，底部通栏托底免费档与客户墙。",
          noteEn: "Billing toggle above 4 #101010 plan cards ($6/$12.50/$30/Custom), a full-width Free tier band, and monochrome logos.",
          bounds: {
            desktop: { topPct: 0.77, heightPct: 21.89 },
            mobile: { topPct: 0.58, heightPct: 32.79 }
          }
        },
        {
          index: "03",
          nameZh: "席位点数四卡与全量矩阵",
          nameEn: "AI Credits & Feature Matrix",
          layoutZh: "四格配五列账",
          layoutEn: "4-Card + Matrix",
          noteZh: "四格说明每月 AI 生成点数机制，紧接覆盖三维编辑器、二维工具与团队权限的超长五列权益对账表。",
          noteEn: "4-card AI credit explainer followed by an exhaustive 5-column comparison matrix across 3D, 2D, and workspace controls.",
          bounds: {
            desktop: { topPct: 22.66, heightPct: 45.07 },
            mobile: { topPct: 33.37, heightPct: 38.45 }
          }
        },
        {
          index: "04",
          nameZh: "客户证言手风琴与黑页脚",
          nameEn: "Quote, FAQ & Dark Footer",
          layoutZh: "证言配双栏问",
          layoutEn: "Quote + Split FAQ",
          noteZh: "Resend 创始人居中引语下方，以左标题右折叠手风琴解答计费疑问，收尾为代理连接区与五栏纯黑页脚。",
          noteEn: "Centered Resend founder quote above a 2-column pricing FAQ accordion, dark CTA band, and 5-column footer.",
          bounds: {
            desktop: { topPct: 67.73, heightPct: 32.27 },
            mobile: { topPct: 71.82, heightPct: 28.18 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "三维编辑器",
      titleEn: "3D Editor",
      path: "/3d-design",
      url: "https://spline.design/3d-design",
      desktopImg: "/catalog/spline/pages/features-desktop.webp",
      mobileImg: "/catalog/spline/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑极简全局导航顶栏",
          nameEn: "Global Black Topbar",
          layoutZh: "单行纯黑顶栏",
          layoutEn: "Dark Pill Topbar",
          noteZh: "65px 纯黑顶栏，与下方三维编辑器主舞台无缝融为一体。",
          noteEn: "65px pitch-black global header blending seamlessly into the 3D editor showcase.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.55 },
            mobile: { topPct: 0, heightPct: 0.47 }
          }
        },
        {
          index: "02",
          nameZh: "城堡三维画布与四步协同",
          nameEn: "Castle Stage & 4-Step Loop",
          layoutZh: "全幅台配四列",
          layoutEn: "3D Stage + 4-Col",
          noteZh: "全宽编辑器窗口展示低多边形城堡视口与左侧代理指令流，下方四格拆解提示词建模、共同编辑与接力发布。",
          noteEn: "Full-width low-poly castle 3D editor specimen above a 4-column designer-and-agent collaboration strip.",
          bounds: {
            desktop: { topPct: 0.55, heightPct: 18.44 },
            mobile: { topPct: 0.47, heightPct: 14.38 }
          }
        },
        {
          index: "03",
          nameZh: "四段三维建模材质与数据",
          nameEn: "Modeling, Shaders & Data",
          layoutZh: "四段双栏拆解",
          layoutEn: "4x 2-Col Splits",
          noteZh: "连续四组暗底双栏：坐标轴几何体建模、多层玻璃噪点材质、物理碰撞事件触发与实时接口数据驱动。",
          noteEn: "Four consecutive 2-column bands demonstrating gizmo modeling, layered glass shaders, physics states, and live API variables.",
          bounds: {
            desktop: { topPct: 18.99, heightPct: 32.64 },
            mobile: { topPct: 14.85, heightPct: 28.09 }
          }
        },
        {
          index: "04",
          nameZh: "十八宫格工具箱与全平台",
          nameEn: "18-Cell Toolkit & Runtimes",
          layoutZh: "三列格配收尾",
          layoutEn: "3-Col Grid + CTA",
          noteZh: "多人实时光标协同窗下接 3×6 十八宫格三维能力清单、三端原生导出台、常见问答与五栏黑底。",
          noteEn: "Multiplayer drone scene above an 18-cell 3-column modeling toolkit grid, native runtime exporters, FAQ, and dark footer.",
          bounds: {
            desktop: { topPct: 51.63, heightPct: 48.37 },
            mobile: { topPct: 42.94, heightPct: 57.06 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "代理连接协议",
      titleEn: "Spline MCP",
      path: "/mcp",
      url: "https://spline.design/mcp",
      desktopImg: "/catalog/spline/pages/docs-desktop.webp",
      mobileImg: "/catalog/spline/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑紧凑协议页顶栏",
          nameEn: "Compact Black Header",
          layoutZh: "单行纯黑顶栏",
          layoutEn: "Dark Pill Topbar",
          noteZh: "65px 纯黑导航栏，直通 AI 代理接入配置指南。",
          noteEn: "65px pitch-black header leading into the MCP agent connector guide.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.23 },
            mobile: { topPct: 0, heightPct: 0.78 }
          }
        },
        {
          index: "02",
          nameZh: "客户端胶囊切换与三步卡",
          nameEn: "Client Pills & 3-Step Setup",
          layoutZh: "胶囊切配三列",
          layoutEn: "Pills + 3-Step",
          noteZh: "支持 Claude、Cursor、VS Code 等客户端胶囊切换，下方三列卡片引导一键添加连接器、OAuth 授权与对话建模。",
          noteEn: "Interactive client pills (Claude, Cursor, VS Code) above a 3-column MCP Server / Terminal / Desktop setup panel.",
          bounds: {
            desktop: { topPct: 1.23, heightPct: 15.67 },
            mobile: { topPct: 0.78, heightPct: 13.24 }
          }
        },
        {
          index: "03",
          nameZh: "对话路由四卡与八格模板",
          nameEn: "4-Stage Route & 8 Briefs",
          layoutZh: "四联流配八格",
          layoutEn: "4-Flow + 8-Grid",
          noteZh: "四列图解从自然语言提问到编辑器实时落盘，下方 4×2 八宫格提供浮空岛、游戏关卡、定价页等一键启动任务书。",
          noteEn: "4-card Ask-Plan-Route-Build diagram above a 4x2 starter brief grid for 3D heroes, islands, and game levels.",
          bounds: {
            desktop: { topPct: 16.9, heightPct: 29.18 },
            mobile: { topPct: 14.02, heightPct: 43.43 }
          }
        },
        {
          index: "04",
          nameZh: "本地安全授权与问答页脚",
          nameEn: "Security Terms, FAQ & Footer",
          layoutZh: "三列权配问答",
          layoutEn: "3-Col Auth + FAQ",
          noteZh: "三列细框说明单会话隔离与 127.0.0.1 本地绑定安全边界，下接协议问答手风琴、起步号召与纯黑页脚。",
          noteEn: "3-column OAuth & localhost security cards followed by MCP FAQ accordion, CTA section, and 5-column black footer.",
          bounds: {
            desktop: { topPct: 46.08, heightPct: 53.92 },
            mobile: { topPct: 57.45, heightPct: 42.55 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "spline-sec-01",
      index: "01",
      nameZh: "微光订阅公告与纯黑胶囊顶栏",
      nameEn: "Subscriber Promo Strip & Pill Navbar",
      selector: "<header>",
      bbox: "1440 × 107px (y: 0px)",
      img: "/catalog/spline/sections/01-header.webp",
      noteZh: "42px 暗绿促销横条叠搭 65px 纯黑导航栏，右侧并列暗框与亮白双胶囊按钮。",
      noteEn: "42px emerald promo strip above a 65px #000000 navbar pairing the prismatic Spline orb with dual 999px pill CTAs."
    },
    {
      id: "spline-sec-02",
      index: "02",
      nameZh: "三维包围盒大标与点云编辑器",
      nameEn: "3D Bounding-Box Hero & Point-Cloud Stage",
      selector: "<section>",
      bbox: "1440 × 1389px (y: 107px)",
      img: "/catalog/spline/sections/02-section.webp",
      noteZh: "72px 双色紧字距标题配三维顶点控制框，下方全宽呈现代理实时生成地形点云网格的三维视口。",
      noteEn: "72px two-tone Geist headline with 3D selection handles above a live terrain point-cloud editor viewport."
    },
    {
      id: "spline-sec-03",
      index: "03",
      nameZh: "提示词至多端生产四联暗卡",
      nameEn: "Prompt-to-Production 4-Card Pipeline",
      selector: "<section>",
      bbox: "1440 × 836px (y: 1626px)",
      img: "/catalog/spline/sections/03-section.webp",
      noteZh: "四张 #101010 圆角暗卡依次串联外部代理、Spline MCP 协议、实时编辑器与全端发布。",
      noteEn: "Four #101010 rounded cards illustrating the Agent -> Spline MCP -> Editor -> Multi-Platform workflow."
    },
    {
      id: "spline-sec-04",
      index: "04",
      nameZh: "分类胶囊切换火星探测车画廊",
      nameEn: "Interactive Mars Rover Scene Gallery",
      selector: "<section>",
      bbox: "1440 × 1086px (y: 2462px)",
      img: "/catalog/spline/sections/04-section.webp",
      noteZh: "顶部圆润胶囊筛选条切换六大行业场景，中央聚焦赤红沙丘实时物理驾驶火星车作品。",
      noteEn: "Pill filter bar framing an interactive Mars Rover physics game showcase with adjacent 3D scene previews."
    },
    {
      id: "spline-sec-05",
      index: "05",
      nameZh: "左视口右清单三维核心能力区",
      nameEn: "3D Inspector Viewport & Capability Split",
      selector: "<section>",
      bbox: "1440 × 860px (y: 3548px)",
      img: "/catalog/spline/sections/05-section.webp",
      noteZh: "左列微距展示机器人场景右侧材质与光照参数面板，右列精炼罗列建模、材质、物理动效与高帧性能。",
      noteEn: "Left close-up of Spline's material/lighting inspector beside a structured 4-pillar 3D capability breakdown."
    },
    {
      id: "spline-sec-06",
      index: "06",
      nameZh: "代理进度胶囊动画与五栏黑底",
      nameEn: "Agent Status CTA & 5-Column Dark Footer",
      selector: "<footer-cta>",
      bbox: "1440 × 1171px (y: 7531px)",
      img: "/catalog/spline/sections/06-footer.webp",
      noteZh: "左列 Start building in 3D 双胶囊钮对照右侧四枚递进建模状态胶囊，底部收束为五栏纯黑站点索引。",
      noteEn: "Split final CTA with stacked agent status pills ('Reading scene...', 'Modeling...') above a 5-column #000000 footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "无边宇宙纯黑舞台",
      roleEn: "Pitch-Black 3D Stage",
      cssVar: "--spline-canvas",
      hex: "#000000",
      share: "75.6%"
    },
    {
      roleZh: "深炭黑功能卡片底",
      roleEn: "Deep Charcoal Bento Surface",
      cssVar: "--spline-surface",
      hex: "#101010",
      share: "10.9%"
    },
    {
      roleZh: "三维视口工具栏灰",
      roleEn: "Elevated Viewport Chrome",
      cssVar: "--spline-elevated",
      hex: "#1D1D1D",
      share: "6.1%"
    },
    {
      roleZh: "胶囊与面板暗细框",
      roleEn: "Subtle Capsule Hairline",
      cssVar: "--spline-border",
      hex: "#2E2E2E",
      share: "3.9%"
    },
    {
      roleZh: "次级连接词与说明灰",
      roleEn: "Muted Neutral Secondary Ink",
      cssVar: "--spline-muted",
      hex: "#8A8A8A",
      share: "2.3%"
    },
    {
      roleZh: "高反差胶囊亮白墨色",
      roleEn: "Crisp Pill & Display White",
      cssVar: "--spline-ink",
      hex: "#EEEEEE",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "72px",
      weight: "450",
      lineHeight: "79.9px (1.11)",
      tracking: "-4.32px (-0.06em)",
      cssSnippet:
        'font-family: "Geist", system-ui, sans-serif; font-size: 72px; font-weight: 500; line-height: 1.11; letter-spacing: -0.06em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "56px",
      weight: "450",
      lineHeight: "64px (1.14)",
      tracking: "-3.36px (-0.06em)",
      cssSnippet:
        'font-family: "Geist", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.14; letter-spacing: -0.06em; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #8A8A8A;'
    },
    {
      level: "Inspector & Pill",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "13px",
      weight: "500",
      lineHeight: "20px (1.54)",
      tracking: "0.02em",
      cssSnippet:
        'font-family: "Geist Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.54; color: #EEEEEE;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "亮白全圆角胶囊主按钮（Get started for free）",
      targetEn: "Solid Light Pill Primary CTA",
      radius: "999px",
      border: "1px solid #EEEEEE",
      shadow: "none",
      extra: "height: 44px · padding: 0 22px",
      cssSnippet:
        "height: 44px; padding: 0 22px; border-radius: 999px; background: #EEEEEE; border: 1px solid #EEEEEE; color: #000000; font-size: 16px; font-weight: 500;"
    },
    {
      targetZh: "暗透细框代理连接胶囊（Set up agent）",
      targetEn: "Dark Hairline Agent Pill CTA",
      radius: "999px",
      border: "1px solid #2E2E2E",
      shadow: "none",
      extra: "height: 44px · inline agent icon cluster",
      cssSnippet:
        "height: 44px; padding: 0 20px; border-radius: 999px; background: transparent; border: 1px solid #2E2E2E; color: #EEEEEE; font-size: 16px; font-weight: 500;"
    },
    {
      targetZh: "三维编辑器与流程暗黑圆角卡",
      targetEn: "3D Stage & Workflow Bento Card",
      radius: "16px",
      border: "1px solid #1F1F1F",
      shadow: "none",
      extra: "background: #101010 · overflow: hidden",
      cssSnippet:
        "background: #101010; border: 1px solid #1F1F1F; border-radius: 16px; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "亮白胶囊主按钮（Get started for free）",
      targetEn: "Solid Light Pill Primary CTA",
      restBg: "#EEEEEE",
      restBorder: "#EEEEEE",
      restColor: "#000000",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#000000",
      transition: "background 200ms ease, border-color 200ms ease",
      cssSnippet:
        ".spline-pill-primary { background: #EEEEEE; color: #000000; border-radius: 999px; transition: background 200ms ease; }\n.spline-pill-primary:hover { background: #FFFFFF; }"
    },
    {
      targetZh: "暗框次级胶囊按钮（Talk to sales / Set up agent）",
      targetEn: "Hairline Ghost Pill CTA",
      restBg: "transparent",
      restBorder: "#2E2E2E",
      restColor: "#EEEEEE",
      hoverBg: "#1A1A1A",
      hoverBorder: "#454545",
      hoverColor: "#FFFFFF",
      transition: "background 200ms ease, border-color 200ms ease, color 200ms ease",
      cssSnippet:
        ".spline-pill-ghost { background: transparent; border: 1px solid #2E2E2E; color: #EEEEEE; border-radius: 999px; transition: all 200ms ease; }\n.spline-pill-ghost:hover { background: #1A1A1A; border-color: #454545; color: #FFFFFF; }"
    },
    {
      targetZh: "顶栏中灰圆角导航项（Products / Customers）",
      targetEn: "Topbar Muted Nav Trigger",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#8A8A8A",
      hoverBg: "#151515",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "color 200ms ease, background 200ms ease",
      cssSnippet:
        ".spline-nav-item { color: #8A8A8A; border-radius: 8px; padding: 6px 12px; transition: color 200ms ease, background 200ms ease; }\n.spline-nav-item:hover { color: #FFFFFF; background: #151515; }"
    }
  ]
};
