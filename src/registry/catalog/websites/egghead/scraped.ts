import type { CatalogScrapedData } from "@/core/design-md";

export const eggheadScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "课程首页",
      titleEn: "Home",
      path: "/",
      url: "https://egghead.io/",
      desktopImg: "/catalog/egghead/pages/home-desktop.webp",
      mobileImg: "/catalog/egghead/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "主推课程与开发精选首屏",
          nameEn: "Featured Course Hero Grid",
          layoutZh: "大卡加列表",
          layoutEn: "Hero Course Grid",
          noteZh: "清淡 #F9FAFB 画布上摆放圆角主推课程与精致代码插画缩略图。",
          noteEn: "Airy #F9FAFB stage featuring high-clarity developer course cards and crisp illustration art.",
          bounds: {
            desktop: { topPct: 0, heightPct: 37.52 },
            mobile: { topPct: 0, heightPct: 46.34 }
          }
        },
        {
          index: "02",
          nameZh: "技术专题与通讯归档流",
          nameEn: "Curated Topics & Dispatches",
          layoutZh: "专题卡片流",
          layoutEn: "Resource Feed",
          noteZh: "整齐归纳 AI 开发工具、前端工程与短平快实战课目录。",
          noteEn: "Structured feed indexing modern AI tooling, web engineering, and bite-sized screencasts.",
          bounds: {
            desktop: { topPct: 37.52, heightPct: 45.75 },
            mobile: { topPct: 46.34, heightPct: 39.4 }
          }
        },
        {
          index: "03",
          nameZh: "简洁筛选与底部引导栏",
          nameEn: "Browse Strip & Pagination",
          layoutZh: "引导分割带",
          layoutEn: "Browse Strip",
          noteZh: "柔和灰底水平带指引浏览全库分类与最新系列。",
          noteEn: "Subtle transition band routing learners into the full catalog index.",
          bounds: {
            desktop: { topPct: 83.27, heightPct: 3.77 },
            mobile: { topPct: 85.74, heightPct: 2.25 }
          }
        },
        {
          index: "04",
          nameZh: "清晰多栏教育站点页脚",
          nameEn: "Structured Site Footer",
          layoutZh: "多列白页脚",
          layoutEn: "Clean Footer",
          noteZh: "细边框分隔课程分类、讲师资源、账户与条款入口。",
          noteEn: "Crisp hairline-separated sitemap organizing topics, instructors, account links, and terms.",
          bounds: {
            desktop: { topPct: 87.04, heightPct: 12.96 },
            mobile: { topPct: 87.99, heightPct: 12.01 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "会员定价",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://egghead.io/pricing",
      desktopImg: "/catalog/egghead/pages/pricing-desktop.webp",
      mobileImg: "/catalog/egghead/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "定价首屏价值主张",
          nameEn: "Pricing Hero Intro",
          layoutZh: "居中定价头",
          layoutEn: "Pricing Intro",
          noteZh: "清晰阐述面向忙碌工程师的短时高密度视频课价值。",
          noteEn: "Centered headline communicating bite-sized, zero-fluff learning for practicing developers.",
          bounds: {
            desktop: { topPct: 0, heightPct: 18.07 },
            mobile: { topPct: 0, heightPct: 18.01 }
          }
        },
        {
          index: "02",
          nameZh: "年付 / 月付对比卡片",
          nameEn: "Plan Comparison Cards",
          layoutZh: "双栏价格卡",
          layoutEn: "Plan Cards",
          noteZh: "纯白描边卡片搭配 #2563EB 宝蓝主按钮与权益清单。",
          noteEn: "Clean white bordered pricing cards anchored by #2563EB cobalt primary actions.",
          bounds: {
            desktop: { topPct: 18.07, heightPct: 45.37 },
            mobile: { topPct: 18.01, heightPct: 36.8 }
          }
        },
        {
          index: "03",
          nameZh: "团队保障与常见问答",
          nameEn: "Team Details & FAQ",
          layoutZh: "保障说明带",
          layoutEn: "Details Band",
          noteZh: "集中回应报销、团队席位与退订政策疑问。",
          noteEn: "Addresses team licensing, invoicing, and cancellation questions concisely.",
          bounds: {
            desktop: { topPct: 63.44, heightPct: 14.41 },
            mobile: { topPct: 54.81, heightPct: 17.48 }
          }
        },
        {
          index: "04",
          nameZh: "全站导航收束页脚",
          nameEn: "Pricing Page Footer",
          layoutZh: "多列白页脚",
          layoutEn: "Clean Footer",
          noteZh: "与首页保持完全一致的清爽多栏版权页脚。",
          noteEn: "Consistent multi-column footer tying pricing back to the course catalog.",
          bounds: {
            desktop: { topPct: 77.85, heightPct: 22.15 },
            mobile: { topPct: 72.29, heightPct: 27.71 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "学员登录",
      titleEn: "Login",
      path: "/login",
      url: "https://egghead.io/login",
      desktopImg: "/catalog/egghead/pages/login-desktop.webp",
      mobileImg: "/catalog/egghead/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简居中邮箱登录卡片",
          nameEn: "Centered Auth Card",
          layoutZh: "居中登录卡",
          layoutEn: "Auth Card",
          noteZh: "干净白底表单提供 GitHub 与免密邮件登录按钮，视觉零干扰。",
          noteEn: "Minimal white authentication surface supporting GitHub SSO and magic-link email sign-in.",
          bounds: {
            desktop: { topPct: 0, heightPct: 66.6 },
            mobile: { topPct: 0, heightPct: 66.4 }
          }
        },
        {
          index: "02",
          nameZh: "轻量辅助说明与页脚",
          nameEn: "Helper Links & Footer",
          layoutZh: "极简白页脚",
          layoutEn: "Slim Footer",
          noteZh: "浅灰底部静默承载帮助与隐私条款入口。",
          noteEn: "Quiet alabaster bottom bar linking support and legal notices.",
          bounds: {
            desktop: { topPct: 66.6, heightPct: 33.4 },
            mobile: { topPct: 66.4, heightPct: 33.6 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "eh-sec-01",
      index: "01",
      nameZh: "蛋头徽标与主推课程卡",
      nameEn: "Course Spotlight Hero",
      selector: "<article>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/egghead/sections/01-article.webp",
      noteZh: "眼镜蛋头经典图标配直白粗黑主标，直观展现开发短视频课定位。",
      noteEn: "Signature bespectacled egg icon paired with bold developer-focused headline and course art."
    },
    {
      id: "eh-sec-02",
      index: "02",
      nameZh: "现代前端与 AI 专题流",
      nameEn: "Developer Resource Stream",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1366px)",
      img: "/catalog/egghead/sections/02-div.webp",
      noteZh: "细边框白卡配清晰插画，按技术栈与难度有序组织课程条目。",
      noteEn: "Crisp hairline cards surfacing bite-sized AI and web development lessons by topic."
    },
    {
      id: "eh-sec-03",
      index: "03",
      nameZh: "目录跳转引导横带",
      nameEn: "Catalog Divider Strip",
      selector: "<div>",
      bbox: "1440 × 137px (y: 3032px)",
      img: "/catalog/egghead/sections/03-div.webp",
      noteZh: "轻盈过渡带承上启下，避免长页面直接跌落页脚。",
      noteEn: "Calm horizontal breathing strip transitioning from resource lists into the site footer."
    },
    {
      id: "eh-sec-04",
      index: "04",
      nameZh: "多栏课程导航页脚",
      nameEn: "Structured Course Footer",
      selector: "<footer>",
      bbox: "1440 × 472px (y: 3169px)",
      img: "/catalog/egghead/sections/04-footer.webp",
      noteZh: "层次分明的 #F9FAFB 底板整齐归档热门标签、支持文档与版权声明。",
      noteEn: "Orderly #F9FAFB footer organizing course tracks, instructor links, and legal info."
    }
  ],
  measuredColors: [
    {
      roleZh: "清淡雾白主画布",
      roleEn: "Mist Gray Canvas",
      cssVar: "--eh-canvas",
      hex: "#F9FAFB",
      share: "75.7%"
    },
    {
      roleZh: "纯白课程卡内表面",
      roleEn: "Pure Card White",
      cssVar: "--eh-surface",
      hex: "#FFFFFF",
      share: "24.0%"
    },
    {
      roleZh: "浅灰标签底色面",
      roleEn: "Soft Chip Surface",
      cssVar: "--eh-elevated",
      hex: "#F3F4F6",
      share: "0.5%"
    },
    {
      roleZh: "冷灰卡片细描边",
      roleEn: "Neutral Card Border",
      cssVar: "--eh-border",
      hex: "#D1D5DB",
      share: "0.5%"
    },
    {
      roleZh: "深墨蓝黑主文本",
      roleEn: "Deep Slate Ink",
      cssVar: "--eh-ink",
      hex: "#0A0F19",
      share: "0.5%"
    },
    {
      roleZh: "宝蓝主行动强调色",
      roleEn: "Cobalt Action Blue",
      cssVar: "--eh-accent",
      hex: "#2563EB",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "39px",
      weight: "700",
      lineHeight: "43px (1.10)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 39px; font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; color: #0A0F19;"
    },
    {
      level: "H2 Section",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "20px",
      weight: "400",
      lineHeight: "25px (1.25)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.25; color: #4B5563;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "16px",
      weight: "500",
      lineHeight: "20px (1.25)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.25; color: #0A0F19;"
    },
    {
      level: "Meta & Duration",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px (1.38)",
      tracking: "0.01em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 500; color: #4B5563;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "课程列表描边白卡",
      targetEn: "Hairline Course Card",
      radius: "10px",
      border: "1px solid #D1D5DB",
      shadow: "none",
      extra: "bg: #FFFFFF · clean flat grid",
      cssSnippet: "background: #FFFFFF; border: 1px solid #D1D5DB; border-radius: 10px; overflow: hidden;"
    },
    {
      targetZh: "宝蓝主行动按钮",
      targetEn: "Cobalt Primary Button",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "bg: #2563EB · ink: #FFFFFF",
      cssSnippet: "background: #2563EB; color: #FFFFFF; border-radius: 8px; padding: 10px 18px; font-weight: 600;"
    },
    {
      targetZh: "技术主题浅灰徽章",
      targetEn: "Topic Filter Chip",
      radius: "999px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "bg: #F3F4F6 · compact height",
      cssSnippet: "background: #F3F4F6; border: 1px solid #E5E7EB; border-radius: 999px; padding: 4px 10px; font-size: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "宝蓝订阅主按钮",
      targetEn: "Cobalt Subscribe CTA",
      restBg: "#2563EB",
      restBorder: "#2563EB",
      restColor: "#FFFFFF",
      hoverBg: "#1D4ED8",
      hoverBorder: "#1D4ED8",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".eh-btn { background: #2563EB; color: #FFFFFF; border-radius: 8px; transition: background 150ms ease; }\n.eh-btn:hover { background: #1D4ED8; }"
    },
    {
      targetZh: "课程白卡悬停态",
      targetEn: "Course Card Hover",
      restBg: "#FFFFFF",
      restBorder: "#D1D5DB",
      restColor: "#0A0F19",
      hoverBg: "#F3F4F6",
      hoverBorder: "#2563EB",
      hoverColor: "#0A0F19",
      transition: "150ms ease",
      cssSnippet: ".eh-card { background: #FFFFFF; border: 1px solid #D1D5DB; border-radius: 10px; transition: all 150ms ease; }\n.eh-card:hover { background: #F3F4F6; border-color: #2563EB; }"
    }
  ]
};
