import type { CatalogScrapedData } from "@/core/design-md";

export const metronomeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://metronome.com/",
      desktopImg: "/catalog/metronome/pages/home-desktop.webp",
      mobileImg: "/catalog/metronome/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅白三段顶栏",
          nameEn: "Minimalist Alabaster Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 80px，浅暖白底板左置五柱律动标志，中列 Product / Customers / Pricing / Resources 链接，右侧配浅灰登录与深青绿按钮。",
          noteEn: "80px alabaster header pairing the 5-bar Metronome mark, clean product links, and crisp dark forest-teal CTA controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "左右双栏青柠仪表首屏",
          nameEn: "Split Hero & Lime Billing UI",
          layoutZh: "左文右面板",
          layoutEn: "Split Hero",
          noteZh: "52px Saans 紧字距大标题配简洁说明与双按钮，右侧以高反差 #C3EE8F 电光青柠画框承载实时用量计费控制台卡片，底部紧接 OpenAI / Anthropic / Fly.io 标志带。",
          noteEn: "52px Saans headline opposite a vibrant #C3EE8F chartreuse card framing live usage-billing telemetry, anchored by a monochrome enterprise logo rail.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 15.61 },
            mobile: { topPct: 0.85, heightPct: 16.05 }
          }
        },
        {
          index: "03",
          nameZh: "实时变现基础设施拆解",
          nameEn: "Real-Time Monetization Showcase",
          layoutZh: "双栏交替带",
          layoutEn: "Alternating Split",
          noteZh: "暖白画布以四组左右错位图文带依次呈现灵活定价、混合计费产品体验、高并发账务聚合与财务审计自动化。",
          noteEn: "Four alternating split rows on #FAFBF8 alabaster detailing rapid pricing iteration, hybrid packaging, real-time metering, and invoice reconciliation.",
          bounds: {
            desktop: { topPct: 16.71, heightPct: 42.41 },
            mobile: { topPct: 16.9, heightPct: 39.71 }
          }
        },
        {
          index: "04",
          nameZh: "深墨森绿客户证言暗段",
          nameEn: "Deep Forest Customer Stories",
          layoutZh: "暗段案例卡",
          layoutEn: "Dark Case Band",
          noteZh: "通栏切入 #0D171A 极深青绿墨黑背景，以摄影人物卡片搭配品牌青柠点缀呈现企业增长案例与证言切换。",
          noteEn: "Full-bleed #0D171A deep-forest contrast section pairing editorial customer photography with chartreuse-accented quote tabs.",
          bounds: {
            desktop: { topPct: 59.12, heightPct: 14.51 },
            mobile: { topPct: 56.61, heightPct: 12.74 }
          }
        },
        {
          index: "05",
          nameZh: "开发者无界集成与暗底页脚",
          nameEn: "Developer API & Forest Footer",
          layoutZh: "双栏加暗脚",
          layoutEn: "API + Dark Foot",
          noteZh: "浅白双栏展示 Focus on building, not billing API 代码示例与生态集成，文末落入带招牌青柠五柱标 #0D171A 四列页脚。",
          noteEn: "Clean developer API split leading into the #0D171A deep-forest 4-column sitemap footer anchored by the lime 5-bar icon.",
          bounds: {
            desktop: { topPct: 73.63, heightPct: 26.37 },
            mobile: { topPct: 69.35, heightPct: 30.65 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://metronome.com/pricing",
      desktopImg: "/catalog/metronome/pages/pricing-desktop.webp",
      mobileImg: "/catalog/metronome/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅白三段顶栏",
          nameEn: "Minimalist Alabaster Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 80px，定价页保持一致的暖白导航栏与深青绿按钮。",
          noteEn: "80px alabaster navigation consistent across pricing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.62 },
            mobile: { topPct: 0, heightPct: 1.65 }
          }
        },
        {
          index: "02",
          nameZh: "双档定价卡与客户徽标行",
          nameEn: "2-Tier Starter & Custom Cards",
          layoutZh: "双卡加徽标",
          layoutEn: "2-Tier + Logos",
          noteZh: "居中大标下并排 Starter 与 Custom 细框套餐卡，以青柠实色按钮突出主转换入口，底部紧接 OpenAI 等客户单色标志带。",
          noteEn: "Side-by-side Starter and Custom tier cards highlighted by chartreuse triggers above a monochrome customer rail.",
          bounds: {
            desktop: { topPct: 2.62, heightPct: 32.05 },
            mobile: { topPct: 1.65, heightPct: 29.59 }
          }
        },
        {
          index: "03",
          nameZh: "全生命周期能力细线列表",
          nameEn: "Scale Capabilities Grid",
          layoutZh: "三列细线格",
          layoutEn: "3-Col Feature",
          noteZh: "按弹性架构、计量分析与企业安全等主题规整排列能力要点，留白充沛。",
          noteEn: "Balanced capability grid outlining real-time event metering, pricing iteration, and enterprise governance.",
          bounds: {
            desktop: { topPct: 34.67, heightPct: 28.33 },
            mobile: { topPct: 31.24, heightPct: 35.37 }
          }
        },
        {
          index: "04",
          nameZh: "青柠转化横幅与暗底页脚",
          nameEn: "Chartreuse CTA & Dark Footer",
          layoutZh: "绿带加暗脚",
          layoutEn: "Lime CTA + Foot",
          noteZh: "高饱和 #C3EE8F 青柠通栏配 #0D171A 深色标题与按钮，底部无缝衔接深墨森绿站点地图。",
          noteEn: "Vibrant #C3EE8F chartreuse banner with deep #0D171A ink leading seamlessly into the dark forest sitemap footer.",
          bounds: {
            desktop: { topPct: 63.0, heightPct: 37.0 },
            mobile: { topPct: 66.61, heightPct: 33.39 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "metronome-sec-01",
      index: "01",
      nameZh: "暖白首屏与青柠仪表框",
      nameEn: "Alabaster Hero & Chartreuse Frame",
      selector: '<section class="hero-stage">',
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/metronome/sections/01-section.webp",
      noteZh: "#FAFBF8 暖白画布配 52px 紧凑无衬线主标，右侧高饱和 #C3EE8F 青柠卡片精准衬托实时计费界面。",
      noteEn: "#FAFBF8 alabaster hero pairing a crisp 52px Saans headline with a striking #C3EE8F chartreuse UI showcase frame."
    },
    {
      id: "metronome-sec-02",
      index: "02",
      nameZh: "实时计费模块化图文带",
      nameEn: "Modular Real-Time Billing Split",
      selector: '<section class="monetization-grid">',
      bbox: "1440 × 840px (y: 1213px)",
      img: "/catalog/metronome/sections/03-section.webp",
      noteZh: "克制的浅米灰底块（#F1F2ED）与深青绿文字分列左右，简洁表达复杂企业用量计费流。",
      noteEn: "Disciplined #F1F2ED warm-gray surfaces and deep teal ink illustrating dynamic enterprise usage billing."
    },
    {
      id: "metronome-sec-03",
      index: "03",
      nameZh: "深墨森绿客户证言暗段",
      nameEn: "Deep Forest Customer Proof Band",
      selector: '<section class="customer-dark">',
      bbox: "1440 × 840px (y: 4290px)",
      img: "/catalog/metronome/sections/04-section.webp",
      noteZh: "#0D171A 深森绿底板承载纪实人物与公司增长引语，利用强烈明暗切换掌控阅读节奏。",
      noteEn: "#0D171A deep-forest stage framing executive photography and quote cards to break light-mode pacing."
    },
    {
      id: "metronome-sec-04",
      index: "04",
      nameZh: "开发者 API 集成展示区",
      nameEn: "Developer API Code Showcase",
      selector: '<section class="api-band">',
      bbox: "1440 × 840px (y: 5343px)",
      img: "/catalog/metronome/sections/05-section.webp",
      noteZh: "深色代码窗口与第三方生态徽标并列排布，清晰突出开箱即用的计费集成体验。",
      noteEn: "Clean dark code snippet card paired alongside ecosystem integration marks for instant developer clarity."
    },
    {
      id: "metronome-sec-05",
      index: "05",
      nameZh: "深墨森绿四列站点页脚",
      nameEn: "Deep Forest 4-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 1037px (y: 6220px)",
      img: "/catalog/metronome/sections/06-footer.webp",
      noteZh: "标志性 #AEE671 青柠五柱律动徽标立于 #0D171A 深森绿底板左侧，四列链接整齐清爽。",
      noteEn: "Signature #AEE671 lime 5-bar emblem anchored on #0D171A deep forest beside four tidy sitemap columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖白雪花石主画布",
      roleEn: "Warm Alabaster Canvas",
      cssVar: "--metro-canvas",
      hex: "#FAFBF8",
      share: "57.0%"
    },
    {
      roleZh: "浅米灰卡片辅助表面",
      roleEn: "Muted Stone Surface",
      cssVar: "--metro-surface",
      hex: "#F1F2ED",
      share: "21.0%"
    },
    {
      roleZh: "深墨森绿暗段主底色",
      roleEn: "Deep Forest Dark Band",
      cssVar: "--metro-forest",
      hex: "#0D171A",
      share: "11.2%"
    },
    {
      roleZh: "电光青柠品牌点缀色",
      roleEn: "Chartreuse Lime Accent",
      cssVar: "--metro-lime",
      hex: "#C3EE8F",
      share: "3.7%"
    },
    {
      roleZh: "暗青灰次级正文文字",
      roleEn: "Deep Slate Body Copy",
      cssVar: "--metro-muted",
      hex: "#2E3B3F",
      share: "4.6%"
    },
    {
      roleZh: "森绿浮层描边灰绿",
      roleEn: "Forest Elevated Slate",
      cssVar: "--metro-border",
      hex: "#414C50",
      share: "2.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Saans",
      freeAlternative: "Plus Jakarta Sans",
      size: "52px",
      weight: "500",
      lineHeight: "60px (1.15)",
      tracking: "-0.52px (-0.010em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 52px; font-weight: 500; line-height: 1.15; letter-spacing: -0.01em; color: #0D171A;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Saans",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "500",
      lineHeight: "40px (1.25)",
      tracking: "-0.32px (-0.010em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 32px; font-weight: 500; line-height: 1.25; letter-spacing: -0.01em; color: #0D171A;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Saans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "25.6px (1.60)",
      tracking: "normal",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.6; color: #2E3B3F;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; color: #C3EE8F;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深墨森绿主行动按钮（Get started）",
      targetEn: "Deep Forest Primary Button",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 41px · padding: 0 20px",
      cssSnippet: "height: 41px; padding: 0 20px; border-radius: 6px; background: #0D171A; color: #FAFBF8; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "浅米灰次级功能按钮",
      targetEn: "Warm Stone Secondary Button",
      radius: "6px",
      border: "1px solid #D2D6CC",
      shadow: "none",
      extra: "height: 41px · background: #F1F2ED",
      cssSnippet: "height: 41px; padding: 0 20px; border-radius: 6px; background: #F1F2ED; border: 1px solid #D2D6CC; color: #0D171A; font-size: 14px;"
    },
    {
      targetZh: "青柠高反差演示框与套餐卡",
      targetEn: "Chartreuse Stage & Tier Card",
      radius: "8px",
      border: "1px solid #D2D6CC",
      shadow: "none",
      extra: "background: #C3EE8F / #FFFFFF",
      cssSnippet: "border-radius: 8px; background: #C3EE8F; border: 1px solid #AEE671; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深墨森绿主按钮",
      targetEn: "Primary Forest Button",
      restBg: "#0D171A",
      restBorder: "#0D171A",
      restColor: "#FAFBF8",
      hoverBg: "#2E3B3F",
      hoverBorder: "#2E3B3F",
      hoverColor: "#FAFBF8",
      transition: "200ms ease",
      cssSnippet: ".metro-btn { background: #0D171A; color: #FAFBF8; border-radius: 6px; transition: background-color 200ms ease; }\n.metro-btn:hover { background: #2E3B3F; }"
    },
    {
      targetZh: "青柠高亮行动按钮",
      targetEn: "Chartreuse Accent CTA",
      restBg: "#C3EE8F",
      restBorder: "#C3EE8F",
      restColor: "#0D171A",
      hoverBg: "#AEE671",
      hoverBorder: "#AEE671",
      hoverColor: "#0D171A",
      transition: "200ms ease",
      cssSnippet: ".metro-lime { background: #C3EE8F; color: #0D171A; border-radius: 6px; transition: background-color 200ms ease; }\n.metro-lime:hover { background: #AEE671; }"
    }
  ]
};
