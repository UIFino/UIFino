import type { CatalogScrapedData } from "@/core/design-md";

export const razorpayScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1340px",
  pages: [
    {
      id: "home",
      titleZh: "官网首页",
      titleEn: "Home",
      path: "/",
      url: "https://razorpay.com/",
      desktopImg: "/catalog/razorpay/pages/home-desktop.jpg",
      mobileImg: "/catalog/razorpay/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "纯白清爽导航左放双蓝翼品牌标志，中排产品下拉项，右置注册亮蓝按钮。",
          noteEn: "Clean white navbar with dual-blue mark, dropdown menus, and blue Sign Up CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.6 },
            mobile: { topPct: 0, heightPct: 0.4 }
          }
        },
        {
          index: "02",
          nameZh: "主视觉横幅",
          nameEn: "Hero Banner",
          layoutZh: "左右图文",
          layoutEn: "2-Col Split",
          noteZh: "大号 56px 粗体标题配蓝字强调，右侧嵌入商户人像与实时结算界面浮层。",
          noteEn: "Bold 56px headline with blue accent beside merchant portrait and settlement UI.",
          bounds: {
            desktop: { topPct: 0.6, heightPct: 5.5 },
            mobile: { topPct: 0.4, heightPct: 5.2 }
          }
        },
        {
          index: "03",
          nameZh: "全栈金融产品带",
          nameEn: "Finance Suite",
          layoutZh: "卡片栅格",
          layoutEn: "Card Grid",
          noteZh: "聚合收单、发薪与企业银行能力的多卡展示区，辅以商户标志滚动墙。",
          noteEn: "Multi-card showcase for payments, payroll, and banking plus merchant logos.",
          bounds: {
            desktop: { topPct: 6.1, heightPct: 21.9 },
            mobile: { topPct: 5.6, heightPct: 19.4 }
          }
        },
        {
          index: "04",
          nameZh: "行业解决方案",
          nameEn: "Industries",
          layoutZh: "图文切卡",
          layoutEn: "Tabbed Split",
          noteZh: "按电商、教育与软件行业切换真实场景配图及接入指标说明。",
          noteEn: "Industry switcher pairing real photos with integration highlights.",
          bounds: {
            desktop: { topPct: 28, heightPct: 20 },
            mobile: { topPct: 25, heightPct: 21 }
          }
        },
        {
          index: "05",
          nameZh: "开发者深色带",
          nameEn: "Developer Band",
          layoutZh: "深青代码区",
          layoutEn: "Dark Code Band",
          noteZh: "全宽深海青蓝背景切入多语言接口代码示例与即时联调入口。",
          noteEn: "Full-bleed deep slate band presenting multi-language SDK snippets.",
          bounds: {
            desktop: { topPct: 48, heightPct: 18 },
            mobile: { topPct: 46, heightPct: 17 }
          }
        },
        {
          index: "06",
          nameZh: "证言与常见问答",
          nameEn: "Proof & FAQ",
          layoutZh: "横向人像卡",
          layoutEn: "Portrait Row",
          noteZh: "商户创始人黑白肖像证言衔接细线分隔的常见问题折叠栏。",
          noteEn: "Founder portrait testimonials lead into clean accordion FAQs.",
          bounds: {
            desktop: { topPct: 66, heightPct: 18 },
            mobile: { topPct: 63, heightPct: 19 }
          }
        },
        {
          index: "07",
          nameZh: "底部转化与页脚",
          nameEn: "CTA & Footer",
          layoutZh: "多列矩阵",
          layoutEn: "Multi-Col Grid",
          noteZh: "收束至商户开户行动召唤，下方完整展开多列产品索引与监管声明。",
          noteEn: "Closing signup band over full multi-column sitemap and RBI disclosures.",
          bounds: {
            desktop: { topPct: 84, heightPct: 16 },
            mobile: { topPct: 82, heightPct: 18 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "费率定价页",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://razorpay.com/pricing/",
      desktopImg: "/catalog/razorpay/pages/pricing-desktop.webp",
      mobileImg: "/catalog/razorpay/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "延续品牌双蓝翼标志与统一导航项。",
          noteEn: "Consistent brand mark and primary navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.0 },
            mobile: { topPct: 0, heightPct: 0.6 }
          }
        },
        {
          index: "02",
          nameZh: "费率亮点首屏",
          nameEn: "Fee Hero",
          layoutZh: "左右图文",
          layoutEn: "2-Col Split",
          noteZh: "大号数字 2% 对比 0% 突出零建站年费优势，右配微笑商户照片。",
          noteEn: "Bold 2% vs 0% numerals spotlight flat fee structure beside merchant photo.",
          bounds: {
            desktop: { topPct: 1.0, heightPct: 11.0 },
            mobile: { topPct: 0.6, heightPct: 9.8 }
          }
        },
        {
          index: "03",
          nameZh: "优势与定制方案",
          nameEn: "Plans & Value",
          layoutZh: "双栏卡片",
          layoutEn: "2-Col Cards",
          noteZh: "清晰对比标准费率与企业大客户定制通道。",
          noteEn: "Compares standard pay-as-you-go rates with enterprise plans.",
          bounds: {
            desktop: { topPct: 12, heightPct: 22 },
            mobile: { topPct: 10.4, heightPct: 21.6 }
          }
        },
        {
          index: "04",
          nameZh: "支付方式费率表",
          nameEn: "Method Matrix",
          layoutZh: "网格图标卡",
          layoutEn: "Icon Matrix",
          noteZh: "分卡片、UPI、网银与国际卡整齐列明每项通道费率。",
          noteEn: "Card, UPI, netbanking, and FX rates organized in clean grid cells.",
          bounds: {
            desktop: { topPct: 34, heightPct: 20 },
            mobile: { topPct: 32, heightPct: 22 }
          }
        },
        {
          index: "05",
          nameZh: "结算周期与问答",
          nameEn: "Payouts & FAQ",
          layoutZh: "三列接列表",
          layoutEn: "3-Col + FAQ",
          noteZh: "说明标准与即时结算周期后衔接常见费率问答。",
          noteEn: "Standard vs instant settlement cards lead into fee FAQs.",
          bounds: {
            desktop: { topPct: 54, heightPct: 28 },
            mobile: { topPct: 54, heightPct: 26 }
          }
        },
        {
          index: "06",
          nameZh: "底部转化与页脚",
          nameEn: "CTA & Footer",
          layoutZh: "多列矩阵",
          layoutEn: "Multi-Col Grid",
          noteZh: "延续官网多列站点地图与合规脚注。",
          noteEn: "Standard multi-column sitemap and regulatory footnotes.",
          bounds: {
            desktop: { topPct: 82, heightPct: 18 },
            mobile: { topPct: 80, heightPct: 20 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "开发者文档",
      titleEn: "Docs",
      path: "/docs/",
      url: "https://razorpay.com/docs/",
      desktopImg: "/catalog/razorpay/pages/docs-desktop.webp",
      mobileImg: "/catalog/razorpay/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "文档中心顶栏提供快速搜索与接口参考入口。",
          noteEn: "Docs navbar exposes quick search and API reference shortcuts.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.5 },
            mobile: { topPct: 0, heightPct: 0.8 }
          }
        },
        {
          index: "02",
          nameZh: "文档搜索首屏",
          nameEn: "Docs Hero",
          layoutZh: "蓝底检索框",
          layoutEn: "Search Banner",
          noteZh: "蔚蓝渐变条承载文档标题与高频快速入门卡片。",
          noteEn: "Cobalt gradient strip frames docs search and quickstart tiles.",
          bounds: {
            desktop: { topPct: 1.5, heightPct: 16.5 },
            mobile: { topPct: 0.8, heightPct: 15.2 }
          }
        },
        {
          index: "03",
          nameZh: "支付与POS文档卡",
          nameEn: "Payments & POS",
          layoutZh: "分组图标卡",
          layoutEn: "Grouped Cards",
          noteZh: "清晰分类线上支付网关、结账页与线下终端硬件集成文档。",
          noteEn: "Groups payment gateway, checkout, and POS hardware SDK guides.",
          bounds: {
            desktop: { topPct: 18, heightPct: 34 },
            mobile: { topPct: 16, heightPct: 32 }
          }
        },
        {
          index: "04",
          nameZh: "银行与生态集成",
          nameEn: "Banking & SDKs",
          layoutZh: "双列模块",
          layoutEn: "2-Col Modules",
          noteZh: "展示企业账户 API 与主流建站插件合作矩阵。",
          noteEn: "Highlights banking APIs and turnkey ecommerce plugin guides.",
          bounds: {
            desktop: { topPct: 52, heightPct: 24 },
            mobile: { topPct: 48, heightPct: 26 }
          }
        },
        {
          index: "05",
          nameZh: "智能体与页脚",
          nameEn: "Agents & Footer",
          layoutZh: "深色接多列",
          layoutEn: "Dark + Footer",
          noteZh: "深青 AI 智能体接入条无缝收束至完整文档页脚。",
          noteEn: "Deep teal AI agents callout leads into complete docs footer.",
          bounds: {
            desktop: { topPct: 76, heightPct: 24 },
            mobile: { topPct: 74, heightPct: 26 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "hero",
      index: "01",
      nameZh: "首屏与品牌横幅",
      nameEn: "Hero Banner",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/razorpay/sections/01-hero.webp",
      noteZh: "清爽纯白顶栏下承接高饱和钴蓝主视觉、商户人像与核心行动按钮。",
      noteEn: "Crisp white header opens into bright cobalt hero, portrait, and main CTA."
    },
    {
      id: "suite",
      index: "02",
      nameZh: "金融产品矩阵",
      nameEn: "Finance Suite",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1350px)",
      img: "/catalog/razorpay/sections/02-suite.webp",
      noteZh: "模块化白卡井然呈现收单、订阅与实时对账工具界面。",
      noteEn: "Modular white cards organize checkout, subscription, and payout views."
    },
    {
      id: "industry",
      index: "03",
      nameZh: "行业定制场景",
      nameEn: "Industry Cases",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4700px)",
      img: "/catalog/razorpay/sections/03-industry.webp",
      noteZh: "真实行业配图搭配高对比钴蓝按钮，提升企业级说服力。",
      noteEn: "Real-world photography paired with crisp cobalt CTAs builds enterprise trust."
    },
    {
      id: "developer",
      index: "04",
      nameZh: "深色开发者区块",
      nameEn: "Developer Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 6950px)",
      img: "/catalog/razorpay/sections/04-built.webp",
      noteZh: "以深海青蓝全宽色带区分营销与技术语境，凸显代码集成效率。",
      noteEn: "Full-width deep teal slab shifts smoothly into developer code integration."
    },
    {
      id: "footer",
      index: "05",
      nameZh: "底部转化与页脚",
      nameEn: "Footer & CTA",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 11681px)",
      img: "/catalog/razorpay/sections/05-footer.webp",
      noteZh: "结构清晰的收尾行动带衔接完整多列索引与支付牌照合规声明。",
      noteEn: "Clean closing CTA over complete sitemap columns and payment disclosures."
    }
  ],
  measuredColors: [
    { roleZh: "纯白主画布", roleEn: "Canvas", cssVar: "--bg-canvas", hex: "#FFFFFF", share: "98.7%" },
    { roleZh: "金融钴蓝强调", roleEn: "Brand Cobalt", cssVar: "--accent-blue", hex: "#305EFF", share: "1.3%" },
    { roleZh: "主文字深海军", roleEn: "Primary Ink", cssVar: "--text-ink", hex: "#192839", share: "—" },
    { roleZh: "辅助钴蓝链接", roleEn: "Link Blue", cssVar: "--text-link", hex: "#2950DA", share: "—" },
    { roleZh: "浅灰蓝表层", roleEn: "Surface Tint", cssVar: "--bg-surface", hex: "#F4F7FC", share: "—" },
    { roleZh: "细边分割色", roleEn: "Border Line", cssVar: "--border-line", hex: "#D9E2EC", share: "—" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "TASA Orbiter Display SemiBold",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "600",
      lineHeight: "64px",
      tracking: "normal",
      cssSnippet: "font: 600 56px/1.14 'Plus Jakarta Sans', sans-serif;"
    },
    {
      level: "H2 Section",
      detectedFamily: "TASA Orbiter Display SemiBold",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "400",
      lineHeight: "56px",
      tracking: "normal",
      cssSnippet: "font: 400 48px/1.17 'Plus Jakarta Sans', sans-serif;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "600",
      lineHeight: "24px",
      tracking: "normal",
      cssSnippet: "font: 600 16px/1.5 'Inter', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "16.8px",
      tracking: "-0.42px",
      cssSnippet: "font: 400 14px/1.2 'Inter', sans-serif; letter-spacing: -0.03em;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "主导航栏",
      targetEn: "Header Bar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 75px",
      cssSnippet: "height: 75px; background: #FFFFFF;"
    },
    {
      targetZh: "钴蓝主按钮",
      targetEn: "Primary Button",
      radius: "4px",
      border: "0px none",
      shadow: "none",
      extra: "pad: 12px 24px",
      cssSnippet: "padding: 12px 24px; border-radius: 4px; background: #305EFF; color: #FFFFFF;"
    },
    {
      targetZh: "产品特性卡片",
      targetEn: "Product Card",
      radius: "8px",
      border: "1px solid #D9E2EC",
      shadow: "0 4px 24px rgba(25,40,57,0.06)",
      cssSnippet: "border-radius: 8px; border: 1px solid #D9E2EC; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝主按钮",
      targetEn: "Primary Button",
      restBg: "#305EFF",
      restBorder: "1px solid #305EFF",
      restColor: "#FFFFFF",
      hoverBg: "#244BD6",
      hoverBorder: "1px solid #244BD6",
      hoverColor: "#FFFFFF",
      transition: "background 0.2s ease",
      cssSnippet: "transition: background 0.2s ease; &:hover { background: #244BD6; }"
    },
    {
      targetZh: "次级文字链接",
      targetEn: "Secondary Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#2950DA",
      hoverBg: "rgba(48,94,255,0.08)",
      hoverBorder: "none",
      hoverColor: "#1E3BB0",
      transition: "all 0.2s ease",
      cssSnippet: "transition: all 0.2s ease; &:hover { background: rgba(48,94,255,0.08); }"
    }
  ]
};
