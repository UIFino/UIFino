import type { CatalogScrapedData } from "@/core/design-md";

export const todoistScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1312px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.todoist.com/",
      desktopImg: "/catalog/todoist/pages/home-desktop.jpg",
      mobileImg: "/catalog/todoist/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸透明吸顶导航栏",
          nameEn: "Warm Paper Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面高 88px（移动端 89px），左侧经典珊瑚红 #E34432 Todoist 标志，右侧 8px 圆角实色行动按钮。",
          noteEn: "88px desktop / 89px mobile transparent bar pairing the iconic #E34432 Todoist mark with an 8px button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.84 },
            mobile: { topPct: 0, heightPct: 0.62 }
          }
        },
        {
          index: "02",
          nameZh: "暖米纸任务系统首屏",
          nameEn: "Warm Paper Task Hero",
          layoutZh: "居中大屏框",
          layoutEn: "Centered Hero",
          noteZh: "55px 沉稳暖黑标题置于 #FEFDFC 奶白画布上，紧接极简待办清单界面预览与荣誉桂冠。",
          noteEn: "55px warm-ink headline on #FEFDFC ivory leading straight into a clean task UI preview.",
          bounds: {
            desktop: { topPct: 0.84, heightPct: 15.02 },
            mobile: { topPct: 0.62, heightPct: 7.48 }
          }
        },
        {
          index: "03",
          nameZh: "留白叙事与轻系统宣言",
          nameEn: "Editorial Relief & Story",
          layoutZh: "大留白插画",
          layoutEn: "Airy Narrative",
          noteZh: "柔和云雾插画配合刻意放大的呼吸留白，自然过渡至“It might as well be Todoist”。",
          noteEn: "Soft pastel cloud illustration fading through generous breathing space into the brand punchline.",
          bounds: {
            desktop: { topPct: 15.86, heightPct: 18.14 },
            mobile: { topPct: 8.1, heightPct: 18.18 }
          }
        },
        {
          index: "04",
          nameZh: "工具集成与多端工作流",
          nameEn: "Stack Integrations & Flow",
          layoutZh: "交替柔彩卡",
          layoutEn: "Pastel Grid",
          noteZh: "用 #FFF9EB、#FFF6F0 与 #F4FBF7 柔和浅彩底色依次呈现邮件、日历与团队集成卡片。",
          noteEn: "Gentle #FFF9EB, #FFF6F0, and #F4FBF7 washes framing email, Slack, and calendar integrations.",
          bounds: {
            desktop: { topPct: 34.0, heightPct: 22.0 },
            mobile: { topPct: 26.28, heightPct: 19.12 }
          }
        },
        {
          index: "05",
          nameZh: "个人与团队双视角模块",
          nameEn: "Personal & Team Showcase",
          layoutZh: "双列展板区",
          layoutEn: "Team Showcase",
          noteZh: "清晰呈现任务看板、提醒与团队协作空间，搭配柔和圆润插画风格。",
          noteEn: "Clean workspace boards balancing personal calm with lightweight team coordination.",
          bounds: {
            desktop: { topPct: 56.0, heightPct: 24.0 },
            mobile: { topPct: 45.4, heightPct: 34.6 }
          }
        },
        {
          index: "06",
          nameZh: "收尾行动横幅与页脚",
          nameEn: "Closing CTA & Cream Footer",
          layoutZh: "横幅加底栏",
          layoutEn: "CTA + Footer",
          noteZh: "延续温润米白底色收束于多列产品与公司导航链接。",
          noteEn: "Warm ivory closing conversion prompt above the structured multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 80.0, heightPct: 20.0 },
            mobile: { topPct: 80.0, heightPct: 20.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.todoist.com/pricing",
      desktopImg: "/catalog/todoist/pages/pricing-desktop.webp",
      mobileImg: "/catalog/todoist/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "暖纸透明吸顶导航栏",
          nameEn: "Warm Paper Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "与首页一致的 88px / 89px 导航栏。",
          noteEn: "Consistent minimal ivory top navigation across pricing.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.58 },
            mobile: { topPct: 0, heightPct: 0.91 }
          }
        },
        {
          index: "02",
          nameZh: "三档清晰套餐卡片区",
          nameEn: "3-Tier Pricing Cards",
          layoutZh: "三列套餐卡",
          layoutEn: "3-Col Pricing",
          noteZh: "Beginner、Pro、Business 三档卡片配浅暖米色高亮与 #E34432 珊瑚红行动钮。",
          noteEn: "Beginner, Pro, and Business cards set cleanly with warm borders and #E34432 CTAs.",
          bounds: {
            desktop: { topPct: 1.58, heightPct: 22.81 },
            mobile: { topPct: 0.91, heightPct: 26.53 }
          }
        },
        {
          index: "03",
          nameZh: "全量功能细线比较表",
          nameEn: "Plan Comparison Matrix",
          layoutZh: "长条明细表",
          layoutEn: "Feature Matrix",
          noteZh: "细线分割的长列表逐项列清任务、提醒、团队权限与安全能力。",
          noteEn: "Crisp hairline comparison table covering tasks, reminders, and team collaboration limits.",
          bounds: {
            desktop: { topPct: 24.39, heightPct: 65.56 },
            mobile: { topPct: 27.44, heightPct: 52.53 }
          }
        },
        {
          index: "04",
          nameZh: "温润米白目录页脚",
          nameEn: "Warm Ivory Footer",
          layoutZh: "多列浅底栏",
          layoutEn: "Light Footer",
          noteZh: "干净通透的浅色多栏页脚完成定价页闭环。",
          noteEn: "Clean light multi-column sitemap footer closing the pricing view.",
          bounds: {
            desktop: { topPct: 89.95, heightPct: 10.05 },
            mobile: { topPct: 79.97, heightPct: 20.03 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "todoist-sec-01",
      index: "01",
      nameZh: "暖白透明吸顶导航栏",
      nameEn: "Warm Ivory Global Header",
      selector: "<header>",
      bbox: "1440 × 88px (y: 0px)",
      img: "/catalog/todoist/sections/01-header.webp",
      noteZh: "88px 轻量无框导航配经典珊瑚红徽标与 8px 圆角主行动钮。",
      noteEn: "88px borderless header anchoring the coral-red logo mark and 8px CTA."
    },
    {
      id: "todoist-sec-02",
      index: "02",
      nameZh: "任务系统主视觉首屏",
      nameEn: "Task System Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 88px)",
      img: "/catalog/todoist/sections/02-div.webp",
      noteZh: "克制 55px 标题直达清爽待办界面预览。",
      noteEn: "Composed 55px headline centered above an authentic calm task manager preview."
    },
    {
      id: "todoist-sec-03",
      index: "03",
      nameZh: "轻柔云雾插画过渡区",
      nameEn: "Soft Cloud Narrative",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1670px)",
      img: "/catalog/todoist/sections/03-header.webp",
      noteZh: "以温润水彩风效率插画引出轻松无负担的工作流理念。",
      noteEn: "Gentle watercolor-inspired illustration framing stress-free task capture."
    },
    {
      id: "todoist-sec-04",
      index: "04",
      nameZh: "跨工具生态集成模块",
      nameEn: "Stack Integration Cards",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3579px)",
      img: "/catalog/todoist/sections/04-stack.webp",
      noteZh: "以柔黄、柔桃与薄荷淡彩区块承载邮件及日历同步演示。",
      noteEn: "Soft cream, peach, and mint washes framing email and calendar workflows."
    },
    {
      id: "todoist-sec-05",
      index: "05",
      nameZh: "团队协同工作台展板",
      nameEn: "Team Collaboration Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 5895px)",
      img: "/catalog/todoist/sections/05-team.webp",
      noteZh: "展示个人待办与小型团队项目看板的无缝衔接。",
      noteEn: "Highlights shared team workspaces alongside serene personal checklists."
    },
    {
      id: "todoist-sec-06",
      index: "06",
      nameZh: "暖米转化尾栏与页脚",
      nameEn: "Closing CTA & Light Footer",
      selector: "<footer>",
      bbox: "1440 × 1100px (y: 9427px)",
      img: "/catalog/todoist/sections/06-footer.webp",
      noteZh: "温暖简洁的底部转化语衔接多列浅色站点目录。",
      noteEn: "Calm closing conversion band flowing into the warm-paper directory footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖白纸张主画布底色",
      roleEn: "Warm Ivory Main Canvas",
      cssVar: "--brand-canvas",
      hex: "#FEFDFC",
      share: "71.7%"
    },
    {
      roleZh: "纯净白界面卡片背景",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-white",
      hex: "#FFFFFF",
      share: "15.6%"
    },
    {
      roleZh: "淡奶油黄柔和托底块",
      roleEn: "Soft Cream Accent Tint",
      cssVar: "--brand-cream",
      hex: "#FFF9EB",
      share: "5.1%"
    },
    {
      roleZh: "暖桃粉特性说明底板",
      roleEn: "Soft Peach Feature Tint",
      cssVar: "--brand-peach",
      hex: "#FFF6F0",
      share: "5.1%"
    },
    {
      roleZh: "极浅薄荷绿辅助底色",
      roleEn: "Soft Mint Support Tint",
      cssVar: "--brand-mint",
      hex: "#F4FBF7",
      share: "1.8%"
    },
    {
      roleZh: "经典珊瑚红品牌主色",
      roleEn: "Signature Coral Red",
      cssVar: "--brand-accent",
      hex: "#E34432",
      share: "0.6%"
    },
    {
      roleZh: "暖炭褐主标题正文墨",
      roleEn: "Warm Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#25221E",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Graphik",
      freeAlternative: "DM Sans",
      size: "55px",
      weight: "600",
      lineHeight: "63px (1.15)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 55px; font-weight: 600; line-height: 1.15; letter-spacing: -0.01em; color: #25221E;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Graphik",
      freeAlternative: "DM Sans",
      size: "38px",
      weight: "600",
      lineHeight: "49px (1.28)",
      tracking: "-0.005em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 38px; font-weight: 600; line-height: 1.28; color: #25221E;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Helvetica",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; line-height: 1.5; color: #25221E;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "18px (1.38)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; color: #5C554C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "珊瑚红 8px 圆角主钮",
      targetEn: "Coral 8px Primary CTA",
      radius: "8px",
      border: "none",
      shadow: "none",
      extra: "height: 39px · padding: 0 14px",
      cssSnippet: "height: 39px; padding: 0 14px; border-radius: 8px; background: #C83422; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "暖桃浅彩功能展示卡",
      targetEn: "Soft Peach Feature Card",
      radius: "16px",
      border: "1px solid rgba(39, 33, 28, 0.12)",
      shadow: "none",
      extra: "background: #FFF6F0",
      cssSnippet: "background: #FFF6F0; border: 1px solid rgba(39,33,28,0.12); border-radius: 16px;"
    },
    {
      targetZh: "纯白待办应用预览框",
      targetEn: "White Task Board Frame",
      radius: "12px",
      border: "1px solid rgba(39, 33, 28, 0.14)",
      shadow: "0 8px 24px rgba(37, 34, 30, 0.06)",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid rgba(39,33,28,0.14); border-radius: 12px; box-shadow: 0 8px 24px rgba(37,34,30,0.06);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "珊瑚红主要行动按钮",
      targetEn: "Coral Primary Action Button",
      restBg: "#C83422",
      restBorder: "#C83422",
      restColor: "#FFFFFF",
      hoverBg: "#A82A1B",
      hoverBorder: "#A82A1B",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".todoist-cta { background: #C83422; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.todoist-cta:hover { background: #A82A1B; }"
    },
    {
      targetZh: "暖纸透明细线次级钮",
      targetEn: "Warm Paper Outline Button",
      restBg: "#FEFDFC",
      restBorder: "rgba(39, 33, 28, 0.18)",
      restColor: "#25221E",
      hoverBg: "#FFF6F0",
      hoverBorder: "#C83422",
      hoverColor: "#A82A1B",
      transition: "150ms cubic-bezier(0.2, 0.8, 0.2, 1)",
      cssSnippet: ".todoist-ghost { background: #FEFDFC; border: 1px solid rgba(39,33,28,0.18); color: #25221E; border-radius: 8px; transition: all 150ms ease; }\n.todoist-ghost:hover { background: #FFF6F0; border-color: #C83422; color: #A82A1B; }"
    }
  ]
};
