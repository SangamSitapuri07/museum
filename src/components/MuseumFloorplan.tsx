import { useRef, type KeyboardEvent, type MouseEvent } from "react";
import { ARTIFACTS, type ArtifactData } from "../data";
import {
  MAIN_GATE_POSITION,
  MAP_HEIGHT,
  MAP_WIDTH,
  MUSEUM_MAP_AREAS,
  mapToWorld,
  worldToMap,
  type MuseumRoomId,
  type WorldPoint,
} from "../museumMap";

interface Props {
  position: WorldPoint;
  yaw?: number;
  currentRoom: string;
  route?: WorldPoint[];
  destination?: WorldPoint | null;
  onPickPoint?: (point: WorldPoint) => void;
  onSelectRoom?: (room: MuseumRoomId, destination: WorldPoint) => void;
  onSelectArtifact?: (artifact: ArtifactData) => void;
  className?: string;
}

export default function MuseumFloorplan({
  position,
  yaw = 0,
  currentRoom,
  route = [],
  destination = null,
  onPickPoint,
  onSelectRoom,
  onSelectArtifact,
  className = "",
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const interactive = Boolean(onPickPoint || onSelectRoom || onSelectArtifact);
  const [playerX, playerY] = worldToMap(position);
  const [destinationX, destinationY] = destination
    ? worldToMap(destination)
    : [0, 0];
  const routePoints = route.map((point) => worldToMap(point).join(",")).join(" ");

  const pickMapPoint = (event: MouseEvent<SVGSVGElement>) => {
    if (!onPickPoint || !svgRef.current) return;
    const transform = svgRef.current.getScreenCTM();
    if (!transform) return;
    const point = svgRef.current.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const local = point.matrixTransform(transform.inverse());
    const [gateX, gateY] = worldToMap(MAIN_GATE_POSITION);
    if (Math.abs(local.x - gateX) <= 18 && Math.abs(local.y - gateY) <= 14) {
      onPickPoint(MAIN_GATE_POSITION);
      return;
    }
    const world = mapToWorld([local.x, local.y]);
    onPickPoint([
      Math.max(-28.5, Math.min(28.5, world[0])),
      Math.max(-108.5, Math.min(18.5, world[1])),
    ]);
  };

  const selectRoom = (
    event: MouseEvent<SVGGElement> | KeyboardEvent<SVGGElement>,
    room: MuseumRoomId,
    destinationPoint: WorldPoint,
  ) => {
    if (!onSelectRoom) return;
    event.stopPropagation();
    onSelectRoom(room, destinationPoint);
  };

  return (
    <svg
      ref={svgRef}
      className={`museum-map-svg ${className}`.trim()}
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      role={interactive ? "application" : "img"}
      aria-label="Top-down map of the Harappan museum. Rooms are shown north to south from Art and Architecture to the entrance and museum grounds."
      onClick={pickMapPoint}
    >
      <defs>
        <pattern
          id="museum-map-grid"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M10 0H0V10"
            fill="none"
            stroke="#d2b56e"
            strokeOpacity=".06"
            strokeWidth=".5"
          />
        </pattern>
      </defs>
      <rect
        className="map-ground"
        width={MAP_WIDTH}
        height={MAP_HEIGHT}
        rx="8"
        fill="url(#museum-map-grid)"
      />
      <path
        d="M210 310v-33m-36-61v-9m72 9v-9m-35-42v-4m-80 3v-4m160 4v-4m-78-43v-3m-55-4v-3m110 3v-3m-55-42v-2"
        className="map-route"
      />
      {route.length > 1 && (
        <polyline points={routePoints} className="map-route map-route-active" />
      )}
      {destination && (
        <g
          className="map-destination"
          transform={`translate(${destinationX} ${destinationY})`}
          aria-label="Walking destination"
        >
          <circle r="8" />
          <circle r="2.5" />
        </g>
      )}
      {MUSEUM_MAP_AREAS.map((area) => {
        const active = currentRoom === area.id;
        const canSelect = Boolean(onSelectRoom);
        return (
          <g
            key={area.id}
            className={canSelect ? "map-area-group map-area-selectable" : "map-area-group"}
            role={canSelect ? "button" : undefined}
            tabIndex={canSelect ? 0 : undefined}
            aria-label={canSelect ? `Walk to ${area.label}` : undefined}
            onClick={(event) => selectRoom(event, area.id, area.destination)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                selectRoom(event, area.id, area.destination);
              }
            }}
          >
            <rect
              x={area.x}
              y={area.y}
              width={area.w}
              height={area.h}
              rx="3"
              className={active ? "map-area map-active" : "map-area"}
            />
            <text
              x={area.id === "exterior" ? area.x + area.w * 0.72 : area.x + area.w / 2}
              y={area.y + area.h / 2 + 4}
              textAnchor="middle"
              className="map-area-label"
            >
              {area.label}
            </text>
          </g>
        );
      })}
      <rect x="194" y="307" width="32" height="6" rx="2" className="map-gate" />
      <text x="210" y="319" className="map-gate-label" textAnchor="middle">
        MAIN GATE
      </text>
      <g className="map-ticket" transform="translate(166 325)">
        <circle r="8" />
        <text y="3" textAnchor="middle">
          H
        </text>
      </g>
      <text x="166" y="357" className="map-ticket-label" textAnchor="middle">
        VISITOR DESK
      </text>
      {ARTIFACTS.map((artifact) => {
        const [x, y] = worldToMap([artifact.position[0], artifact.position[2]]);
        const canSelect = Boolean(onSelectArtifact);
        return (
          <g
            key={artifact.id}
            className={canSelect ? "map-artifact map-artifact-selectable" : "map-artifact"}
            transform={`translate(${x} ${y})`}
            role={canSelect ? "button" : undefined}
            tabIndex={canSelect ? 0 : undefined}
            aria-label={canSelect ? `Inspect ${artifact.name}` : undefined}
            onClick={(event) => {
              if (!onSelectArtifact) return;
              event.stopPropagation();
              onSelectArtifact(artifact);
            }}
            onKeyDown={(event) => {
              if (
                onSelectArtifact &&
                (event.key === "Enter" || event.key === " ")
              ) {
                event.preventDefault();
                event.stopPropagation();
                onSelectArtifact(artifact);
              }
            }}
          >
            <title>{artifact.name}</title>
            <circle r="3.2" className="map-artifact-halo" />
            <circle r="1.65" className="map-artifact-dot" />
          </g>
        );
      })}
      <g
        className="map-player-marker"
        transform={`translate(${Math.max(34, Math.min(386, playerX))} ${Math.max(30, Math.min(365, playerY))})`}
        aria-label="You are here"
      >
        <circle r="10" className="map-player-halo" />
        <circle r="5" className="map-player" />
        <path
          d="M0 -8 L3.2 1.6 L0 0.1 L-3.2 1.6 Z"
          className="map-player-direction"
          transform={`rotate(${-yaw * (180 / Math.PI)})`}
        />
      </g>
      {!interactive && <title>Shared museum floorplan</title>}
    </svg>
  );
}
