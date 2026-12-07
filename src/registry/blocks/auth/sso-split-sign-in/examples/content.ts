import type { SsoProviderItem, SsoSplitSignInLabels } from "../sso-split-sign-in";

export interface SsoSplitSignInContent {
  readonly providers: readonly SsoProviderItem[];
  readonly matchedEmail: string;
  readonly personalEmail: string;
  readonly labels: SsoSplitSignInLabels;
}

const providers: readonly SsoProviderItem[] = [
  {
    id: "okta",
    name: "Okta SAML",
    domain: "brightlane.io",
    sampleEmail: "alex@brightlane.io"
  },
  {
    id: "entra",
    name: "Microsoft Entra",
    domain: "vela.dev",
    sampleEmail: "maya@vela.dev"
  },
  {
    id: "google",
    name: "Google OIDC",
    domain: "kanso.io",
    sampleEmail: "ken@kanso.io"
  }
];

export const content: Record<"en" | "zh", SsoSplitSignInContent> = {
  en: {
    providers,
    matchedEmail: "alex@brightlane.io",
    personalEmail: "alex@studiomail.io",
    labels: {
      brand: "Northstar",
      title: "Sign in",
      description: "Enter your work email to continue.",
      emailLabel: "Work email",
      emailPlaceholder: "name@company.com",
      emailInvalid: "Enter a valid work email.",
      continueSso: "Continue with SSO",
      continueEmail: "Continue with email",
      signingIn: "Connecting to SSO…",
      divider: "or",
      passkeyAction: "Continue with passkey",
      errorText: "SSO handshake failed",
      retry: "Try again",
      providersHeading: "Connected providers",
      emptyProviders: "No SSO domains configured yet.",
      footerNote: "SAML 2.0 & OIDC enterprise single sign-on",
      ssoRedirectText: "Redirecting to your identity provider…",
      emailSentText: "Sign-in link sent to your inbox.",
      changeEmail: "Use a different email"
    }
  },
  zh: {
    providers,
    matchedEmail: "alex@brightlane.io",
    personalEmail: "alex@studiomail.io",
    labels: {
      brand: "北辰",
      title: "登录",
      description: "输入工作邮箱继续登录。",
      emailLabel: "工作邮箱",
      emailPlaceholder: "name@company.com",
      emailInvalid: "请输入有效的工作邮箱。",
      continueSso: "使用单点登录",
      continueEmail: "发送登录链接",
      signingIn: "正在连接身份源…",
      divider: "或",
      passkeyAction: "使用通行密钥",
      errorText: "单点登录握手失败",
      retry: "重试",
      providersHeading: "已启用身份源",
      emptyProviders: "暂未配置企业单点登录域名。",
      footerNote: "支持 SAML 2.0 与 OIDC 企业单点登录",
      ssoRedirectText: "正在跳转至企业身份源…",
      emailSentText: "登录链接已发送至你的邮箱。",
      changeEmail: "换一个邮箱"
    }
  }
};
