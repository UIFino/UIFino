export const content = {
  en: {
    title: "Pricing",
    description: "Send your first 3,000 emails free. Pay for volume when you need it.",
    monthlyLabel: "Monthly",
    annualLabel: "Annual",
    discountBadge: "Save 20%",
    perMonth: "/ mo",
    billedAnnually: "{total} billed yearly",
    billedMonthly: "Billed every month",
    tiers: [
      {
        id: "free",
        name: "Free",
        monthlyPrice: 0,
        volume: "3,000 emails / mo",
        volumeNote: "Up to 100 emails a day",
        features: ["1 sending domain", "1 API key", "REST API and SMTP relay", "1 day of logs", "Community support"],
        hint: "No card needed",
        cta: "Start for free"
      },
      {
        id: "pro",
        name: "Pro",
        monthlyPrice: 20,
        annualMonthlyPrice: 16,
        volume: "50,000 emails / mo",
        volumeNote: "Extra emails $0.90 per 1,000",
        features: [
          "10 sending domains",
          "Unlimited API keys",
          "Webhooks to 5 endpoints",
          "Open and click tracking",
          "3 days of logs",
          "Email support"
        ],
        cta: "Get Pro"
      },
      {
        id: "scale",
        name: "Scale",
        monthlyPrice: 75,
        annualMonthlyPrice: 60,
        volume: "250,000 emails / mo",
        volumeNote: "Extra emails $0.65 per 1,000",
        features: [
          "Everything in Pro",
          "1,000 sending domains",
          "Webhooks to 25 endpoints",
          "Dedicated IP for $30/mo",
          "Automatic suppression lists",
          "30 days of logs",
          "Shared Slack channel"
        ],
        cta: "Get Scale",
        highlighted: true,
        badge: "Most popular"
      },
      {
        id: "enterprise",
        name: "Enterprise",
        monthlyPrice: null,
        customPrice: "Custom",
        volume: "Millions of emails / mo",
        volumeNote: "Volume pricing from $0.30/1,000",
        features: [
          "Everything in Scale",
          "Dedicated IP pool with warm-up",
          "SAML single sign-on",
          "99.99% uptime SLA",
          "1 year of log retention",
          "Named deliverability engineer"
        ],
        hint: "Annual contract",
        cta: "Talk to sales"
      }
    ]
  },
  zh: {
    title: "价格",
    description: "前 3,000 封邮件免费，用量上来了再付费。",
    monthlyLabel: "按月",
    annualLabel: "按年",
    discountBadge: "省 20%",
    perMonth: "/ 月",
    billedAnnually: "按年结算 {total}",
    billedMonthly: "每月结算",
    tiers: [
      {
        id: "free",
        name: "免费版",
        monthlyPrice: 0,
        volume: "每月 3,000 封",
        volumeNote: "每天最多 100 封",
        features: ["1 个发信域名", "1 个 API 密钥", "REST API 与 SMTP 中继", "日志保留 1 天", "社区支持"],
        hint: "无需绑卡",
        cta: "免费开始"
      },
      {
        id: "pro",
        name: "专业版",
        monthlyPrice: 20,
        annualMonthlyPrice: 16,
        volume: "每月 50,000 封",
        volumeNote: "超出部分每千封 $0.90",
        features: ["10 个发信域名", "不限数量的 API 密钥", "最多 5 个 Webhook 地址", "打开与点击追踪", "日志保留 3 天", "邮件支持"],
        cta: "选择专业版"
      },
      {
        id: "scale",
        name: "规模版",
        monthlyPrice: 75,
        annualMonthlyPrice: 60,
        volume: "每月 250,000 封",
        volumeNote: "超出部分每千封 $0.65",
        features: [
          "专业版全部功能",
          "1,000 个发信域名",
          "最多 25 个 Webhook 地址",
          "可加购独立 IP，$30 / 月",
          "自动抑制名单",
          "日志保留 30 天",
          "专属 Slack 频道"
        ],
        cta: "选择规模版",
        highlighted: true,
        badge: "最受欢迎"
      },
      {
        id: "enterprise",
        name: "企业版",
        monthlyPrice: null,
        customPrice: "定制",
        volume: "每月百万封以上",
        volumeNote: "批量价低至每千封 $0.30",
        features: ["规模版全部功能", "独立 IP 池与预热", "SAML 单点登录", "99.99% 可用性 SLA", "日志保留 1 年", "专属送达率工程师"],
        hint: "按年签约",
        cta: "联系销售"
      }
    ]
  }
} as const;
