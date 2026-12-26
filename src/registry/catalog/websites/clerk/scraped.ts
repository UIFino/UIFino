import type { CatalogScrapedData } from "@/core/design-md";

export const clerkScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://clerk.com/",
      desktopImg: "/catalog/clerk/pages/home-desktop.webp",
      mobileImg: "/catalog/clerk/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通告条与悬浮胶囊顶栏",
          nameEn: "MCP Strip & Pill Navbar",
          layoutZh: "通告配胶囊栏",
          layoutEn: "Strip + Pill Bar",
          noteZh: "顶部 #131316 梯形斜切黑底 MCP 通告条配 12px 圆角白底悬浮导航条，总高 98px。",
          noteEn: "98px combined top zone: chamfered #131316 MCP announcement strip above a floating white rounded navbar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.27 },
            mobile: { topPct: 0, heightPct: 0.71 }
          }
        },
        {
          index: "02",
          nameZh: "活体登录组件首屏舞台",
          nameEn: "Live Auth Widget Hero",
          layoutZh: "组件舞台首屏",
          layoutEn: "Live Widget Stage",
          noteZh: "56px 粗黑主标题右侧并列 Agent 提示词复制胶囊，下方四页签容器内直接嵌入像素级可交互 Create your account 登录框与单色客户标。",
          noteEn: "56px bold headline + Copy Prompt pill above a 4-tab showcase embedding Clerk's signature tactile <SignUp /> component and logo bar.",
          bounds: {
            desktop: { topPct: 1.27, heightPct: 16.69 },
            mobile: { topPct: 0.71, heightPct: 9.05 }
          }
        },
        {
          index: "03",
          nameZh: "斜切暗黑安全九宫便当",
          nameEn: "Chamfered Dark Bento",
          layoutZh: "三列暗色便当",
          layoutEn: "3-Col Dark Bento",
          noteZh: "上下边缘采用 45° 机械斜切角切入 #131316 炭黑舱体，三列九张 #212126 精细内高光卡片拆解多因素认证、会话吊销、防欺诈与 CLI。",
          noteEn: "45-degree chamfered #131316 dark chassis housing a 3-column bento of #212126 inner-lit security, session, and fraud cards.",
          bounds: {
            desktop: { topPct: 17.96, heightPct: 24.76 },
            mobile: { topPct: 9.76, heightPct: 33.94 }
          }
        },
        {
          index: "04",
          nameZh: "多租户白卡与代理命令墙",
          nameEn: "Multi-Tenancy & CLI",
          layoutZh: "三卡配命令墙",
          layoutEn: "3-Card + CLI Pills",
          noteZh: "浅灰紫 #F7F7F8 画布上陈列三列全息头像角色权限白卡，下方横向铺开 Söhne Mono 等宽命令行胶囊条与三列 MCP 能力要点。",
          noteEn: "3-column white B2B role/org cards on #F7F7F8 canvas, followed by staggered Söhne Mono CLI command pills and 3-col MCP highlights.",
          bounds: {
            desktop: { topPct: 42.72, heightPct: 22.73 },
            mobile: { topPct: 43.7, heightPct: 22.91 }
          }
        },
        {
          index: "05",
          nameZh: "框架与生态暗色双矩阵",
          nameEn: "Frameworks & Tools Grid",
          layoutZh: "双栏细格矩阵",
          layoutEn: "2-Col Hairline",
          noteZh: "第二段斜切炭黑舞台，左右对称排列 3×2 单像素细线框，以纯白单线几何图标呈现 Next.js、React、Supabase 等核心集成。",
          noteEn: "Second chamfered #131316 dark band with twin 3x2 1px-hairline icon matrices for frameworks and ecosystem integrations.",
          bounds: {
            desktop: { topPct: 65.45, heightPct: 11.43 },
            mobile: { topPct: 66.61, heightPct: 12.63 }
          }
        },
        {
          index: "06",
          nameZh: "双栏问答口碑与点阵页脚",
          nameEn: "FAQ, Social & Footer",
          layoutZh: "口碑墙配六列",
          layoutEn: "Social + 6-Col",
          noteZh: "左标题右折叠手风琴问答、三列开发者实名推文卡片墙，收尾为点阵底纹衬托的六栏清爽页脚。",
          noteEn: "2-column split FAQ, 3-column developer testimonial masonry, and a 6-column light footer over subtle dot-matrix texture.",
          bounds: {
            desktop: { topPct: 76.88, heightPct: 23.12 },
            mobile: { topPct: 79.24, heightPct: 20.76 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://clerk.com/pricing",
      desktopImg: "/catalog/clerk/pages/pricing-desktop.webp",
      mobileImg: "/catalog/clerk/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "暗黑工程风紧凑顶栏",
          nameEn: "Dark Compact Navbar",
          layoutZh: "单行紧凑顶栏",
          layoutEn: "Compact Topbar",
          noteZh: "定价页全站切换为 #131316 炭黑主调，顶栏高度 58px 融入暗色电路网格背景。",
          noteEn: "58px dark-mode top navigation bar seamlessly integrated into the #131316 circuit-grid canvas.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.42 },
            mobile: { topPct: 0, heightPct: 0.4 }
          }
        },
        {
          index: "02",
          nameZh: "四档主套餐与扩展包卡",
          nameEn: "4-Tier Plans & Add-Ons",
          layoutZh: "四列套餐叠卡",
          layoutEn: "4-Col + Add-Ons",
          noteZh: "Free / $20 / $250 / Custom 四列等宽暗灰卡（免费档配 #6C47FF 电光紫主按钮），下方纵向堆叠 B2B、Protect、Billing 模块化扩展横卡。",
          noteEn: "4 equal dark plan cards (#6C47FF purple CTA on Hobby) above full-width horizontal add-on cards for B2B, Protect, and Billing.",
          bounds: {
            desktop: { topPct: 0.42, heightPct: 26.3 },
            mobile: { topPct: 0.4, heightPct: 50.34 }
          }
        },
        {
          index: "03",
          nameZh: "全量计费细项对账矩阵",
          nameEn: "Price Breakdown Matrix",
          layoutZh: "四列分组矩阵",
          layoutEn: "4-Col Matrix",
          noteZh: "按平台、认证、机器令牌、安全合规分组的四列精细行级对账表，用青绿小勾与等宽阶梯单价保持极高可读性。",
          noteEn: "Exhaustive 4-column feature & MAU tier matrix using crisp emerald checkmarks and tabular monospace unit rates.",
          bounds: {
            desktop: { topPct: 26.72, heightPct: 58.27 },
            mobile: { topPct: 50.74, heightPct: 30.24 }
          }
        },
        {
          index: "04",
          nameZh: "电光紫横幅问答与页脚",
          nameEn: "Purple CTA & Dark Footer",
          layoutZh: "转化卡配六列",
          layoutEn: "CTA + FAQ + 6-Col",
          noteZh: "全页唯一高饱和 #6C47FF 紫蓝几何光影横幅强力收口，下方接双栏定价问答与六栏暗色页脚。",
          noteEn: "Vibrant #6C47FF geometric purple banner followed by 2-column pricing FAQ and 6-column dark footer.",
          bounds: {
            desktop: { topPct: 84.99, heightPct: 15.01 },
            mobile: { topPct: 80.98, heightPct: 19.02 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://clerk.com/changelog",
      desktopImg: "/catalog/clerk/pages/changelog-desktop.webp",
      mobileImg: "/catalog/clerk/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅灰底导航栏",
          nameEn: "Light Minimal Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 56px，底配细分割线与右上角 RSS 订阅胶囊。",
          noteEn: "56px light navigation bar paired with a subtle hairline and RSS subscribe badge.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.64 },
            mobile: { topPct: 0, heightPct: 0.52 }
          }
        },
        {
          index: "02",
          nameZh: "左日期轴与重磅特性流",
          nameEn: "Date Rail & Feature Feed",
          layoutZh: "左窄日期双栏",
          layoutEn: "Date Rail + Feed",
          noteZh: "左栏固定等宽发布日期，右栏居中单列排版：黑底胶囊分类签、大号标题、后台筛选界面真机截图与语法高亮代码块。",
          noteEn: "Left sticky date rail paired with a clean editorial column featuring black category pills, UI screenshots, and code blocks.",
          bounds: {
            desktop: { topPct: 0.64, heightPct: 52.86 },
            mobile: { topPct: 0.52, heightPct: 50.24 }
          }
        },
        {
          index: "03",
          nameZh: "命令行与协议更新及页脚",
          nameEn: "CLI & MCP Notes + Footer",
          layoutZh: "代码块配页脚",
          layoutEn: "Code Feed + 6-Col",
          noteZh: "延续作者头像署名条与复制链接动作，底部配圆点分页器及标准六栏页脚。",
          noteEn: "Author avatar attribution strips, pill pagination numbers, and the 6-column light footer.",
          bounds: {
            desktop: { topPct: 53.5, heightPct: 46.5 },
            mobile: { topPct: 50.76, heightPct: 49.24 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://clerk.com/docs",
      desktopImg: "/catalog/clerk/pages/docs-desktop.webp",
      mobileImg: "/catalog/clerk/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "搜索与智能助手顶栏",
          nameEn: "Docs Search & Ask AI Bar",
          layoutZh: "搜索双钮顶栏",
          layoutEn: "Search + Ask AI",
          noteZh: "高度 64px，左置 Core 版本切换器，中置 Ctrl+K 搜索框与实心黑 Ask AI 按钮，右置 Sign Up 胶囊。",
          noteEn: "64px docs topbar with Core version selector, Ctrl+K search input, solid dark Ask AI button, and Sign Up CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.3 },
            mobile: { topPct: 0, heightPct: 0.64 }
          }
        },
        {
          index: "02",
          nameZh: "框架侧栏与快启四宫格",
          nameEn: "SDK Sidebar & Quickstarts",
          layoutZh: "左栏配四宫格",
          layoutEn: "Sidebar + 4-Card",
          noteZh: "固定左侧 SDK 选择器与目录树，主区居中标题下嵌 SKILL.md 提示词复制胶囊、四列快启卡及双列特性索引。",
          noteEn: "Left sticky SDK switcher + nav tree alongside centered SKILL.md agent prompt pill, 4 quickstart cards, and 2-col feature list.",
          bounds: {
            desktop: { topPct: 1.3, heightPct: 32.2 },
            mobile: { topPct: 0.64, heightPct: 31.36 }
          }
        },
        {
          index: "03",
          nameZh: "前后端与社区工具包矩阵",
          nameEn: "Full-Stack SDK Directory",
          layoutZh: "三列图标矩阵",
          layoutEn: "3-Col SDK Matrix",
          noteZh: "无外框干扰的三列彩色官方框架图标阵，清晰分层前端、后端与社区维护 SDK。",
          noteEn: "Clean borderless 3-column framework matrices organized by Frontend, Backend, and Community SDKs.",
          bounds: {
            desktop: { topPct: 33.5, heightPct: 40 },
            mobile: { topPct: 32, heightPct: 44.8 }
          }
        },
        {
          index: "04",
          nameZh: "概念插画卡与文档页脚",
          nameEn: "Concept Cards & Footer",
          layoutZh: "三卡概念页脚",
          layoutEn: "3-Card + 6-Col",
          noteZh: "三列微缩 UI 概念图解卡、双列社区求助入口及六栏页脚。",
          noteEn: "3 illustrated auth concept cards, 2-column Discord/support banner, and 6-column footer.",
          bounds: {
            desktop: { topPct: 73.5, heightPct: 26.5 },
            mobile: { topPct: 76.8, heightPct: 23.2 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "clerk-sec-01",
      index: "01",
      nameZh: "斜切黑通告条与白底胶囊栏",
      nameEn: "Chamfered Banner & Pill Header",
      selector: "<header>",
      bbox: "1440 × 98px (y: 0px)",
      img: "/catalog/clerk/sections/01-header.webp",
      noteZh: "顶部 #131316 机械斜切条展示 MCP 安装入口，下方悬浮 1px 浅灰描边白底圆角导航栏。",
      noteEn: "Top #131316 chamfered MCP banner paired with a floating 1px-bordered #FFFFFF rounded navbar."
    },
    {
      id: "clerk-sec-02",
      index: "02",
      nameZh: "像素级拟物登录框首屏舞台",
      nameEn: "Tactile SignUp Component Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 115px)",
      img: "/catalog/clerk/sections/02-hero.webp",
      noteZh: "Clerk 标志性的多层微投影白卡登录框：含 Last used 角标、OAuth 按钮细高光与真实光标焦点。",
      noteEn: "Clerk's signature multi-shadow <SignUp /> card showcasing 'Last used' micro-badge, tactile OAuth buttons, and live input focus."
    },
    {
      id: "clerk-sec-03",
      index: "03",
      nameZh: "智能体命令行胶囊横阵",
      nameEn: "Agent CLI Command Pill Cloud",
      selector: "<div>",
      bbox: "1440 × 856px (y: 4180px)",
      img: "/catalog/clerk/sections/03-div.webp",
      noteZh: "左右渐隐遮罩内交错排布带微投影的白底等宽终端指令胶囊，底部配三列紧凑工程说明。",
      noteEn: "Edge-faded rows of elevated white monospace CLI command pills above a crisp 3-column MCP/CLI breakdown."
    },
    {
      id: "clerk-sec-04",
      index: "04",
      nameZh: "单像素细框框架生态双阵",
      nameEn: "Dark 1px Framework Matrices",
      selector: "<div>",
      bbox: "1440 × 880px (y: 5036px)",
      img: "/catalog/clerk/sections/04-div.webp",
      noteZh: "#131316 暗黑底板上用微弱十字延长虚线与 1px 实线围合出左右两组 3×2 单线徽标格。",
      noteEn: "Twin 3x2 1px hairline grids with subtle architectural dashed guide extensions on #131316 dark canvas."
    },
    {
      id: "clerk-sec-05",
      index: "05",
      nameZh: "暗黑内高光安全便当盒",
      nameEn: "Dark Inner-Lit Security Bento",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1420px)",
      img: "/catalog/clerk/sections/05-bento.webp",
      noteZh: "#212126 炭灰圆角卡配顶部 1px 微亮边，内嵌 6 位验证码槽、设备会话列表与防欺诈终端流。",
      noteEn: "#212126 dark bento cards with 1px top-edge specular highlights housing OTP slots, device lists, and fraud logs."
    },
    {
      id: "clerk-sec-06",
      index: "06",
      nameZh: "点阵底纹六栏工程页脚",
      nameEn: "Dot-Matrix 6-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 413px (y: 7282px)",
      img: "/catalog/clerk/sections/06-footer.webp",
      noteZh: "品牌标周围与底部铺设细腻灰点阵网格，右侧五列清晰分类链接无多余表单噪音。",
      noteEn: "Subtle dot-matrix grid texture anchoring the Clerk mark and five crisp navigation columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "精密浅灰紫底板",
      roleEn: "Cool Light Canvas",
      cssVar: "--clerk-canvas",
      hex: "#F7F7F8",
      share: "53%"
    },
    {
      roleZh: "悬浮组件纯白面",
      roleEn: "Elevated Card Surface",
      cssVar: "--clerk-surface",
      hex: "#FFFFFF",
      share: "31%"
    },
    {
      roleZh: "斜切暗黑舞台底",
      roleEn: "Chamfered Dark Chassis",
      cssVar: "--clerk-dark-canvas",
      hex: "#131316",
      share: "11%"
    },
    {
      roleZh: "暗色便当卡片底",
      roleEn: "Dark Bento Card",
      cssVar: "--clerk-dark-card",
      hex: "#212126",
      share: "2%"
    },
    {
      roleZh: "单像素微细描边",
      roleEn: "Crisp Neutral Border",
      cssVar: "--clerk-border",
      hex: "#D9D9DE",
      share: "1%"
    },
    {
      roleZh: "次级正文冷岩灰",
      roleEn: "Secondary Slate Copy",
      cssVar: "--clerk-muted",
      hex: "#5E5F6E",
      share: "1%"
    },
    {
      roleZh: "高反差深炭黑钮",
      roleEn: "Primary Charcoal Ink/CTA",
      cssVar: "--clerk-ink",
      hex: "#2F3037",
      share: "0.5%"
    },
    {
      roleZh: "品牌电光紫焦点",
      roleEn: "Brand Electric Purple",
      cssVar: "--clerk-accent",
      hex: "#6C47FF",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist / Suisse Int'l",
      freeAlternative: "Geist",
      size: "56px",
      weight: "700",
      lineHeight: "64px (1.14)",
      tracking: "-1.96px (-0.035em)",
      cssSnippet:
        'font-family: "Geist", system-ui, sans-serif; font-size: 56px; font-weight: 700; line-height: 1.14; letter-spacing: -0.035em; color: #131316;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist / Suisse Int'l",
      freeAlternative: "Geist",
      size: "36px",
      weight: "700",
      lineHeight: "42px (1.17)",
      tracking: "-1.08px (-0.03em)",
      cssSnippet:
        'font-family: "Geist", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.17; letter-spacing: -0.03em;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "18px",
      weight: "400",
      lineHeight: "27.9px (1.55)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Geist", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.55; color: #5E5F6E;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Söhne Mono",
      freeAlternative: "Geist Mono",
      size: "13px",
      weight: "400",
      lineHeight: "19.9px (1.53)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Geist Mono", ui-monospace, monospace; font-size: 13px; line-height: 1.53; font-variant-numeric: tabular-nums; color: #42434D;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "内嵌拟物登录组件外框（<SignUp />）",
      targetEn: "Embedded Tactile Auth Card",
      radius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.06)",
      shadow: "0 24px 48px -12px rgba(19, 19, 22, 0.08), 0 2px 6px rgba(19, 19, 22, 0.04)",
      extra: "background: #FFFFFF · inner ring",
      cssSnippet:
        "background: #FFFFFF; border-radius: 12px; box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.06), 0 24px 48px -12px rgba(19, 19, 22, 0.08), 0 2px 6px rgba(19, 19, 22, 0.04);"
    },
    {
      targetZh: "高质感炭黑主按钮（Continue / Copy prompt）",
      targetEn: "Tactile Charcoal Primary Button",
      radius: "6px",
      border: "1px solid #131316",
      shadow: "inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 1px 2px rgba(19, 19, 22, 0.20)",
      extra: "height: 36px · padding: 0 14px",
      cssSnippet:
        "height: 36px; padding: 0 14px; border-radius: 6px; background: #2F3037; color: #FFFFFF; border: 1px solid #131316; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);"
    },
    {
      targetZh: "暗黑安全便当卡片（#212126）",
      targetEn: "Dark Security Bento Surface",
      radius: "12px",
      border: "1px solid #2F3037",
      shadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
      extra: "background: #212126",
      cssSnippet:
        "background: #212126; border: 1px solid #2F3037; border-radius: 12px; box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "炭黑内高光按钮（Continue / Copy prompt）",
      targetEn: "Tactile Charcoal Button",
      restBg: "#2F3037",
      restBorder: "#131316",
      restColor: "#FFFFFF",
      hoverBg: "#3B3C45",
      hoverBorder: "#131316",
      hoverColor: "#FFFFFF",
      transition: "background-color 150ms cubic-bezier(0.33, 1, 0.68, 1)",
      cssSnippet:
        ".clerk-dark-btn { background: #2F3037; color: #FFFFFF; border: 1px solid #131316; box-shadow: inset 0 1px 0 rgba(255,255,255,0.16); transition: background-color 150ms ease; }\n.clerk-dark-btn:hover { background: #3B3C45; }"
    },
    {
      targetZh: "电光紫转化按钮（Start building for free）",
      targetEn: "Electric Purple Plan CTA",
      restBg: "#6C47FF",
      restBorder: "#5632E8",
      restColor: "#FFFFFF",
      hoverBg: "#7B5AFF",
      hoverBorder: "#6C47FF",
      hoverColor: "#FFFFFF",
      transition: "background-color 150ms ease, box-shadow 150ms ease",
      cssSnippet:
        ".clerk-purple-btn { background: #6C47FF; color: #FFFFFF; border-radius: 6px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.22); transition: background-color 150ms ease; }\n.clerk-purple-btn:hover { background: #7B5AFF; }"
    },
    {
      targetZh: "OAuth 社交登录白底细框按钮",
      targetEn: "OAuth Social Sign-In Button",
      restBg: "#FFFFFF",
      restBorder: "#E5E5EA",
      restColor: "#131316",
      hoverBg: "#F7F7F8",
      hoverBorder: "#D9D9DE",
      hoverColor: "#131316",
      transition: "background-color 140ms ease, border-color 140ms ease",
      cssSnippet:
        ".clerk-oauth-btn { background: #FFFFFF; border: 1px solid #E5E5EA; border-radius: 6px; color: #131316; transition: all 140ms ease; }\n.clerk-oauth-btn:hover { background: #F7F7F8; border-color: #D9D9DE; }"
    }
  ]
};
