import type { CatalogScrapedData } from "@/core/design-md";

export const elementIoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1180px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://element.io/",
      desktopImg: "/catalog/element-io/pages/home-desktop.jpg",
      mobileImg: "/catalog/element-io/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭顶部导航栏",
          nameEn: "Dark Top Header",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面高 76px（移动 64px），左侧翡翠圆形徽标，居中产品与解决方案，右侧联系按钮。",
          noteEn: "76px desktop / 64px mobile bar uniting the emerald mark, enterprise menus, and CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.77 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "主权通讯主视觉",
          nameEn: "Sovereign Hero Band",
          layoutZh: "深色图文带",
          layoutEn: "Dark Hero",
          noteZh: "56px 紧排标题配联邦节点连线插画，清晰突出互通性与数字主权核心定位。",
          noteEn: "Tight 56px headline framed beside crisp node-graph art highlighting interoperable sovereignty.",
          bounds: {
            desktop: { topPct: 0.77, heightPct: 10.23 },
            mobile: { topPct: 0.46, heightPct: 7.54 }
          }
        },
        {
          index: "03",
          nameZh: "政企背书与隔离协作",
          nameEn: "Trust & Isolation",
          layoutZh: "徽标加图文",
          layoutEn: "Logos + Split",
          noteZh: "白底陈列安全机构徽标墙与跨部门隔离协作可视化界面。",
          noteEn: "White band displaying trusted public-sector logos above secure isolation product previews.",
          bounds: {
            desktop: { topPct: 11.0, heightPct: 24.0 },
            mobile: { topPct: 8.0, heightPct: 22.0 }
          }
        },
        {
          index: "04",
          nameZh: "跨组织联邦互通图解",
          nameEn: "Federation Showcase",
          layoutZh: "图示加卡片",
          layoutEn: "Diagram Band",
          noteZh: "直观演示不同组织服务器如何在保持独立掌控的前提下无缝加密沟通。",
          noteEn: "Visual federation diagram illustrating independent servers collaborating safely over Matrix.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 23.0 },
            mobile: { topPct: 30.0, heightPct: 25.0 }
          }
        },
        {
          index: "05",
          nameZh: "多端体验与替换方案",
          nameEn: "Clients & Alternatives",
          layoutZh: "双栏图文带",
          layoutEn: "Device Grid",
          noteZh: "展示桌面与手机真机界面，明确对比传统封闭沟通工具的迁移优势。",
          noteEn: "Real laptop and mobile device photography contrasting open Matrix messaging with locked silos.",
          bounds: {
            desktop: { topPct: 58.0, heightPct: 18.0 },
            mobile: { topPct: 55.0, heightPct: 17.0 }
          }
        },
        {
          index: "06",
          nameZh: "Matrix 创始深色带",
          nameEn: "Founders Dark Band",
          layoutZh: "深色叙事带",
          layoutEn: "Dark Story",
          noteZh: "切换回深炭黑背景介绍 Matrix 联合创始人与长期开放协议愿景。",
          noteEn: "Dark #101317 anchor spotlighting Matrix co-founders and open-standard stewardship.",
          bounds: {
            desktop: { topPct: 76.0, heightPct: 13.0 },
            mobile: { topPct: 72.0, heightPct: 14.0 }
          }
        },
        {
          index: "07",
          nameZh: "召唤横幅与页脚",
          nameEn: "CTA & Global Footer",
          layoutZh: "召唤加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "干净翡翠绿行动条收束至多列目录与认证徽章页脚。",
          noteEn: "Crisp closing callout transitioning into a multi-column footer with compliance badges.",
          bounds: {
            desktop: { topPct: 89.0, heightPct: 11.0 },
            mobile: { topPct: 86.0, heightPct: 14.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://element.io/pricing",
      desktopImg: "/catalog/element-io/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/element-io/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面 76px、移动 64px，保持跨页导航连贯一致。",
          noteEn: "Shared navigation bar anchoring Element pricing and licensing tiers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.83 },
            mobile: { topPct: 0, heightPct: 0.45 }
          }
        },
        {
          index: "02",
          nameZh: "定价方案卡片区",
          nameEn: "Pricing Tier Cards",
          layoutZh: "多列套餐卡",
          layoutEn: "Tier Cards",
          noteZh: "清晰对比社区版、专业版与企业级服务器套件定价。",
          noteEn: "Clear comparison across Community, Pro, and Enterprise Server Suite packages.",
          bounds: {
            desktop: { topPct: 0.83, heightPct: 19.17 },
            mobile: { topPct: 0.45, heightPct: 18.55 }
          }
        },
        {
          index: "03",
          nameZh: "全量权益对比矩阵",
          nameEn: "Feature Matrix",
          layoutZh: "全量对比表",
          layoutEn: "Plan Matrix",
          noteZh: "疏朗细线列出加密安全、联邦桥接、SSO 与 SLA 支持明细。",
          noteEn: "Detailed hairline matrix itemizing encryption, bridges, SSO, and support SLAs.",
          bounds: {
            desktop: { topPct: 20.0, heightPct: 68.0 },
            mobile: { topPct: 19.0, heightPct: 67.0 }
          }
        },
        {
          index: "04",
          nameZh: "无障碍与全局页脚",
          nameEn: "Accessibility & Foot",
          layoutZh: "声明加页脚",
          layoutEn: "Note + Footer",
          noteZh: "无障碍承诺卡片自然过渡至标准多列站点页脚。",
          noteEn: "Accessibility statement card closing cleanly into the global directory footer.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 86.0, heightPct: 14.0 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/features",
      url: "https://element.io/features",
      desktopImg: "/catalog/element-io/pages/features-desktop.webp",
      mobileImg: "/catalog/element-io/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面 76px、移动 64px，高亮当前核心特性页。",
          noteEn: "Consistent header linking cleanly back to overview and pricing pages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.79 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "安全特性九宫格",
          nameEn: "Capabilities Grid",
          layoutZh: "三列图标网",
          layoutEn: "3-Col Grid",
          noteZh: "三列清爽图文卡片梳理端到端加密、语音视频、屏幕共享与文件安全。",
          noteEn: "Clean three-column cards organizing E2EE, voice/video calls, and secure sharing.",
          bounds: {
            desktop: { topPct: 1.79, heightPct: 76.21 },
            mobile: { topPct: 0.87, heightPct: 81.13 }
          }
        },
        {
          index: "03",
          nameZh: "认证与全球页脚",
          nameEn: "Badges & Footer",
          layoutZh: "徽标加页脚",
          layoutEn: "Footer Band",
          noteZh: "呈现安全认证标志与完整产品资源导航目录。",
          noteEn: "Security certification marks paired with full footer navigation columns.",
          bounds: {
            desktop: { topPct: 78.0, heightPct: 22.0 },
            mobile: { topPct: 82.0, heightPct: 18.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "element-io-sec-01",
      index: "01",
      nameZh: "深炭主权通讯首屏",
      nameEn: "Dark Sovereign Hero",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/element-io/sections/01-main.webp",
      noteZh: "深炭底衬托紧排大标题与精致联邦节点视觉图形。",
      noteEn: "Deep charcoal hero pairing tight display copy with a minimal federated network illustration."
    },
    {
      id: "element-io-sec-02",
      index: "02",
      nameZh: "组织背书与隔离协作",
      nameEn: "Enterprise Trust Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1000px)",
      img: "/catalog/element-io/sections/02-orgs.webp",
      noteZh: "白底清爽展示安全机构徽标墙与私密协作优势。",
      noteEn: "Crisp white section presenting high-trust institutional adoption and secure room isolation."
    },
    {
      id: "element-io-sec-03",
      index: "03",
      nameZh: "跨组织联邦图解",
      nameEn: "Federation Diagram",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2500px)",
      img: "/catalog/element-io/sections/03-federation.webp",
      noteZh: "极简连线图示阐明独立部署服务器如何安全互联。",
      noteEn: "Clear architectural diagram visualizing encrypted federation across sovereign servers."
    },
    {
      id: "element-io-sec-04",
      index: "04",
      nameZh: "创始团队深色叙事带",
      nameEn: "Matrix Founders Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7200px)",
      img: "/catalog/element-io/sections/04-matrix-dark.webp",
      noteZh: "深炭背景突出 Matrix 协议起源与长期开放承诺。",
      noteEn: "Dark editorial anchor profiling the Matrix co-founders and open-protocol mission."
    },
    {
      id: "element-io-sec-05",
      index: "05",
      nameZh: "行动召唤与页脚",
      nameEn: "Closing CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 9087px)",
      img: "/catalog/element-io/sections/05-footer.webp",
      noteZh: "清爽翡翠绿行动召唤无缝衔接安全认证页脚目录。",
      noteEn: "Clean emerald callout closing into a structured footer lined with security accreditations."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--bg-white",
      hex: "#FFFFFF",
      share: "62.1%"
    },
    {
      roleZh: "深炭首尾带",
      roleEn: "Dark Charcoal Anchor",
      cssVar: "--bg-dark",
      hex: "#101317",
      share: "33.1%"
    },
    {
      roleZh: "暗灰次级面",
      roleEn: "Elevated Dark Surface",
      cssVar: "--bg-dark-card",
      hex: "#181A1F",
      share: "3.7%"
    },
    {
      roleZh: "亮翡翠品牌绿",
      roleEn: "Element Emerald",
      cssVar: "--accent-emerald",
      hex: "#0DBD8B",
      share: "0.5%"
    },
    {
      roleZh: "深翡翠文字绿",
      roleEn: "Accessible Forest Green",
      cssVar: "--accent-forest",
      hex: "#087D5B",
      share: "text"
    },
    {
      roleZh: "浅灰描边色",
      roleEn: "Light Hairline Border",
      cssVar: "--border-light",
      hex: "#E1E6EC",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Extratype eina02",
      freeAlternative: "Inter",
      size: "56px",
      weight: "700",
      lineHeight: "61.6px",
      tracking: "-0.025em",
      cssSnippet: "font: 700 56px/1.1 'Inter', sans-serif; letter-spacing: -0.025em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "InterHosted",
      freeAlternative: "Inter",
      size: "36px",
      weight: "600",
      lineHeight: "44px",
      tracking: "-0.02em",
      cssSnippet: "font: 600 36px/44px 'Inter', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "InterHosted",
      freeAlternative: "Inter",
      size: "18px",
      weight: "600",
      lineHeight: "23.4px",
      tracking: "0em",
      cssSnippet: "font: 600 18px/1.3 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "InterHosted",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "20px",
      tracking: "0.08em",
      cssSnippet: "font: 500 12px/20px 'JetBrains Mono', monospace; letter-spacing: 0.08em;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "翡翠主行动按钮",
      targetEn: "Primary Emerald CTA",
      radius: "8px",
      border: "0px none",
      shadow: "none",
      extra: "height: 44px; padding: 0 22px",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 8px; background: #087D5B; color: #FFFFFF;"
    },
    {
      targetZh: "特性功能白卡",
      targetEn: "Feature White Card",
      radius: "12px",
      border: "1px solid #E1E6EC",
      shadow: "none",
      extra: "background: #F7F9FA",
      cssSnippet: "background: #F7F9FA; border: 1px solid #E1E6EC; border-radius: 12px;"
    },
    {
      targetZh: "设备截图画框",
      targetEn: "Client Mockup Frame",
      radius: "16px",
      border: "1px solid #E1E6EC",
      shadow: "0 16px 32px rgba(16, 19, 23, 0.08)",
      extra: "overflow: hidden",
      cssSnippet: "border-radius: 16px; border: 1px solid #E1E6EC; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主操作翡翠按钮",
      targetEn: "Primary Action Button",
      restBg: "#087D5B",
      restBorder: "0px none",
      restColor: "#FFFFFF",
      hoverBg: "#066348",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s ease",
      cssSnippet: ".btn-primary:hover { background: #066348; }"
    },
    {
      targetZh: "特性卡片容器",
      targetEn: "Feature Card",
      restBg: "#F7F9FA",
      restBorder: "1px solid #E1E6EC",
      restColor: "#1B1D22",
      hoverBg: "#FFFFFF",
      hoverBorder: "1px solid #087D5B",
      hoverColor: "#1B1D22",
      transition: "border-color 0.15s ease, background-color 0.15s ease",
      cssSnippet: ".feature-card:hover { background: #FFFFFF; border-color: #087D5B; }"
    }
  ]
};
