import { luminance, svgDataUri } from "../color";
import { bool, num, seededRandom, str } from "../params";
import type { CssDeclaration, ToolEngine, ToolParamValues, ToolRender } from "../types";

const COLOR_IDS = ["color1", "color2", "color3", "color4"] as const;
const ANGLE_OFFSETS = [0, Math.PI, Math.PI / 2, (3 * Math.PI) / 2] as const;
const GRAIN_SIZE = 160;

function grainImage(amount: number, tone: NonNullable<ToolRender["tone"]>): string {
  const ink = tone === "dark" ? 1 : 0;
  return svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" width="${GRAIN_SIZE}" height="${GRAIN_SIZE}">
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="matrix" values="0 0 0 0 ${ink} 0 0 0 0 ${ink} 0 0 0 0 ${ink} 0 0 0 ${amount / 200} 0"/>
    </filter>
    <rect width="100%" height="100%" filter="url(#grain)"/>
  </svg>`);
}

function renderMesh(values: ToolParamValues): ToolRender {
  const background = str(values, "background");
  const count = num(values, "count");
  const spread = num(values, "spread");
  const colors = COLOR_IDS.slice(0, count).map((id) => str(values, id));
  const average = colors.reduce((sum, color) => sum + luminance(color), luminance(background)) /
    (colors.length + 1);
  const tone = average >= 0.18 ? "light" : "dark";

  const random = seededRandom(num(values, "seed"));
  const rotation = random() * 2 * Math.PI;
  const gradients = colors.map((color, index) => {
    const angle = rotation + (ANGLE_OFFSETS[index] ?? 0) + (random() - 0.5) * 0.5;
    const x = Math.round(50 + Math.cos(angle) * (30 + random() * 16));
    const y = Math.round(50 + Math.sin(angle) * (28 + random() * 16));
    return `radial-gradient(at ${x}% ${y}%, ${color} 0, transparent ${spread}%)`;
  });

  const grainAmount = num(values, "grainAmount");
  const showGrain = bool(values, "grain") && grainAmount > 0;
  const images = showGrain ? [grainImage(grainAmount, tone), ...gradients] : gradients;
  const stage: CssDeclaration[] = [
    ["background-color", background],
    ["background-image", images.join(", ")]
  ];
  if (showGrain) {
    stage.push(
      ["background-size", [`${GRAIN_SIZE}px ${GRAIN_SIZE}px`, ...gradients.map(() => "100% 100%")].join(", ")],
      ["background-repeat", ["repeat", ...gradients.map(() => "no-repeat")].join(", ")]
    );
  }
  return { stage, tone };
}

export const meshGradientEngine: ToolEngine = {
  id: "mesh-gradient",
  params: [
    { kind: "color", id: "background", label: { zh: "底色", en: "Background" }, default: "#f4f5f6" },
    { kind: "color", id: "color1", label: { zh: "颜色一", en: "Color 1" }, default: "#bdcde1" },
    { kind: "color", id: "color2", label: { zh: "颜色二", en: "Color 2" }, default: "#ece0d7" },
    { kind: "color", id: "color3", label: { zh: "颜色三", en: "Color 3" }, default: "#d7e2df" },
    { kind: "color", id: "color4", label: { zh: "颜色四", en: "Color 4" }, default: "#dfe3ec" },
    { kind: "number", id: "count", label: { zh: "色团数量", en: "Color Spots" }, min: 2, max: 4, step: 1, default: 3 },
    { kind: "number", id: "spread", label: { zh: "扩散范围", en: "Spread" }, min: 20, max: 90, step: 1, unit: "%", default: 76 },
    { kind: "seed", id: "seed", label: { zh: "位置种子", en: "Position Seed" }, default: 29 },
    { kind: "toggle", id: "grain", label: { zh: "颗粒", en: "Grain" }, default: false },
    { kind: "number", id: "grainAmount", label: { zh: "颗粒强度", en: "Grain Amount" }, min: 0, max: 40, step: 1, unit: "%", default: 14 }
  ],
  render: renderMesh
};
