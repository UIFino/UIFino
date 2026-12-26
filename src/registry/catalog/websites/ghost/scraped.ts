import type { CatalogScrapedData } from "@/core/design-md";

export const ghostScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-02",
  containerMaxWidth: "1400px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://ghost.org/",
      desktopImg: "/catalog/ghost/pages/home-desktop.jpg",
      mobileImg: "/catalog/ghost/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯白通栏导航",
          nameEn: "Clean White Top Navbar",
          layoutZh: "左标中链右钮",
          layoutEn: "3-Zone Header",
          noteZh: "实测高 84px，左置轮廓感 Ghost 图标与四项主菜单，右置 Sign in 与 6px 圆角纯黑主按钮。",
          noteEn: "84px white navbar pairing the Ghost circle mark, 4 menu links, and 6px obsidian Get Started CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.56 },
            mobile: { topPct: 0, heightPct: 0.85 }
          }
        },
        {
          index: "02",
          nameZh: "96px 粗体标题、明黄胶囊与暗黑后台",
          nameEn: "96px Display Hero, Yellow Pill & Dashboard",
          layoutZh: "大标配暗台",
          layoutEn: "Type + Dark UI",
          noteZh: "明黄 #FEC137 版本胶囊上方落位 96px/700 紧字距大标，正下方切入高饱和粉紫曲线与营收数字的深黑后台界面。",
          noteEn: "Monumental 96px/700 typography crowned by a #FEC137 release pill above the obsidian creator analytics dashboard.",
          bounds: {
            desktop: { topPct: 0.56, heightPct: 10.44 },
            mobile: { topPct: 0.85, heightPct: 10.15 }
          }
        },
        {
          index: "03",
          nameZh: "深蓝出版主题墙、长文编辑器与会员转换",
          nameEn: "Theme Collage, Editor Canvas & Subscriptions",
          layoutZh: "拼贴加编辑器",
          layoutEn: "Collage + Editor",
          noteZh: "深空海军蓝多列主题作品拼贴转接白底富文本长文编辑器，再以亮粉紫互动卡片突出订阅转化与数据所有权。",
          noteEn: "Rich editorial theme gallery flowing into a distraction-free newsletter composer, magenta subscribe card, and member list.",
          bounds: {
            desktop: { topPct: 11.0, heightPct: 58.0 },
            mobile: { topPct: 11.0, heightPct: 59.0 }
          }
        },
        {
          index: "04",
          nameZh: "亿元营收大字与三大独立媒体人实景矩阵",
          nameEn: "$100M+ Revenue & Creator Showcase Grid",
          layoutZh: "亿元加作者墙",
          layoutEn: "Revenue + Stories",
          noteZh: "深黑幕布陈列 $100,000,000+ 创作者收益大字，紧接 Publishers / Creators / Businesses 三组四列实拍媒体卡片与开源帖子列表。",
          noteEn: "High-contrast #15171A band showcasing $100M+ publisher revenue across 3x4 real-world editorial showcase grids.",
          bounds: {
            desktop: { topPct: 69.0, heightPct: 23.5 },
            mobile: { topPct: 70.0, heightPct: 22.0 }
          }
        },
        {
          index: "05",
          nameZh: "酸柠绿号召横幅与五列公益开源页脚",
          nameEn: "Lime Green CTA Band & 5-Column Footer",
          layoutZh: "荧光加五列脚",
          layoutEn: "Lime CTA + Footer",
          noteZh: "以高饱和 #D1FF19 荧光按钮展示每周 28,339 份新刊启动量，底部暗黑五列目录配非营利与开源低碳徽章。",
          noteEn: "Vibrant lime-green Start publishing CTA highlighting 28,339 weekly publications above a 5-column non-profit footer.",
          bounds: {
            desktop: { topPct: 92.5, heightPct: 7.5 },
            mobile: { topPct: 92.0, heightPct: 8.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://ghost.org/pricing",
      desktopImg: "/catalog/ghost/pages/pricing-desktop.webp",
      mobileImg: "/catalog/ghost/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏白底导航栏",
          nameEn: "Global White Navigation Header",
          layoutZh: "复用全站顶栏",
          layoutEn: "Shared Global Nav",
          noteZh: "实测高 84px，保持跨子页一致的纯白与纯黑按钮对比。",
          noteEn: "84px global navbar preserving consistent black-on-white action contrast.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.36 },
            mobile: { topPct: 0, heightPct: 1.15 }
          }
        },
        {
          index: "02",
          nameZh: "千人级滑动受众计价器、四档卡与全量清单",
          nameEn: "Audience Slider, 4 Plan Cards & Spec Matrix",
          layoutZh: "滑块加四档表",
          layoutEn: "Slider + Plan Grid",
          noteZh: "品红滑块按订阅者人数动态计算 Starter/Publisher/Business/Custom 四档月费，下方详列零抽佣、SSL 与自助对照表。",
          noteEn: "Interactive magenta audience slider driving 4 plan cards above an exhaustive zero-transaction-fee spec matrix.",
          bounds: {
            desktop: { topPct: 1.36, heightPct: 86.64 },
            mobile: { topPct: 1.15, heightPct: 87.85 }
          }
        },
        {
          index: "03",
          nameZh: "品红转化横幅与暗黑五列页脚",
          nameEn: "Magenta CTA Band & 5-Column Dark Footer",
          layoutZh: "品红加五列脚",
          layoutEn: "Pink CTA + Footer",
          noteZh: "定价页专用 #FF2D78 亮品红 CTA 按钮配深炭黑五列目录页脚。",
          noteEn: "Closes with a bright magenta Start publishing CTA above the 5-column dark sitemap footer.",
          bounds: {
            desktop: { topPct: 88.0, heightPct: 12.0 },
            mobile: { topPct: 89.0, heightPct: 11.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "更新日志",
      titleEn: "Changelog",
      path: "/changelog",
      url: "https://ghost.org/changelog",
      desktopImg: "/catalog/ghost/pages/changelog-desktop.webp",
      mobileImg: "/catalog/ghost/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏白底导航栏",
          nameEn: "Global White Navigation Header",
          layoutZh: "复用全站顶栏",
          layoutEn: "Shared Global Nav",
          noteZh: "实测高 84px，保持清爽白底导航。",
          noteEn: "84px crisp white navigation bar.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.84 },
            mobile: { topPct: 0, heightPct: 1.9 }
          }
        },
        {
          index: "02",
          nameZh: "极简订阅条、彩色标签胶囊与缩略图更新流",
          nameEn: "Compact Subscribe Bar & Illustrated Release Feed",
          layoutZh: "订阅条加图文",
          layoutEn: "Subscribe + Feed",
          noteZh: "居中邮箱订阅条下方陈列 10 条带彩色 NEW/IMPROVED 胶囊标签与圆角微缩界面卡片的版本更新条目。",
          noteEn: "Centered inline email bar above 10 concise release entries with miniature UI previews and green/blue status tags.",
          bounds: {
            desktop: { topPct: 3.84, heightPct: 88.16 },
            mobile: { topPct: 1.9, heightPct: 88.1 }
          }
        },
        {
          index: "03",
          nameZh: "极简单行版权页脚",
          nameEn: "Minimal Single-Row Copyright Footer",
          layoutZh: "细线单行底栏",
          layoutEn: "Clean Single Row",
          noteZh: "以细分割线配品牌徽标、Help Center/Support 链接轻量收尾。",
          noteEn: "Concludes cleanly with a single hairline divider and minimal support links.",
          bounds: {
            desktop: { topPct: 92.0, heightPct: 8.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "创作者案例",
      titleEn: "Creators",
      path: "/creators",
      url: "https://ghost.org/creators",
      desktopImg: "/catalog/ghost/pages/docs-desktop.jpg",
      mobileImg: "/catalog/ghost/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "通栏白底导航栏",
          nameEn: "Global White Navigation Header",
          layoutZh: "复用全站顶栏",
          layoutEn: "Shared Global Nav",
          noteZh: "实测高 84px，顶栏保持极简留白。",
          noteEn: "84px global header maintaining generous whitespace.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.9 },
            mobile: { topPct: 0, heightPct: 1.2 }
          }
        },
        {
          index: "02",
          nameZh: "柠檬黄生态示意图、彩色功能便签格与案例墙",
          nameEn: "Creator Workflow Diagram, Bento Grid & Directory",
          layoutZh: "黄底图加彩格",
          layoutEn: "Diagram + Bento",
          noteZh: "顶部左文右人物摄影后进入饱满明黄创作者闭环插画，随后以紫、黄、青各色色块拆解编辑器与 0% 抽佣，并陈列 12 位独立创作者网站。",
          noteEn: "Bright yellow audience-ownership flow diagram above vibrant bento blocks and a 12-creator publication directory.",
          bounds: {
            desktop: { topPct: 0.9, heightPct: 89.1 },
            mobile: { topPct: 1.2, heightPct: 88.8 }
          }
        },
        {
          index: "03",
          nameZh: "荧光绿号召与五列深色页脚",
          nameEn: "Lime CTA & 5-Column Dark Footer",
          layoutZh: "荧光加五列脚",
          layoutEn: "Lime CTA + Footer",
          noteZh: "顶部酸柠按钮与五列页脚同首页呼应。",
          noteEn: "Echoes the home page closing lime CTA and 5-column dark footer.",
          bounds: {
            desktop: { topPct: 90.0, heightPct: 10.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "ghost-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 84px (y: 0px)",
      img: "/catalog/ghost/sections/01-header.webp",
      nameZh: "84px 轮廓徽标与 6px 纯黑顶栏",
      nameEn: "84px Clean Navbar & Sharp Obsidian CTA",
      noteZh: "左置标志性双环轮廓徽标与四项菜单，右侧 6px 小圆角纯黑按钮干净利落，留白极度克制。",
      noteEn: "84px pure white navbar pairing the Ghost circle emblem with a crisp 6px black CTA."
    },
    {
      id: "ghost-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 84px)",
      img: "/catalog/ghost/sections/02-hero.webp",
      nameZh: "96px 出版标题、明黄徽章与暗黑创作者台",
      nameEn: "96px Headline, Amber Pill & Dark Analytics Stage",
      noteZh: "#FEC137 明黄版本胶囊下方炸裂排布 96px/700 超大标题，正中嵌入深黑创作者会员增长与粉紫曲线后台画面。",
      noteEn: "Bold 96px/700 Inter display typography anchored by a #FEC137 pill directly above the obsidian Ghost analytics dashboard."
    },
    {
      id: "ghost-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1420px)",
      img: "/catalog/ghost/sections/03-section.webp",
      nameZh: "深海蓝主题定制面板与自由排版预览窗",
      nameEn: "Midnight Navy Site Design Customizer Stage",
      noteZh: "高反差深蓝板块内嵌可实时换色与换字体的 Site design 设置窗及 The Headliner 出版样刊实时渲染面。",
      noteEn: "Deep navy showcase framing a split theme customizer inspector alongside a live The Headliner editorial mockup."
    },
    {
      id: "ghost-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 10850px)",
      img: "/catalog/ghost/sections/04-section.webp",
      nameZh: "$100M+ 收益大字与独立出版商实景矩阵",
      nameEn: "$100M+ Publisher Revenue & 4-Col Media Cards",
      noteZh: "全宽 #15171A 深黑带中排布媒体人真容大卡（404 Media / Tangle / Platformer / The Lever）与右上角荧光绿 Learn more 按钮。",
      noteEn: "Obsidian showcase highlighting independent media brands (404 Media, Tangle, Platformer, The Lever) accented by crisp lime CTAs."
    },
    {
      id: "ghost-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 84px)",
      img: "/catalog/ghost/sections/05-pricing-tiers.webp",
      nameZh: "品红受众滑块计价器与四列出版套餐卡",
      nameEn: "Magenta Audience Slider & 4-Tier Plan Cards",
      noteZh: "顶部内置按千人订阅规模滑动调价的品红范围条，下方四列高留白硬朗阴影白卡罗列 Starter 至 Custom 全档价目。",
      noteEn: "Interactive magenta subscriber-count slider driving 4 shadowed pricing cards from $15 Starter to Custom."
    },
    {
      id: "ghost-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 780px (y: 14243px)",
      img: "/catalog/ghost/sections/06-footer.webp",
      nameZh: "28,339 新刊号召与非营利开源五列页脚",
      nameEn: "28,339 Weekly Launch CTA & Non-Profit Footer",
      noteZh: "酸柠绿按钮承接本周新创出版物计数，底部深炭黑五列站点地图与 Non-Profit / Open Source / Carbon Neutral 三章并排收官。",
      noteEn: "Electric lime launch button over a 5-column dark sitemap footer certified with Non-Profit, Open Source, and Carbon Neutral seals."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白编辑主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "44.2%"
    },
    {
      roleZh: "深炭黑后台与主钮",
      roleEn: "Obsidian Dashboard & CTA",
      cssVar: "--brand-dark",
      hex: "#15171A",
      share: "24.0%"
    },
    {
      roleZh: "深海蓝暗色叙事带",
      roleEn: "Deep Slate Feature Band",
      cssVar: "--brand-slate",
      hex: "#0F172A",
      share: "14.8%"
    },
    {
      roleZh: "浅板岩次级底色",
      roleEn: "Soft Slate Tint",
      cssVar: "--brand-elevated",
      hex: "#E2E8F0",
      share: "13.5%"
    },
    {
      roleZh: "樱粉创作者点缀带",
      roleEn: "Editorial Pink Band",
      cssVar: "--brand-pink",
      hex: "#F8B1E2",
      share: "2.5%"
    },
    {
      roleZh: "明黄版本发布胶囊",
      roleEn: "Amber Launch Pill",
      cssVar: "--brand-amber",
      hex: "#FEC137",
      share: "1.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "96px",
      weight: "700",
      lineHeight: "96px (1.00)",
      tracking: "-2.4px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 96px; font-weight: 700; line-height: 1.0; letter-spacing: -2.4px; color: #112220;"
    },
    {
      level: "H2 Metric",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "72px",
      weight: "700",
      lineHeight: "72px (1.00)",
      tracking: "-1.8px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 72px; font-weight: 700; line-height: 1.0; color: #FFFFFF;"
    },
    {
      level: "H3 Section",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "36px",
      weight: "700",
      lineHeight: "36px (1.00)",
      tracking: "-0.7px",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 36px; font-weight: 700; line-height: 1.0; color: #112220;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; color: #64748B;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深炭黑 6px 主注册钮（Get Started — free）",
      targetEn: "Obsidian 6px Primary CTA",
      radius: "6px",
      border: "1px solid transparent",
      shadow: "0 2px 6px rgba(0,0,0,0.03)",
      extra: "width: 166px · height: 39px · bg: #15171A",
      cssSnippet: "height: 39px; padding: 0 16px; border-radius: 6px; background: #15171A; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "明黄全圆角发布徽章（Just launched: Ghost 6.0）",
      targetEn: "Amber Full-Pill Launch Badge",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "width: 242px · height: 39px · bg: #FEC137 · ink: #000000",
      cssSnippet: "height: 39px; padding: 0 18px; border-radius: 9999px; background: #FEC137; color: #000000; font-weight: 600;"
    },
    {
      targetZh: "暗炭黑创作者分析后台窗体",
      targetEn: "Dark Creator Analytics Frame",
      radius: "14px",
      border: "1px solid #2D333D",
      shadow: "0 24px 60px rgba(0,0,0,0.18)",
      extra: "bg: #15171A · tabular KPI cards",
      cssSnippet: "border-radius: 14px; background: #15171A; border: 1px solid #2D333D; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深炭黑 6px 主钮",
      targetEn: "Obsidian Primary CTA",
      restBg: "#15171A",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#272A30",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".ghost-cta { background: #15171A; color: #FFFFFF; border-radius: 6px; }\n.ghost-cta:hover { background: #272A30; }"
    },
    {
      targetZh: "明黄版本胶囊徽章",
      targetEn: "Amber Release Pill",
      restBg: "#FEC137",
      restBorder: "transparent",
      restColor: "#000000",
      hoverBg: "#F5B31C",
      hoverBorder: "transparent",
      hoverColor: "#000000",
      transition: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".ghost-pill { background: #FEC137; color: #000000; border-radius: 9999px; }\n.ghost-pill:hover { background: #F5B31C; }"
    }
  ]
};
