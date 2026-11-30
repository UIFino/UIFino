import type { CatalogScrapedData } from "@/core/design-md";

export const spaceliftScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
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
          nameZh: "顶部水青紫渐变公告条",
          nameEn: "Aqua-to-Violet Announcement Strip",
          layoutZh: "48px 居中渐变通告栏",
          layoutEn: "48px Gradient Promo Bar",
          noteZh: "位于导航栏上方 48px 高度，采用 #82FFE8 到 #7C47FC 线性渐变为平台活动或版本更新引流。",
          noteEn: "48px top announcement bar painted in Spacelift's signature #82FFE8-to-#7C47FC aqua-violet gradient.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.53 },
            mobile: { topPct: 0, heightPct: 0.32 }
          }
        },
        {
          index: "02",
          nameZh: "深空海军蓝主导航栏",
          nameEn: "Deep Space Navy Navbar",
          layoutZh: "72px 左土星标中菜单右双按钮",
          layoutEn: "72px Saturn Mark + Nav + Dual CTAs",
          noteZh: "实测高 72px，#1A1A25 深空底板承载土星宇航员品牌标、产品下拉菜单与 #7C47FC 紫主行动键。",
          noteEn: "Measured 72px navbar on #1A1A25 deep navy with the Saturn-astronaut wordmark, dropdowns, and #7C47FC Book a demo CTA.",
          bounds: {
            desktop: { topPct: 0.53, heightPct: 0.8 },
            mobile: { topPct: 0.32, heightPct: 0.43 }
          }
        },
        {
          index: "03",
          nameZh: "环形轨道架构首屏与统一编排",
          nameEn: "Orbital Ring Hero & Unified Workflow",
          layoutZh: "左文右环首屏 + 流程模块",
          layoutEn: "Split Hero + Unified Provisioning",
          noteZh: "#171721 深空画布呈现 62px Nunito Sans 800 主标题、水青紫发光轨道架构环（Day2 Ops / IaC / AI）与 Terraform / OpenTofu / Ansible 统一编排流程。",
          noteEn: "#171721 deep-space hero featuring a 62px Nunito Sans 800 headline, luminous aqua-violet orbital lifecycle ring, and unified IaC provisioning workflow.",
          bounds: {
            desktop: { topPct: 1.33, heightPct: 20.98 },
            mobile: { topPct: 0.75, heightPct: 15.58 }
          }
        },
        {
          index: "04",
          nameZh: "OPA 策略护栏与漂移自动化",
          nameEn: "Policy Guardrails & Drift Remediation",
          layoutZh: "16px 深空卡片 + 规则预览",
          layoutEn: "16px Dark Cards + Policy Preview",
          noteZh: "16px 圆角 #171721 深空卡片配 1px #373F58 钢蓝描边与 0 31px 73px #0C1118 深投影，演示 OPA 策略卡点与漂移自动修复。",
          noteEn: "16px radius #171721 cards framed in 1px #373F58 steel-navy borders and deep #0C1118 shadows illustrating OPA guardrails and drift detection.",
          bounds: {
            desktop: { topPct: 22.31, heightPct: 25.71 },
            mobile: { topPct: 16.33, heightPct: 19.69 }
          }
        },
        {
          index: "05",
          nameZh: "传统 CI/CD 与 IaC 编排对照段",
          nameEn: "Traditional CI/CD Contrast Section",
          layoutZh: "高对比论点横幅 + 对比表",
          layoutEn: "Contrast Headline + Comparison",
          noteZh: "以清晰架构论点对比通用流水线与专用基础设施状态编排引擎的差异。",
          noteEn: "Contrasts generic CI/CD pipelines against dedicated state-aware infrastructure orchestration.",
          bounds: {
            desktop: { topPct: 48.02, heightPct: 7.79 },
            mobile: { topPct: 36.02, heightPct: 9.76 }
          }
        },
        {
          index: "06",
          nameZh: "可扩展基础设施治理与安全底座",
          nameEn: "Scalable Infrastructure Governance",
          layoutZh: "多列治理卡片 + 权限图谱",
          layoutEn: "Multi-Col Governance Cards",
          noteZh: "围绕多云栈依赖、私有 Worker 池、审计追踪与细粒度 RBAC 展现企业级治理深度。",
          noteEn: "Covers stack dependencies, private worker pools, audit logs, and enterprise RBAC governance.",
          bounds: {
            desktop: { topPct: 55.81, heightPct: 25.89 },
            mobile: { topPct: 45.78, heightPct: 32.72 }
          }
        },
        {
          index: "07",
          nameZh: "全球平台团队背书与底部转化",
          nameEn: "Global Engineering Proof & Closing CTA",
          layoutZh: "Logo 证言区 + 双按钮转化卡",
          layoutEn: "Customer Proof + Closing CTA",
          noteZh: "展示客户落地数据、工程师证言以及 Book a demo / Start for free 双轨转化入口。",
          noteEn: "Engineering testimonials and proof points closing into Book a demo and Start for free actions.",
          bounds: {
            desktop: { topPct: 81.7, heightPct: 12.11 },
            mobile: { topPct: 78.5, heightPct: 13.3 }
          }
        },
        {
          index: "08",
          nameZh: "深空多栏开发者页脚",
          nameEn: "Deep Space Sitemap Footer",
          layoutZh: "品牌标 + 五栏导航 + 合规声明",
          layoutEn: "Brand Mark + 5-Col Links + Legal",
          noteZh: "高 557px 深空底板收束产品、集成、文档、安全认证与企业联系入口。",
          noteEn: "557px dark footer indexing products, integrations, documentation, security certifications, and legal links.",
          bounds: {
            desktop: { topPct: 93.81, heightPct: 6.19 },
            mobile: { topPct: 91.8, heightPct: 8.2 }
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
      desktopImg: "/catalog/spacelift/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/spacelift/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部水青紫公告条",
          nameEn: "Top Gradient Announcement Strip",
          layoutZh: "48px 渐变通告栏",
          layoutEn: "48px Gradient Banner",
          noteZh: "保持与首页一致的顶部通告视觉锚点。",
          noteEn: "Consistent top gradient announcement strip.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.12 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "深空导航栏",
          nameEn: "Deep Space Navbar",
          layoutZh: "72px 固定顶部导航",
          layoutEn: "72px Fixed Header",
          noteZh: "72px 深空海军蓝顶栏，保持主 CTA 触手可及。",
          noteEn: "72px deep navy header keeping primary actions immediately reachable.",
          bounds: {
            desktop: { topPct: 1.12, heightPct: 1.67 },
            mobile: { topPct: 0.7, heightPct: 1.17 }
          }
        },
        {
          index: "03",
          nameZh: "免费版至企业自托管阶梯报价与对账矩阵",
          nameEn: "Free-to-Enterprise Pricing Tiers & Matrix",
          layoutZh: "多列卡片 + 全量功能对照 + 页脚",
          layoutEn: "Tier Cards + Matrix + Footer",
          noteZh: "清晰区分 Free、Cloud、Starter、Business、Enterprise 与自托管部署档位，并附并发 Worker、OPA 策略与 SSO 对比明细。",
          noteEn: "Separates Free, Cloud, Business, Enterprise, and Self-Hosted plans with full worker concurrency, OPA policy, and SSO comparison rows.",
          bounds: {
            desktop: { topPct: 2.79, heightPct: 97.21 },
            mobile: { topPct: 1.87, heightPct: 98.13 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://spacelift.io/customers",
      desktopImg: "/catalog/spacelift/pages/docs-desktop.jpg",
      mobileImg: "/catalog/spacelift/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部水青紫公告条",
          nameEn: "Top Gradient Announcement Strip",
          layoutZh: "48px 渐变通告栏",
          layoutEn: "48px Gradient Banner",
          noteZh: "承接全局活动公告。",
          noteEn: "Global campaign announcement strip.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.26 },
            mobile: { topPct: 0, heightPct: 0.16 }
          }
        },
        {
          index: "02",
          nameZh: "深空导航栏",
          nameEn: "Deep Space Navbar",
          layoutZh: "72px 全局顶栏",
          layoutEn: "72px Global Navbar",
          noteZh: "72px 深空导航栏，保证跨页导航一致。",
          noteEn: "Consistent 72px deep navy global navigation.",
          bounds: {
            desktop: { topPct: 0.26, heightPct: 0.38 },
            mobile: { topPct: 0.16, heightPct: 0.26 }
          }
        },
        {
          index: "03",
          nameZh: "全球企业 IaC 落地案例索引与深度专访",
          nameEn: "Enterprise IaC Customer Stories Directory",
          layoutZh: "指标横幅 + 多列案例卡片流 + 页脚",
          layoutEn: "Metrics Banner + Case Study Grid + Footer",
          noteZh: "集中展现金融、SaaS 与云原生企业的 Terraform / OpenTofu 治理提效数据与架构访谈卡片。",
          noteEn: "Showcases enterprise Terraform and OpenTofu governance case studies with quantified velocity metrics and architecture interviews.",
          bounds: {
            desktop: { topPct: 0.64, heightPct: 99.36 },
            mobile: { topPct: 0.42, heightPct: 99.58 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://spacelift.io/login",
      desktopImg: "/catalog/spacelift/pages/login-desktop.jpg",
      mobileImg: "/catalog/spacelift/pages/login-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "企业租户与身份鉴权单屏视图",
          nameEn: "Workspace & SSO Sign-In View",
          layoutZh: "全屏居中鉴权面板",
          layoutEn: "Centered Full-Viewport Auth Panel",
          noteZh: "简洁引导输入企业子域或跳转 GitHub / GitLab / Google / SAML 单点登录。",
          noteEn: "Clean workspace subdomain selector and GitHub, GitLab, Google, and SAML SSO login view.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "spacelift-sec-01",
      index: "01",
      nameZh: "渐变公告条与深空海军蓝页眉组合",
      nameEn: "Gradient Strip & Deep Navy Masthead",
      selector: "<div>",
      bbox: "1440 × 120px (y: 0px)",
      img: "/catalog/spacelift/sections/01-header.jpg",
      noteZh: "由 48px 水青紫公告条与 72px #1A1A25 导航栏组合而成，右侧配置 #7C47FC 6px 圆角 Book a demo 按钮。",
      noteEn: "Combines the 48px aqua-violet promo strip and 72px #1A1A25 navbar with the 6px #7C47FC Book a demo CTA."
    },
    {
      id: "spacelift-sec-02",
      index: "02",
      nameZh: "轨道环形图谱首屏与统一编排区",
      nameEn: "Orbital Ring Hero & Provisioning Section",
      selector: "<article>",
      bbox: "1440 × 840px (y: 120px)",
      img: "/catalog/spacelift/sections/02-article.jpg",
      noteZh: "#171721 深空画布配合 62px Nunito Sans 800 粗体标题、电光紫与白描边双按钮，以及水青紫发光轨道生态环。",
      noteEn: "#171721 dark space hero pairing 62px Nunito Sans 800 display copy, dual CTAs, and the glowing aqua-violet lifecycle ring."
    },
    {
      id: "spacelift-sec-03",
      index: "03",
      nameZh: "策略护栏模块标题带",
      nameEn: "Policy Guardrails Section Header",
      selector: "<article>",
      bbox: "1440 × 80px (y: 2009px)",
      img: "/catalog/spacelift/sections/03-article.jpg",
      noteZh: "32px / 800 粗体章节标题配合 13px 全大写水青灰眉标，锚定策略治理模块入口。",
      noteEn: "32px / 800 bold section heading paired with an uppercase 13px kicker introducing OPA policy guardrails."
    },
    {
      id: "spacelift-sec-04",
      index: "04",
      nameZh: "传统 CI/CD 局限性对照标题条",
      nameEn: "Traditional CI/CD Contrast Banner",
      selector: "<article>",
      bbox: "1440 × 60px (y: 4324px)",
      img: "/catalog/spacelift/sections/04-article.jpg",
      noteZh: "高对比深空标题带，引出传统流水线与专用 IaC 状态编排平台的差异。",
      noteEn: "High-contrast dark heading strip introducing the IaC orchestration versus generic CI/CD comparison."
    },
    {
      id: "spacelift-sec-05",
      index: "05",
      nameZh: "企业级 IaC 治理与深空卡片区",
      nameEn: "Enterprise Governance Dark Cards",
      selector: "<article>",
      bbox: "1440 × 762px (y: 5026px)",
      img: "/catalog/spacelift/sections/05-article.jpg",
      noteZh: "16px 圆角 #171721 卡片配 1px #373F58 描边与 0 31px 73px #0C1118 深投影，呈现规模化治理矩阵。",
      noteEn: "16px #171721 cards bordered by 1px #373F58 with deep #0C1118 drop shadows detailing enterprise governance."
    }
  ],
  measuredColors: [
    { roleZh: "深空海军蓝主画布", roleEn: "Deep Space Navy Canvas", cssVar: "--brand-canvas", hex: "#171721", share: "44.5%" },
    { roleZh: "导航与抬升层深紫黑", roleEn: "Elevated Space Surface", cssVar: "--brand-surface", hex: "#1A1A25", share: "21.8%" },
    { roleZh: "深渊暗影基底", roleEn: "Abyssal Dark Base", cssVar: "--brand-elevated", hex: "#12121A", share: "10.4%" },
    { roleZh: "电光紫主行动色", roleEn: "Electric Violet Accent", cssVar: "--brand-accent", hex: "#7C47FC", share: "13.3%" },
    { roleZh: "水青薄荷轨道亮色", roleEn: "Orbital Aqua Highlight", cssVar: "--brand-aqua", hex: "#82FFE8", share: "3.2%" },
    { roleZh: "钢蓝深空卡片描边", roleEn: "Steel Navy Card Border", cssVar: "--brand-border", hex: "#373F58", share: "2.8%" },
    { roleZh: "纯白高对比标题墨", roleEn: "Crisp White Headline Ink", cssVar: "--brand-ink", hex: "#FFFFFF", share: "2.4%" },
    { roleZh: "冷薰衣草辅助正文", roleEn: "Cool Lavender Muted Text", cssVar: "--brand-muted", hex: "#D8D8E6", share: "1.6%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Nunito Sans",
      freeAlternative: "Nunito Sans",
      size: "62px",
      weight: "800",
      lineHeight: "80px (1.29)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Nunito Sans\", system-ui, sans-serif; font-size: 62px; font-weight: 800; line-height: 1.29; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Nunito Sans",
      freeAlternative: "Nunito Sans",
      size: "32px",
      weight: "800",
      lineHeight: "44px (1.38)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Nunito Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 800; line-height: 1.38; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Nunito Sans",
      freeAlternative: "Nunito Sans",
      size: "32px",
      weight: "800",
      lineHeight: "44px (1.38)",
      tracking: "normal",
      cssSnippet: "font-family: \"Nunito Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 800; line-height: 1.38; color: #FFFFFF;"
    },
    {
      level: "Kicker & Body",
      detectedFamily: "Nunito Sans",
      freeAlternative: "Nunito Sans",
      size: "13px",
      weight: "700",
      lineHeight: "18px (1.38)",
      tracking: "0.08em",
      cssSnippet: "font-family: \"Nunito Sans\", system-ui, sans-serif; font-size: 13px; font-weight: 700; line-height: 1.38; letter-spacing: 0.08em; text-transform: uppercase; color: #D8D8E6;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光紫主行动按钮（Book a demo）",
      targetEn: "Electric Violet Primary CTA (Book a demo)",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "height: 40px · padding: 6px 16px · background: #7C47FC",
      cssSnippet: "height: 40px; padding: 6px 16px; border-radius: 6px; background: #7C47FC; color: #FFFFFF; font-weight: 700; transition: background-color 300ms ease-in-out;"
    },
    {
      targetZh: "深空钢蓝描边特性卡片",
      targetEn: "Deep Space Steel-Bordered Card",
      radius: "16px",
      border: "1px solid #373F58",
      shadow: "0 31px 73px 0 #0C1118",
      extra: "background: #171721 · elevated shadow depth",
      cssSnippet: "background: #171721; border: 1px solid #373F58; border-radius: 16px; box-shadow: 0 31px 73px 0 #0C1118;"
    },
    {
      targetZh: "深空导航栏容器",
      targetEn: "Deep Space Navbar Container",
      radius: "0px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 72px · background: #1A1A25 · max-width: 1133px",
      cssSnippet: "height: 72px; background: #1A1A25; max-width: 1133px; margin: 0 auto;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫主行动键（Book a demo）",
      targetEn: "Electric Violet Primary CTA",
      restBg: "#7C47FC",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#6932F2",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "300ms ease-in-out",
      cssSnippet: ".sl-btn-primary { background: #7C47FC; color: #FFFFFF; border-radius: 6px; transition: background-color 300ms ease-in-out; }\n.sl-btn-primary:hover { background: #6932F2; }"
    },
    {
      targetZh: "白描边次级行动键（Start for free）",
      targetEn: "White-Outlined Secondary CTA",
      restBg: "transparent",
      restBorder: "#FFFFFF",
      restColor: "#FFFFFF",
      hoverBg: "rgba(255, 255, 255, 0.08)",
      hoverBorder: "#82FFE8",
      hoverColor: "#FFFFFF",
      transition: "300ms ease-in-out",
      cssSnippet: ".sl-btn-ghost { background: transparent; border: 1px solid #FFFFFF; color: #FFFFFF; border-radius: 6px; transition: all 300ms ease-in-out; }\n.sl-btn-ghost:hover { background: rgba(255,255,255,0.08); border-color: #82FFE8; }"
    },
    {
      targetZh: "16px 深空治理卡片",
      targetEn: "16px Deep Space Governance Card",
      restBg: "#171721",
      restBorder: "#373F58",
      restColor: "#FFFFFF",
      hoverBg: "#1A1A25",
      hoverBorder: "#7C47FC",
      hoverColor: "#FFFFFF",
      transition: "240ms ease",
      cssSnippet: ".sl-card { background: #171721; border: 1px solid #373F58; border-radius: 16px; transition: border-color 240ms ease, background-color 240ms ease; }\n.sl-card:hover { background: #1A1A25; border-color: #7C47FC; }"
    }
  ]
};
