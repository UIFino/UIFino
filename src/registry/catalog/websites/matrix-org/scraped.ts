import type { CatalogScrapedData } from "@/core/design-md";

export const matrixOrgScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://matrix.org/",
      desktopImg: "/catalog/matrix-org/pages/home-desktop.webp",
      mobileImg: "/catalog/matrix-org/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑协议导航栏",
          nameEn: "Black Top Header",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "双端均高 95px，纯黑底板承载白色 `[matrix]` 标志、精简文档菜单与白色开始按钮。",
          noteEn: "95px pure-black bar holding the white [matrix] wordmark, docs links, and pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.49 },
            mobile: { topPct: 0, heightPct: 1.21 }
          }
        },
        {
          index: "02",
          nameZh: "星轨地平线主视觉",
          nameEn: "Horizon Hero Band",
          layoutZh: "居中黑底区",
          layoutEn: "Dark Hero",
          noteZh: "纯黑画幅底部点缀极简弧光地平线，居中呈现开放安全通讯核心宣言。",
          noteEn: "Pure black stage accented by a crisp horizon arc framing Matrix's core protocol claim.",
          bounds: {
            desktop: { topPct: 1.49, heightPct: 11.51 },
            mobile: { topPct: 1.21, heightPct: 10.79 }
          }
        },
        {
          index: "03",
          nameZh: "黑白交替能力带",
          nameEn: "Alternating Features",
          layoutZh: "交替图文带",
          layoutEn: "B&W Zigzag",
          noteZh: "纯白与纯黑区块交错展现亲友群聊、安全社区与开发者生态应用截图。",
          noteEn: "Stark alternating white and black bands presenting chat, communities, and app ecosystems.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 37.0 },
            mobile: { topPct: 12.0, heightPct: 33.0 }
          }
        },
        {
          index: "04",
          nameZh: "周报与博客动态流",
          nameEn: "This Week & Blog",
          layoutZh: "深色列表区",
          layoutEn: "Blog Stream",
          noteZh: "汇总 Matrix 每周进展与最新协议研发文章摘要。",
          noteEn: "Focused editorial feed sharing weekly ecosystem digests and protocol announcements.",
          bounds: {
            desktop: { topPct: 50.0, heightPct: 17.0 },
            mobile: { topPct: 45.0, heightPct: 20.0 }
          }
        },
        {
          index: "05",
          nameZh: "基金会成员与星轨图",
          nameEn: "Members & Build Band",
          layoutZh: "白卡加星轨",
          layoutEn: "Members + Art",
          noteZh: "白底白金成员徽标衔接纯黑节点星轨网络图与开发者构建入口。",
          noteEn: "Platinum foundation sponsor cards transitioning into a dark node-graph developer callout.",
          bounds: {
            desktop: { topPct: 67.0, heightPct: 26.91 },
            mobile: { topPct: 65.0, heightPct: 25.0 }
          }
        },
        {
          index: "06",
          nameZh: "纯黑基金会页脚",
          nameEn: "Black Foundation Foot",
          layoutZh: "深色居中尾",
          layoutEn: "Dark Footer",
          noteZh: "简洁居中版权、基金会政策、社交入口与多列导航链接。",
          noteEn: "Minimal pure-black footer collecting governance policies, community links, and socials.",
          bounds: {
            desktop: { topPct: 93.91, heightPct: 6.09 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://matrix.org/docs/",
      desktopImg: "/catalog/matrix-org/pages/docs-desktop.webp",
      mobileImg: "/catalog/matrix-org/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑顶部导航栏",
          nameEn: "Black Top Header",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "双端高 95px，保持与官网主站一致。",
          noteEn: "Shared 95px pure-black header linking seamlessly across protocol documentation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.73 },
            mobile: { topPct: 0, heightPct: 1.87 }
          }
        },
        {
          index: "02",
          nameZh: "文档侧栏与正文区",
          nameEn: "Docs Rail & Prose",
          layoutZh: "双栏文档页",
          layoutEn: "Sidebar Docs",
          noteZh: "左侧清晰分级目录配合右侧白底即时通讯入门教程与客户端截图。",
          noteEn: "Structured left-hand syllabus paired with crisp white prose and onboarding screenshots.",
          bounds: {
            desktop: { topPct: 2.73, heightPct: 86.16 },
            mobile: { topPct: 1.87, heightPct: 82.73 }
          }
        },
        {
          index: "03",
          nameZh: "纯黑全局页脚",
          nameEn: "Global Black Footer",
          layoutZh: "深色居中尾",
          layoutEn: "Dark Footer",
          noteZh: "精简列出协议规范、行为准则与社区支持渠道。",
          noteEn: "Consistent dark footer closing the documentation overview cleanly.",
          bounds: {
            desktop: { topPct: 88.89, heightPct: 11.11 },
            mobile: { topPct: 84.6, heightPct: 15.4 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "matrix-org-sec-01",
      index: "01",
      nameZh: "纯黑协议导航栏",
      nameEn: "Black Top Header",
      selector: "<header>",
      bbox: "1440 × 95px (y: 0px)",
      img: "/catalog/matrix-org/sections/01-header.webp",
      noteZh: "高 95px 纯黑极简导航与方括号标志醒目利落。",
      noteEn: "95px stark black header showcasing the iconic bracketed Matrix identity."
    },
    {
      id: "matrix-org-sec-02",
      index: "02",
      nameZh: "星轨地平线首屏",
      nameEn: "Horizon Hero Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 95px)",
      img: "/catalog/matrix-org/sections/02-div.webp",
      noteZh: "纯黑底搭配弧形地平线高光传达全球开放互联愿景。",
      noteEn: "Minimal pure-black horizon arc framing Matrix's core secure communications mission."
    },
    {
      id: "matrix-org-sec-03",
      index: "03",
      nameZh: "黑白交替功能区",
      nameEn: "Monochrome Feature Split",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1050px)",
      img: "/catalog/matrix-org/sections/04-features-split.webp",
      noteZh: "纯白与纯黑区块利落切换，突出真实客户端画面。",
      noteEn: "High-contrast black-and-white feature blocks foregrounding real client interfaces."
    },
    {
      id: "matrix-org-sec-04",
      index: "04",
      nameZh: "琥珀星轨构建带",
      nameEn: "Constellation Build Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4900px)",
      img: "/catalog/matrix-org/sections/05-constellation.webp",
      noteZh: "纯黑背景上细线与微黄节点构成联邦拓扑视觉隐喻。",
      noteEn: "Minimal node constellation accented with restrained #FFCB00 over stark black."
    },
    {
      id: "matrix-org-sec-05",
      index: "05",
      nameZh: "纯黑基金会页脚",
      nameEn: "Black Foundation Footer",
      selector: "<footer>",
      bbox: "1440 × 387px (y: 5972px)",
      img: "/catalog/matrix-org/sections/03-footer.webp",
      noteZh: "克制干净的底部版权与开放基金会导航列。",
      noteEn: "Restrained dark footer linking specs, governance, and open community resources."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑主背景",
      roleEn: "Pure Black Canvas",
      cssVar: "--bg-black",
      hex: "#000000",
      share: "45.6%"
    },
    {
      roleZh: "纯白内容底",
      roleEn: "Pure White Canvas",
      cssVar: "--bg-white",
      hex: "#FFFFFF",
      share: "39.8%"
    },
    {
      roleZh: "浅灰次级面",
      roleEn: "Soft Grey Surface",
      cssVar: "--bg-soft",
      hex: "#F8F8F8",
      share: "7.1%"
    },
    {
      roleZh: "琥珀星轨点",
      roleEn: "Node Gold Accent",
      cssVar: "--accent-gold",
      hex: "#FFCB00",
      share: "0.5%"
    },
    {
      roleZh: "文档链接蓝",
      roleEn: "Docs Link Cyan",
      cssVar: "--link-cyan",
      hex: "#0098D4",
      share: "text"
    },
    {
      roleZh: "细线边框灰",
      roleEn: "Hairline Grey",
      cssVar: "--border-grey",
      hex: "#D2D2D2",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Helvetica Neue",
      freeAlternative: "Inter",
      size: "40px",
      weight: "700",
      lineHeight: "52px",
      tracking: "-0.02em",
      cssSnippet: "font: 700 40px/1.3 'Inter', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Helvetica Neue",
      freeAlternative: "Inter",
      size: "28px",
      weight: "700",
      lineHeight: "36px",
      tracking: "-0.015em",
      cssSnippet: "font: 700 28px/36px 'Inter', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Helvetica Neue",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px",
      tracking: "0em",
      cssSnippet: "font: 400 16px/28px 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Helvetica Neue",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px",
      tracking: "0em",
      cssSnippet: "font: 500 13px/18px 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "胶囊主行动按钮",
      targetEn: "Pill Action Button",
      radius: "9999px",
      border: "2px solid #000000",
      shadow: "none",
      extra: "height: 57px; padding: 0 36px",
      cssSnippet: "height: 57px; padding: 0 36px; border-radius: 9999px; background: #000000; color: #FFFFFF;"
    },
    {
      targetZh: "顶栏纯黑导航",
      targetEn: "Black Top Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 95px",
      cssSnippet: "height: 95px; background: #000000; color: #FFFFFF;"
    },
    {
      targetZh: "基金会成员卡片",
      targetEn: "Sponsor Badge Frame",
      radius: "6px",
      border: "1px solid #D2D2D2",
      shadow: "none",
      extra: "background: #F8F8F8",
      cssSnippet: "border: 1px solid #D2D2D2; border-radius: 6px; background: #F8F8F8;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑胶囊按钮",
      targetEn: "Primary Pill Button",
      restBg: "#000000",
      restBorder: "2px solid #000000",
      restColor: "#FFFFFF",
      hoverBg: "#FFFFFF",
      hoverBorder: "2px solid #000000",
      hoverColor: "#000000",
      transition: "all 0.2s ease",
      cssSnippet: ".pill-btn:hover { background: #FFFFFF; color: #000000; }"
    },
    {
      targetZh: "文档正文链接",
      targetEn: "Docs Hyperlink",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#006E9C",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#004C6D",
      transition: "color 0.15s ease",
      cssSnippet: "article a:hover { color: #004C6D; text-decoration: underline; }"
    }
  ]
};
