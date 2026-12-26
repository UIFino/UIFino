import type { CatalogBrandSpec } from "@/core/design-md";
import { oxcScrapedData } from "./scraped";

export const oxcSpec: CatalogBrandSpec = {
  id: "oxc",
  slug: "oxc.rs",
  siteUrl: "https://oxc.rs",
  name: "Oxc",
  kind: "website",
  defaultTheme: "dark",
  coverImg: "/catalog/oxc/cover.webp",
  logoUrl: "/catalog/oxc/logo.svg",
  platformLabel: "Web · DevTools",
  category: "DevTools",
  tags: ["dark", "devtools", "rust", "compiler", "laser-cyan", "terminal"],
  shortTagsZh: ["开发工具", "编译工具链", "暗炭紫黑", "激光青点睛"],
  shortTagsEn: ["DevTools", "Rust Compiler", "Obsidian", "Laser Cyan"],
  goodForZh: ["编译器官网", "底层工具站", "开源生态页", "基准评测页"],
  goodForEn: ["Compilers", "CLI Tooling", "OSS Suites", "Benchmarks"],
  notForZh: ["母婴生活站", "暖调美食网", "时尚画册页"],
  notForEn: ["Family Blogs", "Food Guides", "Fashion Lookbooks"],
  summaryZh:
    "由 VoidZero 打造的下一代 JavaScript 编译器视觉标杆：以 99.3% 暗炭紫黑（#16171D）与 1px #3B3440 细线搭建精密骨架，借激光青绿（#4BE2EC）放射光束与 60px 超紧字距大标诠释 Rust 极速工业美学。",
  summaryEn:
    "VoidZero's flagship Rust-powered toolchain showcase pairs a 99.3% obsidian-slate (#16171D) architectural grid and 1px #3B3440 hairlines with sharp cyan (#4BE2EC) light beams and tight -0.05em display type.",
  openFontAlt: "Space Grotesk + Inter + JetBrains Mono",
  fonts: {
    display: "APK Protocol",
    body: "Inter",
    mono: "KH Teka Mono",
    tracking: "-0.05em",
    serif: false
  },
  radiusScale: ["0px", "4px", "8px", "12px"],
  defaultRadius: "8px",
  spacingScale: [4, 8, 12, 16, 24, 32, 48, 72],
  archetype: "voidzero-obsidian-laser-cyan-compiler-toolchain",
  ctaLabel: "Get Started",
  light: {
    canvas: "#FAFAFC",
    surface: "#F0F0F5",
    elevated: "#FFFFFF",
    border: "#D8D6E0",
    ink: "#16171D",
    muted: "#565363",
    accent: "#0A7B83",
    accentFg: "#FFFFFF"
  },
  dark: {
    canvas: "#16171D",
    surface: "#1D1E26",
    elevated: "#262732",
    border: "#3B3440",
    ink: "#FFFFFF",
    muted: "#98989F",
    accent: "#4BE2EC",
    accentFg: "#16171D"
  },
  rules: [
    "Build precision structure from near-total #16171D obsidian surfaces divided strictly by whisper-thin 1px #3B3440 hairlines.",
    "Deploy radiant #4BE2EC cyan light beams solely as backdrop focal frames behind real terminal outputs, benchmark bars, and the closing CTA.",
    "Keep display headlines large (48–60px) and tightly tracked (-0.05em) paired with JetBrains Mono badges and performance tables.",
    "Lead technical claims with verifiable benchmark bars (Oxc vs SWC vs Biome) and real lint output instead of vague adjectives."
  ],
  rulesZh: [
    "以逾九成九的暗炭紫黑（#16171D）铺底，全局仅靠 1px #3B3440 细线精准切割工程网格。",
    "激光青绿（#4BE2EC）放射光束仅用于真实终端框、基准条形图与底部生态 CTA 背板。",
    "大标题采用 48–60px 极紧负字距（-0.05em），并辅以 JetBrains Mono 呈现命令与性能数据。",
    "用实测横向柱状图（对比 SWC / Biome）与真实终端报错输出直接证明速度，杜绝空洞形容词。"
  ],
  antiAiRulesEn: [
    "NEVER swap Oxc's surgical #4BE2EC cyan accents for generic purple-blue AI nebula gradients.",
    "NEVER put white text directly over bright #4BE2EC cyan buttons — pair bright cyan strictly with #16171D dark ink.",
    "NEVER soften disciplined 8px developer controls into bubbly 999px lifestyle pills.",
    "NEVER replace real compiler terminal captures and benchmark bars with decorative stock illustrations."
  ],
  antiAiRulesZh: [
    "严禁用泛滥的紫蓝星云 AI 渐变替代锋利的激光青绿 #4BE2EC 工程光束。",
    "严禁在明亮青绿 #4BE2EC 按钮上放置低对比度白字，须配深炭黑 #16171D。",
    "严禁将利落的 8px 开发者控件软化成浮夸全圆角胶囊。",
    "严禁用装饰性插画替代真实的编译器终端输出与性能对比图表。"
  ],
  scraped: oxcScrapedData
};
