import type { CatalogScrapedData } from "@/core/design-md";

export const lithicScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.lithic.com/",
      desktopImg: "/catalog/lithic/pages/home-desktop.webp",
      mobileImg: "/catalog/lithic/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑发卡首屏与橙光卡片",
          nameEn: "Matte Black Hero & Card Stage",
          layoutZh: "暗黑光影屏",
          layoutEn: "Dark Card Hero",
          noteZh: "全幅 #000000 纯黑舞台配 64px ABC Monument Grotesk 紧字距白标、#FF6600 信号橙圆胶囊主按钮与金属实体银行卡微距光影。",
          noteEn: "Pitch-black #000000 canvas framing a 64px Monument Grotesk headline, #FF6600 orange pill CTA, and macro embossed card hardware photography.",
          bounds: {
            desktop: { topPct: 0, heightPct: 14.71 },
            mobile: { topPct: 0, heightPct: 9.51 }
          }
        },
        {
          index: "02",
          nameZh: "高增长客户徽标单色带",
          nameEn: "High-Growth Brand Logo Rail",
          layoutZh: "居中徽标带",
          layoutEn: "Logo Strip",
          noteZh: "回归纯净白画布，展示 100+ 高速增长发卡品牌与单色客户标志横排。",
          noteEn: "Crisp white band featuring 100+ high-growth brands across a restrained monochrome partner strip.",
          bounds: {
            desktop: { topPct: 14.71, heightPct: 5.25 },
            mobile: { topPct: 9.51, heightPct: 3.4 }
          }
        },
        {
          index: "03",
          nameZh: "直连卡组织与合规保障三格",
          nameEn: "Direct Networks & Compliance",
          layoutZh: "三列卡片带",
          layoutEn: "3-Col Trust Grid",
          noteZh: "暖米纸（#F6F3EE）与淡丁香卡片展现 Visa/Mastercard 直连、SOC 2 安全与 99.99%+ 在线率。",
          noteEn: "Warm stone (#F6F3EE) cards highlighting direct Visa/Mastercard rails, regulatory compliance, and 99.99%+ uptime.",
          bounds: {
            desktop: { topPct: 19.96, heightPct: 11.31 },
            mobile: { topPct: 12.91, heightPct: 12.32 }
          }
        },
        {
          index: "04",
          nameZh: "定制发卡权益与虚拟卡舞台",
          nameEn: "Custom Card Program Showcase",
          layoutZh: "左列右卡图",
          layoutEn: "Split Card Demo",
          noteZh: "洁白画布配悬浮紫色渐变实体卡视觉与右侧分类切换列表，直观呈现借记、贷记与商业卡方案。",
          noteEn: "White canvas pairing embossed purple card artwork with crisp capability tabs across debit, credit, and commercial programs.",
          bounds: {
            desktop: { topPct: 31.27, heightPct: 13.06 },
            mobile: { topPct: 25.23, heightPct: 12.78 }
          }
        },
        {
          index: "05",
          nameZh: "纯黑模块化发卡服务矩阵",
          nameEn: "Dark Modular Service Options",
          layoutZh: "暗底六格卡",
          layoutEn: "Dark 3x2 Grid",
          noteZh: "切回 #000000 纯黑高反差舞台，以 10% 透明白细线框出六格发卡处理、欺诈拦截、争议仲裁与合规模块，右上角辅以暖金实体卡。",
          noteEn: "Full-bleed #000000 band framing six 10%-white hairline service cards alongside a macro dark-and-gold embossed card visual.",
          bounds: {
            desktop: { topPct: 44.33, heightPct: 21.94 },
            mobile: { topPct: 38.01, heightPct: 27.82 }
          }
        },
        {
          index: "06",
          nameZh: "暖米底客户证言横向轮播",
          nameEn: "Warm Stone Client Testimonials",
          layoutZh: "证言卡片流",
          layoutEn: "Quote Cards",
          noteZh: "在柔和 #F6F3EE 暖纸画布上并排展示发卡客户创始人与财务负责人的真实证言。",
          noteEn: "Restrained #F6F3EE warm-stone band presenting authentic client quotes in flat crisp white containers.",
          bounds: {
            desktop: { topPct: 66.27, heightPct: 12.73 },
            mobile: { topPct: 65.83, heightPct: 8.23 }
          }
        },
        {
          index: "07",
          nameZh: "工程提效、橙光转化与页脚",
          nameEn: "Dev Tools, Orange CTA & Footer",
          layoutZh: "工具加页脚",
          layoutEn: "Devs + Footer",
          noteZh: "薄荷浅绿底带凸显开发者沙箱工具，随后衔接暖橙光感转化条与四列洁白极简站点地图页脚。",
          noteEn: "Pale mint developer-tools band leading into a warm orange-lit closing CTA anchored above a clean 4-column white sitemap footer.",
          bounds: {
            desktop: { topPct: 79.0, heightPct: 21.0 },
            mobile: { topPct: 74.06, heightPct: 25.94 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lithic-sec-01",
      index: "01",
      nameZh: "纯黑发卡首屏与橙光卡影",
      nameEn: "Obsidian Card Issuing Hero",
      selector: '<section class="hero-dark">',
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/lithic/sections/01-section.webp",
      noteZh: "#000000 纯黑底板搭配 64px 紧字距无衬线白字与信号橙圆胶囊，质感如精工金属卡般凌厉。",
      noteEn: "Pure #000000 stage pairing 64px tight Monument Grotesk headlines with crisp #FF6600 orange pill triggers."
    },
    {
      id: "lithic-sec-02",
      index: "02",
      nameZh: "高增长品牌客户单色带",
      nameEn: "High-Growth Customer Strip",
      selector: '<section class="logo-strip">',
      bbox: "1440 × 310px (y: 869px)",
      img: "/catalog/lithic/sections/02-section.webp",
      noteZh: "纯白呼吸空间集中陈列发卡生态核心客户标志，形成强烈明暗转折。",
      noteEn: "Airy white divider showcasing high-growth issuing partners in crisp monochrome."
    },
    {
      id: "lithic-sec-03",
      index: "03",
      nameZh: "直连银行卡组织三格卡片",
      nameEn: "Direct Card Networks Trio",
      selector: '<section class="trust-trio">',
      bbox: "1440 × 464px (y: 1179px)",
      img: "/catalog/lithic/sections/03-section.webp",
      noteZh: "Visa/Mastercard 直连、合规审计与高可用性数据以克制浅米灰网格清晰排布。",
      noteEn: "Clean warm-stone grid detailing direct Visa/Mastercard connectivity, compliance, and uptime."
    },
    {
      id: "lithic-sec-04",
      index: "04",
      nameZh: "轻薄引导行动横条",
      nameEn: "Compact Action Banner Strip",
      selector: '<section class="action-strip">',
      bbox: "1440 × 204px (y: 1643px)",
      img: "/catalog/lithic/sections/04-section.webp",
      noteZh: "单行轻量过渡条承接上下内容，右侧配利落文字箭标引导深入了解。",
      noteEn: "Lightweight transition bar linking infrastructure credentials to modular card offerings."
    },
    {
      id: "lithic-sec-05",
      index: "05",
      nameZh: "定制卡面与发卡能力双栏",
      nameEn: "Custom Card Offerings Split",
      selector: '<section class="card-split">',
      bbox: "1440 × 771px (y: 1847px)",
      img: "/catalog/lithic/sections/05-section.webp",
      noteZh: "洁白画布衬托悬浮深紫卡片与右侧清晰目录切换，兼具消费级精致与 B2B 专业。",
      noteEn: "Crisp white band pairing tactile card photography with a clean interactive program menu."
    },
    {
      id: "lithic-sec-06",
      index: "06",
      nameZh: "纯黑六格发卡模块化服务",
      nameEn: "Dark 3x2 Modular Services Grid",
      selector: '<section class="modular-dark">',
      bbox: "1440 × 840px (y: 2618px)",
      img: "/catalog/lithic/sections/06-section.webp",
      noteZh: "10% 透明白细线在纯黑底板上精确切出 01–06 发卡组件，搭配微距暗金卡片氛围极强。",
      noteEn: "10%-white hairline cards outlining six issuing modules against pitch black and warm gold."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局洁白内容画布",
      roleEn: "Pure White Light Canvas",
      cssVar: "--lithic-canvas",
      hex: "#FFFFFF",
      share: "42.3%"
    },
    {
      roleZh: "纯黑发卡暗段舞台",
      roleEn: "Pitch Black Dark Stage",
      cssVar: "--lithic-black",
      hex: "#000000",
      share: "34.8%"
    },
    {
      roleZh: "暖石米灰卡片底色",
      roleEn: "Warm Stone Surface",
      cssVar: "--lithic-stone",
      hex: "#F6F3EE",
      share: "14.0%"
    },
    {
      roleZh: "淡丁香紫辅助洗色",
      roleEn: "Soft Lilac Accent Wash",
      cssVar: "--lithic-lilac",
      hex: "#F6F1FE",
      share: "7.0%"
    },
    {
      roleZh: "信号亮橙品牌主强调色",
      roleEn: "Signal Orange Accent",
      cssVar: "--lithic-orange",
      hex: "#FF6600",
      share: "1.1%"
    },
    {
      roleZh: "琥珀暖金暗底副文字",
      roleEn: "Warm Gold Micro Highlight",
      cssVar: "--lithic-gold",
      hex: "#EEC07A",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ABC Monument Grotesk",
      freeAlternative: "Space Grotesk",
      size: "64px",
      weight: "500",
      lineHeight: "64px (1.00)",
      tracking: "-1.28px (-0.020em)",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "ABC Monument Grotesk",
      freeAlternative: "Space Grotesk",
      size: "32px",
      weight: "500",
      lineHeight: "38.4px (1.20)",
      tracking: "-0.64px (-0.020em)",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 32px; font-weight: 500; line-height: 1.2; letter-spacing: -0.02em; color: #000000;'
    },
    {
      level: "Body Copy",
      detectedFamily: "ABC Monument Grotesk",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22.4px (1.40)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.4; color: #595550;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.04em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums; color: #EEC07A;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "信号橙全圆角主胶囊按钮（Contact us）",
      targetEn: "Signal Orange Pill Primary CTA",
      radius: "160px",
      border: "1px solid #FF6600",
      shadow: "none",
      extra: "height: 36px · padding: 0 18px",
      cssSnippet: "height: 36px; padding: 0 18px; border-radius: 160px; background: #FF6600; color: #0A0A0A; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "纯黑发卡服务细线卡片",
      targetEn: "Dark Hairline Modular Card",
      radius: "8px",
      border: "1px solid rgba(255, 255, 255, 0.14)",
      shadow: "none",
      extra: "background: #141414 · warm gold indices",
      cssSnippet: "border-radius: 8px; background: #141414; border: 1px solid rgba(255, 255, 255, 0.14); padding: 24px;"
    },
    {
      targetZh: "暖石米灰浅底信任卡片",
      targetEn: "Warm Stone Trust Card",
      radius: "8px",
      border: "1px solid #E5DFD6",
      shadow: "none",
      extra: "background: #F6F3EE · flat tactile finish",
      cssSnippet: "border-radius: 8px; background: #F6F3EE; border: 1px solid #E5DFD6; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "信号橙主胶囊按钮",
      targetEn: "Primary Signal Orange Pill",
      restBg: "#FF6600",
      restBorder: "#FF6600",
      restColor: "#0A0A0A",
      hoverBg: "#E55A00",
      hoverBorder: "#E55A00",
      hoverColor: "#0A0A0A",
      transition: "160ms ease",
      cssSnippet: ".lithic-btn { background: #FF6600; color: #0A0A0A; border-radius: 160px; transition: background-color 160ms ease; }\n.lithic-btn:hover { background: #E55A00; }"
    },
    {
      targetZh: "暗底线框服务卡片链接",
      targetEn: "Dark Service Card Hover",
      restBg: "#141414",
      restBorder: "#332E28",
      restColor: "#FFFFFF",
      hoverBg: "#261E12",
      hoverBorder: "#EEC07A",
      hoverColor: "#EEC07A",
      transition: "180ms ease",
      cssSnippet: ".lithic-card { background: #141414; border: 1px solid #332E28; color: #FFFFFF; transition: all 180ms ease; }\n.lithic-card:hover { background: #261E12; border-color: #EEC07A; color: #EEC07A; }"
    }
  ]
};
