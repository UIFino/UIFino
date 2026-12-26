import type { CatalogBrandSpec } from "@/core/design-md";
import { buttondownScrapedData } from "./scraped";

export const buttondownSpec: CatalogBrandSpec = {
  id: "buttondown",
  slug: "buttondown.com",
  siteUrl: "https://buttondown.com",
  name: "Buttondown",
  kind: "website",
  defaultTheme: "light",
  coverImg: "/catalog/buttondown/cover.webp",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="75 75 150 150" fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"><path d="m236.952 86.698v125.405c0 13.279-10.781 24.06-24.061 24.06h-123.739c-13.279 0-24.061-10.781-24.061-24.06v-125.405c0-13.279 10.782-24.06 24.061-24.06h123.739c13.28 0 24.061 10.781 24.061 24.06zm-150.958 39.097c-5.12 5.121-9.337 9.84-9.337 10.342 0 1.707 13.542 13.341 23.047 20.42 6.942 5.169 25.807 20.237 33.715 23.755 8.364 3.721 24.127 3.679 32.934.369 12.467-4.685 23.134-13.842 42.132-30.187l14.859-14.558-9.839-9.839c-5.422-5.422-10.141-9.84-10.442-9.84-.402 0-10.593 9.554-14.227 13.155-5.329 5.279-8.873 8.363-21.378 18.577-1.724 1.408-7.341 5.687-16.209 5.687-8.869 0-15.148-4.656-17.12-5.687-5.305-2.774-16.601-12.688-22.934-17.977-5.218-4.358-14.558-13.755-15.06-13.755-.502.101-5.121 4.317-10.141 9.538z"/></svg>',
  platformLabel: "Web · Indie Newsletter Tool",
  category: "Content & Community",
  tags: ["light", "indie", "editorial", "cobalt", "sticky-note"],
  shortTagsZh: ["桌面网站", "内容社区", "书卷蓝白", "暖黄便签"],
  shortTagsEn: ["Website", "Content & Community", "Editorial Blue", "Sticky Notes"],
  goodForZh: ["极客通讯站", "独立小工具", "透明算价页", "长文落地页"],
  goodForEn: ["Indie SaaS", "Writer Newsletters", "Slider Pricing", "Long-Form Landings"],
  notForZh: ["暗黑炫技页", "重型企业门户", "全屏视频站"],
  notForEn: ["Dark 3D Showcases", "Enterprise Portals", "Full-Bleed Video"],
  summaryZh:
    "温润真诚的独立开发书卷风：纯白长文画布（#FFFFFF 占 57.4%）托起 96px/900 超粗黑标题与手绘钴蓝下划线，以 #FEF9C3 暖黄便利贴证言块、#0069FF 纯净钴蓝胶囊按钮与单滑块透明计价取代浮夸 SaaS 话术。",
  summaryEn:
    "Candid indie-editorial newsletter craft: pure white essay canvas (#FFFFFF at 57.4%), monumental 96px/900 headlines with cobalt brush underlines, #FEF9C3 sticky-note testimonials, #0069FF pill CTAs, and single-slider transparent pricing.",
  openFontAlt: "DM Sans + JetBrains Mono",
  fonts: {
    display: "Auto Pro",
    body: "Auto Pro",
    mono: "JetBrains Mono",
    tracking: "-0.025em",
    serif: false
  },
  radiusScale: ["6px", "8px", "12px", "9999px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64],
  archetype: "editorial-saas",
  ctaLabel: "Start your free newsletter",
  light: {
    canvas: "#FFFFFF",
    surface: "#F3F4F6",
    elevated: "#FEF9C3",
    border: "#D1D5DC",
    ink: "#111827",
    muted: "#4B5563",
    accent: "#0069FF",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0B0F17",
    surface: "#141A24",
    elevated: "#1E2634",
    border: "#2A3446",
    ink: "#F9FAFB",
    muted: "#9CA3AF",
    accent: "#0069FF",
    accentFg: "#FFFFFF"
  },
  rules: [
    "Pair a monumental 96px/900 black hero headline and hand-drawn cobalt underline with a generous 640px-measure long-form narrative column.",
    "Highlight customer quotes inside warm pale-yellow (#FEF9C3) sticky-note blocks rather than gray bordered testimonial carousels.",
    "Reserve crisp cobalt blue (#0069FF) exclusively for primary pill CTAs, interactive pricing sliders, and inline prose links.",
    "Keep forms and footers grounded in quiet cool gray (#F3F4F6) with 1px #D1D5DC outlines and zero heavy drop shadows."
  ],
  rulesZh: [
    "首屏以 96px/900 超粗黑标题配手绘钴蓝下划线制造视觉张力，正文回归 640px 窄栏亲切长文叙事。",
    "用户好评统一装入 #FEF9C3 暖黄便利贴卡片，取代冰冷灰框轮播证言墙，凸显独立创作者温度。",
    "高饱和钴蓝（#0069FF）严格克制在主胶囊按钮、订阅滑块与正文超链接三处，保证白底呼吸感。",
    "迁移表单与页脚采用 #F3F4F6 柔和浅灰底面加 1px #D1D5DC 细描边，全程零厚重投影。"
  ],
  antiAiRulesEn: [
    "NEVER turn Buttondown's human essay landing page into a sterile 4-column enterprise SaaS feature matrix.",
    "NEVER replace the warm #FEF9C3 sticky-note testimonials with glossy dark gradient quote cards.",
    "NEVER over-decorate the single-slider pricing page with fake 'Most Popular' badges or countdown banners.",
    "NEVER swap its flat playful editorial spot illustrations for shiny 3D isometric server renders."
  ],
  antiAiRulesZh: [
    "严禁把富有人情味的长文叙事落地页改造成冷冰冰的企业级四列特性堆砌表。",
    "严禁将标志性 #FEF9C3 暖黄便利贴好评换成暗色渐变发光引用卡。",
    "严禁在透明单滑块算价页里塞入虚假限时折扣或花哨“最受欢迎”促销角标。",
    "严禁用油腻的 3D 等距科技渲染图替代轻快手绘感扁平编辑插画。"
  ],
  scraped: buttondownScrapedData
};
