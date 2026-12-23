"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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

type FlatSlide = {
  slideKey: string;
  level: CompoundLevel;
  photoIdxInLevel: number;
  totalInLevel: number;
  url: string;
  caption: string;
};

export default function ElevationExplorer() {
  const [buildingTab, setBuildingTab] = useState<"main-residence" | "wellness-pavilion">(
    "main-residence"
  );
  const [preview360, setPreview360] = useState(false);
  const [lightboxLevel, setLightboxLevel] = useState<CompoundLevel | null>(null);
  const [activeScene, setActiveScene] = useState<Scene360 | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const levelTabsRef = useRef<HTMLDivElement | null>(null);
  const programmaticTimerRef = useRef<number | null>(null);
  const isProgrammaticRef = useRef(false);

  const buildingLevels = useMemo(
    () => COMPOUND_LEVELS.filter((l) => l.buildingId === buildingTab),
    [buildingTab]
  );

  // Flatten all levels & photos in the active building into one continuous native swipe track
  const flatSlides = useMemo<FlatSlide[]>(() => {
    const out: FlatSlide[] = [];
    for (const lvl of buildingLevels) {
      const gal = lvl.gallery?.length
        ? lvl.gallery
        : [{ url: lvl.image, caption: lvl.title }];
      gal.forEach((item, idx) => {
        out.push({
          slideKey: `${lvl.id}-${idx}-${item.url}`,
          level: lvl,
          photoIdxInLevel: idx,
          totalInLevel: gal.length,
          url: item.url,
          caption: item.caption,
        });
      });
    }
    return out;
  }, [buildingLevels]);

  // Default to L2 Infinity Pool & Great Room on Main Residence
  const initialSlideIdx = useMemo(() => {
    const l2Idx = flatSlides.findIndex((s) => s.level.id === "main-l2");
    return l2Idx >= 0 ? l2Idx : 0;
  }, [flatSlides]);

  const [slideIdx, setSlideIdx] = useState<number>(initialSlideIdx);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview360") === "true") setPreview360(true);
  }, []);

  const scrollToSlide = useCallback((idx: number, smooth: boolean) => {
    const el = trackRef.current;
    const clamped = Math.max(0, Math.min(idx, flatSlides.length - 1));
    setSlideIdx(clamped);
    if (!el) return;
    const w = el.clientWidth;
    if (w <= 0) return;

    isProgrammaticRef.current = true;
    if (programmaticTimerRef.current) {
      window.clearTimeout(programmaticTimerRef.current);
    }
    el.scrollTo({
      left: clamped * w,
      behavior: smooth ? "smooth" : "auto",
    });
    programmaticTimerRef.current = window.setTimeout(() => {
      isProgrammaticRef.current = false;
    }, smooth ? 420 : 80);
  }, [flatSlides.length]);

  // Position track accurately on mount and whenever building tab changes
  useEffect(() => {
    const target = buildingTab === "main-residence" ? initialSlideIdx : 0;
    setSlideIdx(target);
    const id = window.requestAnimationFrame(() => {
      const el = trackRef.current;
      if (!el) return;
      isProgrammaticRef.current = true;
      el.scrollTo({ left: target * el.clientWidth, behavior: "auto" });
      window.setTimeout(() => {
        isProgrammaticRef.current = false;
      }, 80);
    });
    return () => window.cancelAnimationFrame(id);
  }, [buildingTab, initialSlideIdx]);

  // Keep slide aligned on viewport resize/orientation change
  useEffect(() => {
    const onResize = () => {
      const el = trackRef.current;
      if (!el) return;
      el.scrollTo({ left: slideIdx * el.clientWidth, behavior: "auto" });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [slideIdx]);

  const handleTrackScroll = useCallback(() => {
    if (isProgrammaticRef.current) return;
    const el = trackRef.current;
    if (!el || el.clientWidth <= 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    const clamped = Math.max(0, Math.min(nextIdx, flatSlides.length - 1));
    setSlideIdx((prev) => (prev === clamped ? prev : clamped));
  }, [flatSlides.length]);

  const safeSlideIdx = Math.max(0, Math.min(slideIdx, flatSlides.length - 1));
  const currentSlide = flatSlides[safeSlideIdx] || flatSlides[0];
  const activeLevel = currentSlide.level;

  // Keep active level tab pill centered in the horizontal level tab strip on mobile
  useEffect(() => {
    const strip = levelTabsRef.current;
    if (!strip) return;
    const btn = strip.querySelector(`[data-level-id="${activeLevel.id}"]`) as HTMLElement | null;
    if (!btn) return;
    const targetLeft = btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeLevel.id]);

  const activeGallery = useMemo(
    () =>
      activeLevel.gallery?.length
        ? activeLevel.gallery
        : [{ url: activeLevel.image, caption: activeLevel.title }],
    [activeLevel]
  );

  const levelStartIdx = useMemo(
    () => flatSlides.findIndex((s) => s.level.id === activeLevel.id),
    [flatSlides, activeLevel.id]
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
    if (id === buildingTab) return;
    setBuildingTab(id);
  };

  const handleLevelSwitch = (levelId: string) => {
    const idx = flatSlides.findIndex((s) => s.level.id === levelId);
    if (idx >= 0) scrollToSlide(idx, true);
  };

  const goNext = () => {
    const next = (safeSlideIdx + 1) % flatSlides.length;
    scrollToSlide(next, true);
  };

  const goPrev = () => {
    const prev = (safeSlideIdx - 1 + flatSlides.length) % flatSlides.length;
    scrollToSlide(prev, true);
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
          <div className="inline-flex max-w-full rounded-full border aq-border p-1 aq-elevated">
            <button
              type="button"
              onClick={() => handleBuildingSwitch("main-residence")}
              className={`rounded-full px-3.5 sm:px-5 py-2.5 text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] transition ${
                buildingTab === "main-residence"
                  ? "bg-[#C9A96E] text-[#090A0C] font-semibold"
                  : "aq-muted hover:aq-ink"
              }`}
            >
              Main Residence (4)
            </button>
            <button
              type="button"
              onClick={() => handleBuildingSwitch("wellness-pavilion")}
              className={`rounded-full px-3.5 sm:px-5 py-2.5 text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] transition ${
                buildingTab === "wellness-pavilion"
                  ? "bg-[#C9A96E] text-[#090A0C] font-semibold"
                  : "aq-muted hover:aq-ink"
              }`}
            >
              Wellness Pavilion (2)
            </button>
          </div>
        </div>

        {/* Clean Level Tabs (Mobile-Friendly Horizontal Scroll) */}
        <div
          ref={levelTabsRef}
          className="mt-5 flex gap-2 overflow-x-auto pb-1 aq-no-scrollbar justify-start sm:justify-center"
        >
          {buildingLevels.map((lvl) => (
            <button
              key={lvl.id}
              data-level-id={lvl.id}
              type="button"
              onClick={() => handleLevelSwitch(lvl.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs tracking-wide transition ${
                activeLevel.id === lvl.id
                  ? "border-[#C9A96E] bg-[#C9A96E]/20 aq-ink font-medium"
                  : "aq-border aq-muted hover:border-[#C9A96E]/50"
              }`}
            >
              {lvl.shortLabel}
            </button>
          ))}
        </div>

        {/* Interactive Native-Swipe + Gyroscope Tilt-to-Pan Showcase Card (Full-Bleed Edge-to-Edge on Mobile) */}
        <div className="mt-6 -mx-5 sm:mx-0 overflow-hidden rounded-none sm:rounded-3xl border-y sm:border aq-border aq-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Native Horizontal Scroll-Snap Stage (Swipe left/right to flick photos & areas; tilt phone to pan full width) */}
            <div className="relative min-w-0 w-full aspect-[4/5] sm:aspect-auto sm:h-[440px] lg:h-full lg:min-h-[480px] lg:col-span-7 overflow-hidden bg-[#141413]">
              <div
                ref={trackRef}
                onScroll={handleTrackScroll}
                className="flex h-full w-full overflow-x-auto snap-x snap-mandatory aq-no-scrollbar"
                style={{ WebkitOverflowScrolling: "touch" }}
              >
                {flatSlides.map((slide, idx) => {
                  const isNear = Math.abs(idx - safeSlideIdx) <= 1;
                  return (
                    <div
                      key={slide.slideKey}
                      className="relative h-full w-full shrink-0 snap-center snap-always overflow-hidden"
                    >
                      {isNear ? (
                        <TiltPanImage
                          src={slide.url}
                          alt={slide.caption}
                          overscan={1.55}
                          disableTouchPan
                          hideIndicator
                          badgePosition="top-left"
                          className="h-full w-full"
                        />
                      ) : (
                        <img
                          src={slide.url}
                          alt={slide.caption}
                          loading="lazy"
                          draggable={false}
                          className="h-full w-full object-cover object-center"
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Subtle Bottom Caption Vignette */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

              {/* Top-Right Photo Counter Pill */}
              <div className="pointer-events-none absolute right-4 top-4 z-20 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F3EFE6] backdrop-blur-md">
                {currentSlide.photoIdxInLevel + 1} / {currentSlide.totalInLevel}
              </div>

              {/* Left / Right Flick Arrows */}
              <button
                type="button"
                aria-label="Previous area photo"
                onClick={goPrev}
                className="absolute left-3 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-xl text-[#F3EFE6] backdrop-blur-md transition hover:border-[#C9A96E] hover:bg-black/70"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next area photo"
                onClick={goNext}
                className="absolute right-3 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-xl text-[#F3EFE6] backdrop-blur-md transition hover:border-[#C9A96E] hover:bg-black/70"
              >
                ›
              </button>

              {/* Bottom Caption + Swipe Dots */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2.5 p-4 sm:p-5">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#DEC28E]">
                    {activeLevel.shortLabel} · Swipe to flick · Tilt to pan
                  </p>
                  <p className="font-serif text-lg sm:text-xl text-[#F3EFE6] leading-snug drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                    {currentSlide.caption}
                  </p>
                </div>

                {/* Clickable Dot Indicators for Current Level */}
                <div className="pointer-events-auto flex items-center gap-1.5">
                  {activeGallery.map((item, idx) => (
                    <button
                      key={item.url}
                      type="button"
                      aria-label={`View ${item.caption}`}
                      onClick={() => scrollToSlide(levelStartIdx + idx, true)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === currentSlide.photoIdxInLevel
                          ? "w-7 bg-[#DEC28E]"
                          : "w-2 bg-white/45 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right-Side Editorial Details + Mini Thumbnail Strip */}
            <div className="min-w-0 w-full lg:col-span-5 p-6 sm:p-9 flex flex-col justify-center space-y-5">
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
                <div className="flex gap-2 overflow-x-auto pb-1 aq-no-scrollbar">
                  {activeGallery.map((item, idx) => (
                    <button
                      key={item.url}
                      type="button"
                      onClick={() => scrollToSlide(levelStartIdx + idx, true)}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition ${
                        idx === currentSlide.photoIdxInLevel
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
