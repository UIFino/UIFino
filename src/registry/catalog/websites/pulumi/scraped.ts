import type { CatalogScrapedData } from "@/core/design-md";

export const pulumiScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.pulumi.com/",
      desktopImg: "/catalog/pulumi/pages/home-desktop.jpg",
      mobileImg: "/catalog/pulumi/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深紫黑公告条与 65px 极净白顶栏",
          nameEn: "Deep Violet Promo Strip & 65px Crisp White Navbar",
          layoutZh: "40px 暗紫公告条 + 65px 白底顶栏 + 25.9K 星标",
          layoutEn: "40px Dark Strip + 65px White Navbar + 25.9K Stars",
          noteZh: "顶部 #231F33 深紫黑公告带发布 Pulumi Agents，下方 65px 纯白顶栏串联彩色立体标识、25.9K GitHub 星标与 6px #5A30C5 皇家紫 Sign up 按钮。",
          noteEn: "40px #231F33 dark-violet banner above a 65px white navbar uniting the multicolored cube mark, 25.9K GitHub stars, and a 6px #5A30C5 Sign up button.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 1.35
            },
            mobile: {
              topPct: 0,
              heightPct: 1.35
            }
          }
        },
        {
          index: "02",
          nameZh: "深紫黑圆角主画框首屏与企业标志矩阵",
          nameEn: "Dark-Violet Framed Hero & Enterprise Logo Matrix",
          layoutZh: "白底内嵌深紫黑圆角大卡 + 60px 薰衣草白双色主标 + 客户墙",
          layoutEn: "Framed #231F33 Rounded Hero + 60px Dual-Tone Title + Logos",
          noteZh: "纯白外框中嵌套一张高饱和对比的 #231F33 深紫黑电路线圆角首屏卡，以 60px Inter 600（-3px 紧凑负字距）结合 #A697FC 薰衣草紫与纯白双色主标，下方白底立即承接 Snowflake / Supabase / Midjourney / BMW 徽标阵。",
          noteEn: "Crisp white frame cradling a rounded #231F33 circuit-lined hero card with tight-tracked 60px lavender/white display type and #5A30C5 CTA above Snowflake, Supabase, and Midjourney logos.",
          bounds: {
            desktop: {
              topPct: 1.35,
              heightPct: 10.9
            },
            mobile: {
              topPct: 1.35,
              heightPct: 11.65
            }
          }
        },
        {
          index: "03",
          nameZh: "多语言基础设施即代码与智能体编排平台段",
          nameEn: "Multi-Language IaC & Agent Infrastructure Platform",
          layoutZh: "白底与 #F5F5FF 淡紫雾卡片 + 多语言代码标签切换",
          layoutEn: "White & #F5F5FF Mist Cards + Multi-Language Code Tabs",
          noteZh: "全面展示 TypeScript、Python、Go、C# 声明云资源的交互代码视图与云原生编排矩阵。",
          noteEn: "Showcases interactive TypeScript, Python, Go, and C# IaC code switchers alongside Pulumi Cloud automation.",
          bounds: {
            desktop: {
              topPct: 12.25,
              heightPct: 35.9
            },
            mobile: {
              topPct: 13,
              heightPct: 35
            }
          }
        },
        {
          index: "04",
          nameZh: "安全护栏与策略合规治理区",
          nameEn: "Policy Guardrails & Governance Controls",
          layoutZh: "深浅对照安全卡 + 策略规则预览",
          layoutEn: "Contrast Governance Cards + Policy Preview",
          noteZh: "强调让智能体在策略护栏内高速交付基础设施，涵盖密钥管理、权限审计与合规漂移检测。",
          noteEn: "Demonstrates CrossGuard policy guardrails, ESC secrets management, and automated drift compliance.",
          bounds: {
            desktop: {
              topPct: 48.15,
              heightPct: 15
            },
            mobile: {
              topPct: 48,
              heightPct: 15.5
            }
          }
        },
        {
          index: "05",
          nameZh: "4000+ 创新团队背书、开源社区与页脚",
          nameEn: "4,000+ Teams Proof, Open-Source Community & Footer",
          layoutZh: "客户故事 + 开源生态 + 最新动态 + 多栏紫黑页脚",
          layoutEn: "Customer Proof + OSS Metrics + News + Footer",
          noteZh: "整合全球企业规模化案例、开源生态贡献者数据、最新产品动态及结构化企业页脚。",
          noteEn: "Combines 4,000+ customer stories, open-source community highlights, release news, and corporate sitemap footer.",
          bounds: {
            desktop: {
              topPct: 63.15,
              heightPct: 36.85
            },
            mobile: {
              topPct: 63.5,
              heightPct: 36.5
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://www.pulumi.com/pricing/",
      desktopImg: "/catalog/pulumi/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/pulumi/pages/pricing-mobile.jpg",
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
          nameZh: "全规模团队阶梯报价卡",
          nameEn: "Team-Scale Pricing Tier Cards",
          layoutZh: "65px 白顶栏 + 四列 #E0DFE2 描边报价卡",
          layoutEn: "65px Header + 4-Col #E0DFE2 Bordered Tier Cards",
          noteZh: "清晰列出 Free、Team、Enterprise 与 Business Critical 四档套餐，突出 #5A30C5 皇家紫推荐位。",
          noteEn: "Presents Free, Team, Enterprise, and Business Critical tiers with #5A30C5 highlighted actions.",
          bounds: {
            desktop: {
              topPct: 0.97,
              heightPct: 19.16
            },
            mobile: {
              topPct: 0.87,
              heightPct: 23.13
            }
          }
        },
        {
          index: "03",
          nameZh: "IaC/ESC 功能明细表、月度算价器与页脚",
          nameEn: "IaC/ESC Comparison Matrix, Cost Estimator & Footer",
          layoutZh: "全量对照矩阵 + 月度资源算价器 + 支持计划 + 页脚",
          layoutEn: "Feature Matrix + Monthly Estimator + Support + Footer",
          noteZh: "细致拆分 Pulumi IaC、Pulumi ESC 密钥与 Pulumi Insights 计费维度及企业支持 SLA。",
          noteEn: "Details IaC, ESC secrets, and Insights capabilities with an interactive monthly estimator and support comparison.",
          bounds: {
            desktop: {
              topPct: 20.13,
              heightPct: 79.87
            },
            mobile: {
              topPct: 24,
              heightPct: 76
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "pulumi-sec-01",
      index: "01",
      nameZh: "白底内嵌深紫黑圆角首屏画框",
      nameEn: "White-Framed Dark-Violet Rounded Hero",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/pulumi/sections/hero.jpg",
      noteZh: "洁净纯白页面中嵌入一张 16px 圆角 #231F33 深紫黑电路主视觉卡，以 #A697FC 薰衣草紫与纯白双色 60px 标题配 6px #5A30C5 按钮形成极强视觉锚点。",
      noteEn: "Rounded #231F33 dark-violet hero card nested inside a pure white layout with lavender-white 60px typography and #5A30C5 6px CTAs."
    },
    {
      id: "pulumi-sec-02",
      index: "02",
      nameZh: "多语言基础设施代码与平台能力区",
      nameEn: "Multi-Language IaC Platform Section",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/pulumi/sections/features.jpg",
      noteZh: "在 #FFFFFF 与 #F5F5FF 淡紫雾底板上搭配 1px #E0DFE2 细框展示 TypeScript / Python / Go 云资源代码标签。",
      noteEn: "Pairs #FFFFFF and #F5F5FF mist surfaces with 1px #E0DFE2 borders framing multi-language IaC code switchers."
    },
    {
      id: "pulumi-sec-03",
      index: "03",
      nameZh: "策略护栏与企业安全治理展示段",
      nameEn: "Policy Guardrails & Governance Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/pulumi/sections/showcase.jpg",
      noteZh: "以深紫与纯白模块化布局凸显云基础设施合规策略卡点与自动化审计流。",
      noteEn: "Contrasts deep violet and white modular panels detailing automated policy-as-code compliance."
    },
    {
      id: "pulumi-sec-04",
      index: "04",
      nameZh: "开发者开源生态与底部索引页脚",
      nameEn: "Open-Source Ecosystem & Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/pulumi/sections/footer.jpg",
      noteZh: "规整收束 Registry 提供商目录、文档、社区与企业法务链接。",
      noteEn: "Indexes the Pulumi Registry, documentation, community channels, and enterprise resources."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白清爽外框画布",
      roleEn: "Pure White Outer Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "44.0%"
    },
    {
      roleZh: "深紫黑首屏核心底板",
      roleEn: "Deep Violet-Charcoal Hero",
      cssVar: "--brand-hero-dark",
      hex: "#231F33",
      share: "22.5%"
    },
    {
      roleZh: "淡紫雾次级卡片底",
      roleEn: "Lavender Mist Surface",
      cssVar: "--brand-surface",
      hex: "#F5F5FF",
      share: "12.0%"
    },
    {
      roleZh: "皇家紫主行动色",
      roleEn: "Royal Violet Primary CTA",
      cssVar: "--brand-accent",
      hex: "#5A30C5",
      share: "8.5%"
    },
    {
      roleZh: "薰衣草淡紫双色高亮",
      roleEn: "Lavender Display Highlight",
      cssVar: "--brand-lavender",
      hex: "#A697FC",
      share: "4.8%"
    },
    {
      roleZh: "深紫炭核心正文墨",
      roleEn: "Deep Plum-Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#2E2932",
      share: "3.6%"
    },
    {
      roleZh: "暖紫灰辅助文字",
      roleEn: "Plum-Slate Muted Ink",
      cssVar: "--brand-muted",
      hex: "#56535A",
      share: "2.6%"
    },
    {
      roleZh: "浅紫灰结构描边",
      roleEn: "Soft Lilac-Gray Border",
      cssVar: "--brand-border",
      hex: "#E0DFE2",
      share: "2.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "60px",
      weight: "600",
      lineHeight: "66px (1.10)",
      tracking: "-0.05em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1.1; letter-spacing: -3px; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "30px",
      weight: "600",
      lineHeight: "38px (1.27)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 30px; font-weight: 600; line-height: 1.27; color: #2E2932;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #56535A;"
    },
    {
      level: "IaC Code & CLI",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 14px; font-weight: 400; line-height: 1.57; color: #F5F5FF;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇家紫 6px 主行动键（Get started / Sign up）",
      targetEn: "Royal Violet 6px Primary CTA",
      radius: "6px",
      border: "none",
      shadow: "none",
      extra: "background: #5A30C5 · color: #FFFFFF · font-size: 16px",
      cssSnippet: "padding: 10px 20px; border-radius: 6px; background: #5A30C5; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "深紫黑圆角首屏画框容器",
      targetEn: "Dark-Violet Rounded Hero Frame",
      radius: "16px",
      border: "1px solid #352F4D",
      shadow: "none",
      extra: "background: #231F33 · embedded inside crisp #FFFFFF page",
      cssSnippet: "background: #231F33; border: 1px solid #352F4D; border-radius: 16px; max-width: 1280px; margin: 0 auto;"
    },
    {
      targetZh: "65px 纯白企业级顶栏",
      targetEn: "65px Crisp White Header",
      radius: "0px",
      border: "1px solid #E0DFE2",
      shadow: "none",
      extra: "height: 65px · background: #FFFFFF · 6px ghost buttons",
      cssSnippet: "height: 65px; background: #FFFFFF; border-bottom: 1px solid #E0DFE2;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇家紫 6px 主行动按钮",
      targetEn: "Royal Violet 6px Primary CTA",
      restBg: "#5A30C5",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#4924A8",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".pl-btn-primary { background: #5A30C5; color: #FFFFFF; border-radius: 6px; transition: background-color 180ms ease; }\n.pl-btn-primary:hover { background: #4924A8; }"
    },
    {
      targetZh: "深紫首屏描边次级按钮（Install the CLI）",
      targetEn: "Dark-Hero Outlined Secondary CTA",
      restBg: "transparent",
      restBorder: "#6A6675",
      restColor: "#FFFFFF",
      hoverBg: "rgba(166, 151, 252, 0.12)",
      hoverBorder: "#A697FC",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".pl-btn-dark-ghost { background: transparent; border: 1px solid #6A6675; color: #FFFFFF; border-radius: 6px; transition: all 180ms ease; }\n.pl-btn-dark-ghost:hover { background: rgba(166,151,252,0.12); border-color: #A697FC; }"
    }
  ]
};
