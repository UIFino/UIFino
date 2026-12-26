import type { CatalogScrapedData } from "@/core/design-md";

export const pendleScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.pendle.finance/",
      desktopImg: "/catalog/pendle/pages/home-desktop.webp",
      mobileImg: "/catalog/pendle/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "半透黑毛玻璃导航栏",
          nameEn: "Frosted Dark Navbar",
          layoutZh: "单行三段式",
          layoutEn: "79px Topbar",
          noteZh: "79px 半透明黑色毛玻璃顶栏，左置钟摆标志，右配双产品启动按钮。",
          noteEn: "79px blurred dark topbar featuring the Pendle pendulum mark and dual app launch buttons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.74 },
            mobile: { topPct: 0, heightPct: 1.82 }
          }
        },
        {
          index: "02",
          nameZh: "线框地球动态首屏",
          nameEn: "Wireframe Globe Hero",
          layoutZh: "暗黑光球首",
          layoutEn: "Globe Hero",
          noteZh: "纯黑背景下巨大的星点线框地球衬托 60px 动态收益关键词标题。",
          noteEn: "Luminous wireframe globe framing a centered 60px rotating yield headline on pure black.",
          bounds: {
            desktop: { topPct: 2.74, heightPct: 26.26 },
            mobile: { topPct: 1.82, heightPct: 16.68 }
          }
        },
        {
          index: "03",
          nameZh: "双产品光球对比矩阵",
          nameEn: "Boros & V2 Orbs",
          layoutZh: "双栏对称卡",
          layoutEn: "2-Col Orbs",
          noteZh: "左右对称陈列电光蓝 Boros Margin 与薄荷青 V2 Spot 两大核心协议入口。",
          noteEn: "Symmetrical dual-column showcase contrasting electric indigo Boros against mint teal V2.",
          bounds: {
            desktop: { topPct: 29.0, heightPct: 27.0 },
            mobile: { topPct: 18.5, heightPct: 30.0 }
          }
        },
        {
          index: "04",
          nameZh: "协议规模核心指标表",
          nameEn: "Pendle in Numbers",
          layoutZh: "三列数据格",
          layoutEn: "3x2 KPI Grid",
          noteZh: "三列两行居中排布 TVL、累计交易量与集成生态数量，克制极细线条区隔。",
          noteEn: "Stark 3x2 grid presenting TVL, volume, and ecosystem integrations with hairline separators.",
          bounds: {
            desktop: { topPct: 56.0, heightPct: 20.0 },
            mobile: { topPct: 48.5, heightPct: 27.0 }
          }
        },
        {
          index: "05",
          nameZh: "生态背书与深黑页脚",
          nameEn: "Partners & Footer",
          layoutZh: "徽标与页脚",
          layoutEn: "Logos & Footer",
          noteZh: "底部先列单色机构徽标带，再以四栏站点地图和条款链接稳健收尾。",
          noteEn: "Monochrome institutional partner strip flowing into a clean four-column dark sitemap footer.",
          bounds: {
            desktop: { topPct: 76.0, heightPct: 24.0 },
            mobile: { topPct: 75.5, heightPct: 24.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "header",
      index: "01",
      nameZh: "半透黑毛玻璃导航栏",
      nameEn: "Frosted Dark Navbar",
      selector: "<header>",
      bbox: "1440 × 79px (y: 0px)",
      img: "/catalog/pendle/sections/01-header.webp",
      noteZh: "79px 高毛玻璃吸顶栏，保留极高透明度让线框星图自然渗透。",
      noteEn: "79px translucent header applying blur(12px) saturate(0.8) directly over the obsidian canvas."
    },
    {
      id: "hero",
      index: "02",
      nameZh: "线框地球动态首屏",
      nameEn: "Wireframe Globe Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 79px)",
      img: "/catalog/pendle/sections/02-hero.webp",
      noteZh: "居中大号 60px 标题嵌于精密三维粒子线框球体正中。",
      noteEn: "Centered 60px headline nested precisely inside a rotating dotted wireframe globe."
    },
    {
      id: "products",
      index: "03",
      nameZh: "双产品光球对比矩阵",
      nameEn: "Boros & V2 Showcase",
      selector: "<section>",
      bbox: "1440 × 778px (y: 835px)",
      img: "/catalog/pendle/sections/03-products.webp",
      noteZh: "电光蓝与薄荷青双色光球形成极具辨识度的产品线视觉分流。",
      noteEn: "Twin glowing 3D orbs distinctly pairing Boros (#6079FF) with V2 (#1BE3C2) action triggers."
    },
    {
      id: "metrics",
      index: "04",
      nameZh: "协议规模核心指标表",
      nameEn: "Pendle in Numbers",
      selector: "<section>",
      bbox: "1440 × 577px (y: 1613px)",
      img: "/catalog/pendle/sections/04-metrics.webp",
      noteZh: "极简纯白数字指标阵列配灰白副标，无多余边框噪音。",
      noteEn: "Minimalist centered KPI readout relying on spacing and stark contrast rather than card chrome."
    },
    {
      id: "footer",
      index: "05",
      nameZh: "机构背书与深黑页脚",
      nameEn: "Partners & Footer",
      selector: "<footer>",
      bbox: "1440 × 691px (y: 2190px)",
      img: "/catalog/pendle/sections/05-footer.webp",
      noteZh: "灰白单色合作徽标带下方衔接结构清晰的四栏资源导航与社媒入口。",
      noteEn: "Monochrome logo ribbon transitioning cleanly into a four-column dark sitemap and social icons."
    }
  ],
  measuredColors: [
    {
      roleZh: "极纯黑主舞台画布底",
      roleEn: "Pure Obsidian Canvas",
      cssVar: "--brand-canvas",
      hex: "#000000",
      share: "99.8%"
    },
    {
      roleZh: "Boros 电光蓝主题色",
      roleEn: "Boros Electric Indigo",
      cssVar: "--brand-boros",
      hex: "#6079FF",
      share: "0.5%"
    },
    {
      roleZh: "V2 薄荷青核心强调色",
      roleEn: "V2 Mint Teal Accent",
      cssVar: "--brand-accent",
      hex: "#1BE3C2",
      share: "0.5%"
    },
    {
      roleZh: "纯白标题与核心指标",
      roleEn: "Pure White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "0.5%"
    },
    {
      roleZh: "次级浅灰说明文字色",
      roleEn: "Muted Silver Copy",
      cssVar: "--brand-muted",
      hex: "#D4D4D4",
      share: "0.5%"
    },
    {
      roleZh: "暗炭细线分割边框色",
      roleEn: "Hairline Divider Gray",
      cssVar: "--brand-border",
      hex: "#262626",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Kyrial Sans Pro",
      freeAlternative: "Space Grotesk",
      size: "60px",
      weight: "400",
      lineHeight: "60px (1.00)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 60px; font-weight: 400; line-height: 1; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Kyrial Sans Pro",
      freeAlternative: "Space Grotesk",
      size: "48px",
      weight: "400",
      lineHeight: "48px (1.00)",
      tracking: "0em",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 48px; font-weight: 400; line-height: 1; color: #6079FF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Kyrial Sans Pro",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; line-height: 1.5; color: #D4D4D4;'
    },
    {
      level: "KPI Numerals",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "32px",
      weight: "500",
      lineHeight: "36px (1.12)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 32px; font-variant-numeric: tabular-nums; color: #FFFFFF;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "半透毛玻璃吸顶导航",
      targetEn: "Frosted Sticky Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 79px · backdrop-filter: blur(12px)",
      cssSnippet: "height: 79px; background: rgba(0, 0, 0, 0.6); backdrop-filter: blur(12px) saturate(0.8);"
    },
    {
      targetZh: "薄荷青产品主启动钮",
      targetEn: "Mint Primary CTA",
      radius: "8px",
      border: "1px solid #1BE3C2",
      shadow: "none",
      extra: "color: #000000",
      cssSnippet: "padding: 10px 20px; border-radius: 8px; background: #1BE3C2; color: #000000; font-weight: 500;"
    },
    {
      targetZh: "暗炭细线数据分隔条",
      targetEn: "Hairline Stat Divider",
      radius: "0px",
      border: "1px solid #262626",
      shadow: "none",
      extra: "accent border: #1E223A",
      cssSnippet: "border-top: 1px solid #262626; padding: 24px 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "V2 薄荷青主按钮",
      targetEn: "V2 Mint Launch CTA",
      restBg: "#1BE3C2",
      restBorder: "#1BE3C2",
      restColor: "#000000",
      hoverBg: "#4AF0D5",
      hoverBorder: "#4AF0D5",
      hoverColor: "#000000",
      transition: "180ms ease",
      cssSnippet: ".pendle-mint { background: #1BE3C2; color: #000000; border-radius: 8px; transition: background-color 180ms ease; }\n.pendle-mint:hover { background: #4AF0D5; }"
    },
    {
      targetZh: "Boros 电光蓝启动钮",
      targetEn: "Boros Indigo CTA",
      restBg: "#6079FF",
      restBorder: "#6079FF",
      restColor: "#FFFFFF",
      hoverBg: "#7B90FF",
      hoverBorder: "#7B90FF",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".pendle-indigo { background: #6079FF; color: #FFFFFF; border-radius: 8px; transition: background-color 180ms ease; }\n.pendle-indigo:hover { background: #7B90FF; }"
    }
  ]
};
