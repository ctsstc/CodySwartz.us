type Point = readonly [x: number, y: number];
type Cubic = readonly [
  start: Point,
  control1: Point,
  control2: Point,
  end: Point,
];

export const TRAIL_SEGMENT = {
  width: 40,
  height: 100,
  curve: [
    [20, 0],
    [40, 30],
    [0, 70],
    [20, 100],
  ] as Cubic,
} as const;

const [start, ...rest] = TRAIL_SEGMENT.curve;

export const TRAIL_SEGMENT_VIEW_BOX = `0 0 ${TRAIL_SEGMENT.width} ${TRAIL_SEGMENT.height}`;
export const TRAIL_SEGMENT_PATH = `M${start.join(" ")}C${rest.flat().join(" ")}`;
