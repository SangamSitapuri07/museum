import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useProgress } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import { ARTIFACTS, GALLERY_NAMES, type ArtifactData } from "../data";
import {
  useGameStore,
  useMuseumStore,
  usePlayerStore,
  useTicketStore,
} from "../store";
import OptionalArtifactModel from "./OptionalArtifactModel";
import MuseumFloorplan from "./MuseumFloorplan";

export function StartScreen({
  onStart,
  onBack,
}: {
  onStart: () => void;
  onBack: () => void;
}) {
  const { active, progress } = useProgress();

  return (
    <motion.div
      className="start-screen"
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="start-screen-grain" aria-hidden="true" />
      <header className="start-topline">
        <button onClick={onBack}>
          <span aria-hidden="true">←</span> BACK TO EXPERIENCES
        </button>
        <span>MOHENJO-DARO <i /> INDUS VALLEY · 2500–1900 BCE</span>
      </header>

      <div className="start-layout">
        <section className="start-content" aria-labelledby="welcome-title">
          <div className="start-seal" aria-hidden="true">H</div>
          <p className="eyebrow start-eyebrow">A RECONSTRUCTED MUSEUM EXPERIENCE</p>
          <h1 id="welcome-title">
            Walk the
            <em>Indus world.</em>
          </h1>
          <p className="start-copy">
            Explore the cities, craft and daily life of the Harappan world in a
            self-guided museum visit. Move at your own pace; every label keeps
            the evidence and the unknowns in view.
          </p>
          <div className="start-visit-tags" aria-label="Visit highlights">
            <span><b>06</b> GALLERIES</span>
            <span><b>{String(ARTIFACTS.length).padStart(2, "0")}</b> EXHIBITS</span>
            <span><b>2D + 3D</b> WAYS TO EXPLORE</span>
          </div>
          <button className="start-button" onClick={onStart}>
            BEGIN YOUR VISIT <span aria-hidden="true">→</span>
          </button>
          <p className="start-switch-note">
            Switch between the 3D walk and shared 2D floorplan at any time.
          </p>

          <div className="start-control-notes start-controls-desktop" aria-label="Keyboard controls">
            <div><kbd>W A S D</kbd><span>MOVE</span></div>
            <i />
            <div><kbd>MOUSE</kbd><span>LOOK</span></div>
            <i />
            <div><kbd>E</kbd><span>INTERACT</span></div>
            <i />
            <div><kbd>V</kbd><span>CAMERA</span></div>
          </div>
          <div className="start-control-notes start-controls-touch" aria-label="Touch controls">
            <div><kbd>PAD</kbd><span>MOVE</span></div>
            <i />
            <div><kbd>DRAG</kbd><span>LOOK</span></div>
            <i />
            <div><kbd>E</kbd><span>INTERACT</span></div>
          </div>

          {active && (
            <div className="start-loading" role="status" aria-live="polite">
              <span className="start-loading-mark" aria-hidden="true" />
              <span className="start-loading-copy">
                <b>Preparing the galleries</b>
                <small>Large models stream in only when you approach them.</small>
              </span>
              <strong>{Math.round(progress)}%</strong>
              <span className="start-loading-track" aria-hidden="true">
                <i style={{ width: `${Math.round(progress)}%` }} />
              </span>
            </div>
          )}
        </section>

        <aside className="start-discovery-card" aria-label="Museum route">
          <div className="start-card-topline">
            <span>YOUR ROUTE THROUGH THE COLLECTION</span>
            <b>01—06</b>
          </div>
          <h2>Six galleries.<br /><em>One shared story.</em></h2>
          <p className="start-card-intro">
            Follow a simple path through objects, streets and ideas—then return
            to any room on the map.
          </p>
          <ol className="start-gallery-list">
            <li><span>01</span><b>Seals &amp; signs</b><i>↗</i></li>
            <li><span>02</span><b>Daily life</b><i>↗</i></li>
            <li><span>03</span><b>Cities &amp; water</b><i>↗</i></li>
            <li><span>04</span><b>Craft &amp; exchange</b><i>↗</i></li>
            <li><span>05</span><b>Archaeology</b><i>↗</i></li>
            <li><span>06</span><b>Art &amp; architecture</b><i>↗</i></li>
          </ol>
          <div className="start-card-footer">
            <span>SELF-GUIDED VISIT</span>
            <span><b>2D MAP</b> <i>↔</i> <b>3D WALK</b></span>
          </div>
        </aside>
      </div>

      <div className="start-coordinate">
        <span>MOHENJO-DARO</span>
        <i />
        <span>SINDH · SOUTH ASIA</span>
      </div>
    </motion.div>
  );
}

export function GameHUD({
  onOpenGallery,
  onToggleCamera,
}: {
  onOpenGallery: () => void;
  onToggleCamera: () => void;
}) {
  const currentRoom = useGameStore((state) => state.currentRoom);
  const cameraMode = usePlayerStore((state) => state.cameraMode);
  const ticketData = useTicketStore((state) => state.ticketData);
  return (
    <>
      <div className="game-hud-top">
        <div className="hud-location">
          <span className="hud-location-icon">⌖</span>
          <div>
            <small>YOU ARE EXPLORING</small>
            <b>{GALLERY_NAMES[currentRoom] || currentRoom}</b>
          </div>
        </div>
        <div className="hud-actions">
          <button className="hud-camera" onClick={onToggleCamera}>
            <span>◉</span>{" "}
            {cameraMode === "tpp" ? "THIRD PERSON" : "FIRST PERSON"}
          </button>
          {ticketData && (
            <div className="hud-ticket">
              <span>H</span> {ticketData.ticketNumber}
            </div>
          )}
          <button className="hud-2d-button" onClick={onOpenGallery}>
            <span>▧</span> 2D MAP <b>↗</b>
          </button>
        </div>
      </div>
      <div className="game-controlbar">
        <span>
          <b>W A S D</b> MOVE
        </span>
        <i />
        <span>
          <b>SHIFT</b> RUN
        </span>
        <i />
        <span>
          <b>E</b> INTERACT
        </span>
        <i />
        <span>
          <b>V</b> VIEW
        </span>
        <i />
        <span>
          <b>M</b> MAP
        </span>
        <i />
        <span>
          <b>ESC</b> PAUSE
        </span>
      </div>
      <div
        className={`game-crosshair ${cameraMode === "fpp" ? "crosshair-visible" : ""}`}
        aria-hidden="true"
      >
        <i />
        <b />
      </div>
    </>
  );
}

export function InteractionPrompt() {
  const nearTicketCounter = useTicketStore((state) => state.nearTicketCounter);
  const hasTicket = useTicketStore((state) => state.hasTicket);
  const nearGate = useMuseumStore((state) => state.nearGate);
  const gateOpen = useMuseumStore((state) => state.gateOpen);
  const nearArtifact = useMuseumStore((state) => state.nearArtifact);
  const ticketModal = useTicketStore(
    (state) => state.showTicketUI || state.showNoTicketPrompt,
  );
  const phase = useGameStore((state) => state.phase);

  let label = "";
  let detail = "";
  let key = "E";
  let icon = "✳";
  if (phase !== "playing" || ticketModal) return null;
  if (nearTicketCounter && !hasTicket) {
    label = "Collect your free visitor pass";
    detail = "VISITOR DESK";
    icon = "H";
  } else if (nearGate && !hasTicket && !gateOpen) {
    label = "Your pass is needed at the entrance";
    detail = "THE VISITOR DESK IS TO YOUR LEFT";
    icon = "↗";
    key = "·";
  } else if (nearGate && hasTicket && !gateOpen) {
    label = "Open the museum gate";
    detail = "WELCOME INSIDE";
    icon = "↗";
  } else if (nearArtifact) {
    label = `Inspect ${nearArtifact.name}`;
    detail = nearArtifact.gallery.replace("-", " ").toUpperCase();
    icon = "◈";
  }
  if (!label) return null;
  return (
    <motion.div
      className="interaction-prompt"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      key={label}
    >
      <span className="interaction-icon">{icon}</span>
      <div className="interaction-copy">
        <small>{detail}</small>
        <b>{label}</b>
      </div>
      {key !== "·" && <span className="interaction-key">{key}</span>}
    </motion.div>
  );
}

export function PauseMenu({
  onResume,
  onOpenGallery,
  onBackToModes,
}: {
  onResume: () => void;
  onOpenGallery: () => void;
  onBackToModes: () => void;
}) {
  const [view, setView] = useState<"main" | "controls" | "about">("main");
  const title =
    view === "main"
      ? "The museum is paused."
      : view === "controls"
        ? "A few things to know."
        : "About this experience.";
  return (
    <motion.div
      className="pause-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="pause-backdrop-mark">H</div>
      <div className="pause-panel">
        <div className="pause-topline">
          <span>HARAPPAN CIVILIZATION MUSEUM</span>
          <span>VISIT IN PROGRESS</span>
        </div>
        <div className="pause-rule" />
        <p className="eyebrow">
          {view === "about"
            ? "MUSEUM NOTES"
            : view === "controls"
              ? "FIELD GUIDE"
              : "TAKE YOUR TIME"}
        </p>
        <h2>{title}</h2>
        <AnimatePresence mode="wait">
          {view === "main" && (
            <motion.div
              className="pause-main-view"
              key="main"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <button className="pause-primary" onClick={onResume}>
                RETURN TO THE MUSEUM <span>→</span>
              </button>
              <button
                className="pause-secondary"
                onClick={() => setView("controls")}
              >
                CONTROLS & ACCESSIBILITY <span>↗</span>
              </button>
              <button
                className="pause-secondary"
                onClick={() => setView("about")}
              >
                ABOUT THE COLLECTION <span>↗</span>
              </button>
              <div className="pause-divider" />
              <button className="pause-secondary" onClick={onOpenGallery}>
                VISIT THE 2D GALLERY <span>↗</span>
              </button>
              <button className="pause-back-link" onClick={onBackToModes}>
                ← EXPERIENCE SELECT
              </button>
            </motion.div>
          )}
          {view === "controls" && (
            <motion.div
              className="pause-text-view"
              key="controls"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="control-guide-row">
                <kbd>W A S D</kbd>
                <span>Move through the museum</span>
              </div>
              <div className="control-guide-row">
                <kbd>SHIFT</kbd>
                <span>Move at a brisker pace</span>
              </div>
              <div className="control-guide-row">
                <kbd>E</kbd>
                <span>Interact with the desk, gate or objects</span>
              </div>
              <div className="control-guide-row">
                <kbd>V</kbd>
                <span>Toggle first- and third-person view</span>
              </div>
              <div className="control-guide-row">
                <kbd>M</kbd>
                <span>Open or close the museum map</span>
              </div>
              <div className="control-guide-row">
                <kbd>ESC</kbd>
                <span>Pause; click the scene to recapture the mouse</span>
              </div>
              <button
                className="pause-back-link"
                onClick={() => setView("main")}
              >
                ← BACK
              </button>
            </motion.div>
          )}
          {view === "about" && (
            <motion.div
              className="pause-text-view about-notice"
              key="about"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="accuracy-notice">
                <span>!</span>
                <div>
                  <b>HISTORICAL ACCURACY NOTICE</b>
                  <p>
                    This experience draws on archaeological evidence and
                    published scholarship. Where interpretations are disputed—or
                    evidence is absent—this is stated explicitly. Reconstructed
                    spaces and procedural models are interpretive, not excavated
                    originals.
                  </p>
                </div>
              </div>
              <p className="about-source-note">
                The Indus script is undeciphered. Common names such as
                “Priest-King” and “Dancing Girl” are modern descriptions, not
                verified identities.
              </p>
              <button
                className="pause-back-link"
                onClick={() => setView("main")}
              >
                ← BACK
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="pause-footer">
          c. 3300–1300 BCE <span>·</span> INDUS VALLEY <span>·</span> SOUTH ASIA
        </div>
      </div>
    </motion.div>
  );
}

export function MuseumMap({ onClose }: { onClose: () => void }) {
  const position = usePlayerStore((state) => state.position);
  const yaw = usePlayerStore((state) => state.yaw);
  const currentRoom = useGameStore((state) => state.currentRoom);
  return (
    <motion.div
      className="map-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="map-panel"
        initial={{ y: 16, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
      >
        <div className="map-heading">
          <div>
            <p className="eyebrow">ORIENTATION · NORTH ↑</p>
            <h2>Museum map</h2>
            <p>Your position is shared with the 2D floorplan.</p>
          </div>
          <button onClick={onClose} aria-label="Close map">
            ×
          </button>
        </div>
        <MuseumFloorplan
          position={[position[0], position[2]]}
          yaw={yaw}
          currentRoom={currentRoom}
        />
        <div className="map-legend">
          <span>
            <i className="map-dot-you" /> YOU ARE HERE
          </span>
          <span>
            <i className="map-dot-artifact" /> EXHIBIT
          </span>
          <span>
            <i className="map-dot-desk" /> VISITOR DESK
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ArtifactPanel({
  artifact,
  onClose,
}: {
  artifact: ArtifactData;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="artifact-panel-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="artifact-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`artifact-title-${artifact.id}`}
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
      >
        <button
          className="artifact-panel-close"
          onClick={onClose}
          aria-label="Close artifact details"
        >
          ×
        </button>
        <div className="artifact-viewer">
          <div className="viewer-hud">
            <span>OBJECT STUDY</span>
            <span>DRAG TO ROTATE · SCROLL TO ZOOM</span>
          </div>
          <Canvas
            camera={{ position: [2.5, 1.8, 3.6], fov: 40 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true }}
          >
            <color attach="background" args={["#1a1712"]} />
            <ambientLight intensity={1.1} />
            <directionalLight
              position={[4, 6, 4]}
              intensity={2.1}
              color="#fff0d2"
            />
            <pointLight
              position={[-3, 2, -2]}
              intensity={1.1}
              color="#d0a45c"
            />
            <mesh
              position={[0, -0.74, 0]}
              receiveShadow
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <circleGeometry args={[2.8, 48]} />
              <meshStandardMaterial color="#2b251d" roughness={0.92} />
            </mesh>
            <group position={[0, -0.64, 0]}>
              <OptionalArtifactModel artifact={artifact} />
            </group>
            <OrbitControls
              enablePan={false}
              minDistance={2.2}
              maxDistance={7}
              target={[0, -0.05, 0]}
              autoRotate={false}
            />
          </Canvas>
          <div className="viewer-floor-caption">
            {artifact.modelCaption ??
              (artifact.modelProvenance
                ? "MEASURED INTERPRETATION · NOT A SCAN"
                : artifact.model === "seal.glb"
                  ? "PROCEDURAL SEAL STUDY · NOT AN ORIGINAL"
                  : "PROCEDURAL DISPLAY MESH · NOT A SCAN")}
          </div>
        </div>
        <div className="artifact-details-scroll">
          <div className="artifact-detail-header">
            <p className="eyebrow">
              {artifact.gallery.replace("-", " ").toUpperCase()} · OBJECT FILE
            </p>
            <h2 id={`artifact-title-${artifact.id}`}>{artifact.name}</h2>
            {artifact.alternateName && (
              <p className="artifact-alternate">{artifact.alternateName}</p>
            )}
          </div>
          <div className="artifact-meta-grid">
            <div>
              <small>PERIOD</small>
              <b>{artifact.period}</b>
            </div>
            <div>
              <small>MATERIAL</small>
              <b>{artifact.material}</b>
            </div>
            {artifact.dimensions && (
              <div>
                <small>DIMENSIONS</small>
                <b>{artifact.dimensions}</b>
              </div>
            )}
            <div>
              <small>FOUND AT</small>
              <b>{artifact.discoveryLocation}</b>
            </div>
            <div>
              <small>COLLECTION</small>
              <b>{artifact.currentLocation}</b>
            </div>
          </div>
          <section className="artifact-info-section">
            <h3>Why this object matters</h3>
            <p>{artifact.significance}</p>
          </section>
          <section className="artifact-info-section artifact-uncertainty">
            <h3>
              <span>!</span> Scholarly uncertainties
            </h3>
            <p>{artifact.uncertainties}</p>
          </section>
          <section className="artifact-source">
            <small>SELECTED READING</small>
            <p>{artifact.archaeologicalRef}</p>
          </section>
          {(artifact.modelProvenance || artifact.modelNote) && (
            <section className="artifact-model-source">
              {artifact.modelProvenance && (
                <>
                  <small>3D MODEL CREDIT · {artifact.modelProvenance.license}</small>
                  <p>{artifact.modelProvenance.note}</p>
                  <p>
                    Model by {artifact.modelProvenance.creator}.{" "}
                    <a
                      href={artifact.modelProvenance.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {artifact.modelProvenance.sourceTitle}
                    </a>
                    {" · "}
                    <a
                      href={artifact.modelProvenance.licenseUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {artifact.modelProvenance.license}
                    </a>
                  </p>
                </>
              )}
              {artifact.modelNote && (
                <p>
                  <b>MODEL NOTE · </b>{artifact.modelNote}
                </p>
              )}
            </section>
          )}
          <div className="artifact-detail-footer">
            <span>
              OBJECT FILE <b>{artifact.id.toUpperCase()}</b>
            </span>
            <button onClick={onClose}>
              RETURN TO GALLERY <span>↗</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
