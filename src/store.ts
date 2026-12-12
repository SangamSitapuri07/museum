import { create } from "zustand";
import type { ArtifactData, GalleryItem } from "./data";

export type GamePhase = "start" | "playing" | "paused" | "inspecting";
export type CameraMode = "tpp" | "fpp";
export type MovementControl = "forward" | "backward" | "left" | "right" | "run";
export type VisitorType =
  | "adult"
  | "student"
  | "child"
  | "senior"
  | "researcher";

export interface TicketData {
  id: string;
  visitorName: string;
  visitorType: VisitorType;
  visitorTypeLabel: string;
  numberOfVisitors: number;
  visitDate: string;
  ticketNumber: string;
  issuedAt: string;
  isFree: true;
}

interface GameState {
  phase: GamePhase;
  pointerLocked: boolean;
  currentRoom: string;
  showMap: boolean;
  setPhase: (phase: GamePhase) => void;
  setPointerLocked: (locked: boolean) => void;
  setCurrentRoom: (room: string) => void;
  setShowMap: (show: boolean) => void;
}

export const useGameStore = create<GameState>((set) => ({
  phase: "start",
  pointerLocked: false,
  currentRoom: "exterior",
  showMap: false,
  setPhase: (phase) => set({ phase }),
  setPointerLocked: (pointerLocked) => set({ pointerLocked }),
  setCurrentRoom: (currentRoom) => set({ currentRoom }),
  setShowMap: (showMap) => set({ showMap }),
}));

export interface MovementInput {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  run: boolean;
}

const emptyMovementInput: MovementInput = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  run: false,
};

interface PlayerState {
  position: [number, number, number];
  cameraMode: CameraMode;
  isRunning: boolean;
  isMoving: boolean;
  yaw: number;
  pitch: number;
  input: MovementInput;
  setPosition: (position: [number, number, number]) => void;
  setCameraMode: (mode: CameraMode) => void;
  setMotion: (moving: boolean, running: boolean) => void;
  setView: (yaw: number, pitch: number) => void;
  setControlInput: (control: keyof MovementInput, pressed: boolean) => void;
  clearControlInput: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  position: [0, 0.9, 14],
  cameraMode: "tpp",
  isRunning: false,
  isMoving: false,
  yaw: 0,
  pitch: 0,
  input: { ...emptyMovementInput },
  setPosition: (position) => set({ position }),
  setCameraMode: (cameraMode) => set({ cameraMode }),
  setMotion: (isMoving, isRunning) => set({ isMoving, isRunning }),
  setView: (yaw, pitch) => set({ yaw, pitch }),
  setControlInput: (control, pressed) =>
    set((state) =>
      state.input[control] === pressed
        ? state
        : { input: { ...state.input, [control]: pressed } },
    ),
  clearControlInput: () => set({ input: { ...emptyMovementInput } }),
}));

interface MuseumState {
  gateOpen: boolean;
  gateAnimating: boolean;
  nearGate: boolean;
  nearArtifact: ArtifactData | null;
  inspectedArtifact: ArtifactData | null;
  setGateOpen: (open: boolean) => void;
  setGateAnimating: (animating: boolean) => void;
  setNearGate: (near: boolean) => void;
  setNearArtifact: (artifact: ArtifactData | null) => void;
  inspect: (artifact: ArtifactData | null) => void;
}

export const useMuseumStore = create<MuseumState>((set) => ({
  gateOpen: false,
  gateAnimating: false,
  nearGate: false,
  nearArtifact: null,
  inspectedArtifact: null,
  setGateOpen: (gateOpen) => set({ gateOpen }),
  setGateAnimating: (gateAnimating) => set({ gateAnimating }),
  setNearGate: (nearGate) => set({ nearGate }),
  setNearArtifact: (nearArtifact) => set({ nearArtifact }),
  inspect: (inspectedArtifact) => set({ inspectedArtifact }),
}));

interface TicketState {
  hasTicket: boolean;
  ticketData: TicketData | null;
  showTicketUI: boolean;
  showNoTicketPrompt: boolean;
  nearTicketCounter: boolean;
  setHasTicket: (value: boolean) => void;
  setTicketData: (data: TicketData | null) => void;
  setShowTicketUI: (show: boolean) => void;
  setShowNoTicketPrompt: (show: boolean) => void;
  setNearTicketCounter: (near: boolean) => void;
}

export const useTicketStore = create<TicketState>((set) => ({
  hasTicket: false,
  ticketData: null,
  showTicketUI: false,
  showNoTicketPrompt: false,
  nearTicketCounter: false,
  setHasTicket: (hasTicket) => set({ hasTicket }),
  setTicketData: (ticketData) =>
    set({ ticketData, hasTicket: ticketData !== null }),
  setShowTicketUI: (showTicketUI) => set({ showTicketUI }),
  setShowNoTicketPrompt: (showNoTicketPrompt) => set({ showNoTicketPrompt }),
  setNearTicketCounter: (nearTicketCounter) => set({ nearTicketCounter }),
}));

interface GalleryState {
  activeSection: "home" | "timeline" | string;
  activeLightbox: GalleryItem | null;
  lightboxIndex: number;
  searchQuery: string;
  artSubSection: string;
  setActiveSection: (section: string) => void;
  openLightbox: (item: GalleryItem, index: number) => void;
  closeLightbox: () => void;
  setLightboxIndex: (index: number) => void;
  setSearchQuery: (query: string) => void;
  setArtSubSection: (section: string) => void;
}

export const useGalleryStore = create<GalleryState>((set) => ({
  activeSection: "home",
  activeLightbox: null,
  lightboxIndex: 0,
  searchQuery: "",
  artSubSection: "sculpture",
  setActiveSection: (activeSection) => set({ activeSection }),
  openLightbox: (activeLightbox, lightboxIndex) =>
    set({ activeLightbox, lightboxIndex }),
  closeLightbox: () => set({ activeLightbox: null }),
  setLightboxIndex: (lightboxIndex) => set({ lightboxIndex }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setArtSubSection: (artSubSection) => set({ artSubSection }),
}));
