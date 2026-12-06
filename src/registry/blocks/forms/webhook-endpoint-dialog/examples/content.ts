import type {
  WebhookEndpointDialogLabels,
  WebhookEventGroup,
  WebhookRegistryData
} from "../webhook-endpoint-dialog";

export interface WebhookEndpointDialogBundle {
  readonly ready: WebhookRegistryData;
  readonly error: WebhookRegistryData;
  readonly labels: WebhookEndpointDialogLabels;
}

const enGroups: readonly WebhookEventGroup[] = [
  {
    id: "safety",
    title: "Cell safety & torque interlocks",
    events: [
      {
        id: "e1",
        code: "cell.estop_tripped",
        summary: "Light-curtain breach or emergency stop relay latched"
      },
      {
        id: "e2",
        code: "servo.torque_drift",
        summary: "Axis J3 harmonic drive exceeded 6.5 Nm threshold"
      }
    ]
  },
  {
    id: "quality",
    title: "AOI vision & weld inspection",
    events: [
      {
        id: "e3",
        code: "weld.seam_verified",
        summary: "Laser seam scan passed porosity tolerance on body-in-white"
      },
      {
        id: "e4",
        code: "aoi.solder_flagged",
        summary: "Inline optical camera held tray for manual rework"
      }
    ]
  },
  {
    id: "firmware",
    title: "PLC & controller firmware",
    events: [
      {
        id: "e5",
        code: "ota.bundle_activated",
        summary: "Signed motion kernel image verified on cell controller"
      }
    ]
  }
];

const zhGroups: readonly WebhookEventGroup[] = [
  {
    id: "safety",
    title: "工位安全光栅与扭矩互锁",
    events: [
      {
        id: "e1",
        code: "cell.estop_tripped",
        summary: "安全光幕遮挡或急停回路触发停机保护"
      },
      {
        id: "e2",
        code: "servo.torque_drift",
        summary: "J3 轴谐波减速器负载扭矩偏离基线超过 6.5 Nm"
      }
    ]
  },
  {
    id: "quality",
    title: "AOI 视觉与激光焊缝质检",
    events: [
      {
        id: "e3",
        code: "weld.seam_verified",
        summary: "白车身激光焊缝气孔率扫描复核通过"
      },
      {
        id: "e4",
        code: "aoi.solder_flagged",
        summary: "在线光学相机检出贴片虚焊并转入复判工位"
      }
    ]
  },
  {
    id: "firmware",
    title: "控制柜固件下发与回滚",
    events: [
      {
        id: "e5",
        code: "ota.bundle_activated",
        summary: "控制柜运动控制内核签名镜像校验并生效"
      }
    ]
  }
];

const enBase: WebhookRegistryData = {
  title: "KukaPulse · Cell Telemetry Webhooks",
  subtitle: "Push signed HMAC-SHA256 assembly cell events to plant MES, PagerDuty and quality ledgers.",
  clusterBadge: "Plant 04 · Augsburg",
  secretPrefix: "whsec_",
  eventGroups: enGroups,
  endpoints: [
    {
      id: "wh-mes",
      url: "https://mes-ingest.bosch-augsburg.de/v2/hooks/cell-bus",
      note: "Primary SAP ME work-order interlock & cycle counter",
      maskedSecret: "whsec_••••91a4",
      active: true,
      subscribedEvents: ["cell.estop_tripped", "weld.seam_verified"],
      lastDelivery: "200 OK · 38s ago",
      testLatencyMs: 94
    },
    {
      id: "wh-oncall",
      url: "https://oncall.siemens-amberg.de/webhooks/robotics",
      note: "Maintenance shift pager for axis torque & E-stop faults",
      maskedSecret: "whsec_••••47c8",
      active: true,
      subscribedEvents: ["cell.estop_tripped", "servo.torque_drift"],
      lastDelivery: "200 OK · 6 mins ago",
      testLatencyMs: 138
    },
    {
      id: "wh-qms",
      url: "https://qms-archive.fanuc-nagoya.jp/aoi/batch-sync",
      note: "Paused during weekend calibration maintenance window",
      maskedSecret: "whsec_••••60f2",
      active: false,
      subscribedEvents: ["aoi.solder_flagged", "ota.bundle_activated"],
      lastDelivery: "Paused · Yesterday",
      testLatencyMs: 186
    }
  ]
};

const zhBase: WebhookRegistryData = {
  title: "库卡脉搏 · 产线事件回调与签名订阅",
  subtitle: "通过 HMAC-SHA256 签名向工厂 MES 执行系统、机修值班台与质量追溯库实时推送产线事件。",
  clusterBadge: "苏州四号总装车间",
  secretPrefix: "whsec_",
  eventGroups: zhGroups,
  endpoints: [
    {
      id: "wh-mes",
      url: "https://mes-ingest.bosch-suzhou.cn/v2/hooks/cell-bus",
      note: "总装车间工单过站互锁与节拍归集主通道",
      maskedSecret: "whsec_••••91a4",
      active: true,
      subscribedEvents: ["cell.estop_tripped", "weld.seam_verified"],
      lastDelivery: "200 OK · 38 秒前",
      testLatencyMs: 94
    },
    {
      id: "wh-oncall",
      url: "https://oncall.siemens-wuxi.cn/webhooks/robotics",
      note: "设备保全班组急停与伺服扭矩越限告警桥接",
      maskedSecret: "whsec_••••47c8",
      active: true,
      subscribedEvents: ["cell.estop_tripped", "servo.torque_drift"],
      lastDelivery: "200 OK · 6 分钟前",
      testLatencyMs: 138
    },
    {
      id: "wh-qms",
      url: "https://qms-archive.inno-smt.cn/aoi/batch-sync",
      note: "周末光学标定维护窗口期间临时挂起投递",
      maskedSecret: "whsec_••••60f2",
      active: false,
      subscribedEvents: ["aoi.solder_flagged", "ota.bundle_activated"],
      lastDelivery: "已暂停 · 昨天 22:15",
      testLatencyMs: 186
    }
  ]
};

export const content: Record<"en" | "zh", WebhookEndpointDialogBundle> = {
  en: {
    ready: enBase,
    error: {
      ...enBase,
      endpoints: enBase.endpoints.map((ep, idx) =>
        idx === 0
          ? {
              ...ep,
              lastDelivery: "504 Gateway Timeout · 148 queued",
              deliveryFailed: true
            }
          : ep
      ),
      errorTitle: "Outbound webhook relay backlog tripped circuit breaker",
      errorDetail:
        "148 signed payloads are buffered in the dead-letter queue after mTLS gateway timeout (code DLQ_BACKLOG_504). Replay buffered deliveries once downstream MES ingress recovers."
    },
    labels: {
      addEndpoint: "Add endpoint",
      dialogTitle: "Register HTTPS webhook endpoint",
      dialogDescription:
        "Provide a TLS-enabled callback URL and subscribe only to the telemetry events this receiver processes.",
      urlLabel: "HTTPS callback URL",
      urlPlaceholder: "https://mes.plant-network.io/webhooks/cell",
      urlInvalid: "Enter a valid https:// callback URL with a qualified hostname.",
      noteLabel: "Receiver description",
      notePlaceholder: "e.g. Body-shop PLC faultbridge",
      eventsHeading: "Subscribed event groups",
      eventsRequired: "Select at least one event to subscribe.",
      cancel: "Cancel",
      saveEndpoint: "Create endpoint",
      activeToggleAria: "Toggle webhook delivery for",
      statusActive: "Active",
      statusPaused: "Paused",
      sendTest: "Test ping",
      rotateSecret: "Rotate secret",
      rotateDialogTitle: "Rotate HMAC signing secret?",
      rotateDialogDescription:
        "A new whsec_ signing secret will be issued immediately and the previous key will expire after a 15-minute dual-signature grace window.",
      confirmRotate: "Rotate signing secret",
      rotatedBannerTitle: "New signing secret active — copy now",
      rotatedBannerHint: "Update your X-KukaPulse-Signature verifier within 15 minutes",
      copySecret: "Copy secret",
      copiedSecret: "Copied",
      dismissBanner: "Done",
      testDeliveredPrefix: "Test ping delivered",
      testPausedNotice: "Endpoint is paused — enable switch before sending test payloads",
      neverDelivered: "Awaiting first event",
      emptyTitle: "No webhook endpoints registered",
      emptyDescription:
        "Connect an HTTPS receiver to stream real-time E-stop interlocks, AOI flags and firmware events.",
      retryDelivery: "Replay queued events & retry"
    }
  },
  zh: {
    ready: zhBase,
    error: {
      ...zhBase,
      endpoints: zhBase.endpoints.map((ep, idx) =>
        idx === 0
          ? {
              ...ep,
              lastDelivery: "504 网关超时 · 148 条待重放",
              deliveryFailed: true
            }
          : ep
      ),
      errorTitle: "回调投递死信队列触发熔断保护",
      errorDetail:
        "下游车间网关双向 TLS 握手超时（错误码 DLQ_BACKLOG_504），当前已有 148 条签名事件暂存于持久化重试队列，恢复后可一键重放。"
    },
    labels: {
      addEndpoint: "新增回调端点",
      dialogTitle: "注册 HTTPS 事件回调端点",
      dialogDescription: "填写启用 TLS 的接收端地址，并按产线业务域勾选需订阅的事件类型。",
      urlLabel: "HTTPS 回调地址",
      urlPlaceholder: "https://mes.plant-network.cn/webhooks/cell",
      urlInvalid: "请输入以 https:// 开头且包含完整域名的有效回调地址。",
      noteLabel: "接收端用途备注",
      notePlaceholder: "例如：焊装车间安灯系统桥接服务",
      eventsHeading: "按分组勾选订阅事件",
      eventsRequired: "请至少勾选一项要订阅的产线事件。",
      cancel: "取消",
      saveEndpoint: "保存并签发密钥",
      activeToggleAria: "切换回调投递开关",
      statusActive: "投递中",
      statusPaused: "已暂停",
      sendTest: "发送测试",
      rotateSecret: "轮换密钥",
      rotateDialogTitle: "确认轮换 HMAC 签名密钥？",
      rotateDialogDescription:
        "系统将立即签发新的 whsec_ 签名密钥，旧密钥保留 15 分钟双签名平滑过渡窗口后自动失效。",
      confirmRotate: "确认轮换密钥",
      rotatedBannerTitle: "新签名密钥已生效，请立即复制保存",
      rotatedBannerHint: "请在 15 分钟过渡期内更新接收端验签配置",
      copySecret: "复制密钥",
      copiedSecret: "已复制",
      dismissBanner: "我已更新",
      testDeliveredPrefix: "测试报文投递成功",
      testPausedNotice: "当前端点处于暂停状态，请先开启右侧开关再发送测试报文",
      neverDelivered: "等待首条产线事件",
      emptyTitle: "当前车间尚未配置事件回调端点",
      emptyDescription: "新增首个 HTTPS 接收端点，实时订阅急停互锁、视觉质检与控制柜固件事件。",
      retryDelivery: "重放积压事件并重试"
    }
  }
};
