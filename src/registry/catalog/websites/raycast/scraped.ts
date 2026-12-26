import type { CatalogScrapedData } from "@/core/design-md";

export const raycastScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.raycast.com/",
      desktopImg: "/catalog/raycast/pages/home-desktop.jpg",
      mobileImg: "/catalog/raycast/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮石墨玻璃顶栏",
          nameEn: "Floating Glass Navbar",
          layoutZh: "三段悬浮栏",
          layoutEn: "Floating 3-Zone",
          noteZh: "实测高度 84px，圆角暗色玻璃胶囊内排布猩红星标、精简导航与高反差纯白 Download 按钮。",
          noteEn: "Measured 84px floating dark-glass header housing crimson mark, quiet links, and white Download pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.59 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "斜切猩红光束首屏与启动器实景",
          nameEn: "Crimson Beam Hero & Launcher Stage",
          layoutZh: "居中首屏叠框",
          layoutEn: "Centered + Stage",
          noteZh: "斜向噪点猩红光束衬托 64px 居中主标题与纯白 Download for Mac 按钮，下方嵌入真实 macOS 命令面板。",
          noteEn: "Diagonal grainy crimson beams framing 64px Inter 600 copy, white Mac CTA, and live macOS launcher window.",
          bounds: {
            desktop: { topPct: 0.59, heightPct: 16.41 },
            mobile: { topPct: 0.49, heightPct: 14.51 }
          }
        },
        {
          index: "03",
          nameZh: "插件生态卡片带与 AI 虚拟助手",
          nameEn: "Extension Cards & AI Assistant",
          layoutZh: "横滑卡加便当",
          layoutEn: "Carousel + Bento",
          noteZh: "并排展示 Linear、Google Translate、Spotify 插件彩色微光卡，随后以暗色三格便当框演示 AI 对话。",
          noteEn: "Vibrant Linear, Translate, and Spotify extension cards followed by a 3-pane Raycast AI assistant bento.",
          bounds: {
            desktop: { topPct: 17, heightPct: 33 },
            mobile: { topPct: 15, heightPct: 34 }
          }
        },
        {
          index: "04",
          nameZh: "极客背书、快捷片段与开发者工具",
          nameEn: "Testimonials, Snippets & Dev SDK",
          layoutZh: "背书加网格",
          layoutEn: "Quotes + Dev Grid",
          noteZh: "串联行业创始人语录、快捷键帽演示、社区动态与冷蓝微光开发者 API 模块。",
          noteEn: "Combines founder quotes, keycap snippet demos, community feed, and blue-accented developer SDK cards.",
          bounds: {
            desktop: { topPct: 50, heightPct: 39.5 },
            mobile: { topPct: 49, heightPct: 37 }
          }
        },
        {
          index: "05",
          nameZh: "背光键盘转化区与六列目录页脚",
          nameEn: "Backlit Keyboard CTA & Footer",
          layoutZh: "键盘转化页脚",
          layoutEn: "Keyboard + Footer",
          noteZh: "俯视暗黑发光快捷键盘配居中下载按钮，底部浮现猩红光冠与六列目录订阅页脚。",
          noteEn: "Top-down backlit keyboard CTA above a crimson-crowned 6-column directory and newsletter footer.",
          bounds: {
            desktop: { topPct: 89.5, heightPct: 10.5 },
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
      url: "https://www.raycast.com/pricing",
      desktopImg: "/catalog/raycast/pages/pricing-desktop.webp",
      mobileImg: "/catalog/raycast/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮石墨玻璃顶栏",
          nameEn: "Floating Glass Navbar",
          layoutZh: "三段悬浮栏",
          layoutEn: "Floating 3-Zone",
          noteZh: "高度 76px，跨页面维持一致的圆角暗黑玻璃顶栏与高反差下载入口。",
          noteEn: "76px floating dark-glass navigation bar consistent across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.97 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "三档套餐卡与企业定制横卡",
          nameEn: "3-Tier Cards & Enterprise Banner",
          layoutZh: "三列加横卡",
          layoutEn: "3-Col + Wide Card",
          noteZh: "Free（$0）、Pro+（$16，高反差纯白主钮）与 Teams Pro+（$20）三列并立，下方横跨 Enterprise 安全合规卡。",
          noteEn: "Free ($0), Pro+ ($16 with solid white CTA), and Teams Pro+ ($20) above a full-width Enterprise compliance card.",
          bounds: {
            desktop: { topPct: 0.97, heightPct: 26.03 },
            mobile: { topPct: 0.72, heightPct: 37.28 }
          }
        },
        {
          index: "03",
          nameZh: "五列全量特性对账矩阵表",
          nameEn: "5-Column Feature Comparison Table",
          layoutZh: "五列细线矩阵",
          layoutEn: "5-Col Matrix",
          noteZh: "以极暗 1px 水平细线逐行对比 AI 额度、云同步、团队权限与安全控制。",
          noteEn: "Crisp 1px-divided dark comparison table spanning Free, Pro, Teams Free, Teams Pro, and Enterprise.",
          bounds: {
            desktop: { topPct: 27, heightPct: 45 },
            mobile: { topPct: 38, heightPct: 32 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题折叠组与猩红冠顶页脚",
          nameEn: "Accordion FAQs & Crimson Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + 6-Col",
          noteZh: "11 条折叠问答解答个人免费与 AI 模型规则，底部收束至猩红斜光与六列页脚。",
          noteEn: "Collapsible FAQ stack leading into the signature crimson-beam crest and 6-column footer.",
          bounds: {
            desktop: { topPct: 72, heightPct: 28 },
            mobile: { topPct: 70, heightPct: 30 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://www.raycast.com/changelog",
      desktopImg: "/catalog/raycast/pages/changelog-desktop.jpg",
      mobileImg: "/catalog/raycast/pages/changelog-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮石墨玻璃顶栏",
          nameEn: "Floating Glass Navbar",
          layoutZh: "三段悬浮栏",
          layoutEn: "Floating 3-Zone",
          noteZh: "高度 76px，保持全站统一的暗黑悬浮导航架构。",
          noteEn: "76px floating dark-glass navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.45 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "左版本号轴与长篇图文发布流",
          nameEn: "Version Rail & Illustrated Releases",
          layoutZh: "左轴右详单",
          layoutEn: "Rail + Notes",
          noteZh: "左侧猩红胶囊标注版本号与日期，右侧配 16:9 暗色特性海报并按 New / Improvements / Fixes 详列更新。",
          noteEn: "Crimson version badges on the left paired with dark feature banners and categorized release bullets.",
          bounds: {
            desktop: { topPct: 0.45, heightPct: 93.55 },
            mobile: { topPct: 0.46, heightPct: 83.54 }
          }
        },
        {
          index: "03",
          nameZh: "分页器与猩红光束六列页脚",
          nameEn: "Pagination & Crimson Footer",
          layoutZh: "分页加页脚",
          layoutEn: "Pager + Footer",
          noteZh: "等宽数字分页条衔接底部斜向猩红光冠与六列全站目录。",
          noteEn: "Compact page-number strip transitioning into the crimson-crowned 6-column footer.",
          bounds: {
            desktop: { topPct: 94, heightPct: 6 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    },
    {
      id: "pro",
      titleZh: "专业版特性",
      titleEn: "Raycast Pro",
      path: "/pro",
      url: "https://www.raycast.com/pro",
      desktopImg: "/catalog/raycast/pages/pro-desktop.jpg",
      mobileImg: "/catalog/raycast/pages/pro-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮石墨玻璃顶栏",
          nameEn: "Floating Glass Navbar",
          layoutZh: "三段悬浮栏",
          layoutEn: "Floating 3-Zone",
          noteZh: "高度 76px，与 Pro 金属棱镜光束首屏无缝融合。",
          noteEn: "76px floating glass header blending into the metallic Pro prism hero.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.73 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "金属棱镜首屏与多模型横评矩阵",
          nameEn: "Prism Hero & Multi-Model Matrix",
          layoutZh: "棱镜加对账表",
          layoutEn: "Hero + AI Matrix",
          noteZh: "冷银斜向光束引出 AI 对话实景，下方以可视化速度与智能度点阵对比十余款主流大模型。",
          noteEn: "Silver-blue prism hero above an AI chat stage and dot-matrix speed/intelligence benchmark table.",
          bounds: {
            desktop: { topPct: 0.73, heightPct: 45.27 },
            mobile: { topPct: 0.49, heightPct: 43.51 }
          }
        },
        {
          index: "03",
          nameZh: "云同步、剪贴板与自定义主题便当格",
          nameEn: "Cloud Sync, Clipboard & Themes Bento",
          layoutZh: "三列加双栏卡",
          layoutEn: "3-Col + Split",
          noteZh: "以精致微距点阵图与调色盘浮窗展示跨设备云同步、无限剪贴板历史与窗口管理。",
          noteEn: " tactile dot-matrix bento cards highlighting Cloud Sync, Clipboard History, Window Management, and Themes.",
          bounds: {
            desktop: { topPct: 46, heightPct: 24 },
            mobile: { topPct: 44, heightPct: 24 }
          }
        },
        {
          index: "04",
          nameZh: "内嵌套餐选择、问答与页脚",
          nameEn: "Embedded Plans, FAQ & Footer",
          layoutZh: "三档卡加页脚",
          layoutEn: "Plans + Footer",
          noteZh: "页内直接提供三档套餐对比卡与常见问题，收口于标志性猩红光束页脚。",
          noteEn: "Inline 3-tier pricing selector and Pro FAQs anchored by the crimson-crowned footer.",
          bounds: {
            desktop: { topPct: 70, heightPct: 30 },
            mobile: { topPct: 68, heightPct: 32 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "raycast-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 84px (y: 0px)",
      img: "/catalog/raycast/sections/01-header.webp",
      nameZh: "悬浮石墨玻璃顶栏",
      nameEn: "Floating Dark-Glass Header",
      noteZh: "实测高度 84px，圆角暗色毛玻璃外框内嵌猩红品牌标、低饱和导航与纯白下载胶囊。",
      noteEn: "Measured 84px floating dark-glass header with crimson logo mark, muted links, and stark white CTA."
    },
    {
      id: "raycast-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 84px)",
      img: "/catalog/raycast/sections/02-hero.webp",
      nameZh: "斜切猩红光束首屏舞台",
      nameEn: "Diagonal Crimson Beam Hero",
      noteZh: "首屏以颗粒感斜向猩红光柱衬托 64px 居中白字标题、纯白 Download for Mac 按钮与等宽 Homebrew 指引。",
      noteEn: "Grainy diagonal crimson light beams framing 64px Inter 600 display copy, white Mac CTA, and monospace Homebrew hint."
    },
    {
      id: "raycast-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1380px)",
      img: "/catalog/raycast/sections/03-section.webp",
      nameZh: "macOS 命令启动器实景窗",
      nameEn: "Live macOS Command Launcher Stage",
      noteZh: "完整还原 macOS 菜单栏与暗黑毛玻璃命令面板，展示 #FF6363 色板预览与微距内高光边。",
      noteEn: "Showcases the macOS menu bar and dark glass command palette inspecting #FF6363 coral-red swatches."
    },
    {
      id: "raycast-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3060px)",
      img: "/catalog/raycast/sections/04-section.webp",
      nameZh: "三列高质感插件生态卡片",
      nameEn: "3-Column Extension Ecosystem Cards",
      noteZh: "以克制品牌微光底纹并列呈现 Linear、Google Translate 与 Spotify 快捷插件实景。",
      noteEn: "Displays Linear, Google Translate, and Spotify command extensions with subtle brand-tinted dark glass."
    },
    {
      id: "raycast-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 90px)",
      img: "/catalog/raycast/sections/05-pricing-tiers.webp",
      nameZh: "三档暗色玻璃定价矩阵",
      nameEn: "3-Tier Dark Glass Pricing Grid",
      noteZh: "Free / Pro+ / Teams Pro+ 三列暗色细框卡并立，仅在主推 Pro+ 档点亮唯一纯白实心主按钮。",
      noteEn: "3-column dark glass pricing grid reserving the high-contrast solid white CTA strictly for Pro+."
    },
    {
      id: "raycast-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 13341px)",
      img: "/catalog/raycast/sections/06-footer.webp",
      nameZh: "猩红光冠六列目录与订阅页脚",
      nameEn: "Crimson-Crowned 6-Column Footer",
      noteZh: "页脚上沿升起一抹标志性斜切红光，下方规整排布六列导航目录与邮件订阅输入框。",
      noteEn: "Crowned by a subtle crimson light crest above 6 clean directory columns and newsletter signup."
    }
  ],
  measuredColors: [
    {
      roleZh: "深黑曜石主画布",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--brand-canvas",
      hex: "#07080A",
      share: "52.8%"
    },
    {
      roleZh: "高反差纯白主字钮",
      roleEn: "Pure White Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "20.7%"
    },
    {
      roleZh: "纯黑底景与遮罩",
      roleEn: "Deep Void Backdrop",
      cssVar: "--brand-void",
      hex: "#000000",
      share: "8.9%"
    },
    {
      roleZh: "猩红光柱品牌焦色",
      roleEn: "Crimson Beam Accent",
      cssVar: "--brand-accent",
      hex: "#D72A2A",
      share: "5.8%"
    },
    {
      roleZh: "珊瑚红高光描边",
      roleEn: "Coral Red Rim Accent",
      cssVar: "--brand-coral",
      hex: "#FF6363",
      share: "4.6%"
    },
    {
      roleZh: "石墨面板卡片底",
      roleEn: "Graphite Panel Surface",
      cssVar: "--brand-surface",
      hex: "#111214",
      share: "4.2%"
    },
    {
      roleZh: "暗灰 1px 结构边",
      roleEn: "Dark Structural Border",
      cssVar: "--brand-border",
      hex: "#2F3031",
      share: "3.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "64px",
      weight: "600",
      lineHeight: "70.4px (1.10)",
      tracking: "-1.6px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 64px; font-weight: 600; line-height: 1.1; letter-spacing: -0.025em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "32px",
      weight: "500",
      lineHeight: "38.4px (1.20)",
      tracking: "-0.8px (-0.025em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 32px; font-weight: 500; line-height: 1.2; letter-spacing: -0.025em; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "500",
      lineHeight: "28px (1.40)",
      tracking: "0.2px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 500; line-height: 1.4; color: #E2E2E6;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.54; color: #9C9C9D;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "高反差纯白下载主钮（Download for Mac）",
      targetEn: "High-Contrast White CTA",
      radius: "10px",
      border: "1px solid rgba(255,255,255,0.9)",
      shadow: "0 8px 28px rgba(0,0,0,0.45)",
      extra: "height: 44px · bg: #FFFFFF · ink: #07080A",
      cssSnippet: "height: 44px; padding: 0 20px; border-radius: 10px; background: #FFFFFF; color: #07080A; font-weight: 600;"
    },
    {
      targetZh: "深石墨玻璃悬浮顶栏",
      targetEn: "Dark Glass Top Bar",
      radius: "12px",
      border: "1px solid rgba(255,255,255,0.08)",
      shadow: "none",
      extra: "height: 64px · bg: rgba(7,8,10,0.75)",
      cssSnippet: "height: 64px; border-radius: 12px; background: rgba(7,8,10,0.75); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.08);"
    },
    {
      targetZh: "命令面板与定价暗玻卡片",
      targetEn: "Launcher & Tier Dark Card",
      radius: "14px",
      border: "1px solid rgba(255,255,255,0.08)",
      shadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 24px 60px rgba(0,0,0,0.6)",
      extra: "bg: #111214 · inner top rim highlight",
      cssSnippet: "border-radius: 14px; background: #111214; border: 1px solid rgba(255,255,255,0.08); box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 24px 60px rgba(0,0,0,0.6);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白下载主按钮",
      targetEn: "Primary White CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#07080A",
      hoverBg: "#E8E8EC",
      hoverBorder: "#E8E8EC",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".raycast-cta { background: #FFFFFF; color: #07080A; border-radius: 10px; transition: background-color 150ms ease, transform 150ms ease; }\n.raycast-cta:hover { background: #E8E8EC; transform: translateY(-1px); }"
    },
    {
      targetZh: "顶栏导航菜单链接",
      targetEn: "Dark Header Nav Link",
      restBg: "#07080A",
      restBorder: "#07080A",
      restColor: "#9C9C9D",
      hoverBg: "#111214",
      hoverBorder: "#1B1C1E",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".raycast-nav { color: #9C9C9D; transition: color 150ms ease; }\n.raycast-nav:hover { color: #FFFFFF; }"
    }
  ]
};
