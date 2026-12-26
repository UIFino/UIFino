import type { CatalogScrapedData } from "@/core/design-md";

export const ynabScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.ynab.com/",
      desktopImg: "/catalog/ynab/pages/home-desktop.webp",
      mobileImg: "/catalog/ynab/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "靛蓝波浪主视觉首屏",
          nameEn: "Indigo Wave Hero Stage",
          layoutZh: "左文右手机",
          layoutEn: "Split Hero",
          noteZh: "明快 #545BFE 靛蓝画布配 64px 饱满圆润标题、#AEE865 柠檬绿按钮与悬浮手机预算演示。",
          noteEn: "Vibrant #545BFE indigo stage pairing friendly 64px type with a #AEE865 lime CTA and mobile preview.",
          bounds: {
            desktop: { topPct: 0, heightPct: 17.0 },
            mobile: { topPct: 0, heightPct: 14.0 }
          }
        },
        {
          index: "02",
          nameZh: "权威背书与收益数据卡",
          nameEn: "Press Rail & Savings KPIs",
          layoutZh: "徽标加数据",
          layoutEn: "Press + KPIs",
          noteZh: "奶黄 #FEF9ED 画布先呈媒体标志带，再以清晰 2x2 大数字展示 90% / 91% / 70% / 93% 成效。",
          noteEn: "Warm #FEF9ED canvas hosting press logos above bold 2x2 customer outcome statistics.",
          bounds: {
            desktop: { topPct: 17.0, heightPct: 18.0 },
            mobile: { topPct: 14.0, heightPct: 19.0 }
          }
        },
        {
          index: "03",
          nameZh: "十分钟入门与真实故事",
          nameEn: "Onboarding & User Stories",
          layoutZh: "图文交替带",
          layoutEn: "Z-Pattern Flow",
          noteZh: "暖黄 #FDF3D2 轻松展现三步上手流程与充满生活气息的用户反馈。",
          noteEn: "Soft custard #FDF3D2 bands guiding visitors through onboarding steps and warm testimonials.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 33.0 },
            mobile: { topPct: 33.0, heightPct: 35.0 }
          }
        },
        {
          index: "04",
          nameZh: "曲线转化横幅与藏青页脚",
          nameEn: "Wave CTA & Navy Footer",
          layoutZh: "波浪暗页脚",
          layoutEn: "Wave + Footer",
          noteZh: "标志性蓝绿波浪插画衔接 #1C1F58 深藏青多列导航页脚。",
          noteEn: "Playful blue-lime wave banner leading into a grounded #1C1F58 midnight sitemap footer.",
          bounds: {
            desktop: { topPct: 68.0, heightPct: 32.0 },
            mobile: { topPct: 68.0, heightPct: 32.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.ynab.com/pricing",
      desktopImg: "/catalog/ynab/pages/pricing-desktop.webp",
      mobileImg: "/catalog/ynab/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "靛蓝定价首屏与透明卡片",
          nameEn: "Indigo Pricing Hero",
          layoutZh: "居中方案卡",
          layoutEn: "Pricing Hero",
          noteZh: "简洁呈现 34 天免费试用与清晰的月付/年付透明价格。",
          noteEn: "Friendly hero highlighting the 34-day free trial and simple transparent plans.",
          bounds: {
            desktop: { topPct: 0, heightPct: 24.0 },
            mobile: { topPct: 0, heightPct: 19.0 }
          }
        },
        {
          index: "02",
          nameZh: "价值说明、故事与问答",
          nameEn: "Value Story & FAQ List",
          layoutZh: "图文加问答",
          layoutEn: "Story + FAQ",
          noteZh: "暖黄底板以亲切图文与细线折叠问答打消用户付费疑虑。",
          noteEn: "Warm custard chapters combining friendly testimonials with a crisp FAQ accordion.",
          bounds: {
            desktop: { topPct: 24.0, heightPct: 50.0 },
            mobile: { topPct: 19.0, heightPct: 53.0 }
          }
        },
        {
          index: "03",
          nameZh: "波浪转化横幅与深蓝页脚",
          nameEn: "Wave CTA & Navy Footer",
          layoutZh: "波浪暗页脚",
          layoutEn: "Wave + Footer",
          noteZh: "复用首页标志性靛蓝波浪与 #1C1F58 深藏青多列页脚。",
          noteEn: "Reuses the home page's signature wave CTA and #1C1F58 navy footer.",
          bounds: {
            desktop: { topPct: 74.0, heightPct: 26.0 },
            mobile: { topPct: 72.0, heightPct: 28.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "What's New",
      path: "/whats-new",
      url: "https://www.ynab.com/whats-new",
      desktopImg: "/catalog/ynab/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/ynab/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "版本动态时间轴",
          nameEn: "Release Timeline Feed",
          layoutZh: "单栏时间轴",
          layoutEn: "Release Feed",
          noteZh: "奶黄纸面清晰排布产品新功能插画卡与简洁更新说明。",
          noteEn: "Clean chronological feed illustrating recent budgeting app improvements.",
          bounds: {
            desktop: { topPct: 0, heightPct: 86.0 },
            mobile: { topPct: 0, heightPct: 84.0 }
          }
        },
        {
          index: "02",
          nameZh: "深藏青多列页脚",
          nameEn: "Midnight Navy Footer",
          layoutZh: "暗蓝多列脚",
          layoutEn: "Navy Footer",
          noteZh: "稳重收尾多列站点导航。",
          noteEn: "Consistent #1C1F58 multi-column footer.",
          bounds: {
            desktop: { topPct: 86.0, heightPct: 14.0 },
            mobile: { topPct: 84.0, heightPct: 16.0 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心功能",
      titleEn: "Features",
      path: "/features",
      url: "https://www.ynab.com/features",
      desktopImg: "/catalog/ynab/pages/features-desktop.jpg",
      mobileImg: "/catalog/ynab/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "靛蓝功能导览首屏",
          nameEn: "Features Hero Stage",
          layoutZh: "居中靛蓝屏",
          layoutEn: "Features Hero",
          noteZh: "明快靛蓝波浪引入零基预算核心方法论。",
          noteEn: "Bold indigo hero introducing YNAB's proactive money method.",
          bounds: {
            desktop: { topPct: 0, heightPct: 16.0 },
            mobile: { topPct: 0, heightPct: 13.0 }
          }
        },
        {
          index: "02",
          nameZh: "贷款计算、目标与报表模块",
          nameEn: "Tools & Calculators Grid",
          layoutZh: "图文交替带",
          layoutEn: "Feature Split",
          noteZh: "交替展示银行直连、贷款模拟器与自定义目标进度卡片。",
          noteEn: "Alternating light modules detailing bank sync, loan planners, and progress goals.",
          bounds: {
            desktop: { topPct: 16.0, heightPct: 68.0 },
            mobile: { topPct: 13.0, heightPct: 69.0 }
          }
        },
        {
          index: "03",
          nameZh: "波浪转化与深蓝页脚",
          nameEn: "Wave CTA & Navy Footer",
          layoutZh: "波浪暗页脚",
          layoutEn: "Wave + Footer",
          noteZh: "收尾于标志性波浪横幅与深藏青页脚。",
          noteEn: "Signature closing wave CTA and #1C1F58 navy footer.",
          bounds: {
            desktop: { topPct: 84.0, heightPct: 16.0 },
            mobile: { topPct: 82.0, heightPct: 18.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ynab-sec-01",
      index: "01",
      nameZh: "靛蓝波浪个人理财首屏",
      nameEn: "Indigo Wave Budget Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/ynab/sections/01-section.webp",
      noteZh: "#545BFE 靛蓝与 #AEE865 柠檬绿按钮形成活泼友好的个人财务气质。",
      noteEn: "Vibrant #545BFE indigo canvas sparked by a high-contrast #AEE865 lime CTA."
    },
    {
      id: "ynab-sec-02",
      index: "02",
      nameZh: "权威媒体背书标志带",
      nameEn: "Press & Award Logo Rail",
      selector: "<section>",
      bbox: "1440 × 114px (y: 976px)",
      img: "/catalog/ynab/sections/02-section.webp",
      noteZh: "奶黄画布上紧凑排列多家权威媒体单色徽标。",
      noteEn: "Compact monochrome press strip resting cleanly on #FEF9ED butter cream."
    },
    {
      id: "ynab-sec-03",
      index: "03",
      nameZh: "四大用户成效数据卡片",
      nameEn: "Customer Outcome KPI Grid",
      selector: "<section>",
      bbox: "1440 × 636px (y: 1090px)",
      img: "/catalog/ynab/sections/03-section.webp",
      noteZh: "90% / 91% / 70% / 93% 醒目粗体数据直观验证产品价值。",
      noteEn: "Crisp 2x2 grid spotlighting 90%, 91%, 70%, and 93% member outcomes."
    },
    {
      id: "ynab-sec-04",
      index: "04",
      nameZh: "十分钟轻松入门演示块",
      nameEn: "10-Minute Onboarding Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1726px)",
      img: "/catalog/ynab/sections/04-section.webp",
      noteZh: "温暖奶黄底板降低理财门槛，搭配多端真实预算分配界面。",
      noteEn: "Approachable custard-cream layout easing users into proactive budgeting."
    },
    {
      id: "ynab-sec-05",
      index: "05",
      nameZh: "用户储蓄成果实证模块",
      nameEn: "Savings Milestone Proof",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2900px)",
      img: "/catalog/ynab/sections/05-section.webp",
      noteZh: "清晰图表与亲切插画结合，呈现平均储蓄增长轨迹。",
      noteEn: "Friendly visual charts reinforcing tangible average savings gains."
    },
    {
      id: "ynab-sec-06",
      index: "06",
      nameZh: "蓝绿波浪转化横幅",
      nameEn: "Wave Illustration Closing CTA",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4146px)",
      img: "/catalog/ynab/sections/06-section.webp",
      noteZh: "活泼曲线与深藏青底部自然衔接，收尾记忆点鲜明。",
      noteEn: "Playful cobalt-and-lime wave curves anchoring the closing free-trial banner."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖奶黄全局主画布",
      roleEn: "Warm Cream Canvas",
      cssVar: "--ynab-cream",
      hex: "#FEF9ED",
      share: "35.1%"
    },
    {
      roleZh: "招牌靛蓝首屏主舞台",
      roleEn: "YNAB Electric Indigo",
      cssVar: "--ynab-indigo",
      hex: "#545BFE",
      share: "33.3%"
    },
    {
      roleZh: "蛋奶黄辅助分区底板",
      roleEn: "Custard Tint Surface",
      cssVar: "--ynab-custard",
      hex: "#FDF3D2",
      share: "16.4%"
    },
    {
      roleZh: "纯净白内容卡片底色",
      roleEn: "Pure White Surface",
      cssVar: "--ynab-white",
      hex: "#FFFFFF",
      share: "7.6%"
    },
    {
      roleZh: "深藏青主文字与页脚",
      roleEn: "Midnight Navy Ink",
      cssVar: "--ynab-navy",
      hex: "#1C1F58",
      share: "6.4%"
    },
    {
      roleZh: "柠檬绿主按钮强调色",
      roleEn: "Sprout Lime CTA",
      cssVar: "--ynab-lime",
      hex: "#AEE865",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Wishfarm Semibold",
      freeAlternative: "Bricolage Grotesque",
      size: "64px",
      weight: "600",
      lineHeight: "68.48px (1.07)",
      tracking: "-0.64px (-0.01em)",
      cssSnippet: 'font-family: "Bricolage Grotesque", system-ui, sans-serif; font-size: 64px; font-weight: 600; line-height: 1.07; letter-spacing: -0.01em; color: #FEF9ED;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Wishfarm Semibold",
      freeAlternative: "Bricolage Grotesque",
      size: "40px",
      weight: "600",
      lineHeight: "44px (1.10)",
      tracking: "-0.48px (-0.012em)",
      cssSnippet: 'font-family: "Bricolage Grotesque", system-ui, sans-serif; font-size: 40px; font-weight: 600; line-height: 1.1; color: #1C1F58;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Figtree",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "DM Sans", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #4F5278;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "19.5px (1.50)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; color: #1C1F58;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "6px 圆角柠檬绿主按钮（Start Your Free Trial）",
      targetEn: "6px Sprout Lime Primary CTA",
      radius: "6px",
      border: "2px solid #AEE865",
      shadow: "none",
      extra: "height: 52px · ink #1C1F58",
      cssSnippet: "height: 52px; padding: 0 20px; border-radius: 6px; background: #AEE865; border: 2px solid #AEE865; color: #1C1F58; font-size: 16px; font-weight: 600;"
    },
    {
      targetZh: "奶黄波浪成效指标卡片",
      targetEn: "Custard Outcome KPI Card",
      radius: "16px",
      border: "1px solid #EAE0C2",
      shadow: "none",
      extra: "background: #FDF3D2 · friendly tone",
      cssSnippet: "border-radius: 16px; background: #FDF3D2; border: 1px solid #EAE0C2; padding: 28px;"
    },
    {
      targetZh: "深藏青页脚容器",
      targetEn: "Midnight Navy Footer Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #1C1F58 · wave edge",
      cssSnippet: "background: #1C1F58; color: #FEF9ED; padding: 64px 0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "柠檬绿深藏青字主按钮",
      targetEn: "Lime-Navy Primary Button",
      restBg: "#AEE865",
      restBorder: "#AEE865",
      restColor: "#1C1F58",
      hoverBg: "#9CD94D",
      hoverBorder: "#9CD94D",
      hoverColor: "#141840",
      transition: "180ms ease",
      cssSnippet: ".ynab-btn { background: #AEE865; color: #1C1F58; border-radius: 6px; transition: all 180ms ease; }\n.ynab-btn:hover { background: #9CD94D; }"
    },
    {
      targetZh: "浅底藏青描边次级按钮",
      targetEn: "Navy Outline Button",
      restBg: "transparent",
      restBorder: "#1C1F58",
      restColor: "#1C1F58",
      hoverBg: "#1C1F58",
      hoverBorder: "#1C1F58",
      hoverColor: "#FEF9ED",
      transition: "180ms ease",
      cssSnippet: ".ynab-ghost { border: 2px solid #1C1F58; color: #1C1F58; border-radius: 6px; transition: all 180ms ease; }\n.ynab-ghost:hover { background: #1C1F58; color: #FEF9ED; }"
    }
  ]
};
