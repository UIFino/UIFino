import type { CatalogScrapedData } from "@/core/design-md";

export const brilliantScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "互动门户",
      titleEn: "Tutor Home",
      path: "/",
      url: "https://brilliant.org/",
      desktopImg: "/catalog/brilliant/pages/home-desktop.webp",
      mobileImg: "/catalog/brilliant/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮纯白满圆胶囊顶栏",
          nameEn: "Floating White Pill Navbar",
          layoutZh: "纯白胶囊顶栏",
          layoutEn: "White Pill Navbar",
          noteZh: "84px 留白顶栏内嵌通栏纯白满圆胶囊条，左置衬线斜重音 `Brilliant` 徽标，右置细灰框 `Sign in` 胶囊。",
          noteEn: "84px floating #FFFFFF pill bar pairing the `Brilliant` wordmark on the left with a 1px-bordered `Sign in` pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.99 },
            mobile: { topPct: 0, heightPct: 0.95 }
          }
        },
        {
          index: "02",
          nameZh: "斜排七张互动题卡首屏",
          nameEn: "7-Card Fan & Dual Pill Hero",
          layoutZh: "双钮配七题卡",
          layoutEn: "2 Pills + 7 Cards",
          noteZh: "斜体混排主标题与翠绿/纯白双身份按钮下方，七张几何切分、递归代码与正弦波互动题卡呈轻盈弧线摊开。",
          noteEn: "Mixed-italic headline and green `I'm a learner` pill above 7 angled interactive math, code, and sine-wave cards.",
          bounds: {
            desktop: { topPct: 0.99, heightPct: 13.51 },
            mobile: { topPct: 0.95, heightPct: 12.55 }
          }
        },
        {
          index: "03",
          nameZh: "绿萌导师四步交错与学科台",
          nameEn: "Koji Tutor & Subject Sandbox",
          layoutZh: "四步导师沙盒",
          layoutEn: "Koji + Topic Tabs",
          noteZh: "绿色几何吉祥物 Koji 引领四组左右交错互动白板演示，下接五枚满圆胶囊切换的二次函数拖拽沙盒。",
          noteEn: "4 alternating interactive canvas demos with `Koji` tutor, followed by a 5-pill subject selector and live Quadratics sandbox.",
          bounds: {
            desktop: { topPct: 14.5, heightPct: 50.5 },
            mobile: { topPct: 13.5, heightPct: 53.0 }
          }
        },
        {
          index: "04",
          nameZh: "名校认证五联口碑与黑页脚",
          nameEn: "Accreditation, Quotes & Foot",
          layoutZh: "认证墙配黑底",
          layoutEn: "Trust + Dark Foot",
          noteZh: "五千所课堂实景、WASC/COPPA 教育认证与哈佛麻省理工团队背书后，以五张家长证言卡与纯黑页脚收束。",
          noteEn: "5,000+ schools, WASC/COPPA badges, MIT/Harvard pedigree, and 5-card review carousel above the #000000 footer.",
          bounds: {
            desktop: { topPct: 65.0, heightPct: 35.0 },
            mobile: { topPct: 66.5, heightPct: 33.5 }
          }
        }
      ]
    },
    {
      id: "courses",
      titleZh: "课程目录",
      titleEn: "STEM Topics",
      path: "/courses/",
      url: "https://brilliant.org/courses/",
      desktopImg: "/catalog/brilliant/pages/courses-desktop.webp",
      mobileImg: "/catalog/brilliant/pages/courses-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "主题下划线与绿钮清爽顶栏",
          nameEn: "Topics Active-Tab Topbar",
          layoutZh: "下划线绿钮栏",
          layoutEn: "Active-Tab Topbar",
          noteZh: "72px 纯白顶栏以黑底线高亮 `Topics` 当前页，右侧并列细框登录与翠绿实心 `Sign up` 胶囊。",
          noteEn: "72px #FFFFFF bar highlighting `Topics` with a crisp black underline opposite `Sign in` and green `Sign up` pills.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.18 },
            mobile: { topPct: 0, heightPct: 0.54 }
          }
        },
        {
          index: "02",
          nameZh: "八阶蓝系立体几何数学路径",
          nameEn: "8-Tier Isometric Math Track",
          layoutZh: "八阶蓝几何轨",
          layoutEn: "8 Blue Math Rows",
          noteZh: "纯白大留白画布上，八枚钴蓝等轴测立体符号依次串联基础算术、代数、微积分、逻辑推理与无穷数学。",
          noteEn: "Generous white canvas lining up 8 cobalt-blue 3D geometric icons from `Math Foundations` through `Calculus` and `Logic`.",
          bounds: {
            desktop: { topPct: 2.18, heightPct: 48.82 },
            mobile: { topPct: 0.54, heightPct: 51.64 }
          }
        },
        {
          index: "03",
          nameZh: "紫系编程与暖金科学学科轨",
          nameEn: "Violet CS & Amber Science",
          layoutZh: "紫橙双学科轨",
          layoutEn: "CS + Science Rows",
          noteZh: "以电光紫立体图标区分计算机与 Python 课程，再以琥珀橙与暖金球体图标开启数据分析与自然科学。",
          noteEn: "Color-coded discipline tracks using violet isometric glyphs for `Programming & CS` and warm amber for `Data & Science`.",
          bounds: {
            desktop: { topPct: 51.0, heightPct: 30.0 },
            mobile: { topPct: 52.18, heightPct: 33.65 }
          }
        },
        {
          index: "04",
          nameZh: "纯黑四列课程指南与合规底",
          nameEn: "Solid-Black 4-Col Footer",
          layoutZh: "纯黑四列页脚",
          layoutEn: "Black 4-Col Foot",
          noteZh: "#000000 纯黑底板分四列收纳课程、家庭学校与幕后故事链接，左下附儿童隐私安全认证徽章。",
          noteEn: "#000000 4-column footer with `kidSAFE COPPA` certification seal and social links.",
          bounds: {
            desktop: { topPct: 81.0, heightPct: 19.0 },
            mobile: { topPct: 85.83, heightPct: 14.17 }
          }
        }
      ]
    },
    {
      id: "educators",
      titleZh: "校园课堂",
      titleEn: "For Educators",
      path: "/educators/",
      url: "https://brilliant.org/educators/",
      desktopImg: "/catalog/brilliant/pages/educators-desktop.webp",
      mobileImg: "/catalog/brilliant/pages/educators-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简双端教师登录白底栏",
          nameEn: "Minimal Educator Topbar",
          layoutZh: "极简双端顶栏",
          layoutEn: "Minimal Topbar",
          noteZh: "78px 极简白栏仅保留左端品牌标与右端已有账号登录胶囊。",
          noteEn: "78px distraction-free white header pairing `Brilliant` with an `Existing user? Sign in` pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 1.0 }
          }
        },
        {
          index: "02",
          nameZh: "暖灰圆角首屏卡与课堂三景",
          nameEn: "Chalk Hero Card & 3 Pillars",
          layoutZh: "大灰卡配三景",
          layoutEn: "Hero Box + 3 Rows",
          noteZh: "#F5F3F1 大圆角首屏横卡展示几何对折互动题与免费申请绿钮，下接三栏数据背书与三段图文交错课堂场景。",
          noteEn: "#F5F3F1 rounded hero card (`Apply for access →` green CTA + geometry puzzle) above 3 proof badges and 3 alternating rows.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 35.83 },
            mobile: { topPct: 1.0, heightPct: 38.0 }
          }
        },
        {
          index: "03",
          nameZh: "跨年级课标沙盒与薄荷隐私",
          nameEn: "Grades 5–12 Sandbox & Privacy",
          layoutZh: "课标台配绿盾",
          layoutEn: "Sandbox + Shield",
          noteZh: "四科切换题库沙盒与教师彩块证言卡下方，以清透薄荷蓝腰带托起立体盾牌诠释全球校园隐私合规。",
          noteEn: "Grades 5–12 interactive sandbox and teacher quotes above a mint-tinted K–12 COPPA/FERPA privacy shield band.",
          bounds: {
            desktop: { topPct: 36.93, heightPct: 36.57 },
            mobile: { topPct: 39.0, heightPct: 36.5 }
          }
        },
        {
          index: "04",
          nameZh: "多彩教学用法课堂照与页脚",
          nameEn: "Pastel Use-Cases & Classroom",
          layoutZh: "彩卡配实景底",
          layoutEn: "Use-Cases + Foot",
          noteZh: "粉青绿暖色卡片列举课前热身与拔高用法，经课标认证与满幅师生实景横幅汇入纯黑页脚。",
          noteEn: "Pastel classroom use-case cards, WASC alignment box, and full-bleed classroom CTA banner above the black footer.",
          bounds: {
            desktop: { topPct: 73.5, heightPct: 26.5 },
            mobile: { topPct: 75.5, heightPct: 24.5 }
          }
        }
      ]
    },
    {
      id: "assessments",
      titleZh: "能力测评",
      titleEn: "Assessments",
      path: "/assessments/",
      url: "https://brilliant.org/assessments/",
      desktopImg: "/catalog/brilliant/pages/assessments-desktop.webp",
      mobileImg: "/catalog/brilliant/pages/assessments-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮细框胶囊测评页顶栏",
          nameEn: "Floating Pill Assessment Bar",
          layoutZh: "细框胶囊顶栏",
          layoutEn: "Floating Pill Bar",
          noteZh: "80px 顶栏保持纯白胶囊条悬浮于浅灰题卡底纹之上。",
          noteEn: "80px floating white pill navbar over a subtle isometric worksheet backdrop.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.15 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "编号一二三立体微距测评卡",
          nameEn: "Numbered 1–2–3 Assessment Trio",
          layoutZh: "三阶立体徽章",
          layoutEn: "1-2-3 Badge Cards",
          noteZh: "右置圆圈序号 `1`、`2`、`3`，以紫、粉、蓝、绿通透立体游戏徽章拆解随堂小测、单元统测与错题复盘。",
          noteEn: "Circled `1 · 2 · 3` chapters pairing glossy 3D violet/teal badges for Skill Checks, Unit/Mock Tests, and Koji Reviews.",
          bounds: {
            desktop: { topPct: 1.15, heightPct: 46.99 },
            mobile: { topPct: 0.85, heightPct: 49.15 }
          }
        },
        {
          index: "03",
          nameZh: "知识依赖拓扑图与自适应流",
          nameEn: "Skill Graph & Adaptive Logic",
          layoutZh: "知识树配四维",
          layoutEn: "Skill Map + 2x2",
          noteZh: "暖灰底分三段图解前置知识点有向图、三圆勾选题路探测与诊断广度四象限矩阵。",
          noteEn: "Warm #F5F3F1 band illustrating the prerequisite `Skill Graph`, 3-node adaptive pathing, and 2x2 diagnostic quadrant.",
          bounds: {
            desktop: { topPct: 48.14, heightPct: 25.32 },
            mobile: { topPct: 50.0, heightPct: 26.5 }
          }
        },
        {
          index: "04",
          nameZh: "五步速览对照表与翠绿底栏",
          nameEn: "5-Row TLDR Table & CTA Foot",
          layoutZh: "五步表配绿钮",
          layoutEn: "TLDR Table + Foot",
          noteZh: "右上附 `TLDR` 胶囊签，以五步黑圆序号表格总结测评闭环，下接薄荷绿按压开始钮与纯黑页脚。",
          noteEn: "5-row numbered summary table (`TLDR` badge) followed by a mint-green `Get started` pill and #000000 footer.",
          bounds: {
            desktop: { topPct: 73.46, heightPct: 26.54 },
            mobile: { topPct: 76.5, heightPct: 23.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "brilliant-sec-01",
      index: "01",
      nameZh: "通栏纯白微投影满圆胶囊顶栏",
      nameEn: "Floating Full-Round White Pill Bar",
      selector: "<header>",
      bbox: "1440 × 84px (y: 56px)",
      img: "/catalog/brilliant/sections/01-header.webp",
      noteZh: "#FAF9F8 暖白底上悬浮 55px 高纯白胶囊导航栏，1px #E4E4E4 柔边内仅置左端品牌字与右端登录钮。",
      noteEn: "84px header band floating a 55px-tall `9999px` #FFFFFF pill bar with 1px #E4E4E4 border and minimal `Sign in` pill."
    },
    {
      id: "brilliant-sec-02",
      index: "02",
      nameZh: "双身份胶囊与七张斜排互动题卡",
      nameEn: "Learner Pills & 7-Card STEM Fan",
      selector: "<section>",
      bbox: "1440 × 920px (y: 129px)",
      img: "/catalog/brilliant/sections/02-section.webp",
      noteZh: "54px 斜体重点词标题配翠绿立体学习者按钮，下方弧形展开几何拼图、Python 递归、代数面积与三角函数互动卡。",
      noteEn: "54px `CoFo Robert` headline and green pill CTA above 7 tilted interactive geometry, coding, and trigonometry cards."
    },
    {
      id: "brilliant-sec-03",
      index: "03",
      nameZh: "五学科满圆胶囊与二次函数沙盒",
      nameEn: "5-Subject Pill Tabs & Live Quadratics",
      selector: "<section>",
      bbox: "1440 × 920px (y: 3812px)",
      img: "/catalog/brilliant/sections/03-section.webp",
      noteZh: "`Algebra` 激活态呈纯黑实心胶囊，下方白底大圆角工作台左列十八个知识点，右置光标可拖拽代数面积方块。",
      noteEn: "Solid #000000 active `Algebra` pill above a 2-column card pairing 18 curriculum topics with a draggable `Quadratics` canvas."
    },
    {
      id: "brilliant-sec-04",
      index: "04",
      nameZh: "哈佛麻省理工背书与课堂认证列",
      nameEn: "Classroom Proof & MIT/Harvard Pedigree",
      selector: "<section>",
      bbox: "1440 × 920px (y: 5425px)",
      img: "/catalog/brilliant/sections/04-section.webp",
      noteZh: "暖白画布以舒适双栏留白展示 WASC/kidSAFE 双重权威徽章及剑桥查尔斯河航拍研发团队背书。",
      noteEn: "Clean 2-column alternating rows pairing WASC/kidSAFE certification seals with MIT, Harvard, and Caltech educator credits."
    },
    {
      id: "brilliant-sec-05",
      index: "05",
      nameZh: "深夜书桌专注实景与双端下载幕",
      nameEn: "Warm Study Photography & App Finale",
      selector: "<section>",
      bbox: "1440 × 920px (y: 7363px)",
      img: "/catalog/brilliant/sections/05-section.webp",
      noteZh: "暖光灯下少年专注推导特写全幅铺满，居中叠印纯白衬线宣言、满圆 `Get started` 胶囊与双应用商店徽章。",
      noteEn: "Full-bleed warm study portrait centering white display copy, a solid #FFFFFF `Get started` pill, and iOS/Android badges."
    },
    {
      id: "brilliant-sec-06",
      index: "06",
      nameZh: "纯黑高对比四列课程与合规页脚",
      nameEn: "Solid-Black 4-Column STEM Footer",
      selector: "<footer>",
      bbox: "1440 × 680px (y: 7840px)",
      img: "/catalog/brilliant/sections/06-footer.webp",
      noteZh: "#000000 纯黑底板收束全页明亮画布，分四列清晰罗列课程、校园与幕后专栏，左下附儿童隐私安全蓝章。",
      noteEn: "#000000 high-contrast footer organizing 4 navigation columns above the `kidSAFE COPPA` badge and legal links."
    }
  ],
  measuredColors: [
    {
      roleZh: "无干扰交互题卡纯白主画布",
      roleEn: "Distraction-Free Canvas White",
      cssVar: "--br-canvas",
      hex: "#FFFFFF",
      share: "74.5%"
    },
    {
      roleZh: "交替章节暖粉笔灰衬底色",
      roleEn: "Warm Chalk-Stone Band",
      cssVar: "--br-chalk",
      hex: "#F5F3F1",
      share: "15.2%"
    },
    {
      roleZh: "标题激活胶囊与页脚纯黑",
      roleEn: "Pure Ink & Active Pill Black",
      cssVar: "--br-ink",
      hex: "#000000",
      share: "4.8%"
    },
    {
      roleZh: "首屏与顶栏过渡柔白底色",
      roleEn: "Soft Alabaster Hero Wash",
      cssVar: "--br-alabaster",
      hex: "#FAF9F8",
      share: "2.6%"
    },
    {
      roleZh: "学习者主行动活力翠绿",
      roleEn: "Learner Action Emerald Green",
      cssVar: "--br-green",
      hex: "#23B24B",
      share: "1.5%"
    },
    {
      roleZh: "胶囊按钮与题卡细描边灰",
      roleEn: "Crisp Pill Hairline Gray",
      cssVar: "--br-border",
      hex: "#E4E4E4",
      share: "1.4%"
    }
  ],
  measuredTypography: [
    {
      level: "Hero H1",
      detectedFamily: "CoFo Robert",
      freeAlternative: "Plus Jakarta Sans",
      size: "54px",
      weight: "500",
      lineHeight: "59.4px (1.10)",
      tracking: "-1px (-0.019em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 54px; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; color: #000000;'
    },
    {
      level: "Section H2",
      detectedFamily: "CoFo Robert",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "500",
      lineHeight: "48.4px (1.10)",
      tracking: "-0.84px (-0.019em)",
      cssSnippet:
        'font-family: "Plus Jakarta Sans", sans-serif; font-size: 44px; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; color: #000000;'
    },
    {
      level: "Problem Body",
      detectedFamily: "CoFo Brilliant",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet:
        'font-family: "DM Sans", "Inter", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #575553;'
    },
    {
      level: "Subject Pill",
      detectedFamily: "CoFo Brilliant",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "600",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet:
        'font-family: "DM Sans", sans-serif; font-size: 14px; font-weight: 600; line-height: 1.43; color: #000000;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "满圆胶囊学科切换钮（Foundations / Algebra）",
      targetEn: "Full-Round Subject Filter Pill",
      radius: "9999px",
      border: "1px solid #E4E4E4",
      shadow: "rgba(0, 0, 0, 0.05) 0px 4px 10px 0px",
      extra: "height: 46px · active flips to solid #000000",
      cssSnippet:
        "height: 46px; padding: 0 22px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #E4E4E4; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05); color: #000000;"
    },
    {
      targetZh: "底部厚边物理按压闯关钮",
      targetEn: "Tactile 4px-Lip Press Pill",
      radius: "60px",
      border: "2px solid #000000",
      shadow: "rgba(0, 0, 0, 0.1) 0px 4px 0px 0px",
      extra: "height: 44px · crisp physical press lip",
      cssSnippet:
        "height: 44px; padding: 0 26px; border-radius: 60px; border: 2px solid #000000; box-shadow: 0 4px 0 rgba(0, 0, 0, 0.12); font-weight: 600;"
    },
    {
      targetZh: "互动几何白板演示圆角托盘",
      targetEn: "Interactive Manipulative Tray",
      radius: "20px",
      border: "1px solid #E4E4E4",
      shadow: "0 8px 24px rgba(0, 0, 0, 0.04)",
      extra: "warm #F5F3F1 outer stage framing #FFFFFF canvas",
      cssSnippet:
        "border-radius: 20px; background: #FFFFFF; border: 1px solid #E4E4E4; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "学科切换满圆胶囊（Foundations / Calculus）",
      targetEn: "Subject Selector Pill",
      restBg: "#FFFFFF",
      restBorder: "#E4E4E4",
      restColor: "#000000",
      hoverBg: "#FAF9F8",
      hoverBorder: "#000000",
      hoverColor: "#000000",
      transition: "color 150ms ease, transform 250ms cubic-bezier(0.22, 1, 0.36, 1)",
      cssSnippet:
        ".br-topic-pill { background: #FFFFFF; border: 1px solid #E4E4E4; border-radius: 9999px; transition: transform 250ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms ease; }\n.br-topic-pill:hover { border-color: #000000; transform: translateY(-2px); }"
    },
    {
      targetZh: "翠绿学习者主行动胶囊（I'm a learner）",
      targetEn: "Emerald Learner Primary CTA",
      restBg: "#23B24B",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#1E9B40",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1), background-color 150ms ease",
      cssSnippet:
        ".br-learner-cta { background: #23B24B; color: #FFFFFF; border-radius: 9999px; box-shadow: 0 4px 0 #167A31; transition: all 150ms ease; }\n.br-learner-cta:hover { background: #1E9B40; transform: translateY(-1px); }"
    },
    {
      targetZh: "立体几何学科路径行（Math Foundations / Calculus）",
      targetEn: "Isometric Course Track Row",
      restBg: "#FFFFFF",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#FAF9F8",
      hoverBorder: "#E4E4E4",
      hoverColor: "#147A6D",
      transition: "background-color 160ms ease, transform 200ms ease",
      cssSnippet:
        ".br-track-row { border-radius: 16px; transition: background-color 160ms ease, transform 200ms ease; }\n.br-track-row:hover { background: #FAF9F8; transform: translateX(4px); }"
    }
  ]
};
