import type { CatalogScrapedData } from "@/core/design-md";

export const ngrokScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ngrok.com/",
      desktopImg: "/catalog/ngrok/pages/home-desktop.webp",
      mobileImg: "/catalog/ngrok/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深黑单行导航顶栏",
          nameEn: "Dark Single-Row Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 76px，深曜石底配白色 ngrok 字标、等宽频道菜单与高反差纯白胶囊开始按钮。",
          noteEn: "76px dark navbar with white ngrok wordmark, monospace navigation links, and inverse white pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.3 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "居中大字首屏与彩色微线",
          nameEn: "Centered Hero & Color Rules",
          layoutZh: "居中主视觉",
          layoutEn: "Centered Hero",
          noteZh: "72px 纤细 Family 展示大标题配纯白实心胶囊 CTA，底部以珊瑚红、青柠与天蓝三色微弧光晕切分层次。",
          noteEn: "72px Family display headline with inverse white pill CTA framed by subtle coral, lime, and sky hairline arcs.",
          bounds: {
            desktop: { topPct: 1.3, heightPct: 9.9 },
            mobile: { topPct: 1.0, heightPct: 10.5 }
          }
        },
        {
          index: "03",
          nameZh: "网关能力三联与终端框",
          nameEn: "Gateway Pillars & CLI Console",
          layoutZh: "三列加终端",
          layoutEn: "3-Col + CLI",
          noteZh: "展示超越 localhost 隧道的统一入口网关能力，嵌入带高亮描边的真实命令行交互窗。",
          noteEn: "Showcases unified gateway routing beyond localhost tunnels with an embedded syntax-lit CLI console.",
          bounds: {
            desktop: { topPct: 11.2, heightPct: 13.3 },
            mobile: { topPct: 11.5, heightPct: 12.5 }
          }
        },
        {
          index: "04",
          nameZh: "AI 网关与多模型生态带",
          nameEn: "AI Gateway & Provider Strip",
          layoutZh: "居中架构带",
          layoutEn: "Flow Banner",
          noteZh: "演示通过单一受管入口路由至 OpenAI、Anthropic 等推理服务商的流量拓扑。",
          noteEn: "Managed inference gateway topology illustrating unified routing across multiple LLM providers.",
          bounds: {
            desktop: { topPct: 24.5, heightPct: 10.5 },
            mobile: { topPct: 24.0, heightPct: 10.0 }
          }
        },
        {
          index: "05",
          nameZh: "安全策略与流量路由分栏",
          nameEn: "Security & Traffic Policy Grid",
          layoutZh: "双列细线格",
          layoutEn: "2-Col Grid",
          noteZh: "深灰卡片仅以 1px #404040 边框区分，局部使用珊瑚红与青柠色点缀零信任鉴权与限流策略。",
          noteEn: "Flat #171717 cards ruled by 1px #404040 borders with subtle semantic accents for zero-trust checks.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 25.0 },
            mobile: { topPct: 34.0, heightPct: 25.0 }
          }
        },
        {
          index: "06",
          nameZh: "策略代码面板与观测指标",
          nameEn: "Policy YAML & Telemetry Grid",
          layoutZh: "左右代码卡",
          layoutEn: "Code + Metrics",
          noteZh: "JetBrains Mono 等宽字体渲染真实 Traffic Policy 规则与实时请求日志。",
          noteEn: "Syntax-highlighted Traffic Policy YAML configs and live endpoint logs set in JetBrains Mono.",
          bounds: {
            desktop: { topPct: 60.0, heightPct: 16.5 },
            mobile: { topPct: 59.0, heightPct: 17.5 }
          }
        },
        {
          index: "07",
          nameZh: "底部转化横幅与双胶囊",
          nameEn: "Closing CTA Pill Band",
          layoutZh: "居中转化带",
          layoutEn: "Centered CTA",
          noteZh: "收束为精炼标题与纯白实心/暗灰描边双胶囊操作按钮。",
          noteEn: "Focused closing headline anchored by paired inverse white and outline pill buttons.",
          bounds: {
            desktop: { topPct: 76.5, heightPct: 11.15 },
            mobile: { topPct: 76.5, heightPct: 10.74 }
          }
        },
        {
          index: "08",
          nameZh: "多栏目录页脚与巨型水印",
          nameEn: "Multi-Col Footer & Wordmark",
          layoutZh: "多列加水印",
          layoutEn: "Grid + Mark",
          noteZh: "高度 720px，常规站点链接矩阵下方以超大号低对比 ngrok 轮廓字标压脚。",
          noteEn: "720px architectural dark footer grounded by an oversized muted ngrok wordmark.",
          bounds: {
            desktop: { topPct: 87.65, heightPct: 12.35 },
            mobile: { topPct: 87.24, heightPct: 12.76 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://ngrok.com/pricing",
      desktopImg: "/catalog/ngrok/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/ngrok/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深黑单行导航顶栏",
          nameEn: "Dark Single-Row Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 76px，跨页面保持统一的暗黑导航结构与纯白注册胶囊。",
          noteEn: "Consistent 76px dark header bar with inverse white pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.75 },
            mobile: { topPct: 0, heightPct: 0.5 }
          }
        },
        {
          index: "02",
          nameZh: "定价主标与多档套餐卡",
          nameEn: "Pricing Hero & Tier Cards",
          layoutZh: "多列细线卡",
          layoutEn: "Tier Card Grid",
          noteZh: "深灰卡片与彩色顶边细线区分 Hobby、Pay-as-you-go 与企业定制档位。",
          noteEn: "Dark hairline tier cards differentiated by subtle top accent rules and clear tabular pricing.",
          bounds: {
            desktop: { topPct: 0.75, heightPct: 14.75 },
            mobile: { topPct: 0.5, heightPct: 18.5 }
          }
        },
        {
          index: "03",
          nameZh: "按量计费模块与附加包",
          nameEn: "Usage Add-Ons & Packs",
          layoutZh: "双列明细卡",
          layoutEn: "2-Col Add-Ons",
          noteZh: "以紧凑卡片拆解流量、端点、TLS 证书与合规扩展包单价。",
          noteEn: "Modular usage cards breaking down bandwidth, endpoints, certificates, and enterprise add-ons.",
          bounds: {
            desktop: { topPct: 15.5, heightPct: 19.5 },
            mobile: { topPct: 19.0, heightPct: 20.0 }
          }
        },
        {
          index: "04",
          nameZh: "分组全量特性对比矩阵",
          nameEn: "Grouped Feature Matrix",
          layoutZh: "五列对账表",
          layoutEn: "5-Col Matrix",
          noteZh: "采用 1px #404040 横线对齐数百项网关、路由与安全特性勾选状态。",
          noteEn: "Dense hairline comparison matrix covering gateway routing, TLS, auth, and compliance controls.",
          bounds: {
            desktop: { topPct: 35.0, heightPct: 41.0 },
            mobile: { topPct: 39.0, heightPct: 39.5 }
          }
        },
        {
          index: "05",
          nameZh: "常见问题与转化横幅",
          nameEn: "FAQ & Bottom CTA Band",
          layoutZh: "问答加转化",
          layoutEn: "FAQ + CTA",
          noteZh: "可展开计费问答列表衔接简洁底部试用引导区。",
          noteEn: "Expandable billing FAQ leading into a focused closing trial prompt.",
          bounds: {
            desktop: { topPct: 76.0, heightPct: 16.84 },
            mobile: { topPct: 78.5, heightPct: 15.52 }
          }
        },
        {
          index: "06",
          nameZh: "多栏目录页脚与巨型水印",
          nameEn: "Multi-Col Footer & Wordmark",
          layoutZh: "多列加水印",
          layoutEn: "Grid + Mark",
          noteZh: "高度 721px，与首页保持一致的巨型水印页脚收尾。",
          noteEn: "721px standard dark sitemap footer anchored by the oversized ngrok wordmark.",
          bounds: {
            desktop: { topPct: 92.84, heightPct: 7.16 },
            mobile: { topPct: 94.02, heightPct: 5.98 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "架构指南",
      titleEn: "Guides",
      path: "/guides",
      url: "https://ngrok.com/guides",
      desktopImg: "/catalog/ngrok/pages/docs-desktop.webp",
      mobileImg: "/catalog/ngrok/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深黑单行导航顶栏",
          nameEn: "Dark Single-Row Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 74px，保持统一的暗黑导航结构与品牌字标。",
          noteEn: "74px consistent dark navigation header across documentation guides.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.6 },
            mobile: { topPct: 0, heightPct: 3.2 }
          }
        },
        {
          index: "02",
          nameZh: "指南与方案对比目录",
          nameEn: "Guides & Comparisons Directory",
          layoutZh: "分组细线列",
          layoutEn: "Ruled List",
          noteZh: "以极细横线分隔网关对比、AI 接入与安全实践条目，排版干净克制。",
          noteEn: "Clean hairline-ruled directory grouping integration tutorials and competitive comparisons.",
          bounds: {
            desktop: { topPct: 4.6, heightPct: 50.6 },
            mobile: { topPct: 3.2, heightPct: 57.47 }
          }
        },
        {
          index: "03",
          nameZh: "多栏目录页脚与巨型水印",
          nameEn: "Multi-Col Footer & Wordmark",
          layoutZh: "多列加水印",
          layoutEn: "Grid + Mark",
          noteZh: "统一 720px 深色目录与巨幅水印页脚。",
          noteEn: "Standard 720px dark footer featuring the oversized ngrok wordmark.",
          bounds: {
            desktop: { topPct: 55.2, heightPct: 44.8 },
            mobile: { topPct: 60.67, heightPct: 39.33 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ngrok-sec-01",
      index: "01",
      nameZh: "居中大字首屏与彩色微线",
      nameEn: "Centered Hero & Color Accents",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/ngrok/sections/01-div.webp",
      noteZh: "#121212 深黑背景上居中排布 72px 纤细标题、纯白胶囊主按钮与珊瑚/青柠/天蓝细弧线装饰。",
      noteEn: "72px light-weight display headline centered over #121212 with inverse white pill CTA and subtle hairline arcs."
    },
    {
      id: "ngrok-sec-02",
      index: "02",
      nameZh: "多栏目录与巨型水印页脚",
      nameEn: "Watermark Architectural Footer",
      selector: "<footer>",
      bbox: "1440 × 720px (y: 5110px)",
      img: "/catalog/ngrok/sections/02-footer.webp",
      noteZh: "规整多栏站点地图下方嵌入超大号极低饱和度 ngrok 轮廓字标收束全页。",
      noteEn: "Clean multi-column sitemap grounded by an oversized muted ngrok wordmark silhouette."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局深曜石主底",
      roleEn: "Obsidian Page Canvas",
      cssVar: "--brand-canvas",
      hex: "#121212",
      share: "53.0%"
    },
    {
      roleZh: "模块暗炭灰面板",
      roleEn: "Charcoal Card Surface",
      cssVar: "--brand-surface",
      hex: "#171717",
      share: "46.8%"
    },
    {
      roleZh: "1px 中性细边框",
      roleEn: "Neutral Hairline Rule",
      cssVar: "--brand-border",
      hex: "#404040",
      share: "0.05%"
    },
    {
      roleZh: "高反差纯白胶囊",
      roleEn: "Inverse White Pill CTA",
      cssVar: "--brand-cta",
      hex: "#FEFFFF",
      share: "0.05%"
    },
    {
      roleZh: "纯白主标题文字",
      roleEn: "Primary Crisp White Ink",
      cssVar: "--brand-ink",
      hex: "#FFFFFF",
      share: "0.04%"
    },
    {
      roleZh: "天蓝路由状态色",
      roleEn: "Sky Route Highlight",
      cssVar: "--brand-sky",
      hex: "#74D4FF",
      share: "0.02%"
    },
    {
      roleZh: "翡翠在线健康色",
      roleEn: "Emerald Online Accent",
      cssVar: "--brand-emerald",
      hex: "#00D492",
      share: "0.02%"
    },
    {
      roleZh: "珊瑚粉警示描边",
      roleEn: "Coral Policy Accent",
      cssVar: "--brand-coral",
      hex: "#FF6580",
      share: "0.02%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Family",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "400",
      lineHeight: "72px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 72px; font-weight: 400; line-height: 1; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Family",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "400",
      lineHeight: "48px (1.00)",
      tracking: "-0.018em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 400; line-height: 1; letter-spacing: -0.018em; color: #FFFFFF;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Roobert",
      freeAlternative: "Space Grotesk",
      size: "30px",
      weight: "600",
      lineHeight: "36px (1.20)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 30px; font-weight: 600; line-height: 1.2; color: #FFFFFF;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.6px (0.05em)",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; line-height: 16px; letter-spacing: 0.05em; color: #FDFFFF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白全圆角胶囊主按钮",
      targetEn: "Inverse White Pill CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · padding: 0 20px",
      cssSnippet: "height: 48px; padding: 0 20px; border-radius: 9999px; background: #FEFFFF; color: #000000; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "暗炭细线功能与定价卡",
      targetEn: "Dark Hairline Bento Card",
      radius: "8px",
      border: "1px solid #404040",
      shadow: "none",
      extra: "background: #171717",
      cssSnippet: "background: #171717; border: 1px solid #404040; border-radius: 8px;"
    },
    {
      targetZh: "彩色语义描边状态框",
      targetEn: "Semantic Border Callout",
      radius: "6px",
      border: "1px solid rgba(115, 210, 255, 0.25)",
      shadow: "none",
      extra: "background: #121212 · sky / lime / coral",
      cssSnippet: "background: #121212; border: 1px solid rgba(115, 210, 255, 0.25); border-radius: 6px; color: #74D4FF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯白实心主胶囊（Get started）",
      targetEn: "Inverse White Pill CTA",
      restBg: "#FEFFFF",
      restBorder: "#FEFFFF",
      restColor: "#000000",
      hoverBg: "#E5E7EB",
      hoverBorder: "#E5E7EB",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".ngrok-cta { background: #FEFFFF; color: #000000; border-radius: 9999px; transition: background-color 150ms ease; }\n.ngrok-cta:hover { background: #E5E7EB; }"
    },
    {
      targetZh: "暗炭描边次级胶囊",
      targetEn: "Dark Outline Secondary Pill",
      restBg: "#171717",
      restBorder: "#404040",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#73D2FF",
      hoverColor: "#74D4FF",
      transition: "150ms ease",
      cssSnippet: ".ngrok-btn-ghost { background: #171717; border: 1px solid #404040; color: #FFFFFF; border-radius: 9999px; transition: all 150ms ease; }\n.ngrok-btn-ghost:hover { background: #262626; border-color: #73D2FF; color: #74D4FF; }"
    }
  ]
};
