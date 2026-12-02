export const content = {
  en: {
    brand: "Lintel",
    tagline: "An independent magazine on architecture and the cities we build, published four times a year.",
    colophon: "Printed in Leeds since 2011.",
    newsletter: {
      title: "The Thursday letter",
      description: "One building, one street and one idea worth slowing down for, in your inbox every other Thursday.",
      emailLabel: "Email address",
      placeholder: "Your email address",
      button: "Subscribe",
      submitting: "Subscribing",
      success: "Thank you. A confirmation note is on its way to {email}.",
      invalid: "That address does not look right. Please check it and try again.",
      failed: "We could not reach the list just now. Please try again in a moment.",
      note: "No advertising. Leave whenever you like.",
      change: "Use a different address"
    },
    columns: [
      {
        title: "Sections",
        links: [
          { label: "Buildings", href: "#" },
          { label: "Cities", href: "#" },
          { label: "Interiors", href: "#" },
          { label: "Essays", href: "#" },
          { label: "Photography", href: "#" }
        ]
      },
      {
        title: "Issues",
        links: [
          { label: "Winter 2026", href: "#" },
          { label: "Autumn 2026", href: "#" },
          { label: "Summer 2026", href: "#" },
          { label: "The archive", href: "#" },
          { label: "Back copies", href: "#" }
        ]
      },
      {
        title: "The magazine",
        links: [
          { label: "About Lintel", href: "#" },
          { label: "Contributors", href: "#" },
          { label: "Pitch an essay", href: "#" },
          { label: "Advertise", href: "#" },
          { label: "Contact", href: "#" }
        ]
      }
    ],
    bottom: {
      rights: "© 2026 Lintel Editions Ltd.",
      legal: [
        { label: "Privacy", href: "#" },
        { label: "Terms", href: "#" },
        { label: "Cookies", href: "#" },
        { label: "Accessibility", href: "#" }
      ],
      issue: "Issue 47, Winter 2026"
    }
  },
  zh: {
    brand: "门楣",
    tagline: "一本关于建筑与城市的独立杂志，每年出版四期。",
    colophon: "2011 年创刊，在利兹印制。",
    newsletter: {
      title: "周四来信",
      description: "每两周的周四，一座建筑、一条街道、一个值得慢下来想一想的念头，直接送到你的邮箱。",
      emailLabel: "邮箱地址",
      placeholder: "你的邮箱地址",
      button: "订阅",
      submitting: "正在订阅",
      success: "谢谢你。确认邮件已发往 {email}。",
      invalid: "这个邮箱地址好像不对，请检查后再试。",
      failed: "暂时没能连上订阅服务，请稍后再试。",
      note: "没有广告，随时可以退订。",
      change: "换一个邮箱"
    },
    columns: [
      {
        title: "栏目",
        links: [
          { label: "建筑", href: "#" },
          { label: "城市", href: "#" },
          { label: "室内", href: "#" },
          { label: "随笔", href: "#" },
          { label: "影像", href: "#" }
        ]
      },
      {
        title: "往期",
        links: [
          { label: "2026 年冬季刊", href: "#" },
          { label: "2026 年秋季刊", href: "#" },
          { label: "2026 年夏季刊", href: "#" },
          { label: "全部存档", href: "#" },
          { label: "购买旧刊", href: "#" }
        ]
      },
      {
        title: "关于杂志",
        links: [
          { label: "关于门楣", href: "#" },
          { label: "作者与摄影师", href: "#" },
          { label: "投稿", href: "#" },
          { label: "广告合作", href: "#" },
          { label: "联系我们", href: "#" }
        ]
      }
    ],
    bottom: {
      rights: "© 2026 门楣出版有限公司",
      legal: [
        { label: "隐私政策", href: "#" },
        { label: "服务条款", href: "#" },
        { label: "Cookie 说明", href: "#" },
        { label: "无障碍声明", href: "#" }
      ],
      issue: "第 47 期，2026 年冬"
    }
  }
} as const;
