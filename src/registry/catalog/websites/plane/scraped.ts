import type { CatalogScrapedData } from "@/core/design-md";

export const planeScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1344px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://plane.so/",
      desktopImg: "/catalog/plane/pages/home-desktop.jpg",
      mobileImg: "/catalog/plane/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白吸顶导航栏",
          nameEn: "Minimal White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 58px（移动端 66px），左侧几何折叠翼 Plane 标志，右侧 #090B0C 黑色 8px 圆角启动按钮。",
          noteEn: "58px desktop / 66px mobile crisp white bar pairing the geometric Plane mark with a #090B0C CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.48 },
            mobile: { topPct: 0, heightPct: 0.4 }
          }
        },
        {
          index: "02",
          nameZh: "暖沙金框工作台首屏",
          nameEn: "Sand-Framed Product Hero",
          layoutZh: "居中大屏框",
          layoutEn: "Centered Frame",
          noteZh: "58px 紧字距标题居中置于亮白画布，下方以暖沙米色（#E7E1D4）画框托起项目看板界面。",
          noteEn: "58px tight display headline framing an interactive workspace screenshot mounted on #E7E1D4 warm sand.",
          bounds: {
            desktop: { topPct: 0.48, heightPct: 16.02 },
            mobile: { topPct: 0.4, heightPct: 11.6 }
          }
        },
        {
          index: "03",
          nameZh: "暗炭灰 AI 上下文舞台",
          nameEn: "Dark AI Context Stage",
          layoutZh: "深底分栏屏",
          layoutEn: "Dark AI Band",
          noteZh: "切换至 #0E0F10 深炭底板展示 Plane AI 跨项目问答与自动化工作流。",
          noteEn: "Flips to #0E0F10 obsidian charcoal showcasing workspace-aware AI answers and agents.",
          bounds: {
            desktop: { topPct: 16.5, heightPct: 14.0 },
            mobile: { topPct: 12.0, heightPct: 13.5 }
          }
        },
        {
          index: "04",
          nameZh: "双模交替核心特性章",
          nameEn: "Projects, Wiki & Intake",
          layoutZh: "亮暗交替流",
          layoutEn: "Light/Dark Mix",
          noteZh: "在 #FAFAFA 与 #0E0F10 间节奏交替呈现循环冲刺、Wiki 文档库与收件箱分流视图。",
          noteEn: "Alternates #FAFAFA light and #0E0F10 dark bands across sprints, Wiki knowledge, and intake workflows.",
          bounds: {
            desktop: { topPct: 30.5, heightPct: 30.0 },
            mobile: { topPct: 25.5, heightPct: 33.5 }
          }
        },
        {
          index: "05",
          nameZh: "企业级安全与私有部署",
          nameEn: "Security & Self-Hosted",
          layoutZh: "网格卡片阵",
          layoutEn: "Security Grid",
          noteZh: "深灰细线卡片完整覆盖 SSO、审计日志、私有化与隔离部署选项。",
          noteEn: "Hairline-bordered dark cards covering SSO, RBAC, self-hosted, and air-gapped deployment.",
          bounds: {
            desktop: { topPct: 60.5, heightPct: 24.5 },
            mobile: { topPct: 59.0, heightPct: 26.0 }
          }
        },
        {
          index: "06",
          nameZh: "巨幅字标暗黑页脚",
          nameEn: "Closing CTA & Wordmark",
          layoutZh: "水印暗底栏",
          layoutEn: "Wordmark Footer",
          noteZh: "深炭黑多栏站点目录底部托起极具视觉张力的超大号 Plane 暗纹字标。",
          noteEn: "Dark multi-column directory grounded by an oversized subtle Plane watermark wordmark.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 85.0, heightPct: 15.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://plane.so/pricing",
      desktopImg: "/catalog/plane/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/plane/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白吸顶导航栏",
          nameEn: "Minimal White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与首页一致的 58px / 66px 轻量纯白导航栏。",
          noteEn: "Consistent 58px / 66px crisp white navigation shared with the homepage.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.49 },
            mobile: { topPct: 0, heightPct: 0.43 }
          }
        },
        {
          index: "02",
          nameZh: "云端与私有套餐卡片",
          nameEn: "Plan Cards & Toggles",
          layoutZh: "四列定价卡",
          layoutEn: "4-Col Pricing",
          noteZh: "清晰对比 Free、Pro、Business、Enterprise 四档套餐与年付月付切换。",
          noteEn: "Clean hairline cards comparing Free, Pro, Business, and Enterprise tiers.",
          bounds: {
            desktop: { topPct: 0.49, heightPct: 18.51 },
            mobile: { topPct: 0.43, heightPct: 19.57 }
          }
        },
        {
          index: "03",
          nameZh: "全量功能细线对比表",
          nameEn: "Feature Comparison Matrix",
          layoutZh: "长条明细表",
          layoutEn: "Feature Table",
          noteZh: "规整的 #E4E6E7 细线分隔行逐项列出项目、Wiki、权限与安全能力。",
          noteEn: "Structured #E4E6E7 hairline table comparing projects, Wiki, permissions, and compliance.",
          bounds: {
            desktop: { topPct: 19.0, heightPct: 58.0 },
            mobile: { topPct: 20.0, heightPct: 62.0 }
          }
        },
        {
          index: "04",
          nameZh: "企业信任、问答与页脚",
          nameEn: "Trust, FAQ & Dark Footer",
          layoutZh: "问答加底栏",
          layoutEn: "FAQ + Footer",
          noteZh: "简洁常见问题手风琴后接与首页统一的超大字标暗黑页脚。",
          noteEn: "Clean FAQ block flowing seamlessly into the dark watermark footer.",
          bounds: {
            desktop: { topPct: 77.0, heightPct: 23.0 },
            mobile: { topPct: 82.0, heightPct: 18.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "plane-sec-01",
      index: "01",
      nameZh: "纯白极简吸顶导航栏",
      nameEn: "Minimal White Header",
      selector: "<header>",
      bbox: "1440 × 58px (y: 0px)",
      img: "/catalog/plane/sections/01-header.webp",
      noteZh: "58px 极简纯白顶栏配 1px #E4E6E7 细底边与 8px 圆角深黑按钮。",
      noteEn: "58px white header ruled by a 1px #E4E6E7 border and 8px #090B0C action button."
    },
    {
      id: "plane-sec-02",
      index: "02",
      nameZh: "暖沙画框工作台首屏",
      nameEn: "Sand-Framed Hero Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 58px)",
      img: "/catalog/plane/sections/02-div.webp",
      noteZh: "以温润暖沙底 #E7E1D4 包裹冷峻项目管理界面，兼顾克制与温度。",
      noteEn: "Warm #E7E1D4 sand mat framing a crisp product UI shot on bright white."
    },
    {
      id: "plane-sec-03",
      index: "03",
      nameZh: "暗炭灰 AI 协作上下文",
      nameEn: "Dark AI Context Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1975px)",
      img: "/catalog/plane/sections/03-ai.webp",
      noteZh: "大面积 #0E0F10 深炭画布搭配细线分栏展示 AI 上下文理解能力。",
      noteEn: "Rich #0E0F10 dark surface illustrating workspace-grounded AI workflows."
    },
    {
      id: "plane-sec-04",
      index: "04",
      nameZh: "项目管理与知识库双模",
      nameEn: "Projects & Wiki Modules",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3652px)",
      img: "/catalog/plane/sections/04-features.webp",
      noteZh: "极简亮灰 #FAFAFA 模块配合真实任务列表与多视图界面。",
      noteEn: "Quiet #FAFAFA modules pairing multi-view trackers with Wiki documentation."
    },
    {
      id: "plane-sec-05",
      index: "05",
      nameZh: "企业级安全与扩展生态",
      nameEn: "Enterprise Security Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7244px)",
      img: "/catalog/plane/sections/05-security.webp",
      noteZh: "暗色线框矩阵直观呈现私有化、隔离网与合规认证能力。",
      noteEn: "Dark hairline grid detailing enterprise security, RBAC, and air-gapped hosting."
    },
    {
      id: "plane-sec-06",
      index: "06",
      nameZh: "超大暗纹字标页脚",
      nameEn: "Oversized Wordmark Footer",
      selector: "<footer>",
      bbox: "1440 × 1100px (y: 10875px)",
      img: "/catalog/plane/sections/06-footer.webp",
      noteZh: "深炭黑多栏站点导航下方以巨幅暗色 Plane 字标收尾。",
      noteEn: "Deep charcoal sitemap anchored by an architectural oversized Plane wordmark."
    }
  ],
  measuredColors: [
    {
      roleZh: "深炭黑主体章节画布",
      roleEn: "Obsidian Charcoal Band",
      cssVar: "--brand-charcoal",
      hex: "#0E0F10",
      share: "55.7%"
    },
    {
      roleZh: "极浅灰亮色章节画布",
      roleEn: "Soft Off-White Band",
      cssVar: "--brand-canvas",
      hex: "#FAFAFA",
      share: "19.2%"
    },
    {
      roleZh: "暗色卡片抬升容器底",
      roleEn: "Dark Elevated Surface",
      cssVar: "--brand-dark-surface",
      hex: "#181A1B",
      share: "5.7%"
    },
    {
      roleZh: "暖沙米色首屏画框底",
      roleEn: "Warm Sand Hero Mat",
      cssVar: "--brand-sand",
      hex: "#E7E1D4",
      share: "5.7%"
    },
    {
      roleZh: "浅灰辅助功能卡底色",
      roleEn: "Muted Light Surface",
      cssVar: "--brand-surface",
      hex: "#F2F2F3",
      share: "4.8%"
    },
    {
      roleZh: "纯白吸顶栏与表格底",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-white",
      hex: "#FFFFFF",
      share: "3.7%"
    },
    {
      roleZh: "石墨黑主标题与按钮",
      roleEn: "Graphite Primary Ink",
      cssVar: "--brand-ink",
      hex: "#1D1F20",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "satoshiUpright",
      freeAlternative: "Plus Jakarta Sans",
      size: "58px",
      weight: "500",
      lineHeight: "64px (1.10)",
      tracking: "-0.03em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 58px; font-weight: 500; line-height: 1.1; letter-spacing: -0.03em; color: #1D1F20;"
    },
    {
      level: "H2 Section",
      detectedFamily: "satoshiUpright",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "500",
      lineHeight: "51px (1.15)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 500; line-height: 1.15; letter-spacing: -0.025em; color: #E4E6E7;"
    },
    {
      level: "Body Copy",
      detectedFamily: "interUpright",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; line-height: 1.5; color: #4E5355;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; color: #959A9D;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑 8px 圆角主按钮",
      targetEn: "Ink Black 8px Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 33px · padding: 0 12px",
      cssSnippet: "height: 33px; padding: 0 12px; border-radius: 8px; background: #090B0C; color: #FFFFFF; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "暖沙边框产品展示容器",
      targetEn: "Warm Sand Screenshot Mat",
      radius: "12px",
      border: "1px solid #E4E6E7",
      shadow: "none",
      extra: "background: #E7E1D4",
      cssSnippet: "background: #E7E1D4; border: 1px solid #E4E6E7; border-radius: 12px; padding: 24px;"
    },
    {
      targetZh: "暗炭细线能力卡片容器",
      targetEn: "Dark Hairline Feature Card",
      radius: "10px",
      border: "1px solid #2C2E30",
      shadow: "none",
      extra: "background: #181A1B",
      cssSnippet: "background: #181A1B; border: 1px solid #2C2E30; border-radius: 10px; color: #E4E6E7;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑主要行动按钮",
      targetEn: "Ink Black Primary Action",
      restBg: "#090B0C",
      restBorder: "#090B0C",
      restColor: "#FFFFFF",
      hoverBg: "#222425",
      hoverBorder: "#222425",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet: ".plane-cta { background: #090B0C; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.plane-cta:hover { background: #222425; }"
    },
    {
      targetZh: "亮灰细线次级操作按钮",
      targetEn: "Hairline Light Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#E4E6E7",
      restColor: "#1D1F20",
      hoverBg: "#F2F2F3",
      hoverBorder: "#CACDCE",
      hoverColor: "#090B0C",
      transition: "150ms cubic-bezier(0, 0, 0.2, 1)",
      cssSnippet: ".plane-ghost { background: #FFFFFF; border: 1px solid #E4E6E7; color: #1D1F20; border-radius: 8px; transition: all 150ms ease; }\n.plane-ghost:hover { background: #F2F2F3; border-color: #CACDCE; }"
    }
  ]
};
