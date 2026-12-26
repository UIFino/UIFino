import type { CatalogScrapedData } from "@/core/design-md";

export const pleoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.pleo.io/",
      desktopImg: "/catalog/pleo/pages/home-desktop.webp",
      mobileImg: "/catalog/pleo/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "北欧冷白极简顶栏",
          nameEn: "Nordic Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "56px 极简顶栏承载 Pleo 字标、简洁费控导航与标志性泡泡糖粉 #FEB6FE Get started 胶囊按钮。",
          noteEn: "Compact 56px navbar holding the Pleo wordmark, focused nav links, and bubblegum-pink #FEB6FE pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.72 },
            mobile: { topPct: 0, heightPct: 0.56 }
          }
        },
        {
          index: "02",
          nameZh: "纪实商务摄影首屏与管控卡",
          nameEn: "Editorial Hero & Spend Cards",
          layoutZh: "满幅摄影屏",
          layoutEn: "Full-Bleed Hero",
          noteZh: "真实商务刷卡摄影叠加 58px 常规字重白字主标，下方无缝衔接冷灰白费用审批卡片矩阵。",
          noteEn: "Documentary spend photography under a calm 58px headline above icy-white card-control modules.",
          bounds: {
            desktop: { topPct: 0.72, heightPct: 19.28 },
            mobile: { topPct: 0.56, heightPct: 16.44 }
          }
        },
        {
          index: "03",
          nameZh: "AI 治理暗黑宣言带",
          nameEn: "AI Governance Dark Statement",
          layoutZh: "暗底口号带",
          layoutEn: "Dark Banner",
          noteZh: "通栏 #131414 纯黑横带以粉紫星芒图标突出 Automated by AI. Governed by you. 品牌态度。",
          noteEn: "Full-width #131414 dark band framing Automated by AI. Governed by you. with a violet spark emblem.",
          bounds: {
            desktop: { topPct: 20.0, heightPct: 28.0 },
            mobile: { topPct: 17.0, heightPct: 22.0 }
          }
        },
        {
          index: "04",
          nameZh: "粉底财务系统集成列表",
          nameEn: "Pink ERP Integrations List",
          layoutZh: "左文右粉列",
          layoutEn: "Split Pink List",
          noteZh: "高辨识度 #FEB6FE 粉底大字清单罗列 Sage Intacct、Business Central、Exact Online 等财税系统。",
          noteEn: "Bold #FEB6FE bubblegum-pink typographic panel listing supported ERP and accounting systems.",
          bounds: {
            desktop: { topPct: 48.0, heightPct: 18.0 },
            mobile: { topPct: 39.0, heightPct: 16.0 }
          }
        },
        {
          index: "05",
          nameZh: "企业规模方案卡与评分带",
          nameEn: "Company Size Cards & Ratings",
          layoutZh: "三列摄影卡",
          layoutEn: "3-Col Photo",
          noteZh: "三张实拍卡片区分 Small / Medium / Enterprise 客户场景，下方衔接粉底权威平台评分横条。",
          noteEn: "Three documentary cards segmented by company scale above a vibrant pink G2/Trustpilot rating bar.",
          bounds: {
            desktop: { topPct: 66.0, heightPct: 17.0 },
            mobile: { topPct: 55.0, heightPct: 23.0 }
          }
        },
        {
          index: "06",
          nameZh: "深黑页脚与巨幅粉字标",
          nameEn: "Dark Footer & Pink Wordmark",
          layoutZh: "暗脚粉巨标",
          layoutEn: "Footer + Mark",
          noteZh: "#131414 深炭黑多列站点地图底部压轴铺开巨幅 #FEB6FE 泡泡糖粉 PLEO 品牌字标。",
          noteEn: "Grounded #131414 multi-column footer crowned by an unmistakable oversized pink PLEO wordmark.",
          bounds: {
            desktop: { topPct: 83.0, heightPct: 17.0 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pleo-sec-01",
      index: "01",
      nameZh: "北欧冷白极简顶栏",
      nameEn: "Nordic Minimal Top Bar",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/pleo/sections/01-header.webp",
      noteZh: "56px 通透顶栏配 Pleo 字标与粉底黑字全圆角胶囊主按钮。",
      noteEn: "Compact 56px header pairing the Pleo wordmark with a crisp bubblegum-pink pill CTA."
    },
    {
      id: "pleo-sec-02",
      index: "02",
      nameZh: "满幅纪实刷卡摄影首屏",
      nameEn: "Full-Bleed Spend Hero",
      selector: '<section class="hero">',
      bbox: "1440 × 840px (y: 56px)",
      img: "/catalog/pleo/sections/02-footer.webp",
      noteZh: "生活化实拍画面与克制 400 字重标题建立亲切可靠的欧洲现代财务质感。",
      noteEn: "Warm documentary photography beneath calm 400-weight Scandi display typography."
    },
    {
      id: "pleo-sec-03",
      index: "03",
      nameZh: "AI 财务治理纯黑宣言带",
      nameEn: "Dark AI Governance Banner",
      selector: '<section class="ai-band">',
      bbox: "1440 × 860px (y: 1560px)",
      img: "/catalog/pleo/sections/03-ai.webp",
      noteZh: "高对比深炭黑与居中粉紫星芒排版打造极具呼吸感的产品宣言。",
      noteEn: "High-contrast obsidian statement band introducing AI-assisted spend governance."
    },
    {
      id: "pleo-sec-04",
      index: "04",
      nameZh: "粉底大字财税系统集成",
      nameEn: "Pink ERP Integration Panel",
      selector: '<section class="integrations">',
      bbox: "1440 × 860px (y: 3740px)",
      img: "/catalog/pleo/sections/04-integrations.webp",
      noteZh: "大胆 #FEB6FE 粉底配 #131414 纯黑大号列表呈现主流会计软件生态。",
      noteEn: "Distinctive #FEB6FE pink panel listing connected enterprise accounting platforms."
    },
    {
      id: "pleo-sec-05",
      index: "05",
      nameZh: "三列企业规模场景卡片",
      nameEn: "Scale Solutions Photo Grid",
      selector: '<section class="solutions">',
      bbox: "1440 × 880px (y: 5380px)",
      img: "/catalog/pleo/sections/05-solutions.webp",
      noteZh: "真实办公场景摄影卡片区分中小微至大型企业客户诉求。",
      noteEn: "Authentic photography cards tailored to small, medium, and enterprise teams."
    },
    {
      id: "pleo-sec-06",
      index: "06",
      nameZh: "深黑页脚与巨幅粉字标",
      nameEn: "Dark Footer & Pink Wordmark",
      selector: "<footer>",
      bbox: "1440 × 1265px (y: 6520px)",
      img: "/catalog/pleo/sections/06-watermark.webp",
      noteZh: "通栏巨幅粉色 PLEO 字标将北欧冷静与品牌锋芒完美融合。",
      noteEn: "Signature oversized pink PLEO wordmark grounding the #131414 sitemap footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "北欧冷雾灰主画布",
      roleEn: "Nordic Mist Canvas",
      cssVar: "--pleo-mist",
      hex: "#EEF4F4",
      share: "32.0%"
    },
    {
      roleZh: "冷雪白内容卡片底色",
      roleEn: "Ice White Surface",
      cssVar: "--pleo-white",
      hex: "#FAFCFC",
      share: "27.7%"
    },
    {
      roleZh: "哑光炭黑暗段与页脚",
      roleEn: "Matte Charcoal Stage",
      cssVar: "--pleo-charcoal",
      hex: "#131414",
      share: "19.8%"
    },
    {
      roleZh: "深曜黑辅助对比背景",
      roleEn: "Deep Ink Black",
      cssVar: "--pleo-black",
      hex: "#000000",
      share: "10.1%"
    },
    {
      roleZh: "招牌泡泡糖粉高亮色",
      roleEn: "Bubblegum Pink Accent",
      cssVar: "--pleo-pink",
      hex: "#FEB6FE",
      share: "9.9%"
    },
    {
      roleZh: "冰灰细线分隔边框",
      roleEn: "Cool Mist Border",
      cssVar: "--pleo-border",
      hex: "#E1E6E6",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Pleo Scandi Gellix Headline",
      freeAlternative: "Plus Jakarta Sans",
      size: "58px",
      weight: "400",
      lineHeight: "60px (1.03)",
      tracking: "-0.58px (-0.01em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 58px; font-weight: 400; line-height: 1.03; letter-spacing: -0.01em; color: #FAFCFC;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Pleo Scandi Gellix Headline",
      freeAlternative: "Plus Jakarta Sans",
      size: "26px",
      weight: "400",
      lineHeight: "31.2px (1.20)",
      tracking: "normal",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 26px; font-weight: 400; line-height: 1.2; color: #131414;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Pleo Scandi Gellix Headline",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #525B5B;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: #131414;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全圆角泡泡糖粉主按钮（Get started）",
      targetEn: "Pink Full-Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · ink #131414",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 9999px; background: #FEB6FE; color: #131414; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "北欧冷雾圆角产品卡",
      targetEn: "Nordic Mist Feature Card",
      radius: "16px",
      border: "1px solid #D5DDDD",
      shadow: "none",
      extra: "background: #FAFCFC · crisp flat UI",
      cssSnippet: "border-radius: 16px; background: #FAFCFC; border: 1px solid #D5DDDD; padding: 28px;"
    },
    {
      targetZh: "泡泡糖粉大字集成面板",
      targetEn: "Pink ERP Feature Panel",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "background: #FEB6FE · ink #131414",
      cssSnippet: "border-radius: 16px; background: #FEB6FE; color: #131414; padding: 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "全圆角泡泡糖粉主按钮",
      targetEn: "Pink Pill Action Button",
      restBg: "#FEB6FE",
      restBorder: "#FEB6FE",
      restColor: "#131414",
      hoverBg: "#131414",
      hoverBorder: "#131414",
      hoverColor: "#FEB6FE",
      transition: "300ms cubic-bezier(1, 0.4, 0, 1)",
      cssSnippet: ".pleo-btn { background: #FEB6FE; color: #131414; border-radius: 9999px; transition: all 300ms ease; }\n.pleo-btn:hover { background: #131414; color: #FEB6FE; }"
    },
    {
      targetZh: "浅底细线胶囊按钮",
      targetEn: "Mist Outline Pill",
      restBg: "transparent",
      restBorder: "#131414",
      restColor: "#131414",
      hoverBg: "#131414",
      hoverBorder: "#131414",
      hoverColor: "#FAFCFC",
      transition: "200ms ease",
      cssSnippet: ".pleo-ghost { border: 1px solid #131414; color: #131414; border-radius: 9999px; transition: all 200ms ease; }\n.pleo-ghost:hover { background: #131414; color: #FAFCFC; }"
    }
  ]
};
