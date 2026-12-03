export const PLOT = 100;
export const PLOT_UNIT = "ft";
export const SETBACK = 8;
export const FLOORS = 4;
export const FLOOR_HEIGHT = 12;
export const UNITS_PER_FLOOR = 3;

const COS_30 = Math.cos(Math.PI / 6);
const SIN_30 = Math.sin(Math.PI / 6);

export function iso(x: number, y: number, z = 0, scale = 3.2): [number, number] {
  return [
    (x - y) * COS_30 * scale,
    (x + y) * SIN_30 * scale - z * scale,
  ];
}
