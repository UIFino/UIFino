export const content = {
  en: {
    title: "Support that answers\nbefore the queue grows.",
    description: "Tidewell reads each ticket, finds the answer in your docs, and drafts a reply for your team to send.",
    primaryAction: { label: "Start free trial" },
    secondaryAction: { label: "See it in action" },
    inbox: {
      title: "Inbox",
      tabs: ["Open 24", "Drafted 18"],
      tickets: [
        { id: "t1", customer: "Priya Nair", subject: "Refund for a double charge on the Team plan", time: "2m", tone: "ok", selected: true },
        { id: "t2", customer: "Tomas Berg", subject: "SSO login loops back to the sign-in page", time: "9m", tone: "warn" },
        { id: "t3", customer: "Lena Fischer", subject: "How do I export tickets to CSV?", time: "14m", tone: "ok" },
        { id: "t4", customer: "Omar Haddad", subject: "Webhook retries stopped after Tuesday", time: "26m", tone: "warn" },
        { id: "t5", customer: "Grace Liu", subject: "Change the billing email address", time: "41m", tone: "muted" },
        { id: "t6", customer: "Jonas Weber", subject: "Seats not syncing from Okta", time: "1h", tone: "ok" },
        { id: "t7", customer: "Aiko Tanaka", subject: "Invoice shows the wrong VAT number", time: "2h", tone: "warn" },
        { id: "t8", customer: "Sam Okafor", subject: "Can we move the renewal to June?", time: "3h", tone: "muted" }
      ]
    },
    reply: {
      agent: "Tidewell agent",
      customer: "Priya Nair",
      customerMessage: "I was charged twice for the Team plan on March 3. Can you refund one of them?",
      sourcesTitle: "Found in your docs",
      sources: ["Billing: duplicate charges", "Refund policy, 14 days"],
      draft: "Hi Priya, sorry about the double charge. I have refunded the second payment of $96. It should reach your card in 3 to 5 business days.",
      confidence: "Matches policy, refund within limit",
      edit: { label: "Edit" },
      send: { label: "Send reply" }
    }
  },
  zh: {
    title: "队列还没堆起来，\n客服已经答完了。",
    description: "Tidewell 读懂每张工单，从你的文档里找到答案，并起草好回复，由团队确认后发送。",
    primaryAction: { label: "免费试用" },
    secondaryAction: { label: "看看效果" },
    inbox: {
      title: "收件箱",
      tabs: ["待处理 24", "已起草 18"],
      tickets: [
        { id: "t1", customer: "Priya Nair", subject: "团队版被重复扣款，申请退款", time: "2 分钟", tone: "ok", selected: true },
        { id: "t2", customer: "Tomas Berg", subject: "SSO 登录后又跳回登录页", time: "9 分钟", tone: "warn" },
        { id: "t3", customer: "Lena Fischer", subject: "怎么把工单导出成 CSV？", time: "14 分钟", tone: "ok" },
        { id: "t4", customer: "Omar Haddad", subject: "周二之后 Webhook 不再重试", time: "26 分钟", tone: "warn" },
        { id: "t5", customer: "Grace Liu", subject: "修改账单邮箱", time: "41 分钟", tone: "muted" },
        { id: "t6", customer: "Jonas Weber", subject: "Okta 的席位没有同步", time: "1 小时", tone: "ok" },
        { id: "t7", customer: "Aiko Tanaka", subject: "发票上的税号不对", time: "2 小时", tone: "warn" },
        { id: "t8", customer: "Sam Okafor", subject: "续费能不能推迟到六月？", time: "3 小时", tone: "muted" }
      ]
    },
    reply: {
      agent: "Tidewell 助手",
      customer: "Priya Nair",
      customerMessage: "3 月 3 日团队版被扣了两次款，能退掉其中一笔吗？",
      sourcesTitle: "在你的文档中找到",
      sources: ["账单：重复扣款", "退款政策，14 天内"],
      draft: "Priya 你好，抱歉让你被重复扣款。我已退回第二笔 96 美元，预计 3 到 5 个工作日到账。",
      confidence: "符合政策，退款额度内",
      edit: { label: "编辑" },
      send: { label: "发送回复" }
    }
  }
} as const;
