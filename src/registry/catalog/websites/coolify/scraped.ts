import type { CatalogScrapedData } from "@/core/design-md";

export const coolifyScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1152px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://coolify.io/",
      desktopImg: "/catalog/coolify/pages/home-desktop.webp",
      mobileImg: "/catalog/coolify/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "吸顶毛玻璃极简顶栏",
          nameEn: "Sticky Blur Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 56px，24px 背景模糊叠加于 #0A0A0A 深黑底上，左侧方块紫标，右侧电紫 6px 微圆角 To Cloud 主按钮。",
          noteEn: "56px blur(24px) translucent bar over #0A0A0A with pixel-C mark and #6B16ED 6px-radius To Cloud CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.9 },
            mobile: { topPct: 0, heightPct: 0.48 }
          }
        },
        {
          index: "02",
          nameZh: "居中大字首屏与控制台实景",
          nameEn: "Centered Hero & Console Stage",
          layoutZh: "居中加控制台",
          layoutEn: "Hero + Console",
          noteZh: "60px Geist Sans 600 紧凑标题（-0.025em）配电紫与灰白双操作按钮，下方直接嵌入真实暗色自托管管理面板。",
          noteEn: "60px Geist Sans 600 headline (-0.025em) above dual CTAs and an authentic dark Coolify server dashboard preview.",
          bounds: {
            desktop: { topPct: 0.9, heightPct: 20.6 },
            mobile: { topPct: 0.48, heightPct: 12.02 }
          }
        },
        {
          index: "03",
          nameZh: "推送部署流与开源赞助商墙",
          nameEn: "Deploy Flow & Sponsor Wall",
          layoutZh: "流程加赞助墙",
          layoutEn: "Flow + Sponsors",
          noteZh: "分步演示 Git Push 自动化部署能力，下方以分级网格密集呈现 Hetzner、SerpApi 等社区开源赞助徽标。",
          noteEn: "Git-push deployment overview followed by tiered open-source sponsor strips (Hetzner, SerpApi, and community backers).",
          bounds: {
            desktop: { topPct: 21.5, heightPct: 37.0 },
            mobile: { topPct: 12.5, heightPct: 38.0 }
          }
        },
        {
          index: "04",
          nameZh: "全栈能力矩阵与开发者证言",
          nameEn: "Capability Grid & Testimonials",
          layoutZh: "能力格加证言",
          layoutEn: "Grid + Quotes",
          noteZh: "平铺多服务器管理、自动 SSL、数据库备份等特性卡片，紧接多列暗黑开发者社交证言流。",
          noteEn: "Dense feature cards covering multi-server orchestration, SSL, and backups leading into a masonry developer quote wall.",
          bounds: {
            desktop: { topPct: 58.5, heightPct: 34.65 },
            mobile: { topPct: 50.5, heightPct: 38.73 }
          }
        },
        {
          index: "05",
          nameZh: "极简暗黑多栏页脚",
          nameEn: "Minimal Dark Sitemap Footer",
          layoutZh: "四列暗色底",
          layoutEn: "4-Col Footer",
          noteZh: "高度 424px，纯黑底板配低对比灰字分栏罗列产品、资源与社区链接。",
          noteEn: "424px dark #0A0A0A footer with muted gray product, documentation, and community columns.",
          bounds: {
            desktop: { topPct: 93.15, heightPct: 6.85 },
            mobile: { topPct: 89.23, heightPct: 10.77 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://coolify.io/pricing",
      desktopImg: "/catalog/coolify/pages/pricing-desktop.webp",
      mobileImg: "/catalog/coolify/pages/pricing-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "吸顶毛玻璃极简顶栏",
          nameEn: "Sticky Blur Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "高度 56px，跨路由保持一致的暗色毛玻璃顶栏与电紫云端入口。",
          noteEn: "Consistent 56px backdrop-blur global bar across marketing routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.83 },
            mobile: { topPct: 0, heightPct: 1.18 }
          }
        },
        {
          index: "02",
          nameZh: "双档自托管与云托管定价卡",
          nameEn: "Self-Hosted vs Cloud Tier Cards",
          layoutZh: "双列细线卡",
          layoutEn: "2-Col Pricing",
          noteZh: "左侧 Free Forever 开源自托管卡与右侧 Coolify Cloud 托管卡双列对置，后者以 #6B16ED 实心按钮突出转化。",
          noteEn: "2-column comparison pairing Free Forever self-hosting with Coolify Cloud highlighted by a solid #6B16ED CTA.",
          bounds: {
            desktop: { topPct: 1.83, heightPct: 26.17 },
            mobile: { topPct: 1.18, heightPct: 29.82 }
          }
        },
        {
          index: "03",
          nameZh: "自托管与云服务特性对照表",
          nameEn: "Self-Hosted vs Cloud Matrix",
          layoutZh: "三列对照表",
          layoutEn: "3-Col Matrix",
          noteZh: "细线表格清晰拆解控制平面托管、更新运维与服务器计费差异。",
          noteEn: "Hairline feature table contrasting self-managed infrastructure against Coolify Cloud management.",
          bounds: {
            desktop: { topPct: 28.0, heightPct: 23.0 },
            mobile: { topPct: 31.0, heightPct: 17.5 }
          }
        },
        {
          index: "04",
          nameZh: "常见问题手风琴区",
          nameEn: "Pricing FAQ Accordion",
          layoutZh: "单列折叠表",
          layoutEn: "Single-Col FAQ",
          noteZh: "居中窄栏排布可折叠问答条目，采用 1px 微亮灰线分割无冗余卡片底色。",
          noteEn: "Centered narrow accordion FAQ separated strictly by subtle 1px horizontal rules.",
          bounds: {
            desktop: { topPct: 51.0, heightPct: 35.15 },
            mobile: { topPct: 48.5, heightPct: 24.78 }
          }
        },
        {
          index: "05",
          nameZh: "极简暗黑多栏页脚",
          nameEn: "Minimal Dark Sitemap Footer",
          layoutZh: "四列暗色底",
          layoutEn: "4-Col Footer",
          noteZh: "高度 424px，与首页保持完全一致的四栏暗黑目录页脚。",
          noteEn: "424px architectural dark footer consistent with the main landing route.",
          bounds: {
            desktop: { topPct: 86.15, heightPct: 13.85 },
            mobile: { topPct: 73.28, heightPct: 26.72 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "coolify-sec-01",
      index: "01",
      nameZh: "56px 毛玻璃暗黑顶栏",
      nameEn: "56px Translucent Blur Header",
      selector: "<header>",
      bbox: "1440 × 56px (y: 0px)",
      img: "/catalog/coolify/sections/01-header.webp",
      noteZh: "实测 height 56px、backdrop-filter: blur(24px)，右侧以带 2px 深紫底沿的 #6B16ED 按钮呼应键盘按键触感。",
      noteEn: "Measured 56px blur(24px) bar anchored by a tactile 6px-radius #6B16ED To Cloud button with a 2px bottom bevel."
    },
    {
      id: "coolify-sec-02",
      index: "02",
      nameZh: "紧凑 Geist 首屏与控制台实景",
      nameEn: "Geist Hero & Dashboard Stage",
      selector: "<div>",
      bbox: "1440 × 840px (y: 56px)",
      img: "/catalog/coolify/sections/02-div.webp",
      noteZh: "纯黑 #0A0A0A 画布居中排布 60px Geist Sans 600 主标题与双按钮，下方紧贴暗色部署管理界面截图。",
      noteEn: "60px Geist Sans 600 headline centered on #0A0A0A over dual CTAs and an authentic Coolify dashboard preview."
    },
    {
      id: "coolify-sec-03",
      index: "03",
      nameZh: "四栏极简暗黑页脚",
      nameEn: "4-Column Minimal Dark Footer",
      selector: "<footer>",
      bbox: "1440 × 424px (y: 5766px)",
      img: "/catalog/coolify/sections/03-footer.webp",
      noteZh: "零冗余装饰的四列站点目录，#F2F2F2 分组标与 #7E7E7E/#B4B4B4 灰阶链接层次清晰。",
      noteEn: "Restrained 4-column sitemap on #0A0A0A pairing #F2F2F2 headings with muted #B4B4B4/#7E7E7E link rows."
    }
  ],
  measuredColors: [
    {
      roleZh: "全局纯黑曜石底",
      roleEn: "Obsidian Page Canvas",
      cssVar: "--brand-canvas",
      hex: "#0A0A0A",
      share: "90.5%"
    },
    {
      roleZh: "控制台卡片暗灰底",
      roleEn: "Console Panel Surface",
      cssVar: "--brand-surface",
      hex: "#141416",
      share: "5.2%"
    },
    {
      roleZh: "次级控件浮层底",
      roleEn: "Elevated Control Surface",
      cssVar: "--brand-elevated",
      hex: "#1F1F23",
      share: "1.8%"
    },
    {
      roleZh: "主标题亮灰白字",
      roleEn: "Primary Light Ink",
      cssVar: "--brand-ink",
      hex: "#F2F2F2",
      share: "1.0%"
    },
    {
      roleZh: "正文说明中灰字",
      roleEn: "Secondary Muted Ink",
      cssVar: "--brand-muted",
      hex: "#B4B4B4",
      share: "0.7%"
    },
    {
      roleZh: "微弱注脚深灰字",
      roleEn: "Tertiary Footnote Gray",
      cssVar: "--brand-subtle",
      hex: "#7E7E7E",
      share: "0.3%"
    },
    {
      roleZh: "电光紫核心行动色",
      roleEn: "Electric Violet Primary CTA",
      cssVar: "--brand-accent",
      hex: "#6B16ED",
      share: "0.3%"
    },
    {
      roleZh: "1px 微透白分割线",
      roleEn: "Subtle Hairline Border",
      cssVar: "--brand-border",
      hex: "#2C2C32",
      share: "0.2%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist Sans",
      freeAlternative: "Geist",
      size: "60px",
      weight: "600",
      lineHeight: "60px (1.00)",
      tracking: "-1.5px (-0.025em)",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 60px; font-weight: 600; line-height: 1; letter-spacing: -0.025em; color: #F2F2F2;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist Sans",
      freeAlternative: "Geist",
      size: "30px",
      weight: "600",
      lineHeight: "36px (1.20)",
      tracking: "-0.75px (-0.025em)",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 30px; font-weight: 600; line-height: 1.2; letter-spacing: -0.025em; color: #F2F2F2;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Geist Sans",
      freeAlternative: "Geist",
      size: "18px",
      weight: "400",
      lineHeight: "28px (1.56)",
      tracking: "0em",
      cssSnippet: "font-family: \"Geist\", system-ui, sans-serif; font-size: 18px; font-weight: 400; line-height: 1.56; color: #B4B4B4;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "14px",
      weight: "400",
      lineHeight: "20px (1.43)",
      tracking: "0em",
      cssSnippet: "font-family: \"Geist Mono\", ui-monospace, monospace; font-size: 14px; line-height: 20px; font-variant-numeric: tabular-nums; color: #F2F2F2;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电紫触感主按钮（To Cloud）",
      targetEn: "Tactile Violet Primary Button",
      radius: "6px",
      border: "none",
      shadow: "0 2px 0 #451096",
      extra: "height: 36px · padding: 0 16px · 80ms press transition",
      cssSnippet: "height: 36px; padding: 0 16px; border-radius: 6px; background: #6B16ED; color: #FFFFFF; font-size: 14px; font-weight: 500; box-shadow: 0 2px 0 #451096;"
    },
    {
      targetZh: "暗黑特性与定价面板卡",
      targetEn: "Dark Feature & Pricing Card",
      radius: "8px",
      border: "1px solid rgba(255, 255, 255, 0.12)",
      shadow: "none",
      extra: "background: #141416",
      cssSnippet: "background: #141416; border: 1px solid rgba(255, 255, 255, 0.12); border-radius: 8px;"
    },
    {
      targetZh: "56px 吸顶毛玻璃导航层",
      targetEn: "56px Sticky Glass Header",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 56px · backdrop-filter: blur(24px)",
      cssSnippet: "height: 56px; background: rgba(10, 10, 10, 0.30); backdrop-filter: blur(24px);"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电紫主操作按钮（To Cloud）",
      targetEn: "Electric Violet Primary CTA",
      restBg: "#6B16ED",
      restBorder: "#6B16ED",
      restColor: "#FFFFFF",
      hoverBg: "#7C2CF5",
      hoverBorder: "#7C2CF5",
      hoverColor: "#FFFFFF",
      transition: "80ms cubic-bezier(0.23, 1, 0.32, 1)",
      cssSnippet: ".coolify-cta { background: #6B16ED; color: #FFFFFF; border-radius: 6px; box-shadow: 0 2px 0 #451096; transition: all 80ms cubic-bezier(0.23, 1, 0.32, 1); }\n.coolify-cta:hover { background: #7C2CF5; }"
    },
    {
      targetZh: "顶栏与次级暗灰导航链接",
      targetEn: "Header & Secondary Ghost Link",
      restBg: "#0A0A0A",
      restBorder: "#2C2C32",
      restColor: "#B4B4B4",
      hoverBg: "#1F1F23",
      hoverBorder: "#3F3F46",
      hoverColor: "#F2F2F2",
      transition: "120ms ease-out",
      cssSnippet: ".coolify-link { color: #B4B4B4; border-radius: 6px; transition: background-color 120ms ease-out, color 120ms ease-out; }\n.coolify-link:hover { background: #1F1F23; color: #F2F2F2; }"
    }
  ]
};
