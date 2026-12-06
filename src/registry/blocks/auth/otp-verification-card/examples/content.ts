import type {
  OtpChallengeData,
  OtpVerificationCardLabels
} from "../otp-verification-card";

export interface OtpVerificationCardBundle {
  readonly ready: OtpChallengeData;
  readonly loading: OtpChallengeData;
  readonly empty: OtpChallengeData;
  readonly error: OtpChallengeData;
  readonly labels: OtpVerificationCardLabels;
}

const enBase: OtpChallengeData = {
  brand: "AeroDispatch · Flight Control",
  channelBadge: "TOTP · Step-up",
  title: "Authorize ETOPS flight release",
  subtitle: "Enter the six-digit code from the dispatch authenticator bound to",
  maskedTarget: "k.takahashi@ana-ops.jp",
  operationRef: "Release #FD-408 · JA792A",
  operationDetail: "RJTT Tokyo Haneda to EGLL London",
  defaultCode: "842916",
  initialCooldownSec: 38
};

const zhBase: OtpChallengeData = {
  brand: "航务签派云 · 运行控制中心",
  channelBadge: "动态口令 · 二次复核",
  title: "签派放行单双因素核验",
  subtitle: "请输入已绑定值班签派员令牌上的六位动态验证码：",
  maskedTarget: "zhou.ming@aircargo-ops.cn",
  operationRef: "放行单 #FD-408 · B-2097",
  operationDetail: "ZSPD 上海浦东 至 EDDF 法兰克福",
  defaultCode: "842916",
  initialCooldownSec: 38
};

export const content: Record<"en" | "zh", OtpVerificationCardBundle> = {
  en: {
    ready: enBase,
    loading: {
      ...enBase,
      defaultCode: "842916",
      loadingStep: "Verifying TOTP time-step window against dispatch HSM…"
    },
    empty: {
      ...enBase,
      channelBadge: "2FA · Unenrolled",
      subtitle: "Step-up verification required for duty dispatcher seat",
      defaultCode: ""
    },
    error: {
      ...enBase,
      defaultCode: "842910",
      initialCooldownSec: 0,
      errorTitle: "Code expired or mismatched",
      errorDetail:
        "The submitted TOTP window has elapsed (3 of 5 attempts remaining). Clear the slots to enter the latest code from your authenticator."
    },
    labels: {
      codeLabel: "Six-digit verification code",
      verifyAction: "Countersign & release flight",
      verifyingAction: "Verifying dispatch signature…",
      resendReady: "Send SMS backup code",
      resendCountdownPrefix: "SMS backup in ",
      resendCountdownSuffix: "s",
      resentToast: "Fresh six-digit SMS code sent to registered crew phone.",
      verifiedTitle: "Flight release countersigned",
      verifiedDescription:
        "Cryptographic dispatch release transmitted to ACARS flight deck printer and Eurocontrol.",
      verifyAnother: "Verify another release",
      emptyTitle: "No hardware or TOTP token enrolled",
      emptyDescription:
        "This dispatcher seat has not paired an RFC 6238 authenticator yet. Request a one-time SMS code to your duty mobile to continue.",
      emptyPrimaryAction: "Send duty mobile SMS code",
      clearAndRetry: "Clear slots & re-enter",
      backupKeyHint: "Code rotates every 30s"
    }
  },
  zh: {
    ready: zhBase,
    loading: {
      ...zhBase,
      defaultCode: "842916",
      loadingStep: "正在向签派加密机校验动态口令时间窗口与放行签名…"
    },
    empty: {
      ...zhBase,
      channelBadge: "双因素 · 未绑定",
      subtitle: "签派放行需完成双因素核验，当前值班席位账号：",
      defaultCode: ""
    },
    error: {
      ...zhBase,
      defaultCode: "842910",
      initialCooldownSec: 0,
      errorTitle: "验证码已过期或核验不匹配",
      errorDetail:
        "当前 30 秒口令窗口已失效（剩余可重试次数：3 / 5）。请清空输入框后填写令牌刷新出的最新六位数字。"
    },
    labels: {
      codeLabel: "六位数字动态口令",
      verifyAction: "确认会签并签发放行单",
      verifyingAction: "正在核验放行签名…",
      resendReady: "改发值班短信验证码",
      resendCountdownPrefix: "",
      resendCountdownSuffix: " 秒后可发短信码",
      resentToast: "已向备案值班手机下发新的六位短信核验码。",
      verifiedTitle: "签派放行单已完成双因素会签",
      verifiedDescription: "数字签名放行报文已通过 ACARS 数据链下发至机载打印机与空管席位。",
      verifyAnother: "继续核验下一张放行单",
      emptyTitle: "当前席位尚未绑定动态口令器",
      emptyDescription:
        "系统未检测到该签派席位绑定的硬件令牌或手机口令应用，可先向值班备案手机发送一次性短信验证码完成应急核验。",
      emptyPrimaryAction: "发送值班手机短信码",
      clearAndRetry: "清空重填",
      backupKeyHint: "口令每 30 秒自动轮换"
    }
  }
};
