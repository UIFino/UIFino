import type { StarterTemplateSpec } from "../_taxonomy";
import { PasskeyAuthSandbox } from "./sandbox";
import { filesSource } from "./source";

export const passkeyAuthPage: StarterTemplateSpec = {
  id: "passkey-auth-page",
  kind: "page",
  scene: "auth",
  category: "Auth",
  name: "Passkey Split Auth",
  nameZh: "双栏通行密钥认证页",
  stack: "Single Page · TSX",
  defaultMode: "dark",
  skinId: "vercel",
  skinLabel: "Vercel DESIGN.md",
  compatibleSkinIds: [
    "vercel",
    "linear",
    "stripe",
    "clean-saas",
    "monochrome-minimal"
  ],
  references: ["vercel.com/login", "linear.app/login", "clerk.com"],
  covers: {
    dark: "/templates/passkey-auth-page/cover-dark.jpg",
    light: "/templates/passkey-auth-page/cover-light.jpg",
    enDark: "/templates/passkey-auth-page/cover-en-dark.jpg",
    enLight: "/templates/passkey-auth-page/cover-en-light.jpg"
  },
  accent: "#FAFAFA",
  canvas: "#09090B",
  surface: "#111114",
  border: "#27272A",
  pagesCount: 1,
  routes: ["Passkey", "Enterprise SSO", "6-Digit OTP", "Security Panel"],
  dependencies: ["lucide-react"],
  descEn:
    "High-contrast split authentication page combining WebAuthn Passkey, domain-routed Enterprise SSO, paste-aware 6-digit OTP, and a security baseline panel.",
  descZh:
    "面向研发与安全团队的极客双栏认证单页，集成硬件通行密钥、企业域名自动识别 SSO、可粘贴 6 位等宽验证码与右侧安全基线背书面板。",
  filesSource,
  SandboxComponent: PasskeyAuthSandbox,
  detailOverride: {
    goodForZh: [
      "开发者工具、安全平台与 B2B SaaS 的无密码硬件 Passkey + 企业 SSO 登录入口",
      "需要直接嵌入现有 Next.js 项目并自动继承深浅主题的独立双栏认证页"
    ],
    goodForEn: [
      "Passwordless Passkey, Enterprise SSO, and OTP sign-in flows for developer and B2B SaaS apps",
      "Drop-in split authentication page inheriting host Dark/Light tokens cleanly"
    ],
    notForZh: ["强营销插画风社交娱乐注册弹窗", "需要多步电商地址表单的结账流程"],
    notForEn: ["Playful illustrated consumer onboarding modals", "Multi-step retail checkout forms"],
    fontDisplay: "Inter Variable",
    fontBody: "Inter Variable",
    fontMono: "JetBrains Mono",
    licenseNoteZh:
      "纯 React + 统一 --tpl-* CSS 变量模块化拆件，零专有鉴权 UI 锁定，可免费商用。",
    licenseNoteEn:
      "Standalone React + unified --tpl-* CSS tokens with zero auth-vendor UI lock-in.",
    routePages: [
      {
        path: "/auth",
        labelZh: "通行密钥主视图",
        labelEn: "Passkey Sign-In",
        summaryZh:
          "硬件 Passkey（WebAuthn）验证流、GitHub / Google 组织快捷授权与带格式校验的工作邮箱单次链接表单。",
        summaryEn:
          "Hardware Passkey prompt flow, GitHub & Google OAuth shortcuts, and validated work-email magic link form.",
        kind: "login",
        thumbDark: "/templates/passkey-auth-page/route-auth-dark.jpg",
        thumbLight: "/templates/passkey-auth-page/route-auth-light.jpg"
      },
      {
        path: "/auth#sso",
        labelZh: "企业 SSO 域名发现",
        labelEn: "Enterprise SSO",
        summaryZh:
          "输入企业工作域名自动匹配 Okta、Microsoft Entra 或 Google Workspace 联邦身份源并展示安全策略摘要。",
        summaryEn:
          "Domain-driven SSO discovery identifying Okta, Entra ID, or Google Workspace providers and workspace policies.",
        kind: "login",
        thumbDark: "/templates/passkey-auth-page/route-auth-sso-dark.jpg",
        thumbLight: "/templates/passkey-auth-page/route-auth-sso-light.jpg"
      },
      {
        path: "/auth#otp",
        labelZh: "6 位等宽验证码",
        labelEn: "6-Digit OTP",
        summaryZh:
          "支持逐格跳焦、整串粘贴与退格回退的 6 格等宽验证码输入框，附倒计时重发与成功/错误重试反馈。",
        summaryEn:
          "Paste-aware 6-cell monospace verification input with backspace navigation, resend countdown, and status feedback.",
        kind: "login",
        thumbDark: "/templates/passkey-auth-page/route-auth-otp-dark.jpg",
        thumbLight: "/templates/passkey-auth-page/route-auth-otp-light.jpg"
      },
      {
        path: "/auth#trust",
        labelZh: "安全基线与团队背书",
        labelEn: "Security Panel",
        summaryZh:
          "右侧 1px 建筑感安全基线矩阵（FIDO2、SAML 2.0、会话吊销、JSONL 审计）与安全工程负责人引言。",
        summaryEn:
          "Right-hand architectural 1px security baseline grid paired with a restrained security engineering quote.",
        kind: "login",
        thumbDark: "/templates/passkey-auth-page/route-auth-trust-dark.jpg",
        thumbLight: "/templates/passkey-auth-page/route-auth-trust-light.jpg"
      }
    ],
    includedBlocks: [
      {
        id: "auth-passkey-card",
        href: "/components/auth/auth-passkey-card",
        nameZh: "Passkey 通行密钥卡",
        nameEn: "Passkey Auth Card",
        roleZh: "左侧认证核心",
        roleEn: "Primary Auth Card"
      },
      {
        id: "auth-sso-split",
        href: "/components/auth/auth-sso-split",
        nameZh: "双栏企业 SSO 布局",
        nameEn: "Split Enterprise SSO Layout",
        roleZh: "双栏结构骨架",
        roleEn: "Split Auth Shell"
      },
      {
        id: "form-webhook-modal",
        href: "/components/forms/form-webhook-modal",
        nameZh: "6 位验证码与校验表单",
        nameEn: "OTP & Validated Form",
        roleZh: "二次验证交互",
        roleEn: "Verification Form"
      },
      {
        id: "reviews-architectural-wall",
        href: "/components/reviews/reviews-architectural-wall",
        nameZh: "建筑网格安全背书栏",
        nameEn: "Architectural Trust Panel",
        roleZh: "右侧安全背书",
        roleEn: "Trust & Quote Panel"
      }
    ]
  }
};
