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
  title: "NordicReefer · Telemetry API Keys",
  subtitle: "Issue least-privilege credentials for vessel sensors, customs EDI brokers and cold-store webhooks",
  environmentBadge: "prod · eu-north-1",
  secretPrefix: "nr_live_",
  expiryOptions: [
    { value: "30d", label: "Expires in 30 days" },
    { value: "90d", label: "Expires in 90 days" },
    { value: "365d", label: "Expires in 1 year" }
  ],
  resources: [
    {
      id: "telemetry",
      label: "Reefer container probes",
      description: "Core pulp temperature, return-air humidity and compressor draw"
    },
    {
      id: "manifests",
      label: "Customs & phytosanitary manifests",
      description: "Bill of lading seals, port health clearances and seal photos"
    },
    {
      id: "alerts",
      label: "Cold-chain excursion alerts",
      description: "Threshold rules and PagerDuty / SMS dispatch acknowledgements"
    }
  ],
  keys: [
    {
      id: "k-customs",
      name: "rotterdam-customs-edi",
      maskedToken: "nr_live_••••84c1",
      scopes: ["manifests:write", "telemetry:read"],
      lastUsed: "2 mins ago",
      sourceIp: "185.44.19.82",
      expiryNote: "Expires Feb 19, 2027"
    },
    {
      id: "k-grafana",
      name: "bergen-ops-wallboard",
      maskedToken: "nr_live_••••39a0",
      scopes: ["telemetry:read", "alerts:read"],
      lastUsed: "14 mins ago",
      sourceIp: "91.208.114.6",
      expiryNote: "Expires May 08, 2027"
    },
    {
      id: "k-bridge",
      name: "legacy-maersk-webhook",
      maskedToken: "nr_live_••••71e4",
      scopes: ["telemetry:write", "alerts:write"],
      lastUsed: "Yesterday",
      sourceIp: "194.32.60.15",
      expiryNote: "Expiring in 4 days",
      expiringSoon: true
    }
  ]
};

const zhBase: ApiKeyVaultData = {
  title: "北洋冷链云 · 接口密钥与权限范围",
  subtitle: "为远洋冷藏箱探头、港口报关 EDI 通道与温控告警服务签发最小权限凭证",
  environmentBadge: "生产集群 · 北欧一区",
  secretPrefix: "nr_live_",
  expiryOptions: [
    { value: "30d", label: "30 天后到期" },
    { value: "90d", label: "90 天后到期" },
    { value: "365d", label: "1 年后到期" }
  ],
  resources: [
    {
      id: "telemetry",
      label: "冷藏集装箱温湿度遥测",
      description: "果心探针温度、回风湿度与压缩机启停电流时序流"
    },
    {
      id: "manifests",
      label: "海关舱单与植检证书",
      description: "提单铅封号、入境检疫放行回执与箱门铅封影像"
    },
    {
      id: "alerts",
      label: "超温越限告警策略",
      description: "冷链断链阈值配置与值班短信、语音确认回写"
    }
  ],
  keys: [
    {
      id: "k-customs",
      name: "鹿特丹报关行直连网关",
      maskedToken: "nr_live_••••84c1",
      scopes: ["manifests:write", "telemetry:read"],
      lastUsed: "2 分钟前",
      sourceIp: "185.44.19.82",
      expiryNote: "2027-02-19 到期"
    },
    {
      id: "k-grafana",
      name: "卑尔根调度大屏只读源",
      maskedToken: "nr_live_••••39a0",
      scopes: ["telemetry:read", "alerts:read"],
      lastUsed: "14 分钟前",
      sourceIp: "91.208.114.6",
      expiryNote: "2027-05-08 到期"
    },
    {
      id: "k-bridge",
      name: "船东船期事件回调桥接",
      maskedToken: "nr_live_••••71e4",
      scopes: ["telemetry:write", "alerts:write"],
      lastUsed: "昨天 21:40",
      sourceIp: "194.32.60.15",
      expiryNote: "4 天后到期",
      expiringSoon: true
    }
  ]
};

export const content: Record<"en" | "zh", ApiKeyPermissionsBundle> = {
  en: {
    ready: enBase,
    error: {
      ...enBase,
      errorTitle: "Hardware security module sync timed out",
      errorDetail:
        "KMS signer in eu-north-1 (error KMS_LEASE_503) failed to refresh revocation CRLs. Existing tokens continue authenticating at edge gateways while you retry."
    },
    labels: {
      createKey: "Create API key",
      dialogTitle: "Create scoped API key",
      dialogDescription: "Assign a descriptive service name and restrict access to required endpoints.",
      nameLabel: "Key name",
      namePlaceholder: "e.g. oslo-customs-worker",
      expiryLabel: "Expiration window",
      matrixLabel: "Resource permissions",
      permRead: "Read",
      permWrite: "Write",
      cancel: "Cancel",
      confirmCreate: "Generate key",
      secretBannerTitle: "Copy your new secret key now",
      secretBannerHint: "For security, this full token is shown only once and cannot be retrieved later.",
      copySecret: "Copy token",
      copiedSecret: "Copied",
      dismissSecret: "Done",
      colName: "Service key",
      colToken: "Token prefix",
      colScopes: "Granted scopes",
      colActivity: "Last request",
      colActions: "Action",
      revoke: "Revoke",
      revokeTitle: "Revoke this API key?",
      revokeDescription: "Any service authenticating with this credential will immediately receive 401 responses.",
      confirmRevoke: "Revoke immediately",
      justCreated: "Active",
      neverUsed: "Never used",
      emptyTitle: "No active API keys in this environment",
      emptyDescription: "Mint a scoped credential to ingest container sensor streams or automate customs clearance.",
      retrySync: "Retry KMS sync"
    }
  },
  zh: {
    ready: zhBase,
    error: {
      ...zhBase,
      errorTitle: "硬件加密机密钥吊销列表同步超时",
      errorDetail:
        "北欧一区 KMS 签名节点响应超时（错误码 KMS_LEASE_503）。边缘网关缓存期内已签发密钥仍可正常鉴权，请点击重试恢复管理同步。"
    },
    labels: {
      createKey: "新建接口密钥",
      dialogTitle: "签发限定范围的接口密钥",
      dialogDescription: "填写调用方服务标识，并按资源模块勾选最小必需的读写权限。",
      nameLabel: "密钥名称",
      namePlaceholder: "例如：oslo-customs-worker",
      expiryLabel: "有效期",
      matrixLabel: "资源模块权限",
      permRead: "只读",
      permWrite: "读写",
      cancel: "取消",
      confirmCreate: "立即签发",
      secretBannerTitle: "请立即复制保存完整密钥明文",
      secretBannerHint: "出于安全合规要求，完整密钥明文仅在签发时展示一次，关闭后无法再次查看。",
      copySecret: "复制密钥",
      copiedSecret: "已复制",
      dismissSecret: "我已保存",
      colName: "调用方标识",
      colToken: "密钥掩码",
      colScopes: "授权范围",
      colActivity: "最近调用",
      colActions: "操作",
      revoke: "吊销",
      revokeTitle: "确认立即吊销该密钥？",
      revokeDescription: "吊销后使用该凭证的外部网关与探头上报通道将立即收到 401 拒绝响应。",
      confirmRevoke: "确认吊销",
      justCreated: "已生效",
      neverUsed: "尚未调用",
      emptyTitle: "当前生产环境暂无有效密钥",
      emptyDescription: "按最小权限原则签发第一枚接口密钥，用于接入冷藏箱遥测流或报关回执同步。",
      retrySync: "重试加密机同步"
    }
  }
};
