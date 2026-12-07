import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "otp-verification-card",
  category: "auth",
  title: { en: "OTP verification card", zh: "验证码核验卡" },
  description: {
    en: "Centered 6-digit email verification card built on input-otp with paste normalization, resend countdown and four states.",
    zh: "基于 input-otp 的居中 6 位邮箱验证码卡片，支持粘贴清洗、重发倒计时及加载、未发送、错误四种状态。"
  },
  tags: ["auth", "otp", "2fa", "verification", "input-otp"],
  reference: {
    url: "https://linear.app/login",
    note: "Compact centered 6-digit verification card with grouped slots and resend countdown"
  },
  defaultMode: "dark"
};
