export const content = {
  en: {
    plan: "Team plan",
    seats: "Seats",
    seatUnit: (n: number) => `${n} ${n === 1 ? "seat" : "seats"}`,
    monthly: "Monthly",
    yearly: "Yearly",
    yearlyNote: "Save 20% when billed yearly",
    perMonth: "per month",
    billedYearly: (total: string) => `Billed ${total} once a year`,
    locale: "en-US",
    currency: "USD",
    decrease: "Remove a seat",
    increase: "Add a seat",
    billing: "Billing period",
    cta: "Continue to checkout"
  },
  zh: {
    plan: "团队版",
    seats: "席位",
    seatUnit: (n: number) => `${n} 个席位`,
    monthly: "按月",
    yearly: "按年",
    yearlyNote: "按年付费立省 20%",
    perMonth: "每月",
    billedYearly: (total: string) => `每年一次性收取 ${total}`,
    locale: "zh-CN",
    currency: "CNY",
    decrease: "减少一个席位",
    increase: "增加一个席位",
    billing: "付费周期",
    cta: "前往结算"
  }
} as const;

export const regions = {
  en: {
    title: "Same amount, different regions",
    add: "Add an order",
    reset: "Reset",
    items: [
      { id: "us", label: "United States", locale: "en-US", currency: "USD" },
      { id: "de", label: "Germany", locale: "de-DE", currency: "EUR" },
      { id: "jp", label: "Japan", locale: "en-JP", currency: "JPY" },
      { id: "in", label: "India", locale: "en-IN", currency: "INR" },
      { id: "eg", label: "Egypt", locale: "ar-EG", currency: "EGP" }
    ]
  },
  zh: {
    title: "同一金额，不同地区",
    add: "模拟一笔订单",
    reset: "重置",
    items: [
      { id: "us", label: "美国", locale: "en-US", currency: "USD" },
      { id: "de", label: "德国", locale: "de-DE", currency: "EUR" },
      { id: "jp", label: "日本", locale: "en-JP", currency: "JPY" },
      { id: "in", label: "印度", locale: "en-IN", currency: "INR" },
      { id: "eg", label: "埃及", locale: "ar-EG", currency: "EGP" }
    ]
  }
} as const;

export const stat = {
  en: { title: "Orders today", locale: "en-US" },
  zh: { title: "今日订单", locale: "zh-CN" }
} as const;
