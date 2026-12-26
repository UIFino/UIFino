import type { CatalogScrapedData } from "@/core/design-md";

export const devinScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://devin.ai/",
      desktopImg: "/catalog/devin/pages/home-desktop.jpg",
      mobileImg: "/catalog/devin/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简双端顶栏",
          nameEn: "Minimal White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，左侧六边形结网标志与 Devin 字标，右侧纯黑全胶囊 Get started 按钮。",
          noteEn: "64px crisp white header pairing the hexagonal Devin mark with a solid black Get started pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.72 },
            mobile: { topPct: 0, heightPct: 0.54 }
          }
        },
        {
          index: "02",
          nameZh: "工程代理首屏与工作台",
          nameEn: "Autonomous Engineer Hero",
          layoutZh: "左文右演示",
          layoutEn: "Hero + Stage",
          noteZh: "36px Skandia 克制常规字重标题配真实云端 IDE/终端协作演示界面与客户标志条。",
          noteEn: "Restrained 36px regular-weight headline paired with live autonomous IDE/terminal preview and partner logos.",
          bounds: {
            desktop: { topPct: 0.72, heightPct: 13.9 },
            mobile: { topPct: 0.54, heightPct: 9.88 }
          }
        },
        {
          index: "03",
          nameZh: "Devin Bots 自动化协作区",
          nameEn: "Devin Bots Workflow Band",
          layoutZh: "标题加卡片",
          layoutEn: "Bots Showcase",
          noteZh: "三张浅灰细线卡片展示并行云端代理、自动修 Bug 与 PR 生成流程。",
          noteEn: "Clean hairline cards illustrating parallel cloud agents shipping fixes and pull requests autonomously.",
          bounds: {
            desktop: { topPct: 14.62, heightPct: 11.31 },
            mobile: { topPct: 10.42, heightPct: 13.73 }
          }
        },
        {
          index: "04",
          nameZh: "端到端测试与离线运行",
          nameEn: "E2E Testing & Async Compute",
          layoutZh: "双列图文卡",
          layoutEn: "2-Col Feature",
          noteZh: "突出独立虚拟机浏览器测试与合盖持续运行能力，搭配真实代码 diff 预览。",
          noteEn: "Side-by-side cards highlighting self-testing sandboxes and async execution paired with SF Mono diffs.",
          bounds: {
            desktop: { topPct: 25.93, heightPct: 12.61 },
            mobile: { topPct: 24.15, heightPct: 7.37 }
          }
        },
        {
          index: "05",
          nameZh: "复杂工程交付与企业安全",
          nameEn: "Merged PRs & Enterprise Trust",
          layoutZh: "多段混合格",
          layoutEn: "Stacked Grid",
          noteZh: "依次展开企业迁移案例、SOC 2 安全与多模型切换架构，延续极浅 #FCFCFC 纸感节奏。",
          noteEn: "Case studies, enterprise compliance, and multi-model orchestration over calm #FCFCFC paper surfaces.",
          bounds: {
            desktop: { topPct: 38.54, heightPct: 45.46 },
            mobile: { topPct: 31.52, heightPct: 54.48 }
          }
        },
        {
          index: "06",
          nameZh: "收尾行动横幅与多栏页脚",
          nameEn: "Closing CTA & Sitemap Footer",
          layoutZh: "居中加多列",
          layoutEn: "CTA + Footer",
          noteZh: "顶部 Do it all with Devin 简洁行动区衔接干净纯白四栏站点地图与版权。",
          noteEn: "Minimal Do it all with Devin callout anchored by a clean white sitemap footer.",
          bounds: {
            desktop: { topPct: 84, heightPct: 16 },
            mobile: { topPct: 86, heightPct: 14 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://devin.ai/pricing",
      desktopImg: "/catalog/devin/pages/pricing-desktop.webp",
      mobileImg: "/catalog/devin/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "双档核心套餐与首屏",
          nameEn: "Plans Hero & 2-Tier Cards",
          layoutZh: "双列细框卡",
          layoutEn: "2-Col Plans",
          noteZh: "清爽纯白底呈现 Teams ($80) 与 Enterprise (Let's talk) 两张克制细线套餐卡。",
          noteEn: "Ultra-clean 2-column pricing cards separating Teams ($80) and Enterprise plans on crisp white.",
          bounds: {
            desktop: { topPct: 0, heightPct: 24 },
            mobile: { topPct: 0, heightPct: 27 }
          }
        },
        {
          index: "02",
          nameZh: "跨套餐全量功能对比表",
          nameEn: "Plan Feature Comparison Matrix",
          layoutZh: "三列对账表",
          layoutEn: "Compare Table",
          noteZh: "以极淡 8% 黑横线整齐对齐计算配额、并发代理与安全合规细项。",
          noteEn: "Hairline-ruled capability table detailing compute quotas, concurrency, and enterprise controls.",
          bounds: {
            desktop: { topPct: 24, heightPct: 42 },
            mobile: { topPct: 27, heightPct: 33 }
          }
        },
        {
          index: "03",
          nameZh: "纯黑常见问答区与页脚",
          nameEn: "Dark FAQ Band & White Footer",
          layoutZh: "暗带加页脚",
          layoutEn: "Dark FAQ + Foot",
          noteZh: "以突然切入的纯黑 Frequently Asked Questions 块打破白底节奏，收尾回归简洁白底页脚。",
          noteEn: "Contrasting black FAQ accordion section returning cleanly to the white sitemap footer.",
          bounds: {
            desktop: { topPct: 66, heightPct: 34 },
            mobile: { topPct: 60, heightPct: 40 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "devin-sec-01",
      index: "01",
      nameZh: "克制标题与自主工程首屏",
      nameEn: "Restrained Agent Hero Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/devin/sections/01-section.webp",
      noteZh: "36px Skandia 常规字重标题摒弃夸张字号，以真实多窗口代理工作台建立硬核可信度。",
      noteEn: "Calm 36px regular-weight headline relying on an authentic multi-pane coding agent workbench."
    },
    {
      id: "devin-sec-02",
      index: "02",
      nameZh: "Devin Bots 自动化代理卡组",
      nameEn: "Devin Bots Card Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1306px)",
      img: "/catalog/devin/sections/04-section.webp",
      noteZh: "浅灰 #F8F8F8 卡片配 1px 6% 黑细描边，展现定时自动巡检、测试与提 PR 工作流。",
      noteEn: "#F8F8F8 cards framed by 6%-black hairlines highlighting scheduled bugfix and PR automation."
    },
    {
      id: "devin-sec-03",
      index: "03",
      nameZh: "端到端沙箱测试双栏卡片",
      nameEn: "E2E Sandbox Testing Split",
      selector: "<article>",
      bbox: "1440 × 629px (y: 2316px)",
      img: "/catalog/devin/sections/06-article.webp",
      noteZh: "清爽双栏展示独立云端虚拟机与浏览器截图验证能力，辅以等宽代码片段。",
      noteEn: "Two-column split showcasing self-contained cloud VM browser checks and monospace code diffs."
    },
    {
      id: "devin-sec-04",
      index: "04",
      nameZh: "收尾行动横幅与多栏页脚",
      nameEn: "Closing CTA & Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 1429px (y: 7503px)",
      img: "/catalog/devin/sections/07-footer.webp",
      noteZh: "纯白极简留白收束于 Do it all with Devin 标题、双胶囊按钮与整齐站点目录。",
      noteEn: "Minimal white closing callout paired with clean sitemap columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "微暖纸感主画布",
      roleEn: "Soft White Paper Canvas",
      cssVar: "--devin-canvas",
      hex: "#FCFCFC",
      share: "64.8%"
    },
    {
      roleZh: "纯白卡片与表格底",
      roleEn: "Pure White Card Surface",
      cssVar: "--devin-surface",
      hex: "#FFFFFF",
      share: "22.9%"
    },
    {
      roleZh: "浅灰功能面板底",
      roleEn: "Subtle Gray Panel",
      cssVar: "--devin-elevated",
      hex: "#F8F8F8",
      share: "12%"
    },
    {
      roleZh: "主文字炭墨黑",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--devin-ink",
      hex: "#191919",
      share: "1.5%"
    },
    {
      roleZh: "纯黑全胶囊主按钮",
      roleEn: "Solid Black Pill CTA",
      cssVar: "--devin-cta",
      hex: "#000000",
      share: "0.5%"
    },
    {
      roleZh: "克制技术蓝链接色",
      roleEn: "Restrained Cobalt Link",
      cssVar: "--devin-blue",
      hex: "#317CFF",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "skandia",
      freeAlternative: "Inter",
      size: "36px",
      weight: "400",
      lineHeight: "43.2px (1.20)",
      tracking: "-1.08px (-0.03em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 36px; font-weight: 400; line-height: 1.2; letter-spacing: -0.03em; color: #191919;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "skandia",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "24px (1.20)",
      tracking: "-0.2px (-0.01em)",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.2; color: #191919;"
    },
    {
      level: "Code & Diff Mono",
      detectedFamily: "SFMono-Regular",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "400",
      lineHeight: "18px (1.50)",
      tracking: "0.12px (0.01em)",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; line-height: 1.5; color: #24292E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全胶囊主按钮（Get started）",
      targetEn: "Solid Black Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 42px · padding: 0 20px · bg: #000000",
      cssSnippet:
        "height: 42px; padding: 0 20px; border-radius: 9999px; background: #000000; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "极淡 8% 黑细线功能卡",
      targetEn: "Hairline Paper Feature Card",
      radius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.08)",
      shadow: "none",
      extra: "background: #F8F8F8",
      cssSnippet:
        "background: #F8F8F8; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 12px;"
    },
    {
      targetZh: "定价双档主卡（Teams / Enterprise）",
      targetEn: "2-Tier Pricing Card",
      radius: "12px",
      border: "1px solid rgba(0, 0, 0, 0.08)",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid rgba(0, 0, 0, 0.08); border-radius: 12px; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑全胶囊主行动按钮",
      targetEn: "Primary Black Pill CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet:
        ".devin-cta { background: #000000; color: #FFFFFF; border-radius: 9999px; transition: background-color 200ms ease; }\n.devin-cta:hover { background: #262626; }"
    },
    {
      targetZh: "浅灰细框次级按钮",
      targetEn: "Hairline Secondary Pill",
      restBg: "#FFFFFF",
      restBorder: "#D9D9DC",
      restColor: "#191919",
      hoverBg: "#F3F3F5",
      hoverBorder: "#BDBDC4",
      hoverColor: "#000000",
      transition: "200ms ease",
      cssSnippet:
        ".devin-ghost { background: #FFFFFF; border: 1px solid #D9D9DC; color: #191919; border-radius: 9999px; transition: all 200ms ease; }\n.devin-ghost:hover { background: #F3F3F5; }"
    }
  ]
};
