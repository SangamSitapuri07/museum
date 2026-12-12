import { lazy, Suspense, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ModeSelectionScreen from "./components/ModeSelectionScreen";

const MuseumGame = lazy(() => import("./components/MuseumGame"));
const Gallery2DApp = lazy(() => import("./components/Gallery2DApp"));

function ExperienceLoading({ label }: { label: string }) {
  return (
    <div className="experience-loading">
      <span className="loading-orbit">H</span>
      <p>PREPARING THE {label}</p>
      <i />
    </div>
  );
}
import { useGameStore, useMuseumStore, useTicketStore } from "./store";

type AppMode = "mode-select" | "3d" | "2d";
type GalleryStartView = "map" | "collection";

export default function App() {
  const [mode, setMode] = useState<AppMode>("mode-select");
  const [galleryStartView, setGalleryStartView] =
    useState<GalleryStartView>("collection");

  const open3D = () => setMode("3d");
  const open2D = () => {
    if (document.pointerLockElement) document.exitPointerLock();
    setGalleryStartView("collection");
    setMode("2d");
  };
  const openSharedMap = () => {
    if (document.pointerLockElement) document.exitPointerLock();
    setGalleryStartView("map");
    setMode("2d");
  };
  const returnToModes = () => {
    if (document.pointerLockElement) document.exitPointerLock();
    useGameStore.getState().setPhase("start");
    useGameStore.getState().setShowMap(false);
    useMuseumStore.getState().inspect(null);
    useTicketStore.getState().setShowTicketUI(false);
    useTicketStore.getState().setShowNoTicketPrompt(false);
    setMode("mode-select");
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {mode === "mode-select" && (
        <motion.main
          key="mode-select"
          className="app-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <ModeSelectionScreen onOpen3D={open3D} onOpen2D={open2D} />
        </motion.main>
      )}
      {mode === "3d" && (
        <motion.main
          key="3d"
          className="app-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Suspense fallback={<ExperienceLoading label="3D MUSEUM" />}>
            <MuseumGame onOpenGallery={openSharedMap} onBackToModes={returnToModes} />
          </Suspense>
        </motion.main>
      )}
      {mode === "2d" && (
        <motion.main
          key="2d"
          className="app-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <Suspense
            fallback={
              <ExperienceLoading
                label={galleryStartView === "map" ? "SHARED MAP" : "DIGITAL GALLERY"}
              />
            }
          >
            <Gallery2DApp
              initialView={galleryStartView}
              onOpen3D={open3D}
              onBackToModes={returnToModes}
            />
          </Suspense>
        </motion.main>
      )}
    </AnimatePresence>
  );
}
