import type { CatalogScrapedData } from "@/core/design-md";

export const protonScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://proton.me/",
      desktopImg: "/catalog/proton/pages/home-desktop.jpg",
      mobileImg: "/catalog/proton/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅底顶栏",
          nameEn: "Minimal Light Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 48px，透明浮层于淡紫渐变首屏之上，左置 Proton 品牌标，中列产品入口，右置登录与紫色全圆胶囊主钮。",
          noteEn: "Measured 48px transparent header floating over the lavender hero wash, pairing the Proton wordmark with dropdown links and a purple pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.46 },
            mobile: { topPct: 0, heightPct: 0.34 }
          }
        },
        {
          index: "02",
          nameZh: "衬线首屏与生态徽标",
          nameEn: "Serif Hero & Ecosystem",
          layoutZh: "居中接徽标",
          layoutEn: "Hero + Suite Bar",
          noteZh: "60px 瑞士衬线标题居中呈现隐私主张，下方衔接六款产品圆角图标带与媒体权威背书徽标栏。",
          noteEn: "Centered 60px ProtonSerif headline stating the privacy pledge above the rounded product icon dock and press trust strip.",
          bounds: {
            desktop: { topPct: 0.46, heightPct: 8.43 },
            mobile: { topPct: 0.34, heightPct: 7.38 }
          }
        },
        {
          index: "03",
          nameZh: "通信与云盘双栏展示",
          nameEn: "Mail & Drive Showcase",
          layoutZh: "双栏图文列",
          layoutEn: "2-Col Product",
          noteZh: "纯白画布交替排布 Proton Mail、Calendar、VPN 与 Drive 实景界面卡片，突出端到端加密与跨端扫码体验。",
          noteEn: "Crisp white canvas alternating Proton Mail, Calendar, VPN, and Drive UI mockups with concise feature lists and QR download prompts.",
          bounds: {
            desktop: { topPct: 8.89, heightPct: 15.3 },
            mobile: { topPct: 7.72, heightPct: 18.16 }
          }
        },
        {
          index: "04",
          nameZh: "安全防护与企业方案",
          nameEn: "Defense & Business Grid",
          layoutZh: "图文接三卡",
          layoutEn: "Cards + Enterprise",
          noteZh: "涵盖 Pass 密码管理、机密会议与多端防护演示，衔接深色引述卡与面向企业团队的隐私办公方案区。",
          noteEn: "Covers Proton Pass, confidential meetings, and user quote cards transitioning into the business privacy showcase.",
          bounds: {
            desktop: { topPct: 24.19, heightPct: 26.81 },
            mobile: { topPct: 25.88, heightPct: 24.12 }
          }
        },
        {
          index: "05",
          nameZh: "瑞士隐私承诺与公益",
          nameEn: "Swiss Trust & Mission",
          layoutZh: "数据接实拍",
          layoutEn: "Mission + Stats",
          noteZh: "强调用户数据主权、开源审计与非营利基金会背景，辅以淡紫光晕承托超过 1 亿用户的规模背书。",
          noteEn: "Highlights Swiss jurisdiction, open-source audits, and foundation ownership framed by a soft violet halo and 100M+ user stat.",
          bounds: {
            desktop: { topPct: 51, heightPct: 27 },
            mobile: { topPct: 50, heightPct: 30 }
          }
        },
        {
          index: "06",
          nameZh: "深紫转化带与页脚",
          nameEn: "Violet CTA & Footer",
          layoutZh: "深幅接页脚",
          layoutEn: "CTA + Footer",
          noteZh: "底端先以深靛紫全幅横幅收口注册行动，再过渡至清爽浅色多列产品目录、语言选择器与合规声明页脚。",
          noteEn: "Full-width deep indigo conversion banner descending into a clean multi-column sitemap footer with language switcher and legal links.",
          bounds: {
            desktop: { topPct: 78, heightPct: 22 },
            mobile: { topPct: 80, heightPct: 20 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://proton.me/pricing",
      desktopImg: "/catalog/proton/pages/pricing-desktop.webp",
      mobileImg: "/catalog/proton/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅底顶栏",
          nameEn: "Minimal Light Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 48px，定价页保持全站一致的清爽导航与紫色胶囊注册按钮。",
          noteEn: "Measured 48px header maintaining consistent navigation and purple pill signup CTA across pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.04 },
            mobile: { topPct: 0, heightPct: 0.78 }
          }
        },
        {
          index: "02",
          nameZh: "个人与家庭套餐卡",
          nameEn: "Personal & Family Tiers",
          layoutZh: "三列套餐卡",
          layoutEn: "3-Col Plan Cards",
          noteZh: "居中衬线标题配周期切换器，下方以精细描边与柔和紫框突出推荐的 Proton Unlimited 核心组合卡。",
          noteEn: "Centered serif heading and billing toggle crowning bordered tier cards with a violet highlight around Proton Unlimited.",
          bounds: {
            desktop: { topPct: 1.04, heightPct: 23.85 },
            mobile: { topPct: 0.78, heightPct: 34.26 }
          }
        },
        {
          index: "03",
          nameZh: "全产品功能对比矩阵",
          nameEn: "Feature Comparison Grid",
          layoutZh: "多列对比表",
          layoutEn: "Compare Matrix",
          noteZh: "逐行展开 Mail、Calendar、Drive、VPN 与 Pass 的容量配额与加密权限，用深紫实心勾点建立扫描秩序。",
          noteEn: "Row-by-row comparison matrix across Mail, Calendar, Drive, VPN, and Pass quotas with high-contrast violet check indicators.",
          bounds: {
            desktop: { topPct: 24.89, heightPct: 32.49 },
            mobile: { topPct: 35.04, heightPct: 32.57 }
          }
        },
        {
          index: "04",
          nameZh: "企业加密方案横幅",
          nameEn: "Business Plan Banner",
          layoutZh: "深紫全幅卡",
          layoutEn: "Dark Promo Band",
          noteZh: "深靛紫背景（#372580/#1B1340）圆角大卡分流团队客户，配亮紫胶囊钮引导至企业套件页。",
          noteEn: "Deep indigo rounded card routing team buyers to Proton for Business with an electric-violet pill button.",
          bounds: {
            desktop: { topPct: 57.38, heightPct: 8.77 },
            mobile: { topPct: 67.61, heightPct: 5.21 }
          }
        },
        {
          index: "05",
          nameZh: "常见问答与全局页脚",
          nameEn: "FAQ & Global Footer",
          layoutZh: "折叠接页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "细灰线折叠列表解答计费与退款问题，底端收束于多列产品目录与瑞士版权页脚。",
          noteEn: "Hairline-separated FAQ accordion covering billing and refunds, closing into the multi-column product sitemap footer.",
          bounds: {
            desktop: { topPct: 66.15, heightPct: 33.85 },
            mobile: { topPct: 72.82, heightPct: 27.18 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "proton-sec-01",
      index: "01",
      selector: "<div>",
      bbox: "1440 × 391px (y: 0px)",
      img: "/catalog/proton/sections/01-div.webp",
      nameZh: "淡紫雾面衬线首屏区",
      nameEn: "Lavender Serif Hero Band",
      noteZh: "顶部铺陈轻盈淡紫渐变底光，60px ProtonSerif 深紫大标题配全圆胶囊主次按钮直击隐私主题。",
      noteEn: "Airy lavender radial wash framing the 60px deep-violet ProtonSerif headline and pill-shaped primary/secondary CTAs."
    },
    {
      id: "proton-sec-02",
      index: "02",
      selector: "<div>",
      bbox: "1440 × 283px (y: 391px)",
      img: "/catalog/proton/sections/02-div.webp",
      nameZh: "六大产品家族图标带",
      nameEn: "6-App Product Icon Dock",
      noteZh: "横向等距排列 Mail、Calendar、Drive、VPN、Pass 与 Wallet 圆角方块徽标，一眼建立全套生态认知。",
      noteEn: "Evenly spaced row of rounded product app tiles covering Mail, Calendar, Drive, VPN, Pass, and Wallet."
    },
    {
      id: "proton-sec-03",
      index: "03",
      selector: "<div>",
      bbox: "1440 × 260px (y: 674px)",
      img: "/catalog/proton/sections/03-div.webp",
      nameZh: "全球媒体权威背书带",
      nameEn: "Global Press Trust Strip",
      noteZh: "纯净白底横向陈列多家国际科技与财经媒体徽标，以极低视觉噪音建立瑞士安全品牌信任感。",
      noteEn: "Clean white horizontal strip showcasing press and independent rating badges to reinforce privacy credibility."
    },
    {
      id: "proton-sec-04",
      index: "04",
      selector: "<div>",
      bbox: "1440 × 728px (y: 934px)",
      img: "/catalog/proton/sections/04-div.webp",
      nameZh: "通信与加密邮件双栏卡",
      nameEn: "Private Comms Split View",
      noteZh: "左列功能切换清单与简短衬线副标，右列手机端实拍界面与扫码下载提示，节奏克制清晰。",
      noteEn: "Split feature selector on the left paired with a mobile interface showcase and QR app-download cue on the right."
    },
    {
      id: "proton-sec-05",
      index: "05",
      selector: "<div>",
      bbox: "1440 × 104px (y: 1662px)",
      img: "/catalog/proton/sections/05-div.webp",
      nameZh: "存储协作章节导语条",
      nameEn: "Drive Chapter Heading",
      noteZh: "单行居中 36px 衬线副标过渡至云盘协作章节，以充足留白拉出明确的信息呼吸节奏。",
      noteEn: "Centered 36px serif section heading introducing cloud storage and collaboration with generous whitespace."
    },
    {
      id: "proton-sec-06",
      index: "06",
      selector: "<div>",
      bbox: "1440 × 776px (y: 1766px)",
      img: "/catalog/proton/sections/06-div.webp",
      nameZh: "云盘与文档协同展示区",
      nameEn: "Proton Drive UI Showcase",
      noteZh: "柔和浅紫框架包裹高清晰度云盘与在线文档界面，搭配右侧精炼要点与圆角轮廓操作链接。",
      noteEn: "High-resolution Proton Drive and Docs workspace framed in soft tinted whitespace beside concise feature highlights."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "71.1%" },
    { roleZh: "深靛紫品牌主色", roleEn: "Deep Indigo Primary", cssVar: "--brand-indigo", hex: "#372580", share: "24.3%" },
    { roleZh: "午夜紫暗底色", roleEn: "Midnight Violet Dark", cssVar: "--brand-dark", hex: "#1B1340", share: "3.0%" },
    { roleZh: "电光紫强调按钮", roleEn: "Electric Violet Accent", cssVar: "--brand-accent", hex: "#6D4AFF", share: "0.8%" },
    { roleZh: "极浅冷灰底层", roleEn: "Soft Slate Surface", cssVar: "--brand-surface", hex: "#F9FAFB", share: "0.7%" },
    { roleZh: "石板灰正文字色", roleEn: "Slate Body Muted", cssVar: "--brand-muted", hex: "#4A5565", share: "0.1%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ProtonSerif",
      freeAlternative: "Newsreader",
      size: "60px",
      weight: "400",
      lineHeight: "63.6px (1.06)",
      tracking: "-0.04em",
      cssSnippet: 'font-family: "Newsreader", serif; font-size: 60px; font-weight: 400; line-height: 1.06; letter-spacing: -0.04em; color: #372580;'
    },
    {
      level: "H2 Section",
      detectedFamily: "ProtonSerif",
      freeAlternative: "Newsreader",
      size: "36px",
      weight: "400",
      lineHeight: "41.8px (1.16)",
      tracking: "-0.04em",
      cssSnippet: 'font-family: "Newsreader", serif; font-size: 36px; font-weight: 400; line-height: 1.16; letter-spacing: -0.04em; color: #372580;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "ProtonSans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "600",
      lineHeight: "26px (1.63)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 600; line-height: 1.63; color: #372580;'
    },
    {
      level: "Body Copy",
      detectedFamily: "ProtonSans",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 14px; font-weight: 400; line-height: 1.57; color: #4A5565;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "透明轻量顶栏（48px）",
      targetEn: "Minimal Floating Header",
      radius: "0px",
      border: "0px solid transparent",
      shadow: "none",
      extra: "height: 48px · bg: transparent over hero wash",
      cssSnippet: "height: 48px; background: transparent; display: flex; align-items: center;"
    },
    {
      targetZh: "电光紫胶囊主按钮（Create account）",
      targetEn: "Electric Violet Pill CTA",
      radius: "9999px",
      border: "0px solid transparent",
      shadow: "none",
      extra: "padding: 0 16px · bg: #6D4AFF · fg: #FFFFFF",
      cssSnippet: "padding: 8px 16px; border-radius: 9999px; background: #6D4AFF; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "浅灰细描边产品与定价卡",
      targetEn: "Hairline Plan & Product Card",
      radius: "16px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "padding: 24px · recommended border: #6D4AFF",
      cssSnippet: "padding: 24px; border-radius: 16px; border: 1px solid #E5E7EB; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫胶囊主行动按钮",
      targetEn: "Electric Violet Pill CTA",
      restBg: "#6D4AFF",
      restBorder: "#6D4AFF",
      restColor: "#FFFFFF",
      hoverBg: "#5734E6",
      hoverBorder: "#5734E6",
      hoverColor: "#FFFFFF",
      transition: "150ms ease-out",
      cssSnippet: ".proton-cta { background: #6D4AFF; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease-out; }\n.proton-cta:hover { background: #5734E6; }"
    },
    {
      targetZh: "深靛紫导航与文字链接",
      targetEn: "Deep Indigo Nav Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#372580",
      hoverBg: "rgba(109, 74, 255, 0.08)",
      hoverBorder: "transparent",
      hoverColor: "#6D4AFF",
      transition: "150ms ease-out",
      cssSnippet: ".proton-link { color: #372580; transition: color 150ms ease-out, background-color 150ms ease-out; }\n.proton-link:hover { color: #6D4AFF; background: rgba(109, 74, 255, 0.08); }"
    }
  ]
};
