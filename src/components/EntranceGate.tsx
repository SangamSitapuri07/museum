import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CuboidCollider, RigidBody } from "@react-three/rapier";
import { Group, MathUtils } from "three";
import { useMuseumStore } from "../store";

export default function EntranceGate() {
  const gateRef = useRef<Group>(null);
  const angle = useRef(0);
  const completionSent = useRef(false);
  const gateOpen = useMuseumStore((state) => state.gateOpen);
  const gateAnimating = useMuseumStore((state) => state.gateAnimating);
  const setGateAnimating = useMuseumStore((state) => state.setGateAnimating);

  useFrame((_state, delta) => {
    // The visitor approaches from +Z; positive Y rotation swings the panel inward to -Z.
    const target = gateOpen ? Math.PI / 2 : 0;
    angle.current = MathUtils.damp(angle.current, target, 2.25, delta);
    if (gateRef.current) gateRef.current.rotation.y = angle.current;
    if (
      gateOpen &&
      gateAnimating &&
      Math.abs(angle.current - target) < 0.014 &&
      !completionSent.current
    ) {
      completionSent.current = true;
      setGateAnimating(false);
    }
    if (!gateOpen) completionSent.current = false;
  });

  return (
    <group>
      <mesh position={[-2.25, 3.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.75, 6.1, 0.76]} />
        <meshStandardMaterial color="#9b5c3e" roughness={0.86} />
      </mesh>
      <mesh position={[2.25, 3.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.75, 6.1, 0.76]} />
        <meshStandardMaterial color="#9b5c3e" roughness={0.86} />
      </mesh>
      <mesh position={[0, 5.95, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.2, 0.7, 0.82]} />
        <meshStandardMaterial color="#774833" roughness={0.82} />
      </mesh>
      <mesh position={[0, 6.46, 0]} castShadow>
        <boxGeometry args={[1.5, 0.5, 0.72]} />
        <meshStandardMaterial
          color="#c7a258"
          metalness={0.42}
          roughness={0.42}
          emissive="#574018"
          emissiveIntensity={0.15}
        />
      </mesh>
      <mesh position={[0, 6.82, 0]} castShadow>
        <sphereGeometry args={[0.18, 14, 10]} />
        <meshStandardMaterial
          color="#ddbb6b"
          metalness={0.72}
          roughness={0.28}
        />
      </mesh>
      {[-2.25, 2.25].map((x) => (
        <group key={x} position={[x, 1.8, 0.41]}>
          <mesh>
            <boxGeometry args={[0.45, 2.9, 0.08]} />
            <meshStandardMaterial
              color="#d1ad68"
              metalness={0.42}
              roughness={0.43}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[0.18, 2.4, 0.1]} />
            <meshStandardMaterial
              color="#bd8b4e"
              metalness={0.25}
              roughness={0.5}
            />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 6.02, 0.43]}>
        <boxGeometry args={[3.2, 0.025, 0.04]} />
        <meshStandardMaterial
          color="#e2c37a"
          emissive="#b38a38"
          emissiveIntensity={0.48}
          metalness={0.7}
        />
      </mesh>

      <group ref={gateRef} position={[-1.88, 0, 0]}>
        <mesh position={[1.88, 2.48, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.72, 4.96, 0.2]} />
          <meshStandardMaterial
            color="#493225"
            roughness={0.74}
            metalness={0.06}
          />
        </mesh>
        <mesh position={[1.88, 2.48, 0.112]}>
          <boxGeometry args={[3.48, 4.7, 0.025]} />
          <meshStandardMaterial color="#644430" roughness={0.62} />
        </mesh>
        {[0.65, 1.72, 2.79, 3.86, 4.55].map((y) => (
          <mesh key={y} position={[1.88, y, 0.15]} castShadow>
            <boxGeometry args={[3.55, 0.09, 0.08]} />
            <meshStandardMaterial
              color="#bc9258"
              metalness={0.56}
              roughness={0.42}
            />
          </mesh>
        ))}
        {[-1.4, -0.48, 0.48, 1.4].map((x) => (
          <mesh key={x} position={[x + 1.88, 2.48, 0.15]} castShadow>
            <boxGeometry args={[0.09, 4.62, 0.08]} />
            <meshStandardMaterial
              color="#b58a52"
              metalness={0.52}
              roughness={0.43}
            />
          </mesh>
        ))}
        <mesh position={[0.35, 2.48, 0.22]} castShadow>
          <sphereGeometry args={[0.12, 16, 12]} />
          <meshStandardMaterial
            color="#d5b56b"
            metalness={0.82}
            roughness={0.24}
          />
        </mesh>
        <mesh position={[0, 5.0, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.34, 12]} />
          <meshStandardMaterial
            color="#c3a16b"
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.34, 12]} />
          <meshStandardMaterial
            color="#c3a16b"
            metalness={0.8}
            roughness={0.3}
          />
        </mesh>
      </group>

      {(!gateOpen || gateAnimating) && (
        <RigidBody type="fixed" position={[0, 2.45, 0]} colliders={false}>
          <CuboidCollider args={[1.93, 2.47, 0.18]} />
        </RigidBody>
      )}
      <pointLight
        position={[0, 5.5, 1.3]}
        color="#f2ce7e"
        intensity={0.68}
        distance={12}
      />
    </group>
  );
}
