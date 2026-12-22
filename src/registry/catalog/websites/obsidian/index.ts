import type { CatalogBrandSpec } from "@/core/design-md";
import { obsidianScrapedData } from "./scraped";

export const obsidianSpec: CatalogBrandSpec = {
  id: "obsidian",
  slug: "obsidian.md",
  siteUrl: "https://obsidian.md",
  name: "Obsidian",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/obsidian/cover.jpg",
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 256 256"><path fill="#A88BFA" d="M94.82 149.44c6.53-1.94 17.13-4.9 29.26-5.71a102.97 102.97 0 0 1-7.64-48.84c1.63-16.51 7.54-30.38 13.25-42.1l3.47-7.14 4.48-9.18c2.35-5 4.08-9.38 4.9-13.56.81-4.07.81-7.64-.2-11.11-1.03-3.47-3.07-7.14-7.15-11.21a17.02 17.02 0 0 0-15.8 3.77l-52.81 47.5a17.12 17.12 0 0 0-5.5 10.2l-4.5 30.18a149.26 149.26 0 0 1 38.24 57.2ZM54.45 106l-1.02 3.06-27.94 62.2a17.33 17.33 0 0 0 3.27 18.96l43.94 45.16a88.7 88.7 0 0 0 8.97-88.5A139.47 139.47 0 0 0 54.45 106Z"/><path fill="#A88BFA" d="m82.9 240.79 2.34.2c8.26.2 22.33 1.02 33.64 3.06 9.28 1.73 27.73 6.83 42.82 11.21 11.52 3.47 23.45-5.8 25.08-17.73 1.23-8.67 3.57-18.46 7.75-27.53a94.81 94.81 0 0 0-25.9-40.99 56.48 56.48 0 0 0-29.56-13.35 96.55 96.55 0 0 0-40.99 4.79 98.89 98.89 0 0 1-15.29 80.34h.1Z"/><path fill="#A88BFA" d="M201.87 197.76a574.87 574.87 0 0 0 19.78-31.6 8.67 8.67 0 0 0-.61-9.48 185.58 185.58 0 0 1-21.82-35.9c-5.91-14.16-6.73-36.08-6.83-46.69 0-4.07-1.22-8.05-3.77-11.21l-34.16-43.33c0 1.94-.4 3.87-.81 5.81a76.42 76.42 0 0 1-5.71 15.9l-4.7 9.8-3.36 6.72a111.95 111.95 0 0 0-12.03 38.23 93.9 93.9 0 0 0 8.67 47.92 67.9 67.9 0 0 1 39.56 16.52 99.4 99.4 0 0 1 25.8 37.31Z"/></svg>',
  platformLabel: "Web · Productivity",
  category: "Productivity",
  tags: ["notes", "local-first", "knowledge graph", "desktop software", "dark", "violet"],
  shortTagsZh: ["知识管理", "本地笔记", "暗色画布", "紫色按钮"],
  shortTagsEn: ["Knowledge Graph", "Local Notes", "Dark Canvas", "Violet CTA"],
  goodForZh: ["桌面工具", "知识管理", "软件定价"],
  goodForEn: ["Desktop software", "Knowledge tools", "Software pricing"],
  notForZh: ["图片卖场", "促销活动", "资讯门户"],
  notForEn: ["Image-led shops", "Promotional events", "News portals"],
  summaryZh:
    "近黑画布上先放一句大标题和下载按钮，再让笔记、关系图与手机界面自己说明产品。桌面为左对齐标题，手机首屏居中。暗色取自官网实测；亮色是适配色板，不是官网截图。",
  summaryEn:
    "A near-black page opens with a headline and download button, then demonstrates notes and their graph on two devices. The hero aligns left on desktop and centers on mobile. The dark theme was sampled; the light palette is an adaptation.",
  openFontAlt: "Inter + JetBrains Mono",
  fonts: {
    display: "ui-sans-serif",
    body: "system-ui",
    mono: "ui-monospace",
    tracking: "-0.02em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 64, 96],
  archetype: "local-first-knowledge-workspace",
  ctaLabel: "Get Obsidian",
  light: {
    canvas: "#FFFFFF",
    surface: "#F7F7F8",
    elevated: "#F0EFF2",
    border: "#D4D4D4",
    ink: "#171717",
    muted: "#525252",
    accent: "#6D28D9",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#0F0F0F",
    surface: "#171717",
    elevated: "#1F1F1F",
    border: "#262626",
    ink: "#EEEEEE",
    muted: "#BCBCBC",
    accent: "#7C3AED",
    accentFg: "#FFFFFF"
  },
  rules: [
    "On desktop, constrain the composition to 1120px and the opening headline to 672px; center the hero text on narrow screens.",
    "Set the desktop hero and major section headings in system sans at 60px/60px, weight 600 and -1.2px tracking.",
    "Distinguish the download action with a solid #7C3AED fill, 8px corners and 16px × 24px padding; render other platforms as a text link.",
    "Show the editor beside its graph, then use separate examples for links, graph, canvas and plugins. Stack these examples on mobile."
  ],
  rulesZh: [
    "桌面主体限宽 1120px，首屏标题容器限宽 672px；窄屏把首屏文案改为居中。",
    "桌面首屏和章节标题用系统无衬线字，字号与行高均为 60px，字重 600，字距 -1.2px。",
    "下载按钮用 #7C3AED 实底、8px 圆角，上下留 16px、左右留 24px；其他平台只用文字链接。",
    "先并置编辑器和关系图，再用独立示例展示链接、关系图、画布与插件；手机上纵向排列。"
  ],
  antiAiRulesEn: [
    "Do not paint the entire canvas violet. Keep the purple for links, actions and selected details in the product demo.",
    "Do not replace note and graph examples with a generic dashboard: the relation between text and linked notes is the point.",
    "Do not turn the paid add-ons into paid editions of the base app. Show the free app before Sync and Publish.",
    "Do not freeze desktop column widths on mobile. The two paid add-ons become vertically ordered cards."
  ],
  antiAiRulesZh: [
    "不要把整块背景染紫；紫色留给链接、操作和演示界面的选中细节。",
    "不要用通用仪表盘替换笔记和关系图；要能看出正文与关联笔记的联系。",
    "不要把付费附加服务写成应用版本；先展示免费桌面工具，再展示同步和发布。",
    "不要把桌面的定价双栏强塞进窄屏；手机端要按顺序堆叠两项服务。"
  ],
  scraped: obsidianScrapedData
};
