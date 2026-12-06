import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "sso-split-sign-in",
  category: "auth",
  title: { en: "Enterprise SAML SSO split sign-in", zh: "企业单点登录双栏页" },
  description: {
    en: "Two-pane enterprise sign-in with automatic email domain SAML/OIDC detection, federated tenant directory, magic-link fallback and four operational states.",
    zh: "支持企业邮箱域名自动识别 SAML/OIDC 身份源、院区联邦名录点选切换、无绑定域名魔法链接回退及加载与证书异常四态的双栏登录页。"
  },
  tags: ["auth", "sso", "saml", "oidc", "enterprise", "split-pane"],
  reference: {
    url: "https://workos.com/docs/user-management/authkit",
    note: "Domain-routed enterprise SAML sign-in paired with a federated organization assurance panel"
  },
  defaultSkin: "editorial-serif",
  defaultMode: "light"
};
