import { FileCheck2, Fingerprint, KeyRound, ShieldCheck } from "lucide-react";

const SECURITY_BASELINES = [
  {
    icon: Fingerprint,
    titleZh: "FIDO2 / WebAuthn 硬件通行密钥",
    titleEn: "FIDO2 & WebAuthn Hardware Passkeys",
    descZh: "私钥仅留存于安全芯片（YubiKey、Touch ID、Windows Hello），从根源阻断钓鱼站点凭据窃取。",
    descEn: "Cryptographic keys remain locked inside device enclaves, eliminating credential-phishing risks."
  },
  {
    icon: KeyRound,
    titleZh: "SAML 2.0 与 OIDC 企业单点联邦",
    titleEn: "SAML 2.0 & OIDC Enterprise Federation",
    descZh: "按企业工作邮箱域名自动路由至 Okta、Microsoft Entra 或 Google Workspace，支持 SCIM 自动同步成员生命周期。",
    descEn: "Automatic domain routing to Okta, Entra ID, or Google Workspace with SCIM group deprovisioning."
  },
  {
    icon: ShieldCheck,
    titleZh: "活跃设备会话即时吊销",
    titleEn: "Instant Device Session Revocation",
    descZh: "每次签发的短生命周期会话令牌绑定设备指纹，管理员或本人可随时一键收回任意终端访问权。",
    descEn: "Short-lived device-bound session tokens can be revoked immediately by members or security admins."
  },
  {
    icon: FileCheck2,
    titleZh: "可导出 JSONL 身份审计轨迹",
    titleEn: "Exportable JSONL Identity Audit Stream",
    descZh: "完整记录登录方式、通行密钥设备标识、IP 归属与策略变更，开箱对接 SIEM 安全日志平台。",
    descEn: "Every authentication event, key attestation, and policy update streams cleanly to your SIEM."
  }
] as const;

export function BrandTrustPanel({
  isZh = false,
  highlighted = false
}: {
  readonly isZh?: boolean;
  readonly highlighted?: boolean;
}) {
  return (
    <aside
      id="trust"
      className={`scroll-mt-10 flex flex-col justify-between gap-8 border-t border-[var(--tpl-border)] bg-[var(--tpl-elevated)]/55 p-6 transition-colors @sm:p-8 @3xl:border-t-0 @3xl:border-l @3xl:p-10 ${
        highlighted ? "ring-1 ring-inset ring-[var(--tpl-accent)]" : ""
      }`}
    >
      <div className="grid gap-6">
        <div className="grid gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--tpl-muted)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--tpl-accent)]" />
              <span>{isZh ? "零密码身份安全基线" : "Passwordless security architecture"}</span>
            </span>
            {highlighted ? (
              <span className="rounded-full bg-[var(--tpl-accent)] px-2.5 py-0.5 text-[10.5px] font-medium text-[var(--tpl-accent-fg)]">
                {isZh ? "安全背书" : "Security"}
              </span>
            ) : null}
          </div>
          <h2
            className="text-xl font-semibold tracking-[-0.025em] text-[var(--tpl-ink)] @sm:text-2xl"
            style={{ fontFamily: "var(--tpl-font-display)" }}
          >
            {isZh
              ? "为研发与安全团队打造的静默认证边界"
              : "Calm, phishing-resistant access for engineering workspaces"}
          </h2>
          <p className="text-xs leading-relaxed text-[var(--tpl-muted)]">
            {isZh
              ? "将硬件密钥、组织单点登录与一次性校验收束在单一入口，减少密码重置噪音与越权暴露面。"
              : "Unify hardware passkeys, federated SSO, and one-time verification into one auditable entry point."}
          </p>
        </div>

        {/* Architectural 1px Security Baseline Grid */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-border)] @sm:grid-cols-2">
          {SECURITY_BASELINES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.titleEn} className="grid content-start gap-2 bg-[var(--tpl-surface)] p-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--tpl-ink)]">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--tpl-muted)]" />
                  <span>{isZh ? item.titleZh : item.titleEn}</span>
                </div>
                <p className="text-[11.5px] leading-relaxed text-[var(--tpl-muted)]">
                  {isZh ? item.descZh : item.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Restrained Engineering Security Quote */}
      <figure className="grid gap-3 rounded-[var(--tpl-radius)] border border-[var(--tpl-border)] bg-[var(--tpl-surface)] p-4 @sm:p-5">
        <blockquote className="text-xs leading-relaxed text-[var(--tpl-ink)]">
          {isZh
            ? "“全员迁入 Vaultline 通行密钥与域名路由 SSO 后，研发团队彻底告别了频繁密码重置与短信验证码延迟，安全审计导出也变成了一项自动任务。”"
            : '"Moving our engineering org onto Vaultline passkeys and domain-routed SSO ended password-reset tickets and turned quarterly access reviews into a single audit export."'}
        </blockquote>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tpl-border)] pt-3 text-[11px] text-[var(--tpl-muted)]">
          <span className="font-medium text-[var(--tpl-ink)]">
            {isZh ? "林晨 · Northstar 安全工程负责人" : "Lin Chen · Head of Security Engineering, Northstar"}
          </span>
          <span style={{ fontFamily: "var(--tpl-font-mono)" }}>FIDO2 · SAML 2.0</span>
        </figcaption>
      </figure>
    </aside>
  );
}
