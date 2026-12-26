import type { CatalogBrandSpec } from "@/core/design-md";
import { spikeScrapedData } from "./scraped";

export const spikeSpec: CatalogBrandSpec = {
  id: "spike",
  slug: "spikenow.com",
  siteUrl: "https://www.spikenow.com",
  name: "Spike",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/spike/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 32 31" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M26.9091 4.67035C23.9859 1.76122 20.0332 0.122621 15.9091 0.110352C13.3768 0.111574 10.8846 0.742533 8.65684 1.94642C6.42905 3.15031 4.53563 4.88934 3.14704 7.00694C1.75845 9.12454 0.918286 11.5542 0.70219 14.0773C0.486095 16.6003 0.90085 19.1375 1.90912 21.4604C2.08912 21.8604 2.27912 22.2504 2.48912 22.6404C2.65912 22.9504 2.78912 23.1604 2.98912 23.5004L2.39912 27.6704C2.35433 27.9183 2.35433 28.1724 2.39912 28.4204C2.48862 28.8549 2.73715 29.2403 3.09601 29.5011C3.45487 29.7619 3.8982 29.8794 4.33912 29.8304C4.51912 29.8304 4.68912 29.7704 4.85912 29.7404H4.96912L8.52912 28.9604C8.60912 28.9604 8.65912 28.9604 8.68912 28.9604H8.78912L9.51912 29.3104C9.73912 29.4104 9.95912 29.5204 10.1891 29.6104L10.3991 29.6804C10.6991 29.8004 11.0091 29.9204 11.3191 30.0104C12.1877 30.2817 13.0828 30.4594 13.9891 30.5404H14.2291L15.2291 30.6004H15.5591H16.3491C17.7647 30.6113 19.1738 30.409 20.5291 30.0004C20.6881 29.9791 20.8452 29.9456 20.9991 29.9004C21.2039 29.8261 21.3912 29.7104 21.5491 29.5604C21.6988 29.4035 21.8158 29.2183 21.893 29.0157C21.9703 28.8131 22.0064 28.5971 21.9991 28.3804C22.0044 28.1675 21.9664 27.9558 21.8873 27.7581C21.8082 27.5604 21.6898 27.3808 21.5391 27.2304C21.2257 26.918 20.8016 26.7419 20.3591 26.7404C20.1931 26.7466 20.0285 26.7734 19.8691 26.8204C18.7188 27.2087 17.5132 27.408 16.2991 27.4104H15.6791C14.331 27.407 12.994 27.1667 11.7291 26.7004L11.4691 26.6004C11.0246 26.4181 10.5905 26.2111 10.1691 25.9804L9.70912 25.7204C9.37794 25.5057 8.97554 25.4303 8.58912 25.5104L7.93912 25.6504L5.93912 26.0804L6.14912 24.4504C6.14912 24.1904 6.20912 23.9304 6.24912 23.6604C6.32975 23.1853 6.24129 22.697 5.99912 22.2804L5.70912 21.8104C5.4027 21.3222 5.12877 20.8145 4.88912 20.2904C4.06348 18.4582 3.71119 16.448 3.86458 14.4443C4.01797 12.4405 4.67213 10.5074 5.76703 8.82222C6.86193 7.13708 8.3625 5.75389 10.1311 4.79957C11.8996 3.84526 13.8795 3.35038 15.8891 3.36035C19.153 3.3777 22.2772 4.68638 24.5791 7.00035C26.3706 8.81854 27.5219 11.1702 27.8591 13.7004C27.9444 14.2833 27.9912 14.8712 27.9991 15.4604C27.9991 15.8704 27.9991 16.2804 27.9291 16.6804C27.8591 17.0804 27.6791 18.2904 27.6691 18.3404L27.6091 18.5904C27.6091 18.6604 27.5591 18.7304 27.5391 18.8004C27.4482 19.0065 27.3231 19.1959 27.1691 19.3604C26.8696 19.6381 26.4776 19.7949 26.0691 19.8004H25.9991C25.5879 19.7992 25.1932 19.6378 24.8991 19.3504C24.7413 19.197 24.6157 19.0135 24.5299 18.8109C24.444 18.6082 24.3995 18.3904 24.3991 18.1704C24.3888 18.0606 24.3888 17.9501 24.3991 17.8404C24.3991 17.8404 24.3991 17.6304 24.4491 17.5804C24.6262 16.8807 24.7169 16.162 24.7191 15.4404C24.7355 14.292 24.5239 13.1518 24.0965 12.0858C23.6691 11.0198 23.0344 10.0493 22.2291 9.23035C20.547 7.5567 18.272 6.61507 15.8991 6.61035C14.1458 6.61393 12.4335 7.14179 10.9825 8.12609C9.53153 9.11039 8.40804 10.5061 7.75649 12.134C7.10494 13.7618 6.95509 15.5472 7.32622 17.2609C7.69734 18.9745 8.57247 20.538 9.83912 21.7504C11.4132 23.2994 13.5307 24.1715 15.7391 24.1804H16.1891C18.3809 24.1469 20.4799 23.2902 22.0691 21.7804L22.3891 21.4404C22.4639 21.5285 22.5441 21.612 22.6291 21.6904C23.3692 22.4169 24.3293 22.8775 25.3591 23.0004C25.5423 23.0106 25.7259 23.0106 25.9091 23.0004H26.1491C27.3725 22.9843 28.5445 22.5055 29.4291 21.6604C29.9596 21.1466 30.3635 20.5168 30.6091 19.8204C30.7106 19.5282 30.7974 19.2312 30.8691 18.9304C31.0976 17.7736 31.2247 16.5992 31.2491 15.4204C31.2712 13.4307 30.8991 11.4564 30.1542 9.61132C29.4093 7.76625 28.3064 6.08696 26.9091 4.67035ZM19.7991 19.4204C18.7968 20.373 17.4718 20.9122 16.0891 20.9304H15.8091C14.4176 20.9269 13.084 20.3733 12.0991 19.3904C11.3006 18.6281 10.7485 17.6443 10.5139 16.5655C10.2793 15.4868 10.3729 14.3625 10.7828 13.3375C11.1926 12.3124 11.8998 11.4335 12.8134 10.8138C13.727 10.1941 14.8052 9.86205 15.9091 9.86035C17.4073 9.8643 18.8439 10.4569 19.9091 11.5104C20.9298 12.5808 21.49 14.0089 21.4694 15.4878C21.4489 16.9668 20.8492 18.3787 19.7991 19.4204Z" fill="url(#spike_grad)"/></path><defs><linearGradient id="spike_grad" x1="3.73912" y1="32.7604" x2="24.4591" y2="2.49035" gradientUnits="userSpaceOnUse"><stop offset="0.16" stop-color="#6800FF"/><stop offset="1" stop-color="#AE40C4"/></linearGradient></defs></svg>',
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["light", "conversational-email", "pastel", "violet", "ai"],
  shortTagsZh: ["桌面网站", "效率办公", "粉彩白底", "电光紫调"],
  shortTagsEn: ["Website", "Productivity", "Pastel Light", "Violet Glow"],
  goodForZh: ["对话邮件", "团队频道", "AI收件箱", "定价对比"],
  goodForEn: ["Chat Email", "Team Spaces", "AI Inbox", "Pricing Page"],
  notForZh: ["暗黑监控", "复古纸媒", "交易大厅"],
  notForEn: ["Dark NOC", "Print Media", "Trading Desk"],
  summaryZh:
    "以清爽纯白（#FFFFFF，59.6%）穿插薰衣草淡紫（#F0EBFA）、冰蓝（#EBF5FF）与纯黑高反差章节，点缀鲜明电光紫（#854DFF / #6A2DF2）胶囊按钮，演绎轻快现代的对话式 AI 邮箱官网。",
  summaryEn:
    "Fresh white canvas (#FFFFFF) rhythmically broken by pastel lavender (#F0EBFA), ice-blue (#EBF5FF), and stark black chapters accented with electric-violet pills for conversational AI email.",
  openFontAlt: "Plus Jakarta Sans + Inter + JetBrains Mono",
  fonts: {
    display: "Poppins",
    body: "Poppins",
    mono: "JetBrains Mono",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "12px", "16px", "20px", "9999px"],
  defaultRadius: "16px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "productivity-workspace",
  ctaLabel: "Try Spike Free",
  light: {
    canvas: "#FFFFFF",
    surface: "#F8F8F8",
    elevated: "#F0EBFA",
    border: "#E6E0F5",
    ink: "#000000",
    muted: "#5C5C5C",
    accent: "#6A2DF2",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0C0B0F",
    surface: "#16141C",
    elevated: "#221E2C",
    border: "#322C42",
    ink: "#FFFFFF",
    muted: "#B4AEBF",
    accent: "#A882FF",
    accentFg: "#0C0B0F"
  },
  rules: [
    "Anchor primary flow on crisp white (#FFFFFF) punctuated with pastel lavender (#F0EBFA) and one high-contrast black section.",
    "Use full pill buttons (9999px) filled in AA-safe electric violet (#6A2DF2) for primary actions.",
    "Keep card geometry friendly and rounded (16px–20px) with whisper-soft #E6E0F5 borders.",
    "Set expressive 59px/44px bold display headings with tight spacing alongside readable Inter body copy."
  ],
  rulesZh: [
    "以纯净白（#FFFFFF）为主体，穿插柔薰衣草淡紫（#F0EBFA）与单一纯黑章节拉开节奏。",
    "主按钮统一采用 9999px 胶囊形制与达标 AA 对比的电光紫（#6A2DF2）。",
    "卡片圆角保持友好圆润（16px–20px），配极轻的 #E6E0F5 描边。",
    "标题采用 59px / 44px 粗体紧凑排版，正文配高可读 Inter 无衬线。"
  ],
  antiAiRulesEn: [
    "NEVER drown pastel cards in muddy dark borders or harsh drop shadows.",
    "NEVER mix competing neon greens or reds into Spike's cohesive violet-pastel palette.",
    "NEVER shrink headline boldness; retain confident 700-weight display contrast.",
    "NEVER replace real chat-style email previews with generic cartoon mailboxes."
  ],
  antiAiRulesZh: [
    "严禁为粉彩功能卡叠加笨重深色边框或浓重外投影。",
    "严禁在柔和紫粉彩体系中混入杂乱高饱和青红霓虹色。",
    "严禁削弱标题粗度，须保留 700 字重的明快对比张力。",
    "严禁用泛化卡通邮箱插画替代真实的对话式收件箱界面。"
  ],
  scraped: spikeScrapedData
};
