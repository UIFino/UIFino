import { SITE_ORIGIN } from "@/core/site";
import {
  formatTemplateDirectoryTree,
  getTemplateFiles,
  type ResolvedTemplateSkin,
  resolveTemplateSkin,
  resolveTemplateSkinOptions
} from "@/core/template-delivery";
import { findCatalogBrandById } from "@/registry/catalog";
import { ALL_WORKBENCH_SKINS } from "@/registry/skins";
import { findUiStyleBySlug } from "@/registry/styles";
import type {
  SandboxRouteKind,
  StarterTemplateSpec,
  TemplateDetailBundle,
  TemplateDetailOverride,
  TemplateIncludedBlock,
  TemplateRoutePageSpec
} from "./_taxonomy";

export type {
  SandboxRouteKind,
  TemplateDetailBundle,
  TemplateDetailOverride,
  TemplateIncludedBlock,
  TemplateRoutePageSpec
};

function resolveRouteKind(
  routeName: string,
  tplScene: StarterTemplateSpec["scene"]
): SandboxRouteKind {
  const r = routeName.toLowerCase();
  if (r.includes("pric") || r.includes("tier") || r.includes("addon") || r.includes("faq"))
    return "pricing";
  if (r.includes("doc") || r.includes("api") || r.includes("guide") || r.includes("search"))
    return "docs";
  if (r.includes("change") || r.includes("release") || r.includes("note") || r.includes("post"))
    return "changelog";
  if (
    r.includes("sign") ||
    r.includes("login") ||
    r.includes("passkey") ||
    r.includes("auth") ||
    r.includes("reset")
  )
    return "login";
  if (r.includes("chat") || r.includes("thread") || r.includes("artifact") || r.includes("memory"))
    return "chat";
  if (r.includes("setting") || r.includes("key") || r.includes("member") || r.includes("billing"))
    return "settings";
  if (
    r.includes("overview") ||
    r.includes("node") ||
    r.includes("log") ||
    r.includes("alert") ||
    r.includes("kpi") ||
    r.includes("table") ||
    tplScene === "admin"
  ) {
    return "dashboard";
  }
  return "landing";
}

function buildRoutePath(
  routeName: string,
  index: number,
  kind: StarterTemplateSpec["kind"]
): string {
  if (index === 0) return "/";
  const slug = routeName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return kind === "page" ? `/#${slug}` : `/${slug}`;
}

const DEFAULT_BLOCKS_BY_SCENE: Record<string, readonly TemplateIncludedBlock[]> = {
  "ai-studio": [
    {
      id: "ai-chat-agent-thread",
      href: "/components/ai-chat/ai-chat-agent-thread",
      nameZh: "Agent 工具链对话流",
      nameEn: "Agent Tool Thread",
      roleZh: "主会话区",
      roleEn: "Chat Workspace"
    },
    {
      id: "sidebar-collapsible-rail",
      href: "/components/sidebars/sidebar-collapsible-rail",
      nameZh: "可折叠工作区侧栏",
      nameEn: "Collapsible Sidebar",
      roleZh: "会话导航",
      roleEn: "Session Rail"
    },
    {
      id: "cmdk-protocol-palette",
      href: "/components/command/cmdk-protocol-palette",
      nameZh: "全局指令检索框",
      nameEn: "Command Palette",
      roleZh: "快捷呼出",
      roleEn: "Quick Actions"
    },
    {
      id: "empty-wireframe-state",
      href: "/components/empty/empty-wireframe-state",
      nameZh: "建筑线框空态占位",
      nameEn: "Wireframe Empty State",
      roleZh: "新建引导",
      roleEn: "Zero State"
    }
  ],
  admin: [
    {
      id: "sidebar-collapsible-rail",
      href: "/components/sidebars/sidebar-collapsible-rail",
      nameZh: "可折叠侧边栏",
      nameEn: "Workspace Sidebar",
      roleZh: "模块菜单",
      roleEn: "Nav Rail"
    },
    {
      id: "stats-kpi-strip",
      href: "/components/stats/stats-kpi-strip",
      nameZh: "4 列核心指标条",
      nameEn: "KPI Strip",
      roleZh: "实时概览",
      roleEn: "Top Metrics"
    },
    {
      id: "table-telemetry-directory",
      href: "/components/tables/table-telemetry-directory",
      nameZh: "等宽遥测数据表",
      nameEn: "Telemetry Table",
      roleZh: "节点明细",
      roleEn: "Data Grid"
    },
    {
      id: "form-webhook-modal",
      href: "/components/forms/form-webhook-modal",
      nameZh: "表单配置对话框",
      nameEn: "Webhook Modal",
      roleZh: "新增操作",
      roleEn: "Form Action"
    }
  ],
  auth: [
    {
      id: "auth-passkey-card",
      href: "/components/auth/auth-passkey-card",
      nameZh: "Passkey 通行密钥卡",
      nameEn: "Passkey Auth Card",
      roleZh: "主登录框",
      roleEn: "Auth Core"
    },
    {
      id: "auth-sso-split",
      href: "/components/auth/auth-sso-split",
      nameZh: "双栏企业 SSO 认证",
      nameEn: "SSO Split Auth",
      roleZh: "安全登录",
      roleEn: "SSO Panel"
    }
  ]
};

const MARKETING_BLOCKS: readonly TemplateIncludedBlock[] = [
  {
    id: "navbar-sticky-flyout",
    href: "/components/navbars/navbar-sticky-flyout",
    nameZh: "吸顶结构化顶栏",
    nameEn: "Sticky Navbar",
    roleZh: "全局导航",
    roleEn: "Top Nav"
  },
  {
    id: "hero-telemetry-counter",
    href: "/components/hero/hero-telemetry-counter",
    nameZh: "等宽计数首屏",
    nameEn: "Telemetry Hero",
    roleZh: "首屏转化",
    roleEn: "Hero Fold"
  },
  {
    id: "bento-protocol-grid",
    href: "/components/bento/bento-protocol-grid",
    nameZh: "结构化便当网格",
    nameEn: "Protocol Bento Grid",
    roleZh: "核心卖点",
    roleEn: "Features"
  },
  {
    id: "pricing-3tier-divided",
    href: "/components/pricing/pricing-3tier-divided",
    nameZh: "1px 分割三档定价",
    nameEn: "Three-Tier Pricing",
    roleZh: "商业报价",
    roleEn: "Pricing"
  },
  {
    id: "cta-cli-launchpad",
    href: "/components/cta/cta-cli-launchpad",
    nameZh: "CLI 安装号召带",
    nameEn: "CLI Launchpad CTA",
    roleZh: "收口引导",
    roleEn: "Bottom CTA"
  },
  {
    id: "footer-architectural-columns",
    href: "/components/footers/footer-architectural-columns",
    nameZh: "多栏建筑网格页脚",
    nameEn: "Sitemap Footer",
    roleZh: "底部索引",
    roleEn: "Footer"
  }
];

const ROUTE_SUMMARIES: Record<SandboxRouteKind, { readonly zh: string; readonly en: string }> = {
  landing: {
    zh: "含吸顶导航、大字标题首屏、双行动按钮与核心卖点矩阵。",
    en: "Sticky nav, hero fold, dual CTA & core capabilities grid."
  },
  pricing: {
    zh: "按月/按年切换开关、三档透明对比与企业版 CTA。",
    en: "Monthly/yearly toggle, 3-tier feature matrix & enterprise CTA."
  },
  docs: {
    zh: "左侧文档树、结构化 API 说明正文与代码块复制条。",
    en: "Sidebar tree, API reference prose & copyable code snippets."
  },
  changelog: {
    zh: "按版本号与时间线排列的更新发布卡片流。",
    en: "Chronological release notes with semantic version badges."
  },
  login: {
    zh: "邮箱验证码、GitHub/Google SSO 与硬件 Passkey 登录。",
    en: "Email verification, SSO providers & hardware passkey auth."
  },
  dashboard: {
    zh: "顶部实时 KPI 等宽指标栏与可交互状态筛选表格。",
    en: "Tabular KPI metrics strip paired with live telemetry table."
  },
  chat: {
    zh: "多步骤工具调用输出流、引用溯源卡与底部指令输入框。",
    en: "Streaming tool trace cards, citations & bottom prompt composer."
  },
  settings: {
    zh: "工作区权限开关、API Key 列表与安全策略表单。",
    en: "Workspace policy switches, API tokens table & team roles."
  }
};

export interface ResolvedTemplateDetailBundle extends TemplateDetailBundle {
  readonly activeSkin: ResolvedTemplateSkin;
  readonly compatibleSkins: readonly ResolvedTemplateSkin[];
  readonly files: Readonly<Record<string, string>>;
  readonly designMd: string;
}

export function getTemplateDetailBundle(
  template: StarterTemplateSpec,
  requestedSkinId?: string
): ResolvedTemplateDetailBundle {
  const ov = template.detailOverride;
  const compatibleSkins = resolveTemplateSkinOptions(template, ALL_WORKBENCH_SKINS);
  const activeSkin = resolveTemplateSkin(template, ALL_WORKBENCH_SKINS, requestedSkinId);
  const brand = findCatalogBrandById(activeSkin.id);
  const style = findUiStyleBySlug(activeSkin.id);
  const fonts = brand?.fonts ??
    style?.fonts ??
    activeSkin.fonts ?? {
      display: "Geist",
      body: "Inter",
      mono: "JetBrains Mono",
      tracking: "-0.025em"
    };

  const isStarter = template.kind === "starter";

  const goodForZh =
    ov?.goodForZh ??
    (isStarter
      ? [`${template.category} 完整多页应用`, "需要统一明暗主题变量", "快速接入 AI 扩展子页"]
      : [`${template.category} 标准独立页`, "单文件直接嵌入现有项目", "高复用板块快速装配"]);
  const goodForEn =
    ov?.goodForEn ??
    (isStarter
      ? [
          `Full multi-route ${template.category} app`,
          "Shared Light/Dark CSS tokens",
          "AI-ready page expansion"
        ]
      : [
          `Standalone ${template.category} page`,
          "Drop into existing Next.js app",
          "Modular section composition"
        ]);

  const notForZh = ov?.notForZh ?? ["非预期业务强耦合复杂 ERP", "未开启 Tailwind v4 的旧工程"];
  const notForEn = ov?.notForEn ?? [
    "Legacy non-Tailwind codebases",
    "Heavy custom Canvas/WebGL apps"
  ];

  const routePages: readonly TemplateRoutePageSpec[] =
    ov?.routePages ??
    template.routes.map((routeName, idx) => {
      const kind = resolveRouteKind(routeName, template.scene);
      const path = buildRoutePath(routeName, idx, template.kind);
      const summary = ROUTE_SUMMARIES[kind];
      return {
        path,
        labelZh: idx === 0 ? `首页 ${routeName}` : routeName,
        labelEn: routeName,
        summaryZh: summary.zh,
        summaryEn: summary.en,
        kind
      };
    });

  const includedBlocks =
    ov?.includedBlocks ?? DEFAULT_BLOCKS_BY_SCENE[template.scene] ?? MARKETING_BLOCKS;

  const fontDisplay = activeSkin.isDefault ? (ov?.fontDisplay ?? fonts.display) : fonts.display;
  const fontBody = activeSkin.isDefault ? (ov?.fontBody ?? fonts.body) : fonts.body;
  const fontMono = activeSkin.isDefault ? (ov?.fontMono ?? fonts.mono) : fonts.mono;
  const licenseNoteZh = ov?.licenseNoteZh ?? "开源可商用字体配对（Google Fonts OFL 协议）";
  const licenseNoteEn = ov?.licenseNoteEn ?? "Commercial-ready open-source font pairing (OFL)";

  const files = getTemplateFiles(template, activeSkin);
  const directoryTree = ov?.directoryTree ?? formatTemplateDirectoryTree(template.id, files);

  const fallbackCssVariables = `/* Template Tokens: ${template.name} (${activeSkin.name}) */
:root {
  --tpl-canvas: ${activeSkin.dark.canvas};
  --tpl-surface: ${activeSkin.dark.surface};
  --tpl-border: ${activeSkin.dark.border};
  --tpl-accent: ${activeSkin.dark.accent};
  --tpl-font-display: "${fontDisplay}", system-ui, sans-serif;
  --tpl-font-body: "${fontBody}", system-ui, sans-serif;
  --tpl-font-mono: "${fontMono}", ui-monospace, monospace;
}`;
  const cssVariables = files["src/styles/tokens.css"]?.trim() || fallbackCssVariables;
  const designGuardrails = files["DESIGN.md"]?.trim() ?? "";

  const routeResponsibilities = routePages
    .map((p) => `- \`${p.path}\` — **${p.labelZh}** (${p.labelEn})：${p.summaryZh}`)
    .join("\n");

  const fileListSummary = Object.keys(files)
    .sort((a, b) => a.localeCompare(b))
    .map((f) => `- \`${f}\``)
    .join("\n");

  const skinQuery = activeSkin.isDefault ? "" : `?skin=${encodeURIComponent(activeSkin.id)}`;
  const shadcnPullCmd = `npx shadcn@latest add ${SITE_ORIGIN}/r/tpl-${template.id}.json${skinQuery}`;
  const downloadPath = `/api/templates/${template.id}/download${skinQuery}`;

  const aiPrompt = `# UIFino Full-Project Specification — ${template.nameZh} (${template.id})

Please generate or refactor the target workspace strictly following this multi-file architecture. Do not improvise unrelated colors, rounded blob shells, or single-file monoliths.

## 1. Template & Visual Baseline
- Type: ${isStarter ? "Multi-Route Starter Kit (Next.js App Router)" : "Modular Single-Page Template (TSX)"}
- Active Visual Skin: ${activeSkin.name} (\`${activeSkin.id}\` · Base Radius \`${activeSkin.radiusPx}px\`)
- Fonts: Display \`${fontDisplay}\` / Body \`${fontBody}\` / Mono \`${fontMono}\`

## 2. Route & Section Responsibilities
${routeResponsibilities}

## 3. Architectural DO & DON'T Guardrails
${designGuardrails || `- Keep 1px hairline borders (\`--tpl-border\`) and tabular numerals across KPI/pricing values.\n- Bind every color and surface to \`--tpl-*\` tokens for seamless Light/Dark switching.`}

## 4. Mandatory CSS Token Contract (\`src/styles/tokens.css\`)
\`\`\`css
${cssVariables}
\`\`\`

## 5. Multi-File Tree & Deliverables (${Object.keys(files).length} files)
\`\`\`
${directoryTree}
\`\`\`

### Included Files
${fileListSummary}

## 6. Direct Install & Download
- Install directly via shadcn Registry protocol:
  \`${shadcnPullCmd}\`
- Or download complete ZIP package:
  \`${downloadPath}\``;

  return {
    goodForZh,
    goodForEn,
    notForZh,
    notForEn,
    routePages,
    includedBlocks,
    fontDisplay,
    fontBody,
    fontMono,
    licenseNoteZh,
    licenseNoteEn,
    directoryTree,
    cssVariables,
    aiPrompt,
    activeSkin,
    compatibleSkins,
    files,
    designMd: designGuardrails
  };
}
