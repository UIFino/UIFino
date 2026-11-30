import type { CatalogScrapedData } from "@/core/design-md";

export const renderScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://render.com/",
      desktopImg: "/catalog/render/pages/home-desktop.jpg",
      mobileImg: "/catalog/render/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "硬朗直角吸顶导航栏",
          nameEn: "Sharp Rectangular Sticky Navbar",
          layoutZh: "通告条 + 三段直角顶栏",
          layoutEn: "Banner + Sharp 3-Zone Bar",
          noteZh: "高度 94px（含淡紫通告条与 60px 纯白主导航），右侧 Sign in 线框键与 Get started 实心黑键均采用 2px 锐利直角。",
          noteEn: "94px height combined announcement and crisp 60px white navbar featuring sharp 2px-radius #0D0D0D rectangular CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.14 },
            mobile: { topPct: 0, heightPct: 0.61 }
          }
        },
        {
          index: "02",
          nameZh: "方格底纹大字首屏与云拓扑舞台",
          nameEn: "Graph-Grid Hero & Service Topology Stage",
          layoutZh: "左对齐 80px 标题 + 紫雾拓扑图",
          layoutEn: "80px Hero + Topology Stage",
          noteZh: "80px PP Neue Montreal 紧字距大标题配极淡方格坐标纸底纹，下方大画幅紫蓝弥散框内嵌 3×3 服务节点拓扑与实时部署终端。",
          noteEn: "80px tight-tracked PP Neue Montreal headline over a subtle architectural grid above a violet-tinted 3x3 live service topology and deploy terminal.",
          bounds: {
            desktop: { topPct: 1.14, heightPct: 24.86 },
            mobile: { topPct: 0.61, heightPct: 23.39 }
          }
        },
        {
          index: "03",
          nameZh: "全栈部署工作流与紫黑撞色能力区",
          nameEn: "Zero-Config Deploy Flows & High-Contrast Band",
          layoutZh: "直角网格分栏 + 深色对比带",
          layoutEn: "Sharp Grid + Dark Contrast Band",
          noteZh: "纯白直角网格与高对比暗黑/电光紫（#6C35F5）区块交替切分，突出构建预览、自动扩容与私有网络能力。",
          noteEn: "Crisp white hairline grid alternating with high-contrast obsidian and #6C35F5 electric-violet feature sections.",
          bounds: {
            desktop: { topPct: 26, heightPct: 36 },
            mobile: { topPct: 24, heightPct: 36 }
          }
        },
        {
          index: "04",
          nameZh: "客户规模背书与开发者案例卡",
          nameEn: "8M+ Developer Proof & Case Grid",
          layoutZh: "标志墙 + 直角案例卡",
          layoutEn: "Logo Strip + Case Cards",
          noteZh: "800 万开发者标志墙配等宽数据指标与客户引述卡片。",
          noteEn: "Customer logo wall paired with monospace scale metrics and crisp architectural testimonial cards.",
          bounds: {
            desktop: { topPct: 62, heightPct: 28.33 },
            mobile: { topPct: 60, heightPct: 26.94 }
          }
        },
        {
          index: "05",
          nameZh: "极简建筑多栏页脚",
          nameEn: "Architectural Multi-Column Footer",
          layoutZh: "细线网格 + 多栏目录",
          layoutEn: "Hairline Grid Footer",
          noteZh: "1px #E3E3E3 建筑网格线规整排布产品、文档与企业合规链接。",
          noteEn: "1px #E3E3E3 structural grid organizing product, docs, and compliance sitemap columns.",
          bounds: {
            desktop: { topPct: 90.33, heightPct: 9.67 },
            mobile: { topPct: 86.94, heightPct: 13.06 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://render.com/pricing",
      desktopImg: "/catalog/render/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/render/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "硬朗直角吸顶导航栏",
          nameEn: "Sharp Rectangular Sticky Navbar",
          layoutZh: "通告条 + 三段直角顶栏",
          layoutEn: "Banner + Sharp Bar",
          noteZh: "高度 95px，保持与首页一致的锐利 2px 直角顶栏与注册按钮。",
          noteEn: "95px height sharp rectangular header matching the homepage.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.56 },
            mobile: { topPct: 0, heightPct: 0.41 }
          }
        },
        {
          index: "02",
          nameZh: "可预测套餐卡与按需资源表",
          nameEn: "Predictable Workspace Plans & Compute Tables",
          layoutZh: "4 列直角卡 + 分组资源明细表",
          layoutEn: "4-Col Cards + Resource Tables",
          noteZh: "Hobby / Professional / Organization / Enterprise 四档直角卡片下方展开 Web Services、Postgres、Key Value 完整规格与月价表。",
          noteEn: "4 sharp-corner workspace tiers above comprehensive compute, Postgres, and Key Value instance rate tables.",
          bounds: {
            desktop: { topPct: 0.56, heightPct: 94.7 },
            mobile: { topPct: 0.41, heightPct: 90.68 }
          }
        },
        {
          index: "03",
          nameZh: "极简建筑多栏页脚",
          nameEn: "Architectural Footer",
          layoutZh: "多栏网格",
          layoutEn: "Multi-Col Grid",
          noteZh: "与全站一致的细线网格页脚。",
          noteEn: "Consistent 1px hairline sitemap footer.",
          bounds: {
            desktop: { topPct: 95.26, heightPct: 4.74 },
            mobile: { topPct: 91.09, heightPct: 8.91 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://render.com/changelog",
      desktopImg: "/catalog/render/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/render/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "硬朗直角吸顶导航栏",
          nameEn: "Sharp Rectangular Sticky Navbar",
          layoutZh: "通告条 + 三段直角顶栏",
          layoutEn: "Banner + Sharp Bar",
          noteZh: "高度 95px，与全站保持统一顶栏规格。",
          noteEn: "95px height consistent global navbar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.86 },
            mobile: { topPct: 0, heightPct: 0.59 }
          }
        },
        {
          index: "02",
          nameZh: "双栏日期轴更新流",
          nameEn: "2-Column Release Timeline",
          layoutZh: "左日期标签 + 右直角内容卡",
          layoutEn: "Date Rail + Content Stream",
          noteZh: "等宽发布日期与分类标签对齐左侧，右侧呈现功能更新配图与代码片段。",
          noteEn: "Monospace release timestamps paired with crisp screenshots and code updates on the right.",
          bounds: {
            desktop: { topPct: 0.86, heightPct: 91.96 },
            mobile: { topPct: 0.59, heightPct: 86.64 }
          }
        },
        {
          index: "03",
          nameZh: "极简建筑多栏页脚",
          nameEn: "Architectural Footer",
          layoutZh: "多栏网格",
          layoutEn: "Multi-Col Grid",
          noteZh: "细线收束全站站点地图。",
          noteEn: "Hairline architectural sitemap footer.",
          bounds: {
            desktop: { topPct: 92.82, heightPct: 7.18 },
            mobile: { topPct: 87.23, heightPct: 12.77 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://render.com/customers",
      desktopImg: "/catalog/render/pages/docs-desktop.jpg",
      mobileImg: "/catalog/render/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "硬朗直角吸顶导航栏",
          nameEn: "Sharp Rectangular Sticky Navbar",
          layoutZh: "通告条 + 三段直角顶栏",
          layoutEn: "Banner + Sharp Bar",
          noteZh: "高度 95px，延续纯白直角网格导航。",
          noteEn: "95px height sharp white header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.71 },
            mobile: { topPct: 0, heightPct: 1.1 }
          }
        },
        {
          index: "02",
          nameZh: "客户故事大字首屏与案例矩阵",
          nameEn: "Customer Stories Grid",
          layoutZh: "多列直角案例网格",
          layoutEn: "Sharp Case Study Grid",
          noteZh: "用 1px #E3E3E3 边线切分客户Logo、迁移收益数字与深度访谈入口。",
          noteEn: "1px #E3E3E3 bordered grid showcasing customer logos, latency/cost wins, and full story links.",
          bounds: {
            desktop: { topPct: 2.71, heightPct: 74.54 },
            mobile: { topPct: 1.1, heightPct: 75.12 }
          }
        },
        {
          index: "03",
          nameZh: "极简建筑多栏页脚",
          nameEn: "Architectural Footer",
          layoutZh: "多栏网格",
          layoutEn: "Multi-Col Grid",
          noteZh: "标准建筑网格页脚收尾。",
          noteEn: "Standard architectural grid footer.",
          bounds: {
            desktop: { topPct: 77.25, heightPct: 22.75 },
            mobile: { topPct: 76.22, heightPct: 23.78 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "render-sec-01",
      index: "01",
      nameZh: "直角通告与吸顶顶栏",
      nameEn: "Announcement & Sharp Header",
      selector: "<header>",
      bbox: "1440 × 94px (y: 0px)",
      img: "/catalog/render/sections/01-header.jpg",
      noteZh: "实测高 94px，顶部淡紫 #EFEFFF 通告条承接 60px 纯白导航，按钮统一 2px 锐利微圆角。",
      noteEn: "Measured 94px combined #EFEFFF announcement strip and 60px white navbar with crisp 2px-radius buttons."
    },
    {
      id: "render-sec-02",
      index: "02",
      nameZh: "方格底纹首屏与紫雾拓扑舞台",
      nameEn: "Grid Hero & Violet Service Topology",
      selector: "<div>",
      bbox: "1440 × 840px (y: 94px)",
      img: "/catalog/render/sections/02-div.jpg",
      noteZh: "80px PP Neue Montreal 大标题配坐标网格底纹，下方紫蓝颗粒渐层面板呈现微服务拓扑连线与部署终端。",
      noteEn: "80px PP Neue Montreal headline over graph paper leading into a grainy violet-blue topology diagram and deploy log terminal."
    },
    {
      id: "render-sec-03",
      index: "03",
      nameZh: "建筑细线网格页脚",
      nameEn: "Architectural Hairline Footer",
      selector: "<footer>",
      bbox: "1440 × 797px (y: 7444px)",
      img: "/catalog/render/sections/03-footer.jpg",
      noteZh: "高密度规整多栏站点地图，延续全站 1px #E3E3E3 直角网格体系。",
      noteEn: "Structured multi-column sitemap adhering to the site's 1px #E3E3E3 sharp-grid system."
    }
  ],
  measuredColors: [
    { roleZh: "纯净画布白底", roleEn: "Pure White Canvas", cssVar: "--brand-canvas", hex: "#FFFFFF", share: "94.6%" },
    { roleZh: "浅灰次级表面", roleEn: "Light Gray Surface", cssVar: "--brand-surface", hex: "#F5F5F5", share: "3.7%" },
    { roleZh: "炭黑对比区块", roleEn: "Obsidian Contrast Band", cssVar: "--brand-dark", hex: "#141414", share: "1.1%" },
    { roleZh: "淡紫通告底色", roleEn: "Soft Violet Banner", cssVar: "--brand-tint", hex: "#EFEFFF", share: "0.5%" },
    { roleZh: "纯黑文字与主按钮", roleEn: "Primary Ink & CTA", cssVar: "--brand-ink", hex: "#0D0D0D", share: "0.5%" },
    { roleZh: "说明文字中灰", roleEn: "Secondary Copy Gray", cssVar: "--brand-muted", hex: "#6B6B6B", share: "0.5%" },
    { roleZh: "1px 建筑细边框", roleEn: "Architectural Border", cssVar: "--brand-border", hex: "#E3E3E3", share: "0.5%" },
    { roleZh: "电光紫品牌焦点", roleEn: "Electric Violet Accent", cssVar: "--brand-accent", hex: "#6C35F5", share: "0.5%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "PPNeueMontreal",
      freeAlternative: "DM Sans / Geist",
      size: "80px",
      weight: "500",
      lineHeight: "80px (1.00)",
      tracking: "-2.4px (-0.03em)",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 80px; font-weight: 500; line-height: 1; letter-spacing: -0.03em; color: #0D0D0D;"
    },
    {
      level: "H2 Section",
      detectedFamily: "PPNeueMontreal",
      freeAlternative: "DM Sans / Geist",
      size: "64px",
      weight: "500",
      lineHeight: "68px (1.06)",
      tracking: "-1.92px (-0.03em)",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 500; line-height: 1.06; letter-spacing: -0.03em; color: #0D0D0D;"
    },
    {
      level: "Body Copy",
      detectedFamily: "PPNeueMontreal",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #4D4D4D;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "PPNeueMontrealMono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; line-height: 18px; color: #4D4D4D;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "2px 锐利直角黑主按钮（Get started / Start for free）",
      targetEn: "Sharp 2px-Radius Primary Button",
      radius: "2px",
      border: "1px solid #0D0D0D",
      shadow: "none",
      extra: "height: 36px · padding: 0 14px",
      cssSnippet: "height: 36px; padding: 0 14px; border-radius: 2px; background: #0D0D0D; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "白底黑框次级直角按钮（Sign in / Talk to sales）",
      targetEn: "Sharp Outline Secondary Button",
      radius: "2px",
      border: "1px solid #0D0D0D",
      shadow: "none",
      extra: "height: 36px · background: #FFFFFF",
      cssSnippet: "height: 36px; padding: 0 14px; border-radius: 2px; background: #FFFFFF; color: #0D0D0D; border: 1px solid #0D0D0D; font-size: 14px;"
    },
    {
      targetZh: "架构拓扑节点白卡",
      targetEn: "Topology Service Node Card",
      radius: "6px",
      border: "1px solid #E3E3E3",
      shadow: "0 8px 24px rgba(13, 13, 13, 0.08)",
      extra: "active border: 1px solid #6C35F5",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E3E3E3; border-radius: 6px; box-shadow: 0 8px 24px rgba(13, 13, 13, 0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "实心黑直角主按钮（Get started）",
      targetEn: "Solid Black Sharp CTA",
      restBg: "#0D0D0D",
      restBorder: "#0D0D0D",
      restColor: "#FFFFFF",
      hoverBg: "#581CCB",
      hoverBorder: "#581CCB",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".render-cta { background: #0D0D0D; color: #FFFFFF; border-radius: 2px; transition: background-color 150ms cubic-bezier(0.4,0,0.2,1); }\n.render-cta:hover { background: #581CCB; }"
    },
    {
      targetZh: "白底黑线框次按钮（Talk to sales）",
      targetEn: "Sharp Outline Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#0D0D0D",
      restColor: "#0D0D0D",
      hoverBg: "#EFEFFF",
      hoverBorder: "#581CCB",
      hoverColor: "#581CCB",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".render-sec { background: #FFFFFF; border: 1px solid #0D0D0D; color: #0D0D0D; border-radius: 2px; transition: all 150ms ease; }\n.render-sec:hover { background: #EFEFFF; border-color: #581CCB; color: #581CCB; }"
    },
    {
      targetZh: "顶部电光紫链接（See customer stories）",
      targetEn: "Violet Inline Link",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#581CCB",
      hoverBg: "#EFEFFF",
      hoverBorder: "#6C35F5",
      hoverColor: "#6C35F5",
      transition: "150ms ease",
      cssSnippet: ".render-link { color: #581CCB; transition: color 150ms ease; }\n.render-link:hover { color: #6C35F5; }"
    }
  ]
};
