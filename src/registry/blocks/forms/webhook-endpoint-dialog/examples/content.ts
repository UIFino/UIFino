import type {
  WebhookEndpointDialogLabels,
  WebhookEndpointItem,
  WebhookEventGroup
} from "../webhook-endpoint-dialog";

export interface WebhookEndpointContent {
  readonly endpoints: readonly WebhookEndpointItem[];
  readonly errorEndpoints: readonly WebhookEndpointItem[];
  readonly eventGroups: readonly WebhookEventGroup[];
  readonly labels: WebhookEndpointDialogLabels;
}

const enGroups: readonly WebhookEventGroup[] = [
  {
    id: "billing",
    label: "Billing",
    events: ["invoice.paid", "invoice.payment_failed", "checkout.session.completed"]
  },
  {
    id: "subscriptions",
    label: "Subscriptions",
    events: [
      "customer.subscription.created",
      "customer.subscription.updated",
      "customer.subscription.deleted"
    ]
  }
];

const zhGroups: readonly WebhookEventGroup[] = [
  {
    id: "billing",
    label: "账单",
    events: ["invoice.paid", "invoice.payment_failed", "checkout.session.completed"]
  },
  {
    id: "subscriptions",
    label: "订阅",
    events: [
      "customer.subscription.created",
      "customer.subscription.updated",
      "customer.subscription.deleted"
    ]
  }
];

const enEndpoints: readonly WebhookEndpointItem[] = [
  {
    id: "wh-1",
    url: "https://api.brightlane.io/webhooks/stripe",
    active: true,
    events: ["invoice.paid", "checkout.session.completed"],
    lastDelivery: "200 OK · 2m ago",
    latencyMs: 84
  },
  {
    id: "wh-2",
    url: "https://billing.vela.dev/hooks/events",
    active: true,
    events: ["customer.subscription.updated", "invoice.payment_failed"],
    lastDelivery: "200 OK · 14m ago",
    latencyMs: 112
  },
  {
    id: "wh-3",
    url: "https://staging.kanso.io/api/webhooks",
    active: false,
    events: ["customer.subscription.created"],
    lastDelivery: "Paused",
    latencyMs: 96
  }
];

const zhEndpoints: readonly WebhookEndpointItem[] = [
  {
    id: "wh-1",
    url: "https://api.brightlane.io/webhooks/stripe",
    active: true,
    events: ["invoice.paid", "checkout.session.completed"],
    lastDelivery: "200 OK · 2 分钟前",
    latencyMs: 84
  },
  {
    id: "wh-2",
    url: "https://billing.vela.dev/hooks/events",
    active: true,
    events: ["customer.subscription.updated", "invoice.payment_failed"],
    lastDelivery: "200 OK · 14 分钟前",
    latencyMs: 112
  },
  {
    id: "wh-3",
    url: "https://staging.kanso.io/api/webhooks",
    active: false,
    events: ["customer.subscription.created"],
    lastDelivery: "已暂停",
    latencyMs: 96
  }
];

export const content: Record<"en" | "zh", WebhookEndpointContent> = {
  en: {
    endpoints: enEndpoints,
    errorEndpoints: enEndpoints.map((ep, idx) =>
      idx === 0 ? { ...ep, lastDelivery: "504 Timeout", failed: true } : ep
    ),
    eventGroups: enGroups,
    labels: {
      title: "Webhooks",
      addEndpoint: "Add endpoint",
      active: "Active",
      paused: "Paused",
      test: "Test",
      rotateSecret: "Rotate secret",
      toggleAria: "Toggle endpoint",
      dialogTitle: "Add endpoint",
      dialogDescription: "Send real-time webhook events to an HTTPS URL.",
      urlLabel: "Endpoint URL",
      urlPlaceholder: "https://api.company.com/webhooks",
      urlInvalid: "Enter a valid https:// URL.",
      eventsLabel: "Events",
      eventsInvalid: "Select at least one event.",
      cancel: "Cancel",
      create: "Add endpoint",
      secretNotice: "Signing secret",
      copy: "Copy",
      copied: "Copied",
      emptyTitle: "No webhook endpoints",
      emptyDescription: "Add an HTTPS endpoint to receive real-time events.",
      errorTitle: "Delivery failing",
      errorDescription: "504 Timeout on primary endpoint.",
      retry: "Retry",
      neverDelivered: "Ready"
    }
  },
  zh: {
    endpoints: zhEndpoints,
    errorEndpoints: zhEndpoints.map((ep, idx) =>
      idx === 0 ? { ...ep, lastDelivery: "504 超时", failed: true } : ep
    ),
    eventGroups: zhGroups,
    labels: {
      title: "Webhook",
      addEndpoint: "添加端点",
      active: "启用",
      paused: "已暂停",
      test: "测试",
      rotateSecret: "轮换密钥",
      toggleAria: "切换端点状态",
      dialogTitle: "添加端点",
      dialogDescription: "向指定的 HTTPS 地址推送实时事件通知。",
      urlLabel: "端点 URL",
      urlPlaceholder: "https://api.company.com/webhooks",
      urlInvalid: "请输入有效的 https:// 地址。",
      eventsLabel: "订阅事件",
      eventsInvalid: "请至少选择一项事件。",
      cancel: "取消",
      create: "添加端点",
      secretNotice: "签名密钥",
      copy: "复制",
      copied: "已复制",
      emptyTitle: "暂无回调端点",
      emptyDescription: "添加 HTTPS 端点以接收实时事件通知。",
      errorTitle: "投递异常",
      errorDescription: "主回调端点响应 504 超时。",
      retry: "重试",
      neverDelivered: "就绪"
    }
  }
};
