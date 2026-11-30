import type { CatalogScrapedData } from "@/core/design-md";

export const encoreScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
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
          nameZh: "瑞士等宽细排吸顶导航栏",
          nameEn: "Swiss Monospace Sticky Navbar",
          layoutZh: "左标中等宽全大写链右黑胶囊按钮",
          layoutEn: "Logo + Uppercase Mono Links + Black Pill CTA",
          noteZh: "实测高 56px（移动端 48px），暖米纸底上排布 12px Suisse Int'l Mono 全大写导航项与纯黑圆角 Get started 按钮。",
          noteEn: "Measured 56px desktop (48px mobile) bar combining 12px uppercase Suisse Int'l Mono links with a solid #111111 Get started pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.57 },
            mobile: { topPct: 0, heightPct: 0.4 }
          }
        },
        {
          index: "02",
          nameZh: "暖米纸首屏、酸绿 CLI 卡与黑底终端舞台",
          nameEn: "Putty-Paper Hero, Acid-Lime CLI Card & Dark Terminal Stage",
          layoutZh: "左紧排大字 + 右安装卡 + 居中纯黑终端",
          layoutEn: "Split Hero + CLI Card + Dark Terminal",
          noteZh: "#EEEEE1 暖米建筑纸画布配 60px Suisse Int'l 极紧字距大字（-2.28px）、右上荧光酸绿（#E1FB15）Copy 按钮安装卡，以及悬浮于柔和底影上的纯黑 #0C0C0C macOS 终端演示窗。",
          noteEn: "Warm #EEEEE1 putty-paper canvas pairing -2.28px tight Suisse Int'l display type, an acid-lime #E1FB15 Copy CLI box, and a stark #0C0C0C macOS terminal demo.",
          bounds: {
            desktop: { topPct: 0.57, heightPct: 24.43 },
            mobile: { topPct: 0.4, heightPct: 23.6 }
          }
        },
        {
          index: "03",
          nameZh: "从代码自动推导云架构全栈拆解",
          nameEn: "Code-to-Cloud Architecture Breakdown",
          layoutZh: "双栏代码与拓扑对照 + 工程模块",
          layoutEn: "Code-vs-Topology Split + Modules",
          noteZh: "以暖米纸与纯白卡片交替展示 Encore SDK、本地基础设施仿真及零配置 AWS/GCP 自动编排。",
          noteEn: "Alternates #EEEEE1 paper and pure white modules illustrating Encore SDK, local infra emulation, and automated AWS/GCP provisioning.",
          bounds: {
            desktop: { topPct: 25, heightPct: 65 },
            mobile: { topPct: 24, heightPct: 64 }
          }
        },
        {
          index: "04",
          nameZh: "极简高对比品牌页脚",
          nameEn: "High-Contrast Brand Footer",
          layoutZh: "多栏架构导航 + 巨幅字标",
          layoutEn: "Sitemap Columns + Wordmark",
          noteZh: "黑底与暖米纸强烈反差收束全页，完整收纳文档、SDK、安全与社区入口。",
          noteEn: "Crisp dark-contrast footer organizing product docs, SDK references, security, and community channels.",
          bounds: {
            desktop: { topPct: 90, heightPct: 10 },
            mobile: { topPct: 88, heightPct: 12 }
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
          nameZh: "瑞士等宽细排吸顶导航栏",
          nameEn: "Swiss Monospace Sticky Navbar",
          layoutZh: "左标中等宽链右黑按钮",
          layoutEn: "Logo + Mono Nav + CTA",
          noteZh: "实测高 56px（移动端 48px），保持全站一致。",
          noteEn: "Consistent 56px desktop (48px mobile) navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.64 },
            mobile: { topPct: 0, heightPct: 0.4 }
          }
        },
        {
          index: "02",
          nameZh: "开源自托管与云平台套餐矩阵",
          nameEn: "Open-Source & Cloud Platform Pricing",
          layoutZh: "多列卡片 + 细线对账表",
          layoutEn: "Plan Cards + Feature Table",
          noteZh: "延续 #EEEEE1 暖米纸与纯黑墨字风格，清晰划分 Hobby、Pro、Enterprise 与自有云部署档位。",
          noteEn: "Preserves the #EEEEE1 paper-and-ink aesthetic across Hobby, Pro, and Enterprise BYOC plans.",
          bounds: {
            desktop: { topPct: 0.64, heightPct: 89.36 },
            mobile: { topPct: 0.4, heightPct: 89.6 }
          }
        },
        {
          index: "03",
          nameZh: "极简高对比品牌页脚",
          nameEn: "High-Contrast Brand Footer",
          layoutZh: "多栏站点地图",
          layoutEn: "Multi-Column Footer",
          noteZh: "与首页统一的深色收束页脚。",
          noteEn: "Consistent high-contrast closing footer.",
          bounds: {
            desktop: { topPct: 90, heightPct: 10 },
            mobile: { topPct: 90, heightPct: 10 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "产品架构",
      titleEn: "Product",
      path: "/product",
      url: "https://encore.dev/product",
      desktopImg: "/catalog/encore/pages/docs-desktop.jpg",
      mobileImg: "/catalog/encore/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "瑞士等宽细排吸顶导航栏",
          nameEn: "Swiss Monospace Sticky Navbar",
          layoutZh: "左标中等宽链右黑按钮",
          layoutEn: "Logo + Mono Nav + CTA",
          noteZh: "实测高 56px（移动端 48px），与首页一致。",
          noteEn: "Consistent 56px desktop (48px mobile) sticky header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.92 },
            mobile: { topPct: 0, heightPct: 1.05 }
          }
        },
        {
          index: "02",
          nameZh: "分布式后端基础设施能力全景与页脚",
          nameEn: "Backend Infrastructure Overview & Footer",
          layoutZh: "模块网格 + 收束页脚",
          layoutEn: "Module Grid + Footer",
          noteZh: "汇总本地运行时、自动化架构图、分布式追踪与云原语声明能力。",
          noteEn: "Summarizes local runtime emulation, live architecture diagrams, tracing, and cloud primitives.",
          bounds: {
            desktop: { topPct: 2.92, heightPct: 97.08 },
            mobile: { topPct: 1.05, heightPct: 98.95 }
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
      desktopImg: "/catalog/encore/pages/login-desktop.jpg",
      mobileImg: "/catalog/encore/pages/login-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖米纸极简登录单屏",
          nameEn: "Minimal Putty-Paper Sign-In View",
          layoutZh: "居中单卡",
          layoutEn: "Centered Auth Card",
          noteZh: "单屏无干扰承载 GitHub、Google 与邮箱快捷登录。",
          noteEn: "Clean single-viewport sign-in flow supporting GitHub, Google, and email.",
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
      nameZh: "瑞士等宽细排吸顶导航栏",
      nameEn: "Swiss Monospace Sticky Header",
      selector: "<nav>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/encore/sections/01-nav.jpg",
      noteZh: "实测高 56px，#EEEEE1 暖米纸底配 Suisse Int'l Mono 12px 大写导航与纯黑实心 Get started 按钮。",
      noteEn: "Measured 56px header pairing uppercase 12px Suisse Int'l Mono navigation with a solid black Get started CTA."
    },
    {
      id: "encore-sec-02",
      index: "02",
      nameZh: "暖米纸首屏与酸绿 CLI 黑终端舞台",
      nameEn: "Putty-Paper Hero, Acid-Lime CLI & Dark Terminal",
      selector: "<section>",
      bbox: "1440 × 840px (y: 56px)",
      img: "/catalog/encore/sections/02-footer.jpg",
      noteZh: "60px 极紧字距 Suisse Int'l 主标题配右侧 #E7E7D9 安装框（荧光酸绿 #E1FB15 复制键）与高反差纯黑终端实景。",
      noteEn: "Tight-tracked 60px Suisse Int'l headline beside an #E7E7D9 CLI box (#E1FB15 lime Copy button) and a stark #0C0C0C terminal stage."
    }
  ],
  measuredColors: [
    { roleZh: "暖米建筑纸主画布", roleEn: "Warm Putty Paper Canvas", cssVar: "--brand-canvas", hex: "#EEEEE1", share: "68.4%" },
    { roleZh: "纯白卡片与代码白底", roleEn: "Pure White Card Surface", cssVar: "--brand-surface", hex: "#FFFFFF", share: "10.4%" },
    { roleZh: "浅卡其 CLI 容器底", roleEn: "Khaki-Putty Container", cssVar: "--brand-elevated", hex: "#E7E7D9", share: "7.5%" },
    { roleZh: "纯黑终端演示窗底", roleEn: "Pitch-Black Terminal Stage", cssVar: "--brand-terminal", hex: "#0C0C0C", share: "6.7%" },
    { roleZh: "纯黑高对比墨字", roleEn: "Stark Black Ink", cssVar: "--brand-ink", hex: "#111111", share: "4.5%" },
    { roleZh: "冷灰结构细边框", roleEn: "Subtle Warm Border", cssVar: "--brand-border", hex: "#D8D8CA", share: "1.5%" },
    { roleZh: "荧光酸绿行动点睛", roleEn: "Acid-Chartreuse Action Accent", cssVar: "--brand-accent", hex: "#E1FB15", share: "1.0%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Suisse Int'l",
      freeAlternative: "Inter",
      size: "60px",
      weight: "600",
      lineHeight: "57.6px (0.96)",
      tracking: "-2.28px (-0.038em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 0.96; letter-spacing: -0.038em; color: #111111;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Suisse Int'l",
      freeAlternative: "Inter",
      size: "40px",
      weight: "600",
      lineHeight: "42.4px (1.06)",
      tracking: "-1.2px (-0.03em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 40px; font-weight: 600; line-height: 1.06; letter-spacing: -0.03em; color: #111111;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Suisse Int'l",
      freeAlternative: "Inter",
      size: "19px",
      weight: "600",
      lineHeight: "26.6px (1.40)",
      tracking: "-0.34px (-0.018em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 19px; font-weight: 600; line-height: 1.4; letter-spacing: -0.018em; color: #111111;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Suisse Int'l Mono",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "400",
      lineHeight: "16px (1.33)",
      tracking: "0.6px (0.05em)",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 400; letter-spacing: 0.05em; text-transform: uppercase; color: #111111;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑主行动按钮（Get started）",
      targetEn: "Solid Black Primary CTA",
      radius: "8px",
      border: "1px solid #111111",
      shadow: "none",
      extra: "background: #111111 · color: #FFFFFF",
      cssSnippet: "padding: 8px 16px; border-radius: 8px; background: #111111; color: #FFFFFF; font-size: 13px; font-weight: 500;"
    },
    {
      targetZh: "荧光酸绿命令行复制按钮（Copy）",
      targetEn: "Acid-Lime CLI Copy Pill",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "background: #E1FB15 · color: #111111",
      cssSnippet: "padding: 8px 14px; border-radius: 8px; background: #E1FB15; color: #111111; font-size: 13px; font-weight: 600;"
    },
    {
      targetZh: "纯黑高反差终端演示窗口",
      targetEn: "Stark Black Terminal Stage",
      radius: "12px",
      border: "1px solid #262626",
      shadow: "0 28px 64px rgba(17, 17, 17, 0.22)",
      extra: "background: #0C0C0C · resting on #EEEEE1 paper",
      cssSnippet: "background: #0C0C0C; border-radius: 12px; border: 1px solid #262626; box-shadow: 0 28px 64px rgba(17, 17, 17, 0.22);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑主按钮（Get started）",
      targetEn: "Solid Black Primary CTA",
      restBg: "#111111",
      restBorder: "#111111",
      restColor: "#FFFFFF",
      hoverBg: "#2B2B2B",
      hoverBorder: "#2B2B2B",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".enc-cta { background: #111111; color: #FFFFFF; border-radius: 8px; transition: background-color 160ms ease; }\n.enc-cta:hover { background: #2B2B2B; }"
    },
    {
      targetZh: "荧光酸绿复制按钮（Copy）",
      targetEn: "Acid-Lime Copy Button",
      restBg: "#E1FB15",
      restBorder: "#E1FB15",
      restColor: "#111111",
      hoverBg: "#D2EC00",
      hoverBorder: "#D2EC00",
      hoverColor: "#111111",
      transition: "150ms ease",
      cssSnippet: ".enc-copy { background: #E1FB15; color: #111111; border-radius: 8px; transition: background-color 150ms ease; }\n.enc-copy:hover { background: #D2EC00; }"
    },
    {
      targetZh: "暖纸描边次按钮（Sign in）",
      targetEn: "Putty Outline Secondary CTA",
      restBg: "#EEEEE1",
      restBorder: "#C8C8BA",
      restColor: "#111111",
      hoverBg: "#E7E7D9",
      hoverBorder: "#111111",
      hoverColor: "#111111",
      transition: "150ms ease",
      cssSnippet: ".enc-ghost { background: #EEEEE1; border: 1px solid #C8C8BA; color: #111111; border-radius: 8px; }\n.enc-ghost:hover { background: #E7E7D9; border-color: #111111; }"
    }
  ]
};
