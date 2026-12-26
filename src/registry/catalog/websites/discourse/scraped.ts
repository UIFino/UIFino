import type { CatalogScrapedData } from "@/core/design-md";

export const discourseScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1312px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.discourse.org/",
      desktopImg: "/catalog/discourse/pages/home-desktop.jpg",
      mobileImg: "/catalog/discourse/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明顶栏导航",
          nameEn: "Transparent Header Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "75px 高透明顶栏承载彩虹对话气泡徽标、精简导航与紫色胶囊主按钮。",
          noteEn: "75px transparent header carrying the rainbow bubble wordmark, concise links, and violet pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.7 },
            mobile: { topPct: 0, heightPct: 0.47 }
          }
        },
        {
          index: "02",
          nameZh: "暗黑首屏与场景选单",
          nameEn: "Dark Hero & Use Cases",
          layoutZh: "暗底接网格",
          layoutEn: "Hero to Cards",
          noteZh: "纯黑紫光首屏呈现真实论坛界面预览，衔接“你想构建什么”场景卡片组。",
          noteEn: "Dark violet-lit hero framing a live forum preview before transitioning into community use-case cards.",
          bounds: {
            desktop: { topPct: 0.7, heightPct: 18.2 },
            mobile: { topPct: 0.47, heightPct: 11.83 }
          }
        },
        {
          index: "03",
          nameZh: "企业基建与粉彩矩阵",
          nameEn: "Infra & Pastel Bento",
          layoutZh: "粉彩卡片墙",
          layoutEn: "Pastel Bento",
          noteZh: "薰衣草白画布串联企业安全、构建模块粉彩卡片以及数据自主权说明。",
          noteEn: "Lavender-white canvas linking enterprise infrastructure, pastel capability blocks, and data ownership.",
          bounds: {
            desktop: { topPct: 18.9, heightPct: 36.14 },
            mobile: { topPct: 12.3, heightPct: 37.12 }
          }
        },
        {
          index: "04",
          nameZh: "精选标杆社区展厅",
          nameEn: "Live Community Gallery",
          layoutZh: "暗黑展厅带",
          layoutEn: "Dark Gallery",
          noteZh: "重返纯黑画布展示真实运行中的大型技术与兴趣社区界面截屏。",
          noteEn: "Returns to pure black to spotlight real-world high-traffic customer communities.",
          bounds: {
            desktop: { topPct: 55.04, heightPct: 12.5 },
            mobile: { topPct: 49.42, heightPct: 6.94 }
          }
        },
        {
          index: "05",
          nameZh: "紫色转化通栏",
          nameEn: "Mid-Page Launch Strip",
          layoutZh: "单行转化带",
          layoutEn: "CTA Strip",
          noteZh: "极简高对比横条提示数分钟内启动专属社区并引导点击紫底主按钮。",
          noteEn: "Compact high-contrast banner encouraging teams to launch a hosted community in minutes.",
          bounds: {
            desktop: { topPct: 67.54, heightPct: 1.78 },
            mobile: { topPct: 56.36, heightPct: 2.31 }
          }
        },
        {
          index: "06",
          nameZh: "客户证言双列区",
          nameEn: "Customer Testimonials",
          layoutZh: "双列证言墙",
          layoutEn: "Quote Grid",
          noteZh: "白底卡片配搭品牌徽标与负责人引用，建立社区平台信赖感。",
          noteEn: "Crisp white testimonial cards pairing brand wordmarks with community leader quotes.",
          bounds: {
            desktop: { topPct: 69.32, heightPct: 7.99 },
            mobile: { topPct: 58.67, heightPct: 11.98 }
          }
        },
        {
          index: "07",
          nameZh: "技术支持与开发者背书",
          nameEn: "Engineering Support",
          layoutZh: "图文背书带",
          layoutEn: "Support Band",
          noteZh: "强调工程师直连支持体系与 CLI/开源生态兼容性。",
          noteEn: "Highlights direct engineering support alongside CLI tooling and open-source flexibility.",
          bounds: {
            desktop: { topPct: 77.31, heightPct: 8.96 },
            mobile: { topPct: 70.65, heightPct: 10.26 }
          }
        },
        {
          index: "08",
          nameZh: "尾屏转化卡片与页脚",
          nameEn: "Closing CTA & Footer",
          layoutZh: "卡片加页脚",
          layoutEn: "CTA & Footer",
          noteZh: "淡紫底收尾引导卡紧接深邃多列导航页脚与开源版权声明。",
          noteEn: "Lavender closing CTA card anchored above a multi-column dark navigation footer.",
          bounds: {
            desktop: { topPct: 86.27, heightPct: 13.73 },
            mobile: { topPct: 80.91, heightPct: 19.09 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.discourse.org/pricing",
      desktopImg: "/catalog/discourse/pages/pricing-desktop.webp",
      mobileImg: "/catalog/discourse/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶栏导航",
          nameEn: "Header Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "浅底定价页保持清晰深色徽标、居中导航与右侧主按钮。",
          noteEn: "Light pricing header keeping dark wordmark contrast, centered links, and violet pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.96 },
            mobile: { topPct: 0, heightPct: 0.47 }
          }
        },
        {
          index: "02",
          nameZh: "托管套餐价目卡",
          nameEn: "Hosting Plan Tiers",
          layoutZh: "多列价目卡",
          layoutEn: "Tier Cards",
          noteZh: "居中大标领衔 Starter / Standard / Business / Enterprise 阶梯价格卡片。",
          noteEn: "Centered headline introducing Starter, Standard, Business, and Enterprise hosting cards.",
          bounds: {
            desktop: { topPct: 0.96, heightPct: 14.16 },
            mobile: { topPct: 0.47, heightPct: 16.29 }
          }
        },
        {
          index: "03",
          nameZh: "全量功能对比表",
          nameEn: "Feature Comparison Matrix",
          layoutZh: "纵向对比表",
          layoutEn: "Compare Table",
          noteZh: "细线分组列示存储、安全、集成与支持权益，表头清晰易扫。",
          noteEn: "Rule-separated matrix detailing hosting limits, security, integrations, and SLA tiers.",
          bounds: {
            desktop: { topPct: 15.12, heightPct: 57.21 },
            mobile: { topPct: 16.76, heightPct: 58.37 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题折叠组",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "单列问答组",
          layoutEn: "FAQ Stack",
          noteZh: "围绕迁移、开源自托管及计费周期展开清晰折叠答疑。",
          noteEn: "Expandable answers covering migration, self-hosting options, and billing cycles.",
          bounds: {
            desktop: { topPct: 72.33, heightPct: 13.83 },
            mobile: { topPct: 75.13, heightPct: 8.9 }
          }
        },
        {
          index: "05",
          nameZh: "启动社区横幅",
          nameEn: "Start Community CTA",
          layoutZh: "淡紫转化卡",
          layoutEn: "CTA Banner",
          noteZh: "淡紫渐变收束框引导用户开启免费试用或联系销售团队。",
          noteEn: "Soft lavender band inviting visitors to start a trial or contact enterprise sales.",
          bounds: {
            desktop: { topPct: 86.16, heightPct: 4.54 },
            mobile: { topPct: 84.03, heightPct: 4.13 }
          }
        },
        {
          index: "06",
          nameZh: "多列深色页脚",
          nameEn: "Multi-Column Footer",
          layoutZh: "多列导航底",
          layoutEn: "Nav Footer",
          noteZh: "汇总产品文档、开源仓库、社区入口及隐私法律链接。",
          noteEn: "Organizes documentation, open-source links, community portals, and legal notices.",
          bounds: {
            desktop: { topPct: 90.7, heightPct: 9.3 },
            mobile: { topPct: 88.16, heightPct: 11.84 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/features",
      url: "https://www.discourse.org/features",
      desktopImg: "/catalog/discourse/pages/features-desktop.webp",
      mobileImg: "/catalog/discourse/pages/features-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "顶栏导航",
          nameEn: "Header Bar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与定价页保持统一浅底顶栏布局与主操作位置。",
          noteEn: "Matches the light pricing header rhythm with consistent link spacing and CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.09 },
            mobile: { topPct: 0, heightPct: 0.58 }
          }
        },
        {
          index: "02",
          nameZh: "特性总览与对话理念",
          nameEn: "Features Hero & Concept",
          layoutZh: "居中主标题",
          layoutEn: "Hero Stack",
          noteZh: "高字重大标引出“以对话而非网页为中心”的核心产品理念与实景图。",
          noteEn: "Bold display headline framing the conversation-first philosophy with UI snapshots.",
          bounds: {
            desktop: { topPct: 1.09, heightPct: 12.06 },
            mobile: { topPct: 0.58, heightPct: 8.01 }
          }
        },
        {
          index: "03",
          nameZh: "实时聊天能力",
          nameEn: "Real-Time Chat Module",
          layoutZh: "双栏图文带",
          layoutEn: "Split Feature",
          noteZh: "展示长帖讨论与即时聊天频道无缝衔接的混合体验。",
          noteEn: "Demonstrates seamless handoff between long-form topics and real-time chat channels.",
          bounds: {
            desktop: { topPct: 13.15, heightPct: 4.84 },
            mobile: { topPct: 8.59, heightPct: 4.47 }
          }
        },
        {
          index: "04",
          nameZh: "AI 多语种翻译",
          nameEn: "AI Translations Module",
          layoutZh: "双栏图文带",
          layoutEn: "Split Feature",
          noteZh: "左右分栏呈现跨语言自动翻译界面与精炼卖点说明。",
          noteEn: "Two-column split showcasing built-in multi-language post translation workflows.",
          bounds: {
            desktop: { topPct: 17.99, heightPct: 4.45 },
            mobile: { topPct: 13.06, heightPct: 3.74 }
          }
        },
        {
          index: "05",
          nameZh: "AI 智能辅助矩阵",
          nameEn: "AI Capabilities Module",
          layoutZh: "双栏图文带",
          layoutEn: "Split Feature",
          noteZh: "介绍智能摘要、语义检索与自动化内容审核工具。",
          noteEn: "Explains AI summarization, semantic search, and assisted moderation helpers.",
          bounds: {
            desktop: { topPct: 22.44, heightPct: 4.46 },
            mobile: { topPct: 16.8, heightPct: 3.98 }
          }
        },
        {
          index: "06",
          nameZh: "个性化主题与扩展",
          nameEn: "Personalization Module",
          layoutZh: "双栏图文带",
          layoutEn: "Split Feature",
          noteZh: "突出自定义徽章、主题风格与插件生态的灵活度。",
          noteEn: "Spotlights custom badges, theme components, and extensible plugin workflows.",
          bounds: {
            desktop: { topPct: 26.9, heightPct: 5.28 },
            mobile: { topPct: 20.78, heightPct: 4.46 }
          }
        },
        {
          index: "07",
          nameZh: "轻量上下文阅读",
          nameEn: "Simple Context Module",
          layoutZh: "双栏图文带",
          layoutEn: "Split Feature",
          noteZh: "强调清爽编辑器、引用预览与无干扰长文阅读。",
          noteEn: "Emphasizes the clean composer, contextual quotes, and distraction-free reading.",
          bounds: {
            desktop: { topPct: 32.18, heightPct: 5.76 },
            mobile: { topPct: 25.24, heightPct: 4.51 }
          }
        },
        {
          index: "08",
          nameZh: "移动体验与延伸清单",
          nameEn: "Mobile, More & Footer",
          layoutZh: "网格加页脚",
          layoutEn: "Grid & Footer",
          noteZh: "真机手机样机接续“更多特性”清单、淡紫 CTA 卡与深色页脚。",
          noteEn: "Mobile device showcase followed by the full checklist, lavender CTA, and footer.",
          bounds: {
            desktop: { topPct: 37.94, heightPct: 62.06 },
            mobile: { topPct: 29.75, heightPct: 70.25 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "discourse-sec-01",
      index: "01",
      nameZh: "透明顶栏与彩虹气泡标",
      nameEn: "Transparent Header & Mark",
      selector: "<header>",
      bbox: "1440 × 75px (y: 0px)",
      img: "/catalog/discourse/sections/01-header.webp",
      noteZh: "暗底首屏上方悬浮 75px 透明导航，突出彩虹对话气泡徽标与紫色主按钮。",
      noteEn: "75px transparent nav bar floating over the dark hero with rainbow bubble mark and violet CTA."
    },
    {
      id: "discourse-sec-02",
      index: "02",
      nameZh: "暗黑紫光首屏与预览框",
      nameEn: "Dark Violet Hero Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 75px)",
      img: "/catalog/discourse/sections/02-section.webp",
      noteZh: "60px 超粗白字配电光紫光晕，直观展示现代论坛界面。",
      noteEn: "Bold 60px headline lit by violet glow above a crisp live forum preview."
    },
    {
      id: "discourse-sec-03",
      index: "03",
      nameZh: "企业级安全与规模模块",
      nameEn: "Enterprise Infrastructure Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2033px)",
      img: "/catalog/discourse/sections/03-section.webp",
      noteZh: "薰衣草白底板上清晰罗列高可用托管、权限与合规特性。",
      noteEn: "Lavender-white band presenting reliability, governance, and scale highlights."
    },
    {
      id: "discourse-sec-04",
      index: "04",
      nameZh: "纯黑精选社区展厅",
      nameEn: "Dark Community Gallery",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5919px)",
      img: "/catalog/discourse/sections/04-section.webp",
      noteZh: "高对比暗黑舞台呈现多个互联网头部社区的真实界面卡片。",
      noteEn: "High-contrast dark stage highlighting real-world communities built on Discourse."
    },
    {
      id: "discourse-sec-05",
      index: "05",
      nameZh: "分钟级启动引导横条",
      nameEn: "Launch Community Banner",
      selector: "<section>",
      bbox: "1440 × 192px (y: 7263px)",
      img: "/catalog/discourse/sections/05-section.webp",
      noteZh: "紧凑暗底通栏配紫色全圆角按钮，承接展厅浏览后的转化意愿。",
      noteEn: "Compact dark strip pairing launch copy with a full-pill violet button."
    },
    {
      id: "discourse-sec-06",
      index: "06",
      nameZh: "客户口碑引用网格",
      nameEn: "Customer Quotes Grid",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7455px)",
      img: "/catalog/discourse/sections/06-section.webp",
      noteZh: "清爽白底双栏排布合作伙伴徽标与真实社区运营评价。",
      noteEn: "Clean white grid pairing partner logos with authentic operator quotes."
    }
  ],
  measuredColors: [
    {
      roleZh: "主背景底色",
      roleEn: "Page Canvas",
      cssVar: "--bg-canvas",
      hex: "#F9F8FC",
      share: "37.3%"
    },
    {
      roleZh: "纯白卡片面",
      roleEn: "Surface White",
      cssVar: "--bg-surface",
      hex: "#FFFFFF",
      share: "27.4%"
    },
    {
      roleZh: "暗黑剧场带",
      roleEn: "Dark Stage",
      cssVar: "--bg-dark-stage",
      hex: "#000000",
      share: "22.8%"
    },
    {
      roleZh: "薰衣草衬底",
      roleEn: "Lavender Surface",
      cssVar: "--bg-lavender",
      hex: "#EBE9F3",
      share: "2.8%"
    },
    {
      roleZh: "薄荷粉彩块",
      roleEn: "Mint Tint",
      cssVar: "--bg-mint-tint",
      hex: "#EBFFF1",
      share: "1.7%"
    },
    {
      roleZh: "雾粉粉彩块",
      roleEn: "Rose Tint",
      cssVar: "--bg-rose-tint",
      hex: "#FBE9EA",
      share: "1.6%"
    },
    {
      roleZh: "冰蓝粉彩块",
      roleEn: "Sky Tint",
      cssVar: "--bg-sky-tint",
      hex: "#F5FCFF",
      share: "1.6%"
    },
    {
      roleZh: "电光紫主色",
      roleEn: "Brand Violet",
      cssVar: "--color-accent",
      hex: "#7B5FE2",
      share: "2.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Kaio",
      freeAlternative: "Plus Jakarta Sans",
      size: "60px",
      weight: "800",
      lineHeight: "72px",
      tracking: "-1.8px",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 60px; font-weight: 800; line-height: 1.2; letter-spacing: -0.03em;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Kaio",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "900",
      lineHeight: "48px",
      tracking: "0px",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 40px; font-weight: 800; line-height: 1.2;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "30px",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 20px; font-weight: 400; line-height: 1.5;'
    },
    {
      level: "Code & Meta",
      detectedFamily: "monospace",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "400",
      lineHeight: "24px",
      tracking: "0px",
      cssSnippet:
        'font-family: "JetBrains Mono", monospace; font-size: 16px; font-weight: 400; line-height: 1.5;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全局顶栏",
      targetEn: "Header Bar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 75px",
      cssSnippet: "height: 75px; background: transparent; border-bottom: none;"
    },
    {
      targetZh: "主操作胶囊钮",
      targetEn: "Primary Pill CTA",
      radius: "1400px",
      border: "1px solid #7B5FE2",
      shadow: "none",
      extra: "height: 43px; padding: 0 16px",
      cssSnippet:
        "height: 43px; padding: 0 16px; border-radius: 1400px; background: #7B5FE2; color: #FFFFFF; border: 1px solid #7B5FE2;"
    },
    {
      targetZh: "粉彩功能卡片",
      targetEn: "Pastel Feature Card",
      radius: "16px",
      border: "1px solid #D8D3E6",
      shadow: "none",
      extra: "container-max: 1312px",
      cssSnippet:
        "border-radius: 16px; border: 1px solid #D8D3E6; background: #FFFFFF; box-shadow: none;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "主胶囊按钮",
      targetEn: "Primary Pill Button",
      restBg: "#7B5FE2",
      restBorder: "1px solid #7B5FE2",
      restColor: "#FFFFFF",
      hoverBg: "#6547D4",
      hoverBorder: "1px solid #6547D4",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.3s, color 0.3s, fill 0.3s",
      cssSnippet:
        ".btn-primary:hover { background: #6547D4; border-color: #6547D4; color: #FFFFFF; }"
    },
    {
      targetZh: "紫色描边次按钮",
      targetEn: "Outlined Violet Button",
      restBg: "transparent",
      restBorder: "1px solid #7B5FE2",
      restColor: "#7B5FE2",
      hoverBg: "#EBE9F3",
      hoverBorder: "1px solid #6547D4",
      hoverColor: "#333638",
      transition: "background-color 0.25s ease, color 0.25s ease",
      cssSnippet:
        ".btn-outline:hover { background: #EBE9F3; border-color: #6547D4; color: #333638; }"
    }
  ]
};
