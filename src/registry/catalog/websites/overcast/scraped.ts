import type { CatalogScrapedData } from "@/core/design-md";

export const overcastScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-25",
  containerMaxWidth: "1200px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://overcast.fm/",
      desktopImg: "/catalog/overcast/pages/home-desktop.webp",
      mobileImg: "/catalog/overcast/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "经典电波橘徽标与主标",
          nameEn: "Broadcast Orange Hero",
          layoutZh: "单栏居中流",
          layoutEn: "Centered Hero",
          noteZh: "纯净白底直接呈现极具辨识度的 #FC7E0F 电波橘徽标、系统原生黑体标题与 App Store 下载入口。",
          noteEn: "Crisp pure-white canvas centering the iconic #FC7E0F radio-wave mark, native system grotesque title, and App Store badge.",
          bounds: {
            desktop: { topPct: 0, heightPct: 50.6 },
            mobile: { topPct: 0, heightPct: 41.0 }
          }
        },
        {
          index: "02",
          nameZh: "极简特性双栏与独立宣言",
          nameEn: "Indie Features & Manifesto",
          layoutZh: "极简文字栏",
          layoutEn: "Text Columns",
          noteZh: "用克制双栏阐述 Smart Speed、Voice Boost、隐私承诺与 RSS 开放生态，底端落于紧凑版权页脚。",
          noteEn: "Restrained editorial columns detailing Smart Speed, Voice Boost, privacy stance, and open RSS values above a minimal footer.",
          bounds: {
            desktop: { topPct: 50.6, heightPct: 49.4 },
            mobile: { topPct: 41.0, heightPct: 59.0 }
          }
        }
      ]
    },
    {
      id: "login",
      titleZh: "登录入口",
      titleEn: "Log in",
      path: "/login",
      url: "https://overcast.fm/login",
      desktopImg: "/catalog/overcast/pages/login-desktop.webp",
      mobileImg: "/catalog/overcast/pages/login-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "扫码与邮箱极简登录页",
          nameEn: "QR & Email Sign-In Form",
          layoutZh: "单栏居中表",
          layoutEn: "Centered Auth",
          noteZh: "纯净白底居中排列扫码登录二维码与简洁橘色描边邮箱表单，零冗余装饰。",
          noteEn: "Ultra-minimal white auth page centering a mobile QR scan prompt and hairline email sign-in fields.",
          bounds: {
            desktop: { topPct: 0, heightPct: 100 },
            mobile: { topPct: 0, heightPct: 100 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "oc-sec-01",
      index: "01",
      nameZh: "纯白极简电波橘首屏",
      nameEn: "Minimal Orange Mark Hero",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/overcast/sections/01-main.webp",
      noteZh: "极致克制的纯白留白托起单一 #FC7E0F 橘色电波标志与核心播客简介。",
      noteEn: "Radical white-space restraint lets the signature #FC7E0F broadcast mark carry the entire hero."
    },
    {
      id: "oc-sec-02",
      index: "02",
      nameZh: "独立开发理念与版权页脚",
      nameEn: "Indie Values & Footer",
      selector: "<section>",
      bbox: "1440 × 819px (y: 840px)",
      img: "/catalog/overcast/sections/02-features.webp",
      noteZh: "无修饰纯排版双栏说明产品历史与开放 RSS 信念，轻巧收束于经典小字页脚。",
      noteEn: "Unadorned typography pairs independent-business values with a tidy legal and RSS directory footer."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白阅读主画布",
      roleEn: "Pure White Canvas",
      cssVar: "--oc-canvas",
      hex: "#FFFFFF",
      share: "92.0%"
    },
    {
      roleZh: "经典电波信号橘",
      roleEn: "Broadcast Orange Accent",
      cssVar: "--oc-orange",
      hex: "#FC7E0F",
      share: "4.5%"
    },
    {
      roleZh: "深炭黑核心标题墨",
      roleEn: "Crisp Black Ink",
      cssVar: "--oc-ink",
      hex: "#000000",
      share: "2.0%"
    },
    {
      roleZh: "中性灰说明文字色",
      roleEn: "Muted Neutral Gray",
      cssVar: "--oc-muted",
      hex: "#777777",
      share: "1.0%"
    },
    {
      roleZh: "浅灰分割辅助色",
      roleEn: "Light Divider Gray",
      cssVar: "--oc-border",
      hex: "#DCDCDC",
      share: "0.5%"
    },
    {
      roleZh: "柔和脚注辅助灰",
      roleEn: "Subtle Footer Gray",
      cssVar: "--oc-footer-gray",
      hex: "#AAAAAA",
      share: "0.5%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "32px",
      weight: "500",
      lineHeight: "42.6px (1.33)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 32px; font-weight: 500; line-height: 1.33; color: #000000;"
    },
    {
      level: "H2 Section",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "24px",
      weight: "500",
      lineHeight: "31.9px (1.33)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 24px; font-weight: 500; line-height: 1.33; color: #000000;"
    },
    {
      level: "Body Copy",
      detectedFamily: "-apple-system",
      freeAlternative: "Inter",
      size: "16px",
      weight: "400",
      lineHeight: "21.3px (1.33)",
      tracking: "0em",
      cssSnippet: "font-family: \"Inter\", system-ui, sans-serif; font-size: 16px; font-weight: 400; line-height: 1.33; color: #1A1A1A;"
    }
  ],
  measuredGeometry: [
    {
      targetZh: "电波橘文字链接强调",
      targetEn: "Broadcast Orange Text Link",
      radius: "4px",
      border: "none",
      shadow: "none",
      extra: "ink: #B85300 (AA+ light)",
      cssSnippet: "color: #B85300; text-decoration: none; font-weight: 500;"
    },
    {
      targetZh: "极简登录表单输入框",
      targetEn: "Minimal Auth Input Field",
      radius: "6px",
      border: "1px solid #DCDCDC",
      shadow: "none",
      extra: "bg: #FFFFFF · crisp edges",
      cssSnippet: "background: #FFFFFF; border: 1px solid #DCDCDC; border-radius: 6px; padding: 10px 12px;"
    },
    {
      targetZh: "原生深黑下载徽章框",
      targetEn: "Store Download Badge",
      radius: "8px",
      border: "1px solid #1A1A1A",
      shadow: "none",
      extra: "bg: #000000 · ink: #FFFFFF",
      cssSnippet: "background: #000000; color: #FFFFFF; border: 1px solid #1A1A1A; border-radius: 8px; padding: 8px 16px;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "橘色文字操作链接",
      targetEn: "Orange Action Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#B85300",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#8A3E00",
      transition: "150ms ease",
      cssSnippet: ".oc-link { color: #B85300; transition: color 150ms ease; }\n.oc-link:hover { color: #8A3E00; text-decoration: underline; }"
    },
    {
      targetZh: "极简描边提交按钮",
      targetEn: "Outlined Submit Button",
      restBg: "#FFFFFF",
      restBorder: "#B85300",
      restColor: "#B85300",
      hoverBg: "#B85300",
      hoverBorder: "#B85300",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".oc-btn { background: #FFFFFF; border: 1px solid #B85300; color: #B85300; border-radius: 6px; transition: all 150ms ease; }\n.oc-btn:hover { background: #B85300; color: #FFFFFF; }"
    }
  ]
};
