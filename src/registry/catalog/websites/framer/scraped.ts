import type { CatalogScrapedData } from "@/core/design-md";

export const framerScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.framer.com/",
      desktopImg: "/catalog/framer/pages/home-desktop.jpg",
      mobileImg: "/catalog/framer/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "52px 纯黑极简通栏顶栏",
          nameEn: "52px Pitch-Black Top Header",
          layoutZh: "左标中链右钮",
          layoutEn: "3-Zone Dark Nav",
          noteZh: "实测高 52px，#000000 纯黑底承载 Framer 几何徽标、五项下拉菜单与右置 8px 纯白 Sign up 主钮。",
          noteEn: "52px pitch-black bar pairing the Framer emblem, 5 links, and sharp 8px white Sign up CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.43 },
            mobile: { topPct: 0, heightPct: 0.5 }
          }
        },
        {
          index: "02",
          nameZh: "电光蓝发光画布首屏与 8 家标杆客户",
          nameEn: "Electric-Blue Canvas Hero & Logo Strip",
          layoutZh: "电蓝舞台加标",
          layoutEn: "Canvas + Logos",
          noteZh: "54px 紧字距大标配合 8px 纯白按钮下方嵌入电光蓝 #0099FF 框线 AI 画布舞台，并紧接 Dribbble、Perplexity、Ramp 等八标。",
          noteEn: "54px tight headline above an electric-blue framed AI design agent workbench and 8 enterprise customer logos.",
          bounds: {
            desktop: { topPct: 0.43, heightPct: 9.57 },
            mobile: { topPct: 0.5, heightPct: 9.5 }
          }
        },
        {
          index: "03",
          nameZh: "Design/CMS/Code/MCP 四重 Agent 工作流",
          nameEn: "Design, CMS, Code & MCP Agent Stage",
          layoutZh: "四重代理流",
          layoutEn: "4-Stage Agents",
          noteZh: "依次展开大型编辑器视窗与 Build your website together with agents 四组深度暗黑交互演示卡与 MCP 终端。",
          noteEn: "Full-width interactive editor preview flowing into 4 deep dark agent workflow cards including Claude/MCP sync.",
          bounds: {
            desktop: { topPct: 10.0, heightPct: 40.0 },
            mobile: { topPct: 10.0, heightPct: 40.0 }
          }
        },
        {
          index: "04",
          nameZh: "Core Web Vitals 能力 Bento 与案例墙",
          nameEn: "Platform Bento Grid & Customer Showcases",
          layoutZh: "指标格加案例",
          layoutEn: "Bento + Showcase",
          noteZh: "6 格暗黑精细指标矩阵（Performance 1.1s / CMS / SEO / 99.99% Uptime）下接高饱和 Shipped with Framer 案例瀑布与市场入口。",
          noteEn: "6-cell platform metrics Bento above colorful Shipped with Framer gallery, Miro/Perplexity stories, and Template Marketplace.",
          bounds: {
            desktop: { topPct: 50.0, heightPct: 41.0 },
            mobile: { topPct: 50.0, heightPct: 41.0 }
          }
        },
        {
          index: "05",
          nameZh: "AI 提示词输入框与六列全站暗黑页脚",
          nameEn: "AI Prompt CTA & 6-Column Obsidian Footer",
          layoutZh: "输入加六列脚",
          layoutEn: "Prompt + 6-Col",
          noteZh: "Your next idea starts here 交互输入框直接承接六列完整站点地图与绿色 All services online 状态锚点。",
          noteEn: "Interactive prompt CTA box directly above a dense 6-column obsidian sitemap footer.",
          bounds: {
            desktop: { topPct: 91.0, heightPct: 9.0 },
            mobile: { topPct: 91.0, heightPct: 9.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.framer.com/pricing",
      desktopImg: "/catalog/framer/pages/pricing-desktop.webp",
      mobileImg: "/catalog/framer/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑全球通栏导航",
          nameEn: "Global Pitch-Black Navbar",
          layoutZh: "复用暗黑顶栏",
          layoutEn: "Shared Dark Nav",
          noteZh: "实测高 52px，保持一致暗黑工具栏结构。",
          noteEn: "52px global dark navbar consistent across subpages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.64 },
            mobile: { topPct: 0, heightPct: 0.6 }
          }
        },
        {
          index: "02",
          nameZh: "四档网格套餐卡、全量能力对照明细与 FAQ",
          nameEn: "4-Tier Plan Cards, Comparison Matrix & FAQ",
          layoutZh: "四档加对照明",
          layoutEn: "4-Col + Matrix",
          noteZh: "Free / Basic / Pro / Enterprise 四档等高卡以唯一 #0099FF 蓝钮高亮 Pro，下方排布精细矩阵与折叠 FAQ。",
          noteEn: "Four #111111 pricing cards highlighting Pro with electric blue above a grouped spec matrix and FAQ.",
          bounds: {
            desktop: { topPct: 0.64, heightPct: 89.36 },
            mobile: { topPct: 0.55, heightPct: 89.25 }
          }
        },
        {
          index: "03",
          nameZh: "六列纯黑全站目录页脚",
          nameEn: "6-Column Obsidian Sitemap Footer",
          layoutZh: "六列暗黑页脚",
          layoutEn: "6-Col Dark Footer",
          noteZh: "延续首页统一六列页脚与 All services online 状态标识。",
          noteEn: "Closes with the 6-column obsidian footer and system status badge.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 89.8, heightPct: 10.2 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "官方博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://www.framer.com/blog",
      desktopImg: "/catalog/framer/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/framer/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯黑全球通栏导航",
          nameEn: "Global Pitch-Black Navbar",
          layoutZh: "复用暗黑顶栏",
          layoutEn: "Shared Dark Nav",
          noteZh: "实测高 52px，顶栏保持极简暗黑排版。",
          noteEn: "52px dark header across editorial routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.45 },
            mobile: { topPct: 0, heightPct: 0.6 }
          }
        },
        {
          index: "02",
          nameZh: "点阵头条大卡、双列文章目录与客户案例",
          nameEn: "Headline Lead, Article Directory & Case Grid",
          layoutZh: "头条加双栏表",
          layoutEn: "Lead + Index Rows",
          noteZh: "首区以点阵光球文章卡配四行精选推荐，下方用极细横线高密罗列工程与设计长文，衔接 Updates 与 Customer stories。",
          noteEn: "Luminous dot-matrix featured post beside 4 highlights above hairline-ruled article index rows and customer stories.",
          bounds: {
            desktop: { topPct: 0.45, heightPct: 88.55 },
            mobile: { topPct: 0.6, heightPct: 88.4 }
          }
        },
        {
          index: "03",
          nameZh: "AI 提示词收口台与六列暗黑页脚",
          nameEn: "AI Prompt CTA & 6-Column Dark Footer",
          layoutZh: "输入加六列脚",
          layoutEn: "Prompt + 6-Col",
          noteZh: "底部统一收束在交互提示框与六列全站目录。",
          noteEn: "Concludes with the Your next idea prompt box and 6-column dark footer.",
          bounds: {
            desktop: { topPct: 89.0, heightPct: 11.0 },
            mobile: { topPct: 89.0, heightPct: 11.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "模板市场",
      titleEn: "Templates",
      path: "/marketplace/templates/",
      url: "https://www.framer.com/marketplace/templates/",
      desktopImg: "/catalog/framer/pages/docs-desktop.jpg",
      mobileImg: "/catalog/framer/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "模板市场专用搜索顶栏与类目索引",
          nameEn: "Marketplace Search Header & Category Matrix",
          layoutZh: "搜栏加类目",
          layoutEn: "Search + Taxonomy",
          noteZh: "实测高 52px，顶栏内置 Search Templates 输入框，清晰承接下方模板分类区。",
          noteEn: "52px marketplace header with Search Templates field above the taxonomy strip.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.45 },
            mobile: { topPct: 0, heightPct: 0.9 }
          }
        },
        {
          index: "02",
          nameZh: "四列高清建站模板缩略图与价格瀑布墙",
          nameEn: "4-Column Template Thumbnail Showcase Grid",
          layoutZh: "四列作品墙",
          layoutEn: "4-Col Showcase",
          noteZh: "纯黑底面上四列紧凑陈列 16:10 高保真网站模板封图、Agent 兼容小标与作者定价标签。",
          noteEn: "4-column dark gallery of 16:10 website templates paired with creator attributions and pricing badges.",
          bounds: {
            desktop: { topPct: 0.45, heightPct: 94.55 },
            mobile: { topPct: 0.9, heightPct: 93.1 }
          }
        },
        {
          index: "03",
          nameZh: "模板列表底部延续与加载收束",
          nameEn: "Template Directory Continuation",
          layoutZh: "网格收束区",
          layoutEn: "Grid Continuation",
          noteZh: "保持一致卡片栅格密度，避免突兀断点。",
          noteEn: "Concludes with aligned 4-column template cards.",
          bounds: {
            desktop: { topPct: 95.0, heightPct: 5.0 },
            mobile: { topPct: 94.0, heightPct: 6.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "framer-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 52px (y: 0px)",
      img: "/catalog/framer/sections/01-header.webp",
      nameZh: "52px 纯黑极简导航与 8px 纯白按钮",
      nameEn: "52px Pitch-Black Navbar & 8px White Pill CTA",
      noteZh: "#000000 纯黑底与页面完美融为一体，左置几何 Framer 标志，右侧 Log in 配锐利 8px 白底黑字 Sign up。",
      noteEn: "Seamless 52px pitch-black bar pairing geometric mark, 5 links, and crisp white 8px Sign up CTA."
    },
    {
      id: "framer-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 52px)",
      img: "/catalog/framer/sections/02-hero.webp",
      nameZh: "54px 紧凑主标、电光蓝框 AI 画布与 8 客户墙",
      nameEn: "54px Tight Headline, Electric-Blue Agent Canvas",
      noteZh: "居中高亮电光蓝 #0099FF 发光边框的实时设计 Agent 对话与画布预览，底部两行展示 Dribbble、Perplexity、Ramp。",
      noteEn: "Glowing #0099FF AI design canvas workbench anchored under 54px GT Walsheim headlines and 8 partner logos."
    },
    {
      id: "framer-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 6150px)",
      img: "/catalog/framer/sections/03-section.webp",
      nameZh: "六宫格全栈能力矩阵（Web Vitals / CMS / 99.99%）",
      nameEn: "6-Cell Full-Platform Bento (Performance & CMS)",
      noteZh: "#111111 暗炭网格精细内嵌 Core Web Vitals 实时绿标仪表、CMS 结构树、分支协同及 99.99% 运行时指标。",
      noteEn: "Dark Bento matrix highlighting Core Web Vitals (1.1s LCP), CMS collections, branch collaboration, and 99.99% uptime."
    },
    {
      id: "framer-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7600px)",
      img: "/catalog/framer/sections/04-section.webp",
      nameZh: "Shipped with Framer 高饱和标杆官网案例画廊",
      nameEn: "Shipped with Framer Interactive Showcase Gallery",
      noteZh: "全纯黑舞台唯一释放大面积摄影与编辑色彩的画廊区，以圆角卡片叠放顶级团队构建的真实官网成品。",
      noteEn: "Curated gallery bringing editorial photography and color into the dark stage to prove real production polish."
    },
    {
      id: "framer-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 52px)",
      img: "/catalog/framer/sections/05-pricing-tiers.webp",
      nameZh: "四列暗黑订阅梯度卡与唯一电光蓝高亮按钮",
      nameEn: "4-Column Dark Pricing Cards & Blue Pro CTA",
      noteZh: "Free / Basic / Pro / Enterprise 四列采用极细 1px 暗灰边界，全图仅 Pro 卡使用高饱和电光蓝主按钮。",
      noteEn: "4 hairline-bordered #111111 pricing columns elevating Pro exclusively with the vivid blue primary CTA."
    },
    {
      id: "framer-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 680px (y: 11531px)",
      img: "/catalog/framer/sections/06-footer.webp",
      nameZh: "六列全站目录与绿点服务状态底栏",
      nameEn: "6-Column Obsidian Sitemap & Status Footer",
      noteZh: "密集却井然有序的六列产品与方案目录，底端搭配语言切换胶囊、社交图标与 All services online 绿点。",
      noteEn: "Dense 6-column directory anchored by language selector, social links, and an All services online status badge."
    }
  ],
  measuredColors: [
    {
      roleZh: "绝对纯黑主画布",
      roleEn: "Pitch Black Canvas",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "71.0%"
    },
    {
      roleZh: "暗炭一级模块面",
      roleEn: "Obsidian Surface",
      cssVar: "--brand-surface",
      hex: "#111111",
      share: "19.7%"
    },
    {
      roleZh: "次级浮层面板面",
      roleEn: "Elevated Carbon Panel",
      cssVar: "--brand-elevated",
      hex: "#171717",
      share: "4.6%"
    },
    {
      roleZh: "电光蓝画布焦点色",
      roleEn: "Electric Blue Accent",
      cssVar: "--brand-accent",
      hex: "#0099FF",
      share: "2.1%"
    },
    {
      roleZh: "纯白标题与主钮底",
      roleEn: "Pure White Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "1.6%"
    },
    {
      roleZh: "中性灰副文墨色",
      roleEn: "Muted Neutral Gray",
      cssVar: "--brand-muted",
      hex: "#999999",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "GT Walsheim Medium",
      freeAlternative: "Plus Jakarta Sans",
      size: "54px",
      weight: "500",
      lineHeight: "54px (1.00)",
      tracking: "-2.16px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 54px; font-weight: 500; line-height: 1.0; letter-spacing: -2.16px; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "GT Walsheim Medium",
      freeAlternative: "Plus Jakarta Sans",
      size: "54px",
      weight: "500",
      lineHeight: "54px (1.00)",
      tracking: "-2.16px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 54px; font-weight: 500; line-height: 1.0; letter-spacing: -2.16px; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "24.3px (1.35)",
      tracking: "-0.2px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.35; letter-spacing: -0.2px; color: #999999;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "16.9px (1.30)",
      tracking: "-0.01px",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; color: #FFFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白 8px 主行动钮（Get started for free）",
      targetEn: "White 8px Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "width: 148px · height: 34px · bg: #FFFFFF · ink: #050505",
      cssSnippet: "height: 34px; padding: 0 14px; border-radius: 8px; background: #FFFFFF; color: #050505; font-weight: 500;"
    },
    {
      targetZh: "电光蓝发光 AI 画布聚焦框",
      targetEn: "Electric-Blue Luminous Prompt Frame",
      radius: "16px",
      border: "1.5px solid #0099FF",
      shadow: "0 0 40px rgba(0,153,255,0.45)",
      extra: "bg: #0A0E24 · active design-agent frame",
      cssSnippet: "border-radius: 16px; border: 1.5px solid #0099FF; box-shadow: 0 0 40px rgba(0,153,255,0.45);"
    },
    {
      targetZh: "64px 纯黑通栏顶栏",
      targetEn: "64px Obsidian Top Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px · bg: #000000",
      cssSnippet: "height: 64px; background: #000000; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白 8px 主行动钮",
      targetEn: "White Primary CTA",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#050505",
      hoverBg: "#E5E5E5",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".framer-cta { background: #FFFFFF; color: #050505; border-radius: 8px; }\n.framer-cta:hover { background: #E5E5E5; }"
    },
    {
      targetZh: "电光蓝画布选中态",
      targetEn: "Electric Blue Active Border",
      restBg: "#111111",
      restBorder: "#242424",
      restColor: "#FFFFFF",
      hoverBg: "#171717",
      hoverBorder: "#0099FF",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".framer-card { background: #111111; border: 1px solid #242424; }\n.framer-card:hover { border-color: #0099FF; }"
    }
  ]
};
