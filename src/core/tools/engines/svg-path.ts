export interface SvgPoint {
  readonly x: number;
  readonly y: number;
}

export function svgNumber(value: number): number {
  return Number(value.toFixed(1));
}

export function pointCoords({ x, y }: SvgPoint): string {
  return `${svgNumber(x)} ${svgNumber(y)}`;
}
