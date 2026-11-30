import type { CatalogScrapedData } from "@/core/design-md";

export const convexScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-29",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.convex.dev/",
      desktopImg: "/catalog/convex/pages/home-desktop.jpg",
      mobileImg: "/catalog/convex/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深咖通告与吸顶导航栏",
          nameEn: "Espresso Announcement & Sticky Navbar",
          layoutZh: "金标通告条 + 三段深色顶栏",
          layoutEn: "Gold Banner + Dark 3-Zone Bar",
          noteZh: "深咖底色（#281D1D）叠加琥珀金（#F3B01C）胶囊通告条，主导航紧凑左对齐品牌字标与产品入口，右侧配图标按钮与胶囊登录键。",
          noteEn: "Espresso (#281D1D) bar topped with an amber-gold (#F3B01C) pill banner, pairing bold geometric wordmark and pill login control.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.38 },
            mobile: { topPct: 0, heightPct: 1.48 }
          }
        },
        {
          index: "02",
          nameZh: "复古三色赛车条纹首屏与命令台",
          nameEn: "Retro Racing-Stripe Hero & Agent Command Box",
          layoutZh: "深咖舞台 + 暖黄橙红条带 + 沙色背书带",
          layoutEn: "Dark Hero + Stripe + Sand Logo Band",
          noteZh: "60px 900 超粗压缩大标题（ALL GAS NO BREAKAGES）配智能体提示词复制框与 CLI 初始化卡，底部黄橙红紫四色复古弯带切入暖沙色（#F6EEDB）客户标志区。",
          noteEn: "Ultra-bold 60px Neue Haas Grotesk headline over an agent setup prompt box and retro yellow-red-magenta stripe transitioning into #F6EEDB sand customer logos.",
          bounds: {
            desktop: { topPct: 2.38, heightPct: 29.92 },
            mobile: { topPct: 1.48, heightPct: 26.42 }
          }
        },
        {
          index: "03",
          nameZh: "全栈实时响应式能力双栏拆解",
          nameEn: "Reactive TypeScript Backend Feature Deck",
          layoutZh: "暖沙画布 + 实时代码双窗",
          layoutEn: "Warm Sand + Split Code Cards",
          noteZh: "暖米沙画布（#F6EEDB）搭配 VCR 像素等宽眉标与深色 TypeScript 代码对照框，呈现 ACID 事务、缓存同步与智能体工作流。",
          noteEn: "Warm #F6EEDB sand canvas paired with VCR monospace kickers and dark TypeScript reactive code panels for ACID sync and agent workflows.",
          bounds: {
            desktop: { topPct: 32.3, heightPct: 30.96 },
            mobile: { topPct: 27.9, heightPct: 32.53 }
          }
        },
        {
          index: "04",
          nameZh: "工程团队口碑引述卡",
          nameEn: "Builder Testimonial Spotlight",
          layoutZh: "高对比深浅拼卡",
          layoutEn: "Editorial Quote Band",
          noteZh: "以大号引述文字与头像标签突出一线创业团队从传统后端迁入 Convex 的开发效率对比。",
          noteEn: "High-contrast quote card highlighting real engineering velocity gains from teams shipping on Convex.",
          bounds: {
            desktop: { topPct: 63.26, heightPct: 10.46 },
            mobile: { topPct: 60.43, heightPct: 12.3 }
          }
        },
        {
          index: "05",
          nameZh: "下午即可上线转化横幅",
          nameEn: "Build This Afternoon Closing CTA",
          layoutZh: "复古撞色转化卡片",
          layoutEn: "Retro Accent Closing CTA",
          noteZh: "简洁行动号召搭配胶囊主按钮与文档直达链接。",
          noteEn: "Focused closing call-to-action pairing full-pill primary CTA with quickstart docs.",
          bounds: {
            desktop: { topPct: 73.72, heightPct: 12.96 },
            mobile: { topPct: 72.73, heightPct: 8.77 }
          }
        },
        {
          index: "06",
          nameZh: "深炭多栏架构页脚",
          nameEn: "Dark Charcoal Sitemap Footer",
          layoutZh: "品牌标 + 多栏链接网",
          layoutEn: "Dark Multi-Col Footer",
          noteZh: "深炭（#191919）底板与顶部深咖首屏首尾呼应，规整收束开发者文档与社区入口。",
          noteEn: "Deep charcoal (#191919) footer echoing the espresso hero band with structured developer links.",
          bounds: {
            desktop: { topPct: 86.68, heightPct: 13.32 },
            mobile: { topPct: 81.5, heightPct: 18.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.convex.dev/pricing",
      desktopImg: "/catalog/convex/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/convex/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深咖通告与吸顶导航栏",
          nameEn: "Espresso Announcement & Sticky Navbar",
          layoutZh: "通告条 + 三段顶栏",
          layoutEn: "Banner + 3-Zone Bar",
          noteZh: "保持与全站统一的顶栏导航与胶囊登录入口。",
          noteEn: "Consistent top announcement and navigation header.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.98 },
            mobile: { topPct: 0, heightPct: 1.62 }
          }
        },
        {
          index: "02",
          nameZh: "暖沙方案标题与计费口径",
          nameEn: "Plan Header & Usage Framing",
          layoutZh: "居中大字 + 计费切换",
          layoutEn: "Centered Header",
          noteZh: "暖沙画布上直出 Free / Starter / Professional 套餐概览与用量计费说明。",
          noteEn: "Warm sand hero introducing Free, Starter, and Professional usage-based plans.",
          bounds: {
            desktop: { topPct: 1.98, heightPct: 5.8 },
            mobile: { topPct: 1.62, heightPct: 5.95 }
          }
        },
        {
          index: "03",
          nameZh: "多档套餐对比与企业方案明细",
          nameEn: "Tier Cards & Enterprise Limits Matrix",
          layoutZh: "多列套餐卡 + 资源限额表",
          layoutEn: "Tier Cards + Limit Matrix",
          noteZh: "清晰罗列函数调用、数据库带宽、文件存储与团队权限配额，采用 IBM Plex Mono 等宽数字对齐。",
          noteEn: "Detailed breakdown of function calls, database storage, bandwidth, and enterprise SLA limits in IBM Plex Mono.",
          bounds: {
            desktop: { topPct: 7.78, heightPct: 70.43 },
            mobile: { topPct: 7.57, heightPct: 62.75 }
          }
        },
        {
          index: "04",
          nameZh: "底部转化横幅与深炭页脚",
          nameEn: "Closing CTA & Charcoal Footer",
          layoutZh: "转化带 + 多栏页脚",
          layoutEn: "CTA Band + Footer",
          noteZh: "复用首页的转化横幅与深炭多栏页脚。",
          noteEn: "Consistent closing conversion band and multi-column dark footer.",
          bounds: {
            desktop: { topPct: 78.21, heightPct: 21.79 },
            mobile: { topPct: 70.32, heightPct: 29.68 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "客户案例",
      titleEn: "Customers",
      path: "/customers",
      url: "https://www.convex.dev/customers",
      desktopImg: "/catalog/convex/pages/docs-desktop.jpg",
      mobileImg: "/catalog/convex/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深咖通告与吸顶导航栏",
          nameEn: "Espresso Announcement & Sticky Navbar",
          layoutZh: "通告条 + 三段顶栏",
          layoutEn: "Banner + 3-Zone Bar",
          noteZh: "全站统一的深咖顶栏与产品导航。",
          noteEn: "Unified dark espresso navbar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.51 },
            mobile: { topPct: 0, heightPct: 1.61 }
          }
        },
        {
          index: "02",
          nameZh: "工程团队规模案例首屏与精选故事",
          nameEn: "Customer Stories Hero & Featured Cards",
          layoutZh: "暖沙标题 + 精选案例网格",
          layoutEn: "Hero + Case Grid",
          noteZh: "聚焦生产级工程团队与 AI 产品案例，图文卡片沿袭暖米沙底与深黑粗体反差。",
          noteEn: "Production engineering case cards framed in warm sand and bold charcoal typography.",
          bounds: {
            desktop: { topPct: 2.51, heightPct: 40.3 },
            mobile: { topPct: 1.61, heightPct: 25.41 }
          }
        },
        {
          index: "03",
          nameZh: "创业扶持计划、口碑墙与页脚",
          nameEn: "Startups Program, Testimonials & Footer",
          layoutZh: "扶持横幅 + 多列口碑 + 深炭页脚",
          layoutEn: "Banner + Wall + Footer",
          noteZh: "串接 Convex for Startups 申请入口、开发者实名评价墙与深炭页脚。",
          noteEn: "Startup program banner followed by a wall of builder testimonials and the charcoal footer.",
          bounds: {
            desktop: { topPct: 42.81, heightPct: 57.19 },
            mobile: { topPct: 27.02, heightPct: 72.98 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://www.convex.dev/login",
      desktopImg: "/catalog/convex/pages/login-desktop.jpg",
      mobileImg: "/catalog/convex/pages/login-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "居中认证面板与第三方登录栈",
          nameEn: "Centered Auth Panel & OAuth Stack",
          layoutZh: "单列居中认证卡",
          layoutEn: "Centered Single-Col Auth",
          noteZh: "干净留白画面正中承接 GitHub / Google / Email 登录入口，无多余营销元素干扰。",
          noteEn: "Distraction-free centered sign-in panel offering GitHub, Google, and email authentication.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "convex-sec-01",
      index: "01",
      nameZh: "深咖通告与主导航头",
      nameEn: "Espresso Banner & Header",
      selector: "<header>",
      bbox: "1440 × 124px (y: 0px)",
      img: "/catalog/convex/sections/01-header.jpg",
      noteZh: "实测高 124px，上方嵌入 #F3B01C 琥珀金通告胶囊，下方承接深咖主导航与圆角图标入口。",
      noteEn: "Measured 124px espresso top bar pairing an amber-gold #F3B01C announcement pill with clean dark nav controls."
    },
    {
      id: "convex-sec-02",
      index: "02",
      nameZh: "复古条纹首屏与智能体命令盒",
      nameEn: "Retro Stripe Hero & Command Box",
      selector: "<div>",
      bbox: "1440 × 840px (y: 124px)",
      img: "/catalog/convex/sections/02-div.jpg",
      noteZh: "60px 900 字重紧凑粗体主标配一键复制 Agent 提示词框与 npm CLI 卡，底边黄橙红紫复古弯带极具辨识度。",
      noteEn: "Ultra-bold 60px display headline over copyable agent prompt + CLI cards anchored by a 4-color retro curve stripe."
    },
    {
      id: "convex-sec-03",
      index: "03",
      nameZh: "暖沙智能体工作负载章节头",
      nameEn: "Warm Sand Agentic Workloads Header",
      selector: "<section>",
      bbox: "1440 × 460px (y: 1491px)",
      img: "/catalog/convex/sections/03-header.jpg",
      noteZh: "由深咖首屏切换至 #F6EEDB 暖沙纸面底色，以粗黑无衬线与等宽标签清晰展开后端能力。",
      noteEn: "Transitions to the #F6EEDB warm sand surface pairing heavy grotesque headers with monospace badges."
    },
    {
      id: "convex-sec-04",
      index: "04",
      nameZh: "一线团队实名引述卡",
      nameEn: "Builder Testimonial Card",
      selector: "<article>",
      bbox: "1440 × 421px (y: 2920px)",
      img: "/catalog/convex/sections/04-article.jpg",
      noteZh: "大字号口碑背书卡配复古纸面质感与克制边框。",
      noteEn: "Editorial builder quote module styled with crisp hairline framing on warm sand."
    },
    {
      id: "convex-sec-05",
      index: "05",
      nameZh: "底部转化行动横幅",
      nameEn: "Closing Conversion Banner",
      selector: "<section>",
      bbox: "1440 × 598px (y: 3403px)",
      img: "/catalog/convex/sections/05-section.jpg",
      noteZh: "高反差主标与全圆角 Start building 按钮引导快速上手。",
      noteEn: "High-contrast closing CTA with full-pill Start building action."
    },
    {
      id: "convex-sec-06",
      index: "06",
      nameZh: "深炭品牌页脚",
      nameEn: "Dark Charcoal Brand Footer",
      selector: "<footer>",
      bbox: "1440 × 609px (y: 4001px)",
      img: "/catalog/convex/sections/06-footer.jpg",
      noteZh: "深炭底色收尾五列开发者链接、社交入口与版权声明。",
      noteEn: "Deep #191919 charcoal footer housing developer documentation and community columns."
    }
  ],
  measuredColors: [
    { roleZh: "暖沙纸面主画布", roleEn: "Warm Sand Canvas", cssVar: "--brand-canvas", hex: "#F6EEDB", share: "35.8%" },
    { roleZh: "深咖首屏底板", roleEn: "Espresso Hero Stage", cssVar: "--brand-hero", hex: "#281D1D", share: "16.0%" },
    { roleZh: "深炭页脚与代码框", roleEn: "Charcoal Code & Footer", cssVar: "--brand-dark", hex: "#191919", share: "8.1%" },
    { roleZh: "主文字炭黑墨", roleEn: "Primary Obsidian Ink", cssVar: "--brand-ink", hex: "#141414", share: "7.7%" },
    { roleZh: "暖褐次级容器", roleEn: "Warm Umber Surface", cssVar: "--brand-umber", hex: "#573932", share: "6.6%" },
    { roleZh: "复古琥珀金焦点", roleEn: "Retro Amber Gold", cssVar: "--brand-gold", hex: "#F3B01C", share: "1.5%" },
    { roleZh: "复古朱红赛车条纹", roleEn: "Retro Crimson Accent", cssVar: "--brand-accent", hex: "#EE342F", share: "1.5%" },
    { roleZh: "柔白胶囊主按钮", roleEn: "Light Pill CTA", cssVar: "--brand-cta", hex: "#F1F1F1", share: "0.8%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Neue Haas Grotesk Display",
      freeAlternative: "Plus Jakarta Sans / Inter",
      size: "60px",
      weight: "900",
      lineHeight: "51px (0.85)",
      tracking: "-2.4px (-0.04em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 60px; font-weight: 900; line-height: 0.85; letter-spacing: -0.04em; text-transform: uppercase; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "GT America",
      freeAlternative: "Public Sans / Inter",
      size: "40px",
      weight: "700",
      lineHeight: "44px (1.10)",
      tracking: "-1.2px (-0.03em)",
      cssSnippet: "font-family: \"Public Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 700; line-height: 1.1; letter-spacing: -0.03em; color: #141414;"
    },
    {
      level: "Body Copy",
      detectedFamily: "GT America",
      freeAlternative: "Public Sans / Inter",
      size: "16px",
      weight: "500",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Public Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.5; color: #473E36;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "IBM Plex Mono",
      freeAlternative: "IBM Plex Mono",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "0em",
      cssSnippet: "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 14px; line-height: 22px; color: #F6EEDB;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "全圆角胶囊主按钮（Start building）",
      targetEn: "Full-Pill Primary CTA",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 46px · padding: 10px 20px",
      cssSnippet: "height: 46px; padding: 10px 20px; border-radius: 9999px; background: #F1F1F1; color: #141414; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "深咖智能体命令输入面板",
      targetEn: "Espresso Agent Prompt Panel",
      radius: "12px",
      border: "1px solid rgba(255, 255, 255, 0.14)",
      shadow: "0 16px 40px rgba(0, 0, 0, 0.35)",
      extra: "background: rgba(25, 25, 25, 0.85)",
      cssSnippet: "background: rgba(25, 25, 25, 0.85); border: 1px solid rgba(255, 255, 255, 0.14); border-radius: 12px; padding: 16px;"
    },
    {
      targetZh: "暖沙区像素等宽眉标框（TRUSTED BY）",
      targetEn: "Monospace Kicker Box",
      radius: "4px",
      border: "1px solid #272424",
      shadow: "none",
      extra: "font-size: 10px · letter-spacing: 0.06em",
      cssSnippet: "display: inline-block; padding: 3px 8px; border: 1px solid #272424; border-radius: 4px; font-family: \"IBM Plex Mono\", monospace; font-size: 10px; letter-spacing: 0.06em;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "全圆角浅白主按钮（Start building）",
      targetEn: "Light Pill Primary Button",
      restBg: "#F1F1F1",
      restBorder: "#F1F1F1",
      restColor: "#141414",
      hoverBg: "#FFFFFF",
      hoverBorder: "#FFFFFF",
      hoverColor: "#000000",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".convex-cta { background: #F1F1F1; color: #141414; border-radius: 9999px; transition: background-color 150ms ease; }\n.convex-cta:hover { background: #FFFFFF; }"
    },
    {
      targetZh: "深咖线框次按钮（Read the docs）",
      targetEn: "Espresso Outline Pill CTA",
      restBg: "#281D1D",
      restBorder: "#F6EEDB",
      restColor: "#FFFFFF",
      hoverBg: "#3B2B2A",
      hoverBorder: "#F3B01C",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".convex-sec { background: transparent; border: 1px solid rgba(246,238,219,0.65); color: #FFFFFF; border-radius: 9999px; transition: all 150ms ease; }\n.convex-sec:hover { background: #3B2B2A; border-color: #F3B01C; }"
    },
    {
      targetZh: "琥珀金通告胶囊按钮（Explore Convex Auth）",
      targetEn: "Amber Gold Banner Pill",
      restBg: "#F3B01C",
      restBorder: "#F3B01C",
      restColor: "#141414",
      hoverBg: "#F7C348",
      hoverBorder: "#F7C348",
      hoverColor: "#141414",
      transition: "150ms ease",
      cssSnippet: ".convex-gold { background: #F3B01C; color: #141414; border-radius: 9999px; transition: background-color 150ms ease; }\n.convex-gold:hover { background: #F7C348; }"
    }
  ]
};
