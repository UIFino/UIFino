import type { ToolLocaleText } from "../../types";

interface Layer {
  readonly image: string;
  readonly size: string;
  readonly position?: string;
}

interface PatternStyle {
  readonly size: number;
  readonly thickness: number;
  readonly angle: number;
  readonly ink: string;
  readonly wash: string;
  readonly background: string;
  readonly tint: (strength?: number) => string;
}

interface Shape {
  readonly label: ToolLocaleText;
  readonly draw: (style: PatternStyle) => readonly Layer[];
}

function tile(image: string, width: number, height = width, x = 0, y = 0): Layer {
  return {
    image,
    size: `${width}px ${height}px`,
    position: x || y ? `${x}px ${y}px` : undefined
  };
}

function bar(direction: "right" | "bottom", color: string, start: number, end: number): string {
  return `linear-gradient(to ${direction}, transparent ${start}px, ${color} ${start}px ${end}px, transparent ${end}px)`;
}

function clip(direction: "right" | "bottom", color: string, start: number, end: number): string {
  return `linear-gradient(to ${direction}, ${color} ${start}px, transparent ${start}px ${end}px, ${color} ${end}px)`;
}

function quadrant(x: number, y: number, degrees: number, color: string): string {
  return `conic-gradient(from ${degrees}deg at ${x}px ${y}px, ${color} 0deg 90deg, transparent 90deg)`;
}

function chevron(
  x: number, y: number, angle: number, point: "peak" | "valley", left: string, right = left
): string {
  const rightEnd = point === "peak" ? 180 - angle : angle;
  const leftStart = 360 - rightEnd;
  return `conic-gradient(at ${x}px ${y}px, ${right} 0deg ${rightEnd}deg, transparent ${rightEnd}deg ${leftStart}deg, ${left} ${leftStart}deg 360deg)`;
}

function roundDegrees(radians: number): number {
  return Math.round(radians * 180 / Math.PI * 1e6) / 1e6;
}

function dot(width: number, height: number, diameter: number, ink: string): string {
  const radius = diameter / 2;
  const x = Math.floor((width - diameter) / 2) + radius;
  const y = Math.floor((height - diameter) / 2) + radius;
  return `radial-gradient(circle at ${x}px ${y}px, ${ink} ${radius}px, transparent ${radius}px)`;
}

function stripe(angle: number, pitch: number, width: number, color: string): Layer {
  return {
    image: `repeating-linear-gradient(${angle}deg, ${color} 0 ${width}px, transparent ${width}px ${pitch}px)`,
    size: "100% 100%"
  };
}

function hexGeometry(size: number) {
  const half = Math.round(size / 2);
  const rise = Math.round(half / Math.sqrt(3));
  return { half, rise, angle: roundDegrees(Math.atan2(half, rise)) };
}

function honeycomb({ size, thickness, background, tint }: PatternStyle): readonly Layer[] {
  const { half, rise, angle } = hexGeometry(size);
  const width = 2 * half;
  const height = 6 * rise;
  const line = Math.min(thickness, rise);
  const color = tint();
  const joint = quadrant(line, 2 * rise + line, 270, color);
  return [
    tile(joint, width, height, 0, rise),
    tile(joint, width, height, half, 4 * rise),
    tile(chevron(half, 0, angle, "peak", background), width, height),
    tile(chevron(half, line, angle, "peak", color), width, height),
    tile(chevron(half, 4 * rise, angle, "valley", background), width, height),
    tile(chevron(half, 4 * rise + line, angle, "valley", color), width, height)
  ];
}

function cubes({ size, tint }: PatternStyle): readonly Layer[] {
  const { half, rise, angle } = hexGeometry(size);
  const width = 2 * half;
  const height = 6 * rise;
  const top = tint(0.36);
  const left = tint(0.68);
  const right = tint();
  return [
    tile(chevron(half, 0, angle, "peak", right, left), width, height),
    tile(chevron(half, 2 * rise, angle, "valley", top), width, height),
    tile(chevron(half, 4 * rise, angle, "valley", left, right), width, height),
    tile(chevron(half, 4 * rise, angle, "peak", top), width, height),
    tile(`linear-gradient(to right, ${right} 50%, ${left} 50%)`, width, height)
  ];
}

function bricks({ size, thickness, background, tint }: PatternStyle): readonly Layer[] {
  const half = Math.round(size / 2);
  const width = 2 * half;
  const row = Math.round(size * 0.44);
  const line = Math.min(thickness, half - 1, row - 1);
  const color = tint();
  return [
    tile(bar("bottom", color, 0, line), width, row),
    tile(quadrant(half, row, 270, background), width, 2 * row),
    tile(quadrant(half + line, row, 270, color), width, 2 * row),
    tile(bar("right", color, 0, line), width, 2 * row)
  ];
}

function plus({ size, thickness, background, tint }: PatternStyle): readonly Layer[] {
  const arm = Math.max(3, Math.round(size * 0.65));
  const line = Math.min(thickness, arm - 2);
  const start = Math.floor((size - arm) / 2);
  const center = start + Math.floor((arm - line) / 2);
  const color = tint();
  return [
    tile(clip("right", background, start, start + arm), size),
    tile(clip("bottom", background, start, start + arm), size),
    tile(bar("right", color, center, center + line), size),
    tile(bar("bottom", color, center, center + line), size)
  ];
}

export const shapes = {
  grid: {
    label: { zh: "细格", en: "Grid" },
    draw: ({ size, thickness, ink }) => {
      const line = Math.min(thickness, size - 1);
      return [tile(`conic-gradient(from 90deg at ${line}px ${line}px, transparent 0deg 90deg, ${ink} 90deg)`, size)];
    }
  },
  dots: {
    label: { zh: "波点", en: "Dots" },
    draw: ({ size, thickness, ink }) => [tile(dot(size, size, Math.min(thickness, size - 1), ink), size)]
  },
  stripes: {
    label: { zh: "斜条纹", en: "Stripes" },
    draw: ({ size, thickness, angle, ink }) => [stripe(angle, size, Math.min(thickness, size - 1), ink)]
  },
  checker: {
    label: { zh: "棋盘", en: "Checkerboard" },
    draw: ({ size, ink }) => [
      tile(`conic-gradient(${ink} 0deg 90deg, transparent 90deg 180deg, ${ink} 180deg 270deg, transparent 270deg)`, 2 * size)
    ]
  },
  gingham: {
    label: { zh: "格纹", en: "Gingham" },
    draw: ({ size, wash }) => [
      tile(bar("right", wash, 0, size), 2 * size),
      tile(bar("bottom", wash, 0, size), 2 * size)
    ]
  },
  zigzag: {
    label: { zh: "锯齿", en: "Zigzag" },
    draw: ({ size, thickness, ink, background }) => {
      const line = Math.min(thickness, size - 1);
      return [
        tile(chevron(size, size, 45, "valley", background), 2 * size),
        tile(chevron(size, size + line, 45, "valley", ink), 2 * size)
      ];
    }
  },
  scallop: {
    label: { zh: "鱼鳞", en: "Scallops" },
    draw: ({ size, thickness, ink }) => {
      const radius = Math.round(size / 2);
      const diameter = 2 * radius;
      const inner = Math.max(1, radius - thickness);
      const arc = `radial-gradient(circle at ${radius}px ${diameter}px, transparent ${inner}px, ${ink} ${inner}px ${radius}px, transparent ${radius}px)`;
      return [tile(arc, diameter), tile(arc, diameter, diameter, radius, radius)];
    }
  },
  triangles: {
    label: { zh: "三角", en: "Triangles" },
    draw: ({ size, ink }) => {
      const half = Math.round(size / 2);
      const height = Math.round(half * Math.sqrt(3));
      const angle = roundDegrees(Math.atan2(half, height));
      return [tile(`conic-gradient(from ${180 - angle}deg at ${half}px 0px, ${ink} 0deg ${2 * angle}deg, transparent ${2 * angle}deg)`, 2 * half, height)];
    }
  },
  diamonds: {
    label: { zh: "菱格", en: "Diamonds" },
    draw: ({ size, ink, background }) => {
      const width = 2 * Math.round(size / 2);
      const stops = `${background} 25%, transparent 25% 75%, ${background} 75%`;
      return [
        tile(`linear-gradient(45deg, ${stops})`, width),
        tile(`linear-gradient(135deg, ${stops})`, width),
        tile(`linear-gradient(${ink}, ${ink})`, width)
      ];
    }
  },
  honeycomb: { label: { zh: "蜂巢", en: "Honeycomb" }, draw: honeycomb },
  cubes: { label: { zh: "立方体", en: "Isometric Cubes" }, draw: cubes },
  bricks: { label: { zh: "砖墙", en: "Brick Wall" }, draw: bricks },
  plus: { label: { zh: "十字", en: "Plus Signs" }, draw: plus },
  crosshatch: {
    label: { zh: "交叉线", en: "Crosshatch" },
    draw: ({ size, thickness, angle, ink }) => {
      const line = Math.min(thickness, size - 1);
      return [stripe(angle, size, line, ink), stripe((angle + 90) % 180, size, line, ink)];
    }
  },
  polka: {
    label: { zh: "错位波点", en: "Staggered Polka Dots" },
    draw: ({ size, thickness, ink }) => {
      const row = Math.round(size * 0.7);
      const height = 2 * row;
      const spot = dot(size, height, Math.min(thickness, size - 1), ink);
      return [tile(spot, size, height), tile(spot, size, height, Math.floor(size / 2), row)];
    }
  },
  rings: {
    label: { zh: "同心圆", en: "Concentric Rings" },
    draw: ({ size, thickness, ink }) => {
      const center = Math.floor(size / 2);
      const outer = center;
      const inner = Math.floor(outer / 2);
      const line = Math.min(thickness, Math.max(1, Math.floor((outer - inner) / 2)));
      const bands = (outer > 2 ? [inner, outer] : [outer]).map((radius) => (
        `transparent ${radius - line}px, ${ink} ${radius - line}px ${radius}px, transparent ${radius}px`
      ));
      return [tile(`radial-gradient(circle at ${center}px ${center}px, ${bands.join(", ")})`, size)];
    }
  }
} satisfies Readonly<Record<string, Shape>>;
