"use client";

import type { CSSProperties } from "react";
import {
  Pricing3tierDivided,
  type PricingTierSpec
} from "./component";

export interface Pricing3tierDividedDemoTokens {
  readonly canvas?: string;
  readonly surface?: string;
  readonly elevated?: string;
  readonly border?: string;
  readonly ink?: string;
  readonly muted?: string;
  readonly accent?: string;
  readonly accentFg?: string;
  readonly card?: string;
  readonly ctrl?: string;
  readonly badge?: string;
  readonly padStage?: string;
  readonly padCard?: string;
  readonly gap?: string;
  readonly btnH?: string;
  readonly fontDisplay?: string;
  readonly mode?: "dark" | "light";
}

export interface Pricing3tierDividedDemoProps {
  readonly tokens?: Pricing3tierDividedDemoTokens;
  readonly viewport?: "desktop" | "tablet" | "mobile";
  readonly compact?: boolean;
  readonly stateView?: boolean;
  readonly replayKey?: number;
}

const DEMO_TIERS: readonly PricingTierSpec[] = [
  {
    id: "starter",
    name: "个人起步版",
    description: "适合独立创作者与早期原型验证，零门槛立即启用。",
    monthlyPrice: 0,
    yearlyPrice: 0,
    unitLabel: "/ 月",
    billingHintMonthly: "永久免费，无需绑定银行卡",
    billingHintYearly: "永久免费，无需绑定银行卡",
    ctaLabel: "免费开始使用",
    featuresHeading: "核心能力包含：",
    features: [
      "最多 3 个活跃协作项目",
      "每日自动云端版本快照",
      "基础开放接口与 Webhook 回调",
      "标准社区文档与工单支持"
    ]
  },
  {
    id: "pro",
    name: "专业团队版",
    description: "面向快速成长的产品与研发团队，内置完整协作与权限体系。",
    monthlyPrice: 29,
    yearlyPrice: 23,
    unitLabel: "/ 席位·月",
    billingHintMonthly: "按月结算，随时灵活增减席位",
    billingHintYearly: "按年结算 · 每席位每年 ¥276",
    ctaLabel: "开启 14 天试用",
    badge: "最受欢迎",
    featured: true,
    featuresHeading: "包含起步版全部能力，并新增：",
    features: [
      "不限项目数量与多人实时协编",
      "自定义域名、品牌主题与角色权限",
      "90 天完整操作审计与回滚记录",
      "高优先级通道与专属技术响应"
    ]
  },
  {
    id: "enterprise",
    name: "企业定制版",
    description: "为中大型组织提供合规安全加固、私有部署与专属架构支持。",
    monthlyPrice: null,
    yearlyPrice: null,
    customPriceLabel: "联系报价",
    billingHintMonthly: "支持对公合同与阶梯采购折扣",
    billingHintYearly: "支持对公合同与阶梯采购折扣",
    ctaLabel: "预约方案演示",
    featuresHeading: "包含专业版全部能力，并新增：",
    features: [
      "SAML 单点登录与组织目录同步",
      "独立隔离集群与区域数据驻留",
      "99.99% 可用性协议与合规报告",
      "专属客户架构师一对一对接"
    ]
  }
];

export function Pricing3tierDividedDemo({
  tokens,
  compact = false,
  replayKey = 0
}: Pricing3tierDividedDemoProps) {
  const isDark = (tokens?.mode ?? "dark") === "dark";

  const tokenStyle = {
    "--ui-canvas": tokens?.canvas ?? "#09090B",
    "--ui-surface": tokens?.surface ?? "#111113",
    "--ui-elevated": tokens?.elevated ?? "#1C1C1F",
    "--ui-border": tokens?.border ?? "#27272A",
    "--ui-ink": tokens?.ink ?? "#FAFAFA",
    "--ui-muted": tokens?.muted ?? "#A1A1AA",
    "--ui-accent": tokens?.accent ?? "#5E6AD2",
    "--ui-accent-fg": tokens?.accentFg ?? "#FFFFFF",
    "--ui-radius-card": tokens?.card ?? "8px",
    "--ui-radius-ctrl": tokens?.ctrl ?? "6px",
    "--ui-radius-badge": tokens?.badge ?? "4px",
    "--ui-font-display": tokens?.fontDisplay ?? "var(--font-sans, inherit)"
  } as CSSProperties;

  return (
    <div style={tokenStyle}>
      <Pricing3tierDivided
        title="透明清晰的方案，随团队规模平滑扩展"
        subtitle="所有付费方案均附带 14 天全功能免费试用，按需升降级，无隐藏附加费。"
        monthlyLabel="按月付费"
        yearlyLabel="按年付费"
        savingsBadge="省 20%"
        currencySymbol="¥"
        selectedCtaLabel="已选择该方案"
        tiers={DEMO_TIERS}
        defaultCycle="yearly"
        footnote="支持增值税专用发票 · 随时取消不锁约 · 教育与开源团队享专属减免"
        dark={isDark}
        compact={compact}
        replayKey={replayKey}
      />
    </div>
  );
}
