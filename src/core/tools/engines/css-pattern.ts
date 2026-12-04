import { luminance, mixHex, withAlpha } from "../color";
import { bool, num, str } from "../params";
import type { CssDeclaration, ToolEngine } from "../types";
import { shapes } from "./css-pattern/shapes";

export const cssPatternEngine: ToolEngine = {
  id: "css-pattern",
  params: [
    {
      kind: "select", id: "shape", label: { zh: "图案", en: "Pattern" }, default: "grid",
      options: Object.entries(shapes).map(([value, { label }]) => ({ value, label }))
    },
    {
      kind: "number", id: "size", label: { zh: "单元大小", en: "Tile Size" },
      min: 4, max: 160, step: 1, unit: "px", default: 20
    },
    {
      kind: "number", id: "thickness", label: { zh: "线宽或点径", en: "Stroke or Dot Size" },
      min: 1, max: 40, step: 1, unit: "px", default: 1
    },
    {
      kind: "number", id: "angle", label: { zh: "条纹角度", en: "Stripe Angle" },
      min: 0, max: 180, step: 1, unit: "°", default: 135
    },
    { kind: "color", id: "foreground", label: { zh: "前景色", en: "Foreground" }, default: "#5c6860" },
    { kind: "color", id: "background", label: { zh: "底色", en: "Background" }, default: "#f6f4ee" },
    {
      kind: "number", id: "opacity", label: { zh: "前景不透明度", en: "Foreground Opacity" },
      min: 5, max: 100, step: 1, unit: "%", default: 22
    },
    { kind: "toggle", id: "fade", label: { zh: "边缘渐隐", en: "Fade Edges" }, default: false },
    {
      kind: "number", id: "fadeSize", label: { zh: "渐隐起点", en: "Fade Start" },
      min: 35, max: 100, step: 1, unit: "%", default: 50
    }
  ],
  render: (values) => {
    const shape = str(values, "shape") as keyof typeof shapes;
    const background = str(values, "background");
    const foreground = str(values, "foreground");
    const opacity = num(values, "opacity") / 100;
    const layers = shapes[shape].draw({
      size: num(values, "size"),
      thickness: num(values, "thickness"),
      angle: num(values, "angle"),
      background,
      ink: withAlpha(foreground, opacity),
      tint: (strength = 1) => mixHex(background, foreground, opacity * strength),
      wash: withAlpha(foreground, opacity * 0.65)
    });
    const stage: CssDeclaration[] = [
      ["background-color", background],
      ["background-image", layers.map(({ image }) => image).join(", ")],
      ["background-size", layers.map(({ size }) => size).join(", ")],
      ["background-repeat", "repeat"]
    ];
    if (layers.some(({ position }) => position)) {
      stage.push(["background-position", layers.map(({ position }) => position ?? "0 0").join(", ")]);
    }
    if (bool(values, "fade")) {
      const mask = `radial-gradient(ellipse at center, #000 ${num(values, "fadeSize")}%, transparent 100%)`;
      stage.push(["-webkit-mask-image", mask], ["mask-image", mask]);
    }
    return { stage, backdrop: background, tone: luminance(background) > 0.4 ? "light" : "dark" };
  }
};
