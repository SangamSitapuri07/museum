import { useEffect, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import {
  CapsuleCollider,
  CoefficientCombineRule,
  RigidBody,
  type RapierRigidBody,
} from "@react-three/rapier";
import { Group, Mesh, Vector3 } from "three";
import { ARTIFACTS } from "../data";
import { roomAtPosition } from "../museumMap";
import {
  useGameStore,
  useMuseumStore,
  usePlayerStore,
  useTicketStore,
  type MovementInput,
} from "../store";
const WALK_SPEED = 1.37;
const RUN_SPEED = 3.3;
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

const VISITOR_MODEL_URL = `${import.meta.env.BASE_URL}models/drive/grab3d-cozy-knight.glb`;

function PlayerMesh() {
  const avatarRoot = useRef<Group>(null);
  const { scene, animations } = useGLTF(VISITOR_MODEL_URL);
  const { actions } = useAnimations(animations, avatarRoot);
  const cameraMode = usePlayerStore((state) => state.cameraMode);
  const moving = usePlayerStore((state) => state.isMoving);
  const running = usePlayerStore((state) => state.isRunning);
  const animationName = moving ? (running ? "run" : "walk") : "idle";

  useEffect(() => {
    scene.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
  }, [scene]);

  useEffect(() => {
    const action = actions[animationName];
    if (!action) return;
    action.reset().fadeIn(0.18).play();
    return () => {
      action.fadeOut(0.18);
    };
  }, [actions, animationName]);

  return (
    <group
      ref={avatarRoot}
      position={[0, -0.88, 0]}
      scale={1.4}
      visible={cameraMode === "tpp"}
    >
      <primitive object={scene} />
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
  // Reuse frame-loop vectors to avoid per-frame garbage and keep movement steady on mobile.
  const forwardRef = useRef(new Vector3());
  const rightRef = useRef(new Vector3());
  const directionRef = useRef(new Vector3());
  const cameraPositionRef = useRef(new Vector3());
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
        event.repeat ||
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
    const forward = forwardRef.current.set(
      -Math.sin(yawRef.current),
      0,
      -Math.cos(yawRef.current),
    );
    const right = rightRef.current.set(
      Math.cos(yawRef.current),
      0,
      -Math.sin(yawRef.current),
    );
    const direction = directionRef.current.set(0, 0, 0);
    if (canMove) {
      if (input.forward) direction.add(forward);
      if (input.backward) direction.sub(forward);
      if (input.right) direction.add(right);
      if (input.left) direction.sub(right);
    }
    const hasDirection = direction.lengthSq() > 0;
    if (hasDirection) direction.normalize();
    const velocity = body.linvel();
    const hasMovementInput = canMove && hasDirection;
    // Match the source avatar's one-second walk (1.37 m) and run (2.2 m / 0.667 s) cycles.
    const targetSpeed = input.run ? RUN_SPEED : WALK_SPEED;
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
      const forwardX = -Math.sin(yawRef.current);
      const forwardZ = -Math.cos(yawRef.current);
      const lookAhead = 2.4;
      const cameraPosition = cameraPositionRef.current.set(
        position.x - forwardX * 4.5,
        position.y + 2.35 + Math.sin(pitchRef.current) * 1.1,
        position.z - forwardZ * 4.5,
      );
      camera.position.lerp(cameraPosition, 1 - Math.exp(-delta * 5));
      camera.lookAt(
        position.x + forwardX * lookAhead,
        position.y + 1.1,
        position.z + forwardZ * lookAhead,
      );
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
        yawRef.current + Math.PI,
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
      ccd
    >
      {/* A velocity-controlled visitor needs low friction to move freely on the floor. */}
      <CapsuleCollider
        args={[0.49, 0.37]}
        friction={0}
        frictionCombineRule={CoefficientCombineRule.Min}
      />
      <group ref={meshRef}>
        <PlayerMesh />
      </group>
    </RigidBody>
  );
}
