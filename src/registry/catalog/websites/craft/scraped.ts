import type { CatalogScrapedData } from "@/core/design-md";

export const craftScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.craft.do/",
      desktopImg: "/catalog/craft/pages/home-desktop.jpg",
      mobileImg: "/catalog/craft/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "促活横幅与悬浮纯白胶囊顶栏",
          nameEn: "Promo Strip & Floating Pill Navbar",
          layoutZh: "悬浮胶囊顶栏",
          layoutEn: "Floating Pill Nav",
          noteZh: "实测总高 136px，顶部黑金细条衔接晴空画框内悬浮的 52px 纯白全胶囊导航（CRAFT 字标、六项菜单与纯黑 Try Craft Free）。",
          noteEn: "136px top band pairing the promo bar with a 52px pure-white floating pill navbar and ink-black CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.24 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "晴空剪纸拼贴舞台与衬线首屏",
          nameEn: "Pastel Sky Paper Collage Hero",
          layoutZh: "剪纸窗加衬线",
          layoutEn: "Paper Hero Stage",
          noteZh: "在 24px 圆角的 #B8CAF5 蓝天撕纸云朵画框中居中排布 66px Newsreader 衬线标题与 Joe's Space 彩色文档应用实景窗。",
          noteEn: "Frames a 66px serif headline and colorful Joe's Space app window inside a 24px torn-paper sky collage.",
          bounds: {
            desktop: { topPct: 1.24, heightPct: 14.76 },
            mobile: { topPct: 0.72, heightPct: 14.28 }
          }
        },
        {
          index: "03",
          nameZh: "创作者肖像带与粉彩手账模块栈",
          nameEn: "Creator Portraits & Pastel Module Cards",
          layoutZh: "肖像带加色卡",
          layoutEn: "Portraits + Cards",
          noteZh: "先以五位真实创作者暖彩人像建立温度，再依次展开矢车菊蓝写作卡、薄荷绿 MCP/API 连接卡与暖鹅黄日程规划卡。",
          noteEn: "Pairs a 5-creator portrait row with cornflower Write, mint Imagine MCP/API, and butter-yellow Plan cards.",
          bounds: {
            desktop: { topPct: 16.0, heightPct: 48.0 },
            mobile: { topPct: 15.0, heightPct: 47.5 }
          }
        },
        {
          index: "04",
          nameZh: "空间分类、个性封面墙与双栏定价",
          nameEn: "Spaces, Custom Covers & Inline Pricing",
          layoutZh: "三卡加双定价",
          layoutEn: "Spaces + Pricing",
          noteZh: "展示 Spaces / Folders / Collections 三列组织方式与多彩手绘文档封面横滑带，衔接 Free 与 Craft Plus 双栏价格卡。",
          noteEn: "Showcases 3-column organization, custom notebook cover carousel, and inline Free vs Plus pricing cards.",
          bounds: {
            desktop: { topPct: 64.0, heightPct: 28.0 },
            mobile: { topPct: 62.5, heightPct: 28.0 }
          }
        },
        {
          index: "05",
          nameZh: "水彩薄荷转化横幅与纯黑五列页脚",
          nameEn: "Watercolor CTA Banner & Ink Footer",
          layoutZh: "薄荷条加黑脚",
          layoutEn: "Mint CTA + Footer",
          noteZh: "以柔和薄荷绿 Let's get started 圆角横幅过渡至高对比深墨黑五列站点地图页脚。",
          noteEn: "Transitions from a soft mint Let's get started card into a high-contrast ink-black 5-column sitemap footer.",
          bounds: {
            desktop: { topPct: 92.0, heightPct: 8.0 },
            mobile: { topPct: 90.5, heightPct: 9.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.craft.do/pricing",
      desktopImg: "/catalog/craft/pages/pricing-desktop.webp",
      mobileImg: "/catalog/craft/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮纯白胶囊顶栏",
          nameEn: "Floating Pill Global Header",
          layoutZh: "悬浮胶囊顶栏",
          layoutEn: "Floating Pill Nav",
          noteZh: "实测高度 106px，跨子页延续暖奶油底上的纯白胶囊导航与纯黑转化按钮。",
          noteEn: "106px header maintaining the floating white pill navigation bar on warm cream paper.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.35 },
            mobile: { topPct: 0, heightPct: 0.95 }
          }
        },
        {
          index: "02",
          nameZh: "个人与团队方案阶梯及权益对照表",
          nameEn: "Tier Cards & Full Feature Matrix",
          layoutZh: "套餐卡对照表",
          layoutEn: "Tiers + Matrix",
          noteZh: "以暖奶油与深墨黑高对比卡片区分免费版、Plus 与家庭团队方案，下方配详尽的跨设备同步、AI 与空间配额对照表及 FAQ。",
          noteEn: "Contrasts warm-cream and ink-black plan cards above a full sync, AI, and workspace comparison table and FAQ.",
          bounds: {
            desktop: { topPct: 1.35, heightPct: 88.65 },
            mobile: { topPct: 0.95, heightPct: 87.55 }
          }
        },
        {
          index: "03",
          nameZh: "深墨黑五列目录页脚",
          nameEn: "Ink-Black 5-Column Footer",
          layoutZh: "深黑五列页脚",
          layoutEn: "5-Col Dark Footer",
          noteZh: "统一以纯黑圆角大块承载全平台下载入口（Mac / iPad / iPhone / Windows / Vision Pro）与版权声明。",
          noteEn: "Closes with the signature ink-black rounded footer listing Mac, iPad, iPhone, Windows, and Vision Pro apps.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 88.5, heightPct: 11.5 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "官方博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://www.craft.do/blog",
      desktopImg: "/catalog/craft/pages/changelog-desktop.webp",
      mobileImg: "/catalog/craft/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮纯白胶囊顶栏",
          nameEn: "Floating Pill Global Header",
          layoutZh: "悬浮胶囊顶栏",
          layoutEn: "Floating Pill Nav",
          noteZh: "实测高度 106px，博客频道保持清爽暖白留白与一致的胶囊导航。",
          noteEn: "106px header preserving generous warm-paper breathing room above the blog masthead.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.38 },
            mobile: { topPct: 0, heightPct: 1.35 }
          }
        },
        {
          index: "02",
          nameZh: "双栏分类导览与三列插画文章墙",
          nameEn: "Category Index & 3-Column Illustrated Grid",
          layoutZh: "导览加三列墙",
          layoutEn: "Index + 3-Col Grid",
          noteZh: "顶部以大号衬线字体排布六大专栏入口与 What's New 横幅，下方以三列圆角缩略图卡片陈列 Craft Agents、visionOS 与工程故事。",
          noteEn: "Large serif topic links and What's New banner above a 3-column grid of illustrated engineering and release stories.",
          bounds: {
            desktop: { topPct: 1.38, heightPct: 89.62 },
            mobile: { topPct: 1.35, heightPct: 87.65 }
          }
        },
        {
          index: "03",
          nameZh: "深墨黑五列目录页脚",
          nameEn: "Ink-Black 5-Column Footer",
          layoutZh: "深黑五列页脚",
          layoutEn: "5-Col Dark Footer",
          noteZh: "底部以深墨黑圆角容器规整收束五列导航与社媒图标。",
          noteEn: "Wraps up with the dark ink-black 5-column navigation and social footer.",
          bounds: {
            desktop: { topPct: 91.0, heightPct: 9.0 },
            mobile: { topPct: 89.0, heightPct: 11.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "craft-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 136px (y: 0px)",
      img: "/catalog/craft/sections/01-header.webp",
      nameZh: "黑金促活条与纯白全胶囊悬浮顶栏",
      nameEn: "Promo Bar & Floating White Pill Navbar",
      noteZh: "实测 136px 顶部带完整收纳晴空画框内悬浮的 52px 纯白胶囊导航栏、几何粗体 CRAFT 字标与纯黑主按钮。",
      noteEn: "136px top band framing the 52px floating white pill navbar, geometric CRAFT logotype, and black CTA pill."
    },
    {
      id: "craft-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 136px)",
      img: "/catalog/craft/sections/02-hero.webp",
      nameZh: "蓝天撕纸拼贴舞台与彩色手账桌面窗",
      nameEn: "Torn-Paper Sky Collage & App Window Hero",
      noteZh: "66px 优雅衬线标题配半透明柔雾胶囊按钮，下方嵌入层叠撕纸云朵与色彩明快的 Joe's Space 原生应用界面。",
      noteEn: "66px serif display type and frosted CTA above layered torn-paper clouds and the colorful Joe's Space macOS window."
    },
    {
      id: "craft-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1510px)",
      img: "/catalog/craft/sections/03-section.webp",
      nameZh: "真实创作者暖彩人像与手写衬线注脚",
      nameEn: "Creator Portrait Cards & Italic Captions",
      noteZh: "完整框入 How people use Craft 标题与五张饱和手绘背景创作者人像卡，下方配斜体衬线使用场景说明。",
      noteEn: "Frames How people use Craft above five saturated creator portrait cards paired with editorial italic serif notes."
    },
    {
      id: "craft-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2410px)",
      img: "/catalog/craft/sections/04-section.webp",
      nameZh: "矢车菊蓝写作大卡与多级文档卡片叠层",
      nameEn: "Cornflower Write Card & Nested Doc Stack",
      noteZh: "24px 圆角粉蓝容器完整呈现左侧 Todo 与 My Sourdough Bread 暖杏叠窗，右侧排布 From first thought to final form 主标题与四大能力图标。",
      noteEn: "24px pastel-blue card framing nested Todo and My Sourdough Bread windows beside the Write headline and 4 feature icons."
    },
    {
      id: "craft-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 136px)",
      img: "/catalog/craft/sections/05-pricing-tiers.webp",
      nameZh: "暖奶油底高对比套餐梯度卡",
      nameEn: "Warm-Paper High-Contrast Pricing Tiers",
      noteZh: "在 #FCF9F7 纸感底色上以纯白与纯墨黑双色卡片拉开免费与 Plus 订阅层级，圆角与胶囊按钮保持手账级亲和感。",
      noteEn: "Pairs crisp white and deep ink-black plan cards on #FCF9F7 cream paper with friendly full-pill CTAs."
    },
    {
      id: "craft-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 620px (y: 10384px)",
      img: "/catalog/craft/sections/06-footer.webp",
      nameZh: "深墨黑大圆角五列全平台页脚",
      nameEn: "Ink-Black Rounded 5-Column Footer",
      noteZh: "内缩圆角深黑容器清晰罗列 Product、Community、Support、Company 与全苹果生态/Windows 下载链接。",
      noteEn: "Inset rounded #030302 footer organizing 5 sitemap columns across iOS, macOS, Windows, and visionOS."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖奶油纸张主画布",
      roleEn: "Warm Cream Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#FCF9F7",
      share: "23.0%"
    },
    {
      roleZh: "纯白窗口与悬浮栏",
      roleEn: "Pure White Window Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "20.1%"
    },
    {
      roleZh: "纯墨黑标题与主钮",
      roleEn: "Ink Black Text & Pill CTA",
      cssVar: "--brand-ink",
      hex: "#030302",
      share: "12.2%"
    },
    {
      roleZh: "淡晴空剪纸蓝底",
      roleEn: "Pastel Sky Paper Blue",
      cssVar: "--brand-sky",
      hex: "#B8CAF5",
      share: "11.9%"
    },
    {
      roleZh: "柔灰次级模块底",
      roleEn: "Soft Neutral Surface",
      cssVar: "--brand-elevated",
      hex: "#F7F7F7",
      share: "9.0%"
    },
    {
      roleZh: "薄荷手账卡片绿",
      roleEn: "Pastel Mint Card Accent",
      cssVar: "--brand-mint",
      hex: "#9BD8A9",
      share: "7.8%"
    },
    {
      roleZh: "暖鹅黄贴纸点缀",
      roleEn: "Butter Yellow Paper Accent",
      cssVar: "--brand-yellow",
      hex: "#FDE99B",
      share: "6.7%"
    },
    {
      roleZh: "交互亮蓝链接焦色",
      roleEn: "Interactive Bright Blue",
      cssVar: "--brand-accent",
      hex: "#0087FF",
      share: "9.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Untitled Serif",
      freeAlternative: "Newsreader",
      size: "66px",
      weight: "400",
      lineHeight: "66px (1.00)",
      tracking: "-1.98px (-0.03em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 66px; font-weight: 400; line-height: 1.0; letter-spacing: -0.03em; color: #030302;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Untitled Serif",
      freeAlternative: "Newsreader",
      size: "56px",
      weight: "400",
      lineHeight: "61.6px (1.10)",
      tracking: "-1.68px (-0.03em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 56px; font-weight: 400; line-height: 1.1; letter-spacing: -0.03em; color: #030302;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Untitled Serif",
      freeAlternative: "Newsreader",
      size: "20px",
      weight: "400",
      lineHeight: "28px (1.40)",
      tracking: "-0.6px (-0.03em)",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #1F2225;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 13px; font-weight: 500; line-height: 1.38; color: #5C5B57;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "悬浮纯白胶囊顶栏与纯黑主钮",
      targetEn: "Floating Pill Navbar & Black CTA",
      radius: "9999px",
      border: "1px solid rgba(3,3,2,0.08)",
      shadow: "0 6px 24px rgba(3,3,2,0.08)",
      extra: "height: 52px (bar) / 36px (CTA) · bg: #FFFFFF / #030302",
      cssSnippet: "height: 52px; padding: 0 12px 0 20px; border-radius: 9999px; background: rgba(255,255,255,0.92); box-shadow: 0 6px 24px rgba(3,3,2,0.08);"
    },
    {
      targetZh: "24px 大圆角剪纸首屏与粉彩模块大卡",
      targetEn: "24px Collage Hero & Pastel Showcase Card",
      radius: "24px",
      border: "none",
      shadow: "0 16px 48px rgba(3,3,2,0.08)",
      extra: "bg: #B8CAF5 / #9BD8A9 / #FDE99B",
      cssSnippet: "border-radius: 24px; overflow: hidden; box-shadow: 0 16px 48px rgba(3,3,2,0.08);"
    },
    {
      targetZh: "16px 内部纯白应用子卡片与日程块",
      targetEn: "16px Nested White Workspace Card",
      radius: "16px",
      border: "1px solid rgba(3,3,2,0.06)",
      shadow: "0 4px 14px rgba(3,3,2,0.04)",
      extra: "bg: #FFFFFF · crisp inner panel",
      cssSnippet: "border-radius: 16px; background: #FFFFFF; border: 1px solid rgba(3,3,2,0.06); box-shadow: 0 4px 14px rgba(3,3,2,0.04);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯墨黑胶囊主钮（Try Craft Free）",
      targetEn: "Ink Black Primary Pill",
      restBg: "#030302",
      restBorder: "#030302",
      restColor: "#FFFFFF",
      hoverBg: "#242422",
      hoverBorder: "#242422",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".craft-cta { background: #030302; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.craft-cta:hover { background: #242422; }"
    },
    {
      targetZh: "浅天蓝柔雾体验按钮",
      targetEn: "Frosted Hero Pill CTA",
      restBg: "#E6F0FA",
      restBorder: "#FFFFFF",
      restColor: "#030302",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#0087FF",
      transition: "150ms ease",
      cssSnippet: ".craft-hero-btn { background: rgba(255,255,255,0.75); color: #030302; border-radius: 9999px; transition: all 150ms ease; }\n.craft-hero-btn:hover { background: #FFFFFF; }"
    }
  ]
};
