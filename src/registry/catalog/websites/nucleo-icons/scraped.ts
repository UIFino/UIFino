import type { CatalogScrapedData } from "@/core/design-md";

export const nucleoIconsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://nucleoapp.com/",
      desktopImg: "/catalog/nucleo-icons/pages/home-desktop.webp",
      mobileImg: "/catalog/nucleo-icons/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简留白图标顶栏",
          nameEn: "Minimal Icon Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 86px，居中立体几何图标标志，右侧置柔和 #EFEFEF Web App 胶囊与电紫 #7653FD 行动钮。",
          noteEn: "86px airy header centering the geometric Nucleo emblem beside a soft #EFEFEF pill and #7653FD CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.2 },
            mobile: { topPct: 0, heightPct: 0.6 }
          }
        },
        {
          index: "02",
          nameZh: "宽幅宣言标题与图标矩阵",
          nameEn: "Display Headline & Icon Grid",
          layoutZh: "居中大标题",
          layoutEn: "Title + Grid",
          noteZh: "Mona Sans Expanded 宽体全大写宣言标题下平铺精雕 SVG 图标族系预览格，清爽克制。",
          noteEn: "Wide uppercase Mona Sans Expanded statement opening directly onto crisp categorized SVG icon grids.",
          bounds: {
            desktop: { topPct: 1.2, heightPct: 17.58 },
            mobile: { topPct: 0.6, heightPct: 12.82 }
          }
        },
        {
          index: "03",
          nameZh: "口碑徽标与暗色工作台",
          nameEn: "Trust Logos & Dark App Demo",
          layoutZh: "双栏便当格",
          layoutEn: "Bento Showcase",
          noteZh: "纯灰客户标志横条下交替排布亮白/暗黑桌面图标管理器截图与 MCP 代理接入说明卡。",
          noteEn: "Muted brand endorsements above alternating light/dark desktop icon manager frames and MCP cards.",
          bounds: {
            desktop: { topPct: 18.78, heightPct: 64.19 },
            mobile: { topPct: 13.42, heightPct: 74.71 }
          }
        },
        {
          index: "04",
          nameZh: "四栏清爽站点页脚",
          nameEn: "4-Column Light Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "浅灰白底排布四列简洁链接索引与独立自举工作室徽章收尾。",
          noteEn: "Clean four-column sitemap footer anchored by the independent bootstrapped studio badge.",
          bounds: {
            desktop: { topPct: 82.97, heightPct: 17.03 },
            mobile: { topPct: 88.13, heightPct: 11.87 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://nucleoapp.com/pricing",
      desktopImg: "/catalog/nucleo-icons/pages/pricing-desktop.webp",
      mobileImg: "/catalog/nucleo-icons/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简留白图标顶栏",
          nameEn: "Minimal Icon Topbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 86px，跨页面保持一致的极简居中几何标与右侧行动胶囊。",
          noteEn: "86px consistent global header across the pricing route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.26 },
            mobile: { topPct: 0, heightPct: 0.61 }
          }
        },
        {
          index: "02",
          nameZh: "买断制授权卡片区",
          nameEn: "License Pricing Cards",
          layoutZh: "左文右图卡",
          layoutEn: "Split Pricing",
          noteZh: "Get Nucleo 简洁定价头配淡紫微光立体产品盒图与清晰买断档位。",
          noteEn: "Clean Get Nucleo pricing block paired with a lavender-tinted isometric bundle graphic.",
          bounds: {
            desktop: { topPct: 1.26, heightPct: 13.09 },
            mobile: { topPct: 0.61, heightPct: 11.87 }
          }
        },
        {
          index: "03",
          nameZh: "设计团队评价与功能墙",
          nameEn: "Reviews & App Showcase",
          layoutZh: "口碑加特性",
          layoutEn: "Reviews + Grid",
          noteZh: "沿用首页客户背书与黑白桌面管理器实景矩阵强化购买信心。",
          noteEn: "Reuses customer endorsements and alternating light/dark app previews to support conversion.",
          bounds: {
            desktop: { topPct: 14.35, heightPct: 67.69 },
            mobile: { topPct: 12.48, heightPct: 75.53 }
          }
        },
        {
          index: "04",
          nameZh: "四栏清爽站点页脚",
          nameEn: "4-Column Light Footer",
          layoutZh: "四列目录格",
          layoutEn: "4-Col Footer",
          noteZh: "与首页一致的四列导航与独立工作室认证印记。",
          noteEn: "Matching 4-column sitemap footer and independent bootstrapped emblem.",
          bounds: {
            desktop: { topPct: 82.04, heightPct: 17.96 },
            mobile: { topPct: 88.01, heightPct: 11.99 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "nucleo-sec-01",
      index: "01",
      nameZh: "极简留白顶栏",
      nameEn: "Minimal Center-Mark Header",
      selector: "<header>",
      bbox: "1440 × 86px (y: 0px)",
      img: "/catalog/nucleo-icons/sections/01-header.webp",
      noteZh: "86px 无边框通透顶栏，居中 Nucleo 折角立方标配 #EFEFEF 柔灰与 #7653FD 电紫胶囊按钮。",
      noteEn: "86px borderless bar centering the geometric cube mark with soft #EFEFEF and #7653FD pills."
    },
    {
      id: "nucleo-sec-02",
      index: "02",
      nameZh: "宽幅全大写宣言条",
      nameEn: "Wide Uppercase Statement",
      selector: "<section>",
      bbox: "1440 × 172px (y: 86px)",
      img: "/catalog/nucleo-icons/sections/02-section.webp",
      noteZh: "Mona Sans Expanded 全大写宽体主标题建立鲜明的专业矢量工具气场。",
      noteEn: "Wide uppercase Mona Sans Expanded display band establishing crisp typographic precision."
    },
    {
      id: "nucleo-sec-03",
      index: "03",
      nameZh: "精雕 SVG 图标族系格",
      nameEn: "SVG Icon Family Preview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 258px)",
      img: "/catalog/nucleo-icons/sections/03-section.webp",
      noteZh: "浅雾灰 #EFF0F0 圆角框内整齐陈列多套线性、双色与微立体图标样本。",
      noteEn: "Soft #EFF0F0 rounded containers neatly showcasing outline, duo, and glyph icon families."
    },
    {
      id: "nucleo-sec-04",
      index: "04",
      nameZh: "客户口碑与产品亮点带",
      nameEn: "Designers Proof & Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1351px)",
      img: "/catalog/nucleo-icons/sections/04-section.webp",
      noteZh: "淡灰品牌徽标墙衔接设计师手记式特性说明与真实桌面应用窗口。",
      noteEn: "Muted brand strip leading into refined typography callouts and desktop manager screens."
    },
    {
      id: "nucleo-sec-05",
      index: "05",
      nameZh: "四栏清爽页脚与印记",
      nameEn: "Light Footer & Studio Badge",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 5967px)",
      img: "/catalog/nucleo-icons/sections/05-footer.webp",
      noteZh: "克制四栏索引配居中 Independent & Bootstrapped 淡紫印记收尾。",
      noteEn: "Restrained four-column directory grounded by the centered Independent & Bootstrapped mark."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯净白卡片底",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "74%"
    },
    {
      roleZh: "浅雾灰画布与图标框",
      roleEn: "Mist Surface Gray",
      cssVar: "--brand-surface",
      hex: "#EFF0F0",
      share: "19%"
    },
    {
      roleZh: "主标题纯曜石黑",
      roleEn: "Primary Obsidian Ink",
      cssVar: "--brand-ink",
      hex: "#0A0A0B",
      share: "3.5%"
    },
    {
      roleZh: "次级文案中性深灰",
      roleEn: "Secondary Slate Gray",
      cssVar: "--brand-muted",
      hex: "#545455",
      share: "2%"
    },
    {
      roleZh: "5% 黑半透微细边",
      roleEn: "Hairline Rule (5% Ink)",
      cssVar: "--brand-border",
      hex: "#E5E5E7",
      share: "1%"
    },
    {
      roleZh: "品牌电光紫焦点色",
      roleEn: "Nucleo Violet Accent",
      cssVar: "--brand-accent",
      hex: "#7653FD",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Display",
      detectedFamily: "Mona Sans Expanded",
      freeAlternative: "Syne",
      size: "48px",
      weight: "700",
      lineHeight: "52px (1.08)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Syne", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.08; letter-spacing: -0.02em; text-transform: uppercase; color: #0A0A0B;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "19px",
      weight: "500",
      lineHeight: "26px (1.37)",
      tracking: "-0.475px",
      cssSnippet: 'font-family: "Geist", system-ui, sans-serif; font-size: 19px; font-weight: 500; line-height: 1.37; letter-spacing: -0.025em; color: #0A0A0B;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "15px",
      weight: "400",
      lineHeight: "22.5px (1.50)",
      tracking: "0px",
      cssSnippet: 'font-family: "Geist", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.5; color: #545455;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "柔灰悬浮胶囊按钮（Web App）",
      targetEn: "Soft Elevated Pill Button",
      radius: "9999px",
      border: "none",
      shadow: "0 8px 8px rgba(0,0,0,0.03), 0 2px 4px rgba(0,0,0,0.04)",
      extra: "height: 38px · padding: 0 20px",
      cssSnippet: "height: 38px; padding: 0 20px; border-radius: 9999px; background: #EFEFEF; color: #0A0A0B; box-shadow: 0 8px 8px rgba(0,0,0,0.03), 0 2px 4px rgba(0,0,0,0.04);"
    },
    {
      targetZh: "电光紫主行动胶囊",
      targetEn: "Violet Primary Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "0 6px 18px rgba(118, 83, 253, 0.25)",
      extra: "height: 38px · background: #7653FD",
      cssSnippet: "height: 38px; padding: 0 20px; border-radius: 9999px; background: #7653FD; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "图标陈列浅雾灰容器",
      targetEn: "Icon Gallery Tile",
      radius: "16px",
      border: "1px solid rgba(20, 20, 20, 0.05)",
      shadow: "none",
      extra: "background: #EFF0F0",
      cssSnippet: "background: #EFF0F0; border: 1px solid rgba(20, 20, 20, 0.05); border-radius: 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫主按钮（Get Nucleo）",
      targetEn: "Violet Primary Pill CTA",
      restBg: "#7653FD",
      restBorder: "#7653FD",
      restColor: "#FFFFFF",
      hoverBg: "#6440EC",
      hoverBorder: "#6440EC",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".nucleo-cta { background: #7653FD; color: #FFFFFF; border-radius: 9999px; transition: background 200ms ease; }\n.nucleo-cta:hover { background: #6440EC; }"
    },
    {
      targetZh: "柔灰次级胶囊（Web App）",
      targetEn: "Soft Mist Pill Button",
      restBg: "#EFEFEF",
      restBorder: "#E5E5E7",
      restColor: "#0A0A0B",
      hoverBg: "#E4E4E7",
      hoverBorder: "#D4D4D8",
      hoverColor: "#0A0A0B",
      transition: "180ms ease",
      cssSnippet: ".nucleo-pill { background: #EFEFEF; color: #0A0A0B; border-radius: 9999px; transition: background 180ms ease; }\n.nucleo-pill:hover { background: #E4E4E7; }"
    }
  ]
};
