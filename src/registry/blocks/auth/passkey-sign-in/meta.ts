import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "passkey-sign-in",
  category: "auth",
  title: { en: "Passkey sign-in", zh: "通行密钥登录" },
  description: {
    en: "Sign-in card with a passkey button and an email-link fallback: verifying, first-visit, failed-verification and link-sent states.",
    zh: "通行密钥登录卡片，邮件链接兜底：验证中、首次访问、验证失败、链接已发送四种状态。"
  },
  tags: ["auth", "login", "passkey", "webauthn", "email-link"],
  defaultMode: "dark"
};
