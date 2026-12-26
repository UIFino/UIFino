import type { CatalogScrapedData } from "@/core/design-md";

export const knowtScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1040px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://knowt.com/",
      desktopImg: "/catalog/knowt/pages/home-desktop.jpg",
      mobileImg: "/catalog/knowt/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "居中主标与手机学习样机",
          nameEn: "AI Study Hero & App Preview",
          layoutZh: "居中主首屏",
          layoutEn: "Centered Hero",
          noteZh: "清爽 #FFFFFF / #F7F8FA 底板呈现 50px 粗体几何标题“Every AI Study Tool You Need for a 4.0”与实拍手机学习界面。",
          noteEn: "Clean #FFFFFF / #F7F8FA canvas centering the bold 50px geometric headline, dual CTA pills, and mobile flashcard mockup.",
          bounds: {
            desktop: { topPct: 0, heightPct: 16.5 },
            mobile: { topPct: 0, heightPct: 16.0 }
          }
        },
        {
          index: "02",
          nameZh: "高校徽标与学生短视频墙",
          nameEn: "Campus Trust & Video Reels",
          layoutZh: "徽标加视频",
          layoutEn: "Logos + Reels",
          noteZh: "展示九百万学生高校矩阵与竖版校园创作者真实体验卡片。",
          noteEn: "Displays university trust logos above candid vertical student story reels.",
          bounds: {
            desktop: { topPct: 16.5, heightPct: 19.5 },
            mobile: { topPct: 16.0, heightPct: 18.0 }
          }
        },
        {
          index: "03",
          nameZh: "深松绿与宝蓝 AI 工具展示",
          nameEn: "AI Flashcard & Exam Modules",
          layoutZh: "交替功能卡",
          layoutEn: "Feature Cards",
          noteZh: "以深松绿（#15504A）与宝蓝（#4F79E5）高识别卡片依次拆解闪卡生成、考试预测与笔记转写能力。",
          noteEn: "Alternating deep-pine (#15504A) and cornflower-blue (#4F79E5) showcase cards walking through AI notes, quizzes, and exam planners.",
          bounds: {
            desktop: { topPct: 36.0, heightPct: 34.0 },
            mobile: { topPct: 34.0, heightPct: 36.0 }
          }
        },
        {
          index: "04",
          nameZh: "多端下载常见问题与页脚",
          nameEn: "Downloads, FAQ & Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "收束于移动端扫码下载、极简折叠常见问题与工整多栏导航页脚。",
          noteEn: "Concludes with mobile QR downloads, hairline FAQ items, and a structured multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 70.0, heightPct: 30.0 },
            mobile: { topPct: 70.0, heightPct: 30.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/plans",
      url: "https://knowt.com/plans",
      desktopImg: "/catalog/knowt/pages/pricing-desktop.webp",
      mobileImg: "/catalog/knowt/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "三档学生会员价格对比",
          nameEn: "Student Plan Comparison",
          layoutZh: "三列卡片排",
          layoutEn: "3-Col Plans",
          noteZh: "极简浅底清晰呈现 Free、Plus 与 Ultra 三档学习方案及权益列表。",
          noteEn: "Clean airy pricing layout contrasting Free, Plus, and Ultra student plans with clear billing toggles.",
          bounds: {
            desktop: { topPct: 0, heightPct: 68.0 },
            mobile: { topPct: 0, heightPct: 60.0 }
          }
        },
        {
          index: "02",
          nameZh: "高校背书与 FAQ 页脚",
          nameEn: "Campus Strip & FAQ Footer",
          layoutZh: "问答加页脚",
          layoutEn: "FAQ + Footer",
          noteZh: "以高校信任条与折叠问答消除学生订阅顾虑，底部收束干净。",
          noteEn: "Reinforces trust with campus logos and concise FAQ items down to the clean footer.",
          bounds: {
            desktop: { topPct: 68.0, heightPct: 32.0 },
            mobile: { topPct: 60.0, heightPct: 40.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "kn-sec-01",
      index: "01",
      nameZh: "AI 学习助手主首屏",
      nameEn: "AI Study Tool Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/knowt/sections/01-hero.webp",
      noteZh: "俏皮吉祥物徽标搭配清爽白底、粗体 50px 标语与高对比黑底下载胶囊。",
      noteEn: "Friendly teal mascot paired with airy white space, bold 50px display type, and a crisp dark app pill."
    },
    {
      id: "kn-sec-02",
      index: "02",
      nameZh: "校园短视频口碑体验墙",
      nameEn: "Student Creator Reels",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2000px)",
      img: "/catalog/knowt/sections/02-social.webp",
      noteZh: "竖版校园创作者真实镜头赋予教育工具强烈亲近感与信任背书。",
      noteEn: "Vertical student story cards deliver authentic peer proof for campus learners."
    },
    {
      id: "kn-sec-03",
      index: "03",
      nameZh: "蓝白高对比 AI 闪卡模块",
      nameEn: "Blue AI Feature Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3400px)",
      img: "/catalog/knowt/sections/03-features.webp",
      noteZh: "清爽雾蓝卡片拆解上传课件、自动生成笔记与复习卡片流程。",
      noteEn: "Clean blue-tinted tiles illustrate file uploads, AI note generation, and active recall."
    },
    {
      id: "kn-sec-04",
      index: "04",
      nameZh: "深松绿备考预测横幅区",
      nameEn: "Deep Pine Exam Prep Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4650px)",
      img: "/catalog/knowt/sections/04-exam.webp",
      noteZh: "醒目的 #15504A 深松绿区块切换节奏，突出“Ace your test”关键卖点。",
      noteEn: "Rich #15504A deep-pine contrast block spotlights exam-day confidence and AI practice tests."
    },
    {
      id: "kn-sec-05",
      index: "05",
      nameZh: "FAQ 与规整多栏学习页脚",
      nameEn: "FAQ & Study Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 7851px)",
      img: "/catalog/knowt/sections/05-footer.webp",
      noteZh: "干净细线问答与清爽多栏课程导航平稳落地。",
      noteEn: "Clean hairline FAQ list transitioning into a grounded multi-column education footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白内容卡片面",
      roleEn: "Pure White Surface",
      cssVar: "--kn-surface",
      hex: "#FFFFFF",
      share: "54.5%"
    },
    {
      roleZh: "冷雾白主画布底色",
      roleEn: "Soft Mist Canvas",
      cssVar: "--kn-canvas",
      hex: "#F7F8FA",
      share: "22.0%"
    },
    {
      roleZh: "浅灰边框与分隔色",
      roleEn: "Subtle Gray Tint",
      cssVar: "--kn-border",
      hex: "#E7E7E7",
      share: "9.8%"
    },
    {
      roleZh: "纯墨黑主标与按钮",
      roleEn: "Deep Charcoal Ink",
      cssVar: "--kn-ink",
      hex: "#0D0D0D",
      share: "4.5%"
    },
    {
      roleZh: "深松绿备考强调色",
      roleEn: "Deep Pine Accent",
      cssVar: "--kn-pine",
      hex: "#15504A",
      share: "3.3%"
    },
    {
      roleZh: "矢车菊蓝功能高亮",
      roleEn: "Cornflower Blue Tint",
      cssVar: "--kn-blue",
      hex: "#4F79E5",
      share: "1.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "bwModellica",
      freeAlternative: "Plus Jakarta Sans",
      size: "50px",
      weight: "800",
      lineHeight: "64px (1.28)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 50px; font-weight: 800; line-height: 1.28; color: #0D0D0D;"
    },
    {
      level: "H2 Section",
      detectedFamily: "bwModellica",
      freeAlternative: "Plus Jakarta Sans",
      size: "35px",
      weight: "700",
      lineHeight: "46px (1.31)",
      tracking: "-0.015em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 35px; font-weight: 700; line-height: 1.31; color: #0D0D0D;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "bwModellica",
      freeAlternative: "Plus Jakarta Sans",
      size: "18px",
      weight: "700",
      lineHeight: "28px (1.56)",
      tracking: "0em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 700; line-height: 1.56; color: #0D0D0D;"
    },
    {
      level: "Body Copy",
      detectedFamily: "bwModellica",
      freeAlternative: "Inter",
      size: "14px",
      weight: "500",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 500; line-height: 1.43; color: #555A64;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深松绿学习行动主按钮",
      targetEn: "Deep Pine Study CTA",
      radius: "12px",
      border: "1px solid #15504A",
      shadow: "none",
      extra: "bg: #15504A · ink: #FFFFFF",
      cssSnippet: "background: #15504A; color: #FFFFFF; border-radius: 12px; padding: 12px 24px; font-weight: 700;"
    },
    {
      targetZh: "圆润白底 AI 特性卡",
      targetEn: "Rounded AI Feature Card",
      radius: "20px",
      border: "1px solid #E7E7E7",
      shadow: "0 4px 16px rgba(13, 13, 13, 0.04)",
      extra: "bg: #FFFFFF · 1040px container",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E7E7E7; border-radius: 20px; padding: 28px;"
    },
    {
      targetZh: "浅灰细边定价卡片",
      targetEn: "Bordered Student Plan Card",
      radius: "16px",
      border: "1px solid #E7E7E7",
      shadow: "none",
      extra: "bg: #FFFFFF · crisp hierarchy",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E7E7E7; border-radius: 16px; padding: 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深松绿主行动按钮",
      targetEn: "Deep Pine Primary Button",
      restBg: "#15504A",
      restBorder: "#15504A",
      restColor: "#FFFFFF",
      hoverBg: "#0F3D38",
      hoverBorder: "#0F3D38",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".kn-btn { background: #15504A; color: #FFFFFF; border-radius: 12px; transition: background 150ms ease; }\n.kn-btn:hover { background: #0F3D38; }"
    },
    {
      targetZh: "纯墨黑次级操作按钮",
      targetEn: "Charcoal Secondary Button",
      restBg: "#0D0D0D",
      restBorder: "#0D0D0D",
      restColor: "#FFFFFF",
      hoverBg: "#2B2B2B",
      hoverBorder: "#2B2B2B",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".kn-dark { background: #0D0D0D; color: #FFFFFF; border-radius: 12px; transition: background 150ms ease; }\n.kn-dark:hover { background: #2B2B2B; }"
    }
  ]
};
