import type { CatalogScrapedData } from "@/core/design-md";

export const senjaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1024px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://senja.io/",
      desktopImg: "/catalog/senja/pages/home-desktop.jpg",
      mobileImg: "/catalog/senja/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "半透明毛玻璃顶部导航栏",
          nameEn: "Frosted Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "包含顶部公告条与 73px 毛玻璃导航（blur 8px），右侧高辨识电光紫注册按钮。",
          noteEn: "Announcement bar above a 73px frosted navbar (blur 8px) anchored by a crisp #6701E6 signup button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.22 },
            mobile: { topPct: 0, heightPct: 0.89 }
          }
        },
        {
          index: "02",
          nameZh: "口碑引语首屏与视频演示",
          nameEn: "Proof Quote Hero & Video",
          layoutZh: "居中叠层",
          layoutEn: "Centered Stage",
          noteZh: "以客户高光引语与星级背书直接开场，下方承接客户徽标行与实景演示卡片。",
          noteEn: "Opens directly with a verified customer quote, star rating, client logo row, and product preview frame.",
          bounds: {
            desktop: { topPct: 1.22, heightPct: 14.88 },
            mobile: { topPct: 0.89, heightPct: 16.52 }
          }
        },
        {
          index: "03",
          nameZh: "表单采集与痛点对比区",
          nameEn: "Collection Form & Pain Split",
          layoutZh: "交错卡片",
          layoutEn: "Split Cards",
          noteZh: "用浅雾灰底板承托表单编辑器实景，并对比零散截图管理的低效流程。",
          noteEn: "Clean #F9FAFB band pairing the 30-second collection form builder with a cluttered screenshot contrast.",
          bounds: {
            desktop: { topPct: 16.1, heightPct: 30.02 },
            mobile: { topPct: 17.41, heightPct: 26.48 }
          }
        },
        {
          index: "04",
          nameZh: "多形态展示组件与验证",
          nameEn: "Share Widgets & Verification",
          layoutZh: "居中加网格",
          layoutEn: "Widgets + Grid",
          noteZh: "展示 12 种嵌入挂件样式与真实来源验证标签，增强访客转化信任度。",
          noteEn: "Highlights 12 embeddable wall-of-love widgets alongside verified source badges for visitor trust.",
          bounds: {
            desktop: { topPct: 46.12, heightPct: 37.88 },
            mobile: { topPct: 43.89, heightPct: 40.11 }
          }
        },
        {
          index: "05",
          nameZh: "电光紫转化带与多列页脚",
          nameEn: "Violet CTA Band & Footer",
          layoutZh: "通栏收尾",
          layoutEn: "Banner + Footer",
          noteZh: "饱和电光紫（#6701E6）号召卡片下方连接清晰清爽的纯白五栏目录页脚。",
          noteEn: "Bold #6701E6 conversion block anchored above a clean white multi-column product footer.",
          bounds: {
            desktop: { topPct: 84, heightPct: 16 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://senja.io/pricing",
      desktopImg: "/catalog/senja/pages/pricing-desktop.webp",
      mobileImg: "/catalog/senja/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "定价页毛玻璃导航栏",
          nameEn: "Pricing Frosted Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 73px，保持与首页一致的毛玻璃顶栏与电光紫入口。",
          noteEn: "73px translucent header maintaining consistent navigation across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.26 },
            mobile: { topPct: 0, heightPct: 0.81 }
          }
        },
        {
          index: "02",
          nameZh: "套餐定价卡片与功能表",
          nameEn: "Plans & Feature Breakdown",
          layoutZh: "双列加对比",
          layoutEn: "Plans + Matrix",
          noteZh: "以细线浅灰框分隔免费版、入门版与专业版，并附详尽权限清单。",
          noteEn: "Hairline #E5E7EB cards outlining Free, Starter, and Pro limits alongside full comparisons.",
          bounds: {
            desktop: { topPct: 1.26, heightPct: 51.05 },
            mobile: { topPct: 0.81, heightPct: 52.81 }
          }
        },
        {
          index: "03",
          nameZh: "常见问答折叠面板",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "单列折叠",
          layoutEn: "FAQ Stack",
          noteZh: "简洁分割线列出计费周期、额度与嵌入水印说明。",
          noteEn: "Clean accordion stack answering billing, quota, and branding questions.",
          bounds: {
            desktop: { topPct: 52.31, heightPct: 20.83 },
            mobile: { topPct: 53.62, heightPct: 17.26 }
          }
        },
        {
          index: "04",
          nameZh: "电光紫转化带与页脚",
          nameEn: "Violet Callout & Footer",
          layoutZh: "通栏加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "以品牌电光紫收尾转化卡过渡至底部导航页脚。",
          noteEn: "Signature violet closing CTA positioned above the multi-column sitemap footer.",
          bounds: {
            desktop: { topPct: 73.14, heightPct: 26.86 },
            mobile: { topPct: 70.88, heightPct: 29.12 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "senja-sec-01",
      index: "01",
      nameZh: "毛玻璃顶部导航栏",
      nameEn: "Frosted Top Navbar",
      selector: "<header>",
      bbox: "1440 × 113px (y: 0px)",
      img: "/catalog/senja/sections/01-header.webp",
      noteZh: "浅透毛玻璃顶部栏配鲜明品牌标志与清晰主导航，引导访客直达免费试用入口。",
      noteEn: "Airy frosted top bar pairing the Senja mark with crisp navigation links and a primary signup button."
    },
    {
      id: "senja-sec-02",
      index: "02",
      nameZh: "引语背书首屏舞台",
      nameEn: "Proof Quote Hero",
      selector: "<section>",
      bbox: "1440 × 704px (y: 113px)",
      img: "/catalog/senja/sections/02-hero.webp",
      noteZh: "高对比主标题四周环绕真实用户评价气泡与星标，直观呈现口碑转化价值。",
      noteEn: "High-contrast hero headline surrounded by real customer quote badges and star ratings demonstrating social proof."
    },
    {
      id: "senja-sec-03",
      index: "03",
      nameZh: "表单采集构建演示",
      nameEn: "Collection Form Builder",
      selector: "<section>",
      bbox: "1440 × 831px (y: 1489px)",
      img: "/catalog/senja/sections/03-form-builder.webp",
      noteZh: "以双栏卡片演示文字与视频评价采集链接的实时配置与预览流程。",
      noteEn: "Two-column product showcase walking through live customization of text and video testimonial forms."
    },
    {
      id: "senja-sec-04",
      index: "04",
      nameZh: "十二种口碑挂件展示",
      nameEn: "Share Widgets Gallery",
      selector: "<section>",
      bbox: "1440 × 883px (y: 4267px)",
      img: "/catalog/senja/sections/04-widgets.webp",
      noteZh: "集中呈现评价墙、轮播条、星标胶囊等多种可嵌入网站的高转化展示挂件。",
      noteEn: "Gallery of embeddable Walls of Love, carousels, and trust badges ready to drop into landing pages."
    },
    {
      id: "senja-sec-05",
      index: "05",
      nameZh: "可核验真实评价区",
      nameEn: "Verified Proof Block",
      selector: "<section>",
      bbox: "1440 × 863px (y: 5537px)",
      img: "/catalog/senja/sections/05-verified.webp",
      noteZh: "高亮社媒来源认证徽标与客户头像细节，消除落地页伪造评价顾虑。",
      noteEn: "Highlights verified social source badges and real author profiles to reinforce testimonial authenticity."
    },
    {
      id: "senja-sec-06",
      index: "06",
      nameZh: "电光紫转化与页脚",
      nameEn: "Violet CTA & Footer",
      selector: "<footer>",
      bbox: "1440 × 931px (y: 8320px)",
      img: "/catalog/senja/sections/06-footer.webp",
      noteZh: "饱和电光紫转化横幅强烈锚定视觉终点，下方自然衔接浅底多列站点页脚。",
      noteEn: "High-energy violet conversion banner anchoring the bottom of the page above a structured sitemap footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "浅雾灰内容区衬底",
      roleEn: "Soft Mist Section Bg",
      cssVar: "--brand-surface",
      hex: "#F9FAFB",
      share: "47.6%"
    },
    {
      roleZh: "纯白主体画布与卡片",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "45.8%"
    },
    {
      roleZh: "电光紫品牌主高亮色",
      roleEn: "Electric Violet Accent",
      cssVar: "--brand-accent",
      hex: "#6701E6",
      share: "5.2%"
    },
    {
      roleZh: "深墨灰主标题文字色",
      roleEn: "Deep Charcoal Heading",
      cssVar: "--brand-ink",
      hex: "#101828",
      share: "0.6%"
    },
    {
      roleZh: "柔和浅灰细边框色",
      roleEn: "Hairline Card Border",
      cssVar: "--brand-border",
      hex: "#E5E7EB",
      share: "0.5%"
    },
    {
      roleZh: "次级正文石板灰",
      roleEn: "Slate Secondary Copy",
      cssVar: "--brand-muted",
      hex: "#4A5565",
      share: "0.3%"
    }
  ],
  measuredTypography: [
    {
      level: "H2 Section",
      detectedFamily: "Bricolage Grotesque Variable",
      freeAlternative: "Bricolage Grotesque",
      size: "36px",
      weight: "800",
      lineHeight: "40px (1.11)",
      tracking: "-0.9px (-0.025em)",
      cssSnippet: "font-family: \"Bricolage Grotesque\", sans-serif; font-size: 36px; font-weight: 800; line-height: 1.11; letter-spacing: -0.025em; color: #101828;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Bricolage Grotesque Variable",
      freeAlternative: "Bricolage Grotesque",
      size: "24px",
      weight: "800",
      lineHeight: "32px (1.33)",
      tracking: "-0.6px (-0.025em)",
      cssSnippet: "font-family: \"Bricolage Grotesque\", sans-serif; font-size: 24px; font-weight: 800; line-height: 1.33; letter-spacing: -0.025em; color: #101828;"
    },
    {
      level: "Body Copy",
      detectedFamily: "DM Sans Variable",
      freeAlternative: "DM Sans",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "normal",
      cssSnippet: "font-family: \"DM Sans\", sans-serif; font-size: 16px; font-weight: 400; line-height: 1.56; color: #4A5565;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "ui-monospace",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "700",
      lineHeight: "20px (1.43)",
      tracking: "0.35px",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 600; color: #101828;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电光紫注册主按钮",
      targetEn: "Electric Violet Signup CTA",
      radius: "6px",
      border: "0px none",
      shadow: "0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)",
      extra: "height: 40px · padding: 0 14px",
      cssSnippet: "height: 40px; padding: 0 14px; border-radius: 6px; background: #6701E6; color: #FFFFFF; font-weight: 600;"
    },
    {
      targetZh: "白底细框口碑展示卡",
      targetEn: "Testimonial Widget Card",
      radius: "12px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 12px; padding: 20px;"
    },
    {
      targetZh: "毛玻璃吸顶导航条",
      targetEn: "Frosted Sticky Header",
      radius: "0px",
      border: "1px solid #E5E7EB",
      shadow: "none",
      extra: "backdrop-filter: blur(8px) · height: 73px",
      cssSnippet: "height: 73px; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(8px); border-bottom: 1px solid #E5E7EB;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电光紫注册行动按钮",
      targetEn: "Primary Violet Button",
      restBg: "#6701E6",
      restBorder: "#6701E6",
      restColor: "#FFFFFF",
      hoverBg: "#5500C4",
      hoverBorder: "#5500C4",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".senja-cta { background: #6701E6; color: #FFFFFF; border-radius: 6px; transition: background-color 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.senja-cta:hover { background: #5500C4; }"
    },
    {
      targetZh: "白底次级导航与卡片态",
      targetEn: "Secondary Ghost Action",
      restBg: "#FFFFFF",
      restBorder: "#E5E7EB",
      restColor: "#101828",
      hoverBg: "#F3F4F6",
      hoverBorder: "#D1D5DB",
      hoverColor: "#101828",
      transition: "150ms ease",
      cssSnippet: ".senja-btn-sec { background: #FFFFFF; border: 1px solid #E5E7EB; color: #101828; border-radius: 6px; transition: all 150ms ease; }\n.senja-btn-sec:hover { background: #F3F4F6; border-color: #D1D5DB; }"
    }
  ]
};
