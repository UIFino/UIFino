import { luminance, svgDataUri } from "../color";
import { num, seededRandom, str } from "../params";
import type { ToolEngine } from "../types";
import { pointCoords, svgNumber, type SvgPoint } from "./svg-path";

const WIDTH = 1440;
const HEIGHT = 320;

function waveProfile(count: number, seed: number, layered: boolean): readonly SvgPoint[] {
  const random = seededRandom(seed);
  const intervals = count * 2;
  const minCrest = layered ? 0.38 : 0.7;
  const maxTrough = layered ? 0.3 : 0.22;
  return Array.from({ length: intervals + 1 }, (_, i) => {
    const offset = i === 0 || i === intervals ? 0 : (random() - 0.5) * 0.7;
    const depth = random();
    const y = i % 2 === 1 ? minCrest + depth * (1 - minCrest) : depth * maxTrough;
    return { x: (i + offset) * WIDTH / intervals, y };
  });
}

function ridgeSegment(from: SvgPoint, to: SvgPoint, style: string): string {
  const mid = (from.x + to.x) / 2;
  if (style === "steps") return `H${svgNumber(mid)}V${svgNumber(to.y)}H${svgNumber(to.x)}`;
  if (style === "peaks") return `L${pointCoords(to)}`;
  return `C${pointCoords({ x: mid, y: from.y })} ${pointCoords({ x: mid, y: to.y })} ${pointCoords(to)}`;
}

function wavePath(points: readonly SvgPoint[], style: string): string {
  const [first, ...rest] = points;
  if (!first) return "";
  let previous = first;
  const ridge = rest.map((point) => {
    const segment = ridgeSegment(previous, point, style);
    previous = point;
    return segment;
  });
  return `M${pointCoords(first)}${ridge.join("")}V${HEIGHT}H0Z`;
}

export const svgWaveEngine: ToolEngine = {
  id: "svg-wave",
  params: [
    { kind: "color", id: "fill", label: { zh: "波浪颜色", en: "Wave Color" }, default: "#357c8a" },
    { kind: "color", id: "page", label: { zh: "页面底色", en: "Page Color" }, default: "#f2f7f7" },
    { kind: "number", id: "layers", label: { zh: "层数", en: "Layers" }, min: 1, max: 4, step: 1, default: 2 },
    { kind: "number", id: "amplitude", label: { zh: "波高", en: "Amplitude" }, min: 10, max: 90, step: 1, unit: "%", default: 52 },
    { kind: "number", id: "points", label: { zh: "波峰数", en: "Crests" }, min: 2, max: 16, step: 1, default: 3 },
    { kind: "seed", id: "seed", label: { zh: "随机种子", en: "Seed" }, default: 18 },
    {
      kind: "select", id: "style", label: { zh: "形状", en: "Shape" }, default: "smooth",
      options: [
        { value: "smooth", label: { zh: "圆滑", en: "Smooth" } },
        { value: "peaks", label: { zh: "尖峰", en: "Peaks" } },
        { value: "steps", label: { zh: "台阶", en: "Steps" } },
        { value: "layered", label: { zh: "叠山", en: "Layered" } }
      ]
    },
    {
      kind: "select", id: "position", label: { zh: "位置", en: "Position" }, default: "bottom",
      options: [
        { value: "bottom", label: { zh: "下沿", en: "Bottom" } },
        { value: "top", label: { zh: "上沿", en: "Top" } }
      ]
    },
    { kind: "number", id: "height", label: { zh: "舞台占高", en: "Stage Height" }, min: 20, max: 80, step: 1, unit: "%", default: 62 }
  ],
  render: (values) => {
    const fill = str(values, "fill");
    const page = str(values, "page");
    const style = str(values, "style");
    const position = str(values, "position");
    const layers = num(values, "layers");
    const layered = style === "layered";
    const profile = waveProfile(num(values, "points"), num(values, "seed"), layered);
    const baseline = HEIGHT - 42;
    const maxGap = layered ? 38 : 26;
    const waveHeight = (baseline - (layers - 1) * maxGap) * num(values, "amplitude") / 100;
    const paths = Array.from({ length: layers }, (_, i) => {
      const tier = layers - 1 - i;
      const points = profile.map(({ x, y }) => {
        const gap = layered ? 22 + 16 * y : maxGap;
        return { x, y: baseline - y * waveHeight - tier * gap };
      });
      const opacity = tier === 0 ? "" : ` fill-opacity="${svgNumber(1 - tier * 0.2)}"`;
      return `<path${opacity} d="${wavePath(points, style)}"/>`;
    }).join("");
    const transform = position === "top" ? ` transform="translate(0 ${HEIGHT}) scale(1 -1)"` : "";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" preserveAspectRatio="none"><g fill="${fill}"${transform}>${paths}</g></svg>`;
    return {
      svg,
      backdrop: page,
      stage: [
        ["background-image", svgDataUri(svg)],
        ["background-repeat", "no-repeat"],
        ["background-position", position],
        ["background-size", `100% ${num(values, "height")}%`]
      ],
      tone: luminance(page) > 0.179 ? "light" : "dark"
    };
  }
};
