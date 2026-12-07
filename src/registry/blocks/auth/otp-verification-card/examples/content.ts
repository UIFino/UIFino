import type { OtpVerificationCardLabels } from "../otp-verification-card";

export interface OtpVerificationContent {
  readonly email: string;
  readonly validCode: string;
  readonly wrongCode: string;
  readonly labels: OtpVerificationCardLabels;
}

export const content: Record<"en" | "zh", OtpVerificationContent> = {
  en: {
    email: "mara@brightlane.io",
    validCode: "842916",
    wrongCode: "842910",
    labels: {
      brand: "Tidewell",
      title: "Check your email",
      descriptionPrefix: "We sent a 6-digit code to ",
      descriptionSuffix: ".",
      emptyDescription: "Send a 6-digit verification code to mara@brightlane.io to continue.",
      sendCode: "Send code",
      codeAriaLabel: "6-digit verification code",
      verify: "Verify",
      verifying: "Verifying…",
      errorText: "Invalid or expired code.",
      didntReceive: "Didn't receive a code?",
      resend: "Resend",
      resendInPrefix: "Resend in ",
      resendInSuffix: "s",
      verifiedTitle: "Email verified",
      verifiedDescription: "Your session is confirmed and ready to continue.",
      backAction: "Use a different code"
    }
  },
  zh: {
    email: "mara@brightlane.io",
    validCode: "842916",
    wrongCode: "842910",
    labels: {
      brand: "潮井",
      title: "输入验证码",
      descriptionPrefix: "已向 ",
      descriptionSuffix: " 发送 6 位验证码。",
      emptyDescription: "向 mara@brightlane.io 发送 6 位验证码以继续登录。",
      sendCode: "发送验证码",
      codeAriaLabel: "6 位数字验证码",
      verify: "验证",
      verifying: "验证中…",
      errorText: "验证码无效或已过期。",
      didntReceive: "没收到？",
      resend: "重新发送",
      resendInPrefix: "",
      resendInSuffix: " 秒后重发",
      verifiedTitle: "邮箱已验证",
      verifiedDescription: "当前登录会话已完成确认。",
      backAction: "重新输入验证码"
    }
  }
};
