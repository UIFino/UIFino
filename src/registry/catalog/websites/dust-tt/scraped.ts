import type { CatalogScrapedData } from "@/core/design-md";

export const dustTtScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://dust.tt/",
      desktopImg: "/catalog/dust-tt/pages/home-desktop.webp",
      mobileImg: "/catalog/dust-tt/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "包豪斯彩标双端顶栏",
          nameEn: "Bauhaus Mark Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 95px，左侧由明黄、粉红、翠绿、炽橙与钴蓝几何图形组成的 Dust 标识，右侧配简洁导航与主按钮。",
          noteEn: "95px airy header featuring the playful Bauhaus geometric Dust wordmark and crisp CTA controls.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.18 },
            mobile: { topPct: 0, heightPct: 0.95 }
          }
        },
        {
          index: "02",
          nameZh: "多人协同 AI 首屏与客户栏",
          nameEn: "Multiplayer AI Hero & Logos",
          layoutZh: "左文右插画",
          layoutEn: "Split Hero",
          noteZh: "69px Geist 550 中粗大标题搭配右侧淡粉蓝粉几何协作图形，下接 3,000+ 企业徽标与客户证言卡片。",
          noteEn: "69px Geist 550 headline paired with pastel geometric collaboration artwork, 3,000+ logos, and testimonial card.",
          bounds: {
            desktop: { topPct: 1.18, heightPct: 35.81 },
            mobile: { topPct: 0.95, heightPct: 25.71 }
          }
        },
        {
          index: "03",
          nameZh: "四象限等宽编号特性格",
          nameEn: "Numbered 01–04 Capability Grid",
          layoutZh: "四格彩标卡",
          layoutEn: "2x2 Numbered",
          noteZh: "以天蓝 #1C91FF Geist Mono 大号序号（01–04）领衔公司上下文、跨团队协同、模型灵活性与权限治理。",
          noteEn: "Electric-blue Geist Mono numerals (01–04) structuring context, collaboration, model flexibility, and governance.",
          bounds: {
            desktop: { topPct: 36.99, heightPct: 23.36 },
            mobile: { topPct: 26.66, heightPct: 27.09 }
          }
        },
        {
          index: "04",
          nameZh: "团队场景演示与动态新闻区",
          nameEn: "Team Workflows & News Band",
          layoutZh: "切卡加动态",
          layoutEn: "Tabs + News",
          noteZh: "Engineering / Operations 等多角色切卡搭配界面实景与最新产品更新列表。",
          noteEn: "Department workflow switcher paired with live product UI previews and announcements.",
          bounds: {
            desktop: { topPct: 60.35, heightPct: 27.65 },
            mobile: { topPct: 53.75, heightPct: 31.25 }
          }
        },
        {
          index: "05",
          nameZh: "深海蓝暗带转化与多栏页脚",
          nameEn: "Deep-Navy CTA & White Footer",
          layoutZh: "暗横接白底",
          layoutEn: "Navy CTA + Foot",
          noteZh: "全页末尾切入 #020618 深海蓝通栏转化条，随后回归清爽纯白多栏站点目录。",
          noteEn: "Bold #020618 deep-navy closing banner dropping down into a clean white multi-column footer.",
          bounds: {
            desktop: { topPct: 88, heightPct: 12 },
            mobile: { topPct: 85, heightPct: 15 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "dust-tt-sec-01",
      index: "01",
      nameZh: "包豪斯几何多人协同首屏",
      nameEn: "Bauhaus Multiplayer AI Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/dust-tt/sections/01-div.webp",
      noteZh: "69px Geist 550 标题撞色右侧浅蓝/柔粉/薄荷几何插画，清新明快。",
      noteEn: "69px tight-tracked Geist 550 hero balanced with pastel sky, blush, and mint geometric art."
    },
    {
      id: "dust-tt-sec-02",
      index: "02",
      nameZh: "等宽蓝号 01–02 上下文卡片",
      nameEn: "Numbered Context Capabilities",
      selector: "<article>",
      bbox: "1440 × 308px (y: 2977px)",
      img: "/catalog/dust-tt/sections/02-article.webp",
      noteZh: "天蓝 #1C91FF Geist Mono 大号序号 01/02 配清爽暖白底与简洁说明。",
      noteEn: "#1C91FF Geist Mono numerals (01/02) anchoring airy off-white capability blocks."
    },
    {
      id: "dust-tt-sec-03",
      index: "03",
      nameZh: "模型灵活性与人机协作区",
      nameEn: "Model Flexibility & Handoff",
      selector: "<article>",
      bbox: "1440 × 840px (y: 3285px)",
      img: "/catalog/dust-tt/sections/03-article.webp",
      noteZh: "浅天蓝 #E9F7FF 与淡粉 #FFF1F7 柔和色块清晰呈现多模型切换与治理工作流。",
      noteEn: "Soft #E9F7FF sky and #FFF1F7 blush surfaces visualizing model flexibility and human oversight."
    },
    {
      id: "dust-tt-sec-04",
      index: "04",
      nameZh: "跨部门工作流复合价值区",
      nameEn: "One Platform Team Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4857px)",
      img: "/catalog/dust-tt/sections/04-header.webp",
      noteZh: "纯白底配极淡 #EEEEEC 细框与顶部角色标签栏，展示 Engineering/Operations 协同画面。",
      noteEn: "Crisp white framed platform stage with role tabs spotlighting cross-functional workflows."
    },
    {
      id: "dust-tt-sec-05",
      index: "05",
      nameZh: "极简纯白多栏站点页脚",
      nameEn: "Minimal White Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 398px (y: 7650px)",
      img: "/catalog/dust-tt/sections/05-div.webp",
      noteZh: "实测 398px 紧凑纯白页脚，结构清晰、收尾轻盈。",
      noteEn: "Measured 398px clean white footer organizing links with restrained hairline rhythm."
    }
  ],
  measuredColors: [
    {
      roleZh: "画廊纯白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--dust-canvas",
      hex: "#FFFFFF",
      share: "80.4%"
    },
    {
      roleZh: "深海蓝收尾暗带",
      roleEn: "Deep Navy Closing Band",
      cssVar: "--dust-navy",
      hex: "#020618",
      share: "7%"
    },
    {
      roleZh: "晴空浅蓝高亮底",
      roleEn: "Soft Sky Wash Surface",
      cssVar: "--dust-sky",
      hex: "#E9F7FF",
      share: "4.9%"
    },
    {
      roleZh: "暖米白辅助底色",
      roleEn: "Warm Off-White Surface",
      cssVar: "--dust-warm",
      hex: "#FBFAF9",
      share: "3.9%"
    },
    {
      roleZh: "石板浅灰细边线",
      roleEn: "Slate Hairline Border",
      cssVar: "--dust-border",
      hex: "#E2E8F0",
      share: "1.6%"
    },
    {
      roleZh: "柔雾樱粉装饰底",
      roleEn: "Pastel Blush Accent",
      cssVar: "--dust-blush",
      hex: "#FFF1F7",
      share: "0.8%"
    },
    {
      roleZh: "主文字深棕墨黑",
      roleEn: "Primary Warm Black Ink",
      cssVar: "--dust-ink",
      hex: "#191715",
      share: "1.2%"
    },
    {
      roleZh: "品牌晴空电光蓝",
      roleEn: "Electric Sky Accent",
      cssVar: "--dust-accent",
      hex: "#1C91FF",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "69.12px",
      weight: "550",
      lineHeight: "62.21px (0.90)",
      tracking: "-2.76px (-0.04em)",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 69px; font-weight: 550; line-height: 0.9; letter-spacing: -0.04em; color: #191715;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "28px",
      weight: "550",
      lineHeight: "36px (1.29)",
      tracking: "-0.56px (-0.02em)",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 28px; font-weight: 550; line-height: 1.29; letter-spacing: -0.02em; color: #191715;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "18px",
      weight: "400",
      lineHeight: "27.9px (1.55)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Geist\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.55; color: #57534D;"
    },
    {
      level: "Section Numeral Mono",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "28px",
      weight: "450",
      lineHeight: "36px (1.29)",
      tracking: "-0.7px (-0.025em)",
      cssSnippet:
        "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 28px; font-variant-numeric: tabular-nums; color: #1C91FF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "晴空浅蓝强调模块底",
      targetEn: "Pastel Sky Feature Block",
      radius: "12px",
      border: "1px solid rgba(28, 145, 255, 0.22)",
      shadow: "none",
      extra: "background: #E9F7FF",
      cssSnippet:
        "background: #E9F7FF; border: 1px solid rgba(28, 145, 255, 0.22); border-radius: 12px;"
    },
    {
      targetZh: "暖白细边框平台卡片",
      targetEn: "Warm Hairline Card",
      radius: "12px",
      border: "1px solid #EEEEEC",
      shadow: "none",
      extra: "background: #FBFAF9",
      cssSnippet:
        "background: #FBFAF9; border: 1px solid #EEEEEC; border-radius: 12px;"
    },
    {
      targetZh: "深海蓝收尾转化条",
      targetEn: "Deep-Navy Closing Banner",
      radius: "16px",
      border: "1px solid rgba(26, 33, 46, 0.3)",
      shadow: "none",
      extra: "background: #020618 · ink: #FFFFFF",
      cssSnippet:
        "background: #020618; border-radius: 16px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "晴空电光蓝主操作按钮",
      targetEn: "Electric Sky Primary CTA",
      restBg: "#1C91FF",
      restBorder: "#1C91FF",
      restColor: "#04182D",
      hoverBg: "#3AA0FF",
      hoverBorder: "#3AA0FF",
      hoverColor: "#04182D",
      transition: "150ms ease",
      cssSnippet:
        ".dust-cta { background: #1C91FF; color: #04182D; border-radius: 8px; transition: background-color 150ms ease; }\n.dust-cta:hover { background: #3AA0FF; }"
    },
    {
      targetZh: "暖白描边次级按钮",
      targetEn: "Warm Hairline Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#E2E8F0",
      restColor: "#191715",
      hoverBg: "#E9F7FF",
      hoverBorder: "#1C91FF",
      hoverColor: "#020618",
      transition: "150ms ease",
      cssSnippet:
        ".dust-ghost { background: #FFFFFF; border: 1px solid #E2E8F0; color: #191715; border-radius: 8px; transition: all 150ms ease; }\n.dust-ghost:hover { background: #E9F7FF; border-color: #1C91FF; }"
    }
  ]
};
