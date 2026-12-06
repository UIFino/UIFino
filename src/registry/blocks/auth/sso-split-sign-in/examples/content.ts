import type {
  SsoSplitGatewayData,
  SsoSplitSignInLabels
} from "../sso-split-sign-in";

export interface SsoSplitSignInBundle {
  readonly ready: SsoSplitGatewayData;
  readonly loading: SsoSplitGatewayData;
  readonly empty: SsoSplitGatewayData;
  readonly error: SsoSplitGatewayData;
  readonly labels: SsoSplitSignInLabels;
}

const enBase: SsoSplitGatewayData = {
  brand: "HeliosPACS · Clinical Archive",
  environmentBadge: "EU-Med · ISO-27799",
  title: "Federated hospital workspace sign-in",
  subtitle: "Enter your hospital email to route directly to your radiology department SAML or OIDC identity provider.",
  defaultEmail: "m.lindqvist@charite-rad.de",
  directoryTitle: "Federated hospital networks",
  directorySubtitle: "Select your affiliated radiology institution to prefill its federated SAML domain.",
  policyItems: [
    "Hardware-bound session tokens expire after an 8-hour clinical shift",
    "DICOM study access logs stream synchronously to hospital HL7 ATNA",
    "Enforces phishing-resistant MFA assertion from upstream hospital IdP"
  ],
  tenants: [
    {
      id: "charite",
      domain: "charite-rad.de",
      organization: "Charité Diagnostic Imaging",
      provider: "Okta",
      protocol: "SAML 2.0",
      region: "Berlin · DE",
      sampleEmail: "m.lindqvist@charite-rad.de"
    },
    {
      id: "stlukes",
      domain: "stlukes-imaging.org",
      organization: "St. Luke's Thoracic Center",
      provider: "Entra ID",
      protocol: "OIDC",
      region: "Zurich · CH",
      sampleEmail: "e.vogel@stlukes-imaging.org"
    },
    {
      id: "aarhus",
      domain: "auh-radiology.dk",
      organization: "Aarhus University Hospital",
      provider: "ADFS",
      protocol: "SAML 2.0",
      region: "Aarhus · DK",
      sampleEmail: "s.madsen@auh-radiology.dk"
    }
  ]
};

const zhBase: SsoSplitGatewayData = {
  brand: "赫利俄斯影像云 · 放射科归档工作台",
  environmentBadge: "医疗专网 · 等保三级",
  title: "院区联邦单点登录",
  subtitle: "输入医院工作邮箱，自动识别所属院区并跳转至对应医院信息科 SAML 或 OIDC 统一身份源。",
  defaultEmail: "l.shen@xiehe-rad.cn",
  directoryTitle: "已接入医联体联邦名录",
  directorySubtitle: "选择所属合作院区可直接带入对应医院联邦认证域名。",
  policyItems: [
    "终端硬件指纹绑定会话，单次临床排班凭证有效期上限为 8 小时",
    "DICOM 调阅与三维重建操作全量实时写入院内 HL7 ATNA 审计总线",
    "强制校验上游院方身份源的抗钓鱼双因素工牌认证断言"
  ],
  tenants: [
    {
      id: "xiehe",
      domain: "xiehe-rad.cn",
      organization: "协和放射诊断中心",
      provider: "竹云 IAM",
      protocol: "SAML 2.0",
      region: "北京 · 东单院区",
      sampleEmail: "l.shen@xiehe-rad.cn"
    },
    {
      id: "ruijin",
      domain: "ruijin-pacs.org.cn",
      organization: "瑞金胸科影像会诊中心",
      provider: "Entra ID",
      protocol: "OIDC",
      region: "上海 · 瑞金院区",
      sampleEmail: "q.zhou@ruijin-pacs.org.cn"
    },
    {
      id: "zju",
      domain: "zju-imaging.cn",
      organization: "浙大一院核医学与放疗中心",
      provider: "Keycloak",
      protocol: "SAML 2.0",
      region: "杭州 · 庆春院区",
      sampleEmail: "h.chen@zju-imaging.cn"
    }
  ]
};

export const content: Record<"en" | "zh", SsoSplitSignInBundle> = {
  en: {
    ready: enBase,
    loading: {
      ...enBase,
      loadingStep: "Validating SP-initiated AuthnRequest signature with idp.charite-rad.de…"
    },
    empty: {
      ...enBase,
      defaultEmail: "k.solberg@nordic-telerad.io"
    },
    error: {
      ...enBase,
      errorTitle: "Upstream hospital IdP signing certificate expired",
      errorDetail:
        "SAML metadata check failed for idp.charite-rad.de (code SAML_CERT_EXPIRED). Ask hospital IT to publish the rotated X.509 certificate or request a one-time clinical link below."
    },
    labels: {
      emailLabel: "Hospital or institution email",
      emailPlaceholder: "clinician@hospital-domain.org",
      emailInvalid: "Enter a valid institutional email address.",
      matchedIdpPrefix: "Routed IdP",
      degradedIdpPrefix: "Certificate expired",
      continueSso: "Continue with SSO",
      negotiatingSso: "Handshaking with hospital IdP…",
      unboundTitle: "No SAML federation bound for",
      unboundDescription:
        "This email domain does not have an active SAML 2.0 or OIDC connection yet. Select a connected institution from the directory or sign in via one-time clinician link.",
      divider: "or use visiting specialist access",
      sendMagicLink: "Send one-time clinician sign-in link",
      magicSentTitle: "One-time verification link dispatched",
      magicSentHint: "Open the link sent to your institutional inbox within 10 minutes to authorize DICOM viewer access.",
      ssoDispatchedTitle: "Redirecting to hospital identity provider",
      ssoDispatchedHint: "Signed SAML 2.0 AuthnRequest verified. Complete hardware MFA in your hospital portal.",
      switchAccount: "Use a different email",
      retryHandshake: "Retry SAML metadata sync",
      directoryAction: "Use domain",
      activeDomainBadge: "Matched",
      complianceHeading: "Clinical session safeguards"
    }
  },
  zh: {
    ready: zhBase,
    loading: {
      ...zhBase,
      loadingStep: "正在与 idp.xiehe-rad.cn 校验 SAML 2.0 请求签名并协商会话…"
    },
    empty: {
      ...zhBase,
      defaultEmail: "z.wu@huaxi-telerad.cn"
    },
    error: {
      ...zhBase,
      errorTitle: "院方身份源 X.509 签名证书已过期",
      errorDetail:
        "与 idp.xiehe-rad.cn 同步元数据失败（错误码 SAML_CERT_EXPIRED）。请联系医院信息科更新轮换后的公钥证书，或使用下方一次性会诊链接应急接入。"
    },
    labels: {
      emailLabel: "医院或机构工作邮箱",
      emailPlaceholder: "请输入医师工作邮箱",
      emailInvalid: "请输入格式正确的机构邮箱地址。",
      matchedIdpPrefix: "已匹配身份源",
      degradedIdpPrefix: "证书待轮换",
      continueSso: "通过院方单点登录继续",
      negotiatingSso: "正在协商院区单点登录…",
      unboundTitle: "当前邮箱域名尚未绑定联邦单点登录",
      unboundDescription:
        "该机构域名暂未配置 SAML 2.0 或 OIDC 专网连接。可从已接入医联体联邦名录中选择所属院区，或直接发送一次性会诊邮件链接。",
      divider: "或使用外院会诊通道",
      sendMagicLink: "发送一次性会诊登录链接",
      magicSentTitle: "已向医师邮箱发送一次性核验链接",
      magicSentHint: "请在 10 分钟内打开工作邮箱中的加密链接完成阅片终端授权。",
      ssoDispatchedTitle: "已签发 SAML 认证请求并准备跳转",
      ssoDispatchedHint: "院区联邦路由核验通过，请在医院统一认证门户完成工牌双因素确认。",
      switchAccount: "切换其他账号",
      retryHandshake: "重试身份源握手",
      directoryAction: "选择院区",
      activeDomainBadge: "当前匹配",
      complianceHeading: "临床阅片会话合规保障"
    }
  }
};
