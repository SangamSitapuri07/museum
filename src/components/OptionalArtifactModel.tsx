import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Box3, Vector3 } from "three";
import { useGLTF } from "@react-three/drei";
import type { ArtifactData } from "../data";
import ArtifactMesh from "./ArtifactMesh";

// Keep the bundled Draco decoder same-origin for offline-ish and preview hosts.
useGLTF.setDecoderPath(`${import.meta.env.BASE_URL}draco/`);

const availability = new Map<string, Promise<boolean>>();

function checkModel(path: string) {
  if (!availability.has(path)) {
    availability.set(
      path,
      fetch(path, { method: "HEAD" })
        .then((response) => {
          const contentType = response.headers
            .get("content-type")
            ?.split(";")[0]
            .trim()
            .toLowerCase();
          return (
            response.ok &&
            (contentType === "model/gltf-binary" ||
              contentType === "application/octet-stream")
          );
        })
        .catch(() => false),
    );
  }
  return availability.get(path)!;
}

class ModelBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function LoadedModel({
  path,
  scale,
  faceFront,
}: {
  path: string;
  scale: number;
  faceFront: boolean;
}) {
  const { scene } = useGLTF(path);
  const normalized = useMemo(() => {
    const clone = scene.clone(true);
    // The source's Blender-front view exports along -Z; turn it toward +Z here.
    if (faceFront) clone.rotation.y = Math.PI;
    clone.traverse((child) => {
      if ("isMesh" in child && child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    const bounds = new Box3().setFromObject(clone);
    const size = bounds.getSize(new Vector3());
    const largest = Math.max(size.x, size.y, size.z, 0.001);
    clone.scale.setScalar(1.15 / largest);
    const normalizedBounds = new Box3().setFromObject(clone);
    clone.position.y -= normalizedBounds.min.y;
    return clone;
  }, [scene]);
  // Scale a wrapper so React Three Fiber doesn't overwrite the normalized GLTF root scale.
  return (
    <group scale={scale}>
      <primitive object={normalized} />
    </group>
  );
}

export default function OptionalArtifactModel({
  artifact,
  useSourceModel = true,
}: {
  artifact: ArtifactData;
  useSourceModel?: boolean;
}) {
  const modelLocation = artifact.modelPath ?? `artifacts/${artifact.model}`;
  const path = encodeURI(`${import.meta.env.BASE_URL}models/${modelLocation}`);
  const [available, setAvailable] = useState(false);
  // Keep the Dancing Girl exhibit honest if its sourced reconstruction cannot load.
  const fallback =
    artifact.id === "dancing-girl" ? null : (
      <ArtifactMesh
        meshType={artifact.meshType}
        color={artifact.color}
        scale={artifact.scale}
      />
    );

  useEffect(() => {
    if (!useSourceModel) return;
    let active = true;
    checkModel(path).then((exists) => {
      if (active) setAvailable(exists);
    });
    return () => {
      active = false;
    };
  }, [path, useSourceModel]);

  if (!useSourceModel || !available) return fallback;
  return (
    <ModelBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <LoadedModel
          path={path}
          scale={artifact.sourceModelScale ?? artifact.scale}
          faceFront={
            artifact.model === "priest_king.glb" ||
            artifact.modelPath?.includes("priest_king_from") === true
          }
        />
      </Suspense>
    </ModelBoundary>
  );
}
