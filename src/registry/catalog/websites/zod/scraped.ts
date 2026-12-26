import type { CatalogScrapedData } from "@/core/design-md";

export const zodScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://zod.dev/",
      desktopImg: "/catalog/zod/pages/home-desktop.webp",
      mobileImg: "/catalog/zod/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "三栏文档顶栏与搜索",
          nameEn: "Docs Topbar & Search",
          layoutZh: "单行轻量栏",
          layoutEn: "Topbar",
          noteZh: "移动端 104px 折叠顶栏呈现 Zod 蓝钻徽标与菜单入口，桌面端融入左侧边栏与顶部 Ctrl+K 搜索框。",
          noteEn: "Crisp mobile bar (104px) displaying the Zod diamond mark and drawer trigger; desktop integrates search into the sidebar shell.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.8 },
            mobile: { topPct: 0, heightPct: 1.81 }
          }
        },
        {
          index: "02",
          nameZh: "品牌主标与安装指南",
          nameEn: "Zod Intro & Install",
          layoutZh: "三栏文档框",
          layoutEn: "Docs Intro",
          noteZh: "在 #FAFAFA 柔白画布上居中呈现标志性蓝钻图标、30px Inter 粗标与简洁简介。",
          noteEn: "Calm #FAFAFA documentation canvas centering the blue diamond mark, bold 30px Inter title, and concise schema-validation pitch.",
          bounds: {
            desktop: { topPct: 1.8, heightPct: 33.6 },
            mobile: { topPct: 1.81, heightPct: 35.19 }
          }
        },
        {
          index: "03",
          nameZh: "生态集成与特性说明",
          nameEn: "Ecosystem & Features",
          layoutZh: "单栏正文流",
          layoutEn: "Prose + Code",
          noteZh: "展开 TypeScript 静态类型推导代码示例、零依赖说明与主流框架兼容清单。",
          noteEn: "Details TypeScript-first static inference, zero-dependency design, and rich framework integrations with crisp code blocks.",
          bounds: {
            desktop: { topPct: 35.4, heightPct: 36.2 },
            mobile: { topPct: 37.0, heightPct: 35.0 }
          }
        },
        {
          index: "04",
          nameZh: "赞助商墙与底部导航",
          nameEn: "Sponsors & Page Footer",
          layoutZh: "徽标加页脚",
          layoutEn: "Sponsors + Foot",
          noteZh: "居中展示 Trigger.dev、CodeRabbit 等白金赞助商标识与社区支持网格。",
          noteEn: "Spotlights Trigger.dev, CodeRabbit, and ecosystem sponsors above understated documentation navigation.",
          bounds: {
            desktop: { topPct: 71.6, heightPct: 28.4 },
            mobile: { topPct: 72.0, heightPct: 28.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "zod-sec-01",
      index: "01",
      nameZh: "文档首屏与蓝钻主标志",
      nameEn: "Docs Hero & Diamond Mark",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/zod/sections/01-div.webp",
      noteZh: "左树目录、中居中文档与右页内大纲组成现代极简 Fumadocs 三栏骨架。",
      noteEn: "Classic Fumadocs three-column skeleton balancing sidebar tree, central intro, and on-page outline."
    },
    {
      id: "zod-sec-02",
      index: "02",
      nameZh: "特性清单与代码说明区",
      nameEn: "Features & Code Overview",
      selector: "<section>",
      bbox: "1440 × 840px (y: 840px)",
      img: "/catalog/zod/sections/02-intro.webp",
      noteZh: "紧凑清晰的 #0A0A0A 黑字排版搭配轻灰细线边框代码块。",
      noteEn: "Sharp #0A0A0A prose rhythm framed by whisper-thin #E5E5E5 code containers."
    },
    {
      id: "zod-sec-03",
      index: "03",
      nameZh: "生态集成与快速指南",
      nameEn: "Ecosystem & Usage Guide",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1680px)",
      img: "/catalog/zod/sections/03-ecosystem.webp",
      noteZh: "以洋红（#B81481）细节高亮强调版本节点与生态链接。",
      noteEn: "Minimal #B81481 magenta highlights guiding readers through ecosystem integrations and Zod 4 notes."
    },
    {
      id: "zod-sec-04",
      index: "04",
      nameZh: "白金赞助商与社区徽标墙",
      nameEn: "Sponsors & Community Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3400px)",
      img: "/catalog/zod/sections/04-sponsors.webp",
      noteZh: "纯白底简洁排布 Trigger.dev、CodeRabbit 与多行社区赞助标识。",
      noteEn: "Clean white sponsor showcase highlighting Trigger.dev, CodeRabbit, and open-source supporters."
    }
  ],
  measuredColors: [
    {
      roleZh: "柔和纸白全局主画布",
      roleEn: "Soft Paper Canvas",
      cssVar: "--brand-canvas",
      hex: "#FAFAFA",
      share: "83.5%"
    },
    {
      roleZh: "纯净白代码与内容面",
      roleEn: "Pure White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "13.7%"
    },
    {
      roleZh: "浅灰搜索与标签底色",
      roleEn: "Soft Gray Control Fill",
      cssVar: "--brand-control",
      hex: "#F5F5F5",
      share: "1.9%"
    },
    {
      roleZh: "发丝级浅灰边框线条",
      roleEn: "Hairline Neutral Border",
      cssVar: "--brand-border",
      hex: "#E5E5E5",
      share: "0.5%"
    },
    {
      roleZh: "极深墨黑主正文文字",
      roleEn: "Deep Ink Black",
      cssVar: "--brand-ink",
      hex: "#0A0A0A",
      share: "0.5%"
    },
    {
      roleZh: "洋红版本高光强调色",
      roleEn: "Magenta Badge Accent",
      cssVar: "--brand-accent",
      hex: "#B81481",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "30px",
      weight: "700",
      lineHeight: "36px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 30px; font-weight: 700; line-height: 1.2; color: #0A0A0A;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "32px (1.33)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 24px; font-weight: 600; line-height: 1.33; color: #0A0A0A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 500; line-height: 1.43; color: #0A0A0A;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; line-height: 1.43; color: #737373;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "快捷键搜索触发按钮",
      targetEn: "Ctrl+K Search Trigger",
      radius: "8px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "height: 36px · bg #F5F5F5 · color #737373",
      cssSnippet:
        "height: 36px; padding: 0 10px; border-radius: 8px; background: #F5F5F5; border: 1px solid #E5E5E5; color: #737373;"
    },
    {
      targetZh: "轻边框文档代码示例卡",
      targetEn: "Hairline Code Card",
      radius: "10px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "bg #FFFFFF · clean padding",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #E5E5E5; border-radius: 10px; padding: 16px;"
    },
    {
      targetZh: "键盘快捷键角标（Ctrl K）",
      targetEn: "Keyboard Shortcut Chip",
      radius: "4px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "bg #FFFFFF · monospace 12px",
      cssSnippet:
        "border-radius: 4px; border: 1px solid #E5E5E5; background: #FFFFFF; font-family: \"JetBrains Mono\", monospace; font-size: 12px; padding: 1px 5px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "顶部快捷搜索框",
      targetEn: "Search Command Button",
      restBg: "#F5F5F5",
      restBorder: "#E5E5E5",
      restColor: "#737373",
      hoverBg: "#FFFFFF",
      hoverBorder: "#0A0A0A",
      hoverColor: "#0A0A0A",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".zod-search { background: #F5F5F5; border: 1px solid #E5E5E5; color: #737373; border-radius: 8px; transition: all 150ms ease; }\n.zod-search:hover { background: #FFFFFF; border-color: #0A0A0A; color: #0A0A0A; }"
    },
    {
      targetZh: "文档侧栏高亮链接",
      targetEn: "Sidebar Active Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#737373",
      hoverBg: "#F5F5F5",
      hoverBorder: "transparent",
      hoverColor: "#B81481",
      transition: "120ms ease",
      cssSnippet:
        ".zod-nav { color: #737373; border-radius: 6px; transition: all 120ms ease; }\n.zod-nav:hover { background: #F5F5F5; color: #B81481; }"
    }
  ]
};
