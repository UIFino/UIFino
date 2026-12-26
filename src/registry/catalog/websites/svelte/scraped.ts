import type { CatalogScrapedData } from "@/core/design-md";

export const svelteScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://svelte.dev/",
      desktopImg: "/catalog/svelte/pages/home-desktop.webp",
      mobileImg: "/catalog/svelte/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "顶栏导航与搜索",
          nameEn: "Top Nav & Search",
          layoutZh: "单行轻量栏",
          layoutEn: "Topbar",
          noteZh: "紧凑白底顶栏承载 Svelte 橘色标志、Docs/Tutorial/Playground 入口与快捷键搜索。",
          noteEn: "Compact white header carrying the orange Svelte mark, docs navigation, and Ctrl+K search trigger.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.62 },
            mobile: { topPct: 0, heightPct: 1.89 }
          }
        },
        {
          index: "02",
          nameZh: "编辑风首屏与代码演示",
          nameEn: "Editorial Hero & Editor",
          layoutZh: "居中主视觉",
          layoutEn: "Editorial Hero",
          noteZh: "以 DM Serif Display 粗衬线标题搭配亮橘色 Svelte 标徽、词典式释义与嵌入式暗色代码编辑器。",
          noteEn: "Pairs a bold DM Serif Display headline and orange Svelte emblem with a dictionary callout and embedded dark code playground.",
          bounds: {
            desktop: { topPct: 1.62, heightPct: 26.38 },
            mobile: { topPct: 1.89, heightPct: 33.11 }
          }
        },
        {
          index: "03",
          nameZh: "企业背书与纪录片区",
          nameEn: "Adoption & Documentary",
          layoutZh: "居中图文带",
          layoutEn: "Logos + Video",
          noteZh: "单色灰阶展示知名使用企业徽标墙，下方衔接暗底《Svelte is Nice》纪录片视频封面。",
          noteEn: "Monochrome logo bar of adopting teams followed by the high-contrast Svelte documentary video banner.",
          bounds: {
            desktop: { topPct: 28, heightPct: 29 },
            mobile: { topPct: 35, heightPct: 25 }
          }
        },
        {
          index: "04",
          nameZh: "社区合影与贡献者墙",
          nameEn: "Community & Supporters",
          layoutZh: "宽幅图文墙",
          layoutEn: "Photo + Avatars",
          noteZh: "全幅呈现 Svelte Society 全球会议合影、赞助商鸣谢与密集圆形维护者头像矩阵。",
          noteEn: "Highlights Svelte Society global conference photography, sponsor credits, and a dense avatar matrix of contributors.",
          bounds: {
            desktop: { topPct: 57, heightPct: 43 },
            mobile: { topPct: 60, heightPct: 40 }
          }
        }
      ]
    },
    {
      id: "docs",
      titleZh: "技术文档",
      titleEn: "Docs",
      path: "/docs",
      url: "https://svelte.dev/docs",
      desktopImg: "/catalog/svelte/pages/docs-desktop.webp",
      mobileImg: "/catalog/svelte/pages/docs-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "文档顶栏与搜索",
          nameEn: "Docs Header & Search",
          layoutZh: "单行轻量栏",
          layoutEn: "Topbar",
          noteZh: "保持一致的白底轻量导航栏，桌面端配合左侧目录栏与快捷搜索入口。",
          noteEn: "Consistent minimal white header pairing sidebar directory triggers with instant search.",
          bounds: {
            desktop: { topPct: 0, heightPct: 4.0 },
            mobile: { topPct: 0, heightPct: 3.3 }
          }
        },
        {
          index: "02",
          nameZh: "文档分流引导列表",
          nameEn: "Documentation Directory",
          layoutZh: "双栏引导流",
          layoutEn: "Split Guide",
          noteZh: "左侧 Documentation 标题说明配右侧分步卡片入口，按初学者、Svelte 4 迁移、Playground 与 LLM 分流。",
          noteEn: "Left Documentation intro paired with clean bordered horizontal link rows routing newcomers, upgraders, and LLMs.",
          bounds: {
            desktop: { topPct: 4.0, heightPct: 96.0 },
            mobile: { topPct: 3.3, heightPct: 96.7 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "svelte-sec-01",
      index: "01",
      nameZh: "衬线首屏与嵌入式代码卡",
      nameEn: "Serif Hero & Code Card",
      selector: "<section>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/svelte/sections/01-div.webp",
      noteZh: "纯白纸感画布上以橘红 Svelte 标识、衬线大标与醒目暗色编辑器建立反差。",
      noteEn: "Stark white canvas balancing the flame-orange Svelte emblem, serif display type, and a crisp dark code editor."
    },
    {
      id: "svelte-sec-02",
      index: "02",
      nameZh: "词典释义与企业背书徽标",
      nameEn: "Definition & Brand Logos",
      selector: "<section>",
      bbox: "1440 × 840px (y: 840px)",
      img: "/catalog/svelte/sections/02-intro.webp",
      noteZh: "以 EB Garamond 文学化排版阐述编译器理念，并以低饱和灰阶 logo 带收束。",
      noteEn: "Literary EB Garamond copy explaining compiler-first reactivity above muted grayscale adopter logos."
    },
    {
      id: "svelte-sec-03",
      index: "03",
      nameZh: "纪录片横幅与社区合影",
      nameEn: "Documentary & Community",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1680px)",
      img: "/catalog/svelte/sections/03-community.webp",
      noteZh: "深色影片封面与温暖的线下会议群像打破传统开发工具冰冷感。",
      noteEn: "High-contrast documentary thumbnail and warm conference photography soften the developer-tool mood."
    },
    {
      id: "svelte-sec-04",
      index: "04",
      nameZh: "赞助支持与维护者头像墙",
      nameEn: "Sponsors & Contributors",
      selector: "<section>",
      bbox: "1440 × 932px (y: 2520px)",
      img: "/catalog/svelte/sections/04-sponsors.webp",
      noteZh: "紧密排布圆形开源贡献者头像与 MIT 许可声明，突出社区共创氛围。",
      noteEn: "Tight grid of circular open-source contributor avatars anchored by concise MIT license metadata."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯白纸感全局主画布",
      roleEn: "Crisp White Canvas",
      cssVar: "--bg-canvas",
      hex: "#FFFFFF",
      share: "100%"
    },
    {
      roleZh: "品牌赤橙高亮与链接",
      roleEn: "Svelte Flame Accent",
      cssVar: "--color-accent",
      hex: "#D43008",
      share: "8%"
    },
    {
      roleZh: "墨黑衬线大标题色",
      roleEn: "Editorial Ink Heading",
      cssVar: "--text-heading",
      hex: "#141414",
      share: "6%"
    },
    {
      roleZh: "深炭正文阅读字色",
      roleEn: "Charcoal Prose Ink",
      cssVar: "--text-body",
      hex: "#262626",
      share: "14%"
    },
    {
      roleZh: "次要说明与快捷键灰",
      roleEn: "Muted Meta Gray",
      cssVar: "--text-muted",
      hex: "#666666",
      share: "4%"
    },
    {
      roleZh: "发丝分隔与卡片浅边",
      roleEn: "Hairline Rule Border",
      cssVar: "--border-rule",
      hex: "#F2F2F2",
      share: "3%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "DM Serif Display",
      freeAlternative: "Fraunces",
      size: "54px",
      weight: "500",
      lineHeight: "64.8px",
      tracking: "normal",
      cssSnippet: "font-family: \"Fraunces\", serif; font-size: 54px; font-weight: 500; line-height: 1.2;"
    },
    {
      level: "H2 Section",
      detectedFamily: "DM Serif Display",
      freeAlternative: "Fraunces",
      size: "54px",
      weight: "500",
      lineHeight: "64.8px",
      tracking: "normal",
      cssSnippet: "font-family: \"Fraunces\", serif; font-size: 54px; font-weight: 500; line-height: 1.2;"
    },
    {
      level: "Body Copy",
      detectedFamily: "EB Garamond",
      freeAlternative: "EB Garamond",
      size: "22px",
      weight: "400",
      lineHeight: "33px",
      tracking: "normal",
      cssSnippet: "font-family: \"EB Garamond\", serif; font-size: 22px; font-weight: 400; line-height: 1.5;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Fira Sans",
      freeAlternative: "Inter",
      size: "12px",
      weight: "400",
      lineHeight: "20.4px",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", sans-serif; font-size: 12px; font-weight: 400; line-height: 1.7;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "代码演示暗色卡片",
      targetEn: "Embedded Code Panel",
      radius: "8px",
      border: "1px solid #262626",
      shadow: "0 12px 32px rgba(20, 20, 20, 0.14)",
      cssSnippet: "border-radius: 8px; background: #141414; border: 1px solid #262626;"
    },
    {
      targetZh: "文档分流引导行",
      targetEn: "Docs Directory Row",
      radius: "0px",
      border: "1px solid #F2F2F2",
      shadow: "none",
      cssSnippet: "border-bottom: 1px solid #F2F2F2; padding: 20px 0; background: transparent;"
    },
    {
      targetZh: "顶部快捷搜索框",
      targetEn: "Header Search Pill",
      radius: "4px",
      border: "1px solid #E5E5E5",
      shadow: "none",
      cssSnippet: "border-radius: 4px; border: 1px solid #E5E5E5; padding: 4px 10px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "文档赤橙文本链接",
      targetEn: "Inline Accent Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#D43008",
      hoverBg: "transparent",
      hoverBorder: "1px solid #D43008",
      hoverColor: "#B02504",
      transition: "color 150ms ease",
      cssSnippet: "a { color: #D43008; } a:hover { text-decoration: underline; color: #B02504; }"
    },
    {
      targetZh: "首页橘底行动按钮",
      targetEn: "Primary Get Started CTA",
      restBg: "#D43008",
      restBorder: "none",
      restColor: "#FFFFFF",
      hoverBg: "#B82806",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "background-color 150ms ease",
      cssSnippet: ".cta { background: #D43008; color: #FFFFFF; } .cta:hover { background: #B82806; }"
    }
  ]
};
