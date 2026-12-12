import { useMemo } from "react";
import { LatheGeometry, Vector2 } from "three";
import type { MeshType } from "../data";

interface Props {
  meshType: MeshType;
  color: string;
  scale?: number;
}

export default function ArtifactMesh({ meshType, color, scale = 1 }: Props) {
  const potteryGeometry = useMemo(
    () =>
      new LatheGeometry(
        [
          new Vector2(0.01, 0),
          new Vector2(0.12, 0.03),
          new Vector2(0.2, 0.13),
          new Vector2(0.23, 0.27),
          new Vector2(0.21, 0.38),
          new Vector2(0.13, 0.49),
          new Vector2(0.105, 0.5),
          new Vector2(0.1, 0.53),
        ],
        24,
      ),
    [],
  );

  const stone = "#d2bd96";
  const bronze = "#a87939";

  return (
    <group scale={scale}>
      {meshType === "seal" && (
        <group rotation={[-0.1, 0.2, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.64, 0.12, 0.62]} />
            <meshStandardMaterial color={color} roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.082, 0.025]} castShadow>
            <boxGeometry args={[0.19, 0.035, 0.32]} />
            <meshStandardMaterial color="#6f573d" roughness={0.82} />
          </mesh>
          <mesh position={[-0.06, 0.11, -0.08]} castShadow>
            <sphereGeometry args={[0.105, 12, 10]} />
            <meshStandardMaterial color="#816344" roughness={0.9} />
          </mesh>
          <mesh position={[0.04, 0.14, -0.1]} castShadow>
            <coneGeometry args={[0.09, 0.17, 8]} />
            <meshStandardMaterial color="#816344" roughness={0.9} />
          </mesh>
          <mesh position={[-0.2, 0.094, 0.22]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshStandardMaterial color="#ead2a5" />
          </mesh>
          <mesh position={[-0.1, 0.094, 0.22]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshStandardMaterial color="#ead2a5" />
          </mesh>
          <mesh position={[0, 0.094, 0.22]}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshStandardMaterial color="#ead2a5" />
          </mesh>
          <mesh position={[0.27, 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.035, 0.035, 0.16, 12]} />
            <meshStandardMaterial color="#503b2b" />
          </mesh>
        </group>
      )}

      {meshType === "toy-cart" && (
        <group>
          <mesh position={[0, 0.14, 0]} castShadow>
            <boxGeometry args={[0.62, 0.22, 0.36]} />
            <meshStandardMaterial color={color} roughness={0.86} />
          </mesh>
          <mesh position={[0, 0.28, 0]} castShadow>
            <boxGeometry args={[0.45, 0.08, 0.28]} />
            <meshStandardMaterial color="#dda778" roughness={0.86} />
          </mesh>
          {[-1, 1].map((x) =>
            [-1, 1].map((z) => (
              <mesh
                key={`${x}-${z}`}
                position={[x * 0.33, 0.08, z * 0.22]}
                rotation={[0, 0, Math.PI / 2]}
                castShadow
              >
                <cylinderGeometry args={[0.09, 0.09, 0.07, 14]} />
                <meshStandardMaterial color="#74432e" roughness={0.9} />
              </mesh>
            )),
          )}
          <mesh position={[0, 0.06, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.025, 0.025, 0.76, 8]} />
            <meshStandardMaterial color="#614735" />
          </mesh>
          <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.42, 8]} />
            <meshStandardMaterial color="#614735" />
          </mesh>
        </group>
      )}

      {meshType === "figurine" && (
        <group>
          <mesh position={[0, 0.3, 0]} castShadow>
            <capsuleGeometry args={[0.14, 0.37, 4, 10]} />
            <meshStandardMaterial color={color} roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.62, 0]} castShadow>
            <sphereGeometry args={[0.12, 16, 14]} />
            <meshStandardMaterial color="#c6855a" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.75, 0]} castShadow>
            <coneGeometry args={[0.19, 0.22, 8]} />
            <meshStandardMaterial color="#9f5f41" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.16, 0.025, 8, 22]} />
            <meshStandardMaterial
              color="#ba8d54"
              metalness={0.25}
              roughness={0.55}
            />
          </mesh>
          <mesh position={[0, 0.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.145, 0.014, 8, 22]} />
            <meshStandardMaterial
              color="#d5b46f"
              metalness={0.45}
              roughness={0.5}
            />
          </mesh>
        </group>
      )}

      {meshType === "great-bath" && (
        <group>
          <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.12, 0.34, 0.8]} />
            <meshStandardMaterial color="#aa9574" roughness={0.92} />
          </mesh>
          <mesh position={[0, 0.35, 0]}>
            <boxGeometry args={[0.91, 0.1, 0.58]} />
            <meshStandardMaterial color="#ded0ad" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.29, 0]}>
            <boxGeometry args={[0.73, 0.025, 0.43]} />
            <meshStandardMaterial
              color="#3d8190"
              roughness={0.22}
              metalness={0.08}
              transparent
              opacity={0.86}
            />
          </mesh>
          {[-0.31, -0.18, -0.05].map((x, i) => (
            <mesh key={x} position={[x, 0.1 + i * 0.035, 0.49]} castShadow>
              <boxGeometry args={[0.22, 0.09, 0.19]} />
              <meshStandardMaterial color="#bba681" roughness={0.9} />
            </mesh>
          ))}
        </group>
      )}

      {meshType === "brick-stack" && (
        <group>
          {[0, 1].map((row) =>
            [0, 1, 2].map((col) => (
              <mesh
                key={`${row}-${col}`}
                position={[(col - 1) * 0.33 + (row % 2) * 0.1, row * 0.18, 0]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[0.38, 0.16, 0.28]} />
                <meshStandardMaterial
                  color={row === 0 ? color : "#c18162"}
                  roughness={0.91}
                />
              </mesh>
            )),
          )}
          <mesh position={[0, -0.02, 0]}>
            <boxGeometry args={[1.13, 0.025, 0.42]} />
            <meshStandardMaterial color="#d2b890" roughness={0.95} />
          </mesh>
        </group>
      )}

      {meshType === "torso" && (
        <group rotation={[0, 0, -0.05]}>
          <mesh position={[0, 0.3, 0]} castShadow>
            <capsuleGeometry args={[0.17, 0.42, 6, 14]} />
            <meshStandardMaterial
              color={color}
              roughness={0.28}
              metalness={0.08}
            />
          </mesh>
          <mesh position={[0, 0.62, 0]} castShadow>
            <cylinderGeometry args={[0.075, 0.09, 0.13, 12]} />
            <meshStandardMaterial color={color} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.68, 0]}>
            <sphereGeometry args={[0.09, 12, 10]} />
            <meshStandardMaterial color={color} roughness={0.28} />
          </mesh>
        </group>
      )}

      {meshType === "pottery" && (
        <group>
          <mesh geometry={potteryGeometry} castShadow receiveShadow>
            <meshStandardMaterial color={color} roughness={0.72} side={2} />
          </mesh>
          {[0.2, 0.31, 0.43].map((y, index) => (
            <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry
                args={[
                  index === 2 ? 0.18 : 0.215 - index * 0.012,
                  0.012,
                  7,
                  28,
                ]}
              />
              <meshStandardMaterial
                color={index === 1 ? "#312722" : "#d2ae79"}
                roughness={0.7}
              />
            </mesh>
          ))}
          <mesh position={[0, 0.51, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.105, 0.025, 8, 24]} />
            <meshStandardMaterial color="#8f452f" roughness={0.75} />
          </mesh>
        </group>
      )}

      {meshType === "priest-king" && (
        <group>
          <mesh position={[0, 0.23, 0]} castShadow>
            <capsuleGeometry args={[0.18, 0.26, 4, 12]} />
            <meshStandardMaterial color={color} roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.62, 0]} castShadow>
            <sphereGeometry args={[0.2, 18, 16]} />
            <meshStandardMaterial color="#a99679" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.46, 0.13]} castShadow>
            <boxGeometry args={[0.24, 0.16, 0.11]} />
            <meshStandardMaterial color="#5f5345" roughness={0.95} />
          </mesh>
          <mesh position={[0, 0.79, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.2, 0.024, 8, 24]} />
            <meshStandardMaterial color="#574b3f" roughness={0.8} />
          </mesh>
          {[
            [-0.09, 0.26, 0.19],
            [0, 0.26, 0.2],
            [0.09, 0.26, 0.19],
          ].map(([x, y, z], index) => (
            <mesh key={index} position={[x, y, z]}>
              <sphereGeometry args={[0.025, 8, 8]} />
              <meshStandardMaterial color="#c7a564" roughness={0.7} />
            </mesh>
          ))}
        </group>
      )}

      {meshType === "city-model" && (
        <group>
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.9, 0.12, 1.55]} />
            <meshStandardMaterial color="#b79a6a" roughness={0.88} />
          </mesh>
          <mesh position={[-0.48, 0.2, -0.2]} castShadow>
            <boxGeometry args={[0.72, 0.32, 0.67]} />
            <meshStandardMaterial color="#bb6b4d" roughness={0.85} />
          </mesh>
          <mesh position={[0.48, 0.14, -0.23]} castShadow>
            <boxGeometry args={[0.64, 0.22, 0.63]} />
            <meshStandardMaterial color="#a85942" roughness={0.88} />
          </mesh>
          <mesh position={[-0.48, 0.3, -0.2]}>
            <boxGeometry args={[0.44, 0.025, 0.42]} />
            <meshStandardMaterial color="#d6b982" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.069, 0.55]}>
            <boxGeometry args={[1.8, 0.018, 0.035]} />
            <meshStandardMaterial color="#594c3e" />
          </mesh>
          <mesh position={[0.02, 0.069, -0.53]}>
            <boxGeometry args={[1.8, 0.018, 0.035]} />
            <meshStandardMaterial color="#594c3e" />
          </mesh>
          <mesh position={[-0.83, 0.069, 0]}>
            <boxGeometry args={[0.035, 0.018, 1.15]} />
            <meshStandardMaterial color="#594c3e" />
          </mesh>
          <mesh position={[0.83, 0.069, 0]}>
            <boxGeometry args={[0.035, 0.018, 1.15]} />
            <meshStandardMaterial color="#594c3e" />
          </mesh>
        </group>
      )}

      {meshType === "dancing-girl" && (
        <group>
          <mesh position={[0, 0.32, 0]} castShadow>
            <capsuleGeometry args={[0.085, 0.38, 5, 12]} />
            <meshStandardMaterial
              color={bronze}
              metalness={0.72}
              roughness={0.32}
            />
          </mesh>
          <mesh position={[0, 0.61, 0]} castShadow>
            <sphereGeometry args={[0.09, 16, 14]} />
            <meshStandardMaterial
              color={bronze}
              metalness={0.72}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[-0.2, 0.45, 0]} rotation={[0, 0, 0.7]} castShadow>
            <capsuleGeometry args={[0.035, 0.33, 4, 8]} />
            <meshStandardMaterial
              color={bronze}
              metalness={0.76}
              roughness={0.31}
            />
          </mesh>
          <mesh position={[0.2, 0.35, 0]} rotation={[0, 0, -0.65]} castShadow>
            <capsuleGeometry args={[0.035, 0.31, 4, 8]} />
            <meshStandardMaterial
              color={bronze}
              metalness={0.76}
              roughness={0.31}
            />
          </mesh>
          {[0.2, 0.25, 0.3, 0.35, 0.4].map((y) => (
            <mesh
              key={y}
              position={[-0.28, y, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <torusGeometry args={[0.045, 0.009, 6, 14]} />
              <meshStandardMaterial
                color="#d0ad65"
                metalness={0.85}
                roughness={0.25}
              />
            </mesh>
          ))}
          <mesh position={[0, 0.1, 0]}>
            <torusGeometry args={[0.14, 0.018, 8, 16]} />
            <meshStandardMaterial
              color={bronze}
              metalness={0.72}
              roughness={0.32}
            />
          </mesh>
        </group>
      )}

      {meshType === "weights" && (
        <group>
          {[0.13, 0.18, 0.23, 0.29, 0.35].map((size, index) => (
            <mesh
              key={size}
              position={[(index - 2) * 0.29, size / 2 - 0.04, 0]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[size, size, size]} />
              <meshStandardMaterial
                color={index % 2 ? "#777b78" : "#99978a"}
                roughness={0.9}
                metalness={0.06}
              />
            </mesh>
          ))}
          <mesh position={[0, -0.05, 0]}>
            <boxGeometry args={[1.65, 0.025, 0.48]} />
            <meshStandardMaterial color={stone} roughness={0.95} />
          </mesh>
        </group>
      )}

      {![
        "seal",
        "toy-cart",
        "figurine",
        "great-bath",
        "brick-stack",
        "torso",
        "pottery",
        "priest-king",
        "city-model",
        "dancing-girl",
        "weights",
      ].includes(meshType) && (
        <mesh castShadow>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshStandardMaterial color={color} />
        </mesh>
      )}
      <mesh position={[0, -0.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.48, 32]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.08}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
