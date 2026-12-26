import type { CatalogScrapedData } from "@/core/design-md";

export const commercetoolsScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1280px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://commercetools.com/",
      desktopImg: "/catalog/commercetools/pages/home-desktop.webp",
      mobileImg: "/catalog/commercetools/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "半透磨砂吸顶导航栏",
          nameEn: "Frosted Glass Sticky Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 68px，半透明浅灰磨砂条横跨顶部，左侧彩色魔方标志、居中六项企业频道，右侧放置 #FFC806 亮琥珀黄胶囊主钮。",
          noteEn: "68px translucent frosted header aligning the cube mark, 6 enterprise links, and a vibrant #FFC806 amber pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.01 },
            mobile: { topPct: 0, heightPct: 1.1 }
          }
        },
        {
          index: "02",
          nameZh: "深靛蓝全幅首屏与标志墙",
          nameEn: "Indigo Hero & Client Logo Strip",
          layoutZh: "首屏加徽标",
          layoutEn: "Hero + Logos",
          noteZh: "全幅深靛蓝与冰青光带轮播首屏配 80px PP Right Grotesk 紧凑标题，下方衔接 #F7F2EA 暖奶白双排世界级零售客户徽标墙。",
          noteEn: "Full-bleed indigo-and-cyan hero stage with 80px display typography flowing into a #F7F2EA warm-cream enterprise logo grid.",
          bounds: {
            desktop: { topPct: 1.01, heightPct: 17.37 },
            mobile: { topPct: 1.1, heightPct: 16.55 }
          }
        },
        {
          index: "03",
          nameZh: "增长指标四格与标杆案例卡",
          nameEn: "Impact Metrics & Case Cards",
          layoutZh: "指标加案例",
          layoutEn: "KPIs + Case Cards",
          noteZh: "左侧 80px 超大深靛蓝量化指标（+113% / +60% / -75% / +40%）配右侧高管视频卡，下方双列展开零售商实景成果卡。",
          noteEn: "Oversized 80px #191741 KPI figures beside a customer video card, followed by full-bleed retail case study cards.",
          bounds: {
            desktop: { topPct: 18.38, heightPct: 22.41 },
            mobile: { topPct: 17.65, heightPct: 27.26 }
          }
        },
        {
          index: "04",
          nameZh: "代理式电商选项卡交互区",
          nameEn: "Agentic Commerce Tabbed Stage",
          layoutZh: "标签切双栏",
          layoutEn: "Tabs + UI Split",
          noteZh: "暖米底三枚核心价值选项卡切换多渠道 AI 导购与结账界面拼图，呈现电商数据底座驱动多端智能体的架构优势。",
          noteEn: "Three-tab narrative on #F7F2EA switching layered AI shopping-agent chat and checkout UI compositions.",
          bounds: {
            desktop: { topPct: 40.79, heightPct: 15.78 },
            mobile: { topPct: 44.91, heightPct: 17.16 }
          }
        },
        {
          index: "05",
          nameZh: "行业场景画廊与深蓝转化幕",
          nameEn: "Industry Carousel & Dark CTA",
          layoutZh: "画廊加转化",
          layoutEn: "Cards + Dark CTA",
          noteZh: "四列横向实景行业卡片展示工业制造、快消、生命科学方案，下方以带黄青极光底纹的 #191741 深蓝居中转化幕过渡。",
          noteEn: "Four-column industry photography carousel transitioning into a centered #191741 navy conversion banner with amber-cyan glow.",
          bounds: {
            desktop: { topPct: 56.57, heightPct: 22.39 },
            mobile: { topPct: 62.07, heightPct: 21.04 }
          }
        },
        {
          index: "06",
          nameZh: "深靛蓝四列站点地图页脚",
          nameEn: "Deep Indigo 4-Column Footer",
          layoutZh: "四列深蓝脚",
          layoutEn: "4-Col Navy Footer",
          noteZh: "#191741 深靛蓝整块页脚顶部集成总部地址与邮件订阅表单，下方四列排布八组企业产品与开发者文档目录。",
          noteEn: "Solid #191741 navy footer combining a headquarters + newsletter header above 4 structured columns of enterprise and developer links.",
          bounds: {
            desktop: { topPct: 78.96, heightPct: 21.04 },
            mobile: { topPct: 83.11, heightPct: 16.89 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "commercetools-sec-01",
      index: "01",
      nameZh: "半透顶栏与深靛蓝首屏舞台",
      nameEn: "Frosted Nav & Deep Indigo Hero",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/commercetools/sections/01-section.webp",
      noteZh: "顶部 68px 磨砂导航与深靛蓝大字数据首屏紧密衔接，高亮青色数字和 #FFC806 琥珀黄胶囊主钮形成强烈视觉焦点。",
      noteEn: "68px frosted nav above the dark indigo hero featuring cyan-highlighted metrics and a #FFC806 amber pill button."
    },
    {
      id: "commercetools-sec-02",
      index: "02",
      nameZh: "暖奶白企业客户徽标矩阵",
      nameEn: "Warm Cream Enterprise Logo Wall",
      selector: "<section>",
      bbox: "1440 × 339px (y: 900px)",
      img: "/catalog/commercetools/sections/02-section.webp",
      noteZh: "#F7F2EA 暖米底板双排整齐陈列 L.L.Bean、lululemon、Sephora、BMW 等全球头部零售与制造企业标志。",
      noteEn: "Two clean rows of global retail and automotive logos set on #F7F2EA warm alabaster cream."
    },
    {
      id: "commercetools-sec-03",
      index: "03",
      nameZh: "大字量化绩效指标与访谈卡",
      nameEn: "Oversized KPI Grid & Video Card",
      selector: "<section>",
      bbox: "1440 × 802px (y: 1239px)",
      img: "/catalog/commercetools/sections/03-section.webp",
      noteZh: "80px PP Right Grotesk 紧凑深靛蓝指标数字两行两列排布，右侧并置带渐变遮罩的客户高管圆角视频卡片。",
      noteEn: "2x2 grid of 80px #191741 performance metrics paired alongside an executive customer testimonial video card."
    },
    {
      id: "commercetools-sec-04",
      index: "04",
      nameZh: "企业零售实战成果双栏卡片",
      nameEn: "Enterprise Retail Case Study Row",
      selector: "<div>",
      bbox: "1440 × 708px (y: 2041px)",
      img: "/catalog/commercetools/sections/04-div.webp",
      noteZh: "宽画幅门店实拍叠置白色悬浮核心指标角标（+27% / $50M），清晰直出商业转化结果与延伸阅读入口。",
      noteEn: "Wide retail photography cards with crisp floating white ROI callouts and concise story links."
    },
    {
      id: "commercetools-sec-05",
      index: "05",
      nameZh: "多端智能体电商选项卡展示",
      nameEn: "AI Commerce Tabbed UI Showcase",
      selector: "<div>",
      bbox: "1440 × 840px (y: 2749px)",
      img: "/catalog/commercetools/sections/05-div.webp",
      noteZh: "居中大标题与三项下划线切换标签控制下方左右分栏图文，淡蓝紫渐变卡片衬托多渠道对话购物界面。",
      noteEn: "Centered heading and 3-tab switcher driving a split feature card with cool pastel gradients behind conversational commerce UIs."
    },
    {
      id: "commercetools-sec-06",
      index: "06",
      nameZh: "垂直行业方案横向画廊",
      nameEn: "Vertical Industry Solutions Row",
      selector: "<section>",
      bbox: "1440 × 832px (y: 3813px)",
      img: "/catalog/commercetools/sections/06-section.webp",
      noteZh: "四列等高圆角摄影卡覆盖工业制造、快消零售、生命科学与食品饮料，底部以简洁白字标题点题。",
      noteEn: "Four-column rounded photography strip covering Industrial Manufacturing, Retail/CPG, Life Sciences, and Food & Beverage."
    }
  ],
  measuredColors: [
    {
      roleZh: "暖奶白主画布",
      roleEn: "Warm Cream Canvas",
      cssVar: "--brand-canvas",
      hex: "#F7F2EA",
      share: "47.1%"
    },
    {
      roleZh: "纯白浮层与卡片底",
      roleEn: "Crisp White Surface",
      cssVar: "--brand-surface",
      hex: "#FFFFFF",
      share: "13.8%"
    },
    {
      roleZh: "深靛蓝品牌权威色",
      roleEn: "Deep Enterprise Indigo",
      cssVar: "--brand-ink",
      hex: "#191741",
      share: "20.6%"
    },
    {
      roleZh: "冰海天青装饰底色",
      roleEn: "Glacier Sky Tint",
      cssVar: "--brand-sky",
      hex: "#C5DEEA",
      share: "17.6%"
    },
    {
      roleZh: "高反差亮琥珀黄主钮",
      roleEn: "Signal Amber CTA Accent",
      cssVar: "--brand-accent",
      hex: "#FFC806",
      share: "0.5%"
    },
    {
      roleZh: "冷紫灰辅助说明字",
      roleEn: "Muted Slate-Indigo Copy",
      cssVar: "--brand-muted",
      hex: "#6A6C8A",
      share: "1.4%"
    },
    {
      roleZh: "暖沙灰细分隔线",
      roleEn: "Sandstone Hairline Rule",
      cssVar: "--brand-border",
      hex: "#DFDAD3",
      share: "0.8%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "PP Right Grotesk",
      freeAlternative: "Space Grotesk",
      size: "80px",
      weight: "500",
      lineHeight: "84px (1.05)",
      tracking: "-2.8px (-0.035em)",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 80px; font-weight: 500; line-height: 1.05; letter-spacing: -0.035em; color: #FFFFFF;'
    },
    {
      level: "KPI Display",
      detectedFamily: "PP Right Grotesk",
      freeAlternative: "Space Grotesk",
      size: "80px",
      weight: "500",
      lineHeight: "80px (1.00)",
      tracking: "-2.4px (-0.03em)",
      cssSnippet: 'font-family: "Space Grotesk", system-ui, sans-serif; font-size: 80px; font-weight: 500; line-height: 1; letter-spacing: -0.03em; color: #191741; font-variant-numeric: tabular-nums;'
    },
    {
      level: "Body Copy",
      detectedFamily: "TT Commons Pro",
      freeAlternative: "Plus Jakarta Sans",
      size: "15px",
      weight: "400",
      lineHeight: "21px (1.40)",
      tracking: "0px",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 15px; font-weight: 400; line-height: 1.4; color: #484848;'
    },
    {
      level: "API & Eyebrow Meta",
      detectedFamily: "TT Commons Pro",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.08em",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; line-height: 1.33; letter-spacing: 0.08em; text-transform: uppercase; color: #6A6C8A;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "亮琥珀黄胶囊主按钮（Get Started）",
      targetEn: "Signal Amber Pill CTA",
      radius: "9999px",
      border: "1px solid #FFC806",
      shadow: "none",
      extra: "height: 41px · padding: 0 16px",
      cssSnippet: "height: 41px; padding: 0 16px; border-radius: 9999px; background: #FFC806; color: #191741; border: 1px solid #FFC806; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "企业案例与行业实景圆角卡",
      targetEn: "Enterprise Case & Industry Card",
      radius: "12px",
      border: "1px solid #DFDAD3",
      shadow: "none",
      extra: "background: #FFFFFF · overflow: hidden",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DFDAD3; border-radius: 12px; overflow: hidden;"
    },
    {
      targetZh: "半透磨砂吸顶导航栏",
      targetEn: "Frosted Translucent Header",
      radius: "0px",
      border: "1px solid rgba(185, 194, 255, 0.35)",
      shadow: "none",
      extra: "height: 68px · backdrop-filter: blur(16px)",
      cssSnippet: "height: 68px; background: rgba(247, 242, 234, 0.82); backdrop-filter: blur(16px); border-bottom: 1px solid rgba(25, 23, 65, 0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "琥珀黄胶囊主按钮（Get Started）",
      targetEn: "Amber Pill Primary CTA",
      restBg: "#FFC806",
      restBorder: "#FFC806",
      restColor: "#191741",
      hoverBg: "#FFD63B",
      hoverBorder: "#FFD63B",
      hoverColor: "#191741",
      transition: "200ms ease",
      cssSnippet: ".ct-amber-cta { background: #FFC806; color: #191741; border: 1px solid #FFC806; border-radius: 9999px; transition: background-color 200ms ease; }\n.ct-amber-cta:hover { background: #FFD63B; }"
    },
    {
      targetZh: "暖底深靛蓝文字链接与选项卡",
      targetEn: "Indigo Tab & Story Link",
      restBg: "#F7F2EA",
      restBorder: "#DFDAD3",
      restColor: "#191741",
      hoverBg: "#ECE6DC",
      hoverBorder: "#191741",
      hoverColor: "#191741",
      transition: "200ms ease",
      cssSnippet: ".ct-tab-btn { color: #6A6C8A; border-bottom: 2px solid transparent; transition: color 200ms ease, border-color 200ms ease; }\n.ct-tab-btn:hover, .ct-tab-btn[aria-selected=\"true\"] { color: #191741; border-bottom-color: #191741; }"
    },
    {
      targetZh: "深蓝页脚订阅提交胶囊按钮",
      targetEn: "Footer Indigo-Violet Submit Pill",
      restBg: "#4B4AE8",
      restBorder: "#4B4AE8",
      restColor: "#FFFFFF",
      hoverBg: "#6261F2",
      hoverBorder: "#B9C2FF",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".ct-submit-pill { background: #4B4AE8; color: #FFFFFF; border-radius: 9999px; transition: background-color 200ms ease; }\n.ct-submit-pill:hover { background: #6261F2; }"
    }
  ]
};
