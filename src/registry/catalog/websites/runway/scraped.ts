import type { CatalogScrapedData } from "@/core/design-md";

export const runwayScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://runwayml.com/",
      desktopImg: "/catalog/runway/pages/home-desktop.webp",
      mobileImg: "/catalog/runway/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白吸顶导航栏",
          nameEn: "Minimal White Sticky Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 60px，#FCFCFC 浅白底板搭配几何无衬线 runway 字标、核心菜单与 29px 超紧凑纯黑胶囊 Get started。",
          noteEn: "60px #FCFCFC header pairing the geometric runway wordmark, core nav links, and a compact 29px black pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.85 },
            mobile: { topPct: 0, heightPct: 0.62 }
          }
        },
        {
          index: "02",
          nameZh: "电影画幅首屏与创作伙伴",
          nameEn: "Cinema Hero & Creative Partner",
          layoutZh: "画廊接宽幅",
          layoutEn: "Editorial Hero",
          noteZh: "克制 47.52px 常规字重左对齐标题紧贴全宽电影感生成影像画幅，下接两栏创作工作流演示。",
          noteEn: "Understated 47.52px regular-weight headline sitting cleanly above a widescreen cinema frame and workflow intro.",
          bounds: {
            desktop: { topPct: 0.85, heightPct: 22.16 },
            mobile: { topPct: 0.62, heightPct: 11.36 }
          }
        },
        {
          index: "03",
          nameZh: "商业广告生成案例区块",
          nameEn: "Ad Creative Workflow Band",
          layoutZh: "双栏图文框",
          layoutEn: "2-Col Showcase",
          noteZh: "白底画廊级留白包裹深黑圆角视频预览窗，聚焦品牌广告成片生成流程。",
          noteEn: "Gallery-white spacing framing a dark rounded video stage dedicated to commercial ad generation.",
          bounds: {
            desktop: { topPct: 23.01, heightPct: 7.02 },
            mobile: { topPct: 11.98, heightPct: 6.13 }
          }
        },
        {
          index: "04",
          nameZh: "精选产品模块与团队应用",
          nameEn: "Featured Products & Team Apps",
          layoutZh: "三列产品卡",
          layoutEn: "3-Col Products",
          noteZh: "以极淡灰边与真实影像缩略图展示模型路由、工作流封装与多端创作入口。",
          noteEn: "Crisp hairline-framed cards presenting model routing, reusable team apps, and cross-platform tools.",
          bounds: {
            desktop: { topPct: 30.03, heightPct: 9.03 },
            mobile: { topPct: 18.11, heightPct: 16.57 }
          }
        },
        {
          index: "05",
          nameZh: "统一媒体模型 API 平台",
          nameEn: "Unified Media Model API",
          layoutZh: "图文加模型",
          layoutEn: "API + Models",
          noteZh: "单栏左对齐介绍多模型 API 接入能力，配合克制黑白色块与代码调用入口。",
          noteEn: "Clean architectural showcase highlighting unified multi-model media API endpoints.",
          bounds: {
            desktop: { topPct: 39.06, heightPct: 11.17 },
            mobile: { topPct: 34.68, heightPct: 10.22 }
          }
        },
        {
          index: "06",
          nameZh: "客户成果指标与电影级案例",
          nameEn: "Team Results & Case Studies",
          layoutZh: "三列大指标",
          layoutEn: "3-Col KPIs",
          noteZh: "大号细线数字（85% / 50% / 500+）与三列高清影视剧照案例并排，展现工作室级可信度。",
          noteEn: "Clean tabular KPI metrics (85% / 50% / 500+) paired with three widescreen studio case-study stills.",
          bounds: {
            desktop: { topPct: 50.23, heightPct: 33.77 },
            mobile: { topPct: 44.9, heightPct: 35.1 }
          }
        },
        {
          index: "07",
          nameZh: "企业安全保障与极简白页脚",
          nameEn: "Security & Multi-Column Footer",
          layoutZh: "双段六列底",
          layoutEn: "Trust + Footer",
          noteZh: "简洁企业安全合规声明收尾，底部衔接六列纯白细灰目录与版权信息。",
          noteEn: "Restrained enterprise trust summary flowing into a crisp 6-column white sitemap footer.",
          bounds: {
            desktop: { topPct: 84, heightPct: 16 },
            mobile: { topPct: 80, heightPct: 20 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://runwayml.com/pricing",
      desktopImg: "/catalog/runway/pages/pricing-desktop.webp",
      mobileImg: "/catalog/runway/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白吸顶导航栏",
          nameEn: "Minimal White Sticky Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 60px，保持跨频道统一的浅白画廊顶栏与胶囊主按钮。",
          noteEn: "60px consistent white navbar across pricing and marketing pages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.23 },
            mobile: { topPct: 0, heightPct: 0.81 }
          }
        },
        {
          index: "02",
          nameZh: "四档方案选择卡片",
          nameEn: "4-Tier Plan Cards",
          layoutZh: "四列细框卡",
          layoutEn: "4-Col Tiers",
          noteZh: "纯白底以 1px #E4E5E6 细框分隔各档套餐，主推档仅以微深描边与实心黑胶囊区分，绝无花哨彩光。",
          noteEn: "4 hairline-bordered pricing cards on stark white with subtle dark-border emphasis on the featured tier.",
          bounds: {
            desktop: { topPct: 1.23, heightPct: 8.96 },
            mobile: { topPct: 0.81, heightPct: 4.27 }
          }
        },
        {
          index: "03",
          nameZh: "跨方案媒体模型对比表",
          nameEn: "Model Comparison Matrix",
          layoutZh: "多列对账表",
          layoutEn: "Compare Table",
          noteZh: "清晰罗列 Gen-4 / 图像 / 音频 / API 额度在各套餐的可用范围与单价规则。",
          noteEn: "Crisp horizontal-rule comparison matrix breaking down video, image, audio, and API quotas.",
          bounds: {
            desktop: { topPct: 10.19, heightPct: 57.86 },
            mobile: { topPct: 5.08, heightPct: 59.07 }
          }
        },
        {
          index: "04",
          nameZh: "常见问答折叠区",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "单栏折叠表",
          layoutEn: "FAQ Accordion",
          noteZh: "以极淡横细线区分计费、Credits 结转与团队授权问题。",
          noteEn: "Minimal hairline-ruled FAQ covering billing cycles, credits, and enterprise seats.",
          bounds: {
            desktop: { topPct: 68.05, heightPct: 10.87 },
            mobile: { topPct: 64.15, heightPct: 7.18 }
          }
        },
        {
          index: "05",
          nameZh: "六栏画廊纯白页脚",
          nameEn: "6-Column White Sitemap Footer",
          layoutZh: "六列目录格",
          layoutEn: "6-Col Footer",
          noteZh: "完整列出 Platform、Company、Resources 与 Research 等六组导航目录。",
          noteEn: "Full 6-column white architectural sitemap footer matching the homepage.",
          bounds: {
            desktop: { topPct: 78.92, heightPct: 21.08 },
            mobile: { topPct: 71.33, heightPct: 28.67 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/product",
      url: "https://runwayml.com/product",
      desktopImg: "/catalog/runway/pages/features-desktop.webp",
      mobileImg: "/catalog/runway/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白吸顶导航栏",
          nameEn: "Minimal White Sticky Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 60px，保持跨频道一致的导航节奏。",
          noteEn: "60px global header consistent across product documentation routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.17 },
            mobile: { topPct: 0, heightPct: 0.77 }
          }
        },
        {
          index: "02",
          nameZh: "平台总览与核心产品矩阵",
          nameEn: "Platform & Products Grid",
          layoutZh: "三列影像卡",
          layoutEn: "3-Col Visuals",
          noteZh: "以电影静帧卡片直观展示视频、图像与实时互动生成等核心产品线。",
          noteEn: "3-column visual product directory showcasing generative video, image, and interactive studios.",
          bounds: {
            desktop: { topPct: 1.17, heightPct: 21.29 },
            mobile: { topPct: 0.77, heightPct: 21.22 }
          }
        },
        {
          index: "03",
          nameZh: "外部生态集成区块",
          nameEn: "Ecosystem Integrations",
          layoutZh: "双栏图文框",
          layoutEn: "2-Col Split",
          noteZh: "展示与专业剪辑、设计与云端工作流工具的无缝对接能力。",
          noteEn: "Editorial split showcasing connectors into pro editing, design, and production pipelines.",
          bounds: {
            desktop: { topPct: 22.46, heightPct: 13.23 },
            mobile: { topPct: 21.99, heightPct: 10.2 }
          }
        },
        {
          index: "04",
          nameZh: "创意工具与模型生态清单",
          nameEn: "Creative Tools & Model Grid",
          layoutZh: "双段网格式",
          layoutEn: "Tool + Models",
          noteZh: "先以宽幅剧照呈现精细化控制工具，再以极简黑白徽标矩阵陈列全模型生态。",
          noteEn: "Widescreen creative-control showcase followed by a monochrome multi-model directory grid.",
          bounds: {
            desktop: { topPct: 35.69, heightPct: 28.9 },
            mobile: { topPct: 32.19, heightPct: 25.35 }
          }
        },
        {
          index: "05",
          nameZh: "企业安全宣言与六栏页脚",
          nameEn: "Security & 6-Col Footer",
          layoutZh: "宣言加六列",
          layoutEn: "Trust + Footer",
          noteZh: "底部集中呈现版权保护与企业合规承诺，并衔接全站六栏纯白页脚。",
          noteEn: "Closing creative-team compliance banner anchored by the 6-column sitemap footer.",
          bounds: {
            desktop: { topPct: 64.59, heightPct: 35.41 },
            mobile: { topPct: 57.54, heightPct: 42.46 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "runway-sec-01",
      index: "01",
      nameZh: "极简纯白画廊顶栏",
      nameEn: "Minimal Gallery Header",
      selector: "<header>",
      bbox: "1440 × 60px (y: 0px)",
      img: "/catalog/runway/sections/01-header.webp",
      noteZh: "实测 60px 高，#FCFCFC 浅白底板搭配几何 runway 字标与 29px 超紧凑全胶囊纯黑按钮。",
      noteEn: "Measured 60px #FCFCFC header pairing the geometric runway logotype with a 29px full-pill black CTA."
    },
    {
      id: "runway-sec-02",
      index: "02",
      nameZh: "左对齐标题与电影宽屏首屏",
      nameEn: "Editorial Title & Cinema Frame",
      selector: "<section>",
      bbox: "1440 × 840px (y: 60px)",
      img: "/catalog/runway/sections/02-section.webp",
      noteZh: "47.52px 400-weight 优雅克制标题配大面积纯白呼吸感，将全部视觉张力留给下方高对比电影画幅。",
      noteEn: "Restrained 47.52px regular-weight headline with ample white space letting the widescreen cinema frame breathe."
    },
    {
      id: "runway-sec-03",
      index: "03",
      nameZh: "商业广告工作流双栏区",
      nameEn: "Ad Creative Workflow Split",
      selector: "<section>",
      bbox: "1440 × 498px (y: 1632px)",
      img: "/catalog/runway/sections/03-section.webp",
      noteZh: "极简白底与左侧精炼文案衬托右侧暗黑圆角成片演示窗，结构干脆利落。",
      noteEn: "Clean white gallery field pairing concise left-aligned copy with a dark rounded ad preview window."
    },
    {
      id: "runway-sec-04",
      index: "04",
      nameZh: "团队可复用应用卡片",
      nameEn: "Reusable Team Apps Showcase",
      selector: "<article>",
      bbox: "1440 × 568px (y: 2202px)",
      img: "/catalog/runway/sections/04-article.webp",
      noteZh: "三枚等高影像缩略卡配 1px #E4E5E6 极细描边，凸显工具型创意平台秩序感。",
      noteEn: "Three balanced preview cards framed by 1px #E4E5E6 hairlines highlighting studio workflow repeatability."
    }
  ],
  measuredColors: [
    {
      roleZh: "画廊纯白主画布",
      roleEn: "Gallery White Canvas",
      cssVar: "--runway-canvas",
      hex: "#FFFFFF",
      share: "82.3%"
    },
    {
      roleZh: "顶栏柔白表面底",
      roleEn: "Header Soft White",
      cssVar: "--runway-header",
      hex: "#FCFCFC",
      share: "11.6%"
    },
    {
      roleZh: "轻灰容器辅助底",
      roleEn: "Subtle Neutral Surface",
      cssVar: "--runway-surface",
      hex: "#F6F6F6",
      share: "4%"
    },
    {
      roleZh: "电影画幅暗石板底",
      roleEn: "Cinema Slate Frame",
      cssVar: "--runway-slate",
      hex: "#222831",
      share: "1.1%"
    },
    {
      roleZh: "主标题纯黑曜石字",
      roleEn: "Primary Obsidian Ink",
      cssVar: "--runway-ink",
      hex: "#0C0C0C",
      share: "0.5%"
    },
    {
      roleZh: "胶囊主按钮纯黑底",
      roleEn: "Primary Black Pill CTA",
      cssVar: "--runway-cta",
      hex: "#0A0A0A",
      share: "0.5%"
    },
    {
      roleZh: "正文苔藓中性灰",
      roleEn: "Muted Neutral Gray",
      cssVar: "--runway-muted",
      hex: "#535953",
      share: "0.5%"
    },
    {
      roleZh: "1px 细灰描边线",
      roleEn: "Hairline Neutral Border",
      cssVar: "--runway-border",
      hex: "#E4E5E6",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "abcNormal",
      freeAlternative: "Inter",
      size: "47.52px",
      weight: "400",
      lineHeight: "48.95px (1.03)",
      tracking: "-2.14px (-0.045em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 400; line-height: 1.03; letter-spacing: -0.045em; color: #0C0C0C;"
    },
    {
      level: "H2 Section",
      detectedFamily: "abcNormal",
      freeAlternative: "Inter",
      size: "38.88px",
      weight: "400",
      lineHeight: "43.55px (1.12)",
      tracking: "-1.75px (-0.045em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 39px; font-weight: 400; line-height: 1.12; letter-spacing: -0.045em; color: #0C0C0C;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "abcNormal",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #0C0C0C;"
    },
    {
      level: "Body & Meta",
      detectedFamily: "abcNormal",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20.3px (1.45)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.45; font-variant-numeric: tabular-nums; color: #535953;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "超紧凑黑底全胶囊主按钮",
      targetEn: "Compact Black Pill CTA",
      radius: "9999px",
      border: "1px solid rgba(0, 0, 0, 0)",
      shadow: "none",
      extra: "height: 29px · padding: 0 12px · bg: #0A0A0A",
      cssSnippet:
        "height: 29px; padding: 0 12px; border-radius: 9999px; background: #0A0A0A; color: #FFFFFF; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "画廊细线产品与定价卡",
      targetEn: "Gallery Hairline Card",
      radius: "8px",
      border: "1px solid #E4E5E6",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E4E5E6; border-radius: 8px;"
    },
    {
      targetZh: "电影宽屏影像展示窗",
      targetEn: "Widescreen Cinema Media Stage",
      radius: "12px",
      border: "1px solid #171D26",
      shadow: "none",
      extra: "background: #222831 · edge-to-edge frame",
      cssSnippet:
        "background: #222831; border: 1px solid #171D26; border-radius: 12px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑全胶囊主行动按钮（Get started）",
      targetEn: "Primary Obsidian Pill CTA",
      restBg: "#0A0A0A",
      restBorder: "#0A0A0A",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".runway-cta { background: #0A0A0A; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.runway-cta:hover { background: #262626; }"
    },
    {
      targetZh: "白底细框次级按钮（Contact sales）",
      targetEn: "Gallery Hairline Secondary Pill",
      restBg: "#FFFFFF",
      restBorder: "#E4E5E6",
      restColor: "#0C0C0C",
      hoverBg: "#F6F6F6",
      hoverBorder: "#CFCFD2",
      hoverColor: "#0C0C0C",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".runway-ghost { background: #FFFFFF; border: 1px solid #E4E5E6; color: #0C0C0C; border-radius: 9999px; transition: all 150ms ease; }\n.runway-ghost:hover { background: #F6F6F6; border-color: #CFCFD2; }"
    }
  ]
};
