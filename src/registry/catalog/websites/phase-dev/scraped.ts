import type { CatalogScrapedData } from "@/core/design-md";

export const phaseDevScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://phase.dev/",
      desktopImg: "/catalog/phase-dev/pages/home-desktop.jpg",
      mobileImg: "/catalog/phase-dev/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭透明顶栏",
          nameEn: "Dark Minimal Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 57px，透明底色浮于翡翠绿渐变首屏之上，左置 Phase 标志与等宽导航，右置 GitHub 与登录按钮。",
          noteEn: "Measured 57px transparent header over the dark emerald wash, pairing the Phase mark and mono nav links with GitHub and login actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.42 },
            mobile: { topPct: 0, heightPct: 0.36 }
          }
        },
        {
          index: "02",
          nameZh: "翡翠绿光首屏与控制台",
          nameEn: "Emerald Hero & Console",
          layoutZh: "居中接终端",
          layoutEn: "Hero + Console",
          noteZh: "48px 500 字重居中标题直击团队与 AI 代理密钥管理主题，下方暗色翡翠微光衬托真实密钥管理控制台界面。",
          noteEn: "48px medium-weight headline for team and AI-agent secrets above a subtle emerald-glow secrets console preview.",
          bounds: {
            desktop: { topPct: 0.42, heightPct: 12.58 },
            mobile: { topPct: 0.36, heightPct: 11.14 }
          }
        },
        {
          index: "03",
          nameZh: "无暴露代理与边缘护栏",
          nameEn: "Agent Access & Guardrails",
          layoutZh: "双栏卡片流",
          layoutEn: "Split Feature Row",
          noteZh: "以 #09090B 深炭底配 #27272A 细描边暗卡拆解 AI 代理密钥隔离、网络边缘护栏与零信任授权流程。",
          noteEn: "Obsidian cards with crisp #27272A borders detailing AI-agent secret isolation, network-edge guardrails, and zero-trust approvals.",
          bounds: {
            desktop: { topPct: 13, heightPct: 24 },
            mobile: { topPct: 11.5, heightPct: 25.5 }
          }
        },
        {
          index: "04",
          nameZh: "开发者工作流与生态集成",
          nameEn: "Workflows & Integrations",
          layoutZh: "网格接代码",
          layoutEn: "Grid + CLI Flow",
          noteZh: "展示 CLI、SDK、CI/CD 与主流云平台的无缝密钥同步，利用等宽字体与翡翠绿状态胶囊突出工程感。",
          noteEn: "Highlights CLI, SDK, CI/CD, and cloud sync pipelines using monospace labels and emerald status pills for engineering clarity.",
          bounds: {
            desktop: { topPct: 37, heightPct: 31 },
            mobile: { topPct: 37, heightPct: 30 }
          }
        },
        {
          index: "05",
          nameZh: "企业信任认证与开发者口碑",
          nameEn: "Trust Badges & Reviews",
          layoutZh: "徽标接证言",
          layoutEn: "Proof + Reviews",
          noteZh: "横向陈列安全合规背书与多列工程团队真实评价流（移动端 32000px 采集上限自然停于口碑列表）。",
          noteEn: "Security compliance proofs leading into a multi-column developer testimonial feed (mobile hits the 32000px capture ceiling inside reviews).",
          bounds: {
            desktop: { topPct: 68, heightPct: 23 },
            mobile: { topPct: 67, heightPct: 33 }
          }
        },
        {
          index: "06",
          nameZh: "收口行动带与暗色页脚",
          nameEn: "Closing CTA & Dark Footer",
          layoutZh: "收口接页脚",
          layoutEn: "CTA + Footer",
          noteZh: "桌面端底端先以居中行动区收口，再以紧凑多列文档、产品、社区链接与开源声明收尾。",
          noteEn: "Desktop closes with a centered call-to-action band above a compact dark multi-column directory and legal footer.",
          bounds: {
            desktop: { topPct: 91, heightPct: 9 },
            mobile: { topPct: 100, heightPct: 0.01 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://phase.dev/pricing/",
      desktopImg: "/catalog/phase-dev/pages/pricing-desktop.webp",
      mobileImg: "/catalog/phase-dev/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭透明顶栏",
          nameEn: "Dark Minimal Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 57px，定价页保持全站统一的等宽导航与轻盈顶栏结构。",
          noteEn: "Measured 57px header maintaining consistent mono navigation across the pricing experience.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.7 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "翡翠光晕三列套餐卡",
          nameEn: "3-Column Pricing Tiers",
          layoutZh: "三列套餐卡",
          layoutEn: "3-Col Plan Cards",
          noteZh: "顶部柔和翡翠绿暗光引出开源、团队与企业三档方案卡，高亮档以 #34D399 胶囊按钮引导转化。",
          noteEn: "Soft emerald aura framing three transparent tier cards with a luminous #34D399 pill button highlighting the recommended plan.",
          bounds: {
            desktop: { topPct: 0.7, heightPct: 15.8 },
            mobile: { topPct: 0.46, heightPct: 18.54 }
          }
        },
        {
          index: "03",
          nameZh: "全项安全功能对比表",
          nameEn: "Feature Comparison Matrix",
          layoutZh: "细线对比表",
          layoutEn: "Compare Matrix",
          noteZh: "以极细 #27272A 分割线逐项对比加密配额、自托管、SSO 与审计日志权限，清晰克制不拥挤。",
          noteEn: "Hairline #27272A table comparing encryption quotas, self-hosting, SSO, and audit logs without visual clutter.",
          bounds: {
            desktop: { topPct: 16.5, heightPct: 50.5 },
            mobile: { topPct: 19, heightPct: 48 }
          }
        },
        {
          index: "04",
          nameZh: "客户徽标与常见问答",
          nameEn: "Logos & Pricing FAQ",
          layoutZh: "徽标接折叠",
          layoutEn: "Logos + FAQ",
          noteZh: "呈现开源生态合作伙伴徽标带与单列展开式计费常见问答，降低企业采购疑虑。",
          noteEn: "Partner logo strip leading into a clean accordion answering open-source and enterprise licensing questions.",
          bounds: {
            desktop: { topPct: 67, heightPct: 22 },
            mobile: { topPct: 67, heightPct: 21 }
          }
        },
        {
          index: "05",
          nameZh: "收口行动带与暗色页脚",
          nameEn: "Closing CTA & Dark Footer",
          layoutZh: "收口接页脚",
          layoutEn: "CTA + Footer",
          noteZh: "底端居中注册号召与多列产品、开发文档和社媒链接收尾。",
          noteEn: "Closing conversion prompt anchored by the multi-column dark footer directory.",
          bounds: {
            desktop: { topPct: 89, heightPct: 11 },
            mobile: { topPct: 88, heightPct: 12 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog/",
      url: "https://phase.dev/changelog/",
      desktopImg: "/catalog/phase-dev/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/phase-dev/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深炭透明顶栏",
          nameEn: "Dark Minimal Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测高 57px，保持与首页一致的深炭顶栏与导航锚点。",
          noteEn: "Measured 57px header aligned seamlessly with the primary site navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.44 },
            mobile: { topPct: 0, heightPct: 0.36 }
          }
        },
        {
          index: "02",
          nameZh: "紫光导语与订阅入口",
          nameEn: "Changelog Intro Hero",
          layoutZh: "居中导语区",
          layoutEn: "Compact Hero",
          noteZh: "顶部极轻的靛紫微光区分日志频道气质，简洁呈现产品迭代主题与订阅入口。",
          noteEn: "Subtle violet top glow differentiates the release-notes channel with concise copy and feed links.",
          bounds: {
            desktop: { topPct: 0.44, heightPct: 7.56 },
            mobile: { topPct: 0.36, heightPct: 5.64 }
          }
        },
        {
          index: "03",
          nameZh: "双栏版本迭代时间线",
          nameEn: "Release Timeline Feed",
          layoutZh: "左时右文流",
          layoutEn: "Timeline Feed",
          noteZh: "左侧固定等宽版本号与发布日期，右侧排布功能截图、改进要点与细线分割条目。",
          noteEn: "Monospace release dates and tags pinned left against feature screenshots and concise changelog notes on the right.",
          bounds: {
            desktop: { topPct: 8, heightPct: 83 },
            mobile: { topPct: 6, heightPct: 84 }
          }
        },
        {
          index: "04",
          nameZh: "收口行动带与暗色页脚",
          nameEn: "Closing CTA & Dark Footer",
          layoutZh: "收口接页脚",
          layoutEn: "CTA + Footer",
          noteZh: "底端统一收束于深色注册行动区与完整多列站内目录页脚。",
          noteEn: "Unified dark CTA band descending into the full multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 91, heightPct: 9 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "phase-dev-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 57px (y: 0px)",
      img: "/catalog/phase-dev/sections/01-header.webp",
      nameZh: "深炭单行等宽顶栏",
      nameEn: "Dark Mono Header Bar",
      noteZh: "实测高 57px，左侧几何斜切 Phase 标识，居中 JetBrains Mono 宽字距导航，右侧紧凑登录与 GitHub 星标。",
      noteEn: "Measured 57px bar uniting the Phase slash-circle mark, wide-tracked JetBrains Mono links, and compact auth/GitHub actions."
    },
    {
      id: "phase-dev-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 57px)",
      img: "/catalog/phase-dev/sections/02-hero.webp",
      nameZh: "翡翠光晕首屏与控制台",
      nameEn: "Emerald Glow Hero Stage",
      noteZh: "深炭 #09090B 上叠加克制翡翠绿径向光，48px 500 字重居中标题衔接暗色密钥控制台实景窗口。",
      noteEn: "Restrained emerald radial glow on #09090B framing the 48px headline and crisp dark secrets-management UI console."
    },
    {
      id: "phase-dev-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 1006px (y: 2817px)",
      img: "/catalog/phase-dev/sections/03-edge-guardrails.webp",
      nameZh: "网络边缘护栏双栏暗卡",
      nameEn: "Edge Guardrails Split",
      noteZh: "24px 章节副标下方以细灰描边卡片展示权限边界与策略拦截流程，翠绿高亮提示关键放行状态。",
      noteEn: "Bordered obsidian cards illustrating boundary guardrails and policy checks with emerald state accents."
    },
    {
      id: "phase-dev-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 1140px (y: 6707px)",
      img: "/catalog/phase-dev/sections/04-workflows.webp",
      nameZh: "开发工具链与密钥同步",
      nameEn: "Developer Sync Workflows",
      noteZh: "深灰卡片矩阵串联 CLI、CI/CD 与云端部署管线，保持低饱和度工程克制感。",
      noteEn: "Low-saturation dark card matrix linking CLI, CI/CD, and cloud deployment secret-sync workflows."
    },
    {
      id: "phase-dev-sec-05",
      index: "05",
      selector: "<footer>",
      bbox: "1440 × 1074px (y: 12340px)",
      img: "/catalog/phase-dev/sections/05-footer.webp",
      nameZh: "收口行动与暗黑页脚",
      nameEn: "Closing CTA & Footer",
      noteZh: "底部过渡为深炭极简行动召唤带与四列清晰文档、社区及法律合规页脚。",
      noteEn: "Minimal dark closing prompt descending into a crisp four-column docs, community, and legal footer."
    }
  ],
  measuredColors: [
    { roleZh: "深曜黑主画布", roleEn: "Obsidian Main Canvas", cssVar: "--brand-canvas", hex: "#09090B", share: "84.4%" },
    { roleZh: "炭灰卡片底色", roleEn: "Charcoal Card Surface", cssVar: "--brand-surface", hex: "#171717", share: "6.9%" },
    { roleZh: "微抬升容器层", roleEn: "Elevated Panel Layer", cssVar: "--brand-elevated", hex: "#18181B", share: "5.7%" },
    { roleZh: "精细描边灰框", roleEn: "Hairline Border Zinc", cssVar: "--brand-border", hex: "#27272A", share: "2.4%" },
    { roleZh: "翡翠绿状态强调", roleEn: "Emerald Signal Accent", cssVar: "--brand-accent", hex: "#34D399", share: "0.4%" },
    { roleZh: "雾灰辅助说明字", roleEn: "Zinc Muted Copy", cssVar: "--brand-muted", hex: "#A1A1AA", share: "0.2%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "48px",
      weight: "500",
      lineHeight: "48px (1.00)",
      tracking: "-0.025em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 48px; font-weight: 500; line-height: 1; letter-spacing: -0.025em; color: #F4F4F5;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "30px",
      weight: "500",
      lineHeight: "36px (1.20)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 30px; font-weight: 500; line-height: 1.2; letter-spacing: -0.015em; color: #F4F4F5;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "24px",
      weight: "500",
      lineHeight: "32px (1.33)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 24px; font-weight: 500; line-height: 1.33; letter-spacing: -0.015em; color: #F4F4F5;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "28px (1.75)",
      tracking: "0em",
      cssSnippet: 'font-family: "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.75; color: #A1A1AA;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "24px (1.85)",
      tracking: "0.12em",
      cssSnippet: 'font-family: "JetBrains Mono", monospace; font-size: 13px; font-weight: 500; line-height: 1.85; letter-spacing: 0.12em; color: #71717A;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭透明轻量顶栏（57px）",
      targetEn: "Minimal Dark Header Bar",
      radius: "0px",
      border: "1px solid rgba(115, 115, 115, 0.2)",
      shadow: "none",
      extra: "height: 57px · mono nav links · bg: transparent",
      cssSnippet: "height: 57px; background: transparent; border-bottom: 1px solid rgba(115, 115, 115, 0.2);"
    },
    {
      targetZh: "翡翠绿微光胶囊徽标按钮",
      targetEn: "Emerald Signal Pill Chip",
      radius: "9999px",
      border: "1px solid rgba(52, 211, 153, 0.2)",
      shadow: "inset 0 0 0 1px rgba(52, 211, 153, 0.2)",
      extra: "height: 28px · padding: 0 10px · fg: #34D399",
      cssSnippet: "height: 28px; padding: 0 10px; border-radius: 9999px; color: #34D399; box-shadow: inset 0 0 0 1px rgba(52, 211, 153, 0.2);"
    },
    {
      targetZh: "曜石黑细描边控制台卡片",
      targetEn: "Obsidian Bordered Card",
      radius: "12px",
      border: "1px solid #27272A",
      shadow: "none",
      extra: "bg: #171717 · hover border: #3F3F46",
      cssSnippet: "border-radius: 12px; border: 1px solid #27272A; background: #171717;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "翡翠绿主行动按钮",
      targetEn: "Emerald Primary Action",
      restBg: "#34D399",
      restBorder: "#34D399",
      restColor: "#09090B",
      hoverBg: "#6EE7B7",
      hoverBorder: "#6EE7B7",
      hoverColor: "#09090B",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".phase-cta { background: #34D399; color: #09090B; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.phase-cta:hover { background: #6EE7B7; }"
    },
    {
      targetZh: "等宽顶栏导航链接",
      targetEn: "Mono Top Nav Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#A1A1AA",
      hoverBg: "rgba(255, 255, 255, 0.04)",
      hoverBorder: "transparent",
      hoverColor: "#F4F4F5",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".phase-nav-link { color: #A1A1AA; transition: color 150ms ease, background-color 150ms ease; }\n.phase-nav-link:hover { color: #F4F4F5; background: rgba(255, 255, 255, 0.04); }"
    }
  ]
};
