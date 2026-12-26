import type { CatalogScrapedData } from "@/core/design-md";

export const freecodecampScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1300px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.freecodecamp.org/",
      desktopImg: "/catalog/freecodecamp/pages/home-desktop.jpg",
      mobileImg: "/catalog/freecodecamp/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深海军蓝顶部导航",
          nameEn: "Navy Top Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "桌面与移动均高 38px，深蓝 #0A0A23 底板整合搜索框、居中篝火徽标与菜单登录。",
          noteEn: "Compact 38px #0A0A23 bar holding search, centered campfire logo, Menu, and Sign in.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.43 },
            mobile: { topPct: 0, heightPct: 0.28 }
          }
        },
        {
          index: "02",
          nameZh: "主视觉与企业背书",
          nameEn: "Hero & Alumni Logos",
          layoutZh: "双栏图文带",
          layoutEn: "Split Hero",
          noteZh: "72px 粗体标题搭配琥珀金免费按钮、学员合影与苹果谷歌等大厂就职徽标。",
          noteEn: "Bold 72px Lato hero, amber CTA button, learner photo, and employer logo strip.",
          bounds: {
            desktop: { topPct: 0.43, heightPct: 10.41 },
            mobile: { topPct: 0.28, heightPct: 8.75 }
          }
        },
        {
          index: "03",
          nameZh: "四大免费学习优势",
          nameEn: "Why FreeCodeCamp Band",
          layoutZh: "深色四格带",
          layoutEn: "Dark Benefits",
          noteZh: "深灰蓝 #3B3B4F 背景突出庞大社区、免费课程、真实认证与高效路径。",
          noteEn: "Slate-navy #3B3B4F band detailing community scale, free access, and verified certs.",
          bounds: {
            desktop: { topPct: 10.84, heightPct: 8.11 },
            mobile: { topPct: 9.03, heightPct: 8.84 }
          }
        },
        {
          index: "04",
          nameZh: "校友转行口碑故事",
          nameEn: "Alumni Testimonials",
          layoutZh: "图文故事列",
          layoutEn: "Story Cards",
          noteZh: "方正黑白框人像卡片呈现真实跨行转码工程师故事与就业背书。",
          noteEn: "Square-framed alumni portraits paired with candid career-transition testimonials.",
          bounds: {
            desktop: { topPct: 18.95, heightPct: 15.77 },
            mobile: { topPct: 17.87, heightPct: 20.34 }
          }
        },
        {
          index: "05",
          nameZh: "推荐认证课程清单",
          nameEn: "Curriculum Track List",
          layoutZh: "通栏堆叠卡",
          layoutEn: "Stacked Tracks",
          noteZh: "经典 0px 描边通栏清单排列前端、算法、Python、数据科学、英语与中文认证路径。",
          noteEn: "Signature 0px bordered bar rows organizing web, algorithm, Python, data, and language tracks.",
          bounds: {
            desktop: { topPct: 34.72, heightPct: 30.34 },
            mobile: { topPct: 38.21, heightPct: 19.04 }
          }
        },
        {
          index: "06",
          nameZh: "课程目录总览区",
          nameEn: "Course Catalog Grid",
          layoutZh: "三列目录网",
          layoutEn: "Catalog Grid",
          noteZh: "多列精简卡片快速检索全部专项模块与入门实验项目。",
          noteEn: "Multi-column catalog cards indexing standalone coding modules and practice labs.",
          bounds: {
            desktop: { topPct: 65.06, heightPct: 9.95 },
            mobile: { topPct: 57.25, heightPct: 10.34 }
          }
        },
        {
          index: "07",
          nameZh: "常见问题解答区",
          nameEn: "FAQ List Section",
          layoutZh: "单列问答流",
          layoutEn: "FAQ Feed",
          noteZh: "直白清晰的排版解答公益模式、学习时长、认证价值与社区规则。",
          noteEn: "Plainspoken editorial FAQ answering nonprofit mission, pacing, and certificate questions.",
          bounds: {
            desktop: { topPct: 75.01, heightPct: 17.03 },
            mobile: { topPct: 67.59, heightPct: 16.87 }
          }
        },
        {
          index: "08",
          nameZh: "热门指南与页脚",
          nameEn: "Guides & Footer",
          layoutZh: "灰底多列尾",
          layoutEn: "Dense Footer",
          noteZh: "密集整理热门编程教程词条、非营利声明与移动应用下载入口。",
          noteEn: "Comprehensive footer organizing trending programming guides, mission notes, and app links.",
          bounds: {
            desktop: { topPct: 92.04, heightPct: 7.96 },
            mobile: { topPct: 84.46, heightPct: 15.54 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "freecodecamp-sec-01",
      index: "01",
      nameZh: "首屏宣言与企业背书",
      nameEn: "Hero & Employer Strip",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/freecodecamp/sections/01-div.webp",
      noteZh: "浅灰纸底上 72px 粗体标题与琥珀金按钮极具实用主义力量。",
      noteEn: "Utilitarian 72px headline paired with high-contrast #FEAC32 amber CTA and employer logos."
    },
    {
      id: "freecodecamp-sec-02",
      index: "02",
      nameZh: "四大免费学习优势",
      nameEn: "Why FreeCodeCamp Band",
      selector: "<div>",
      bbox: "1440 × 719px (y: 962px)",
      img: "/catalog/freecodecamp/sections/02-div.webp",
      noteZh: "深灰蓝背景以极简两列排版列出社区与认证核心优势。",
      noteEn: "Slate-navy block communicating nonprofit benefits cleanly without visual fluff."
    },
    {
      id: "freecodecamp-sec-03",
      index: "03",
      nameZh: "校友转行真实故事",
      nameEn: "Alumni Story Cards",
      selector: "<div>",
      bbox: "1440 × 840px (y: 1681px)",
      img: "/catalog/freecodecamp/sections/03-div.webp",
      noteZh: "直白平实的图文人像卡片提供真实可信的职业转型背书。",
      noteEn: "Grounded square-framed portrait cards showcasing authentic engineering career outcomes."
    },
    {
      id: "freecodecamp-sec-04",
      index: "04",
      nameZh: "推荐认证课程路径",
      nameEn: "Curriculum Stack List",
      selector: "<div>",
      bbox: "1440 × 840px (y: 3081px)",
      img: "/catalog/freecodecamp/sections/04-div.webp",
      noteZh: "标志性 0px 深蓝描边通栏堆叠按钮，高效清晰。",
      noteEn: "Iconic full-width 0px bordered rows presenting structured coding certifications."
    },
    {
      id: "freecodecamp-sec-05",
      index: "05",
      nameZh: "全量课程目录检索",
      nameEn: "Course Catalog Grid",
      selector: "<div>",
      bbox: "1440 × 840px (y: 5773px)",
      img: "/catalog/freecodecamp/sections/05-div.webp",
      noteZh: "规整三列模块入口便于学习者按主题快速筛选。",
      noteEn: "Clean multi-column directory surfacing modular courses and quick-start labs."
    },
    {
      id: "freecodecamp-sec-06",
      index: "06",
      nameZh: "常见问题直白解答",
      nameEn: "Plainspoken FAQ Block",
      selector: "<div>",
      bbox: "1440 × 840px (y: 6656px)",
      img: "/catalog/freecodecamp/sections/06-div.webp",
      noteZh: "简洁高可读单栏排版直观回答公益平台核心疑问。",
      noteEn: "High-legibility single-column FAQ reinforcing transparency and free-access policy."
    }
  ],
  measuredColors: [
    {
      roleZh: "浅灰主画布",
      roleEn: "Light Grey Canvas",
      cssVar: "--gray-05",
      hex: "#F5F6F7",
      share: "38.6%"
    },
    {
      roleZh: "纯白卡片表面",
      roleEn: "Pure White Card",
      cssVar: "--gray-00",
      hex: "#FFFFFF",
      share: "30.5%"
    },
    {
      roleZh: "深灰蓝强调带",
      roleEn: "Slate Navy Band",
      cssVar: "--gray-75",
      hex: "#3B3B4F",
      share: "8.4%"
    },
    {
      roleZh: "午夜海军蓝底",
      roleEn: "Midnight Navy Bar",
      cssVar: "--gray-90",
      hex: "#0A0A23",
      share: "0.5%"
    },
    {
      roleZh: "琥珀金按钮色",
      roleEn: "Amber Action CTA",
      cssVar: "--gold-primary",
      hex: "#FEAC32",
      share: "1.1%"
    },
    {
      roleZh: "深蓝墨色主字",
      roleEn: "Primary Navy Ink",
      cssVar: "--gray-85",
      hex: "#1B1B32",
      share: "text"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Lato",
      freeAlternative: "Public Sans",
      size: "72px",
      weight: "700",
      lineHeight: "102px",
      tracking: "0em",
      cssSnippet: "font: 700 72px/1.4 'Public Sans', sans-serif;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Lato",
      freeAlternative: "Public Sans",
      size: "36px",
      weight: "700",
      lineHeight: "40px",
      tracking: "0em",
      cssSnippet: "font: 700 36px/1.1 'Public Sans', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Lato",
      freeAlternative: "Public Sans",
      size: "22px",
      weight: "400",
      lineHeight: "33px",
      tracking: "0em",
      cssSnippet: "font: 400 22px/1.5 'Public Sans', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Lato",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "600",
      lineHeight: "20px",
      tracking: "0em",
      cssSnippet: "font: 600 14px/20px 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "琥珀金主按钮",
      targetEn: "Amber Primary CTA",
      radius: "0px",
      border: "3px solid #FEAC32",
      shadow: "none",
      extra: "background: #FEAC32; color: #0A0A23",
      cssSnippet: "border-radius: 0px; border: 3px solid #FEAC32; background: #FEAC32; color: #0A0A23;"
    },
    {
      targetZh: "课程清单通栏行",
      targetEn: "Curriculum Track Row",
      radius: "0px",
      border: "3px solid #1B1B32",
      shadow: "none",
      extra: "background: #D0D0D5",
      cssSnippet: "border-radius: 0px; border: 3px solid #1B1B32; background: #D0D0D5;"
    },
    {
      targetZh: "顶栏导航容器",
      targetEn: "Compact Navy Bar",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "height: 38px; background: #0A0A23",
      cssSnippet: "height: 38px; background: #0A0A23; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀金主按钮",
      targetEn: "Amber CTA Button",
      restBg: "#FEAC32",
      restBorder: "3px solid #FEAC32",
      restColor: "#0A0A23",
      hoverBg: "#FFCC55",
      hoverBorder: "3px solid #0A0A23",
      hoverColor: "#0A0A23",
      transition: "background-color 0.15s ease",
      cssSnippet: ".btn-amber:hover { background: #FFCC55; border-color: #0A0A23; }"
    },
    {
      targetZh: "课程通栏按钮",
      targetEn: "Curriculum Row Link",
      restBg: "#D0D0D5",
      restBorder: "3px solid #1B1B32",
      restColor: "#1B1B32",
      hoverBg: "#0A0A23",
      hoverBorder: "3px solid #0A0A23",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s ease, color 0.15s ease",
      cssSnippet: ".track-row:hover { background: #0A0A23; color: #FFFFFF; }"
    }
  ]
};
