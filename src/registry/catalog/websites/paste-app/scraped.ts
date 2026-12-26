import type { CatalogScrapedData } from "@/core/design-md";

export const pasteAppScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1240px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://pasteapp.io/",
      desktopImg: "/catalog/paste-app/pages/home-desktop.jpg",
      mobileImg: "/catalog/paste-app/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白轻量吸顶导航栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 72px（移动端 64px），左侧暖橙折叠箭头 Paste 徽标，右侧苹果蓝 #0A84FF 全圆角胶囊按钮。",
          noteEn: "72px desktop / 64px mobile minimal header pairing the amber Paste icon with a #0A84FF pill button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.76 },
            mobile: { topPct: 0, heightPct: 0.89 }
          }
        },
        {
          index: "02",
          nameZh: "暖橙剪贴板首屏主舞台",
          nameEn: "Amber Clipboard Hero",
          layoutZh: "居中设备框",
          layoutEn: "Centered Showcase",
          noteZh: "60px 粗体标题置于纯净白底，下方展现极具苹果原生质感的 Mac / iPhone / iPad 同步堆栈。",
          noteEn: "60px bold headline framing macOS and iOS clipboard stack mockups bathed in warm #FEB85C amber.",
          bounds: {
            desktop: { topPct: 0.76, heightPct: 17.77 },
            mobile: { topPct: 0.89, heightPct: 14.27 }
          }
        },
        {
          index: "03",
          nameZh: "无限历史与智能预测带",
          nameEn: "History & Smart Prediction",
          layoutZh: "亮灰卡片带",
          layoutEn: "Soft Gray Cards",
          noteZh: "在 #F5F5F7 苹果浅灰底板上展示搜索、Pinboards 置顶看板与快捷粘贴预览。",
          noteEn: "Crisp #F5F5F7 Apple-gray cards detailing infinite search, Pinboards, and quick paste stacks.",
          bounds: {
            desktop: { topPct: 18.53, heightPct: 22.17 },
            mobile: { topPct: 15.16, heightPct: 17.52 }
          }
        },
        {
          index: "04",
          nameZh: "纯黑 AI 协同集成章节",
          nameEn: "Dark AI Workflow Band",
          layoutZh: "深底聚焦屏",
          layoutEn: "Dark AI Band",
          noteZh: "切入高反差 #101010 深黑舞台展现与 AI 工具链无缝衔接的剪贴板工作流。",
          noteEn: "High-contrast #101010 dark chapter highlighting clipboard workflows connected into AI assistants.",
          bounds: {
            desktop: { topPct: 40.7, heightPct: 25.09 },
            mobile: { topPct: 32.68, heightPct: 23.77 }
          }
        },
        {
          index: "05",
          nameZh: "隐私安全与场景口碑区",
          nameEn: "Privacy, Roles & Reviews",
          layoutZh: "多列网格卡",
          layoutEn: "Grid + Reviews",
          noteZh: "涵盖设计师、工程师等高频使用场景及真实 App Store 精选好评。",
          noteEn: "Scenario cards for designers and engineers leading into verified App Store praise.",
          bounds: {
            desktop: { topPct: 65.79, heightPct: 26.21 },
            mobile: { topPct: 56.45, heightPct: 31.55 }
          }
        },
        {
          index: "06",
          nameZh: "纯黑多栏站点目录页脚",
          nameEn: "Obsidian Sitemap Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Dark Footer",
          noteZh: "以深黑 #101010 收束产品、资源与社媒入口，留白利落规整。",
          noteEn: "Clean obsidian #101010 footer organizing product links, docs, and social handles.",
          bounds: {
            desktop: { topPct: 92.0, heightPct: 8.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://pasteapp.io/pricing",
      desktopImg: "/catalog/paste-app/pages/pricing-desktop.webp",
      mobileImg: "/catalog/paste-app/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白轻量吸顶导航栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "72px / 64px 统一白底导航栏。",
          noteEn: "Consistent minimal navigation carried cleanly into pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.44 },
            mobile: { topPct: 0, heightPct: 1.14 }
          }
        },
        {
          index: "02",
          nameZh: "蓝白个人订阅与试用说明",
          nameEn: "Plan Cards & Trial Flow",
          layoutZh: "居中高亮卡",
          layoutEn: "Blue Tier Card",
          noteZh: "鲜明 #0A84FF 苹果蓝卡片突出年付订阅，配合清晰的免费试用流程与 FAQ。",
          noteEn: "Bright #0A84FF Personal subscription card leading into trial transparency and FAQs.",
          bounds: {
            desktop: { topPct: 1.44, heightPct: 90.69 },
            mobile: { topPct: 1.14, heightPct: 87.95 }
          }
        },
        {
          index: "03",
          nameZh: "纯黑多栏站点目录页脚",
          nameEn: "Obsidian Sitemap Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Dark Footer",
          noteZh: "与首页统一的深黑底部目录。",
          noteEn: "Consistent #101010 multi-column footer closing the pricing view.",
          bounds: {
            desktop: { topPct: 92.13, heightPct: 7.87 },
            mobile: { topPct: 89.09, heightPct: 10.91 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/updates",
      url: "https://pasteapp.io/updates",
      desktopImg: "/catalog/paste-app/pages/changelog-desktop.webp",
      mobileImg: "/catalog/paste-app/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "纯净白轻量吸顶导航栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "72px / 64px 统一白底导航栏。",
          noteEn: "Consistent navigation bar across release notes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.7 },
            mobile: { topPct: 0, heightPct: 1.61 }
          }
        },
        {
          index: "02",
          nameZh: "图文版本时间轴列表",
          nameEn: "Release Notes Timeline",
          layoutZh: "单列图文流",
          layoutEn: "Editorial Feed",
          noteZh: "逐条展示 Locked Pinboards、Paste Stack 与 iPhone Duo 等高质量功能更新。",
          noteEn: "Richly illustrated release cards covering Locked Pinboards, Stack, and Intelligent Clipboard.",
          bounds: {
            desktop: { topPct: 1.7, heightPct: 89.02 },
            mobile: { topPct: 1.61, heightPct: 82.92 }
          }
        },
        {
          index: "03",
          nameZh: "纯黑多栏站点目录页脚",
          nameEn: "Obsidian Sitemap Footer",
          layoutZh: "多列暗底栏",
          layoutEn: "Dark Footer",
          noteZh: "统一深黑多栏目录收尾。",
          noteEn: "Consistent dark directory footer grounding release history.",
          bounds: {
            desktop: { topPct: 90.72, heightPct: 9.28 },
            mobile: { topPct: 84.53, heightPct: 15.47 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "paste-app-sec-01",
      index: "01",
      nameZh: "纯白极简苹果风顶栏",
      nameEn: "Minimal Apple-Style Header",
      selector: "<header>",
      bbox: "1440 × 72px (y: 0px)",
      img: "/catalog/paste-app/sections/01-header.webp",
      noteZh: "72px 轻量白底顶栏配暖橙标志与苹果蓝胶囊按钮。",
      noteEn: "72px airy white header pairing the amber mark with a full-pill #0A84FF CTA."
    },
    {
      id: "paste-app-sec-02",
      index: "02",
      nameZh: "多设备同步剪贴板首屏",
      nameEn: "Cross-Device Sync Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 72px)",
      img: "/catalog/paste-app/sections/02-section.webp",
      noteZh: "温暖琥珀金卡片背景托起 macOS 与 iOS 原生同步界面。",
      noteEn: "Warm #FEB85C amber backdrop framing native macOS, iPhone, and iPad clipboard UI."
    },
    {
      id: "paste-app-sec-03",
      index: "03",
      nameZh: "永不丢失的剪贴板历史",
      nameEn: "Infinite Clipboard History",
      selector: "<article>",
      bbox: "1440 × 840px (y: 1761px)",
      img: "/catalog/paste-app/sections/03-article.webp",
      noteZh: "以清晰大号无衬线体配底部彩虹分类堆栈卡片展示记忆能力。",
      noteEn: "Bold display typography highlighting color-coded clipboard pinboards."
    },
    {
      id: "paste-app-sec-04",
      index: "04",
      nameZh: "智能分类与快捷预测",
      nameEn: "Intelligent Paste Ahead",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2633px)",
      img: "/catalog/paste-app/sections/04-section.webp",
      noteZh: "大留白衬托真实 Mac 键盘操作与智能筛选体验。",
      noteEn: "Spacious studio presentation of smart filtering and instant keyboard recall."
    },
    {
      id: "paste-app-sec-05",
      index: "05",
      nameZh: "纯黑 AI 工具链联动带",
      nameEn: "Dark AI Integration Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3868px)",
      img: "/catalog/paste-app/sections/05-section.webp",
      noteZh: "暗黑 #101010 聚焦呈现剪贴板与主流 AI 助手的无缝衔接。",
      noteEn: "Dramatic #101010 contrast band showcasing seamless handoffs to AI tools."
    },
    {
      id: "paste-app-sec-06",
      index: "06",
      nameZh: "端到端隐私设计宣言",
      nameEn: "Privacy-First Architecture",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4890px)",
      img: "/catalog/paste-app/sections/06-section.webp",
      noteZh: "清爽亮色分栏说明 iCloud 同步与敏感内容自动忽略机制。",
      noteEn: "Clean light cards explaining local-first privacy and iCloud encryption."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布背景色",
      roleEn: "Pure White Main Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "62.8%"
    },
    {
      roleZh: "纯黑 AI 带与底部页脚",
      roleEn: "Obsidian AI Band & Footer",
      cssVar: "--brand-obsidian",
      hex: "#101010",
      share: "18.3%"
    },
    {
      roleZh: "苹果浅灰功能卡片底",
      roleEn: "Apple Soft Gray Surface",
      cssVar: "--brand-surface",
      hex: "#F5F5F7",
      share: "15.0%"
    },
    {
      roleZh: "标志性暖琥珀金主视觉",
      roleEn: "Warm Amber Hero Glow",
      cssVar: "--brand-amber",
      hex: "#FEB85C",
      share: "3.6%"
    },
    {
      roleZh: "系统蓝胶囊行动按钮",
      roleEn: "Apple Blue Pill Accent",
      cssVar: "--brand-accent",
      hex: "#0A84FF",
      share: "0.5%"
    },
    {
      roleZh: "深栗棕琥珀文字对比",
      roleEn: "Deep Espresso Contrast",
      cssVar: "--brand-espresso",
      hex: "#513705",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "60px",
      weight: "700",
      lineHeight: "62px (1.03)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1.03; letter-spacing: -0.02em; color: #101010;"
    },
    {
      level: "H2 Section",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "54px",
      weight: "700",
      lineHeight: "56px (1.04)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 54px; font-weight: 700; line-height: 1.04; letter-spacing: -0.02em; color: #101010;"
    },
    {
      level: "Body Copy",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; line-height: 1.5; color: #48484A;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; color: #0066CC;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "系统蓝全圆角胶囊主钮",
      targetEn: "Full-Pill Blue Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 32px · padding: 0 20px",
      cssSnippet: "height: 32px; padding: 0 20px; border-radius: 9999px; background: #0066CC; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "浅灰原生质感设备展示框",
      targetEn: "Soft Gray Showcase Frame",
      radius: "20px",
      border: "1px solid rgba(16, 16, 16, 0.06)",
      shadow: "none",
      extra: "background: #F5F5F7",
      cssSnippet: "background: #F5F5F7; border: 1px solid rgba(16,16,16,0.06); border-radius: 20px;"
    },
    {
      targetZh: "琥珀金暖调视觉底卡",
      targetEn: "Warm Amber Highlight Card",
      radius: "20px",
      border: "none",
      shadow: "none",
      extra: "background: #FEB85C",
      cssSnippet: "background: #FEB85C; border-radius: 20px; color: #513705;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "系统蓝胶囊主按钮",
      targetEn: "System Blue Pill CTA",
      restBg: "#0066CC",
      restBorder: "#0066CC",
      restColor: "#FFFFFF",
      hoverBg: "#0055AA",
      hoverBorder: "#0055AA",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".paste-cta { background: #0066CC; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.paste-cta:hover { background: #0055AA; }"
    },
    {
      targetZh: "浅灰描边次级按钮",
      targetEn: "Soft Gray Secondary Pill",
      restBg: "#F5F5F7",
      restBorder: "#D1D1D6",
      restColor: "#101010",
      hoverBg: "#E5E5EA",
      hoverBorder: "#AEAEB2",
      hoverColor: "#101010",
      transition: "150ms ease",
      cssSnippet: ".paste-ghost { background: #F5F5F7; border: 1px solid #D1D1D6; color: #101010; border-radius: 9999px; transition: all 150ms ease; }\n.paste-ghost:hover { background: #E5E5EA; }"
    }
  ]
};
