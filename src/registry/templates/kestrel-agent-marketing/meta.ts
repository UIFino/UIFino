import type { StarterTemplateSpec } from "../_taxonomy";
import { filesSource } from "./source";
import { KestrelAgentMarketingSandbox } from "./sandbox";

export const kestrelAgentMarketing: StarterTemplateSpec = {
  id: "kestrel-agent-marketing",
  kind: "starter",
  scene: "saas",
  category: "SaaS",
  name: "Kestrel Agent Marketing",
  nameZh: "Kestrel 智能体产品官网",
  stack: "Next.js 15 · 4 Pages",
  defaultMode: "light",
  skinId: "clean-saas",
  skinLabel: "Clean SaaS",
  compatibleSkinIds: [
    "clean-saas",
    "vercel",
    "monochrome-minimal",
    "linear",
    "stripe"
  ],
  references: [
    "https://agenforce-marketing-template.vercel.app/",
    "https://ui.aceternity.com/templates/agenforce-marketing-template"
  ],
  covers: {
    dark: "/templates/kestrel-agent-marketing/cover-dark.jpg",
    light: "/templates/kestrel-agent-marketing/cover-light.jpg",
    enDark: "/templates/kestrel-agent-marketing/cover-en-dark.jpg",
    enLight: "/templates/kestrel-agent-marketing/cover-en-light.jpg"
  },
  accent: "#171717",
  canvas: "#FFFFFF",
  surface: "#F5F5F5",
  border: "#E5E5E5",
  pagesCount: 4,
  routes: ["Landing", "Pricing", "Login", "Signup"],
  descEn:
    "Editorial daylight AI agent marketing starter with 3D isometric product canvases, concentric agent orbits, role-based access portrait matrix, interactive approval queue, asymmetric pricing, and clean auth flows.",
  descZh:
    "高留白极简光影 AI 智能体产品官网整站模板，包含 3D 透视产品画布、多层同心轨道智能体编排图、真人棚拍角色权限矩阵、交互式审批与护栏卡片、非对称定价区及完整登录注册链路。",
  filesSource,
  dependencies: ["lucide-react", "motion"],
  SandboxComponent: KestrelAgentMarketingSandbox,
  detailOverride: {
    goodForZh: [
      "AI 智能体、工作流编排与自动化 SaaS 官网发布",
      "强调企业级审批护栏、操作审计与权限隔离的 B2B 产品叙事",
      "需要明暗双模一键切换且开箱包含定价、登录与注册页的整站起步工程"
    ],
    goodForEn: [
      "Autonomous AI agent, workflow orchestration, and developer SaaS marketing sites",
      "B2B platforms communicating enterprise guardrails, audit trails, and role-based governance",
      "Production Next.js 15 starters needing landing, pricing, login, and signup routes with Light/Dark parity"
    ],
    notForZh: [
      "强依赖大面积照片轮播或电商商品列表的零售商城",
      "需要多级侧边栏树状目录的长篇接口参考文档站"
    ],
    notForEn: [
      "Catalog-heavy e-commerce storefronts with full-bleed retail photography",
      "Deep multi-level API reference documentation portals"
    ],
    routePages: [
      {
        path: "/",
        labelZh: "产品首页",
        labelEn: "Landing",
        summaryZh:
          "包含 3D 透视产品画布、品牌背书、三卡特性弹窗、极速编排 Bento、企业治理 2x2 矩阵、定价与 FAQ 全链路叙事。",
        summaryEn:
          "Full 10-band marketing flow with 3D isometric canvases, partner marks, feature modals, orchestration bento, governance matrix, pricing, and FAQ.",
        kind: "landing",
        thumbDark: "/templates/kestrel-agent-marketing/route-home-dark.jpg",
        thumbLight: "/templates/kestrel-agent-marketing/route-home-light.jpg"
      },
      {
        path: "/pricing",
        labelZh: "定价方案",
        labelEn: "Pricing",
        summaryZh:
          "居中透明定价头图、月付/年付 20% 折扣切换、双卡阶梯方案对比及可展开企业常见问题解答。",
        summaryEn:
          "Centered pricing hero, interactive Monthly/Annual billing switch, asymmetric tier cards, and expandable enterprise FAQ accordion.",
        kind: "pricing",
        thumbDark: "/templates/kestrel-agent-marketing/route-pricing-dark.jpg",
        thumbLight: "/templates/kestrel-agent-marketing/route-pricing-light.jpg"
      },
      {
        path: "/login",
        labelZh: "工作区登录",
        labelEn: "Login",
        summaryZh:
          "极简 380px 居中认证流，支持 Google / GitHub 单点登录反馈、邮箱密码前端校验、找回密码提示与登录成功态。",
        summaryEn:
          "Minimal 380px centered login screen with Google/GitHub SSO feedback, email and password validation, reset guidance, and signed-in state.",
        kind: "login",
        thumbDark: "/templates/kestrel-agent-marketing/route-login-dark.jpg",
        thumbLight: "/templates/kestrel-agent-marketing/route-login-light.jpg"
      },
      {
        path: "/signup",
        labelZh: "免费试用注册",
        labelEn: "Signup",
        summaryZh:
          "14 天试用注册表单，包含姓名、工作邮箱、密码与确认密码一致性校验及工作区开通反馈。",
        summaryEn:
          "14-day trial registration screen with full name, work email, password confirmation validation, and provisioned workspace state.",
        kind: "login",
        thumbDark: "/templates/kestrel-agent-marketing/route-signup-dark.jpg",
        thumbLight: "/templates/kestrel-agent-marketing/route-signup-light.jpg"
      }
    ],
    includedBlocks: [
      {
        id: "bento-protocol-grid",
        href: "/components/bento/bento-protocol-grid",
        nameZh: "协议能力网格 Bento",
        nameEn: "Protocol Bento Grid",
        roleZh: "支撑多智能体编排与企业治理 2x2 精密网格布局",
        roleEn: "Structures the orchestration and 2x2 governance bento grids"
      },
      {
        id: "pricing-3tier-divided",
        href: "/components/pricing/pricing-3tier-divided",
        nameZh: "分层定价方案卡",
        nameEn: "Divided Pricing Cards",
        roleZh: "承载非对称左粘性价值栏与右无边框定价卡片",
        roleEn: "Drives the asymmetric sticky value rail and borderless plan cards"
      },
      {
        id: "faq-hairline-list",
        href: "/components/faq/faq-hairline-list",
        nameZh: "极简手风琴 FAQ",
        nameEn: "Hairline FAQ Accordion",
        roleZh: "提供平滑展开收起的企业级问答列表",
        roleEn: "Delivers smooth expandable enterprise FAQ disclosures"
      },
      {
        id: "auth-passkey-card",
        href: "/components/auth/auth-passkey-card",
        nameZh: "极简身份认证表单",
        nameEn: "Minimal Auth Form",
        roleZh: "统一 /login 与 /signup 页面的单点登录与表单校验体验",
        roleEn: "Unifies OAuth actions and client-side validation across /login and /signup"
      },
      {
        id: "footer-architectural-columns",
        href: "/components/footers/footer-architectural-columns",
        nameZh: "建筑感多列页脚",
        nameEn: "Architectural Column Footer",
        roleZh: "呈现 3D 透视网格底纹、五列导航与订阅表单页脚",
        roleEn: "Provides the 3D perspective floor grid, 5-column navigation, and newsletter bar"
      }
    ],
    fontDisplay: "Inter, ui-sans-serif, system-ui, sans-serif",
    fontBody: "Inter, ui-sans-serif, system-ui, sans-serif",
    fontMono: "JetBrains Mono, ui-monospace, monospace",
    licenseNoteZh:
      "MIT 开源协议，100% 原始 Kestrel 品牌、图标与文案资产，无外部黑盒组件库绑定，可直接用于商业项目。",
    licenseNoteEn:
      "MIT licensed. 100% original Kestrel brand, vector marks, and copy with zero proprietary UI lock-in—ready for commercial deployment.",
    directoryTree: `kestrel-agent-marketing/
├── package.json
├── next.config.ts
├── tsconfig.json
├── DESIGN.md
└── src/
    ├── styles/
    │   └── tokens.css
    ├── components/
    │   ├── shell.tsx
    │   ├── tilted-showcase.tsx
    │   ├── features-trio.tsx
    │   ├── scale-bento.tsx
    │   ├── governance-bento.tsx
    │   └── pricing-faq.tsx
    └── app/
        ├── globals.css
        ├── layout.tsx
        ├── page.tsx
        ├── pricing/
        │   └── page.tsx
        ├── login/
        │   └── page.tsx
        └── signup/
            └── page.tsx`
  }
};
