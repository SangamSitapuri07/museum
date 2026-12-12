/** The 3D walk-through's architectural openings and wall runs. */
export type WallGap = readonly [start: number, end: number];

export interface HorizontalWallLayout {
  z: number;
  gaps: readonly WallGap[];
}

export interface SidePartitionLayout {
  startZ: number;
  endZ: number;
  doorZ: number;
  gap: number;
}

export const MUSEUM_HORIZONTAL_WALLS: readonly HorizontalWallLayout[] = [
  { z: 0, gaps: [[-2.15, 2.15]] },
  { z: -12, gaps: [[-2.4, 2.4]] },
  {
    z: -35,
    gaps: [
      [-13, -9],
      [9, 13],
    ],
  },
  {
    z: -52,
    gaps: [
      [-13, -9],
      [9, 13],
    ],
  },
  { z: -72, gaps: [[-2.6, 2.6]] },
  { z: -90, gaps: [[-2.6, 2.6]] },
  { z: -111, gaps: [] },
];

export const MUSEUM_SIDE_PARTITIONS: readonly SidePartitionLayout[] = [
  { startZ: -35, endZ: -52, doorZ: -43.5, gap: 4.4 },
  { startZ: -52, endZ: -72, doorZ: -62, gap: 4.4 },
];

export const MUSEUM_INTERIOR_BOUNDS = {
  minX: -20,
  maxX: 20,
  sideWallMinZ: -111,
  sideWallMaxZ: -6.5,
  floorY: 0,
  wallHeight: 6.2,
  wallThickness: 0.48,
} as const;
