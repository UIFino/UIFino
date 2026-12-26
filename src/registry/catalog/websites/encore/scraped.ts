import type { CatalogScrapedData } from "@/core/design-md";

export const encoreScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1365px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://encore.dev/",
      desktopImg: "/catalog/encore/pages/home-desktop.jpg",
      mobileImg: "/catalog/encore/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简顶栏导航",
          nameEn: "Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，左侧紧凑 Encore 字标，居中瑞士等宽导航链接，右侧 GitHub 星标与亮黄开始按钮。",
          noteEn: "64px header on #EEEEE1 paper with Encore wordmark, tracked monospace nav links, and crisp dark/lime actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.7 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "双阶对比首屏与追踪台",
          nameEn: "Dual-Tone Hero & Trace Console",
          layoutZh: "双栏加演播窗",
          layoutEn: "Hero + Console",
          noteZh: "左侧 60px Suisse Int'l 灰黑对比主标，右侧荧光黄 Copy 命令卡，下方嵌有真实 Claude Code 报错链路追踪窗。",
          noteEn: "60px dual-tone headline next to an electric-lime (#E3FF00) CLI copy card above an interactive trace console.",
          bounds: {
            desktop: { topPct: 0.7, heightPct: 12.1 },
            mobile: { topPct: 0.48, heightPct: 13.52 }
          }
        },
        {
          index: "03",
          nameZh: "等轴线框三栏核心理念",
          nameEn: "Wireframe 3-Pillar Grid",
          layoutZh: "三列等轴图",
          layoutEn: "3-Col Wireframe",
          noteZh: "以极细墨黑线条绘制等轴立方体结构图，分别阐释合并前验证、零 Terraform PR 与一致基建。",
          noteEn: "3-column hairline architectural wireframe diagrams detailing pre-merge proof, IaC elimination, and infra parity.",
          bounds: {
            desktop: { topPct: 12.8, heightPct: 8.4 },
            mobile: { topPct: 14.0, heightPct: 9.5 }
          }
        },
        {
          index: "04",
          nameZh: "云端可控架构分屏区",
          nameEn: "Cloud Control Split Showcase",
          layoutZh: "左文右图框",
          layoutEn: "Split Diagram",
          noteZh: "42px 章节标题配等轴网络与权限拓扑插画，体现 AI 编写代码同时不丢失云端控制权。",
          noteEn: "42px heading paired with a clean isometric cloud-topology illustration emphasizing least-privilege control.",
          bounds: {
            desktop: { topPct: 21.2, heightPct: 13.8 },
            mobile: { topPct: 23.5, heightPct: 12.0 }
          }
        },
        {
          index: "05",
          nameZh: "多语言集成与预览工作流",
          nameEn: "Framework Workflow & Previews",
          layoutZh: "列表加实景卡",
          layoutEn: "List + Previews",
          noteZh: "分步演示 TypeScript/Go/Python/Rust 框架零配置挂载数据库、消息队列与预发环境。",
          noteEn: "Step-by-step multi-runtime integration showcases highlighting databases, queues, and automated preview environments.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 19.5 },
            mobile: { topPct: 35.5, heightPct: 18.5 }
          }
        },
        {
          index: "06",
          nameZh: "分布式拓扑与生产可观测",
          nameEn: "Topology & Observability Panels",
          layoutZh: "双列细线格",
          layoutEn: "2-Col Grid",
          noteZh: "以纸感白底和极细边框呈现自动化架构图生成、分布式追踪与 AWS/GCP BYOC 部署矩阵。",
          noteEn: "Ruled architectural panels showcasing live service topologies, tracing timelines, and AWS/GCP BYOC deployments.",
          bounds: {
            desktop: { topPct: 54.5, heightPct: 19.5 },
            mobile: { topPct: 54.0, heightPct: 17.5 }
          }
        },
        {
          index: "07",
          nameZh: "开发团队证言与行动收尾",
          nameEn: "Team Quotes & Closing CTA",
          layoutZh: "证言加横幅",
          layoutEn: "Quotes + CTA",
          noteZh: "穿插高对比荧光黄微标签与真实工程团队评价，收束于简洁安装指引。",
          noteEn: "Editorial quote grid accented with micro lime tags leading into a clean install call-to-action.",
          bounds: {
            desktop: { topPct: 74.0, heightPct: 20.51 },
            mobile: { topPct: 71.5, heightPct: 16.29 }
          }
        },
        {
          index: "08",
          nameZh: "深黑反差多栏页脚",
          nameEn: "Dark Contrast Sitemap Footer",
          layoutZh: "深色六列底",
          layoutEn: "Dark 6-Col Bar",
          noteZh: "高度 505px，与纸感主画布形成强烈黑底米字对比，右侧排布六栏站点目录与订阅输入框。",
          noteEn: "505px dark footer contrasting sharply against the cream canvas with 6 directory columns and status indicator.",
          bounds: {
            desktop: { topPct: 94.51, heightPct: 5.49 },
            mobile: { topPct: 87.79, heightPct: 12.21 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://encore.dev/pricing",
      desktopImg: "/catalog/encore/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/encore/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "免费起步与多档定价卡",
          nameEn: "Pricing Hero & Tier Cards",
          layoutZh: "三列细线卡",
          layoutEn: "3-Col Pricing",
          noteZh: "暖米画布平铺 Free、Pro、Enterprise 三档无阴影细线卡，Pro 档以 #E3FF00 荧光黄徽标强调。",
          noteEn: "Hairline 3-tier pricing cards on #EEEEE1 paper with the Pro tier accented by electric lime (#E3FF00).",
          bounds: {
            desktop: { topPct: 0, heightPct: 15.55 },
            mobile: { topPct: 0, heightPct: 19.14 }
          }
        },
        {
          index: "02",
          nameZh: "Pro 计费说明与用量滑块",
          nameEn: "Pro Billing Breakdown",
          layoutZh: "双栏明细表",
          layoutEn: "2-Col Billing",
          noteZh: "等宽数字拆解计算席位、环境与请求计费细则，排版接近瑞士技术手册。",
          noteEn: "Monospace tabular breakdown detailing seat, environment, and usage-based billing rules.",
          bounds: {
            desktop: { topPct: 15.55, heightPct: 23.46 },
            mobile: { topPct: 19.14, heightPct: 21.95 }
          }
        },
        {
          index: "03",
          nameZh: "初创与开源扶持计划",
          nameEn: "Startup & OSS Programs",
          layoutZh: "双列卡片带",
          layoutEn: "2-Col Callout",
          noteZh: "横向双栏简洁呈现创业团队折扣与开源项目免费额度入口。",
          noteEn: "Compact 2-column callout highlighting startup credits and free open-source tier access.",
          bounds: {
            desktop: { topPct: 39.01, heightPct: 6.44 },
            mobile: { topPct: 41.09, heightPct: 5.08 }
          }
        },
        {
          index: "04",
          nameZh: "全量特性对账矩阵",
          nameEn: "Feature Comparison Matrix",
          layoutZh: "四列对账表",
          layoutEn: "4-Col Matrix",
          noteZh: "细线分割的分组特性对照表，零多余底色与彩框干扰。",
          noteEn: "Clean hairline-ruled comparison table grouped across runtime, infra, security, and support.",
          bounds: {
            desktop: { topPct: 45.45, heightPct: 26.05 },
            mobile: { topPct: 46.17, heightPct: 19.19 }
          }
        },
        {
          index: "05",
          nameZh: "高速交付团队证言带",
          nameEn: "Engineering Team Quotes",
          layoutZh: "三列证言格",
          layoutEn: "3-Col Quotes",
          noteZh: "真实技术负责人评价卡片搭配黄色星标微装饰。",
          noteEn: "Curated testimonials from engineering leaders with restrained lime highlight marks.",
          bounds: {
            desktop: { topPct: 71.5, heightPct: 11.47 },
            mobile: { topPct: 65.36, heightPct: 15.62 }
          }
        },
        {
          index: "06",
          nameZh: "常见计费问答手风琴",
          nameEn: "Billing FAQ Accordion",
          layoutZh: "双栏折叠表",
          layoutEn: "Split FAQ List",
          noteZh: "1px 深灰横线分隔可展开问答项，行距舒展易扫读。",
          noteEn: "Expandable billing questions divided strictly by crisp 1px horizontal rules.",
          bounds: {
            desktop: { topPct: 82.97, heightPct: 11.47 },
            mobile: { topPct: 80.98, heightPct: 7.93 }
          }
        },
        {
          index: "07",
          nameZh: "深黑反差多栏页脚",
          nameEn: "Dark Contrast Sitemap Footer",
          layoutZh: "深色六列底",
          layoutEn: "Dark 6-Col Bar",
          noteZh: "与首页一致的 505px 高对比深黑六栏目录页脚。",
          noteEn: "Consistent 505px dark sitemap footer closing the pricing route.",
          bounds: {
            desktop: { topPct: 94.44, heightPct: 5.56 },
            mobile: { topPct: 88.91, heightPct: 11.09 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "架构指南",
      titleEn: "Guides",
      path: "/guides",
      url: "https://encore.dev/guides",
      desktopImg: "/catalog/encore/pages/docs-desktop.webp",
      mobileImg: "/catalog/encore/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简顶栏导航",
          nameEn: "Minimal Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，保持跨频道统一的暖米纸感顶栏与荧光黄主入口。",
          noteEn: "64px global navigation bar consistent with the warm cream landing route.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.93 },
            mobile: { topPct: 0, heightPct: 1.54 }
          }
        },
        {
          index: "02",
          nameZh: "指南频道导语区",
          nameEn: "Guides Title Intro",
          layoutZh: "左对齐标题",
          layoutEn: "Editorial Head",
          noteZh: "等宽眉标 GUIDES 配简洁大字标题 Research for AI-native teams，呈现智库出版气质。",
          noteEn: "Tracked monospace eyebrow above the editorial headline Research for AI-native teams.",
          bounds: {
            desktop: { topPct: 2.93, heightPct: 15.72 },
            mobile: { topPct: 1.54, heightPct: 8.33 }
          }
        },
        {
          index: "03",
          nameZh: "双列纸感手册封面格",
          nameEn: "2-Col Playbook Cover Grid",
          layoutZh: "双列图文卡",
          layoutEn: "2-Col Playbooks",
          noteZh: "四册橘白配色立体印刷封面配精炼摘要与 Read / Download 双链接，极具设计辨识度。",
          noteEn: "Four tilted print-style report covers with crisp summaries and dual Read/Download links.",
          bounds: {
            desktop: { topPct: 18.65, heightPct: 58.27 },
            mobile: { topPct: 9.87, heightPct: 50.93 }
          }
        },
        {
          index: "04",
          nameZh: "深黑反差多栏页脚",
          nameEn: "Dark Contrast Sitemap Footer",
          layoutZh: "深色六列底",
          layoutEn: "Dark 6-Col Bar",
          noteZh: "统一 505px 深色六栏目录收尾。",
          noteEn: "Standard 505px high-contrast dark sitemap footer.",
          bounds: {
            desktop: { topPct: 76.92, heightPct: 23.08 },
            mobile: { topPct: 60.8, heightPct: 39.2 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/sign-in",
      url: "https://encore.dev/sign-in",
      desktopImg: "/catalog/encore/pages/login-desktop.webp",
      mobileImg: "/catalog/encore/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "米白画布居中登录卡",
          nameEn: "Centered Cream-Stage Auth Card",
          layoutZh: "单列居中卡",
          layoutEn: "Centered Card",
          noteZh: "暖米纸感底正中放置纯白 1px 细线卡片，整合 GitHub/Google SSO 与邮箱密码登录。",
          noteEn: "Crisp white hairline-bordered card centered on #EEEEE1 paper supporting SSO and email sign-in.",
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
      id: "encore-sec-01",
      index: "01",
      nameZh: "双阶对比首屏与追踪台",
      nameEn: "Dual-Tone Hero & Trace Window",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/encore/sections/01-div.webp",
      noteZh: "米白画布配灰黑双色主标、#E3FF00 亮黄 Copy 卡片与内嵌 Claude Code 请求链路追踪报错图。",
      noteEn: "Cream #EEEEE1 canvas pairing dual-tone 60px type, #E3FF00 CLI copy box, and a live trace console."
    },
    {
      id: "encore-sec-02",
      index: "02",
      nameZh: "高反差深色六栏页脚",
      nameEn: "6-Column Dark Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 505px (y: 8688px)",
      img: "/catalog/encore/sections/02-footer.webp",
      noteZh: "纯黑 #111111 对比收尾，保留完整系统状态点与六列整齐等宽导航。",
      noteEn: "Sharp editorial #111111 footer with live system status dot and 6 aligned navigation columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖米纸感主画布",
      roleEn: "Warm Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#EEEEE1",
      share: "78.9%"
    },
    {
      roleZh: "浅米分层辅助底",
      roleEn: "Warm Linen Elevated",
      cssVar: "--brand-elevated",
      hex: "#E7E7D9",
      share: "10.0%"
    },
    {
      roleZh: "纯净卡片象牙白",
      roleEn: "Crisp Card Surface",
      cssVar: "--brand-surface",
      hex: "#FAFAF7",
      share: "6.3%"
    },
    {
      roleZh: "墨黑主标题字色",
      roleEn: "Deep Ink Primary",
      cssVar: "--brand-ink",
      hex: "#111111",
      share: "3.0%"
    },
    {
      roleZh: "微灰纸感边线底",
      roleEn: "Hairline Rule Tone",
      cssVar: "--brand-border",
      hex: "#D1D1C2",
      share: "0.8%"
    },
    {
      roleZh: "标志性荧光酸黄",
      roleEn: "Electric Lime Accent",
      cssVar: "--brand-accent",
      hex: "#E3FF00",
      share: "0.5%"
    },
    {
      roleZh: "链路报错警示红",
      roleEn: "Trace Error Vermilion",
      cssVar: "--brand-error",
      hex: "#C9372C",
      share: "0.3%"
    },
    {
      roleZh: "中性暖灰副文案",
      roleEn: "Muted Stone Copy",
      cssVar: "--brand-muted",
      hex: "#4F4F49",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "suisseIntl",
      freeAlternative: "Inter",
      size: "60px",
      weight: "600",
      lineHeight: "57.6px (0.96)",
      tracking: "-2.28px (-0.038em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 0.96; letter-spacing: -0.038em; color: #111111;"
    },
    {
      level: "H2 Section",
      detectedFamily: "suisseIntl",
      freeAlternative: "Inter",
      size: "42px",
      weight: "500",
      lineHeight: "46.2px (1.10)",
      tracking: "-1.176px (-0.028em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 42px; font-weight: 500; line-height: 1.1; letter-spacing: -0.028em; color: #111111;"
    },
    {
      level: "Body Copy",
      detectedFamily: "suisseIntl",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "-0.012em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #4F4F49;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "suisseIntlMono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.6px (0.05em)",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; line-height: 16px; letter-spacing: 0.05em; text-transform: uppercase; color: #121212;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "荧光酸黄复制按钮（Copy）",
      targetEn: "Electric Lime Copy Button",
      radius: "4px",
      border: "1px solid rgba(17, 17, 17, 0.12)",
      shadow: "none",
      extra: "height: 32px · padding: 0 12px",
      cssSnippet: "height: 32px; padding: 0 12px; border-radius: 4px; background: #E3FF00; color: #111111; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "米白细线内容与手册卡片",
      targetEn: "Hairline Editorial Card",
      radius: "4px",
      border: "1px solid rgba(20, 20, 20, 0.10)",
      shadow: "none",
      extra: "background: #FAFAF7",
      cssSnippet: "background: #FAFAF7; border: 1px solid rgba(20, 20, 20, 0.10); border-radius: 4px;"
    },
    {
      targetZh: "公告微胶囊标签（News）",
      targetEn: "Announcement Pill Chip",
      radius: "9999px",
      border: "1px solid rgba(17, 17, 17, 0.12)",
      shadow: "none",
      extra: "height: 31px · padding: 0 14px",
      cssSnippet: "height: 31px; padding: 0 14px; border-radius: 9999px; background: #FAFAF7; border: 1px solid rgba(17,17,17,0.12); color: #111111;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "荧光酸黄主按钮（Copy / Start）",
      targetEn: "Electric Lime Primary CTA",
      restBg: "#E3FF00",
      restBorder: "#C6DE00",
      restColor: "#111111",
      hoverBg: "#D4F000",
      hoverBorder: "#111111",
      hoverColor: "#111111",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".encore-cta { background: #E3FF00; color: #111111; border: 1px solid #C6DE00; border-radius: 4px; transition: all 150ms ease; }\n.encore-cta:hover { background: #D4F000; border-color: #111111; }"
    },
    {
      targetZh: "纯黑次级按钮（Get updates / Docs）",
      targetEn: "Ink Black Secondary Button",
      restBg: "#111111",
      restBorder: "#111111",
      restColor: "#EEEEE1",
      hoverBg: "#262622",
      hoverBorder: "#262622",
      hoverColor: "#E3FF00",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".encore-dark-btn { background: #111111; color: #EEEEE1; border-radius: 4px; transition: all 150ms ease; }\n.encore-dark-btn:hover { background: #262622; color: #E3FF00; }"
    }
  ]
};
