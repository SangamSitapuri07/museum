import { useMemo } from "react";
import { Clone, useGLTF } from "@react-three/drei";
import { CuboidCollider, RigidBody } from "@react-three/rapier";
import { Group, Mesh, Object3D } from "three";
import {
  MUSEUM_HORIZONTAL_WALLS,
  MUSEUM_INTERIOR_BOUNDS,
  MUSEUM_SIDE_PARTITIONS,
  type WallGap,
} from "../museumInteriorLayout";

const GALLERY_MODEL_URL = `${import.meta.env.BASE_URL}models/drive/galleries.glb`;
const GRAND_HALL_MODEL_URL = `${import.meta.env.BASE_URL}models/drive/museum-grand-hall.glb`;

const GALLERY_FLOOR_WIDTH = 8.3;
const GALLERY_FLOOR_DEPTH = 8.8;
const GALLERY_FLOOR_FRONT_Z = 3.5;
const GALLERY_TILE_CENTER_Z = 0.15;
const GALLERY_SIDE_WALL_DEPTH = 6.7;
const GALLERY_SIDE_WALL_MIN_Z = -2.33;
const GALLERY_SIDE_WALL_MAX_Z = 4.37;
const GALLERY_SIDE_WALL_X = 3.85;
const GALLERY_BACK_WALL_WIDTH = 8.12;
const GALLERY_BACK_WALL_CENTER_Z = -2.445;

interface ModelPartProps {
  source: Object3D | undefined;
  position: [number, number, number];
  scale: [number, number, number];
}

function ModelPart({ source, position, scale }: ModelPartProps) {
  if (!source) return null;
  return (
    <group position={position} scale={scale}>
      <Clone object={source} castShadow receiveShadow />
    </group>
  );
}

interface FloorPatch {
  key: string;
  x: number;
  width: number;
  minZ: number;
  maxZ: number;
}

const FLOOR_PATCHES: FloorPatch[] = [
  { key: "forecourt", x: 0, width: 41, minZ: -0.15, maxZ: 19 },
  { key: "entrance", x: 0, width: 40, minZ: -12, maxZ: 0 },
  { key: "atrium", x: 0, width: 40, minZ: -35, maxZ: -12 },
  { key: "seals", x: -10, width: 20, minZ: -52, maxZ: -35 },
  { key: "daily-life", x: 10, width: 20, minZ: -52, maxZ: -35 },
  { key: "city-plan", x: -10, width: 20, minZ: -72, maxZ: -52 },
  { key: "crafts", x: 10, width: 20, minZ: -72, maxZ: -52 },
  { key: "archaeology", x: 0, width: 40, minZ: -90, maxZ: -72 },
  { key: "art-architecture", x: 0, width: 40, minZ: -111, maxZ: -90 },
];

function GalleryFloor({
  floorSlab,
  floorTiles,
}: {
  floorSlab: Object3D | undefined;
  floorTiles: Object3D | undefined;
}) {
  return (
    <group>
      {FLOOR_PATCHES.map((patch) => {
        const depth = patch.maxZ - patch.minZ;
        const scaleZ = depth / GALLERY_FLOOR_DEPTH;
        const scaleX = patch.width / GALLERY_FLOOR_WIDTH;
        const slabPositionZ = patch.maxZ - GALLERY_FLOOR_FRONT_Z * scaleZ;
        const tilePositionZ =
          (patch.minZ + patch.maxZ) / 2 - GALLERY_TILE_CENTER_Z * scaleZ;
        return (
          <group key={patch.key}>
            <ModelPart
              source={floorSlab}
              position={[patch.x, -0.27, slabPositionZ]}
              scale={[scaleX, 1.3, scaleZ]}
            />
            <ModelPart
              source={floorTiles}
              position={[patch.x, -0.27, tilePositionZ]}
              scale={[scaleX, 1.3, scaleZ]}
            />
          </group>
        );
      })}
    </group>
  );
}

function wallSegments(gaps: readonly WallGap[]) {
  const segments: { center: number; width: number }[] = [];
  let edge: number = MUSEUM_INTERIOR_BOUNDS.minX;
  [...gaps]
    .sort((a, b) => a[0] - b[0])
    .forEach(([start, end]) => {
      if (start > edge)
        segments.push({ center: (edge + start) / 2, width: start - edge });
      edge = Math.max(edge, end);
    });
  if (edge < MUSEUM_INTERIOR_BOUNDS.maxX)
    segments.push({
      center: (edge + MUSEUM_INTERIOR_BOUNDS.maxX) / 2,
      width: MUSEUM_INTERIOR_BOUNDS.maxX - edge,
    });
  return segments;
}

function HorizontalGalleryWalls({
  wallBack,
}: {
  wallBack: Object3D | undefined;
}) {
  return (
    <group>
      {MUSEUM_HORIZONTAL_WALLS.map((wall) => (
        <group key={wall.z}>
          {wallSegments(wall.gaps).map((segment, index) => (
            <ModelPart
              key={`wall-${index}`}
              source={wallBack}
              position={[
                segment.center,
                -0.3,
                wall.z - GALLERY_BACK_WALL_CENTER_Z,
              ]}
              scale={[segment.width / GALLERY_BACK_WALL_WIDTH, 1.5, 1]}
            />
          ))}
          {wall.z !== 0 &&
            wall.gaps.map(([start, end], index) => (
              <ModelPart
                key={`header-${index}`}
                source={wallBack}
                position={[
                  (start + end) / 2,
                  5.4,
                  wall.z - GALLERY_BACK_WALL_CENTER_Z,
                ]}
                scale={[(end - start) / GALLERY_BACK_WALL_WIDTH, 0.18, 1]}
              />
            ))}
        </group>
      ))}
    </group>
  );
}

interface SideWallPieceProps {
  source: Object3D | undefined;
  segment: [minZ: number, maxZ: number];
  wallCenterX: number;
  scaleX: number;
  side: "left" | "right";
  header?: boolean;
}

function SideWallPiece({
  source,
  segment,
  wallCenterX,
  scaleX,
  side,
  header = false,
}: SideWallPieceProps) {
  const scaleZ = (segment[1] - segment[0]) / GALLERY_SIDE_WALL_DEPTH;
  const localCenterX = side === "left" ? -GALLERY_SIDE_WALL_X : GALLERY_SIDE_WALL_X;
  const sourceCenterZ =
    (GALLERY_SIDE_WALL_MIN_Z + GALLERY_SIDE_WALL_MAX_Z) / 2;
  const positionZ = (segment[0] + segment[1]) / 2 - sourceCenterZ * scaleZ;
  const positionX = wallCenterX - localCenterX * scaleX;

  return (
    <ModelPart
      source={source}
      position={[positionX, header ? 5.4 : -0.3, positionZ]}
      scale={[scaleX, header ? 0.18 : 1.5, scaleZ]}
    />
  );
}

const OUTER_WALL_RUNS: [minZ: number, maxZ: number][] = [
  [-12, -6.5],
  [-35, -12],
  [-52, -35],
  [-72, -52],
  [-90, -72],
  [-111, -90],
];

function VerticalGalleryWalls({
  wallLeft,
  wallRight,
}: {
  wallLeft: Object3D | undefined;
  wallRight: Object3D | undefined;
}) {
  const outerLeftX = -20.1;
  const outerRightX = 20.1;
  const outerScaleX = 1.8;
  const partitionScaleX = 0.77;
  const partitionLeftFaceX = -0.115;
  const partitionRightFaceX = 0.115;

  return (
    <group>
      {OUTER_WALL_RUNS.map((segment) => (
        <group key={`${segment[0]}-${segment[1]}`}>
          <SideWallPiece
            source={wallLeft}
            segment={segment}
            wallCenterX={outerLeftX}
            scaleX={outerScaleX}
            side="left"
          />
          <SideWallPiece
            source={wallRight}
            segment={segment}
            wallCenterX={outerRightX}
            scaleX={outerScaleX}
            side="right"
          />
        </group>
      ))}
      {MUSEUM_SIDE_PARTITIONS.map((partition) => {
        const minZ = Math.min(partition.startZ, partition.endZ);
        const maxZ = Math.max(partition.startZ, partition.endZ);
        const gapStart = partition.doorZ - partition.gap / 2;
        const gapEnd = partition.doorZ + partition.gap / 2;
        const ranges: [number, number][] = [
          [minZ, gapStart],
          [gapEnd, maxZ],
        ];
        const segments = ranges.filter(([start, end]) => end > start);

        return (
          <group key={`${partition.startZ}-${partition.endZ}`}>
            {segments.map((segment, index) => (
              <group key={`partition-${index}`}>
                <SideWallPiece
                  source={wallRight}
                  segment={segment}
                  wallCenterX={partitionLeftFaceX}
                  scaleX={partitionScaleX}
                  side="right"
                />
                <SideWallPiece
                  source={wallLeft}
                  segment={segment}
                  wallCenterX={partitionRightFaceX}
                  scaleX={partitionScaleX}
                  side="left"
                />
              </group>
            ))}
            <SideWallPiece
              source={wallRight}
              segment={[gapStart, gapEnd]}
              wallCenterX={partitionLeftFaceX}
              scaleX={partitionScaleX}
              side="right"
              header
            />
            <SideWallPiece
              source={wallLeft}
              segment={[gapStart, gapEnd]}
              wallCenterX={partitionRightFaceX}
              scaleX={partitionScaleX}
              side="left"
              header
            />
          </group>
        );
      })}
    </group>
  );
}

function GalleryArchitecture() {
  const { scene } = useGLTF(GALLERY_MODEL_URL);
  const floorSlab = scene.getObjectByName("floor_slab");
  const floorTiles = scene.getObjectByName("floor_tiles");
  const wallBack = scene.getObjectByName("wall_back");
  const wallLeft = scene.getObjectByName("wall_left");
  const wallRight = scene.getObjectByName("wall_right");

  return (
    <group>
      <GalleryFloor floorSlab={floorSlab} floorTiles={floorTiles} />
      <HorizontalGalleryWalls wallBack={wallBack} />
      <VerticalGalleryWalls wallLeft={wallLeft} wallRight={wallRight} />
    </group>
  );
}

function buildGrandHallCanopy(source: Group) {
  const canopy = source.clone(true);
  const removeNames = [
    "podium",
    "steps",
    "body",
    "pilasters",
    "windows",
    "doors",
    "column-2",
    "column-3",
    "column-4",
    "column-5",
  ];
  for (const name of removeNames) {
    const node = canopy.getObjectByName(name);
    if (node?.parent) node.parent.remove(node);
  }
  canopy.traverse((node) => {
    if (node instanceof Mesh) {
      node.castShadow = true;
      node.receiveShadow = true;
    }
  });
  return canopy;
}

function GrandHallCanopy() {
  const { scene } = useGLTF(GRAND_HALL_MODEL_URL);
  const canopy = useMemo(() => buildGrandHallCanopy(scene), [scene]);

  return (
    <>
      <group position={[0, -0.66, -18.5]} scale={[1, 0.55, 1]}>
        <primitive object={canopy} />
      </group>
      <RigidBody type="fixed" colliders={false}>
        <CuboidCollider position={[-9, 2.48, -5.7]} args={[0.8, 2.48, 0.8]} />
        <CuboidCollider position={[9, 2.48, -5.7]} args={[0.8, 2.48, 0.8]} />
      </RigidBody>
    </>
  );
}

export default function MuseumArchitecture() {
  return (
    <>
      <GalleryArchitecture />
      <GrandHallCanopy />
    </>
  );
}
