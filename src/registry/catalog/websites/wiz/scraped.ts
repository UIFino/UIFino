import type { CatalogScrapedData } from "@/core/design-md";

export const wizScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1080px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.wiz.io/",
      desktopImg: "/catalog/wiz/pages/home-desktop.jpg",
      mobileImg: "/catalog/wiz/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "纯白极简顶部导航栏",
          nameEn: "Clean White Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测约 72px 桌面 / 64px 移动高，左侧钴蓝 Wiz 徽标，右侧圆角胶囊 Get a demo 按钮。",
          noteEn: "~72px desktop / 64px mobile crisp white header with cobalt Wiz mark and pill Get a demo CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.65 },
            mobile: { topPct: 0, heightPct: 0.46 }
          }
        },
        {
          index: "02",
          nameZh: "钴蓝插画首屏与客户墙",
          nameEn: "Cobalt Cloud Hero & Logos",
          layoutZh: "双栏图文区",
          layoutEn: "2-Col Hero",
          noteZh: "左侧 48.78px 标题以 #0254EC 高亮关键词配邮箱输入框，右侧手绘云连接线稿，下方 Fortune 100 徽标阵。",
          noteEn: "Left-aligned headline highlighting Everything in #0254EC beside line-art cloud graphics and Fortune 100 logos.",
          bounds: {
            desktop: { topPct: 0.65, heightPct: 9.85 },
            mobile: { topPct: 0.46, heightPct: 10.04 }
          }
        },
        {
          index: "03",
          nameZh: "权威榜单与粉彩叙事卡",
          nameEn: "G2 Badges & Pastel Story Card",
          layoutZh: "图文对比组",
          layoutEn: "Badges + Card",
          noteZh: "G2 领导者徽章矩阵紧接柔和淡粉底圆角开发趋势卡片。",
          noteEn: "G2 Leader badge grid transitioning into a soft blush-pink development reality feature card.",
          bounds: {
            desktop: { topPct: 10.5, heightPct: 13.5 },
            mobile: { topPct: 10.5, heightPct: 14.5 }
          }
        },
        {
          index: "04",
          nameZh: "智能安全代理交互矩阵",
          nameEn: "Meet the Agents Showcase",
          layoutZh: "标签架构图",
          layoutEn: "Agent Diagram",
          noteZh: "钴蓝描边卡片拆解代码、云端与运行时三大智能体防线。",
          noteEn: "Crisp cobalt-accented interactive modules spanning code, cloud, and runtime security agents.",
          bounds: {
            desktop: { topPct: 24, heightPct: 16.5 },
            mobile: { topPct: 25, heightPct: 18 }
          }
        },
        {
          index: "05",
          nameZh: "钴蓝行动条与客户专访",
          nameEn: "Cobalt Bar & Customer Stories",
          layoutZh: "多列人像卡",
          layoutEn: "4-Col Videos",
          noteZh: "全宽 #0254EC 横幅引导预约演示，下方横排安全负责人视频证言。",
          noteEn: "Full-width #0254EC demo banner leading into executive video testimonial cards.",
          bounds: {
            desktop: { topPct: 40.5, heightPct: 18.5 },
            mobile: { topPct: 43, heightPct: 21 }
          }
        },
        {
          index: "06",
          nameZh: "前沿防护指标与行业洞察",
          nameEn: "AI Threat Stats & Proof Cards",
          layoutZh: "指标卡片格",
          layoutEn: "Metrics Grid",
          noteZh: "明朗浅蓝卡片呈现威胁检测速率与企业落地成效。",
          noteEn: "Clean sky-blue statistical callouts highlighting risk reduction and AI threat speed.",
          bounds: {
            desktop: { topPct: 59, heightPct: 24 },
            mobile: { topPct: 64, heightPct: 16.5 }
          }
        },
        {
          index: "07",
          nameZh: "深板岩多栏页脚与活动条",
          nameEn: "Dark Slate Footer & Strip",
          layoutZh: "召唤加目录",
          layoutEn: "CTA + Footer",
          noteZh: "简洁白底演示召唤过渡到 #25242F 深板岩多列目录与底部精选研究活动横幅。",
          noteEn: "Bright demo prompt above the structured #25242F footer and compact webinar banner.",
          bounds: {
            desktop: { topPct: 83, heightPct: 17 },
            mobile: { topPct: 80.5, heightPct: 19.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.wiz.io/pricing",
      desktopImg: "/catalog/wiz/pages/pricing-desktop.webp",
      mobileImg: "/catalog/wiz/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页全局导航栏",
          nameEn: "Pricing Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "纯白轻量顶部导航，跨路由维持统一视觉锚点。",
          noteEn: "Light consistent navigation bar across pricing tiers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.38 },
            mobile: { topPct: 0, heightPct: 0.86 }
          }
        },
        {
          index: "02",
          nameZh: "三档云安全套餐卡片",
          nameEn: "Three-Tier Pricing Cards",
          layoutZh: "三列套餐卡",
          layoutEn: "3-Col Plans",
          noteZh: "浅天蓝卡片清晰区分 Wiz Go、Wiz One 与 Custom Plan 企业方案。",
          noteEn: "Soft sky-tinted cards contrasting Wiz Go, Wiz One, and Custom enterprise plans.",
          bounds: {
            desktop: { topPct: 1.38, heightPct: 22.62 },
            mobile: { topPct: 0.86, heightPct: 32.14 }
          }
        },
        {
          index: "03",
          nameZh: "全量能力对比细线表",
          nameEn: "Plan Capability Matrix",
          layoutZh: "多列对账表",
          layoutEn: "Compare Table",
          noteZh: "整齐细线表格横排罗列漏洞扫描、运行时防护与合规报告细项。",
          noteEn: "Hairline-ruled comparison matrix detailing vulnerability scanning, runtime, and compliance.",
          bounds: {
            desktop: { topPct: 24, heightPct: 42 },
            mobile: { topPct: 33, heightPct: 37 }
          }
        },
        {
          index: "04",
          nameZh: "企业信任与演示召唤区",
          nameEn: "Trust Logos & Action CTA",
          layoutZh: "居中召唤区",
          layoutEn: "Centered CTA",
          noteZh: "简洁企业标志带衔接钴蓝描边演示召唤卡片。",
          noteEn: "Minimal customer logo proof above the closing cobalt-framed demo CTA.",
          bounds: {
            desktop: { topPct: 66, heightPct: 23.22 },
            mobile: { topPct: 70, heightPct: 15.33 }
          }
        },
        {
          index: "05",
          nameZh: "深板岩多栏站点页脚",
          nameEn: "Dark Slate Sitemap Footer",
          layoutZh: "多列目录格",
          layoutEn: "Dark Footer",
          noteZh: "与首页统一的 #25242F 深板岩多栏目录。",
          noteEn: "Unified #25242F dark slate sitemap footer.",
          bounds: {
            desktop: { topPct: 89.22, heightPct: 10.78 },
            mobile: { topPct: 85.33, heightPct: 14.67 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "wiz-sec-01",
      index: "01",
      nameZh: "钴蓝插画云安全首屏",
      nameEn: "Cobalt Cloud Security Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/wiz/sections/01-div.webp",
      noteZh: "明朗纯白底配 #0254EC 高亮标题、邮件输入框与手绘云端连接插画。",
      noteEn: "Daylight-white hero combining #0254EC headline emphasis, email input, and cloud line art."
    },
    {
      id: "wiz-sec-02",
      index: "02",
      nameZh: "智能安全代理展示区",
      nameEn: "Meet the Agents Showcase",
      selector: "<section>",
      bbox: "1440 × 820px (y: 2820px)",
      img: "/catalog/wiz/sections/04-agents.webp",
      noteZh: "浅天蓝卡片网格清晰阐述云与 AI 全链路自动安全代理能力。",
      noteEn: "Soft sky-tinted grid illustrating automated cloud and AI security agents."
    },
    {
      id: "wiz-sec-03",
      index: "03",
      nameZh: "全球安全领袖视频证言",
      nameEn: "Security Leader Stories",
      selector: "<section>",
      bbox: "1440 × 820px (y: 5400px)",
      img: "/catalog/wiz/sections/05-testimonials.webp",
      noteZh: "多列真人视频卡片呈现头部企业安全团队真实部署反馈。",
      noteEn: "Horizontal executive portrait cards sharing enterprise deployment stories."
    },
    {
      id: "wiz-sec-04",
      index: "04",
      nameZh: "钴蓝演示召唤行动区",
      nameEn: "Closing Demo Action Band",
      selector: "<section>",
      bbox: "1440 × 820px (y: 9100px)",
      img: "/catalog/wiz/sections/06-cta.webp",
      noteZh: "清爽留白下高亮 Ready to see Wiz in action? 与钴蓝胶囊按钮。",
      noteEn: "Airy white closing prompt spotlighting the cobalt pill demo action."
    },
    {
      id: "wiz-sec-05",
      index: "05",
      nameZh: "深板岩多栏站点页脚",
      nameEn: "Dark Slate Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 561px (y: 10119px)",
      img: "/catalog/wiz/sections/02-footer.webp",
      noteZh: "#25242F 深灰黑多列目录稳健收尾全站。",
      noteEn: "Structured #25242F multi-column footer anchoring platform navigation."
    },
    {
      id: "wiz-sec-06",
      index: "06",
      nameZh: "底部专题研讨会通知条",
      nameEn: "Bottom Research Promo Strip",
      selector: "<section>",
      bbox: "1440 × 356px (y: 10680px)",
      img: "/catalog/wiz/sections/03-section.webp",
      noteZh: "页脚下方轻量活动横幅突出 AI 安全最新直播议题。",
      noteEn: "Compact cobalt-accented promo card beneath the footer highlighting AI security webinars."
    }
  ],
  measuredColors: [
    {
      roleZh: "明朗纯白主画布",
      roleEn: "Gallery White Canvas",
      cssVar: "--wiz-canvas",
      hex: "#FFFFFF",
      share: "66.1%"
    },
    {
      roleZh: "深墨高对比底色",
      roleEn: "Obsidian Contrast Band",
      cssVar: "--wiz-black",
      hex: "#000000",
      share: "14.8%"
    },
    {
      roleZh: "品牌皇家钴蓝色",
      roleEn: "Signature Royal Cobalt",
      cssVar: "--wiz-accent",
      hex: "#0254EC",
      share: "7.3%"
    },
    {
      roleZh: "深板岩页脚底色",
      roleEn: "Deep Slate Footer",
      cssVar: "--wiz-slate",
      hex: "#25242F",
      share: "6.9%"
    },
    {
      roleZh: "珊瑚红风险点缀",
      roleEn: "Coral Threat Accent",
      cssVar: "--wiz-coral",
      hex: "#FF6467",
      share: "4.7%"
    },
    {
      roleZh: "柔粉插画过渡底",
      roleEn: "Blush Story Wash",
      cssVar: "--wiz-blush",
      hex: "#FFC6F8",
      share: "0.5%"
    },
    {
      roleZh: "浅天蓝卡片底色",
      roleEn: "Sky Tint Card Surface",
      cssVar: "--wiz-sky",
      hex: "#EAF1FF",
      share: "0.5%"
    },
    {
      roleZh: "次级板岩灰文字",
      roleEn: "Muted Slate Ink",
      cssVar: "--wiz-muted",
      hex: "#717783",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "fontHeadings",
      freeAlternative: "Plus Jakarta Sans",
      size: "48.78px",
      weight: "600",
      lineHeight: "61.95px (1.27)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48.78px; font-weight: 600; line-height: 1.27; color: #393F49;"
    },
    {
      level: "H2 Section",
      detectedFamily: "fontHeadings",
      freeAlternative: "Plus Jakarta Sans",
      size: "31.86px",
      weight: "600",
      lineHeight: "43.01px (1.35)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 31.86px; font-weight: 600; line-height: 1.35; color: #393F49;"
    },
    {
      level: "Body Copy",
      detectedFamily: "fontSans",
      freeAlternative: "Inter",
      size: "16.92px",
      weight: "400",
      lineHeight: "26.40px (1.56)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16.92px; font-weight: 400; line-height: 1.56; color: #25242F;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "钴蓝胶囊主行动按钮（Get a demo）",
      targetEn: "Cobalt Pill Primary CTA",
      radius: "9999px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 32px · padding: 0 20px · bg: #0254EC",
      cssSnippet:
        "height: 32px; padding: 0 20px; border-radius: 9999px; background: #0254EC; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "浅天蓝定价方案卡片",
      targetEn: "Sky-Tinted Pricing Card",
      radius: "16px",
      border: "1px solid #CBD5E1",
      shadow: "none",
      extra: "background: #EAF1FF",
      cssSnippet:
        "background: #EAF1FF; border: 1px solid #CBD5E1; border-radius: 16px;"
    },
    {
      targetZh: "椭圆邮箱收集输入框",
      targetEn: "Pill Work Email Input",
      radius: "9999px",
      border: "1px solid #CBD5E1",
      shadow: "none",
      extra: "background: #FFFFFF · padding: 0 18px",
      cssSnippet:
        "background: #FFFFFF; border: 1px solid #CBD5E1; border-radius: 9999px; padding: 0 18px; height: 42px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "钴蓝胶囊主按钮（Get a demo）",
      targetEn: "Cobalt Pill Demo CTA",
      restBg: "#0254EC",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#0142BD",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.5, 2.5, 0.7, 0.7)",
      cssSnippet:
        ".wiz-cta { background: #0254EC; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease, transform 150ms ease; }\n.wiz-cta:hover { background: #0142BD; transform: translateY(-1px); }"
    },
    {
      targetZh: "纯白描边次级按钮",
      targetEn: "Outlined Secondary Button",
      restBg: "#FFFFFF",
      restBorder: "#CBD5E1",
      restColor: "#25242F",
      hoverBg: "#EAF1FF",
      hoverBorder: "#0254EC",
      hoverColor: "#0254EC",
      transition: "150ms ease",
      cssSnippet:
        ".wiz-ghost { background: #FFFFFF; border: 1px solid #CBD5E1; color: #25242F; border-radius: 9999px; transition: all 150ms ease; }\n.wiz-ghost:hover { background: #EAF1FF; border-color: #0254EC; color: #0254EC; }"
    }
  ]
};
