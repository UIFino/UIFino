import type { ToolEngine } from "../types";
import { cssPatternEngine } from "./css-pattern";
import { meshGradientEngine } from "./mesh-gradient";
import { noiseTextureEngine } from "./noise-texture";
import { svgBlobEngine } from "./svg-blob";
import { svgWaveEngine } from "./svg-wave";

/** Every generator engine by id. Registry entries point here through `GeneratorToolSpec.engine`. */
export const TOOL_ENGINES: Readonly<Record<string, ToolEngine>> = {
  [cssPatternEngine.id]: cssPatternEngine,
  [meshGradientEngine.id]: meshGradientEngine,
  [noiseTextureEngine.id]: noiseTextureEngine,
  [svgWaveEngine.id]: svgWaveEngine,
  [svgBlobEngine.id]: svgBlobEngine
};

export function findToolEngine(id: string): ToolEngine | undefined {
  return TOOL_ENGINES[id];
}
