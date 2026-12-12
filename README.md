# Harappan Civilization Museum

A browser-based, dual-mode museum experience about the Harappan (Indus) civilization. The 3D museum and interactive 2D floorplan share visitor position, room, ticket and gate state; the evidence-led digital collection remains available alongside them. Historical notes distinguish material evidence from debated interpretation.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## 3D renderer and Blender workflow

The 3D museum uses **Three.js with React Three Fiber** for physically based materials, WebGL rendering and shadow maps, with **Rapier** for player/world collisions. The scene, visitor desk, hinged gate, pedestals and most artifact stand-ins are generated procedurally. The third-person player is a rigged, animated GLB visitor; it plays bundled idle, walk and run clips instead of the former primitive placeholder. This contemporary visitor is illustrative, not a depiction of an ancient Harappan person or clothing.

The project uses **glTF 2.0 Binary (`.glb`)**, which Blender imports and exports directly. `public/models/characters/multidao_20.glb` is Crowd 20 from the *Scitizia: people* collection: a 1,166-triangle visitor with a shared humanoid rig and ten animation clips. It is CC0 1.0; the exact source revision, courtesy credit and license are recorded in [`public/models/README.md`](public/models/README.md) and `public/models/characters/LICENSE`. `public/models/artifacts/priest_king.glb` is Jeremy Fritzhand’s measured interpretation, based on published photographs and dimensions; it is explicitly **not a scan** and is credited in the object panel under CC BY 4.0. `public/models/artifacts/seal.glb` is a small procedural display study, not an archaeological original. The model’s Draco decoder is served locally from `public/draco/`; see [`public/models/README.md`](public/models/README.md) for source and license details. The source generator for the seal is `scripts/generate-seal-glb.mjs` (`npm run models:seal`).

The interface uses locally bundled **Inter Variable** for UI and **Cormorant Garamond Variable** for display typography, via Fontsource 5.3.1. Both typefaces are licensed under the SIL Open Font License 1.1, load without a remote font request, and include local license copies in [`public/fonts/`](public/fonts/).

To enhance displays with a Blender model, export it as `.glb` and put it in `public/models/artifacts/` using the matching filename:

```text
seal.glb
priest_king.glb
toy_cart.glb
mother_goddess.glb
great_bath.glb
red_torso.glb
pottery.glb
dancing_girl.glb
mohenjo_daro.glb
```

The game checks for an optional file and falls back to a procedural mesh if it is missing or invalid. See [`public/models/README.md`](public/models/README.md) for the Blender checklist.

## Explore

- **3D:** WASD / arrow keys to walk, Shift to run, E to interact, V to toggle first/third person, M for the map, Escape to pause. Click the scene to enable mouse look; touch devices get on-screen movement and look controls. Collect a free visitor ticket at the outdoor desk before opening the gate.
- **Shared 2D map:** reached from the 3D HUD or the collection’s “Shared Map” button. It uses the same floorplan, player coordinates, gallery, ticket and gate state as the 3D museum. Click a room or point to walk there, or use WASD / arrows; hold Shift to run and press E at the desk, gate or an exhibit.
- **Collection:** browse with the left navigation, search, open object records, switch the Art & Architecture sub-tabs and explore the timeline. This archive remains available from the shared map.

## Images and evidence

Collection images use Wikimedia Commons URLs and are loaded in the browser. If a Commons image is unavailable, the card and lightbox show an in-app archive placeholder instead. Image sources/licenses should be checked against their Commons file records when reusing assets elsewhere.

The Indus script remains undeciphered. Names such as “Pashupati,” “Priest-King” and “Dancing Girl” are presented as modern labels, not confirmed ancient identities. The Great Bath’s purpose, the function of figurines, and the basin at Lothal are presented with their scholarly uncertainties rather than as settled fact.
