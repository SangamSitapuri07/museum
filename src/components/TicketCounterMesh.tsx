import { useMemo, useRef } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { CuboidCollider, RigidBody } from "@react-three/rapier";
import { CatmullRomCurve3, Group, Vector3 } from "three";

export default function TicketCounterMesh() {
  const staffRef = useRef<Group>(null);
  const rope = useMemo(
    () =>
      new CatmullRomCurve3([
        new Vector3(-10, 0.75, 5.42),
        new Vector3(-9.5, 0.48, 5.42),
        new Vector3(-8, 0.42, 5.42),
        new Vector3(-6.5, 0.48, 5.42),
        new Vector3(-6, 0.75, 5.42),
      ]),
    [],
  );
  useFrame(({ clock }) => {
    if (staffRef.current)
      staffRef.current.position.y =
        0.92 + Math.sin(clock.elapsedTime * 1.2) * 0.025;
  });

  return (
    <group>
      <RigidBody type="fixed" position={[-8, 0.62, 6]} colliders={false}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3, 1.24, 1.5]} />
          <meshStandardMaterial color="#38251a" roughness={0.65} />
        </mesh>
        <mesh position={[0, -0.23, 0.76]} castShadow>
          <boxGeometry args={[2.74, 0.32, 0.07]} />
          <meshStandardMaterial color="#513729" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.06, 0.77]}>
          <boxGeometry args={[2.52, 0.025, 0.035]} />
          <meshStandardMaterial
            color="#bf9c5e"
            metalness={0.48}
            roughness={0.4}
          />
        </mesh>
        <CuboidCollider args={[1.5, 0.62, 0.75]} />
      </RigidBody>
      <mesh position={[-8, 1.29, 6]} castShadow receiveShadow>
        <boxGeometry args={[3.16, 0.1, 1.62]} />
        <meshStandardMaterial
          color="#d8cbb2"
          roughness={0.27}
          metalness={0.08}
        />
      </mesh>
      <mesh position={[-8, 1.49, 5.25]}>
        <boxGeometry args={[2.86, 0.58, 0.045]} />
        <meshStandardMaterial
          color="#8fa7a7"
          transparent
          opacity={0.2}
          roughness={0.16}
          metalness={0.12}
        />
      </mesh>
      <mesh position={[-8, 1.79, 5.22]}>
        <boxGeometry args={[2.9, 0.025, 0.06]} />
        <meshStandardMaterial
          color="#d8bd7c"
          metalness={0.75}
          roughness={0.28}
          emissive="#785b26"
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh position={[-8, 0.85, 5.27]}>
        <boxGeometry args={[2.9, 0.025, 0.06]} />
        <meshStandardMaterial
          color="#d8bd7c"
          metalness={0.75}
          roughness={0.28}
        />
      </mesh>
      <group position={[-8, 2.4, 5.78]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.72, 0.86, 0.18]} />
          <meshStandardMaterial color="#21170f" roughness={0.52} />
        </mesh>
        <mesh position={[0, 0.38, 0.095]}>
          <boxGeometry args={[2.5, 0.025, 0.022]} />
          <meshStandardMaterial
            color="#d1ae64"
            emissive="#9d752e"
            emissiveIntensity={0.38}
            metalness={0.7}
          />
        </mesh>
        <mesh position={[0, -0.38, 0.095]}>
          <boxGeometry args={[2.5, 0.025, 0.022]} />
          <meshStandardMaterial
            color="#d1ae64"
            emissive="#9d752e"
            emissiveIntensity={0.28}
            metalness={0.7}
          />
        </mesh>
        <Html transform position={[0, 0.02, 0.105]} distanceFactor={6.2} center>
          <div className="world-counter-sign">
            <b>🎫 TICKET COUNTER</b>
            <span>FREE ENTRY · VISITOR PASSES</span>
          </div>
        </Html>
      </group>
      <group ref={staffRef} position={[-8, 0.92, 6.72]}>
        <mesh position={[0, 0.25, 0]} castShadow>
          <capsuleGeometry args={[0.16, 0.43, 4, 10]} />
          <meshStandardMaterial color="#55544a" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.64, 0]} castShadow>
          <sphereGeometry args={[0.16, 16, 14]} />
          <meshStandardMaterial color="#9a6849" roughness={0.83} />
        </mesh>
        <mesh position={[0, 0.75, 0.015]} castShadow>
          <sphereGeometry
            args={[0.167, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.7]}
          />
          <meshStandardMaterial color="#28221a" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.46, 0.15]}>
          <boxGeometry args={[0.28, 0.05, 0.025]} />
          <meshStandardMaterial color="#c9a359" roughness={0.7} />
        </mesh>
      </group>
      {[-10, -6].map((x) => (
        <group key={x} position={[x, 0.6, 5.5]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.045, 0.06, 1.2, 12]} />
            <meshStandardMaterial
              color="#c9a84c"
              metalness={0.78}
              roughness={0.28}
            />
          </mesh>
          <mesh position={[0, 0.63, 0]}>
            <sphereGeometry args={[0.085, 12, 10]} />
            <meshStandardMaterial
              color="#e0bf6e"
              metalness={0.72}
              roughness={0.28}
            />
          </mesh>
        </group>
      ))}
      <mesh position={[-8, 0, 5.42]}>
        <tubeGeometry args={[rope, 36, 0.025, 8, false]} />
        <meshStandardMaterial
          color="#bb9554"
          metalness={0.35}
          roughness={0.55}
        />
      </mesh>
      <pointLight
        position={[-8, 3.1, 5.2]}
        color="#ffda8c"
        intensity={0.8}
        distance={7}
      />
    </group>
  );
}
