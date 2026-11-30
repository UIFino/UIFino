import type { CatalogScrapedData } from "@/core/design-md";

export const prismaScrapedData: CatalogScrapedData = {
  capturedAt: "2026-11-30",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.prisma.io/",
      desktopImg: "/catalog/prisma/pages/home-desktop.jpg",
      mobileImg: "/catalog/prisma/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "深彩斜纹活动条与质感纸白顶栏",
          nameEn: "Prismatic Event Strip & Textured White Header",
          layoutZh: "47px 暗彩通告条 + 极净白顶栏 + 黑胶囊主按钮",
          layoutEn: "47px Dark Promo Bar + Crisp Header + Black Pill CTA",
          noteZh: "顶部 47px 暗彩通告带发布 Builder's Day，下方纸感纹理白顶栏左侧置青黄粉三色菱镜标，右侧配 #151515 纯黑全胶囊 Get Started 按钮。",
          noteEn: "47px dark prismatic event bar over a subtle textured white header with the cyan-yellow-coral Prisma mark and a #151515 full-pill Get Started CTA.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 0.97
            },
            mobile: {
              topPct: 0,
              heightPct: 0.87
            }
          }
        },
        {
          index: "02",
          nameZh: "水彩纸感棱镜微光首屏与控制台实景",
          nameEn: "Paper-Grain Prismatic Hero & Console Preview",
          layoutZh: "居中 62px Sora 主标 + 三色对勾卖点 + 双胶囊按钮 + 浏览器实景",
          layoutEn: "Centered 62px Sora Hero + Tri-Color Checks + Pill CTAs + Console",
          noteZh: "微妙水彩纸肌理白底中央浮现柔和青黄粉光晕，62px Sora 500 居中主标配纯黑发光阴影胶囊按钮与斜切三色彩带，下方嵌入 console.prisma.io 明亮界面实景。",
          noteEn: "Fine paper-textured #FFFFFF canvas with soft cyan-yellow-rose mist behind a 62px Sora 500 headline, black pill CTA, diagonal tri-color ribbon, and live console.prisma.io window.",
          bounds: {
            desktop: {
              topPct: 0.97,
              heightPct: 15.5
            },
            mobile: {
              topPct: 0.87,
              heightPct: 17.13
            }
          }
        },
        {
          index: "03",
          nameZh: "面向编码智能体的 TypeScript 全栈底座段",
          nameEn: "Agent-Ready TypeScript Full-Stack Platform",
          layoutZh: "48px Sora 章节标 + 多色柔和粉彩特性卡",
          layoutEn: "48px Sora Heading + Pastel-Tinted Stack Cards",
          noteZh: "结合 #DCFDFF 冰青、#FCEDC2 暖黄与 #FFDFDF 浅粉柔和色块拆解类型安全 ORM、托管 Postgres 与应用托管协同体验。",
          noteEn: "Uses soft #DCFDFF cyan, #FCEDC2 butter, and #FFDFDF rose tints to present Prisma ORM, managed Postgres, and instant hosting.",
          bounds: {
            desktop: {
              topPct: 16.47,
              heightPct: 29.98
            },
            mobile: {
              topPct: 18,
              heightPct: 29
            }
          }
        },
        {
          index: "04",
          nameZh: "一体化 TypeScript 开发栈深度集成展示",
          nameEn: "Integrated TypeScript Stack Deep Dive",
          layoutZh: "双窗代码对照 + 模式迁移实时预览",
          layoutEn: "Split Code Demos + Schema Migration Previews",
          noteZh: "以清晰类型自动补全、实时 schema 校验与 CLI 工作流展现 50 万开发者信赖的工程手感。",
          noteEn: "Demonstrates type-safe autocomplete, schema validation, and CLI workflows trusted by 500,000+ developers.",
          bounds: {
            desktop: {
              topPct: 46.45,
              heightPct: 32.81
            },
            mobile: {
              topPct: 47,
              heightPct: 32
            }
          }
        },
        {
          index: "05",
          nameZh: "弹性定价引导、社区背书与页脚",
          nameEn: "Scalable Pricing Intro, Proof & Footer",
          layoutZh: "定价预览卡 + 转化横幅 + 多栏浅色页脚",
          layoutEn: "Pricing Preview + Closing CTA + Light Footer",
          noteZh: "突出开源 ORM 永久免费与云端弹性计费，底部收束文档、社区与企业支持索引。",
          noteEn: "Highlights free open-source ORM alongside elastic cloud pricing above the structured light footer.",
          bounds: {
            desktop: {
              topPct: 79.26,
              heightPct: 20.74
            },
            mobile: {
              topPct: 79,
              heightPct: 21
            }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.prisma.io/pricing",
      desktopImg: "/catalog/prisma/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/prisma/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "按量可控定价首屏与免费/成长档位卡",
          nameEn: "Usage-Controlled Pricing Hero & Tier Cards",
          layoutZh: "纸感白顶栏 + 多档报价卡 + 预算上限说明",
          layoutEn: "Paper Header + Tier Cards + Spend Cap Callout",
          noteZh: "强调按真实用量计费与预算硬上限保护，清晰划分 Free、Starter、Pro 与 Business 档位。",
          noteEn: "Emphasizes pay-for-what-you-use billing and spend caps across Free, Starter, Pro, and Business tiers.",
          bounds: {
            desktop: {
              topPct: 0,
              heightPct: 34.86
            },
            mobile: {
              topPct: 0,
              heightPct: 36
            }
          }
        },
        {
          index: "02",
          nameZh: "规模对比矩阵、问答与全局页脚",
          nameEn: "Scale Comparison Matrix, FAQ & Footer",
          layoutZh: "全量规格对照表 + 常见问答 + 页脚",
          layoutEn: "Feature Matrix + FAQ + Footer",
          noteZh: "覆盖连接池、全球缓存加速、专属集群、团队证言与计费问答。",
          noteEn: "Covers connection pooling, global caching, enterprise security, team testimonials, and FAQs.",
          bounds: {
            desktop: {
              topPct: 34.86,
              heightPct: 65.14
            },
            mobile: {
              topPct: 36,
              heightPct: 64
            }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "prisma-sec-01",
      index: "01",
      nameZh: "纸感纹理首屏、棱镜彩带与控制台实景",
      nameEn: "Paper-Grain Hero, Prismatic Ribbon & Console UI",
      selector: "<section>",
      bbox: "1440 × 820px (y: 0px)",
      img: "/catalog/prisma/sections/hero.jpg",
      noteZh: "微颗粒纸白画布以青（#01D7E4）、黄、粉三色极轻光晕与右下角斜切棱镜彩带点睛，62px Sora 500 居中标题下配黑胶囊按钮与清晰产品窗。",
      noteEn: "Paper-textured white hero lit by subtle cyan-yellow-rose mist, 62px Sora 500 display type, black pill CTA, diagonal prism stripes, and console UI."
    },
    {
      id: "prisma-sec-02",
      index: "02",
      nameZh: "智能体原生 TypeScript 全栈模块区",
      nameEn: "Agent-Native TypeScript Stack Section",
      selector: "<section>",
      bbox: "1440 × 760px (y: 2028px)",
      img: "/catalog/prisma/sections/features.jpg",
      noteZh: "以柔和冰青 #DCFDFF、浅粉 #FFDFDF 与奶油黄 #FCEDC2 区分 ORM、托管库与部署能力模块。",
      noteEn: "Color-codes ORM, managed Postgres, and app hosting capabilities with soft #DCFDFF, #FFDFDF, and #FCEDC2 pastel accents."
    },
    {
      id: "prisma-sec-03",
      index: "03",
      nameZh: "一体化代码类型安全与迁移演示区",
      nameEn: "Integrated Type-Safety & Migration Showcase",
      selector: "<section>",
      bbox: "1440 × 760px (y: 4368px)",
      img: "/catalog/prisma/sections/showcase.jpg",
      noteZh: "清晰呈现 schema 定义到 TypeScript 客户端生成的端到端开发体验。",
      noteEn: "Showcases end-to-end schema authoring and auto-generated TypeScript client ergonomics."
    },
    {
      id: "prisma-sec-04",
      index: "04",
      nameZh: "弹性定价转化与开发者社区页脚",
      nameEn: "Scalable Pricing CTA & Developer Footer",
      selector: "<footer>",
      bbox: "1440 × 660px (y: 7140px)",
      img: "/catalog/prisma/sections/footer.jpg",
      noteZh: "收束全站产品线、ORM 文档、社区与企业合规资源。",
      noteEn: "Concludes with product suite links, ORM documentation, community channels, and enterprise resources."
    }
  ],
  measuredColors: [
    {
      roleZh: "纸感微纹理纯白画布",
      roleEn: "Paper-Grain White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "58.0%"
    },
    {
      roleZh: "纯墨黑胶囊主按钮",
      roleEn: "Obsidian Black Pill CTA",
      cssVar: "--brand-ink",
      hex: "#151515",
      share: "11.4%"
    },
    {
      roleZh: "棱镜亮青品牌焦点色",
      roleEn: "Prismatic Cyan Accent",
      cssVar: "--brand-accent",
      hex: "#01D7E4",
      share: "7.8%"
    },
    {
      roleZh: "冰青柔和卡片底色",
      roleEn: "Ice Cyan Soft Surface",
      cssVar: "--brand-cyan-tint",
      hex: "#DCFDFF",
      share: "6.5%"
    },
    {
      roleZh: "珊瑚粉彩柔和点缀",
      roleEn: "Soft Coral Pastel Tint",
      cssVar: "--brand-rose-tint",
      hex: "#FFDFDF",
      share: "5.2%"
    },
    {
      roleZh: "奶油黄彩带柔和底",
      roleEn: "Warm Butter Pastel Tint",
      cssVar: "--brand-butter-tint",
      hex: "#FCEDC2",
      share: "4.8%"
    },
    {
      roleZh: "炭灰高可读正文墨",
      roleEn: "Charcoal Body Ink",
      cssVar: "--brand-body",
      hex: "#3A3B3C",
      share: "3.7%"
    },
    {
      roleZh: "中灰次级说明文字",
      roleEn: "Neutral Muted Text",
      cssVar: "--brand-muted",
      hex: "#646567",
      share: "2.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Sora",
      freeAlternative: "Plus Jakarta Sans",
      size: "62px",
      weight: "500",
      lineHeight: "68px (1.10)",
      tracking: "-0.025em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", Sora, sans-serif; font-size: 62px; font-weight: 500; line-height: 1.1; color: #151515;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Sora",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "500",
      lineHeight: "54px (1.13)",
      tracking: "-0.02em",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", Sora, sans-serif; font-size: 48px; font-weight: 500; line-height: 1.13; color: #151515;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Inter",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "26px (1.62)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.62; color: #646567;"
    },
    {
      level: "Schema & TypeScript Code",
      detectedFamily: "JetBrains Mono",
      freeAlternative: "JetBrains Mono",
      size: "13px",
      weight: "400",
      lineHeight: "20px (1.54)",
      tracking: "normal",
      cssSnippet: "font-family: \"JetBrains Mono\", monospace; font-size: 13px; font-weight: 400; color: #151515;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "纯黑全胶囊主按钮（Get started free）",
      targetEn: "Obsidian Full-Pill Primary CTA",
      radius: "9999px",
      border: "none",
      shadow: "0 10px 26px rgba(255, 194, 196, 0.45)",
      extra: "background: #151515 · color: #FFFFFF · soft warm halo",
      cssSnippet: "padding: 12px 26px; border-radius: 9999px; background: #151515; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "白底细灰框次级胶囊键（See pricing）",
      targetEn: "White Outlined Pill Secondary CTA",
      radius: "9999px",
      border: "1px solid #D4D5D8",
      shadow: "none",
      extra: "background: #FFFFFF · color: #151515",
      cssSnippet: "padding: 12px 26px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #D4D5D8; color: #151515;"
    },
    {
      targetZh: "浅色微阴影浏览器控制台实景窗",
      targetEn: "Light Console Preview Browser Frame",
      radius: "16px",
      border: "1px solid #E6E7EA",
      shadow: "0 20px 60px rgba(0, 0, 0, 0.08)",
      extra: "background: #FFFFFF · pastel ambient edge glow",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E6E7EA; border-radius: 16px; box-shadow: 0 20px 60px rgba(0,0,0,0.08);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "纯黑全胶囊主行动键",
      targetEn: "Obsidian Full-Pill Primary CTA",
      restBg: "#151515",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#2E2F31",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "180ms ease",
      cssSnippet: ".pr-btn-primary { background: #151515; color: #FFFFFF; border-radius: 9999px; transition: background-color 180ms ease; }\n.pr-btn-primary:hover { background: #2E2F31; }"
    },
    {
      targetZh: "白底描边次级胶囊键",
      targetEn: "White Outlined Pill Secondary CTA",
      restBg: "#FFFFFF",
      restBorder: "#D4D5D8",
      restColor: "#151515",
      hoverBg: "#F9FAF5",
      hoverBorder: "#151515",
      hoverColor: "#000000",
      transition: "180ms ease",
      cssSnippet: ".pr-btn-ghost { background: #FFFFFF; border: 1px solid #D4D5D8; color: #151515; border-radius: 9999px; transition: all 180ms ease; }\n.pr-btn-ghost:hover { background: #F9FAF5; border-color: #151515; }"
    }
  ]
};
