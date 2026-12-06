import type { BlockMeta } from "../../types";

export const meta: BlockMeta = {
  name: "api-key-permissions",
  category: "forms",
  title: { en: "API keys & scoped permissions", zh: "接口密钥与权限管理" },
  description: {
    en: "Scoped API key manager with create dialog, granular read and write resource matrix, one-time secret copy banner, revoke confirmation and four operational states.",
    zh: "支持新建密钥弹窗、按资源细粒度勾选读写权限、一次性明文复制提示与吊销确认的密钥管理面板，配齐加载、空态与异常恢复四态。"
  },
  tags: ["forms", "api-keys", "permissions", "security", "tokens", "dialog"],
  reference: {
    url: "https://resend.com/docs/dashboard/api-keys/introduction",
    note: "Scoped API key table paired with resource-level permission checkboxes and one-time secret reveal"
  },
  defaultSkin: "linear",
  defaultMode: "dark"
};
