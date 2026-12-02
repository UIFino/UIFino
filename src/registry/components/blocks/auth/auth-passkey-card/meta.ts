import type { ComponentAssetMeta } from "@/core/codegen";
import { AuthPasskeyCardDemo } from "./demo";
import { filesSource as authPasskeyCardFiles } from "./source";

export const authPasskeyCardMeta: ComponentAssetMeta = {
  id: "auth-passkey-card",
  name: "Passkey & Magic Link Sign-In",
  nameZh: "通行密钥登录卡片",
  subcat: "Sign In",
  layout: "auth-card",
  archetype: "auth-card",
  tags: ["auth", "login", "passkey", "oauth", "minimal", "shadcn"],
  descEn:
    "Refined workspace sign-in card built with neutral contrast hierarchy, soft focus rings, hardware Passkey trigger, GitHub/Google OAuth, inline email validation, and sent confirmation.",
  descZh:
    "对标极简大厂认证质感：采用中性高反差主按钮、柔和半透明细边与顶光阴影、聚焦柔光环、GitHub/Google 快捷登录、邮箱实时校验与查收链接确认态。",
  contract: [
    "Associate every form input with an explicit <label> and inline role=alert error slot.",
    "Keep primary and secondary controls at >= 40px height with soft focus halos.",
    "Separate card and footer layers via subtle translucent hairlines and top-edge inner highlight in dark mode.",
    "Support loading lock, inline validation error, and sent confirmation states cleanly."
  ],
  contractZh: [
    "输入框绑定显式表单标签及紧邻的行内错误提示区，保证屏幕阅读器与键盘清晰可达。",
    "主次操作按钮统一保持 40px 舒适高度，聚焦时呈现柔和外光环而非生硬粗框。",
    "深浅主题分别通过顶光微投影与低透明度柔和细线区分层次，保持 95% 以上中性克制画面。",
    "完整覆盖生物识别验证锁定、邮箱格式报错与魔法链接已发送三种真实认证状态。"
  ],
  DemoComponent: AuthPasskeyCardDemo,
  filesSource: authPasskeyCardFiles,
  dependencies: ["lucide-react"],
  propsSpec: [
    {
      name: "brandName",
      type: "string",
      defaultValue: "required",
      descEn: "Accessible label for the top brand emblem.",
      descZh: "顶部品牌标识的无障碍名称。"
    },
    {
      name: "title",
      type: "string",
      defaultValue: "required",
      descEn: "Primary authentication heading.",
      descZh: "登录卡片核心主标题。"
    },
    {
      name: "subtitle",
      type: "string",
      defaultValue: "undefined",
      descEn: "Short supporting guidance under the heading.",
      descZh: "主标题下方简短辅助说明。"
    },
    {
      name: "providers",
      type: 'readonly ("github" | "google")[]',
      defaultValue: '["github", "google"]',
      descEn: "Enabled third-party OAuth providers.",
      descZh: "启用的第三方快捷登录方式。"
    },
    {
      name: "status",
      type: '"idle" | "loading" | "error" | "sent"',
      defaultValue: '"idle"',
      descEn: "Controls normal, submitting, validation error, or link-sent state.",
      descZh: "控制登录卡的正常、验证锁定、校验报错与链接已发送状态。"
    },
    {
      name: "onPasskeyLogin",
      type: "() => void",
      defaultValue: "undefined",
      descEn: "Callback fired when clicking the Passkey button.",
      descZh: "点击通行密钥主按钮时的回调函数。"
    },
    {
      name: "onEmailSubmit",
      type: "(email: string) => void",
      defaultValue: "undefined",
      descEn: "Callback invoked with validated work email address.",
      descZh: "邮箱格式校验通过并提交后的回调函数。"
    }
  ]
};
