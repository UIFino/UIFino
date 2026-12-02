import { AI_TOOL_NAMES, fenceCode } from "@/core/ai-delivery";
import { computeBackgroundStudio } from "@/core/studios/background";
import {
  computeWcagContrast,
  generateColorShadeScale,
  serializeColorScaleCode
} from "@/core/studios/colors";
import { MOTION_STUDIO_PRESETS, serializeMotionCode } from "@/core/studios/motion";
import { computeShadowStudio } from "@/core/studios/shadow";
import {
  computeTypeScale,
  EASING_PRESETS,
  serializeTypographyCode
} from "@/core/studios/typography";
import { errorResult, type JsonObject, type McpToolDefinition, type McpToolResult, textResult } from "../types";
import { type AiToolContext, READ_ONLY_ANNOTATIONS, readString } from "./shared";

const TOKEN_TYPES = ["colors", "typography", "background", "shadow", "motion"] as const;
type TokenType = (typeof TOKEN_TYPES)[number];
const BACKGROUND_ENGINES = ["grid", "dots", "aurora", "grain"] as const;
const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

type CodeFormat = "css" | "tailwind";

function readHex(args: JsonObject, key: string, fallback: string): string | McpToolResult {
  const value = readString(args, key);
  if (value === undefined) {
    return fallback;
  }
  return HEX_COLOR.test(value)
    ? value
    : errorResult(`"${key}" must be a hex color such as #5E6AD2. Received "${value}".`);
}

function readNumber(args: JsonObject, key: string, fallback: number, min: number, max: number) {
  const value = args[key];
  const parsed = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
}

function codeBlock(code: string, format: CodeFormat): string {
  return fenceCode(code, format === "tailwind" ? "ts" : "css");
}

function isResult(value: string | McpToolResult): value is McpToolResult {
  return typeof value !== "string";
}

function computeColors(args: JsonObject, format: CodeFormat): McpToolResult {
  const seed = readHex(args, "seedHex", "#5E6AD2");
  const fg = readHex(args, "fgHex", "#F3F5F8");
  const bg = readHex(args, "bgHex", "#0A0B0E");
  if (isResult(seed)) return seed;
  if (isResult(fg)) return fg;
  if (isResult(bg)) return bg;

  const shades = generateColorShadeScale(seed);
  const contrast = computeWcagContrast(fg, bg);
  const verdict = (pass: boolean) => (pass ? "pass" : "fail");
  return textResult(
    [
      `# Color scale from ${seed}`,
      "",
      shades.map((shade) => `${shade.stop} ${shade.hex}`).join(" · "),
      "",
      `Contrast of ${fg} on ${bg}: ${contrast.ratioText}. AA body text ${verdict(contrast.aaNormal)}, AA large text ${verdict(contrast.aaLarge)}, AAA body text ${verdict(contrast.aaaNormal)}.`,
      "",
      codeBlock(serializeColorScaleCode("brand", shades, format), format)
    ].join("\n")
  );
}

function computeTypography(args: JsonObject, format: CodeFormat): McpToolResult {
  const basePx = readNumber(args, "basePx", 16, 12, 22);
  const ratio = readNumber(args, "ratio", 1.2, 1.067, 1.618);
  const steps = computeTypeScale(basePx, ratio);
  const easing = EASING_PRESETS[0];
  if (!easing) {
    return errorResult("Typography presets are unavailable.");
  }
  return textResult(
    [
      `# Type scale, base ${basePx}px, ratio ${ratio}`,
      "",
      "| Token | px | rem | Line height | Tracking |",
      "| :--- | ---: | :--- | :--- | :--- |",
      ...steps.map(
        (step) => `| ${step.token} | ${step.px} | ${step.rem} | ${step.lineHeight} | ${step.tracking} |`
      ),
      "",
      codeBlock(serializeTypographyCode(steps, easing, format), format)
    ].join("\n")
  );
}

function computeBackground(args: JsonObject, format: CodeFormat): McpToolResult {
  const canvas = readHex(args, "bgHex", "#161618");
  const accent = readHex(args, "seedHex", "#CEFF00");
  if (isResult(canvas)) return canvas;
  if (isResult(accent)) return accent;
  const requested = readString(args, "engine");
  const engine = BACKGROUND_ENGINES.find((candidate) => candidate === requested) ?? "grid";
  const output = computeBackgroundStudio({ engine, canvas, accent }, format);
  return textResult(
    [`# Background pattern: ${engine} on ${canvas}`, "", codeBlock(output.code, format)].join("\n")
  );
}

function computeShadow(args: JsonObject, format: CodeFormat): McpToolResult {
  const mode = readString(args, "mode") === "light" ? "light" : "dark";
  const output = computeShadowStudio({ mode }, format);
  return textResult(
    [
      `# Elevation shadows, ${mode} mode`,
      "",
      ...output.tiers.map((tier) => `- ${tier.labelEn} (z-index ${tier.zIndex}): \`${tier.boxShadow}\``),
      "",
      codeBlock(output.code, format)
    ].join("\n")
  );
}

function computeMotion(args: JsonObject, format: CodeFormat): McpToolResult {
  const requested = readString(args, "preset");
  const preset =
    MOTION_STUDIO_PRESETS.find((candidate) => candidate.id === requested) ?? MOTION_STUDIO_PRESETS[0];
  if (!preset) {
    return errorResult("Motion presets are unavailable.");
  }
  return textResult(
    [
      `# Motion preset: ${preset.name}`,
      "",
      `${preset.usageEn} Duration ${preset.durationMs}ms, curve \`${preset.bezier}\`.`,
      `Other presets: ${MOTION_STUDIO_PRESETS.map((candidate) => candidate.id).join(", ")}.`,
      "",
      codeBlock(serializeMotionCode(preset, "spring", format), format)
    ].join("\n")
  );
}

const CALCULATORS: Readonly<Record<TokenType, (args: JsonObject, format: CodeFormat) => McpToolResult>> = {
  colors: computeColors,
  typography: computeTypography,
  background: computeBackground,
  shadow: computeShadow,
  motion: computeMotion
};

export const computeTokensTool: McpToolDefinition<AiToolContext> = {
  name: AI_TOOL_NAMES.tokens,
  title: "Compute design tokens",
  description:
    "Calculate design tokens instead of guessing them: an 11-stop color scale from one seed color with a WCAG contrast check, a modular type scale, a background pattern, layered elevation shadows or a motion curve. Returns ready-to-paste CSS variables or a Tailwind snippet.",
  inputSchema: {
    type: "object",
    properties: {
      type: { type: "string", enum: TOKEN_TYPES, description: "Which tokens to compute." },
      seedHex: {
        type: "string",
        description: "Seed color for the color scale, or the accent of a background pattern. Hex."
      },
      fgHex: { type: "string", description: "Text color for the contrast check. Hex." },
      bgHex: {
        type: "string",
        description: "Background color for the contrast check, or the canvas of a background pattern. Hex."
      },
      basePx: { type: "number", minimum: 12, maximum: 22, description: "Body font size in px (typography)." },
      ratio: {
        type: "number",
        minimum: 1.067,
        maximum: 1.618,
        description: "Modular scale ratio, e.g. 1.2 or 1.25 (typography)."
      },
      engine: { type: "string", enum: BACKGROUND_ENGINES, description: "Pattern type (background)." },
      mode: { type: "string", enum: ["dark", "light"], description: "Theme the shadows are tuned for." },
      preset: {
        type: "string",
        enum: MOTION_STUDIO_PRESETS.map((preset) => preset.id),
        description: "Motion preset id."
      },
      format: { type: "string", enum: ["css", "tailwind"], default: "css" }
    },
    required: ["type"],
    additionalProperties: false
  },
  annotations: READ_ONLY_ANNOTATIONS,
  execute(args) {
    const requested = readString(args, "type") ?? readString(args, "studio");
    const type = TOKEN_TYPES.find((candidate) => candidate === requested);
    if (!type) {
      return errorResult(`"type" must be one of: ${TOKEN_TYPES.join(", ")}.`);
    }
    const format: CodeFormat = readString(args, "format") === "tailwind" ? "tailwind" : "css";
    return CALCULATORS[type](args, format);
  }
};
