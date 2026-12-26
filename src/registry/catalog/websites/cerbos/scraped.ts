import type { CatalogScrapedData } from "@/core/design-md";

export const cerbosScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.cerbos.dev/",
      desktopImg: "/catalog/cerbos/pages/home-desktop.webp",
      mobileImg: "/catalog/cerbos/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭黑公告与白底顶栏",
          nameEn: "CISO Banner & White Navbar",
          layoutZh: "公告配白顶栏",
          layoutEn: "Banner + Topbar",
          noteZh: "顶部深炭黑电子书通告条下接清爽白底导航栏，左侧三头守护兽标志配 GitHub 4.7k 星标，右侧黑白双按钮。",
          noteEn: "Dark CISO benchmark banner above a crisp white navbar pairing the Cerbos guardian mark, 4.7k stars, and 8px CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.03 },
            mobile: { topPct: 0, heightPct: 0.59 }
          }
        },
        {
          index: "02",
          nameZh: "三大身份首屏与痛点框",
          nameEn: "Tabbed Hero & AI Gap Split",
          layoutZh: "居中卡配双栏",
          layoutEn: "Hero + 2-Col Gap",
          noteZh: "60px 居中标题下方切换安全、工程、IAM 三视角暖黄插画卡，紧接客户徽标带与代理越权查询薪资的痛点拆解图。",
          noteEn: "60px headline and 3-tab amber mascot showcase followed by customer logos and a 'Show salaries' AI over-permission split.",
          bounds: {
            desktop: { topPct: 1.03, heightPct: 15.2 },
            mobile: { topPct: 0.59, heightPct: 13.55 }
          }
        },
        {
          index: "03",
          nameZh: "双翼场景环与决策拓扑",
          nameEn: "Use-Case Orbit & Flow Hub",
          layoutZh: "辐射环配四列",
          layoutEn: "Orbit + 4-Col",
          noteZh: "中央琥珀黄盾标向左右辐射 AI 护栏与多租户权限八大场景，下接工程师证言、登录后放行拦截流向图与四角色卡片。",
          noteEn: "Symmetrical amber shield hub linking 8 AI/SaaS authZ use cases above engineer proof, allow/deny flow, and 4 role cards.",
          bounds: {
            desktop: { topPct: 16.23, heightPct: 25.48 },
            mobile: { topPct: 14.14, heightPct: 26.35 }
          }
        },
        {
          index: "04",
          nameZh: "九枚合规章与四件套台",
          nameEn: "9 Audit Badges & 4-Suite",
          layoutZh: "徽章排配四宫",
          layoutEn: "Badges + 2x2 Grid",
          noteZh: "一字排开 SOC 2、HIPAA、ISO 27001 等九枚黑金认证章与审计日志表，下方为生态四宫格与 Hub/Synapse/PDP 四大产品卡。",
          noteEn: "9 black-and-gold compliance badges and live Audit Logs panel above an ecosystem 2x2 bento and 4 core platform cards.",
          bounds: {
            desktop: { topPct: 41.71, heightPct: 30.58 },
            mobile: { topPct: 40.49, heightPct: 34.18 }
          }
        },
        {
          index: "05",
          nameZh: "六格口碑对比表与页脚",
          nameEn: "6-Grid Proof, Diff & Footer",
          layoutZh: "口碑墙配对账",
          layoutEn: "3x2 + Diff + CTA",
          noteZh: "3×2 客户证言卡下接通用策略引擎与专用鉴权双栏优劣对照表、暖黄渐变收尾横幅与 #F7F7F7 浅灰页脚。",
          noteEn: "3x2 customer quote grid, Generic vs Purpose-Built comparison table, warm amber gradient CTA, and #F7F7F7 footer.",
          bounds: {
            desktop: { topPct: 72.29, heightPct: 27.71 },
            mobile: { topPct: 74.67, heightPct: 25.33 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.cerbos.dev/pricing",
      desktopImg: "/catalog/cerbos/pages/pricing-desktop.webp",
      mobileImg: "/catalog/cerbos/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白清爽全局导航顶栏",
          nameEn: "Clean White Global Navbar",
          layoutZh: "单行白底顶栏",
          layoutEn: "Clean White Bar",
          noteZh: "84px 纯白顶栏，右侧并列细框试用与炭黑预约通话双按钮。",
          noteEn: "84px clean white header pairing a bordered 'Try Cerbos' trigger with a solid #1B1C1E 'Book a call' button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.91 },
            mobile: { topPct: 0, heightPct: 0.91 }
          }
        },
        {
          index: "02",
          nameZh: "四列阶梯套餐与企业条",
          nameEn: "4-Col Plans & Enterprise",
          layoutZh: "四列卡配通栏",
          layoutEn: "4-Col + Wide Row",
          noteZh: "开源永久免费卡与三档商业云套餐并列，付费档统一使用醒目的 #FFC11E 琥珀黄胶囊主按钮，下方托底企业定制横栏。",
          noteEn: "Open Source Free column beside 3 Cerbos Hub tiers ($0/$25/$933) featuring #FFC11E pill CTAs and an Enterprise bar.",
          bounds: {
            desktop: { topPct: 1.91, heightPct: 29.01 },
            mobile: { topPct: 0.91, heightPct: 36.38 }
          }
        },
        {
          index: "03",
          nameZh: "双栏常见问答与徽标带",
          nameEn: "2-Col Pricing FAQ & Logos",
          layoutZh: "双栏平铺问答",
          layoutEn: "2-Col Open FAQ",
          noteZh: "无需折叠手风琴，直接以双栏平铺九组月活主体计费与私有化部署解答，下方衔接客户彩色标志横带。",
          noteEn: "Open 2-column FAQ directly answering Monthly Active Principals and hybrid deployment questions above customer logos.",
          bounds: {
            desktop: { topPct: 30.92, heightPct: 27.08 },
            mobile: { topPct: 37.29, heightPct: 20.71 }
          }
        },
        {
          index: "04",
          nameZh: "黄框头像口碑与灰页脚",
          nameEn: "Amber Quote Cards & Footer",
          layoutZh: "黄框卡配三栏",
          layoutEn: "Amber Cards + 3C",
          noteZh: "四张 1px 琥珀黄细框证言卡配圆形黄底人像，底部为三主栏 #F7F7F7 浅灰站点导航与订阅框。",
          noteEn: "Amber-bordered user testimonial cards with yellow circular avatars above the #F7F7F7 multi-column footer.",
          bounds: {
            desktop: { topPct: 58.0, heightPct: 42.0 },
            mobile: { topPct: 58.0, heightPct: 42.0 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "工作原理",
      titleEn: "How It Works",
      path: "/how-it-works",
      url: "https://www.cerbos.dev/how-it-works",
      desktopImg: "/catalog/cerbos/pages/features-desktop.webp",
      mobileImg: "/catalog/cerbos/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深色通告与纯白导航栏",
          nameEn: "Promo Strip & White Navbar",
          layoutZh: "公告配白顶栏",
          layoutEn: "Banner + Topbar",
          noteZh: "132px 顶部通告加纯白导航栏，直达授权架构全景解析。",
          noteEn: "Top benchmark banner and crisp white navigation bar framing the architecture walkthrough.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.65 },
            mobile: { topPct: 0, heightPct: 1.46 }
          }
        },
        {
          index: "02",
          nameZh: "端到端决策框图与四核",
          nameEn: "End-to-End Diagram & 2x2",
          layoutZh: "框图配四宫格",
          layoutEn: "Diagram + 2x2",
          noteZh: "大画幅概览框图拆解身份输入、运行时求值与端到端拦截，下方 2×2 卡片分别介绍 Hub、Synapse、PDP 与 SDK。",
          noteEn: "High-level runtime evaluation diagram above a 2x2 component grid for Cerbos Hub, Synapse, PDP, and PEP SDKs.",
          bounds: {
            desktop: { topPct: 2.65, heightPct: 43.89 },
            mobile: { topPct: 1.46, heightPct: 41.44 }
          }
        },
        {
          index: "03",
          nameZh: "纵深防御参考架构大图",
          nameEn: "Reference Architecture Map",
          layoutZh: "全幅黄白拓扑",
          layoutEn: "Full Arch Map",
          noteZh: "精细虚线分组框串联网关、MCP 服务、向量库与底层策略编译流水线，右上角配暖黄落地提示框。",
          noteEn: "Detailed defense-in-depth reference architecture mapping API gateways, MCP servers, vector stores, and CI policy pipelines.",
          bounds: {
            desktop: { topPct: 46.54, heightPct: 22.21 },
            mobile: { topPct: 42.9, heightPct: 16.1 }
          }
        },
        {
          index: "04",
          nameZh: "三步渐进接入与灰页脚",
          nameEn: "3-Step Rollout & Footer",
          layoutZh: "三列步配页脚",
          layoutEn: "3-Step + Footer",
          noteZh: "暖黄渐变底座托起 1 埋点、2 旁路比对、3 正式拦截三张白卡，底部收束为 #F7F7F7 多栏页脚。",
          noteEn: "Amber-tinted 3-step rollout cards (1 Instrument, 2 Validate, 3 Enforce) above the #F7F7F7 footer.",
          bounds: {
            desktop: { topPct: 68.75, heightPct: 31.25 },
            mobile: { topPct: 59.0, heightPct: 41.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "策略控制中心",
      titleEn: "Cerbos Hub",
      path: "/product-cerbos-hub",
      url: "https://www.cerbos.dev/product-cerbos-hub",
      desktopImg: "/catalog/cerbos/pages/docs-desktop.webp",
      mobileImg: "/catalog/cerbos/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部通告与纯白导航栏",
          nameEn: "Top Banner & White Header",
          layoutZh: "公告配白顶栏",
          layoutEn: "Banner + Topbar",
          noteZh: "顶部黑条通告与白底导航栏组合，保持全站统一入口体验。",
          noteEn: "Dark announcement strip and clean white header leading into the Cerbos Hub product spec.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.29 },
            mobile: { topPct: 0, heightPct: 0.78 }
          }
        },
        {
          index: "02",
          nameZh: "暗核星轨首屏与双视角",
          nameEn: "Dark Hub Hero & Role Tabs",
          layoutZh: "暗窗配双栏证",
          layoutEn: "Dark Stage + 2C",
          noteZh: "暗黑圆角画框中心发光琥珀盾标连接各端节点，下方切换工程师与管理者视角展示四项效率收益。",
          noteEn: "Dark rounded canvas centering the glowing amber Cerbos shield above an Engineers/Leadership benefit split.",
          bounds: {
            desktop: { topPct: 1.29, heightPct: 21.36 },
            mobile: { topPct: 0.78, heightPct: 19.07 }
          }
        },
        {
          index: "03",
          nameZh: "四段代码工作台与合规",
          nameEn: "4x IDE Walkthrough & Certs",
          layoutZh: "四段交错暗窗",
          layoutEn: "4x 2-Col + Certs",
          noteZh: "连续四组左右交错深色编辑器截图详解策略编写测试、Git 流水线分发、边缘浏览器运行与全量日志，下接五枚认证章。",
          noteEn: "Four alternating 2-column dark IDE/dashboard walkthroughs followed by 5 compliance badges (SOC 2, HIPAA, ISO 27001).",
          bounds: {
            desktop: { topPct: 22.65, heightPct: 32.0 },
            mobile: { topPct: 19.85, heightPct: 29.15 }
          }
        },
        {
          index: "04",
          nameZh: "五卡场景生态墙与页脚",
          nameEn: "5-Card Bento, Stack & Footer",
          layoutZh: "五格配口碑底",
          layoutEn: "5-Bento + Footer",
          noteZh: "上二下三五宫格场景卡与十四枚协议胶囊，下接数据增强横卡、技术栈图标阵、六格客户口碑与灰底页脚。",
          noteEn: "5-card use-case bento, Synapse enrichment banner, stack icon wall, 3x2 engineering quotes, and #F7F7F7 footer.",
          bounds: {
            desktop: { topPct: 54.65, heightPct: 45.35 },
            mobile: { topPct: 49.0, heightPct: 51.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cerbos-sec-01",
      index: "01",
      nameZh: "深色基准报告条与纯白顶栏",
      nameEn: "CISO Benchmark Strip & White Navbar",
      selector: "<header>",
      bbox: "1440 × 132px (y: 0px)",
      img: "/catalog/cerbos/sections/01-header.webp",
      noteZh: "48px 炭黑报告下载横条搭配 84px 纯白顶栏，右侧并列细框试用与炭黑预约双按钮。",
      noteEn: "48px #1B1C1E promo bar above an 84px white navbar with guardian mascot logo and 8px dual CTAs."
    },
    {
      id: "cerbos-sec-02",
      index: "02",
      nameZh: "全身份治理首屏与琥珀黄卡片",
      nameEn: "Identity Governance Hero & Amber Card",
      selector: "<section>",
      bbox: "1440 × 1050px (y: 132px)",
      img: "/catalog/cerbos/sections/02-section.webp",
      noteZh: "60px 居中几何大标下接三视角选项卡，右侧暖黄礼盒跃出三头守护兽吉祥物与红绿策略标签。",
      noteEn: "60px Poppins headline above a 3-tab showcase card pairing security value props with the #FFC11E Cerbos mascot."
    },
    {
      id: "cerbos-sec-03",
      index: "03",
      nameZh: "代理越权查薪资痛点对照区",
      nameEn: "AI Over-Permission 'Show Salaries' Split",
      selector: "<section>",
      bbox: "1440 × 860px (y: 1190px)",
      img: "/catalog/cerbos/sections/03-section.webp",
      noteZh: "左列暖米色框图直观演示 AI 代理触发数据库敏感查询被拦截，右列四栏拆解权限失控风险。",
      noteEn: "Warm cream diagram illustrating blocked AI `Show salaries` queries beside 4 enterprise authorization risk rows."
    },
    {
      id: "cerbos-sec-04",
      index: "04",
      nameZh: "左右双翼八场景对称辐射环",
      nameEn: "Symmetrical 8-Use-Case AuthZ Hub",
      selector: "<section>",
      bbox: "1440 × 1040px (y: 2050px)",
      img: "/catalog/cerbos/sections/04-section.webp",
      noteZh: "虚线双圆环围绕中央琥珀黄守护兽盾牌，对称连接 AI 护栏与多租户权限八大能力及十四枚模型胶囊。",
      noteEn: "Dashed orbital rings around the #FFC11E Cerbos shield connecting 8 AI/enterprise use cases and 14 capability pills."
    },
    {
      id: "cerbos-sec-05",
      index: "05",
      nameZh: "九枚黑金合规徽章与审计表",
      nameEn: "9 Compliance Badges & Live Audit Logs",
      selector: "<section>",
      bbox: "1440 × 1080px (y: 5320px)",
      img: "/catalog/cerbos/sections/05-section.webp",
      noteZh: "SOC 2、HIPAA、GDPR、DORA 等九枚圆形黑底认证徽章下方，左列审计要点、右列实时决策日志表。",
      noteEn: "Row of 9 circular compliance seals (SOC 2, HIPAA, DORA, FedRAMP) above a split Audit Logs decision table."
    },
    {
      id: "cerbos-sec-06",
      index: "06",
      nameZh: "暖黄渐变收尾横幅与浅灰底",
      nameEn: "Warm Amber CTA & #F7F7F7 Sitemap Footer",
      selector: "<footer-cta>",
      bbox: "1440 × 1504px (y: 11360px)",
      img: "/catalog/cerbos/sections/06-footer.webp",
      noteZh: "柔和琥珀黄渐变衬托四大核心卖点与双按钮，底部过渡至 #F7F7F7 浅灰多栏站点导航。",
      noteEn: "Soft amber gradient CTA banner with 4 checkmarks above a structured #F7F7F7 multi-column footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主内容画布",
      roleEn: "Pure White Primary Canvas",
      cssVar: "--cerbos-canvas",
      hex: "#FFFFFF",
      share: "68.4%"
    },
    {
      roleZh: "页脚与次级浅灰底",
      roleEn: "Soft Gray Section & Footer",
      cssVar: "--cerbos-surface",
      hex: "#F7F7F7",
      share: "18.2%"
    },
    {
      roleZh: "架构舞台柔奶黄晕",
      roleEn: "Warm Cream Diagram Wash",
      cssVar: "--cerbos-elevated",
      hex: "#FFF8E6",
      share: "6.5%"
    },
    {
      roleZh: "暖石色单像素描边",
      roleEn: "Warm Stone Card Border",
      cssVar: "--cerbos-border",
      hex: "#DDDCD9",
      share: "3.1%"
    },
    {
      roleZh: "深炭黑主标题与按钮",
      roleEn: "Deep Charcoal Ink & CTA",
      cssVar: "--cerbos-ink",
      hex: "#1B1C1E",
      share: "2.3%"
    },
    {
      roleZh: "守护兽琥珀黄焦点",
      roleEn: "Guardian Amber Accent",
      cssVar: "--cerbos-accent",
      hex: "#FFC11E",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "60px",
      weight: "600",
      lineHeight: "64px (1.07)",
      tracking: "-1.2px (-0.02em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1.07; letter-spacing: -0.02em; color: #1B1C1E;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Poppins",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "600",
      lineHeight: "45px (1.13)",
      tracking: "-0.8px (-0.02em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 40px; font-weight: 600; line-height: 1.13; letter-spacing: -0.02em; color: #1B1C1E;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Poppins",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #575653;'
    },
    {
      level: "Policy & Latency",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "20px (1.54)",
      tracking: "0.02em",
      cssSnippet:
        'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.54; color: #1B1C1E;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑圆角主按钮（Book a demo）",
      targetEn: "Deep Charcoal 8px Primary CTA",
      radius: "8px",
      border: "1px solid #1B1C1E",
      shadow: "none",
      extra: "height: 48px · padding: 0 24px",
      cssSnippet:
        "height: 48px; padding: 0 24px; border-radius: 8px; background: #1B1C1E; border: 1px solid #1B1C1E; color: #FFFFFF; font-size: 16px; font-weight: 500;"
    },
    {
      targetZh: "定价套餐琥珀黄胶囊按钮（Build your plan →）",
      targetEn: "Amber Tier Pill CTA",
      radius: "999px",
      border: "1px solid #FFC11E",
      shadow: "none",
      extra: "height: 44px · dark #1B1C1E ink",
      cssSnippet:
        "height: 44px; padding: 0 22px; border-radius: 999px; background: #FFC11E; border: 1px solid #FFC11E; color: #1B1C1E; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "暖石细框场景与架构白卡片",
      targetEn: "Warm Stone Hairline Bento Card",
      radius: "16px",
      border: "1px solid #DDDCD9",
      shadow: "none",
      extra: "background: #FFFFFF · clean flat elevation",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #DDDCD9; border-radius: 16px; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭黑主按钮（Book a demo / Get a demo）",
      targetEn: "Charcoal 8px Primary CTA",
      restBg: "#1B1C1E",
      restBorder: "#1B1C1E",
      restColor: "#FFFFFF",
      hoverBg: "#323438",
      hoverBorder: "#323438",
      hoverColor: "#FFFFFF",
      transition: "background-color 200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".cerbos-btn-dark { background: #1B1C1E; color: #FFFFFF; border-radius: 8px; transition: background-color 200ms cubic-bezier(0.4,0,0.2,1); }\n.cerbos-btn-dark:hover { background: #323438; }"
    },
    {
      targetZh: "暖石细框白底次按钮（Try Cerbos）",
      targetEn: "Warm-Bordered White Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#DDDCD9",
      restColor: "#1B1C1E",
      hoverBg: "#F7F7F7",
      hoverBorder: "#C5C3BE",
      hoverColor: "#000000",
      transition: "all 200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".cerbos-btn-outline { background: #FFFFFF; border: 1px solid #DDDCD9; color: #1B1C1E; border-radius: 8px; transition: all 200ms ease; }\n.cerbos-btn-outline:hover { background: #F7F7F7; border-color: #C5C3BE; }"
    },
    {
      targetZh: "场景辐射环白底胶囊卡（AI agent guardrails）",
      targetEn: "Use-Case Hub Card Trigger",
      restBg: "#FFFFFF",
      restBorder: "#DDDCD9",
      restColor: "#1B1C1E",
      hoverBg: "#FFFDF7",
      hoverBorder: "#FFC11E",
      hoverColor: "#000000",
      transition: "border-color 150ms ease, background-color 150ms ease",
      cssSnippet:
        ".cerbos-usecase-card { background: #FFFFFF; border: 1px solid #DDDCD9; border-radius: 16px; transition: all 150ms ease; }\n.cerbos-usecase-card:hover { background: #FFFDF7; border-color: #FFC11E; }"
    }
  ]
};
