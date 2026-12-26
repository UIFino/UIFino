import type { CatalogScrapedData } from "@/core/design-md";

export const chainguardScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1246px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.chainguard.dev/",
      desktopImg: "/catalog/chainguard/pages/home-desktop.jpg",
      mobileImg: "/catalog/chainguard/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "公告条与电紫单行顶栏",
          nameEn: "Banner & Crisp Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "深墨通告横条下方紧贴 #FBFBFF 浅紫白单行导航栏，总高 122px，左侧章鱼字标，右侧直角紫底按钮。",
          noteEn: "122px combined announcement strip and #FBFBFF header featuring the Chainguard mark left and crisp CTAs right.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1.04 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "居中大字首屏与客户标志墙",
          nameEn: "Centered Hero & Logo Strip",
          layoutZh: "居中加徽标",
          layoutEn: "Hero + Logos",
          noteZh: "64px 紧凑负字距大标题置于 #FBFBFF 浅白底面，下方依次展开双行动按钮与单色企业客户标志条。",
          noteEn: "64px tight-tracked display headline on #FBFBFF canvas above dual sharp CTAs and monochrome enterprise logos.",
          bounds: {
            desktop: { topPct: 1.04, heightPct: 7.98 },
            mobile: { topPct: 0.72, heightPct: 5.6 }
          }
        },
        {
          index: "03",
          nameZh: "开源供应链防护核心能力带",
          nameEn: "Supply-Chain Security Pillars",
          layoutZh: "紫粉撞色叠",
          layoutEn: "Violet Split Stack",
          noteZh: "高反差粉紫、荧光绿与深蓝卡片交错展示 3000+ 零漏洞容器镜像、凭据保护与攻击面收敛能力。",
          noteEn: "Vibrant violet, neon-green, and dark-navy sections unpacking hardened containers, credentials, and agent defense.",
          bounds: {
            desktop: { topPct: 9.02, heightPct: 35.51 },
            mobile: { topPct: 6.32, heightPct: 43.1 }
          }
        },
        {
          index: "04",
          nameZh: "深墨夜色架构与电紫页脚",
          nameEn: "Dark Slate Bands & Footer",
          layoutZh: "暗底五列格",
          layoutEn: "CTA + 5-Col Footer",
          noteZh: "整幅切入 #0D161C 深墨石板底板，收束于电紫（#6226FB）转化横幅与五列规整站点地图页脚。",
          noteEn: "Full-bleed #0D161C dark slate proof zone closing with a bold #6226FB banner and 5-column sitemap footer.",
          bounds: {
            desktop: { topPct: 44.53, heightPct: 55.47 },
            mobile: { topPct: 49.42, heightPct: 50.58 }
          }
        }
      ]
    },
    {
      id: "pricing",
      titleZh: "定价方案",
      titleEn: "Pricing",
      path: "/pricing",
      url: "https://www.chainguard.dev/pricing",
      desktopImg: "/catalog/chainguard/pages/pricing-desktop.jpg",
      mobileImg: "/catalog/chainguard/pages/pricing-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "极简浅紫白导航顶栏",
          nameEn: "Crisp Light Top Navbar",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "定价页保持 64px 纯净浅紫白导航条，确保直角紫底行动按钮与首页视觉连贯。",
          noteEn: "Clean 64px light global header maintaining sharp rectangular CTA geometry across routes.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.62 },
            mobile: { topPct: 0, heightPct: 0.42 }
          }
        },
        {
          index: "02",
          nameZh: "定价首屏与客户背书条",
          nameEn: "Pricing Hero & Logo Strip",
          layoutZh: "三列方案卡",
          layoutEn: "Hero + 3 Tiers",
          noteZh: "居中排布 Starter、Team 与 Enterprise 档位卡片，下方以柔和灰线分隔信任客户标志条。",
          noteEn: "Structured 3-tier plan cards covering Starter, Team, and Enterprise above a crisp enterprise logo strip.",
          bounds: {
            desktop: { topPct: 0.62, heightPct: 11.93 },
            mobile: { topPct: 0.42, heightPct: 12.89 }
          }
        },
        {
          index: "03",
          nameZh: "全量制品安全能力对账表",
          nameEn: "Trusted Artifacts Matrix",
          layoutZh: "四列对账表",
          layoutEn: "4-Col Matrix",
          noteZh: "高密度浅灰横线矩阵清晰列出镜像、OS 软件包、CI/CD Actions 与合规认证细项。",
          noteEn: "Dense hairline-ruled comparison table detailing hardened images, OS packages, CI/CD actions, and SLAs.",
          bounds: {
            desktop: { topPct: 12.55, heightPct: 60.12 },
            mobile: { topPct: 13.31, heightPct: 61.95 }
          }
        },
        {
          index: "04",
          nameZh: "电紫横幅、问答与暗底页脚",
          nameEn: "Violet CTA, FAQs & Footer",
          layoutZh: "紫条加暗脚",
          layoutEn: "CTA + FAQs + Foot",
          noteZh: "电紫 Get back to building 横幅衔接手风琴常见问题与五列浅灰蓝站点目录页脚。",
          noteEn: "Bold #6226FB CTA strip leading into accordion pricing FAQs and the unified multi-column footer.",
          bounds: {
            desktop: { topPct: 72.67, heightPct: 27.33 },
            mobile: { topPct: 75.26, heightPct: 24.74 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "chainguard-sec-01",
      index: "01",
      nameZh: "通告条与直角浅紫顶栏",
      nameEn: "Banner & Crisp Light Header",
      selector: "<header>",
      bbox: "1440 × 122px (y: 0px)",
      img: "/catalog/chainguard/sections/01-header.webp",
      noteZh: "122px 顶部结构整合暗色通告条、#FBFBFF 导航条与标志性 0px 直角电紫按钮。",
      noteEn: "122px combined banner and #FBFBFF header anchored by sharp 0px electric-purple actions."
    },
    {
      id: "chainguard-sec-02",
      index: "02",
      nameZh: "居中大字信任开源首屏",
      nameEn: "Trusted Open Source Hero",
      selector: "<div>",
      bbox: "1440 × 522px (y: 122px)",
      img: "/catalog/chainguard/sections/02-div.webp",
      noteZh: "64px -0.03em 负字距大标题居中排布，下方直接呈现硬核 AI 与开源安全主张。",
      noteEn: "Bold 64px -0.03em display headline framing hardened open-source supply chain defense."
    },
    {
      id: "chainguard-sec-03",
      index: "03",
      nameZh: "单色企业客户标志横墙",
      nameEn: "Monochrome Enterprise Logos",
      selector: "<section>",
      bbox: "1440 × 411px (y: 644px)",
      img: "/catalog/chainguard/sections/03-section.webp",
      noteZh: "纯净浅底以等距网格排布顶级云原生客户徽标，传递高度工程信赖感。",
      noteEn: "Balanced monochrome logo grid showcasing cloud-native enterprise adopters."
    },
    {
      id: "chainguard-sec-04",
      index: "04",
      nameZh: "基础设施防护过渡标题带",
      nameEn: "Infrastructure Defense Intro",
      selector: "<section>",
      bbox: "1440 × 501px (y: 1055px)",
      img: "/catalog/chainguard/sections/04-section.webp",
      noteZh: "48px 粗体主张配极简灰细边框，将视觉流畅切入下方零漏洞镜像演示。",
      noteEn: "48px tight-tracked section opener leading cleanly into the CVE reduction showcases."
    },
    {
      id: "chainguard-sec-05",
      index: "05",
      nameZh: "CVE 漏洞清零电紫双栏区",
      nameEn: "CVE Remediation Split Stage",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1620px)",
      img: "/catalog/chainguard/sections/06-header.webp",
      noteZh: "鲜明洋红粉紫渐变色块搭配锐利等宽数字卡片，直观展示 97.6% 漏洞降幅。",
      noteEn: "Striking magenta-violet block paired with tabular monospace telemetry highlighting 97.6% fewer CVEs."
    }
  ],
  measuredColors: [
    {
      roleZh: "极浅薰衣白主画布",
      roleEn: "Soft Lilac-White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FBFBFF",
      share: "57.4%"
    },
    {
      roleZh: "深墨石板暗段主底",
      roleEn: "Deep Ink Slate Dark Canvas",
      cssVar: "--brand-dark",
      hex: "#0D161C",
      share: "24.7%"
    },
    {
      roleZh: "纯净白卡片容器底",
      roleEn: "Pure White Card Fill",
      cssVar: "--brand-elevated",
      hex: "#FFFFFF",
      share: "8.3%"
    },
    {
      roleZh: "淡雾紫按钮与浅底",
      roleEn: "Soft Blurple Wash",
      cssVar: "--brand-surface",
      hex: "#F8F6FE",
      share: "3.7%"
    },
    {
      roleZh: "浅丁香紫高亮卡片",
      roleEn: "Light Lilac Surface",
      cssVar: "--brand-lilac",
      hex: "#F1ECFE",
      share: "3.0%"
    },
    {
      roleZh: "深灰蓝暗底抬升面",
      roleEn: "Dark Elevated Panel",
      cssVar: "--brand-dark-panel",
      hex: "#192228",
      share: "1.6%"
    },
    {
      roleZh: "1px 中灰细线边框",
      roleEn: "Crisp Hairline Border",
      cssVar: "--brand-border",
      hex: "#E7E8E8",
      share: "0.7%"
    },
    {
      roleZh: "品牌高饱和电紫强调",
      roleEn: "Brand Electric Blurple",
      cssVar: "--brand-accent",
      hex: "#6226FB",
      share: "0.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "gellixBold",
      freeAlternative: "Plus Jakarta Sans",
      size: "64px",
      weight: "700",
      lineHeight: "64px (1.00)",
      tracking: "-1.92px (-0.03em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 64px; font-weight: 700; line-height: 1; letter-spacing: -0.03em; color: #0D161C;"
    },
    {
      level: "H2 Section",
      detectedFamily: "gellixBold",
      freeAlternative: "Plus Jakarta Sans",
      size: "48px",
      weight: "700",
      lineHeight: "52.8px (1.10)",
      tracking: "-1.44px (-0.03em)",
      cssSnippet: "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 48px; font-weight: 700; line-height: 1.1; letter-spacing: -0.03em; color: #0D161C;"
    },
    {
      level: "Body Copy",
      detectedFamily: "ui-sans-serif",
      freeAlternative: "Inter",
      size: "14px",
      weight: "400",
      lineHeight: "24px (1.71)",
      tracking: "normal",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 14px; font-weight: 400; line-height: 1.71; color: #0D161C;"
    },
    {
      level: "CVE Tags & Telemetry",
      detectedFamily: "roobertSemiMono",
      freeAlternative: "JetBrains Mono",
      size: "12px",
      weight: "500",
      lineHeight: "16px (1.33)",
      tracking: "0.72px (+0.06em)",
      cssSnippet: "font-family: \"JetBrains Mono\", ui-monospace, monospace; font-size: 12px; font-weight: 500; letter-spacing: 0.06em; text-transform: uppercase; color: #6226FB;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电紫直角行动按钮（0px）",
      targetEn: "Sharp 0px Blurple Button",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "height: 48px–63px · bg: #6226FB / #F8F6FE",
      cssSnippet: "height: 48px; padding: 0 24px; border-radius: 0px; background: #6226FB; color: #FFFFFF; font-size: 14px; font-weight: 600;"
    },
    {
      targetZh: "浅灰细框制品说明卡",
      targetEn: "Crisp Architectural Card",
      radius: "0px",
      border: "1px solid #E7E8E8",
      shadow: "none",
      extra: "background: #FFFFFF / #F8F6FE",
      cssSnippet: "background: #FFFFFF; border: 1px solid #E7E8E8; border-radius: 0px;"
    },
    {
      targetZh: "64px 浅薰衣白顶栏",
      targetEn: "Flat Lilac-White Header",
      radius: "0px",
      border: "1px solid #E7E8E8",
      shadow: "none",
      extra: "height: 64px · background: #FBFBFF",
      cssSnippet: "height: 64px; background: #FBFBFF; border-bottom: 1px solid #E7E8E8;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "电紫实心直角主按钮",
      targetEn: "Solid Blurple Sharp CTA",
      restBg: "#6226FB",
      restBorder: "#6226FB",
      restColor: "#FFFFFF",
      hoverBg: "#4F18DB",
      hoverBorder: "#4F18DB",
      hoverColor: "#FFFFFF",
      transition: "200ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet: ".cg-btn-primary { background: #6226FB; color: #FFFFFF; border-radius: 0; transition: background-color 200ms ease; }\n.cg-btn-primary:hover { background: #4F18DB; }"
    },
    {
      targetZh: "浅雾紫次级登录块按钮",
      targetEn: "Soft Blurple Ghost Block",
      restBg: "#F8F6FE",
      restBorder: "#F1ECFE",
      restColor: "#6226FB",
      hoverBg: "#F1ECFE",
      hoverBorder: "#6226FB",
      hoverColor: "#4F18DB",
      transition: "200ms ease",
      cssSnippet: ".cg-btn-soft { background: #F8F6FE; color: #6226FB; border-radius: 0; transition: all 200ms ease; }\n.cg-btn-soft:hover { background: #F1ECFE; color: #4F18DB; }"
    },
    {
      targetZh: "直角 1px 细框对比卡片",
      targetEn: "Architectural Grid Card",
      restBg: "#FFFFFF",
      restBorder: "#E7E8E8",
      restColor: "#0D161C",
      hoverBg: "#F8F6FE",
      hoverBorder: "#6226FB",
      hoverColor: "#0D161C",
      transition: "200ms ease",
      cssSnippet: ".cg-card { background: #FFFFFF; border: 1px solid #E7E8E8; border-radius: 0; transition: all 200ms ease; }\n.cg-card:hover { background: #F8F6FE; border-color: #6226FB; }"
    }
  ]
};
