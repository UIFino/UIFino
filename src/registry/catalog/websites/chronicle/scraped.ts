import type { CatalogScrapedData } from "@/core/design-md";

export const chronicleScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1212px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://chroniclehq.com/",
      desktopImg: "/catalog/chronicle/pages/home-desktop.webp",
      mobileImg: "/catalog/chronicle/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "瑞士细线吸顶导航栏",
          nameEn: "Swiss Hairline Sticky Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 54px，柔灰底板（#F3F3F3）配 1px #E2E2E2 底边框，左侧星标字标、居中 6 项导航，右侧放纯黑 4px 小圆角试用按钮。",
          noteEn: "54px height #F3F3F3 bar bordered by a 1px #E2E2E2 bottom hairline, pairing centered links with a crisp 4px-radius black CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.88 },
            mobile: { topPct: 0, heightPct: 1.01 }
          }
        },
        {
          index: "02",
          nameZh: "双栏首屏舞台与客户徽标带",
          nameEn: "Split Hero Stage & Logo Strip",
          layoutZh: "左文右卡流",
          layoutEn: "Split Hero + Logos",
          noteZh: "左侧 54px Diatype 常规字重紧凑标题与双按钮，右侧层叠桌面/移动端幻灯片卡片，下方衔接单色客户标志细线横带。",
          noteEn: "Left-aligned 54px regular-weight Diatype display copy paired with layered deck previews above a monochrome logo band.",
          bounds: {
            desktop: { topPct: 0.88, heightPct: 15.7 },
            mobile: { topPct: 1.01, heightPct: 16.23 }
          }
        },
        {
          index: "03",
          nameZh: "三步 AI 制稿交互演示箱",
          nameEn: "3-Step AI Workflow Showcase",
          layoutZh: "左屏右目录",
          layoutEn: "2-Col Interactive",
          noteZh: "浅灰内嵌画框（#E1E1E1）左侧展示实时深色幻灯片预览，右侧三行细线切换 Start from anywhere / Edit with AI / Share。",
          noteEn: "Inset #E1E1E1 frame pairing a dark slide preview on the left with a 3-step hairline tab stack on the right.",
          bounds: {
            desktop: { topPct: 16.58, heightPct: 12.31 },
            mobile: { topPct: 17.24, heightPct: 11.05 }
          }
        },
        {
          index: "04",
          nameZh: "企业级图表与四栏特性基座",
          nameEn: "Business Bento & 4-Col Specs",
          layoutZh: "上二下四格",
          layoutEn: "2-Col + 4-Col Grid",
          noteZh: "上方双列纯白卡片呈现数据图表与品牌主题色板，下方紧接 PPTX 导出、定制化、实时协作与企业安全的四列细线规格条。",
          noteEn: "2 white bento cards for charts and brand themes above a 4-column hairline specification row covering PPTX export and security.",
          bounds: {
            desktop: { topPct: 28.89, heightPct: 16.47 },
            mobile: { topPct: 28.29, heightPct: 25.83 }
          }
        },
        {
          index: "05",
          nameZh: "大师级幻灯片模板横滑廊",
          nameEn: "Designer Template Carousel",
          layoutZh: "横滑模板廊",
          layoutEn: "Carousel + Tabs",
          noteZh: "48px 标题下方满宽横向轮播编辑感商业演示模板，底部分类标签可一键切换不同行业与汇报场景。",
          noteEn: "Full-bleed horizontal template gallery under a 48px heading with minimal bottom filter pills for business use cases.",
          bounds: {
            desktop: { topPct: 45.36, heightPct: 14.43 },
            mobile: { topPct: 54.12, heightPct: 11.83 }
          }
        },
        {
          index: "06",
          nameZh: "质感对标演示与场景舞台",
          nameEn: "Slide Quality Comparison Stage",
          layoutZh: "宽幅居中屏",
          layoutEn: "Centered Stage",
          noteZh: "以 Your reputation is on the slide 引出高留白双色拼版演示窗，直观呈现排版网格、图表精度与视觉层次。",
          noteEn: "Centers a bold dual-tone deck visual demonstrating crisp typographic grids and presentation polish.",
          bounds: {
            desktop: { topPct: 59.79, heightPct: 15.39 },
            mobile: { topPct: 65.95, heightPct: 9.06 }
          }
        },
        {
          index: "07",
          nameZh: "用户证言网格卡片区",
          nameEn: "Customer Testimonial Grid",
          layoutZh: "多列证言卡",
          layoutEn: "Testimonial Row",
          noteZh: "中性灰白底卡片配合头像、职位与真实团队标志，克制呈现创始人与产品团队口碑引语。",
          noteEn: "Restrained neutral testimonial cards pairing real customer quotes, founder portraits, and company wordmarks.",
          bounds: {
            desktop: { topPct: 75.18, heightPct: 11.32 },
            mobile: { topPct: 75.01, heightPct: 8.49 }
          }
        },
        {
          index: "08",
          nameZh: "居中收尾转化与极简五栏页脚",
          nameEn: "Closing CTA & 5-Col Footer",
          layoutZh: "居中加五列",
          layoutEn: "CTA + 5-Col Footer",
          noteZh: "居中短句搭配单枚实心纯黑 Try Chronicle 按钮，底部以 1px 细线隔开品牌标与四列紧凑站点索引。",
          noteEn: "Centered closing prompt with a single black CTA anchored above a 1px-ruled brand mark and 4-column sitemap footer.",
          bounds: {
            desktop: { topPct: 86.5, heightPct: 13.5 },
            mobile: { topPct: 83.5, heightPct: 16.5 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://chroniclehq.com/pricing",
      desktopImg: "/catalog/chronicle/pages/pricing-desktop.webp",
      mobileImg: "/catalog/chronicle/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "瑞士细线吸顶导航栏",
          nameEn: "Swiss Hairline Sticky Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 54px，跨页面保持一致的 #F3F3F3 柔灰顶栏与 1px 浅灰底线。",
          noteEn: "54px height global #F3F3F3 top bar with 1px hairline rule consistent with the homepage.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.75 },
            mobile: { topPct: 0, heightPct: 1.21 }
          }
        },
        {
          index: "02",
          nameZh: "年付切换与四档纯净定价卡",
          nameEn: "Billing Switch & 4-Tier Cards",
          layoutZh: "四列细框卡",
          layoutEn: "4-Col Tier Grid",
          noteZh: "居中 Pricing 标题、Contact Sales 按钮与 20% 折扣开关下方并列 Free $0 / Pro $15 / Plus $30 / Max $59 四张纯白细框卡片。",
          noteEn: "Centered Pricing heading and annual toggle above 4 crisp white bordered cards (Free $0, Pro $15, Plus $30, Max $59).",
          bounds: {
            desktop: { topPct: 1.75, heightPct: 34.06 },
            mobile: { topPct: 1.21, heightPct: 52.02 }
          }
        },
        {
          index: "03",
          nameZh: "企业定制引导与客户徽标条",
          nameEn: "Enterprise Callout & Logo Bar",
          layoutZh: "居中加徽标",
          layoutEn: "CTA + Logo Strip",
          noteZh: "极简居中问句配纯黑 Contact a Human 按钮，下方横排低饱和度企业客户标志强化背书。",
          noteEn: "Minimal centered enterprise prompt with a solid black Contact a Human CTA over a monochrome customer logo strip.",
          bounds: {
            desktop: { topPct: 35.81, heightPct: 9.86 },
            mobile: { topPct: 53.23, heightPct: 6.76 }
          }
        },
        {
          index: "04",
          nameZh: "计费与额度折叠问答表",
          nameEn: "Token & Billing FAQ Accordion",
          layoutZh: "单列折叠表",
          layoutEn: "Single Accordion",
          noteZh: "居中窄栏 8 项 1px 细线折叠问答，解答 Token 共享、过期规则、年付折扣与底层 AI 模型。",
          noteEn: "Centered narrow-column 8-item hairline accordion detailing token limits, annual discounts, and supported AI models.",
          bounds: {
            desktop: { topPct: 45.67, heightPct: 23.87 },
            mobile: { topPct: 59.99, heightPct: 18.83 }
          }
        },
        {
          index: "05",
          nameZh: "居中收尾转化与极简五栏页脚",
          nameEn: "Closing CTA & 5-Col Footer",
          layoutZh: "居中加五列",
          layoutEn: "CTA + 5-Col Footer",
          noteZh: "与首页完全统一的 Create a presentation you're proud of 收尾按钮与五栏瑞士风页脚。",
          noteEn: "Consistent closing conversion headline, solid black button, and 5-column Swiss sitemap footer.",
          bounds: {
            desktop: { topPct: 69.54, heightPct: 30.46 },
            mobile: { topPct: 78.82, heightPct: 21.18 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "chronicle-sec-01",
      index: "01",
      nameZh: "瑞士细线吸顶顶栏",
      nameEn: "Swiss Hairline Header",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/chronicle/sections/01-header.webp",
      noteZh: "实测高 54px（切片 56px），纯平 #F3F3F3 柔灰背景配 1px #E2E2E2 细底线，右侧 4px 小圆角纯黑主按钮利落克制。",
      noteEn: "Measured 54px header (56px slice) on flat #F3F3F3 canvas with 1px #E2E2E2 bottom border and a sharp 4px-radius black CTA."
    },
    {
      id: "chronicle-sec-02",
      index: "02",
      nameZh: "左文右屏幻灯片首屏",
      nameEn: "Split Editorial Slide Hero",
      selector: "<section>",
      bbox: "1440 × 654px (y: 54px)",
      img: "/catalog/chronicle/sections/02-section.webp",
      noteZh: "54px 常规字重 Diatype 紧字距标题（-1.62px）居左，右侧错落展示高清晰度桌面与移动演示卡，零冗余渐变装饰。",
      noteEn: "54px regular-weight Diatype title (-1.62px tracking) on the left balanced by crisp layered desktop and mobile deck mockups."
    },
    {
      id: "chronicle-sec-03",
      index: "03",
      nameZh: "单色企业客户徽标横带",
      nameEn: "Monochrome Customer Logo Band",
      selector: "<section>",
      bbox: "1440 × 304px (y: 708px)",
      img: "/catalog/chronicle/sections/03-section.webp",
      noteZh: "在 #F3F3F3 画布上以高留白横排极浅灰单色客户标志，保持瑞士画册式冷静呼吸感。",
      noteEn: "Ultra-restrained monochrome customer logos spaced generously across the #F3F3F3 editorial canvas."
    },
    {
      id: "chronicle-sec-04",
      index: "04",
      nameZh: "三步 AI 制稿双栏交互箱",
      nameEn: "3-Step AI Workflow Panel",
      selector: "<section>",
      bbox: "1440 × 752px (y: 1012px)",
      img: "/catalog/chronicle/sections/04-section.webp",
      noteZh: "左侧深色演示帧与右侧三段式文字选项卡同置于 #E1E1E1 浅灰大容器内，通过极细下划线区分激活态。",
      noteEn: "Pairs a dark slide preview with 3 hairline-divided workflow tabs inside a calm #E1E1E1 inset container."
    },
    {
      id: "chronicle-sec-05",
      index: "05",
      nameZh: "图表与主题色板双栏便当格",
      nameEn: "Charts & Brand Themes Bento",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1764px)",
      img: "/catalog/chronicle/sections/05-section.webp",
      noteZh: "48px 章节大标题下方采用 2 列纯白圆角卡片展示交互式柱状图与配色盘，底部衔接 4 列无边框特性文字条。",
      noteEn: "48px section title above 2 clean white cards featuring interactive bar charts and theme palettes, anchored by a 4-column spec strip."
    },
    {
      id: "chronicle-sec-06",
      index: "06",
      nameZh: "设计师幻灯片模板画廊",
      nameEn: "Designer Slide Template Gallery",
      selector: "<section>",
      bbox: "1440 × 840px (y: 2769px)",
      img: "/catalog/chronicle/sections/06-section.webp",
      noteZh: "横向溢出排列多套瑞士网格风格财务与战略幻灯片样例，用大号蓝黑指标数字强化专业可信度。",
      noteEn: "Edge-to-edge horizontal showcase of Swiss-grid financial and strategy deck templates highlighting clean typographic hierarchy."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局建筑柔灰画布",
      roleEn: "Architectural Neutral Canvas",
      cssVar: "--brand-canvas",
      hex: "#F3F3F3",
      share: "49.4%"
    },
    {
      roleZh: "次级灰阶容器底色",
      roleEn: "Inset Container Gray",
      cssVar: "--brand-elevated",
      hex: "#E1E1E1",
      share: "29.9%"
    },
    {
      roleZh: "纯白卡片与演示面",
      roleEn: "Pure White Card Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "20.0%"
    },
    {
      roleZh: "1px 细分割边框灰",
      roleEn: "1px Hairline Border",
      cssVar: "--brand-border",
      hex: "#E2E2E2",
      share: "0.3%"
    },
    {
      roleZh: "纯黑主按钮与强调",
      roleEn: "Stark Black Primary CTA",
      cssVar: "--brand-accent",
      hex: "#000000",
      share: "0.2%"
    },
    {
      roleZh: "极深炭黑主标题墨",
      roleEn: "Near-Black Display Ink",
      cssVar: "--brand-ink",
      hex: "#050505",
      share: "0.1%"
    },
    {
      roleZh: "中性石墨辅助说明",
      roleEn: "Graphite Muted Copy",
      cssVar: "--brand-muted",
      hex: "#595959",
      share: "0.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Diatype",
      freeAlternative: "Inter",
      size: "54px",
      weight: "400",
      lineHeight: "56.7px (1.05)",
      tracking: "-1.62px (-0.03em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 54px; font-weight: 400; line-height: 1.05; letter-spacing: -0.03em; color: #050505;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Diatype",
      freeAlternative: "Inter",
      size: "48px",
      weight: "400",
      lineHeight: "50.4px (1.05)",
      tracking: "-1.44px (-0.03em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 400; line-height: 1.05; letter-spacing: -0.03em; color: #050505;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Diatype",
      freeAlternative: "Inter",
      size: "32px",
      weight: "400",
      lineHeight: "35.2px (1.10)",
      tracking: "-0.96px (-0.03em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 32px; font-weight: 400; line-height: 1.1; letter-spacing: -0.03em; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Diatype",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "22.4px (1.40)",
      tracking: "-0.32px (-0.02em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.4; letter-spacing: -0.02em; color: #595959;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑微圆角主按钮（Try for free）",
      targetEn: "Stark Black 4px CTA Button",
      radius: "4px",
      border: "1px solid transparent",
      shadow: "none",
      extra: "height: 36px · padding: 0 14px",
      cssSnippet: "height: 36px; padding: 0 14px; border-radius: 4px; background: #000000; color: #FFFFFF; font-size: 14px; font-weight: 500;"
    },
    {
      targetZh: "瑞士细线吸顶导航栏",
      targetEn: "Flat Hairline Sticky Navbar",
      radius: "0px",
      border: "1px solid #E2E2E2",
      shadow: "none",
      extra: "height: 54px · background: #F3F3F3",
      cssSnippet: "height: 54px; background: #F3F3F3; border-bottom: 1px solid #E2E2E2;"
    },
    {
      targetZh: "便当格与四档定价纯白卡片",
      targetEn: "White Bento & Pricing Card",
      radius: "8px",
      border: "1px solid #E2E2E2",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E2E2E2; border-radius: 8px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "实心纯黑主行动按钮（Try for free）",
      targetEn: "Solid Black Primary CTA",
      restBg: "#000000",
      restBorder: "#000000",
      restColor: "#FFFFFF",
      hoverBg: "#262626",
      hoverBorder: "#262626",
      hoverColor: "#FFFFFF",
      transition: "200ms linear",
      cssSnippet: ".chronicle-cta { background: #000000; color: #FFFFFF; border-radius: 4px; transition: background-color 200ms linear; }\n.chronicle-cta:hover { background: #262626; }"
    },
    {
      targetZh: "描边次级按钮与定价档位按钮",
      targetEn: "Hairline Secondary Action Button",
      restBg: "#FFFFFF",
      restBorder: "#E2E2E2",
      restColor: "#050505",
      hoverBg: "#EAEAEA",
      hoverBorder: "#CCCCCC",
      hoverColor: "#000000",
      transition: "200ms linear",
      cssSnippet: ".chronicle-secondary { background: #FFFFFF; border: 1px solid #E2E2E2; color: #050505; border-radius: 4px; transition: background-color 200ms linear, border-color 200ms linear; }\n.chronicle-secondary:hover { background: #EAEAEA; border-color: #CCCCCC; }"
    },
    {
      targetZh: "顶栏与页脚极简文字导航链接",
      targetEn: "Minimal Nav & Footer Link",
      restBg: "#F3F3F3",
      restBorder: "#F3F3F3",
      restColor: "#595959",
      hoverBg: "#E8E8E8",
      hoverBorder: "#E8E8E8",
      hoverColor: "#000000",
      transition: "180ms linear",
      cssSnippet: ".chronicle-link { color: #595959; transition: color 180ms linear; }\n.chronicle-link:hover { color: #000000; }"
    }
  ]
};
