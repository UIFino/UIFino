import type { CatalogScrapedData } from "@/core/design-md";

export const elevenlabsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-01",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://elevenlabs.io/",
      desktopImg: "/catalog/elevenlabs/pages/home-desktop.jpg",
      mobileImg: "/catalog/elevenlabs/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "柔砂优惠条与纯白胶囊顶栏",
          nameEn: "Warm Promo Strip & Minimal Navbar",
          layoutZh: "横幅加胶囊栏",
          layoutEn: "Banner + Pill Nav",
          noteZh: "实测总高 92px，顶部暖砂优惠横幅配 Subscribe 白胶囊，下层左置 IIElevenLabs 徽标与六项菜单，右置描边 Log in 与纯黑 Sign up 胶囊。",
          noteEn: "92px combined promo strip and crisp navbar pairing the IIElevenLabs mark, 6 nav items, outlined Log in, and #000000 Sign up pill.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.84 },
            mobile: { topPct: 0, heightPct: 0.65 }
          }
        },
        {
          index: "02",
          nameZh: "双栏细字标题与 3D 渐变语音球交互台",
          nameEn: "Split Light Headline & 3D Voice-Orb Stage",
          layoutZh: "双栏加声波球",
          layoutEn: "Split + 3D Orbs",
          noteZh: "左置 44px/300 Waldenburg 轻盈标题与黑白双胶囊，下方在 #F5F3F1 18px 圆角舞台中央陈列三枚流光 3D 音频球体与六项语音能力切换签。",
          noteEn: "44px/300 Waldenburg headline above a #F5F3F1 18px stage showcasing luminous 3D voice orbs and 6 audio capability pills.",
          bounds: {
            desktop: { topPct: 0.84, heightPct: 11.16 },
            mobile: { topPct: 0.65, heightPct: 11.35 }
          }
        },
        {
          index: "03",
          nameZh: "18 格企业墙与创作及智能体双平台展示",
          nameEn: "18-Logo Grid, Creative & Agents Platforms",
          layoutZh: "标墙加双平台",
          layoutEn: "Logos + Platforms",
          noteZh: "三行六列极淡灰标陈列 Twilio、Disney、Stripe、NVIDIA，随后依次展开双平台总览、多语种配音卡片与客服语音 Agent 实时监控面板。",
          noteEn: "3x6 muted logo grid (Twilio, Disney, Stripe, NVIDIA) above ElevenCreative studio previews and ElevenAgents analytics.",
          bounds: {
            desktop: { topPct: 12.0, heightPct: 48.0 },
            mobile: { topPct: 12.0, heightPct: 49.5 }
          }
        },
        {
          index: "04",
          nameZh: "开发者代码双栏、名人案例、研究时间轴与安全",
          nameEn: "Developer SDKs, Stories, Research & Safety",
          layoutZh: "代码加几何图",
          layoutEn: "SDKs + Line Art",
          noteZh: "左参数右 TypeScript 代码块详解语音接口，衔接 Matthew McConaughey 等合作案例、模型演进坐标轴与三枚几何线框安全卡。",
          noteEn: "Split API docs and TypeScript snippets followed by creator case cards, model timeline, and 3 geometric wireframe safety cards.",
          bounds: {
            desktop: { topPct: 60.0, heightPct: 31.0 },
            mobile: { topPct: 61.5, heightPct: 29.5 }
          }
        },
        {
          index: "05",
          nameZh: "最新动态三联卡与纯白四列目录页脚",
          nameEn: "Latest Updates Row & 4-Column Footer",
          layoutZh: "动态卡加页脚",
          layoutEn: "Updates + Footer",
          noteZh: "展示三篇最新研究与峰会动态卡片，衔接单行转化条与高留白四列产品目录页脚。",
          noteEn: "3-card Latest updates row above an inline CTA strip and airy 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 91.0, heightPct: 9.0 },
            mobile: { topPct: 91.0, heightPct: 9.0 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://elevenlabs.io/pricing",
      desktopImg: "/catalog/elevenlabs/pages/pricing-desktop.webp",
      mobileImg: "/catalog/elevenlabs/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶部活动横幅与胶囊导航栏",
          nameEn: "Promo Strip & Global Pill Header",
          layoutZh: "横幅加胶囊栏",
          layoutEn: "Banner + Pill Nav",
          noteZh: "实测总高 92px，跨子页延续双胶囊操作入口。",
          noteEn: "92px header preserving clean navigation links and monochrome pill CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.34 },
            mobile: { topPct: 0, heightPct: 1.15 }
          }
        },
        {
          index: "02",
          nameZh: "七档订阅卡、用量滑块计算器与对照明细表",
          nameEn: "7-Tier Cards, Cost Calculator & Plan Table",
          layoutZh: "套餐加计算器",
          layoutEn: "Tiers + Calculator",
          noteZh: "分设个人四档（多彩流体渐变高亮 Creator 主推卡）与企业三档卡片，下方配分钟数滑块试算器、初创资助线框图、全量对照矩阵与 FAQ。",
          noteEn: "4 creator + 3 business plan cards (with iridescent Creator highlight) above an interactive slider calculator, comparison matrix, and FAQ.",
          bounds: {
            desktop: { topPct: 1.34, heightPct: 87.66 },
            mobile: { topPct: 1.15, heightPct: 88.85 }
          }
        },
        {
          index: "03",
          nameZh: "单行转化带与四列目录页脚",
          nameEn: "Inline CTA Strip & 4-Column Footer",
          layoutZh: "转化条加页脚",
          layoutEn: "CTA Bar + Footer",
          noteZh: "底部以纯黑胶囊转化条衔接四列产品与合规链接页脚。",
          noteEn: "Closes with a crisp inline CTA strip and 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 89.0, heightPct: 11.0 },
            mobile: { topPct: 90.0, heightPct: 10.0 }
          }
        }
      ]
    },
    {
      id: "changelog",
      titleZh: "官方博客",
      titleEn: "Blog",
      path: "/blog",
      url: "https://elevenlabs.io/blog",
      desktopImg: "/catalog/elevenlabs/pages/changelog-desktop.webp",
      mobileImg: "/catalog/elevenlabs/pages/changelog-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "模型公告条与胶囊导航栏",
          nameEn: "Model Banner & Global Pill Header",
          layoutZh: "横幅加胶囊栏",
          layoutEn: "Banner + Pill Nav",
          noteZh: "实测总高 92px，顶部展示 Eleven v4 发布快讯与 Discover 白胶囊。",
          noteEn: "92px header featuring the Eleven v4 release strip and global navigation.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.18 },
            mobile: { topPct: 0, heightPct: 2.1 }
          }
        },
        {
          index: "02",
          nameZh: "胶囊分类签、双栏头条大卡与三列文章卡",
          nameEn: "Category Pills, Split Lead & 3-Col Posts",
          layoutZh: "头条加三列墙",
          layoutEn: "Lead + 3-Col Grid",
          noteZh: "胶囊标签筛选栏下方置左文右实拍照片的头条大卡，紧接三列高饱和渐变与球体视觉文章卡及圆润分页器。",
          noteEn: "Category filter pills above a split #F5F3F1 featured story card, 3-column visual post grid, and circular pagination.",
          bounds: {
            desktop: { topPct: 3.18, heightPct: 71.82 },
            mobile: { topPct: 2.1, heightPct: 75.9 }
          }
        },
        {
          index: "03",
          nameZh: "单行转化带与四列目录页脚",
          nameEn: "Inline CTA Strip & 4-Column Footer",
          layoutZh: "转化条加页脚",
          layoutEn: "CTA Bar + Footer",
          noteZh: "以极简转化横条与四列目录收束整页。",
          noteEn: "Wraps up with the inline Sign up callout and 4-column footer.",
          bounds: {
            desktop: { topPct: 75.0, heightPct: 25.0 },
            mobile: { topPct: 78.0, heightPct: 22.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "elevenlabs-sec-01",
      index: "01",
      selector: "<header>",
      bbox: "1440 × 92px (y: 0px)",
      img: "/catalog/elevenlabs/sections/01-header.webp",
      nameZh: "暖砂优惠顶条与纯白双胶囊导航栏",
      nameEn: "Warm-Sand Promo Bar & Dual-Pill Navbar",
      noteZh: "实测总高 92px，完整包纳顶部暖砂优惠条与下层纯白导航栏（IIElevenLabs 字标、六项菜单及黑白双胶囊按钮）。",
      noteEn: "92px top band framing both the warm-sand promo strip and the crisp IIElevenLabs navbar with dual monochrome pills."
    },
    {
      id: "elevenlabs-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 840px (y: 92px)",
      img: "/catalog/elevenlabs/sections/02-hero.webp",
      nameZh: "300 细字重标题与流光 3D 音频球交互台",
      nameEn: "300-Weight Headline & Luminous 3D Orb Stage",
      noteZh: "44px Waldenburg 轻盈标题配纯黑胶囊，下方 #F5F3F1 柔砂画框中央悬浮三枚高质感 3D 声波球体与语音能力胶囊栏。",
      noteEn: "44px light Waldenburg display type above a #F5F3F1 stage centering three iridescent 3D voice spheres and capability pills."
    },
    {
      id: "elevenlabs-sec-03",
      index: "03",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1050px)",
      img: "/catalog/elevenlabs/sections/03-section.webp",
      nameZh: "18 格企业徽标矩阵与双平台架构首屏",
      nameEn: "18-Enterprise Logo Grid & Dual-Platform Intro",
      noteZh: "极淡灰度排列 Twilio、Disney、Stripe、NVIDIA 等 18 家标杆客户，衔接 ElevenCreative 与 ElevenAgents 双栏工作台实景。",
      noteEn: "Whisper-quiet 3x6 grayscale logo matrix above side-by-side ElevenCreative and ElevenAgents product frames."
    },
    {
      id: "elevenlabs-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2200px)",
      img: "/catalog/elevenlabs/sections/04-section.webp",
      nameZh: "多语种创作工作台与音色试听卡片矩阵",
      nameEn: "ElevenCreative Multimodal Audio Bento",
      noteZh: "暖砂大卡与暖橙渐变声波预览并排呈现有声书、多语种配音、音效与音乐生成四大创意工作流。",
      noteEn: "Warm-sand bento pairing glowing audio waveform cards with Music, SFX, Voices, and Image & Video tiles."
    },
    {
      id: "elevenlabs-sec-05",
      index: "05",
      selector: "<section>",
      bbox: "1440 × 840px (/pricing y: 92px)",
      img: "/catalog/elevenlabs/sections/05-pricing-tiers.webp",
      nameZh: "流光渐变高亮的四列订阅方案卡",
      nameEn: "4-Column Pricing Tiers with Iridescent Accent",
      noteZh: "三张静谧暖砂卡片衬托唯一带红蓝流光渐变的 Creator 主推卡，所有按钮统一采用 #000000 纯黑全胶囊。",
      noteEn: "Three quiet warm-sand cards framing the iridescent Creator spotlight tier, unified by solid #000000 pill CTAs."
    },
    {
      id: "elevenlabs-sec-06",
      index: "06",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 10119px)",
      img: "/catalog/elevenlabs/sections/06-footer.webp",
      nameZh: "极简转化条与高留白四列站点地图页脚",
      nameEn: "Minimal CTA Strip & Airy 4-Column Footer",
      noteZh: "单行 AI Communication Platform 转化条下方，在 #FDFCFC 纯净浅底上规整排布四列产品与合规链接及语言选择器。",
      noteEn: "Single-row AI Communication Platform callout above an airy #FDFCFC 4-column sitemap and locale selector."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖调近白主画布",
      roleEn: "Warm Near-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FDFCFC",
      share: "84.8%"
    },
    {
      roleZh: "柔砂交互舞台底",
      roleEn: "Warm Sand Stage Surface",
      cssVar: "--brand-surface",
      hex: "#F5F3F1",
      share: "10.2%"
    },
    {
      roleZh: "纯白胶囊与导航底",
      roleEn: "Pure White Pill Surface",
      cssVar: "--brand-panel",
      hex: "#FFFFFF",
      share: "3.4%"
    },
    {
      roleZh: "纯黑主按钮与标题",
      roleEn: "Pure Black Ink & CTA",
      cssVar: "--brand-ink",
      hex: "#000000",
      share: "0.8%"
    },
    {
      roleZh: "暖灰次级正文色",
      roleEn: "Warm Stone Muted Ink",
      cssVar: "--brand-muted",
      hex: "#777169",
      share: "0.4%"
    },
    {
      roleZh: "极淡结构细线框",
      roleEn: "Light Structural Hairline",
      cssVar: "--brand-border",
      hex: "#EBE8E4",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Waldenburg",
      freeAlternative: "Plus Jakarta Sans",
      size: "44px",
      weight: "300",
      lineHeight: "48px (1.09)",
      tracking: "-0.88px (-0.02em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 44px; font-weight: 300; line-height: 1.09; letter-spacing: -0.02em; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Waldenburg",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "300",
      lineHeight: "36px (1.13)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 300; line-height: 1.13; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "22px (1.47)",
      tracking: "0.15px",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.47; color: #777169;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "13px",
      weight: "400",
      lineHeight: "22px (1.69)",
      tracking: "normal",
      cssSnippet: "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 400; line-height: 1.69; color: #000000;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全胶囊主按钮（Sign up）",
      targetEn: "Monochrome Pill Primary CTA",
      radius: "9999px",
      border: "1px solid #000000",
      shadow: "none",
      extra: "height: 36px–40px · bg: #000000 · ink: #FFFFFF",
      cssSnippet: "height: 38px; padding: 0 18px; border-radius: 9999px; background: #000000; color: #FFFFFF; border: 1px solid #000000;"
    },
    {
      targetZh: "3D 音频体验台容器",
      targetEn: "Audio Showcase Stage Container",
      radius: "18px",
      border: "1px solid #EBE8E4",
      shadow: "none",
      extra: "bg: #F5F3F1 · max-width: 1200px",
      cssSnippet: "border-radius: 18px; background: #F5F3F1; border: 1px solid #EBE8E4;"
    },
    {
      targetZh: "白底细框次级与模式胶囊",
      targetEn: "White Outlined Mode Pill",
      radius: "9999px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      extra: "height: 36px · bg: #FFFFFF · ink: #000000",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 9999px; background: #FFFFFF; color: #000000; border: 1px solid #E5E5E5;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑注册主胶囊",
      targetEn: "Primary Black Pill",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#262422",
      hoverBorder: "#262422",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".el-btn-primary { background: #000000; color: #FFFFFF; border-radius: 9999px; transition: background-color 150ms ease; }\n.el-btn-primary:hover { background: #262422; }"
    },
    {
      targetZh: "白底描边按钮（Log in / Contact sales）",
      targetEn: "Outlined Secondary Pill",
      restBg: "#FFFFFF",
      restBorder: "#E5E5E5",
      restColor: "#000000",
      hoverBg: "#F5F3F1",
      hoverBorder: "#D2CEC8",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".el-btn-outline { background: #FFFFFF; color: #000000; border: 1px solid #E5E5E5; border-radius: 9999px; transition: background-color 150ms ease; }\n.el-btn-outline:hover { background: #F5F3F1; }"
    },
    {
      targetZh: "音频场景切换标签",
      targetEn: "Audio Category Pill",
      restBg: "#F5F3F1",
      restBorder: "#F5F3F1",
      restColor: "#777169",
      hoverBg: "#FFFFFF",
      hoverBorder: "#E5E5E5",
      hoverColor: "#000000",
      transition: "150ms ease",
      cssSnippet: ".el-tab { color: #777169; border-radius: 9999px; transition: all 150ms ease; }\n.el-tab:hover { background: #FFFFFF; color: #000000; }"
    }
  ]
};
