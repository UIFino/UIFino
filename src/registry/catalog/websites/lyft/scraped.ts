import type { CatalogScrapedData } from "@/core/design-md";

export const lyftScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.lyft.com/",
      desktopImg: "/catalog/lyft/pages/home-desktop.webp",
      mobileImg: "/catalog/lyft/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "白底粉标简约导航栏",
          nameEn: "Clean Brand Navbar",
          layoutZh: "单行白顶栏",
          layoutEn: "Simple Bar",
          noteZh: "桌面与移动端均为 81px 清爽白底顶栏，左侧放置标志性 Lyft 矢量字标与深紫红（#820076）Get a ride 全圆角主按钮，右侧排列简洁入口与语言切换。",
          noteEn: "81px desktop and mobile white header featuring the iconic Lyft mark, deep-magenta (#820076) Get a ride pill CTA, concise nav items, and locale toggle.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.34 },
            mobile: { topPct: 0, heightPct: 1.04 }
          }
        },
        {
          index: "02",
          nameZh: "双栏城市出行主首屏",
          nameEn: "Split Ride Hero Banner",
          layoutZh: "左图右大标",
          layoutEn: "Split Hero",
          noteZh: "左侧满幅城市夜车实拍与柔和暖色光影衔接，右侧在纯白底上突出 60px RebelSansDisplay 深梅子墨标与紫红圆角主钮。",
          noteEn: "Left urban passenger photography paired against a clean white panel holding a 60px RebelSansDisplay headline and deep-magenta pill button.",
          bounds: {
            desktop: { topPct: 1.34, heightPct: 9.32 },
            mobile: { topPct: 1.04, heightPct: 7.67 }
          }
        },
        {
          index: "03",
          nameZh: "司机招募暖灰图文带",
          nameEn: "Driver Earnings Band",
          layoutZh: "左文右实拍",
          layoutEn: "2-Col Split",
          noteZh: "暖石米（#F1F0EC）底板柔和承接司机收入介绍与 Apply to drive 行动按钮，右侧配合车内自然光人物摄影。",
          noteEn: "Warm stone (#F1F0EC) band pairing flexible earnings copy and action pill with natural-light driver portrait photography.",
          bounds: {
            desktop: { topPct: 10.66, heightPct: 9.42 },
            mobile: { topPct: 8.71, heightPct: 8.92 }
          }
        },
        {
          index: "04",
          nameZh: "叫车流程与车型展示区",
          nameEn: "Booking Flow & Ride Types",
          layoutZh: "混合图文阵",
          layoutEn: "Mixed Showcase",
          noteZh: "纵向串联极简手机叫车界面演示、紫黑联名合作海报与多排 Standard / XL / Black 车型横向卡片。",
          noteEn: "Walks riders through mobile pickup booking, partner benefit callouts, and studio-clean vehicle tier cards.",
          bounds: {
            desktop: { topPct: 20.08, heightPct: 37.34 },
            mobile: { topPct: 17.63, heightPct: 41.94 }
          }
        },
        {
          index: "05",
          nameZh: "企业差旅与商务出行带",
          nameEn: "Lyft Business Showcase",
          layoutZh: "双栏暖灰带",
          layoutEn: "Business Split",
          noteZh: "在 #F1F0EC 暖灰底面上呈现企业级用车报表与通勤福利解决方案。",
          noteEn: "Warm #F1F0EC stone split section detailing corporate ride management, expensing, and commuter programs.",
          bounds: {
            desktop: { topPct: 57.42, heightPct: 9.43 },
            mobile: { topPct: 59.57, heightPct: 8.9 }
          }
        },
        {
          index: "06",
          nameZh: "安全保障图文模块",
          nameEn: "Safety Commitment Band",
          layoutZh: "左图右文案",
          layoutEn: "Image + Copy",
          noteZh: "以真实乘客上下车场景配合克制的文字阐述全天候行程保护与紧急求助能力。",
          noteEn: "Grounded real-world rider photography supporting calm copy on real-time safety tools and 24/7 support.",
          bounds: {
            desktop: { topPct: 66.85, heightPct: 6.78 },
            mobile: { topPct: 68.47, heightPct: 8.15 }
          }
        },
        {
          index: "07",
          nameZh: "无障碍出行承诺模块",
          nameEn: "Accessible Rides Band",
          layoutZh: "左文右实拍",
          layoutEn: "Copy + Image",
          noteZh: "镜像双栏排布轮椅协助与无障碍接送服务说明，保持整体视觉温润平等。",
          noteEn: "Mirrored two-column layout highlighting wheelchair-accessible vehicle options and inclusive transit design.",
          bounds: {
            desktop: { topPct: 73.63, heightPct: 6.8 },
            mobile: { topPct: 76.62, heightPct: 7.35 }
          }
        },
        {
          index: "08",
          nameZh: "扫码下载区与多栏页脚",
          nameEn: "QR Download & Footer",
          layoutZh: "双码加页脚",
          layoutEn: "QR + Footer",
          noteZh: "先以双二维码卡片引导下载乘客端与司机端应用，底部 #EBEDED 浅灰多栏页脚收拢完整目录与合规链接。",
          noteEn: "Dual QR code download cards leading into a crisp #EBEDED multi-column footer covering riders, drivers, and legal terms.",
          bounds: {
            desktop: { topPct: 80.43, heightPct: 19.57 },
            mobile: { topPct: 83.97, heightPct: 16.03 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "lyft-sec-01",
      index: "01",
      nameZh: "白底简约顶栏与紫红胶囊钮",
      nameEn: "Clean Header & Magenta Pill",
      selector: "<header>",
      bbox: "1440 × 81px (y: 0px)",
      img: "/catalog/lyft/sections/01-header.webp",
      noteZh: "81px 高纯白顶栏以深紫红（#820076）48px 全圆角主按钮清晰锚定核心叫车动作。",
      noteEn: "81px crisp white navbar pairing the iconic Lyft mark with a high-contrast #820076 Get a ride pill button."
    },
    {
      id: "lyft-sec-02",
      index: "02",
      nameZh: "实拍夜乘与大字首屏",
      nameEn: "Split Ride Hero Banner",
      selector: "<section>",
      bbox: "1440 × 565px (y: 81px)",
      img: "/catalog/lyft/sections/02-section.webp",
      noteZh: "60px RebelSansDisplay 深梅墨字（#1D0C17）搭配暖调乘客实景，现代清爽不聒噪。",
      noteEn: "60px RebelSansDisplay headline in #1D0C17 ink balanced against atmospheric rider photography."
    },
    {
      id: "lyft-sec-03",
      index: "03",
      nameZh: "暖石米底司机收入引导带",
      nameEn: "Driver Earnings Warm Band",
      selector: "<section>",
      bbox: "1440 × 571px (y: 646px)",
      img: "/catalog/lyft/sections/03-section.webp",
      noteZh: "#F1F0EC 暖灰石底与车内阳光人像共同营造友好透明的灵活接单氛围。",
      noteEn: "Soft #F1F0EC stone surface framing approachable driver earnings messaging and sunlit portrait photography."
    },
    {
      id: "lyft-sec-04",
      index: "04",
      nameZh: "三步叫车与产品界面演示",
      nameEn: "App Booking Flow Demo",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1217px)",
      img: "/catalog/lyft/sections/04-section.webp",
      noteZh: "留白充裕的纯白界面展陈清楚还原地图选点、预估价与车型确认流程。",
      noteEn: "Generous white canvas presenting the mobile map pickup, pricing, and confirmation sequence clearly."
    },
    {
      id: "lyft-sec-05",
      index: "05",
      nameZh: "企业出行方案双栏区",
      nameEn: "Lyft Business Solutions",
      selector: "<section>",
      bbox: "1440 × 572px (y: 3480px)",
      img: "/catalog/lyft/sections/05-section.webp",
      noteZh: "左文右图稳定栅格承接企业差旅管理与报销集成卖点。",
      noteEn: "Structured two-column band highlighting corporate transit controls and expense automation."
    },
    {
      id: "lyft-sec-06",
      index: "06",
      nameZh: "行程安全保障图文区块",
      nameEn: "Ride Safety Highlight",
      selector: "<section>",
      bbox: "1440 × 411px (y: 4052px)",
      img: "/catalog/lyft/sections/06-section.webp",
      noteZh: "克制的 411px 模块以实拍增强信任，无夸张警告色或冗余角标。",
      noteEn: "Calm 411px band relying on authentic photography and concise copy to communicate rider safety."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "78.0%"
    },
    {
      roleZh: "暖石米交替区块底",
      roleEn: "Warm Stone Surface",
      cssVar: "--brand-surface",
      hex: "#F1F0EC",
      share: "20.6%"
    },
    {
      roleZh: "深梅墨主标题文字",
      roleEn: "Deep Plum Ink",
      cssVar: "--brand-ink",
      hex: "#1D0C17",
      share: "0.9%"
    },
    {
      roleZh: "品牌深紫红主按钮",
      roleEn: "Magenta Brand Accent",
      cssVar: "--brand-accent",
      hex: "#820076",
      share: "0.6%"
    },
    {
      roleZh: "淡云灰页脚承托底",
      roleEn: "Cloud Gray Footer",
      cssVar: "--brand-footer",
      hex: "#EBEDED",
      share: "0.5%"
    },
    {
      roleZh: "中性灰梅细分割线",
      roleEn: "Muted Mauve Border",
      cssVar: "--brand-border",
      hex: "#B9B2B4",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "RebelSansDisplay",
      freeAlternative: "Plus Jakarta Sans",
      size: "60px",
      weight: "600",
      lineHeight: "66px (1.10)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1.1; color: #1D0C17;"
    },
    {
      level: "H2 Section",
      detectedFamily: "RebelSansText",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "600",
      lineHeight: "45px (1.25)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.25; color: #1D0C17;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Arial",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "-0.13px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.5; letter-spacing: -0.01em; color: #1D0C17;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深紫红全圆角胶囊主钮",
      targetEn: "Magenta Full-Pill CTA",
      radius: "48px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 48px · padding: 0 24px · bg #820076",
      cssSnippet:
        "height: 48px; padding: 0 24px; border-radius: 48px; background: #820076; color: #FFFFFF; border: 1px solid transparent; transition: opacity 0.2s;"
    },
    {
      targetZh: "暖石底圆角车型与二维码卡",
      targetEn: "Warm Stone Utility Card",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "bg #F1F0EC · generous interior padding",
      cssSnippet:
        "background: #F1F0EC; border-radius: 16px; padding: 24px; border: none; box-shadow: none;"
    },
    {
      targetZh: "极简纯白顶栏",
      targetEn: "Minimal White Navbar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 81px · full width",
      cssSnippet:
        "height: 81px; background: #FFFFFF; border-bottom: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深紫红主行动胶囊钮",
      targetEn: "Primary Magenta Pill",
      restBg: "#820076",
      restBorder: "#820076",
      restColor: "#FFFFFF",
      hoverBg: "#630059",
      hoverBorder: "#630059",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet:
        ".lyft-cta { background: #820076; color: #FFFFFF; border-radius: 48px; transition: background-color 200ms ease; }\n.lyft-cta:hover { background: #630059; }"
    },
    {
      targetZh: "深梅墨描边次级按钮",
      targetEn: "Secondary Outline Pill",
      restBg: "#FFFFFF",
      restBorder: "#1D0C17",
      restColor: "#1D0C17",
      hoverBg: "#1D0C17",
      hoverBorder: "#1D0C17",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet:
        ".lyft-outline { background: #FFFFFF; color: #1D0C17; border: 1px solid #1D0C17; border-radius: 48px; transition: all 180ms ease; }\n.lyft-outline:hover { background: #1D0C17; color: #FFFFFF; }"
    }
  ]
};
