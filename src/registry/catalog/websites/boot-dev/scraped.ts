import type { CatalogScrapedData } from "@/core/design-md";

export const bootDevScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.boot.dev/",
      desktopImg: "/catalog/boot-dev/pages/home-desktop.jpg",
      mobileImg: "/catalog/boot-dev/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "复古暗金单行顶栏",
          nameEn: "Dark-Gold Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px（移动 56px），深石板蓝黑底（#202330）左置像素徽章与刊名，右侧配精简课程导航与古金（#D69E02）注册按钮。",
          noteEn: "64px desktop (56px mobile) #202330 navbar pairing the RPG crest mark left with concise links and an antique-gold (#D69E02) CTA right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.52 },
            mobile: { topPct: 0, heightPct: 0.33 }
          }
        },
        {
          index: "02",
          nameZh: "冒险 RPG 首屏与理念带",
          nameEn: "Fantasy Hero & AI Thesis",
          layoutZh: "居中暗舞台",
          layoutEn: "Hero + Banner",
          noteZh: "48px 粗体 Arcuata 主标悬于奇幻暗蓝背景，配合古金描边 Start learning 按钮与拒绝教程地狱的实战宣言。",
          noteEn: "Bold 48px Arcuata display headline framed against dark atmospheric artwork with gold-bordered CTAs and engineering thesis copy.",
          bounds: {
            desktop: { topPct: 0.52, heightPct: 19.48 },
            mobile: { topPct: 0.33, heightPct: 20.67 }
          }
        },
        {
          index: "03",
          nameZh: "技能树与后端课程卡牌墙",
          nameEn: "Skill Tree & Course Deck Grid",
          layoutZh: "三列金框卡",
          layoutEn: "3-Col Gold Cards",
          noteZh: "深石板底板以 1px 古金（#D69E02）细边框勾勒 Python / Go / SQL / Docker 等后端闯关卡牌矩阵。",
          noteEn: "Structured grid of antique-gold (#D69E02) framed RPG course cards covering Python, Go, SQL, Docker, and Git.",
          bounds: {
            desktop: { topPct: 20.0, heightPct: 24.0 },
            mobile: { topPct: 21.0, heightPct: 24.5 }
          }
        },
        {
          index: "04",
          nameZh: "薪资数据与浏览器终端演练",
          nameEn: "Salary Proof & Browser Arena",
          layoutZh: "双栏加终端",
          layoutEn: "Charts + Arena",
          noteZh: "条形图直观呈现后端工程师成长回报，下方嵌入实时代码演练界面与游戏化经验值激励。",
          noteEn: "Crisp horizontal benchmark charts transitioning into the live browser coding arena with XP progression feedback.",
          bounds: {
            desktop: { topPct: 44.0, heightPct: 33.0 },
            mobile: { topPct: 45.5, heightPct: 30.5 }
          }
        },
        {
          index: "05",
          nameZh: "常见问题与暗金多栏页脚",
          nameEn: "Gold FAQ & Dark Footer",
          layoutZh: "问答加黑脚",
          layoutEn: "FAQ + Dark Footer",
          noteZh: "古金细线框定折叠常见问题列表与末尾 Write some code 按钮，底端收束于炭黑多栏课程目录页脚。",
          noteEn: "Gold-ruled FAQ accordion and closing conversion button anchored by a deep charcoal multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 77.0, heightPct: 23.0 },
            mobile: { topPct: 76.0, heightPct: 24.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.boot.dev/pricing",
      desktopImg: "/catalog/boot-dev/pages/pricing-desktop.webp",
      mobileImg: "/catalog/boot-dev/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "居中复古暗金会员定价卡",
          nameEn: "Centered Gold Membership Card",
          layoutZh: "单卡居中排",
          layoutEn: "Centered Plan",
          noteZh: "深石板蓝底色居中托起月付 / 年付切换与单张高对比度古金描边会员卡，清晰列出全套课程权益。",
          noteEn: "Deep-slate pricing view centering a monthly/yearly toggle inside a crisp gold-bordered membership card.",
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
      id: "boot-sec-01",
      index: "01",
      nameZh: "奇幻暗金品牌首屏舞台",
      nameEn: "Dark-Gold RPG Hero Stage",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/boot-dev/sections/01-main.webp",
      noteZh: "居中徽标、48px 粗体宣言与古金高亮行动按钮叠加于深蓝暗调氛围背景，极具差异化记忆点。",
      noteEn: "Centered crest logo, bold 48px display heading, and gold-accented CTAs set on moody dark atmospheric stone."
    },
    {
      id: "boot-sec-02",
      index: "02",
      nameZh: "古金描边后端课程卡牌墙",
      nameEn: "Gold-Bordered Course Deck",
      selector: "<section>",
      bbox: "1440 × 840px (y: 3164px)",
      img: "/catalog/boot-dev/sections/02-courses.webp",
      noteZh: "三列等宽 #202330 深卡外镶 1px #D69E02 古金细线框，把枯燥后端技能树包装成游戏装备图鉴。",
      noteEn: "Three-column #202330 course tiles rimmed in 1px #D69E02 antique gold evoking a collectible RPG skill deck."
    },
    {
      id: "boot-sec-03",
      index: "03",
      nameZh: "深炭黑多栏学科页脚",
      nameEn: "Charcoal Multi-Column Footer",
      selector: "<footer>",
      bbox: "1440 × 550px (y: 11858px)",
      img: "/catalog/boot-dev/sections/03-footer.webp",
      noteZh: "古金细线顶边分隔主体与页脚，四列清晰组织平台、语言、资源与法律入口。",
      noteEn: "Gold top divider separating a clean dark sitemap indexing tracks, languages, and community resources."
    }
  ],
  measuredColors: [
    {
      roleZh: "石板夜蓝主画布",
      roleEn: "Slate Night Canvas",
      cssVar: "--boot-canvas",
      hex: "#252936",
      share: "48.7%"
    },
    {
      roleZh: "深渊蓝灰卡片底",
      roleEn: "Deep Card Surface",
      cssVar: "--boot-surface",
      hex: "#202330",
      share: "46.7%"
    },
    {
      roleZh: "暗炭页脚底层色",
      roleEn: "Charcoal Footer Base",
      cssVar: "--boot-footer",
      hex: "#1C1E2A",
      share: "2.3%"
    },
    {
      roleZh: "古铜琥珀金强调",
      roleEn: "Antique RPG Gold Accent",
      cssVar: "--boot-gold",
      hex: "#D69E02",
      share: "1.4%"
    },
    {
      roleZh: "银白冷调正文墨",
      roleEn: "Silver Body Ink",
      cssVar: "--boot-ink",
      hex: "#D7DEE6",
      share: "0.9%"
    },
    {
      roleZh: "柔和钢蓝次级字",
      roleEn: "Steel Secondary Copy",
      cssVar: "--boot-muted",
      hex: "#A3B3C7",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Arcuata",
      freeAlternative: "Fraunces",
      size: "48px",
      weight: "800",
      lineHeight: "48px (1.00)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Fraunces\", Georgia, serif; font-size: 48px; font-weight: 700; line-height: 1.0; letter-spacing: -0.02em; color: #E8ECF1;"
    },
    {
      level: "Body & Cards",
      detectedFamily: "DMSans",
      freeAlternative: "DM Sans",
      size: "20px",
      weight: "500",
      lineHeight: "28px (1.40)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 500; line-height: 1.4; color: #D7DEE6;"
    },
    {
      level: "Code Sandbox",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "0em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 16px; font-weight: 400; color: #D7DEE6;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "古金描边行动主按钮",
      targetEn: "Gold-Rimmed Primary CTA",
      radius: "4px",
      border: "1px solid #D69E02",
      shadow: "0 0 20px rgba(214, 158, 2, 0.25)",
      extra: "bg: #D69E02 · ink: #1C1E2A",
      cssSnippet: "background: #D69E02; color: #1C1E2A; border: 1px solid #D69E02; border-radius: 4px; padding: 12px 24px; font-weight: 700;"
    },
    {
      targetZh: "RPG 课程金边卡片容器",
      targetEn: "Gold-Framed Course Card",
      radius: "8px",
      border: "1px solid #D69E02",
      shadow: "none",
      extra: "bg: #202330 · 1280px container",
      cssSnippet: "background: #202330; border: 1px solid #D69E02; border-radius: 8px; padding: 20px;"
    },
    {
      targetZh: "细边问答手风琴容器",
      targetEn: "Dark FAQ Accordion Frame",
      radius: "6px",
      border: "1px solid #323845",
      shadow: "none",
      extra: "bg: #1C1E2A · warm gold dividers",
      cssSnippet: "background: #1C1E2A; border: 1px solid #323845; border-radius: 6px; padding: 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "古铜琥珀金主按钮（Start learning / Sign up）",
      targetEn: "Antique Gold Action CTA",
      restBg: "#D69E02",
      restBorder: "#D69E02",
      restColor: "#1C1E2A",
      hoverBg: "#F0B61A",
      hoverBorder: "#F0B61A",
      hoverColor: "#1C1E2A",
      transition: "180ms ease",
      cssSnippet: ".boot-cta { background: #D69E02; color: #1C1E2A; border-radius: 4px; transition: all 180ms ease; }\n.boot-cta:hover { background: #F0B61A; }"
    },
    {
      targetZh: "金边技能课程卡牌",
      targetEn: "Course Deck Card",
      restBg: "#202330",
      restBorder: "#4E5564",
      restColor: "#D7DEE6",
      hoverBg: "#252936",
      hoverBorder: "#D69E02",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".boot-card { background: #202330; border: 1px solid #4E5564; transition: all 180ms ease; }\n.boot-card:hover { background: #252936; border-color: #D69E02; }"
    }
  ]
};
