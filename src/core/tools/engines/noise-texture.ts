import { luminance, svgDataUri } from "../color";
import { bool, num, str } from "../params";
import type { ToolEngine, ToolParamValues, ToolRender } from "../types";

function renderNoiseSvg(values: ToolParamValues, tileSize: number): string {
  const type = str(values, "noiseType");
  const frequency = num(values, "frequency");
  const octaves = num(values, "octaves");
  const strength = num(values, "intensity") / 100;
  const bias = type === "fractalNoise" ? -(strength * 0.3).toFixed(4) : 0;
  const ink = str(values, "ink") === "light" ? 1 : 0;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${tileSize}" height="${tileSize}" viewBox="0 0 200 200">
  <filter id="noise" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="${type}" baseFrequency="${frequency}" numOctaves="${octaves}" stitchTiles="stitch"/>
    <feColorMatrix type="matrix" values="0 0 0 0 ${ink} 0 0 0 0 ${ink} 0 0 0 0 ${ink} 0 0 0 ${strength} ${bias}"/>
  </filter>
  <rect width="100%" height="100%" filter="url(#noise)"/>
</svg>`;
}

function renderNoise(values: ToolParamValues): ToolRender {
  const background = str(values, "background");
  const useGradient = bool(values, "useGradient");
  const gradientTo = str(values, "gradientTo");
  const tileSize = num(values, "tileSize");
  const svg = renderNoiseSvg(values, tileSize);
  const image = svgDataUri(svg.replace(/\n/g, " "));
  const layers = useGradient
    ? `${image}, linear-gradient(${num(values, "angle")}deg, ${background}, ${gradientTo})`
    : image;
  const size = `${tileSize}px ${tileSize}px`;
  const average = useGradient
    ? (luminance(background) + luminance(gradientTo)) / 2
    : luminance(background);

  return {
    stage: [
      ["background-color", background],
      ["background-image", layers],
      ["background-size", useGradient ? `${size}, 100% 100%` : size],
      ["background-repeat", useGradient ? "repeat, no-repeat" : "repeat"]
    ],
    svg,
    tone: average >= 0.18 ? "light" : "dark"
  };
}

export const noiseTextureEngine: ToolEngine = {
  id: "noise-texture",
  params: [
    { kind: "color", id: "background", label: { zh: "底色", en: "Background" }, default: "#f3ebdc" },
    { kind: "color", id: "gradientTo", label: { zh: "渐变色", en: "Gradient End" }, default: "#d8c5a8" },
    { kind: "toggle", id: "useGradient", label: { zh: "使用渐变", en: "Use Gradient" }, default: false },
    { kind: "number", id: "angle", label: { zh: "渐变方向", en: "Gradient Angle" }, min: 0, max: 360, step: 1, unit: "°", default: 135 },
    {
      kind: "select",
      id: "noiseType",
      label: { zh: "噪点类型", en: "Noise Type" },
      options: [
        { value: "fractalNoise", label: { zh: "细腻", en: "Fine" } },
        { value: "turbulence", label: { zh: "粗粝", en: "Rough" } }
      ],
      default: "fractalNoise"
    },
    { kind: "number", id: "frequency", label: { zh: "颗粒频率", en: "Frequency" }, min: 0.2, max: 1.6, step: 0.05, default: 0.75 },
    { kind: "number", id: "octaves", label: { zh: "噪点层数", en: "Octaves" }, min: 1, max: 5, step: 1, default: 3 },
    { kind: "number", id: "intensity", label: { zh: "噪点强度", en: "Intensity" }, min: 2, max: 60, step: 1, unit: "%", default: 24 },
    {
      kind: "select",
      id: "ink",
      label: { zh: "颗粒颜色", en: "Grain Color" },
      options: [
        { value: "dark", label: { zh: "黑点", en: "Black" } },
        { value: "light", label: { zh: "白点", en: "White" } }
      ],
      default: "dark"
    },
    { kind: "number", id: "tileSize", label: { zh: "平铺尺寸", en: "Tile Size" }, min: 100, max: 400, step: 1, unit: "px", default: 200 }
  ],
  render: renderNoise
};
