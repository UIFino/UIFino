import type { CatalogScrapedData } from "@/core/design-md";

export const stanStoreScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1240px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.stan.store/",
      desktopImg: "/catalog/stan-store/pages/home-desktop.jpg",
      mobileImg: "/catalog/stan-store/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "电光靛蓝首屏与商店样机",
          nameEn: "Indigo Hero & Store Mockup",
          layoutZh: "左右分栏",
          layoutEn: "2-Col Split",
          noteZh: "饱和电光靛蓝底色（#6355FF）衬托 72px 白字粗体主标题、薄荷绿胶囊按钮与倾斜移动商店预览。",
          noteEn: "Saturated indigo hero (#6355FF) framing 72px extra-bold white display type, mint-green pill CTA, and tilted store mockup.",
          bounds: {
            desktop: { topPct: 0, heightPct: 10.2 },
            mobile: { topPct: 0, heightPct: 11.4 }
          }
        },
        {
          index: "02",
          nameZh: "头部创作者横排展柜",
          nameEn: "Featured Creators Showcase",
          layoutZh: "居中四卡",
          layoutEn: "4-Card Row",
          noteZh: "纯白底板上展示真实创作者手机商店截图卡片与社交数据背书。",
          noteEn: "Clean white band displaying real creator mobile storefront cards alongside social reach highlights.",
          bounds: {
            desktop: { topPct: 10.2, heightPct: 12.3 },
            mobile: { topPct: 11.4, heightPct: 11.2 }
          }
        },
        {
          index: "03",
          nameZh: "瀑布流真实创作者口碑",
          nameEn: "Creator Testimonials Masonry",
          layoutZh: "多列瀑布",
          layoutEn: "Masonry Grid",
          noteZh: "错落排布的人像与收益截图卡片建立直观变现信任感。",
          noteEn: "Staggered photo and earnings testimonial cards establishing immediate creator proof.",
          bounds: {
            desktop: { topPct: 22.5, heightPct: 17.7 },
            mobile: { topPct: 22.6, heightPct: 17.8 }
          }
        },
        {
          index: "04",
          nameZh: "AI 教练与零手续费卖点",
          nameEn: "AI Coach & Zero-Fee Highlights",
          layoutZh: "左右图文",
          layoutEn: "Split + Badge",
          noteZh: "展示内置 Stanley AI 助手界面与高对比 0% 交易抽成醒目徽章。",
          noteEn: "Pairs the Stanley AI creator coach interface with a bold 0% transaction fee badge.",
          bounds: {
            desktop: { topPct: 40.2, heightPct: 24.9 },
            mobile: { topPct: 40.4, heightPct: 23.6 }
          }
        },
        {
          index: "05",
          nameZh: "精简替代对比与集成区",
          nameEn: "Comparison Table & Integrations",
          layoutZh: "对比加集成",
          layoutEn: "Table + Logos",
          noteZh: "用单表对比替换多款工具后的月费节省，并展示无代码与一键结账流程。",
          noteEn: "Clean cost-savings comparison matrix followed by no-code, 1-tap checkout, and app integration callouts.",
          bounds: {
            desktop: { topPct: 65.1, heightPct: 25.3 },
            mobile: { topPct: 64, heightPct: 25.8 }
          }
        },
        {
          index: "06",
          nameZh: "试用转化带与深蓝页脚",
          nameEn: "Trial CTA & Compact Footer",
          layoutZh: "居中加页脚",
          layoutEn: "CTA + Footer",
          noteZh: "14 天免费试用深靛按钮下方收束社交图标、法律条文与简洁品牌标志。",
          noteEn: "Deep-indigo 14-day trial CTA anchored above a clean light sitemap footer and social links.",
          bounds: {
            desktop: { topPct: 90.4, heightPct: 9.6 },
            mobile: { topPct: 89.8, heightPct: 10.2 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "stan-store-sec-01",
      index: "01",
      nameZh: "电光靛蓝首屏与商店样机",
      nameEn: "Indigo Hero Showcase",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/stan-store/sections/01-hero.webp",
      noteZh: "高饱和电光靛蓝（#6355FF）首屏配薄荷绿强调词与居中移动端商店样机。",
      noteEn: "Electric indigo (#6355FF) hero stage pairing neon-mint accents with a centered mobile storefront mockup."
    },
    {
      id: "stan-store-sec-02",
      index: "02",
      nameZh: "头部创作者移动商店墙",
      nameEn: "Featured Creators Row",
      selector: "<section>",
      bbox: "1440 × 880px (y: 920px)",
      img: "/catalog/stan-store/sections/02-creators.webp",
      noteZh: "横向展示头部创作者真实店铺手机屏，用视觉结果直接证明产品上手门槛低。",
      noteEn: "Horizontal showcase of real creator mobile stores delivering instant visual proof and aspiration."
    },
    {
      id: "stan-store-sec-03",
      index: "03",
      nameZh: "真实收益瀑布流评价",
      nameEn: "Creator Proof Masonry",
      selector: "<section>",
      bbox: "1440 × 1690px (y: 1980px)",
      img: "/catalog/stan-store/sections/03-testimonials.webp",
      noteZh: "多列瀑布流排布创作者真实营收截图与视频评价，强力驱动注册转化。",
      noteEn: "Dense multi-column masonry wall of verified creator revenue proofs and video testimonials."
    },
    {
      id: "stan-store-sec-04",
      index: "04",
      nameZh: "内置 AI 教练功能演示",
      nameEn: "Stanley AI Coach Block",
      selector: "<section>",
      bbox: "1440 × 890px (y: 3670px)",
      img: "/catalog/stan-store/sections/04-ai-coach.webp",
      noteZh: "以清晰对话框和引导卡片呈现 Stanley AI 增长助手的选题与文案能力。",
      noteEn: "Conversational feature stage demonstrating Stanley AI coaching for creator offers and growth copy."
    },
    {
      id: "stan-store-sec-05",
      index: "05",
      nameZh: "替代工具费用对比表",
      nameEn: "Tool Savings Matrix",
      selector: "<section>",
      bbox: "1440 × 1010px (y: 5940px)",
      img: "/catalog/stan-store/sections/05-comparison.webp",
      noteZh: "将多款单点 SaaS 订阅费用汇总对比零抽成一体化方案，强化性价比心智。",
      noteEn: "Clear consolidation matrix contrasting fragmented SaaS bills against an all-in-one zero-fee storefront."
    },
    {
      id: "stan-store-sec-06",
      index: "06",
      nameZh: "试用转化带与站点页脚",
      nameEn: "Trial Banner & Footer",
      selector: "<footer>",
      bbox: "1440 × 490px (y: 8630px)",
      img: "/catalog/stan-store/sections/06-footer.webp",
      noteZh: "收尾行动召唤承接简洁多栏导航与版权信息，风格明快统一。",
      noteEn: "Bright closing trial CTA flowing cleanly into a concise multi-column sitemap and legal footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白主体内容画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "64.8%"
    },
    {
      roleZh: "电光靛蓝首屏背景",
      roleEn: "Indigo Hero Surface",
      cssVar: "--brand-indigo",
      hex: "#6355FF",
      share: "15.7%"
    },
    {
      roleZh: "浅紫灰口碑衬底",
      roleEn: "Soft Lavender Band",
      cssVar: "--brand-elevated",
      hex: "#EEEEF9",
      share: "10.7%"
    },
    {
      roleZh: "暖柔浅灰卡片底板",
      roleEn: "Soft Surface Neutral",
      cssVar: "--brand-surface",
      hex: "#F8F7FA",
      share: "5.7%"
    },
    {
      roleZh: "深海军蓝主标题墨色",
      roleEn: "Deep Navy Heading Ink",
      cssVar: "--brand-ink",
      hex: "#131F60",
      share: "2.6%"
    },
    {
      roleZh: "薄荷绿首屏行动色",
      roleEn: "Mint Pill CTA Accent",
      cssVar: "--brand-mint",
      hex: "#30FFB4",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "72px",
      weight: "800",
      lineHeight: "75.6px (1.05)",
      tracking: "-1.5px (-0.02em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 72px; font-weight: 800; line-height: 1.05; letter-spacing: -0.02em; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "24px",
      weight: "800",
      lineHeight: "28.8px (1.20)",
      tracking: "normal",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 24px; font-weight: 800; line-height: 1.2; color: #131F60;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Plus Jakarta Sans",
      freeAlternative: "Plus Jakarta Sans",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "0.05px",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #212529;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "薄荷绿首屏胶囊按钮",
      targetEn: "Mint Hero Pill Button",
      radius: "9999px",
      border: "0px none",
      shadow: "none",
      extra: "height: 48px · padding: 0 28px",
      cssSnippet: "height: 48px; padding: 0 28px; border-radius: 9999px; background: #30FFB4; color: #131F60; font-weight: 700;"
    },
    {
      targetZh: "创作者商店样机与口碑卡",
      targetEn: "Creator Proof & Store Card",
      radius: "20px",
      border: "1px solid #E1E2EA",
      shadow: "none",
      extra: "background: #FFFFFF",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E1E2EA; border-radius: 20px; padding: 24px;"
    },
    {
      targetZh: "深靛蓝试用对比表按钮",
      targetEn: "Deep Navy Comparison CTA",
      radius: "12px",
      border: "0px none",
      shadow: "none",
      extra: "background: #131F60 · color: #FFFFFF",
      cssSnippet: "background: #131F60; color: #FFFFFF; border-radius: 12px; padding: 14px 28px; font-weight: 700;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "薄荷绿首屏行动按钮",
      targetEn: "Mint Hero Pill CTA",
      restBg: "#30FFB4",
      restBorder: "#30FFB4",
      restColor: "#131F60",
      hoverBg: "#5EFFC4",
      hoverBorder: "#5EFFC4",
      hoverColor: "#131F60",
      transition: "150ms ease",
      cssSnippet: ".stan-mint-cta { background: #30FFB4; color: #131F60; border-radius: 9999px; transition: background-color 150ms ease; }\n.stan-mint-cta:hover { background: #5EFFC4; }"
    },
    {
      targetZh: "深海军蓝底部试用按钮",
      targetEn: "Navy Trial CTA Button",
      restBg: "#131F60",
      restBorder: "#131F60",
      restColor: "#FFFFFF",
      hoverBg: "#1E2F8C",
      hoverBorder: "#1E2F8C",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".stan-navy-cta { background: #131F60; color: #FFFFFF; border-radius: 12px; transition: background-color 150ms ease; }\n.stan-navy-cta:hover { background: #1E2F8C; }"
    }
  ]
};
