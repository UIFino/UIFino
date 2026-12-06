import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "otp-verification-card",
  category: "auth",
  title: { en: "Six-digit OTP verification card", zh: "六位验证码校验卡" },
  description: {
    en: "Step-up six-digit OTP verification card built on input-otp with auto-advance, formatted paste normalization, resend countdown and four operational states.",
    zh: "基于 input-otp 构建的双因素六位验证码核验卡，支持自动跳格、带连字符粘贴清洗、重发倒计时及加载、未绑定设备与错误恢复四态。"
  },
  tags: ["auth", "otp", "2fa", "totp", "verification", "input-otp"],
  reference: {
    url: "https://linear.app/login",
    note: "Focused centered verification card with grouped six-digit code slots, countdown resend and calm recovery actions"
  },
  defaultSkin: "vercel",
  defaultMode: "dark"
};
