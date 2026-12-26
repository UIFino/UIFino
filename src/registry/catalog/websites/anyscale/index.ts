import type { CatalogBrandSpec } from "@/core/design-md";
import { anyscaleScrapedData } from "./scraped";

export const anyscaleSpec: CatalogBrandSpec = {
  id: "anyscale",
  slug: "anyscale.com",
  siteUrl: "https://www.anyscale.com",
  name: "Anyscale",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/anyscale/cover.webp",
  logoSvg:
    '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 18L14 7L23 18H17.5L14 13.5L10.5 18H5Z" fill="currentColor"/><rect x="9" y="20" width="10" height="2.5" rx="1" fill="currentColor" opacity="0.55"/></svg>',
  platformLabel: "Web · Unified Distributed AI Compute (Ray)",
  category: "AI & LLM",
  tags: ["ai", "light", "distributed", "cobalt", "geometric"],
  shortTagsZh: ["桌面网站", "人工智能", "浅色主调", "钴蓝几何算力"],
  shortTagsEn: ["Website", "AI & LLM", "Light-First", "Cobalt Geometric Compute"],
  goodForZh: ["分布式计算平台官网", "多模态训练基建站", "硬核工程浅色架构", "清晰几何插画 B2B"],
  goodForEn: ["Distributed Compute Clouds", "Multimodal Training Infra", "Crisp Light Engineering Sites", "Geometric B2B Platforms"],
  notForZh: ["暗黑炫彩游戏站", "复古手工暖纸站", "重摄影生活方式站"],
  notForEn: ["Neon Gaming Portals", "Vintage Craft Sites", "Photography Lifestyle Brands"],
  summaryZh:
    "将 Ray 分布式 AI 算力的系统工程美感凝练为极致清爽的冰蓝与钴蓝视觉：#FAFAFA 浅灰画布搭配顶部 #0A0A3E 藏青公告带，以 52px Geist 600 精准用 #2563EB 钴蓝点亮关键业务词，右侧以层叠 #CDE1FF 冰蓝与半透明白几何块抽象呈现多云集群编排，4px 锐洁按钮与 1px 细灰网格理性干练。",
  summaryEn:
    "Crisp distributed-compute clarity: a #FAFAFA light canvas anchored by a #0A0A3E navy banner, pairing 52px Geist 600 headlines accented in #2563EB cobalt with layered #CDE1FF ice-blue geometric Ray compute blocks and sharp 4px buttons.",
  openFontAlt: "Geist + Inter + Geist Mono",
  fonts: {
    display: "Geist",
    body: "Inter",
    mono: "Geist Mono",
    tracking: "-0.03em",
    serif: false
  },
  radiusScale: ["0px", "4px", "6px", "8px"],
  defaultRadius: "4px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "cobalt-ice-geometric-compute-light",
  ctaLabel: "Start for free",
  light: {
    canvas: "#FAFAFA",
    surface: "#FFFFFF",
    elevated: "#F3F4F6",
    border: "#EBEBEB",
    ink: "#0A0A0A",
    muted: "#4D4D4D",
    accent: "#2563EB",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0E1017",
    surface: "#161616",
    elevated: "#1F2430",
    border: "#2B3140",
    ink: "#F8FAFC",
    muted: "#94A3B8",
    accent: "#60A5FA",
    accentFg: "#0A0A3E"
  },
  rules: [
    "Highlight only the core technical workload phrase inside the 52px Geist 600 headline using vivid #2563EB cobalt while keeping surrounding text sharp #0A0A0A.",
    "Pair light #FAFAFA/#FFFFFF engineering surfaces with layered pastel #CDE1FF ice-blue geometric block diagrams to communicate distributed Ray scalability cleanly.",
    "Stick to crisp 4px–6px button and card radii and 1px #EBEBEB borders to preserve disciplined systems-infrastructure credibility.",
    "Anchor the top edge with a slim #0A0A3E deep-navy announcement bar and close long pages on composed #161616 charcoal."
  ],
  rulesZh: [
    "在 52px Geist 600 利落标题中仅用高饱和 #2563EB 钴蓝精准点亮核心负载短语，其余文字严格保持高对比 #0A0A0A。",
    "用层叠 #CDE1FF 冰蓝与半透明白几何方块图谱具象表达 Ray 分布式并行计算，保持 #FAFAFA / #FFFFFF 画面通透。",
    "全站按钮与架构卡收紧在 4px–6px 锐洁圆角并配 1px #EBEBEB 细灰边框，传递可靠底层系统工程质感。",
    "顶部以窄幅 #0A0A3E 藏青公告带定调，页面底部以沉稳 #161616 深炭页脚收束。"
  ],
  antiAiRulesEn: [
    "NEVER drown Anyscale's bright #FAFAFA engineering clarity in dark-mode neon purple gradients.",
    "NEVER swap the clean layered #CDE1FF geometric block art for generic glowing 3D brains or stock server racks.",
    "NEVER turn sharp 4px developer CTAs into bloated glossy gradient pills.",
    "NEVER color entire paragraphs in cobalt blue—reserve #2563EB strictly for surgical phrase accents and primary actions."
  ],
  antiAiRulesZh: [
    "严禁把通透理性的 #FAFAFA 冰蓝工程视觉改成俗套暗黑霓虹紫渐变。",
    "严禁把优雅克制的 #CDE1FF 层叠算力几何方块换成发光科幻大脑或陈旧机房图库。",
    "严禁把干练的 4px 锐洁按钮改成圆润膨胀的高光渐变大胶囊。",
    "严禁把大段说明全涂成蓝色，#2563EB 仅用于外科手术式关键词强调与主行动键。"
  ],
  scraped: anyscaleScrapedData
};
