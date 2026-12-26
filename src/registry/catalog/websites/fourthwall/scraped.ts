import type { CatalogScrapedData } from "@/core/design-md";

export const fourthwallScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1360px",
  pages: [
    {
      id: "home",
      titleZh: "品牌首页",
      titleEn: "Home",
      path: "/",
      url: "https://fourthwall.com/",
      desktopImg: "/catalog/fourthwall/pages/home-desktop.jpg",
      mobileImg: "/catalog/fourthwall/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "透明悬浮纯黑顶栏",
          nameEn: "Minimal Dark Overlay Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，透明覆盖于纯黑创作者首屏之上，左置斜体连笔 Fourthwall 字标，右置登录与白底启动按钮。",
          noteEn: "64px borderless header floating over the black hero with the italic wordmark and clean right actions.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.45 },
            mobile: { topPct: 0, heightPct: 0.5 }
          }
        },
        {
          index: "02",
          nameZh: "创作者暗黑首屏与服饰矩阵",
          nameEn: "Dark Hero & Merch Catalog",
          layoutZh: "黑屏加网格",
          layoutEn: "Hero + Merch Grid",
          noteZh: "纯黑首屏呈现创作者主标题与实景影像，向下切入纯白画布展示卫衣、帽款、杯具等高精度周边单品卡。",
          noteEn: "Stark #0A0A0A hero transitioning into airy white apparel and custom-product mockup shelves.",
          bounds: {
            desktop: { topPct: 0.45, heightPct: 34.74 },
            mobile: { topPct: 0.5, heightPct: 34.2 }
          }
        },
        {
          index: "03",
          nameZh: "设计编辑器与一体运营面板",
          nameEn: "Design Studio & Ops Dashboard",
          layoutZh: "大图加多卡",
          layoutEn: "Studio + Features",
          noteZh: "居中大标题引出印花预览器与一站式后台，穿插创作者生态集成图标墙、店铺展示与会员功能介绍。",
          noteEn: "Centered design-studio showcase leading into unified dashboard cards, platform integrations, and creator storefronts.",
          bounds: {
            desktop: { topPct: 35.19, heightPct: 55.41 },
            mobile: { topPct: 34.7, heightPct: 55.15 }
          }
        },
        {
          index: "04",
          nameZh: "绯红渐变转化横幅",
          nameEn: "Crimson Closing CTA Banner",
          layoutZh: "居中渐变幕",
          layoutEn: "Crimson CTA Band",
          noteZh: "满宽深玫红至绯红渐变横幅居中呈现 Make something worth buying 强力号召语。",
          noteEn: "Full-bleed crimson-magenta conversion banner centering the bold closing invitation.",
          bounds: {
            desktop: { topPct: 90.6, heightPct: 3.63 },
            mobile: { topPct: 89.85, heightPct: 3.2 }
          }
        },
        {
          index: "05",
          nameZh: "纯黑精简站点地图页脚",
          nameEn: "Compact Obsidian Footer",
          layoutZh: "黑底多列脚",
          layoutEn: "Dark Footer",
          noteZh: "高度紧凑的纯黑底栏整合四组产品资源导航、移动端下载徽章与品牌法律声明。",
          noteEn: "Compact #0A0A0A footer uniting 4 clean link columns, app badges, and legal links.",
          bounds: {
            desktop: { topPct: 94.23, heightPct: 5.77 },
            mobile: { topPct: 93.05, heightPct: 6.95 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://fourthwall.com/pricing",
      desktopImg: "/catalog/fourthwall/pages/pricing-desktop.webp",
      mobileImg: "/catalog/fourthwall/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简纯黑主导航栏",
          nameEn: "Minimal Dark Global Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 64px，沿袭首页一致的纯黑顶栏、品牌斜体字标与右侧操作按钮。",
          noteEn: "64px consistent dark navigation header across pricing and marketing pages.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.82 },
            mobile: { topPct: 0, heightPct: 0.7 }
          }
        },
        {
          index: "02",
          nameZh: "双档定价卡片与功能对照表",
          nameEn: "Dual Tiers & Feature Matrix",
          layoutZh: "双列加长表",
          layoutEn: "2-Tier + Matrix",
          noteZh: "Free 与 Pro 双列深灰套餐卡片坐镇黑底上部，下方纯白区域展开细线分隔的电商与会员能力对比长表。",
          noteEn: "Free vs. Pro dark plan cards flowing into a structured white comparison matrix covering merch, memberships, and domains.",
          bounds: {
            desktop: { topPct: 0.82, heightPct: 68.18 },
            mobile: { topPct: 0.7, heightPct: 71.3 }
          }
        },
        {
          index: "03",
          nameZh: "计费常见问题手风琴区",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "居中问答表",
          layoutEn: "Accordion FAQ",
          noteZh: "清爽白底细线分隔折叠列表，明确解答手续费、物流分成与套餐升级规则。",
          noteEn: "Hairline-separated expandable questions addressing transaction fees, fulfillment, and tier upgrades.",
          bounds: {
            desktop: { topPct: 69, heightPct: 14 },
            mobile: { topPct: 72, heightPct: 12 }
          }
        },
        {
          index: "04",
          nameZh: "绯红转化幕与纯黑页脚",
          nameEn: "Crimson Banner & Dark Footer",
          layoutZh: "渐变加页脚",
          layoutEn: "Banner + Footer",
          noteZh: "完整沿用绯红渐变收尾横幅及纯黑多列导航页脚。",
          noteEn: "Consistent full-bleed crimson CTA strip anchored above the compact dark footer.",
          bounds: {
            desktop: { topPct: 83, heightPct: 17 },
            mobile: { topPct: 84, heightPct: 16 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "fourthwall-sec-01",
      index: "01",
      nameZh: "纯黑顶栏与创作者主视觉首屏",
      nameEn: "Obsidian Nav & Creator Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/fourthwall/sections/01-div.webp",
      noteZh: "纯黑背景衬托 57.6px 紧凑 Saans 大字主标、创作者实景切片与利落白底行动按钮。",
      noteEn: "Stark #0A0A0A hero uniting tight 57.6px typography with dynamic creator photography."
    },
    {
      id: "fourthwall-sec-02",
      index: "02",
      nameZh: "周边商品设计器标题带",
      nameEn: "Product Design Studio Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 4986px)",
      img: "/catalog/fourthwall/sections/02-header.webp",
      noteZh: "纯白底板对称陈列原创服饰印花样机卡片，清晰传达零门槛定制生产力。",
      noteEn: "Clean white studio row showcasing custom apparel mockups and intuitive design controls."
    },
    {
      id: "fourthwall-sec-03",
      index: "03",
      nameZh: "绯红渐变底部转化横幅",
      nameEn: "Crimson Conversion CTA Strip",
      selector: "<section>",
      bbox: "1440 × 513px (y: 12836px)",
      img: "/catalog/fourthwall/sections/03-section.webp",
      noteZh: "高辨识度绯红渐变底幕居中落字，在全站黑白克制基调中形成强烈收尾爆点。",
      noteEn: "Signature crimson-magenta gradient band providing a bold closing contrast against monochrome UI."
    },
    {
      id: "fourthwall-sec-04",
      index: "04",
      nameZh: "紧凑纯黑站点地图页脚",
      nameEn: "Compact Dark Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 362px (y: 13349px)",
      img: "/catalog/fourthwall/sections/04-footer.webp",
      noteZh: "362px 精炼黑底栏整洁排列品牌目录、移动端下载入口与基础合规链接。",
      noteEn: "Compact 362px #0A0A0A footer housing structured sitemap columns and utility links."
    },
    {
      id: "fourthwall-sec-05",
      index: "05",
      nameZh: "底部大号字标装饰收尾带",
      nameEn: "Oversized Brand Wordmark Band",
      selector: "<section>",
      bbox: "1440 × 456px (y: 13711px)",
      img: "/catalog/fourthwall/sections/05-section.webp",
      noteZh: "纯黑底栏延展铺设满幅极简品牌大字标，强化现代独立站平台识别度。",
      noteEn: "Edge-to-edge monochrome wordmark seal completing the dark architectural page base."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白商品画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "73.2%"
    },
    {
      roleZh: "深曜石黑首屏页脚",
      roleEn: "Obsidian Hero & Footer",
      cssVar: "--brand-obsidian",
      hex: "#0A0A0A",
      share: "26.8%"
    },
    {
      roleZh: "样机浅灰背景槽",
      roleEn: "Studio Mockup Surface",
      cssVar: "--brand-surface",
      hex: "#F5F5F5",
      share: "6.4%"
    },
    {
      roleZh: "分割浅雾灰细线",
      roleEn: "Hairline Divider Gray",
      cssVar: "--brand-border",
      hex: "#DFDFDF",
      share: "1.2%"
    },
    {
      roleZh: "次级中性说明灰",
      roleEn: "Muted Neutral Copy",
      cssVar: "--brand-muted",
      hex: "#575757",
      share: "0.8%"
    },
    {
      roleZh: "收尾绯红渐变焦点",
      roleEn: "Signature Crimson Accent",
      cssVar: "--brand-accent",
      hex: "#B81D4D",
      share: "3.1%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Saans",
      freeAlternative: "Plus Jakarta Sans",
      size: "57.6px",
      weight: "420",
      lineHeight: "60.48px (1.05)",
      tracking: "-1.152px (-0.02em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 57.6px; font-weight: 500; line-height: 1.05; letter-spacing: -0.02em; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Saans",
      freeAlternative: "Plus Jakarta Sans",
      size: "43.2px",
      weight: "435",
      lineHeight: "48.38px (1.12)",
      tracking: "-0.432px (-0.01em)",
      cssSnippet: 'font-family: "Plus Jakarta Sans", system-ui, sans-serif; font-size: 43.2px; font-weight: 500; line-height: 1.12; letter-spacing: -0.01em; color: #0A0A0A;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Suisse Intl",
      freeAlternative: "Inter",
      size: "17px",
      weight: "400",
      lineHeight: "24.65px (1.45)",
      tracking: "0px",
      cssSnippet: 'font-family: "Inter", system-ui, sans-serif; font-size: 17px; font-weight: 400; line-height: 1.45; color: #575757;'
    },
    {
      level: "Eyebrow Label",
      detectedFamily: "Suisse Intl",
      freeAlternative: "IBM Plex Mono",
      size: "12px",
      weight: "400",
      lineHeight: "19.8px (1.65)",
      tracking: "1.8px",
      cssSnippet: 'font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯白底高反差胶囊按钮（Start selling）",
      targetEn: "High-Contrast Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "none",
      extra: "height: 44px · padding: 0 22px",
      cssSnippet: "height: 44px; padding: 0 22px; border-radius: 9999px; background: #FFFFFF; color: #0A0A0A; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "无边框方形商品样机卡",
      targetEn: "Borderless Apparel Mockup Well",
      radius: "12px",
      border: "none",
      shadow: "none",
      extra: "background: #F5F5F5 · aspect: 1 / 1",
      cssSnippet: "background: #F5F5F5; border-radius: 12px; overflow: hidden;"
    },
    {
      targetZh: "透明悬浮顶部导航栏",
      targetEn: "Borderless Overlay Global Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 64px · background: transparent",
      cssSnippet: "height: 64px; background: transparent; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "暗底纯白启动主按钮（Start selling）",
      targetEn: "Inverse White Hero Pill CTA",
      restBg: "#FFFFFF",
      restBorder: "#FFFFFF",
      restColor: "#0A0A0A",
      hoverBg: "#EAEAEA",
      hoverBorder: "#EAEAEA",
      hoverColor: "#0A0A0A",
      transition: "180ms ease",
      cssSnippet: ".fw-cta-light { background: #FFFFFF; color: #0A0A0A; border-radius: 9999px; transition: background-color 180ms ease; }\n.fw-cta-light:hover { background: #EAEAEA; }"
    },
    {
      targetZh: "白底深黑功能行动按钮",
      targetEn: "Solid Dark Secondary CTA",
      restBg: "#0A0A0A",
      restBorder: "#0A0A0A",
      restColor: "#FFFFFF",
      hoverBg: "#B81D4D",
      hoverBorder: "#B81D4D",
      hoverColor: "#FFFFFF",
      transition: "200ms ease",
      cssSnippet: ".fw-cta-dark { background: #0A0A0A; color: #FFFFFF; border-radius: 9999px; transition: background-color 200ms ease; }\n.fw-cta-dark:hover { background: #B81D4D; }"
    }
  ]
};
