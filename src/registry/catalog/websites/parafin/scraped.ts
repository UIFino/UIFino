import type { CatalogScrapedData } from "@/core/design-md";

export const parafinScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.parafin.com/",
      desktopImg: "/catalog/parafin/pages/home-desktop.webp",
      mobileImg: "/catalog/parafin/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深墨绿顶部导航栏",
          nameEn: "Deep Pine Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px 纯净顶栏承载 Parafin 几何标志、精简嵌入式信贷导航与主按钮。",
          noteEn: "Clean 64px top bar holding the Parafin mark, focused financing links, and crisp primary CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.02 },
            mobile: { topPct: 0, heightPct: 1.05 }
          }
        },
        {
          index: "02",
          nameZh: "80px 粗体首屏与信贷卡演示",
          nameEn: "80px Hero & Financing Widget",
          layoutZh: "居中卡片屏",
          layoutEn: "Centered Hero",
          noteZh: "80px 紧凑无衬线主标配 Capital / Spend Card / Pay Over Time 三列真实审批卡片与翡翠绿 #42B184 按钮。",
          noteEn: "80px tight-tracked display headline over three interactive Capital, Spend Card, and Pay Over Time mockups.",
          bounds: {
            desktop: { topPct: 1.02, heightPct: 21.98 },
            mobile: { topPct: 1.05, heightPct: 20.95 }
          }
        },
        {
          index: "03",
          nameZh: "平台标志与三项信贷方案",
          nameEn: "Partner Rail & Solutions Grid",
          layoutZh: "徽标加三卡",
          layoutEn: "Logos + Cards",
          noteZh: "DoorDash、Mindbody、TikTok Shop 等单色标志带下方衔接浅米纸三列嵌入式融资能力卡片。",
          noteEn: "Monochrome platform logos above warm off-white cards detailing embedded financing products.",
          bounds: {
            desktop: { topPct: 23.0, heightPct: 9.0 },
            mobile: { topPct: 22.0, heightPct: 12.0 }
          }
        },
        {
          index: "04",
          nameZh: "深墨青松平台增长暗黑舞台",
          nameEn: "Deep Pine Growth Showcase",
          layoutZh: "暗绿交替带",
          layoutEn: "Dark Feature",
          noteZh: "通栏 #223C3E 深墨青松舞台交替展示风控引擎、品牌白标 API 与低代码集成能力。",
          noteEn: "Full-bleed #223C3E deep-pine chapter presenting underwriting intelligence and white-label APIs.",
          bounds: {
            desktop: { topPct: 32.0, heightPct: 29.0 },
            mobile: { topPct: 34.0, heightPct: 26.0 }
          }
        },
        {
          index: "05",
          nameZh: "规模数据、客户证言与媒体墙",
          nameEn: "Scale Metrics & Press Rail",
          layoutZh: "指标加引语",
          layoutEn: "KPIs + Quote",
          noteZh: "浅底突出 $35B+ / 50,000+ / 84 关键里程碑，下接 DoorDash 引语卡片与权威媒体标志。",
          noteEn: "Clean $35B+ / 50,000+ / 84 figures followed by a DoorDash customer story and press strip.",
          bounds: {
            desktop: { topPct: 61.0, heightPct: 21.0 },
            mobile: { topPct: 60.0, heightPct: 18.0 }
          }
        },
        {
          index: "06",
          nameZh: "居中转化横幅与深绿页脚",
          nameEn: "Centered CTA & Pine Footer",
          layoutZh: "转化加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "大留白暖白转化区块收束于 #223C3E 深墨青松四列站点地图与合规声明。",
          noteEn: "Spacious centered closing CTA leading cleanly into the #223C3E deep-pine footer.",
          bounds: {
            desktop: { topPct: 82.0, heightPct: 18.0 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "parafin-sec-01",
      index: "01",
      nameZh: "嵌入式融资首屏与三列产品卡",
      nameEn: "Embedded Financing Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/parafin/sections/01-section.webp",
      noteZh: "80px Inter 紧字距标题与翡翠绿 #42B184 主按钮衬托真实授信 UI 卡片。",
      noteEn: "Tight-tracked 80px Inter headline anchored by authentic approval widgets and #42B184 emerald CTA."
    },
    {
      id: "parafin-sec-02",
      index: "02",
      nameZh: "顶级平台合作标志带",
      nameEn: "Platform Partner Logo Rail",
      selector: "<div>",
      bbox: "1440 × 157px (y: 1287px)",
      img: "/catalog/parafin/sections/02-div.webp",
      noteZh: "TikTok Shop、DoorDash、Mindbody 等单排合作方徽标清晰规整。",
      noteEn: "Balanced single-row logo bar showcasing major marketplace partners."
    },
    {
      id: "parafin-sec-03",
      index: "03",
      nameZh: "即插即用信贷方案导语区",
      nameEn: "Ready-to-Launch Solutions Intro",
      selector: "<section>",
      bbox: "1440 × 542px (y: 1444px)",
      img: "/catalog/parafin/sections/03-section.webp",
      noteZh: "清爽暖白底板引入模块化融资、企业卡与分期产品矩阵。",
      noteEn: "Warm off-white transition introducing modular capital and card primitives."
    },
    {
      id: "parafin-sec-04",
      index: "04",
      nameZh: "深墨青松平台能力暗黑舞台",
      nameEn: "Deep Pine Capability Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1986px)",
      img: "/catalog/parafin/sections/04-section.webp",
      noteZh: "#223C3E 深墨青松与 #4FD19D 亮薄荷形成极具机构信赖感的现代银行视觉。",
      noteEn: "#223C3E deep pine paired with #4FD19D mint highlights evoking calm institutional trust."
    },
    {
      id: "parafin-sec-05",
      index: "05",
      nameZh: "三列等宽融资规模里程碑",
      nameEn: "Scale Metrics 3-Col Strip",
      selector: "<section>",
      bbox: "1440 × 479px (y: 3845px)",
      img: "/catalog/parafin/sections/05-section.webp",
      noteZh: "$35B+ / 50,000+ / 84 大号数据在留白画布上一目了然。",
      noteEn: "Clean typographic display of $35B+, 50,000+, and 84 platform milestones."
    },
    {
      id: "parafin-sec-06",
      index: "06",
      nameZh: "标杆客户证言双栏卡片",
      nameEn: "Enterprise Proof Story Card",
      selector: "<section>",
      bbox: "1440 × 542px (y: 4324px)",
      img: "/catalog/parafin/sections/06-section.webp",
      noteZh: "DoorDash 与 Mindbody 客户背书切换简洁清晰，强化 B2B 信任。",
      noteEn: "Crisp enterprise proof band spotlighting DoorDash and Mindbody outcomes."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--pf-canvas",
      hex: "#FFFFFF",
      share: "71.8%"
    },
    {
      roleZh: "深墨青松暗黑主舞台",
      roleEn: "Deep Pine Stage",
      cssVar: "--pf-pine",
      hex: "#223C3E",
      share: "15.2%"
    },
    {
      roleZh: "暖米纸辅助卡片底色",
      roleEn: "Warm Paper Surface",
      cssVar: "--pf-paper",
      hex: "#F6F6F3",
      share: "12.0%"
    },
    {
      roleZh: "翡翠绿主按钮强调色",
      roleEn: "Emerald Action Accent",
      cssVar: "--pf-emerald",
      hex: "#42B184",
      share: "0.5%"
    },
    {
      roleZh: "薄荷浅绿提示微染底",
      roleEn: "Mint Whisper Tint",
      cssVar: "--pf-mint-tint",
      hex: "#EEF5F2",
      share: "0.3%"
    },
    {
      roleZh: "暗青灰次级说明文字",
      roleEn: "Slate Pine Muted",
      cssVar: "--pf-muted",
      hex: "#4E6163",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "80px",
      weight: "600",
      lineHeight: "80px (1.00)",
      tracking: "-3.2px (-0.04em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 80px; font-weight: 600; line-height: 1.0; letter-spacing: -0.04em; color: #1B3032;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "28px",
      weight: "600",
      lineHeight: "35px (1.25)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 28px; font-weight: 600; line-height: 1.25; letter-spacing: -0.02em; color: #223C3E;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "15px",
      weight: "500",
      lineHeight: "22.5px (1.50)",
      tracking: "-0.15px (-0.01em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.5; color: #4E6163;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "Inter",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "19.5px (1.50)",
      tracking: "0.02em",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; color: #223C3E;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "12px 圆角翡翠绿授信按钮（Accept $5,000）",
      targetEn: "12px Emerald Action Button",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "height: 55px · crisp flat fill",
      cssSnippet: "height: 55px; padding: 0 24px; border-radius: 12px; background: #223C3E; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "暖米纸嵌入式信贷卡片",
      targetEn: "Warm Paper Financing Card",
      radius: "12px",
      border: "1px solid #E3E5E0",
      shadow: "none",
      extra: "background: #F6F6F3 · tabular figures",
      cssSnippet: "border-radius: 12px; background: #F6F6F3; border: 1px solid #E3E5E0; padding: 28px;"
    },
    {
      targetZh: "深墨青松能力展示面板",
      targetEn: "Deep Pine Showcase Panel",
      radius: "16px",
      border: "1px solid #305052",
      shadow: "none",
      extra: "background: #223C3E · mint highlight",
      cssSnippet: "border-radius: 16px; background: #223C3E; border: 1px solid #305052; padding: 32px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深墨青松主按钮",
      targetEn: "Deep Pine Primary CTA",
      restBg: "#223C3E",
      restBorder: "#223C3E",
      restColor: "#FFFFFF",
      hoverBg: "#4FD19D",
      hoverBorder: "#4FD19D",
      hoverColor: "#0A2319",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".pf-btn { background: #223C3E; color: #FFFFFF; border-radius: 12px; transition: all 150ms ease; }\n.pf-btn:hover { background: #4FD19D; color: #0A2319; }"
    },
    {
      targetZh: "浅底细线次级按钮",
      targetEn: "Warm Paper Outline Button",
      restBg: "transparent",
      restBorder: "#CBD2CE",
      restColor: "#223C3E",
      hoverBg: "#EEF5F2",
      hoverBorder: "#223C3E",
      hoverColor: "#223C3E",
      transition: "150ms ease",
      cssSnippet: ".pf-ghost { border: 1px solid #CBD2CE; color: #223C3E; border-radius: 12px; transition: all 150ms ease; }\n.pf-ghost:hover { background: #EEF5F2; border-color: #223C3E; }"
    }
  ]
};
