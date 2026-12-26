import type { CatalogScrapedData } from "@/core/design-md";

export const golangScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1212px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://go.dev/",
      desktopImg: "/catalog/golang/pages/home-desktop.webp",
      mobileImg: "/catalog/golang/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "海青蓝品牌导航栏",
          nameEn: "Go Cyan Brand Navbar",
          layoutZh: "单行青顶栏",
          layoutEn: "Simple Bar",
          noteZh: "56px 高标志性 Go 青蓝（#007D9C）顶栏左置白色 GO 字标，右侧整齐排列 Why Go、Learn、Docs、Packages 与 Community 入口。",
          noteEn: "56px iconic #007D9C Go-cyan header anchoring the white GO wordmark left and clean documentation navigation right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.46 },
            mobile: { topPct: 0, heightPct: 0.89 }
          }
        },
        {
          index: "02",
          nameZh: "地鼠吉祥物首屏横幅",
          nameEn: "Gopher Hero Banner",
          layoutZh: "蓝底左文右图",
          layoutEn: "Cyan Split Hero",
          noteZh: "深海青底配经典爬梯 Gopher 矢量插画，左侧以 39.2px 清晰白字陈述安全可扩展定位并配高反差明黄（#FDDD00）Get Started 按钮。",
          noteEn: "Solid Go-cyan band pairing the beloved climbing Gopher illustration with white hero copy and a crisp #FDDD00 Get Started button.",
          bounds: {
            desktop: { topPct: 1.46, heightPct: 10.26 },
            mobile: { topPct: 0.89, heightPct: 9.61 }
          }
        },
        {
          index: "03",
          nameZh: "采用企业徽标与证言区",
          nameEn: "Companies Using Go",
          layoutZh: "徽标加引述",
          layoutEn: "Logo Grid",
          noteZh: "纯白底展示 Google、PayPal、Cloudflare、Meta、ByteDance、Netflix、Uber 等彩色徽标矩阵与工程师证言。",
          noteEn: "Pure white grid featuring Google, PayPal, Cloudflare, Meta, ByteDance, Netflix, and Uber beside developer quotes.",
          bounds: {
            desktop: { topPct: 11.72, heightPct: 21.88 },
            mobile: { topPct: 10.5, heightPct: 21.5 }
          }
        },
        {
          index: "04",
          nameZh: "在线交互式演练场",
          nameEn: "Interactive Try Go Sandbox",
          layoutZh: "居中编辑器",
          layoutEn: "Code Sandbox",
          noteZh: "浅奶黄（#FFFFDD）复古实用代码编辑窗支持一键运行、分享与引导教程，体现 Go 务实直接的工程文化。",
          noteEn: "Pragmatic #FFFFDD pale-yellow code editor offering instant Run, Share, and Tour controls right on the homepage.",
          bounds: {
            desktop: { topPct: 33.6, heightPct: 15.1 },
            mobile: { topPct: 32.0, heightPct: 14.0 }
          }
        },
        {
          index: "05",
          nameZh: "四大应用场景卡片阵",
          nameEn: "What's Possible With Go",
          layoutZh: "三列白卡片",
          layoutEn: "Card Grid",
          noteZh: "以轻量 1px #C6C8CA 边框卡拆解云原生服务、CLI、Web 开发与 DevOps 生态及热门包推荐。",
          noteEn: "Clean hairline cards highlighting Cloud Services, CLIs, Web Development, and DevOps with direct package links.",
          bounds: {
            desktop: { topPct: 48.7, heightPct: 26.3 },
            mobile: { topPct: 46.0, heightPct: 25.0 }
          }
        },
        {
          index: "06",
          nameZh: "入门学习资源引导区",
          nameEn: "Get Started Resources",
          layoutZh: "左标右双列",
          layoutEn: "Resource Links",
          noteZh: "清晰分类自学教程、在线课程与企业培训渠道，直达 go.dev/learn。",
          noteEn: "Structured resource index separating self-paced tutorials, books, and instructor-led Go training.",
          bounds: {
            desktop: { topPct: 75.0, heightPct: 13.41 },
            mobile: { topPct: 71.0, heightPct: 13.69 }
          }
        },
        {
          index: "07",
          nameZh: "深海军蓝多栏官网页脚",
          nameEn: "Deep Navy Sitemap Footer",
          layoutZh: "蓝底多列脚",
          layoutEn: "Navy Footer",
          noteZh: "全幅 #253443 深海军蓝底板完整收拢 Why Go、Get Started、Packages、About、Connect 与 Google 版权声明。",
          noteEn: "Grounded #253443 footer organizing language docs, packages, brand guidelines, community channels, and Google copyright.",
          bounds: {
            desktop: { topPct: 88.41, heightPct: 11.59 },
            mobile: { topPct: 84.69, heightPct: 15.31 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "golang-sec-01",
      index: "01",
      nameZh: "海青蓝品牌顶栏",
      nameEn: "Go Cyan Top Navbar",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/golang/sections/01-header.webp",
      noteZh: "56px 干脆海青蓝顶栏配纯白 GO 标志与精简导航。",
      noteEn: "Crisp 56px #007D9C top bar pairing the white GO wordmark with core portal links."
    },
    {
      id: "golang-sec-02",
      index: "02",
      nameZh: "地鼠插画与明黄按钮首屏",
      nameEn: "Gopher Hero & Company Wall",
      selector: "<div>",
      bbox: "1440 × 840px (y: 56px)",
      img: "/catalog/golang/sections/02-div.webp",
      noteZh: "经典海青蓝配 #FDDD00 明黄主按钮与高亲和度 Gopher 吉祥物，紧接头部采用企业墙。",
      noteEn: "Signature cyan hero combining the climbing Gopher and #FDDD00 CTA right above the enterprise logo wall."
    },
    {
      id: "golang-sec-03",
      index: "03",
      nameZh: "浅奶黄在线交互代码窗",
      nameEn: "Try Go Interactive Sandbox",
      selector: "<section>",
      bbox: "1440 × 580px (y: 1290px)",
      img: "/catalog/golang/sections/03-playground.webp",
      noteZh: "朴实高效的可运行 Hello World 编辑器，一眼体现务实工程美学。",
      noteEn: "Utilitarian #FFFFDD runnable sandbox embodying Go's direct, no-nonsense developer ethos."
    },
    {
      id: "golang-sec-04",
      index: "04",
      nameZh: "应用场景与生态包矩阵",
      nameEn: "Use Cases & Popular Packages",
      selector: "<section>",
      bbox: "1440 × 610px (y: 1870px)",
      img: "/catalog/golang/sections/04-possible.webp",
      noteZh: "极细灰框卡片规整呈现云服务、CLI 与 Web 生态及直达依赖链接。",
      noteEn: "Clean hairline cards breaking down Cloud, CLI, and Web ecosystems with curated package shortcuts."
    },
    {
      id: "golang-sec-05",
      index: "05",
      nameZh: "入门学习与培训指南区",
      nameEn: "Get Started Learning Hub",
      selector: "<section>",
      bbox: "1440 × 500px (y: 2880px)",
      img: "/catalog/golang/sections/05-started.webp",
      noteZh: "清晰的双栏清单导航新手教程、权威书籍与实战培训。",
      noteEn: "Structured two-column directory separating guided journeys, books, and live training."
    },
    {
      id: "golang-sec-06",
      index: "06",
      nameZh: "深海军蓝五栏官方页脚",
      nameEn: "Navy Five-Col Footer",
      selector: "<footer>",
      bbox: "1440 × 445px (y: 3395px)",
      img: "/catalog/golang/sections/06-footer.webp",
      noteZh: "445px 沉稳 #253443 页脚收束全部核心目录与开源声明。",
      noteEn: "Solid #253443 footer unifying links across docs, packages, community, and governance."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白核心阅读画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "71.4%"
    },
    {
      roleZh: "浅雾灰模块辅助背景",
      roleEn: "Soft Gray Surface",
      cssVar: "--brand-surface",
      hex: "#F8F8F8",
      share: "12.1%"
    },
    {
      roleZh: "经典 Go 青蓝品牌色",
      roleEn: "Go Cyan Brand",
      cssVar: "--brand-accent",
      hex: "#007D9C",
      share: "7.0%"
    },
    {
      roleZh: "深海军蓝页脚承托底",
      roleEn: "Deep Navy Footer",
      cssVar: "--brand-navy",
      hex: "#253443",
      share: "6.5%"
    },
    {
      roleZh: "浅奶黄交互代码窗底",
      roleEn: "Sandbox Cream Tint",
      cssVar: "--brand-sandbox",
      hex: "#FFFFDD",
      share: "2.8%"
    },
    {
      roleZh: "明黄启动主按钮强调",
      roleEn: "Signal Yellow CTA",
      cssVar: "--brand-yellow",
      hex: "#FDDD00",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "-apple-system",
      freeAlternative: "Work Sans",
      size: "39.2px",
      weight: "500",
      lineHeight: "54.88px (1.40)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Work Sans\", system-ui, sans-serif; font-size: 39.2px; font-weight: 500; line-height: 1.4; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "-apple-system",
      freeAlternative: "Work Sans",
      size: "36px",
      weight: "500",
      lineHeight: "42px (1.17)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Work Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 1.17; color: #202224;"
    },
    {
      level: "Body Copy",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "19.6px (1.40)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.4; color: #555759;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "SFMono-Regular",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18.2px (1.40)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.4; color: #202224;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "明黄块面启动主按钮",
      targetEn: "Yellow Get Started CTA",
      radius: "4px",
      border: "1px solid #FDDD00",
      shadow: "0 2px 5px rgba(0, 0, 0, 0.2)",
      extra: "height: 64px · bg #FDDD00 · ink #000000",
      cssSnippet:
        "height: 64px; padding: 0 32px; border-radius: 4px; background: #FDDD00; color: #000000; box-shadow: 0 2px 5px rgba(0,0,0,0.2);"
    },
    {
      targetZh: "发丝灰边框生态用例卡",
      targetEn: "Hairline Use-Case Card",
      radius: "4px",
      border: "1px solid #C6C8CA",
      shadow: "none",
      extra: "bg #FFFFFF · clean package list",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #C6C8CA; border-radius: 4px; padding: 24px;"
    },
    {
      targetZh: "海青蓝无边框品牌顶栏",
      targetEn: "Solid Cyan Navbar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 56px · bg #007D9C",
      cssSnippet:
        "height: 56px; background: #007D9C; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "明黄首屏主按钮",
      targetEn: "Primary Yellow CTA",
      restBg: "#FDDD00",
      restBorder: "#FDDD00",
      restColor: "#000000",
      hoverBg: "#F5C800",
      hoverBorder: "#F5C800",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet:
        ".go-cta { background: #FDDD00; color: #000000; border-radius: 4px; transition: background-color 150ms ease; }\n.go-cta:hover { background: #F5C800; }"
    },
    {
      targetZh: "海青蓝次级描边按钮",
      targetEn: "Cyan Outline Action",
      restBg: "transparent",
      restBorder: "#FFFFFF",
      restColor: "#FFFFFF",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#006B86",
      transition: "150ms ease",
      cssSnippet:
        ".go-dl { background: transparent; border: 1px solid #FFFFFF; color: #FFFFFF; border-radius: 4px; transition: all 150ms ease; }\n.go-dl:hover { background: #FFFFFF; color: #006B86; }"
    }
  ]
};
