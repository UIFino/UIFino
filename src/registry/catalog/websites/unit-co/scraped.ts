import type { CatalogScrapedData } from "@/core/design-md";

export const unitCoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.unit.co/",
      desktopImg: "/catalog/unit-co/pages/home-desktop.jpg",
      mobileImg: "/catalog/unit-co/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶部导航栏",
          nameEn: "Minimalist White Navigation Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "64px 纯白顶栏承载几何黑色 Unit 徽标、精简嵌入式金融产品导航与圆角黑色 Talk to our team 按钮。",
          noteEn: "Clean 64px top bar holding the geometric Unit wordmark, concise navigation links, and pill Talk to our team CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.76 },
            mobile: { topPct: 0, heightPct: 0.56 }
          }
        },
        {
          index: "02",
          nameZh: "虹彩雾面居中主视觉与数据带",
          nameEn: "Iridescent Hero & Scale Metrics",
          layoutZh: "居中主视觉",
          layoutEn: "Centered Hero",
          noteZh: "64px Suisse International 居中主标承托于柔和青粉虹彩光雾之上，底部紧接 $100B+、$3B+、5M+ 与 99.999% 规模指标。",
          noteEn: "64px Suisse International centered hero layered over soft iridescent pastel mist, followed by $100B+ scale KPIs.",
          bounds: {
            desktop: { topPct: 0.76, heightPct: 16.24 },
            mobile: { topPct: 0.56, heightPct: 15.44 }
          }
        },
        {
          index: "03",
          nameZh: "嵌入式金融四格能力矩阵",
          nameEn: "Building Blocks 2x2 Grid",
          layoutZh: "二乘二卡片",
          layoutEn: "2x2 Bento Grid",
          noteZh: "冷雾白底板上以极细线条框出 Store、Move、Spend、Lend 四类银行组件与精致 iPhone 产品界面预览。",
          noteEn: "Hairline-framed cards showcasing Store, Move, Spend, and Lend banking modules with crisp mobile product mockups.",
          bounds: {
            desktop: { topPct: 17.0, heightPct: 18.0 },
            mobile: { topPct: 16.0, heightPct: 19.5 }
          }
        },
        {
          index: "04",
          nameZh: "客户场景轮播与全栈控制台",
          nameEn: "Customer Showcase & Full-Stack Stage",
          layoutZh: "双栏加暗卡",
          layoutEn: "Split + Console",
          noteZh: "先以双栏卡片展示真实团队案例，随后切入高对比度黑色代码控制台与单行嵌入式组件模块。",
          noteEn: "Two-column team showcase transitioning into a high-contrast dark API console and single-line embed modules.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 27.5 },
            mobile: { topPct: 35.5, heightPct: 24.5 }
          }
        },
        {
          index: "05",
          nameZh: "行业标杆案例墙与深度洞察",
          nameEn: "Category Leaders & Insights Rail",
          layoutZh: "多列案例墙",
          layoutEn: "Case Study Rail",
          noteZh: "横向排列 Baselane、Wix、Housecall Pro 等标杆客户卡片及三列白底研究洞察文章。",
          noteEn: "Horizontal showcase cards for Baselane, Wix, and Housecall Pro paired with a 3-column engineering insights strip.",
          bounds: {
            desktop: { topPct: 62.5, heightPct: 19.0 },
            mobile: { topPct: 60.0, heightPct: 18.5 }
          }
        },
        {
          index: "06",
          nameZh: "纯黑转化横幅与极简白底页脚",
          nameEn: "Noir CTA Band & Light Footer",
          layoutZh: "暗带加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "高反差纯黑通栏转化块收束全站叙事，下方回归宽敞纯白四列站点地图与合规声明。",
          noteEn: "Full-bleed pure-black closing CTA band paired with a spacious white 4-column sitemap and compliance footer.",
          bounds: {
            desktop: { topPct: 81.5, heightPct: 18.5 },
            mobile: { topPct: 78.5, heightPct: 21.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "unit-co-sec-01",
      index: "01",
      nameZh: "虹彩雾面金融基建首屏",
      nameEn: "Iridescent Financial Hero",
      selector: '<section class="hero-iridescent">',
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/unit-co/sections/01-hero.webp",
      noteZh: "纯白顶栏搭配克制的青蓝淡紫虹彩光雾与 40px 胶囊黑按钮，呈现冷静克制的机构级现代感。",
      noteEn: "Crisp white navbar framing soft cyan-lavender iridescent mist and a pill-shaped pure-black CTA."
    },
    {
      id: "unit-co-sec-02",
      index: "02",
      nameZh: "存储流转消费借贷四格组件",
      nameEn: "Store Move Spend Lend Grid",
      selector: '<section class="building-blocks">',
      bbox: "1440 × 880px (y: 1220px)",
      img: "/catalog/unit-co/sections/02-blocks.webp",
      noteZh: "Store / Move / Spend / Lend 四宫格以内嵌高清账户 UI 卡片传递可组装银行能力。",
      noteEn: "Modular 2x2 capability grid illustrating core banking primitives with realistic account UI previews."
    },
    {
      id: "unit-co-sec-03",
      index: "03",
      nameZh: "垂直团队实践与客户徽标带",
      nameEn: "Team Showcase & Partner Logos",
      selector: '<section class="team-cases">',
      bbox: "1440 × 880px (y: 2900px)",
      img: "/catalog/unit-co/sections/03-teams.webp",
      noteZh: "清爽冰灰底板展示多行业客户标志栏与精细化的账户卡片及交互状态。",
      noteEn: "Soft ice-gray stage presenting partner logo tabs alongside detailed embedded-banking workflows."
    },
    {
      id: "unit-co-sec-04",
      index: "04",
      nameZh: "深色全栈 API 配置控制台",
      nameEn: "Full-Stack API Dark Console",
      selector: '<section class="full-stack">',
      bbox: "1440 × 900px (y: 4080px)",
      img: "/catalog/unit-co/sections/04-stack.webp",
      noteZh: "纯白页面切入深炭黑开发控制台模块，清晰呈现多层级银行产品配置结构。",
      noteEn: "High-contrast dark configuration console nestled cleanly inside the airy light grid."
    },
    {
      id: "unit-co-sec-05",
      index: "05",
      nameZh: "标杆客户卡片与洞察预览",
      nameEn: "Category Leaders Card Strip",
      selector: '<section class="leaders-strip">',
      bbox: "1440 × 880px (y: 5380px)",
      img: "/catalog/unit-co/sections/05-customers.webp",
      noteZh: "青绿、纯黑与亮蓝实色客户卡片并排陈列，打破大面积白底单调节奏。",
      noteEn: "Teal, matte-black, and cobalt customer proof cards adding disciplined chromatic cadence."
    },
    {
      id: "unit-co-sec-06",
      index: "06",
      nameZh: "纯黑转化带与纯白站点页脚",
      nameEn: "Noir Banner & White Footer",
      selector: "<footer>",
      bbox: "1440 × 878px (y: 7500px)",
      img: "/catalog/unit-co/sections/06-footer.webp",
      noteZh: "黑色收尾转化块过渡到宽敞纯白页脚与 Unit 几何标志，呼吸感极佳。",
      noteEn: "Full-width pure-black closing CTA band resolving into an airy white footer anchored by the Unit mark."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白全局画布",
      roleEn: "Pure White Canvas",
      cssVar: "--unit-canvas",
      hex: "#FFFFFF",
      share: "77.2%"
    },
    {
      roleZh: "冰雾微灰卡片底色",
      roleEn: "Ice Mist Surface",
      cssVar: "--unit-surface",
      hex: "#F9FBFB",
      share: "9.1%"
    },
    {
      roleZh: "青灰淡染分区底板",
      roleEn: "Soft Teal Tint",
      cssVar: "--unit-tint",
      hex: "#EFF6F6",
      share: "8.9%"
    },
    {
      roleZh: "纯黑主按钮与暗带",
      roleEn: "Stark Ink Black",
      cssVar: "--unit-ink",
      hex: "#000000",
      share: "3.2%"
    },
    {
      roleZh: "冷雾灰细线边框",
      roleEn: "Hairline Mist Border",
      cssVar: "--unit-border",
      hex: "#DDE5E5",
      share: "1.1%"
    },
    {
      roleZh: "薄荷荧光点缀亮点",
      roleEn: "Electric Mint Accent",
      cssVar: "--unit-mint",
      hex: "#5BFFBB",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Suisse International",
      freeAlternative: "Inter",
      size: "64px",
      weight: "400",
      lineHeight: "64px (1.00)",
      tracking: "-0.64px (-0.01em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 64px; font-weight: 400; line-height: 1.0; letter-spacing: -0.01em; color: #0A0D0D;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Suisse International",
      freeAlternative: "Inter",
      size: "26px",
      weight: "400",
      lineHeight: "31.2px (1.20)",
      tracking: "-0.26px (-0.01em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 26px; font-weight: 400; line-height: 1.2; letter-spacing: -0.01em; color: #0A0D0D;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Suisse International",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "29px (1.45)",
      tracking: "-0.2px (-0.01em)",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.45; letter-spacing: -0.01em; color: #4E5B5B;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "19.5px (1.50)",
      tracking: "normal",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 400; font-variant-numeric: tabular-nums; color: #0D6E52;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "40px 胶囊纯黑主按钮（Talk to our team）",
      targetEn: "40px Pill Primary Button",
      radius: "40px",
      border: "none",
      shadow: "none",
      extra: "height: 42px · padding: 0 20px",
      cssSnippet: "height: 42px; padding: 0 20px; border-radius: 40px; background: #000000; color: #FFFFFF; font-size: 14px;"
    },
    {
      targetZh: "冰雾灰银行组件展示卡片",
      targetEn: "Ice Mist Banking Module Card",
      radius: "12px",
      border: "1px solid #DDE5E5",
      shadow: "none",
      extra: "background: #F4F8F8 · clean UI mockup",
      cssSnippet: "border-radius: 12px; background: #F4F8F8; border: 1px solid #DDE5E5; padding: 28px;"
    },
    {
      targetZh: "深炭黑全栈控制台面板",
      targetEn: "Matte Noir Console Panel",
      radius: "12px",
      border: "1px solid #202B2B",
      shadow: "none",
      extra: "background: #070A0A · high contrast",
      cssSnippet: "border-radius: 12px; background: #070A0A; border: 1px solid #202B2B; padding: 28px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "胶囊纯黑主按钮",
      targetEn: "Black Pill CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#0D6E52",
      hoverBorder: "#0D6E52",
      hoverColor: "#FFFFFF",
      transition: "425ms cubic-bezier(0.625, 0.05, 0, 1)",
      cssSnippet: ".unit-btn { background: #000000; color: #FFFFFF; border-radius: 40px; transition: background-color 425ms cubic-bezier(0.625, 0.05, 0, 1); }\n.unit-btn:hover { background: #0D6E52; }"
    },
    {
      targetZh: "浅底细线次级按钮",
      targetEn: "Ghost Pill Link",
      restBg: "#FFFFFF",
      restBorder: "#DDE5E5",
      restColor: "#0A0D0D",
      hoverBg: "#EFF6F6",
      hoverBorder: "#0A0D0D",
      hoverColor: "#0A0D0D",
      transition: "300ms ease",
      cssSnippet: ".unit-ghost { background: #FFFFFF; border: 1px solid #DDE5E5; color: #0A0D0D; border-radius: 40px; transition: all 300ms ease; }\n.unit-ghost:hover { background: #EFF6F6; border-color: #0A0D0D; }"
    }
  ]
};
