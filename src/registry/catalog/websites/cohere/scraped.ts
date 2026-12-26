import type { CatalogScrapedData } from "@/core/design-md";

export const cohereScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://cohere.com/",
      desktopImg: "/catalog/cohere/pages/home-desktop.jpg",
      mobileImg: "/catalog/cohere/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通告条与白底导航栏",
          nameEn: "Banner Strip & Navbar",
          layoutZh: "通告加顶栏",
          layoutEn: "Banner + Nav",
          noteZh: "顶部 48px 纯黑联盟通告条衔接 64px 极简白底导航栏，整体高度 112px，右侧设高反差操作入口。",
          noteEn: "48px dark announcement strip paired with a 64px white navigation bar totaling 112px height.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.2 },
            mobile: { topPct: 0, heightPct: 1.05 }
          }
        },
        {
          index: "02",
          nameZh: "大字首屏与北极工作台",
          nameEn: "Centered Hero & North UI",
          layoutZh: "居中叠层",
          layoutEn: "Centered Stack",
          noteZh: "96px CohereText 居中主标题“Your AI. Your rules.”配纯黑胶囊主按钮，下方展开 North 企业 AI 工作台实景。",
          noteEn: "96px CohereText centered display headline with pill CTA above the framed North enterprise workspace UI.",
          bounds: {
            desktop: { topPct: 1.2, heightPct: 11.5 },
            mobile: { topPct: 1.05, heightPct: 7.29 }
          }
        },
        {
          index: "03",
          nameZh: "客户徽标与纪实摄影条",
          nameEn: "Logo Strip & Photo Banner",
          layoutZh: "徽标加图卡",
          layoutEn: "Logos + Banner",
          noteZh: "单色企业客户徽标横排过渡至全幅人文纪实摄影横幅“AI for Empowerment”，以大字叠加自然实拍破除冷冰科技感。",
          noteEn: "Monochrome enterprise client logo row leading into a full-bleed photographic editorial banner.",
          bounds: {
            desktop: { topPct: 12.7, heightPct: 8.19 },
            mobile: { topPct: 8.34, heightPct: 7.37 }
          }
        },
        {
          index: "04",
          nameZh: "深色主权方案叠卡群",
          nameEn: "Sovereign AI Solutions Stack",
          layoutZh: "深浅交替卡",
          layoutEn: "Stacked Cards",
          noteZh: "“Purpose-built AI solutions”导语引出 4 张大圆角展示卡，涵盖 North、North Code 与模型部署，深黑与浅灰节奏分明。",
          noteEn: "Four stacked rounded showcase panels covering North, North Code, foundation models, and private deployment.",
          bounds: {
            desktop: { topPct: 20.89, heightPct: 31.19 },
            mobile: { topPct: 15.71, heightPct: 25.89 }
          }
        },
        {
          index: "05",
          nameZh: "行业交互列表与案例墙",
          nameEn: "Industries & Case Studies",
          layoutZh: "双栏加三列",
          layoutEn: "Split + 3-Col",
          noteZh: "上半部左侧工作流卡片配右侧行业切换清单，下半部以 3 列 2 行圆角案例卡呈现金融、电信与法务标杆客户。",
          noteEn: "Interactive split industry showcase followed by a 3x2 grid of enterprise customer proof cards.",
          bounds: {
            desktop: { topPct: 52.08, heightPct: 26.42 },
            mobile: { topPct: 41.6, heightPct: 39.4 }
          }
        },
        {
          index: "06",
          nameZh: "森绿安全带与转化横幅",
          nameEn: "Forest Security & CTA Band",
          layoutZh: "森绿双段式",
          layoutEn: "Dual Forest Band",
          noteZh: "标志性深森林绿底板陈列合规与数据隐私徽章，紧接雾气松林背景的“Ready to put AI to work?”居中转化卡。",
          noteEn: "Signature deep forest green security badge band paired with an atmospheric pine-mist closing CTA.",
          bounds: {
            desktop: { topPct: 78.5, heightPct: 11.7 },
            mobile: { topPct: 81, heightPct: 9.8 }
          }
        },
        {
          index: "07",
          nameZh: "深黑多列站点页脚",
          nameEn: "Dark Sitemap Footer",
          layoutZh: "深黑多列格",
          layoutEn: "Dark Multi-Col",
          noteZh: "纯黑近炭色底板左侧排布 Cohere 标志，右侧 4 组精简导航目录配底部法律声明与语言切换器。",
          noteEn: "Near-black architectural footer with the Cohere emblem on the left and 4 clean directory columns.",
          bounds: {
            desktop: { topPct: 90.2, heightPct: 9.8 },
            mobile: { topPct: 90.8, heightPct: 9.2 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://cohere.com/pricing",
      desktopImg: "/catalog/cohere/pages/pricing-desktop.webp",
      mobileImg: "/catalog/cohere/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "通告条与白底导航栏",
          nameEn: "Banner Strip & Navbar",
          layoutZh: "通告加顶栏",
          layoutEn: "Banner + Nav",
          noteZh: "高度 112px，跨路由延续顶部黑底通告条与白底极简顶栏。",
          noteEn: "112px height global announcement strip and white navigation bar consistent across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.62 },
            mobile: { topPct: 0, heightPct: 1.27 }
          }
        },
        {
          index: "02",
          nameZh: "定价首屏与双档方案卡",
          nameEn: "Pricing Hero & 2-Tier Cards",
          layoutZh: "居中加双列",
          layoutEn: "Hero + 2-Col",
          noteZh: "居中主标题配频道标签切换，下方以两张浅灰底高留白卡片对比 North 团队版与 Enterprise 私有化部署。",
          noteEn: "Centered pricing header with category jump tabs above side-by-side North and Enterprise plan cards.",
          bounds: {
            desktop: { topPct: 1.62, heightPct: 17.45 },
            mobile: { topPct: 1.27, heightPct: 18.87 }
          }
        },
        {
          index: "03",
          nameZh: "模型计费与令牌单价表",
          nameEn: "ModelVault & Token Table",
          layoutZh: "三列单价表",
          layoutEn: "3-Col Price Table",
          noteZh: "先介绍 ModelVault 托管能力，再用细灰横线极简表格列出 Command、Embed 与 Rerank 模型的百万令牌单价。",
          noteEn: "ModelVault overview followed by a hairline-ruled pricing matrix for input, output, and rerank tokens.",
          bounds: {
            desktop: { topPct: 19.07, heightPct: 24.38 },
            mobile: { topPct: 20.14, heightPct: 22.54 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题与客户案例",
          nameEn: "FAQ & Customer Proof",
          layoutZh: "左标右折叠",
          layoutEn: "Split FAQ + Card",
          noteZh: "左标题右展开式细线 FAQ 清单，下方接 Fujitsu 东京实景摄影案例卡强化企业采购信心。",
          noteEn: "Asymmetric two-column accordion FAQ paired with a Fujitsu editorial photography testimonial block.",
          bounds: {
            desktop: { topPct: 43.45, heightPct: 28.75 },
            mobile: { topPct: 42.68, heightPct: 28.32 }
          }
        },
        {
          index: "05",
          nameZh: "深蓝企业咨询表单区",
          nameEn: "Enterprise Contact Form",
          layoutZh: "双栏表单区",
          layoutEn: "2-Col Form Band",
          noteZh: "深海午夜蓝全幅底板左侧放置“Ready to put AI to work?”引导，右侧嵌纯白圆角商务线索表单卡。",
          noteEn: "Deep midnight-navy split band pairing conversion copy on the left with a crisp white lead-capture card.",
          bounds: {
            desktop: { topPct: 72.2, heightPct: 16 },
            mobile: { topPct: 71, heightPct: 19.2 }
          }
        },
        {
          index: "06",
          nameZh: "深黑多列站点页脚",
          nameEn: "Dark Sitemap Footer",
          layoutZh: "深黑多列格",
          layoutEn: "Dark Multi-Col",
          noteZh: "与首页保持一致的纯黑多列目录与品牌标志收尾。",
          noteEn: "Consistent near-black sitemap footer anchoring the pricing route.",
          bounds: {
            desktop: { topPct: 88.2, heightPct: 11.8 },
            mobile: { topPct: 90.2, heightPct: 9.8 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "cohere-sec-01",
      index: "01",
      nameZh: "通告条与居中大字首屏",
      nameEn: "Banner & Centered Hero",
      selector: "<section>",
      bbox: "1440 × 546px (y: 0px)",
      img: "/catalog/cohere/sections/01-section.webp",
      noteZh: "96px CohereText 常规字重居中主标题配 53px 高圆角纯黑胶囊按钮，极净纯白留白奠定企业编辑质感。",
      noteEn: "96px regular-weight CohereText hero title with a 53px full-pill #17171C CTA on a pure #FFFFFF canvas."
    },
    {
      id: "cohere-sec-02",
      index: "02",
      nameZh: "North 企业工作台实景框",
      nameEn: "North Workspace Showcase",
      selector: "<section>",
      bbox: "1440 × 640px (y: 546px)",
      img: "/catalog/cohere/sections/02-section.webp",
      noteZh: "浅灰描边画框居中承载 North 多智能体控制台界面，边缘配柔和自然氛围景深而非科技霓虹。",
      noteEn: "Cleanly framed North multi-agent workspace preview nested over subtle natural landscape tones."
    },
    {
      id: "cohere-sec-03",
      index: "03",
      nameZh: "单色企业客户徽标带",
      nameEn: "Monochrome Enterprise Logos",
      selector: "<section>",
      bbox: "1440 × 246px (y: 1186px)",
      img: "/catalog/cohere/sections/03-section.webp",
      noteZh: "高留白单行均匀排布深炭单色全球大型客户徽标，克制无冗余底框。",
      noteEn: "Generously padded monochrome client emblem row rendered in calm neutral charcoal."
    },
    {
      id: "cohere-sec-04",
      index: "04",
      nameZh: "人文纪实摄影横幅",
      nameEn: "Editorial Photo Banner",
      selector: "<section>",
      bbox: "1440 × 520px (y: 1432px)",
      img: "/catalog/cohere/sections/04-section.webp",
      noteZh: "60px 白色标题“AI for Empowerment”叠加在自然光实景人像摄影之上，以真实温度区分纯软件工具。",
      noteEn: "60px white Unica77 headline overlaid on warm documentary photography for authentic human warmth."
    },
    {
      id: "cohere-sec-05",
      index: "05",
      nameZh: "章节留白引导标题",
      nameEn: "Section Lead Header",
      selector: "<section>",
      bbox: "1440 × 241px (y: 1952px)",
      img: "/catalog/cohere/sections/05-section.webp",
      noteZh: "居中大留白单行章节题“Purpose-built AI solutions”，承接上方摄影并拉开下方深色卡群视觉呼吸。",
      noteEn: "Centered editorial section lead creating deliberate whitespace rhythm before the dark card stack."
    },
    {
      id: "cohere-sec-06",
      index: "06",
      nameZh: "深色主权方案展示卡",
      nameEn: "Dark Sovereign Solution Card",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2193px)",
      img: "/catalog/cohere/sections/06-section.webp",
      noteZh: "深曜石卡片左侧展示标题与白底胶囊按钮，右侧嵌入局部界面窗口，大圆角柔化硬朗企业信息密度。",
      noteEn: "Rounded obsidian card pairing left narrative + inverse white pill button with a framed dark UI crop."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯白画布",
      roleEn: "Primary Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "82.5%"
    },
    {
      roleZh: "浅灰卡片底色",
      roleEn: "Subtle Surface",
      cssVar: "--brand-surface",
      hex: "#F2F2F2",
      share: "12.0%"
    },
    {
      roleZh: "深炭黑面板与按钮",
      roleEn: "Obsidian Panel & CTA",
      cssVar: "--brand-obsidian",
      hex: "#17171C",
      share: "2.4%"
    },
    {
      roleZh: "主标题炭墨字色",
      roleEn: "Primary Charcoal Ink",
      cssVar: "--brand-ink",
      hex: "#212121",
      share: "1.4%"
    },
    {
      roleZh: "次级正文冷灰",
      roleEn: "Muted Slate Copy",
      cssVar: "--brand-muted",
      hex: "#73738A",
      share: "0.9%"
    },
    {
      roleZh: "品牌森林深绿",
      roleEn: "Signature Forest Green",
      cssVar: "--brand-accent",
      hex: "#39594D",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "CohereText",
      freeAlternative: "DM Sans",
      size: "96px",
      weight: "400",
      lineHeight: "96px (1.00)",
      tracking: "-1.92px (-0.02em)",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 96px; font-weight: 400; line-height: 1; letter-spacing: -0.02em; color: #212121;"
    },
    {
      level: "H2 Section",
      detectedFamily: "CohereText",
      freeAlternative: "DM Sans",
      size: "60px",
      weight: "400",
      lineHeight: "60px (1.00)",
      tracking: "-1.2px (-0.02em)",
      cssSnippet:
        "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 60px; font-weight: 400; line-height: 1; letter-spacing: -0.02em; color: #17171C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Unica77 Cohere Web",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22.4px (1.40)",
      tracking: "0px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.4; color: #5C5C6E;"
    },
    {
      level: "Pricing & Spec Meta",
      detectedFamily: "Unica77 Cohere Web",
      freeAlternative: "IBM Plex Mono",
      size: "13px",
      weight: "400",
      lineHeight: "19.5px (1.50)",
      tracking: "0.01em",
      cssSnippet:
        "font-family: \"IBM Plex Mono\", ui-monospace, monospace; font-size: 13px; line-height: 1.5; font-variant-numeric: tabular-nums; color: #5C5C6E;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "核心胶囊主按钮（Learn more）",
      targetEn: "Primary Pill CTA",
      radius: "9999px",
      border: "2px solid transparent",
      shadow: "none",
      extra: "height: 53px · padding: 0 24px",
      cssSnippet:
        "height: 53px; padding: 0 24px; border-radius: 9999px; background: #17171C; color: #FFFFFF; font-size: 15px; font-weight: 500;"
    },
    {
      targetZh: "深色主权解决方案卡片",
      targetEn: "Dark Solution Showcase Card",
      radius: "16px",
      border: "1px solid #2F2F37",
      shadow: "none",
      extra: "background: #17171C · padding: 48px",
      cssSnippet:
        "background: #17171C; border: 1px solid #2F2F37; border-radius: 16px; padding: 48px; color: #FFFFFF;"
    },
    {
      targetZh: "模型计费细线数据表",
      targetEn: "Hairline Model Pricing Table",
      radius: "12px",
      border: "1px solid #D4D4DC",
      shadow: "none",
      extra: "row-border: 1px solid #E6E6EA",
      cssSnippet:
        "background: #FFFFFF; border-top: 1px solid #D4D4DC; border-bottom: 1px solid #E6E6EA; padding: 18px 0;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑主行动胶囊按钮",
      targetEn: "Primary Obsidian Pill Button",
      restBg: "#17171C",
      restBorder: "#17171C",
      restColor: "#FFFFFF",
      hoverBg: "#39594D",
      hoverBorder: "#39594D",
      hoverColor: "#FFFFFF",
      transition: "background-color 300ms ease, color 300ms ease",
      cssSnippet:
        ".cohere-pill-cta { background: #17171C; color: #FFFFFF; border-radius: 9999px; transition: background-color 300ms ease, color 300ms ease; }\n.cohere-pill-cta:hover { background: #39594D; }"
    },
    {
      targetZh: "深色卡反白胶囊按钮",
      targetEn: "Inverse White Card Pill CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#17171C",
      hoverBg: "#F2F2F2",
      hoverBorder: "#F2F2F2",
      hoverColor: "#17171C",
      transition: "background-color 240ms ease",
      cssSnippet:
        ".cohere-inverse-cta { background: #FFFFFF; color: #17171C; border-radius: 9999px; transition: background-color 240ms ease; }\n.cohere-inverse-cta:hover { background: #F2F2F2; }"
    },
    {
      targetZh: "行业清单交互切换行",
      targetEn: "Interactive Industry List Row",
      restBg: "#FFFFFF",
      restBorder: "#E6E6EA",
      restColor: "#5C5C6E",
      hoverBg: "#F2F2F2",
      hoverBorder: "#17171C",
      hoverColor: "#17171C",
      transition: "background-color 200ms ease, color 200ms ease",
      cssSnippet:
        ".cohere-industry-row { color: #5C5C6E; border-bottom: 1px solid #E6E6EA; transition: background-color 200ms ease, color 200ms ease; }\n.cohere-industry-row:hover { background: #F2F2F2; color: #17171C; }"
    }
  ]
};
