import type { CatalogScrapedData } from "@/core/design-md";

export const playwrightScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1320px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://playwright.dev/",
      desktopImg: "/catalog/playwright/pages/home-desktop.webp",
      mobileImg: "/catalog/playwright/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浅白文档顶部导航栏",
          nameEn: "Light Global Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 60px，纯白底承载红绿双面具 Playwright 徽标、Docs / API / Community 频道，右侧排列语言切换、GitHub 与 Ctrl+K 检索框。",
          noteEn: "60px white Docusaurus navbar housing the dual-mask Playwright mark, route links, language switcher, theme toggle, and Ctrl+K search trigger.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.98 },
            mobile: { topPct: 0, heightPct: 1.16 }
          }
        },
        {
          index: "02",
          nameZh: "深石板蓝首屏英雄横幅",
          nameEn: "Dark Slate Hero Banner",
          layoutZh: "左对齐横幅",
          layoutEn: "Dark Hero",
          noteZh: "60px 粗体白字主标题点亮 #2EAD33 品牌绿关键词，配简洁副标、白底描边 Get started 按钮与 GitHub Star 计数徽章。",
          noteEn: "Deep #303846 slate banner highlighting Playwright in #2EAD33 emerald green with white bold copy, a Get started button, and GitHub star badge.",
          bounds: {
            desktop: { topPct: 1.98, heightPct: 19.77 },
            mobile: { topPct: 1.16, heightPct: 10.49 }
          }
        },
        {
          index: "03",
          nameZh: "三大产品入口三列概览",
          nameEn: "Test, CLI & MCP 3-Col Strip",
          layoutZh: "三列文字卡",
          layoutEn: "3-Col Intro",
          noteZh: "白底清爽并排 Playwright Test、Playwright CLI 与 Playwright MCP 三大模式说明、安装命令与文档跳转链接。",
          noteEn: "Clean white 3-column summary pairing Playwright Test, CLI, and MCP descriptions with inline install commands and docs links.",
          bounds: {
            desktop: { topPct: 21.75, heightPct: 11.59 },
            mobile: { topPct: 11.65, heightPct: 17.16 }
          }
        },
        {
          index: "04",
          nameZh: "专为测试设计的双栏网格",
          nameEn: "Built for Testing 2-Col Grid",
          layoutZh: "双列特性网",
          layoutEn: "2-Col Grid",
          noteZh: "浅灰背景（#F5F6F7）以两列紧凑排布自动等待、上下文隔离、抗脆弱定位器与并行分片四大核心特性。",
          noteEn: "#F5F6F7 tinted 2-column grid highlighting auto-wait, browser context isolation, resilient locators, and parallel sharding.",
          bounds: {
            desktop: { topPct: 33.34, heightPct: 13.48 },
            mobile: { topPct: 28.81, heightPct: 15.24 }
          }
        },
        {
          index: "05",
          nameZh: "面向 AI 代理的自动化区",
          nameEn: "Built for AI Agents Grid",
          layoutZh: "双列特性网",
          layoutEn: "2-Col Grid",
          noteZh: "纯白底展示无障碍语义快照、MCP Server、Token 高效 CLI 与会话仪表盘四项智能体测试能力。",
          noteEn: "Crisp white 2-column band presenting accessibility snapshots, MCP server, token-efficient CLI, and session dashboard features.",
          bounds: {
            desktop: { topPct: 46.82, heightPct: 12.62 },
            mobile: { topPct: 44.05, heightPct: 14.7 }
          }
        },
        {
          index: "06",
          nameZh: "强力工具链与跨浏览器墙",
          nameEn: "Tooling & Cross-Browser Strip",
          layoutZh: "特性加图标",
          layoutEn: "Grid + Icons",
          noteZh: "涵盖代码生成器、Trace 追踪与 VS Code 扩展，下方居中展示 Chrome / Edge / Firefox / Safari / Opera 彩色图标排。",
          noteEn: "Showcases Test Generator, Trace Viewer, and VS Code integration above the centered row of Chromium, Firefox, and WebKit browser icons.",
          bounds: {
            desktop: { topPct: 59.44, heightPct: 19.97 },
            mobile: { topPct: 58.75, heightPct: 16.67 }
          }
        },
        {
          index: "07",
          nameZh: "开源客户墙与三栏深灰页脚",
          nameEn: "Adopter Logos & Dark Footer",
          layoutZh: "徽标加三列",
          layoutEn: "Logos + 3-Col",
          noteZh: "展示 VS Code、Bing、Outlook、Disney+ Hotstar 等采用者标志，底部以 #303846 深石板三列页脚收尾。",
          noteEn: "Enterprise adopter logo grid leading into the #303846 dark slate 3-column Learn / Community / More footer.",
          bounds: {
            desktop: { topPct: 79.41, heightPct: 20.59 },
            mobile: { topPct: 75.42, heightPct: 24.58 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs/intro",
      url: "https://playwright.dev/docs/intro",
      desktopImg: "/catalog/playwright/pages/docs-desktop.webp",
      mobileImg: "/catalog/playwright/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浅白文档顶部导航栏",
          nameEn: "Light Docs Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 60px，保持跨频道一致的文档检索与版本切换入口。",
          noteEn: "60px white navigation bar retaining quick search, language, and theme switchers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.07 },
            mobile: { topPct: 0, heightPct: 0.98 }
          }
        },
        {
          index: "02",
          nameZh: "三栏安装指南与代码标签",
          nameEn: "3-Col Installation Guide",
          layoutZh: "三栏文档流",
          layoutEn: "3-Col Docs",
          noteZh: "经典 Docusaurus 三栏结构，含左侧章节树、中央 npm/yarn/pnpm 代码切换卡、深色终端输出与右侧页内锚点；移动端折叠菜单。",
          noteEn: "Classic 3-column documentation layout combining sidebar navigation, tabbed package-manager commands, HTML report visuals, and right-side TOC.",
          bounds: {
            desktop: { topPct: 1.07, heightPct: 93.54 },
            mobile: { topPct: 0.98, heightPct: 86.34 }
          }
        },
        {
          index: "03",
          nameZh: "三栏深石板蓝页脚",
          nameEn: "3-Column Dark Slate Footer",
          layoutZh: "三列目录格",
          layoutEn: "3-Col Footer",
          noteZh: "与首页统一的 #303846 深石板蓝页脚与微软版权声明。",
          noteEn: "Consistent #303846 dark slate sitemap footer and Microsoft copyright notice.",
          bounds: {
            desktop: { topPct: 94.61, heightPct: 5.39 },
            mobile: { topPct: 87.32, heightPct: 12.68 }
          }
        }
      ]
    },
    {
      id: "community",
      titleZh: "社区中心",
      titleEn: "Community",
      path: "/community/welcome",
      url: "https://playwright.dev/community/welcome",
      desktopImg: "/catalog/playwright/pages/community-desktop.webp",
      mobileImg: "/catalog/playwright/pages/community-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "浅白文档顶部导航栏",
          nameEn: "Light Global Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 60px，保持统一的顶栏导航秩序。",
          noteEn: "60px white global navigation bar anchoring the community section.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.64 },
            mobile: { topPct: 0, heightPct: 1.94 }
          }
        },
        {
          index: "02",
          nameZh: "社区资源导航与正文列表",
          nameEn: "Community Links & Guide",
          layoutZh: "三栏文档流",
          layoutEn: "3-Col Docs",
          noteZh: "系统索引 GitHub、Discord、LinkedIn、Stack Overflow、YouTube 与官方培训资源。",
          noteEn: "Clean documentation-style index connecting GitHub, Discord, Stack Overflow, YouTube, and training channels.",
          bounds: {
            desktop: { topPct: 2.64, heightPct: 84.07 },
            mobile: { topPct: 1.94, heightPct: 73.08 }
          }
        },
        {
          index: "03",
          nameZh: "三栏深石板蓝页脚",
          nameEn: "3-Column Dark Slate Footer",
          layoutZh: "三列目录格",
          layoutEn: "3-Col Footer",
          noteZh: "底部与首页、文档一致的三列深石板页脚。",
          noteEn: "Consistent 3-column dark slate footer across all Playwright pages.",
          bounds: {
            desktop: { topPct: 86.71, heightPct: 13.29 },
            mobile: { topPct: 75.02, heightPct: 24.98 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "playwright-sec-01",
      index: "01",
      nameZh: "浅白顶栏与深石板首屏",
      nameEn: "Navbar & Dark Slate Hero",
      selector: "<section>",
      bbox: "1440 × 660px (y: 0px)",
      img: "/catalog/playwright/sections/01-header.webp",
      noteZh: "60px 浅白导航栏下方紧接 #303846 深石板蓝英雄横幅，以 #2EAD33 翠绿突出 Playwright 品牌主词。",
      noteEn: "60px white navbar stacked atop a #303846 dark slate hero band accented with #2EAD33 emerald keyword highlighting."
    },
    {
      id: "playwright-sec-02",
      index: "02",
      nameZh: "测试 / CLI / MCP 三列概览",
      nameEn: "Test, CLI & MCP 3-Col Strip",
      selector: "<section>",
      bbox: "1440 × 352px (y: 660px)",
      img: "/catalog/playwright/sections/02-section.webp",
      noteZh: "干净利落的三列等宽白底排布，呈现三大核心工作流与安装文档直达入口。",
      noteEn: "Equal-width 3-column white overview introducing Playwright Test, CLI, and MCP with direct documentation links."
    },
    {
      id: "playwright-sec-03",
      index: "03",
      nameZh: "测试特性双列浅灰区块",
      nameEn: "Built for Testing 2-Col Band",
      selector: "<section>",
      bbox: "1440 × 409px (y: 1012px)",
      img: "/catalog/playwright/sections/03-section.webp",
      noteZh: "以 #F5F6F7 微灰底色分隔上下白区，两列居中呈现自动等待与抗脆弱定位等工程亮点。",
      noteEn: "#F5F6F7 surface contrast framing a balanced 2-column grid of core end-to-end testing guarantees."
    },
    {
      id: "playwright-sec-04",
      index: "04",
      nameZh: "AI 代理自动化双列区块",
      nameEn: "Built for AI Agents Band",
      selector: "<section>",
      bbox: "1440 × 383px (y: 1421px)",
      img: "/catalog/playwright/sections/04-section.webp",
      noteZh: "回归纯白底展示无障碍快照、MCP Server 与 Token 高效 CLI 能力。",
      noteEn: "Clean white 2-column band highlighting accessibility snapshots, MCP Server, and agent-ready CLI workflows."
    },
    {
      id: "playwright-sec-05",
      index: "05",
      nameZh: "强力开发工具链区块",
      nameEn: "Powerful Tooling Feature Band",
      selector: "<section>",
      bbox: "1440 × 313px (y: 1804px)",
      img: "/catalog/playwright/sections/05-section.webp",
      noteZh: "再次交替至 #F5F6F7 浅灰底色，聚焦录制生成器、Trace 调试器与 VS Code 插件。",
      noteEn: "Alternating #F5F6F7 surface presenting codegen, Trace Viewer, and VS Code debugging tools."
    },
    {
      id: "playwright-sec-06",
      index: "06",
      nameZh: "跨浏览器引擎支持图标带",
      nameEn: "Multi-Browser Engine Strip",
      selector: "<section>",
      bbox: "1440 × 293px (y: 2117px)",
      img: "/catalog/playwright/sections/06-section.webp",
      noteZh: "居中高辨识度排列 Chromium、Edge、Firefox、WebKit 与 Opera 五大内核图标及多语言链接。",
      noteEn: "Centered browser engine icon showcase pairing Chromium, Edge, Firefox, Safari, and Opera with Node/Python/.NET/Java links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白正文与导航底",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "42%"
    },
    {
      roleZh: "浅灰交替区块底色",
      roleEn: "Alternating Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F5F6F7",
      share: "28%"
    },
    {
      roleZh: "深石板英雄与页脚",
      roleEn: "Dark Slate Banner",
      cssVar: "--brand-slate",
      hex: "#303846",
      share: "18%"
    },
    {
      roleZh: "主标题深炭灰字色",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#1C1E21",
      share: "6%"
    },
    {
      roleZh: "正文辅助中性灰",
      roleEn: "Muted Neutral Gray",
      cssVar: "--brand-muted",
      hex: "#606770",
      share: "3%"
    },
    {
      roleZh: "边框与分割浅灰线",
      roleEn: "Hairline Divider Gray",
      cssVar: "--brand-border",
      hex: "#E3E3E7",
      share: "1.5%"
    },
    {
      roleZh: "品牌翠绿强调文字",
      roleEn: "Playwright Emerald Accent",
      cssVar: "--brand-accent",
      hex: "#1A7E1F",
      share: "1.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "60px",
      weight: "700",
      lineHeight: "75px (1.25)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1.25; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "28px",
      weight: "700",
      lineHeight: "35px (1.25)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 28px; font-weight: 700; line-height: 1.25; color: #1C1E21;"
    },
    {
      level: "Body Copy",
      detectedFamily: "system-ui",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "26px (1.62)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.62; color: #606770;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 14px; line-height: 1.57;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "首屏描边操作按钮（Get started）",
      targetEn: "Hero Outlined CTA Button",
      radius: "6px",
      border: "1px solid #EBEDF0",
      shadow: "none",
      extra: "height: 44px · padding: 0 24px",
      cssSnippet:
        "height: 44px; padding: 0 24px; border-radius: 6px; background: transparent; color: #FFFFFF; border: 1px solid #EBEDF0; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "顶栏 Ctrl+K 检索胶囊",
      targetEn: "Docs Search Pill Trigger",
      radius: "9999px",
      border: "1px solid #E3E3E7",
      shadow: "none",
      extra: "height: 36px · padding: 0 12px",
      cssSnippet:
        "height: 36px; padding: 0 12px; border-radius: 9999px; background: #F5F6F7; color: #606770; border: 1px solid #E3E3E7;"
    },
    {
      targetZh: "文档安装命令代码块",
      targetEn: "Docs Terminal Code Block",
      radius: "8px",
      border: "1px solid #E3E3E7",
      shadow: "0 1px 2px rgba(0, 0, 0, 0.06)",
      extra: "background: #F5F6F7",
      cssSnippet:
        "background: #F5F6F7; border: 1px solid #E3E3E7; border-radius: 8px; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "首屏白色描边按钮（Get started）",
      targetEn: "Hero Outlined Button",
      restBg: "#303846",
      restBorder: "#EBEDF0",
      restColor: "#FFFFFF",
      hoverBg: "#EBEDF0",
      hoverBorder: "#EBEDF0",
      hoverColor: "#1C1E21",
      transition: "180ms ease",
      cssSnippet:
        ".pw-hero-btn { background: transparent; color: #FFFFFF; border: 1px solid #EBEDF0; border-radius: 6px; transition: all 180ms ease; }\n.pw-hero-btn:hover { background: #EBEDF0; color: #1C1E21; }"
    },
    {
      targetZh: "正文翠绿文档链接（Get started / Docs）",
      targetEn: "Emerald Documentation Link",
      restBg: "#FFFFFF",
      restBorder: "#E3E3E7",
      restColor: "#1A7E1F",
      hoverBg: "#F5F6F7",
      hoverBorder: "#1A7E1F",
      hoverColor: "#15681A",
      transition: "150ms ease",
      cssSnippet:
        ".pw-link { color: #1A7E1F; transition: color 150ms ease; }\n.pw-link:hover { color: #15681A; text-decoration: underline; }"
    }
  ]
};
