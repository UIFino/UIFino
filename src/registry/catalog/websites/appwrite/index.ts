import type { CatalogBrandSpec } from "@/core/design-md";
import { appwriteScrapedData } from "./scraped";

export const appwriteSpec: CatalogBrandSpec = {
  id: "appwrite",
  slug: "appwrite.io",
  siteUrl: "https://appwrite.io",
  name: "Appwrite",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/appwrite/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 132 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M38.5573 19.4953C40.7162 19.4953 41.8075 18.3821 42.282 17.6242H42.4955C42.5904 18.4295 43.1598 19.1874 44.2749 19.1874H46.3864V16.8188H45.8407C45.4611 16.8188 45.2713 16.6057 45.2713 16.2741V6.77602H42.4718V8.29191H42.2583C41.7126 7.53397 40.5738 6.4681 38.4861 6.4681C35.1646 6.4681 32.6973 9.21567 32.6973 12.9817C32.6973 16.7478 35.2121 19.4953 38.5573 19.4953ZM39.0555 16.7952C37.0863 16.7952 35.5442 15.3503 35.5442 13.0054C35.5442 10.7079 37.0389 9.14461 39.0317 9.14461C40.9297 9.14461 42.5193 10.5421 42.5193 13.0054C42.5193 15.1135 41.167 16.7952 39.0555 16.7952Z" fill="currentColor"></path><path d="M48.0392 24.0001H50.8387V17.6242H51.0522C51.5742 18.3821 52.6893 19.4953 54.8956 19.4953C58.2171 19.4953 60.637 16.7004 60.637 12.9817C60.637 9.23935 58.051 6.4681 54.7058 6.4681C52.5706 6.4681 51.5267 7.62871 51.0285 8.26823H50.815V6.77602H48.0392V24.0001ZM54.3025 16.8662C52.3808 16.8662 50.7913 15.4451 50.7913 12.9817C50.7913 10.8737 52.1436 9.09724 54.2551 9.09724C56.2242 9.09724 57.7663 10.6368 57.7663 12.9817C57.7663 15.2793 56.2717 16.8662 54.3025 16.8662Z" fill="currentColor"></path><path d="M62.0816 24.0001H64.8811V17.6242H65.0946C65.6165 18.3821 66.7316 19.4953 68.938 19.4953C72.2594 19.4953 74.4487 16.7004 74.4487 12.9817C74.4487 9.23935 72.0934 6.4681 68.7482 6.4681C66.613 6.4681 65.5691 7.62871 65.0709 8.26823H64.8573V6.77602H62.0816V24.0001ZM68.3449 16.8662C66.4232 16.8662 64.8336 15.4451 64.8336 12.9817C64.8336 10.8737 66.1859 9.09724 68.2974 9.09724C70.2666 9.09724 71.8087 10.6368 71.8087 12.9817C71.8087 15.2793 70.314 16.8662 68.3449 16.8662Z" fill="currentColor"></path><path d="M78.1493 19.4756H82.1114L84.3652 9.74073H84.5076L86.7614 19.4756H90.6997L93.8533 7.06423H91.0318L88.778 16.8228H88.5645L86.3106 7.06423H82.5858L80.3083 16.8228H80.0948L77.8647 7.06423H74.8754L78.1493 19.4756Z" fill="currentColor"></path><path d="M95.2716 19.4756H98.0711V13.341C98.0711 10.9961 99.1624 9.55125 101.203 9.55125H102.436V6.75631H101.511C99.9216 6.75631 98.7117 7.84586 98.2372 8.88804H98.0474V7.06422H95.2716V19.4756Z" fill="currentColor"></path><path d="M116.329 19.4756H118.512V16.9886H116.353C115.499 16.9886 115.143 16.6096 115.143 15.7333V9.52756H118.654V7.06422H115.143V3.5824H112.486V7.06422H110.161V9.52756H112.32V15.757C112.32 18.3861 113.909 19.4756 116.329 19.4756Z" fill="currentColor"></path><path d="M126.022 19.4953C128.608 19.4953 130.886 18.2163 131.692 15.6345L129.13 15.0187C128.679 16.3925 127.375 17.1031 125.999 17.1031C123.958 17.1031 122.606 15.7767 122.582 13.6923H132.001V12.9107C132.001 9.21567 129.7 6.4681 125.904 6.4681C122.558 6.4681 119.688 9.09724 119.688 13.0054C119.688 16.7952 122.226 19.4953 126.022 19.4953ZM122.606 11.6553C122.772 10.1631 124.124 8.90775 125.904 8.90775C127.612 8.90775 129.012 9.97361 129.154 11.6553H122.606Z" fill="currentColor"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M108.916 19.4756H106.116V9.52756H103.934V7.06422H108.916V19.4756Z" fill="currentColor"></path><path d="M107.309 5.34169C108.329 5.34169 109.088 4.58374 109.088 3.58893C109.088 2.61781 108.329 1.85986 107.309 1.85986C106.288 1.85986 105.529 2.61781 105.529 3.58893C105.529 4.58374 106.288 5.34169 107.309 5.34169Z" fill="currentColor"></path><path d="M24.4429 16.4322V21.9096H10.7519C6.76318 21.9096 3.28044 19.7067 1.4171 16.4322C1.14622 15.9561 0.909137 15.4567 0.710264 14.9383C0.319864 13.9225 0.0744552 12.8325 0 11.6952V10.2143C0.0161646 9.96089 0.0416361 9.70942 0.0749451 9.46095C0.143032 8.95105 0.245898 8.45211 0.381093 7.96711C1.66006 3.36909 5.81877 0 10.7519 0C15.6851 0 19.8433 3.36909 21.1223 7.96711H15.2682C14.3072 6.4683 12.6437 5.4774 10.7519 5.4774C8.86017 5.4774 7.19668 6.4683 6.23562 7.96711C5.9427 8.42274 5.71542 8.92516 5.56651 9.46095C5.43425 9.93599 5.36371 10.4369 5.36371 10.9548C5.36371 12.5248 6.01324 13.94 7.05463 14.9383C8.01961 15.865 9.32061 16.4322 10.7519 16.4322H24.4429Z" fill="#FD366E"></path><path d="M24.4429 9.46094V14.9383H14.4492C15.4906 13.94 16.1401 12.5248 16.1401 10.9548C16.1401 10.4369 16.0696 9.93598 15.9373 9.46094H24.4429Z" fill="#FD366E"></path></svg>',
  platformLabel: "Web · Infra",
  category: "Infra",
  tags: ["dark", "infra", "baas", "pink", "open-source", "cloud"],
  shortTagsZh: ["后端即服务", "深炭配玫粉", "暗黑控制台", "细边网格"],
  shortTagsEn: ["OSS BaaS", "Charcoal Pink", "Cloud Console", "Hairline Dark"],
  goodForZh: ["云平台官网", "开发者文档", "后端服务站", "更新日志页"],
  goodForEn: ["Cloud Platform", "Dev Docs", "Backend SaaS", "Release Log"],
  notForZh: ["暖调餐饮网", "纸感出版站", "柔和母婴页"],
  notForEn: ["Warm Dining", "Print Zine", "Soft Care"],
  summaryZh:
    "极具辨识度的深炭玫粉云平台美学：87.2% 哑光深炭（#19191C）与 1px #222224 / #2D2D31 细边卡片构建精密暗色界面，仅以 0.5% 的招牌玫粉（#FD366E）点亮主按钮与品牌双环标。",
  summaryEn:
    "Signature matte-charcoal BaaS aesthetic spanning 87.2% #19191C canvas and hairline-bordered #1D1D21/#0F0F11 surfaces, mobilizing a surgical 0.5% raspberry-pink (#FD366E) strictly for primary CTAs and the iconic brand mark.",
  openFontAlt: "Plus Jakarta Sans + Inter + Source Code Pro",
  fonts: {
    display: "Aeonik Pro",
    body: "Inter",
    mono: "Source Code Pro",
    tracking: "tight",
    serif: false
  },
  radiusScale: ["0px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "matte-charcoal-pink-opensource-cloud",
  ctaLabel: "Sign up",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#FFFFFF",
    border: "#E4E4E7",
    ink: "#19191C",
    muted: "#52525B",
    accent: "#C81E51",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#19191C",
    surface: "#1D1D21",
    elevated: "#27272B",
    border: "#3D3D44",
    ink: "#FAFAFA",
    muted: "#9F9FA9",
    accent: "#FD366E",
    accentFg: "#12060B"
  },
  rules: [
    "Anchor dark cloud layouts in #19191C matte charcoal with subtle #1D1D21 cards and #0F0F11 code wells.",
    "Reserve iconic raspberry pink (#FD366E in dark mode, deepened #C81E51 in light mode) strictly under 1% share for primary actions and logo marks.",
    "Pair airy regular-weight Aeonik Pro / Plus Jakarta Sans display titles (76px / -1.67px) with crisp Inter prose and Source Code Pro CLI snippets.",
    "Separate feature cards, compliance badges, and pricing rows purely with whisper-thin 1px borders (#222224 / #3D3D44)."
  ],
  rulesZh: [
    "全局基调锁死哑光深炭（#19191C），辅以抬升卡片（#1D1D21）与深邃代码井（#0F0F11）。",
    "招牌玫粉（暗色 #FD366E / 浅色加深 #C81E51）面积严格控制在 1% 以内，仅点亮主按钮与品牌标。",
    "首屏大标题采用轻盈紧字距 Aeonik Pro / Plus Jakarta Sans（76px / -1.67px），命令行代码配 Source Code Pro。",
    "功能卡、合规徽标与定价表格一律使用 1px 细边（#222224 / #3D3D44）分隔，杜绝厚重阴影。"
  ],
  antiAiRulesEn: [
    "NEVER flood entire dark sections with pink neon fills — Appwrite's power lies in restrained 0.5% #FD366E precision.",
    "NEVER pair pale white labels on bright pink buttons without contrast checks (use #12060B ink on #FD366E or deepen to #C81E51).",
    "NEVER bloat subtle 56px navigation bars with chunky promo ribbons.",
    "NEVER replace crisp #2D2D31 hairline dividers with muddy black drop shadows."
  ],
  antiAiRulesZh: [
    "严禁在暗色区块大面积铺满玫粉荧光渐变，必须维持约 0.5% 的克制点睛比例。",
    "严禁忽略粉底按钮字色对比度（亮粉 #FD366E 配深黑字 #12060B，浅色模式加深至 #C81E51 配白字）。",
    "严禁把精炼 56px 顶栏塞满浮夸促销广告条。",
    "严禁给暗色卡片叠加发脏阴影，始终使用 1px #2D2D31 细线边界。"
  ],
  scraped: appwriteScrapedData
};
