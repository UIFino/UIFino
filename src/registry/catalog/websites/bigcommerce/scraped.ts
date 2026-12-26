import type { CatalogScrapedData } from "@/core/design-md";

export const bigcommerceScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.bigcommerce.com/",
      desktopImg: "/catalog/bigcommerce/pages/home-desktop.jpg",
      mobileImg: "/catalog/bigcommerce/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白三段式导航栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "108px 顶部结构整合通告条与白色导航栏，左侧 BigCommerce 标志，右侧纯黑微圆演示按钮。",
          noteEn: "108px crisp header pairing the BigCommerce mark left and sharp 2px #000000 CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.9 },
            mobile: { topPct: 0, heightPct: 0.56 }
          }
        },
        {
          index: "02",
          nameZh: "曜石黑智能电商首屏",
          nameEn: "Obsidian Commerce Hero",
          layoutZh: "暗底大图首",
          layoutEn: "Dark Hero Stage",
          noteZh: "深墨黑（#121118）全幅背景托举简洁白字主张、产品视频视窗与全球客户标志条。",
          noteEn: "Deep obsidian (#121118) full-bleed hero framing crisp copy, retail film preview, and trust marks.",
          bounds: {
            desktop: { topPct: 0.9, heightPct: 13.6 },
            mobile: { topPct: 0.56, heightPct: 13.44 }
          }
        },
        {
          index: "03",
          nameZh: "冰蓝与纯白解决方案带",
          nameEn: "Solutions & Platform Bands",
          layoutZh: "分色卡片墙",
          layoutEn: "Ice + White Grid",
          noteZh: "纯净白与柔冰蓝（#E0E7F9）交替展开 B2B、DTC、多店铺及全渠道生态模块。",
          noteEn: "Alternating #FFFFFF and #E0E7F9 ice-blue bands showcasing B2B, DTC, and omnichannel capabilities.",
          bounds: {
            desktop: { topPct: 14.5, heightPct: 72.5 },
            mobile: { topPct: 14.0, heightPct: 72.0 }
          }
        },
        {
          index: "04",
          nameZh: "曜石黑多列目录页脚",
          nameEn: "Obsidian 5-Col Footer",
          layoutZh: "暗底五列格",
          layoutEn: "5-Col Dark Foot",
          noteZh: "首尾呼应的深墨黑（#121118）底板整齐收束五列导航目录与合规栏。",
          noteEn: "Full-bleed #121118 closing footer organizing 5 sitemap columns and global controls.",
          bounds: {
            desktop: { topPct: 87.0, heightPct: 13.0 },
            mobile: { topPct: 86.0, heightPct: 14.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.bigcommerce.com/pricing/",
      desktopImg: "/catalog/bigcommerce/pages/pricing-desktop.webp",
      mobileImg: "/catalog/bigcommerce/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白三段式导航栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持 108px 统一导航栏，便捷切换定价方案与演示预约。",
          noteEn: "Consistent 108px white header preserving clear route navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.94 },
            mobile: { topPct: 0, heightPct: 1.05 }
          }
        },
        {
          index: "02",
          nameZh: "四列套餐与对比矩阵",
          nameEn: "4-Tier Plan Comparison",
          layoutZh: "四等列卡片",
          layoutEn: "4-Col Tier Grid",
          noteZh: "并列 Standard、Plus、Pro 与 Enterprise 四档透明方案，辅以细灰功能对比表与 FAQ。",
          noteEn: "Clean 4-column tier cards spanning Standard to Enterprise above hairline feature comparisons and FAQs.",
          bounds: {
            desktop: { topPct: 1.94, heightPct: 74.06 },
            mobile: { topPct: 1.05, heightPct: 78.95 }
          }
        },
        {
          index: "03",
          nameZh: "曜石黑多列目录页脚",
          nameEn: "Obsidian 5-Col Footer",
          layoutZh: "暗底五列格",
          layoutEn: "5-Col Dark Foot",
          noteZh: "整幅深墨黑页脚整齐陈列电商资源与企业支持入口。",
          noteEn: "Cohesive #121118 closing footer mirroring the homepage layout.",
          bounds: {
            desktop: { topPct: 76.0, heightPct: 24.0 },
            mobile: { topPct: 80.0, heightPct: 20.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bigcommerce-sec-01",
      index: "01",
      nameZh: "108px 纯白导航顶栏",
      nameEn: "108px White Top Navbar",
      selector: "<header>",
      bbox: "1440 × 108px (y: 0px)",
      img: "/catalog/bigcommerce/sections/01-header.webp",
      noteZh: "清爽纯白顶栏配锐利 2px 微圆角黑按钮，秩序感极强。",
      noteEn: "Crisp white bar capped by a sharp 2px solid black demo button."
    },
    {
      id: "bigcommerce-sec-02",
      index: "02",
      nameZh: "曜石黑智能商业主首屏",
      nameEn: "Obsidian Agentic Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 108px)",
      img: "/catalog/bigcommerce/sections/02-footer.webp",
      noteZh: "深墨黑（#121118）全幅首屏配清晰白色标题与商业摄影预览。",
      noteEn: "Deep #121118 stage showcasing crisp white typography and film preview."
    },
    {
      id: "bigcommerce-sec-03",
      index: "03",
      nameZh: "多模式电商解决方案阵",
      nameEn: "Multi-Brand Platform Grid",
      selector: "<section>",
      bbox: "1440 × 1851px (y: 1731px)",
      img: "/catalog/bigcommerce/sections/03-platform.webp",
      noteZh: "纯白与冰蓝卡片清晰拆解 B2B、多店协同与全球支付能力。",
      noteEn: "Structured white and #E0E7F9 cards presenting B2B, headless, and global sales."
    },
    {
      id: "bigcommerce-sec-04",
      index: "04",
      nameZh: "商家成长实拍故事长廊",
      nameEn: "Merchant Success Stories",
      selector: "<section>",
      bbox: "1440 × 1552px (y: 5134px)",
      img: "/catalog/bigcommerce/sections/04-stories.webp",
      noteZh: "结合质感零售摄影与清晰成效数字展现头部品牌案例。",
      noteEn: "Retail photography paired with concrete conversion wins across enterprise merchants."
    },
    {
      id: "bigcommerce-sec-05",
      index: "05",
      nameZh: "曜石黑五列品牌目录页脚",
      nameEn: "Obsidian 5-Col Footer",
      selector: "<footer>",
      bbox: "1440 × 1552px (y: 10388px)",
      img: "/catalog/bigcommerce/sections/05-footer.webp",
      noteZh: "深墨黑底板整齐呈现五列电商方案目录与法律信息。",
      noteEn: "High-contrast #121118 footer closing the site with calm precision."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "65.9%" },
    { roleZh: "柔雾冰蓝模块底", roleEn: "Ice-Blue Section Wash", cssVar: "--brand-accent-bg", hex: "#E0E7F9", share: "17.1%" },
    { roleZh: "曜石黑首尾暗底", roleEn: "Obsidian Dark Base", cssVar: "--brand-dark", hex: "#121118", share: "10.9%" },
    { roleZh: "纯黑锐利主按钮", roleEn: "Pure Black Primary CTA", cssVar: "--brand-accent", hex: "#000000", share: "2.8%" },
    { roleZh: "浅灰冷调缓冲底", roleEn: "Cool Mist Surface", cssVar: "--brand-surface", hex: "#EDEFF3", share: "2.7%" },
    { roleZh: "极浅灰蓝卡片底", roleEn: "Subtle Card Tint", cssVar: "--brand-elevated", hex: "#F6F7F9", share: "0.6%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Host Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "52px (1.08)",
      tracking: "-0.96px (-0.02em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.08; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Host Grotesk",
      freeAlternative: "Plus Jakarta Sans",
      size: "34px",
      weight: "500",
      lineHeight: "38px (1.12)",
      tracking: "-0.34px (-0.01em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 34px; font-weight: 500; line-height: 1.12; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Host Grotesk",
      freeAlternative: "Inter",
      size: "17px",
      weight: "400",
      lineHeight: "24px (1.41)",
      tracking: "-0.17px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 17px; font-weight: 400; line-height: 1.41; color: #4C4B58;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑 2px 锐利主按钮",
      targetEn: "Sharp 2px Black CTA",
      radius: "2px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 48px · padding: 0 20px",
      cssSnippet: "height: 48px; padding: 0 20px; border-radius: 2px; background: #000000; color: #FFFFFF; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "细灰框电商功能卡片",
      targetEn: "Hairline Platform Card",
      radius: "4px",
      border: "1px solid #D0D5DD",
      shadow: "none",
      extra: "bg: #FFFFFF / #E0E7F9",
      cssSnippet: "background: #FFFFFF; border: 1px solid #D0D5DD; border-radius: 4px;"
    },
    {
      targetZh: "108px 纯白导航顶栏",
      targetEn: "Clean 108px Navbar",
      radius: "0px",
      border: "1px solid #E4E7ED",
      shadow: "none",
      extra: "height: 108px · bg: #FFFFFF",
      cssSnippet: "height: 108px; background: #FFFFFF; border-bottom: 1px solid #E4E7ED;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑微圆演示主按钮",
      targetEn: "Solid Black Primary",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#2B2938",
      hoverBorder: "#2B2938",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".bc-btn { background: #000000; color: #FFFFFF; border-radius: 2px; transition: background-color 150ms ease; }\n.bc-btn:hover { background: #2B2938; }"
    },
    {
      targetZh: "冰蓝底细框方案卡片",
      targetEn: "Ice-Blue Outline Card",
      restBg: "#FFFFFF",
      restBorder: "#D0D5DD",
      restColor: "#121118",
      hoverBg: "#E0E7F9",
      hoverBorder: "#121118",
      hoverColor: "#000000",
      transition: "180ms ease",
      cssSnippet: ".bc-card { background: #FFFFFF; border: 1px solid #D0D5DD; border-radius: 4px; transition: all 180ms ease; }\n.bc-card:hover { background: #E0E7F9; border-color: #121118; }"
    }
  ]
};
