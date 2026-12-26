import type { CatalogScrapedData } from "@/core/design-md";

export const dopplerScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-06",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.doppler.com/",
      desktopImg: "/catalog/doppler/pages/home-desktop.webp",
      mobileImg: "/catalog/doppler/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "紫黑通栏顶栏导航",
          nameEn: "Dark Plum Top Header",
          layoutZh: "三段暗顶栏",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 72px，深紫黑底（#1C1624）配 1px 底分隔线、六项导航、描边 Get Demo 与荧光薄荷绿主按钮。",
          noteEn: "Measured 72px plum-black header (#1C1624) with 1px hairline border, 6 links, outlined demo button, and neon mint CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.11 },
            mobile: { topPct: 0, heightPct: 0.67 }
          }
        },
        {
          index: "02",
          nameZh: "人机密钥首屏与客户墙",
          nameEn: "Hero Workbench & Logos",
          layoutZh: "左文右控制台",
          layoutEn: "Split Hero + UI",
          noteZh: "48px 紧距紫橙渐变点题标题配荧光绿主钮，右侧悬浮深黑项目工作台交互导览，下接 75B+ 客户徽标带。",
          noteEn: "48px split hero with neon mint CTA beside an interactive dark project console preview and 75B+ monthly reads logo strip.",
          bounds: {
            desktop: { topPct: 1.11, heightPct: 11.89 },
            mobile: { topPct: 0.67, heightPct: 8.83 }
          }
        },
        {
          index: "03",
          nameZh: "身份安全三卡与生态集成",
          nameEn: "Identity Cards & Stack Hub",
          layoutZh: "三卡接环图",
          layoutEn: "3 Cards + Hub",
          noteZh: "三枚细框暗紫卡阐述 MCP 集成、免代理计费与 SOC 2 审计，下方以紫色发光同心环串联云与 CI 图标。",
          noteEn: "Three hairline cards detailing MCP integration, user-based pricing, and SOC 2 compliance above a radial stack orbit.",
          bounds: {
            desktop: { topPct: 13, heightPct: 19 },
            mobile: { topPct: 9.5, heightPct: 18 }
          }
        },
        {
          index: "04",
          nameZh: "核心优势五格便当矩阵",
          nameEn: "Why Doppler 5-Card Bento",
          layoutZh: "三加二便当",
          layoutEn: "3+2 Dark Bento",
          noteZh: "上三下二暗紫微缩界面便当盒展示角色权限、ISO 27001 盾牌、智能体域权、环境同步与阅后即焚密钥。",
          noteEn: "3-over-2 dark bento highlighting RBAC, ISO 27001/SOC 2 badges, agent-scoped tokens, secret sync, and self-destructing shares.",
          bounds: {
            desktop: { topPct: 32, heightPct: 20.5 },
            mobile: { topPct: 27.5, heightPct: 24 }
          }
        },
        {
          index: "05",
          nameZh: "客户案例与全球规模指标",
          nameEn: "Customer Stories & Scale",
          layoutZh: "三案例三指标",
          layoutEn: "Stories + Metrics",
          noteZh: "三列客户实证卡（Ada、trAive、Paradox）下接紫光球形背底托起的 76,000+ 组织与 99.99% 可用性数字。",
          noteEn: "Three customer story cards above a glowing violet dome framing 76,000+ orgs, 75B+ reads, and 99.99% uptime metrics.",
          bounds: {
            desktop: { topPct: 52.5, heightPct: 21 },
            mobile: { topPct: 51.5, heightPct: 24.5 }
          }
        },
        {
          index: "06",
          nameZh: "电光紫收口卡与七列页脚",
          nameEn: "Violet CTA Card & Footer",
          layoutZh: "紫卡七列脚",
          layoutEn: "Violet CTA Foot",
          noteZh: "电光紫（#6B13F5）渐变转化卡叠加斜切生态图标阵，底部配亮紫细框包裹的七列全站地图与合规徽章。",
          noteEn: "Vibrant #6B13F5 gradient CTA card above a purple-framed 7-column sitemap footer with operational status and trust seals.",
          bounds: {
            desktop: { topPct: 73.5, heightPct: 26.5 },
            mobile: { topPct: 76, heightPct: 24 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.doppler.com/pricing",
      desktopImg: "/catalog/doppler/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/doppler/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "紫黑通栏顶栏导航",
          nameEn: "Dark Plum Top Header",
          layoutZh: "三段暗顶栏",
          layoutEn: "3-Zone Header",
          noteZh: "实测高度 72px，延续全站深紫黑导航与荧光薄荷绿行动主按钮。",
          noteEn: "Measured 72px plum-black header with neon mint action button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.71 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "透明三档方案卡片",
          nameEn: "3-Tier Pricing Cards",
          layoutZh: "三列紫顶卡",
          layoutEn: "3-Col Tier Cards",
          noteZh: "居中大标“One bill. No surprises.”下排 Developer / Team / Enterprise 三卡，中间推荐卡配亮荧光绿按钮。",
          noteEn: "Centered pricing header over Developer, highlighted Team (neon mint CTA), and Enterprise plan cards.",
          bounds: {
            desktop: { topPct: 0.71, heightPct: 16.79 },
            mobile: { topPct: 0.46, heightPct: 21.04 }
          }
        },
        {
          index: "03",
          nameZh: "安全与工作流对比明细表",
          nameEn: "Detailed Feature Matrix",
          layoutZh: "四列细线表",
          layoutEn: "4-Col Matrix",
          noteZh: "按审计、安全、工作流、访问控制与支持五大分组逐项罗列 50+ 细粒度企业安全能力对照。",
          noteEn: "Exhaustive 50+ row comparison table grouped across Auditability, Security, Workflow, Access Control, and Support.",
          bounds: {
            desktop: { topPct: 17.5, heightPct: 34.5 },
            mobile: { topPct: 21.5, heightPct: 29 }
          }
        },
        {
          index: "04",
          nameZh: "ROI 滑块、扩展包与公益折扣",
          nameEn: "ROI Slider, Add-ons & Grants",
          layoutZh: "算价加四卡",
          layoutEn: "ROI + Add-on Cards",
          noteZh: "交互式工程师人数滑块实时估算年度省本，下接自定义角色扩展卡与开源/教育/非营利四列折扣带。",
          noteEn: "Interactive developer-count ROI calculator followed by role add-on cards and a 4-column OSS/education discount row.",
          bounds: {
            desktop: { topPct: 52, heightPct: 17.5 },
            mobile: { topPct: 50.5, heightPct: 23.5 }
          }
        },
        {
          index: "05",
          nameZh: "计费与安全常见问答",
          nameEn: "Pricing & Security FAQs",
          layoutZh: "单列折叠表",
          layoutEn: "FAQ Accordion",
          noteZh: "十一条极细暗紫横线问答涵盖数据存储、用户计费口径、私有化部署与随停随用规则。",
          noteEn: "Eleven hairline-divided FAQ rows addressing storage security, per-user billing, on-prem deployment, and cancellation.",
          bounds: {
            desktop: { topPct: 69.5, heightPct: 15 },
            mobile: { topPct: 74, heightPct: 10 }
          }
        },
        {
          index: "06",
          nameZh: "电光紫转化卡与七列页脚",
          nameEn: "Violet CTA Card & Footer",
          layoutZh: "紫卡七列脚",
          layoutEn: "Violet CTA Foot",
          noteZh: "全站统一的电光紫转化卡与亮紫边框七列目录页脚。",
          noteEn: "Signature violet CTA banner transitioning into the 7-column purple-bordered footer.",
          bounds: {
            desktop: { topPct: 84.5, heightPct: 15.5 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "doppler-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/doppler/sections/01-header.webp",
      nameZh: "深紫黑三段导航顶栏",
      nameEn: "Plum-Black Top Navigation",
      noteZh: "实测高度 72px，紫白星芒标配六项导航、白框 Get Demo 与高反差荧光薄荷绿主按钮。",
      noteEn: "Measured 72px dark plum navigation pairing the star emblem with an outlined secondary button and neon mint CTA."
    },
    {
      id: "doppler-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 850px (y: 72px)",
      img: "/catalog/doppler/sections/02-hero.webp",
      nameZh: "人机密钥双栏首屏与客户带",
      nameEn: "Split Hero Console & Client Strip",
      noteZh: "左列 48px 主标题叠紫橙强调色与荧光绿按钮，右列展示深黑项目仪表盘交互导览及 75B+ 徽标带。",
      noteEn: "Asymmetric 48px headline and mint CTA alongside an interactive dark project console preview and enterprise logo row."
    },
    {
      id: "doppler-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 600px (y: 980px)",
      img: "/catalog/doppler/sections/03-identity-cards.webp",
      nameZh: "全身份密钥三卡矩阵",
      nameEn: "Built for Every Identity Trio",
      noteZh: "淡紫主标下并排三列圆角细框暗卡，清晰阐释原生 AI MCP 接入、免代理计费与默认合规审计。",
      noteEn: "Lavender heading over three crisp dark cards detailing native AI MCP access, user-based pricing, and audit readiness."
    },
    {
      id: "doppler-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 670px (y: 2120px)",
      img: "/catalog/doppler/sections/04-bento-grid.webp",
      nameZh: "微缩界面三格安全便当盒",
      nameEn: "Why Companies Choose Doppler",
      noteZh: "主标下以深炭紫暗卡呈现角色权限表、ISO 27001 / SOC 2 认证盾牌与智能体细粒度作用域面板。",
      noteEn: "Full-heading three-card bento showcasing RBAC tables, ISO 27001 / SOC 2 compliance seals, and agent permission trees."
    },
    {
      id: "doppler-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4820px)",
      img: "/catalog/doppler/sections/05-cta-banner.webp",
      nameZh: "电光紫渐变智能体收口横幅",
      nameEn: "Electric Violet Agentic CTA Card",
      noteZh: "高饱和电光紫（#6B13F5）圆角大卡配斜角玻璃生态图标阵与荧光绿 Get Demo 行动按钮。",
      noteEn: "Electric violet (#6B13F5) gradient CTA frame paired with a tilted frosted integration matrix and mint action button."
    },
    {
      id: "doppler-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 784px (y: 5715px)",
      img: "/catalog/doppler/sections/06-footer.webp",
      nameZh: "紫框七列地图与实时状态页脚",
      nameEn: "Purple-Framed 7-Col Status Footer",
      noteZh: "亮紫厚边包裹深紫黑七列站点地图，右上置绿色实时系统状态指示，右下排列四枚安全合规盾牌。",
      noteEn: "Distinctive violet-framed dark footer uniting 7 sitemap columns, live system status indicator, and 4 trust badges."
    }
  ],
  measuredColors: [
    { roleZh: "深紫黑主画布", roleEn: "Deep Plum Canvas", cssVar: "--brand-canvas", hex: "#1C1624", share: "61.8%" },
    { roleZh: "电光紫品牌主色", roleEn: "Electric Violet Brand", cssVar: "--brand-violet", hex: "#6B13F5", share: "18.6%" },
    { roleZh: "薰衣草紫亮文字", roleEn: "Lavender Highlight", cssVar: "--brand-lavender", hex: "#B997FF", share: "11.4%" },
    { roleZh: "暖象牙主文字色", roleEn: "Warm Ivory Primary Ink", cssVar: "--brand-ink", hex: "#F1F0EC", share: "4.6%" },
    { roleZh: "暖灰紫次级文字", roleEn: "Warm Muted Ink", cssVar: "--brand-muted", hex: "#D0C9C4", share: "2.4%" },
    { roleZh: "荧光薄荷主按钮", roleEn: "Neon Mint CTA Accent", cssVar: "--brand-accent", hex: "#00F575", share: "1.2%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Doppler Repro",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "450",
      lineHeight: "57.6px (1.20)",
      tracking: "-0.96px",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 48px; font-weight: 500; line-height: 1.2; letter-spacing: -0.02em; color: #F1F0EC;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Doppler Repro",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "450",
      lineHeight: "38.4px (1.20)",
      tracking: "-0.64px",
      cssSnippet: 'font-family: "Plus Jakarta Sans", sans-serif; font-size: 32px; font-weight: 500; line-height: 1.2; letter-spacing: -0.02em; color: #F1F0EC;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Doppler Repro",
      freeAlternative: "Inter",
      size: "24px",
      weight: "700",
      lineHeight: "33.6px (1.40)",
      tracking: "-0.24px",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 24px; font-weight: 700; line-height: 1.4; letter-spacing: -0.01em; color: #F1F0EC;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Doppler Repro",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "25.2px (1.40)",
      tracking: "-0.18px",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.4; letter-spacing: -0.01em; color: #D0C9C4;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "荧光薄荷绿高对比主钮（Start for Free）",
      targetEn: "Neon Mint Primary CTA Button",
      radius: "12px",
      border: "0px solid transparent",
      shadow: "none",
      extra: "height: 36px · padding: 0 14px · bg: #00F575 · ink: #1C1624",
      cssSnippet: "height: 36px; padding: 0 14px; border-radius: 12px; background: #00F575; color: #1C1624; font-weight: 600;"
    },
    {
      targetZh: "暗紫细框能力卡片",
      targetEn: "Dark Plum Hairline Bento Card",
      radius: "16px",
      border: "1px solid rgba(255, 255, 255, 0.10)",
      shadow: "none",
      extra: "bg: #251E30 · subtle inner contrast",
      cssSnippet: "border-radius: 16px; background: #251E30; border: 1px solid rgba(255, 255, 255, 0.10);"
    },
    {
      targetZh: "顶栏暖象牙细描边按钮（Get Demo）",
      targetEn: "Header Ivory Outlined Button",
      radius: "12px",
      border: "1px solid #F1F0EC",
      shadow: "none",
      extra: "height: 32px · padding: 0 12px · bg: transparent",
      cssSnippet: "height: 32px; padding: 0 12px; border-radius: 12px; background: transparent; border: 1px solid #F1F0EC; color: #F1F0EC;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "荧光薄荷绿主按钮",
      targetEn: "Neon Mint Primary Button",
      restBg: "#00F575",
      restBorder: "transparent",
      restColor: "#1C1624",
      hoverBg: "#2BFF90",
      hoverBorder: "transparent",
      hoverColor: "#1C1624",
      transition: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".doppler-mint-cta { background: #00F575; color: #1C1624; border-radius: 12px; transition: background-color 300ms cubic-bezier(0.4, 0, 0.2, 1); }\n.doppler-mint-cta:hover { background: #2BFF90; }"
    },
    {
      targetZh: "象牙白描边演示按钮",
      targetEn: "Ivory Outlined Demo Button",
      restBg: "transparent",
      restBorder: "#F1F0EC",
      restColor: "#F1F0EC",
      hoverBg: "#2E253B",
      hoverBorder: "#B997FF",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".doppler-outline-btn { background: transparent; border: 1px solid #F1F0EC; color: #F1F0EC; border-radius: 12px; transition: all 300ms ease; }\n.doppler-outline-btn:hover { background: #2E253B; border-color: #B997FF; }"
    }
  ]
};
