import type { CatalogScrapedData } from "@/core/design-md";

export const exaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://exa.ai/",
      desktopImg: "/catalog/exa/pages/home-desktop.jpg",
      mobileImg: "/catalog/exa/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅蓝通知条与极简锐角顶栏",
          nameEn: "Event Banner & Sharp Minimal Navbar",
          layoutZh: "通知条加顶栏",
          layoutEn: "Banner + Clean Nav",
          noteZh: "实测总高 88px，顶部冰蓝会议通知条下接纯白导航（几何方框 exa 徽标、五项菜单与 4px 锐角 Sign up 纯黑主钮）。",
          noteEn: "88px top band pairing a pale-blue event banner with the geometric exa mark, 5 links, and 4px #000000 Sign up button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.09 },
            mobile: { topPct: 0, heightPct: 0.78 }
          }
        },
        {
          index: "02",
          nameZh: "63px 衬线首屏与实时检索 API 演练窗",
          nameEn: "63px Serif Hero & Live API Playground",
          layoutZh: "衬线加演练窗",
          layoutEn: "Serif + Playground",
          noteZh: "居中 63px Arizona 人文衬线大标题与 4px 纯黑按钮，正下方直接嵌入可切换 Search/Agent、延迟档位与结构化 JSON 的实时查询台。",
          noteEn: "63px Arizona serif headline and 4px black CTA above an interactive Search/Agent playground with latency and JSON tabs.",
          bounds: {
            desktop: { topPct: 1.09, heightPct: 13.91 },
            mobile: { topPct: 0.78, heightPct: 13.22 }
          }
        },
        {
          index: "03",
          nameZh: "2×6 客户网格、深黑评测柱状图与三大检索卡",
          nameEn: "2x6 Logo Grid, Dark Benchmarks & API Cards",
          layoutZh: "细线加柱状图",
          layoutEn: "Logos + Benchmarks",
          noteZh: "1px 细线网格陈列 Vercel、Cognition、Cursor、AWS，紧接左黑右白高反差钴蓝基准评测柱状图与三列蓝色光影 API 能力卡。",
          noteEn: "2x6 hairline logo grid (Vercel, Cognition, Cursor) above a split #181815 cobalt-blue benchmark chart and 3 API showcase cards.",
          bounds: {
            desktop: { topPct: 15.0, heightPct: 43.0 },
            mobile: { topPct: 14.0, heightPct: 45.0 }
          }
        },
        {
          index: "04",
          nameZh: "暗黑合规六宫格、等宽算力墙与客户案例",
          nameEn: "Dark Security Matrix, Scale Counters & Cases",
          layoutZh: "合规加等宽数",
          layoutEn: "Security + Stats",
          noteZh: "全宽 #181815 暗黑带排布 SOC 2 / GDPR / HIPAA 六大安全徽章，下方以等宽大数字展示百亿文档索引规模及 Cognition、HubSpot 案例实拍。",
          noteEn: "Full-bleed #181815 security grid (SOC 2, GDPR, HIPAA) above Geist Mono scale counters and Cognition/HubSpot case studies.",
          bounds: {
            desktop: { topPct: 58.0, heightPct: 30.0 },
            mobile: { topPct: 59.0, heightPct: 29.0 }
          }
        },
        {
          index: "05",
          nameZh: "手风琴常见问题与衬线大字收口页脚",
          nameEn: "Accordion FAQ & Serif Closing Footer",
          layoutZh: "问答加收口脚",
          layoutEn: "FAQ + Closing CTA",
          noteZh: "左标题右细线折叠问答与对话追问框，底部在纯白留白中居中排布 Search built for your AI 衬线标题与 4px 纯黑主钮。",
          noteEn: "Split FAQ accordion and AI prompt input above a calm white closing section with serif display type and 4px black CTA.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://exa.ai/pricing",
      desktopImg: "/catalog/exa/pages/pricing-desktop.webp",
      mobileImg: "/catalog/exa/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "浅蓝通知条与极简锐角顶栏",
          nameEn: "Event Banner & Global Minimal Header",
          layoutZh: "通知条加顶栏",
          layoutEn: "Banner + Clean Nav",
          noteZh: "实测总高 88px，跨子页延续高辨识几何徽标与 4px 锐角按钮。",
          noteEn: "88px global header preserving crisp 4px button geometry.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.33 },
            mobile: { topPct: 0, heightPct: 0.82 }
          }
        },
        {
          index: "02",
          nameZh: "四档渐变头订阅卡、端点单价表与资助横幅",
          nameEn: "4-Tier Cards, Endpoint Tables & Grants",
          layoutZh: "四档加单价表",
          layoutEn: "4-Col + Rate Sheet",
          noteZh: "四列柔和色阶抬头卡片排布 Starter 至 Enterprise，下方详列产品单价卡、零数据留存 FAQ、场景切换窗、端点计费明细表与初创资助块。",
          noteEn: "4-column plan cards above cobalt startup banner, ZDR FAQ, use-case tabs, endpoint pricing tables, and research grants.",
          bounds: {
            desktop: { topPct: 1.33, heightPct: 88.67 },
            mobile: { topPct: 0.82, heightPct: 89.18 }
          }
        },
        {
          index: "03",
          nameZh: "居中衬线号召收尾页脚",
          nameEn: "Centered Serif Closing Footer",
          layoutZh: "衬线收口页脚",
          layoutEn: "Serif Closing Band",
          noteZh: "统一以大面积纯白留白托起 Search built for your AI 与 4px 纯黑行动按钮。",
          noteEn: "Concludes with generous white space framing Search built for your AI and a 4px black CTA.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "技术博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://exa.ai/blog",
      desktopImg: "/catalog/exa/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/exa/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浅蓝通知条与极简锐角顶栏",
          nameEn: "Event Banner & Global Minimal Header",
          layoutZh: "通知条加顶栏",
          layoutEn: "Banner + Clean Nav",
          noteZh: "实测高度 88px，博客频道保持纯净纸白留白。",
          noteEn: "88px global header above the research blog masthead.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.04 },
            mobile: { topPct: 0, heightPct: 1.17 }
          }
        },
        {
          index: "02",
          nameZh: "Exa 3.0 基准对照头条与三列技术文章墙",
          nameEn: "Exa 3.0 Benchmark Lead & 3-Col Post Grid",
          layoutZh: "头条加三列墙",
          layoutEn: "Lead + 3-Col Grid",
          noteZh: "顶部左置 Introducing Exa 3.0 衬线标题、右置钴蓝高亮评测表格，下方以三列高饱和钴蓝数据图与团队实拍卡片铺展精选技术长文。",
          noteEn: "Split Introducing Exa 3.0 lead with cobalt benchmark table above a curated multi-column grid of engineering and benchmark articles.",
          bounds: {
            desktop: { topPct: 1.04, heightPct: 89.96 },
            mobile: { topPct: 1.17, heightPct: 88.83 }
          }
        },
        {
          index: "03",
          nameZh: "居中衬线号召收尾页脚",
          nameEn: "Centered Serif Closing Footer",
          layoutZh: "衬线收口页脚",
          layoutEn: "Serif Closing Band",
          noteZh: "底部回归纯白留白与 Search built for your AI 行动收口。",
          noteEn: "Closes with the centered serif CTA callout on pure white.",
          bounds: {
            desktop: { topPct: 91.0, heightPct: 9.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://exa.ai/docs",
      desktopImg: "/catalog/exa/pages/docs-desktop.webp",
      mobileImg: "/catalog/exa/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "开发者文档专用顶栏",
          nameEn: "Developer Documentation Header",
          layoutZh: "左标中签右钮",
          layoutEn: "Logo + Tabs + CTA",
          noteZh: "实测高度 64px，左置 Exa 徽标，居中切换 Documentation / API Reference / Changelog，右置纯黑 API Dashboard 按钮。",
          noteEn: "64px docs bar pairing the Exa mark, Documentation / API Reference tabs, and black API Dashboard button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.36 },
            mobile: { topPct: 0, heightPct: 2.45 }
          }
        },
        {
          index: "02",
          nameZh: "左目录树、钴蓝快速上手条与多语言代码台",
          nameEn: "Sidebar Tree, Cobalt Banner & Code Stage",
          layoutZh: "目录加代码台",
          layoutEn: "Sidebar + Code",
          noteZh: "左侧置 Ctrl+K 搜索与分组目录，中央附 LLMs.txt 入口、高纯度 #0137E1 钴蓝引导横幅、Python/JS/cURL 交互代码框及四宫格 API 卡片。",
          noteEn: "Left search & tree nav beside LLMs.txt badge, #0137E1 quickstart banner, Python/JS/cURL code switcher, and 2x2 API cards.",
          bounds: {
            desktop: { topPct: 3.36, heightPct: 86.64 },
            mobile: { topPct: 2.45, heightPct: 88.55 }
          }
        },
        {
          index: "03",
          nameZh: "AI 提问输入框与 llms.txt 极简底栏",
          nameEn: "Ask-AI Input & llms.txt Footer",
          layoutZh: "提问框加底栏",
          layoutEn: "Ask Bar + Footer",
          noteZh: "底部居中悬浮 Ask a question 胶囊提问框，单细线下左置社媒图标、右置 llms.txt for AI agents。",
          noteEn: "Centered Ask a question pill bar above a hairline footer with social icons and llms.txt link.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 91.0, heightPct: 9.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "exa-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 88px (y: 0px)",
      img: "/catalog/exa/sections/01-header.webp",
      nameZh: "冰蓝通知窄条与 4px 锐角纯白导航栏",
      nameEn: "Ice-Blue Banner & 4px Sharp White Navbar",
      noteZh: "实测 88px 顶部带完整收纳浅蓝活动提示条与纯白主导航（钴蓝线框 exa 徽标、五项菜单与 4px 纯黑 Sign up）。",
      noteEn: "88px top band framing the pale-blue banner and white navbar with cobalt wireframe logo and 4px black Sign up."
    },
    {
      id: "exa-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 88px)",
      img: "/catalog/exa/sections/02-hero.webp",
      nameZh: "63px 学术衬线首屏与实时 API 检索工作台",
      nameEn: "63px Editorial Serif Hero & API Playground",
      noteZh: "63px Arizona 衬线标题配 4px 纯黑主钮，正下方内嵌真实可运行的 Search/Agent 双模演练窗与钴蓝提交箭头。",
      noteEn: "63px Arizona serif headline and 4px black CTA above an interactive Search/Agent query workbench with #0137E1 submit icon."
    },
    {
      id: "exa-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 960px)",
      img: "/catalog/exa/sections/03-section.webp",
      nameZh: "90 万开发者标题与 2×6 细线标杆客户墙",
      nameEn: "900K Developers Headline & 2x6 Logo Grid",
      noteZh: "左对齐 42px 衬线副标题配暖灰小按钮，下方以 1px #E4E2DF 细线严丝合缝排布 Vercel、Cognition、Cursor、AWS 等 12 家 AI 团队。",
      noteEn: "42px serif heading above a crisp 2x6 1px-bordered customer grid featuring Vercel, Cognition, Cursor, and AWS."
    },
    {
      id: "exa-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1920px)",
      img: "/catalog/exa/sections/04-section.webp",
      nameZh: "左黑右白高反差钴蓝基准评测柱状图",
      nameEn: "Split Dark/Light Cobalt Benchmark Chart",
      noteZh: "左侧 #181815 深炭黑控制栏切换四大检索评测集，右侧纯白画布以高纯度 #0137E1 钴蓝柱状图直观拉出 Exa 3.0 领先分差。",
      noteEn: "Left #181815 dark vertical switcher paired with vivid #0137E1 cobalt benchmark bars on a clean white chart stage."
    },
    {
      id: "exa-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 88px)",
      img: "/catalog/exa/sections/05-pricing-tiers.webp",
      nameZh: "四列柔彩抬头阶梯订阅方案卡",
      nameEn: "4-Column Tinted-Header Pricing Cards",
      noteZh: "Starter / Developer / Growth / Enterprise 四列等高细框卡以薄荷绿、钴蓝与淡紫微渐变区分档位，按钮统一保持 4px 锐角纯黑。",
      noteEn: "Four equal-height 1px cards using subtle mint, cobalt, and lavender header washes anchored by sharp 4px black CTAs."
    },
    {
      id: "exa-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 820px (y: 7446px)",
      img: "/catalog/exa/sections/06-footer.webp",
      nameZh: "折叠常见问题尾段与衬线号召收口页脚",
      nameEn: "FAQ Tail & Centered Serif Closing Footer",
      noteZh: "细线手风琴问答与 AI 提问栏自然过渡至大留白居中 Search built for your AI 衬线大字与 4px 纯黑行动按钮。",
      noteEn: "Hairline FAQ items and AI prompt input flowing into a generous white Search built for your AI closing band."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯粹纸白主画布",
      roleEn: "Pure Paper White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "69.3%"
    },
    {
      roleZh: "暖米浅灰辅助底",
      roleEn: "Warm Paper Surface",
      cssVar: "--brand-surface",
      hex: "#FAF9F7",
      share: "15.3%"
    },
    {
      roleZh: "深炭黑评测对照带",
      roleEn: "Charcoal Benchmark Band",
      cssVar: "--brand-dark-band",
      hex: "#181815",
      share: "9.6%"
    },
    {
      roleZh: "高纯钴蓝数据焦点",
      roleEn: "Cobalt Blue Accent",
      cssVar: "--brand-accent",
      hex: "#0137E1",
      share: "3.4%"
    },
    {
      roleZh: "纯黑主按钮与标题",
      roleEn: "Pure Black Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "1.4%"
    },
    {
      roleZh: "浅灰细框网格线",
      roleEn: "Crisp Grid Border",
      cssVar: "--brand-border",
      hex: "#E4E2DF",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Arizona",
      freeAlternative: "Newsreader",
      size: "63.2px",
      weight: "400",
      lineHeight: "66px (1.04)",
      tracking: "-1.9px (-0.03em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 63px; font-weight: 400; line-height: 1.04; letter-spacing: -0.03em; color: #101321;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Arizona",
      freeAlternative: "Newsreader",
      size: "41.6px",
      weight: "400",
      lineHeight: "45.8px (1.10)",
      tracking: "-1.04px (-0.025em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 42px; font-weight: 400; line-height: 1.1; letter-spacing: -0.025em; color: #101321;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ABCDiatype",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22.4px (1.40)",
      tracking: "-0.32px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.4; color: #5F5A54;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "GeistMono",
      freeAlternative: "Geist Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16.8px (1.40)",
      tracking: "0.06em",
      cssSnippet: "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; line-height: 1.4; color: #0137E1;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "4px 纯黑主行动按钮（Try API for free）",
      targetEn: "4px Solid Black Primary CTA",
      radius: "4px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 40px · bg: #000000 · ink: #FFFFFF",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 4px; background: #000000; color: #FFFFFF; border: 1px solid #000000;"
    },
    {
      targetZh: "API 演练窗与客户网格卡",
      targetEn: "API Playground & Grid Card",
      radius: "8px",
      border: "1px solid #E4E2DF",
      shadow: "0 4px 20px rgba(16,19,33,0.04)",
      extra: "bg: #FFFFFF · max-width: 1280px",
      cssSnippet: "border-radius: 8px; background: #FFFFFF; border: 1px solid #E4E2DF;"
    },
    {
      targetZh: "钴蓝提交箭头方块",
      targetEn: "Cobalt Submit Icon Button",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "bg: #0137E1 · ink: #FFFFFF",
      cssSnippet: "width: 32px; height: 32px; border-radius: 6px; background: #0137E1; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑主按钮（Try API for free）",
      targetEn: "Black Primary CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#1F2230",
      hoverBorder: "#1F2230",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".exa-cta { background: #000000; color: #FFFFFF; border-radius: 4px; transition: background-color 150ms ease; }\n.exa-cta:hover { background: #1F2230; }"
    },
    {
      targetZh: "钴蓝演练窗执行按钮",
      targetEn: "Cobalt Query Submit",
      restBg: "#0137E1",
      restBorder: "#0137E1",
      restColor: "#FFFFFF",
      hoverBg: "#002BB3",
      hoverBorder: "#002BB3",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".exa-run { background: #0137E1; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms ease; }\n.exa-run:hover { background: #002BB3; }"
    }
  ]
};
