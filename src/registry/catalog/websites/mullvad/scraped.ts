import type { CatalogScrapedData } from "@/core/design-md";

export const mullvadScrapedData: CatalogScrapedData = {
  capturedAt: "2026-12-26",
  containerMaxWidth: "1248px",
  pages: [
    {
      id: "home",
      titleZh: "产品首页",
      titleEn: "Home",
      path: "/",
      url: "https://mullvad.net/en",
      desktopImg: "/catalog/mullvad/pages/home-desktop.webp",
      mobileImg: "/catalog/mullvad/pages/home-mobile.jpg",
      anatomy: [
        {
          index: "01",
          nameZh: "瑞典海军蓝顶栏",
          nameEn: "Swedish Navy Header",
          layoutZh: "单行三段式",
          layoutEn: "3-Zone Bar",
          noteZh: "深海军蓝（#192E45）实色顶栏，左置经典鼹鼠徽章与字标，右列直白无衬线导航、定价与黄边登录入口。",
          noteEn: "Solid Swedish navy (#192E45) bar pairing the iconic mole badge and wordmark with direct links and a flat yellow-bordered login button.",
          bounds: {
            desktop: { topPct: 0, heightPct: 1 },
            mobile: { topPct: 0, heightPct: 0.72 }
          }
        },
        {
          index: "02",
          nameZh: "反监控首屏与漫画插画",
          nameEn: "Privacy Hero & Artwork",
          layoutZh: "双栏接横幅",
          layoutEn: "Hero + Art Band",
          noteZh: "80px 高冲击力白字宣言搭配亮黄（#DDCA00）零圆角直角双钮，下方无缝衔接全宽反监控讽刺漫画横幅。",
          noteEn: "Bold 80px white headline with zero-radius safety-yellow (#DDCA00) CTAs sitting directly above a full-bleed anti-surveillance illustration.",
          bounds: {
            desktop: { topPct: 1, heightPct: 18.5 },
            mobile: { topPct: 0.72, heightPct: 18.28 }
          }
        },
        {
          index: "03",
          nameZh: "短片导语与隐私主张",
          nameEn: "Short Film & Manifesto",
          layoutZh: "深蓝接灰白",
          layoutEn: "Navy + Light Band",
          noteZh: "深钢蓝（#294D73）宣传短片导语无缝过渡至浅灰（#F3F3F4）反大规模监控长宣言，以高反差纯色块切分阅读章。",
          noteEn: "Steel-blue (#294D73) short-film promo shifting sharply to a cool light-gray (#F3F3F4) civic-privacy manifesto.",
          bounds: {
            desktop: { topPct: 19.5, heightPct: 20.5 },
            mobile: { topPct: 19, heightPct: 17.5 }
          }
        },
        {
          index: "04",
          nameZh: "统一 €5 透明定价区",
          nameEn: "Flat €5 Pricing Module",
          layoutZh: "双栏价格卡",
          layoutEn: "Split €5 Card",
          noteZh: "深海军蓝底板左述 VPN 保护原理，右置纯白极简直角价格卡突出终身 €5/月扁平收费与全平台兼容性行。",
          noteEn: "Navy section pairing plain-language VPN copy with a crisp white flat-rate €5/month card and cross-platform compatibility bar.",
          bounds: {
            desktop: { topPct: 40, heightPct: 16.5 },
            mobile: { topPct: 36.5, heightPct: 19.5 }
          }
        },
        {
          index: "05",
          nameZh: "隐私浏览器与科普卡",
          nameEn: "Browser & Guide Cards",
          layoutZh: "图文接三卡",
          layoutEn: "Browser + 3 Cards",
          noteZh: "浅灰画布依次呈现实拍窗口化的 Mullvad Browser 与三列等高科普阅读卡，统一搭配直角深蓝/亮黄按钮。",
          noteEn: "Light-gray canvas pairing a Mullvad Browser screenshot mockup with a three-column row of educational privacy guide cards.",
          bounds: {
            desktop: { topPct: 56.5, heightPct: 27.5 },
            mobile: { topPct: 56, heightPct: 19.5 }
          }
        },
        {
          index: "06",
          nameZh: "警示黄收口与暗色页脚",
          nameEn: "Yellow CTA & Dark Footer",
          layoutZh: "亮黄接页脚",
          layoutEn: "Yellow + Footer",
          noteZh: "先以高饱和警示黄（#DDCA00）全幅宣言横幅收口，再落入 #192E45 海军蓝四列目录与语言切换页脚。",
          noteEn: "High-impact safety-yellow (#DDCA00) closing banner descending into a clean #192E45 four-column directory and language footer.",
          bounds: {
            desktop: { topPct: 84, heightPct: 16 },
            mobile: { topPct: 75.5, heightPct: 24.5 }
          }
        }
      ]
    }
  ],
  sections: [
    {
      id: "mullvad-sec-01",
      index: "01",
      selector: "<div>",
      bbox: "1440 × 840px (y: 0px)",
      img: "/catalog/mullvad/sections/01-div.webp",
      nameZh: "瑞典海军蓝首屏与直角双钮",
      nameEn: "Navy Hero & Sharp Yellow CTAs",
      noteZh: "80px 锐利白字主标与零圆角亮黄（#DDCA00）按钮配深蓝线框，直白有力呈现公民隐私立场。",
      noteEn: "80px bold white headline paired with zero-radius safety-yellow (#DDCA00) CTAs over deep Swedish navy."
    },
    {
      id: "mullvad-sec-02",
      index: "02",
      selector: "<section>",
      bbox: "1440 × 1243px (y: 3108px)",
      img: "/catalog/mullvad/sections/04-vpn-pricing.webp",
      nameZh: "€5/月单一透明定价卡",
      nameEn: "Flat €5/Month Pricing Card",
      noteZh: "反套路单一月费卡片醒目居右，底部横排 Windows、macOS、Linux、iOS 与 Android 原生支持徽标。",
      noteEn: "No-gimmick single-rate pricing card set crisply against navy above a horizontal platform-support bar."
    },
    {
      id: "mullvad-sec-03",
      index: "03",
      selector: "<article>",
      bbox: "1440 × 840px (y: 5923px)",
      img: "/catalog/mullvad/sections/02-article.webp",
      nameZh: "三列隐私科普文章卡",
      nameEn: "3-Col Privacy Guide Cards",
      noteZh: "浅灰背景上的三张等高纯白卡片，顶置品牌标识图标，底置直角海军蓝阅读按钮。",
      noteEn: "Three balanced white educational cards on soft gray anchored by flat navy square-cornered action buttons."
    },
    {
      id: "mullvad-sec-04",
      index: "04",
      selector: "<section>",
      bbox: "1440 × 622px (y: 6526px)",
      img: "/catalog/mullvad/sections/05-yellow-banner.webp",
      nameZh: "警示黄全幅收口横幅",
      nameEn: "Safety-Yellow Closing Banner",
      noteZh: "整屏饱和警示黄（#DDCA00）配深海军蓝重磅宣言，构成极其强烈的北欧公共倡导视觉记忆点。",
      noteEn: "Full-width #DDCA00 safety-yellow banner carrying heavy navy advocacy typography and a crisp outline CTA."
    },
    {
      id: "mullvad-sec-05",
      index: "05",
      selector: "<footer>",
      bbox: "1440 × 610px (y: 7160px)",
      img: "/catalog/mullvad/sections/03-footer.webp",
      nameZh: "海军蓝四列目录页脚",
      nameEn: "Navy 4-Column Footer",
      noteZh: "深蓝底板整洁收束产品、政策、透明度地址、社媒与多语言下拉选择器。",
      noteEn: "Structured navy footer uniting product links, privacy policies, physical transparency address, and language switcher."
    }
  ],
  measuredColors: [
    { roleZh: "瑞典海军蓝主底", roleEn: "Swedish Navy Canvas", cssVar: "--brand-canvas", hex: "#192E45", share: "30.3%" },
    { roleZh: "冷灰阅读底层", roleEn: "Cool Light Gray", cssVar: "--brand-light", hex: "#F3F3F4", share: "21.1%" },
    { roleZh: "雾白过渡层", roleEn: "Soft Off-White", cssVar: "--brand-offwhite", hex: "#F5F5F5", share: "16.9%" },
    { roleZh: "钢蓝次主章节色", roleEn: "Steel Blue Section", cssVar: "--brand-steel", hex: "#294D73", share: "16.8%" },
    { roleZh: "纯黑重墨插画底", roleEn: "Near-Black Contrast", cssVar: "--brand-ink-dark", hex: "#1A1A1A", share: "6.3%" },
    { roleZh: "警示黄核心强调", roleEn: "Safety Yellow Accent", cssVar: "--brand-accent", hex: "#DDCA00", share: "4.1%" }
  ],
  measuredTypography: [
    {
      level: "H1 Hero",
      detectedFamily: "Source Sans Pro",
      freeAlternative: "IBM Plex Sans",
      size: "80px",
      weight: "600",
      lineHeight: "80px (1.00)",
      tracking: "0em",
      cssSnippet: 'font-family: "IBM Plex Sans", sans-serif; font-size: 80px; font-weight: 600; line-height: 1; color: #FFFFFF;'
    },
    {
      level: "H2 Section",
      detectedFamily: "Source Sans Pro",
      freeAlternative: "IBM Plex Sans",
      size: "20px",
      weight: "600",
      lineHeight: "30px (1.50)",
      tracking: "-0.015em",
      cssSnippet: 'font-family: "IBM Plex Sans", sans-serif; font-size: 20px; font-weight: 600; line-height: 1.5; letter-spacing: -0.015em; color: #FFFFFF;'
    },
    {
      level: "H3 Card Title",
      detectedFamily: "Source Sans Pro",
      freeAlternative: "IBM Plex Sans",
      size: "18px",
      weight: "600",
      lineHeight: "27px (1.50)",
      tracking: "0em",
      cssSnippet: 'font-family: "IBM Plex Sans", sans-serif; font-size: 18px; font-weight: 600; line-height: 1.5; color: #FFFFFF;'
    },
    {
      level: "Body Copy",
      detectedFamily: "Open Sans",
      freeAlternative: "IBM Plex Sans",
      size: "18px",
      weight: "400",
      lineHeight: "27px (1.50)",
      tracking: "0em",
      cssSnippet: 'font-family: "IBM Plex Sans", sans-serif; font-size: 18px; font-weight: 400; line-height: 1.5; color: #FFFFFF;'
    }
  ],
  measuredGeometry: [
    {
      targetZh: "警示黄直角主按钮（Mullvad VPN）",
      targetEn: "Sharp Safety-Yellow Primary CTA",
      radius: "0px",
      border: "2px solid #DDCA00",
      shadow: "none",
      extra: "height: 61px · padding: 0 32px · fg: #192E45",
      cssSnippet: "height: 61px; padding: 0 32px; border-radius: 0; background: #DDCA00; border: 2px solid #DDCA00; color: #192E45; font-weight: 600;"
    },
    {
      targetZh: "透明粗描边直角次按钮",
      targetEn: "Sharp Outlined Secondary CTA",
      radius: "0px",
      border: "2px solid #FFFFFF",
      shadow: "none",
      extra: "bg: transparent · uppercase label",
      cssSnippet: "padding: 16px 28px; border-radius: 0; background: transparent; border: 2px solid #FFFFFF; color: #FFFFFF; text-transform: uppercase;"
    },
    {
      targetZh: "浅灰背景纯白科普/定价卡",
      targetEn: "Flat White Pricing & Guide Card",
      radius: "4px",
      border: "1px solid #DBDBDB",
      shadow: "none",
      extra: "bg: #FFFFFF · crisp civic grid",
      cssSnippet: "padding: 28px; border-radius: 4px; border: 1px solid #DBDBDB; background: #FFFFFF;"
    }
  ],
  hoverDiffs: [
    {
      targetZh: "警示黄直角主行动按钮",
      targetEn: "Safety-Yellow Primary CTA",
      restBg: "#DDCA00",
      restBorder: "#DDCA00",
      restColor: "#192E45",
      hoverBg: "#F0DC1A",
      hoverBorder: "#F0DC1A",
      hoverColor: "#192E45",
      transition: "150ms ease",
      cssSnippet: ".mullvad-cta { background: #DDCA00; color: #192E45; border: 2px solid #DDCA00; border-radius: 0; transition: background-color 150ms ease; }\n.mullvad-cta:hover { background: #F0DC1A; border-color: #F0DC1A; }"
    },
    {
      targetZh: "海军蓝科普卡阅读按钮",
      targetEn: "Navy Guide Card Button",
      restBg: "#192E45",
      restBorder: "#192E45",
      restColor: "#FFFFFF",
      hoverBg: "#294D73",
      hoverBorder: "#294D73",
      hoverColor: "#FFFFFF",
      transition: "150ms ease",
      cssSnippet: ".mullvad-btn-dark { background: #192E45; color: #FFFFFF; border-radius: 0; transition: background-color 150ms ease; }\n.mullvad-btn-dark:hover { background: #294D73; }"
    }
  ]
};
