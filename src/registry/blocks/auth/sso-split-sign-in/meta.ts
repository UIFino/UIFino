import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "sso-split-sign-in",
  category: "auth",
  title: { en: "Enterprise SSO split sign-in", zh: "企业单点登录双栏卡" },
  description: {
    en: "Two-column sign-in card with automatic work-email domain SSO detection, email fallback, connected provider list and four states.",
    zh: "双栏企业登录卡片，支持工作邮箱域名自动识别 SAML/OIDC 身份源、邮箱登录回退、已启用身份源列表及四种状态。"
  },
  tags: ["auth", "sso", "saml", "oidc", "login", "split-pane"],
  reference: {
    url: "https://workos.com/docs/user-management/authkit",
    note: "Clean split sign-in card with work-email domain SSO detection and minimal provider list"
  },
  defaultSkin: "linear",
  defaultMode: "dark"
};
