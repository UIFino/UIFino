import type { CatalogScrapedData } from "@/core/design-md";

export const spaceliftScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1133px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://spacelift.io/",
      desktopImg: "/catalog/spacelift/pages/home-desktop.jpg",
      mobileImg: "/catalog/spacelift/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深紫黑吸顶导航栏",
          nameEn: "Dark Slate Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 120px（移动端 133px，含顶部公告条），左侧青紫行星标 Spacelift，右侧 #7C47FC 电紫预约按钮。",
          noteEn: "120px desktop / 133px mobile header with the saturn-ring Spacelift mark and #7C47FC Book a demo button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.34 },
            mobile: { topPct: 0, heightPct: 0.88 }
          }
        },
        {
          index: "02",
          nameZh: "深空首屏与编排工作流",
          nameEn: "Dark Hero & Orchestration",
          layoutZh: "左文右光效",
          layoutEn: "Hero + Graphic",
          noteZh: "62px 粗体标题配深石板紫（#171721）画布与青紫轨道球图形，突出 Terraform/OpenTofu 编排速度。",
          noteEn: "62px bold headline on #171721 dark slate accented by a cyan-violet orbit graphic and logo strip.",
          bounds: {
            desktop: { topPct: 1.34, heightPct: 21.1 },
            mobile: { topPct: 0.88, heightPct: 15.63 }
          }
        },
        {
          index: "03",
          nameZh: "策略护栏与治理演示",
          nameEn: "Guardrails & Governance Grid",
          layoutZh: "暗白交替流",
          layoutEn: "Dark/Light Mix",
          noteZh: "由暗黑过渡至纯白模块，依次展示 OPA 策略护栏、漂移检测与基础设施自助服务。",
          noteEn: "Transitions from dark slate into crisp white cards detailing policy guardrails and drift detection.",
          bounds: {
            desktop: { topPct: 22.44, heightPct: 25.85 },
            mobile: { topPct: 16.51, heightPct: 19.59 }
          }
        },
        {
          index: "04",
          nameZh: "传统流水线痛点对比",
          nameEn: "CI/CD Contrast & Self-Service",
          layoutZh: "双列对比卡",
          layoutEn: "2-Col Contrast",
          noteZh: "极简浅底细框清晰拆解通用 CI/CD 与专业 IaC 编排控制平面的本质差异。",
          noteEn: "Hairline-bordered cards contrasting legacy CI/CD scripts against dedicated IaC orchestration.",
          bounds: {
            desktop: { topPct: 48.29, heightPct: 7.84 },
            mobile: { topPct: 36.1, heightPct: 9.7 }
          }
        },
        {
          index: "05",
          nameZh: "规模治理与生态集成环",
          nameEn: "Governance & Tooling Ecosystem",
          layoutZh: "图谱加证言",
          layoutEn: "Graph + Quotes",
          noteZh: "重新切回深紫黑模块呈现多工具编排生态图谱与企业级安全认证。",
          noteEn: "Returns to dark slate framing Terraform, OpenTofu, Ansible, and Pulumi integration orbits.",
          bounds: {
            desktop: { topPct: 56.13, heightPct: 25.48 },
            mobile: { topPct: 45.8, heightPct: 32.2 }
          }
        },
        {
          index: "06",
          nameZh: "AI 时代行动条与暗黑页脚",
          nameEn: "Closing CTA & Dark Footer",
          layoutZh: "横幅加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "以简洁白底行动区过渡至标准多栏深黑站点目录。",
          noteEn: "Clean closing conversion banner flowing into the dark multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 81.61, heightPct: 18.39 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://spacelift.io/pricing",
      desktopImg: "/catalog/spacelift/pages/pricing-desktop.webp",
      mobileImg: "/catalog/spacelift/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深紫黑吸顶导航栏",
          nameEn: "Dark Slate Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 120px（移动端 133px，含公告条），延续全站深色导航体验。",
          noteEn: "Consistent dark header navigation across pricing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.79 },
            mobile: { topPct: 0, heightPct: 2.18 }
          }
        },
        {
          index: "02",
          nameZh: "四档紫框套餐价格卡",
          nameEn: "4-Tier Violet Pricing Cards",
          layoutZh: "四列套餐卡",
          layoutEn: "4-Col Tiers",
          noteZh: "Free、Starter、Business、Enterprise 四列白底高对比卡片配合 #7C47FC 电紫主推按钮。",
          noteEn: "4 crisp white tier cards (Free, Starter, Business, Enterprise) highlighted by #7C47FC buttons.",
          bounds: {
            desktop: { topPct: 2.79, heightPct: 37.21 },
            mobile: { topPct: 2.18, heightPct: 35.82 }
          }
        },
        {
          index: "03",
          nameZh: "深底常见问题手风琴区",
          nameEn: "Dark FAQ Accordion Band",
          layoutZh: "单列折叠表",
          layoutEn: "FAQ Accordion",
          noteZh: "暗紫黑底板配细线分割呈现计费、并发 Worker 与合规问答。",
          noteEn: "Dark slate accordion covering concurrency limits, billing, and self-hosted workers.",
          bounds: {
            desktop: { topPct: 40.0, heightPct: 41.0 },
            mobile: { topPct: 38.0, heightPct: 32.0 }
          }
        },
        {
          index: "04",
          nameZh: "白底转化与深黑目录页脚",
          nameEn: "Closing Banner & Dark Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Dark Footer",
          noteZh: "与首页保持一致的规整多栏目录收尾。",
          noteEn: "Consistent dark multi-column footer closing the pricing view.",
          bounds: {
            desktop: { topPct: 81.0, heightPct: 19.0 },
            mobile: { topPct: 70.0, heightPct: 30.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "spacelift-sec-01",
      index: "01",
      nameZh: "深紫黑公告与吸顶顶栏",
      nameEn: "Dark Slate Global Header",
      selector: "<header>",
      bbox: "1440 × 120px (y: 0px)",
      img: "/catalog/spacelift/sections/01-header.webp",
      noteZh: "#1A1A25 深紫黑顶栏搭配青紫渐变行星徽标与 6px 圆角 #7C47FC 主按钮。",
      noteEn: "#1A1A25 header anchoring the cyan-violet saturn mark and 6px-radius #7C47FC button."
    },
    {
      id: "spacelift-sec-02",
      index: "02",
      nameZh: "基础设施极速编排首屏",
      nameEn: "IaC Orchestration Hero",
      selector: "<article>",
      bbox: "1440 × 840px (y: 120px)",
      img: "/catalog/spacelift/sections/02-article.webp",
      noteZh: "62px 粗体白字标题与青紫行星轨道图形成强品牌识别。",
      noteEn: "62px extra-bold white headline balanced beside a glowing cyan-violet orbit graphic."
    },
    {
      id: "spacelift-sec-03",
      index: "03",
      nameZh: "策略护栏与自动化工作流",
      nameEn: "Guardrails & Workflow Stage",
      selector: "<article>",
      bbox: "1440 × 840px (y: 2009px)",
      img: "/catalog/spacelift/sections/03-article.webp",
      noteZh: "清晰呈现部署后自动化、状态锁与合规策略校验。",
      noteEn: "Highlights post-deployment automation, drift detection, and policy-as-code checks."
    },
    {
      id: "spacelift-sec-04",
      index: "04",
      nameZh: "传统流水线对比白底双卡",
      nameEn: "CI/CD Contrast White Cards",
      selector: "<article>",
      bbox: "1440 × 702px (y: 4324px)",
      img: "/catalog/spacelift/sections/04-article.webp",
      noteZh: "切入明亮白底 #FFFFFF 与 #E8E9ED 细线卡增强技术论据可读性。",
      noteEn: "High-clarity #FFFFFF cards ruled by #E8E9ED hairlines contrasting CI/CD limitations."
    },
    {
      id: "spacelift-sec-05",
      index: "05",
      nameZh: "规模化治理与生态拓扑",
      nameEn: "Scale Governance & Orbit",
      selector: "<article>",
      bbox: "1440 × 840px (y: 5026px)",
      img: "/catalog/spacelift/sections/05-article.webp",
      noteZh: "集中呈现多云 Terraform / OpenTofu / Ansible 统一治理控制面。",
      noteEn: "Unified governance control plane across Terraform, OpenTofu, Ansible, and Pulumi."
    },
    {
      id: "spacelift-sec-06",
      index: "06",
      nameZh: "AI 研发节奏行动区",
      nameEn: "AI-Enhanced Dev Callout",
      selector: "<article>",
      bbox: "1440 × 840px (y: 7307px)",
      img: "/catalog/spacelift/sections/06-article.webp",
      noteZh: "清爽引导框衔接资源文章卡片与预约演示入口。",
      noteEn: "Crisp white closing section leading cleanly into resource highlights and demo actions."
    }
  ],
  measuredColors: [
    {
      roleZh: "明亮对比白底画布",
      roleEn: "Clean White Contrast Band",
      cssVar: "--brand-light-canvas",
      hex: "#FFFFFF",
      share: "35.7%"
    },
    {
      roleZh: "深紫黑主画布底色",
      roleEn: "Dark Slate Hero Canvas",
      cssVar: "--brand-canvas",
      hex: "#171721",
      share: "28.0%"
    },
    {
      roleZh: "标志性电光紫主色",
      roleEn: "Electric Violet Accent",
      cssVar: "--brand-accent",
      hex: "#7C47FC",
      share: "13.3%"
    },
    {
      roleZh: "纯黑页脚深层背景",
      roleEn: "Deep Black Footer",
      cssVar: "--brand-black",
      hex: "#000000",
      share: "9.5%"
    },
    {
      roleZh: "深紫灰顶栏面板底",
      roleEn: "Dark Header Surface",
      cssVar: "--brand-surface",
      hex: "#1A1A25",
      share: "9.3%"
    },
    {
      roleZh: "极浅淡紫分层卡片",
      roleEn: "Soft Lavender Tint",
      cssVar: "--brand-elevated",
      hex: "#F4F4F9",
      share: "2.9%"
    },
    {
      roleZh: "暗灰细线分割边框",
      roleEn: "Dark Hairline Border",
      cssVar: "--brand-border",
      hex: "#3E3E56",
      share: "0.7%"
    },
    {
      roleZh: "薄荷青星球渐变色",
      roleEn: "Mint Cyan Brand Accent",
      cssVar: "--brand-cyan",
      hex: "#82FFE8",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Nunito Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "62px",
      weight: "800",
      lineHeight: "80px (1.29)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 62px; font-weight: 800; line-height: 1.29; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Nunito Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "800",
      lineHeight: "44px (1.38)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 800; line-height: 1.38; color: #FFFFFF;"
    },
    {
      level: "Body & Eyebrow",
      detectedFamily: "Nunito Sans",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 500; line-height: 1.43; color: #D8D8E6;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "19px (1.46)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 19px; color: #82FFE8;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光紫圆角主行动按钮",
      targetEn: "Electric Violet Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · padding: 0 16px",
      cssSnippet: "height: 40px; padding: 0 16px; border-radius: 6px; background: #7C47FC; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "浅底对比说明卡片",
      targetEn: "Light Contrast Feature Card",
      radius: "8px",
      border: "1px solid #E8E9ED",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E8E9ED; border-radius: 8px;"
    },
    {
      targetZh: "暗紫黑控制台与问答块",
      targetEn: "Dark Slate Accordion Surface",
      radius: "8px",
      border: "1px solid #3E3E56",
      shadow: "none",
      extra: "background: #1A1A25",
      cssSnippet: "background: #1A1A25; border: 1px solid #3E3E56; border-radius: 8px; color: #D8D8E6;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫主行动按钮",
      targetEn: "Electric Violet Primary CTA",
      restBg: "#6B38EB",
      restBorder: "#6B38EB",
      restColor: "#FFFFFF",
      hoverBg: "#7C47FC",
      hoverBorder: "#7C47FC",
      hoverColor: "#FFFFFF",
      transition: "200ms ease-in-out",
      cssSnippet: ".sl-cta { background: #6B38EB; color: #FFFFFF; border-radius: 6px; transition: background-color 200ms ease-in-out; }\n.sl-cta:hover { background: #7C47FC; }"
    },
    {
      targetZh: "暗紫灰描边次级按钮",
      targetEn: "Dark Slate Outline Button",
      restBg: "#1A1A25",
      restBorder: "#3E3E56",
      restColor: "#FFFFFF",
      hoverBg: "#252536",
      hoverBorder: "#7C47FC",
      hoverColor: "#82FFE8",
      transition: "200ms ease-in-out",
      cssSnippet: ".sl-ghost { background: #1A1A25; border: 1px solid #3E3E56; color: #FFFFFF; border-radius: 6px; transition: all 200ms ease; }\n.sl-ghost:hover { border-color: #7C47FC; color: #82FFE8; }"
    }
  ]
};
