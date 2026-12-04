import type { ComponentType } from "react";
import type {
  BrandSkinContract,
  BrandTypography,
  RadiusStop,
  ThemeMode,
  ThemePalette
} from "@/core/tokens";

export type StyleGroup =
  | "minimal"
  | "expressive"
  | "editorial"
  | "cyber"
  | "organic"
  | "playful"
  | "luxury"
  | "system";

export const STYLE_GROUPS: readonly StyleGroup[] = [
  "minimal",
  "expressive",
  "editorial",
  "cyber",
  "organic",
  "playful",
  "luxury",
  "system"
];

export type StyleTone = "dark" | "light";

export type StyleScenario =
  | "landing"
  | "dashboard"
  | "ai-workspace"
  | "docs"
  | "commerce"
  | "community";

export const STYLE_SCENARIOS: readonly StyleScenario[] = [
  "landing",
  "dashboard",
  "ai-workspace",
  "docs",
  "commerce",
  "community"
];

export function filterActiveStyleGroups(
  items: readonly { readonly group: StyleGroup }[],
  orderedGroups: readonly StyleGroup[] = STYLE_GROUPS
): readonly StyleGroup[] {
  const present = new Set<StyleGroup>(items.map((item) => item.group));
  return orderedGroups.filter((group) => present.has(group));
}

export function filterActiveStyleScenarios(
  items: readonly { readonly scenarios: readonly StyleScenario[] }[],
  orderedScenarios: readonly StyleScenario[] = STYLE_SCENARIOS
): readonly StyleScenario[] {
  const present = new Set<StyleScenario>();
  for (const item of items) {
    for (const sc of item.scenarios) present.add(sc);
  }
  return orderedScenarios.filter((sc) => present.has(sc));
}

export type StyleSurfaceEffect =
  | "hairline"
  | "flat-mono"
  | "swiss-rule"
  | "soft-shadow"
  | "warm-paper"
  | "frosted-glass"
  | "bento-ring"
  | "brutalist-offset"
  | "soft-tactile"
  | "retro-terminal"
  | "gilt-folio"
  | "amber-hud"
  | "tactile-lip"
  | "organic-linen"
  | "luxury-hairline"
  | "dense-console";

export interface LocalizedText {
  readonly zh: string;
  readonly en: string;
}

export interface StyleSpecimenTableRow {
  readonly code: string;
  readonly name: LocalizedText;
  readonly category: LocalizedText;
  readonly status: "active" | "pending" | "warning";
  readonly statusLabel: LocalizedText;
  readonly metric: string | LocalizedText;
}

export interface StyleSpecimenUniverse {
  readonly brandMark: string;
  readonly wallSubtitle: LocalizedText;
  readonly heroImgLight?: string;
  readonly heroImgDark?: string;
  readonly heroCardTitle: LocalizedText;
  readonly heroCardMeta: LocalizedText;
  readonly heroCardValue: string | LocalizedText;
  readonly displayHeadline: LocalizedText;
  readonly bodySample: LocalizedText;
  readonly quoteSample: LocalizedText;
  readonly kpis: readonly {
    readonly label: LocalizedText;
    readonly value: string | LocalizedText;
  }[];
  readonly primaryCta: LocalizedText;
  readonly secondaryCta: LocalizedText;
  readonly dangerCta: LocalizedText;
  readonly searchPlaceholder: LocalizedText;
  readonly textareaPlaceholder?: LocalizedText;
  readonly inputLabel: LocalizedText;
  readonly inputDefaultValue: string;
  readonly inputValidText: LocalizedText;
  readonly inputInvalidText: LocalizedText;
  readonly selectLabel: LocalizedText;
  readonly selectOptions: readonly LocalizedText[];
  readonly sliderLabel: LocalizedText;
  readonly sliderUnit: string | LocalizedText;
  readonly stepperLabel: LocalizedText;
  readonly switches: readonly LocalizedText[];
  readonly checkboxes: readonly LocalizedText[];
  readonly radioOptions: readonly {
    readonly title: LocalizedText;
    readonly meta: LocalizedText;
  }[];
  readonly tabs: readonly {
    readonly label: LocalizedText;
    readonly summary: LocalizedText;
  }[];
  readonly breadcrumbs: readonly LocalizedText[];
  readonly commandItems: readonly {
    readonly label: LocalizedText;
    readonly shortcut: string;
  }[];
  readonly alerts: {
    readonly info: LocalizedText;
    readonly success: LocalizedText;
    readonly warning: LocalizedText;
    readonly error: LocalizedText;
  };
  readonly toastTitle: LocalizedText;
  readonly toastDesc: LocalizedText;
  readonly progressLabel: LocalizedText;
  readonly progressValue: number;
  readonly filterChips: readonly LocalizedText[];
  readonly statusTags: readonly LocalizedText[];
  readonly avatars: readonly string[];
  readonly tableHeaders: {
    readonly code: LocalizedText;
    readonly item: LocalizedText;
    readonly group: LocalizedText;
    readonly status: LocalizedText;
    readonly metric: LocalizedText;
  };
  readonly tableRows: readonly StyleSpecimenTableRow[];
  readonly dialogTitle: LocalizedText;
  readonly dialogBody: LocalizedText;
  readonly dialogConfirm: LocalizedText;
  readonly tooltipTrigger: LocalizedText;
  readonly tooltipContent: LocalizedText;
  readonly calendarMonth: LocalizedText;
  readonly accordionItems: readonly {
    readonly title: LocalizedText;
    readonly body: LocalizedText;
  }[];
  /** Optional pop/poster accent palette for expressive brutalist/playful cards */
  readonly posterTints?: readonly [string, string, string, string];
}

export interface StyleCoverSet {
  readonly dark: string;
  readonly light: string;
  readonly enDark?: string;
  readonly enLight?: string;
}

export interface UiStyleSpec extends BrandSkinContract {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly nameZh: string;
  readonly group: StyleGroup;
  readonly primaryTone: StyleTone;
  readonly scenarios: readonly StyleScenario[];
  readonly swatch: readonly [string, string];
  readonly summaryEn: string;
  readonly summaryZh: string;
  readonly defaultRadius: RadiusStop;
  readonly radiusLabelEn: string;
  readonly radiusLabelZh: string;
  readonly borderSpec: string;
  readonly shadowSpec: string;
  readonly surfaceEffect: StyleSurfaceEffect;
  readonly fonts: BrandTypography;
  readonly light: ThemePalette;
  readonly dark: ThemePalette;
  readonly dosEn: readonly string[];
  readonly dosZh: readonly string[];
  readonly dontsEn: readonly string[];
  readonly dontsZh: readonly string[];
  readonly goodForEn?: readonly string[];
  readonly goodForZh?: readonly string[];
  readonly notForEn?: readonly string[];
  readonly notForZh?: readonly string[];
  readonly tags: readonly string[];
  readonly references?: readonly string[];
  readonly relatedBrandIds?: readonly string[];
  readonly covers?: StyleCoverSet;
  readonly specimenUniverse?: StyleSpecimenUniverse;
  readonly Showcase?: ComponentType<{
    readonly physics: ResolvedStylePlaygroundPhysics;
    readonly isZh: boolean;
  }>;
  readonly Specimen?: ComponentType<{
    readonly physics: ResolvedStylePlaygroundPhysics;
    readonly isZh: boolean;
  }>;
  readonly Thumbnail?: ComponentType<{
    readonly physics: ResolvedStylePlaygroundPhysics;
    readonly isZh: boolean;
  }>;
}

export interface ResolvedStylePlaygroundPhysics {
  readonly mode: ThemeMode;
  readonly palette: ThemePalette;
  /** Primary action button fill & foreground (decouples restrained monochrome CTAs from luminous signal accents) */
  readonly actionBg: string;
  readonly actionFg: string;
  /** Small-area signature signal accent fill & foreground (pills, ribbons, active markers) */
  readonly signalBg: string;
  readonly signalFg: string;
  /** Guaranteed readable inline accent text against card/canvas surfaces (falls back to ink when < 4.5:1) */
  readonly accentText: string;
  /** Soft translucent wash for subtle highlight badges and active tints */
  readonly accentSoft: string;
  /** Refined accent border tone */
  readonly accentBorder: string;
  /** Low-opacity secondary divider color */
  readonly subtleBorder: string;
  /** Whether this style uses collapsed shared 1px architectural seams */
  readonly isHairlineGrid: boolean;
  readonly cardRadiusPx: number;
  readonly ctrlRadiusPx: number;
  readonly badgeRadiusPx: number;
  readonly borderWidthPx: number;
  readonly cardShadow: string;
  readonly buttonShadow: string;
  readonly inputInsetShadow: string;
  readonly backdropFilter: string;
  readonly surfaceAlphaBg: string;
  readonly elevatedAlphaBg: string;
  readonly fontDisplayCss: string;
  readonly fontBodyCss: string;
  readonly letterSpacing: string;
  readonly uppercaseLabels: boolean;
  readonly hasAmbientOrbs: boolean;
  readonly hasScanlines: boolean;
  readonly hasTopHeavyRule: boolean;
}
