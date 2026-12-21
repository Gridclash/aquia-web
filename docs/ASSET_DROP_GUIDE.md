# AQUIA.AI — Phase 2 Asset Drop Guide (Floorplans & 360° Walkarounds)

This guide explains how to drop final architectural floorplans and 360° equirectangular camera walkarounds into `aquia-web` so the live UI automatically unlocks **"Inspect Architectural Floorplan"** and **"Launch 360° Walkaround"** buttons with **zero code refactoring**.

---

## 1. Exact Target Directories & Recommended Formats

| Asset Type | Target Directory | Recommended Format & Resolution |
|---|---|---|
| **Architectural Floorplan Images** | `aquia-web/public/floorplans/` | `SVG` (preferred) or `WebP` (`2400px` wide, transparent or light-paper background, `<400 KB`) |
| **Architectural Floorplan CAD PDFs** | `aquia-web/public/floorplans/` | `PDF` (vector export, `<3 MB`) |
| **360° Equirectangular Panoramas** | `aquia-web/public/360/` | `WebP` or `JPG` (`4096×2048` standard web or `8192×4096` retina, 2:1 aspect ratio, `<2.5 MB` per scene) |

---

## 2. How to Enable Floorplan & 360° Controls in `src/config/compoundAssets.ts`

Open `aquia-web/src/config/compoundAssets.ts`:

### A. Unlocking a Level's Floorplan Lightbox & PDF Download
Add `floorplanImage` and/or `floorplanPdf` to any level in `COMPOUND_LEVELS`:

```ts
{
  id: "main-l2",
  buildingId: "main-residence",
  levelNumber: 2,
  shortLabel: "L2 · Infinity Pool & Great Room",
  // ...existing fields...
  floorplanImage: "/floorplans/main-residence-l2.webp",
  floorplanPdf: "/floorplans/main-residence-l2.pdf",
  tour360SceneId: "infinity-pool-deck",
}
```

### B. Unlocking a 360° Walkaround Scene
Add matching entries to `SCENES_360` in `aquia-web/src/config/compoundAssets.ts`:

```ts
export const SCENES_360: Scene360[] = [
  {
    id: "infinity-pool-deck",
    title: "Level 2 — Heated Oceanfront Infinity Pool & Gazebo",
    buildingId: "main-residence",
    levelId: "main-l2",
    equirectangularUrl: "/360/infinity-pool-deck-4k.webp",
    initialYaw: 180,
  },
];
```

### C. Testing the 360° Engine Before Assets Arrive
Append `?preview360=true` to the homepage URL (`https://aquia.ai/?preview360=true`) to render a procedural architectural equirectangular test grid and verify drag/pan/zoom physics in the modal viewer.

---

## 3. Rebuild & Deploy

```bash
cd /home/ubuntu/repos/guesty-aquia/aquia-web
npm run build
```

All buttons automatically appear only on levels whose `floorplanImage`, `floorplanPdf`, or `tour360SceneId` fields are populated.
