import type { CatalogScrapedData } from "@/core/design-md";

export const cloudflareWorkersScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/products/workers/",
      url: "https://www.cloudflare.com/products/workers/",
      desktopImg: "/catalog/cloudflare-workers/pages/home-desktop.jpg",
      mobileImg: "/catalog/cloudflare-workers/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "72px 极简白底工程顶栏",
          nameEn: "72px Minimalist Engineering Header",
          layoutZh: "72px 白顶栏 + 橙云标志 + 极简胶囊操作键",
          layoutEn: "72px White Navbar + Orange Cloud Mark + Pill Actions",
          noteZh: "实测高 72px，纯白顶栏左置标志性 #FF5E1F 暖橙云标，中间清爽四项菜单，右侧配极细边框胶囊 Login 与 Contact sales。",
          noteEn: "72px white navbar featuring the iconic #FF5E1F orange cloud mark, clean four-item navigation, and hairline-bordered Login and Contact sales pills.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.14
            },
            mobile: {
              topPct: 0,
              heightPct: 1.14
            }
          }
        },
        {
          index: "02",
          nameZh: "虚线边缘路由图与暖橙胶囊首屏",
          nameEn: "Dashed Edge-Routing Diagram & Orange Pill Hero",
          layoutZh: "工程方格白底 + 蓝虚线节点图 + 56px 主标 + 暖橙胶囊键",
          layoutEn: "White Dot-Grid + Blue Dashed Node Graph + 56px Hero + Orange Pill",
          noteZh: "纯白极微网格画布上方悬浮 #0A95FF 天蓝虚线连接节点图（POST /order → Workers），中央 56px STK Bureau Sans 500 居中主标配 #FF5E1F 暖橙全胶囊 Start building for free 与白底 View docs。",
          noteEn: "Subtle engineering grid topped by a #0A95FF blue dashed Workers node diagram above a centered 56px headline and iconic #FF5E1F pill CTA.",
          bounds: {
            desktop: {
              topPct: 1.14,
              heightPct: 8.6
            },
            mobile: {
              topPct: 1.14,
              heightPct: 9.86
            }
          }
        },
        {
          index: "03",
          nameZh: "三栏极细线核心价值条（零冷启动 / 335+ 城市）",
          nameEn: "3-Column Hairline Value Strip (Zero Cold Starts)",
          layoutZh: "1px #F0F0F0 细线三列网格 + 单色工程图标",
          layoutEn: "1px #F0F0F0 3-Col Hairline Grid + Line Icons",
          noteZh: "以极克制的 1px 浅灰细线与方形节点锚点切分按 CPU 耗时计费、335+ 边缘节点与零冷启动三大特性。",
          noteEn: "Crisp 1px #F0F0F0 grid with corner node markers presenting CPU-only billing, 335+ global cities, and zero cold starts.",
          bounds: {
            desktop: {
              topPct: 9.74,
              heightPct: 5.85
            },
            mobile: {
              topPct: 11,
              heightPct: 6.5
            }
          }
        },
        {
          index: "04",
          nameZh: "从零到全栈的边缘无服务器架构图示段",
          nameEn: "Full-Stack Edge Serverless Architecture Band",
          layoutZh: "暖米微底 + 交互代码沙盒 + 全球网络图解",
          layoutEn: "Warm Cream Tint + Live Code Sandbox + Global Map",
          noteZh: "结合 #FFFBF5 极淡暖橙纸底与交互代码视图，演示 Workers、KV、D1、R2 与 Durable Objects 一体化边缘计算栈。",
          noteEn: "Blends #FFFBF5 warm cream surfaces with interactive code examples uniting Workers, KV, D1, R2, and Durable Objects.",
          bounds: {
            desktop: {
              topPct: 15.59,
              heightPct: 24.41
            },
            mobile: {
              topPct: 17.5,
              heightPct: 24.5
            }
          }
        },
        {
          index: "05",
          nameZh: "从 Hello World 到企业级生产的全栈案例与页脚",
          nameEn: "Production Full-Stack Showcase & Global Footer",
          layoutZh: "架构案例流 + 边缘转化卡 + 多栏工程页脚",
          layoutEn: "Stack Showcases + Closing CTA + Multi-Col Footer",
          noteZh: "系统展示开发者模板、性能基准、企业案例及 Cloudflare 完整云基础设施页脚。",
          noteEn: "Showcases developer starter templates, latency benchmarks, customer proof, and Cloudflare's global sitemap footer.",
          bounds: {
            desktop: {
              topPct: 40,
              heightPct: 60
            },
            mobile: {
              topPct: 42,
              heightPct: 58
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Plans & Pricing",
      path: "/plans/",
      url: "https://www.cloudflare.com/plans/",
      desktopImg: "/catalog/cloudflare-workers/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/cloudflare-workers/pages/pricing-mobile.jpg",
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
              heightPct: 1.08
            },
            mobile: {
              topPct: 0,
              heightPct: 0.87
            }
          }
        },
        {
          index: "02",
          nameZh: "可预测规模定价首屏",
          nameEn: "Predictable Scale Pricing Hero",
          layoutZh: "72px 顶栏 + 阶梯套餐卡",
          layoutEn: "72px Header + Tier Cards",
          noteZh: "延续极净纯白与 #FF5E1F 暖橙主行动色，明晰呈现 Free、Pro、Business 与 Enterprise 档位。",
          noteEn: "Carries the pure white and #FF5E1F orange system across Free, Pro, Business, and Enterprise plans.",
          bounds: {
            desktop: {
              topPct: 1.08,
              heightPct: 27
            },
            mobile: {
              topPct: 0.87,
              heightPct: 29.13
            }
          }
        },
        {
          index: "03",
          nameZh: "全球网络规模背书、客户证言与页脚",
          nameEn: "Global Network Scale Proof, Stories & Footer",
          layoutZh: "企业案例证言 + 转化横幅 + 全局页脚",
          layoutEn: "Enterprise Testimonials + Closing CTA + Footer",
          noteZh: "以“驱动全球五分之一网站”与 Shopify 等客户证言强化信赖，收束至标准页脚。",
          noteEn: "Reinforces trust with '1 in 5 websites' scale metrics and Shopify quotes above the global footer.",
          bounds: {
            desktop: {
              topPct: 28.08,
              heightPct: 71.92
            },
            mobile: {
              topPct: 30,
              heightPct: 70
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cloudflare-workers-sec-01",
      index: "01",
      nameZh: "蓝虚线节点图与暖橙胶囊首屏",
      nameEn: "Blue Dashed Node Graph & Orange Pill Hero",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/cloudflare-workers/sections/hero.jpg",
      noteZh: "极微网格纯白画布中以 #0A95FF 蓝虚线方框标示 Workers 边缘节点，下方 56px 紧凑标题配标志性 #FF5E1F 暖橙胶囊按钮与 1px 细线三列特性。",
      noteEn: "Subtle grid hero featuring a #0A95FF dashed Workers node box, 56px centered display type, #FF5E1F orange pill CTA, and 1px hairline feature columns."
    },
    {
      id: "cloudflare-workers-sec-02",
      index: "02",
      nameZh: "边缘无服务器全栈架构图解区",
      nameEn: "Edge Serverless Architecture Diagram Section",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/cloudflare-workers/sections/features.jpg",
      noteZh: "以精密矢量工程连线与 #FFFBF5 淡暖纸面呈现计算、存储与边缘网络协同机制。",
      noteEn: "Illustrates edge compute, storage, and global routing with crisp engineering line diagrams over #FFFBF5 warm surfaces."
    },
    {
      id: "cloudflare-workers-sec-03",
      index: "03",
      nameZh: "开发者即时代码与全栈能力展示段",
      nameEn: "Instant Code & Full-Stack Capabilities",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/cloudflare-workers/sections/showcase.jpg",
      noteZh: "通过轻量化代码块与边缘延迟对比数据直观展现零运维体验。",
      noteEn: "Demonstrates zero-ops edge developer velocity through clean code snippets and latency comparisons."
    },
    {
      id: "cloudflare-workers-sec-04",
      index: "04",
      nameZh: "边缘云平台多栏索引页脚",
      nameEn: "Global Edge Cloud Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/cloudflare-workers/sections/footer.jpg",
      noteZh: "规整收束开发者文档、边缘服务矩阵、安全认证与企业联系入口。",
      noteEn: "Organizes developer docs, edge compute products, compliance links, and enterprise contacts."
    }
  ],
  measuredColors: [
    {
      roleZh: "极净纯白工程画布",
      roleEn: "Crisp White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "66.0%"
    },
    {
      roleZh: "微暖纸白次级画布",
      roleEn: "Warm Paper Off-White",
      cssVar: "--brand-surface",
      hex: "#FDFDFC",
      share: "12.5%"
    },
    {
      roleZh: "淡暖橙米色底板",
      roleEn: "Warm Cream Accent Tint",
      cssVar: "--brand-cream",
      hex: "#FFFBF5",
      share: "7.2%"
    },
    {
      roleZh: "标志性边缘暖橙主色",
      roleEn: "Cloudflare Warm Orange CTA",
      cssVar: "--brand-accent",
      hex: "#FF5E1F",
      share: "5.4%"
    },
    {
      roleZh: "工程制图蓝虚线亮色",
      roleEn: "Diagram Blueprint Blue",
      cssVar: "--brand-blue",
      hex: "#0A95FF",
      share: "3.1%"
    },
    {
      roleZh: "深炭黑核心标题墨",
      roleEn: "Deep Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#262626",
      share: "2.8%"
    },
    {
      roleZh: "中灰辅助说明文字",
      roleEn: "Neutral Muted Ink",
      cssVar: "--brand-muted",
      hex: "#666666",
      share: "1.8%"
    },
    {
      roleZh: "极细工程网格灰线",
      roleEn: "1px Engineering Hairline",
      cssVar: "--brand-border",
      hex: "#F0F0F0",
      share: "1.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "STK Bureau Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "500",
      lineHeight: "62px (1.11)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.11; letter-spacing: -1.4px; color: #262626;"
    },
    {
      level: "H2 Section",
      detectedFamily: "STK Bureau Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "500",
      lineHeight: "44px (1.22)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 36px; font-weight: 500; line-height: 1.22; color: #262626;"
    },
    {
      level: "Body Copy",
      detectedFamily: "STK Bureau Sans",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #525252;"
    },
    {
      level: "Diagram Labels & Routes",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.02em",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 12px; font-weight: 500; color: #0A95FF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "暖橙全胶囊主行动键（Start building for free）",
      targetEn: "Warm Orange Full-Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "background: #FF5E1F · color: #FFFFFF · font-size: 16px",
      cssSnippet: "padding: 12px 24px; border-radius: 9999px; background: #FF5E1F; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "极细灰框白胶囊次按钮（View docs）",
      targetEn: "Hairline-Bordered White Pill Secondary CTA",
      radius: "9999px",
      border: "1px solid #F0F0F0",
      shadow: "none",
      extra: "background: #FFFFFF · color: #262626",
      cssSnippet: "padding: 12px 24px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #F0F0F0; color: #262626;"
    },
    {
      targetZh: "72px 纯白顶栏与 1px 方形角标网格",
      targetEn: "72px White Navbar & Corner-Node Hairline Grid",
      radius: "0px",
      border: "1px solid #F0F0F0",
      shadow: "none",
      extra: "height: 72px · subtle square corner anchor ticks",
      cssSnippet: "border: 1px solid #F0F0F0; border-radius: 0px; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "暖橙全胶囊主按钮",
      targetEn: "Warm Orange Full-Pill Primary CTA",
      restBg: "#FF5E1F",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#E64A0E",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".cf-btn-primary { background: #FF5E1F; color: #FFFFFF; border-radius: 9999px; transition: background-color 160ms ease; }\n.cf-btn-primary:hover { background: #E64A0E; }"
    },
    {
      targetZh: "白底微描边次级胶囊键",
      targetEn: "White Hairline Secondary Pill",
      restBg: "#FFFFFF",
      restBorder: "#F0F0F0",
      restColor: "#262626",
      hoverBg: "#FFFBF5",
      hoverBorder: "#FF5E1F",
      hoverColor: "#262626",
      transition: "160ms ease",
      cssSnippet: ".cf-btn-ghost { background: #FFFFFF; border: 1px solid #F0F0F0; color: #262626; border-radius: 9999px; transition: all 160ms ease; }\n.cf-btn-ghost:hover { background: #FFFBF5; border-color: #FF5E1F; }"
    }
  ]
};
