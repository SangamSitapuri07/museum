import { Suspense, useMemo, useRef } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { CuboidCollider, RigidBody } from "@react-three/rapier";
import { BufferGeometry, Float32BufferAttribute, Group } from "three";
import { ARTIFACTS, GALLERY_SECTIONS, type ArtifactData } from "../data";
import {
  MUSEUM_HORIZONTAL_WALLS,
  MUSEUM_INTERIOR_BOUNDS,
  MUSEUM_SIDE_PARTITIONS,
  type WallGap,
} from "../museumInteriorLayout";
import { roomAtPosition } from "../museumMap";
import { useGameStore, useMuseumStore } from "../store";
import EntranceGate from "./EntranceGate";
import MuseumArchitecture from "./MuseumArchitecture";
import OptionalArtifactModel from "./OptionalArtifactModel";
import TicketCounterMesh from "./TicketCounterMesh";

function horizontalWallSegments(gaps: readonly WallGap[]) {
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

function MuseumCollision() {
  const halfHeight = MUSEUM_INTERIOR_BOUNDS.wallHeight / 2;
  const halfWallThickness = MUSEUM_INTERIOR_BOUNDS.wallThickness / 2;
  const partitionSegments = MUSEUM_SIDE_PARTITIONS.flatMap((partition) => {
    const minZ = Math.min(partition.startZ, partition.endZ);
    const maxZ = Math.max(partition.startZ, partition.endZ);
    const gapStart = partition.doorZ - partition.gap / 2;
    const gapEnd = partition.doorZ + partition.gap / 2;
    return [
      [minZ, gapStart],
      [gapEnd, maxZ],
    ]
      .filter(([start, end]) => end > start)
      .map(([start, end]) => ({
        centerZ: (start + end) / 2,
        length: end - start,
      }));
  });

  return (
    <>
      <RigidBody
        type="fixed"
        position={[0, -0.25, -32]}
        colliders={false}
      >
        <CuboidCollider args={[60, 0.25, 90]} />
      </RigidBody>
      <RigidBody type="fixed" colliders={false}>
        {[-20.1, 20.1].map((x) => (
          <CuboidCollider
            key={`outer-${x}`}
            position={[x, halfHeight, -59]}
            args={[0.3, halfHeight, 52]}
          />
        ))}
        {MUSEUM_HORIZONTAL_WALLS.map((wall) => (
          <group key={`horizontal-${wall.z}`}>
            {horizontalWallSegments(wall.gaps).map((segment, index) => (
              <CuboidCollider
                key={`segment-${index}`}
                position={[segment.center, halfHeight, wall.z]}
                args={[segment.width / 2, halfHeight, halfWallThickness]}
              />
            ))}
            {wall.gaps.map(([start, end], index) => (
              <CuboidCollider
                key={`header-${index}`}
                position={[(start + end) / 2, 5.76, wall.z]}
                args={[(end - start) / 2, 0.36, halfWallThickness]}
              />
            ))}
          </group>
        ))}
        {partitionSegments.map((segment, index) => (
          <CuboidCollider
            key={`partition-${index}`}
            position={[0, halfHeight, segment.centerZ]}
            args={[0.23, halfHeight, segment.length / 2]}
          />
        ))}
        {MUSEUM_SIDE_PARTITIONS.map((partition) => (
          <CuboidCollider
            key={`partition-header-${partition.doorZ}`}
            position={[0, 5.76, partition.doorZ]}
            args={[0.26, 0.36, partition.gap / 2]}
          />
        ))}
      </RigidBody>
    </>
  );
}

function RoomPlaque({
  title,
  position,
}: {
  title: string;
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      <mesh castShadow>
        <boxGeometry args={[5.2, 0.78, 0.12]} />
        <meshStandardMaterial color="#2c2118" roughness={0.56} />
      </mesh>
      <mesh position={[0, 0.36, 0.065]}>
        <boxGeometry args={[4.7, 0.025, 0.018]} />
        <meshStandardMaterial
          color="#d4b166"
          emissive="#8b6c31"
          emissiveIntensity={0.3}
        />
      </mesh>
      <Html transform position={[0, 0, 0.08]} distanceFactor={7} center>
        <div className="world-gallery-plaque">{title}</div>
      </Html>
    </group>
  );
}

function Pedestal({
  artifact,
  near,
  currentRoom,
}: {
  artifact: ArtifactData;
  near: boolean;
  currentRoom: string;
}) {
  const artifactRoom = roomAtPosition(artifact.position[0], artifact.position[2]);
  const shouldLoadSourceModel = near || currentRoom === artifactRoom;
  const artifactRef = useRef<Group>(null);
  useFrame((state, delta) => {
    if (!artifactRef.current) return;
    artifactRef.current.rotation.y += delta * (near ? 0.16 : 0.055);
    artifactRef.current.position.y =
      0.99 +
      Math.sin(state.clock.elapsedTime * 0.9 + artifact.position[0]) * 0.025;
  });
  return (
    <group position={[artifact.position[0], 0, artifact.position[2]]}>
      <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.82, 0.92, 0.24, 8]} />
        <meshStandardMaterial
          color="#534235"
          roughness={0.68}
          metalness={0.18}
        />
      </mesh>
      <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.58, 0.72, 0.64, 8]} />
        <meshStandardMaterial color="#77604a" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.88, 0]} castShadow>
        <cylinderGeometry args={[0.72, 0.72, 0.08, 8]} />
        <meshStandardMaterial
          color={near ? "#d9bb72" : "#c5a567"}
          roughness={0.54}
          metalness={0.26}
          emissive={near ? "#6d4e18" : "#000000"}
          emissiveIntensity={near ? 0.28 : 0}
        />
      </mesh>
      <mesh position={[0, 0.29, 0.71]}>
        <boxGeometry args={[0.66, 0.14, 0.035]} />
        <meshStandardMaterial
          color="#c6a762"
          metalness={0.45}
          roughness={0.45}
        />
      </mesh>
      <group ref={artifactRef} position={[0, 0.99, 0]}>
        {/* Stream source GLBs for the active room and nearby exhibits; retain fallbacks elsewhere. */}
        <OptionalArtifactModel
          artifact={artifact}
          useSourceModel={shouldLoadSourceModel}
        />
      </group>
      {near && (
        <Html transform position={[0, 0.29, 0.73]} distanceFactor={15} center>
          <div className="artifact-world-label" aria-label={artifact.name}>
            <b>{artifact.worldLabel}</b>
          </div>
        </Html>
      )}
      <pointLight
        position={[0, 3.8, 0.25]}
        color="#ffdfa0"
        intensity={near ? 0.92 : 0.48}
        distance={6}
        decay={2}
      />
      {near && (
        <mesh position={[0, 0.018, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.06, 1.14, 48]} />
          <meshBasicMaterial color="#e1c071" transparent opacity={0.65} />
        </mesh>
      )}
    </group>
  );
}

function Dust() {
  const points = useMemo(() => {
    const geometry = new BufferGeometry();
    const positions = new Float32Array(180 * 3);
    for (let i = 0; i < 180; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = Math.random() * 5 + 0.3;
      positions[i * 3 + 2] = -Math.random() * 110 + 6;
    }
    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return geometry;
  }, []);
  const group = useRef<Group>(null);
  useFrame((_state, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.003;
  });
  return (
    <group ref={group}>
      <points geometry={points}>
        <pointsMaterial
          color="#f0d9a5"
          size={0.032}
          transparent
          opacity={0.4}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

function EnvironmentLights() {
  return (
    <group>
      <hemisphereLight args={["#e3d9c8", "#4c4031", 1.1]} />
      <ambientLight intensity={0.43} color="#fff3df" />
      <directionalLight
        position={[-28, 32, 18]}
        intensity={1.8}
        color="#fff0ce"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-42}
        shadow-camera-right={42}
        shadow-camera-top={42}
        shadow-camera-bottom={-42}
        shadow-bias={-0.0003}
      />
      <directionalLight
        position={[16, 13, -42]}
        intensity={0.65}
        color="#ffe3b0"
      />
      <pointLight
        position={[0, 5.2, -6]}
        intensity={1.3}
        distance={24}
        color="#ffd78f"
      />
      <pointLight
        position={[0, 6.1, -23]}
        intensity={1.9}
        distance={28}
        color="#ffe1a4"
      />
      {[-41, -60, -80, -99].map((z, index) =>
        [-10, 10].map((x) => (
          <pointLight
            key={`${x}-${z}`}
            position={[x, 5.2, z]}
            intensity={index > 1 ? 1.18 : 0.92}
            distance={17}
            color={index % 2 ? "#f4d6a2" : "#ffe4af"}
          />
        )),
      )}
    </group>
  );
}

export default function MuseumWorld() {
  const nearArtifact = useMuseumStore((state) => state.nearArtifact);
  const currentRoom = useGameStore((state) => state.currentRoom);
  return (
    <>
      <color attach="background" args={["#aaa18f"]} />
      <fog attach="fog" args={["#b7ab94", 42, 150]} />
      <EnvironmentLights />
      <MuseumCollision />
      <Suspense fallback={null}>
        <MuseumArchitecture />
      </Suspense>
      <TicketCounterMesh />
      <EntranceGate />
      <RoomPlaque title="CENTRAL ATRIUM" position={[0, 4.9, -11.5]} />
      {GALLERY_SECTIONS.map((section) => {
        const plaquePosition: [number, number, number] =
          section.id === "seals"
            ? [-10.7, 4.95, -34.3]
            : section.id === "daily-life"
              ? [10.7, 4.95, -34.3]
              : section.id === "city-plan"
                ? [-10.7, 4.95, -51.3]
                : section.id === "crafts"
                  ? [10.7, 4.95, -51.3]
                  : section.id === "archaeology"
                    ? [0, 4.95, -71.3]
                    : [0, 4.95, -89.3];
        return (
          <RoomPlaque
            key={section.id}
            title={section.label.toUpperCase()}
            position={plaquePosition}
          />
        );
      })}
      {ARTIFACTS.map((artifact) => (
        <Pedestal
          key={artifact.id}
          artifact={artifact}
          near={nearArtifact?.id === artifact.id}
          currentRoom={currentRoom}
        />
      ))}
      <Dust />
    </>
  );
}
