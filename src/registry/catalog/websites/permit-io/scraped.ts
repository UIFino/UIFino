import type { CatalogScrapedData } from "@/core/design-md";

export const permitIoScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1152px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.permit.io/",
      desktopImg: "/catalog/permit-io/pages/home-desktop.jpg",
      mobileImg: "/catalog/permit-io/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明紫黑单行导航栏",
          nameEn: "Dark Glass Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "顶部公告条叠加半透明深海黑导航栏共 117px，左侧橙紫吉祥物标，右侧放 GitHub Star 胶囊与亮橙主按钮。",
          noteEn: "117px combined top bar and dark translucent navbar hosting the mascot logo left and GitHub/orange CTAs right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.8 },
            mobile: { topPct: 0, heightPct: 0.4 }
          }
        },
        {
          index: "02",
          nameZh: "柴犬守护实景首屏与客户墙",
          nameEn: "Editorial Hero & Logo Strip",
          layoutZh: "大图暗首屏",
          layoutEn: "Photo Hero + Logos",
          noteZh: "满幅暖阳柴犬守卫摄影叠加 60px Manrope 粗体主标题与双按钮，下方接深海黑底色企业客户徽标横条。",
          noteEn: "Full-bleed golden-hour watchdog photography under a 60px bold Manrope headline, followed by a dark logo band.",
          bounds: {
            desktop: { topPct: 0.8, heightPct: 12.2 },
            mobile: { topPct: 0.4, heightPct: 9.6 }
          }
        },
        {
          index: "03",
          nameZh: "AI 智能体身份与细粒度授权流",
          nameEn: "Agent Identity & Auth Modules",
          layoutZh: "暗紫交替叠",
          layoutEn: "Alternating Cards",
          noteZh: "深海夜蓝（#050816）画布上以 15% 紫光边框卡交错呈现智能体身份、RBAC/ABAC/ReBAC 策略引擎与审计追踪。",
          noteEn: "Deep midnight-navy (#050816) sections with translucent #875CFF-bordered cards covering identity, policies, and traces.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 50.0 },
            mobile: { topPct: 10.0, heightPct: 52.0 }
          }
        },
        {
          index: "04",
          nameZh: "策略编辑器与团队分工卡片组",
          nameEn: "Policy Editor & Role Cards",
          layoutZh: "暗底双栏格",
          layoutEn: "Dark Bento Grid",
          noteZh: "分别面向架构师、安全 IAM 团队与产品运营提供可视化无代码编辑器、审批流与本地低延迟 PDP 视图。",
          noteEn: "Bento layouts targeting architects, IAM teams, and product ops with visual policy editors and local PDP telemetry.",
          bounds: {
            desktop: { topPct: 63.0, heightPct: 33.23 },
            mobile: { topPct: 62.0, heightPct: 32.42 }
          }
        },
        {
          index: "05",
          nameZh: "深海夜蓝多栏架构页脚",
          nameEn: "Midnight Navy Sitemap Footer",
          layoutZh: "暗底多列格",
          layoutEn: "Dark 5-Col Footer",
          noteZh: "以极细 8% 透明度白线收束于 #050816 底板，整齐排列产品模块、开源社区、文档与法务链接。",
          noteEn: "Clean #050816 footer divided by 8%-white hairlines organizing products, open-source tools, docs, and legal links.",
          bounds: {
            desktop: { topPct: 96.23, heightPct: 3.77 },
            mobile: { topPct: 94.42, heightPct: 5.58 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.permit.io/pricing",
      desktopImg: "/catalog/permit-io/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/permit-io/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明紫黑单行导航栏",
          nameEn: "Dark Glass Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "定价页保持 76px 紧凑单行顶栏，保证品牌标识与快速免费注册入口位置稳定。",
          noteEn: "Compact 76px dark header maintaining consistent brand identity and primary CTA placement.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.7 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "定价标题与多档授权套餐卡",
          nameEn: "Pricing Hero & Tier Cards",
          layoutZh: "三列暗紫卡",
          layoutEn: "3-Col Dark Cards",
          noteZh: "居中大标题搭配紫边微光深色方案卡，清晰区分免费开发版、成长版与企业私有化授权集群。",
          noteEn: "Centered pricing header above violet-bordered dark cards separating Free, Pro, and Enterprise tiers.",
          bounds: {
            desktop: { topPct: 0.7, heightPct: 15.97 },
            mobile: { topPct: 0.58, heightPct: 19.38 }
          }
        },
        {
          index: "03",
          nameZh: "全量权限能力暗色对账矩阵",
          nameEn: "Full Compare Plans Matrix",
          layoutZh: "四列对账表",
          layoutEn: "4-Col Matrix",
          noteZh: "暗海蓝长表格以 1px 淡紫/白透明横线整齐对齐模型能力、PDP 节点数、审计日志与安全合规项。",
          noteEn: "Dense dark comparison table aligning policy models, PDP throughput, audit traces, and compliance guarantees.",
          bounds: {
            desktop: { topPct: 16.67, heightPct: 78.24 },
            mobile: { topPct: 19.96, heightPct: 70.24 }
          }
        },
        {
          index: "04",
          nameZh: "深海夜蓝多栏架构页脚",
          nameEn: "Midnight Navy Sitemap Footer",
          layoutZh: "暗底多列格",
          layoutEn: "Dark 5-Col Footer",
          noteZh: "沿用首页统一的 #050816 深海夜蓝页脚结构，收束全站导航与社区资源。",
          noteEn: "Shared #050816 multi-column footer maintaining consistency across pricing and marketing pages.",
          bounds: {
            desktop: { topPct: 94.91, heightPct: 5.09 },
            mobile: { topPct: 90.2, heightPct: 9.8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "permit-io-sec-01",
      index: "01",
      nameZh: "公告条与深海黑主导航",
      nameEn: "Dark Header & Orange CTA",
      selector: "<header>",
      bbox: "1440 × 117px (y: 0px)",
      img: "/catalog/permit-io/sections/01-header.webp",
      noteZh: "117px 顶部区域结合精简导航、GitHub 开源星标按钮与 #F57100 暖橙行动点。",
      noteEn: "117px header pairing subtle translucent nav links, a GitHub star pill, and a #F57100 orange action button."
    },
    {
      id: "permit-io-sec-02",
      index: "02",
      nameZh: "柴犬守护实景首屏舞台",
      nameEn: "Editorial Watchdog Hero Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 117px)",
      img: "/catalog/permit-io/sections/02-div.webp",
      noteZh: "极具记忆点的暖光宠物摄影搭配 60px Manrope 粗体大字与深海夜蓝底部渐隐过渡。",
      noteEn: "Memorable golden-hour watchdog photography under crisp 60px Manrope display type melting into #050816."
    },
    {
      id: "permit-io-sec-03",
      index: "03",
      nameZh: "深海夜蓝五栏目录页脚",
      nameEn: "Midnight Navy Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 550px (y: 14032px)",
      img: "/catalog/permit-io/sections/03-footer.webp",
      noteZh: "纯 #050816 底面辅以 8% 透明度细线，清晰归纳产品能力、开源仓库、文档与法务条目。",
      noteEn: "Pure #050816 footer divided by 8%-white rules organizing products, open-source links, docs, and legal notices."
    }
  ],
  measuredColors: [
    {
      roleZh: "深海夜蓝主画布",
      roleEn: "Midnight Navy Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#050816",
      share: "89.2%"
    },
    {
      roleZh: "深蓝卡片抬升面",
      roleEn: "Elevated Card Surface",
      cssVar: "--brand-surface",
      hex: "#0B1020",
      share: "4.8%"
    },
    {
      roleZh: "暖黑紫暗底衬层",
      roleEn: "Deep Violet-Black Layer",
      cssVar: "--brand-deep-shadow",
      hex: "#08060F",
      share: "1.9%"
    },
    {
      roleZh: "柔和冷白主文字",
      roleEn: "Primary Crisp Text",
      cssVar: "--brand-ink",
      hex: "#EAEDF5",
      share: "1.4%"
    },
    {
      roleZh: "冷石板灰辅助文字",
      roleEn: "Muted Slate Copy",
      cssVar: "--brand-muted",
      hex: "#94A3B8",
      share: "1.1%"
    },
    {
      roleZh: "品牌电紫边框高光",
      roleEn: "Electric Violet Accent",
      cssVar: "--brand-violet",
      hex: "#875CFF",
      share: "0.8%"
    },
    {
      roleZh: "温暖橘橙主按钮色",
      roleEn: "Brand Signal Orange",
      cssVar: "--brand-accent",
      hex: "#F57100",
      share: "0.5%"
    },
    {
      roleZh: "日落亮橙悬停强调",
      roleEn: "Hover Sunset Orange",
      cssVar: "--brand-orange-hover",
      hex: "#FF8841",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "60px",
      weight: "700",
      lineHeight: "60px (1.00)",
      tracking: "-1.5px (-0.025em)",
      cssSnippet: "font-family: \"Manrope\", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1; letter-spacing: -0.025em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "30px",
      weight: "700",
      lineHeight: "36px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Manrope\", system-ui, sans-serif; font-size: 30px; font-weight: 700; line-height: 1.2; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Manrope",
      freeAlternative: "Manrope",
      size: "18px",
      weight: "500",
      lineHeight: "28px (1.56)",
      tracking: "normal",
      cssSnippet: "font-family: \"Manrope\", system-ui, sans-serif; font-size: 18px; font-weight: 500; line-height: 1.56; color: #CBD5E1;"
    },
    {
      level: "Policy Code & Trace",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.54; color: #EAEDF5;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "半透紫框权限能力卡片",
      targetEn: "Violet-Hairline Policy Card",
      radius: "12px",
      border: "1px solid rgba(135, 92, 255, 0.25)",
      shadow: "none",
      extra: "background: #0B1020",
      cssSnippet: "background: #0B1020; border: 1px solid rgba(135, 92, 255, 0.25); border-radius: 12px;"
    },
    {
      targetZh: "暖橙主行动按钮（Start Free）",
      targetEn: "Signal Orange Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 36px · bg: #F57100 · fg: #0A0602",
      cssSnippet: "height: 36px; padding: 0 18px; border-radius: 9999px; background: #F57100; color: #0A0602; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "GitHub 星标半透胶囊按钮",
      targetEn: "Translucent GitHub Star Pill",
      radius: "9999px",
      border: "1px solid rgba(255, 255, 255, 0.2)",
      shadow: "none",
      extra: "height: 30px · padding: 0 12px",
      cssSnippet: "height: 30px; padding: 0 12px; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.2); color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "暖橙高反差主按钮（Start Free）",
      targetEn: "Signal Orange Primary Pill",
      restBg: "#F57100",
      restBorder: "#F57100",
      restColor: "#0A0602",
      hoverBg: "#FF8841",
      hoverBorder: "#FF8841",
      hoverColor: "#0A0602",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".permit-btn-orange { background: #F57100; color: #0A0602; border-radius: 9999px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.permit-btn-orange:hover { background: #FF8841; }"
    },
    {
      targetZh: "紫光细边权限能力卡片",
      targetEn: "Violet Hairline Dark Card",
      restBg: "#0B1020",
      restBorder: "#2D2359",
      restColor: "#EAEDF5",
      hoverBg: "#121833",
      hoverBorder: "#875CFF",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".permit-card { background: #0B1020; border: 1px solid rgba(135,92,255,0.22); border-radius: 12px; transition: all 180ms ease; }\n.permit-card:hover { background: #121833; border-color: #875CFF; }"
    },
    {
      targetZh: "透明白框次级胶囊按钮",
      targetEn: "Outlined Secondary Pill",
      restBg: "#050816",
      restBorder: "#334155",
      restColor: "#EAEDF5",
      hoverBg: "#0B1020",
      hoverBorder: "#875CFF",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".permit-btn-ghost { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: #EAEDF5; border-radius: 9999px; transition: all 150ms ease; }\n.permit-btn-ghost:hover { border-color: #875CFF; color: #FFFFFF; }"
    }
  ]
};
