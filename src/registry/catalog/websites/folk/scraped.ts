import type { CatalogScrapedData } from "@/core/design-md";

export const folkScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.folk.app/",
      desktopImg: "/catalog/folk/pages/home-desktop.webp",
      mobileImg: "/catalog/folk/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白轻量圆角顶栏",
          nameEn: "Minimal Light Navbar",
          layoutZh: "单行三段顶栏",
          layoutEn: "3-Zone Topbar",
          noteZh: "64px 纯白顶栏，左侧微笑圆标 folk.，居中四组下拉菜单，右侧轻量文字登录与 20px 圆角细框预约演示胶囊。",
          noteEn: "64px clean white header pairing the smiling folk. mark, centered dropdown triggers, and a 20px pill 'Get a demo' button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.57 },
            mobile: { topPct: 0, heightPct: 0.34 }
          }
        },
        {
          index: "02",
          nameZh: "人脉看板首屏与方格墙",
          nameEn: "Sales Motion Hero & Grid",
          layoutZh: "居中舞台配格",
          layoutEn: "Stage + Logo Grid",
          noteZh: "Geist Mono 方括号标签领起 72px 紧凑无衬线大标题与 #202020 胶囊黑钮，下方噪点炭灰画框托起客户互动侧栏，紧接 1px 黑框客户徽标矩阵。",
          noteEn: "Bracketed Geist Mono eyebrow, 72px headline, and #202020 pill CTA above a grained charcoal frame housing the CRM drawer and 1px bordered logo table.",
          bounds: {
            desktop: { topPct: 0.57, heightPct: 14.5 },
            mobile: { topPct: 0.34, heightPct: 13.37 }
          }
        },
        {
          index: "03",
          nameZh: "五彩柔和色板全流程卡",
          nameEn: "Pastel CRM Motion Stack",
          layoutZh: "五段温润叠卡",
          layoutEn: "5-Band Stack",
          noteZh: "依次用雾霾蓝、暖卡其、淡丁香、柔藕粉、草木橄榄五块低饱和人文底板承载寻客、多渠道触达、通话录音与商机推进界面。",
          noteEn: "5 stacked full-width showcase bands on muted sky, warm khaki, lavender, dusty rose, and olive backdrops framing live CRM workflows.",
          bounds: {
            desktop: { topPct: 15.07, heightPct: 38.74 },
            mobile: { topPct: 13.71, heightPct: 33.42 }
          }
        },
        {
          index: "04",
          nameZh: "代理基建与几何替换表",
          nameEn: "Agent Infra & Tool Grid",
          layoutZh: "双栏配五联格",
          layoutEn: "Split + 5-Col Grid",
          noteZh: "左标题右暖米噪点画布拆解共享记忆与销售代理，下方以 5 等列 1px 贯穿细框几何点线图直观展示可替代的零散工具。",
          noteEn: "2-column warm-stone agent infrastructure rows above a 5-column 1px-bordered geometric diagram grid showing replaced sales tools.",
          bounds: {
            desktop: { topPct: 53.81, heightPct: 28.11 },
            mobile: { topPct: 47.13, heightPct: 30.17 }
          }
        },
        {
          index: "05",
          nameZh: "人像口碑流与方格页脚",
          nameEn: "Closer Quotes & Grid CTA",
          layoutZh: "口碑行配网格",
          layoutEn: "Quotes + Grid CTA",
          noteZh: "横线分隔的大字号销售负责人语录配彩色底方形肖像，收尾为极具辨识度的黑白建筑坐标方格纸转化框与四栏清爽页脚。",
          noteEn: "Horizontal-rule founder testimonials with tinted square portraits above folk's signature graph-paper CTA box and 4-column footer.",
          bounds: {
            desktop: { topPct: 81.92, heightPct: 18.08 },
            mobile: { topPct: 77.3, heightPct: 22.7 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.folk.app/pricing",
      desktopImg: "/catalog/folk/pages/pricing-desktop.webp",
      mobileImg: "/catalog/folk/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白轻量导航顶栏",
          nameEn: "Clean White Header",
          layoutZh: "单行三段顶栏",
          layoutEn: "3-Zone Topbar",
          noteZh: "64px 纯白顶栏，与下方左对齐 Pricing 超大标题留出充足呼吸空间。",
          noteEn: "64px minimal white topbar giving generous breathing room to the left-aligned 72px Pricing headline.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.94 },
            mobile: { topPct: 0, heightPct: 0.71 }
          }
        },
        {
          index: "02",
          nameZh: "三列细框套餐与徽标表",
          nameEn: "3-Tier Cards & Logo Grid",
          layoutZh: "三列连体细框",
          layoutEn: "3-Col Hairline",
          noteZh: "右上角设年付绿色 -20% 标签与美元欧元切换，Standard $24 / Premium $48 / Enterprise $80 三列连体 1px 细框卡下接客户方格表。",
          noteEn: "Yearly -20% toggle and $/EUR switch above 3 conjoined 1px-bordered plan cards ($24/$48/$80) and the bordered customer logo matrix.",
          bounds: {
            desktop: { topPct: 0.94, heightPct: 17.92 },
            mobile: { topPct: 0.71, heightPct: 28.13 }
          }
        },
        {
          index: "03",
          nameZh: "带检索五组权益对账表",
          nameEn: "Searchable Feature Table",
          layoutZh: "四列细线对账",
          layoutEn: "4-Col Breakdown",
          noteZh: "左上自带实时功能搜索框，按基础、智能研究、消息序列、协作权限、服务支持五大模块展开极简横线对账表。",
          noteEn: "Search-filtered 4-column comparison table grouped into Key features, Intelligence, Sequences, Collaboration, and Support.",
          bounds: {
            desktop: { topPct: 18.86, heightPct: 53.92 },
            mobile: { topPct: 28.84, heightPct: 40.68 }
          }
        },
        {
          index: "04",
          nameZh: "双栏问答与方格转化底",
          nameEn: "Split FAQ & Graph Footer",
          layoutZh: "双栏问答配格",
          layoutEn: "Split FAQ + Grid",
          noteZh: "左标题右细线折叠问答，下方紧接标志性的 1px 建筑方格纸转化横幅与合规徽章页脚。",
          noteEn: "2-column split FAQ accordion followed by the full-width 1px architectural graph-paper CTA banner and SOC2/GDPR footer.",
          bounds: {
            desktop: { topPct: 72.78, heightPct: 27.22 },
            mobile: { topPct: 69.52, heightPct: 30.48 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://www.folk.app/changelog",
      desktopImg: "/catalog/folk/pages/changelog-desktop.webp",
      mobileImg: "/catalog/folk/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净极简白底顶栏",
          nameEn: "Minimal White Topbar",
          layoutZh: "单行三段顶栏",
          layoutEn: "3-Zone Topbar",
          noteZh: "64px 轻量白底导航栏，保持阅读页零干扰顶部。",
          noteEn: "64px distraction-free white top navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.61 },
            mobile: { topPct: 0, heightPct: 2.08 }
          }
        },
        {
          index: "02",
          nameZh: "台历徽章单列版本时间流",
          nameEn: "Calendar-Badge Release Feed",
          layoutZh: "日历标时间流",
          layoutEn: "Badge Timeline",
          noteZh: "每条更新左侧配双层实体台历方章（灰顶月份 + 白底日期数字），右侧极简排列更新标题与一句话业务说明。",
          noteEn: "Clean single-column release list pairing tactile 2-tier calendar date stamps (grey month cap + bordered day box) with concise summaries.",
          bounds: {
            desktop: { topPct: 3.61, heightPct: 46.19 },
            mobile: { topPct: 2.08, heightPct: 50.11 }
          }
        },
        {
          index: "03",
          nameZh: "建筑方格纸横幅与页脚",
          nameEn: "Graph-Paper CTA & Footer",
          layoutZh: "网格横幅页脚",
          layoutEn: "Graph CTA + 4-Col",
          noteZh: "以标志性 1px 方格坐标网包裹左白底标题框与右黑底按钮，底部铺开四列清晰产品用例导航。",
          noteEn: "Signature 1px graph-paper CTA banner framing a crisp white headline block and #202020 CTA above the 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 49.8, heightPct: 50.2 },
            mobile: { topPct: 52.19, heightPct: 47.81 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "智能助手",
      titleEn: "AI Assistants",
      path: "/products/ai-sales-assistants",
      url: "https://www.folk.app/products/ai-sales-assistants",
      desktopImg: "/catalog/folk/pages/features-desktop.webp",
      mobileImg: "/catalog/folk/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "白底轻量全局顶栏",
          nameEn: "Global Light Navbar",
          layoutZh: "单行三段顶栏",
          layoutEn: "3-Zone Topbar",
          noteZh: "64px 纯白顶栏，下方直接切入温暖纸张肌理主舞台。",
          noteEn: "64px pure white navbar seamlessly bordering the warm paper-textured assistants stage below.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.72 },
            mobile: { topPct: 0, heightPct: 1.18 }
          }
        },
        {
          index: "02",
          nameZh: "拟人微笑四色助手卡墙",
          nameEn: "4-Pastel AI Assistant Cards",
          layoutZh: "四列拟人卡片",
          layoutEn: "4-Col Pastel Cards",
          noteZh: "暖米噪点纸面上并列清透蓝、奶油黄、淡紫、薄荷绿四张手绘微笑表情档案卡，底部配 001～004 等宽工业编号。",
          noteEn: "Warm textured stone stage displaying 4 pastel-capped assistant cards with hand-drawn expressions, skill pills, and 001-004 index tags.",
          bounds: {
            desktop: { topPct: 2.72, heightPct: 59.56 },
            mobile: { topPct: 1.18, heightPct: 70.45 }
          }
        },
        {
          index: "03",
          nameZh: "方格坐标转化框与页脚",
          nameEn: "Graph CTA & Sitemap Footer",
          layoutZh: "网格横幅页脚",
          layoutEn: "Graph CTA + 4-Col",
          noteZh: "双端完整呈现标志性 1px 黑白坐标方格纸转化横幅、合规徽章与四列产品导航页脚。",
          noteEn: "Full 1px architectural graph-paper conversion banner paired with SOC2/GDPR compliance badges and 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 62.28, heightPct: 37.72 },
            mobile: { topPct: 71.63, heightPct: 28.37 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "folk-sec-01",
      index: "01",
      nameZh: "方括号等宽眉题与胶囊首屏",
      nameEn: "Bracketed Eyebrow & CRM Stage Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/folk/sections/01-section.webp",
      noteZh: "72px 紧字距标题配 #202020 胶囊黑钮，下方噪点深灰画框衬托高保真客户互动抽屉。",
      noteEn: "72px tight grotesque headline and #202020 pill button above a grained charcoal mat framing the CRM drawer."
    },
    {
      id: "folk-sec-02",
      index: "02",
      nameZh: "贯穿式单像素黑框客户矩阵",
      nameEn: "1px Hairline Bordered Logo Matrix",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1400px)",
      img: "/catalog/folk/sections/02-section.webp",
      noteZh: "0px 直角 1px #202020 实线将评分背书与 16 枚客户标志锁入严谨四行表格。",
      noteEn: "0px-radius 1px solid #202020 architectural grid locking ratings and 16 customer marks into crisp cells."
    },
    {
      id: "folk-sec-03",
      index: "03",
      nameZh: "暖米纸感共享记忆拓扑舞台",
      nameEn: "Warm Stone Shared-Memory Orbit",
      selector: "<section>",
      bbox: "1440 × 840px (y: 6040px)",
      img: "/catalog/folk/sections/03-section.webp",
      noteZh: "左列精炼标题文案，右列暖米纸纹方框围绕微笑中心排布公司、商机与 MCP 胶囊。",
      noteEn: "Split band pairing clean left copy with a warm paper-grained radial diagram of CRM objects and MCP pills."
    },
    {
      id: "folk-sec-04",
      index: "04",
      nameZh: "五联极简几何点线工具替换表",
      nameEn: "5-Column Geometric Replacement Grid",
      selector: "<section>",
      bbox: "1440 × 763px (y: 8432px)",
      img: "/catalog/folk/sections/04-section.webp",
      noteZh: "五等列 1px 黑框卡片以包豪斯式黑白点线圆环图形呈现被整合替代的五类销售工具。",
      noteEn: "5-column 1px-bordered grid using Bauhaus dot-and-line diagrams to show consolidated sales tools."
    },
    {
      id: "folk-sec-05",
      index: "05",
      nameZh: "细线分隔大字号负责人证言流",
      nameEn: "Editorial Closer Testimonial Rows",
      selector: "<section>",
      bbox: "1440 × 840px (y: 9195px)",
      img: "/catalog/folk/sections/05-section.webp",
      noteZh: "全宽 1px 横线逐行分隔真实客户引语，右侧配柔和彩底方形人像与职位。",
      noteEn: "Full-width 1px horizontal rules separating large editorial quotes paired with tinted square portraits."
    },
    {
      id: "folk-sec-06",
      index: "06",
      nameZh: "建筑坐标方格纸转化框与页脚",
      nameEn: "Architectural Graph-Paper CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 10334px)",
      img: "/catalog/folk/sections/06-footer.webp",
      noteZh: "密集 1px 坐标方格网内嵌纯白大标题框与黑底行动钮，下方展开四列清爽页脚。",
      noteEn: "Signature 1px coordinate graph-paper banner housing a crisp white headline block and #202020 CTA."
    }
  ],
  measuredColors: [
    {
      roleZh: "通透纯白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--folk-canvas",
      hex: "#FFFFFF",
      share: "82.2%"
    },
    {
      roleZh: "暖米纸感次表面",
      roleEn: "Warm Stone Paper Surface",
      cssVar: "--folk-surface",
      hex: "#F6F5F1",
      share: "8.5%"
    },
    {
      roleZh: "温润炭黑主行动色",
      roleEn: "Warm Charcoal Ink & CTA",
      cssVar: "--folk-ink",
      hex: "#202020",
      share: "6.3%"
    },
    {
      roleZh: "中性暖灰辅助正文",
      roleEn: "Warm Muted Body Copy",
      cssVar: "--folk-muted",
      hex: "#62625E",
      share: "1.5%"
    },
    {
      roleZh: "建筑网格细黑描边",
      roleEn: "Architectural Rule Border",
      cssVar: "--folk-border",
      hex: "#E1E1DE",
      share: "1.0%"
    },
    {
      roleZh: "柔和鼠尾草绿底衬",
      roleEn: "Soft Sage Stage Tint",
      cssVar: "--folk-sage",
      hex: "#D8E5D3",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Uxum Grotesque",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "500",
      lineHeight: "72px (1.00)",
      tracking: "-1.8px (-0.025em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 72px; font-weight: 500; line-height: 1; letter-spacing: -0.025em; color: #030200;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Uxum Grotesque",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "500",
      lineHeight: "46px (1.05)",
      tracking: "-0.96px (-0.022em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 44px; font-weight: 500; line-height: 1.05; letter-spacing: -0.022em; color: #030200;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Founders Grotesk / Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "26px (1.30)",
      tracking: "-0.34px (-0.017em)",
      cssSnippet:
        'font-family: "Inter", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.3; letter-spacing: -0.017em; color: #62625E;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "13px",
      weight: "400",
      lineHeight: "19px (1.46)",
      tracking: "0.02em",
      cssSnippet:
        'font-family: "Geist Mono", ui-monospace, monospace; font-size: 13px; font-weight: 400; text-transform: uppercase; letter-spacing: 0.02em;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "饱满炭黑圆胶囊主按钮（Start for free）",
      targetEn: "Warm Charcoal Pill Primary CTA",
      radius: "100px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · padding: 0 26px",
      cssSnippet:
        "height: 48px; padding: 0 26px; border-radius: 100px; background: #202020; color: #FFFFFF; transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1);"
    },
    {
      targetZh: "贯穿式 1px 黑框客户与工具矩阵",
      targetEn: "1px Hairline Bordered Matrix",
      radius: "0px",
      border: "1px solid #202020",
      shadow: "none",
      extra: "collapsed 1px architectural grid",
      cssSnippet:
        "border: 1px solid #202020; border-radius: 0px; background: #FFFFFF;"
    },
    {
      targetZh: "双层拟人档案卡片（001～004 Assistants）",
      targetEn: "Indexed Assistant Specimen Card",
      radius: "12px",
      border: "1px solid #202020",
      shadow: "0 12px 28px rgba(3, 2, 0, 0.06)",
      extra: "outer 8px white frame + inner 1px rule",
      cssSnippet:
        "background: #FFFFFF; padding: 8px; border-radius: 12px; box-shadow: 0 12px 28px rgba(3, 2, 0, 0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "炭黑胶囊主按钮（Start for free）",
      targetEn: "Charcoal Pill Primary Button",
      restBg: "#202020",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#333330",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "scale 160ms cubic-bezier(0.23, 1, 0.32, 1), background-color 160ms ease",
      cssSnippet:
        ".folk-pill-btn { background: #202020; color: #FFFFFF; border-radius: 100px; transition: transform 160ms cubic-bezier(0.23,1,0.32,1); }\n.folk-pill-btn:hover { transform: scale(1.03); background: #333330; }"
    },
    {
      targetZh: "顶栏细框预约按钮（Get a demo）",
      targetEn: "Topbar Hairline Pill Button",
      restBg: "#FFFFFF",
      restBorder: "#D4D4D4",
      restColor: "#030200",
      hoverBg: "#F6F5F1",
      hoverBorder: "#202020",
      hoverColor: "#030200",
      transition: "border-color 150ms ease, background-color 150ms ease",
      cssSnippet:
        ".folk-demo-pill { background: #FFFFFF; border: 1px solid #D4D4D4; border-radius: 20px; color: #030200; transition: all 150ms ease; }\n.folk-demo-pill:hover { background: #F6F5F1; border-color: #202020; }"
    },
    {
      targetZh: "定价页套餐描边按钮（Try for free）",
      targetEn: "Plan Card Outline Pill",
      restBg: "#FFFFFF",
      restBorder: "#202020",
      restColor: "#202020",
      hoverBg: "#202020",
      hoverBorder: "#202020",
      hoverColor: "#FFFFFF",
      transition: "background-color 160ms ease, color 160ms ease",
      cssSnippet:
        ".folk-plan-btn { background: #FFFFFF; border: 1px solid #202020; border-radius: 100px; color: #202020; transition: all 160ms ease; }\n.folk-plan-btn:hover { background: #202020; color: #FFFFFF; }"
    }
  ]
};
