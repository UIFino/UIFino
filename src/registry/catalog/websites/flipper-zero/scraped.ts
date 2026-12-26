import type { CatalogScrapedData } from "@/core/design-md";

export const flipperZeroScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "旗舰双屏首页",
      titleEn: "Home",
      path: "/",
      url: "https://flipperzero.one/",
      desktopImg: "/catalog/flipper-zero/pages/home-desktop.webp",
      mobileImg: "/catalog/flipper-zero/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简像素标顶栏",
          nameEn: "Minimal Pixel-Logo Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 56px，纯白顶栏承载像素斜体 Flipper 字标、五项精简产品与文档频道以及右侧图标入口。",
          noteEn: "56px crisp top bar housing the pixel-italic Flipper wordmark, 5 core links, and right utility icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.58 },
            mobile: { topPct: 0, heightPct: 2.8 }
          }
        },
        {
          index: "02",
          nameZh: "黑白 50/50 双旗舰对决舞台",
          nameEn: "50/50 Monochrome Split Showcase",
          layoutZh: "双半屏拼",
          layoutEn: "50/50 Split Hero",
          noteZh: "左半纯白呈现 Flipper Zero、协议胶囊簇与 #1FAA20 翠绿胶囊购钮；右半纯黑呈现 Flipper One 与反白购钮。",
          noteEn: "Left pure-white Flipper Zero stage with protocol chips and #1FAA20 CTA beside a pure-black Flipper One Linux flagship stage.",
          bounds: {
            desktop: { topPct: 4.58, heightPct: 71.67 },
            mobile: { topPct: 2.8, heightPct: 69.5 }
          }
        },
        {
          index: "03",
          nameZh: "纯黑像素字标页脚",
          nameEn: "Pure-Black Minimal Footer",
          layoutZh: "横排加社媒",
          layoutEn: "Compact Footer",
          noteZh: "整块 #000000 底板收束版权细字、社媒图标列、灰阶像素 Flipper 大标及两行精简合规链接。",
          noteEn: "Solid #000000 footer aligning the grayscale Flipper wordmark, concise sitemap columns, social icons, and legal links.",
          bounds: {
            desktop: { topPct: 76.25, heightPct: 23.75 },
            mobile: { topPct: 72.3, heightPct: 27.7 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "flipper-zero-sec-01",
      index: "01",
      nameZh: "极简像素标导航栏",
      nameEn: "Minimal Pixel-Logo Header",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/flipper-zero/sections/01-header.webp",
      noteZh: "实测高 56px，左置灰阶像素字标、居中五项频道链接与右置购物袋图标构成极低噪点导航。",
      noteEn: "Measured 56px header pairing the pixel-italic Flipper wordmark with 5 compact navigation links."
    },
    {
      id: "flipper-zero-sec-02",
      index: "02",
      nameZh: "黑白对称双硬件对决舞台",
      nameEn: "Monochrome Dual-Device Stage",
      selector: "<div>",
      bbox: "1440 × 830px (y: 53px)",
      img: "/catalog/flipper-zero/sections/02-div.webp",
      noteZh: "垂直对切纯白与纯黑两半画布，各自居中呈现高清机身、1px 细框协议标签簇与高对比胶囊 CTA。",
      noteEn: "Symmetrical white/black split showcase featuring macro device photography, hairline protocol chips, and opposing pill CTAs."
    },
    {
      id: "flipper-zero-sec-03",
      index: "03",
      nameZh: "纯黑紧凑站点页脚",
      nameEn: "Solid Black Compact Footer",
      selector: "<footer>",
      bbox: "1440 × 275px (y: 883px)",
      img: "/catalog/flipper-zero/sections/03-footer.webp",
      noteZh: "275px 紧凑黑底页脚左侧放置像素大标与版权声明，右侧横排精简链接与单色社媒图标。",
      noteEn: "Compact 275px obsidian footer pairing the pixel logo and copyright line with monochrome links and social glyphs."
    }
  ],
  measuredColors: [
    {
      roleZh: "左半纯白主画布",
      roleEn: "Left White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "46.8%"
    },
    {
      roleZh: "右半纯黑对比舞台",
      roleEn: "Right Obsidian Stage",
      cssVar: "--brand-obsidian",
      hex: "#000000",
      share: "48.2%"
    },
    {
      roleZh: "协议标签浅灰底",
      roleEn: "Neutral Chip Surface",
      cssVar: "--brand-surface",
      hex: "#F4F4F4",
      share: "2.1%"
    },
    {
      roleZh: "细边框中灰线",
      roleEn: "Hairline Chip Border",
      cssVar: "--brand-border",
      hex: "#D9D9D9",
      share: "0.9%"
    },
    {
      roleZh: "购买按钮翠绿主色",
      roleEn: "Buy Now Emerald Green",
      cssVar: "--brand-accent",
      hex: "#1FAA20",
      share: "1.1%"
    },
    {
      roleZh: "屏幕经典标志亮橙",
      roleEn: "Signature Hardware Orange",
      cssVar: "--brand-orange",
      hex: "#FF8200",
      share: "0.9%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Device Title",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "48px",
      weight: "700",
      lineHeight: "48px (1.00)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1; letter-spacing: -0.02em; color: #000000;'
    },
    {
      level: "Subtitle",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "24px",
      weight: "400",
      lineHeight: "30px (1.25)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 24px; font-weight: 400; line-height: 1.25; color: #595959;'
    },
    {
      level: "Protocol Chip",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0px",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; line-height: 1.33; color: #595959;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全圆角翠绿主购钮（BUY NOW）",
      targetEn: "Emerald Full-Pill Buy Button",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 56px · min-width: 196px",
      cssSnippet: "height: 56px; padding: 0 36px; border-radius: 9999px; background: #1FAA20; color: #081408; font-size: 14px; font-weight: 700; text-transform: uppercase;"
    },
    {
      targetZh: "无线协议细线胶囊标签",
      targetEn: "Hairline Protocol Capability Chip",
      radius: "9999px",
      border: "1px solid #D9D9D9",
      shadow: "none",
      extra: "height: 26px · padding: 0 10px",
      cssSnippet: "height: 26px; padding: 0 10px; border-radius: 9999px; border: 1px solid #D9D9D9; font-size: 12px; color: #595959;"
    },
    {
      targetZh: "零边框极简吸顶顶栏",
      targetEn: "Borderless 56px Top Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 56px · background: #FFFFFF",
      cssSnippet: "height: 56px; background: #FFFFFF; display: flex; align-items: center; justify-content: space-between;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "翠绿实心购买按钮（BUY NOW）",
      targetEn: "Emerald Buy Now Pill CTA",
      restBg: "#1FAA20",
      restBorder: "#1FAA20",
      restColor: "#081408",
      hoverBg: "#28C52A",
      hoverBorder: "#28C52A",
      hoverColor: "#081408",
      transition: "180ms ease",
      cssSnippet: ".fz-buy-btn { background: #1FAA20; color: #081408; border-radius: 9999px; transition: filter 180ms ease, background-color 180ms ease; }\n.fz-buy-btn:hover { background: #28C52A; }"
    },
    {
      targetZh: "暗黑半屏反白按钮（LEARN MORE）",
      targetEn: "Inverse White Learn More Pill",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#000000",
      hoverBg: "#E6E6E6",
      hoverBorder: "#E6E6E6",
      hoverColor: "#000000",
      transition: "180ms ease",
      cssSnippet: ".fz-dark-cta { background: #FFFFFF; color: #000000; border-radius: 9999px; transition: background-color 180ms ease; }\n.fz-dark-cta:hover { background: #E6E6E6; }"
    }
  ]
};
