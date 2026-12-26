import type { CatalogScrapedData } from "@/core/design-md";

export const busuuScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.busuu.com/",
      desktopImg: "/catalog/busuu/pages/home-desktop.webp",
      mobileImg: "/catalog/busuu/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "海蓝通栏极简导航栏",
          nameEn: "Sky-Blue Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 56px，#116EEE 明亮海蓝顶栏左置双色圆润 B 标与刊名，右侧紧凑排布语言选择器、登录与免费注册入口。",
          noteEn: "56px bright sky-blue (#116EEE) header placing the rounded Busuu mark left with compact Login and Start learning actions right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.2 },
            mobile: { topPct: 0, heightPct: 0.77 }
          }
        },
        {
          index: "02",
          nameZh: "对话主题首屏与薄荷主钮",
          nameEn: "Vibrant Hero & Mint CTA",
          layoutZh: "左文右插画",
          layoutEn: "Split Hero",
          noteZh: "高饱和海蓝渐变背景配 40px 粗体 Nista 口号与高反差薄荷荧光绿（#11EE92）全圆角胶囊主按钮，右侧融入真人对话气泡。",
          noteEn: "Electric blue hero pairing 40px 800-weight headlines and a full-pill #11EE92 mint CTA with real-life speaking bubble portraits.",
          bounds: {
            desktop: { topPct: 1.2, heightPct: 12.1 },
            mobile: { topPct: 0.77, heightPct: 12.73 }
          }
        },
        {
          index: "03",
          nameZh: "多国旗语言快选横带",
          nameEn: "Language Flag Picker Strip",
          layoutZh: "横向旗标栏",
          layoutEn: "Flag Carousel",
          noteZh: "冰白底面（#F2F7FD）横向排列圆形国旗语种选择项，支持点击即刻切换目标外语课程。",
          noteEn: "Light ice-blue (#F2F7FD) band arranging circular flag buttons for instant language-track selection.",
          bounds: {
            desktop: { topPct: 13.3, heightPct: 9.03 },
            mobile: { topPct: 13.5, heightPct: 9.5 }
          }
        },
        {
          index: "04",
          nameZh: "母语互助三大特色交替排",
          nameEn: "3-Row Alternating Features",
          layoutZh: "图文交替排",
          layoutEn: "Split Features",
          noteZh: "依次以左右错位排布母语社区批改、权威学习进度与真实生活场景对话三大卡片与手机应用截图。",
          noteEn: "Three alternating rows combining native-speaker feedback illustrations, confidence metrics, and mobile real-life lesson previews.",
          bounds: {
            desktop: { topPct: 22.33, heightPct: 28.7 },
            mobile: { topPct: 23.0, heightPct: 37.0 }
          }
        },
        {
          index: "05",
          nameZh: "全球口碑与企业客户背书",
          nameEn: "120M Learners & Trust Logos",
          layoutZh: "数据加企业",
          layoutEn: "Proof + Logos",
          noteZh: "醒目呈现 120M 学员与 Google/Apple 桂冠背书、深蓝注册引导横带以及 Puma / DHL / Uber 等企业客户墙。",
          noteEn: "Highlights 120M learners, store award laurels, a vivid blue conversion band, and monochrome enterprise client marks.",
          bounds: {
            desktop: { topPct: 51.03, heightPct: 35.24 },
            mobile: { topPct: 60.0, heightPct: 28.97 }
          }
        },
        {
          index: "06",
          nameZh: "浅灰多栏索引与语言页脚",
          nameEn: "Multi-Column Global Footer",
          layoutZh: "多栏索引脚",
          layoutEn: "Sitemap Footer",
          noteZh: "沉稳炭黑或深雾灰底板分列语种目录、公司与支持链接，底部集成应用商店下载徽章与版权声明。",
          noteEn: "Organized global footer bundling language directories, help links, app store badges, and locale switcher.",
          bounds: {
            desktop: { topPct: 86.27, heightPct: 13.73 },
            mobile: { topPct: 88.97, heightPct: 11.03 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "busuu-sec-01",
      index: "01",
      nameZh: "海蓝对话首屏与荧光绿钮",
      nameEn: "Sky-Blue Hero & Mint Pill CTA",
      selector: "<section>",
      bbox: "1440 × 621px (y: 0px)",
      img: "/catalog/busuu/sections/01-header.webp",
      noteZh: "高纯度海蓝背景托起 40px 粗标与 #11EE92 薄荷绿胶囊主按钮，右侧展示温暖真实的语言学习气泡。",
      noteEn: "Vibrant blue stage uniting 40px bold copy, a #11EE92 mint pill CTA, and friendly native-speaker portrait bubbles."
    },
    {
      id: "busuu-sec-02",
      index: "02",
      nameZh: "圆形国旗语种快选横带",
      nameEn: "Circular Language Flag Picker",
      selector: "<section>",
      bbox: "1440 × 422px (y: 621px)",
      img: "/catalog/busuu/sections/02-header.webp",
      noteZh: "纯洁冰蓝浅底（#F2F7FD）整齐排列多国圆形旗标入口，直观降低选课决策阻力。",
      noteEn: "Clean ice-white surface presenting circular language flags for zero-friction onboarding."
    },
    {
      id: "busuu-sec-03",
      index: "03",
      nameZh: "母语社区互助图文分格",
      nameEn: "Community Peer-Feedback Row",
      selector: "<article>",
      bbox: "1440 × 388px (y: 1043px)",
      img: "/catalog/busuu/sections/03-article.webp",
      noteZh: "左文右图直观展示真实母语者语音/写作批改气泡界面，强化社交化学习差异。",
      noteEn: "Split feature highlighting real-time corrections from native speakers across an airy canvas."
    },
    {
      id: "busuu-sec-04",
      index: "04",
      nameZh: "自信开口与学习阶梯卡片",
      nameEn: "Confidence & Progress Feature",
      selector: "<article>",
      bbox: "1440 × 394px (y: 1431px)",
      img: "/catalog/busuu/sections/04-article.webp",
      noteZh: "清爽插画配合简洁粗体短句，清晰说明 CEFR 分级学习路径。",
      noteEn: "Clean left-aligned visuals demonstrating structured proficiency milestones and guided review."
    },
    {
      id: "busuu-sec-05",
      index: "05",
      nameZh: "真实生活情境对话预览",
      nameEn: "Real-Life Scenario Showcase",
      selector: "<article>",
      bbox: "1440 × 558px (y: 1825px)",
      img: "/catalog/busuu/sections/05-article.webp",
      noteZh: "搭配移动端实景视频卡片展示职场与旅行高频口语练习。",
      noteEn: "Mobile lesson previews framing practical travel and workplace conversations."
    },
    {
      id: "busuu-sec-06",
      index: "06",
      nameZh: "灵活学习模式与口碑背书",
      nameEn: "Study Modes & 120M Proof",
      selector: "<article>",
      bbox: "1440 × 840px (y: 2383px)",
      img: "/catalog/busuu/sections/06-article.webp",
      noteZh: "过渡至 120M 全球学习者规模数据与深海蓝转化带，完成强信任收口。",
      noteEn: "Transitions from flexible study tools into 120M learner proof and a bold award-winning callout band."
    }
  ],
  measuredColors: [
    {
      roleZh: "冰雾浅蓝主底板",
      roleEn: "Ice-Mist Canvas Surface",
      cssVar: "--busuu-ice",
      hex: "#F2F7FD",
      share: "96.5%"
    },
    {
      roleZh: "薄荷荧光绿主按钮",
      roleEn: "Signal Mint Action Fill",
      cssVar: "--busuu-mint",
      hex: "#11EE92",
      share: "2.9%"
    },
    {
      roleZh: "纯净白内容卡片",
      roleEn: "Pure White Card Base",
      cssVar: "--busuu-white",
      hex: "#FFFFFF",
      share: "0.5%"
    },
    {
      roleZh: "品牌明亮天海蓝",
      roleEn: "Brand Sky Blue Accent",
      cssVar: "--busuu-blue",
      hex: "#116EEE",
      share: "1.6%"
    },
    {
      roleZh: "深炭灰正文墨色",
      roleEn: "Charcoal Body Ink",
      cssVar: "--busuu-ink",
      hex: "#252B2F",
      share: "1.4%"
    },
    {
      roleZh: "冷静次级灰蓝字",
      roleEn: "Muted Slate Copy",
      cssVar: "--busuu-muted",
      hex: "#666E7E",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Nista",
      freeAlternative: "Plus Jakarta Sans",
      size: "40px",
      weight: "800",
      lineHeight: "52px (1.30)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 40px; font-weight: 800; line-height: 1.3; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Nista",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "800",
      lineHeight: "36px (1.50)",
      tracking: "-0.01em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 24px; font-weight: 800; line-height: 1.5; color: #252B2F;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Nista",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "30.6px (1.70)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.7; color: #666E7E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "薄荷荧光绿胶囊主按钮",
      targetEn: "Mint Pill Primary CTA",
      radius: "45px",
      border: "2px solid #11EE92",
      shadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
      extra: "height: 48px · padding: 0 40px · ink: #252B2F",
      cssSnippet: "height: 48px; padding: 0 40px; border-radius: 45px; background: #11EE92; color: #252B2F; font-weight: 700;"
    },
    {
      targetZh: "圆形国旗语言选择块",
      targetEn: "Circular Flag Selector",
      radius: "9999px",
      border: "1px solid #D6DEE6",
      shadow: "none",
      extra: "friendly tap target · #F2F7FD surface",
      cssSnippet: "border-radius: 9999px; border: 1px solid #D6DEE6; background: #FFFFFF;"
    },
    {
      targetZh: "海蓝对话首屏容器",
      targetEn: "Sky-Blue Hero Band",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "1200px inner grid · crisp flat layout",
      cssSnippet: "max-width: 1200px; background: #116EEE; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "薄荷荧光绿主行动按钮（Learn for free）",
      targetEn: "Mint Green Free Trial Pill",
      restBg: "#11EE92",
      restBorder: "#11EE92",
      restColor: "#252B2F",
      hoverBg: "#0FD180",
      hoverBorder: "#0FD180",
      hoverColor: "#1B2024",
      transition: "200ms ease",
      cssSnippet: ".busuu-cta { background: #11EE92; color: #252B2F; border-radius: 9999px; transition: background-color 200ms ease; }\n.busuu-cta:hover { background: #0FD180; }"
    },
    {
      targetZh: "圆形国旗语种选择项",
      targetEn: "Language Flag Link Item",
      restBg: "#F2F7FD",
      restBorder: "#D6DEE6",
      restColor: "#252B2F",
      hoverBg: "#FFFFFF",
      hoverBorder: "#116EEE",
      hoverColor: "#116EEE",
      transition: "180ms ease",
      cssSnippet: ".busuu-flag { border: 1px solid #D6DEE6; transition: all 180ms ease; }\n.busuu-flag:hover { border-color: #116EEE; color: #116EEE; }"
    }
  ]
};
