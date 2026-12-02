import type { BrandSkinContract, BrandTypography, ThemeMode, ThemePalette } from "@/core/tokens";
import type { StarterTemplateSpec } from "@/registry/templates/_taxonomy";

export interface ResolvedTemplateSkin {
  readonly id: string;
  readonly name: string;
  readonly nameZh: string;
  readonly source: "catalog" | "style" | "native";
  readonly isDefault: boolean;
  readonly radiusPx: number;
  readonly swatch: readonly [string, string];
  readonly dark: ThemePalette;
  readonly light: ThemePalette;
  readonly fonts: BrandTypography;
}

export interface ExtendedSkinCandidate extends BrandSkinContract {
  readonly slug?: string;
  readonly nameZh?: string;
  readonly defaultRadius?: number | string;
}

function parseRadiusPx(raw: number | string | undefined, fallback = 6): number {
  if (typeof raw === "number" && Number.isFinite(raw)) {
    return Math.max(0, Math.min(24, raw));
  }
  if (typeof raw === "string") {
    const match = raw.match(/(\d+(?:\.\d+)?)/);
    if (match) {
      const parsed = Number.parseFloat(match[1]!);
      if (Number.isFinite(parsed)) {
        return Math.max(0, Math.min(24, parsed));
      }
    }
  }
  return fallback;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim();
  const normalized =
    clean.length === 3
      ? clean
          .split("")
          .map((ch) => `${ch}${ch}`)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return `rgba(94, 106, 210, ${alpha})`;
  }
  const r = Number.parseInt(normalized.slice(0, 2), 16);
  const g = Number.parseInt(normalized.slice(2, 4), 16);
  const b = Number.parseInt(normalized.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function buildFallbackNativeSkin(template: StarterTemplateSpec): ResolvedTemplateSkin {
  return {
    id: template.skinId,
    name: template.skinLabel,
    nameZh: template.skinLabel,
    source: "native",
    isDefault: true,
    radiusPx: 6,
    swatch: [template.canvas, template.accent],
    dark: {
      canvas: template.canvas,
      surface: template.surface,
      elevated: "#1A1B20",
      border: template.border,
      ink: "#F4F5F8",
      muted: "#8A8F98",
      accent: template.accent,
      accentFg: "#FFFFFF"
    },
    light: {
      canvas: "#FAF9F6",
      surface: "#FFFFFF",
      elevated: "#F2EFE9",
      border: "#E2DFD7",
      ink: "#141413",
      muted: "#5C5B55",
      accent: template.accent,
      accentFg: "#FFFFFF"
    },
    fonts: {
      display: template.detailOverride?.fontDisplay ?? "Inter",
      body: template.detailOverride?.fontBody ?? "Inter",
      mono: template.detailOverride?.fontMono ?? "JetBrains Mono",
      tracking: "-0.02em",
      serif: false
    }
  };
}

function toResolvedSkin(
  candidate: ExtendedSkinCandidate,
  isDefault: boolean
): ResolvedTemplateSkin {
  const isStyle = typeof candidate.nameZh === "string" && candidate.nameZh.length > 0;
  return {
    id: candidate.id,
    name: candidate.name,
    nameZh: candidate.nameZh ?? candidate.name,
    source: isStyle ? "style" : "catalog",
    isDefault,
    radiusPx: parseRadiusPx(candidate.defaultRadius, 6),
    swatch: [candidate.dark.canvas, candidate.dark.accent],
    dark: candidate.dark,
    light: candidate.light,
    fonts: candidate.fonts
  };
}

export function getTemplateCompatibleSkinIds(template: StarterTemplateSpec): readonly string[] {
  const seen = new Set<string>([template.skinId]);
  const ordered = [template.skinId];
  for (const id of template.compatibleSkinIds ?? []) {
    const trimmed = id.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      ordered.push(trimmed);
    }
  }
  return ordered;
}

export function resolveTemplateSkinOptions(
  template: StarterTemplateSpec,
  allSkins: readonly ExtendedSkinCandidate[]
): readonly ResolvedTemplateSkin[] {
  const skinById = new Map<string, ExtendedSkinCandidate>();
  for (const s of allSkins) {
    skinById.set(s.id, s);
  }

  const ids = getTemplateCompatibleSkinIds(template);
  const options: ResolvedTemplateSkin[] = [];

  for (const id of ids) {
    const found = skinById.get(id);
    if (found) {
      options.push(toResolvedSkin(found, id === template.skinId));
    } else if (id === template.skinId) {
      options.push(buildFallbackNativeSkin(template));
    }
  }

  if (options.length === 0) {
    options.push(buildFallbackNativeSkin(template));
  }

  return options;
}

export function resolveTemplateSkin(
  template: StarterTemplateSpec,
  allSkins: readonly ExtendedSkinCandidate[],
  requestedSkinId?: string
): ResolvedTemplateSkin {
  const options = resolveTemplateSkinOptions(template, allSkins);
  const clean = requestedSkinId?.trim();
  if (!clean || clean === template.skinId) {
    return options[0] ?? buildFallbackNativeSkin(template);
  }

  const inCompatible = options.find((opt) => opt.id === clean);
  if (inCompatible) {
    return inCompatible;
  }

  const fromGlobal = allSkins.find((s) => s.id === clean);
  if (fromGlobal) {
    return toResolvedSkin(fromGlobal, false);
  }

  return options[0] ?? buildFallbackNativeSkin(template);
}

function buildThemeVarLines(
  palette: ThemePalette,
  mode: ThemeMode,
  skin: ResolvedTemplateSkin
): string {
  const accentSoft = hexToRgba(palette.accent, mode === "dark" ? 0.16 : 0.1);
  const ok = mode === "dark" ? "#30A46C" : "#18794E";
  const warn = mode === "dark" ? "#F5A524" : "#B45309";
  const danger = mode === "dark" ? "#F06060" : "#C62828";
  const displayStack = skin.fonts.serif
    ? `"${skin.fonts.display}", Georgia, serif`
    : `"${skin.fonts.display}", system-ui, sans-serif`;
  const bodyStack = `"${skin.fonts.body}", system-ui, sans-serif`;
  const monoStack = `"${skin.fonts.mono}", ui-monospace, monospace`;

  return [
    `  --tpl-canvas: ${palette.canvas};`,
    `  --tpl-surface: ${palette.surface};`,
    `  --tpl-elevated: ${palette.elevated};`,
    `  --tpl-border: ${palette.border};`,
    `  --tpl-ink: ${palette.ink};`,
    `  --tpl-muted: ${palette.muted};`,
    `  --tpl-accent: ${palette.accent};`,
    `  --tpl-accent-fg: ${palette.accentFg};`,
    `  --tpl-accent-soft: ${accentSoft};`,
    `  --tpl-ok: ${ok};`,
    `  --tpl-warn: ${warn};`,
    `  --tpl-danger: ${danger};`,
    `  --tpl-radius: ${skin.radiusPx}px;`,
    `  --tpl-font-display: ${displayStack};`,
    `  --tpl-font-body: ${bodyStack};`,
    `  --tpl-font-mono: ${monoStack};`
  ].join("\n");
}

function detectLegacyPrefixes(existingTokensCss?: string): readonly string[] {
  if (!existingTokensCss) return [];
  const matches = new Set<string>();
  for (const m of existingTokensCss.matchAll(/--([a-z]{2,6})-canvas\s*:/g)) {
    const prefix = m[1];
    if (prefix && prefix !== "tpl") {
      matches.add(prefix);
    }
  }
  return Array.from(matches);
}

function buildLegacyAliasLines(prefixes: readonly string[], mode: ThemeMode): string {
  if (prefixes.length === 0) return "";
  const lines: string[] = [];
  for (const p of prefixes) {
    lines.push(
      `  --${p}-canvas: var(--tpl-canvas);`,
      `  --${p}-surface: var(--tpl-surface);`,
      `  --${p}-elevated: var(--tpl-elevated);`,
      `  --${p}-border: var(--tpl-border);`,
      `  --${p}-ink: var(--tpl-ink);`,
      `  --${p}-muted: var(--tpl-muted);`,
      `  --${p}-accent: var(--tpl-accent);`,
      `  --${p}-accent-fg: var(--tpl-accent-fg);`,
      `  --${p}-accent-soft: var(--tpl-accent-soft);`,
      `  --${p}-ok: var(--tpl-ok);`,
      `  --${p}-mint: ${mode === "dark" ? "#30A46C" : "#0B875B"};`
    );
  }
  return `\n${lines.join("\n")}`;
}

function extractExtraTokensAndKeyframes(existingTokensCss?: string): string {
  if (!existingTokensCss) return "";
  const extraParts: string[] = [];
  const keyframesRegex = /@keyframes\s+[^{]+\{(?:[^{}]|\{[^{}]*\})*\}/g;
  for (const m of existingTokensCss.matchAll(keyframesRegex)) {
    extraParts.push(m[0].trim());
  }
  return extraParts.length > 0 ? `\n\n${extraParts.join("\n\n")}` : "";
}

export function compileTemplateTokensCss(
  template: StarterTemplateSpec,
  skin: ResolvedTemplateSkin,
  existingTokensCss?: string
): string {
  const legacyPrefixes = detectLegacyPrefixes(existingTokensCss);
  const darkLines = buildThemeVarLines(skin.dark, "dark", skin);
  const lightLines = buildThemeVarLines(skin.light, "light", skin);
  const legacyDark = buildLegacyAliasLines(legacyPrefixes, "dark");
  const legacyLight = buildLegacyAliasLines(legacyPrefixes, "light");
  const extraKeyframes = extractExtraTokensAndKeyframes(existingTokensCss);
  const defaultMode = template.defaultMode ?? "dark";

  const darkSelectors =
    defaultMode === "dark"
      ? `:root,\n[data-theme="dark"],\n[data-tpl-mode="dark"],\n[data-obsidian-mode="dark"],\n[data-stripe-mode="dark"]`
      : `[data-theme="dark"],\n[data-tpl-mode="dark"],\n[data-obsidian-mode="dark"],\n[data-stripe-mode="dark"]`;

  const lightSelectors =
    defaultMode === "light"
      ? `:root,\n[data-theme="light"],\n[data-tpl-mode="light"],\n[data-obsidian-mode="light"],\n[data-stripe-mode="light"]`
      : `[data-theme="light"],\n[data-tpl-mode="light"],\n[data-obsidian-mode="light"],\n[data-stripe-mode="light"]`;

  return `/* ${template.name} — UIFino Skin Contract (${skin.name}) */
${darkSelectors} {
${darkLines}${legacyDark}
}

${lightSelectors} {
${lightLines}${legacyLight}
}${extraKeyframes}
`;
}

export function buildScopedTemplateSkinCss(
  scopeId: string,
  skin: ResolvedTemplateSkin,
  mode: ThemeMode
): string {
  const palette = mode === "light" ? skin.light : skin.dark;
  const varLines = buildThemeVarLines(palette, mode, skin);
  const legacyAliases = buildLegacyAliasLines(["obs", "stp"], mode);
  const s = `[data-tpl-skin-scope="${scopeId}"]`;
  const ss = `${s}${s}`;

  return `${ss},
${ss}[data-tpl-mode="${mode}"],
${ss} [data-tpl-mode="${mode}"],
${ss} [data-tpl-kit][data-tpl-mode="${mode}"],
${ss} [data-tpl-kit],
${ss} [data-theme="${mode}"],
${ss} [data-obsidian-mode="${mode}"],
${ss} [data-stripe-mode="${mode}"] {
${varLines}${legacyAliases}
}`;
}

/**
 * Extracts a template's own `--tpl-*` CSS declarations for a given ThemeMode from its
 * verbatim `project/src/styles/tokens.css` and scopes them cleanly inside the active
 * sandbox container at high specificity, preventing cross-template global CSS bleed
 * when multiple templates are statically imported in `src/registry/templates/index.ts`.
 */
export function buildTemplateNativeScopedCss(
  scopeId: string,
  tokensCss: string | undefined,
  mode: ThemeMode
): string {
  if (!tokensCss) return "";
  const matchedDeclarations: string[] = [];
  const blockRegex = /([^{}]+)\{([^{}]+)\}/g;

  for (const match of tokensCss.matchAll(blockRegex)) {
    const selector = match[1]?.trim() ?? "";
    const body = match[2] ?? "";
    const isTargetMode =
      selector.includes(`data-tpl-mode="${mode}"`) ||
      selector.includes(`data-theme="${mode}"`);
    if (!isTargetMode) continue;

    for (const line of body.split("\n")) {
      const trimmed = line.trim();
      if (trimmed.startsWith("--tpl-") && trimmed.includes(":")) {
        matchedDeclarations.push(`  ${trimmed.endsWith(";") ? trimmed : `${trimmed};`}`);
      }
    }
  }

  if (matchedDeclarations.length === 0) return "";

  const s = `[data-tpl-skin-scope="${scopeId}"]`;
  const ss = `${s}${s}`;
  return `${ss},
${ss}[data-tpl-mode="${mode}"],
${ss} [data-tpl-mode="${mode}"],
${ss} [data-tpl-kit][data-tpl-mode="${mode}"],
${ss} [data-tpl-kit],
${ss} [data-theme="${mode}"] {
${matchedDeclarations.join("\n")}
}`;
}

export function compileTemplateSkinDesignMdOverride(
  template: StarterTemplateSpec,
  skin: ResolvedTemplateSkin
): string {
  return `> **Active UIFino Skin Applied**: \`${skin.name}\` (\`${skin.id}\`)
> - Dark Tokens: Canvas \`${skin.dark.canvas}\` · Surface \`${skin.dark.surface}\` · Border \`${skin.dark.border}\` · Ink \`${skin.dark.ink}\` · Accent \`${skin.dark.accent}\`
> - Light Tokens: Canvas \`${skin.light.canvas}\` · Surface \`${skin.light.surface}\` · Border \`${skin.light.border}\` · Ink \`${skin.light.ink}\` · Accent \`${skin.light.accent}\`
> - Typography & Radius: Display \`${skin.fonts.display}\` / Body \`${skin.fonts.body}\` / Mono \`${skin.fonts.mono}\` · Base Radius \`${skin.radiusPx}px\`
> - Template Architecture: \`${template.id}\` (${template.kind === "starter" ? "Multi-Route Starter" : "Modular Single-Page Template"})`;
}

export function applyTemplateSkinToFiles(
  template: StarterTemplateSpec,
  rawFiles: Readonly<Record<string, string>>,
  skin?: ResolvedTemplateSkin
): Readonly<Record<string, string>> {
  if (!skin || skin.isDefault) {
    return rawFiles;
  }

  const nextFiles: Record<string, string> = { ...rawFiles };
  const existingTokens = rawFiles["src/styles/tokens.css"];
  nextFiles["src/styles/tokens.css"] = compileTemplateTokensCss(template, skin, existingTokens);

  const existingDesignMd = rawFiles["DESIGN.md"];
  if (existingDesignMd) {
    const banner = compileTemplateSkinDesignMdOverride(template, skin);
    nextFiles["DESIGN.md"] = `${banner}\n\n${existingDesignMd.trim()}\n`;
  }

  return nextFiles;
}
