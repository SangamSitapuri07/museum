import { Suspense, useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useAnimations, useGLTF } from "@react-three/drei";
import { Box3, Vector3 } from "three";
import { DRIVE_MODEL_ASSETS, formatModelSize, type DriveModelAsset } from "../modelCatalog";

interface Props {
  onBack: () => void;
  onOpen3D: () => void;
  onBackToModes: () => void;
}

function PreviewObject({ asset }: { asset: DriveModelAsset }) {
  const path = encodeURI(
    `${import.meta.env.BASE_URL}models/drive/${asset.file}`,
  );
  const { scene, animations } = useGLTF(path);
  const normalized = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if ("isMesh" in child && child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    const bounds = new Box3().setFromObject(clone);
    const size = bounds.getSize(new Vector3());
    const largest = Math.max(size.x, size.y, size.z, 0.001);
    const center = bounds.getCenter(new Vector3());
    const scale = 2.7 / largest;
    clone.scale.setScalar(scale);
    clone.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
    return clone;
  }, [scene]);
  const { actions } = useAnimations(animations, normalized);

  useEffect(() => {
    Object.values(actions).find((action) => action)?.reset().play();
    return () => {
      Object.values(actions).forEach((action) => action?.stop());
    };
  }, [actions]);

  return <primitive object={normalized} />;
}

function ModelPreview({ asset }: { asset: DriveModelAsset }) {
  const path = encodeURI(`${import.meta.env.BASE_URL}models/drive/${asset.file}`);

  useEffect(() => () => useGLTF.clear(path), [path]);

  return (
    <Canvas
      key={asset.id}
      camera={{ position: [3.4, 2.6, 4.1], fov: 39, near: 0.05, far: 100 }}
      dpr={[1, 1.45]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#181611"]} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 7, 5]} intensity={2.1} color="#fff0d2" />
      <pointLight position={[-4, 2.5, -3]} intensity={0.9} color="#c69a4f" />
      <mesh position={[0, -0.025, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[2.35, 64]} />
        <meshStandardMaterial color="#29241c" roughness={0.93} />
      </mesh>
      <Suspense fallback={null}>
        <PreviewObject asset={asset} />
      </Suspense>
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={1.4}
        maxDistance={8}
        target={[0, 0.88, 0]}
        autoRotate={false}
        enableDamping
      />
    </Canvas>
  );
}

function ModelStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="model-library-stat">
      <small>{label}</small>
      <b>{value}</b>
    </div>
  );
}

export default function DriveModelLibrary({
  onBack,
  onOpen3D,
  onBackToModes,
}: Props) {
  const [selectedId, setSelectedId] = useState("grand-hall");
  const selected =
    DRIVE_MODEL_ASSETS.find((asset) => asset.id === selectedId) ??
    DRIVE_MODEL_ASSETS[0];
  const localCount = DRIVE_MODEL_ASSETS.filter((asset) => asset.included).length;
  const totalBytes = DRIVE_MODEL_ASSETS.filter((asset) => asset.included).reduce(
    (sum, asset) => sum + asset.sizeBytes,
    0,
  );
  const selectedPath = encodeURI(
    `${import.meta.env.BASE_URL}models/drive/${selected.file}`,
  );

  return (
    <div className="gallery-app model-library-app">
      <header className="gallery-topbar model-library-topbar">
        <button
          className="gallery-brand"
          onClick={onBackToModes}
          aria-label="Back to experience selection"
        >
          <span className="brand-emblem">H</span>
          <span>
            <b>HARAPPAN</b>
            <small>CIVILIZATION MUSEUM</small>
          </span>
        </button>
        <div className="gallery-topbar-center">
          <span className="topbar-line" /> 3D MODEL ARCHIVE{" "}
          <span className="topbar-line" />
        </div>
        <div className="gallery-topbar-actions model-library-actions">
          <button className="model-library-back" onClick={onBack}>
            ← COLLECTION
          </button>
          <button className="switch-3d" onClick={onOpen3D}>
            <span className="switch-orbit">◌</span> ENTER 3D <b>↗</b>
          </button>
        </div>
      </header>

      <main className="model-library-main">
        <div className="model-library-intro">
          <p className="eyebrow">LOCAL GLB FILES · INTERACTIVE PREVIEW</p>
          <h1>
            The model <em>archive.</em>
          </h1>
          <p>
            Browse and orbit the Drive models included with this project. Only
            the selected model loads, so the high-detail files do not slow the
            museum visit until you open them.
          </p>
          <div className="model-library-stats">
            <ModelStat label="IN THIS REPOSITORY" value={`${localCount} GLB FILES`} />
            <i />
            <ModelStat label="DRIVE INVENTORY" value={`${DRIVE_MODEL_ASSETS.length} FILES`} />
            <i />
            <ModelStat label="BUNDLED SIZE" value={formatModelSize(totalBytes)} />
          </div>
        </div>

        <div className="model-library-layout">
          <section className="model-library-detail" aria-label="Selected 3D model">
            <div className="model-preview-shell">
              <div className="model-preview-toolbar">
                <span>OBJECT STUDY · DRAG TO ORBIT · SCROLL TO ZOOM</span>
                {selected.included && <span>{formatModelSize(selected.sizeBytes)}</span>}
              </div>
              {selected.included ? (
                <div className="model-preview-canvas">
                  <ModelPreview key={selected.id} asset={selected} />
                </div>
              ) : (
                <div className="model-pending-preview">
                  <span>◇</span>
                  <p>THIS DRIVE FILE IS NOT BUNDLED</p>
                  <small>{formatModelSize(selected.sizeBytes)} · NEEDS A SMALLER EXPORT</small>
                </div>
              )}
              <div className="model-preview-caption">
                <span>{selected.category.toUpperCase()}</span>
                <i>·</i>
                <span>{selected.included ? "LOCAL GLB" : "AWAITING OPTIMIZED COPY"}</span>
              </div>
            </div>

            <div className="model-record">
              <div className="model-record-title">
                <div>
                  <p className="eyebrow">DRIVE MODEL · {selected.id.toUpperCase()}</p>
                  <h2>{selected.title}</h2>
                </div>
                {selected.included && (
                  <a className="model-download-link" href={selectedPath} download={selected.file}>
                    DOWNLOAD GLB <span>↓</span>
                  </a>
                )}
              </div>
              <dl className="model-record-facts">
                <div>
                  <dt>FILE</dt>
                  <dd>{selected.file}</dd>
                </div>
                <div>
                  <dt>SIZE</dt>
                  <dd>{formatModelSize(selected.sizeBytes)}</dd>
                </div>
                <div>
                  <dt>CREATOR</dt>
                  <dd>{selected.creator}</dd>
                </div>
                <div>
                  <dt>LICENSE</dt>
                  <dd>
                    {selected.licenseUrl ? (
                      <a href={selected.licenseUrl} target="_blank" rel="noreferrer">
                        {selected.license}
                      </a>
                    ) : (
                      selected.license
                    )}
                  </dd>
                </div>
              </dl>
              <p className="model-record-note">{selected.note}</p>
              {selected.duplicateOf && (
                <p className="model-duplicate-note">
                  Exact duplicate of <code>{selected.duplicateOf}</code>.
                </p>
              )}
              {selected.sourceUrl && (
                <a
                  className="model-source-link"
                  href={selected.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  OPEN ORIGINAL MODEL RECORD ↗
                </a>
              )}
            </div>
          </section>

          <aside className="model-library-list" aria-label="Drive GLB inventory">
            <div className="model-list-heading">
              <div>
                <p className="eyebrow">ALL DRIVE FILES</p>
                <h2>Choose a model</h2>
              </div>
              <span>{DRIVE_MODEL_ASSETS.length.toString().padStart(2, "0")}</span>
            </div>
            <div className="model-list-items">
              {DRIVE_MODEL_ASSETS.map((asset, index) => (
                <button
                  key={asset.id}
                  className={`model-list-item ${selectedId === asset.id ? "active" : ""} ${!asset.included ? "pending" : ""}`}
                  onClick={() => setSelectedId(asset.id)}
                  aria-pressed={selectedId === asset.id}
                >
                  <span className="model-list-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="model-list-copy">
                    <b>{asset.title}</b>
                    <small>{asset.category} · {formatModelSize(asset.sizeBytes)}</small>
                  </span>
                  <span className="model-list-status" aria-label={asset.included ? "Bundled" : "Not bundled"}>
                    {asset.included ? "✓" : "!"}
                  </span>
                </button>
              ))}
            </div>
          </aside>
        </div>

        <section className="model-missing-panel" aria-labelledby="missing-model-heading">
          <div>
            <p className="eyebrow">REMAINING EXHIBIT FILES</p>
            <h2 id="missing-model-heading">A couple of models still need a source.</h2>
            <p>
              The project keeps a procedural display model wherever no suitable
              GLB is available. These are the open items from the exhibit list.
            </p>
          </div>
          <div className="model-missing-list">
            <article>
              <span>01</span>
              <div>
                <h3>Dancing Girl · <code>dancing_girl.glb</code></h3>
                <p>
                  A history-specific candidate is described as an Indus Valley
                  figurine from Mohenjo-daro, but the creator does not identify it
                  as the famous Dancing Girl. The page reports CC BY 4.0; its
                  viewer was too heavy to verify here, so check the page for a
                  download option and inspect the file before using that label.
                </p>
                <a
                  href="https://sketchfab.com/3d-models/indus-valley-civilization-sculpture-mohenjodaro-8ecb3c4f72274cb7b7c96b2b2fb88001"
                  target="_blank"
                  rel="noreferrer"
                >
                  CHECK MOHENJO-DARO FIGURINE CANDIDATE · CC BY 4.0 ↗
                </a>
                <p>
                  Another downloadable page is titled “Dancing Girl,” but it
                  does not establish that the model depicts the Harappan bronze.
                </p>
                <a
                  href="https://sketchfab.com/3d-models/dancing-girl-735d6e8ce4944aa89a394d749d5ab6dd"
                  target="_blank"
                  rel="noreferrer"
                >
                  CHECK PLANETREY “DANCING GIRL” · CC BY 4.0 ↗
                </a>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Cubical chert weights · no dedicated Drive GLB</h3>
                <p>
                  The existing exhibit uses a small procedural set of cubes;
                  there was no matching 3D file in the Drive inventory. The
                  reference page has archaeological photos, not a downloadable
                  3D model.
                </p>
                <a
                  href="https://www.harappa.com/slide/weights-harappa"
                  target="_blank"
                  rel="noreferrer"
                >
                  VIEW HARAPPA WEIGHT REFERENCE ↗
                </a>
              </div>
            </article>
          </div>
        </section>

        <p className="model-rights-footnote">
          Asset note: source credits and available license metadata are shown
          above. A missing license in a GLB is not a public-domain grant; confirm
          rights before redistributing files whose source or terms are unknown.
        </p>
      </main>
    </div>
  );
}
