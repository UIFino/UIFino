import type { CatalogScrapedData } from "@/core/design-md";

export const tinybirdScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.tinybird.co/",
      desktopImg: "/catalog/tinybird/pages/home-desktop.jpg",
      mobileImg: "/catalog/tinybird/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "炭黑等宽终端顶栏与 0px 荧光薄荷主按钮",
          nameEn: "Carbon Monospace Navbar & 0px Neon-Mint CTA",
          layoutZh: "极简炭黑顶栏 + 方括号下拉项 + 0px 荧光绿键",
          layoutEn: "Minimal Carbon Header + Bracket Nav + 0px Mint CTA",
          noteZh: "#0A0A0A 炭黑顶栏以等宽字体排布 Product [+] / Resources [+] 终端风格导航项，右侧置 0px 绝对直角 #27F795 荧光薄荷绿 Sign up 按钮。",
          noteEn: "#0A0A0A carbon navbar styled with monospace bracket links (Product [+], Resources [+]) and a razor-sharp 0px #27F795 neon-mint Sign up CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.97
            },
            mobile: {
              topPct: 0,
              heightPct: 0.87
            }
          }
        },
        {
          index: "02",
          nameZh: "极速托管 ClickHouse 首屏与方括号场景切换条",
          nameEn: "Managed ClickHouse Hero & Terminal-Bracket Tab Bar",
          layoutZh: "居中 64px 标题 + 0px 荧光绿行动键 + 场景标签 + Canva 指标卡",
          layoutEn: "Centered 64px Hero + 0px Mint CTA + Bracket Tabs + Proof Card",
          noteZh: "居中 64px Roboto 400 清冷主标题配 #27F795 实心 0px Try for free 按钮，下方用 [SaaS / Dashboards] | [Observability] | [AI Analytics] 等宽方括号切换实时案例，高亮 165M+ 活跃用户与 54ms P99 延迟。",
          noteEn: "Centered 64px Roboto 400 headline with a 0px #27F795 Try for free CTA above monospace bracket tabs and a Canva case-study card showcasing 165M+ users and 54ms P99 latency.",
          bounds: {
            desktop: {
              topPct: 0.97,
              heightPct: 15.73
            },
            mobile: {
              topPct: 0.87,
              heightPct: 17.13
            }
          }
        },
        {
          index: "03",
          nameZh: "三步流式数据变 API 工程管道区",
          nameEn: "Streaming Data to Real-Time API Pipeline",
          layoutZh: "1px #262626 暗框 + 终端代码流 + 编码智能体模块",
          layoutEn: "1px #262626 Dark Frames + SQL-to-API Flow + Agent Block",
          noteZh: "拆解数据摄取、SQL 管道编排到秒级发布低延迟 API 端点的完整开发者工作流，并内置 Coding Agents 支持。",
          noteEn: "Walks through ingest, SQL pipe authoring, instant low-latency API publishing, and native coding-agent workflows.",
          bounds: {
            desktop: {
              topPct: 16.7,
              heightPct: 19.3
            },
            mobile: {
              topPct: 18,
              heightPct: 19
            }
          }
        },
        {
          index: "04",
          nameZh: "十亿级低延迟查询基准与极速开发体验段",
          nameEn: "Low-Latency Query Benchmarks & Developer Velocity",
          layoutZh: "荧光绿指标对照 + ClickHouse 内核性能演示",
          layoutEn: "Neon-Mint Metrics + ClickHouse Performance Showcase",
          noteZh: "以极简炭黑卡片将 ClickHouse 底层性能与现代云原生部署体验并置呈现。",
          noteEn: "Pairs raw ClickHouse query performance with Vercel-grade developer deployment velocity inside #151515 dark cards.",
          bounds: {
            desktop: {
              topPct: 36,
              heightPct: 26.15
            },
            mobile: {
              topPct: 37,
              heightPct: 26
            }
          }
        },
        {
          index: "05",
          nameZh: "企业级规模实证、客户证言与炭黑页脚",
          nameEn: "Enterprise Speed Proof, Testimonials & Carbon Footer",
          layoutZh: "多列案例卡 + 荧光绿大数字 + 终端风页脚",
          layoutEn: "Enterprise Cards + Mint KPIs + Terminal Footer",
          noteZh: "集中呈现高速交付客户实证，底部延续炭黑直角框架收束文档、CLI 与企业安全入口。",
          noteEn: "Showcases shipping-faster customer stories and closes with a square carbon footer linking docs, CLI, and security.",
          bounds: {
            desktop: {
              topPct: 62.15,
              heightPct: 37.85
            },
            mobile: {
              topPct: 63,
              heightPct: 37
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "tinybird-sec-01",
      index: "01",
      nameZh: "炭黑等宽首屏、荧光薄荷按钮与 Canva 指标卡",
      nameEn: "Carbon Mono Hero, Mint CTA & Canva Metrics Card",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/tinybird/sections/hero.jpg",
      noteZh: "#0A0A0A 炭黑主底配 64px 常规字重主标、0px 绝对直角 #27F795 荧光薄荷按钮与等宽方括号标签，下方直接切入 165M+ / 54ms 荧光绿大指标。",
      noteEn: "#0A0A0A carbon hero pairing 64px regular-weight display copy, 0px #27F795 neon-mint CTAs, monospace bracket tabs, and bold 165M+ / 54ms KPIs."
    },
    {
      id: "tinybird-sec-02",
      index: "02",
      nameZh: "流式管道至实时 API 开发者工作流",
      nameEn: "SQL Pipe to Real-Time API Workflow",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/tinybird/sections/features.jpg",
      noteZh: "以 #151515 暗灰直角面板配 1px #262626 描边与等宽代码演示三步上线实时分析接口。",
      noteEn: "Uses #151515 square panels bordered by 1px #262626 to demonstrate shipping real-time analytics APIs from SQL."
    },
    {
      id: "tinybird-sec-03",
      index: "03",
      nameZh: "ClickHouse 低延迟性能与云端开发体验区",
      nameEn: "ClickHouse Performance & Cloud DX Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/tinybird/sections/showcase.jpg",
      noteZh: "荧光薄荷绿 #27F795 折线与数字在极暗炭底上呈现凌厉高反差数据可视化。",
      noteEn: "High-contrast #27F795 neon-mint metrics and charts standing out sharply against the #0A0A0A carbon field."
    },
    {
      id: "tinybird-sec-04",
      index: "04",
      nameZh: "炭黑等宽终端风格底部页脚",
      nameEn: "Carbon Monospace Terminal Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/tinybird/sections/footer.jpg",
      noteZh: "以简洁等宽列头与直角分割线收束文档、定价与实时分析资源。",
      noteEn: "Concludes with monospace column headers and crisp hairline dividers across docs, pricing, and resources."
    }
  ],
  measuredColors: [
    {
      roleZh: "极炭黑实时终端画布",
      roleEn: "Deep Carbon Terminal Canvas",
      cssVar: "--brand-canvas",
      hex: "#0A0A0A",
      share: "68.5%"
    },
    {
      roleZh: "暗石墨卡片底板",
      roleEn: "Dark Graphite Card Surface",
      cssVar: "--brand-surface",
      hex: "#151515",
      share: "14.2%"
    },
    {
      roleZh: "荧光薄荷绿主行动色",
      roleEn: "Neon Mint Primary Accent",
      cssVar: "--brand-accent",
      hex: "#27F795",
      share: "6.4%"
    },
    {
      roleZh: "纯白核心标题墨",
      roleEn: "Crisp White Headline Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "4.1%"
    },
    {
      roleZh: "中性冷灰辅助正文",
      roleEn: "Neutral Gray Muted Ink",
      cssVar: "--brand-muted",
      hex: "#8D8D8D",
      share: "3.2%"
    },
    {
      roleZh: "暗炭结构细描边",
      roleEn: "Dark Hairline Border",
      cssVar: "--brand-border",
      hex: "#262626",
      share: "2.1%"
    },
    {
      roleZh: "中灰交互高亮框线",
      roleEn: "Mid-Charcoal Active Border",
      cssVar: "--brand-border-strong",
      hex: "#353535",
      share: "1.0%"
    },
    {
      roleZh: "终端窗口红黄绿指示点",
      roleEn: "Terminal Traffic-Light Coral",
      cssVar: "--brand-coral",
      hex: "#EC6D62",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Roboto",
      freeAlternative: "Inter",
      size: "64px",
      weight: "400",
      lineHeight: "70px (1.09)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", Roboto, sans-serif; font-size: 64px; font-weight: 400; line-height: 1.09; letter-spacing: -1.28px; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Roboto",
      freeAlternative: "Inter",
      size: "48px",
      weight: "400",
      lineHeight: "54px (1.13)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", Roboto, sans-serif; font-size: 48px; font-weight: 400; line-height: 1.13; color: #FFFFFF;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Roboto",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", Roboto, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #8D8D8D;"
    },
    {
      level: "Bracket Nav, Buttons & KPIs",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 14px; font-weight: 500; color: #27F795;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "0px 绝对直角荧光薄荷主按钮（Try for free）",
      targetEn: "0px Razor-Sharp Neon-Mint Primary CTA",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #27F795 · color: #0A0A0A · monospace label",
      cssSnippet: "padding: 12px 22px; border-radius: 0px; background: #27F795; color: #0A0A0A; font-family: \"JetBrains Mono\", monospace; font-weight: 500;"
    },
    {
      targetZh: "等宽方括号场景切换条（[SaaS / Dashboards]）",
      targetEn: "Monospace Bracket Tab Bar",
      radius: "0px",
      border: "1px solid #262626",
      shadow: "none",
      extra: "active text: #27F795 · inactive text: #8D8D8D",
      cssSnippet: "border: 1px solid #262626; border-radius: 0px; font-family: \"JetBrains Mono\", monospace; font-size: 13px;"
    },
    {
      targetZh: "暗石墨 1px 细线指标案例框",
      targetEn: "Dark Graphite 1px Proof Box",
      radius: "0px",
      border: "1px solid #262626",
      shadow: "none",
      extra: "background: #0F0F0F · #27F795 oversized numeric KPIs",
      cssSnippet: "background: #0F0F0F; border: 1px solid #262626; border-radius: 0px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "0px 荧光薄荷主按钮（Try for free）",
      targetEn: "0px Neon-Mint Primary CTA",
      restBg: "#27F795",
      restBorder: "transparent",
      restColor: "#0A0A0A",
      hoverBg: "#52FFAD",
      hoverBorder: "transparent",
      hoverColor: "#0A0A0A",
      transition: "140ms ease",
      cssSnippet: ".tb-btn-primary { background: #27F795; color: #0A0A0A; border-radius: 0px; transition: background-color 140ms ease; }\n.tb-btn-primary:hover { background: #52FFAD; }"
    },
    {
      targetZh: "无底荧光绿文字次按钮（Contact sales）",
      targetEn: "Minimal Mint Text Secondary CTA",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#27F795",
      hoverBg: "rgba(39, 247, 149, 0.1)",
      hoverBorder: "#27F795",
      hoverColor: "#52FFAD",
      transition: "140ms ease",
      cssSnippet: ".tb-btn-text { background: transparent; color: #27F795; border: 1px solid transparent; border-radius: 0px; transition: all 140ms ease; }\n.tb-btn-text:hover { background: rgba(39,247,149,0.1); border-color: #27F795; }"
    }
  ]
};
