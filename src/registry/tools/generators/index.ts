import type { GeneratorToolSpec } from "../types";
import { tool as cssPattern } from "./css-pattern";
import { tool as meshGradient } from "./mesh-gradient";
import { tool as noiseTexture } from "./noise-texture";
import { tool as svgBlob } from "./svg-blob";
import { tool as svgWave } from "./svg-wave";

/** Every generator, in wall order. Add a tool with `node scripts/tools/new.mjs <id>`. */
export const GENERATOR_TOOLS: readonly GeneratorToolSpec[] = [
  cssPattern,
  meshGradient,
  svgWave,
  svgBlob,
  noiseTexture
];
