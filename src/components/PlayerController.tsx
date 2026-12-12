import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  CapsuleCollider,
  RigidBody,
  type RapierRigidBody,
} from "@react-three/rapier";
import { Group, Vector3 } from "three";
import { ARTIFACTS } from "../data";
import { roomAtPosition } from "../museumMap";
import {
  useGameStore,
  useMuseumStore,
  usePlayerStore,
  useTicketStore,
  type MovementInput,
} from "../store";
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
const dampAngle = (
  current: number,
  target: number,
  lambda: number,
  delta: number,
) => {
  const difference = Math.atan2(
    Math.sin(target - current),
    Math.cos(target - current),
  );
  return current + difference * (1 - Math.exp(-lambda * delta));
};

function PlayerMesh() {
  const group = useRef<Group>(null);
  const cameraMode = usePlayerStore((state) => state.cameraMode);
  const moving = usePlayerStore((state) => state.isMoving);
  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.position.y =
      Math.sin(clock.elapsedTime * (moving ? 10 : 2.5)) *
      (moving ? 0.035 : 0.008);
  });
  return (
    <group ref={group} visible={cameraMode === "tpp"}>
      <mesh position={[0, -0.04, 0]} castShadow>
        <capsuleGeometry args={[0.245, 0.52, 5, 12]} />
        <meshStandardMaterial color="#675246" roughness={0.84} />
      </mesh>
      <mesh position={[0, 0.52, 0]} castShadow>
        <sphereGeometry args={[0.16, 16, 14]} />
        <meshStandardMaterial color="#a67555" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.61, -0.01]} castShadow>
        <sphereGeometry
          args={[0.165, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.2]}
        />
        <meshStandardMaterial color="#29231d" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.02, 0.14]}>
        <boxGeometry args={[0.28, 0.08, 0.02]} />
        <meshStandardMaterial
          color="#bd9a5b"
          metalness={0.25}
          roughness={0.6}
        />
      </mesh>
      <mesh position={[-0.31, -0.08, 0]} rotation={[0, 0, -0.12]} castShadow>
        <capsuleGeometry args={[0.065, 0.37, 4, 8]} />
        <meshStandardMaterial color="#554139" roughness={0.9} />
      </mesh>
      <mesh position={[0.31, -0.08, 0]} rotation={[0, 0, 0.12]} castShadow>
        <capsuleGeometry args={[0.065, 0.37, 4, 8]} />
        <meshStandardMaterial color="#554139" roughness={0.9} />
      </mesh>
      <mesh position={[-0.12, -0.55, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.32, 4, 8]} />
        <meshStandardMaterial color="#38332d" roughness={0.94} />
      </mesh>
      <mesh position={[0.12, -0.55, 0]} castShadow>
        <capsuleGeometry args={[0.09, 0.32, 4, 8]} />
        <meshStandardMaterial color="#38332d" roughness={0.94} />
      </mesh>
      <mesh position={[-0.12, -0.75, 0.045]} castShadow>
        <boxGeometry args={[0.19, 0.09, 0.3]} />
        <meshStandardMaterial color="#a47746" roughness={0.88} />
      </mesh>
      <mesh position={[0.12, -0.75, 0.045]} castShadow>
        <boxGeometry args={[0.19, 0.09, 0.3]} />
        <meshStandardMaterial color="#a47746" roughness={0.88} />
      </mesh>
    </group>
  );
}

export default function PlayerController() {
  const bodyRef = useRef<RapierRigidBody>(null);
  const meshRef = useRef<Group>(null);
  const yawRef = useRef(usePlayerStore.getState().yaw);
  const pitchRef = useRef(usePlayerStore.getState().pitch);
  const wasCounterNear = useRef(false);
  const wasGateNear = useRef(false);
  const lastArtifact = useRef<string | null>(null);
  const lastMoving = useRef(false);
  const lastRunning = useRef(false);
  const publishTime = useRef(0);
  const { camera } = useThree();
  const startPosition = useRef(usePlayerStore.getState().position).current;

  useEffect(() => {
    const keyMap: Record<string, keyof MovementInput> = {
      KeyW: "forward",
      ArrowUp: "forward",
      KeyS: "backward",
      ArrowDown: "backward",
      KeyA: "left",
      ArrowLeft: "left",
      KeyD: "right",
      ArrowRight: "right",
      ShiftLeft: "run",
      ShiftRight: "run",
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      )
        return;
      const name = keyMap[event.code] as keyof MovementInput | undefined;
      const ticket = useTicketStore.getState();
      if (
        name &&
        useGameStore.getState().phase === "playing" &&
        !ticket.showTicketUI &&
        !ticket.showNoTicketPrompt
      ) {
        event.preventDefault();
        usePlayerStore.getState().setControlInput(name, true);
      }
    };
    const onKeyUp = (event: KeyboardEvent) => {
      const name = keyMap[event.code] as keyof MovementInput | undefined;
      if (name) usePlayerStore.getState().setControlInput(name, false);
    };
    const onBlur = () => usePlayerStore.getState().clearControlInput();
    const onMouseMove = (event: MouseEvent) => {
      if (
        !document.pointerLockElement ||
        useGameStore.getState().phase !== "playing"
      )
        return;
      yawRef.current -= event.movementX * 0.0022;
      pitchRef.current = clamp(
        pitchRef.current - event.movementY * 0.002,
        -0.58,
        0.48,
      );
      usePlayerStore.getState().setView(yawRef.current, pitchRef.current);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    document.addEventListener("mousemove", onMouseMove);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("mousemove", onMouseMove);
      usePlayerStore.getState().clearControlInput();
    };
  }, []);

  useFrame((_state, delta) => {
    const body = bodyRef.current;
    if (!body) return;
    const position = body.translation();
    const phase = useGameStore.getState().phase;
    const uiBlocked =
      useTicketStore.getState().showTicketUI ||
      useTicketStore.getState().showNoTicketPrompt;
    const canMove = phase === "playing" && !uiBlocked;
    const input = usePlayerStore.getState().input;
    const forward = new Vector3(
      -Math.sin(yawRef.current),
      0,
      -Math.cos(yawRef.current),
    );
    const right = new Vector3(
      Math.cos(yawRef.current),
      0,
      -Math.sin(yawRef.current),
    );
    const direction = new Vector3();
    if (canMove) {
      if (input.forward) direction.add(forward);
      if (input.backward) direction.sub(forward);
      if (input.right) direction.add(right);
      if (input.left) direction.sub(right);
      if (direction.lengthSq() > 0) direction.normalize();
    }
    const velocity = body.linvel();
    const hasMovementInput = canMove && direction.lengthSq() > 0;
    const targetSpeed = input.run ? 7.2 : 4.3;
    const targetVelocityX = hasMovementInput ? direction.x * targetSpeed : 0;
    const targetVelocityZ = hasMovementInput ? direction.z * targetSpeed : 0;
    const acceleration = hasMovementInput ? 16 : 22;
    const velocityBlend = 1 - Math.exp(-acceleration * Math.min(delta, 0.1));
    body.setLinvel(
      {
        x: velocity.x + (targetVelocityX - velocity.x) * velocityBlend,
        y: velocity.y,
        z: velocity.z + (targetVelocityZ - velocity.z) * velocityBlend,
      },
      true,
    );

    const horizontalSpeed = Math.hypot(velocity.x, velocity.z);
    const moving = canMove && (hasMovementInput || horizontalSpeed > 0.12);
    const running = moving && input.run;
    if (moving !== lastMoving.current || running !== lastRunning.current) {
      lastMoving.current = moving;
      lastRunning.current = running;
      usePlayerStore.getState().setMotion(moving, running);
    }
    if (hasMovementInput && meshRef.current) {
      const targetAngle = Math.atan2(direction.x, direction.z);
      meshRef.current.rotation.y = dampAngle(
        meshRef.current.rotation.y,
        targetAngle,
        10,
        delta,
      );
    }

    const externalYaw = usePlayerStore.getState().yaw;
    const externalPitch = usePlayerStore.getState().pitch;
    if (Math.abs(externalYaw - yawRef.current) > 0.002)
      yawRef.current = externalYaw;
    if (Math.abs(externalPitch - pitchRef.current) > 0.002)
      pitchRef.current = externalPitch;

    const cameraMode = usePlayerStore.getState().cameraMode;
    if (cameraMode === "fpp") {
      camera.position.set(position.x, position.y + 0.68, position.z);
      camera.rotation.order = "YXZ";
      camera.rotation.y = yawRef.current;
      camera.rotation.x = pitchRef.current;
    } else {
      const target = new Vector3(
        position.x + Math.sin(yawRef.current) * 5.1,
        position.y + 2.65 + Math.sin(pitchRef.current) * 1.3,
        position.z + Math.cos(yawRef.current) * 5.1,
      );
      camera.position.lerp(target, 1 - Math.exp(-delta * 5));
      camera.lookAt(position.x, position.y + 0.58, position.z);
    }

    if (phase === "playing") {
      const counterNear = Math.hypot(position.x + 8, position.z - 6) < 2.7;
      if (counterNear !== wasCounterNear.current) {
        wasCounterNear.current = counterNear;
        useTicketStore.getState().setNearTicketCounter(counterNear);
      }
      const gateNear = Math.hypot(position.x, position.z) < 3.8;
      if (gateNear !== wasGateNear.current) {
        wasGateNear.current = gateNear;
        useMuseumStore.getState().setNearGate(gateNear);
      }
      let nearest: (typeof ARTIFACTS)[number] | null = null;
      let nearestDistance = 3.4;
      for (const artifact of ARTIFACTS) {
        const distance = Math.hypot(
          position.x - artifact.position[0],
          position.z - artifact.position[2],
        );
        if (distance < nearestDistance) {
          nearest = artifact;
          nearestDistance = distance;
        }
      }
      const nextArtifactId = nearest?.id ?? null;
      if (nextArtifactId !== lastArtifact.current) {
        lastArtifact.current = nextArtifactId;
        useMuseumStore.getState().setNearArtifact(nearest);
      }
    }

    publishTime.current += delta;
    if (publishTime.current > 0.05) {
      publishTime.current = 0;
      const room = roomAtPosition(position.x, position.z);
      const currentRoom = useGameStore.getState().currentRoom;
      if (room !== currentRoom) useGameStore.getState().setCurrentRoom(room);
      const nextPosition: [number, number, number] = [
        position.x,
        position.y,
        position.z,
      ];
      usePlayerStore.getState().setPosition(nextPosition);
    }
    if (meshRef.current && !moving)
      meshRef.current.rotation.y = dampAngle(
        meshRef.current.rotation.y,
        Math.PI,
        3,
        delta,
      );
  });

  return (
    <RigidBody
      ref={bodyRef}
      type="dynamic"
      position={startPosition}
      enabledRotations={[false, false, false]}
      linearDamping={0.65}
      angularDamping={5}
      colliders={false}
      canSleep={false}
    >
      <CapsuleCollider args={[0.49, 0.37]} />
      <group ref={meshRef}>
        <PlayerMesh />
      </group>
    </RigidBody>
  );
}
