import { luminance, svgDataUri } from "../color";
import { num, seededRandom, str } from "../params";
import type { ToolEngine } from "../types";
import { pointCoords, type SvgPoint } from "./svg-path";

const CENTER = 200;
const GRADIENT_ID = "blob-fill";

function bezierControl(at: SvgPoint, before: SvgPoint, after: SvgPoint): SvgPoint {
  return { x: at.x + (after.x - before.x) / 6, y: at.y + (after.y - before.y) / 6 };
}

function blobPath(edges: number, growth: number, seed: number): string {
  const random = seededRandom(seed);
  const rotation = 2 * Math.PI * random();
  const points = Array.from({ length: edges }, (_, i) => {
    const angle = rotation + 2 * Math.PI * i / edges;
    const radius = 150 * (1 + (random() * 2 - 1) * growth / 100 * 0.6);
    return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
  });
  const [first] = points;
  if (!first) return "";
  const curve = points.flatMap((from, i) => {
    const previous = points.at(i - 1) ?? first;
    const to = points[(i + 1) % edges] ?? first;
    const next = points[(i + 2) % edges] ?? first;
    return [bezierControl(from, previous, to), bezierControl(to, next, from), to];
  });
  const extent = Math.max(...curve.map(({ x, y }) => Math.max(Math.abs(x), Math.abs(y))));
  const scale = Math.min(1, (CENTER - 10) / extent);
  const place = ({ x, y }: SvgPoint) => pointCoords({ x: CENTER + x * scale, y: CENTER + y * scale });
  return `M${place(first)}C${curve.map(place).join(" ")}Z`;
}

export const svgBlobEngine: ToolEngine = {
  id: "svg-blob",
  params: [
    { kind: "color", id: "fill", label: { zh: "主色", en: "Primary Color" }, default: "#527958" },
    { kind: "color", id: "fillTo", label: { zh: "第二色", en: "Secondary Color" }, default: "#9bb99a" },
    { kind: "color", id: "page", label: { zh: "页面底色", en: "Page Color" }, default: "#f3f5ed" },
    { kind: "number", id: "edges", label: { zh: "控制点数", en: "Control Points" }, min: 3, max: 14, step: 1, default: 5 },
    { kind: "number", id: "growth", label: { zh: "起伏", en: "Variation" }, min: 0, max: 80, step: 1, unit: "%", default: 48 },
    { kind: "seed", id: "seed", label: { zh: "随机种子", en: "Seed" }, default: 25 },
    {
      kind: "select", id: "style", label: { zh: "填充样式", en: "Fill Style" }, default: "solid",
      options: [
        { value: "solid", label: { zh: "实心", en: "Solid" } },
        { value: "gradient", label: { zh: "双色渐变", en: "Gradient" } },
        { value: "outline", label: { zh: "描边", en: "Outline" } }
      ]
    },
    { kind: "number", id: "strokeWidth", label: { zh: "描边宽度", en: "Stroke Width" }, min: 1, max: 12, step: 1, unit: "px", default: 5 },
    { kind: "number", id: "size", label: { zh: "舞台占比", en: "Stage Size" }, min: 30, max: 95, step: 1, unit: "%", default: 84 }
  ],
  render: (values) => {
    const fill = str(values, "fill");
    const page = str(values, "page");
    const style = str(values, "style");
    const d = blobPath(num(values, "edges"), num(values, "growth"), num(values, "seed"));
    const gradient = style === "gradient"
      ? `<defs><linearGradient id="${GRADIENT_ID}" x2="100%" y2="100%"><stop offset="0" stop-color="${fill}"/><stop offset="1" stop-color="${str(values, "fillTo")}"/></linearGradient></defs>`
      : "";
    const paint = style === "outline"
      ? `fill="none" stroke="${fill}" stroke-width="${num(values, "strokeWidth")}"`
      : `fill="${style === "gradient" ? `url(#${GRADIENT_ID})` : fill}"`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${gradient}<path ${paint} d="${d}"/></svg>`;
    return {
      svg,
      backdrop: page,
      stage: [
        ["background-image", svgDataUri(svg)],
        ["background-repeat", "no-repeat"],
        ["background-position", "center"],
        ["background-size", `auto ${num(values, "size")}%`]
      ],
      tone: luminance(page) > 0.179 ? "light" : "dark"
    };
  }
};
