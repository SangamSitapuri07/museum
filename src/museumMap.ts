import type { GalleryId } from "./data";

export type MuseumRoomId = "exterior" | "entrance" | "atrium" | GalleryId;
export type WorldPoint = [x: number, z: number];
export type MapPoint = [x: number, y: number];

export interface MuseumMapArea {
  id: MuseumRoomId;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  symbol: string;
  destination: WorldPoint;
}

export const MAP_WIDTH = 420;
export const MAP_HEIGHT = 376;

/** One shared floorplan for the 3D map overlay and the walkable 2D map mode. */
export const MUSEUM_MAP_AREAS: MuseumMapArea[] = [
  {
    id: "art-architecture",
    x: 60,
    y: 42,
    w: 300,
    h: 40,
    label: "VI · ART & ARCHITECTURE",
    symbol: "VI",
    destination: [0, -99],
  },
  {
    id: "archaeology",
    x: 60,
    y: 85,
    w: 300,
    h: 40,
    label: "V · ARCHAEOLOGY",
    symbol: "V",
    destination: [0, -81],
  },
  {
    id: "city-plan",
    x: 60,
    y: 128,
    w: 144,
    h: 42,
    label: "III · CITIES",
    symbol: "III",
    destination: [-11.4, -62],
  },
  {
    id: "crafts",
    x: 216,
    y: 128,
    w: 144,
    h: 42,
    label: "IV · CRAFT",
    symbol: "IV",
    destination: [11.4, -62],
  },
  {
    id: "seals",
    x: 60,
    y: 173,
    w: 144,
    h: 42,
    label: "I · SEALS",
    symbol: "I",
    destination: [-11.4, -43.5],
  },
  {
    id: "daily-life",
    x: 216,
    y: 173,
    w: 144,
    h: 42,
    label: "II · DAILY LIFE",
    symbol: "II",
    destination: [11.4, -43.5],
  },
  {
    id: "atrium",
    x: 60,
    y: 218,
    w: 300,
    h: 58,
    label: "CENTRAL ATRIUM",
    symbol: "A",
    destination: [0, -24],
  },
  {
    id: "entrance",
    x: 136,
    y: 279,
    w: 148,
    h: 29,
    label: "ENTRANCE HALL",
    symbol: "E",
    destination: [0, -6],
  },
  {
    id: "exterior",
    x: 40,
    y: 312,
    w: 340,
    h: 42,
    label: "MUSEUM GROUNDS",
    symbol: "G",
    destination: [0, 14],
  },
];

export const VISITOR_DESK_POSITION: WorldPoint = [-8, 6];
export const MAIN_GATE_POSITION: WorldPoint = [0, 0];

/** Converts the shared 3D world coordinates to the shared SVG floorplan. */
export function worldToMap([x, z]: WorldPoint): MapPoint {
  return [210 + x * 5.5, 310 + z * 2.55];
}

/** Converts a point on the SVG floorplan back to the 3D world's X/Z plane. */
export function mapToWorld([x, y]: MapPoint): WorldPoint {
  return [(x - 210) / 5.5, (y - 310) / 2.55];
}

export function roomAtPosition(x: number, z: number): MuseumRoomId {
  if (z > 0) return "exterior";
  if (z > -12) return "entrance";
  if (z > -35) return "atrium";
  if (z > -52) return x < 0 ? "seals" : "daily-life";
  if (z > -72) return x < 0 ? "city-plan" : "crafts";
  if (z > -90) return "archaeology";
  return "art-architecture";
}

const WORLD_BOUNDS = {
  minX: -29,
  maxX: 29,
  minZ: -109,
  maxZ: 19,
};
const GRID_STEP = 0.5;
const GRID_WIDTH = Math.round(
  (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX) / GRID_STEP,
) + 1;
const GRID_HEIGHT = Math.round(
  (WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ) / GRID_STEP,
) + 1;
const GRID_SIZE = GRID_WIDTH * GRID_HEIGHT;

const horizontalWalls = [
  { z: 0, gaps: [[-1.25, 1.25]], gate: true },
  { z: -12, gaps: [[-1.55, 1.55]] },
  {
    z: -35,
    gaps: [
      [-12.2, -9.8],
      [9.8, 12.2],
    ],
  },
  {
    z: -52,
    gaps: [
      [-12.2, -9.8],
      [9.8, 12.2],
    ],
  },
  { z: -72, gaps: [[-1.8, 1.8]] },
  { z: -90, gaps: [[-1.8, 1.8]] },
];

/** Collision check for the 2D visitor. The openings mirror the 3D museum doors. */
export function isWorldPointWalkable(
  x: number,
  z: number,
  gateOpen: boolean,
): boolean {
  if (
    x < WORLD_BOUNDS.minX ||
    x > WORLD_BOUNDS.maxX ||
    z < WORLD_BOUNDS.minZ ||
    z > WORLD_BOUNDS.maxZ
  )
    return false;
  // The outdoor forecourt is wider; the brick side walls constrain the hall.
  if (z < -6.5 && (x < -19 || x > 19)) return false;

  for (const wall of horizontalWalls) {
    if (wall.gate && !gateOpen && Math.abs(z - wall.z) < 0.31) return false;
    if (Math.abs(z - wall.z) >= 0.31) continue;
    const hasOpening = wall.gaps.some(([left, right]) => x >= left && x <= right);
    if (!hasOpening) return false;
  }

  const partitionRanges = [
    { start: -51.76, end: -35.24, door: -43.5 },
    { start: -71.76, end: -52.24, door: -62 },
  ];
  if (Math.abs(x) < 0.31) {
    for (const partition of partitionRanges) {
      if (
        z < partition.start ||
        z > partition.end ||
        Math.abs(z - partition.door) > 1.45
      )
        continue;
      return true;
    }
    if (partitionRanges.some(({ start, end }) => z >= start && z <= end))
      return false;
  }

  return true;
}

function nearbyWalkableCells(
  point: WorldPoint,
  gateOpen: boolean,
): { cell: [number, number]; distanceSquared: number }[] {
  const baseX = Math.round((point[0] - WORLD_BOUNDS.minX) / GRID_STEP);
  const baseZ = Math.round((point[1] - WORLD_BOUNDS.minZ) / GRID_STEP);
  const cells: { cell: [number, number]; distanceSquared: number }[] = [];
  for (let radius = 0; radius <= 5; radius += 1) {
    for (let dz = -radius; dz <= radius; dz += 1) {
      for (let dx = -radius; dx <= radius; dx += 1) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== radius) continue;
        const ix = baseX + dx;
        const iz = baseZ + dz;
        if (ix < 0 || ix >= GRID_WIDTH || iz < 0 || iz >= GRID_HEIGHT) continue;
        const x = WORLD_BOUNDS.minX + ix * GRID_STEP;
        const z = WORLD_BOUNDS.minZ + iz * GRID_STEP;
        if (!isWorldPointWalkable(x, z, gateOpen)) continue;
        cells.push({
          cell: [ix, iz],
          distanceSquared: (x - point[0]) ** 2 + (z - point[1]) ** 2,
        });
      }
    }
  }
  return cells.sort((a, b) => a.distanceSquared - b.distanceSquared);
}

function nearestWalkableCell(
  point: WorldPoint,
  gateOpen: boolean,
): [number, number] | null {
  return nearbyWalkableCells(point, gateOpen)[0]?.cell ?? null;
}

/**
 * A small breadth-first search over the same wall openings used by the 2D
 * controls. Returned points are compressed to corners to keep routes legible.
 */
export function findMapPath(
  start: WorldPoint,
  destination: WorldPoint,
  gateOpen: boolean,
): WorldPoint[] | null {
  const startCell = nearestWalkableCell(start, gateOpen);
  const destinationIsWalkable = isWorldPointWalkable(
    destination[0],
    destination[1],
    gateOpen,
  );
  const destinationCells = destinationIsWalkable
    ? [nearestWalkableCell(destination, gateOpen)].filter(
        (cell): cell is [number, number] => cell !== null,
      )
    : nearbyWalkableCells(destination, gateOpen).map(({ cell }) => cell);
  if (!startCell || destinationCells.length === 0) return null;

  const startIndex = startCell[1] * GRID_WIDTH + startCell[0];
  const destinationDistances = new Map<number, number>();
  for (const [ix, iz] of destinationCells) {
    const index = iz * GRID_WIDTH + ix;
    const x = WORLD_BOUNDS.minX + ix * GRID_STEP;
    const z = WORLD_BOUNDS.minZ + iz * GRID_STEP;
    destinationDistances.set(index, (x - destination[0]) ** 2 + (z - destination[1]) ** 2);
  }
  const previous = new Int32Array(GRID_SIZE);
  previous.fill(-2);
  previous[startIndex] = -1;
  const queue = new Int32Array(GRID_SIZE);
  let head = 0;
  let tail = 0;
  let destinationIndex = -1;
  let closestDistance = Infinity;
  queue[tail++] = startIndex;

  while (head < tail) {
    const current = queue[head++];
    const candidateDistance = destinationDistances.get(current);
    if (candidateDistance !== undefined) {
      if (destinationIsWalkable) {
        destinationIndex = current;
        break;
      }
      if (candidateDistance < closestDistance) {
        destinationIndex = current;
        closestDistance = candidateDistance;
      }
    }

    const ix = current % GRID_WIDTH;
    const iz = Math.floor(current / GRID_WIDTH);
    const neighbors = [
      [ix - 1, iz],
      [ix + 1, iz],
      [ix, iz - 1],
      [ix, iz + 1],
    ];
    for (const [nextX, nextZ] of neighbors) {
      if (
        nextX < 0 ||
        nextX >= GRID_WIDTH ||
        nextZ < 0 ||
        nextZ >= GRID_HEIGHT
      )
        continue;
      const nextIndex = nextZ * GRID_WIDTH + nextX;
      if (previous[nextIndex] !== -2) continue;
      const worldX = WORLD_BOUNDS.minX + nextX * GRID_STEP;
      const worldZ = WORLD_BOUNDS.minZ + nextZ * GRID_STEP;
      if (!isWorldPointWalkable(worldX, worldZ, gateOpen)) continue;
      previous[nextIndex] = current;
      queue[tail++] = nextIndex;
    }
  }

  if (destinationIndex === -1) return null;
  const reversed: WorldPoint[] = [];
  for (let index = destinationIndex; index !== -1; index = previous[index]) {
    const ix = index % GRID_WIDTH;
    const iz = Math.floor(index / GRID_WIDTH);
    reversed.push([
      WORLD_BOUNDS.minX + ix * GRID_STEP,
      WORLD_BOUNDS.minZ + iz * GRID_STEP,
    ]);
  }
  const path = reversed.reverse();
  if (path.length <= 2) return path;

  const compressed: WorldPoint[] = [path[0]];
  let previousDirection: WorldPoint = [
    path[1][0] - path[0][0],
    path[1][1] - path[0][1],
  ];
  for (let index = 2; index < path.length; index += 1) {
    const direction: WorldPoint = [
      path[index][0] - path[index - 1][0],
      path[index][1] - path[index - 1][1],
    ];
    if (
      Math.abs(direction[0] - previousDirection[0]) > 0.01 ||
      Math.abs(direction[1] - previousDirection[1]) > 0.01
    )
      compressed.push(path[index - 1]);
    previousDirection = direction;
  }
  compressed.push(path[path.length - 1]);
  return compressed;
}
