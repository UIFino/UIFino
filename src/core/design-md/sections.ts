import {
  CATALOG_APP_SCREEN_TYPES,
  type CatalogAppCapture,
  type CatalogBrandSpec,
  type CatalogMeasuredColor,
  type CatalogMeasuredGeometry,
  type CatalogMeasuredType,
  type CatalogScrapedData
} from "./types";

const DEFAULT_ANTI_AI_EN = [
  "NEVER apply multi-stop purple/cyan rainbow text gradients to headlines.",
  "NEVER replace crisp 1px structural borders with heavy colorful neon outer glows.",
  "NEVER inflate card border-radius beyond the brand's native radius ladder."
];

function colorTable(colors: readonly CatalogMeasuredColor[]): string {
  if (colors.length === 0) return "";
  return [
    "### Measured Color Area Share",
    "| Role | CSS Variable | Hex | Share |",
    "| :--- | :--- | :--- | :--- |",
    ...colors.map((c) => `| ${c.roleEn} | \`${c.cssVar}\` | \`${c.hex}\` | ${c.share} |`)
  ].join("\n");
}

function typeTable(types: readonly CatalogMeasuredType[]): string {
  if (types.length === 0) return "";
  return [
    "### Measured Typography & Free Open-Source Alternatives",
    "| Level | Detected Font | Free Alternative | Size / Weight / Line-Height / Tracking |",
    "| :--- | :--- | :--- | :--- |",
    ...types.map(
      (t) =>
        `| ${t.level} | ${t.detectedFamily} | \`${t.freeAlternative}\` | ${t.size} · ${t.weight} · ${t.lineHeight} · ${t.tracking} |`
    )
  ].join("\n");
}

function geometryList(heading: string, geometry: readonly CatalogMeasuredGeometry[]): string {
  if (geometry.length === 0) return "";
  return [
    heading,
    ...geometry.map(
      (g) =>
        `- **${g.targetEn}**: radius \`${g.radius}\` · border \`${g.border}\` · shadow \`${g.shadow}\`${g.extra ? ` · ${g.extra}` : ""}`
    )
  ].join("\n");
}

function scrapedSections(scraped: CatalogScrapedData): string {
  const hoverList =
    scraped.hoverDiffs.length > 0
      ? [
          "### Interactive Hover Transitions",
          ...scraped.hoverDiffs.map(
            (h) =>
              `- **${h.targetEn}**: Rest (\`${h.restBg}\` / border \`${h.restBorder}\` / text \`${h.restColor}\`) → Hover (\`${h.hoverBg}\` / border \`${h.hoverBorder}\` / text \`${h.hoverColor}\`) · \`${h.transition}\``
          )
        ].join("\n")
      : "";

  const pagesAnatomy =
    scraped.pages.length > 0
      ? [
          "## 5. Multi-Page Section Anatomy",
          ...scraped.pages.map((pg) => {
            const items = pg.anatomy
              .map((sec) => {
                const range = sec.bounds
                  ? ` [${sec.bounds.desktop.topPct}%–${(
                      sec.bounds.desktop.topPct + sec.bounds.desktop.heightPct
                    ).toFixed(1)}%]`
                  : "";
                return `- **${sec.index} ${sec.nameEn}** (${sec.layoutEn}${range}): ${sec.noteEn}`;
              })
              .join("\n");
            return `### Page: ${pg.titleEn} (\`${pg.path}\`)\n${items}`;
          })
        ].join("\n\n")
      : "";

  return [
    "## 4. Measured Live DOM Audit",
    colorTable(scraped.measuredColors),
    typeTable(scraped.measuredTypography),
    geometryList(
      `### Component Geometry & Surface Physics (Container Max Width: \`${scraped.containerMaxWidth}\`)`,
      scraped.measuredGeometry
    ),
    hoverList,
    pagesAnatomy
  ]
    .filter(Boolean)
    .join("\n\n");
}

function appSections(capture: CatalogAppCapture): string {
  const inventory = CATALOG_APP_SCREEN_TYPES.flatMap((type) => {
    const screens = capture.screens.filter((s) => s.type === type);
    if (screens.length === 0) return [];
    return [`- **${type}**: ${screens.map((s) => `${s.titleEn}${s.partial ? " (top part)" : ""}`).join(" · ")}`];
  });

  return [
    `## 4. Measured From App Store Screens (${capture.ptWidth}pt-wide device, sizes in pt)`,
    `Source: ${capture.developer} · ${capture.storeUrl} · captured ${capture.capturedAt}`,
    colorTable(capture.measuredColors),
    typeTable(capture.measuredTypography),
    geometryList("### Component Geometry", capture.measuredGeometry),
    ["## 5. Screen Inventory", ...inventory].join("\n")
  ]
    .filter(Boolean)
    .join("\n\n");
}

export function buildDesignMdSections(spec: CatalogBrandSpec): string {
  const spacingLadder = `${spec.spacingScale.join("px · ")}px`;
  const mustKeep = spec.rules.map((rule) => `- **DO**: ${rule}`).join("\n");
  const antiAi = (spec.antiAiRulesEn ?? DEFAULT_ANTI_AI_EN)
    .map((rule) => `- **DON'T**: ${rule}`)
    .join("\n");

  const measuredSections = spec.scraped
    ? scrapedSections(spec.scraped)
    : spec.appCapture
      ? appSections(spec.appCapture)
      : "";

  const guardrailHeading = measuredSections
    ? "## 6. Signature Rules & Anti-AI Slop Guardrails"
    : "## 4. Signature Rules & Anti-AI Slop Guardrails";

  const derivedNote = (mode: "light" | "dark") =>
    spec.appCapture && !spec.appCapture.measuredThemes.includes(mode) ? " (derived, not seen in the app screens)" : "";

  return `# ${spec.name} — DESIGN.md Protocol

## 1. Visual Direction & Fit
${spec.summaryEn}

- **Best Suited For**: ${(spec.goodForEn ?? ["SaaS Marketing", "Product UI", "Changelogs"]).join(" · ")}
- **Avoid Using For**: ${(spec.notForEn ?? ["Discount Marketplaces", "Gamified Arcade Portals"]).join(" · ")}

## 2. Surface & Color Hierarchy
- **Dark Mode**: Canvas \`${spec.dark.canvas}\` · Surface \`${spec.dark.surface}\` · Border \`1px solid ${spec.dark.border}\` · Ink \`${spec.dark.ink}\` · Accent \`${spec.dark.accent}\`${derivedNote("dark")}
- **Light Mode**: Canvas \`${spec.light.canvas}\` · Surface \`${spec.light.surface}\` · Border \`1px solid ${spec.light.border}\` · Ink \`${spec.light.ink}\` · Accent \`${spec.light.accent}\`${derivedNote("light")}

## 3. Typography, Geometry & Spacing
- **Display / Body**: \`${spec.fonts.display}\` (Open-source alternative: \`${spec.openFontAlt ?? "Inter / Geist"}\`), tracking \`${spec.fonts.tracking}\`.
- **Monospace**: \`${spec.fonts.mono}\` with \`font-variant-numeric: tabular-nums\`.
- **Radius & Rhythm**: Default radius \`${spec.defaultRadius}\` (ladder: ${spec.radiusScale.join(", ")}), spacing \`${spacingLadder}\`.
${measuredSections ? `\n${measuredSections}\n` : ""}
${guardrailHeading}
${mustKeep}
${antiAi}
`;
}
