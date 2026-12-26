import type { CatalogScrapedData } from "@/core/design-md";

export const creativeBoomScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.creativeboom.com/",
      desktopImg: "/catalog/creative-boom/pages/home-desktop.jpg",
      mobileImg: "/catalog/creative-boom/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白杂志字标顶栏",
          nameEn: "Editorial Masthead Navbar",
          layoutZh: "单行两端式",
          layoutEn: "Split Header",
          noteZh: "实测 86px 桌面 / 80px 移动高，左侧展开全大写 CREATIVE BOOM 标志，右侧精简菜单与搜索图标。",
          noteEn: "86px desktop / 80px mobile masthead displaying the uppercase CREATIVE BOOM wordmark and compact menu controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.95 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "头条封面故事网格",
          nameEn: "Lead Cover Story Grid",
          layoutZh: "双栏主次格",
          layoutEn: "Asym Feature",
          noteZh: "巨幅编辑插画搭配 40px 粗简标题领衔左侧主栏，右侧整齐排列当日热点资讯缩略卡。",
          noteEn: "Lead editorial feature paired with a bold 40px headline beside stacked daily design story cards.",
          bounds: {
            desktop: { topPct: 0.95, heightPct: 10.48 },
            mobile: { topPct: 0.49, heightPct: 13.64 }
          }
        },
        {
          index: "03",
          nameZh: "热门趋势专题推荐带",
          nameEn: "Trending Stories Grid",
          layoutZh: "三列图文卡",
          layoutEn: "3-Col Stories",
          noteZh: "纯白画布上横向展开 Basel 品牌识别等高点击深度报道。",
          noteEn: "Three-column trending showcase highlighting branding, illustration, and campaign essays.",
          bounds: {
            desktop: { topPct: 11.43, heightPct: 13.82 },
            mobile: { topPct: 14.13, heightPct: 18.94 }
          }
        },
        {
          index: "04",
          nameZh: "纯黑学科分类索引带",
          nameEn: "Black Discipline Index Band",
          layoutZh: "反色链接带",
          layoutEn: "Dark Taxon Bar",
          noteZh: "高对比 #000000 横幅排开 Advertising、Branding、Typography 等全部创意垂直分类。",
          noteEn: "Stark #000000 band indexing core creative disciplines across advertising, branding, and type.",
          bounds: {
            desktop: { topPct: 25.25, heightPct: 5.04 },
            mobile: { topPct: 33.07, heightPct: 3.02 }
          }
        },
        {
          index: "05",
          nameZh: "创始伙伴与工作室展墙",
          nameEn: "Founding Partners Showcase",
          layoutZh: "多列徽标卡",
          layoutEn: "Partner Cards",
          noteZh: "展示支持独立艺术新闻的多家知名设计工作室品牌标与简介。",
          noteEn: "Clean showcase honoring founding design studios supporting independent journalism.",
          bounds: {
            desktop: { topPct: 30.29, heightPct: 15.53 },
            mobile: { topPct: 36.09, heightPct: 9.49 }
          }
        },
        {
          index: "06",
          nameZh: "资讯洞察灵感与招聘长流",
          nameEn: "News, Insight & Jobs Stream",
          layoutZh: "多章杂志流",
          layoutEn: "Editorial Feed",
          noteZh: "按 News、Insight、Inspiration 及 Latest jobs 分章铺陈，穿插暖奶油底与完整多栏页脚。",
          noteEn: "Sectioned streams for News, Insight, Inspiration, and Latest jobs closing with a full dark masthead footer.",
          bounds: {
            desktop: { topPct: 45.82, heightPct: 54.18 },
            mobile: { topPct: 45.58, heightPct: 54.42 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cb-sec-01",
      index: "01",
      nameZh: "纯白杂志字标顶栏",
      nameEn: "Editorial Masthead Navbar",
      selector: "<header>",
      bbox: "1440 × 86px (y: 0px)",
      img: "/catalog/creative-boom/sections/01-header.webp",
      noteZh: "86px 极简白底报头，左侧全大写 CREATIVE BOOM 几何字标。",
      noteEn: "86px crisp white masthead featuring the uppercase CREATIVE BOOM logotype."
    },
    {
      id: "cb-sec-02",
      index: "02",
      nameZh: "头条封面故事网格",
      nameEn: "Lead Cover Story Grid",
      selector: "<div>",
      bbox: "1440 × 840px (y: 86px)",
      img: "/catalog/creative-boom/sections/02-div.webp",
      noteZh: "明黄与珊瑚色插画主导首屏头条，配简洁无衬线大标题与辅栏列表。",
      noteEn: "Vibrant lead editorial illustration balanced beside compact story thumbnails."
    },
    {
      id: "cb-sec-03",
      index: "03",
      nameZh: "热门趋势专题推荐带",
      nameEn: "Trending Feature Band",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1040px)",
      img: "/catalog/creative-boom/sections/03-div.webp",
      noteZh: "干净三列排版突出 Basel 等重磅品牌重塑案例。",
      noteEn: "Clean three-column layout spotlighting standout branding case studies."
    },
    {
      id: "cb-sec-04",
      index: "04",
      nameZh: "纯黑学科分类索引带",
      nameEn: "Dark Discipline Taxon Bar",
      selector: "<div>",
      bbox: "1440 × 458px (y: 2297px)",
      img: "/catalog/creative-boom/sections/04-div.webp",
      noteZh: "全幅纯黑反色带清晰切换全站设计垂直频道。",
      noteEn: "High-contrast #000000 discipline strip resetting page rhythm."
    },
    {
      id: "cb-sec-05",
      index: "05",
      nameZh: "创始伙伴标题过渡条",
      nameEn: "Founding Partners Header",
      selector: "<div>",
      bbox: "1440 × 258px (y: 2755px)",
      img: "/catalog/creative-boom/sections/05-div.webp",
      noteZh: "极简双栏引导语引出独立媒体赞助设计机构矩阵。",
      noteEn: "Minimal typographic intro framing the founding design studio roster."
    },
    {
      id: "cb-sec-06",
      index: "06",
      nameZh: "工作室品牌伙伴卡片组",
      nameEn: "Partner Studio Cards",
      selector: "<article>",
      bbox: "1440 × 593px (y: 3013px)",
      img: "/catalog/creative-boom/sections/06-article.webp",
      noteZh: "等高黑框与亮色标志卡整齐并列展示顶级设计团队。",
      noteEn: "Crisp horizontal cards showcasing founding partner studio identities."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净纸白主画布",
      roleEn: "Editorial White Canvas",
      cssVar: "--cb-canvas",
      hex: "#FFFFFF",
      share: "66.3%"
    },
    {
      roleZh: "暖奶油杂志底色",
      roleEn: "Warm Cream Surface",
      cssVar: "--cb-cream",
      hex: "#FBF7EF",
      share: "22.8%"
    },
    {
      roleZh: "纯黑反色专题带",
      roleEn: "Stark Black Contrast Band",
      cssVar: "--cb-ink",
      hex: "#000000",
      share: "10.9%"
    },
    {
      roleZh: "琥珀金徽章点缀",
      roleEn: "Amber Gold Pill Accent",
      cssVar: "--cb-amber",
      hex: "#FFBE3C",
      share: "0.5%"
    },
    {
      roleZh: "炭褐辅说明文字",
      roleEn: "Muted Espresso Label",
      cssVar: "--cb-muted",
      hex: "#524D45",
      share: "0.4%"
    },
    {
      roleZh: "暖沙卡片过渡底",
      roleEn: "Warm Sand Tint",
      cssVar: "--cb-sand",
      hex: "#F3ECE0",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Roobert",
      freeAlternative: "Space Grotesk",
      size: "40px",
      weight: "500",
      lineHeight: "46px (1.15)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 40px; font-weight: 500; line-height: 1.15; color: #000000;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Roobert",
      freeAlternative: "Space Grotesk",
      size: "30px",
      weight: "500",
      lineHeight: "36px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 30px; font-weight: 500; line-height: 1.2; color: #FFBE3C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ABC Diatype",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #000000;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "琥珀金招聘胶囊徽标",
      targetEn: "Amber Gold Hiring Pill",
      radius: "9999px",
      border: "0px none",
      shadow: "none",
      extra: "height: 26px · padding: 0 12px · bg: #FFBE3C",
      cssSnippet:
        "height: 26px; padding: 0 12px; border-radius: 9999px; background: #FFBE3C; color: #000000; font-size: 12px; font-weight: 600;"
    },
    {
      targetZh: "锐角报道摄影图框",
      targetEn: "Sharp Print Photo Frame",
      radius: "0px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "border-radius: 0px; border-top: 1px solid #000000; background: #FFFFFF;"
    },
    {
      targetZh: "纯黑报头导航栏",
      targetEn: "Crisp White Masthead Header",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 86px · background: #FFFFFF",
      cssSnippet:
        "height: 86px; background: #FFFFFF; color: #000000;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀金状态胶囊",
      targetEn: "Amber Status Pill",
      restBg: "#FFBE3C",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#E5A527",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".cb-pill { background: #FFBE3C; color: #000000; border-radius: 9999px; transition: opacity 150ms ease; }\n.cb-pill:hover { opacity: 0.85; }"
    },
    {
      targetZh: "反色学科分类文字链",
      targetEn: "Dark Discipline Text Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#FFBE3C",
      transition: "150ms ease",
      cssSnippet:
        ".cb-taxon { color: #FFFFFF; transition: color 150ms ease; }\n.cb-taxon:hover { color: #FFBE3C; }"
    }
  ]
};
