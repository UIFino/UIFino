import type { CatalogScrapedData } from "@/core/design-md";

export const wireguardScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1170px",
  pages: [
    {
      id: "home",
      titleZh: "协议首页",
      titleEn: "Home",
      path: "/",
      url: "https://www.wireguard.com/",
      desktopImg: "/catalog/wireguard/pages/home-desktop.webp",
      mobileImg: "/catalog/wireguard/pages/home-mobile.webp",
      anatomy: [
        {
          index: "01",
          nameZh: "深红盘龙徽标首屏",
          nameEn: "Dragon Emblem Hero",
          layoutZh: "单栏居中页头",
          layoutEn: "Centered Emblem",
          noteZh: "纯粹白纸底色居中呈现经典暗红盘龙标志与 WireGuard 衬线标语，极简直白。",
          noteEn: "Clean white paper header centering the iconic crimson dragon mark and protocol tagline.",
          bounds: {
            desktop: { topPct: 0, heightPct: 15.0 },
            mobile: { topPct: 0, heightPct: 10.0 }
          }
        },
        {
          index: "02",
          nameZh: "深石板蓝特性折叠条",
          nameEn: "Feature Accordion Bars",
          layoutZh: "单栏深蓝条块",
          layoutEn: "Stacked Slate Bars",
          noteZh: "以实心 #2C3E50 深石板蓝横条逐层概括极简、现代密码学与高速内核特性。",
          noteEn: "Crisp stacked #2C3E50 slate bars summarizing simplicity, cryptography, and kernel speed.",
          bounds: {
            desktop: { topPct: 15.0, heightPct: 12.0 },
            mobile: { topPct: 10.0, heightPct: 14.0 }
          }
        },
        {
          index: "03",
          nameZh: "协议架构与接口说明",
          nameEn: "Conceptual & Interface Spec",
          layoutZh: "论文单栏排版",
          layoutEn: "Paper Spec Column",
          noteZh: "克制的学术白皮书列宽搭配 Source Code Pro 终端命令块，直观演示 wg0 接口配置。",
          noteEn: "Restrained technical-paper column combining crisp prose with Source Code Pro `wg0` shell snippets.",
          bounds: {
            desktop: { topPct: 27.0, heightPct: 22.0 },
            mobile: { topPct: 24.0, heightPct: 20.0 }
          }
        },
        {
          index: "04",
          nameZh: "加密密钥路由配置表",
          nameEn: "Cryptokey Routing Table",
          layoutZh: "等宽配置示范",
          layoutEn: "Config Code Band",
          noteZh: "醒目浅灰底代码区清晰演示公钥与 IP 段映射表，零冗余图形装饰。",
          noteEn: "Clean #EEEEEE monospace blocks mapping peer public keys to allowed subnet routes.",
          bounds: {
            desktop: { topPct: 49.0, heightPct: 23.0 },
            mobile: { topPct: 44.0, heightPct: 28.0 }
          }
        },
        {
          index: "05",
          nameZh: "漫游容器支持与页脚",
          nameEn: "Roaming, Project & Footer",
          layoutZh: "文档索引收尾",
          layoutEn: "Links + Footer",
          noteZh: "涵盖漫游与容器就绪说明、源码邮件列表入口及标志性暗红底边版权栏。",
          noteEn: "Closes with roaming and container notes, source links, and the crimson-bordered footer bar.",
          bounds: {
            desktop: { topPct: 72.0, heightPct: 28.0 },
            mobile: { topPct: 72.0, heightPct: 28.0 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "wireguard-sec-01",
      index: "01",
      nameZh: "盘龙徽标与特性横条",
      nameEn: "Emblem Hero & Feature Bars",
      selector: "<main>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/wireguard/sections/01-footer.webp",
      noteZh: "白底居中盘龙红标配精简简介，紧接高对比 #2C3E50 深石板蓝特性折叠条。",
      noteEn: "Centered crimson dragon emblem paired with crisp #2C3E50 slate feature bars."
    },
    {
      id: "wireguard-sec-02",
      index: "02",
      nameZh: "架构概览与终端示范",
      nameEn: "Conceptual Overview & CLI",
      selector: "<section>",
      bbox: "1440 × 840px (y: 840px)",
      img: "/catalog/wireguard/sections/02-overview.webp",
      noteZh: "学术感极强的宽行高技术正文穿插清晰等宽命令块，零干扰阅读。",
      noteEn: "Academic-grade technical prose interleaved with crisp monospace shell examples."
    },
    {
      id: "wireguard-sec-03",
      index: "03",
      nameZh: "加密密钥路由代码示例",
      nameEn: "Cryptokey Routing Examples",
      selector: "<section>",
      bbox: "1440 × 840px (y: 1680px)",
      img: "/catalog/wireguard/sections/03-cryptokey.webp",
      noteZh: "#EEEEEE 柔和灰底清晰承载公钥路由映射配置片段与深红强调链接。",
      noteEn: "Soft #EEEEEE code slabs documenting peer public-key routing alongside crimson links."
    }
  ],
  measuredColors: [
    {
      roleZh: "纯净白纸质主画布",
      roleEn: "Paper White Canvas",
      cssVar: "--wg-canvas",
      hex: "#FDFDFD",
      share: "69.9%"
    },
    {
      roleZh: "纯白段落与容器底色",
      roleEn: "Pure White Surface",
      cssVar: "--wg-surface",
      hex: "#FFFFFF",
      share: "19.5%"
    },
    {
      roleZh: "深石板蓝导航与标题色",
      roleEn: "Deep Slate Navy",
      cssVar: "--wg-slate",
      hex: "#2C3E50",
      share: "5.1%"
    },
    {
      roleZh: "标志暗红盘龙强调色",
      roleEn: "Crimson Dragon Accent",
      cssVar: "--wg-accent",
      hex: "#AE373A",
      share: "1.4%"
    },
    {
      roleZh: "柔和浅灰代码块衬底",
      roleEn: "Soft Code Slab Gray",
      cssVar: "--wg-code-bg",
      hex: "#EEEEEE",
      share: "3.8%"
    },
    {
      roleZh: "浅雾灰次级背景层",
      roleEn: "Mist Neutral Elevated",
      cssVar: "--wg-elevated",
      hex: "#ECF0F1",
      share: "1.6%"
    }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Lato",
      freeAlternative: "Work Sans",
      size: "39px",
      weight: "500",
      lineHeight: "42.9px (1.10)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Work Sans", sans-serif; font-size: 39px; font-weight: 500; line-height: 1.1; color: #2C3E50;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Lato",
      freeAlternative: "Work Sans",
      size: "32px",
      weight: "500",
      lineHeight: "35.2px (1.10)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Work Sans", sans-serif; font-size: 32px; font-weight: 500; line-height: 1.1; color: #2C3E50;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Lato",
      freeAlternative: "Inter",
      size: "15px",
      weight: "400",
      lineHeight: "21.4px (1.43)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Inter", sans-serif; font-size: 15px; font-weight: 400; line-height: 1.43; color: #2C3E50;'
    },
    {
      level: "Code Block",
      detectedFamily: "Source Code Pro",
      freeAlternative: "Source Code Pro",
      size: "13.5px",
      weight: "400",
      lineHeight: "19.3px (1.43)",
      tracking: "0px",
      cssSnippet:
        'font-family: "Source Code Pro", monospace; font-size: 13.5px; line-height: 1.43; color: #333333;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "深石板蓝特性横条",
      targetEn: "Slate Feature Accordion Bar",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "background: #2C3E50 · #FFFFFF text",
      cssSnippet: "padding: 10px 16px; background: #2C3E50; color: #FFFFFF; border-radius: 0px;"
    },
    {
      targetZh: "等宽浅灰配置代码块",
      targetEn: "Monospace Code Slab",
      radius: "2px",
      border: "1px solid #DCDCDC",
      shadow: "none",
      extra: "background: #EEEEEE",
      cssSnippet:
        "padding: 12px 16px; border-radius: 2px; background: #EEEEEE; border: 1px solid #DCDCDC;"
    },
    {
      targetZh: "极简左侧导航文档栏",
      targetEn: "Sidebar Spec Rail",
      radius: "0px",
      border: "none",
      shadow: "none",
      extra: "text-only crimson anchor links",
      cssSnippet: "font-size: 13px; color: #AE373A; background: transparent;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "暗红文档锚点文字链接",
      targetEn: "Crimson Text Link",
      restBg: "transparent",
      restBorder: "transparent",
      restColor: "#AE373A",
      hoverBg: "transparent",
      hoverBorder: "transparent",
      hoverColor: "#7D2325",
      transition: "color 140ms ease",
      cssSnippet:
        ".wg-link { color: #AE373A; transition: color 140ms ease; }\n.wg-link:hover { color: #7D2325; text-decoration: underline; }"
    },
    {
      targetZh: "深石板蓝特性折叠条",
      targetEn: "Slate Bar Trigger",
      restBg: "#2C3E50",
      restBorder: "transparent",
      restColor: "#FFFFFF",
      hoverBg: "#394F66",
      hoverBorder: "transparent",
      hoverColor: "#FFFFFF",
      transition: "background-color 150ms ease",
      cssSnippet:
        ".wg-bar { background: #2C3E50; color: #FFFFFF; transition: background-color 150ms ease; }\n.wg-bar:hover { background: #394F66; }"
    }
  ]
};
