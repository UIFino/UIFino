import { Waves } from "lucide-react";
import type { PasskeySignInLabels } from "../passkey-sign-in";

interface SignInContent {
  readonly icon: typeof Waves;
  readonly title: string;
  readonly description: string;
  readonly email: string;
  readonly labels: PasskeySignInLabels;
}

export const content: Record<"en" | "zh", SignInContent> = {
  en: {
    icon: Waves,
    title: "Sign in to Tidewell",
    description: "Use the passkey saved on this device, or get a link by email.",
    email: "mara@brightlane.io",
    labels: {
      passkey: "Sign in with passkey",
      verifying: "Waiting for Touch ID…",
      emptyDescription: "Enter your work email and we will find or create your workspace.",
      divider: "or",
      emailLabel: "Work email",
      emailPlaceholder: "you@company.com",
      emailInvalid: "Enter an email like name@company.com.",
      sendLink: "Email me a sign-in link",
      continueWithEmail: "Continue with email",
      errorTitle: "Passkey verification failed",
      errorDescription: "Touch ID timed out before it could confirm it was you. Try again, or use the email link below.",
      retry: "Try passkey again",
      sentTitle: "Check your inbox",
      sentDescription: "We sent a sign-in link that works for the next 15 minutes.",
      changeEmail: "Use a different email",
      footer: "New here? You can add a passkey after your first sign-in."
    }
  },
  zh: {
    icon: Waves,
    title: "登录潮井",
    description: "使用这台设备上保存的通行密钥，或通过邮件获取登录链接。",
    email: "mara@brightlane.io",
    labels: {
      passkey: "使用通行密钥登录",
      verifying: "等待触控 ID 验证…",
      emptyDescription: "输入工作邮箱，我们会找到或为你创建工作区。",
      divider: "或",
      emailLabel: "工作邮箱",
      emailPlaceholder: "you@company.com",
      emailInvalid: "请输入形如 name@company.com 的邮箱。",
      sendLink: "发送登录链接到邮箱",
      continueWithEmail: "使用邮箱继续",
      errorTitle: "通行密钥验证失败",
      errorDescription: "触控 ID 超时，未能确认是你本人。可以重试，或使用下方的邮件链接登录。",
      retry: "重新验证通行密钥",
      sentTitle: "请查收邮件",
      sentDescription: "登录链接已发出，15 分钟内有效。",
      changeEmail: "换一个邮箱",
      footer: "第一次使用？首次登录后即可添加通行密钥。"
    }
  }
};
