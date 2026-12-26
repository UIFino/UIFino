import type { CatalogScrapedData } from "@/core/design-md";

export const ramotionScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1312px",
  pages: [
    {
      id: "home",
      titleZh: "官网首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.ramotion.com/",
      desktopImg: "/catalog/ramotion/pages/home-desktop.webp",
      mobileImg: "/catalog/ramotion/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白单行顶栏",
          nameEn: "Minimal Studio Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 82px（移动 71px），#FAFAFA 浅灰白底左置 Ramotion 字标，右配 20px 圆角深墨 Contact 胶囊。",
          noteEn: "82px desktop (71px mobile) #FAFAFA top bar pairing the geometric Ramotion wordmark left with a rounded #262626 contact pill right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.14 },
            mobile: { topPct: 0, heightPct: 0.71 }
          }
        },
        {
          index: "02",
          nameZh: "92px 粗体巨标与客户徽标墙",
          nameEn: "Display Hero & Client Logos",
          layoutZh: "巨标加徽标",
          layoutEn: "Hero + Logos",
          noteZh: "92px Graphik 紧凑大标下方陈列漂浮交互 UI 部件与 Netflix、Mozilla、Adobe 等科技巨头单色合作墙。",
          noteEn: "Tightly tracked 92px Graphik display headline above floating UI widgets and a monochrome enterprise client grid.",
          bounds: {
            desktop: { topPct: 1.14, heightPct: 26.86 },
            mobile: { topPct: 0.71, heightPct: 16.29 }
          }
        },
        {
          index: "03",
          nameZh: "大幅品牌与产品案例展廊",
          nameEn: "Product & Brand Case Studies",
          layoutZh: "不对称双栏",
          layoutEn: "Asymmetric Grid",
          noteZh: "清爽留白网格托起 Mozilla、Oppo、Ninox、Tile 等高质感案例主图与简短角色说明。",
          noteEn: "Airy two-column showcase framing vivid Firefox, Oppo, and enterprise SaaS case studies with minimal captions.",
          bounds: {
            desktop: { topPct: 28.0, heightPct: 37.0 },
            mobile: { topPct: 17.0, heightPct: 38.0 }
          }
        },
        {
          index: "04",
          nameZh: "服务能力引言与多栏页脚",
          nameEn: "Services, Quotes & Footer",
          layoutZh: "服务加页脚",
          layoutEn: "Quotes + Footer",
          noteZh: "收束于品牌与产品交叉点宣言、高管实名引言以及极简细线订阅页脚。",
          noteEn: "Concludes with a crisp intersection manifesto, executive testimonials, and a hairline newsletter sitemap footer.",
          bounds: {
            desktop: { topPct: 65.0, heightPct: 35.0 },
            mobile: { topPct: 55.0, heightPct: 45.0 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "产品设计",
      titleEn: "Product",
      path: "/product/",
      url: "https://www.ramotion.com/product/",
      desktopImg: "/catalog/ramotion/pages/features-desktop.webp",
      mobileImg: "/catalog/ramotion/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简顶栏导航",
          nameEn: "Shared Studio Navbar",
          layoutZh: "单行导航栏",
          layoutEn: "Top Navbar",
          noteZh: "复用首页 82px（移动 71px）清爽单行导航栏。",
          noteEn: "Consistent 82px desktop (71px mobile) minimalist navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.35 },
            mobile: { topPct: 0, heightPct: 0.84 }
          }
        },
        {
          index: "02",
          nameZh: "可扩展产品设计专题与案例",
          nameEn: "Scalable Product Case Flow",
          layoutZh: "大图加细纲",
          layoutEn: "Editorial Flow",
          noteZh: "以大字号专题标头引领 Salesforce、Turo、NBCUniversal 等深度 UI/UX 设计实践与底部页脚。",
          noteEn: "Structured capability narrative walking through Salesforce, Turo, and enterprise product work down to the footer.",
          bounds: {
            desktop: { topPct: 1.35, heightPct: 98.65 },
            mobile: { topPct: 0.84, heightPct: 99.16 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rm-sec-01",
      index: "01",
      nameZh: "纯灰白极简品牌导航栏",
      nameEn: "Clean Studio Top Bar",
      selector: "<header>",
      bbox: "1440 × 82px (y: 0px)",
      img: "/catalog/ramotion/sections/01-header.webp",
      noteZh: "82px 高 #FAFAFA 极简顶栏搭配几何无衬线字标与胶囊联络按钮。",
      noteEn: "82px #FAFAFA bar anchoring the geometric wordmark left and crisp dark pill CTA right."
    },
    {
      id: "rm-sec-02",
      index: "02",
      nameZh: "92px 紧凑大标交互首屏",
      nameEn: "92px Agency Display Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 82px)",
      img: "/catalog/ramotion/sections/02-hero.webp",
      noteZh: "粗体几何主标直连精选界面微部件与高识别品牌色彩切片。",
      noteEn: "Bold geometric hero paired with floating interactive UI components showcasing craft immediately."
    },
    {
      id: "rm-sec-03",
      index: "03",
      nameZh: "科技巨头合作徽标矩阵",
      nameEn: "Tech Client Logo Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1000px)",
      img: "/catalog/ramotion/sections/03-clients.webp",
      noteZh: "充足留白承载 Netflix、Adobe、Stripe 等知名合作方标识墙。",
      noteEn: "Generously spaced logo strip highlighting enterprise technology partnerships."
    },
    {
      id: "rm-sec-04",
      index: "04",
      nameZh: "品牌重塑与网页案例展",
      nameEn: "Featured Case Studies",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2100px)",
      img: "/catalog/ramotion/sections/04-work.webp",
      noteZh: "双列高对比画幅突出品牌识别、网页与数字产品视觉成果。",
      noteEn: "Balanced two-column showcase framing high-impact digital and identity deliverables."
    },
    {
      id: "rm-sec-05",
      index: "05",
      nameZh: "中段精选硬件与 SaaS 案例",
      nameEn: "Hardware & SaaS Works",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3300px)",
      img: "/catalog/ramotion/sections/05-services.webp",
      noteZh: "深浅卡片交替呈现消费电子与企业软件设计深度。",
      noteEn: "Alternating dark and light plates underscoring breadth across hardware and SaaS."
    },
    {
      id: "rm-sec-06",
      index: "06",
      nameZh: "极简订阅与多栏导航页脚",
      nameEn: "Newsletter & Studio Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 6324px)",
      img: "/catalog/ramotion/sections/06-footer.webp",
      noteZh: "细线框定简洁邮件订阅框与清晰多列业务链接页脚。",
      noteEn: "Hairline newsletter signup anchored above a tidy multi-column agency sitemap."
    }
  ],
  measuredColors: [
    {
      roleZh: "极净纸灰主画布",
      roleEn: "Gallery Off-White Canvas",
      cssVar: "--rm-canvas",
      hex: "#FAFAFA",
      share: "54.0%"
    },
    {
      roleZh: "电光荧光黄品牌点",
      roleEn: "Electric Yellow Wash",
      cssVar: "--rm-yellow",
      hex: "#FFFF00",
      share: "26.9%"
    },
    {
      roleZh: "深炭灰主文字墨色",
      roleEn: "Deep Charcoal Ink",
      cssVar: "--rm-ink",
      hex: "#262626",
      share: "15.2%"
    },
    {
      roleZh: "纯净白案例内表面",
      roleEn: "Pure White Surface",
      cssVar: "--rm-surface",
      hex: "#FFFFFF",
      share: "2.2%"
    },
    {
      roleZh: "柔和浅灰辅助底色",
      roleEn: "Soft Mist Elevated",
      cssVar: "--rm-elevated",
      hex: "#F2F2F2",
      share: "1.8%"
    },
    {
      roleZh: "冷静石板灰副文字",
      roleEn: "Slate Secondary Copy",
      cssVar: "--rm-muted",
      hex: "#6F7984",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Graphik Web",
      freeAlternative: "Plus Jakarta Sans",
      size: "92px",
      weight: "600",
      lineHeight: "101.2px (1.10)",
      tracking: "-0.035em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 92px; font-weight: 600; line-height: 1.1; letter-spacing: -0.035em; color: #262626;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Graphik Web",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "600",
      lineHeight: "57.6px (1.20)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.2; color: #262626;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Graphik Web",
      freeAlternative: "DM Sans",
      size: "24px",
      weight: "500",
      lineHeight: "33.6px (1.40)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 24px; font-weight: 500; line-height: 1.4; color: #262626;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Graphik Web",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "27.9px (1.55)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.55; color: #5A636E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭灰胶囊联络按钮",
      targetEn: "Charcoal Pill Contact CTA",
      radius: "20px",
      border: "1px solid #262626",
      shadow: "none",
      extra: "height: 38px · bg: #262626 · ink: #FFFFFF",
      cssSnippet: "background: #262626; color: #FFFFFF; border: 1px solid #262626; border-radius: 20px; height: 38px; padding: 0 20px;"
    },
    {
      targetZh: "宽幅案例展示图片框",
      targetEn: "Editorial Case Image Frame",
      radius: "8px",
      border: "1px solid #CCCCCC",
      shadow: "none",
      extra: "max-w: 1312px · crisp gallery edge",
      cssSnippet: "border-radius: 8px; overflow: hidden; background: #F2F2F2;"
    },
    {
      targetZh: "页脚细线订阅输入框",
      targetEn: "Hairline Newsletter Input",
      radius: "4px",
      border: "1px solid #CCCCCC",
      shadow: "none",
      extra: "bg: #FFFFFF · minimal padding",
      cssSnippet: "background: #FFFFFF; border: 1px solid #CCCCCC; border-radius: 4px; padding: 12px 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "顶栏深炭胶囊按钮（Contact）",
      targetEn: "Header Contact Pill",
      restBg: "#262626",
      restBorder: "#262626",
      restColor: "#FFFFFF",
      hoverBg: "#000000",
      hoverBorder: "#000000",
      hoverColor: "#FDFF99",
      transition: "240ms ease-in-out",
      cssSnippet: ".rm-btn { background: #262626; color: #FFFFFF; border-radius: 20px; transition: all 240ms ease-in-out; }\n.rm-btn:hover { background: #000000; color: #FDFF99; }"
    },
    {
      targetZh: "作品案例标题链接",
      targetEn: "Case Study Headline",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#262626",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#5A636E",
      transition: "200ms ease",
      cssSnippet: ".rm-link { color: #262626; transition: color 200ms ease; }\n.rm-link:hover { color: #5A636E; }"
    }
  ]
};
