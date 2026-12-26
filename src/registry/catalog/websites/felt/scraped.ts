import type { CatalogScrapedData } from "@/core/design-md";

export const feltScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "996px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://felt.com/",
      desktopImg: "/catalog/felt/pages/home-desktop.jpg",
      mobileImg: "/catalog/felt/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸透明顶栏",
          nameEn: "Transparent Linen Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 90px，无底边融入 #F4F2EA 暖麻纸底板，左侧呈现经典衬线 Felt 标，右侧收敛导航与炭黑圆角主钮。",
          noteEn: "90px borderless header resting directly on #F4F2EA linen ground with the serif Felt mark left and dark charcoal CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.77 },
            mobile: { topPct: 0, heightPct: 0.53 }
          }
        },
        {
          index: "02",
          nameZh: "编辑衬线首屏与地形插画",
          nameEn: "Editorial Serif Hero & Map Art",
          layoutZh: "左文右图加标",
          layoutEn: "2-Col + Logos",
          noteZh: "左栏 69px GT Alpina 常规字重负字距主标配炭黑/线框双钮，右栏叠放等高线制图画作，底端单行排布单色客户标。",
          noteEn: "Left 69px tight-tracked GT Alpina headline and crisp 4px buttons paired with right topographic artwork and monochrome client strip.",
          bounds: {
            desktop: { topPct: 0.77, heightPct: 8.48 },
            mobile: { topPct: 0.53, heightPct: 5.39 }
          }
        },
        {
          index: "03",
          nameZh: "全盘运营深色地图舞台",
          nameEn: "Live Operations GIS Stage",
          layoutZh: "标题加全幅台",
          layoutEn: "Title + Stage",
          noteZh: "46px 衬线章节标下方嵌入完整暗色卫星地图与右侧实时图层面板，以高反差画中画展示浏览器端 GIS 能力。",
          noteEn: "46px serif heading introducing a full-width dark satellite GIS canvas with live legend and layer controls.",
          bounds: {
            desktop: { topPct: 9.25, heightPct: 9.56 },
            mobile: { topPct: 5.92, heightPct: 3.75 }
          }
        },
        {
          index: "04",
          nameZh: "云端空间数据连接矩阵",
          nameEn: "Cloud Data Connector Grid",
          layoutZh: "左文右图标阵",
          layoutEn: "Split Icon Grid",
          noteZh: "左栏精炼阐述实时数据源接入，右侧以轻透无框徽标网格排列 Snowflake、Databricks、PostGIS 等生态标识。",
          noteEn: "Left editorial copy paired with a clean borderless grid of cloud warehouse and spatial connector badges.",
          bounds: {
            desktop: { topPct: 18.81, heightPct: 4.57 },
            mobile: { topPct: 9.67, heightPct: 4.41 }
          }
        },
        {
          index: "05",
          nameZh: "自然语言 AI 制图演示区",
          nameEn: "Prompt-Driven GIS AI Showcase",
          layoutZh: "左文右地形图",
          layoutEn: "2-Col Split",
          noteZh: "左侧以斜体强调词突出对话式空间分析，右侧渲染浅暖等高线坡度地图与悬浮指令流。",
          noteEn: "Italic-accented serif pitch on the left alongside a warm contour terrain map driven by natural-language GIS prompts.",
          bounds: {
            desktop: { topPct: 23.38, heightPct: 6.07 },
            mobile: { topPct: 14.08, heightPct: 6.28 }
          }
        },
        {
          index: "06",
          nameZh: "专业空间能力与外业协同",
          nameEn: "GIS Capabilities & Field Loop",
          layoutZh: "多卡加移动图",
          layoutEn: "Cards + Mobile",
          noteZh: "以暖白底卡片网格分列地理编码、等时圈与空间分析功能，衔接移动端外业采集双机模型图。",
          noteEn: "Structured capability cards for geocoding and spatial workflows followed by mobile field-to-office synchronization mockups.",
          bounds: {
            desktop: { topPct: 29.45, heightPct: 13.98 },
            mobile: { topPct: 20.36, heightPct: 16.03 }
          }
        },
        {
          index: "07",
          nameZh: "深炭业务架构与插画叙事",
          nameEn: "Dark Logic Stack & Collage",
          layoutZh: "暗带加插画群",
          layoutEn: "Dark Band + Art",
          noteZh: "切换至 #1C1B18 深炭通栏展现等轴测分层数据栈，随后回归暖麻纸底板铺陈彩绘拼贴画与行业客户证言。",
          noteEn: "Switches to a #1C1B18 charcoal band featuring isometric GIS layers before returning to linen for editorial collage and case quotes.",
          bounds: {
            desktop: { topPct: 43.43, heightPct: 25.07 },
            mobile: { topPct: 36.39, heightPct: 24.11 }
          }
        },
        {
          index: "08",
          nameZh: "安全合规暗带与地图画廊",
          nameEn: "Security Band & Map Gallery",
          layoutZh: "暗带加四列图",
          layoutEn: "Dark + 4-Col",
          noteZh: "深炭安全承诺通栏罗列合规认证徽章，下方四列实拍地图卡片展示城市规划、能源与物流案例。",
          noteEn: "Charcoal data-ownership and compliance strip leading into a 4-column gallery of live thematic maps.",
          bounds: {
            desktop: { topPct: 68.5, heightPct: 13.5 },
            mobile: { topPct: 60.5, heightPct: 18 }
          }
        },
        {
          index: "09",
          nameZh: "常见问题折叠与收尾转化",
          nameEn: "FAQ Accordion & Closing CTA",
          layoutZh: "双栏问答加钮",
          layoutEn: "FAQ + CTA Band",
          noteZh: "左标右列表排布 1px 细线分隔的问答折叠项，底部以居中衬线大标题与双按钮完成转化收口。",
          noteEn: "Hairline-divided FAQ accordion transitioning to a centered serif closing headline and dual conversion buttons.",
          bounds: {
            desktop: { topPct: 82, heightPct: 13.2 },
            mobile: { topPct: 78.5, heightPct: 14.7 }
          }
        },
        {
          index: "10",
          nameZh: "深炭多栏品牌页脚",
          nameEn: "Charcoal Sitemap Footer",
          layoutZh: "暗底多列目录",
          layoutEn: "Dark Footer",
          noteZh: "全幅 #1C1B18 深炭色底板收束白色 Felt 衬线标与多组精简产品、文档及社区站点链接。",
          noteEn: "Full-bleed #1C1B18 charcoal footer anchoring the white Felt wordmark and structured sitemap columns.",
          bounds: {
            desktop: { topPct: 95.2, heightPct: 4.8 },
            mobile: { topPct: 93.2, heightPct: 6.8 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://felt.com/pricing",
      desktopImg: "/catalog/felt/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/felt/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸透明顶栏",
          nameEn: "Transparent Linen Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 90px，跨路由延续 #F4F2EA 暖麻纸无边顶栏与炭黑主按钮。",
          noteEn: "Consistent 90px linen header carrying navigation links and primary sign-up button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.07 },
            mobile: { topPct: 0, heightPct: 0.86 }
          }
        },
        {
          index: "02",
          nameZh: "四档套餐卡与平台扩展带",
          nameEn: "4-Tier Cards & Platform Strip",
          layoutZh: "四列卡加通栏",
          layoutEn: "4-Col + Banner",
          noteZh: "Free / Team / Business / Enterprise 四档以 14% 墨黑细框对齐，主推档微调暖杏底色，下方衔接 Platform 定制通栏。",
          noteEn: "Four hairline-bordered plans (Free, Team, Business, Enterprise) with subtle tinted highlight above a full-width Platform strip.",
          bounds: {
            desktop: { topPct: 1.07, heightPct: 13.41 },
            mobile: { topPct: 0.86, heightPct: 26.95 }
          }
        },
        {
          index: "03",
          nameZh: "全量功能对比明细矩阵",
          nameEn: "Plan Comparison Matrix",
          layoutZh: "五列对账表",
          layoutEn: "5-Col Matrix",
          noteZh: "高密度横向 1px 浅墨分割线对齐四档功能配额、AI 工具与权限明细，重点列以微暖底纹区分。",
          noteEn: "Crisp hairline comparison matrix detailing map layers, AI queries, integrations, and enterprise controls across tiers.",
          bounds: {
            desktop: { topPct: 14.48, heightPct: 35.04 },
            mobile: { topPct: 27.81, heightPct: 29.19 }
          }
        },
        {
          index: "04",
          nameZh: "计费与权限问答长列表",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "单栏细线问答",
          layoutEn: "FAQ Accordion",
          noteZh: "以极简等宽间距与细底线列出席位、教育优惠、数据安全与账单常见问题。",
          noteEn: "Airy hairline-separated Q&A list covering seats, data ownership, billing, and academic plans.",
          bounds: {
            desktop: { topPct: 49.52, heightPct: 38.43 },
            mobile: { topPct: 57, heightPct: 29.5 }
          }
        },
        {
          index: "05",
          nameZh: "免费试用收尾转化带",
          nameEn: "Free Trial Closing CTA",
          layoutZh: "居中标加双钮",
          layoutEn: "Centered CTA",
          noteZh: "暖麻纸底板居中呈现衬线标语 Try it on your own data, free. 与实心炭黑主按钮。",
          noteEn: "Centered serif invitation ('Try it on your own data, free.') with compact 4px charcoal primary CTA.",
          bounds: {
            desktop: { topPct: 87.95, heightPct: 5.65 },
            mobile: { topPct: 86.5, heightPct: 4 }
          }
        },
        {
          index: "06",
          nameZh: "深炭多栏品牌页脚",
          nameEn: "Charcoal Sitemap Footer",
          layoutZh: "暗底多列目录",
          layoutEn: "Dark Footer",
          noteZh: "与首页一致的全幅 #1C1B18 深炭页脚，保持跨频道建筑收束感。",
          noteEn: "Identical #1C1B18 charcoal sitemap footer providing consistent route anchoring.",
          bounds: {
            desktop: { topPct: 93.6, heightPct: 6.4 },
            mobile: { topPct: 90.5, heightPct: 9.5 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://felt.com/login",
      desktopImg: "/catalog/felt/pages/login-desktop.webp",
      mobileImg: "/catalog/felt/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简居中登录栈",
          nameEn: "Minimal Centered Auth Stack",
          layoutZh: "单列居中栈",
          layoutEn: "Centered Form",
          noteZh: "左上角保留 Felt 衬线标，纯白留白画布正中纵向排列 Google SSO 线框按钮、邮箱输入框与标志性品红（#DF2B72）Next 主钮。",
          noteEn: "Clean white canvas with top-left Felt serif wordmark and centered Google SSO, email field, and signature magenta (#DF2B72) Next button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "felt-sec-01",
      index: "01",
      nameZh: "暖麻纸透明顶栏",
      nameEn: "Transparent Linen Header",
      selector: "<header>",
      bbox: "1440 × 90px (y: 0px)",
      img: "/catalog/felt/sections/01-header.webp",
      noteZh: "实测 90px 高度，零底边透明悬浮于 #F4F2EA 暖纸底色之上，配 34px 高炭黑圆角主按钮。",
      noteEn: "Measured 90px borderless header on #F4F2EA linen ground with 34px-tall #1C1B18 primary button."
    },
    {
      id: "felt-sec-02",
      index: "02",
      nameZh: "编辑衬线首屏与地图插画",
      nameEn: "Editorial Serif Hero & Map Art",
      selector: "<section>",
      bbox: "1440 × 840px (y: 90px)",
      img: "/catalog/felt/sections/02-section.webp",
      noteZh: "69px GT Alpina 衬线标题配 4px 微圆角主次按钮，右侧拼接彩绘矢量地形图，底部排布单色客户标。",
      noteEn: "69px GT Alpina serif title and 4px-radius CTA pair beside colorful cartographic artwork and monochrome client logos."
    },
    {
      id: "felt-sec-03",
      index: "03",
      nameZh: "全盘运营深色地图工作台",
      nameEn: "Live Operations GIS Canvas",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1085px)",
      img: "/catalog/felt/sections/03-section.webp",
      noteZh: "46px 衬线小节标引导高密度暗色卫星地图工作台，以明暗反差框定实时图层与图例工具栏。",
      noteEn: "46px serif section heading framing an embedded dark satellite map UI with live layer and legend chrome."
    },
    {
      id: "felt-sec-04",
      index: "04",
      nameZh: "云端空间数据连接矩阵",
      nameEn: "Live Data Connector Grid",
      selector: "<section>",
      bbox: "1440 × 536px (y: 2206px)",
      img: "/catalog/felt/sections/04-section.webp",
      noteZh: "左右分栏结构，右侧 4 列轻盈平铺主流数仓与空间数据库徽标，无冗余卡片外框与阴影。",
      noteEn: "Split narrative and borderless 4-column spatial warehouse connector grid directly on warm #F4F2EA linen."
    },
    {
      id: "felt-sec-05",
      index: "05",
      nameZh: "自然语言 AI 空间分析区",
      nameEn: "Prompt-Driven GIS AI Section",
      selector: "<section>",
      bbox: "1440 × 712px (y: 2742px)",
      img: "/catalog/felt/sections/05-section.webp",
      noteZh: "左侧衬线大字结合斜体强调词，右侧用暖调等高线模型可视化 AI 问答式地理计算流程。",
      noteEn: "Left italic-accented editorial heading paired with a warm contour terrain visual demonstrating prompt-to-GIS analysis."
    },
    {
      id: "felt-sec-06",
      index: "06",
      nameZh: "核心 GIS 超能力特性卡片",
      nameEn: "GIS Superpowers Feature Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3454px)",
      img: "/catalog/felt/sections/06-section.webp",
      noteZh: "纯白与暖纸微差卡片组配 14% 墨黑 1px 细描边与 17px 粗体小标，清晰分区展示实景制图能力。",
      noteEn: "Clean white and stone cards bounded by 1px 14%-ink hairlines and 17px bold Atlas Grotesk headings."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖麻纸全局画布",
      roleEn: "Warm Linen Canvas",
      cssVar: "--brand-canvas",
      hex: "#F4F2EA",
      share: "63.6%"
    },
    {
      roleZh: "深炭黑墨字与暗带底",
      roleEn: "Charcoal Ink & Dark Band",
      cssVar: "--brand-ink",
      hex: "#1C1B18",
      share: "15.8%"
    },
    {
      roleZh: "纯白卡片与登录底",
      roleEn: "Crisp White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "9.6%"
    },
    {
      roleZh: "地图暗色工作台底",
      roleEn: "Obsidian Map Stage",
      cssVar: "--brand-stage-dark",
      hex: "#101010",
      share: "6.6%"
    },
    {
      roleZh: "柔和暖石次级面板",
      roleEn: "Warm Stone Elevated",
      cssVar: "--brand-elevated",
      hex: "#ECEBE3",
      share: "2.1%"
    },
    {
      roleZh: "暖石墨正文说明字",
      roleEn: "Muted Stone Copy",
      cssVar: "--brand-muted",
      hex: "#55534C",
      share: "1.3%"
    },
    {
      roleZh: "制图深海蓝辅助色",
      roleEn: "Cartographic Slate Blue",
      cssVar: "--brand-map-blue",
      hex: "#1F3F66",
      share: "0.5%"
    },
    {
      roleZh: "品牌品红交互焦点色",
      roleEn: "Signature Felt Magenta",
      cssVar: "--brand-accent",
      hex: "#C72868",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GT Alpina",
      freeAlternative: "Newsreader",
      size: "69.12px",
      weight: "400",
      lineHeight: "70.5px (1.02)",
      tracking: "-1.38px (-0.02em)",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 69px; font-weight: 400; line-height: 1.02; letter-spacing: -0.02em; color: #1C1B18;"
    },
    {
      level: "H2 Section",
      detectedFamily: "GT Alpina",
      freeAlternative: "Newsreader",
      size: "46px",
      weight: "400",
      lineHeight: "48.8px (1.06)",
      tracking: "-0.69px (-0.015em)",
      cssSnippet:
        "font-family: \"Newsreader\", Georgia, serif; font-size: 46px; font-weight: 400; line-height: 1.06; letter-spacing: -0.015em; color: #1C1B18;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Atlas Grotesk",
      freeAlternative: "Inter",
      size: "17px",
      weight: "700",
      lineHeight: "24px (1.41)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 17px; font-weight: 700; line-height: 1.41; color: #1C1B18;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Atlas Grotesk",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "27.9px (1.55)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.55; color: #3A382F;"
    },
    {
      level: "GIS Meta & Labels",
      detectedFamily: "Atlas Grotesk",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "500",
      lineHeight: "18px (1.50)",
      tracking: "0.04em",
      cssSnippet:
        "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.04em; font-variant-numeric: tabular-nums;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "炭黑微圆角主按钮（Get started for free）",
      targetEn: "Charcoal 4px Primary CTA",
      radius: "4px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 34px · padding: 0 15px · bg #1C1B18",
      cssSnippet:
        "height: 34px; padding: 0 15px; border-radius: 4px; background: #1C1B18; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "定价方案与能力说明细框卡",
      targetEn: "Hairline Plan & Feature Card",
      radius: "8px",
      border: "1px solid rgba(28, 27, 24, 0.14)",
      shadow: "none",
      extra: "background: #FFFFFF / #ECEBE3 · flat border",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(28, 27, 24, 0.14); border-radius: 8px; box-shadow: none;"
    },
    {
      targetZh: "全幅无边暖麻纸顶栏",
      targetEn: "Borderless Linen Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 90px · transparent over #F4F2EA",
      cssSnippet:
        "height: 90px; background: transparent; border-bottom: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "炭黑圆角主按钮（Get started for free）",
      targetEn: "Primary Charcoal CTA",
      restBg: "#1C1B18",
      restBorder: "#1C1B18",
      restColor: "#FFFFFF",
      hoverBg: "#3A382F",
      hoverBorder: "#3A382F",
      hoverColor: "#FFFFFF",
      transition: "background 180ms ease",
      cssSnippet:
        ".felt-primary-btn { background: #1C1B18; color: #FFFFFF; border-radius: 4px; transition: background 180ms ease; }\n.felt-primary-btn:hover { background: #3A382F; }"
    },
    {
      targetZh: "线框次级按钮（Book a demo）",
      targetEn: "Hairline Secondary CTA",
      restBg: "#F4F2EA",
      restBorder: "#D3D0C5",
      restColor: "#1C1B18",
      hoverBg: "#ECEBE3",
      hoverBorder: "#1C1B18",
      hoverColor: "#1C1B18",
      transition: "180ms ease",
      cssSnippet:
        ".felt-secondary-btn { background: #F4F2EA; color: #1C1B18; border: 1px solid rgba(28,27,24,0.24); border-radius: 4px; transition: background 180ms ease, border-color 180ms ease; }\n.felt-secondary-btn:hover { background: #ECEBE3; border-color: #1C1B18; }"
    },
    {
      targetZh: "登录页品红确认按钮（Next）",
      targetEn: "Auth Magenta Submit Button",
      restBg: "#C72868",
      restBorder: "#C72868",
      restColor: "#FFFFFF",
      hoverBg: "#A81F56",
      hoverBorder: "#A81F56",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet:
        ".felt-auth-cta { background: #C72868; color: #FFFFFF; border-radius: 6px; transition: background 160ms ease; }\n.felt-auth-cta:hover { background: #A81F56; }"
    }
  ]
};
