import type { CatalogBrandSpec } from "@/core/design-md";
import { mullvadScrapedData } from "./scraped";

export const mullvadSpec: CatalogBrandSpec = {
  id: "mullvad",
  slug: "mullvad.net",
  siteUrl: "https://mullvad.net/en",
  name: "Mullvad VPN",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/mullvad/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 18.368 18.368" xmlns="http://www.w3.org/2000/svg" role="img"><path d="M0 9.184c0 5.075 4.116 9.184 9.184 9.184s9.184-4.109 9.184-9.184S14.259 0 9.184 0 0 4.108 0 9.184Z" fill-rule="evenodd" fill="#192e45"/><path d="m1.229 8.086.698-.974-.044 1.403.197-1.054c.581 1.178 2.007 2.806 3.308 3.679.138.094.255.196.335.298.167.066.334.102.501.131.088.015.182.022.27.03.087.006.181.006.269.006s.174-.007.261-.014c.088-.007.175-.022.262-.037.087-.014.175-.029.255-.058.087-.022.167-.043.254-.072.08-.022.167-.059.247-.088.08-.036.16-.065.24-.109.08-.043.16-.08.233-.123.08-.037.153-.088.233-.131.08-.044.152-.095.232-.138s.153-.095.226-.139c.072-.05.152-.094.225-.145.073-.05.153-.095.233-.145l.073-.044.036.022.523.349-.53-.138c-.051.058-.102.116-.16.174-.066.066-.138.131-.204.196-.073.059-.145.124-.225.175-.08.058-.153.109-.24.16-.16.102-.335.189-.517.262a4.057 4.057 0 0 1-.269.102c-.094.029-.181.058-.276.08-.094.021-.189.043-.284.058-.094.014-.189.021-.283.036-.19.007-.386.007-.575-.022-.094-.014-.189-.029-.283-.05a2.905 2.905 0 0 1-.27-.08 2.51 2.51 0 0 1-.443-.219s-.502.073-.298.451c.204.378.51.342.364.785-.102.24-.248.473-.408.691-.334.451-.858.85-.807 1.09 2.378 2.931 7.737 2.524 9.773-.094-.029-.378-.625-.56-1.04-1.483.117.036.291.087.291.08 0-.007-.494-.807-.516-.887l.32.022s-.422-.524-.436-.575l.429-.058s-.538-.618-.546-.669l.546.087-.597-.72h.284l-.334-.487a1.58 1.58 0 0 0-.175-.05l-.218-.066c-.815-.255-1.585-.487-2.327-.953-1.04-.647-1.97-1.44-2.669-2.058L5.97 5.89c-1.345-.102-2.61-.066-3.381.087l.494-.843-.756.909c-.051-.015-.066-.044-.066-.044l.051-1.12-.24 1.01a.558.558 0 0 0-.247-.05c-.334 0-.626.27-.603.604.017.258.203.53.509.581l-.502 1.062Z" fill="#d0933a" fill-rule="evenodd"/><path d="M2.072 5.875a.606.606 0 0 0-.852.549c0 .29.215.536.491.594l.02.006c.181-.058.545-.545.487-.85a.673.673 0 0 0-.146-.299Z" fill="#ffcc86" fill-rule="evenodd"/><path d="M8.53 3.534c.043 0 .087.007.13.029.117.05.204.182.233.356.036.211.007.458-.102.691-.16.371-.472.64-.734.64a.34.34 0 0 1-.124-.022c-.109-.043-.167-.145-.196-.225-.087-.218-.066-.538.058-.83.167-.37.473-.639.734-.639Zm0-.218c-.35 0-.735.32-.939.778-.152.342-.174.712-.065.996a.621.621 0 0 0 .313.35c.065.028.138.043.218.043.349 0 .734-.32.93-.778a1.44 1.44 0 0 0 .117-.822c-.044-.255-.175-.436-.364-.516a.395.395 0 0 0-.21-.051Z" fill="#1d2a3a"/><path d="M13.256 3.993a3.434 3.434 0 0 0-.824-.565c-.03-.015-.077-.03-.107-.061-.107-.046-.214-.107-.32-.153-.077-.03-.154-.061-.245-.076a5.762 5.762 0 0 0-2.367-.275c-1.832.198-2.779 1.053-2.779 1.053-.116.091-.21.181-.292.272.168-.022.347-.017.526.038.703.199 2.504 1.94 2.504 1.94l1.894 1.633 1.297 1.176.052.046.278.267.034.035c.649.41 1.074 1.535 1.334 2.46a.674.674 0 0 1 .394-.104h.006c.474 0 .865.441.865.991a.903.903 0 0 1-.018.162c.133-.435.22-.703.333-1.48.52-3.466-.962-6.046-2.565-7.36Z" fill="#da1522"/><path d="M14.641 11.679h-.006a.674.674 0 0 0-.394.104l-.003.001c-.29.168-.488.489-.488.886 0 .55.397.992.87.992.336 0 .608-.175.76-.496l.04-.087a.814.814 0 0 0 .055-.18l.013-.067a.903.903 0 0 0 .018-.162c0-.55-.391-.991-.865-.991ZM12.907 9.323l-.034-.035-.278-.267-.052-.046-1.297-1.176-1.894-1.634s-1.801-1.74-2.504-1.939a1.233 1.233 0 0 0-.58-.03 2.043 2.043 0 0 0-.794.305c-.691.475-.588 1.237-.574 1.323l.002.014.117.003c.174.015.507.053.776.141.37.122 2.32 1.603 3.74 2.428.535.305 1.253.641 1.894.9l1.385.47h.002l.094-.454-.003-.003Z" fill="#fff"/></svg>',
  platformLabel: "Web · Privacy-First VPN & Browser",
  category: "Security",
  tags: ["security", "vpn", "privacy", "navy", "yellow", "sharp", "nordic"],
  shortTagsZh: ["北欧隐私", "海军亮黄", "直角硬边", "极简透明"],
  shortTagsEn: ["Nordic VPN", "Navy Yellow", "Sharp Rects", "Flat Price"],
  goodForZh: ["隐私工具站", "公共倡导页", "安全软件页", "单价订阅站"],
  goodForEn: ["Privacy Tools", "Advocacy Sites", "VPN Services", "Flat-Rate SaaS"],
  notForZh: ["柔光美妆站", "拟物玻璃风", "奢华精品页"],
  notForEn: ["Beauty Shops", "Glassmorphism", "Luxury Goods"],
  summaryZh:
    "以瑞典海军蓝（#192E45）、钢蓝（#294D73）与冷灰（#F3F3F4）整块交替铺陈，配搭高饱和警示黄（#DDCA00）零圆角直角大按钮与反监控讽刺漫画，打造零废话的北欧硬核隐私倡导美学。",
  summaryEn:
    "Full-bleed blocks of Swedish navy (#192E45), steel blue (#294D73), and cool light gray (#F3F3F4) punctuated by sharp zero-radius safety-yellow (#DDCA00) CTAs and bold anti-surveillance artwork for unmistakable Nordic privacy clarity.",
  openFontAlt: "IBM Plex Sans + IBM Plex Mono",
  fonts: {
    display: "Source Sans Pro",
    body: "Open Sans",
    mono: "IBM Plex Mono",
    tracking: "0em",
    serif: false
  },
  radiusScale: ["0px", "2px", "4px"],
  defaultRadius: "0px",
  spacingScale: [4, 8, 16, 24, 32, 48, 64, 96],
  archetype: "nordic-navy-yellow-civic-privacy",
  ctaLabel: "Mullvad VPN",
  light: {
    canvas: "#F3F3F4",
    surface: "#FFFFFF",
    elevated: "#E6ECF2",
    border: "#C9D2DC",
    ink: "#192E45",
    muted: "#4A5562",
    accent: "#192E45",
    accentFg: "#DDCA00"
  },
  dark: {
    canvas: "#192E45",
    surface: "#213C59",
    elevated: "#294D73",
    border: "#3B648F",
    ink: "#FFFFFF",
    muted: "#C8D3DF",
    accent: "#DDCA00",
    accentFg: "#192E45"
  },
  rules: [
    "Alternate full-bleed solid color bands (#192E45 navy, #294D73 steel blue, #F3F3F4 cool gray, and #DDCA00 safety yellow) with zero ambient gradients or blurred blobs.",
    "Use crisp 0px square-cornered buttons with heavy 2px borders and uppercase labels to reinforce Mullvad's no-nonsense utilitarian voice.",
    "Always pair #DDCA00 safety-yellow button fills and banners with deep #192E45 navy ink for maximum outdoor-signage legibility.",
    "Present pricing honestly in one flat €5/month card without countdown timers, fake crossed-out tiers, or upsell ribbons."
  ],
  rulesZh: [
    "全站以纯色整幅色带（#192E45 海军蓝、#294D73 钢蓝、#F3F3F4 冷灰与 #DDCA00 警示黄）硬切分章节，拒绝柔光渐变与模糊光斑。",
    "所有主次按钮严守 0px 直角硬边与 2px 实线描边，配全大写简练文案凸显北欧实用主义气质。",
    "凡使用 #DDCA00 高饱和警示黄底色处必须搭配深海军蓝（#192E45）文字，确保如户外路牌般的高对比可读性。",
    "定价模块诚实展示单一 €5/月扁平卡片，严禁使用倒计时、划线原价或诱导升档徽标。"
  ],
  antiAiRulesEn: [
    "NEVER round buttons into soft pills; Mullvad's civic voice demands uncompromising 0px sharp rectangles.",
    "NEVER add floating glassmorphic cards, purple neon glows, or generic 3D padlock illustrations.",
    "NEVER place white text over #DDCA00 safety yellow; always use deep #192E45 navy ink.",
    "NEVER clutter the single €5/month pricing statement with tiered SaaS matrices or fake 'Most Popular' badges."
  ],
  antiAiRulesZh: [
    "严禁把按钮改成圆润胶囊，必须保持 0px 硬朗直角强化公共倡导力量感。",
    "严禁堆砌毛玻璃悬浮卡、紫粉霓虹光晕或通用 3D 挂锁插画。",
    "严禁在 #DDCA00 警示黄底色上放置白字，必须使用 #192E45 深海军蓝前景字。",
    "严禁把极简单一 €5/月透明定价扩写成带“最受欢迎”诱导标的多档促销矩阵。"
  ],
  scraped: mullvadScrapedData
};
