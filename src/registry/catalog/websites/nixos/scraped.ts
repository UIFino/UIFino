import type { CatalogScrapedData } from "@/core/design-md";

export const nixosScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1168px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://nixos.org/",
      desktopImg: "/catalog/nixos/pages/home-desktop.webp",
      mobileImg: "/catalog/nixos/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "丹宁蓝品牌公告顶栏",
          nameEn: "Denim Blue Brand Navbar",
          layoutZh: "双层蓝顶栏",
          layoutEn: "Header + Strip",
          noteZh: "桌面 98px（移动 82px）由顶层社区调研细条与深丹宁蓝（#3B5487）主导航组成，左侧呈双色雪花标志与 NixOS 字标。",
          noteEn: "98px desktop (82px mobile) community announcement strip above the #3B5487 denim-blue navbar anchored by the iconic NixOS snowflake.",
          bounds: {
            desktop: { topPct: 0, heightPct: 3.49 },
            mobile: { topPct: 0, heightPct: 1.56 }
          }
        },
        {
          index: "02",
          nameZh: "斜切双栏首屏与特性墙",
          nameEn: "Hero & Ecosystem Pillars",
          layoutZh: "左标右双卡",
          layoutEn: "Split Hero + 3",
          noteZh: "斜切几何蓝底首屏并置核心宣言与 Nix/NixOS 双入口卡片，衔接纯白画布下三列 Reproducible、Declarative、Reliable 特性说明。",
          noteEn: "Angled denim-blue hero pairing bold declarative copy with Nix/NixOS download cards above three crisp white ecosystem pillars.",
          bounds: {
            desktop: { topPct: 3.49, heightPct: 47.31 },
            mobile: { topPct: 1.56, heightPct: 46.12 }
          }
        },
        {
          index: "03",
          nameZh: "冰蓝软件包检索通栏",
          nameEn: "Package Search Callout",
          layoutZh: "冰蓝搜索带",
          layoutEn: "Search Band",
          noteZh: "柔和冰蓝（#E8EFFC）斜切底带居中突出 140,000+ 软件包数量与圆角即时搜索框。",
          noteEn: "Soft ice-blue (#E8EFFC) angled band spotlighting 140,000+ packages alongside a centered rounded search bar.",
          bounds: {
            desktop: { topPct: 50.8, heightPct: 21.95 },
            mobile: { topPct: 47.68, heightPct: 14.37 }
          }
        },
        {
          index: "04",
          nameZh: "基础设施赞助商致谢",
          nameEn: "Sponsors Showcase Band",
          layoutZh: "单行徽标阵",
          layoutEn: "Sponsor Row",
          noteZh: "纯白底居中展示 AWS、Netlify 与 GitHub 等长期云资源赞助伙伴标识。",
          noteEn: "Clean white band honoring AWS, Netlify, and GitHub infrastructure sponsors.",
          bounds: {
            desktop: { topPct: 72.75, heightPct: 12.18 },
            mobile: { topPct: 62.05, heightPct: 8.53 }
          }
        },
        {
          index: "05",
          nameZh: "深海藏蓝多栏页脚",
          nameEn: "Deep Navy Sitemap Footer",
          layoutZh: "蓝底多列脚",
          layoutEn: "Navy Footer",
          noteZh: "全幅 #15213A 藏蓝收束项目导航、社区论坛、治理链接与版权信息。",
          noteEn: "Grounded #15213A deep-navy footer organizing project docs, community forums, governance, and legal links.",
          bounds: {
            desktop: { topPct: 84.93, heightPct: 15.07 },
            mobile: { topPct: 70.58, heightPct: 29.42 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "nixos-sec-01",
      index: "01",
      nameZh: "丹宁蓝顶栏与调研细条",
      nameEn: "Denim Blue Header & Strip",
      selector: "<header>",
      bbox: "1440 × 98px (y: 0px)",
      img: "/catalog/nixos/sections/01-header.webp",
      noteZh: "98px 双层蓝调导航结合双色雪花标志与清爽功能入口。",
      noteEn: "98px two-tier header uniting the community notice strip, snowflake emblem, and clean nav links."
    },
    {
      id: "nixos-sec-02",
      index: "02",
      nameZh: "声明式系统双卡斜切首屏",
      nameEn: "Declarative Dual-Card Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 98px)",
      img: "/catalog/nixos/sections/02-div.webp",
      noteZh: "几何斜切 #3B5487 蓝底配双层深蓝行动卡片，直截了当导流包管理器与操作系统。",
      noteEn: "Angled #3B5487 hero presenting parallel Nix and NixOS quick-start cards with 16px rounded corners."
    },
    {
      id: "nixos-sec-03",
      index: "03",
      nameZh: "十四万软件包冰蓝搜索带",
      nameEn: "140k Packages Search Band",
      selector: "<div>",
      bbox: "1440 × 616px (y: 1426px)",
      img: "/catalog/nixos/sections/03-div.webp",
      noteZh: "以柔和冰蓝（#E8EFFC）与纯白输入框突出 Nixpkgs 庞大包生态。",
      noteEn: "Soft #E8EFFC ice-blue backdrop anchoring the centered search bar across 140,000+ packages."
    },
    {
      id: "nixos-sec-04",
      index: "04",
      nameZh: "核心开源云赞助商致谢行",
      nameEn: "Infrastructure Sponsors Row",
      selector: "<section>",
      bbox: "1440 × 342px (y: 2042px)",
      img: "/catalog/nixos/sections/04-section.webp",
      noteZh: "简洁居中排列 AWS、Netlify 与 GitHub 支持徽标。",
      noteEn: "Restrained white showcase featuring AWS, Netlify, and GitHub sponsor marks."
    },
    {
      id: "nixos-sec-05",
      index: "05",
      nameZh: "深海藏蓝多栏生态页脚",
      nameEn: "Deep Navy Directory Footer",
      selector: "<footer>",
      bbox: "1440 × 423px (y: 2384px)",
      img: "/catalog/nixos/sections/05-footer.webp",
      noteZh: "423px 沉稳 #15213A 藏蓝页脚规整收束项目治理与社区外链。",
      noteEn: "Solid #15213A navy footer uniting governance, contributor channels, and documentation links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白核心留白画布",
      roleEn: "Pure White Canvas",
      cssVar: "--brand-canvas",
      hex: "#FFFFFF",
      share: "59.1%"
    },
    {
      roleZh: "丹宁蓝首屏主品牌色",
      roleEn: "Denim Blue Brand",
      cssVar: "--brand-accent",
      hex: "#3B5487",
      share: "18.6%"
    },
    {
      roleZh: "冰雾蓝软件包搜索底",
      roleEn: "Ice Blue Surface",
      cssVar: "--brand-surface",
      hex: "#E8EFFC",
      share: "10.9%"
    },
    {
      roleZh: "深藏蓝多栏页脚底色",
      roleEn: "Deep Navy Footer",
      cssVar: "--brand-navy",
      hex: "#15213A",
      share: "10.5%"
    },
    {
      roleZh: "深钴蓝主行动按钮色",
      roleEn: "Slate Button Surface",
      cssVar: "--brand-button",
      hex: "#28395F",
      share: "0.8%"
    },
    {
      roleZh: "亮天蓝链接辅助高光",
      roleEn: "Azure Link Accent",
      cssVar: "--brand-link",
      hex: "#4D6FB7",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Route159",
      freeAlternative: "Plus Jakarta Sans",
      size: "39.06px",
      weight: "700",
      lineHeight: "48.82px (1.25)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 39.06px; font-weight: 700; line-height: 1.25; color: #FFFFFF;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Route159",
      freeAlternative: "Plus Jakarta Sans",
      size: "32px",
      weight: "700",
      lineHeight: "40px (1.25)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Plus Jakarta Sans\", system-ui, sans-serif; font-size: 32px; font-weight: 700; line-height: 1.25; color: #15213A;"
    },
    {
      level: "Body Copy",
      detectedFamily: "Roboto Flex Variable",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "24px (1.50)",
      tracking: "normal",
      cssSnippet:
        "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.5; color: #15213A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深钴蓝圆角探索主按钮",
      targetEn: "Slate Rounded Explore CTA",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "height: 62px · bg #28395F · ink #FFFFFF",
      cssSnippet:
        "height: 62px; padding: 0 24px; border-radius: 16px; background: #28395F; color: #FFFFFF; transition: background-color 300ms;"
    },
    {
      targetZh: "斜切冰蓝软件包搜索框",
      targetEn: "Package Search Input",
      radius: "9999px",
      border: "1px solid #C5D4EE",
      shadow: "none",
      extra: "bg #FFFFFF · clean magnifying glass icon",
      cssSnippet:
        "height: 44px; padding: 0 18px; border-radius: 9999px; background: #FFFFFF; border: 1px solid #C5D4EE;"
    },
    {
      targetZh: "双栏丹宁蓝快速入门卡",
      targetEn: "Dual-Path Blue Card",
      radius: "16px",
      border: "none",
      shadow: "none",
      extra: "bg #28395F · ink #FFFFFF",
      cssSnippet:
        "background: #28395F; border-radius: 16px; padding: 28px; color: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "深钴蓝探索行动按钮",
      targetEn: "Explore Primary Button",
      restBg: "#28395F",
      restBorder: "#28395F",
      restColor: "#FFFFFF",
      hoverBg: "#15213A",
      hoverBorder: "#15213A",
      hoverColor: "#FFFFFF",
      transition: "300ms cubic-bezier(0.4, 0, 0.2, 1)",
      cssSnippet:
        ".nix-cta { background: #28395F; color: #FFFFFF; border-radius: 16px; transition: background-color 300ms ease; }\n.nix-cta:hover { background: #15213A; }"
    },
    {
      targetZh: "丹宁蓝社区链接文字",
      targetEn: "Denim Text Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#3B5487",
      hoverBg: "#E8EFFC",
      hoverBorder: "transparent",
      hoverColor: "#15213A",
      transition: "200ms ease",
      cssSnippet:
        ".nix-link { color: #3B5487; border-radius: 8px; transition: all 200ms ease; }\n.nix-link:hover { background: #E8EFFC; color: #15213A; }"
    }
  ]
};
