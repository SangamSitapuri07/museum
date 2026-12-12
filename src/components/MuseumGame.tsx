import { Suspense, useCallback, useEffect, useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { AnimatePresence } from "framer-motion";
import {
  useGameStore,
  useMuseumStore,
  usePlayerStore,
  useTicketStore,
  type TicketData,
} from "../store";
import MuseumWorld from "./MuseumWorld";
import PlayerController from "./PlayerController";
import TicketPurchaseUI from "./TicketPurchaseUI";
import NoTicketPrompt from "./NoTicketPrompt";
import TouchControls from "./TouchControls";
import {
  ArtifactPanel,
  GameHUD,
  InteractionPrompt,
  MuseumMap,
  PauseMenu,
  StartScreen,
} from "./GameOverlays";

interface Props {
  onOpenGallery: () => void;
  onBackToModes: () => void;
}

export default function MuseumGame({ onOpenGallery, onBackToModes }: Props) {
  const canvasElement = useRef<HTMLCanvasElement | null>(null);
  const phase = useGameStore((state) => state.phase);
  const pointerLocked = useGameStore((state) => state.pointerLocked);
  const showMap = useGameStore((state) => state.showMap);
  const showTicketUI = useTicketStore((state) => state.showTicketUI);
  const showNoTicketPrompt = useTicketStore(
    (state) => state.showNoTicketPrompt,
  );
  const inspectedArtifact = useMuseumStore((state) => state.inspectedArtifact);
  const gateOpen = useMuseumStore((state) => state.gateOpen);
  const ticketData = useTicketStore((state) => state.ticketData);
  const setShowTicketUI = useTicketStore((state) => state.setShowTicketUI);
  const setShowNoTicketPrompt = useTicketStore(
    (state) => state.setShowNoTicketPrompt,
  );
  const lowPowerDevice = useMemo(() => {
    const cores = navigator.hardwareConcurrency || 8;
    const memory = (navigator as Navigator & { deviceMemory?: number })
      .deviceMemory;
    return cores <= 4 || (typeof memory === "number" && memory <= 4);
  }, []);

  const requestLock = useCallback(() => {
    if (document.pointerLockElement || !canvasElement.current) return;
    try {
      canvasElement.current.requestPointerLock();
    } catch {
      /* Mouse look remains optional in browsers without pointer lock. */
    }
  }, []);
  const releaseLock = useCallback(() => {
    if (document.pointerLockElement) document.exitPointerLock();
  }, []);

  useEffect(() => {
    const onLockChange = () =>
      useGameStore
        .getState()
        .setPointerLocked(document.pointerLockElement !== null);
    document.addEventListener("pointerlockchange", onLockChange);
    return () =>
      document.removeEventListener("pointerlockchange", onLockChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.repeat ||
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      )
        return;
      const game = useGameStore.getState();
      const ticket = useTicketStore.getState();
      const museum = useMuseumStore.getState();
      if (event.code === "Escape") {
        event.preventDefault();
        if (ticket.showTicketUI || ticket.showNoTicketPrompt || game.showMap) {
          ticket.setShowTicketUI(false);
          ticket.setShowNoTicketPrompt(false);
          game.setShowMap(false);
          if (game.phase === "playing") releaseLock();
          return;
        }
        if (game.phase === "playing") {
          game.setPhase("paused");
          releaseLock();
        } else if (game.phase === "paused") {
          game.setPhase("playing");
          requestLock();
        } else if (game.phase === "inspecting") {
          museum.inspect(null);
          game.setPhase("playing");
          requestLock();
        }
        return;
      }
      if (
        game.phase !== "playing" ||
        ticket.showTicketUI ||
        ticket.showNoTicketPrompt ||
        game.showMap
      )
        return;
      if (event.code === "KeyV") {
        const player = usePlayerStore.getState();
        player.setCameraMode(player.cameraMode === "tpp" ? "fpp" : "tpp");
      }
      if (event.code === "KeyM") {
        game.setShowMap(true);
        releaseLock();
      }
      if (event.code === "KeyE") {
        event.preventDefault();
        if (ticket.nearTicketCounter && !ticket.hasTicket) {
          ticket.setShowTicketUI(true);
          releaseLock();
          return;
        }
        if (museum.nearGate && !museum.gateOpen) {
          if (ticket.hasTicket) {
            museum.setGateOpen(true);
            museum.setGateAnimating(true);
          } else {
            ticket.setShowNoTicketPrompt(true);
            releaseLock();
          }
          return;
        }
        if (museum.nearArtifact) {
          museum.inspect(museum.nearArtifact);
          game.setPhase("inspecting");
          releaseLock();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [releaseLock, requestLock]);

  const beginVisit = () => {
    useGameStore.getState().setPhase("playing");
    requestLock();
  };
  const closeTicket = () => {
    setShowTicketUI(false);
    requestLock();
  };
  const enterMuseum = (ticket: TicketData) => {
    useTicketStore.getState().setTicketData(ticket);
    setShowTicketUI(false);
    useTicketStore.getState().setNearTicketCounter(false);
    requestLock();
  };
  const closeNoTicket = () => {
    setShowNoTicketPrompt(false);
    requestLock();
  };
  const goToCounter = () => {
    const [x, , z] = usePlayerStore.getState().position;
    const dx = -8 - x;
    const dz = 6 - z;
    const targetYaw = Math.atan2(-dx, -dz);
    usePlayerStore.getState().setView(targetYaw, 0);
    setShowNoTicketPrompt(false);
    requestLock();
  };
  const closeInspection = () => {
    useMuseumStore.getState().inspect(null);
    useGameStore.getState().setPhase("playing");
    requestLock();
  };
  const closeMap = () => {
    useGameStore.getState().setShowMap(false);
    requestLock();
  };
  const toggleCamera = () => {
    const player = usePlayerStore.getState();
    player.setCameraMode(player.cameraMode === "tpp" ? "fpp" : "tpp");
  };
  const goGallery = () => {
    releaseLock();
    useGameStore.getState().setPhase("playing");
    onOpenGallery();
  };
  const goModes = () => {
    releaseLock();
    onBackToModes();
  };
  const onSceneClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (
      event.target === canvasElement.current &&
      useGameStore.getState().phase === "playing" &&
      !useTicketStore.getState().showTicketUI &&
      !useTicketStore.getState().showNoTicketPrompt &&
      !useGameStore.getState().showMap
    )
      requestLock();
  };

  return (
    <div className="museum-game-shell" onClick={onSceneClick}>
      <Canvas
        className="museum-canvas"
        dpr={[1, lowPowerDevice ? 1.15 : 1.6]}
        camera={{ position: [0, 3.8, 20], fov: 58, near: 0.1, far: 190 }}
        shadows={!lowPowerDevice}
        gl={{
          antialias: !lowPowerDevice,
          alpha: false,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          canvasElement.current = gl.domElement;
        }}
      >
        <Physics gravity={[0, -9.81, 0]} timeStep="vary" colliders={false}>
          <MuseumWorld />
          <Suspense fallback={null}>
            <PlayerController />
          </Suspense>
        </Physics>
      </Canvas>
      {phase === "playing" && (
        <>
          <GameHUD onOpenGallery={goGallery} onToggleCamera={toggleCamera} />
          <InteractionPrompt />
        </>
      )}
      {phase === "playing" &&
        !showMap &&
        !showTicketUI &&
        !showNoTicketPrompt && <TouchControls />}
      <AnimatePresence>
        {phase === "start" && (
          <StartScreen key="start" onStart={beginVisit} onBack={goModes} />
        )}
        {phase === "paused" && (
          <PauseMenu
            key="pause"
            onResume={() => {
              useGameStore.getState().setPhase("playing");
              requestLock();
            }}
            onOpenGallery={goGallery}
            onBackToModes={goModes}
          />
        )}
        {showTicketUI && (
          <TicketPurchaseUI
            key="ticket"
            onClose={closeTicket}
            onEnter={enterMuseum}
          />
        )}
        {showNoTicketPrompt && (
          <NoTicketPrompt
            key="no-ticket"
            onClose={closeNoTicket}
            onCounter={goToCounter}
          />
        )}
        {showMap && <MuseumMap key="map" onClose={closeMap} />}
        {phase === "inspecting" && inspectedArtifact && (
          <ArtifactPanel
            key={`artifact-${inspectedArtifact.id}`}
            artifact={inspectedArtifact}
            onClose={closeInspection}
          />
        )}
      </AnimatePresence>
      <div className="game-canvas-corner">WEBGL · REAL-TIME RECONSTRUCTION</div>
      {phase === "playing" &&
        !pointerLocked &&
        !showTicketUI &&
        !showNoTicketPrompt &&
        !showMap && (
          <button className="mouse-look-tip" onClick={requestLock}>
            CLICK THE SCENE TO ENABLE MOUSE LOOK <span>↗</span>
          </button>
        )}
      {gateOpen && (
        <div className="gate-open-toast" aria-live="polite">
          GATE OPEN · WELCOME TO THE MUSEUM
        </div>
      )}
      {ticketData && (
        <span className="sr-only">
          Visitor pass {ticketData.ticketNumber} is active.
        </span>
      )}
    </div>
  );
}
