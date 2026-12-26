import type { CatalogScrapedData } from "@/core/design-md";

export const orcaSecurityScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://orca.security/",
      desktopImg: "/catalog/orca-security/pages/home-desktop.jpg",
      mobileImg: "/catalog/orca-security/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告细条与深蓝导航栏",
          nameEn: "News Strip & Navy Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "实测裁剪约 150px 含顶部钴蓝公告细条与深蓝主导航，右侧配绯红 Get Demo 胶囊按钮。",
          noteEn: "Slim announcement banner over the deep-navy header anchored by the crimson Get Demo pill CTA.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.03 },
            mobile: { topPct: 0, heightPct: 0.57 }
          }
        },
        {
          index: "02",
          nameZh: "多云 AI 安全首屏与徽标",
          nameEn: "Cloud AI Security Hero",
          layoutZh: "居中叠界面",
          layoutEn: "Hero + Console",
          noteZh: "深海蓝舞台居中呈现 56px 标题与多云安全控制台样机，底部紧接企业客户徽标墙。",
          noteEn: "Deep-navy stage pairing a 56px headline with a live CNAPP console preview and trust logos.",
          bounds: {
            desktop: { topPct: 1.03, heightPct: 22.44 },
            mobile: { topPct: 0.57, heightPct: 18.67 }
          }
        },
        {
          index: "03",
          nameZh: "云可见性评分横幅",
          nameEn: "Cloud Visibility Score Band",
          layoutZh: "双栏图文区",
          layoutEn: "Score Split",
          noteZh: "冰蓝简洁横幅聚焦董事会级云风险评分指标。",
          noteEn: "Soft ice-blue callout highlighting executive cloud visibility scoring.",
          bounds: {
            desktop: { topPct: 23.47, heightPct: 4.14 },
            mobile: { topPct: 19.24, heightPct: 7.24 }
          }
        },
        {
          index: "04",
          nameZh: "代码风险修复与全景能力",
          nameEn: "Code-to-Cloud Defense Suite",
          layoutZh: "多章图文组",
          layoutEn: "Stacked Suite",
          noteZh: "纯净白底长章交替展现 AI 安全监控、攻击路径分析、ROI 指标及客户证言。",
          noteEn: "Alternating white chapters covering AI discovery, attack paths, ROI figures, and customer quotes.",
          bounds: {
            desktop: { topPct: 27.61, heightPct: 53.97 },
            mobile: { topPct: 26.48, heightPct: 49.27 }
          }
        },
        {
          index: "05",
          nameZh: "SideScanning 技术简报区",
          nameEn: "SideScanning Technical Briefs",
          layoutZh: "三列卡片格",
          layoutEn: "3-Col Briefs",
          noteZh: "三列等高技术白皮书与安全指南卡片，配明晰蓝紫微标。",
          noteEn: "Three-column resource band spotlighting technical briefs and cloud defense guides.",
          bounds: {
            desktop: { topPct: 81.58, heightPct: 9.27 },
            mobile: { topPct: 75.75, heightPct: 7.52 }
          }
        },
        {
          index: "06",
          nameZh: "深海蓝多栏企业页脚",
          nameEn: "Deep Navy Sitemap Footer",
          layoutZh: "深色多列格",
          layoutEn: "Navy Footer",
          noteZh: "#101921 深蓝底板整齐归档产品平台、行业解决方案、资源中心与合规声明。",
          noteEn: "#101921 multi-column footer organizing platform modules, solutions, and legal links.",
          bounds: {
            desktop: { topPct: 90.85, heightPct: 9.15 },
            mobile: { topPct: 83.27, heightPct: 16.73 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "orca-sec-01",
      index: "01",
      nameZh: "公告细条与深蓝导航栏",
      nameEn: "News Strip & Navy Header",
      selector: "<header>",
      bbox: "1440 × 150px (y: 0px)",
      img: "/catalog/orca-security/sections/01-header.webp",
      noteZh: "深蓝顶栏左侧配蓝白波形鲸标，右侧突出 #E41E5B 绯红 Get Demo 胶囊按钮。",
      noteEn: "Deep-navy header pairing the wave-orca emblem with the crisp #E41E5B Get Demo pill."
    },
    {
      id: "orca-sec-02",
      index: "02",
      nameZh: "多云 AI 安全首屏展示",
      nameEn: "Cloud AI Security Hero",
      selector: "<article>",
      bbox: "1440 × 840px (y: 162px)",
      img: "/catalog/orca-security/sections/02-article.webp",
      noteZh: "深海蓝渐变画布承托 56px 居中标题与高对比安全态势卡片。",
      noteEn: "Deep-navy gradient framing a 56px centered headline and security posture overview."
    },
    {
      id: "orca-sec-03",
      index: "03",
      nameZh: "云安全可见性导语条",
      nameEn: "Visibility Score Intro Band",
      selector: "<article>",
      bbox: "1440 × 604px (y: 3423px)",
      img: "/catalog/orca-security/sections/03-article.webp",
      noteZh: "清爽白底突出面向管理层的云风险评分指标。",
      noteEn: "Clean white band spotlighting board-ready cloud risk visibility scores."
    },
    {
      id: "orca-sec-04",
      index: "04",
      nameZh: "可达代码风险修复区",
      nameEn: "Reachable Code Risk Band",
      selector: "<article>",
      bbox: "1440 × 840px (y: 4027px)",
      img: "/catalog/orca-security/sections/04-article.webp",
      noteZh: "聚焦高优先级代码漏洞修复，配合充裕留白与简洁文字排版。",
      noteEn: "Focused narrative highlighting actionable code-to-cloud risk prioritization."
    },
    {
      id: "orca-sec-05",
      index: "05",
      nameZh: "SideScanning 技术简报墙",
      nameEn: "Technical Brief Cards",
      selector: "<article>",
      bbox: "1440 × 840px (y: 11897px)",
      img: "/catalog/orca-security/sections/05-article.webp",
      noteZh: "整齐排列白皮书与研究简报卡片，配明晰蓝黑封面视觉。",
      noteEn: "Ordered card deck displaying whitepapers, guides, and technical architecture briefs."
    },
    {
      id: "orca-sec-06",
      index: "06",
      nameZh: "深海蓝多栏企业页脚",
      nameEn: "Deep Navy Sitemap Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 13248px)",
      img: "/catalog/orca-security/sections/06-footer.webp",
      noteZh: "#101921 深蓝底板清晰呈现多列产品目录与社交链接。",
      noteEn: "#101921 deep-navy footer indexing full platform capabilities and company resources."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白底主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--orca-canvas",
      hex: "#FFFFFF",
      share: "91.2%"
    },
    {
      roleZh: "极浅冰蓝辅表面",
      roleEn: "Ice Blue Surface",
      cssVar: "--orca-surface",
      hex: "#F3F7FD",
      share: "8.6%"
    },
    {
      roleZh: "深海海军蓝主底",
      roleEn: "Deep Marine Navy",
      cssVar: "--orca-navy",
      hex: "#101921",
      share: "1.5%"
    },
    {
      roleZh: "品牌钴蓝强调色",
      roleEn: "Cobalt Wave Blue",
      cssVar: "--orca-blue",
      hex: "#0073E5",
      share: "0.5%"
    },
    {
      roleZh: "绯红主按钮高亮",
      roleEn: "Crimson CTA Accent",
      cssVar: "--orca-crimson",
      hex: "#E41E5B",
      share: "0.4%"
    },
    {
      roleZh: "冷灰蓝辅文字色",
      roleEn: "Slate Blue Muted",
      cssVar: "--orca-muted",
      hex: "#5F6D8F",
      share: "0.7%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Montserrat",
      freeAlternative: "Plus Jakarta Sans",
      size: "56px",
      weight: "500",
      lineHeight: "67.2px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 56px; font-weight: 500; line-height: 1.2; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Montserrat",
      freeAlternative: "Plus Jakarta Sans",
      size: "26px",
      weight: "500",
      lineHeight: "31.2px (1.20)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 26px; font-weight: 500; line-height: 1.2; color: #101921;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Mulish",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "25.6px (1.60)",
      tracking: "0.1px",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.6; letter-spacing: 0.1px;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "绯红胶囊主按钮（Get Demo）",
      targetEn: "Crimson Pill Demo CTA",
      radius: "30px",
      border: "0px none",
      shadow: "none",
      extra: "height: 38px · padding: 0 32px · bg: #E41E5B",
      cssSnippet:
        "height: 38px; padding: 0 32px; border-radius: 30px; background: #E41E5B; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "浅冰蓝云安全能力卡",
      targetEn: "Ice-Blue Cloud Feature Card",
      radius: "16px",
      border: "1px solid #CBD7EB",
      shadow: "none",
      extra: "background: #F3F7FD",
      cssSnippet:
        "background: #F3F7FD; border: 1px solid #CBD7EB; border-radius: 16px;"
    },
    {
      targetZh: "深海蓝页脚导航框架",
      targetEn: "Deep Navy Footer Container",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "background: #101921 · color: #FFFFFF",
      cssSnippet:
        "background: #101921; color: #FFFFFF; padding: 64px 24px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "绯红胶囊主按钮（Get Demo）",
      targetEn: "Crimson Pill Primary CTA",
      restBg: "#E41E5B",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#B81447",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "250ms ease",
      cssSnippet:
        ".orca-cta { background: #E41E5B; color: #FFFFFF; border-radius: 30px; transition: background-color 250ms ease; }\n.orca-cta:hover { background: #B81447; }"
    },
    {
      targetZh: "钴蓝描边次级按钮",
      targetEn: "Cobalt Outlined Button",
      restBg: "transparent",
      restBorder: "#0073E5",
      restColor: "#0073E5",
      hoverBg: "#0073E5",
      hoverBorder: "#0073E5",
      hoverColor: "#FFFFFF",
      transition: "250ms ease",
      cssSnippet:
        ".orca-ghost { border: 1px solid #0073E5; color: #0073E5; border-radius: 30px; }\n.orca-ghost:hover { background: #0073E5; color: #FFFFFF; }"
    }
  ]
};
