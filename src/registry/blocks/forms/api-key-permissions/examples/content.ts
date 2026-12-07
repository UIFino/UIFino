import type {
  ApiKeyPermissionsLabels,
  ApiKeyVaultData
} from "../api-key-permissions";

export interface ApiKeyPermissionsBundle {
  readonly ready: ApiKeyVaultData;
  readonly error: ApiKeyVaultData;
  readonly labels: ApiKeyPermissionsLabels;
}

const enBase: ApiKeyVaultData = {
  secretPrefix: "sk_live_",
  resources: [
    { id: "deployments", label: "Deployments" },
    { id: "logs", label: "Logs" },
    { id: "billing", label: "Billing" }
  ],
  expiryOptions: [
    { value: "never", label: "Never" },
    { value: "30d", label: "30 days" },
    { value: "90d", label: "90 days" }
  ],
  keys: [
    {
      id: "k-prod",
      name: "Production",
      maskedToken: "sk_live_••••84c1",
      permission: "Full access",
      lastUsed: "2m ago"
    },
    {
      id: "k-ci",
      name: "Staging CI",
      maskedToken: "sk_live_••••39a0",
      permission: "Sending",
      lastUsed: "3d ago"
    },
    {
      id: "k-cli",
      name: "CLI local",
      maskedToken: "sk_live_••••71e4",
      permission: "Read only",
      lastUsed: "Never"
    }
  ]
};

const zhBase: ApiKeyVaultData = {
  secretPrefix: "sk_live_",
  resources: [
    { id: "deployments", label: "部署" },
    { id: "logs", label: "日志" },
    { id: "billing", label: "账单" }
  ],
  expiryOptions: [
    { value: "never", label: "永不过期" },
    { value: "30d", label: "30 天" },
    { value: "90d", label: "90 天" }
  ],
  keys: [
    {
      id: "k-prod",
      name: "Production",
      maskedToken: "sk_live_••••84c1",
      permission: "完全访问",
      lastUsed: "2 分钟前"
    },
    {
      id: "k-ci",
      name: "Staging CI",
      maskedToken: "sk_live_••••39a0",
      permission: "仅发送",
      lastUsed: "3 天前"
    },
    {
      id: "k-cli",
      name: "CLI local",
      maskedToken: "sk_live_••••71e4",
      permission: "只读",
      lastUsed: "从未"
    }
  ]
};

export const content: Record<"en" | "zh", ApiKeyPermissionsBundle> = {
  en: {
    ready: enBase,
    error: {
      ...enBase,
      errorMessage: "Failed to refresh last-used timestamps."
    },
    labels: {
      title: "API Keys",
      createKey: "Create key",
      dialogTitle: "Create API key",
      nameLabel: "Name",
      namePlaceholder: "e.g. Production",
      permissionsLabel: "Permissions",
      permRead: "Read",
      permWrite: "Write",
      expiryLabel: "Expiration",
      cancel: "Cancel",
      confirmCreate: "Create",
      secretOnce: "Shown once",
      copySecret: "Copy",
      copiedSecret: "Copied",
      dismissSecret: "Dismiss",
      colName: "Name",
      colToken: "Token",
      colPermission: "Permission",
      colLastUsed: "Last used",
      revoke: "Revoke",
      revokeTitle: "Revoke API key?",
      revokeDescription: "Requests using this key will fail immediately.",
      confirmRevoke: "Revoke",
      permFull: "Full access",
      permReadWrite: "Sending",
      permReadOnly: "Read only",
      neverUsed: "Never",
      emptyTitle: "No API keys",
      emptyDescription: "Create a key to authenticate API requests.",
      retry: "Retry"
    }
  },
  zh: {
    ready: zhBase,
    error: {
      ...zhBase,
      errorMessage: "最近使用时间同步失败。"
    },
    labels: {
      title: "API 密钥",
      createKey: "创建密钥",
      dialogTitle: "创建 API 密钥",
      nameLabel: "名称",
      namePlaceholder: "例如 Production",
      permissionsLabel: "权限",
      permRead: "读取",
      permWrite: "写入",
      expiryLabel: "有效期",
      cancel: "取消",
      confirmCreate: "创建",
      secretOnce: "仅展示一次",
      copySecret: "复制",
      copiedSecret: "已复制",
      dismissSecret: "关闭",
      colName: "名称",
      colToken: "密钥",
      colPermission: "权限",
      colLastUsed: "最近使用",
      revoke: "吊销",
      revokeTitle: "确认吊销密钥？",
      revokeDescription: "使用该密钥的请求将立即失败。",
      confirmRevoke: "吊销",
      permFull: "完全访问",
      permReadWrite: "仅发送",
      permReadOnly: "只读",
      neverUsed: "从未",
      emptyTitle: "暂无 API 密钥",
      emptyDescription: "创建密钥以鉴权接口调用。",
      retry: "重试"
    }
  }
};
