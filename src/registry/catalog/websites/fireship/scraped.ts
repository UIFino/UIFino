import type { CatalogScrapedData } from "@/core/design-md";

export const fireshipScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://fireship.io/",
      desktopImg: "/catalog/fireship/pages/home-desktop.webp",
      mobileImg: "/catalog/fireship/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "火焰标志极简顶栏",
          nameEn: "Flame Brand Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 76px，深曜石底（#0F0D0E）左置橙色火焰矢量标，右侧精简排布 Courses / Snacks 与奶油色 Login 按钮。",
          noteEn: "76px dark navbar (#0F0D0E) pairing the flame mark left with concise Courses/Snacks links and a cream Login trigger right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.08 },
            mobile: { topPct: 0, heightPct: 0.57 }
          }
        },
        {
          index: "02",
          nameZh: "大标首屏与三色理念卡",
          nameEn: "Hero, Value Cards & Logo Bar",
          layoutZh: "左标右机模",
          layoutEn: "Split Hero + 3-Col",
          noteZh: "72px CubanoRegular 宽体大写标题配硬边琥珀黄（#FCBA28）投影胶囊按钮，下接三枚深灰圆角理念卡与单色大厂徽标条。",
          noteEn: "72px CubanoRegular cream display headline and hard-shadow #FCBA28 pill CTA above 3 value cards and a monochrome employer logo strip.",
          bounds: {
            desktop: { topPct: 1.08, heightPct: 16.75 },
            mobile: { topPct: 0.57, heightPct: 11.35 }
          }
        },
        {
          index: "03",
          nameZh: "实战编程课程卡片矩阵",
          nameEn: "Hardcore Courses Grid",
          layoutZh: "四列撞色卡",
          layoutEn: "4-Col Bold Grid",
          noteZh: "以粉、黄、青、绿高饱和平涂封面卡片呈现 React / Query / JS / TS 等旗舰课程，搭配 1px 黑框与复古硬阴影。",
          noteEn: "Vibrant flat-color course tiles (pink, yellow, cyan, emerald) presenting flagship JavaScript and TypeScript workshops with 1px ink borders.",
          bounds: {
            desktop: { topPct: 17.83, heightPct: 16.57 },
            mobile: { topPct: 11.92, heightPct: 26.58 }
          }
        },
        {
          index: "04",
          nameZh: "极速技术微课双排格栅",
          nameEn: "Bite-Sized Snacks Grid",
          layoutZh: "五列彩块格",
          layoutEn: "5-Col Tile Grid",
          noteZh: "高密度彩色图标块墙按语言与框架快速分流，呈现 Fireship 标志性的 100 秒极速入门课目录。",
          noteEn: "Dense neo-brutalist grid of bold color-coded language and framework tiles mirroring Fireship's 100-second micro-lesson catalog.",
          bounds: {
            desktop: { topPct: 34.4, heightPct: 22.1 },
            mobile: { topPct: 38.5, heightPct: 20.5 }
          }
        },
        {
          index: "05",
          nameZh: "顿悟评价与周刊订阅带",
          nameEn: "Testimonial & Bytes Banner",
          layoutZh: "引语加订阅",
          layoutEn: "Quote + Newsletter",
          noteZh: "深炭黑底面居中放大开发者五星金句引语，下方承接 Bytes 邮件周刊品牌条与热门技术专题入口。",
          noteEn: "Centered developer testimonial pull quote above the Bytes weekly newsletter callout and curated topic pills.",
          bounds: {
            desktop: { topPct: 56.5, heightPct: 25.0 },
            mobile: { topPct: 59.0, heightPct: 24.0 }
          }
        },
        {
          index: "06",
          nameZh: "进阶转化区与极简页脚",
          nameEn: "Level-Up CTA & Footer",
          layoutZh: "双栏加底脚",
          layoutEn: "CTA + Dark Footer",
          noteZh: "左文右复古电脑插画收束 PRO 会员转化，底部以火焰标志与单行社交/版权链接安静收口。",
          noteEn: "Split PRO membership CTA paired with a retro monitor graphic, anchored by a compact flame-marked dark footer.",
          bounds: {
            desktop: { topPct: 81.5, heightPct: 18.5 },
            mobile: { topPct: 83.0, heightPct: 17.0 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://fireship.io/login",
      desktopImg: "/catalog/fireship/pages/login-desktop.webp",
      mobileImg: "/catalog/fireship/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "居中火焰登录卡片",
          nameEn: "Centered Auth Card",
          layoutZh: "单卡居中排",
          layoutEn: "Centered Card",
          noteZh: "深曜石纯黑背景居中放置火焰图标、粗体 uppercase 标题、极简细线邮箱密码表单与明黄登录主按钮。",
          noteEn: "Centered dark auth form featuring the flame mark, uppercase display title, minimal inputs, and amber Sign In action.",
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
      id: "fireship-sec-01",
      index: "01",
      nameZh: "火焰顶栏与硬核宣言首屏",
      nameEn: "Flame Header & Hero Stage",
      selector: "<section>",
      bbox: "1440 × 486px (y: 0px)",
      img: "/catalog/fireship/sections/01-section.webp",
      noteZh: "72px CubanoRegular 奶油色大写口号配 5px 硬阴影琥珀黄按钮，右侧点缀霓虹代码视窗形成幽默极客气质。",
      noteEn: "72px cream display slogan and 5px hard-shadow #FCBA28 pill button paired with a playful dark code window."
    },
    {
      id: "fireship-sec-02",
      index: "02",
      nameZh: "三栏学习哲学炭黑卡片带",
      nameEn: "3-Col Learning Value Strip",
      selector: "<section>",
      bbox: "1440 × 415px (y: 486px)",
      img: "/catalog/fireship/sections/02-section.webp",
      noteZh: "三张 #231F20 炭黑卡片分别以橙、黄、紫微图标概括项目驱动、快节奏与社区实战三大卖点。",
      noteEn: "Three charcoal (#231F20) rounded cards with vibrant mini icons outlining fast, project-based engineering lessons."
    },
    {
      id: "fireship-sec-03",
      index: "03",
      nameZh: "单色科技巨头信任徽标条",
      nameEn: "Monochrome Employer Logo Bar",
      selector: "<section>",
      bbox: "1440 × 274px (y: 901px)",
      img: "/catalog/fireship/sections/03-section.webp",
      noteZh: "单行奶油白反相大厂标志横向居中排列，保持高反差暗底与克制留白。",
      noteEn: "Single-row cream-tinted engineering employer logos centered cleanly across the dark canvas."
    },
    {
      id: "fireship-sec-04",
      index: "04",
      nameZh: "粉黄亮色 COURSES 章节头",
      nameEn: "Courses Bold Chapter Banner",
      selector: "<section>",
      bbox: "1440 × 538px (y: 1255px)",
      img: "/catalog/fireship/sections/04-header.webp",
      noteZh: "居中 60px 大字章节标配洋红底块（#F38BA3）高亮，奠定复古新粗野教育频道辨识度。",
      noteEn: "Centered 60px chapter title accented with a flat pink (#F38BA3) highlighter slab setting the neo-brutalist rhythm."
    },
    {
      id: "fireship-sec-05",
      index: "05",
      nameZh: "多巴胺撞色课程封面首排",
      nameEn: "Color-Blocked Course Row",
      selector: "<article>",
      bbox: "1440 × 353px (y: 1793px)",
      img: "/catalog/fireship/sections/05-article.webp",
      noteZh: "等宽课程卡顶部采用高对比黑框平涂色块与粗体技术栈徽章，一眼区分不同前端专题。",
      noteEn: "Equal-width course tiles topped by flat high-contrast colored headers and bold stack titles for instant scanning."
    }
  ],
  measuredColors: [
    {
      roleZh: "曜石炭黑主画布",
      roleEn: "Obsidian Dark Canvas",
      cssVar: "--fire-canvas",
      hex: "#0F0D0E",
      share: "55.1%"
    },
    {
      roleZh: "深炭黑卡片容器",
      roleEn: "Charcoal Card Surface",
      cssVar: "--fire-surface",
      hex: "#231F20",
      share: "27.6%"
    },
    {
      roleZh: "温暖奶油主墨色",
      roleEn: "Warm Cream Primary Ink",
      cssVar: "--fire-cream",
      hex: "#F9F4DA",
      share: "5.2%"
    },
    {
      roleZh: "琥珀明黄主按钮",
      roleEn: "Signal Amber CTA",
      cssVar: "--fire-amber",
      hex: "#FCBA28",
      share: "3.4%"
    },
    {
      roleZh: "翡翠亮绿专题色",
      roleEn: "Arcade Green Accent",
      cssVar: "--fire-green",
      hex: "#0BA95B",
      share: "3.1%"
    },
    {
      roleZh: "糖果洋红标题块",
      roleEn: "Bubblegum Pink Badge",
      cssVar: "--fire-pink",
      hex: "#F38BA3",
      share: "2.2%"
    },
    {
      roleZh: "电光青蓝专题色",
      roleEn: "Electric Cyan Accent",
      cssVar: "--fire-cyan",
      hex: "#12B5E5",
      share: "2.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "CubanoRegular",
      freeAlternative: "Space Grotesk",
      size: "72px",
      weight: "400",
      lineHeight: "72px (1.00)",
      tracking: "0em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 72px; font-weight: 700; line-height: 1.0; text-transform: uppercase; color: #F9F4DA;"
    },
    {
      level: "H2 Chapter Display",
      detectedFamily: "CubanoRegular",
      freeAlternative: "Space Grotesk",
      size: "60px",
      weight: "400",
      lineHeight: "60px (1.00)",
      tracking: "0em",
      cssSnippet: "font-family: \"Space Grotesk\", system-ui, sans-serif; font-size: 60px; font-weight: 700; line-height: 1.0; text-transform: uppercase; color: #F9F4DA;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Outfit",
      freeAlternative: "Outfit",
      size: "24px",
      weight: "400",
      lineHeight: "32px (1.33)",
      tracking: "0em",
      cssSnippet: "font-family: \"Outfit\", system-ui, sans-serif; font-size: 24px; font-weight: 400; line-height: 1.33; color: #F9F4DA;"
    },
    {
      level: "Code & Tech Badge",
      detectedFamily: "Outfit",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "600",
      lineHeight: "18px (1.38)",
      tracking: "0.04em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 600; letter-spacing: 0.04em; color: #FCBA28;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "硬阴影琥珀黄胶囊主按钮",
      targetEn: "Hard-Shadow Amber Pill CTA",
      radius: "9999px",
      border: "1px solid #231F20",
      shadow: "5px 5px 0px 0px #231F20",
      extra: "height: 58px · padding: 0 32px · bg: #FCBA28",
      cssSnippet: "height: 58px; padding: 0 32px; border-radius: 9999px; background: #FCBA28; color: #231F20; border: 1px solid #231F20; box-shadow: 5px 5px 0px 0px #231F20;"
    },
    {
      targetZh: "撞色硬框课程封面卡",
      targetEn: "Color-Blocked Course Card",
      radius: "12px",
      border: "2px solid #231F20",
      shadow: "4px 4px 0px 0px #000000",
      extra: "1376px container · flat saturated top band",
      cssSnippet: "background: #231F20; border: 2px solid #231F20; border-radius: 12px; box-shadow: 4px 4px 0px 0px #000000;"
    },
    {
      targetZh: "极速微课彩色方形图标块",
      targetEn: "Flat-Color Snack Tile",
      radius: "8px",
      border: "2px solid #231F20",
      shadow: "none",
      extra: "high-chroma #0BA95B / #F38BA3 / #12B5E5",
      cssSnippet: "border-radius: 8px; border: 2px solid #231F20; padding: 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀黄硬阴影胶囊按钮",
      targetEn: "Amber Hard-Shadow CTA",
      restBg: "#FCBA28",
      restBorder: "#231F20",
      restColor: "#231F20",
      hoverBg: "#F9F4DA",
      hoverBorder: "#231F20",
      hoverColor: "#231F20",
      transition: "150ms ease-in-out",
      cssSnippet: ".fire-cta { background: #FCBA28; color: #231F20; box-shadow: 5px 5px 0 #231F20; transition: all 150ms ease-in-out; }\n.fire-cta:hover { background: #F9F4DA; transform: translate(2px, 2px); box-shadow: 3px 3px 0 #231F20; }"
    },
    {
      targetZh: "多巴胺专题课程卡片",
      targetEn: "Course Catalog Tile",
      restBg: "#231F20",
      restBorder: "#3A3536",
      restColor: "#F9F4DA",
      hoverBg: "#2B2627",
      hoverBorder: "#FCBA28",
      hoverColor: "#FFFFFF",
      transition: "160ms ease",
      cssSnippet: ".fire-card { background: #231F20; border: 1px solid #3A3536; transition: border-color 160ms ease, transform 160ms ease; }\n.fire-card:hover { border-color: #FCBA28; transform: translateY(-2px); }"
    }
  ]
};
