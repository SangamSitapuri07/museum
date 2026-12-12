import { useMemo, useRef } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { CuboidCollider, RigidBody } from "@react-three/rapier";
import { BufferGeometry, Float32BufferAttribute, Group } from "three";
import { ARTIFACTS, GALLERY_SECTIONS, type ArtifactData } from "../data";
import { roomAtPosition } from "../museumMap";
import { useGameStore, useMuseumStore } from "../store";
import EntranceGate from "./EntranceGate";
import OptionalArtifactModel from "./OptionalArtifactModel";
import TicketCounterMesh from "./TicketCounterMesh";

function FixedBlock({
  position,
  size,
  color,
  roughness = 0.9,
  metalness = 0,
  castShadow = true,
  receiveShadow = true,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  roughness?: number;
  metalness?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
}) {
  return (
    <RigidBody type="fixed" position={position} colliders={false}>
      <mesh castShadow={castShadow} receiveShadow={receiveShadow}>
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={color}
          roughness={roughness}
          metalness={metalness}
        />
      </mesh>
      <CuboidCollider args={[size[0] / 2, size[1] / 2, size[2] / 2]} />
    </RigidBody>
  );
}

function Floor() {
  return (
    <group>
      <RigidBody type="fixed" position={[0, -0.25, -32]} colliders={false}>
        <mesh receiveShadow>
          <boxGeometry args={[120, 0.5, 180]} />
          <meshStandardMaterial color="#9b8b6e" roughness={0.98} />
        </mesh>
        <CuboidCollider args={[60, 0.25, 90]} />
      </RigidBody>
      <mesh position={[0, 0.012, 11]} receiveShadow>
        <boxGeometry args={[42, 0.024, 30]} />
        <meshStandardMaterial color="#b3a080" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.022, 3]} receiveShadow>
        <boxGeometry args={[5.4, 0.025, 30]} />
        <meshStandardMaterial color="#c3aa78" roughness={0.9} />
      </mesh>
      {[
        { z: -23.5, color: "#a88c69" },
        { z: -43.5, color: "#9e8769" },
        { z: -62, color: "#a48c70" },
        { z: -81, color: "#9d866c" },
        { z: -100, color: "#a58a6b" },
      ].map((zone) => (
        <mesh key={zone.z} position={[0, 0.012, zone.z]} receiveShadow>
          <boxGeometry args={[40, 0.025, 19]} />
          <meshStandardMaterial color={zone.color} roughness={0.94} />
        </mesh>
      ))}
      {Array.from({ length: 12 }, (_, index) => (
        <mesh key={index} position={[-5.5 + index, 0.04, 10.7]}>
          <boxGeometry args={[0.035, 0.012, 28]} />
          <meshStandardMaterial color="#8b7659" roughness={0.9} />
        </mesh>
      ))}
      {[-10, -6, -2, 2, 6, 10].map((x) => (
        <mesh key={x} position={[x, 0.03, 4]}>
          <boxGeometry args={[0.035, 0.012, 18]} />
          <meshStandardMaterial color="#b6945a" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function HorizontalWall({ z, gaps }: { z: number; gaps: [number, number][] }) {
  const sorted = [...gaps].sort((a, b) => a[0] - b[0]);
  const segments: { center: number; width: number }[] = [];
  let edge = -20;
  sorted.forEach(([start, end]) => {
    if (start > edge)
      segments.push({ center: (edge + start) / 2, width: start - edge });
    edge = end;
  });
  if (edge < 20) segments.push({ center: (edge + 20) / 2, width: 20 - edge });
  return (
    <group>
      {segments.map((segment, index) => (
        <FixedBlock
          key={index}
          position={[segment.center, 3.1, z]}
          size={[segment.width, 6.2, 0.48]}
          color="#9e6649"
        />
      ))}
      {gaps.map(([start, end], index) => (
        <FixedBlock
          key={`lintel-${index}`}
          position={[(start + end) / 2, 5.75, z]}
          size={[end - start, 0.72, 0.54]}
          color="#704a37"
        />
      ))}
      <mesh position={[0, 6.45, z]} castShadow>
        <boxGeometry args={[40.4, 0.22, 0.64]} />
        <meshStandardMaterial
          color="#d0ad69"
          roughness={0.65}
          metalness={0.12}
        />
      </mesh>
    </group>
  );
}

function SidePartition({
  startZ,
  endZ,
  doorZ,
}: {
  startZ: number;
  endZ: number;
  doorZ: number;
}) {
  const gap = 4.4;
  const firstLength = startZ - (doorZ + gap / 2);
  const secondLength = doorZ - gap / 2 - endZ;
  return (
    <group>
      {firstLength > 0 && (
        <FixedBlock
          position={[0, 3.1, (startZ + doorZ + gap / 2) / 2]}
          size={[0.46, 6.2, firstLength]}
          color="#9e6649"
        />
      )}
      {secondLength > 0 && (
        <FixedBlock
          position={[0, 3.1, (doorZ - gap / 2 + endZ) / 2]}
          size={[0.46, 6.2, secondLength]}
          color="#9e6649"
        />
      )}
      <FixedBlock
        position={[0, 5.76, doorZ]}
        size={[0.52, 0.72, gap]}
        color="#704a37"
      />
    </group>
  );
}

function Walls() {
  return (
    <group>
      <FixedBlock
        position={[-20.1, 3.1, -59]}
        size={[0.6, 6.2, 104]}
        color="#8e6048"
      />
      <FixedBlock
        position={[20.1, 3.1, -59]}
        size={[0.6, 6.2, 104]}
        color="#8e6048"
      />
      <HorizontalWall z={0} gaps={[[-2.15, 2.15]]} />
      <HorizontalWall z={-12} gaps={[[-2.4, 2.4]]} />
      <HorizontalWall
        z={-35}
        gaps={[
          [-13, -9],
          [9, 13],
        ]}
      />
      <HorizontalWall
        z={-52}
        gaps={[
          [-13, -9],
          [9, 13],
        ]}
      />
      <HorizontalWall z={-72} gaps={[[-2.6, 2.6]]} />
      <HorizontalWall z={-90} gaps={[[-2.6, 2.6]]} />
      <HorizontalWall z={-111} gaps={[]} />
      <SidePartition startZ={-35} endZ={-52} doorZ={-43.5} />
      <SidePartition startZ={-52} endZ={-72} doorZ={-62} />
      {[-35, -52, -72, -90].map((z) => (
        <mesh key={`frieze-${z}`} position={[0, 6.77, z]}>
          <boxGeometry args={[40.5, 0.18, 0.7]} />
          <meshStandardMaterial
            color="#c39d5c"
            roughness={0.6}
            metalness={0.12}
          />
        </mesh>
      ))}
      {[-18, -25, -29, -39, -47, -57, -67, -77, -85, -96, -105].map(
        (z, index) => (
          <group key={`column-${z}`}>
            {[-19.3, 19.3].map((x) => (
              <group key={x} position={[x, 0, z]}>
                <mesh position={[0, 0.18, 0]} castShadow>
                  <boxGeometry args={[1.18, 0.34, 1.18]} />
                  <meshStandardMaterial color="#6e513d" roughness={0.9} />
                </mesh>
                <mesh position={[0, 3.05, 0]} castShadow receiveShadow>
                  <boxGeometry args={[0.68, 5.72, 0.68]} />
                  <meshStandardMaterial
                    color={index % 2 ? "#a46c4a" : "#ae7652"}
                    roughness={0.85}
                  />
                </mesh>
                <mesh position={[0, 5.98, 0]} castShadow>
                  <boxGeometry args={[0.92, 0.26, 0.92]} />
                  <meshStandardMaterial
                    color="#d0ad69"
                    roughness={0.6}
                    metalness={0.1}
                  />
                </mesh>
              </group>
            ))}
          </group>
        ),
      )}
    </group>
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
      <mesh position={[0, 0.29, 0.59]}>
        <boxGeometry args={[0.58, 0.045, 0.035]} />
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
      <Html transform position={[0, 1.22, 0.64]} distanceFactor={8} center>
        <div className="artifact-world-label">
          <b>{artifact.name}</b>
          <span>{artifact.period.split(",")[0]}</span>
        </div>
      </Html>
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

function CounterCourtyard() {
  return (
    <group>
      {[-15, 15].map((x) => (
        <group key={x} position={[x, 0, 8]}>
          <mesh position={[0, 2.2, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.24, 4.4, 8]} />
            <meshStandardMaterial color="#9b5e42" roughness={0.88} />
          </mesh>
          <mesh position={[0, 4.45, 0]} castShadow>
            <coneGeometry args={[1.25, 1.6, 8]} />
            <meshStandardMaterial color="#6d7651" roughness={0.92} />
          </mesh>
          <mesh position={[0, 5.05, 0]} castShadow>
            <coneGeometry args={[0.86, 1.2, 8]} />
            <meshStandardMaterial color="#7e875b" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.22, 0]} castShadow>
            <cylinderGeometry args={[0.62, 0.74, 0.44, 8]} />
            <meshStandardMaterial color="#78654b" roughness={0.95} />
          </mesh>
        </group>
      ))}
      {[-23, 23].map((x) => (
        <group key={`planter-${x}`} position={[x, 0, 11]}>
          <mesh position={[0, 0.36, 0]} castShadow>
            <cylinderGeometry args={[1.1, 1.25, 0.72, 10]} />
            <meshStandardMaterial color="#8f6749" roughness={0.9} />
          </mesh>
          {[-0.45, 0, 0.45].map((dx, i) => (
            <mesh
              key={dx}
              position={[dx, 0.82 + (i % 2) * 0.12, 0]}
              rotation={[0, i * 1.3, -0.45 + i * 0.4]}
            >
              <coneGeometry args={[0.32, 0.88, 7]} />
              <meshStandardMaterial
                color={i % 2 ? "#68794e" : "#768358"}
                roughness={0.95}
              />
            </mesh>
          ))}
        </group>
      ))}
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
      <hemisphereLight args={["#d7c8a5", "#4c4031", 1.1]} />
      <ambientLight intensity={0.43} color="#fff0d6" />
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
      <mesh position={[0, 7.1, -25]}>
        <boxGeometry args={[9, 0.12, 6]} />
        <meshStandardMaterial
          color="#ffe4aa"
          emissive="#d6ad64"
          emissiveIntensity={0.32}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

export default function MuseumWorld() {
  const nearArtifact = useMuseumStore((state) => state.nearArtifact);
  const currentRoom = useGameStore((state) => state.currentRoom);
  return (
    <>
      <color attach="background" args={["#9b927f"]} />
      <fog attach="fog" args={["#a99d83", 42, 150]} />
      <EnvironmentLights />
      <Floor />
      <Walls />
      <CounterCourtyard />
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
