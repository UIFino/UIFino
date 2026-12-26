import type { CatalogScrapedData } from "@/core/design-md";

export const ticktickScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ticktick.com/",
      desktopImg: "/catalog/ticktick/pages/home-desktop.jpg",
      mobileImg: "/catalog/ticktick/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "清爽顶部导航栏",
          nameEn: "Global Top Header",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面高 72px（移动 64px），左侧勾选时钟徽标，右侧精简功能下载与免费开始入口。",
          noteEn: "72px desktop / 64px mobile bar uniting the clock-check logo, feature links, and CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.57 },
            mobile: { topPct: 0, heightPct: 0.71 }
          }
        },
        {
          index: "02",
          nameZh: "首屏宣言与桌面端",
          nameEn: "Hero & App Mockup",
          layoutZh: "居中主视觉",
          layoutEn: "Hero + App UI",
          noteZh: "52px 醒目粗体标题与晴蓝主按钮，下方展示完整的桌面与移动多端界面合集。",
          noteEn: "52px bold headline and sky-blue CTA resting above a crisp desktop/mobile workspace preview.",
          bounds: {
            desktop: { topPct: 0.57, heightPct: 12.43 },
            mobile: { topPct: 0.71, heightPct: 10.29 }
          }
        },
        {
          index: "03",
          nameZh: "核心功能交替展示",
          nameEn: "Core Features Stack",
          layoutZh: "交替图文带",
          layoutEn: "Zigzag Demos",
          noteZh: "依次展示快捷添加、任务组织、智能提醒与多视图日历规划核心能力。",
          noteEn: "Alternating visual sections covering quick capture, task grouping, reminders, and calendars.",
          bounds: {
            desktop: { topPct: 13.0, heightPct: 48.0 },
            mobile: { topPct: 11.0, heightPct: 55.0 }
          }
        },
        {
          index: "04",
          nameZh: "全平台同步蓝色带",
          nameEn: "Cross-Platform Sync",
          layoutZh: "亮蓝聚焦带",
          layoutEn: "Blue Sync Band",
          noteZh: "醒目晴蓝横幅展示 Windows、macOS、iOS、Android 与 Web 全生态实时同步。",
          noteEn: "Vibrant sky-blue banner illustrating seamless sync across desktop, mobile, and web clients.",
          bounds: {
            desktop: { topPct: 61.0, heightPct: 12.0 },
            mobile: { topPct: 66.0, heightPct: 11.0 }
          }
        },
        {
          index: "05",
          nameZh: "主题定制与口碑墙",
          nameEn: "Themes & Press Quotes",
          layoutZh: "卡片加评价",
          layoutEn: "Quotes Band",
          noteZh: "展示丰富皮肤配色、高效插件集成与权威媒体与用户五星评价。",
          noteEn: "Personalization preview flowing cleanly into press endorsements and user reviews.",
          bounds: {
            desktop: { topPct: 73.0, heightPct: 19.0 },
            mobile: { topPct: 77.0, heightPct: 14.0 }
          }
        },
        {
          index: "06",
          nameZh: "召唤横幅与页脚",
          nameEn: "CTA & Global Footer",
          layoutZh: "召唤加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "底部轻快召唤与完整多列产品、支持与法律条款导航。",
          noteEn: "Clean closing callout descending neatly into a structured multi-column footer.",
          bounds: {
            desktop: { topPct: 92.0, heightPct: 8.0 },
            mobile: { topPct: 91.0, heightPct: 9.0 }
          }
        }
      ]
    },
    {
      id: "features",
      titleZh: "核心特性",
      titleEn: "Features",
      path: "/features",
      url: "https://ticktick.com/features",
      desktopImg: "/catalog/ticktick/pages/features-desktop.jpg",
      mobileImg: "/catalog/ticktick/pages/features-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部导航栏",
          nameEn: "Top Navbar",
          layoutZh: "单行导航栏",
          layoutEn: "Top Nav Bar",
          noteZh: "桌面 72px、移动 64px，保持与首页一致。",
          noteEn: "Consistent top header guiding visitors across detailed feature highlights.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.79 },
            mobile: { topPct: 0, heightPct: 0.86 }
          }
        },
        {
          index: "02",
          nameZh: "特性总览主视觉",
          nameEn: "Features Intro",
          layoutZh: "居中主标题",
          layoutEn: "Intro Band",
          noteZh: "简明点出番茄钟、四象限、习惯打卡与日历等高阶效率功能。",
          noteEn: "Clean overview banner introducing Pomodoro timers, matrices, habits, and calendar views.",
          bounds: {
            desktop: { topPct: 0.79, heightPct: 10.21 },
            mobile: { topPct: 0.86, heightPct: 8.14 }
          }
        },
        {
          index: "03",
          nameZh: "分项功能深度演示",
          nameEn: "Feature Deep Dives",
          layoutZh: "交替图文带",
          layoutEn: "Zigzag Stack",
          noteZh: "高密度真机界面清晰展示时间轴、艾森豪威尔矩阵与倒计时工具。",
          noteEn: "Sharp alternating panels illustrating timelines, priority matrices, and focus tools.",
          bounds: {
            desktop: { topPct: 11.0, heightPct: 78.0 },
            mobile: { topPct: 9.0, heightPct: 79.0 }
          }
        },
        {
          index: "04",
          nameZh: "多列导航页脚",
          nameEn: "Global Footer",
          layoutZh: "多列导航尾",
          layoutEn: "Multi-Col Foot",
          noteZh: "统一收录下载入口、帮助中心与隐私政策。",
          noteEn: "Balanced directory footer wrapping downloads, help center, and policies.",
          bounds: {
            desktop: { topPct: 89.0, heightPct: 11.0 },
            mobile: { topPct: 88.0, heightPct: 12.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ticktick-sec-01",
      index: "01",
      nameZh: "晴蓝首屏与界面图",
      nameEn: "Hero & Workspace UI",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/ticktick/sections/01-main.webp",
      noteZh: "极浅蓝渐变顶幕承托清爽标题与多端协作预览。",
      noteEn: "Airy sky-tint hero framing crisp copy above a polished desktop workspace mockup."
    },
    {
      id: "ticktick-sec-02",
      index: "02",
      nameZh: "快捷录入与列表演示",
      nameEn: "Quick Capture Demo",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1000px)",
      img: "/catalog/ticktick/sections/02-features.webp",
      noteZh: "清晰左文右图说明语音与自然语言快速创建任务。",
      noteEn: "Clean split showcase detailing natural-language and instant task creation."
    },
    {
      id: "ticktick-sec-03",
      index: "03",
      nameZh: "日历规划视图演示",
      nameEn: "Calendar Planning Band",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4700px)",
      img: "/catalog/ticktick/sections/03-calendar.webp",
      noteZh: "直观展现拖拽排期与多色日程块时间管理体验。",
      noteEn: "Vibrant schedule grid highlighting drag-and-drop time blocking and color tags."
    },
    {
      id: "ticktick-sec-04",
      index: "04",
      nameZh: "全平台同步晴蓝横幅",
      nameEn: "Cross-Platform Sync",
      selector: "<section>",
      bbox: "1440 × 840px (y: 7900px)",
      img: "/catalog/ticktick/sections/04-sync-blue.webp",
      noteZh: "醒目晴蓝底色凸显跨系统无缝实时同步优势。",
      noteEn: "Signature #4772FA blue band celebrating seamless sync across all device ecosystems."
    },
    {
      id: "ticktick-sec-05",
      index: "05",
      nameZh: "召唤横幅与多列页脚",
      nameEn: "Closing CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 11714px)",
      img: "/catalog/ticktick/sections/05-footer.webp",
      noteZh: "清爽简洁的多列索引与版权收尾。",
      noteEn: "Clean closing callout and well-ordered multi-column directory footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--bg-white",
      hex: "#FFFFFF",
      share: "89.8%"
    },
    {
      roleZh: "晴蓝品牌主色",
      roleEn: "TickTick Blue",
      cssVar: "--brand-blue",
      hex: "#4772FA",
      share: "5.5%"
    },
    {
      roleZh: "极浅灰底面",
      roleEn: "Subtle Surface",
      cssVar: "--bg-soft",
      hex: "#FAFAFA",
      share: "4.6%"
    },
    {
      roleZh: "深炭主文字",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--text-primary",
      hex: "#191919",
      share: "text"
    },
    {
      roleZh: "中性灰副文",
      roleEn: "Muted Copy Ink",
      cssVar: "--text-muted",
      hex: "#3D3D3D",
      share: "text"
    },
    {
      roleZh: "浅灰描边线",
      roleEn: "Hairline Border",
      cssVar: "--border-light",
      hex: "#E6E6E6",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "AppestInter",
      freeAlternative: "Inter",
      size: "52px",
      weight: "700",
      lineHeight: "63px",
      tracking: "-0.02em",
      cssSnippet: "font: 700 52px/63px 'Inter', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "AppestInter",
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "48px",
      tracking: "-0.015em",
      cssSnippet: "font: 700 36px/48px 'Inter', sans-serif;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Georgia",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28px",
      tracking: "0em",
      cssSnippet: "font: 400 18px/28px 'Inter', sans-serif;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "AppestInter",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "18px",
      tracking: "0em",
      cssSnippet: "font: 500 13px/18px 'JetBrains Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "晴蓝主行动按钮",
      targetEn: "Primary Blue CTA",
      radius: "8px",
      border: "0px none",
      shadow: "none",
      extra: "height: 44px; padding: 0 24px",
      cssSnippet: "height: 44px; padding: 0 24px; border-radius: 8px; background: #4772FA; color: #FFFFFF;"
    },
    {
      targetZh: "真机界面画框",
      targetEn: "Device UI Frame",
      radius: "16px",
      border: "1px solid rgba(25,25,25,0.08)",
      shadow: "0 12px 32px rgba(25, 25, 25, 0.06)",
      extra: "overflow: hidden",
      cssSnippet: "border-radius: 16px; border: 1px solid rgba(25,25,25,0.08);"
    },
    {
      targetZh: "特性内容卡片",
      targetEn: "Feature Card",
      radius: "12px",
      border: "1px solid rgba(25,25,25,0.06)",
      shadow: "none",
      extra: "background: #FAFAFA",
      cssSnippet: "background: #FAFAFA; border: 1px solid rgba(25,25,25,0.06); border-radius: 12px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "晴蓝主行动按钮",
      targetEn: "Primary CTA Button",
      restBg: "#4772FA",
      restBorder: "0px none",
      restColor: "#FFFFFF",
      hoverBg: "#325CE5",
      hoverBorder: "0px none",
      hoverColor: "#FFFFFF",
      transition: "background-color 0.15s ease",
      cssSnippet: ".btn-cta:hover { background: #325CE5; }"
    },
    {
      targetZh: "次级导航链接",
      targetEn: "Nav Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#191919",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#325CE5",
      transition: "color 0.15s ease",
      cssSnippet: "nav a:hover { color: #325CE5; }"
    }
  ]
};
