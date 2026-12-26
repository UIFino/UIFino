import type { CatalogScrapedData } from "@/core/design-md";

export const envoyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1296px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://envoy.com/",
      desktopImg: "/catalog/envoy/pages/home-desktop.webp",
      mobileImg: "/catalog/envoy/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白三段式导航顶栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "约 72px 白底导航栏，左侧珊瑚红 Envoy 字标，居中产品入口，右侧登录与珊瑚红演示按钮。",
          noteEn: "72px white navbar anchoring the coral Envoy mark left, clean menus center, and #FA4338 CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.89 },
            mobile: { topPct: 0, heightPct: 0.67 }
          }
        },
        {
          index: "02",
          nameZh: "靛紫首屏与客户标志墙",
          nameEn: "Indigo Hero & Logo Strip",
          layoutZh: "居中加背书",
          layoutEn: "Hero + Logos",
          noteZh: "高信赖靛紫（#4141A2）背景托举空间安全大标题、珊瑚红主按钮与单色全球企业标志墙。",
          noteEn: "Grounded indigo (#4141A2) stage framing workplace safety copy, coral CTA, and monochrome customer marks.",
          bounds: {
            desktop: { topPct: 0.89, heightPct: 12.11 },
            mobile: { topPct: 0.67, heightPct: 12.33 }
          }
        },
        {
          index: "03",
          nameZh: "靛紫套件卡与薄荷角色带",
          nameEn: "Suite Cards & Mint Roles",
          layoutZh: "分色卡片墙",
          layoutEn: "Color Card Grid",
          noteZh: "靛紫三列平台模块卡衔接柔雾薄荷绿（#DFFBE6）跨团队协作分区与冰蓝数据图表。",
          noteEn: "Indigo capability tiles transitioning into soft mint (#DFFBE6) role guides and ice-blue (#E0E8FF) data panels.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 55.0 },
            mobile: { topPct: 13.0, heightPct: 52.0 }
          }
        },
        {
          index: "04",
          nameZh: "珊瑚红证言与评价墙",
          nameEn: "Coral Quote & Proof Wall",
          layoutZh: "红底加评价",
          layoutEn: "Quote + Reviews",
          noteZh: "全幅珊瑚红（#FA4338）实名证言横带衔接深靛紫客户评分卡墙。",
          noteEn: "Vibrant coral (#FA4338) customer quote banner above verified peer-review grids.",
          bounds: {
            desktop: { topPct: 68.0, heightPct: 20.0 },
            mobile: { topPct: 65.0, heightPct: 21.0 }
          }
        },
        {
          index: "05",
          nameZh: "极简五列白色站点页脚",
          nameEn: "Clean White 5-Col Footer",
          layoutZh: "白底五列格",
          layoutEn: "5-Col Light Foot",
          noteZh: "清爽纯白底板整齐展开行动引导与五列站点地图导航。",
          noteEn: "Bright white footer aligning final trial CTA above a tidy 5-column link directory.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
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
      url: "https://envoy.com/pricing",
      desktopImg: "/catalog/envoy/pages/pricing-desktop.webp",
      mobileImg: "/catalog/envoy/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白三段式导航顶栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "保持 72px 统一顶栏结构，跨页串联定价对比与演示申请。",
          noteEn: "Persistent 72px navbar keeping plan navigation intuitive across desktop and mobile.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.83 },
            mobile: { topPct: 0, heightPct: 0.79 }
          }
        },
        {
          index: "02",
          nameZh: "四档位定价卡片矩阵",
          nameEn: "4-Tier Plan Comparison",
          layoutZh: "四等列卡片",
          layoutEn: "4-Col Tier Grid",
          noteZh: "清晰对比 Basic、Standard、Premium 与 Enterprise 档位，辅以细灰分隔功能项。",
          noteEn: "Structured 4-column tier grid contrasting Basic through Enterprise with clean hairline lists.",
          bounds: {
            desktop: { topPct: 1.83, heightPct: 58.17 },
            mobile: { topPct: 0.79, heightPct: 59.21 }
          }
        },
        {
          index: "03",
          nameZh: "靛紫问答带与白色页脚",
          nameEn: "Indigo FAQs & Light Footer",
          layoutZh: "问答加目录",
          layoutEn: "FAQs + Footer",
          noteZh: "深靛紫手风琴常见问题收束至极简白底五列目录页脚。",
          noteEn: "Indigo accordion pricing FAQs closing into the unified light 5-column sitemap.",
          bounds: {
            desktop: { topPct: 60.0, heightPct: 40.0 },
            mobile: { topPct: 60.0, heightPct: 40.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "envoy-sec-01",
      index: "01",
      nameZh: "靛紫安全空间首屏舞台",
      nameEn: "Indigo Workplace Hero Stage",
      selector: "<section>",
      bbox: "1440 × 784px (y: 0px)",
      img: "/catalog/envoy/sections/01-section.webp",
      noteZh: "沉稳靛紫（#4141A2）与珊瑚红（#FA4338）按钮形成利落撞色，传递现代办公安全感。",
      noteEn: "Deep #4141A2 indigo stage accented by sharp #FA4338 coral CTA and crisp photography."
    },
    {
      id: "envoy-sec-02",
      index: "02",
      nameZh: "单色企业客户标志横条",
      nameEn: "Enterprise Trust Logo Strip",
      selector: "<div>",
      bbox: "1440 × 142px (y: 784px)",
      img: "/catalog/envoy/sections/02-div.webp",
      noteZh: "紧贴首屏下缘等距排布单色徽标，迅速建立 B2B 信任基线。",
      noteEn: "Evenly paced monochrome logos anchoring trust immediately below the hero."
    },
    {
      id: "envoy-sec-03",
      index: "03",
      nameZh: "一体化合规平台卡片阵",
      nameEn: "Compliant Ops Card Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 926px)",
      img: "/catalog/envoy/sections/03-section.webp",
      noteZh: "靛紫底面承托冰蓝与纯白圆角功能卡，直观呈现访客登记、门禁与应急管理。",
      noteEn: "Ice-blue and white feature cards over #4141A2 outlining visitor and security ops."
    },
    {
      id: "envoy-sec-04",
      index: "04",
      nameZh: "薄荷绿跨角色协同分区",
      nameEn: "Mint Workplace Roles Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2588px)",
      img: "/catalog/envoy/sections/04-section.webp",
      noteZh: "清透薄荷绿（#DFFBE6）色带配圆角插画头像，清晰区分安保、行政与 IT 角色价值。",
      noteEn: "Fresh #DFFBE6 mint stage highlighting value across security, facilities, and IT teams."
    },
    {
      id: "envoy-sec-05",
      index: "05",
      nameZh: "空间数据分析图文双栏",
      nameEn: "Smarter Spaces Data Split",
      selector: "<section>",
      bbox: "1440 × 511px (y: 4016px)",
      img: "/catalog/envoy/sections/05-section.webp",
      noteZh: "冰蓝浅底（#E0E8FF）简洁呈现空间利用率统计与预测界面。",
      noteEn: "Soft ice-blue (#E0E8FF) data callout spotlighting occupancy telemetry."
    },
    {
      id: "envoy-sec-06",
      index: "06",
      nameZh: "工具生态集成徽标网格",
      nameEn: "Ecosystem Integration Grid",
      selector: "<section>",
      bbox: "1440 × 804px (y: 4527px)",
      img: "/catalog/envoy/sections/06-section.webp",
      noteZh: "纯白图标矩阵规整展示高频门禁、日历与即时通讯集成能力。",
      noteEn: "Balanced logo grid showcasing native access-control, calendar, and chat integrations."
    }
  ],
  measuredColors: [
    { roleZh: "纯净白主画布", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "29.1%" },
    { roleZh: "沉稳靛紫主色带", roleEn: "Signature Indigo Band", cssVar: "--brand-accent", hex: "#4141A2", share: "24.3%" },
    { roleZh: "薄荷浅绿角色底", roleEn: "Fresh Mint Surface", cssVar: "--brand-mint", hex: "#DFFBE6", share: "12.8%" },
    { roleZh: "柔雾冰蓝模块底", roleEn: "Ice-Blue Wash", cssVar: "--brand-ice", hex: "#E0E8FF", share: "11.2%" },
    { roleZh: "极浅灰蓝背景带", roleEn: "Pale Sky Surface", cssVar: "--brand-surface", hex: "#F0F4FF", share: "7.2%" },
    { roleZh: "标志珊瑚红强调", roleEn: "Coral Red CTA", cssVar: "--brand-coral", hex: "#FA4338", share: "7.1%" },
    { roleZh: "柔紫蓝卡片辅底", roleEn: "Periwinkle Tint", cssVar: "--brand-periwinkle", hex: "#BDCDFF", share: "7.0%" },
    { roleZh: "亮电紫互动微标", roleEn: "Electric Indigo Accent", cssVar: "--brand-electric", hex: "#6161FF", share: "0.7%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Sofia Pro Semi Bold",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "600",
      lineHeight: "51.36px (1.07)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.07; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Sofia Pro Semi Bold",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "700",
      lineHeight: "40px (1.25)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 700; line-height: 1.25; color: #3F4450;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Sofia Pro Semi Bold",
      freeAlternative: "DM Sans",
      size: "24px",
      weight: "700",
      lineHeight: "30px (1.25)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 24px; font-weight: 700; line-height: 1.25; color: #4141A2;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Sofia Pro",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #3F4450;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "珊瑚红圆角主按钮",
      targetEn: "Coral Primary Button",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 46px · padding: 0 24px · bg: #FA4338",
      cssSnippet: "height: 46px; padding: 0 24px; border-radius: 6px; background: #FA4338; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "靛紫边框功能卡片",
      targetEn: "Indigo Outlined Card",
      radius: "12px",
      border: "1px solid #4141A2",
      shadow: "none",
      extra: "bg: #FFFFFF / #F0F4FF",
      cssSnippet: "background: #F0F4FF; border: 1px solid #4141A2; border-radius: 12px;"
    },
    {
      targetZh: "薄荷绿角色分类卡",
      targetEn: "Mint Role Band",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "bg: #DFFBE6 · color: #1F1F51",
      cssSnippet: "background: #DFFBE6; border-radius: 16px; color: #1F1F51;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "珊瑚红行动主按钮",
      targetEn: "Coral Primary CTA",
      restBg: "#FA4338",
      restBorder: "#FA4338",
      restColor: "#FFFFFF",
      hoverBg: "#DC3328",
      hoverBorder: "#DC3328",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".env-btn { background: #FA4338; color: #FFFFFF; border-radius: 6px; transition: background-color 200ms ease; }\n.env-btn:hover { background: #DC3328; }"
    },
    {
      targetZh: "靛紫描边模块卡片",
      targetEn: "Indigo Border Tile",
      restBg: "#FFFFFF",
      restBorder: "#4141A2",
      restColor: "#1F1F51",
      hoverBg: "#E0E8FF",
      hoverBorder: "#4141A2",
      hoverColor: "#1F1F51",
      transition: "180ms ease",
      cssSnippet: ".env-card { background: #FFFFFF; border: 1px solid #4141A2; border-radius: 12px; transition: all 180ms ease; }\n.env-card:hover { background: #E0E8FF; }"
    }
  ]
};
