import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "webhook-endpoint-dialog",
  category: "forms",
  title: { en: "Webhook endpoints", zh: "Webhook 端点配置" },
  description: {
    en: "Webhook endpoint manager with HTTPS URL validation, grouped event multi-select dialog, secret rotation, test ping and four states.",
    zh: "Webhook 回调管理面板，支持 HTTPS 地址校验、分组事件多选弹窗、签名密钥轮换、测试推送及四种状态。"
  },
  tags: ["forms", "webhooks", "events", "dialog", "integrations"],
  reference: {
    url: "https://dashboard.stripe.com/webhooks",
    note: "Compact webhook endpoint list with grouped event picker modal, secret rotation and test ping"
  },
  defaultSkin: "linear",
  defaultMode: "dark"
};
