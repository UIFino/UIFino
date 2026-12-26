import type { CatalogScrapedData } from "@/core/design-md";

export const wootingScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://wooting.io/",
      desktopImg: "/catalog/wooting/pages/home-desktop.webp",
      mobileImg: "/catalog/wooting/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "极简白底几何主导航栏",
          nameEn: "Minimal White Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高 64px，纯白顶栏承载经典框形 W 标志、简洁频道导航以及右侧 Wootility 外链与购物袋图标。",
          noteEn: "64px crisp white header uniting the boxed W wordmark, focused links, Wootility launcher link, and utility icons.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.1 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "圆角纯黑旗舰磁轴键盘首屏",
          nameEn: "Rounded Black 80HE+ Hero Card",
          layoutZh: "圆角暗卡屏",
          layoutEn: "Hero Card",
          noteZh: "内缩圆角 #09090B 展示容器居中悬浮 Wooting 80HE+ 磁轴键盘，下方配居中白标与 #FFB900 琥珀黄按钮。",
          noteEn: "Inset rounded #09090B hero container spotlighting the Wooting 80HE+ with bold white copy and a single #FFB900 amber CTA.",
          bounds: {
            desktop: { topPct: 1.1, heightPct: 11.4 },
            mobile: { topPct: 0.85, heightPct: 8.15 }
          }
        },
        {
          index: "03",
          nameZh: "团队贴纸宣言与主力键盘三列",
          nameEn: "Team Band & 3-Col Keyboards",
          layoutZh: "贴纸加三列",
          layoutEn: "Team + Grid",
          noteZh: "散落真实团队头像胶囊引出 Challenge the industry 宣言，下方紧接 80HE+、60HE v2 与 Two HE 三列参数卡。",
          noteEn: "Playful floating team avatars introducing a 3-column keyboard shelf complete with switch and polling-rate specs.",
          bounds: {
            desktop: { topPct: 12.5, heightPct: 16.5 },
            mobile: { topPct: 9.0, heightPct: 12.0 }
          }
        },
        {
          index: "04",
          nameZh: "周边配件与深暗驱动软件章",
          nameEn: "Other Products & Wootility UI",
          layoutZh: "货架加暗幕",
          layoutEn: "Gear + Software",
          noteZh: "三列键盘包与轴体配件卡片下方切换至深黑 Wootility v5 网页驱动软件演示区块。",
          noteEn: "Accessory cards transitioning directly into a crisp #18181B dark showcase of the Wootility web configurator.",
          bounds: {
            desktop: { topPct: 29.0, heightPct: 26.0 },
            mobile: { topPct: 21.0, heightPct: 19.0 }
          }
        },
        {
          index: "05",
          nameZh: "新闻动态与社区共创画布",
          nameEn: "News Updates & Community Band",
          layoutZh: "资讯加社群",
          layoutEn: "News + Social",
          noteZh: "三列产品更新图文卡衔接 60HE+ 暗调横幅及 Discord 社区真实用户互动卡片。",
          noteEn: "Three-column engineering news row paired with a bold 60HE+ banner and authentic community highlights.",
          bounds: {
            desktop: { topPct: 55.0, heightPct: 30.0 },
            mobile: { topPct: 40.0, heightPct: 34.0 }
          }
        },
        {
          index: "06",
          nameZh: "亮黄条纹订阅与白底多列页脚",
          nameEn: "Amber Signup & White Footer",
          layoutZh: "黄条加多列",
          layoutEn: "Light Footer",
          noteZh: "极简白底页脚左上以醒目 #FFB900 订阅条聚焦，下方整齐排布产品、支持、社区与地区选择。",
          noteEn: "Clean white directory footer highlighted by a warm #FFB900 newsletter input and crisp legal links.",
          bounds: {
            desktop: { topPct: 85.0, heightPct: 15.0 },
            mobile: { topPct: 74.0, heightPct: 26.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "wooting-sec-01",
      index: "01",
      nameZh: "极简白底几何主导航栏",
      nameEn: "Minimal White Global Header",
      selector: "<header>",
      bbox: "1440 × 64px (y: 0px)",
      img: "/catalog/wooting/sections/01-header.webp",
      noteZh: "高 64px，框形 W 矢量标志配清爽频道链与驱动入口。",
      noteEn: "64px crisp white navbar aligning the boxed W logo, focused links, and Wootility launcher."
    },
    {
      id: "wooting-sec-02",
      index: "02",
      nameZh: "圆角纯黑 80HE+ 旗舰首屏",
      nameEn: "Rounded Black 80HE+ Hero",
      selector: "<section>",
      bbox: "1440 × 826px (y: 64px)",
      img: "/catalog/wooting/sections/02-hero.webp",
      noteZh: "深黑圆角画框托出磁轴键盘斜拍与醒目琥珀黄按钮。",
      noteEn: "Inset rounded dark stage framing the 80HE+ keyboard above a single #FFB900 amber CTA."
    },
    {
      id: "wooting-sec-03",
      index: "03",
      nameZh: "三大主力磁轴键盘参数卡",
      nameEn: "Our Keyboards 3-Col Grid",
      selector: "<section>",
      bbox: "1440 × 720px (y: 1050px)",
      img: "/catalog/wooting/sections/03-keyboards.webp",
      noteZh: "浅灰圆角卡片统一列出价格、轴体与 8kHz 轮询率要点。",
      noteEn: "Balanced three-column hardware cards pairing cutouts with crisp spec bullets and icons."
    },
    {
      id: "wooting-sec-04",
      index: "04",
      nameZh: "Wootility 暗色驱动软件展板",
      nameEn: "Wootility Software Band",
      selector: "<section>",
      bbox: "1440 × 780px (y: 2400px)",
      img: "/catalog/wooting/sections/04-wootility.webp",
      noteZh: "整块深炭黑容器实机演示免安装网页改键界面。",
      noteEn: "Dark feature card showcasing real-time rapid-trigger customization inside Wootility."
    },
    {
      id: "wooting-sec-05",
      index: "05",
      nameZh: "工程日志与产品更新三列墙",
      nameEn: "News & Updates Card Row",
      selector: "<section>",
      bbox: "1440 × 670px (y: 3180px)",
      img: "/catalog/wooting/sections/05-news.webp",
      noteZh: "透明展示键盘开发进展、返修翻新与软件版本公告。",
      noteEn: "Transparent three-column blog strip covering firmware releases and product updates."
    },
    {
      id: "wooting-sec-06",
      index: "06",
      nameZh: "亮黄订阅与多列品牌页脚",
      nameEn: "Amber Input & White Footer",
      selector: "<footer>",
      bbox: "1440 × 868px (y: 4950px)",
      img: "/catalog/wooting/sections/06-footer.webp",
      noteZh: "清爽白底页脚用 #FFB900 订阅按钮精准收尾。",
      noteEn: "Airy white directory footer punctuated by a signature amber-gold subscribe control."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "39.0%"
    },
    {
      roleZh: "中性浅灰卡片底",
      roleEn: "Zinc Card Surface",
      cssVar: "--brand-surface",
      hex: "#F4F4F5",
      share: "35.4%"
    },
    {
      roleZh: "深墨黑首屏与正文",
      roleEn: "Obsidian Hero & Ink",
      cssVar: "--brand-ink",
      hex: "#09090B",
      share: "14.7%"
    },
    {
      roleZh: "炭灰软件演示层",
      roleEn: "Software Stage Charcoal",
      cssVar: "--brand-elevated",
      hex: "#18181B",
      share: "9.8%"
    },
    {
      roleZh: "琥珀黄品牌主强调",
      roleEn: "Amber Gold Accent",
      cssVar: "--brand-accent",
      hex: "#FFB900",
      share: "0.6%"
    },
    {
      roleZh: "浅灰细框与分隔线",
      roleEn: "Subtle Zinc Border",
      cssVar: "--brand-border",
      hex: "#E4E4E7",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Figtree",
      freeAlternative: "Plus Jakarta Sans",
      size: "36px",
      weight: "700",
      lineHeight: "42px (1.17)",
      tracking: "-0.02em",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.17; letter-spacing: -0.02em; color: #FAFAFA;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Figtree",
      freeAlternative: "Inter",
      size: "24px",
      weight: "600",
      lineHeight: "30px (1.25)",
      tracking: "-0.01em",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 24px; font-weight: 600; line-height: 1.25; color: #09090B;'
    },
    {
      level: "Specs & Meta",
      detectedFamily: "Figtree",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "500",
      lineHeight: "20px (1.54)",
      tracking: "0px",
      cssSnippet: 'font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 13px; font-weight: 500; line-height: 1.54; color: #52525B;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "琥珀黄圆角主按钮（Learn more）",
      targetEn: "Amber Rounded Primary CTA",
      radius: "12px",
      border: "0px none",
      shadow: "none",
      extra: "height: 46px · padding: 0 22px",
      cssSnippet: "height: 46px; padding: 0 22px; border-radius: 12px; background: #FFB900; color: #09090B; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "浅灰圆角键盘规格卡",
      targetEn: "Rounded Hardware Spec Card",
      radius: "16px",
      border: "1px solid #E4E4E7",
      shadow: "none",
      extra: "background: #F4F4F5 · padding: 24px",
      cssSnippet: "background: #F4F4F5; border: 1px solid #E4E4E7; border-radius: 16px; padding: 24px;"
    },
    {
      targetZh: "圆角纯黑首屏大画框",
      targetEn: "Inset Dark Hero Frame",
      radius: "20px",
      border: "0px none",
      shadow: "none",
      extra: "background: #09090B · overflow: hidden",
      cssSnippet: "background: #09090B; border-radius: 20px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀黄首屏主按钮",
      targetEn: "Amber Gold Hero CTA",
      restBg: "#FFB900",
      restBorder: "#FFB900",
      restColor: "#09090B",
      hoverBg: "#FFC933",
      hoverBorder: "#FFC933",
      hoverColor: "#09090B",
      transition: "150ms ease",
      cssSnippet: ".wt-btn { background: #FFB900; color: #09090B; border-radius: 12px; transition: background-color 150ms ease; }\n.wt-btn:hover { background: #FFC933; }"
    },
    {
      targetZh: "黑色圆角卡片按钮",
      targetEn: "Dark Card Action Pill",
      restBg: "#09090B",
      restBorder: "#09090B",
      restColor: "#FFFFFF",
      hoverBg: "#27272A",
      hoverBorder: "#27272A",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".wt-card-btn { background: #09090B; color: #FFFFFF; border-radius: 8px; transition: background-color 150ms ease; }\n.wt-card-btn:hover { background: #27272A; }"
    }
  ]
};
