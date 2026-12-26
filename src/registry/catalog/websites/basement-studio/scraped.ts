import type { CatalogScrapedData } from "@/core/design-md";

export const basementStudioScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://basement.studio/",
      desktopImg: "/catalog/basement-studio/pages/home-desktop.webp",
      mobileImg: "/catalog/basement-studio/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "悬浮极简导航栏",
          nameEn: "Minimal Top Header",
          layoutZh: "两端对齐栏",
          layoutEn: "Split Header",
          noteZh: "桌面高 64px（移动端 60px），左侧仅保留品牌字标，右侧单点 Menu 菜单触发器。",
          noteEn: "64px desktop / 60px mobile hairline overlay showing only the studio mark and Menu trigger.",
          bounds: {
            desktop: { topPct: 0, heightPct: 0.95 },
            mobile: { topPct: 0, heightPct: 1.12 }
          }
        },
        {
          index: "02",
          nameZh: "暗调 3D 走廊首屏",
          nameEn: "3D Corridor Hero",
          layoutZh: "全幅视觉区",
          layoutEn: "Full 3D Hero",
          noteZh: "满幅沉浸式写实渲染走廊空间，右侧墙面嵌有发光 basement 字标形成记忆锚点。",
          noteEn: "Full-bleed atmospheric 3D hallway render anchored by illuminated wall branding.",
          bounds: {
            desktop: { topPct: 0.95, heightPct: 10.55 },
            mobile: { topPct: 1.12, heightPct: 9.88 }
          }
        },
        {
          index: "03",
          nameZh: "工作室巨字宣言",
          nameEn: "Studio Manifesto",
          layoutZh: "巨字左对齐",
          layoutEn: "Giant Display",
          noteZh: "87px 紧凑排印 Geist 宣言直接交代数字工作室与品牌重塑定位，零多余装饰。",
          noteEn: "Tightly tracked 87px Geist statement defining studio mission on uninterrupted black canvas.",
          bounds: {
            desktop: { topPct: 11.5, heightPct: 8.0 },
            mobile: { topPct: 11.0, heightPct: 8.5 }
          }
        },
        {
          index: "04",
          nameZh: "头部客户徽标矩阵",
          nameEn: "Trusted Clients Matrix",
          layoutZh: "细线徽标网",
          layoutEn: "Hairline Grid",
          noteZh: "单色高密度展示 SpaceX、Vercel、Linear、Next.js 等合作品牌，细线格栅秩序严明。",
          noteEn: "Monochrome logo grid showcasing SpaceX, Vercel, Linear, and Next.js separated by thin rules.",
          bounds: {
            desktop: { topPct: 19.5, heightPct: 14.0 },
            mobile: { topPct: 19.5, heightPct: 15.5 }
          }
        },
        {
          index: "05",
          nameZh: "精选案例展示墙",
          nameEn: "Featured Projects Wall",
          layoutZh: "宽幅案例列",
          layoutEn: "Case Studies",
          noteZh: "以鲜明画幅与纯黑底强烈反差陈列 Vercel Ship、Daylight、KidSuper 等标杆案例。",
          noteEn: "High-contrast portfolio bands presenting Vercel Ship, Daylight, KidSuper, and Shop MrBeast.",
          bounds: {
            desktop: { topPct: 33.5, heightPct: 30.5 },
            mobile: { topPct: 35.0, heightPct: 30.5 }
          }
        },
        {
          index: "06",
          nameZh: "核心能力四列清单",
          nameEn: "Capabilities Matrix",
          layoutZh: "宣言加四列",
          layoutEn: "4-Col Matrix",
          noteZh: "顶部大号能力主张搭配四列精炼服务清单（网站工程、品牌视觉、XR 与增长）。",
          noteEn: "Bold engineering statement followed by a crisp four-column capability breakdown.",
          bounds: {
            desktop: { topPct: 64.0, heightPct: 14.5 },
            mobile: { topPct: 65.5, heightPct: 18.0 }
          }
        },
        {
          index: "07",
          nameZh: "联络与巨型字标尾",
          nameEn: "Contact & BSMNT Footer",
          layoutZh: "巨型字标尾",
          layoutEn: "Wordmark Foot",
          noteZh: "商务邮箱邀请衔接满幅巨型 BSMNT.26 标志性字标及克制的右对齐站点导航。",
          noteEn: "Direct contact email opening into the monumental BSMNT.26 display wordmark and sparse links.",
          bounds: {
            desktop: { topPct: 78.5, heightPct: 21.5 },
            mobile: { topPct: 83.5, heightPct: 16.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "basement-studio-sec-01",
      index: "01",
      nameZh: "暗调 3D 走廊主视觉",
      nameEn: "3D Corridor Hero",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/basement-studio/sections/01-div.webp",
      noteZh: "电影感 3D 空间光影营造强烈先锋创意工作室氛围。",
      noteEn: "Cinematic 3D hallway lighting establishes immediate creative-engineering authority."
    },
    {
      id: "basement-studio-sec-02",
      index: "02",
      nameZh: "巨型字标品牌页脚",
      nameEn: "Monumental Wordmark Footer",
      selector: "<footer>",
      bbox: "1440 × 840px (y: 5866px)",
      img: "/catalog/basement-studio/sections/02-footer.webp",
      noteZh: "满幅粗黑体 BSMNT.26 字标与极简导航列在纯黑画布极具辨识度。",
      noteEn: "Edge-to-edge BSMNT.26 wordmark paired with sparse links over stark #000000 black."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯黑主画布",
      roleEn: "Pure Black Canvas",
      cssVar: "--bg-canvas",
      hex: "#000000",
      share: "99.8%"
    },
    {
      roleZh: "暗灰交互面",
      roleEn: "Muted Surface",
      cssVar: "--bg-elevated",
      hex: "#2E2E2E",
      share: "0.5%"
    },
    {
      roleZh: "银白主字色",
      roleEn: "Primary Silver Ink",
      cssVar: "--text-primary",
      hex: "#E6E6E6",
      share: "text"
    },
    {
      roleZh: "纯白高光字",
      roleEn: "Pure White Accent",
      cssVar: "--text-bright",
      hex: "#FFFFFF",
      share: "text"
    },
    {
      roleZh: "中性灰副文",
      roleEn: "Muted Metadata",
      cssVar: "--text-muted",
      hex: "#757575",
      share: "text"
    },
    {
      roleZh: "细线描边色",
      roleEn: "Hairline Rule",
      cssVar: "--border-rule",
      hex: "#4A4A4A",
      share: "border"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "87px",
      weight: "600",
      lineHeight: "78px",
      tracking: "-0.04em",
      cssSnippet: "font: 600 87px/78px 'Geist', sans-serif; letter-spacing: -0.04em;"
    },
    {
      level: "H2 Section",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "24px",
      weight: "600",
      lineHeight: "24px",
      tracking: "-0.03em",
      cssSnippet: "font: 600 24px/24px 'Geist', sans-serif; letter-spacing: -0.03em;"
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Geist",
      freeAlternative: "Geist",
      size: "20px",
      weight: "600",
      lineHeight: "20px",
      tracking: "-0.02em",
      cssSnippet: "font: 600 20px/20px 'Geist', sans-serif; letter-spacing: -0.02em;"
    },
    {
      level: "Code & Meta",
      detectedFamily: "Geist Mono",
      freeAlternative: "Geist Mono",
      size: "13px",
      weight: "600",
      lineHeight: "16px",
      tracking: "0em",
      cssSnippet: "font: 600 13px/16px 'Geist Mono', monospace;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "案例分节细线",
      targetEn: "Case Study Divider",
      radius: "0px",
      border: "1px solid rgba(230,230,230,0.3)",
      shadow: "none",
      extra: "full-width hairline",
      cssSnippet: "border-top: 1px solid rgba(230, 230, 230, 0.3); border-radius: 0px;"
    },
    {
      targetZh: "客户徽标格栅",
      targetEn: "Client Grid Cell",
      radius: "0px",
      border: "1px solid #2E2E2E",
      shadow: "none",
      extra: "monochrome SVG",
      cssSnippet: "border: 1px solid #2E2E2E; background: #000000;"
    },
    {
      targetZh: "案例预览画幅",
      targetEn: "Case Media Frame",
      radius: "0px",
      border: "0px none",
      shadow: "none",
      extra: "edge-to-edge crop",
      cssSnippet: "border-radius: 0px; overflow: hidden;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "导航与页脚链接",
      targetEn: "Directory Link",
      restBg: "transparent",
      restBorder: "none",
      restColor: "#E6E6E6",
      hoverBg: "transparent",
      hoverBorder: "none",
      hoverColor: "#FFFFFF",
      transition: "color 0.2s ease",
      cssSnippet: "a:hover { color: #FFFFFF; text-decoration: underline; }"
    },
    {
      targetZh: "案例展示行",
      targetEn: "Featured Project Row",
      restBg: "#000000",
      restBorder: "1px solid rgba(230,230,230,0.3)",
      restColor: "#E6E6E6",
      hoverBg: "#0F0F0F",
      hoverBorder: "1px solid #FFFFFF",
      hoverColor: "#FFFFFF",
      transition: "background 0.25s ease, border-color 0.25s ease",
      cssSnippet: ".project-row:hover { background: #0F0F0F; border-color: #FFFFFF; }"
    }
  ]
};
