"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  COMPOUND_BUILDINGS,
  COMPOUND_LEVELS,
  SCENES_360,
  type CompoundLevel,
  type Scene360,
} from "@/config/compoundAssets";

function buildProcedural360DataUrl(): string {
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 800;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const grad = ctx.createLinearGradient(0, 0, 0, 800);
  grad.addColorStop(0, "#090A0C");
  grad.addColorStop(0.46, "#162130");
  grad.addColorStop(0.5, "#C9A96E");
  grad.addColorStop(0.54, "#122436");
  grad.addColorStop(1, "#0B0D10");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1600, 800);
  return canvas.toDataURL("image/jpeg", 0.85);
}

function Panorama360Modal({
  scene,
  onClose,
}: {
  scene: Scene360;
  onClose: () => void;
}) {
  const [yaw, setYaw] = useState(scene.initialYaw ?? 0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const [bgUrl, setBgUrl] = useState(scene.equirectangularUrl);

  useEffect(() => {
    if (!scene.equirectangularUrl || scene.equirectangularUrl === "procedural") {
      setBgUrl(buildProcedural360DataUrl());
    } else {
      setBgUrl(scene.equirectangularUrl);
    }
  }, [scene]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#C9A96E]/35 bg-[#090A0C]">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h3 className="font-serif text-xl text-[#F3EFE6]">{scene.title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#C9A96E]/40 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9A96E]"
          >
            Close
          </button>
        </div>
        <div
          className="relative h-[60vh] w-full cursor-grab select-none overflow-hidden active:cursor-grabbing"
          onPointerDown={(e) => {
            dragging.current = true;
            lastX.current = e.clientX;
          }}
          onPointerMove={(e) => {
            if (!dragging.current) return;
            const dx = e.clientX - lastX.current;
            lastX.current = e.clientX;
            setYaw((prev) => (prev + dx * 0.45) % 1600);
          }}
          onPointerUp={() => {
            dragging.current = false;
          }}
          onPointerLeave={() => {
            dragging.current = false;
          }}
          style={{
            backgroundImage: bgUrl ? `url(${bgUrl})` : undefined,
            backgroundRepeat: "repeat-x",
            backgroundSize: "1600px auto",
            backgroundPosition: `${Math.round(yaw)}px center`,
          }}
        >
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#F3EFE6]/80">
            Drag to look around 360°
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ElevationExplorer() {
  const [buildingTab, setBuildingTab] = useState<"main-residence" | "wellness-pavilion">(
    "main-residence"
  );
  const [activeId, setActiveId] = useState<string>("main-l2");
  const [photoIdx, setPhotoIdx] = useState<number>(0);
  const [dragOffset, setDragOffset] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [preview360, setPreview360] = useState(false);
  const [lightboxLevel, setLightboxLevel] = useState<CompoundLevel | null>(null);
  const [activeScene, setActiveScene] = useState<Scene360 | null>(null);

  const touchStartX = useRef<number>(0);
  const touchStartY = useRef<number>(0);
  const swipeLocked = useRef<"horizontal" | "vertical" | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview360") === "true") setPreview360(true);
  }, []);

  const buildingLevels = useMemo(
    () => COMPOUND_LEVELS.filter((l) => l.buildingId === buildingTab),
    [buildingTab]
  );

  const activeLevelIdx = useMemo(() => {
    const idx = buildingLevels.findIndex((l) => l.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [activeId, buildingLevels]);

  const activeLevel = buildingLevels[activeLevelIdx] || buildingLevels[0];

  const activeGallery = useMemo(
    () =>
      activeLevel.gallery?.length
        ? activeLevel.gallery
        : [{ url: activeLevel.image, caption: activeLevel.title }],
    [activeLevel]
  );

  const safePhotoIdx = Math.min(photoIdx, activeGallery.length - 1);
  const currentPhoto = activeGallery[safePhotoIdx] || activeGallery[0];

  const activeBuilding = useMemo(
    () => COMPOUND_BUILDINGS.find((b) => b.id === activeLevel.buildingId) || COMPOUND_BUILDINGS[0],
    [activeLevel]
  );

  const linkedScene = useMemo(() => {
    if (activeLevel.tour360SceneId) {
      return SCENES_360.find((s) => s.id === activeLevel.tour360SceneId) || null;
    }
    if (preview360) {
      return {
        id: `preview-${activeLevel.id}`,
        title: activeLevel.title,
        buildingId: activeLevel.buildingId,
        levelId: activeLevel.id,
        equirectangularUrl: "procedural",
      } satisfies Scene360;
    }
    return null;
  }, [activeLevel, preview360]);

  const handleBuildingSwitch = (id: "main-residence" | "wellness-pavilion") => {
    setBuildingTab(id);
    const first = COMPOUND_LEVELS.find((l) => l.buildingId === id);
    if (first) setActiveId(first.id);
    setPhotoIdx(0);
  };

  const handleLevelSwitch = (levelId: string) => {
    setActiveId(levelId);
    setPhotoIdx(0);
  };

  // Flick next: advances through current level's images, then flows seamlessly to the next level in the building
  const goNext = useCallback(() => {
    if (safePhotoIdx < activeGallery.length - 1) {
      setPhotoIdx(safePhotoIdx + 1);
    } else {
      const nextLevelIdx = (activeLevelIdx + 1) % buildingLevels.length;
      setActiveId(buildingLevels[nextLevelIdx].id);
      setPhotoIdx(0);
    }
  }, [safePhotoIdx, activeGallery.length, activeLevelIdx, buildingLevels]);

  // Flick previous: steps back through current level's images, then flows seamlessly to previous level's last image
  const goPrev = useCallback(() => {
    if (safePhotoIdx > 0) {
      setPhotoIdx(safePhotoIdx - 1);
    } else {
      const prevLevelIdx = (activeLevelIdx - 1 + buildingLevels.length) % buildingLevels.length;
      const prevLvl = buildingLevels[prevLevelIdx];
      setActiveId(prevLvl.id);
      setPhotoIdx(Math.max(0, (prevLvl.gallery?.length || 1) - 1));
    }
  }, [safePhotoIdx, activeLevelIdx, buildingLevels]);

  const onTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    swipeLocked.current = null;
    setIsDragging(true);
    setDragOffset(0);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;
    if (swipeLocked.current === null) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        swipeLocked.current = "horizontal";
      } else if (Math.abs(dy) > 10) {
        swipeLocked.current = "vertical";
      }
    }
    if (swipeLocked.current === "horizontal") {
      setDragOffset(Math.max(-130, Math.min(130, dx)));
    }
  };

  const onTouchEnd = () => {
    if (swipeLocked.current === "horizontal") {
      if (dragOffset < -42) {
        goNext();
      } else if (dragOffset > 42) {
        goPrev();
      }
    }
    setIsDragging(false);
    setDragOffset(0);
    swipeLocked.current = null;
  };

  return (
    <section id="compound" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Clean Editorial Heading */}
        <div className="mx-auto max-w-2xl text-center space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] aq-accent">
            The Estate
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl aq-ink font-normal leading-tight">
            Two Sculpted Buildings. Six Private Levels.
          </h2>
          <p className="text-sm sm:text-base aq-muted leading-relaxed">
            A 4-level oceanfront Main Residence paired with an acoustically separated 2-level Wellness, Cinema &amp; Guest Pavilion.
          </p>
        </div>

        {/* Simple Two-Building Toggle */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-full border aq-border p-1 aq-elevated">
            <button
              type="button"
              onClick={() => handleBuildingSwitch("main-residence")}
              className={`rounded-full px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] transition ${
                buildingTab === "main-residence"
                  ? "bg-[#C9A96E] text-[#090A0C] font-semibold"
                  : "aq-muted hover:aq-ink"
              }`}
            >
              Main Residence (4 Levels)
            </button>
            <button
              type="button"
              onClick={() => handleBuildingSwitch("wellness-pavilion")}
              className={`rounded-full px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.14em] transition ${
                buildingTab === "wellness-pavilion"
                  ? "bg-[#C9A96E] text-[#090A0C] font-semibold"
                  : "aq-muted hover:aq-ink"
              }`}
            >
              Wellness Pavilion (2 Levels)
            </button>
          </div>
        </div>

        {/* Clean Level Tabs (Mobile-Friendly Horizontal Scroll) */}
        <div className="mt-5 flex gap-2 overflow-x-auto pb-2 justify-start sm:justify-center">
          {buildingLevels.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => handleLevelSwitch(lvl.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs tracking-wide transition ${
                activeLevel.id === lvl.id
                  ? "border-[#C9A96E] bg-[#C9A96E]/18 aq-ink font-medium"
                  : "aq-border aq-muted hover:border-[#C9A96E]/50"
              }`}
            >
              {lvl.shortLabel}
            </button>
          ))}
        </div>

        {/* Interactive Swipeable Multi-Photo Showcase Card */}
        <div className="mt-6 overflow-hidden rounded-3xl border aq-border aq-elevated">
          <div className="grid lg:grid-cols-12">
            {/* Swipeable Image Stage */}
            <div
              className="relative aspect-[4/5] sm:aspect-auto sm:h-[440px] lg:h-full lg:min-h-[480px] lg:col-span-7 overflow-hidden bg-[#141413] select-none touch-pan-y"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              onTouchCancel={onTouchEnd}
            >
              <img
                key={currentPhoto.url}
                src={currentPhoto.url}
                alt={currentPhoto.caption}
                draggable={false}
                className="h-full w-full object-cover will-change-transform"
                style={{
                  transform: `translate3d(${dragOffset}px, 0, 0)`,
                  transition: isDragging ? "none" : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />

              {/* Subtle Bottom Caption Vignette */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

              {/* Top-Right Photo Counter Pill */}
              <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3EFE6] backdrop-blur-md border border-white/15">
                {safePhotoIdx + 1} / {activeGallery.length}
              </div>

              {/* Left / Right Flick Arrows */}
              <button
                type="button"
                aria-label="Previous area photo"
                onClick={goPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-lg text-[#F3EFE6] backdrop-blur-md transition hover:border-[#C9A96E] hover:bg-black/70"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next area photo"
                onClick={goNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/45 text-lg text-[#F3EFE6] backdrop-blur-md transition hover:border-[#C9A96E] hover:bg-black/70"
              >
                ›
              </button>

              {/* Bottom Caption + Swipe Dots */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col gap-3">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#DEC28E]">
                      {activeLevel.shortLabel} · Swipe left or right
                    </p>
                    <p className="font-serif text-lg sm:text-xl text-[#F3EFE6] leading-snug drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                      {currentPhoto.caption}
                    </p>
                  </div>
                </div>

                {/* Clickable Dot Indicators */}
                <div className="flex items-center gap-1.5">
                  {activeGallery.map((item, idx) => (
                    <button
                      key={item.url}
                      type="button"
                      aria-label={`View ${item.caption}`}
                      onClick={() => setPhotoIdx(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === safePhotoIdx
                          ? "w-7 bg-[#DEC28E]"
                          : "w-2 bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right-Side Editorial Details + Mini Thumbnail Strip */}
            <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-center space-y-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] aq-accent">
                {activeBuilding.name} · {activeLevel.elevationLabel}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl aq-ink leading-snug">
                {activeLevel.title}
              </h3>
              <p className="text-sm aq-muted leading-relaxed">{activeLevel.summary}</p>
              <ul className="space-y-2.5 pt-1">
                {activeLevel.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm aq-ink/90">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C9A96E]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Quick-Tap Thumbnail Strip for Every Area on This Level */}
              <div className="pt-2">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] aq-muted mb-2">
                  Areas on this level ({activeGallery.length} photos)
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {activeGallery.map((item, idx) => (
                    <button
                      key={item.url}
                      type="button"
                      onClick={() => setPhotoIdx(idx)}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition ${
                        idx === safePhotoIdx
                          ? "border-[#C9A96E] ring-2 ring-[#C9A96E]/50"
                          : "aq-border opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={item.url}
                        alt={item.caption}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {(activeLevel.floorplanImage || activeLevel.floorplanPdf || linkedScene) && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {activeLevel.floorplanImage && (
                    <button
                      type="button"
                      onClick={() => setLightboxLevel(activeLevel)}
                      className="rounded-full border border-[#C9A96E] px-5 py-2.5 text-xs uppercase tracking-[0.16em] aq-accent"
                    >
                      View Floorplan
                    </button>
                  )}
                  {activeLevel.floorplanPdf && (
                    <a
                      href={activeLevel.floorplanPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border aq-border px-5 py-2.5 text-xs uppercase tracking-[0.16em] aq-ink"
                    >
                      Download PDF
                    </a>
                  )}
                  {linkedScene && (
                    <button
                      type="button"
                      onClick={() => setActiveScene(linkedScene)}
                      className="rounded-full bg-[#C9A96E] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#090A0C]"
                    >
                      Launch 360° Tour
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {lightboxLevel?.floorplanImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-2xl border border-[#C9A96E]/35 bg-[#090A0C] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-serif text-xl text-[#F3EFE6]">{lightboxLevel.shortLabel}</h3>
              <button
                type="button"
                onClick={() => setLightboxLevel(null)}
                className="rounded-full border border-[#C9A96E]/40 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-[#C9A96E]"
              >
                Close
              </button>
            </div>
            <img src={lightboxLevel.floorplanImage} alt={lightboxLevel.title} className="w-full h-auto rounded-lg" />
          </div>
        </div>
      )}

      {activeScene && <Panorama360Modal scene={activeScene} onClose={() => setActiveScene(null)} />}
    </section>
  );
}
