import type { CatalogScrapedData } from "@/core/design-md";

export const wearecollinsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1244px",
  pages: [
    {
      id: "home",
      titleZh: "机构首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.wearecollins.com/",
      desktopImg: "/catalog/wearecollins/pages/home-desktop.webp",
      mobileImg: "/catalog/wearecollins/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浓缩咖啡黑单行顶栏",
          nameEn: "Espresso Top Navbar",
          layoutZh: "单行导航栏",
          layoutEn: "Top Navbar",
          noteZh: "高度 74px（移动 82px），深烘焙浓缩咖啡黑（#140700）左置 COLLINS 几何字标，右配极简菜单入口。",
          noteEn: "74px desktop (82px mobile) #140700 header placing the crisp COLLINS wordmark left and minimal menu trigger right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.37 },
            mobile: { topPct: 0, heightPct: 1.66 }
          }
        },
        {
          index: "02",
          nameZh: "衬线宣言首屏与视觉窗",
          nameEn: "Editorial Serif Hero Stage",
          layoutZh: "居中加插画",
          layoutEn: "Serif Hero",
          noteZh: "72px COLLINS Portrait 人文衬线“Rewrite your worth.”悬于深棕黑画布，下方嵌高饱和插画作品橱窗。",
          noteEn: "72px COLLINS Portrait serif display 'Rewrite your worth.' anchored above a vibrant illustrated film showcase.",
          bounds: {
            desktop: { topPct: 1.37, heightPct: 26.0 },
            mobile: { topPct: 1.66, heightPct: 25.0 }
          }
        },
        {
          index: "03",
          nameZh: "品牌项目列表与精选案例",
          nameEn: "Programs & Case Study Grid",
          layoutZh: "清单加图墙",
          layoutEn: "List + Cases",
          noteZh: "以细线 #514C49 优雅列出品牌重塑服务菜单，紧接 Red Wing、Bose 等满溢张力的视觉案例卡片墙。",
          noteEn: "Hairline #514C49 service ledger preceding bold photography plates for Red Wing, Bose, and cultural icons.",
          bounds: {
            desktop: { topPct: 27.37, heightPct: 41.0 },
            mobile: { topPct: 26.66, heightPct: 39.0 }
          }
        },
        {
          index: "04",
          nameZh: "朱砂橙艺术板块与页脚",
          nameEn: "Vermilion Feature & Footer",
          layoutZh: "橙块加黑脚",
          layoutEn: "Orange + Footer",
          noteZh: "炽烈朱砂橙（#FF4500）整块点燃“Learning to see.”艺术文化单元，底部回归极简浓缩黑巨字目录页脚。",
          noteEn: "Explosive #FF4500 vermilion feature block 'Learning to see.' resolving into a monumental monochrome footer.",
          bounds: {
            desktop: { topPct: 68.37, heightPct: 31.63 },
            mobile: { topPct: 65.66, heightPct: 34.34 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "wc-sec-01",
      index: "01",
      nameZh: "深咖极简品牌字标顶栏",
      nameEn: "COLLINS Espresso Navbar",
      selector: "<header>",
      bbox: "1440 × 74px (y: 0px)",
      img: "/catalog/wearecollins/sections/01-header.webp",
      noteZh: "74px 深棕黑顶栏仅留干净字标与极简导航入口，气场极强。",
      noteEn: "74px #140700 top bar stripped down strictly to the wordmark and compact navigation."
    },
    {
      id: "wc-sec-02",
      index: "02",
      nameZh: "72px 衬线核心宣言首屏",
      nameEn: "Rewrite Your Worth Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 74px)",
      img: "/catalog/wearecollins/sections/02-hero.webp",
      noteZh: "柔和象牙白衬线大标与暖调浓黑底面形成电影海报级视觉张力。",
      noteEn: "Ivory serif display floating across warm espresso-black evokes prestige editorial cinema."
    },
    {
      id: "wc-sec-03",
      index: "03",
      nameZh: "品牌重塑服务菜单列表",
      nameEn: "Brand Programs Ledger",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1650px)",
      img: "/catalog/wearecollins/sections/03-programs.webp",
      noteZh: "紧凑全胶囊象牙白按钮搭配清晰 1px 细线服务目录。",
      noteEn: "Rounded ivory pill CTA paired with hairline-separated brand transformation programs."
    },
    {
      id: "wc-sec-04",
      index: "04",
      nameZh: "高密度代表作品画幅墙",
      nameEn: "Signature Case Studies",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2650px)",
      img: "/catalog/wearecollins/sections/04-cases.webp",
      noteZh: "无缝陈列 Red Wing、Bose 等标志性重塑项目的高对比摄影。",
      noteEn: "Vibrant campaign plates showcase iconic brand reimaginings against deep dark borders."
    },
    {
      id: "wc-sec-05",
      index: "05",
      nameZh: "炽烈朱砂橙艺术文化块",
      nameEn: "Vermilion Culture Feature",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3700px)",
      img: "/catalog/wearecollins/sections/05-orange.webp",
      noteZh: "全幅 #FF4500 高饱和色块瞬间制造页面视觉高潮。",
      noteEn: "Full-bleed #FF4500 vermilion band creates an unmistakable focal climax."
    },
    {
      id: "wc-sec-06",
      index: "06",
      nameZh: "巨型目录衬线黑底页脚",
      nameEn: "Monumental Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 4562px)",
      img: "/catalog/wearecollins/sections/06-footer.webp",
      noteZh: "居中大号衬线导航（Case Studies / Programs / Arts & Culture）与简洁邮件订阅。",
      noteEn: "Centered oversized serif navigation paired with a quiet single-line newsletter field."
    }
  ],
  measuredColors: [
    {
      roleZh: "浓缩咖啡黑主画布",
      roleEn: "Espresso Black Canvas",
      cssVar: "--wc-canvas",
      hex: "#140700",
      share: "67.8%"
    },
    {
      roleZh: "炽烈朱砂橙高光块",
      roleEn: "Vermilion Orange Accent",
      cssVar: "--wc-orange",
      hex: "#FF4500",
      share: "14.5%"
    },
    {
      roleZh: "柔和浅灰辅助板块",
      roleEn: "Warm Gray Surface",
      cssVar: "--wc-gray",
      hex: "#CCCCCC",
      share: "9.7%"
    },
    {
      roleZh: "浅石白隔离底色",
      roleEn: "Gallery Stone Tint",
      cssVar: "--wc-stone",
      hex: "#F0F0F0",
      share: "7.3%"
    },
    {
      roleZh: "象牙白标题与按钮",
      roleEn: "Ivory Display Ink",
      cssVar: "--wc-ink",
      hex: "#F8F8F7",
      share: "0.5%"
    },
    {
      roleZh: "暖褐灰极简分割线",
      roleEn: "Muted Umber Hairline",
      cssVar: "--wc-border",
      hex: "#514C49",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "COLLINS Portrait Text Web",
      freeAlternative: "Newsreader",
      size: "72px",
      weight: "400",
      lineHeight: "72px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Newsreader\", Georgia, serif; font-size: 72px; font-weight: 400; line-height: 1.0; letter-spacing: -0.02em; color: #F8F8F7;"
    },
    {
      level: "H2 Section",
      detectedFamily: "COLLINS Graphik Web",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "20.8px (1.30)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.3; color: #D0D0C8;"
    },
    {
      level: "Body Copy",
      detectedFamily: "COLLINS Graphik Web",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.43; color: #D0D0C8;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "象牙白全胶囊行动按钮",
      targetEn: "Ivory Pill Primary CTA",
      radius: "96px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 45px · bg: #F8F8F7 · ink: #140700",
      cssSnippet: "background: #F8F8F7; color: #140700; border-radius: 96px; height: 45px; padding: 0 24px;"
    },
    {
      targetZh: "细线褐灰服务清单行",
      targetEn: "Hairline Program Row",
      radius: "0px",
      border: "1px solid #514C49",
      shadow: "none",
      extra: "flat editorial divider",
      cssSnippet: "border-bottom: 1px solid #514C49; padding: 20px 0; border-radius: 0;"
    },
    {
      targetZh: "全幅朱砂橙专题容器",
      targetEn: "Vermilion Feature Block",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "bg: #FF4500 · ink: #F8F8F7",
      cssSnippet: "background: #FF4500; color: #F8F8F7; border-radius: 0; padding: 48px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "象牙白胶囊主按钮（Explore Programs）",
      targetEn: "Ivory Pill Action CTA",
      restBg: "#F8F8F7",
      restBorder: "#F8F8F7",
      restColor: "#140700",
      hoverBg: "#FF5A1F",
      hoverBorder: "#FF5A1F",
      hoverColor: "#140700",
      transition: "300ms cubic-bezier(0.19, 1, 0.22, 1)",
      cssSnippet: ".wc-btn { background: #F8F8F7; color: #140700; border-radius: 96px; transition: all 300ms ease; }\n.wc-btn:hover { background: #FF5A1F; }"
    },
    {
      targetZh: "页脚大号衬线导航链接",
      targetEn: "Footer Serif Menu Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#F8F8F7",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#FF5A1F",
      transition: "240ms ease",
      cssSnippet: ".wc-link { color: #F8F8F7; transition: color 240ms ease; }\n.wc-link:hover { color: #FF5A1F; }"
    }
  ]
};
