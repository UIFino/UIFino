import type { CatalogScrapedData } from "@/core/design-md";

export const rustLangScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1152px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.rust-lang.org/",
      desktopImg: "/catalog/rust-lang/pages/home-desktop.webp",
      mobileImg: "/catalog/rust-lang/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "粗衬线标志与首屏横幅",
          nameEn: "Slab Hero Masthead",
          layoutZh: "左标右黄钮",
          layoutEn: "Masthead Hero",
          noteZh: "纯白清爽顶区左侧陈列标志性齿轮标、96px Alfa Slab One 大标题与 Fira Sans 副标，右侧高对比亮黄（#FFC832）Get Started 按钮直达安装页。",
          noteEn: "Crisp white masthead pairing the Rust cogwheel, 96px Alfa Slab One wordmark, and Fira Sans lead with a bold #FFC832 Get Started CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 12.55 },
            mobile: { topPct: 0, heightPct: 12.27 }
          }
        },
        {
          index: "02",
          nameZh: "深松绿三列核心优势带",
          nameEn: "Why Rust Emerald Band",
          layoutZh: "绿底三等列",
          layoutEn: "3-Col Emerald",
          noteZh: "全幅切换至 #0B7261 深松绿色块，以三列干净排版阐述 Performance、Reliability 与 Productivity。",
          noteEn: "Full-bleed #0B7261 emerald block detailing Performance, Reliability, and Productivity across three balanced columns.",
          bounds: {
            desktop: { topPct: 12.55, heightPct: 13.84 },
            mobile: { topPct: 12.27, heightPct: 14.45 }
          }
        },
        {
          index: "03",
          nameZh: "深靛紫四大应用领域阵",
          nameEn: "Build It Indigo Band",
          layoutZh: "紫底四图标",
          layoutEn: "4-Col Domains",
          noteZh: "全幅 #2E2459 深靛紫配合亮白线框图标与绯红（#A72145）行动按钮，呈现 CLI、Wasm、网络与嵌入式生态。",
          noteEn: "Deep #2E2459 indigo showcase combining white line icons with crimson (#A72145) buttons for CLI, WebAssembly, Networking, and Embedded.",
          bounds: {
            desktop: { topPct: 26.39, heightPct: 19.48 },
            mobile: { topPct: 26.72, heightPct: 22.85 }
          }
        },
        {
          index: "04",
          nameZh: "白底生产级企业证言带",
          nameEn: "Production Proof Quotes",
          layoutZh: "双栏白引述",
          layoutEn: "Proof Quotes",
          noteZh: "回到纯白底板，简洁罗列工业级采用说明与企业技术负责人引述。",
          noteEn: "Returns to pure white framing enterprise adoption statements and concise engineering quotes.",
          bounds: {
            desktop: { topPct: 45.87, heightPct: 9.72 },
            mobile: { topPct: 49.57, heightPct: 8.28 }
          }
        },
        {
          index: "05",
          nameZh: "绯红社区参与行动带",
          nameEn: "Get Involved Crimson Band",
          layoutZh: "红底双行块",
          layoutEn: "Crimson CTA",
          noteZh: "饱和 #A72145 绯红通栏突出 Read Rust、Watch Rust 与 Contribute code 三大社区入口。",
          noteEn: "Bold #A72145 crimson band highlighting Read Rust, Watch Rust, and Contribute code community paths.",
          bounds: {
            desktop: { topPct: 55.59, heightPct: 16.62 },
            mobile: { topPct: 57.85, heightPct: 14.84 }
          }
        },
        {
          index: "06",
          nameZh: "白底开源致谢赞助区块",
          nameEn: "Thanks Sponsors Band",
          layoutZh: "双栏白致谢",
          layoutEn: "Sponsor Credits",
          noteZh: "以明黄下划线结构区分个人贡献者与企业基础设施赞助致谢。",
          noteEn: "Clean two-column white band underlined in #FFC832 honoring contributors and infrastructure sponsors.",
          bounds: {
            desktop: { topPct: 72.21, heightPct: 14.01 },
            mobile: { topPct: 72.69, heightPct: 13.42 }
          }
        },
        {
          index: "07",
          nameZh: "铁灰蓝多栏开源页脚",
          nameEn: "Slate Blue Sitemap Footer",
          layoutZh: "灰蓝多列脚",
          layoutEn: "Slate Footer",
          noteZh: "沉稳 #2A3439 铁灰蓝收束文档资源、政策链接、社媒与语言切换器。",
          noteEn: "Grounded #2A3439 slate-blue footer organizing documentation, governance policies, social icons, and locale selector.",
          bounds: {
            desktop: { topPct: 86.22, heightPct: 13.78 },
            mobile: { topPct: 86.11, heightPct: 13.89 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "rust-lang-sec-01",
      index: "01",
      nameZh: "粗衬线标志与亮黄启动首屏",
      nameEn: "Slab Masthead & Yellow CTA",
      selector: "<div>",
      bbox: "1440 × 438px (y: 0px)",
      img: "/catalog/rust-lang/sections/01-header.webp",
      noteZh: "纯白画布左排 96px Alfa Slab One 主标与版本链接，右侧以亮黄块锚定安装入口。",
      noteEn: "Uncluttered white masthead pairing 96px Alfa Slab One typography with a high-contrast #FFC832 Get Started CTA."
    },
    {
      id: "rust-lang-sec-02",
      index: "02",
      nameZh: "深松绿三列核心优势带",
      nameEn: "Emerald Core Pillars Band",
      selector: "<section>",
      bbox: "1440 × 483px (y: 438px)",
      img: "/catalog/rust-lang/sections/02-section.webp",
      noteZh: "厚实 #0B7261 深松绿配合明黄装饰线，清爽陈列三大语言核心价值。",
      noteEn: "Solid #0B7261 emerald section underscored with crisp yellow rules presenting Rust's three pillars."
    },
    {
      id: "rust-lang-sec-03",
      index: "03",
      nameZh: "深靛紫四大工程场景矩阵",
      nameEn: "Indigo Four-Domain Showcase",
      selector: "<section>",
      bbox: "1440 × 680px (y: 921px)",
      img: "/catalog/rust-lang/sections/03-section.webp",
      noteZh: "#2E2459 靛紫底块搭配绯红按钮整齐展示四大典型应用方向。",
      noteEn: "#2E2459 indigo block pairing line icons and crimson buttons across four primary engineering domains."
    },
    {
      id: "rust-lang-sec-04",
      index: "04",
      nameZh: "纯白生产级应用证言区",
      nameEn: "Production Adoption Statements",
      selector: "<section>",
      bbox: "1440 × 339px (y: 1601px)",
      img: "/catalog/rust-lang/sections/04-section.webp",
      noteZh: "高留白过渡带以克制黑字引述强化企业级可靠性信任。",
      noteEn: "Airy white band reinforcing enterprise trust through clean adoption summaries."
    },
    {
      id: "rust-lang-sec-05",
      index: "05",
      nameZh: "绯红全幅社区参与号召带",
      nameEn: "Crimson Community Action Band",
      selector: "<section>",
      bbox: "1440 × 580px (y: 1940px)",
      img: "/catalog/rust-lang/sections/05-section.webp",
      noteZh: "大胆 #A72145 绯红色块清晰导流学习文档、视频与开源贡献。",
      noteEn: "Bold #A72145 crimson band framing reading, video, and contribution pathways."
    },
    {
      id: "rust-lang-sec-06",
      index: "06",
      nameZh: "开源贡献与赞助致谢双栏",
      nameEn: "Open Source Thanks Section",
      selector: "<section>",
      bbox: "1440 × 489px (y: 2520px)",
      img: "/catalog/rust-lang/sections/06-section.webp",
      noteZh: "回归纯白底配亮黄饰线，庄重致谢全球志愿者与赞助方。",
      noteEn: "Clean white closing band accented by yellow hairlines acknowledging global contributors."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白核心留白画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "50.2%"
    },
    {
      roleZh: "深靛紫场景区块底色",
      roleEn: "Deep Indigo Band",
      cssVar: "--brand-indigo",
      hex: "#2E2459",
      share: "15.6%"
    },
    {
      roleZh: "绯红色社区与主按钮",
      roleEn: "Crimson Accent Band",
      cssVar: "--brand-accent",
      hex: "#A72145",
      share: "12.8%"
    },
    {
      roleZh: "深松绿核心优势通栏",
      roleEn: "Emerald Pillar Band",
      cssVar: "--brand-emerald",
      hex: "#0B7261",
      share: "10.1%"
    },
    {
      roleZh: "铁灰蓝沉稳页脚底色",
      roleEn: "Slate Blue Footer",
      cssVar: "--brand-footer",
      hex: "#2A3439",
      share: "10.1%"
    },
    {
      roleZh: "明黄启动高光强调色",
      roleEn: "Golden Yellow Spark",
      cssVar: "--brand-yellow",
      hex: "#FFC832",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Alfa Slab One",
      freeAlternative: "Libre Baskerville",
      size: "96px",
      weight: "400",
      lineHeight: "115.2px (1.20)",
      tracking: "1px",
      cssSnippet:
        "font-family: \"Libre Baskerville\", Georgia, serif; font-size: 96px; font-weight: 700; line-height: 1.2; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Fira Sans",
      freeAlternative: "IBM Plex Sans",
      size: "36px",
      weight: "300",
      lineHeight: "45px (1.25)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"IBM Plex Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 300; line-height: 1.25; color: #000000;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Fira Sans",
      freeAlternative: "IBM Plex Sans",
      size: "36px",
      weight: "600",
      lineHeight: "46.8px (1.30)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"IBM Plex Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 600; line-height: 1.3; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Fira Sans",
      freeAlternative: "Inter",
      size: "27px",
      weight: "400",
      lineHeight: "43.2px (1.60)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 27px; font-weight: 400; line-height: 1.6; color: #000000;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "绯红描边硬朗行动钮",
      targetEn: "Crimson Action Button",
      radius: "4px",
      border: "1px solid #A72145",
      shadow: "none",
      extra: "height: 41px · padding: 0 30px · bg #A72145",
      cssSnippet:
        "height: 41px; padding: 0 30px; border-radius: 4px; background: #A72145; color: #FFFFFF; border: 1px solid #A72145;"
    },
    {
      targetZh: "明黄启动焦点主按钮",
      targetEn: "Golden Get Started CTA",
      radius: "4px",
      border: "1px solid #FFC832",
      shadow: "none",
      extra: "bg #FFC832 · ink #000000 · high contrast",
      cssSnippet:
        "padding: 12px 28px; border-radius: 4px; background: #FFC832; color: #000000; border: 1px solid #FFC832;"
    },
    {
      targetZh: "平铺无阴影撞色通栏带",
      targetEn: "Flat Color-Blocked Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "solid #0B7261 / #2E2459 / #A72145",
      cssSnippet:
        "padding: 64px 0; border-radius: 0px; box-shadow: none; background: #0B7261; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "绯红社区行动按钮",
      targetEn: "Crimson Primary Button",
      restBg: "#A72145",
      restBorder: "#A72145",
      restColor: "#FFFFFF",
      hoverBg: "#881937",
      hoverBorder: "#881937",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet:
        ".rust-btn { background: #A72145; color: #FFFFFF; border-radius: 4px; transition: background-color 150ms ease; }\n.rust-btn:hover { background: #881937; }"
    },
    {
      targetZh: "明黄首屏启动按钮",
      targetEn: "Golden Yellow CTA",
      restBg: "#FFC832",
      restBorder: "#FFC832",
      restColor: "#000000",
      hoverBg: "#E6B220",
      hoverBorder: "#E6B220",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet:
        ".rust-yellow { background: #FFC832; color: #000000; border-radius: 4px; transition: background-color 150ms ease; }\n.rust-yellow:hover { background: #E6B220; }"
    }
  ]
};
