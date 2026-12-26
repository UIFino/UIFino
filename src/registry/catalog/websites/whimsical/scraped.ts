import type { CatalogScrapedData } from "@/core/design-md";

export const whimsicalScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1345px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://whimsical.com/",
      desktopImg: "/catalog/whimsical/pages/home-desktop.webp",
      mobileImg: "/catalog/whimsical/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮圆角导航栏",
          nameEn: "Floating Pill Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 76px，白色大圆角浮条居中陈列 4 组产品导航，右侧配浅灰 Log in 与深紫黑（#220A33）Sign up 按钮。",
          noteEn: "76px height floating white bar with 4 centered links, light-gray Log in button, and deep plum (#220A33) Sign up CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.93 },
            mobile: { topPct: 0, heightPct: 0.49 }
          }
        },
        {
          index: "02",
          nameZh: "渐变画布首屏与白板实景",
          nameEn: "Gradient Hero & Canvas Stage",
          layoutZh: "居中叠层",
          layoutEn: "Centered Stage",
          noteZh: "大圆角紫粉山峦背景容器内嵌 64px 粗体白色标题、深紫带箭头主按钮及架构流程图实时画布界面。",
          noteEn: "Rounded lavender-mountain backdrop framing a 64px bold white H1, dark arrow CTA, and live architecture flowchart canvas.",
          bounds: {
            desktop: { topPct: 0.93, heightPct: 16.57 },
            mobile: { topPct: 0.49, heightPct: 8.01 }
          }
        },
        {
          index: "03",
          nameZh: "亮紫宣言与双栏功能拆解",
          nameEn: "Violet Statement & Split Features",
          layoutZh: "宣言加双栏",
          layoutEn: "Statement + 2-Col",
          noteZh: "高饱和紫罗兰大字宣言承上启下，下方以左右交替大图卡呈现 Diagrams 流程图与 Wireframes 线框图工作流。",
          noteEn: "Oversized orchid-violet display statement above alternating 2-column visual showcases for Diagrams and Wireframes.",
          bounds: {
            desktop: { topPct: 17.5, heightPct: 25.0 },
            mobile: { topPct: 8.5, heightPct: 15.5 }
          }
        },
        {
          index: "04",
          nameZh: "六格核心体验特性矩阵",
          nameEn: "The Essentials 6-Card Grid",
          layoutZh: "三列图文格",
          layoutEn: "3-Col Media Grid",
          noteZh: "3×2 柔焦渐变插画卡片展示快捷键速度、多人光标协作、模板库、评论、音视频与时间机器六项基石能力。",
          noteEn: "3x2 soft-blur gradient illustration grid detailing speed, multiplayer editing, templates, comments, embeds, and time machine.",
          bounds: {
            desktop: { topPct: 42.5, heightPct: 19.5 },
            mobile: { topPct: 24.0, heightPct: 25.2 }
          }
        },
        {
          index: "05",
          nameZh: "无限画布套件与常见问题",
          nameEn: "Infinite Canvas Suite & FAQ",
          layoutZh: "三列加双栏",
          layoutEn: "3-Col Grid + FAQ",
          noteZh: "6 张纯白嵌套迷你预览卡按紫/粉/蓝主题色区分工具入口，底部紧接双列 6 项折叠 FAQ 问答区。",
          noteEn: "6 white product-preview cards color-coded in violet, magenta, and blue above a clean 2-column 6-item FAQ accordion.",
          bounds: {
            desktop: { topPct: 62.0, heightPct: 21.19 },
            mobile: { topPct: 49.2, heightPct: 34.67 }
          }
        },
        {
          index: "06",
          nameZh: "山峦渐变转化与四栏页脚",
          nameEn: "Gradient Closing CTA & Footer",
          layoutZh: "居中加四列",
          layoutEn: "CTA + 4-Col Footer",
          noteZh: "浅紫霞光大圆角卡片内居中放置收尾宣言与白底主按钮，底部嵌合纯白圆角四列站点地图与品牌图标。",
          noteEn: "Pastel mountain gradient closing card with centered white CTA nested directly above a crisp 4-column white sitemap card.",
          bounds: {
            desktop: { topPct: 83.19, heightPct: 16.81 },
            mobile: { topPct: 83.87, heightPct: 16.13 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://whimsical.com/pricing",
      desktopImg: "/catalog/whimsical/pages/pricing-desktop.webp",
      mobileImg: "/catalog/whimsical/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮圆角导航栏",
          nameEn: "Floating Pill Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 76px，跨频道保持一致的悬浮白条导航与右侧深紫黑注册主按钮。",
          noteEn: "76px height consistent floating white navigation bar across marketing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.98 },
            mobile: { topPct: 0, heightPct: 0.95 }
          }
        },
        {
          index: "02",
          nameZh: "三档定价卡与全量对比表",
          nameEn: "3-Tier Cards & Feature Matrix",
          layoutZh: "三列加全表",
          layoutEn: "3-Col + Matrix",
          noteZh: "年付/月付切换下陈列 Free $0 / Pro $10 / Business $20 三张渐变衬底卡片，桌面端展开 6 组完整特性对账表。",
          noteEn: "Annual/monthly toggle over Free $0, Pro $10, and Business $20 cards; desktop expands a 6-category feature comparison table.",
          bounds: {
            desktop: { topPct: 0.98, heightPct: 61.9 },
            mobile: { topPct: 0.95, heightPct: 33.55 }
          }
        },
        {
          index: "03",
          nameZh: "安全合规认证横幅",
          nameEn: "Safe & Secure Compliance Band",
          layoutZh: "左文右三标",
          layoutEn: "Split + 3 Badges",
          noteZh: "暖橘蓝紫渐变大圆角卡片左侧阐释安全承诺，右侧并排展示 GDPR、CCPA 与 SOC 2 三枚深紫认证方卡。",
          noteEn: "Warm sunset-gradient rounded band pairing compliance copy on the left with GDPR, CCPA, and SOC 2 dark-plum badge tiles.",
          bounds: {
            desktop: { topPct: 62.88, heightPct: 10.53 },
            mobile: { topPct: 34.5, heightPct: 18.86 }
          }
        },
        {
          index: "04",
          nameZh: "计费常见问答折叠组",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "双栏折叠表",
          layoutEn: "2-Col Accordion",
          noteZh: "桌面端双列 7 项白底圆角折叠条目解答免费额度、教育折扣与外部协作者计费规则。",
          noteEn: "7 white rounded accordion items arranged in 2 desktop columns covering free limits, discounts, and guest billing.",
          bounds: {
            desktop: { topPct: 73.41, heightPct: 8.99 },
            mobile: { topPct: 53.36, heightPct: 14.98 }
          }
        },
        {
          index: "05",
          nameZh: "山峦渐变转化与四栏页脚",
          nameEn: "Gradient Closing CTA & Footer",
          layoutZh: "居中加四列",
          layoutEn: "CTA + 4-Col Footer",
          noteZh: "与首页保持完全一致的柔和山峦底图收尾转化与白卡四列目录页脚。",
          noteEn: "Consistent pastel mountain closing CTA card integrated with the 4-column white sitemap footer.",
          bounds: {
            desktop: { topPct: 82.4, heightPct: 17.6 },
            mobile: { topPct: 68.34, heightPct: 31.66 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "文档产品",
      titleEn: "Docs",
      path: "/docs",
      url: "https://whimsical.com/docs",
      desktopImg: "/catalog/whimsical/pages/docs-desktop.webp",
      mobileImg: "/catalog/whimsical/pages/docs-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮圆角导航栏",
          nameEn: "Floating Pill Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 76px，全局统一悬浮导航栏衔接文档产品子频道。",
          noteEn: "76px height global floating white navbar leading into the Whimsical Docs product page.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.93 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "靛蓝文档首屏与客户徽标",
          nameEn: "Blue Docs Hero & Logo Strip",
          layoutZh: "居中加徽标",
          layoutEn: "Hero + Logo Bar",
          noteZh: "冷蓝紫渐变大圆角舞台展示现代文档编辑界面，底边嵌入 Stripe 等 5 家客户单色白标。",
          noteEn: "Periwinkle-indigo rounded hero staging a structured product doc interface anchored by 5 white customer logos.",
          bounds: {
            desktop: { topPct: 0.93, heightPct: 17.07 },
            mobile: { topPct: 0.48, heightPct: 8.52 }
          }
        },
        {
          index: "03",
          nameZh: "蓝调宣言与排版嵌套拆解",
          nameEn: "Statement & Editing Splits",
          layoutZh: "宣言加双栏",
          layoutEn: "Statement + 2-Col",
          noteZh: "浅靛蓝大号宣言下方双栏交替展示一键斜杠排版与实时文件嵌套画布能力。",
          noteEn: "Periwinkle display statement leading into alternating 2-column demos for slash formatting and live embedded files.",
          bounds: {
            desktop: { topPct: 18.0, heightPct: 25.0 },
            mobile: { topPct: 9.0, heightPct: 15.5 }
          }
        },
        {
          index: "04",
          nameZh: "六格文档协作体验矩阵",
          nameEn: "The Essentials 6-Card Grid",
          layoutZh: "三列图文格",
          layoutEn: "3-Col Media Grid",
          noteZh: "3×2 柔焦圆角图卡详述多人协同、专注模式、目录大纲、行内评论、多媒体嵌入与版本回溯。",
          noteEn: "3x2 soft-blur cards highlighting multiplayer editing, focus mode, table of contents, comments, embeds, and time machine.",
          bounds: {
            desktop: { topPct: 43.0, heightPct: 19.5 },
            mobile: { topPct: 24.5, heightPct: 25.0 }
          }
        },
        {
          index: "05",
          nameZh: "文档问答与六卡套件矩阵",
          nameEn: "Docs FAQ & Product Suite Grid",
          layoutZh: "双栏加三列",
          layoutEn: "FAQ + 3-Col Grid",
          noteZh: "先以双栏 6 项 FAQ 解答 Markdown 与代码块支持，再以 3×2 彩色微缩预览卡串联全套工具。",
          noteEn: "2-column 6-item Docs FAQ followed by the 3x2 color-coded Whimsical workspace suite preview grid.",
          bounds: {
            desktop: { topPct: 62.5, heightPct: 20.8 },
            mobile: { topPct: 49.5, heightPct: 34.63 }
          }
        },
        {
          index: "06",
          nameZh: "山峦渐变转化与四栏页脚",
          nameEn: "Gradient Closing CTA & Footer",
          layoutZh: "居中加四列",
          layoutEn: "CTA + 4-Col Footer",
          noteZh: "全站统一的浅紫山峦收尾转化区与内嵌纯白四栏站点地图。",
          noteEn: "Unified pastel mountain gradient conversion banner wrapping the 4-column white sitemap card.",
          bounds: {
            desktop: { topPct: 83.3, heightPct: 16.7 },
            mobile: { topPct: 84.13, heightPct: 15.87 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "whimsical-sec-01",
      index: "01",
      nameZh: "悬浮圆角全局导航栏",
      nameEn: "Floating Rounded Header",
      selector: "<header>",
      bbox: "1440 × 76px (y: 0px)",
      img: "/catalog/whimsical/sections/01-header.webp",
      noteZh: "实测高 76px，在 #F7F7F8 浅灰底板上浮起纯白圆角导航条，左侧双菱形品牌标，右侧深紫黑（#220A33）12px 圆角注册按钮。",
      noteEn: "Measured 76px height floating white pill-bar over #F7F7F8 canvas, pairing the twin-diamond mark with a #220A33 12px-radius Sign up button."
    },
    {
      id: "whimsical-sec-02",
      index: "02",
      nameZh: "紫粉山峦渐变首屏舞台",
      nameEn: "Lavender Mountain Hero Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 76px)",
      img: "/catalog/whimsical/sections/02-div.webp",
      noteZh: "约 36px 大圆角风景渐变画布承载 64px 700 字重居中大标题与嵌白圆箭头的深紫主按钮，下方浮出实时架构白板截图。",
      noteEn: "Large-radius pastel mountain backdrop framing a centered 64px bold white H1, dark arrow-pill CTA, and live whiteboard app canvas."
    },
    {
      id: "whimsical-sec-03",
      index: "03",
      nameZh: "霞光渐变收尾与内嵌白卡页脚",
      nameEn: "Closing Gradient & Inset White Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 6763px)",
      img: "/catalog/whimsical/sections/03-footer.webp",
      noteZh: "大圆角粉蓝渐变尾屏居中放置深紫黑大标题与白色反差按钮，下半部无缝嵌合纯白圆角四栏页脚容器。",
      noteEn: "Pastel dusk-gradient closing banner with deep-plum headline and white CTA seamlessly nesting the rounded 4-column white footer card."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局冷白画布底色",
      roleEn: "Global Off-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#F7F7F8",
      share: "33.9%"
    },
    {
      roleZh: "纯白浮层卡片与顶栏",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "20.1%"
    },
    {
      roleZh: "山峦天蓝渐变辅色",
      roleEn: "Pastel Sky Gradient Wash",
      cssVar: "--brand-wash-blue",
      hex: "#BBCFE4",
      share: "17.1%"
    },
    {
      roleZh: "薰衣草紫渐变辅色",
      roleEn: "Lavender Gradient Wash",
      cssVar: "--brand-wash-lilac",
      hex: "#E9BDED",
      share: "15.7%"
    },
    {
      roleZh: "深梅紫主文字与标题",
      roleEn: "Deep Plum Primary Ink",
      cssVar: "--brand-ink",
      hex: "#250835",
      share: "5.2%"
    },
    {
      roleZh: "灰紫辅助说明文字",
      roleEn: "Muted Plum Copy",
      cssVar: "--brand-muted",
      hex: "#6A5B72",
      share: "3.5%"
    },
    {
      roleZh: "深紫黑实心主按钮底",
      roleEn: "Dark Plum Primary CTA",
      cssVar: "--brand-cta-dark",
      hex: "#220A33",
      share: "2.5%"
    },
    {
      roleZh: "品牌兰花紫高亮焦点",
      roleEn: "Brand Orchid Violet Accent",
      cssVar: "--brand-accent",
      hex: "#AB2FED",
      share: "2.0%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Dinsical",
      freeAlternative: "DM Sans",
      size: "64px",
      weight: "700",
      lineHeight: "70.4px (1.10)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 700; line-height: 1.1; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Dinsical",
      freeAlternative: "DM Sans",
      size: "48px",
      weight: "700",
      lineHeight: "52.8px (1.10)",
      tracking: "-0.018em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.1; letter-spacing: -0.018em; color: #250835;"
    },
    {
      level: "Body Lead",
      detectedFamily: "Dinsical",
      freeAlternative: "DM Sans",
      size: "20px",
      weight: "450",
      lineHeight: "28px (1.40)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 20px; font-weight: 400; line-height: 1.4; color: #473054;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Dinsical",
      freeAlternative: "DM Sans",
      size: "16px",
      weight: "500",
      lineHeight: "22.4px (1.40)",
      tracking: "0em",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 16px; font-weight: 500; line-height: 1.4; color: #250835;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深梅紫圆角主行动按钮（Sign up / Get started）",
      targetEn: "Deep Plum Rounded CTA Button",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "height: 48px · padding: 0 16px",
      cssSnippet: "height: 48px; padding: 0 16px; border-radius: 12px; background: #220A33; color: #FFFFFF; font-size: 15px; font-weight: 600;"
    },
    {
      targetZh: "渐变风景首屏与尾屏大容器",
      targetEn: "Hero & Closing Scenic Stage Container",
      radius: "32px",
      border: "none",
      shadow: "none",
      extra: "max-width: 1345px · overflow: hidden",
      cssSnippet: "max-width: 1345px; margin: 0 auto; border-radius: 32px; overflow: hidden; background: linear-gradient(180deg, #B9A3CC 0%, #DF8D98 52%, #2B4FB7 100%);"
    },
    {
      targetZh: "产品特性白卡与折叠问答条目",
      targetEn: "Suite Feature Card & FAQ Row",
      radius: "16px",
      border: "1px solid #DFD8E6",
      shadow: "0 2px 12px rgba(37, 8, 53, 0.04)",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DFD8E6; border-radius: 16px; box-shadow: 0 2px 12px rgba(37, 8, 53, 0.04);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深梅紫主按钮（Sign up / Get started free）",
      targetEn: "Deep Plum Primary CTA",
      restBg: "#220A33",
      restBorder: "#220A33",
      restColor: "#FFFFFF",
      hoverBg: "#3B1554",
      hoverBorder: "#3B1554",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.3, 0.1, 0, 1)",
      cssSnippet: ".whimsical-cta { background: #220A33; color: #FFFFFF; border-radius: 12px; transition: background-color 200ms cubic-bezier(0.3, 0.1, 0, 1); }\n.whimsical-cta:hover { background: #3B1554; }"
    },
    {
      targetZh: "浅灰次级登录按钮（Log in）",
      targetEn: "Soft Neutral Login Button",
      restBg: "#F3F2F4",
      restBorder: "#F3F2F4",
      restColor: "#250835",
      hoverBg: "#E8E3ED",
      hoverBorder: "#E8E3ED",
      hoverColor: "#250835",
      transition: "200ms cubic-bezier(0.3, 0.1, 0, 1)",
      cssSnippet: ".whimsical-secondary { background: #F3F2F4; color: #250835; border-radius: 12px; transition: background-color 200ms cubic-bezier(0.3, 0.1, 0, 1); }\n.whimsical-secondary:hover { background: #E8E3ED; }"
    },
    {
      targetZh: "功能卡片文字探索链接（Explore diagrams）",
      targetEn: "Feature Card Accent Link",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#AB2FED",
      hoverBg: "#F9F0FE",
      hoverBorder: "#F9F0FE",
      hoverColor: "#8A1BC9",
      transition: "180ms ease",
      cssSnippet: ".whimsical-link { color: #AB2FED; transition: color 180ms ease, background-color 180ms ease; }\n.whimsical-link:hover { color: #8A1BC9; background: #F9F0FE; }"
    }
  ]
};
