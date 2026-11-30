import type { CatalogScrapedData } from "@/core/design-md";

export const evidenceScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1240px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://evidence.dev/",
      desktopImg: "/catalog/evidence/pages/home-desktop.jpg",
      mobileImg: "/catalog/evidence/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "52px 纸白极简顶栏与炭黑胶囊注册键",
          nameEn: "52px Paper-White Minimal Header & Obsidian Pill CTA",
          layoutZh: "左衬线 evidence 徽标 + 中部精简导航 + 右 #171717 胶囊 Get started",
          layoutEn: "Left Serif Mark + Center Links + Right #171717 Pill Get Started",
          noteZh: "52px 轻盈纸白 #FCFCFC 顶栏仅保留产品、定价、文档与 9999px 全圆角炭黑 Get started 按钮。",
          noteEn: "A featherweight 52px #FCFCFC paper-white navbar featuring the serif evidence wordmark and a 9999px charcoal Get started pill.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.67
            },
            mobile: {
              topPct: 0,
              heightPct: 0.67
            }
          }
        },
        {
          index: "02",
          nameZh: "黑白灰双阶 48px Geist 主标与双栏 BI-as-Code 实景窗口",
          nameEn: "Two-Tone 48px Geist Hero & Dual-Pane BI-as-Code Workspace Preview",
          layoutZh: "左黑灰双色 48px Geist 主标 + 双胶囊 CTA + 右侧新品标签 + 下方实景双栏报告台",
          layoutEn: "Left Black/Gray 48px Geist Hero + Dual Pill CTAs + Dual-Pane Live BI Window",
          noteZh: "首屏以 #000000 实黑与 #A3A3A3 浅灰自然分段呈现「Business intelligence / for teams and agents」，下方直接展示清晰白底 1px 描边双栏工作台（左侧智能体对话 + 右侧天蓝趋势折线与关键发现表）。",
          noteEn: "Splits the 48px Geist 500 headline across #000000 black and #A3A3A3 silver above a crisp white dual-pane BI workspace pairing agent chat with sky-blue trend sparklines.",
          bounds: {
            desktop: {
              topPct: 0.67,
              heightPct: 14.51
            },
            mobile: {
              topPct: 0.67,
              heightPct: 15.33
            }
          }
        },
        {
          index: "03",
          nameZh: "Everything as Code：SQL + Markdown 报表工程段",
          nameEn: "Everything as Code: SQL + Markdown Report Engineering",
          layoutZh: "纸白编辑分栏 + 代码编辑器与渲染报表联动",
          layoutEn: "Paper-White Editorial Split + SQL/Markdown to Report Preview",
          noteZh: "阐述用纯 SQL 与 Markdown 编写可版本控制、支持 Git Review 与 CI 部署的数据应用范式。",
          noteEn: "Illustrates writing version-controlled data apps in SQL and Markdown with Git review and automated deploys.",
          bounds: {
            desktop: {
              topPct: 15.18,
              heightPct: 18.43
            },
            mobile: {
              topPct: 16,
              heightPct: 18
            }
          }
        },
        {
          index: "04",
          nameZh: "Analytics Agent 智能分析代理与可复用数据看板段",
          nameEn: "Analytics Agent & Interactive Data Dashboards",
          layoutZh: "极简灰框多卡片 + 真实图表组件预览",
          layoutEn: "Minimal Hairline Cards + Real Chart Component Previews",
          noteZh: "展示受治理指标语义层如何让 AI 分析代理直接生成可审计图表与高密度业务仪表盘。",
          noteEn: "Shows how governed metric definitions power auditable AI analytics agents and crisp interactive dashboards.",
          bounds: {
            desktop: {
              topPct: 33.61,
              heightPct: 29.92
            },
            mobile: {
              topPct: 34,
              heightPct: 30
            }
          }
        },
        {
          index: "05",
          nameZh: "嵌入式客户分析、企业安全开源与纸白页脚",
          nameEn: "Customer Analytics, Enterprise Open-Source & Paper-White Footer",
          layoutZh: "特性分栏 + 开源社区行动区 + 极简浅色页脚",
          layoutEn: "Enterprise Grid + Open-Source CTA + Minimal Light Footer",
          noteZh: "收束客户嵌入式分析、开源核心仓、模板库、文档中心与公司导航。",
          noteEn: "Concludes with customer-facing analytics, open-source core, templates, documentation, and minimal footer.",
          bounds: {
            desktop: {
              topPct: 63.53,
              heightPct: 36.47
            },
            mobile: {
              topPct: 64,
              heightPct: 36
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://evidence.dev/pricing",
      desktopImg: "/catalog/evidence/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/evidence/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "品牌顶部导航栏",
          nameEn: "Global Navigation Bar",
          layoutZh: "品牌标识 + 主导航链接 + 核心行动按钮",
          layoutEn: "Brand Mark + Primary Links + Action CTA",
          noteZh: "固定于页面顶部的导航条（约 76px），承接核心文档、定价与登录注册入口。",
          noteEn: "Top navigation bar (~76px) anchoring brand mark, navigation links, and primary sign-up CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.48
            },
            mobile: {
              topPct: 0,
              heightPct: 1.08
            }
          }
        },
        {
          index: "02",
          nameZh: "开源核心 / 团队云 / 企业三档定价卡",
          nameEn: "Open Source / Team / Enterprise Pricing Cards",
          layoutZh: "纸白顶栏 + 三栏黑白灰阶极简定价卡",
          layoutEn: "Paper-White Header + Monochrome 3-Tier Cards",
          noteZh: "以纯粹无装饰的黑白灰阶区分开源免费自托管、托管云按查看者计费及企业级权限治理。",
          noteEn: "Distinguishes free open-source self-hosting, hosted team plans, and enterprise governance in stark monochrome cards.",
          bounds: {
            desktop: {
              topPct: 1.48,
              heightPct: 18.17
            },
            mobile: {
              topPct: 1.08,
              heightPct: 20.92
            }
          }
        },
        {
          index: "03",
          nameZh: "全量功能对比表、常见问答与极简纸白页脚",
          nameEn: "Full Feature Comparison Matrix, FAQ & Paper-White Footer",
          layoutZh: "极细灰线对照表 + 常见问答 + 纸白页脚",
          layoutEn: "Hairline Comparison Matrix + FAQ + Paper-White Footer",
          noteZh: "以极简表格逐项核对数据源连接器、定时刷新、SSO 与自托管部署细则，衔接底部导航。",
          noteEn: "Maps data connectors, scheduled builds, SSO, and self-hosting capabilities cleanly above the footer.",
          bounds: {
            desktop: {
              topPct: 19.65,
              heightPct: 80.35
            },
            mobile: {
              topPct: 22,
              heightPct: 78
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "evidence-sec-01",
      index: "01",
      nameZh: "黑白灰双阶 48px Geist 主标与双栏 BI 实景窗口",
      nameEn: "Two-Tone 48px Geist Hero & Dual-Pane BI Workspace",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/evidence/sections/hero.jpg",
      noteZh: "#FCFCFC 纸白画布配黑灰双色 48px Geist 标题、#171717 炭黑全圆角胶囊按钮与高拟真双栏智能体报表预览窗口。",
      noteEn: "#FCFCFC paper-white canvas combining a black/silver 48px Geist headline, #171717 pill CTA, and a crisp dual-pane BI-as-code preview."
    },
    {
      id: "evidence-sec-02",
      index: "02",
      nameZh: "Everything as Code：SQL + Markdown 报表开发体验",
      nameEn: "Everything as Code: SQL + Markdown Report Workflow",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/evidence/sections/features.jpg",
      noteZh: "在 #FFFFFF 与 #F5F5F5 极简中性面中演示纯文本 SQL 查询实时编译为可交互出版级数据报告。",
      noteEn: "Demonstrates plain SQL and Markdown compiling into publication-grade interactive reports inside #FFFFFF and #F5F5F5 surfaces."
    },
    {
      id: "evidence-sec-03",
      index: "03",
      nameZh: "AI 分析代理与高密度业务图表组件展示",
      nameEn: "Analytics Agent & Publication-Grade Chart Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/evidence/sections/showcase.jpg",
      noteZh: "突出无噪音的细线折线图、增长表格与语义层审计能力，让数据本身而非装饰成为视觉主角。",
      noteEn: "Highlights noise-free sparklines, growth tables, and auditable metric layers where data takes center stage."
    },
    {
      id: "evidence-sec-04",
      index: "04",
      nameZh: "开源社区行动区与纸白极简页脚",
      nameEn: "Open-Source CTA & Paper-White Minimal Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/evidence/sections/footer.jpg",
      noteZh: "保持 #FCFCFC 纸白与 #E5E5E5 细线收束文档、模板、GitHub 开源生态与企业入口。",
      noteEn: "Wraps up on #FCFCFC paper white with #E5E5E5 borders linking docs, templates, GitHub, and enterprise."
    }
  ],
  measuredColors: [
    {
      roleZh: "纸白编辑主画布",
      roleEn: "Paper-White Main Canvas",
      cssVar: "--brand-canvas",
      hex: "#FCFCFC",
      share: "52.0%"
    },
    {
      roleZh: "纯净卡片白面",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "22.5%"
    },
    {
      roleZh: "极浅中灰次级容器",
      roleEn: "Neutral-100 Soft Panel",
      cssVar: "--brand-elevated",
      hex: "#F5F5F5",
      share: "9.0%"
    },
    {
      roleZh: "炭黑主行动按钮色",
      roleEn: "Obsidian Charcoal Primary CTA",
      cssVar: "--brand-accent",
      hex: "#171717",
      share: "4.8%"
    },
    {
      roleZh: "纯黑主标题实墨",
      roleEn: "Pure Black Primary Ink",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "3.9%"
    },
    {
      roleZh: "银灰双阶副标色",
      roleEn: "Silver Secondary Headline Ink",
      cssVar: "--brand-silver",
      hex: "#A3A3A3",
      share: "3.2%"
    },
    {
      roleZh: "中灰阅读正文色",
      roleEn: "Neutral-500 Body Copy",
      cssVar: "--brand-muted",
      hex: "#525252",
      share: "2.6%"
    },
    {
      roleZh: "1px 细灰框分割线",
      roleEn: "1px Neutral-200 Hairline",
      cssVar: "--brand-border",
      hex: "#E5E5E5",
      share: "2.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "48px",
      weight: "500",
      lineHeight: "52px (1.08)",
      tracking: "-1.2px",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.08; letter-spacing: -1.2px; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "36px",
      weight: "500",
      lineHeight: "42px (1.17)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 1.17; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #525252;"
    },
    {
      level: "SQL & Report Code",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist Mono\", monospace; font-size: 13px; font-weight: 400; color: #404040;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "炭黑 9999px 全圆角胶囊主按钮（Get started）",
      targetEn: "Obsidian 9999px Full-Pill Primary CTA",
      radius: "9999px",
      border: "1px solid #171717",
      shadow: "none",
      extra: "background: #171717 · color: #FFFFFF · fontSize: 14px",
      cssSnippet: "padding: 8px 18px; border-radius: 9999px; background: #171717; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "纯白细描边胶囊次级按钮（Book a demo）",
      targetEn: "White Hairline-Bordered Secondary Pill",
      radius: "9999px",
      border: "1px solid #E5E5E5",
      shadow: "0 1px 2px rgba(0, 0, 0, 0.04)",
      extra: "background: #FFFFFF · color: #171717",
      cssSnippet: "padding: 8px 18px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #E5E5E5; color: #171717;"
    },
    {
      targetZh: "双栏 BI-as-Code 实景报告窗口",
      targetEn: "Dual-Pane BI-as-Code Workspace Frame",
      radius: "12px",
      border: "1px solid #E5E7EB",
      shadow: "0 10px 32px rgba(0, 0, 0, 0.05)",
      extra: "background: #FFFFFF · crisp neutral chrome with sky-blue data line",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 12px; box-shadow: 0 10px 32px rgba(0,0,0,0.05);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "炭黑胶囊主行动按钮",
      targetEn: "Obsidian Pill Primary CTA",
      restBg: "#171717",
      restBorder: "#171717",
      restColor: "#FFFFFF",
      hoverBg: "#000000",
      hoverBorder: "#000000",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".ev-btn-primary { background: #171717; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.ev-btn-primary:hover { background: #000000; }"
    },
    {
      targetZh: "纯白细框次级按钮",
      targetEn: "White Outline Secondary Pill",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E5",
      restColor: "#171717",
      hoverBg: "#F5F5F5",
      hoverBorder: "#D4D4D4",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".ev-btn-secondary { background: #FFFFFF; border: 1px solid #E5E5E5; color: #171717; border-radius: 9999px; transition: all 150ms ease; }\n.ev-btn-secondary:hover { background: #F5F5F5; border-color: #D4D4D4; }"
    }
  ]
};
