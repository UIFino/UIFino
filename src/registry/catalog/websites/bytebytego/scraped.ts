import type { CatalogScrapedData } from "@/core/design-md";

export const bytebytegoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://bytebytego.com/",
      desktopImg: "/catalog/bytebytego/pages/home-desktop.webp",
      mobileImg: "/catalog/bytebytego/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "翠绿导航与公告条",
          nameEn: "Emerald Header Bar",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面含顶部活动公告条共 112px（移动 104px），翠绿底板搭载白标与纯黑登录胶囊。",
          noteEn: "112px desktop / 104px mobile emerald masthead integrating promo strip, logo, and login pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.53 },
            mobile: { topPct: 0, heightPct: 1.19 }
          }
        },
        {
          index: "02",
          nameZh: "面试备考主视觉",
          nameEn: "Emerald Hero Stage",
          layoutZh: "双栏图文带",
          layoutEn: "Split Hero",
          noteZh: "翠绿全幅背景展示 40px 粗体宣言与精选架构图解拼贴预览。",
          noteEn: "Full-bleed emerald banner pairing bold headline copy with crisp architecture diagram previews.",
          bounds: {
            desktop: { topPct: 1.53, heightPct: 9.14 },
            mobile: { topPct: 1.19, heightPct: 7.62 }
          }
        },
        {
          index: "03",
          nameZh: "五百万读者信任带",
          nameEn: "Learner Trust Strip",
          layoutZh: "居中数据带",
          layoutEn: "Trust Strip",
          noteZh: "简明突出全球超 500 万开发者订阅量级与大厂读者背书。",
          noteEn: "Compact band spotlighting over 5 million engineering readers across top tech teams.",
          bounds: {
            desktop: { topPct: 10.67, heightPct: 3.66 },
            mobile: { topPct: 8.81, heightPct: 4.16 }
          }
        },
        {
          index: "04",
          nameZh: "畅销书与作者背书",
          nameEn: "Bestselling Books",
          layoutZh: "图文推荐区",
          layoutEn: "Book Showcase",
          noteZh: "呈现 Amazon 畅销系统设计系列图书封面与读者评价数据。",
          noteEn: "Visual shelf displaying bestselling system design books alongside authoritative reader counts.",
          bounds: {
            desktop: { topPct: 14.33, heightPct: 14.38 },
            mobile: { topPct: 12.97, heightPct: 7.03 }
          }
        },
        {
          index: "05",
          nameZh: "全栈图解课程合集",
          nameEn: "All-In-One Bundle",
          layoutZh: "多列课程卡",
          layoutEn: "Bundle Grid",
          noteZh: "翠绿卡片矩阵打包系统设计、OOD、机器学习与编码模式可视化课程。",
          noteEn: "Structured curriculum grid uniting system design, OOD, ML, and coding interview tracks.",
          bounds: {
            desktop: { topPct: 28.71, heightPct: 12.94 },
            mobile: { topPct: 20.0, heightPct: 33.31 }
          }
        },
        {
          index: "06",
          nameZh: "大厂工程师导师阵营",
          nameEn: "Author Roster Grid",
          layoutZh: "彩色导师卡",
          layoutEn: "Author Cards",
          noteZh: "多色块卡片介绍来自一线科技企业的资深技术作者团队。",
          noteEn: "Warm color-coded profile cards showcasing senior engineering authors and practitioners.",
          bounds: {
            desktop: { topPct: 41.65, heightPct: 12.6 },
            mobile: { topPct: 53.31, heightPct: 10.46 }
          }
        },
        {
          index: "07",
          nameZh: "上岸案例与问答区",
          nameEn: "Success & FAQ Band",
          layoutZh: "案例加问答",
          layoutEn: "Proof + FAQ",
          noteZh: "展示真实求职成功故事、公司徽标墙与简洁常见问题手风琴。",
          noteEn: "Offer stories and company badges transitioning cleanly into common learning FAQs.",
          bounds: {
            desktop: { topPct: 54.25, heightPct: 39.75 },
            mobile: { topPct: 63.77, heightPct: 29.23 }
          }
        },
        {
          index: "08",
          nameZh: "深灰多列导航页脚",
          nameEn: "Dark Directory Footer",
          layoutZh: "深色多列尾",
          layoutEn: "Dark Footer",
          noteZh: "沉稳 #404040 深灰底色整合指南、课程、社群与合作入口。",
          noteEn: "Calm #404040 footer organizing visual guides, newsletters, and partner links.",
          bounds: {
            desktop: { topPct: 94.0, heightPct: 6.0 },
            mobile: { topPct: 93.0, heightPct: 7.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "图解指南",
      titleEn: "Guides",
      path: "/guides",
      url: "https://bytebytego.com/guides",
      desktopImg: "/catalog/bytebytego/pages/docs-desktop.webp",
      mobileImg: "/catalog/bytebytego/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Header Bar",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面含公告条 112px（移动 104px），与首页视觉统一。",
          noteEn: "Shared emerald header bar anchoring the visual engineering guide directory.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.31 },
            mobile: { topPct: 0, heightPct: 1.52 }
          }
        },
        {
          index: "02",
          nameZh: "工程图解专题网格",
          nameEn: "Visual Guides Grid",
          layoutZh: "三列图解网",
          layoutEn: "Guide Matrix",
          noteZh: "分类陈列 API、数据库、AI、分布式、云原生与安全高密度图解卡片。",
          noteEn: "Categorized grid presenting API, database, AI, distributed systems, and security cheat sheets.",
          bounds: {
            desktop: { topPct: 3.31, heightPct: 87.2 },
            mobile: { topPct: 1.52, heightPct: 88.39 }
          }
        },
        {
          index: "03",
          nameZh: "深灰多列页脚",
          nameEn: "Dark Directory Footer",
          layoutZh: "深色多列尾",
          layoutEn: "Dark Footer",
          noteZh: "清晰呈现合作、条款与订阅渠道。",
          noteEn: "Structured dark footer providing quick access to resources and partner contacts.",
          bounds: {
            desktop: { topPct: 90.51, heightPct: 9.49 },
            mobile: { topPct: 89.91, heightPct: 10.09 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bytebytego-sec-01",
      index: "01",
      nameZh: "翠绿导航与公告条",
      nameEn: "Emerald Header Bar",
      selector: "<header>",
      bbox: "1440 × 112px (y: 0px)",
      img: "/catalog/bytebytego/sections/01-header.webp",
      noteZh: "含公告横条共 112px，纯黑胶囊按钮醒目利落。",
      noteEn: "112px emerald header integrating promo strip, logo mark, and black login pill."
    },
    {
      id: "bytebytego-sec-02",
      index: "02",
      nameZh: "翠绿主视觉与图解",
      nameEn: "Emerald Hero Banner",
      selector: "<div>",
      bbox: "1440 × 669px (y: 112px)",
      img: "/catalog/bytebytego/sections/02-div.webp",
      noteZh: "明快绿底直白传递系统设计进阶核心卖点。",
      noteEn: "High-energy emerald hero framing system design mastery with crisp diagram previews."
    },
    {
      id: "bytebytego-sec-03",
      index: "03",
      nameZh: "五百万读者信任条",
      nameEn: "Reader Trust Strip",
      selector: "<div>",
      bbox: "1440 × 268px (y: 781px)",
      img: "/catalog/bytebytego/sections/03-div.webp",
      noteZh: "白底居中强化订阅体量与行业认可度。",
      noteEn: "Focused social-proof strip emphasizing 5M+ global software engineer learners."
    },
    {
      id: "bytebytego-sec-04",
      index: "04",
      nameZh: "畅销系统设计图书",
      nameEn: "Bestselling Books Band",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1049px)",
      img: "/catalog/bytebytego/sections/04-div.webp",
      noteZh: "实体图书封面与数字内容形成权威背书。",
      noteEn: "Editorial shelf showcasing bestselling technical print volumes and reviews."
    },
    {
      id: "bytebytego-sec-05",
      index: "05",
      nameZh: "全栈图解课程合集",
      nameEn: "Interview Prep Bundle",
      selector: "<div>",
      bbox: "1440 × 840px (y: 2101px)",
      img: "/catalog/bytebytego/sections/05-div.webp",
      noteZh: "高密度可视化绿白课程卡片一目了然。",
      noteEn: "Clean emerald-and-white bundle showcase organizing multi-topic engineering tracks."
    },
    {
      id: "bytebytego-sec-06",
      index: "06",
      nameZh: "一线工程师作者墙",
      nameEn: "Engineering Authors",
      selector: "<div>",
      bbox: "1440 × 840px (y: 3048px)",
      img: "/catalog/bytebytego/sections/06-div.webp",
      noteZh: "暖色与绿灰卡片矩阵凸显专业作者履历。",
      noteEn: "Vibrant profile cards profiling experienced software engineers and authors."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bg-white",
      hex: "#FFFFFF",
      share: "58.3%"
    },
    {
      roleZh: "浅灰交替带",
      roleEn: "Soft Grey Surface",
      cssVar: "--bg-muted",
      hex: "#F4F4F4",
      share: "22.4%"
    },
    {
      roleZh: "品牌翠绿主色",
      roleEn: "Brand Emerald Hero",
      cssVar: "--accent-emerald",
      hex: "#149F76",
      share: "8.6%"
    },
    {
      roleZh: "深灰页脚底色",
      roleEn: "Dark Footer Grey",
      cssVar: "--bg-footer",
      hex: "#404040",
      share: "6.8%"
    },
    {
      roleZh: "荧光薄荷高光",
      roleEn: "Mint Highlight",
      cssVar: "--accent-mint",
      hex: "#35DDAC",
      share: "text"
    },
    {
      roleZh: "细线边框灰",
      roleEn: "Hairline Border",
      cssVar: "--border-grey",
      hex: "#D4D4D4",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "40px",
      weight: "700",
      lineHeight: "50px",
      tracking: "-0.02em",
      cssSnippet: "font: 700 40px/1.25 'Inter', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "30px",
      weight: "700",
      lineHeight: "38px",
      tracking: "-0.015em",
      cssSnippet: "font: 700 30px/1.27 'Inter', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "0em",
      cssSnippet: "font: 400 16px/1.5 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "-apple-system",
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
      targetZh: "纯黑胶囊登录键",
      targetEn: "Black Pill CTA",
      radius: "9999px",
      border: "0px none",
      shadow: "0 2px 0 rgba(0, 0, 0, 0.02)",
      extra: "height: 40px; padding: 0 20px",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 9999px; background: #000000; color: #FFFFFF;"
    },
    {
      targetZh: "图解知识白卡",
      targetEn: "Visual Guide Card",
      radius: "12px",
      border: "1px solid #D4D4D4",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #D4D4D4; border-radius: 12px;"
    },
    {
      targetZh: "翠绿导航顶栏",
      targetEn: "Emerald Navbar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 64px",
      cssSnippet: "height: 64px; background: #149F76; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "图解专题卡片",
      targetEn: "Guide Topic Card",
      restBg: "#FFFFFF",
      restBorder: "1px solid #D4D4D4",
      restColor: "#000000",
      hoverBg: "#F6F6F6",
      hoverBorder: "1px solid #0D7A5B",
      hoverColor: "#000000",
      transition: "all 0.2s ease",
      cssSnippet: ".guide-card:hover { background: #F6F6F6; border-color: #0D7A5B; }"
    },
    {
      targetZh: "纯黑胶囊按钮",
      targetEn: "Login Pill Button",
      restBg: "#000000",
      restBorder: "0px none",
      restColor: "#FFFFFF",
      hoverBg: "#1F1F1F",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.2s ease",
      cssSnippet: ".btn-pill:hover { background: #1F1F1F; }"
    }
  ]
};
