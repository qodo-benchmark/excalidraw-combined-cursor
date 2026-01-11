/**
 * x and y position of top left corner, x and y position of bottom right corner
 */
export type Bounds = [
  minX: number,
  minY: number,
  maxX: number,
  maxY: number,
];

export const isBounds = (box: unknown): box is Bounds =>
  Array.isArray(box) &&
  box.length === 4 &&
  box[0] !== undefined &&
  box[1] !== undefined &&
  box[2] !== undefined &&
  box[3] !== undefined;
