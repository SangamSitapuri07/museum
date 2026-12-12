import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ARTIFACTS, GALLERY_NAMES } from "../data";
import {
  findMapPath,
  isWorldPointWalkable,
  MUSEUM_MAP_AREAS,
  roomAtPosition,
  VISITOR_DESK_POSITION,
  type WorldPoint,
} from "../museumMap";
import {
  useGameStore,
  useMuseumStore,
  usePlayerStore,
  useTicketStore,
  type MovementInput,
  type TicketData,
} from "../store";
import { ArtifactPanel, InteractionPrompt } from "./GameOverlays";
import MuseumFloorplan from "./MuseumFloorplan";
import NoTicketPrompt from "./NoTicketPrompt";
import { InteractButton, MovementPad } from "./TouchControls";
import TicketPurchaseUI from "./TicketPurchaseUI";

interface Props {
  onOpen3D: () => void;
  onOpenCollection: () => void;
  onBackToModes: () => void;
}

const keyControls: Record<string, keyof MovementInput> = {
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

function readPosition(): WorldPoint {
  const [x, , z] = usePlayerStore.getState().position;
  return [x, z];
}

function RoomIcon({ room }: { room: string }) {
  const glyphs: Record<string, string> = {
    exterior: "⌖",
    entrance: "↗",
    atrium: "◉",
    seals: "I",
    "daily-life": "II",
    "city-plan": "III",
    crafts: "IV",
    archaeology: "V",
    "art-architecture": "VI",
  };
  return <span className="shared-room-icon">{glyphs[room] ?? "⌂"}</span>;
}

export default function SharedMap2D({
  onOpen3D,
  onOpenCollection,
  onBackToModes,
}: Props) {
  const position = usePlayerStore((state) => state.position);
  const yaw = usePlayerStore((state) => state.yaw);
  const currentRoom = useGameStore((state) => state.currentRoom);
  const phase = useGameStore((state) => state.phase);
  const inspectedArtifact = useMuseumStore((state) => state.inspectedArtifact);
  const showTicketUI = useTicketStore((state) => state.showTicketUI);
  const showNoTicketPrompt = useTicketStore(
    (state) => state.showNoTicketPrompt,
  );
  const hasTicket = useTicketStore((state) => state.hasTicket);
  const [route, setRoute] = useState<WorldPoint[]>([]);
  const [destination, setDestination] = useState<WorldPoint | null>(null);
  const [notice, setNotice] = useState("");
  const positionRef = useRef<[number, number, number]>([
    position[0],
    position[1],
    position[2],
  ]);
  const routeRef = useRef<WorldPoint[]>([]);
  const noticeTimer = useRef<number | null>(null);
  const lastRoom = useRef(currentRoom);
  const lastCounterNear = useRef(false);
  const lastGateNear = useRef(false);
  const lastArtifactId = useRef<string | null>(null);

  useEffect(() => {
    positionRef.current = [...usePlayerStore.getState().position];
  }, [position]);

  useEffect(() => {
    return () => {
      if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current);
      usePlayerStore.getState().clearControlInput();
      usePlayerStore.getState().setMotion(false, false);
    };
  }, []);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimer.current !== null) window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(""), 3600);
  }, []);

  const setWalkRoute = useCallback(
    (target: WorldPoint) => {
      const store = useGameStore.getState();
      if (store.phase !== "playing") {
        showNotice("Begin your visit before moving around the shared floorplan.");
        return;
      }
      const path = findMapPath(
        readPosition(),
        target,
        useMuseumStore.getState().gateOpen,
      );
      if (!path) {
        routeRef.current = [];
        setRoute([]);
        setDestination(null);
        showNotice(
          useTicketStore.getState().hasTicket
            ? "That route is blocked. Open the main gate first."
            : "The gallery is beyond the main gate. Collect your complimentary visitor pass at the desk.",
        );
        return;
      }
      routeRef.current = path.slice(1);
      setRoute(path.length > 1 ? path : []);
      setDestination(path.length > 1 ? target : null);
      setNotice("");
    },
    [showNotice],
  );

  const interact = useCallback(() => {
    const game = useGameStore.getState();
    const ticket = useTicketStore.getState();
    const museum = useMuseumStore.getState();
    if (
      game.phase !== "playing" ||
      ticket.showTicketUI ||
      ticket.showNoTicketPrompt
    )
      return;

    if (ticket.nearTicketCounter && !ticket.hasTicket) {
      routeRef.current = [];
      setRoute([]);
      setDestination(null);
      ticket.setShowTicketUI(true);
      return;
    }
    if (museum.nearGate && !museum.gateOpen) {
      if (ticket.hasTicket) {
        museum.setGateOpen(true);
        museum.setGateAnimating(true);
      } else {
        ticket.setShowNoTicketPrompt(true);
      }
      return;
    }
    if (museum.nearArtifact) {
      routeRef.current = [];
      setRoute([]);
      setDestination(null);
      museum.inspect(museum.nearArtifact);
      game.setPhase("inspecting");
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Escape") {
        event.preventDefault();
        const game = useGameStore.getState();
        const ticket = useTicketStore.getState();
        if (ticket.showTicketUI) ticket.setShowTicketUI(false);
        else if (ticket.showNoTicketPrompt) ticket.setShowNoTicketPrompt(false);
        else if (game.phase === "inspecting") {
          routeRef.current = [];
          setRoute([]);
          setDestination(null);
          useMuseumStore.getState().inspect(null);
          game.setPhase("playing");
        } else if (game.phase === "playing") {
          usePlayerStore.getState().clearControlInput();
          game.setPhase("paused");
        } else if (game.phase === "paused") game.setPhase("playing");
        return;
      }
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement
      )
        return;
      if (event.code === "KeyE") {
        event.preventDefault();
        interact();
        return;
      }
      const control = keyControls[event.code];
      if (!control || useGameStore.getState().phase !== "playing") return;
      const ticket = useTicketStore.getState();
      if (ticket.showTicketUI || ticket.showNoTicketPrompt) return;
      event.preventDefault();
      usePlayerStore.getState().setControlInput(control, true);
    };
    const onKeyUp = (event: KeyboardEvent) => {
      const control = keyControls[event.code];
      if (control) usePlayerStore.getState().setControlInput(control, false);
    };
    const onBlur = () => usePlayerStore.getState().clearControlInput();
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("blur", onBlur);
      usePlayerStore.getState().clearControlInput();
    };
  }, [interact]);

  useEffect(() => {
    let frame = 0;
    let previousTime = 0;
    let currentYaw = usePlayerStore.getState().yaw;
    let movingLastFrame = false;

    const updateNearState = (x: number, z: number) => {
      const ticket = useTicketStore.getState();
      const museum = useMuseumStore.getState();
      const counterNear =
        Math.hypot(x - VISITOR_DESK_POSITION[0], z - VISITOR_DESK_POSITION[1]) <
        2.7;
      const gateNear = Math.hypot(x, z) < 3.8;
      if (counterNear !== lastCounterNear.current) {
        lastCounterNear.current = counterNear;
        ticket.setNearTicketCounter(counterNear);
      }
      if (gateNear !== lastGateNear.current) {
        lastGateNear.current = gateNear;
        museum.setNearGate(gateNear);
      }
      let nearest: (typeof ARTIFACTS)[number] | null = null;
      let distanceToNearest = 3.4;
      for (const artifact of ARTIFACTS) {
        const distance = Math.hypot(
          x - artifact.position[0],
          z - artifact.position[2],
        );
        if (distance < distanceToNearest) {
          nearest = artifact;
          distanceToNearest = distance;
        }
      }
      const nextArtifactId = nearest?.id ?? null;
      if (nextArtifactId !== lastArtifactId.current) {
        lastArtifactId.current = nextArtifactId;
        museum.setNearArtifact(nearest);
      }
    };

    const animate = (time: number) => {
      const delta = previousTime
        ? Math.min((time - previousTime) / 1000, 0.05)
        : 0;
      previousTime = time;
      const game = useGameStore.getState();
      const ticket = useTicketStore.getState();
      const player = usePlayerStore.getState();
      const movementAllowed =
        game.phase === "playing" &&
        !ticket.showTicketUI &&
        !ticket.showNoTicketPrompt;
      const [x, y, z] = positionRef.current;
      let nextX = x;
      let nextZ = z;
      let dx = 0;
      let dz = 0;
      const input = player.input;

      if (movementAllowed) {
        if (input.forward) dz -= 1;
        if (input.backward) dz += 1;
        if (input.left) dx -= 1;
        if (input.right) dx += 1;
        const hasManualInput = dx !== 0 || dz !== 0;
        if (hasManualInput) {
          if (routeRef.current.length) {
            routeRef.current = [];
            setRoute([]);
            setDestination(null);
          }
          const length = Math.hypot(dx, dz) || 1;
          dx /= length;
          dz /= length;
          const speed = input.run ? 7.2 : 4.3;
          const stepX = dx * speed * delta;
          const stepZ = dz * speed * delta;
          const gateIsOpen = useMuseumStore.getState().gateOpen;
          if (isWorldPointWalkable(nextX + stepX, nextZ, gateIsOpen))
            nextX += stepX;
          if (isWorldPointWalkable(nextX, nextZ + stepZ, gateIsOpen))
            nextZ += stepZ;
        } else if (routeRef.current.length) {
          const waypoint = routeRef.current[0];
          dx = waypoint[0] - x;
          dz = waypoint[1] - z;
          const distance = Math.hypot(dx, dz);
          const step = (input.run ? 7.2 : 4.3) * delta;
          if (distance <= step || distance < 0.04) {
            nextX = waypoint[0];
            nextZ = waypoint[1];
            routeRef.current.shift();
            if (routeRef.current.length === 0) {
              setDestination(null);
              setRoute([]);
            }
          } else if (distance > 0) {
            dx /= distance;
            dz /= distance;
            nextX += dx * step;
            nextZ += dz * step;
          }
        }
      }

      const moved = Math.hypot(nextX - x, nextZ - z) > 0.0005;
      if (moved) {
        positionRef.current = [nextX, y, nextZ];
        player.setPosition(positionRef.current);
        const room = roomAtPosition(nextX, nextZ);
        if (room !== lastRoom.current) {
          lastRoom.current = room;
          game.setCurrentRoom(room);
        }
        if (dx !== 0 || dz !== 0) {
          const nextYaw = Math.atan2(-dx, -dz);
          if (Math.abs(nextYaw - currentYaw) > 0.025) {
            currentYaw = nextYaw;
            player.setView(currentYaw, 0);
          }
        }
      }

      if (moved !== movingLastFrame) {
        movingLastFrame = moved;
        player.setMotion(moved, moved && input.run);
      } else if (moved && input.run !== player.isRunning) {
        player.setMotion(true, input.run);
      }
      updateNearState(nextX, nextZ);
      frame = window.requestAnimationFrame(animate);
    };

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const selectArtifact = (artifact: (typeof ARTIFACTS)[number]) => {
    routeRef.current = [];
    setRoute([]);
    setDestination(null);
    useMuseumStore.getState().inspect(artifact);
    useGameStore.getState().setPhase("inspecting");
  };

  const activeArtifacts = ARTIFACTS.filter(
    (artifact) => artifact.gallery === currentRoom,
  );
  const displayLocation = GALLERY_NAMES[currentRoom] ?? currentRoom;

  const closeTicket = () => useTicketStore.getState().setShowTicketUI(false);
  const issueTicket = (ticket: TicketData) => {
    useTicketStore.getState().setTicketData(ticket);
    useTicketStore.getState().setShowTicketUI(false);
    useTicketStore.getState().setNearTicketCounter(false);
  };
  const closeNoTicket = () =>
    useTicketStore.getState().setShowNoTicketPrompt(false);
  const goToCounter = () => {
    useTicketStore.getState().setShowNoTicketPrompt(false);
    setWalkRoute(VISITOR_DESK_POSITION);
  };
  const closeInspection = () => {
    useMuseumStore.getState().inspect(null);
    useGameStore.getState().setPhase("playing");
  };
  const resumeVisit = () => useGameStore.getState().setPhase("playing");

  return (
    <div className="shared-map-app">
      <header className="shared-map-topbar">
        <button className="shared-map-brand" onClick={onBackToModes}>
          <span className="brand-emblem">H</span>
          <span>
            <b>HARAPPAN MUSEUM</b>
            <small>SHARED VISITOR MAP</small>
          </span>
        </button>
        <div className="shared-map-title">
          <span /> FLOORPLAN · 2D MODE <span />
        </div>
        <nav className="shared-map-actions" aria-label="Experience navigation">
          <button onClick={onOpenCollection}>COLLECTION</button>
          <button onClick={onBackToModes}>EXPERIENCES</button>
          <button className="shared-map-enter-3d" onClick={onOpen3D}>
            ENTER 3D <b>↗</b>
          </button>
        </nav>
      </header>
      <div className="shared-map-layout">
        <main className="shared-map-stage">
          <div className="shared-map-stage-heading">
            <div>
              <p className="eyebrow">ORIENTATION · NORTH ↑</p>
              <h1>One museum, <em>two ways to explore.</em></h1>
              <p>
                This floorplan shares your position and visitor progress with the
                3D museum.
              </p>
            </div>
            <div className="shared-map-status">
              <span className={phase === "playing" ? "status-dot live" : "status-dot"} />
              {phase === "playing" ? "VISIT IN PROGRESS" : "VISIT NOT STARTED"}
            </div>
          </div>
          <div className="shared-map-canvas-wrap">
            <div className="map-north-mark" aria-hidden="true">
              <span>N</span>
              <b>↑</b>
            </div>
            <MuseumFloorplan
              className="shared-map-svg"
              position={[position[0], position[2]]}
              yaw={yaw}
              currentRoom={currentRoom}
              route={route}
              destination={destination}
              onPickPoint={setWalkRoute}
              onSelectRoom={(_room, target) => setWalkRoute(target)}
              onSelectArtifact={selectArtifact}
            />
            <div className="shared-map-scale-note">
              SCHEMATIC FLOORPLAN · ARTIFACTS MARKED IN GOLD
            </div>
            {phase === "playing" &&
              !showTicketUI &&
              !showNoTicketPrompt && (
                <>
                  <MovementPad className="map-touch-pad" />
                  <InteractButton className="map-touch-interact" />
                </>
              )}
          </div>
          <div className="shared-map-instructions">
            <span>CLICK A ROOM TO ROUTE</span>
            <i />
            <span><b>W A S D</b> / ARROWS MOVE</span>
            <i />
            <span><b>SHIFT</b> RUN</span>
            <i />
            <span><b>E</b> INTERACT</span>
          </div>
        </main>
        <aside className="shared-map-sidebar">
          <div className="map-sidebar-current">
            <p className="eyebrow">YOU ARE HERE</p>
            <div className="map-location-heading">
              <RoomIcon room={currentRoom} />
              <div>
                <h2>{displayLocation}</h2>
                <p>GRID X {position[0].toFixed(1)} · Z {position[2].toFixed(1)}</p>
              </div>
            </div>
            <div className="map-ticket-status">
              <span className={hasTicket ? "ticket-status-icon ticket-ready" : "ticket-status-icon"}>
                {hasTicket ? "✓" : "H"}
              </span>
              <div>
                <b>{hasTicket ? "Visitor pass ready" : "Complimentary entry"}</b>
                <small>{hasTicket ? "Your pass is shared with 3D mode" : "Collect a free pass at the outdoor desk"}</small>
              </div>
            </div>
          </div>

          {phase === "start" && (
            <div className="map-start-card">
              <p className="eyebrow">BEGIN WHEN YOU ARE READY</p>
              <h3>Start a shared visit</h3>
              <p>Walk the floorplan here, or continue the same visit in the 3D museum at any time.</p>
              <button onClick={() => useGameStore.getState().setPhase("playing")}>
                BEGIN YOUR VISIT <span>→</span>
              </button>
            </div>
          )}
          {phase === "paused" && (
            <div className="map-start-card">
              <p className="eyebrow">VISIT PAUSED</p>
              <h3>Continue exploring?</h3>
              <button onClick={resumeVisit}>RESUME VISIT <span>→</span></button>
            </div>
          )}

          <div className="map-room-list">
            <div className="map-room-list-heading">
              <div>
                <p className="eyebrow">PLAN YOUR WALK</p>
                <h3>Galleries & spaces</h3>
              </div>
              <span>09</span>
            </div>
            {MUSEUM_MAP_AREAS.map((area) => (
              <button
                type="button"
                key={area.id}
                className={currentRoom === area.id ? "map-room-link is-current" : "map-room-link"}
                aria-label={`Walk to ${GALLERY_NAMES[area.id]}`}
                title={GALLERY_NAMES[area.id]}
                onClick={() => setWalkRoute(area.destination)}
              >
                <span className="map-room-link-icon" aria-hidden="true">{area.symbol}</span>
                <span>{GALLERY_NAMES[area.id]}</span>
                <b aria-hidden="true">↗</b>
              </button>
            ))}
          </div>

          <div className="map-objects-list">
            <div className="map-room-list-heading">
              <div>
                <p className="eyebrow">{activeArtifacts.length ? "IN THIS GALLERY" : "COLLECTION"}</p>
                <h3>{activeArtifacts.length ? "Nearby objects" : "Explore the archive"}</h3>
              </div>
              <span>{String(activeArtifacts.length || ARTIFACTS.length).padStart(2, "0")}</span>
            </div>
            {(activeArtifacts.length ? activeArtifacts : ARTIFACTS.slice(0, 4)).map((artifact) => (
              <button
                type="button"
                className="map-object-link"
                key={artifact.id}
                onClick={() => selectArtifact(artifact)}
              >
                <span>◈</span>
                <span>{artifact.name}</span>
                <b>↗</b>
              </button>
            ))}
          </div>
        </aside>
      </div>

      {notice && (
        <div className="shared-map-notice" role="status">
          <span>✳</span> {notice}
        </div>
      )}
      {phase === "playing" && <InteractionPrompt />}
      <AnimatePresence>
        {showTicketUI && (
          <TicketPurchaseUI key="map-ticket" onClose={closeTicket} onEnter={issueTicket} />
        )}
        {showNoTicketPrompt && (
          <NoTicketPrompt key="map-no-ticket" onClose={closeNoTicket} onCounter={goToCounter} />
        )}
        {phase === "inspecting" && inspectedArtifact && (
          <ArtifactPanel
            key={`map-artifact-${inspectedArtifact.id}`}
            artifact={inspectedArtifact}
            onClose={closeInspection}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
