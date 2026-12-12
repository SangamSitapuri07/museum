import { useEffect, useRef, type PointerEvent } from "react";
import { usePlayerStore, type MovementControl } from "../store";

const directions: {
  control: MovementControl;
  label: string;
  symbol: string;
}[] = [
  { control: "forward", label: "Move forward", symbol: "↑" },
  { control: "left", label: "Move left", symbol: "←" },
  { control: "backward", label: "Move backward", symbol: "↓" },
  { control: "right", label: "Move right", symbol: "→" },
];

function ControlButton({
  control,
  label,
  symbol,
  className = "",
}: {
  control: MovementControl;
  label: string;
  symbol: string;
  className?: string;
}) {
  const pointerId = useRef<number | null>(null);
  const release = () => {
    pointerId.current = null;
    usePlayerStore.getState().setControlInput(control, false);
  };
  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    pointerId.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    usePlayerStore.getState().setControlInput(control, true);
  };
  const onPointerEnd = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointerId.current !== event.pointerId) return;
    release();
  };

  useEffect(() => release, [control]);

  return (
    <button
      type="button"
      className={`touch-control-button ${className}`.trim()}
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onLostPointerCapture={onPointerEnd}
      onContextMenu={(event) => event.preventDefault()}
    >
      {symbol}
    </button>
  );
}

export function MovementPad({ className = "" }: { className?: string }) {
  return (
    <div
      className={`touch-movement-pad ${className}`.trim()}
      role="group"
      aria-label="Movement controls"
    >
      {directions.map((direction) => (
        <ControlButton key={direction.control} {...direction} />
      ))}
      <ControlButton
        control="run"
        label="Run"
        symbol="RUN"
        className="touch-run-button"
      />
    </div>
  );
}

export function InteractButton({ className = "" }: { className?: string }) {
  const requestInteraction = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", {
        code: "KeyE",
        key: "e",
        bubbles: true,
      }),
    );
  };

  return (
    <button
      type="button"
      className={`touch-interact-button ${className}`.trim()}
      aria-label="Interact with a nearby object"
      onClick={requestInteraction}
    >
      <b>E</b>
      <small>INTERACT</small>
    </button>
  );
}

export function TouchLookPad() {
  const pointerId = useRef<number | null>(null);
  const lastPoint = useRef<[number, number] | null>(null);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    pointerId.current = event.pointerId;
    lastPoint.current = [event.clientX, event.clientY];
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerId.current !== event.pointerId || !lastPoint.current) return;
    const [lastX, lastY] = lastPoint.current;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastPoint.current = [event.clientX, event.clientY];
    const { yaw, pitch } = usePlayerStore.getState();
    usePlayerStore.getState().setView(
      yaw - dx * 0.006,
      Math.max(-0.58, Math.min(0.48, pitch - dy * 0.0045)),
    );
  };
  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerId.current !== event.pointerId) return;
    pointerId.current = null;
    lastPoint.current = null;
  };

  return (
    <div
      className="touch-look-pad"
      role="application"
      aria-label="Drag here to look around"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onLostPointerCapture={onPointerEnd}
      onContextMenu={(event) => event.preventDefault()}
    >
      <span>DRAG TO LOOK</span>
      <i aria-hidden="true" />
    </div>
  );
}

export default function TouchControls() {
  useEffect(() => {
    const onBlur = () => usePlayerStore.getState().clearControlInput();
    window.addEventListener("blur", onBlur);
    return () => window.removeEventListener("blur", onBlur);
  }, []);

  return (
    <div
      className="touch-controls"
      role="group"
      aria-label="Touch movement controls"
    >
      <MovementPad />
      <TouchLookPad />
      <InteractButton />
    </div>
  );
}
