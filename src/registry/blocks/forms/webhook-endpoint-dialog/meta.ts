import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "webhook-endpoint-dialog",
  category: "forms",
  title: { en: "Webhook endpoints & event subscription dialog", zh: "事件回调配置表单" },
  description: {
    en: "Webhook endpoint manager with HTTPS callback validation, grouped multi-select event subscriptions, HMAC signing secret rotation, test ping feedback and four operational states.",
    zh: "支持 HTTPS 回调地址校验、按业务域分组多选订阅事件、HMAC 签名密钥轮换确认、实时测试推送回执及完整四态的事件回调配置面板。"
  },
  tags: ["forms", "webhooks", "events", "dialog", "hmac", "integrations"],
  reference: {
    url: "https://dashboard.stripe.com/webhooks",
    note: "Webhook endpoint list paired with a grouped event-subscription modal, secret rotation and test delivery status"
  },
  defaultSkin: "claude",
  defaultMode: "light"
};
