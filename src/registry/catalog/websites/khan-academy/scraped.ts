import type { CatalogScrapedData } from "@/core/design-md";

export const khanAcademyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.khanacademy.org/",
      desktopImg: "/catalog/khan-academy/pages/home-desktop.jpg",
      mobileImg: "/catalog/khan-academy/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "学院绿叶品牌导航栏",
          nameEn: "Leaf-Emblem Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 63px（移动 54px），纯白顶栏居中放置翡翠绿（#14BF96）六边形叶标与刊名，左右整合 Explore、搜索、Donate 与登录入口。",
          noteEn: "63px desktop (54px mobile) pure white bar centering the #14BF96 leaf-hexagon Khan Academy logo flanked by Explore/Search and Donate/Log in.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.62 },
            mobile: { topPct: 0, heightPct: 0.32 }
          }
        },
        {
          index: "02",
          nameZh: "公益筹款带与学生首屏",
          nameEn: "Donation Strip & Learning Hero",
          layoutZh: "深蓝横幅加白",
          layoutEn: "Banner + Hero",
          noteZh: "顶部深靛蓝（#252368）捐助转化条紧接纯白双栏首屏：左置 Source Serif 4 人文衬线大标，右置真实学生与身份快选入口。",
          noteEn: "Deep indigo (#252368) nonprofit match banner above an airy white split hero pairing Source Serif headlines with smiling learner photography.",
          bounds: {
            desktop: { topPct: 0.62, heightPct: 11.88 },
            mobile: { topPct: 0.32, heightPct: 8.68 }
          }
        },
        {
          index: "03",
          nameZh: "全学科知识树折叠目录",
          nameEn: "Subject Knowledge Tree Grid",
          layoutZh: "双列学科树",
          layoutEn: "2-Col Subjects",
          noteZh: "浅灰（#F5F5F5）卡片与手绘圆章图标清晰归类 Math / Science / Computing / Test Prep 等数十门免费学段课程。",
          noteEn: "Organized #F5F5F5 directory pairing colorful round discipline badges with expandable Math, Science, Computing, and Test Prep curricula.",
          bounds: {
            desktop: { topPct: 12.5, heightPct: 35.5 },
            mobile: { topPct: 9.0, heightPct: 47.0 }
          }
        },
        {
          index: "04",
          nameZh: "三支柱方法与教师赋能",
          nameEn: "Why It Works & Teacher Split",
          layoutZh: "三栏加交替",
          layoutEn: "3-Col + Splits",
          noteZh: "三列手绘插画阐释个性化练习机制，下方左右交替展示课堂教学与自主探索两幅温暖视觉带。",
          noteEn: "3-column illustrated pedagogy pillars followed by alternating teacher-differentiation and independent-learner showcase bands.",
          bounds: {
            desktop: { topPct: 48.0, heightPct: 21.0 },
            mobile: { topPct: 56.0, heightPct: 18.0 }
          }
        },
        {
          index: "05",
          nameZh: "学习引语、加入带与捐赠墙",
          nameEn: "Quote, Join CTA & Supporters",
          layoutZh: "引语加徽标",
          layoutEn: "Quote + Sponsors",
          noteZh: "大留白人文衬线学员感言过渡至淡天蓝（#EDF3FE）加入引导带与单色权威公益基金会支持者徽标墙。",
          noteEn: "Editorial learner testimonial leading into the pale-blue (#EDF3FE) Join Today banner and monochrome philanthropic supporter logos.",
          bounds: {
            desktop: { topPct: 69.0, heightPct: 23.66 },
            mobile: { topPct: 74.0, heightPct: 19.35 }
          }
        },
        {
          index: "06",
          nameZh: "深海蓝公益使命多栏页脚",
          nameEn: "Deep-Navy Nonprofit Footer",
          layoutZh: "使命加多栏",
          layoutEn: "Mission + Footer",
          noteZh: "整块深海军蓝（#0B2149）底板顶部展示 501(c)(3) 公益使命声明，下方分列 About / Contact / Courses 及多国语言切换。",
          noteEn: "Full-width #0B2149 navy footer featuring the nonprofit mission statement above multi-column sitemap links, app badges, and country switcher.",
          bounds: {
            desktop: { topPct: 92.66, heightPct: 7.34 },
            mobile: { topPct: 93.35, heightPct: 6.65 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "khan-sec-01",
      index: "01",
      nameZh: "顶栏导航与靛蓝公益首屏",
      nameEn: "Global Bar & Match Banner",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/khan-academy/sections/01-div.webp",
      noteZh: "白底居中翡翠叶标衔接深靛蓝（#252368）年度筹款横幅与高对比 #1865F2 皇家蓝按钮。",
      noteEn: "Centered leaf-green mark above the #252368 nonprofit match banner and crisp 4px-radius #1865F2 primary CTA."
    },
    {
      id: "khan-sec-02",
      index: "02",
      nameZh: "深海蓝公益使命索引页脚",
      nameEn: "Deep-Navy Mission Footer",
      selector: "<footer>",
      bbox: "1440 × 740px (y: 9344px)",
      img: "/catalog/khan-academy/sections/02-footer.webp",
      noteZh: "#0B2149 深海军蓝底面清晰排布免费教育使命、三栏全站索引、移动端下载与国际化切换器。",
      noteEn: "Authoritative #0B2149 navy footer organizing the nonprofit mission, full discipline sitemap, store badges, and locale controls."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白纸主底",
      roleEn: "Pure White Canvas",
      cssVar: "--ka-canvas",
      hex: "#FFFFFF",
      share: "50.0%"
    },
    {
      roleZh: "柔和浅灰学科底",
      roleEn: "Soft Neutral Surface",
      cssVar: "--ka-surface",
      hex: "#F5F5F5",
      share: "28.3%"
    },
    {
      roleZh: "学院深海蓝页脚",
      roleEn: "Deep Navy Footer",
      cssVar: "--ka-navy",
      hex: "#0B2149",
      share: "10.8%"
    },
    {
      roleZh: "公益横幅靛蓝底",
      roleEn: "Indigo Banner Surface",
      cssVar: "--ka-indigo",
      hex: "#252368",
      share: "8.9%"
    },
    {
      roleZh: "行动主按钮亮蓝",
      roleEn: "Academy Action Blue",
      cssVar: "--ka-blue",
      hex: "#1865F2",
      share: "1.2%"
    },
    {
      roleZh: "标志翡翠叶绿点",
      roleEn: "Signature Leaf Green",
      cssVar: "--ka-green",
      hex: "#14BF96",
      share: "0.4%"
    },
    {
      roleZh: "柔和淡冰蓝过渡",
      roleEn: "Ice Blue Callout Tint",
      cssVar: "--ka-ice",
      hex: "#EDF3FE",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Source Serif Pro",
      freeAlternative: "Source Serif 4",
      size: "40px",
      weight: "600",
      lineHeight: "48px (1.20)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Source Serif 4\", Georgia, serif; font-size: 40px; font-weight: 600; line-height: 1.2; letter-spacing: -0.01em; color: #21242C;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Lato",
      freeAlternative: "DM Sans",
      size: "28px",
      weight: "700",
      lineHeight: "34px (1.21)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 28px; font-weight: 700; line-height: 1.21; color: #21242C;"
    },
    {
      level: "H3 Pillar Title",
      detectedFamily: "Source Serif Pro",
      freeAlternative: "Source Serif 4",
      size: "25px",
      weight: "400",
      lineHeight: "30px (1.20)",
      tracking: "-0.1px",
      cssSnippet: "font-family: \"Source Serif 4\", Georgia, serif; font-size: 25px; font-weight: 400; line-height: 1.2; color: #21242C;"
    },
    {
      level: "Body & Meta",
      detectedFamily: "Helvetica Neue",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "22px (1.57)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.57; color: #21242C;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "皇家蓝主行动按钮（Start here）",
      targetEn: "Academy Blue CTA Button",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "height: 56px · padding: 0 32px · bg: #1865F2",
      cssSnippet: "height: 56px; padding: 0 32px; border-radius: 4px; background: #1865F2; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "浅灰全学科目录容器",
      targetEn: "Neutral Subject Tree Container",
      radius: "8px",
      border: "1px solid #DBDCDD",
      shadow: "none",
      extra: "1200px container · bg: #F5F5F5",
      cssSnippet: "max-width: 1200px; background: #F5F5F5; border: 1px solid #DBDCDD; border-radius: 8px;"
    },
    {
      targetZh: "63px 简洁导航栏容器",
      targetEn: "Balanced Global Utility Bar",
      radius: "0px",
      border: "1px solid #DBDCDD",
      shadow: "none",
      extra: "bg: #FFFFFF · centered emblem",
      cssSnippet: "height: 63px; background: #FFFFFF; border-bottom: 1px solid #DBDCDD;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "皇家蓝主按钮（Learners / Teachers）",
      targetEn: "Primary Academy Blue CTA",
      restBg: "#1865F2",
      restBorder: "#1865F2",
      restColor: "#FFFFFF",
      hoverBg: "#134EC2",
      hoverBorder: "#134EC2",
      hoverColor: "#FFFFFF",
      transition: "150ms ease-in-out",
      cssSnippet: ".ka-btn { background: #1865F2; color: #FFFFFF; border-radius: 4px; transition: background-color 150ms ease-in-out; }\n.ka-btn:hover { background: #134EC2; }"
    },
    {
      targetZh: "学科章节链接条目",
      targetEn: "Subject Directory Link",
      restBg: "#F5F5F5",
      restBorder: "#DBDCDD",
      restColor: "#21242C",
      hoverBg: "#EDF3FE",
      hoverBorder: "#1865F2",
      hoverColor: "#1865F2",
      transition: "150ms ease",
      cssSnippet: ".ka-link { color: #21242C; transition: color 150ms ease; }\n.ka-link:hover { color: #1865F2; text-decoration: underline; }"
    }
  ]
};
