import type { CatalogScrapedData } from "@/core/design-md";

export const brexScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.brex.com/",
      desktopImg: "/catalog/brex/pages/home-desktop.jpg",
      mobileImg: "/catalog/brex/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深墨公告条与洁白吸顶顶栏",
          nameEn: "Announcement Strip & White Navbar",
          layoutZh: "公告加三段栏",
          layoutEn: "Banner + 3-Zone",
          noteZh: "实测总高度 108px（44px #000710 秋季发布公告条 + 64px 纯白导航栏），右侧点亮 #FF3D00 朱砂橙 Apply now 主钮。",
          noteEn: "108px height combining a 44px #000710 release strip and 64px white navbar with vermilion Apply now CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.19 },
            mobile: { topPct: 0, heightPct: 0.87 }
          }
        },
        {
          index: "02",
          nameZh: "72px 紧字距首屏与五列产品矩阵",
          nameEn: "72px Split Hero & 5-Column Suite",
          layoutZh: "左文右卡五列",
          layoutEn: "Split + 5-Card Row",
          noteZh: "左侧 72px Inter 600 大字配内嵌朱砂橙按钮邮箱框，右侧陈列黑卡与手机摄影；下方衔接 35,000+ 徽标带与五列 #F3F3F7 产品矩阵。",
          noteEn: "72px Inter 600 copy and inline email capture beside studio card photography, above 35,000+ logos and a 5-card #F3F3F7 bento.",
          bounds: {
            desktop: { topPct: 1.19, heightPct: 24.81 },
            mobile: { topPct: 0.87, heightPct: 29.13 }
          }
        },
        {
          index: "03",
          nameZh: "成长阶段分栏与五大财务引擎特写",
          nameEn: "Growth Stages & Operations Showcases",
          layoutZh: "三阶加五分栏",
          layoutEn: "3-Stage + 5 Splits",
          noteZh: "按初创、中型与大型企业分栏导航后，逐段以冷雾灰大画框放大费控规则、自动报销、财资收益与 AI 对账界面。",
          noteEn: "Startups/Mid-size/Enterprise cards followed by alternating deep-dive showcases for spend controls, expense AI, and treasury.",
          bounds: {
            desktop: { topPct: 26, heightPct: 38 },
            mobile: { topPct: 30, heightPct: 40 }
          }
        },
        {
          index: "04",
          nameZh: "朱砂橙量化指标、客户证言与洞察",
          nameEn: "Vermilion Metrics, Quotes & Insights",
          layoutZh: "三指标加证言",
          layoutEn: "3 Metrics + Quotes",
          noteZh: "以 #FF3D00 突出 756 hours、71%、Up to 4.00% 三组硬核数字，衔接 DoorDash 财务高管证言与智能财务专栏。",
          noteEn: "Highlights 756 hours, 71%, and Up to 4.00% in vermilion orange above DoorDash executive proof and editorial insights.",
          bounds: {
            desktop: { topPct: 64, heightPct: 21 },
            mobile: { topPct: 70, heightPct: 15 }
          }
        },
        {
          index: "05",
          nameZh: "深夜黑转化横幅与金融合规页脚",
          nameEn: "Obsidian Closing CTA & Legal Footer",
          layoutZh: "暗带加合规脚",
          layoutEn: "Dark CTA + Footer",
          noteZh: "在 #000710 深夜黑底上居中点亮朱砂橙主按钮，平滑过渡至四列站点地图与 FDIC 银行监管披露声明。",
          noteEn: "Centers a vermilion Apply now CTA on #000710 obsidian above a 4-column sitemap and FDIC banking disclosures.",
          bounds: {
            desktop: { topPct: 85, heightPct: 15 },
            mobile: { topPct: 85, heightPct: 15 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.brex.com/pricing",
      desktopImg: "/catalog/brex/pages/pricing-desktop.webp",
      mobileImg: "/catalog/brex/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深墨公告条与洁白顶栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "公告加三段栏",
          layoutEn: "Shared Top Chrome",
          noteZh: "实测总高度 108px，跨页面维持一致的公告条、主菜单与朱砂橙申请入口。",
          noteEn: "108px height preserving the global announcement banner and white navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.27 },
            mobile: { topPct: 0, heightPct: 1.44 }
          }
        },
        {
          index: "02",
          nameZh: "三档企业套餐卡与功能对账表",
          nameEn: "3-Tier Plan Cards & Feature Matrix",
          layoutZh: "三列卡加细表",
          layoutEn: "3-Tier + Matrix",
          noteZh: "Essentials（$0）、Premium（$12/user）与 Enterprise 三列清晰对比全球多币种卡、定制审批流与 ERP 对接。",
          noteEn: "Contrasts Essentials ($0), Premium ($12/user), and Enterprise plans above a structured capability breakdown.",
          bounds: {
            desktop: { topPct: 2.27, heightPct: 71.73 },
            mobile: { topPct: 1.44, heightPct: 73.56 }
          }
        },
        {
          index: "03",
          nameZh: "计费问答与深夜黑合规页脚",
          nameEn: "Billing FAQs & Obsidian Footer",
          layoutZh: "问答加合规脚",
          layoutEn: "FAQ + Legal Footer",
          noteZh: "折叠式计费问答衔接全站统一 #000710 四列目录与金融监管声明页脚。",
          noteEn: "Collapsible pricing FAQs leading into the #000710 4-column directory and regulatory footer.",
          bounds: {
            desktop: { topPct: 74, heightPct: 26 },
            mobile: { topPct: 75, heightPct: 25 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "关于我们",
      titleEn: "About",
      path: "/about",
      url: "https://www.brex.com/about",
      desktopImg: "/catalog/brex/pages/changelog-desktop.webp",
      mobileImg: "/catalog/brex/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深墨公告条与洁白顶栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "公告加三段栏",
          layoutEn: "Shared Top Chrome",
          noteZh: "实测总高度 108px，衔接企业使命宣言首屏。",
          noteEn: "108px height framing the corporate mission page.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.29 },
            mobile: { topPct: 0, heightPct: 1.84 }
          }
        },
        {
          index: "02",
          nameZh: "使命宣言长文、客户与投资方标阵",
          nameEn: "Mission Letter, Investors & Press",
          layoutZh: "宣言加双标墙",
          layoutEn: "Letter + Logos",
          noteZh: "冷雾灰首屏引出居中单栏使命长文，下方依次展开 Y Combinator、Kleiner Perkins 投资方徽标墙与 Bloomberg 媒体报道。",
          noteEn: "Cool-mist hero leading into a centered mission essay, investor logo wall, and Bloomberg/CNBC press cards.",
          bounds: {
            desktop: { topPct: 2.29, heightPct: 71.71 },
            mobile: { topPct: 1.84, heightPct: 72.16 }
          }
        },
        {
          index: "03",
          nameZh: "深夜黑四列目录与监管披露页脚",
          nameEn: "Obsidian Sitemap & Regulatory Footer",
          layoutZh: "四列合规页脚",
          layoutEn: "4-Col Legal Footer",
          noteZh: "延续 #000710 深色高信任度金融信息披露页脚。",
          noteEn: "Consistent #000710 directory and banking compliance disclosures.",
          bounds: {
            desktop: { topPct: 74, heightPct: 26 },
            mobile: { topPct: 74, heightPct: 26 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://www.brex.com/customers",
      desktopImg: "/catalog/brex/pages/docs-desktop.jpg",
      mobileImg: "/catalog/brex/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深墨公告条与洁白顶栏",
          nameEn: "Announcement Strip & Navbar",
          layoutZh: "公告加三段栏",
          layoutEn: "Shared Top Chrome",
          noteZh: "实测总高度 108px，领起标杆企业财务转型案例库。",
          noteEn: "108px height anchoring the enterprise customer showcase.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.29 },
            mobile: { topPct: 0, heightPct: 0.8 }
          }
        },
        {
          index: "02",
          nameZh: "高管肖像案例集与量化节省实证",
          nameEn: "Executive Case Studies & ROI Proof",
          layoutZh: "肖像卡加指标",
          layoutEn: "Portraits + ROI",
          noteZh: "以高质感 CFO 实拍肖像结合工时节省、合规率提升指标卡片，分行业呈现企业费控落地成果。",
          noteEn: "Pairs studio CFO portraits with quantified time-saved metrics across startup and enterprise cohorts.",
          bounds: {
            desktop: { topPct: 1.29, heightPct: 81.71 },
            mobile: { topPct: 0.8, heightPct: 84.2 }
          }
        },
        {
          index: "03",
          nameZh: "转化收尾与深夜黑合规页脚",
          nameEn: "Closing CTA & Obsidian Footer",
          layoutZh: "转化加合规脚",
          layoutEn: "CTA + Legal Footer",
          noteZh: "收尾申请引导衔接四列目录与金融牌照披露页脚。",
          noteEn: "Closing application prompt above the 4-column sitemap and licensing footer.",
          bounds: {
            desktop: { topPct: 83, heightPct: 17 },
            mobile: { topPct: 85, heightPct: 15 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "brex-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 108px (y: 0px)",
      img: "/catalog/brex/sections/01-header.webp",
      nameZh: "深墨公告条与洁白导航顶栏",
      nameEn: "Announcement Strip & White Header",
      noteZh: "实测高度 108px，上层 44px #000710 秋季发布通告条衔接下层 64px 纯白主导航与 #FF3D00 Apply now 按钮。",
      noteEn: "Measured 108px top chrome pairing a 44px #000710 release strip with a 64px white navbar and #FF3D00 CTA."
    },
    {
      id: "brex-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 820px (y: 108px)",
      img: "/catalog/brex/sections/02-hero.webp",
      nameZh: "72px 紧字距首屏与实体商务卡摄影",
      nameEn: "72px Split Hero & Studio Card Stage",
      noteZh: "左翼 72px Inter 600 标题配内嵌朱砂橙按钮邮箱框，右翼以俯拍黑卡与 iPhone 钱包实景建立金融硬件信任感。",
      noteEn: "72px Inter 600 headline and inline email capture paired with studio corporate card and Apple Wallet photography."
    },
    {
      id: "brex-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1350px)",
      img: "/catalog/brex/sections/03-section.webp",
      nameZh: "五列冷雾灰核心财务产品矩阵",
      nameEn: "5-Column Cool-Mist Product Bento",
      noteZh: "在无边框 #F3F3F7 12px 圆角卡片内并排展示商务卡、自动报销、商旅预订、账单支付与高息财资。",
      noteEn: "Displays Corporate Cards, Expense Management, Travel, Bill Pay, and Treasury across 5 flat #F3F3F7 cards."
    },
    {
      id: "brex-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 820px (y: 4200px)",
      img: "/catalog/brex/sections/04-section.webp",
      nameZh: "费用审批流与财资收益深度分栏",
      nameEn: "Spend Controls & Treasury Deep-Dive",
      noteZh: "双栏交替放大真实费控额度卡片与 4.00% 财资收益曲线，以极净留白烘托精细财务表单。",
      noteEn: "Alternating 2-column splits zooming into live spend policy cards and treasury yield charts."
    },
    {
      id: "brex-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 108px)",
      img: "/catalog/brex/sections/05-pricing-tiers.webp",
      nameZh: "三档企业套餐透明对比首屏",
      nameEn: "3-Tier Enterprise Pricing Hero",
      noteZh: "并列对比 $0 Essentials、$12 Premium 与定制 Enterprise，清晰切分初创公司与跨国集团权益。",
      noteEn: "Side-by-side Essentials ($0), Premium ($12), and Enterprise cards tailored by company scale."
    },
    {
      id: "brex-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 7620px)",
      img: "/catalog/brex/sections/06-footer.webp",
      nameZh: "深夜黑四列目录与金融牌照页脚",
      nameEn: "Midnight-Obsidian Directory & FDIC Footer",
      noteZh: "以 #000710 深黑底板承载四列全站导航、应用商店徽章与详尽合作银行及 FDIC 保险声明。",
      noteEn: "Grounds the page in #000710 obsidian with 4 sitemap columns, app badges, and FDIC disclosures."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "63.1%"
    },
    {
      roleZh: "深墨黑公告条与暗带",
      roleEn: "Midnight Obsidian Band",
      cssVar: "--brand-dark",
      hex: "#000710",
      share: "20.6%"
    },
    {
      roleZh: "冷雾灰产品矩阵卡面",
      roleEn: "Cool Mist Card Surface",
      cssVar: "--brand-surface",
      hex: "#F3F3F7",
      share: "16.0%"
    },
    {
      roleZh: "深板岩主标题墨色",
      roleEn: "Deep Slate Ink",
      cssVar: "--brand-ink",
      hex: "#15191E",
      share: "0.1%"
    },
    {
      roleZh: "中灰次级正文色",
      roleEn: "Muted Neutral Ink",
      cssVar: "--brand-muted",
      hex: "#60646C",
      share: "0.1%"
    },
    {
      roleZh: "朱砂橙品牌行动色",
      roleEn: "Vermilion Orange Accent",
      cssVar: "--brand-accent",
      hex: "#FF3D00",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "72px",
      weight: "600",
      lineHeight: "72px (1.00)",
      tracking: "-1.44px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 72px; font-weight: 600; line-height: 1.0; letter-spacing: -1.44px; color: #15191E;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "600",
      lineHeight: "48px (1.00)",
      tracking: "-0.96px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 48px; font-weight: 600; line-height: 1.0; letter-spacing: -0.96px; color: #15191E;"
    },
    {
      level: "H3 Metric",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "500",
      lineHeight: "48px (1.00)",
      tracking: "-1.44px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 48px; font-weight: 500; line-height: 1.0; letter-spacing: -1.44px; color: #FF3D00;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "-0.32px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; letter-spacing: -0.32px; color: #60646C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "朱砂橙 8px 主行动钮（Apply now）",
      targetEn: "Vermilion 8px Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · bg: #FF3D00 · ink: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 20px; border-radius: 8px; background: #FF3D00; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "首屏邮箱输入组合条",
      targetEn: "Inline Hero Email Capture",
      radius: "10px",
      border: "1px solid #E4E5EC",
      shadow: "0 2px 8px rgba(21,25,30,0.04)",
      extra: "bg: #FFFFFF · embedded orange CTA",
      cssSnippet: "border-radius: 10px; background: #FFFFFF; border: 1px solid #E4E5EC; padding: 6px;"
    },
    {
      targetZh: "五列冷雾灰核心能力卡片",
      targetEn: "5-Column Cool Mist Bento Card",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "bg: #F3F3F7",
      cssSnippet: "border-radius: 12px; background: #F3F3F7; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "朱砂橙主钮（Apply now）",
      targetEn: "Vermilion Primary CTA",
      restBg: "#FF3D00",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#E03500",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".brex-cta { background: #FF3D00; color: #FFFFFF; border-radius: 8px; }\n.brex-cta:hover { background: #E03500; }"
    },
    {
      targetZh: "顶栏导航菜单项",
      targetEn: "Navbar Dropdown Trigger",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#15191E",
      hoverBg: "#F3F3F7",
      hoverBorder: "transparent",
      hoverColor: "#15191E",
      transition: "150ms ease",
      cssSnippet: ".brex-nav-item { background: transparent; color: #15191E; border-radius: 6px; }\n.brex-nav-item:hover { background: #F3F3F7; }"
    }
  ]
};
