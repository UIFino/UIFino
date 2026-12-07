import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "api-key-permissions",
  category: "forms",
  title: { en: "API keys & permissions", zh: "API 密钥管理" },
  description: {
    en: "Clean API key table with scoped resource permission dialog, one-time plaintext copy bar and revoke confirmation.",
    zh: "含资源读写权限弹窗、一次性明文复制条与吊销确认的 API 密钥列表，支持加载、空态与异常恢复四态。"
  },
  tags: ["forms", "api-keys", "permissions", "tokens", "dialog"],
  reference: {
    url: "https://resend.com/docs/dashboard/api-keys/introduction",
    note: "Compact API key list with single permission badge, create dialog and one-time secret bar"
  },
  defaultSkin: "linear",
  defaultMode: "dark"
};
