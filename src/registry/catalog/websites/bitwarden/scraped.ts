import type { CatalogScrapedData } from "@/core/design-md";

export const bitwardenScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1376px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://bitwarden.com/",
      desktopImg: "/catalog/bitwarden/pages/home-desktop.jpg",
      mobileImg: "/catalog/bitwarden/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与主导航栏",
          nameEn: "Banner & Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "蓝底顶部公告横幅与白底单行导航合计高度 141px，左侧盾牌标与文字标，右侧提供全圆角主注册按钮。",
          noteEn: "Blue top announcement banner above a white navigation bar (141px combined) featuring the Bitwarden shield and pill CTAs.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.67 },
            mobile: { topPct: 0, heightPct: 1.02 }
          }
        },
        {
          index: "02",
          nameZh: "居中首屏蓝卡与信任数据条",
          nameEn: "Hero Vault Stage & Trust Stats",
          layoutZh: "居中加蓝卡",
          layoutEn: "Hero + Vault Card",
          noteZh: "全大写眉标配大号 Inter 标题与双胶囊按钮，正中展开 #175DDC 宝蓝圆角密码库界面卡及百万级口碑指标条。",
          noteEn: "Uppercase eyebrow and bold Inter headline above a rounded #175DDC royal-blue Vault stage and global user metric strip.",
          bounds: {
            desktop: { topPct: 1.67, heightPct: 19.83 },
            mobile: { topPct: 1.02, heightPct: 13.48 }
          }
        },
        {
          index: "03",
          nameZh: "双栏核心管理能力展示带",
          nameEn: "Streamlined Control Split",
          layoutZh: "左文右蓝图",
          layoutEn: "2-Col Split UI",
          noteZh: "左侧阐述从密码混乱到集中管控的价值，右侧嵌套蓝底圆角界面插图演示跨端自动填充与共享流程。",
          noteEn: "Two-column split pairing value copy on the left with a vibrant blue rounded UI preview illustrating vault control.",
          bounds: {
            desktop: { topPct: 21.5, heightPct: 8.0 },
            mobile: { topPct: 14.5, heightPct: 9.5 }
          }
        },
        {
          index: "04",
          nameZh: "企业与个人双场景四卡网格",
          nameEn: "Teams & Personal 2x2 Bento",
          layoutZh: "双栏图文格",
          layoutEn: "2x2 Photo Bento",
          noteZh: "以浅灰蓝圆角容器承载四张实景人像与深海蓝指标卡，兼顾企业安全策略管理与个人零门槛体验。",
          noteEn: "Four rounded bento tiles blending real team photography and #0C3276 deep-blue callouts for business and personal tiers.",
          bounds: {
            desktop: { topPct: 29.5, heightPct: 18.0 },
            mobile: { topPct: 24.0, heightPct: 17.0 }
          }
        },
        {
          index: "05",
          nameZh: "三列开源安全差异化卡片",
          nameEn: "3-Col Open-Source Advantages",
          layoutZh: "三列图文卡",
          layoutEn: "3-Col Feature Row",
          noteZh: "三列等宽摄影卡片突出开源透明审计、端到端零知识加密及跨平台生态兼容三大核心壁垒。",
          noteEn: "Three equal photographic cards emphasizing open-source transparency, end-to-end encryption, and cross-platform reach.",
          bounds: {
            desktop: { topPct: 47.5, heightPct: 9.0 },
            mobile: { topPct: 41.0, heightPct: 7.0 }
          }
        },
        {
          index: "06",
          nameZh: "宝蓝客户证言与深蓝徽标墙",
          nameEn: "Blue Testimonials & Logo Wall",
          layoutZh: "蓝底评语墙",
          layoutEn: "Blue Quote + Logos",
          noteZh: "先以三张 #175DDC 宝蓝圆角客户引语卡建立信任，下方无缝衔接 #0C3276 深海蓝客户标志矩阵带。",
          noteEn: "Three vivid #175DDC testimonial cards stacked directly above a #0C3276 deep-navy enterprise customer logo band.",
          bounds: {
            desktop: { topPct: 56.5, heightPct: 15.0 },
            mobile: { topPct: 48.0, heightPct: 17.0 }
          }
        },
        {
          index: "07",
          nameZh: "合规认证横条与三档套餐卡",
          nameEn: "Compliance Strip & 3-Tier Plans",
          layoutZh: "徽标加三档",
          layoutEn: "Badges + 3 Tiers",
          noteZh: "深蓝圆角条居中陈列 SOC 2、ISO 27001、GDPR 与 HIPAA 认证圆标，紧接 Teams / Enterprise / Custom 三档价格卡。",
          noteEn: "Rounded blue compliance badge banner followed by a crisp three-column pricing section highlighting Business tiers.",
          bounds: {
            desktop: { topPct: 71.5, heightPct: 18.32 },
            mobile: { topPct: 65.0, heightPct: 12.25 }
          }
        },
        {
          index: "08",
          nameZh: "浅灰蓝多栏页脚与订阅条",
          nameEn: "Light Multi-Column Footer",
          layoutZh: "浅底五列格",
          layoutEn: "Light 5-Col Footer",
          noteZh: "回归 #F3F6F9 浅灰蓝画布，顶部放置邮件订阅与品牌标识，下方按五列链接目录规整排列开源与法务资源。",
          noteEn: "Clean #F3F6F9 footer anchored by a newsletter signup bar and five structured columns of product and security links.",
          bounds: {
            desktop: { topPct: 89.82, heightPct: 10.18 },
            mobile: { topPct: 77.25, heightPct: 22.75 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing/",
      url: "https://bitwarden.com/pricing/",
      desktopImg: "/catalog/bitwarden/pages/pricing-desktop.webp",
      mobileImg: "/catalog/bitwarden/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与主导航栏",
          nameEn: "Banner & Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "跨页保持统一的蓝色公告条与纯白导航结构，高度 141px，保障品牌与主注册按钮零跳变。",
          noteEn: "Consistent 141px blue announcement strip and white global navbar across pricing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 2.91 },
            mobile: { topPct: 0, heightPct: 1.43 }
          }
        },
        {
          index: "02",
          nameZh: "身份切换与深蓝双档方案卡",
          nameEn: "Toggle & Deep-Blue Plan Cards",
          layoutZh: "双列深蓝卡",
          layoutEn: "2-Col Navy Plans",
          noteZh: "顶部提供 Personal / Business 胶囊切换，下方以 #0C3276 深海蓝大圆角卡展示 Premium 与 Families 价格及免费入门条。",
          noteEn: "Personal/Business pill switcher above deep #0C3276 pricing cards ($1.65/$3.99) and a crisp free-starter card below.",
          bounds: {
            desktop: { topPct: 2.91, heightPct: 23.59 },
            mobile: { topPct: 1.43, heightPct: 24.07 }
          }
        },
        {
          index: "03",
          nameZh: "全档标配安全能力三列条",
          nameEn: "Core Features 3-Column Strip",
          layoutZh: "三列能力表",
          layoutEn: "3-Col Core List",
          noteZh: "白底居中以三列勾选清单概括每套 Bitwarden 账户自带的零知识加密、无限设备同步与通行密钥能力。",
          noteEn: "Centered three-column checklist summarizing zero-knowledge encryption, unlimited devices, and passkeys included on all plans.",
          bounds: {
            desktop: { topPct: 26.5, heightPct: 10.5 },
            mobile: { topPct: 25.5, heightPct: 9.5 }
          }
        },
        {
          index: "04",
          nameZh: "全量个人方案对账表与咨询条",
          nameEn: "Plan Matrix & Support Banner",
          layoutZh: "四列对账表",
          layoutEn: "4-Col Matrix",
          noteZh: "以浅灰横线与绿色对勾清晰对齐 Free / Premium / Families 全部安全与共享规格，底部附带售前支持入口。",
          noteEn: "Structured 4-column comparison table with crisp green checkmarks and a closing support callout band.",
          bounds: {
            desktop: { topPct: 37.0, heightPct: 45.27 },
            mobile: { topPct: 35.0, heightPct: 27.44 }
          }
        },
        {
          index: "05",
          nameZh: "浅灰蓝多栏页脚与订阅条",
          nameEn: "Light Multi-Column Footer",
          layoutZh: "浅底五列格",
          layoutEn: "Light 5-Col Footer",
          noteZh: "沿用首页统一的 #F3F6F9 浅灰蓝底板与五列站点地图，保持全站视觉闭环。",
          noteEn: "Standard #F3F6F9 five-column footer with newsletter signup anchoring the pricing experience.",
          bounds: {
            desktop: { topPct: 82.27, heightPct: 17.73 },
            mobile: { topPct: 62.44, heightPct: 37.56 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "bitwarden-sec-01",
      index: "01",
      nameZh: "公告横条与盾牌导航顶栏",
      nameEn: "Announcement Strip & Header",
      selector: "<header>",
      bbox: "1440 × 141px (y: 0px)",
      img: "/catalog/bitwarden/sections/01-header.webp",
      noteZh: "顶部宝蓝通告条搭配纯白导航栏（共 141px），左侧蓝色盾牌字标，右侧以实心宝蓝胶囊按钮引导开户。",
      noteEn: "141px combined royal-blue announcement banner and white header pairing the shield logo with full-pill primary CTAs."
    },
    {
      id: "bitwarden-sec-02",
      index: "02",
      nameZh: "居中大字首屏与宝蓝密码库舞台",
      nameEn: "Centered Hero & Blue Vault Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 141px)",
      img: "/catalog/bitwarden/sections/02-div.webp",
      noteZh: "大号粗体无衬线主标题下接高饱和 #175DDC 宝蓝圆角容器，完整呈现密码库、通行密钥与团队保险箱界面。",
      noteEn: "Bold centered headline above a vibrant #175DDC rounded stage previewing password vaults, passkeys, and secret sharing."
    },
    {
      id: "bitwarden-sec-03",
      index: "03",
      nameZh: "价格档位衔接与浅灰蓝页脚",
      nameEn: "Pricing Tail & Light Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 7592px)",
      img: "/catalog/bitwarden/sections/03-footer.webp",
      noteZh: "底部采用 #F3F6F9 柔和冰蓝灰画布，清爽排布邮件订阅栏、社区链接与五列产品合规导航。",
      noteEn: "Soft #F3F6F9 footer surface organizing newsletter opt-in, open-source community links, and five sitemap columns."
    }
  ],
  measuredColors: [
    {
      roleZh: "柔和冰灰蓝辅助面",
      roleEn: "Ice-Gray Surface",
      cssVar: "--brand-surface",
      hex: "#F3F6F9",
      share: "50.5%"
    },
    {
      roleZh: "纯净白主画布",
      roleEn: "Primary White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "23.4%"
    },
    {
      roleZh: "深海蓝反差块面",
      roleEn: "Deep Navy Contrast Block",
      cssVar: "--brand-navy",
      hex: "#0C3276",
      share: "16.7%"
    },
    {
      roleZh: "冷蓝灰细线边框",
      roleEn: "Cool Slate Hairline Border",
      cssVar: "--brand-border",
      hex: "#D8E2EB",
      share: "3.6%"
    },
    {
      roleZh: "品牌宝蓝主强调色",
      roleEn: "Bitwarden Royal Blue",
      cssVar: "--brand-accent",
      hex: "#175DDC",
      share: "3.5%"
    },
    {
      roleZh: "冰青色高光点缀",
      roleEn: "Ice Cyan Highlight",
      cssVar: "--brand-cyan",
      hex: "#A2F4FD",
      share: "1.3%"
    },
    {
      roleZh: "深墨蓝正文标题",
      roleEn: "Primary Ink",
      cssVar: "--brand-ink",
      hex: "#0A171F",
      share: "0.6%"
    },
    {
      roleZh: "辅助说明中灰字",
      roleEn: "Secondary Slate Copy",
      cssVar: "--brand-muted",
      hex: "#555D6B",
      share: "0.4%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "48px",
      weight: "600",
      lineHeight: "52px (1.10)",
      tracking: "-0.68px (-0.014em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 48px; font-weight: 600; line-height: 1.1; letter-spacing: -0.014em; color: #0A171F;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Inter Variable",
      freeAlternative: "Inter",
      size: "28px",
      weight: "500",
      lineHeight: "30.8px (1.10)",
      tracking: "-0.68px (-0.024em)",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 28px; font-weight: 500; line-height: 1.1; letter-spacing: -0.024em; color: #0A171F;"
    },
    {
      level: "Body Copy",
      detectedFamily: "DM Sans",
      freeAlternative: "DM Sans",
      size: "14px",
      weight: "400",
      lineHeight: "21px (1.50)",
      tracking: "-0.13px",
      cssSnippet: "font-family: \"DM Sans\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.5; letter-spacing: -0.13px; color: #555D6B;"
    },
    {
      level: "Eyebrow & Key Telemetry",
      detectedFamily: "Inter Variable",
      freeAlternative: "JetBrains Mono",
      size: "14px",
      weight: "500",
      lineHeight: "21px (1.50)",
      tracking: "0.06em",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 13px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: #175DDC;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "主行动胶囊按钮（Create Account）",
      targetEn: "Primary Pill CTA Button",
      radius: "9999px",
      border: "2px solid #175DDC",
      shadow: "none",
      extra: "height: 36px–44px · padding: 0 18px",
      cssSnippet: "height: 40px; padding: 0 18px; border-radius: 9999px; background: #175DDC; border: 2px solid #175DDC; color: #FFFFFF; font-weight: 500;"
    },
    {
      targetZh: "宝蓝首屏舞台与定价大卡",
      targetEn: "Blue Stage & Pricing Card",
      radius: "16px",
      border: "1px solid #D8E2EB",
      shadow: "0 12px 30px rgba(12, 50, 118, 0.08)",
      extra: "background: #0C3276 / #175DDC",
      cssSnippet: "background: #0C3276; border: 1px solid #D8E2EB; border-radius: 16px; box-shadow: 0 12px 30px rgba(12, 50, 118, 0.08);"
    },
    {
      targetZh: "公告条加主导航栏（141px）",
      targetEn: "Announcement & Header Stack",
      radius: "0px",
      border: "1px solid #D8E2EB",
      shadow: "none",
      extra: "height: 141px (banner 52px + nav 89px)",
      cssSnippet: "min-height: 89px; background: #FFFFFF; border-bottom: 1px solid #D8E2EB;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "宝蓝实心胶囊主按钮（Create Account）",
      targetEn: "Royal Blue Pill CTA",
      restBg: "#175DDC",
      restBorder: "#175DDC",
      restColor: "#FFFFFF",
      hoverBg: "#0C3276",
      hoverBorder: "#0C3276",
      hoverColor: "#FFFFFF",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".bw-btn-primary { background: #175DDC; border: 2px solid #175DDC; color: #FFFFFF; border-radius: 9999px; transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.bw-btn-primary:hover { background: #0C3276; border-color: #0C3276; }"
    },
    {
      targetZh: "白底蓝边次级胶囊按钮（View Pricing）",
      targetEn: "Outlined Blue Pill CTA",
      restBg: "#FFFFFF",
      restBorder: "#175DDC",
      restColor: "#175DDC",
      hoverBg: "#F3F6F9",
      hoverBorder: "#0C3276",
      hoverColor: "#0C3276",
      transition: "150ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".bw-btn-outline { background: #FFFFFF; border: 2px solid #175DDC; color: #175DDC; border-radius: 9999px; transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1); }\n.bw-btn-outline:hover { background: #F3F6F9; border-color: #0C3276; color: #0C3276; }"
    },
    {
      targetZh: "个人与企业定价模式切换胶囊",
      targetEn: "Audience Pricing Toggle",
      restBg: "#F3F6F9",
      restBorder: "#D8E2EB",
      restColor: "#0A171F",
      hoverBg: "#175DDC",
      hoverBorder: "#175DDC",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".bw-toggle-pill { background: #F3F6F9; border: 1px solid #D8E2EB; color: #0A171F; border-radius: 9999px; transition: all 150ms ease; }\n.bw-toggle-pill:hover { background: #175DDC; border-color: #175DDC; color: #FFFFFF; }"
    }
  ]
};
