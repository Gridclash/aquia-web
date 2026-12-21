"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  COMPOUND_BUILDINGS,
  COMPOUND_LEVELS,
  SCENES_360,
  type CompoundLevel,
  type Scene360,
} from "@/config/compoundAssets";
import TiltPanImage from "@/components/TiltPanImage";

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
  const [preview360, setPreview360] = useState(false);
  const [lightboxLevel, setLightboxLevel] = useState<CompoundLevel | null>(null);
  const [activeScene, setActiveScene] = useState<Scene360 | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview360") === "true") setPreview360(true);
  }, []);

  const buildingLevels = useMemo(
    () => COMPOUND_LEVELS.filter((l) => l.buildingId === buildingTab),
    [buildingTab]
  );

  const activeLevel = useMemo(
    () => COMPOUND_LEVELS.find((l) => l.id === activeId) || buildingLevels[0],
    [activeId, buildingLevels]
  );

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
  };

  return (
    <section id="compound" className="py-20 md:py-32">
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
        <div className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full border aq-border p-1 aq-elevated">
            <button
              type="button"
              onClick={() => handleBuildingSwitch("main-residence")}
              className={`rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.16em] transition ${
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
              className={`rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.16em] transition ${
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
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2 justify-start sm:justify-center">
          {buildingLevels.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setActiveId(lvl.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs tracking-wide transition ${
                activeLevel.id === lvl.id
                  ? "border-[#C9A96E] bg-[#C9A96E]/15 aq-ink"
                  : "aq-border aq-muted hover:border-[#C9A96E]/50"
              }`}
            >
              {lvl.shortLabel}
            </button>
          ))}
        </div>

        {/* Serene Photographic Showcase Card */}
        <div className="mt-8 overflow-hidden rounded-3xl border aq-border aq-elevated">
          <div className="grid lg:grid-cols-12">
            <TiltPanImage
              src={activeLevel.image}
              alt={activeLevel.title}
              overscan={1.55}
              className="aspect-[4/5] sm:aspect-auto sm:h-96 lg:h-full lg:col-span-7"
              imgClassName="transition duration-700"
            />

            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center space-y-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] aq-accent">
                {activeBuilding.name} · {activeLevel.elevationLabel}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl aq-ink leading-snug">
                {activeLevel.title}
              </h3>
              <p className="text-sm aq-muted leading-relaxed">{activeLevel.summary}</p>
              <ul className="space-y-2.5 pt-2">
                {activeLevel.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm aq-ink/90">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C9A96E]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {(activeLevel.floorplanImage || activeLevel.floorplanPdf || linkedScene) && (
                <div className="flex flex-wrap gap-3 pt-4">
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
